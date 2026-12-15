import Lean
import Seal.Table
import Seal.Nodes

/-! # Cases

One tool, many cases (D4). The tool takes axes — what to select, which view, which format, which direction, where to
write, how many trinity lanes, how many workers — and their product is the list of cases it runs, as a product's variant
types multiply into variants. No axis has a fixed set of values: a value the tool does not offer is reported, not
refused at parse time. Each case is sealed: SHA-384 of the case, the selection's inputs and the tool's inputs, so a
case whose register is unchanged is not run again. -/

open Lean

namespace Seal

/-- The axes of one run. Every axis is a list; the run is their product. `workers` empty means the pool is sized from
this machine (`poolSize`). -/
structure Axes where
  select : List String
  view : List String
  format : List String
  direction : List String
  out : List String
  lanes : List String
  workers : List String := []
  deriving Repr, Inhabited

/-- One case: one value of every axis that changes the output. -/
structure Case where
  select : String
  view : String
  format : String
  direction : String
  out : String
  lanes : Nat
  deriving Repr, BEq, Inhabited

/-- The product of the axes, in the order the axes and their values are given. An empty axis takes its default:
`direction` `write`, `lanes` `3`; the others yield no case. -/
def Axes.cases (a : Axes) : List Case :=
  let direction := if a.direction.isEmpty then ["write"] else a.direction
  let lanes := if a.lanes.isEmpty then ["3"] else a.lanes
  a.select.flatMap fun select => a.view.flatMap fun view => a.format.flatMap fun format =>
    direction.flatMap fun direction => a.out.flatMap fun out => lanes.map fun l =>
      { select, view, format, direction, out, lanes := l.toNat?.getD 3 }

/-- The cases of a list of axes; no case at all is an error (an axis with no value), never a silent success. -/
def casesOf (axes : List Axes) : Except String (List Case) :=
  match axes.flatMap (·.cases) with
  | [] => .error "no case to run: select, view, format and out each need at least one value"
  | cs => .ok cs

/-- The case as canonical JSON: keys sorted, no spaces. -/
def Case.json (c : Case) : String :=
  (Json.mkObj [("direction", c.direction), ("format", c.format), ("lanes", c.lanes), ("out", c.out),
    ("select", c.select), ("view", c.view)]).compress

/-- The case digest: SHA-384 of the canonical case ‖ the selection's inputs ‖ the tool's inputs. -/
def Case.digest (c : Case) (selectionRoot toolDigest : ByteArray) : ByteArray :=
  Sha384.digest (str c.json ++ selectionRoot ++ toolDigest)

/-- What a view is given: the environment, the selected roots, the format, the pool and the digests already known. -/
structure ViewInput where
  env : Environment
  roots : Array Name
  format : String
  workers : Nat
  base : Memo := {}

/-- A view renders a selection in a format; the memo it returns holds every digest it computed. -/
abbrev View := ViewInput → IO (Except String (String × Memo))

private def rowJson (r : Row) : Json :=
  Json.mkObj [("uuid", r.uuid), ("handle", r.handle), ("digest", r.digest), ("kind", r.kind), ("authored", r.authored),
    ("deps", toJson r.deps), ("names", toJson r.names)]

private def trinityJson (t : Trinity) : Json :=
  Json.mkObj [("referrer", t.referrer), ("middle", t.middle), ("destination", t.destination)]

/-- The `seals` view: `{ root, rows, trinities }`. -/
def sealsView : View := fun i => do
  if i.format != "json" then return .error s!"the seals view offers the format json, not {i.format}"
  match ← tableParallel i.workers i.env i.roots i.base with
  | .error e => return .error e
  | .ok ((rows, trinities, root), memo) =>
    let j := Json.mkObj [("root", root), ("rows", toJson (rows.map rowJson)),
      ("trinities", toJson (trinities.map trinityJson))]
    return .ok (j.pretty ++ "\n", memo)

