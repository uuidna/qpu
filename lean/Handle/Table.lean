import Lean
import Std.Async.Process
import Handle.Encode
import Handle.Register

/-! # The handle table

The table of every declaration a selection reaches: one row per handle (D1: names that share a statement and proof
share a row), trinity records `referrer → middle → destination` along each dependency chain, and the root register.
Declarations are hashed in dependency layers; each layer runs through `distribute`, in 16 hexbit buckets on a pool
sized from the machine at run time (D5), and gives the same table for any pool size. -/

open Lean

namespace Handle

/-- One handle: its register, its digest, its kind, the registers it depends on and the names it carries. -/
structure Row where
  register : String
  digest : String
  kind : String
  deps : Array String
  names : Array String
  deriving BEq, Repr, Inhabited

/-- A trinity record: the referrer, the middle that uses it, and the destination that uses the middle. -/
structure Trinity where
  referrer : String
  middle : String
  destination : String
  deriving BEq, Repr, Inhabited

/-- Rows, trinity records and the root register. -/
abbrev Table := Array Row × Array Trinity × String

/-- The trinity lane of a hex digit by its digital root: `0` for 0, else the lane's least member `3`, `1` or `2`
(`hex_trinities_cover`). -/
def laneOf (digit : Nat) : Nat :=
  if digit == 0 then 0 else
    match (1 + (digit - 1) % 9) % 3 with
    | 0 => 3
    | r => r

/-- The hex digits in trinity-lane order: 0, then the {3,6,9} lane, the {1,4,7} lane, the {2,5,8} lane. -/
def laneOrder : Array (Fin 16) :=
  ((List.finRange 16).filter (laneOf ·.val == 0) ++ (List.finRange 16).filter (laneOf ·.val == 3) ++
    (List.finRange 16).filter (laneOf ·.val == 1) ++ (List.finRange 16).filter (laneOf ·.val == 2)).toArray

private def hexValue (c : Char) : Nat :=
  if c.isDigit then c.toNat - '0'.toNat else if 'a' ≤ c && c ≤ 'f' then c.toNat - 'a'.toNat + 10 else 0

/-- A task's bucket: the first hex digit of its previous register, else round-robin by its index. -/
def bucketOf (previous : Option String) (index : Nat) : Fin 16 :=
  match previous.bind (·.toList.head?) with
  | some c => ⟨hexValue c % 16, Nat.mod_lt _ (by decide)⟩
  | none => ⟨index % 16, Nat.mod_lt _ (by decide)⟩

/-- The pool for tasks of `taskPeakBytes` each: as many as this machine has hardware threads, capped by the memory free
now, at least one. Read at every run, never configured. -/
def poolSize (taskPeakBytes : Nat) : IO Nat := do
  let threads := (System.Platform.Internal.getHardwareConcurrency ()).toNat
  let threads := if threads == 0 then 1 else threads
  let free := (← Std.IO.Process.availableMemory).toNat
  return max 1 (min threads (free / max 1 taskPeakBytes))

/-- Run `f` on every item: the 16 buckets in trinity-lane order, dealt to `workers` threads, the results in input
order. The result does not depend on `workers`. -/
def distribute {α β} (workers : Nat) (items : Array (Fin 16 × α)) (f : α → β) : IO (Array β) := do
  if workers ≤ 1 || items.size ≤ 1 then return items.map (f ·.2)
  let buckets : Array (Array (Nat × α)) := Id.run do
    let mut bs : Array (Array (Nat × α)) := Array.replicate 16 #[]
    for h : i in [0:items.size] do
      let (b, a) := items[i]
      bs := bs.modify b.val (·.push (i, a))
    return bs
  let lanes := laneOrder.map (buckets[·.val]!) |>.filter (!·.isEmpty)
  let w := min workers lanes.size
  let tasks := (List.range w).toArray.map fun k =>
    let mine := (List.range lanes.size).filter (· % w == k) |>.toArray.map (lanes[·]!)
    Task.spawn (prio := .dedicated) fun _ => mine.flatMap (·.map fun (i, a) => (i, f a))
  let mut out : Array (Option β) := Array.replicate items.size none
  for t in tasks do
    for (i, b) in t.get do
      out := out.set! i (some b)
  return out.filterMap id

/-- The register of a key: SHA-384 of its bytes, folded and stamped. -/
def registerOfBytes (b : ByteArray) : String := register (channels (Sha384.digest b))

/-- The library cache key: the register of the Mathlib revision and the toolchain together. -/
def libraryCacheKey (mathlibRev toolchain : String) : String :=
  registerOfBytes (str mathlibRev ++ str toolchain)

