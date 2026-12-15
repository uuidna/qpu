import Lean

/-!
# One environment per import set, not one per tool

`lake run index` used to start `lake env lean` once per tool, and each start imported `Qpu` again. This driver
imports once for every set of tools whose imports load the same modules in the same order. It uses
`Lean.importModules`, the same call `lean` makes for a file's header. Then it elaborates each of those tools with
`Lean.Elab.IO.processCommands`, each from a fresh `Command.State` over that one environment. A tool therefore sees
exactly the environment it sees when run alone: the declarations of its own file, never another tool's, and no
module it does not import. When the tools need more than one environment, each group runs in a process of its own,
one after another, so the memory a run needs is the largest group's. Inside a group the tools run one after another.

Run from the repository root: `lake env lean --run lean/tools/Index.lean lean/tools/Prose.lean lean/tools/Theorems.lean …`.
Each tool file stays runnable on its own with `lake env lean <file>`. -/

open Lean Elab

/-- The Lean file a module of this package is read from, when the package holds it: `lean/` and its name as a path. -/
def sourceOf (m : Name) : IO (Option System.FilePath) := do
  let file := (System.mkFilePath ("lean" :: m.components.map (·.toString))).addExtension "lean"
  return if ← file.pathExists then some file else none

/-- Every module an environment holds, in the order `importModules` adds them: a module after its own imports, each
once. A module this package does not hold (the toolchain's, a dependency's) is named as itself and not opened. Two
lists can then agree only when the two environments are the same, so two tools that differ never share one. -/
partial def importOrder (imports : Array Name) : StateT (Array Name) IO Unit := do
  for m in imports do
    if (← get).contains m then continue
    if let some file ← sourceOf m then
      let (inner, _, _) ← parseImports (← IO.FS.readFile file) file.toString
      importOrder (inner.map (·.module))
    modify (·.push m)

/-- Elaborate one tool over an environment; print its messages as `lean` would, and say whether it erred. -/
def runTool (env : Environment) (file input : String) : IO Bool := do
  let inputCtx := Parser.mkInputContext input file
  let (_, parserState, messages) ← Parser.parseHeader inputCtx
  let s ← IO.processCommands inputCtx parserState (Command.mkState env messages {})
  let log := s.commandState.messages
  for m in log.toList do IO.print (← m.toString (includeEndPos := false))
  return !log.hasErrors

def main (files : List String) : IO UInt32 := do
  initSearchPath (← findSysroot)
  unsafe enableInitializersExecution
  -- the tools grouped by the modules their environment holds, each group in the order its first tool was named
  let mut groups : Array (Array Name × Array Import × Array (String × String)) := #[]
  for file in files do
    let input ← IO.FS.readFile file
    let (imports, _, _) ← parseImports input file
    let ((), order) ← (importOrder (imports.map (·.module))).run #[]
    match groups.findIdx? (·.1 == order) with
    | some i => groups := groups.modify i fun (o, im, tools) => (o, im, tools.push (file, input))
    | none => groups := groups.push (order, imports, #[(file, input)])
  let mut failed : UInt32 := 0
  -- more than one environment: each group runs in a process of its own, one after another, so an environment is freed with
  -- its process and the initializers of a module run once in each process, as they do for `lean`
  if groups.size > 1 then
    for (_, _, tools) in groups do
      let child ← IO.Process.spawn { cmd := (← IO.appPath).toString, args := #["--run", "lean/tools/Index.lean"] ++ tools.map (·.1) }
      if (← child.wait) != 0 then failed := 1
    return failed
  for (_, imports, tools) in groups do
    let started ← IO.monoMsNow
    let env ← importModules (loadExts := true) imports {}
    IO.println s!"= {tools.size} tool(s) over one environment, imported in {(← IO.monoMsNow) - started} ms"
    for (file, input) in tools do
      let began ← IO.monoMsNow
      let ok ← runTool env file input
      IO.println s!"{if ok then "✓" else "✗"} {file} {(← IO.monoMsNow) - began} ms"
      unless ok do failed := 1
  return failed
