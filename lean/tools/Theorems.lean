import Lean
import Qpu
import Tex
import AuthorClaims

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

/-- The module a constant was declared in, or anonymous when the environment has none for it. -/
private def moduleOf (env : Environment) (c : Name) : Name :=
  (env.getModuleIdxFor? c).map (env.header.modules[·.toNat]!.module) |>.getD .anonymous

/-- Whether a proof reaches a theorem of Mathlib: the constants of the proof are walked, descending
    through the theorems of this tree, and each is asked which module declared it. Nothing is read
    from a list, so a theorem added today is measured like any other. -/
private partial def reachesMathlib (env : Environment) (roots : List Name)
    (visited : Std.HashSet Name := {}) : Bool :=
  match roots with
  | [] => false
  | c :: rest =>
    if visited.contains c then reachesMathlib env rest visited else
    let visited := visited.insert c
    if (`Mathlib).isPrefixOf (moduleOf env c) then true
    else match env.find? c with
      | some (.thmInfo ti) =>
        if (`Qpu).isPrefixOf (moduleOf env c) then
          reachesMathlib env (ti.value.getUsedConstants.toList ++ rest) visited
        else reachesMathlib env rest visited
      | _ => reachesMathlib env rest visited

#eval show MetaM Unit from do
  let env ← getEnv
  let declared ← Qpu.declaredTheorems
  let declaredSet : Std.HashSet Name := declared.foldl (fun s (n, _) => s.insert n) {}
  let (all, compilerWritten) ← Qpu.theoremCounts
  let mut rows : Array String := #[]
  let mut novelties : Array Json := #[]
  let mut sorried := 0
  let mut typeset : Std.HashMap String String := {}
  let mut hashed : Std.HashMap String Expr := {}
  -- one statement under many names: the guard below refuses two statements that typeset alike, and cannot see this
  -- direction at all, since identical statements pass its test. Counted and named here, never refused.
  let mut statedBy : Std.HashMap String Name := {}
  let mut restated : Array Json := #[]
  for (name, module) in declared do
    let info ← getConstInfo name
    -- whether this proof reaches Mathlib, measured from the proof itself and not read from a frozen
    -- list: a decided statement with no library dependency reaches nothing, and the row says so.
    -- A theorem keeps its proof in thmInfo. `value!` panics for a theorem and yields the Inhabited
    -- dummy expression, which uses no constants at all, so the proof is read from the constructor.
    let bound := reachesMathlib env (match info with | .thmInfo ti => ti.value.getUsedConstants.toList | _ => [])
    let statement := (toString (← ppExpr info.type)).replace "\n" " "
    let tex := texOf statement
    -- a sign the table does not typeset would reach the reader as it is: the index is not written
    if let some sign := tex.toList.find? (·.toNat > 127) then throwError s!"{name}: the sign {sign} has no TeX command: nothing is written"
    -- the formula names its statement and no other, so what is drawn from it is drawn from that statement alone
    if let some other := typeset.get? tex then
      if other != statement then throwError s!"{name}: two statements are typeset alike ({tex}): nothing is written"
    typeset := typeset.insert tex statement
    if let some first := statedBy.get? statement then
      restated := restated.push (Json.mkObj [("key", .str name.toString), ("same", .str first.toString)])
    else statedBy := statedBy.insert statement name
    -- a closed comparison of naturals: whnf reduces each side whole, to a raw literal, so a reader compares
    -- the value the kernel decided and never its rendering. rawNatLit? reads that form and nat? does not,
    -- which is why nat? after a reduction answers none even for a bare numeral. A side that will not reduce
    -- to a literal is left out, never guessed at.
    let sideOf (e : Expr) : MetaM (Option Nat) := do pure (← whnf e).rawNatLit?
    let natSides (a b : Expr) : MetaM (Option (Nat × Nat)) := do
      let l ← sideOf a
      let r ← sideOf b
      pure (l.bind fun l => r.map fun r => (l, r))
    let compared : Option (String × Nat × Nat) ← do
      match info.type.getAppFnArgs with
      | (``LT.lt, #[ty, _, a, b]) =>
        if ty.isConstOf ``Nat then pure ((← natSides a b).map fun (l, r) => ("<", l, r)) else pure none
      | (``LE.le, #[ty, _, a, b]) =>
        if ty.isConstOf ``Nat then pure ((← natSides a b).map fun (l, r) => ("≤", l, r)) else pure none
      | _ => pure none
    -- the address is Lean's algebra alone, never text: four structural term hashes of thirty-two bits each fill the 128 bits of an
    -- ISO/IEC 9834-8 address, 122 qubits free and 6 fixed by the stamp (Qpu.Verify.Uuid.fold_128_to_122_fiber): the statement's term,
    -- the proof's term, and the statement terms of the constants each uses, folded by mixHash
    let valueExpr : Option Expr := match info with | .thmInfo ti => some ti.value | _ => none
    let foldTypes (cs : Array Name) : UInt64 := cs.foldl (fun acc c => mixHash acc ((env.find? c).map (·.type.hash) |>.getD 0)) 7
    let hex8 (h : UInt64) : String := let d := Nat.toDigits 16 (h.toNat % 4294967296); String.ofList (List.replicate (8 - d.length) '0' ++ d)
    let hex := hex8 info.type.hash ++ hex8 ((valueExpr.map (·.hash)).getD 0) ++ hex8 (foldTypes info.type.getUsedConstants) ++ hex8 (foldTypes ((valueExpr.map (·.getUsedConstants)).getD #[]))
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
      [("key", .str name.toString), ("module", .str module.toString), ("hex", .str hex), ("statement", .str statement), ("tex", .str tex), ("axioms", .arr (axioms.map fun a => Json.str a.toString)), ("deps", .arr (deps.map Json.str)), ("bound", .bool bound)]
      ++ (match compared with
          | some (op, l, r) => [("op", .str op), ("lhs", .str (toString l)), ("rhs", .str (toString r))]
          | none => [])
      ++ (if doc.isEmpty then [] else [("doc", .str (doc.replace "\n" " "))])
    -- a novelty, a theorem with no Mathlib equivalent, with the doc that cites its prior-art dossier
    if noveltyAttr.hasTag env name then novelties := novelties.push (Json.mkObj [("key", .str name.toString), ("doc", .str doc)])
    -- the fields in the order the readers know them
    rows := rows.push ("  {" ++ ", ".intercalate (fields.map fun (key, value) => s!"{(Json.str key).compress}: {value.compress}") ++ "},")
  if sorried > 0 then throwError s!"{sorried} declared theorem(s) rest on sorry: nothing is written"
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
    , "/** the declared theorems that rest on sorry, as the kernel counts them: the index is written only when there are none */"
    , s!"export const SORRIED = {sorried}"
    , "/** each theorem the author declared, with its statement, that statement as TeX, the axioms the kernel says it depends on, its kernel entanglement dependencies, whether the meaning gate binds it to the libraries (a proof reaching a library theorem, or an admitted novelty), and its inline doc when it has one */"
    , "export const THEOREMS: readonly { key: string; module: string; hex: string; statement: string; tex: string; axioms: readonly string[]; deps: readonly string[]; bound: boolean; op?: string; lhs?: string; rhs?: string; doc?: string }[] = [" ]
    ++ rows.toList ++
    [ "]"
    , "export const THEOREM_KEYS: ReadonlySet<string> = new Set(THEOREMS.map((t) => t.key))"
    , "/** one statement under many names: each later name with the earlier name that states the same thing. The typeset guard cannot see these, because identical statements pass its test. */"
    , s!"export const RESTATED: readonly \{ key: string; same: string }[] = {(Json.arr restated).compress}"
    , s!"export const RESTATEMENTS = {restated.size}"
    , "/** every novelty: a theorem the gate admits as its own statement, with no Mathlib equivalent, and the doc citing its dossier */"
    , s!"export const NOVELTIES: readonly \{ key: string; doc: string }[] = {(Json.arr novelties).compress}"
    , "/** the author's claims (authorClaims), each in the author's words with the theorems the kernel holds for it */"
    , s!"export const AUTHOR_CLAIMS: readonly \{ name: string; claim: string; theorems: readonly string[] }[] = {claims.compress}"
    , "/** each Qpu module's doc, as the kernel environment holds it */"
    , "export const MODULE_DOCS: Readonly<Record<string, string>> = {" ]
    ++ docs.toList ++ [ "}", "" ])
  IO.FS.createDirAll (".lake" / "build")
  IO.FS.writeFile theoremsOut text
  IO.println s!"wrote {declared.size} declared theorem(s) of {all} kernel theorem(s), {compilerWritten} written by the compiler, to {theoremsOut}"