/-- Where library digests are kept between runs, keyed by the pinned Mathlib revision, the toolchain and the encoder. -/
def libraryCachePath : IO System.FilePath := do
  let manifest ← IO.FS.readFile "lake-manifest.json"
  let rev := match Json.parse manifest with
    | .ok j => match j.getObjValAs? (Array Json) "packages" with
      | .ok ps => (ps.findSome? fun p =>
          if (p.getObjValAs? String "name").toOption == some "mathlib" then (p.getObjValAs? String "rev").toOption
          else none).getD ""
      | .error _ => ""
    | .error _ => ""
  let toolchain := (← IO.FS.readFile "lean-toolchain").trimAscii.toString
  -- the encoder's own source joins the toolchain: a change to the encoding is a change to every digest
  let encoder := hex (Sha384.digest (← IO.FS.readBinFile ("lean" / "Handle" / "Encode.lean")))
  return ".lake" / "build" / "handles" / s!"library-{libraryCacheKey rev (toolchain ++ " " ++ encoder)}.tsv"

private def unhex (s : String) : ByteArray :=
  let cs := s.toList.toArray
  ByteArray.mk <| (List.range (cs.size / 2)).toArray.map fun i =>
    (hexValue cs[2 * i]! * 16 + hexValue cs[2 * i + 1]!).toUInt8

/-- Read a memo written by `saveMemo`; a missing file is an empty memo. -/
def loadMemo (path : System.FilePath) : IO Memo := do
  if !(← path.pathExists) then return {}
  let mut memo : Memo := {}
  for line in (← IO.FS.readFile path).splitOn "\n" do
    match line.splitOn "\t" with
    | [n, d] => if d.length == 96 then memo := memo.insert n.toName (unhex d)
    | _ => pure ()
  return memo

/-- Write the memo entries `keep` selects, sorted, one `name<TAB>hex` per line. The names are cache keys only. -/
def saveMemo (path : System.FilePath) (memo : Memo) (keep : Name → Bool) : IO Unit := do
  if let some dir := path.parent then IO.FS.createDirAll dir
  let lines := memo.toArray.filter (keep ·.1) |>.map (fun (n, d) => s!"{n}\t{hex d}") |>.qsort (· < ·)
  IO.FS.writeFile path ("\n".intercalate lines.toList ++ "\n")

/-- The constants a declaration's digest reads, its own inductive block's members left out. -/
def depsOf (env : Environment) (n : Name) : Array Name := Id.run do
  let some info := env.find? n | return #[]
  let block (all : List Name) : Array Name × List Name := Id.run do
    let types := all.filterMap fun t => match env.find? t with | some (.inductInfo v) => some v | _ => none
    let members := all ++ types.flatMap (·.ctors)
    let mut used : NameSet := {}
    for v in types do
      used := v.type.getUsedConstants.foldl (·.insert ·) used
      for c in v.ctors do
        if let some ci := env.find? c then used := ci.type.getUsedConstants.foldl (·.insert ·) used
    return (used.toArray.filter (!members.contains ·), members)
  match info with
  | .inductInfo v => return (block v.all).1
  | .ctorInfo v => match env.find? v.induct with
    | some (.inductInfo iv) => return (block iv.all).1
    | _ => return #[]
  | .recInfo v =>
    let (bd, members) := block v.all
    let own := v.type.getUsedConstants.filter (!members.contains ·)
    return (bd ++ own).toList.eraseDups.toArray
  | _ =>
    -- `value?` leaves theorems out on this toolchain: every value is read by its kind
    let value : Option Expr := match info with
      | .thmInfo v => some v.value | .defnInfo v => some v.value | .opaqueInfo v => some v.value | _ => none
    let used := info.type.getUsedConstants ++ (value.map (·.getUsedConstants)).getD #[]
    return used.toList.eraseDups.toArray.filter (· != n)

/-- The kind of a declaration as the table prints it. -/
def kindOf : ConstantInfo → String
  | .thmInfo _ => "theorem" | .defnInfo _ => "definition" | .axiomInfo _ => "axiom" | .opaqueInfo _ => "opaque"
  | .quotInfo _ => "quot" | .inductInfo _ => "inductive" | .ctorInfo _ => "constructor" | .recInfo _ => "recursor"

/-- The first component of every imported module, by module index. `EnvironmentHeader.moduleNames` builds its array on
each call, so it is read once per environment. -/
def moduleRoots (env : Environment) : Array Name := env.header.moduleNames.map (·.getRoot)

/-- The first component of the module a declaration comes from (`mods` from `moduleRoots`); `none` for the module being
elaborated. -/
def moduleRoot (mods : Array Name) (env : Environment) (n : Name) : Option Name :=
  (env.getModuleIdxFor? n).map fun i => mods[i.toNat]!

/-- One layer's hashing: each declaration's digest over the memo so far, and what its call added. -/
abbrev LayerRun (m : Type → Type) := Memo → Array Name → m (Array (Except String (ByteArray × Memo)))

