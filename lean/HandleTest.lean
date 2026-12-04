import Handle.Sha384
import Handle.Register
import Handle.Encode

/-! # Handle tests

`#guard` checks of the `Handle` library, built by default: a failing check stops `lake build`. -/

open Handle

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
#guard register (channels d) == Qpu.Address.stamp (hex (channels d).k)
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

def expect (ok : Bool) (what : String) : CoreM Unit := unless ok do throwError s!"handle test failed: {what}"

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
  expect ((← digestOf ``tA) != (← digestOf ``tD)) "another proof term is another handle (Option B)"
  expect ((← constAt ``List.nil [.zero]) != (← constAt ``List.nil [.succ .zero])) "level instantiation counts"
  expect ((← digestOf ``Ev).size == 48) "a mutual block terminates"
  expect ((← digestOf ``Ev) != (← digestOf ``Od)) "block members are told apart by position"
  expect ((← digestOf ``Ev.s) != (← digestOf ``Od.s)) "constructors are told apart by position"
  expect ((← bigNatLitDigest (2^70)) != (← bigNatLitDigest (2^70 + 1))) "big literals"
  expect ((← strLitDigest "ü") != (← strLitDigest "u")) "UTF-8 literals"
  expect ((← sharedTreeDigestMs 20) < 2000) "a 2^20 shared tree hashes in linear time"
