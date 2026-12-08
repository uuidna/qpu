import Lean
import Seal.Encode

/-! # Exported nodes

Every Merkle node of a declaration, for recomputing its seal outside Lean (C5, the `seal` door's `kernel` mode). The walk
follows `specs/seal-encoding.md` node by node; a constant occurrence's child is read from the memo the table already
filled, so the export hashes nothing twice. Each declaration's top node is checked against the encoder's own digest:
an export that disagrees with `Seal.declDigest` is an error, never a file. -/

open Lean

namespace Seal

/-- The nodes of a level, children first, and its digest. -/
partial def levelNodes (params : List Name) : Level → Array Node × ByteArray
  | .zero => wrap #[] "levelZero" [] Tag.levelZero .empty #[]
  | .succ l => let (ns, d) := levelNodes params l; wrap ns "levelSucc" [] Tag.levelSucc .empty #[d]
  | .max a b =>
    let (na, da) := levelNodes params a; let (nb, db) := levelNodes params b
    wrap (na ++ nb) "levelMax" [] Tag.levelMax .empty #[da, db]
  | .imax a b =>
    let (na, da) := levelNodes params a; let (nb, db) := levelNodes params b
    wrap (na ++ nb) "levelIMax" [] Tag.levelIMax .empty #[da, db]
  | .param n => wrap #[] "levelParam" [("position", params.idxOf n)] Tag.levelParam (int (params.idxOf n)) #[]
  | .mvar _ => wrap #[] "levelParam" [("position", params.length)] Tag.levelParam (int params.length) #[]
where
  wrap (ns : Array Node) (kind : String) (info : List (String × Json)) (tag : UInt8) (fields : ByteArray)
      (children : Array ByteArray) : Array Node × ByteArray :=
    let n : Node := { tag, fields, children, kind, info }
    (ns.push n, n.digest)

private structure ExportState where
  seen : Std.HashMap ExprStructEq ByteArray := {}
  log : Array Node := #[]

private abbrev ExportM := StateT ExportState (Except String)

private def emit (kind : String) (info : List (String × Json)) (tag : UInt8) (fields : ByteArray)
    (children : Array ByteArray) : ExportM ByteArray := do
  let n : Node := { tag, fields, children, kind, info }
  modify fun s => { s with log := s.log.push n }
  return n.digest

private def levelsOf (params : List Name) (ls : List Level) : ExportM (Array ByteArray) := do
  let mut ds := #[]
  for l in ls do
    let (ns, d) := levelNodes params l
    modify fun s => { s with log := s.log ++ ns }
    ds := ds.push d
  return ds

private partial def termNodes (memo : Memo) (params : List Name) (members : Array Name) (e : Expr) :
    ExportM ByteArray := do
  if let some d := (← get).seen[(e : ExprStructEq)]? then return d
  let go := termNodes memo params members
  let known (n : Name) : ExportM ByteArray := match memo[n]? with
    | some d => pure d
    | none => throw s!"{n} has no digest in the memo"
  let d ← match e with
    | .bvar i => emit "bvar" [("index", i)] Tag.bvar (int i) #[]
    | .sort l => do emit "sort" [] Tag.sort .empty (← levelsOf params [l])
    | .const n ls => do
      let levels ← levelsOf params ls
      match members.findIdx? (· == n) with
      | some i => emit "blockRef" [("member", i)] Tag.blockRef (int i) levels
      | none => emit "const" [] Tag.const .empty (#[← known n] ++ levels)
    | .app f a => do emit "app" [] Tag.app .empty #[← go f, ← go a]
    | .lam _ t b _ => do emit "lam" [] Tag.lam .empty #[← go t, ← go b]
    | .forallE _ t b _ => do emit "forallE" [] Tag.forallE .empty #[← go t, ← go b]
    | .letE _ t v b _ => do emit "letE" [] Tag.letE .empty #[← go t, ← go v, ← go b]
    | .lit (.natVal n) => emit "litNat" [("value", toString n)] Tag.litNat (bigNat n) #[]
    | .lit (.strVal s) => emit "litStr" [("value", s)] Tag.litStr (str s) #[]
    | .mdata _ b => go b
    | .proj s i b => do emit "proj" [("field", i)] Tag.proj (int i) #[← known s, ← go b]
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
    types.foldl (fun acc v => acc ++ int v.ctors.length) .empty ++ ByteArray.mk #[unsafeByte first.isUnsafe]
  let info : List (String × Json) := [("levelParams", first.levelParams.length), ("params", first.numParams),
    ("types", types.length), ("ctors", toJson (types.map (·.ctors.length))), ("unsafe", toJson (unsafeByte first.isUnsafe).toNat)]
  return (← emit "block" info Tag.block fields children, members)

/-- Every node of declaration `n`, children before parents, its own node last. `memo` must hold the digest of every
constant `n` refers to (the table's memo does); the top node must agree with `memo[n]`. -/
def nodesOf (env : Environment) (memo : Memo) (n : Name) : Except String (Array Node) := do
  let some info := env.find? n | throw s!"unknown constant {n}"
  let ps := info.levelParams
  let lp := int ps.length
  -- a level parameter's position depends on the parameter list, so the subterm cache starts empty for each list
  let fresh : ExportM Unit := modify fun s => { s with seen := {} }
  let t (e : Expr) : ExportM ByteArray := termNodes memo ps #[] e
  let lpn : List (String × Json) := [("levelParams", ps.length)]
  let act : ExportM ByteArray := match info with
    | .thmInfo v => do emit "theorem" lpn Tag.thm lp #[← t v.type, ← t v.value]
    | .defnInfo v => do
      emit "definition" (lpn ++ [("safety", toJson (safetyByte v.safety).toNat)]) Tag.defn (lp ++ ByteArray.mk #[safetyByte v.safety])
        #[← t v.type, ← t v.value]
    | .axiomInfo v => do
      emit "axiom" (lpn ++ [("unsafe", toJson (unsafeByte v.isUnsafe).toNat)]) Tag.ax (lp ++ ByteArray.mk #[unsafeByte v.isUnsafe])
        #[← t v.type]
    | .opaqueInfo v => do
      emit "opaque" (lpn ++ [("unsafe", toJson (unsafeByte v.isUnsafe).toNat)]) Tag.opaq (lp ++ ByteArray.mk #[unsafeByte v.isUnsafe])
        #[← t v.type, ← t v.value]
    | .quotInfo v => do
      let kind : UInt8 := match v.kind with | .type => 0 | .ctor => 1 | .lift => 2 | .ind => 3
      emit "quot" (lpn ++ [("quotKind", toJson kind.toNat)]) Tag.quot (lp ++ ByteArray.mk #[kind]) #[← t v.type]
    | .inductInfo v => do
      let (b, members) ← blockNodes env memo v.all
      emit "inductive" [("member", members.idxOf n)] Tag.induct (int (members.idxOf n)) #[b]
    | .ctorInfo v => do
      let some (.inductInfo iv) := env.find? v.induct | throw s!"{n}: no inductive {v.induct}"
      let (b, members) ← blockNodes env memo iv.all
      emit "constructor" [("member", members.idxOf n)] Tag.ctor (int (members.idxOf n)) #[b]
    | .recInfo v => do
      let (b, members) ← blockNodes env memo v.all
      fresh
      emit "recursor" lpn Tag.recursor lp #[b, ← termNodes memo ps members.toArray v.type]
  let (top, s) ← act.run {}
  if memo[n]? != some top then throw s!"{n}: the exported nodes disagree with the encoder"
  return s.log

/-- A node in its neutral form, one JSON object: its digest, its kind, the values its fields encode and its children
in hex. No tag or field bytes: an outside implementation encodes them itself from `specs/seal-encoding.md`. -/
def Node.json (node : Node) : Json :=
  Json.mkObj ([("digest", (hex node.digest : Json)), ("kind", (node.kind : Json))] ++ node.info ++
    [("children", toJson (node.children.map hex))])

end Seal