/-- The table of what `roots` reach, hashing through `runLayer`. The selection is every reached declaration from a
module whose first component is a root's (the authored code); the rest are library leaves, hashed but not tabled. -/
def tableCore {m} [Monad m] (runLayer : LayerRun m) (env : Environment) (roots : Array Name) (base : Memo) :
    m (Except String (Table × Memo)) := do
  -- the closure, iteratively: no recursion depth
  let mut seen : NameSet := {}
  let mut deps : Std.HashMap Name (Array Name) := {}
  let mut stack := roots.toList
  let mut order : Array Name := #[]
  while true do
    match stack with
    | [] => break
    | n :: rest =>
      stack := rest
      if seen.contains n then continue
      if !(env.contains n) then return .error s!"unknown constant {n}"
      seen := seen.insert n
      order := order.push n
      let ds := depsOf env n
      deps := deps.insert n ds
      stack := ds.toList ++ stack
  -- dependency layers (Kahn) over positions, so every list grows in place; already-known digests count as done
  let mut memo := base
  let index : Std.HashMap Name Nat := order.zipIdx.foldl (fun m (n, i) => m.insert n i) {}
  let mut pending : Array Nat := Array.replicate order.size 0
  let mut dependents : Array (Array Nat) := Array.replicate order.size #[]
  for h : i in [0:order.size] do
    let ds := (deps.getD order[i] #[]).filterMap (index[·]?)
    pending := pending.set! i ds.size
    for d in ds do dependents := dependents.modify d (·.push i)
  let mut layer : Array Nat := (List.range order.size).toArray.filter (pending[·]! == 0)
  let mut done := 0
  while !layer.isEmpty do
    let todo := (layer.map (order[·]!)).filter (memo[·]? |>.isNone)
    let results ← runLayer memo todo
    for (n, r) in todo.zip results do
      match r with
      | .error e => return .error s!"{n}: {e}"
      | .ok (d, added) =>
        memo := added.fold (·.insert · ·) memo
        memo := memo.insert n d
    done := done + layer.size
    let mut next : Array Nat := #[]
    for i in layer do
      for t in dependents[i]! do
        let k := pending[t]! - 1
        pending := pending.set! t k
        if k == 0 then next := next.push t
    layer := next
  if done != order.size then return .error "a dependency cycle (an unsafe self-reference) was reached"
  -- rows over the selection, one per digest
  let mods := moduleRoots env
  let authored : List (Option Name) := (roots.toList.map (moduleRoot mods env)).eraseDups
  let selection := order.filter (authored.contains <| moduleRoot mods env ·)
  let digestHex (n : Name) : String := hex (memo.getD n .empty)
  let regOf (n : Name) : String := register (channels (memo.getD n .empty))
  let mut byDigest : Std.HashMap String Row := {}
  for n in selection do
    let some info := env.find? n | continue
    let dh := digestHex n
    let row := byDigest.getD dh
      { register := regOf n, digest := dh, kind := kindOf info,
        deps := ((deps.getD n #[]).map regOf).toList.eraseDups.toArray.qsort (· < ·), names := #[] }
    byDigest := byDigest.insert dh { row with names := (row.names.push n.toString).qsort (· < ·) }
  let rows := byDigest.toArray.map (·.2) |>.qsort (fun a b => a.register < b.register || (a.register == b.register && a.digest < b.digest))
  let inSel : NameSet := selection.foldl (·.insert ·) {}
  let mut trinities : Array Trinity := #[]
  for mid in selection do
    for r in (deps.getD mid #[]).filter (inSel.contains ·) do
      for t in ((dependents[index.getD mid 0]!).map (order[·]!)).filter (inSel.contains ·) do
        trinities := trinities.push { referrer := regOf r, middle := regOf mid, destination := regOf t }
  let key (t : Trinity) := t.referrer ++ t.middle ++ t.destination
  let records := (trinities.qsort (key · < key ·)).toList.eraseDups.toArray
  let theorems := rows.filter (·.kind == "theorem") |>.map (·.digest) |>.qsort (· < ·)
  let root := registerOfBytes (theorems.foldl (fun acc d => acc ++ unhex d) .empty)
  return .ok ((rows, records, root), memo)

/-- `some "two digests share register"` when two different digests fold to one register; shared handles (one digest,
several names) are not a collision. -/
def checkRegisters (rows : Array Row) : Option String := Id.run do
  let mut seen : Std.HashMap String String := {}
  for r in rows do
    match seen[r.register]? with
    | some d => if d != r.digest then return some "two digests share register"
    | none => seen := seen.insert r.register r.digest
  return none

private def hashOne (env : Environment) (memo : Memo) (n : Name) : Except String (ByteArray × Memo) :=
  (declDigestWith memo env n).run {}

/-- The table, hashed one declaration after another. -/
def table (env : Environment) (roots : Array Name) : Except String Table := do
  let run : LayerRun Id := fun memo ns => ns.map (hashOne env memo)
  let (t, _) ← Id.run (tableCore run env roots {})
  if let some e := checkRegisters t.1 then throw e
  return t

/-- The table, each layer's declarations in hexbit buckets on `workers` threads; `base` holds digests already known
(the library cache) and the memo returned holds every digest computed. -/
def tableParallel (workers : Nat) (env : Environment) (roots : Array Name) (base : Memo := {}) :
    IO (Except String (Table × Memo)) := do
  let run : LayerRun IO := fun memo ns =>
    distribute workers (ns.mapIdx fun i n => (bucketOf none i, n)) (hashOne env memo)
  match ← tableCore run env roots base with
  | .error e => return .error e
  | .ok (t, memo) => return match checkRegisters t.1 with
    | some e => .error e
    | none => .ok (t, memo)

end Handle
