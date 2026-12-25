import Lean
import Qpu
import Tex
import AuthorClaims
import GateBaseline

/-! # Theorems

Lean writes the theorem index: every theorem the author declared (`Qpu.declaredTheorems`), with the statement the
kernel accepted, the axioms it rests on and its inline doc, and every module's doc. The TypeScript reads this index.

Run from the repository root: `lake env lean lean/tools/Theorems.lean`.
The index is written to `.lake/build/theorems-index.ts`; `lake run index` installs it and `lake run check` compares it. -/

open Lean Meta

/-- Where the rendered index is written. -/
def theoremsOut : System.FilePath := ".lake" / "build" / "theorems-index.ts"

/-- Collect every declared Qpu theorem referenced by `roots`, walking through compiler-generated auxiliary proofs. -/
private partial def kernelDeps (env : Environment) (self : Name) (declaredSet : Std.HashSet Name)
    (roots : List Name) (visited : Std.HashSet Name := {}) (acc : Std.HashSet String := {}) : Std.HashSet String :=
  match roots with
  | [] => acc
  | c :: rest =>
    if visited.contains c then kernelDeps env self declaredSet rest visited acc else
    let visited := visited.insert c
    if c != self && declaredSet.contains c then
      kernelDeps env self declaredSet rest visited (acc.insert c.toString)
    else
      match env.find? c with
      | some (.thmInfo ti) =>
        if (`Qpu).isPrefixOf ((env.getModuleIdxFor? c).map (env.header.modules[·.toNat]!.module) |>.getD .anonymous) then
          kernelDeps env self declaredSet (ti.value.getUsedConstants.toList ++ rest) visited acc
        else kernelDeps env self declaredSet rest visited acc
      | _ => kernelDeps env self declaredSet rest visited acc

#eval show MetaM Unit from do
  let env ← getEnv
  let declared ← Qpu.declaredTheorems
  let declaredSet : Std.HashSet Name := declared.foldl (fun s (n, _) => s.insert n) {}
  let (all, compilerWritten) ← Qpu.theoremCounts
  let mut rows : Array String := #[]
  let mut novelties : Array Json := #[]
  let mut sorried := 0
  -- the theorems whose meaning does not reach the libraries, as the meaning gate names them; every other theorem's proof reaches a Mathlib
  -- theorem or a named theorem of Lean core, Batteries or Std, or is a novelty the gate admits
  let unbound : Std.HashSet String := meaningBaseline.foldl (fun s v => if v.startsWith "theorem " then s.insert ((v.drop 8).takeWhile (· != ':')).toString else s) {}
  let mut typeset : Std.HashMap String String := {}
  let mut hashed : Std.HashMap String Expr := {}
  let mut handleTypes : Std.HashMap String Expr := {}
  let mut byHandle : Std.HashMap String (Array String) := {}
  -- the modules the declared theorems live in, so the count has one author: the kernel, not a literal in a door
  let mut theoremModules : Std.HashSet String := {}
  for (name, module) in declared do
    theoremModules := theoremModules.insert module.toString
    let info ← getConstInfo name
    let statement := (toString (← ppExpr info.type)).replace "\n" " "
    let tex := texOf statement
    -- a sign the table does not typeset would reach the reader as it is: the index is not written
    if let some sign := tex.toList.find? (·.toNat > 127) then throwError s!"{name}: the sign {sign} has no TeX command: nothing is written"
    -- the formula names its statement and no other, so what is drawn from it is drawn from that statement alone
    if let some other := typeset.get? tex then
      if other != statement then throwError s!"{name}: two statements are typeset alike ({tex}): nothing is written"
    typeset := typeset.insert tex statement
    -- the address is Lean's algebra alone, never text: four structural term hashes of thirty-two bits each fill the 128 bits of an
    -- ISO/IEC 9834-8 address, 122 qubits free and 6 fixed by the stamp (Qpu.Verify.Uuid.fold_128_to_122_fiber): the statement's term,
    -- the proof's term, and the statement terms of the constants each uses, folded by mixHash
    let valueExpr : Option Expr := match info with | .thmInfo ti => some ti.value | _ => none
    let foldTypes (cs : Array Name) : UInt64 := cs.foldl (fun acc c => mixHash acc ((env.find? c).map (·.type.hash) |>.getD 0)) 7
    let hex8 (h : UInt64) : String := let d := Nat.toDigits 16 (h.toNat % 4294967296); String.ofList (List.replicate (8 - d.length) '0' ++ d)
    let handle := hex8 info.type.hash
    let hex := handle ++ hex8 ((valueExpr.map (·.hash)).getD 0) ++ hex8 (foldTypes info.type.getUsedConstants) ++ hex8 (foldTypes ((valueExpr.map (·.getUsedConstants)).getD #[]))
    if let some other := handleTypes.get? handle then
      if other != info.type then throwError s!"{name}: two different terms share the handle {handle}: nothing is written"
    handleTypes := handleTypes.insert handle info.type
    byHandle := byHandle.insert handle ((byHandle.getD handle #[]).push name.toString)
    if let some other := hashed.get? hex then
      if other != info.type then throwError s!"{name}: two different terms share the address {hex}: nothing is written"
    hashed := hashed.insert hex info.type
    let axioms ← collectAxioms name
    if axioms.contains ``sorryAx then sorried := sorried + 1
    let valConsts := match info with | .thmInfo ti => ti.value.getUsedConstants | _ => #[]
    let depSet := kernelDeps env name declaredSet (info.type.getUsedConstants.toList ++ valConsts.toList)
    let deps := depSet.toArray.qsort (· < ·)
    let doc := ((← findDocString? env name).getD "").trimAscii.toString
    let fields : List (String × Json) :=
      [("key", .str name.toString), ("module", .str module.toString), ("handle", .str handle), ("hex", .str hex), ("statement", .str statement), ("tex", .str tex), ("axioms", .arr (axioms.map fun a => Json.str a.toString)), ("deps", .arr (deps.map Json.str)), ("bound", .bool (!unbound.contains name.toString))]
      ++ (if doc.isEmpty then [] else [("doc", .str (doc.replace "\n" " "))])
    -- a novelty, a theorem with no Mathlib equivalent, with the doc that cites its prior-art dossier
    if noveltyAttr.hasTag env name then novelties := novelties.push (Json.mkObj [("key", .str name.toString), ("doc", .str doc)])
    -- the fields in the order the readers know them
    rows := rows.push ("  {" ++ ", ".intercalate (fields.map fun (key, value) => s!"{(Json.str key).compress}: {value.compress}") ++ "},")
  if sorried > 0 then throwError s!"{sorried} declared theorem(s) rest on sorry: nothing is written"
  let uniqueEntries := (byHandle.toList.toArray.qsort (·.1 < ·.1)).map fun (handle, keys) =>
    let canonical := (keys.find? (fun k => !k.startsWith "textbook_")).getD keys[0]!
    let aliases := (keys.filter (· != canonical)).qsort (· < ·)
    let obj := Json.mkObj [("handle", .str handle), ("key", .str canonical), ("aliases", .arr (aliases.map Json.str))]
    s!"  {obj.compress},"
  let mut docs : Array String := #[]
  for module in env.header.moduleNames do
    if (`Qpu).isPrefixOf module then
      if let some found := getModuleDoc? env module then
        docs := docs.push s!"  {(Json.str module.toString).compress}: {(Json.str ("\n".intercalate (found.toList.map (·.doc)))).compress},"
  let claims := Json.arr <| authorClaims.toArray.map fun c =>
    Json.mkObj [("name", .str c.name), ("claim", .str c.claim), ("theorems", .arr (c.theorems.toArray.map (.str ·.toString)))]
  let text := "\n".intercalate (
    [ "// GENERATED by lake run index from the Lean environment. Do not edit: Lean is the author and the kernel decides."
    , s!"export const KERNEL_THEOREMS = {all}"
    , s!"export const GENERATED_LEMMAS = {compilerWritten}"
    , "/** the modules the declared theorems live in, as the kernel counts them: every audit reads this and none states a number of its own */"
    , s!"export const THEOREM_MODULES = {theoremModules.size}"
    , "/** the declared theorems that rest on sorry, as the kernel counts them: the index is written only when there are none */"
    , s!"export const SORRIED = {sorried}"
    , "/** each theorem the author declared, with its unique 8-hex handle, statement, that statement as TeX, the axioms the kernel says it depends on, its kernel entanglement dependencies, whether the meaning gate binds it to the libraries (a proof reaching a library theorem, or an admitted novelty), and its inline doc when it has one */"
    , "export const THEOREMS: readonly { key: string; module: string; handle: string; hex: string; statement: string; tex: string; axioms: readonly string[]; deps: readonly string[]; bound: boolean; doc?: string }[] = [" ]
    ++ rows.toList ++
    [ "]"
    , "export const THEOREM_KEYS: ReadonlySet<string> = new Set(THEOREMS.map((t) => t.key))"
    , "/** unique theorem index keyed by unique 8-hex statement handles, one canonical entry per alpha-equivalent proposition */"
    , "export const UNIQUE_THEOREM_HANDLES: readonly { handle: string; key: string; aliases: readonly string[] }[] = [" ]
    ++ uniqueEntries.toList ++
    [ "]"
    , "const _THEOREM_BY_KEY = new Map(THEOREMS.map((t) => [t.key, t] as const))"
    , "export const UNIQUE_THEOREMS: readonly ((typeof THEOREMS)[number] & { aliases: readonly string[] })[] = UNIQUE_THEOREM_HANDLES.map((u) => ({ ..._THEOREM_BY_KEY.get(u.key)!, aliases: u.aliases }))"
    , "export const THEOREM_HANDLES: ReadonlySet<string> = new Set(UNIQUE_THEOREM_HANDLES.map((u) => u.handle))"
    , "export const THEOREM_BY_HANDLE: ReadonlyMap<string, (typeof UNIQUE_THEOREMS)[number]> = new Map(UNIQUE_THEOREMS.map((u) => [u.handle, u]))"
    , "export const HANDLE_OF_THEOREM: ReadonlyMap<string, string> = new Map(THEOREMS.map((t) => [t.key, t.handle]))"
    , "/** every novelty: a theorem the gate admits as its own statement, with no Mathlib equivalent, and the doc citing its dossier */"
    , s!"export const NOVELTIES: readonly \{ key: string; doc: string }[] = {(Json.arr novelties).compress}"
    , "/** the author's claims (authorClaims), each in the author's words with the theorems the kernel holds for it */"
    , s!"export const AUTHOR_CLAIMS: readonly \{ name: string; claim: string; theorems: readonly string[] }[] = {claims.compress}"
    , "/** each Qpu module's doc, as the kernel environment holds it */"
    , "export const MODULE_DOCS: Readonly<Record<string, string>> = {" ]
    ++ docs.toList ++ [ "}", "" ])
  IO.FS.createDirAll (".lake" / "build")
  IO.FS.writeFile theoremsOut text
  IO.println s!"wrote {declared.size} declared theorem(s) ({uniqueEntries.size} unique handles) of {all} kernel theorem(s), {compilerWritten} written by the compiler, to {theoremsOut}"
