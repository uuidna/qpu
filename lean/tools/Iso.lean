import Lean
import Qpu

/-! # Iso

Lean writes the register of standards the code reads: the groups and terms of ISO/IEC 4879:2024, each term with the
theorem that witnesses it and that theorem's statement as the kernel accepted it, and every standard the tree names,
each with its witness or marked open, and the use cases the standards define, each with its witness, the door that
serves it and the arguments it calls the door with. A witness that is not a theorem the author declared stops the run: the register
cannot be written with a clause the kernel does not carry.

Run from the repository root: `lake env lean lean/tools/Iso.lean`.
The index is written to `.lake/build/iso-index.ts`; `lake run index` installs it and `lake run check` compares it. -/

open Lean Meta Iso

/-- The standards only a third party answers for: an accredited body's certificate, never a theorem of the tree, meets them. -/
def thirdParty : List String := ["ISO/IEC 17025:2017", "ISO/IEC 17065:2012"]

/-- A certificate an accredited body issued, recorded by the owner: the standard it is issued against, the body, the certificate's
identifier, its scope and its date (ISO 8601). -/
structure Certificate where
  standard : String
  body : String
  identifier : String
  scope : String
  issued : String

/-- The certificates the owner has recorded. None yet: a release waits until each standard in `thirdParty` has one (the author's choice,
2026-12-02: block until certified). -/
def certificates : List Certificate := []

/-- Text that Markdown and Vue read as text. -/
def plain (text : String) : String :=
  (((text.replace "&" "&amp;").replace "<" "&lt;").replace ">" "&gt;").replace "{{" "&#123;&#123;"

