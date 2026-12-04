import Lean
import Handle.Encode

/-! # Exported nodes

Every Merkle node of a declaration, for recomputing its handle outside Lean (C5, `scripts/handles.ts`). The walk
follows `specs/handle-encoding.md` node by node; a constant occurrence's child is read from the memo the table already
filled, so the export hashes nothing twice. Each declaration's top node is checked against the encoder's own digest:
an export that disagrees with `Handle.declDigest` is an error, never a file. -/

open Lean

namespace Handle

/-- The nodes of a level, children first, and its digest. -/
partial def levelNodes (params : List Name) : Level → Array Node × ByteArray
  | .zero => leaf Tag.levelZero .empty #[]
  | .succ l => let (ns, d) := levelNodes params l; wrap ns Tag.levelSucc .empty #[d]
  | .max a b =>
    let (na, da) := levelNodes params a; let (nb, db) := levelNodes params b
    wrap (na ++ nb) Tag.levelMax .empty #[da, db]
  | .imax a b =>
    let (na, da) := levelNodes params a; let (nb, db) := levelNodes params b
    wrap (na ++ nb) Tag.levelIMax .empty #[da, db]
  | .param n => leaf Tag.levelParam (int (params.idxOf n)) #[]
  | .mvar _ => leaf Tag.levelParam (int params.length) #[]
where
  leaf (tag : UInt8) (fields : ByteArray) (children : Array ByteArray) : Array Node × ByteArray :=
    let n : Node := { tag, fields, children }
    (#[n], n.digest)
  wrap (ns : Array Node) (tag : UInt8) (fields : ByteArray) (children : Array ByteArray) : Array Node × ByteArray :=
    let n : Node := { tag, fields, children }
    (ns.push n, n.digest)

private structure ExportState where
  seen : Std.HashMap ExprStructEq ByteArray := {}
  log : Array Node := #[]

private abbrev ExportM := StateT ExportState (Except String)

private def emit (tag : UInt8) (fields : ByteArray) (children : Array ByteArray) : ExportM ByteArray := do
  let n : Node := { tag, fields, children }
  modify fun s => { s with log := s.log.push n }
  return n.digest

private def levelsOf (params : List Name) (ls : List Level) : ExportM (Array ByteArray) := do
  let mut ds := #[]
  for l in ls do
    let (ns, d) := levelNodes params l
    modify fun s => { s with log := s.log ++ ns }
    ds := ds.push d
  return ds

private def binderByte' : BinderInfo → UInt8
  | .default => 0 | .implicit => 1 | .strictImplicit => 2 | .instImplicit => 3

private partial def termNodes (memo : Memo) (params : List Name) (members : Array Name) (e : Expr) :
    ExportM ByteArray := do
  if let some d := (← get).seen[(e : ExprStructEq)]? then return d
  let go := termNodes memo params members
  let known (n : Name) : ExportM ByteArray := match memo[n]? with
    | some d => pure d
    | none => throw s!"{n} has no digest in the memo"
  let d ← match e with
    | .bvar i => emit Tag.bvar (int i) #[]
    | .sort l => do emit Tag.sort .empty (← levelsOf params [l])
    | .const n ls => do
      let levels ← levelsOf params ls
      match members.findIdx? (· == n) with
      | some i => emit Tag.blockRef (int i) levels
      | none => emit Tag.const .empty (#[← known n] ++ levels)
    | .app f a => do emit Tag.app .empty #[← go f, ← go a]
    | .lam _ t b bi => do emit Tag.lam (ByteArray.mk #[binderByte' bi]) #[← go t, ← go b]
    | .forallE _ t b bi => do emit Tag.forallE (ByteArray.mk #[binderByte' bi]) #[← go t, ← go b]
    | .letE _ t v b _ => do emit Tag.letE .empty #[← go t, ← go v, ← go b]
    | .lit (.natVal n) => emit Tag.litNat (bigNat n) #[]
    | .lit (.strVal s) => emit Tag.litStr (str s) #[]
    | .mdata _ b => go b
    | .proj s i b => do emit Tag.proj (int i) #[← known s, ← go b]
    | .fvar _ => throw "a free variable has no algebraic digest"
    | .mvar _ => throw "a metavariable has no algebraic digest"
  modify fun s => { s with seen := s.seen.insert (e : ExprStructEq) d }
  return d

private def blockNodes (env : Environment) (memo : Memo) (all : List Name) : ExportM (ByteArray × List Name) := do
  let types ← all.mapM fun t => match env.find? t with
    | some (.inductInfo v) => pure v
    | _ => throw s!"no inductive {t}"
  let members := all ++ types.flatMap (·.ctors)
  let some first := types.head? | throw "empty inductive block"
  let mut children := #[]
  for v in types do
    children := children.push (← termNodes memo first.levelParams members.toArray v.type)
    for c in v.ctors do
      let some (.ctorInfo cv) := env.find? c | throw s!"no constructor {c}"
      children := children.push (← termNodes memo first.levelParams members.toArray cv.type)
  let fields := int first.levelParams.length ++ int first.numParams ++ int types.length ++
    types.foldl (fun acc v => acc ++ int v.ctors.length) .empty
  return (← emit Tag.block fields children, members)

/-- Every node of declaration `n`, children before parents, its own node last. `memo` must hold the digest of every
constant `n` refers to (the table's memo does); the top node must agree with `memo[n]`. -/
def nodesOf (env : Environment) (memo : Memo) (n : Name) : Except String (Array Node) := do
  let some info := env.find? n | throw s!"unknown constant {n}"
  let ps := info.levelParams
  let lp := int ps.length
  let t := termNodes memo ps #[]
  let act : ExportM ByteArray := match info with
    | .thmInfo v => do emit Tag.thm lp #[← t v.type, ← t v.value]
    | .defnInfo v => do
      emit Tag.defn (lp ++ ByteArray.mk #[if v.safety == .safe then 0 else 1]) #[← t v.type, ← t v.value]
    | .axiomInfo v => do emit Tag.ax (lp ++ ByteArray.mk #[if v.isUnsafe then 1 else 0]) #[← t v.type]
    | .opaqueInfo v => do emit Tag.opaq lp #[← t v.type, ← t v.value]
    | .quotInfo v => do
      let kind : UInt8 := match v.kind with | .type => 0 | .ctor => 1 | .lift => 2 | .ind => 3
      emit Tag.quot (lp ++ ByteArray.mk #[kind]) #[← t v.type]
    | .inductInfo v => do
      let (b, members) ← blockNodes env memo v.all
      emit Tag.induct (int (members.idxOf n)) #[b]
    | .ctorInfo v => do
      let some (.inductInfo iv) := env.find? v.induct | throw s!"{n}: no inductive {v.induct}"
      let (b, members) ← blockNodes env memo iv.all
      emit Tag.ctor (int (members.idxOf n)) #[b]
    | .recInfo v => do
      let (b, members) ← blockNodes env memo v.all
      emit Tag.recursor lp #[b, ← termNodes memo ps members.toArray v.type]
  let (top, s) ← act.run {}
  if memo[n]? != some top then throw s!"{n}: the exported nodes disagree with the encoder"
  return s.log

/-- A node as one JSON object: its digest, tag, fields and children in hex. -/
def Node.json (node : Node) : Json :=
  Json.mkObj [("digest", hex node.digest), ("tag", node.tag.toNat), ("fields", hex node.fields),
    ("children", toJson (node.children.map hex))]

end Handle
