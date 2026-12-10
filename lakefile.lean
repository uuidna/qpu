import Lake
open Lake DSL

package qpu where
  srcDir := "lean"
  leanOptions := #[
    ⟨`autoImplicit, false⟩,
    ⟨`relaxedAutoImplicit, false⟩,
    ⟨`linter.unusedVariables, true⟩
  ]

/-- Mathlib names the notions: `Qpu.Meaning` proves each definition of this tree equal to the Mathlib notion it is. -/
require mathlib from git
  "https://github.com/leanprover-community/mathlib4" @ "v4.33.0"

/-- Every module under `Qpu`, so the kernel checks the whole tree and no file is left outside the build. -/
@[default_target]
lean_lib Qpu where
  globs := #[.andSubmodules `Qpu]

/-- The meaning gate, built by default: `lake build` fails on any violation of textbook meaning not named in
`GateBaseline`, and on any named one that no longer stands. Meaning comes from Mathlib; nothing is written by hand.
With it, `Names` fails on a theorem that states the formula of another and is not named in `NamesBaseline`. -/
@[default_target]
lean_lib QpuGate where
  roots := #[`Gate, `GateBaseline, `Names, `NamesBaseline, `Tex, `AuthorClaims]

/-- Seals: SHA-384 over the name-free Merkle encoding of kernel terms, folded to CMYK channels and the
122-qubit register. Outside the `Qpu` tree, so the meaning gate does not ask SHA code for a Mathlib notion. -/
@[default_target]
lean_lib Seal where
  globs := #[.submodules `Seal]

/-- The `#guard` checks of `Seal`, built by default: a failing check stops `lake build`. -/
@[default_target]
lean_lib SealTest where
  roots := #[`SealTest]

/-- `lake exe qpu [--<axis> v1,v2,…]… [--params file.json]`: the parametric seal tool (one tool, many cases). -/
lean_exe qpu where
  root := `Seal.Main
  supportInterpreter := true

lean_exe claims where
  root := `Qpu.Claims.Extract
  supportInterpreter := true

