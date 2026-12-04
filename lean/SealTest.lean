import Seal.Sha384
import Seal.Register
import Seal.Encode
import Seal.Table
import Seal.Case
import Seal.Main

/-! # Seal tests

`#guard` checks of the `Seal` library, built by default: a failing check stops `lake build`. -/

open Seal

-- FIPS 180-4 / NIST CAVP SHA-384 vectors
#guard hex (Sha384.digest "".toUTF8) == "38b060a751ac96384cd9327eb1b1e36a21fdb71114be07434c0cc7bf63f6e1da274edebfe76f65fbd51ad2f14898b95b"
#guard hex (Sha384.digest "abc".toUTF8) == "cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7"
#guard hex (Sha384.digest "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq".toUTF8) == "3391fdddfc8dc7393707a65b1b4709397cf8b1d162af05abfe8f450de5f36bc6b0455a8520bc4e6f5fe95b1fe3c8452b"
#guard hex (Sha384.digest "abcdefghbcdefghicdefghijdefghijkefghijklfghijklmghijklmnhijklmnoijklmnopjklmnopqklmnopqrlmnopqrsmnopqrstnopqrstu".toUTF8) == "09330c33f71147e83d192fc782cd1b4753111b173b3b05d22fa08086e3b0f712fcc7c71a557e2db966c3e9fa91746039"
#guard hex (Sha384.digest (ByteArray.mk (Array.replicate 1000000 97))) == "9d0e1809716474cb086e834e310a4a1ced149e9c00f248527972cec5704c2a5b07b8b3dc38ecc4ebae97ddd87f3d8985"

-- CMYK channels: K = C ⊕ M ⊕ Y, so each channel is recomputable from the other three (D3)
def d := Sha384.digest "abc".toUTF8
#guard (channels d).k == ByteArray.zipWith (· ^^^ ·) ((channels d).c) (ByteArray.zipWith (· ^^^ ·) (channels d).m (channels d).y)
#guard (channels d).c == ByteArray.zipWith (· ^^^ ·) (channels d).k (ByteArray.zipWith (· ^^^ ·) (channels d).m (channels d).y)
#guard (register (channels d)).length == 36
#guard register (channels d) == Qpu.Address.register (hex (channels d).k)
-- hues from the 432 key: 431 → 359.166, 432 → 0
#guard hueMilli (ByteArray.mk #[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,175]) == 359166
#guard hueText (ByteArray.mk #[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,176]) == "0.000"

-- Name-free Merkle encoding (C1): names, binder names and docstrings never enter a digest; the proof does (Option B)
open Lean
def runDigest (act : StateT Memo (Except String) ByteArray) : CoreM ByteArray := do
  match act.run' {} with
  | .ok d => pure d
  | .error e => throwError e

def digestOf (n : Name) : CoreM ByteArray := do runDigest (declDigest (← getEnv) n)

def constAt (n : Name) (ls : List Level) : CoreM ByteArray := do
  runDigest (exprDigest (← getEnv) [] (.const n ls))

def bigNatLitDigest (n : Nat) : CoreM ByteArray := do runDigest (exprDigest (← getEnv) [] (.lit (.natVal n)))

def strLitDigest (s : String) : CoreM ByteArray := do runDigest (exprDigest (← getEnv) [] (.lit (.strVal s)))

/-- Milliseconds to digest a term of `2^depth` leaves built from `depth + 1` distinct shared nodes. -/
def sharedTreeDigestMs (depth : Nat) : CoreM Nat := do
  let mut e : Expr := .const ``Nat.zero []
  for _ in [0:depth] do
    e := mkApp2 (.const ``Nat.add []) e e
  let start ← IO.monoMsNow
  let _ ← runDigest (exprDigest (← getEnv) [] e)
  return (← IO.monoMsNow) - start

def expect (ok : Bool) (what : String) : CoreM Unit := unless ok do throwError s!"seal test failed: {what}"

set_option linter.unusedVariables false in
theorem tA : ∀ n : Nat, n = n := fun n => rfl
set_option linter.unusedVariables false in
theorem tB : ∀ k : Nat, k = k := fun k => rfl
set_option linter.unusedVariables false in
/-- a docstring -/ theorem tC : ∀ n : Nat, n = n := fun n => rfl
theorem tD : ∀ n : Nat, n = n := fun n => Eq.refl n

