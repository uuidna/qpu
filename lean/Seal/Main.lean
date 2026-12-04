import Lean
import Seal.Cases

/-! # `lake exe qpu`

One tool, parameters in, many cases out (D4). `--<axis> v1,v2,…` (repeatable) sets an axis, `--params <file.json>`
reads them all (an object of axis → list of strings), and no arguments runs `Seal.cases`. `--root <Module>` names the
module whose package is selected and imported (default `Qpu`). The environment is imported once; every case reads it.
The library cache (digests of what the authored code builds on) is read before and written after, keyed by the pinned
Mathlib revision and toolchain. -/

open Lean Seal

/-- The memory one hashing task may hold beyond the shared environment, for sizing the pool from free memory. -/
def taskPeakBytes : Nat := 256 * 1024 * 1024

private def setAxis (a : Axes) (axis : String) (vs : List String) : Except String Axes :=
  match axis with
  | "select" => .ok { a with select := a.select ++ vs }
  | "view" => .ok { a with view := a.view ++ vs }
  | "format" => .ok { a with format := a.format ++ vs }
  | "direction" => .ok { a with direction := a.direction ++ vs }
  | "out" => .ok { a with out := a.out ++ vs }
  | "lanes" => .ok { a with lanes := a.lanes ++ vs }
  | "workers" => .ok { a with workers := a.workers ++ vs }
  | x => .error s!"no axis {x}; axes: select view format direction out lanes workers"

/-- The axes and the root module from the command line. -/
def parseArgs (args : List String) : IO (Except String (List Axes × Name)) := do
  let empty : Axes := { select := [], view := [], format := [], direction := [], out := [], lanes := [] }
  let rec go (a : Axes) (root : Name) (any : Bool) : List String → IO (Except String (Axes × Name × Bool))
    | [] => return .ok (a, root, any)
    | "--root" :: m :: rest => go a m.toName any rest
    | "--params" :: file :: rest => do
      let text ← IO.FS.readFile file
      let some obj := (Json.parse text).toOption.bind (·.getObj?.toOption)
        | return .error s!"{file}: not a JSON object"
      let mut acc := a
      for ⟨k, v⟩ in obj.toArray do
        let vs := (fromJson? v : Except String (List String)).toOption.getD []
        match setAxis acc k vs with
        | .ok x => acc := x
        | .error e => return .error e
      go acc root true rest
    | flag :: v :: rest =>
      if flag.startsWith "--" then
        match setAxis a (flag.drop 2).toString ((v.splitOn ",").filter (· != "")) with
        | .ok x => go x root true rest
        | .error e => return .error e
      else return .error s!"unexpected argument {flag}"
    | [x] => return .error s!"unexpected argument {x}"
  match ← go empty `Qpu false args with
  | .error e => return .error e
  | .ok (a, root, any) => return .ok (if any then [a] else Seal.cases, root)

unsafe def main (args : List String) : IO UInt32 := do
  let (axes, rootModule) ← match ← parseArgs args with
    | .ok r => pure r
    | .error e => IO.eprintln e; return 2
  let workers ← match (axes.flatMap (·.workers)).head?.bind (·.toNat?) with
    | some w => pure (max 1 w)
    | none => poolSize taskPeakBytes
  let cases ← match casesOf axes with
    | .ok cs => pure cs.toArray
    | .error e => IO.eprintln e; return 2
  initSearchPath (← findSysroot)
  enableInitializersExecution
  -- every module of the package, not only what its root module imports
  let modules ← packageModules rootModule
  let modules := if modules.isEmpty then #[rootModule] else modules
  let env ← importModules (modules.map ({ module := · })) {} (loadExts := true)
  let cachePath ← libraryCachePath
  let mut memo ← loadMemo cachePath
  let tool ← toolInputs
  let pkg := rootModule.getRoot
  let mods := moduleRoots env
  let isLibrary (n : Name) : Bool :=
    let n := match n with | .str p "‹block›" => p | n => n
    match env.getModuleIdxFor? n with
    | some i => mods[i.toNat]! != pkg
    | none => false
  -- cases in trinity-lane order of their bucket; each case's hashing is spread over the pool
  let cs := cases
  let ordered := laneOrder.toList.flatMap fun b =>
    (List.range cs.size).filter (fun i => bucketOf none i == b) |>.map (cs[·]!)
  let mut failed : UInt32 := 0
  for c in ordered do
    let (code, m) ← run env rootModule c workers memo tool
    memo := m
    if code != 0 then failed := code
  saveMemo cachePath memo isLibrary
  IO.eprintln s!"{ordered.length} case(s), {workers} worker(s), library cache {cachePath}"
  return failed