/-- `lake exe meaning <number> …`: the family formulas that reach each number, by `Thousand.meaning`. -/
lean_exe meaning where
  root := `Qpu.General.ThousandMain

/-! ## Scripts

Lake is the one entry point. Every step that reads Lean or renders from it is a script here, so a workflow, a
package script and a person all run the same command: `lake run <script>`. -/

/-- Run one command with the caller's terminal and return its exit code. -/
def step (cmd : String) (args : Array String) : IO UInt32 := do
  IO.println s!"> {cmd} {" ".intercalate args.toList}"
  let child ← IO.Process.spawn { cmd, args }
  child.wait

/-- Mathlib's prebuilt build fetched, then the build: `lake exe cache get` downloads only the files this checkout lacks or holds
for another Mathlib revision (each checked against its hash, so the build's output is the same), and `lake build` builds the rest.
A checkout never compiles Mathlib from source while the cache answers; without the network the fetch fails and the build runs as before. -/
def buildFetched : IO UInt32 := do
  let fetched ← step "lake" #["exe", "cache", "get"]
  if fetched != 0 then IO.eprintln s!"lake exe cache get stopped with code {fetched}: building what is missing"
  step "lake" #["build"]

/-- Run the steps in order and stop at the first that fails. -/
def steps (all : List (String × Array String)) : IO UInt32 := do
  for (cmd, args) in all do
    let code ← step cmd args
    if code != 0 then return code
  return 0

/-- The Lean file that writes the draft applications. -/
def applicationsFile : String := "lean/tools/Applications.lean"

/-- The scripts that render files from Lean, in the order they depend on each other: the record Zenodo archives with each
release reads the indexes the others leave. -/
def renderers : List String :=
  ["scripts/leanDerived.ts", "scripts/doiRecord.ts"]

/-- The Lean file that writes the prose index, where it writes it, and where the TypeScript reads it. -/
def proseFile : String := "lean/tools/Prose.lean"
/-- the index as Lean wrote it -/
def proseBuilt : System.FilePath := ".lake" / "build" / "prose-index.ts"
/-- the index the TypeScript reads -/
def proseIndex : System.FilePath := "src" / "quantum" / "uuid" / "programs" / "5" / "9" / "e" / "4" / "9" / "1" / "a" / "4" / "index.ts"

/-- The Lean file that writes the nested catalogue, where it writes it, and where the TypeScript reads it. -/
def nestedFile : String := "lean/tools/Nested.lean"
/-- the catalogue as Lean wrote it -/
def nestedBuilt : System.FilePath := ".lake" / "build" / "nested-index.ts"
/-- the catalogue the TypeScript reads -/
def nestedIndex : System.FilePath := "src" / "quantum" / "uuid" / "programs" / "1" / "8" / "a" / "3" / "8" / "3" / "8" / "c" / "index.ts"

/-- The Lean file that writes the catalogue of claims. -/
def catalogueFile : String := "lean/tools/Catalogue.lean"

/-- The Lean file that writes the connector's configuration. -/
def configFile : String := "lean/tools/Config.lean"

/-- The Lean file that writes the harmonized Payload, VitePress, Cloudflare and MCP SDK contracts. -/
def sdkFile : String := "lean/tools/Sdk.lean"

/-- The Lean file that writes the stylesheet that reads a variation by its address in CSS alone. -/
def cssFile : String := "lean/tools/Css.lean"

/-- The Lean file that writes the plan by which the site's icon folds. -/
def foldFile : String := "lean/tools/Fold.lean"

/-- The Lean file that writes the site's pages whose body is one component of the theme. -/
def pagesFile : String := "lean/tools/Pages.lean"

/-- The Lean file that writes the register of standards. -/
def isoFile : String := "lean/tools/Iso.lean"

/-- The Lean file that writes the thousand-bit table. -/
def thousandFile : String := "lean/tools/Thousand.lean"

/-- The Lean file that writes the blueprint. -/
def blueprintFile : String := "lean/tools/Blueprint.lean"

/-- The Lean file that writes the textbook index. -/
def textbookFile : String := "lean/tools/Textbook.lean"

/-- The Lean file that writes the theorem index. -/
def theoremsFile : String := "lean/tools/Theorems.lean"

/-- The Lean file that finds the library's gaps by Lean's own library search, and the shards it runs as at once. -/
def gapsFile : String := "lean/tools/Gaps.lean"
def gapsShards : Nat := 3

/-- The Lean file that renders the UUID address core as TypeScript (Lean → TS codegen). -/
def addressFile : String := "lean/tools/Address.lean"

/-- Compare what a Lean tool wrote with the committed file, or install it. -/
def settle (built index : System.FilePath) (check : Bool) : IO UInt32 := do
  let written ← IO.FS.readFile built
  let committed ← if ← index.pathExists then IO.FS.readFile index else pure ""
  if written == committed then return 0
  if check then
    IO.eprintln s!"{index} differs from what Lean writes: run lake run index and commit the result"
    return 1
  if let some parent := index.parent then IO.FS.createDirAll parent
  IO.FS.writeFile index written
  IO.println s!"wrote {index}"
  return 0

/-- Each Lean tool with the file it writes and the committed file that follows it. -/
def rendered : List (String × System.FilePath × System.FilePath) :=
  [ (proseFile, proseBuilt, proseIndex)
  , (theoremsFile, ".lake" / "build" / "theorems-index.ts", "src" / "quantum" / "uuid" / "programs" / "3" / "f" / "0" / "e" / "7" / "a" / "6" / "f" / "index.ts")
  , (textbookFile, ".lake" / "build" / "textbook-index.ts", "src" / "quantum" / "uuid" / "programs" / "2" / "8" / "8" / "8" / "a" / "c" / "c" / "4" / "index.ts")
  , (blueprintFile, ".lake" / "build" / "BLUEPRINT.md", "src" / "quantum" / "BLUEPRINT.md")
  , (nestedFile, nestedBuilt, nestedIndex)
  , (catalogueFile, ".lake" / "build" / "CATALOGUE.md", "src" / "quantum" / "CATALOGUE.md")
  , (thousandFile, ".lake" / "build" / "thousand-index.ts", "src" / "quantum" / "uuid" / "programs" / "6" / "6" / "3" / "7" / "3" / "f" / "6" / "6" / "index.ts")
  , (isoFile, ".lake" / "build" / "iso-index.ts", "src" / "quantum" / "uuid" / "programs" / "b" / "4" / "2" / "5" / "4" / "0" / "d" / "7" / "index.ts")
  , (configFile, ".lake" / "build" / "config-index.ts", "src" / "quantum" / "uuid" / "programs" / "d" / "e" / "a" / "3" / "e" / "d" / "e" / "1" / "index.ts")
  , (sdkFile, ".lake" / "build" / "sdk-index.ts", "src" / "quantum" / "uuid" / "programs" / "sdk" / "schema" / "index.ts")
  , (cssFile, ".lake" / "build" / "advantage.css", "docs" / ".vitepress" / "theme" / "advantage.css")
  , (foldFile, ".lake" / "build" / "fold-index.ts", "docs" / ".vitepress" / "theme" / "fold-index.ts")
  , (addressFile, ".lake" / "build" / "address-core.ts", "src" / "quantum" / "uuid" / "programs" / "7" / "b" / "5" / "e" / "2" / "f" / "f" / "f" / "index.ts") ]

/-- What a tool reads: its source, the dependency hash Lake's trace keeps for every module it imports, which covers their imports
in turn, and the toolchain. -/
def toolInputs (file : String) : IO String := do
  let source ← IO.FS.readFile file
  let imports := (source.splitOn "\n").filterMap fun line =>
    if line.startsWith "import " then some (String.ofList ((line.toList.drop 7).filter (· != ' '))) else none
  let mut read := source
  for m in imports do
    let rel := (System.mkFilePath (m.splitOn ".")).toString ++ ".trace"
    let trace : System.FilePath := ".lake" / "build" / "lib" / "lean" / rel
    -- a module of Lean's own toolchain has no trace here: its name is its version, carried by lean-toolchain
    let dep ← if ← trace.pathExists then IO.FS.readFile trace else pure m
    let after := (dep.splitOn "\"depHash\": \"").getD 1 dep
    read := read ++ "\u0000" ++ String.ofList (after.toList.takeWhile (· != '"'))
  return read ++ "\u0000" ++ (← IO.FS.readFile "lean-toolchain")

/-- The machine runner, whose step calls a door of the tree. -/
def machineRunner : String := "src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts"

/-- The witnessed address of every tool's inputs, all in one call of the seal door: the tree's own UUID of each text, a register
of 122 qubits at hexbit width 4 (`textbook_coin_lean_sot`), which the door parts into its handle, its program of ten nibbles and
its tail. No address is made here: an empty answer runs every tool. -/
def sealedAddresses (texts : Array String) : IO (Array String) := do
  let request : System.FilePath := ".lake" / "build" / "tools-seal.json"
  IO.FS.writeFile request (Lean.Json.compress (Lean.Json.mkObj [("texts", Lean.toJson texts)]))
  let out ← IO.Process.output { cmd := "node", args := #[machineRunner, "step", "seal", "@" ++ request.toString, "--json"] }
  let body := String.ofList (out.stdout.toList.dropWhile (· != '{'))
  let some items := ((Lean.Json.parse body).toOption.bind fun j => (j.getObjValAs? (Array Lean.Json) "items").toOption) | return #[]
  return items.map fun i => (i.getObjValAs? String "address").toOption.getD ""

/-- The Lean file that runs every stale tool in one process: the environment is imported once, not once per tool. -/
def indexFile : String := "lean/tools/Index.lean"

/-- Lean writes the prose index, the theorem index, the textbook index, the blueprint, the nested catalogue, the catalogue of
claims, the thousand-bit table, the register of standards and the configuration, each tool its own file. Every tool that must run
runs in one `lake env lean --run lean/tools/Index.lean`, which imports the tools' modules once and elaborates the tools one after
another, each from a fresh command state over that one environment: the memory a run needs is the environment and the largest
tool, never the sum of all of them (`Schedule.sequential_peak_le_parallel`). A tool whose inputs keep their address, beside an
output it already wrote, is not run again: the same inputs give the same output. Each address is the seal door's witnessed UUID
of the tool's inputs, 122 qubits at hexbit width 4. -/
def renderProse (check : Bool) : IO UInt32 := do
  let addresses ← sealedAddresses (← rendered.toArray.mapM fun (file, _, _) => toolInputs file)
  let mut stale : Array (String × System.FilePath × String) := #[]
  for ((file, built, _), k) in rendered.zipIdx do
    let address := addresses.getD k ""
    let mark : System.FilePath := built.toString ++ ".uuid"
    -- the stored address is read only once both files are there: every `←` in one expression runs before the expression does
    let present := (← built.pathExists) && (← mark.pathExists)
    let kept ← if present && address != "" then pure ((← IO.FS.readFile mark) == address) else pure false
    if kept then IO.println s!"= {file} {address}" else stale := stale.push (file, mark, address)
  let mut failed : UInt32 := 0
  if !stale.isEmpty then
    let code ← step "lake" (#["env", "lean", "--run", indexFile] ++ stale.map (·.1))
    if code != 0 then
      IO.eprintln s!"{indexFile}: Lean stopped with code {code}"
      failed := code
    else
      for (_, mark, address) in stale do IO.FS.writeFile mark address
  for (file, built, index) in rendered do
    -- a tool that stopped wrote nothing new: its output is not compared until it runs whole
    if failed != 0 && stale.any (·.1 == file) then continue
    let settled ← settle built index check
    if settled != 0 then failed := settled
  return failed

/-- Wrangler's configuration and the git hooks Lean writes (lean/tools/Config.lean), compared with or installed as
`wrangler.jsonc` and into `.githooks`. The harness settings are the plugin generator's alone, one writer of one file. -/
def renderHooks (check : Bool) : IO UInt32 := do
  let built : System.FilePath := ".lake" / "build" / "githooks"
  let hooksDir : System.FilePath := ".githooks"
  let mut code ← settle (".lake" / "build" / "wrangler.jsonc") "wrangler.jsonc" check
  for entry in (← built.readDir) do
    let written ← IO.FS.readFile entry.path
    let at_ := hooksDir / entry.fileName
    let committed ← if ← at_.pathExists then IO.FS.readFile at_ else pure ""
    if written == committed then continue
    if check then
      IO.eprintln s!"{at_} differs from what Lean writes: run lake run index and commit the result"
      code := 1
    else
      IO.FS.createDirAll hooksDir
      IO.FS.writeFile at_ written
      IO.setAccessRights at_ { user := { read := true, write := true, execution := true }, group := { read := true, execution := true }, other := { read := true, execution := true } }
      IO.println s!"wrote {at_}"
  return code

/-- Lean's library search over every declared theorem with a variable, as `gapsShards` shards at once, their rows
merged into the gaps index the `textbook { gaps }` door serves. A rerun keeps each committed row whose statements are
unchanged under the same Mathlib, budget and procedures, so it searches only what changed. -/
def renderGaps (check : Bool) : IO UInt32 := do
  let run (env : String × String) : IO UInt32 := do
    (← IO.Process.spawn { cmd := "lake", args := #["env", "lean", gapsFile], env := #[(env.1, some env.2)] }).wait
  for k in List.range gapsShards do IO.FS.writeFile (".lake" / "build" / s!"gaps-{k}-of-{gapsShards}.jsonl") ""
  let tasks ← (List.range gapsShards).mapM fun k => IO.asTask (run ("GAPS_SHARD", s!"{k}/{gapsShards}"))
  for task in tasks do
    match task.get with
    | .ok 0 => pure ()
    | _ => return 1
  let merged ← run ("GAPS_MERGE", toString gapsShards)
  if merged != 0 then return merged
  settle (".lake" / "build" / "gaps-index.ts") ("src" / "quantum" / "uuid" / "programs" / "9" / "b" / "d" / "6" / "c" / "f" / "0" / "2" / "index.ts") check

/-- `lake run index`: build, then Lean writes every file that follows it (prose index, theorem index, textbook index,
blueprint, nested catalogue, catalogue of claims, thousand-bit table, register of standards, gaps index). The Clay statements keep their own generator,
which runs last. The prose index comes first: every other renderer reads its sentences from it. -/
script index do
  let built ← buildFetched
  if built != 0 then return built
  let said ← renderProse false
  if said != 0 then return said
  let searched ← renderGaps false
  if searched != 0 then return searched
  let hooked ← renderHooks false
  if hooked != 0 then return hooked
  steps (renderers.map fun file => ("node", #[file]))

/-- `lake run gaps`: build, then the gaps index alone. -/
script gaps do
  let built ← buildFetched
  if built != 0 then return built
  renderGaps false

/-- `lake run check`: build, then fail when a rendered file differs from Lean. Nothing is written. -/
script check do
  let built ← buildFetched
  if built != 0 then return built
  let said ← renderProse true
  if said != 0 then return said
  let searched ← renderGaps true
  if searched != 0 then return searched
  let hooked ← renderHooks true
  if hooked != 0 then return hooked
  -- every seal, written by Lean and recomputed outside it by the seal door (C5)
  let sealed ← step "lake" #["exe", "qpu"]
  if sealed != 0 then return sealed
  let recomputed ← step "node" #[machineRunner, "step", "seal",
    "{\"kernel\":{\"seals\":{\"$file\":\".lake/build/seals/seals.json\"},\"nodes\":{\"$file\":\".lake/build/seals/nodes.json-seq\"}}}"]
  if recomputed != 0 then return recomputed
  steps (renderers.map fun file => ("node", #[file, "--check"]))

/-- `lake run hooks`: Lean writes the git hooks and git is told to use them. Each hook is the client of the workflow of
its name, served by the repository tool, so a commit and a push run the same process the tree runs everywhere. -/
script hooks do
  let built ← step "lake" #["env", "lean", configFile]
  if built != 0 then return built
  let written ← renderHooks false
  if written != 0 then return written
  step "git" #["config", "core.hooksPath", ".githooks"]

/-- `lake run prose`: fail when a sentence is typed in TypeScript instead of written in Lean. -/
script prose do
  steps [("node", #["scripts/proseCheck.ts"])]

/-- `lake run applications`: Lean writes one draft application per theoretical use into `docs/patents`. -/
script applications do
  steps [("lake", #["build"]), ("lake", #["env", "lean", applicationsFile])]

/-- The Lean files that write rendered output; `lake run verify` runs each of them. -/
def leanTools : List String := [indexFile, applicationsFile, proseFile, theoremsFile, textbookFile, blueprintFile, nestedFile, catalogueFile, thousandFile, isoFile, configFile, sdkFile, cssFile, foldFile, pagesFile, addressFile, gapsFile]

/-- `lake run leanfiles`: no Lean file is skipped. Every `.lean` file the repository tracks is this lakefile, a module
the build compiles, a tool `lake run verify` runs, or evidence kept under `lean/`, which is named and never removed. -/
script leanfiles do
  let listed ← IO.Process.output { cmd := "git", args := #["ls-files", "*.lean"] }
  let files := (listed.stdout.splitOn "\n").filter (· != "")
  let unchecked := files.filter fun file =>
    !(file == "lakefile.lean" || file.startsWith "lean/Qpu/" || file == "lean/Qpu.lean" || file == "lean/Gate.lean" || file == "lean/GateBaseline.lean" || file == "lean/Names.lean" || file == "lean/NamesBaseline.lean" || file.startsWith "lean/Seal/" || file == "lean/SealTest.lean" || leanTools.contains file)
  -- `lean/` is kept as evidence: its files are named here on every run, and nothing is removed for the kernel's sake
  let evidence := unchecked.filter (·.startsWith "lean/")
  let skipped := unchecked.filter (!·.startsWith "lean/")
  -- the root imports every module that states theorems, so the index, the catalogue and the claims see all of them;
  -- the prose modules hold sentences, and the two modules with a `main` are roots of their own
  let root ← IO.FS.readFile "lean/Qpu.lean"
  let imported := (root.splitOn "\n").filterMap fun line => if line.startsWith "import " then some (line.drop 7).trimAscii.toString else none
  let unseen := files.filter fun file =>
    file.startsWith "lean/Qpu/" && !file.startsWith "lean/Qpu/General/Prose"
      && !["Qpu.Claims.Extract", "Qpu.General.ThousandMain"].contains (((file.drop "lean/".length).dropEnd 5).toString.replace "/" ".")
      && !imported.contains (((file.drop "lean/".length).dropEnd 5).toString.replace "/" ".")
  for file in unseen do IO.eprintln s!"{file}: the root Qpu.lean does not import this module, so its theorems are in no index and no claim"
  if !unseen.isEmpty then return 1
  for file in evidence do IO.println s!"{file}: kept as evidence, not checked by the kernel"
  for file in skipped do IO.eprintln s!"{file}: no build and no script checks this Lean file"
  IO.println s!"{files.length} Lean file(s), {evidence.length} kept as evidence and not checked, {skipped.length} skipped"
  return if skipped.isEmpty then 0 else 1

/-- `lake run verify`: everything the kernel and the rendered files must satisfy — the build, the claim manifest,
that no Lean file is skipped, the rendered-file check and the draft applications. This is what CI runs. -/
script verify do
  steps
    [ ("lake", #["build"])
    , ("lake", #["exe", "claims"])
    , ("lake", #["run", "leanfiles"])
    , ("lake", #["run", "check"])
    , ("lake", #["env", "lean", applicationsFile]) ]

/-- `lake run seed`: write the VitePress pages from the seeds Payload writes, and the draft applications and the
prose pages from Lean. -/
script seed do
  steps [("node", #["scripts/site.ts"]), ("lake", #["run", "applications"]), ("lake", #["env", "lean", proseFile]), ("lake", #["env", "lean", pagesFile])]

/-- `lake run build`: Mathlib's prebuilt build fetched, then `lake build` (`buildFetched`): the build the pipeline's lean step runs. -/
script build do
  buildFetched

/-- `lake run site`: write the pages, then build the VitePress site. -/
script site do
  steps [("lake", #["run", "seed"]), ("pnpm", #["exec", "vitepress", "build", "docs"])]

/-- `lake run test`: the TypeScript tests of the quantum tree, which read the files rendered from Lean. -/
script test do
  steps [("node", #["--test", "src/quantum/**/*_test.ts", "src/quantum/**/*.test.ts"])]

/-- `lake run deploy`: the Payload deploy stages (database, seed, check, app), as package.json states them. -/
script deploy do
  steps [("pnpm", #["run", "deploy"])]