mutual
  inductive Ev : Nat → Prop | z : Ev 0 | s {n : Nat} : Od n → Ev (n+1)
  inductive Od : Nat → Prop | s {n : Nat} : Ev n → Od (n+1)
end

#eval show CoreM Unit from do
  expect ((← digestOf ``tA) == (← digestOf ``tB)) "other binder names, same algebra"
  expect ((← digestOf ``tA) == (← digestOf ``tC)) "a docstring does not enter the digest"
  expect ((← digestOf ``tA) != (← digestOf ``tD)) "another proof term is another seal (Option B)"
  expect ((← constAt ``List.nil [.zero]) != (← constAt ``List.nil [.succ .zero])) "level instantiation counts"
  expect ((← digestOf ``Ev).size == 48) "a mutual block terminates"
  expect ((← digestOf ``Ev) != (← digestOf ``Od)) "block members are told apart by position"
  expect ((← digestOf ``Ev.s) != (← digestOf ``Od.s)) "constructors are told apart by position"
  expect ((← bigNatLitDigest (2^70)) != (← bigNatLitDigest (2^70 + 1))) "big literals"
  expect ((← strLitDigest "ü") != (← strLitDigest "u")) "UTF-8 literals"
  expect ((← sharedTreeDigestMs 20) < 2000) "a 2^20 shared tree hashes in linear time"

-- The seal table (D1, D5): shared seals share a row, trinity records along chains, one table for any pool size
theorem useOfTB : (0 : Nat) = 0 := tB 0
theorem useOfUse : (0 : Nat) = 0 := useOfTB

def tableOf (roots : Array Name) : CoreM Table := do
  match table (← getEnv) roots with
  | .ok t => pure t
  | .error e => throwError e

def tableWith (workers : Nat) (roots : Array Name) : CoreM Table := do
  match ← tableParallel workers (← getEnv) roots with
  | .ok (t, _) => pure t
  | .error e => throwError e

def registerOf (n : Name) : CoreM String := do return register (channels (← digestOf n))