/-- The `nodes` view: every Merkle node of every declaration the seals view tables, as an RFC 7464 JSON text sequence
(each record RS-prefixed, newline-ended), each
node once, children before parents (`specs/seal-encoding.md`; recomputed by the `seal` door's `kernel` mode). -/
def nodesView : View := fun i => do
  if i.format != "json-seq" then return .error s!"the nodes view offers the format json-seq (RFC 7464), not {i.format}"
  match ← tableParallel i.workers i.env i.roots i.base with
  | .error e => return .error e
  | .ok (_, memo) =>
    let mods := moduleRoots i.env
    let authored := (i.roots.toList.map (moduleRoot mods i.env)).eraseDups
    let names := memo.toArray.filterMap (fun (n, _) => match n with
      | .str _ "‹block›" => none
      | n => if authored.contains (moduleRoot mods i.env n) then some n else none) |>.qsort (·.toString < ·.toString)
    let mut seen : Std.HashSet String := {}
    let mut lines : Array String := #[]
    for n in names do
      match nodesOf i.env memo n with
      | .error e => return .error e
      | .ok ns =>
        for node in ns do
          let d := hex node.digest
          if !seen.contains d then
            seen := seen.insert d
            lines := lines.push ("\x1e" ++ node.json.compress ++ "\n")
    return .ok (String.join lines.toList, memo)

/-- The views the tool offers, by name. -/
def views : List (String × View) := [("seals", sealsView), ("nodes", nodesView)]

/-- The declarations a `select` value names: `all` is every authored declaration of the root modules' packages; a
module name is the declarations defined in it; anything else is a declaration name. -/
def selectRoots (env : Environment) (rootModule : Name) (select : String) : Except String (Array Name) := do
  let pkg := rootModule.getRoot
  let modules := env.header.moduleNames
  let fromModules (keep : Name → Bool) : Array Name :=
    env.constants.map₁.toArray.filterMap fun (n, _) =>
      match env.getModuleIdxFor? n with
      | some i => if keep (modules[i.toNat]!) && authoredName n then some n else none
      | none => none
  let roots ←
    if select == "all" then pure (fromModules (·.getRoot == pkg))
    else
      let n := select.toName
      if modules.contains n then pure (fromModules (· == n))
      else if env.contains n then pure #[n]
      else throw s!"select {select}: no module or declaration of that name"
  return roots.qsort (·.toString < ·.toString)

/-- Every module of a package, from its sources under `lean/` (stale `.olean` files of removed sources are not
modules), less those that define a top-level `main`: executables' entry points, which cannot share one environment. -/
def packageModules (root : Name) : IO (Array Name) := do
  let base : System.FilePath := "lean"
  let mut files : Array System.FilePath := #[]
  let top := base / (root.toString ++ ".lean")
  if ← top.pathExists then files := files.push top
  let dir := base / root.toString
  if ← dir.isDir then
    files := files ++ (← dir.walkDir).filter (·.extension == some "lean")
  let mut mods : Array Name := #[]
  for f in files do
    let text ← IO.FS.readFile f
    if (text.splitOn "\n").any (fun l => l.startsWith "def main " || l.startsWith "unsafe def main ") then continue
    let rel := (f.toString.drop (base.toString.length + 1)).toString
    let rel := (rel.dropEnd 5).toString
    mods := mods.push (rel.replace "/" ".").toName
  return mods.qsort (·.toString < ·.toString)

/-- The fingerprint of a selection's inputs, read without hashing anything: the dependency hash Lake keeps for the
module (which covers its imports in turn) and the toolchain. -/
def selectionInputs (moduleName : Name) : IO ByteArray := do
  let rel := (System.mkFilePath (moduleName.components.map toString)).toString ++ ".trace"
  let trace : System.FilePath := ".lake" / "build" / "lib" / "lean" / rel
  let dep ← if ← trace.pathExists then IO.FS.readFile trace else pure moduleName.toString
  return (dep ++ (← IO.FS.readFile "lean-toolchain")).toUTF8

/-- The tool's own inputs: every `Seal` source, the toolchain and the manifest, so a change to the tool reruns
every case. -/
def toolInputs : IO ByteArray := do
  let dir : System.FilePath := "lean" / "Seal"
  let files := ((← dir.readDir).map (·.path)).qsort (·.toString < ·.toString)
  let mut acc : ByteArray := .empty
  for f in files do
    acc := acc ++ str f.toString ++ (← IO.FS.readBinFile f)
  acc := acc ++ (← IO.FS.readBinFile "lean-toolchain") ++ (← IO.FS.readBinFile "lake-manifest.json")
  return Sha384.digest acc

/-- Run one case. `write` renders to `out` (stdout for `-`), skipping when `out.case` holds this case's register;
`check` renders and compares with `out`; `read` recomputes the digest of every row's first name in `out`. -/
def run (env : Environment) (rootModule : Name) (c : Case) (workers : Nat) (base : Memo) (tool : ByteArray) :
    IO (UInt32 × Memo) := do
  let fail (msg : String) : IO (UInt32 × Memo) := do IO.eprintln s!"✗ {c.json}: {msg}"; return (1, base)
  let some view := views.lookup c.view | fail s!"no view {c.view}; views: {views.map (·.1)}"
  let roots ← match selectRoots env rootModule c.select with
    | .ok r => pure r
    | .error e => return ← fail e
  let selModule := if c.select == "all" then rootModule else
    if env.header.moduleNames.contains c.select.toName then c.select.toName else rootModule
  let reg := register (channels (c.digest (← selectionInputs selModule) tool))
  let mark : System.FilePath := c.out ++ ".case"
  match c.direction with
  | "write" =>
    -- each `←` in one expression runs before the expression does, so the mark is read only once both files are there
    let present := c.out != "-" && (← mark.pathExists) && (← System.FilePath.pathExists c.out)
    let kept ← if present then pure ((← IO.FS.readFile mark).trimAscii.toString == reg) else pure false
    if kept then
      IO.eprintln s!"= {c.view} {c.format} {c.select} → {c.out} (case {reg} kept)"
      return (0, base)
    match ← view { env, roots, format := c.format, workers, base } with
    | .error e => fail e
    | .ok (text, memo) =>
      if c.out == "-" then IO.print text
      else
        if let some dir := (c.out : System.FilePath).parent then IO.FS.createDirAll dir
        IO.FS.writeFile c.out text
        IO.FS.writeFile mark (reg ++ "\n")
        IO.eprintln s!"+ {c.view} {c.format} {c.select} → {c.out} (case {reg}, {roots.size} roots)"
      return (0, memo)
  | "check" =>
    match ← view { env, roots, format := c.format, workers, base } with
    | .error e => fail e
    | .ok (text, memo) =>
      let committed ← if ← System.FilePath.pathExists c.out then IO.FS.readFile c.out else pure ""
      if text == committed then
        IO.eprintln s!"✓ {c.view} {c.format} {c.select} agrees with {c.out}"
        return (0, memo)
      let (code, _) ← fail s!"{c.out} differs from what the tool writes"
      return (code, memo)
  | "read" =>
    let text ← IO.FS.readFile c.out
    let some rows := (Json.parse text).toOption.bind (·.getObjValAs? (Array Json) "rows" |>.toOption)
      | fail s!"{c.out} holds no rows"
    let mut memo := base
    let mut bad := 0
    for r in rows do
      let some name := (r.getObjValAs? (Array String) "names").toOption.bind (·[0]?) | continue
      let some digest := (r.getObjValAs? String "digest").toOption | continue
      match (declDigestWith memo env name.toName).run {} with
      | .ok (d, added) =>
        memo := (added.fold (·.insert · ·) memo).insert name.toName d
        if ni d != digest then
          bad := bad + 1
          IO.eprintln s!"✗ {name}: {c.out} says {digest}, the kernel term gives {ni d}"
      | .error e => bad := bad + 1; IO.eprintln s!"✗ {name}: {e}"
    IO.eprintln s!"{if bad == 0 then "✓" else "✗"} read {rows.size} rows of {c.out}, {bad} differ"
    return (if bad == 0 then 0 else 1, memo)
  | d => fail s!"no direction {d}; directions: write, check, read"

end Seal