/-- A name as the environment holds it: the name itself or under `Iso`. A name the environment does not hold stops the run. -/
def resolve (env : Environment) (n : Name) : MetaM Name := do
  if env.contains n then return n
  if env.contains (`Iso ++ n) then return `Iso ++ n
  throwError "{n} is named as evidence and is not a theorem the environment holds"

/-- The requirement clauses ISO/IEC 17025:2017 and ISO/IEC 17065:2012 share (the common structure of the ISO/CASCO standards), each with
the theorems of the tree a body can examine as evidence for it. A clause is named by its heading; its text is the standard's own. -/
def clauseEvidence : List (String × String × List Name) :=
  [ ("4", "General requirements: impartiality and confidentiality", [`textbook_court_audits_repo])
  , ("5", "Structural requirements", [`lifecycle_processes_states, `architecture_view_correspondences])
  , ("6", "Resource requirements: equipment, metrological traceability", [`gum_rectangular, `not_before])
  , ("7", "Process requirements: methods, validation, uncertainty, technical records, reporting", [`test_suite_nonempty, `gum_rectangular, `textbook_sha256_fips_180_4, `textbook_ml_dsa_fips_204])
  , ("8", "Management system requirements", [`quality_clauses, `document_identification_states, `security_controls]) ]

/-- Where the conformity dossier is written: kept in the tree, so the release Zenodo archives under a DOI carries it. -/
def dossierOut : System.FilePath := "docs" / "certification" / "conformity-dossier.md"

/-- Where the rendered index is written. -/
def isoOut : System.FilePath := ".lake" / "build" / "iso-index.ts"

/-- The key code names a standard by: `iso` and the standard's number, its parts joined by `_`, the year left off
    (`ISO/IEC/IEEE 29119-3:2021` is `iso29119_3`), so the reference itself is written by Lean alone. -/
def isoKey (reference : String) : String :=
  "iso" ++ ((reference.dropWhile (fun c => !c.isDigit)).takeWhile (· != ':')).toString.map (fun c => if c == '-' then '_' else c)

#eval show MetaM Unit from do
  let declared ← Qpu.declaredTheorems
  -- a witness is a theorem the author declared: its name, its module and its statement
  let witnessed (name : Name) : MetaM (List (String × Json)) := do
    let some (_, module) := declared.find? (·.1 == name)
      | throwError "{name} is named as a witness and is not a theorem the author declared"
    let statement ← ppExpr (← getConstInfo name).type
    return [("witness", .str name.toString), ("module", .str module.toString), ("statement", .str (toString statement))]
  let mut clauseRows : Array Json := #[]
  for c in clauses do
    let sentence := s!"Clause {c.number} of {vocabulary}, {c.name}, is witnessed by the theorem {c.witness}, which the kernel accepted."
    clauseRows := clauseRows.push (Json.mkObj ([("clause", .str c.number), ("name", .str c.name), ("check", .str c.check), ("says", .str sentence)] ++ (← witnessed c.witness)))
  let mut standardRows : Array Json := #[]
  let mut open_ := 0
  for s in standards do
    match s.witness with
    | some name =>
      let sentence := s!"{s.reference} is witnessed by the theorem {name}, which states a fact the standard fixes and which the kernel accepted."
      standardRows := standardRows.push (Json.mkObj ([("reference", .str s.reference), ("says", .str sentence)] ++ (← witnessed name)))
    | none =>
      open_ := open_ + 1
      let sentence := s!"{s.reference} is named by the tree."
      standardRows := standardRows.push (Json.mkObj [("reference", .str s.reference), ("says", .str sentence), ("witness", .null)])
  for r in thirdParty do
    unless standards.any (·.reference == r) do throwError "{r} is a third-party standard the register does not name"
  for c in certificates do
    unless thirdParty.contains c.standard do throwError "a certificate is recorded against {c.standard}, which is not a third-party standard"
  -- every use case names a standard of the register, calls its door with JSON, and every application ISO/IEC 4879:2024
  -- defines (3.5 and 3.6) is a use case of it, in the order the standard numbers them
  let mut useCaseRows : Array Json := #[]
  for (standard, name, witness, door, call) in useCases do
    unless standards.any (·.reference == standard) do
      throwError "the use case {name} names {standard}, which is not a standard of the register"
    let arguments ← match Json.parse call with
      | .ok j => pure j
      | .error e => throwError "the use case {name} of {standard} calls {door} with arguments that are not JSON: {e}"
    let sentence := s!"{standard} defines the use case {name}, witnessed by the theorem {witness} and served by the door {door}."
    useCaseRows := useCaseRows.push (Json.mkObj ([("standard", .str standard), ("name", .str name), ("says", .str sentence)] ++ (← witnessed witness) ++ [("door", .str door), ("arguments", arguments)]))
  let applications := (clauses.filter (·.group ≥ 5)).map (·.name)
  let used := (useCases.filter (·.1 == vocabulary)).map (·.2.1)
  unless used == applications do
    throwError "the applications of {vocabulary} are {applications}, and its use cases are {used}"
  let groupRows := groups.map fun (g, title, n) => Json.mkObj [("group", .str s!"3.{g}"), ("title", .str title), ("terms", .num n)]
  let references := Json.arr (standards.map fun s => Json.str s.reference).toArray
  let keyed := standards.map fun s => (isoKey s.reference, s.reference)
  unless (keyed.map (·.1)).eraseDups.length == keyed.length do
    throwError "two standards share a key: {keyed.map (·.1)}"
  let isoMap := Json.mkObj (keyed.map fun (k, r) => (k, Json.str r))
  let sentence := s!"The tree names {standards.length} standards: {standards.length - open_} have a theorem that states a fact the standard fixes. Each of the {clauses.length} terms of {vocabulary} has a theorem the kernel accepted."
  let text := "\n".intercalate (
    [ "// GENERATED by lake run index from Qpu.General.Iso. Do not edit: Lean is the author and the kernel decides."
    , "/** The vocabulary standard whose terms the register holds. */"
    , s!"export const ISO_VOCABULARY = {(Json.str vocabulary).compress} as const"
    , "/** What the register holds, in Lean's own counts. */"
    , s!"export const ISO_SAYS = {(Json.str sentence).compress}"
    , "/** The groups of the vocabulary standard, each with the number of its terms. */"
    , s!"export const ISO_GROUPS: readonly \{ group: string; title: string; terms: number }[] = {(Json.arr groupRows.toArray).compress}"
    , "/** Every term of the vocabulary standard: its clause, its name, the check the processor runs for it, and the theorem that witnesses it with its statement. */"
    , "export const ISO_CLAUSES: readonly { clause: string; name: string; check: string; says: string; witness: string; module: string; statement: string }[] = [" ]
    ++ clauseRows.toList.map (fun row => s!"  {row.compress},") ++
    [ "]"
    , "/** Every standard the tree names, in the order Lean lists them. */"
    , s!"export const ISO_DIMENSIONS = {references.compress} as const"
    , "/** Every standard the tree names, by its key: code names a standard by the key and Lean alone writes its reference. */"
    , s!"export const ISO = {isoMap.compress} as const"
    , "/** Every standard the tree names, with the theorem that states a fact it fixes, where the tree holds one. */"
    , "export const ISO_STANDARDS: readonly { reference: string; says: string; witness: string | null; module?: string; statement?: string }[] = [" ]
    ++ standardRows.toList.map (fun row => s!"  {row.compress},") ++
    [ "]"
    , "/** Every use case the standards define: its standard, its name, the theorem that witnesses it with its statement, and the door that serves it with the arguments it is called with. */"
    , "export const ISO_USE_CASES: readonly { standard: string; name: string; says: string; witness: string; module: string; statement: string; door: string; arguments: Record<string, unknown> }[] = [" ]
    ++ useCaseRows.toList.map (fun row => s!"  {row.compress},") ++
    [ "]"
    , "/** The standards only a third party answers for: an accredited body's certificate meets them, never a theorem of the tree. */"
    , s!"export const ISO_THIRD_PARTY = {(Json.arr (thirdParty.map Json.str).toArray).compress} as const"
    , "/** The certificates the owner has recorded, each against one standard: the body, its identifier, its scope and its date. */"
    , "export const ISO_CERTIFICATES: readonly { standard: string; body: string; identifier: string; scope: string; issued: string }[] = "
      ++ (Json.arr (certificates.map fun c => Json.mkObj [("standard", .str c.standard), ("body", .str c.body), ("identifier", .str c.identifier), ("scope", .str c.scope), ("issued", .str c.issued)]).toArray).compress
    , "" ])
  -- the conformity dossier, for an accredited certification body: every standard with what meets it, the clauses with their evidence
  let env ← getEnv
  let mut statusRows : Array String := #[]
  for s in standards do
    match s.witness with
    | some w => statusRows := statusRows.push s!"| {s.reference} | `{w}` | met by a theorem |"
    | none =>
      let status := match certificates.find? (·.standard == s.reference) with
        | some c => s!"certificate {c.identifier} by {c.body}, {c.issued}, scope: {c.scope}"
        | none => if thirdParty.contains s.reference then "open: an accredited body's certificate is owed" else "open: a witness is owed"
      statusRows := statusRows.push s!"| {s.reference} | none | {status} |"
  let mut requirementRows : Array String := #[]
  for (clause, heading, names) in clauseEvidence do
    let mut cited : Array String := #[]
    for n in names do cited := cited.push s!"`{← resolve env n}`"
    requirementRows := requirementRows.push s!"| {clause} | {heading} | {", ".intercalate cited.toList} |"
  let dossier :=
    [ "---", "title: \"Conformity dossier\"", "description: \"Each ISO standard the register names, with what meets it, for an accredited certification body\"", "kind: conformity-dossier", "---", ""
    , "# Conformity dossier", ""
    , "> For an accredited certification body. It names each standard the register holds and what meets it in the tree: a theorem the Lean kernel"
    , "> accepted, or a certificate the owner recorded. It is evidence for an assessment, not a certification: a body decides conformity, and"
    , s!"> a release waits until {", ".intercalate thirdParty} each carry a recorded certificate.", ""
    , "## Standards", "", "| Standard | Witness | Status |", "|---|---|---|" ]
    ++ statusRows.toList ++ [ ""
    , "## Requirement clauses of ISO/IEC 17025:2017 and ISO/IEC 17065:2012", ""
    , "Both standards share the ISO/CASCO structure of requirement clauses 4 to 8. Each clause is named by its heading with the theorems a body can examine as evidence; the clause text is the standard's own.", ""
    , "| Clause | Heading | Evidence |", "|---|---|---|" ]
    ++ requirementRows.toList ++ [ "", "## Certificates", "" ]
    ++ (if certificates.isEmpty then [ "None recorded yet." ] else certificates.map fun c => s!"- {c.standard}: {c.identifier} by {c.body}, issued {c.issued}, scope: {c.scope}")
    ++ [ "" ]
  IO.FS.createDirAll ("docs" / "certification")
  IO.FS.writeFile dossierOut ("\n".intercalate dossier)
  IO.FS.createDirAll (".lake" / "build")
  IO.FS.writeFile isoOut text
  IO.println s!"wrote {clauseRows.size} clause(s), all witnessed, {standardRows.size} standard(s), {standardRows.size - open_} witnessed, and {useCaseRows.size} use case(s), to {isoOut}"