def forgedRows : Array Row :=
  #[{ uuid := "r", handle := "r", digest := "aa", kind := "theorem", deps := #[], names := #["x"] },
    { uuid := "r", handle := "r", digest := "bb", kind := "theorem", deps := #[], names := #["y"] }]
#guard handleOf "urn:uuid:c0ffee00-1234-4abc-8def-000000000000" == "c0ffee00"
-- standard forms: RFC 4648 §5 base64url without padding, RFC 6920 ni URI, RFC 9562 URN
#guard base64url "".toUTF8 == "" && base64url "f".toUTF8 == "Zg" && base64url "fo".toUTF8 == "Zm8"
#guard base64url "foo".toUTF8 == "Zm9v" && base64url "foob".toUTF8 == "Zm9vYg" && base64url (ByteArray.mk #[0xfb, 0xff]) == "-_8"
#guard ni (Sha384.digest "abc".toUTF8) == "ni:///sha-384;ywB1P0WjXou1oD1pmsZQBycsMqsO3tFjGotgWkP_W-2AhgcroefMI1i67KE0yCWn"
#guard (ni (Sha384.digest "abc".toUTF8)).length == 14 + 64
#guard urn "c0ffee00-1234-4abc-8def-000000000000" == "urn:uuid:c0ffee00-1234-4abc-8def-000000000000"

#guard checkRegisters forgedRows == some "two digests share register"
#guard checkRegisters (forgedRows.extract 0 1) == none
#guard bucketOf (some "c0ffee00-0000-1000-8000-000000000000") 7 == 12
#guard bucketOf none 21 == 5
#guard laneOf 0x3 == laneOf 0xc
#guard laneOf 0x1 != laneOf 0x3
#guard laneOf 0x0 == 0
#guard laneOrder.size == 16
#guard libraryCacheKey "rev1" "v4.33.0" != libraryCacheKey "rev2" "v4.33.0"
#guard libraryCacheKey "rev1" "v4.33.0" != libraryCacheKey "rev1" "v4.34.0"

#eval show CoreM Unit from do
  expect ((← tableOf #[``tA, ``tB]).1.size == 1) "a shared seal is one row"
  expect ((← tableOf #[``tA, ``tB]).1[0]!.names == #["tA", "tB"]) "the shared row carries both names"
  expect ((← tableOf #[``tA, ``tD]).1.size == 2) "two proofs are two rows"
  let mid ← registerOf ``useOfTB
  expect ((← tableOf #[``useOfUse]).2.1.any (·.middle == urn mid)) "a trinity record runs through useOfTB"
  expect ((← poolSize 1) ≥ 1) "the pool is at least one"
  expect ((← poolSize (2 ^ 62)) == 1) "the pool is capped by free memory"
  expect ((← tableWith 1 #[``useOfUse]) == (← tableWith 10 #[``useOfUse])) "one table for 1 and 10 workers"
  expect ((← tableWith 7 #[``useOfUse, ``tA, ``tD]) == (← tableOf #[``useOfUse, ``tA, ``tD])) "parallel equals sequential"
  let xs := (List.range 100).toArray.map fun i => (bucketOf none i, i)
  expect ((← distribute 5 xs (· * 2)) == (List.range 100).toArray.map (· * 2)) "results come back in input order"

-- One tool, many cases (D4): the axes multiply, the case digest tracks every axis
def axesOf (s v f d o l : List String) : Axes :=
  { select := s, view := v, format := f, direction := d, out := o, lanes := l }
def c1 : Case := { select := "all", view := "seals", format := "json", direction := "write", out := "-", lanes := 3 }
def r : ByteArray := Sha384.digest "selection".toUTF8
def t : ByteArray := Sha384.digest "tool".toUTF8

#guard (axesOf ["all"] ["seals", "x"] ["json", "tsv"] ["write"] ["-"] ["3"]).cases.length == 4
#guard (axesOf ["a", "b"] ["seals"] ["json"] ["write", "check"] ["-"] ["3", "5"]).cases.length == 8
#guard (axesOf ["all"] ["seals"] ["json"] [] ["-"] []).cases == [c1]
#guard Case.digest c1 r t != Case.digest { c1 with format := "tsv" } r t
#guard Case.digest c1 r t != Case.digest c1 t r
#guard Case.digest c1 r t == Case.digest c1 r t
#guard laneOf 0xc == 3 && laneOf 0xf == 3 && laneOf 0xa == 1 && laneOf 0xb == 2

-- Binder info is dropped (spec §1: it affects elaboration, not the logic), whatever the subterm cache holds
#eval show CoreM Unit from do
  let nat : Expr := .const ``Nat []
  let explicitId : Expr := .lam `x nat (.bvar 0) .default
  let implicitId : Expr := .lam `x nat (.bvar 0) .implicit
  let pair (a b : Expr) := mkApp2 (.const ``Prod.mk [.zero, .zero]) a b
  let d (e : Expr) : CoreM ByteArray := do runDigest (exprDigest (← getEnv) [] e)
  expect ((← d (pair explicitId implicitId)) == (← d (pair explicitId explicitId))) "binder annotations stay out of the digest"
  expect ((← d (pair implicitId explicitId)) == (← d (pair explicitId explicitId))) "in either order"

-- Final-review fixes
-- registers carry the RFC 9562 variant bits (10xx) as well as the version nibble: 122 free bits
#guard ['8', '9', 'a', 'b'].contains ((register (channels d)).toList[19]!)
#guard (List.range 64).all fun i =>
  ['8', '9', 'a', 'b'].contains ((register (channels (Sha384.digest (toString i).toUTF8))).toList[19]!)

-- integers, literals and strings byte for byte (specs/seal-encoding.md §3)
#guard int 0 == ByteArray.mk #[0]
#guard int 256 == ByteArray.mk #[2, 1, 0]
#guard bigNat (2 ^ 64) == ByteArray.mk #[0, 0, 0, 9, 1, 0, 0, 0, 0, 0, 0, 0, 0]
#guard str "ü" == ByteArray.mk #[0, 0, 0, 2, 0xc3, 0xbc]

-- which names are authored: compiler-generated declarations stay out of the root
#guard authoredName ``tA
#guard !authoredName `tA.eq_1 && !authoredName `tA.eq_def && !authoredName `tA._proof_1
#guard !authoredName `Ev.s.injEq && !authoredName `Ev.s.inj && !authoredName `Ev.z.sizeOf_spec

-- no axes is no case, and that is an error, not a silent success
#guard (casesOf []).isOk == false
#guard (casesOf [{ select := ["all"], view := [], format := ["json"], direction := [], out := ["-"], lanes := [] }]).isOk == false
#guard (casesOf Seal.cases).toOption.map (·.length) == some 2

-- universe-polymorphic, nested and unsafe inductives
universe u
inductive PolyBox (α : Type u) : Type u | mk : α → PolyBox α
inductive Rose : Type | node : List Rose → Rose
inductive SafeU : Type | mk : SafeU
unsafe inductive UnsafeU : Type | mk : UnsafeU

def exportOk (n : Name) : CoreM Bool := do
  match ← tableParallel 1 (← getEnv) #[n] with
  | .error e => throwError e
  | .ok (_, memo) => return (nodesOf (← getEnv) memo n).isOk

#eval show CoreM Unit from do
  expect (← exportOk ``PolyBox.rec) "a polymorphic recursor exports (its motive universe shifts the parameters)"
  expect (← exportOk ``PolyBox.mk) "a polymorphic constructor exports"
  expect ((← digestOf ``Rose).size == 48) "a nested inductive hashes"
  expect (← exportOk ``Rose.rec) "a nested inductive's recursor exports"
  expect ((← digestOf ``SafeU) != (← digestOf ``UnsafeU)) "an unsafe block is another seal"
  expect ((← packageModules `Qpu).size > 150) "every module of the package is imported, not only what Qpu reaches"

-- the worked examples of specs/seal-encoding.md §7, pinned: the page and the encoder agree
def sealOf (d : ByteArray) : String × String := (ni d, urn (register (channels d)))

#eval show CoreM Unit from do
  let pinned : List (Name × String × String) :=
    [(``Nat.zero, "ni:///sha-384;esGpTjERfhrDz4awIKjB4iEZjd93pSEpc9Sfq8JvYJ1cKtg66Dr-q1CsspzK68X4",
        "urn:uuid:07f2fcab-ae8e-2198-a0b7-ab87282c6487"),
     (``Nat, "ni:///sha-384;4LZwMbUlhPggwrwIAtsGxrlJ-8BTj4KfBB2K59VMpYW_vi-PfazSbSnx0fjblZq4",
        "urn:uuid:e641a47e-9b06-740a-8d2e-e7170c0239fb"),
     (``id, "ni:///sha-384;Bk3RgJlnEWt8bCFh9tacDxvrkR450u1bfQKwrzJAfCB0D3M1yCHiLp36kXuRk4hP",
        "urn:uuid:69a933ab-6894-1e1e-9c94-00b555056860"),
     (``tA, "ni:///sha-384;lgfH00Q-lle2BaZQsg3maeiTW_cMgXDhPyFAHmyPgl80aohNsGC2E8avHAarp64I",
        "urn:uuid:4afe1469-f8df-80a5-8f8b-fa487525ca3e"),
     (``Ev, "ni:///sha-384;TJUPbucuy3kc1DhYxjxLqx2gAx9zRzrNofrLNbn6OJXuQgnCc4kh7ItLAXm7_aPc",
        "urn:uuid:bf7705b3-e7e0-2058-b665-f214c43bd0e2"),
     (``Od, "ni:///sha-384;PtchsdeIVVdMuNXsFZhoVccVKV214bVVxfuTt9CiXghxxWgGoJY0z8jcuebqMhXX",
        "urn:uuid:880760ea-c2ff-14cd-819f-ffbd2f08238a")]
  for (n, d, u) in pinned do
    expect (sealOf (← digestOf n) == (d, u)) s!"{n} seals as specs/seal-encoding.md §7 says"
  expect (sealOf (← constAt ``List.cons [.zero]) == ("ni:///sha-384;fzdTIEJmMdgmBldsj85t9DTH64nGB6_XV3UXMuSzaKfNZhlzPmaX4Rylm88i0Mn2",
    "urn:uuid:8696a1da-ba07-39ee-add6-db9149adcca5")) "List.cons.{0} seals as specs/seal-encoding.md §7 says"
