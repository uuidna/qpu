import Lean
import Std.Data.HashMap
import Seal.Sha384

/-! # Canonical Merkle encoding

Every kernel term, level and declaration gets a digest that depends on its algebra only: no declaration name, binder
name, docstring or source position enters it (C1). A node's digest is SHA-384(tag ‖ fields ‖ child digests); a constant
occurrence's child is the referenced declaration's own digest, so a reference is the thing referred to, never its name.
`specs/seal-encoding.md` is the published form of this file. -/

open Lean

namespace Seal

/-- A cache of declaration digests keyed by name. It is a cache, never a reference: no digest reads a name. -/
abbrev Memo := Std.HashMap Name ByteArray

-- The tag byte of each node kind (`specs/seal-encoding.md` §2).
namespace Tag
def bvar : UInt8 := 0x01
def sort : UInt8 := 0x02
def const : UInt8 := 0x03
def app : UInt8 := 0x04
def lam : UInt8 := 0x05
def forallE : UInt8 := 0x06
def letE : UInt8 := 0x07
def litNat : UInt8 := 0x08
def litStr : UInt8 := 0x09
def proj : UInt8 := 0x0a
def blockRef : UInt8 := 0x0b
def levelZero : UInt8 := 0x10
def levelSucc : UInt8 := 0x11
def levelMax : UInt8 := 0x12
def levelIMax : UInt8 := 0x13
def levelParam : UInt8 := 0x14
def thm : UInt8 := 0x20
def defn : UInt8 := 0x21
def ax : UInt8 := 0x22
def opaq : UInt8 := 0x23
def block : UInt8 := 0x24
def induct : UInt8 := 0x25
def ctor : UInt8 := 0x26
def recursor : UInt8 := 0x27
def quot : UInt8 := 0x28
end Tag

/-- An unsigned integer: a 1-byte length, then its minimal big-endian bytes (zero has length 0). -/
def int (n : Nat) : ByteArray := Id.run do
  let mut bytes : List UInt8 := []
  let mut x := n
  while x > 0 do
    bytes := (x % 256).toUInt8 :: bytes
    x := x / 256
  return ByteArray.mk (#[bytes.length.toUInt8] ++ bytes.toArray)

/-- A 4-byte big-endian length. -/
def len4 (n : Nat) : ByteArray :=
  ByteArray.mk #[(n >>> 24).toUInt8, (n >>> 16).toUInt8, (n >>> 8).toUInt8, n.toUInt8]

/-- A natural-number literal: a 4-byte length, then its minimal big-endian bytes. -/
def bigNat (n : Nat) : ByteArray := Id.run do
  let mut out : List UInt8 := []
  let mut x := n
  while x > 0 do
    out := (x % 256).toUInt8 :: out
    x := x / 256
  return len4 out.length ++ ByteArray.mk out.toArray

/-- A string: a 4-byte length, then its UTF-8 bytes. -/
def str (s : String) : ByteArray := len4 s.toUTF8.size ++ s.toUTF8

/-- One Merkle node. `kind` and `info` are its neutral form (`specs/seal-encoding.md` §7): the node kind and the
values its fields encode, from which an outside implementation recomputes `tag ‖ fields` on its own. -/
structure Node where
  tag : UInt8
  fields : ByteArray
  children : Array ByteArray
  kind : String := ""
  info : List (String × Json) := []

/-- The digest of a node: SHA-384(tag ‖ fields ‖ child digests). -/
def Node.digest (n : Node) : ByteArray :=
  Sha384.digest (n.children.foldl (· ++ ·) (ByteArray.mk #[n.tag] ++ n.fields))

private def node (tag : UInt8) (fields : ByteArray) (children : Array ByteArray) : ByteArray :=
  Node.digest { tag, fields, children }

/-- The safety byte of a definition: 0 safe, 1 unsafe, 2 partial. -/
def safetyByte : DefinitionSafety → UInt8
  | .safe => 0 | .unsafe => 1 | .partial => 2

/-- The unsafe byte of an axiom, opaque or inductive block: 0 safe, 1 unsafe. -/
def unsafeByte (isUnsafe : Bool) : UInt8 := if isUnsafe then 1 else 0

/-- The digest of a universe level; a parameter is its position in the declaration's parameter list. -/
partial def levelDigest (params : List Name) : Level → ByteArray
  | .zero => node Tag.levelZero .empty #[]
  | .succ l => node Tag.levelSucc .empty #[levelDigest params l]
  | .max a b => node Tag.levelMax .empty #[levelDigest params a, levelDigest params b]
  | .imax a b => node Tag.levelIMax .empty #[levelDigest params a, levelDigest params b]
  | .param n => node Tag.levelParam (int (params.idxOf n)) #[]
  -- a checked environment holds no level metavariable; one past the parameters keeps it apart from them
  | .mvar _ => node Tag.levelParam (int params.length) #[]

/-- The context one declaration's terms are encoded in: its level parameters and, inside an inductive block, the
block's members (types, then each type's constructors), which are referred to by position, never by name. -/
structure Ctx where
  env : Environment
  params : List Name
  members : Array Name := #[]
  visiting : List Name := []
  /-- Digests already known, read and never written: a parallel task's own results go to its state. -/
  base : Memo := {}

/-- The subterm cache, keyed by `Expr.equal`: `Expr`'s own `==` ignores binder annotations, which the digest reads. -/
abbrev EncM := StateT (Std.HashMap ExprStructEq ByteArray) (StateT Memo (Except String))

private def blockKey (n : Name) : Name := .str n "‹block›"

mutual

/-- The digest of a term in context, memoised per subterm so shared subterms are hashed once. -/
partial def termDigest (ctx : Ctx) (e : Expr) : EncM ByteArray := do
  if let some d := (← get)[(e : ExprStructEq)]? then return d
  let d ← termNode ctx e
  modify (·.insert (e : ExprStructEq) d)
  return d

/-- One term node's digest, its children through `termDigest`. -/
partial def termNode (ctx : Ctx) (e : Expr) : EncM ByteArray := do
  match e with
  | .bvar i => return node Tag.bvar (int i) #[]
  | .sort l => return node Tag.sort .empty #[levelDigest ctx.params l]
  | .const n ls =>
    let levels := (ls.map (levelDigest ctx.params)).toArray
    match ctx.members.findIdx? (· == n) with
    | some i => return node Tag.blockRef (int i) levels
    | none => return node Tag.const .empty (#[← declDigestIn ctx.env ctx.base ctx.visiting n] ++ levels)
  | .app f a => return node Tag.app .empty #[← termDigest ctx f, ← termDigest ctx a]
  -- binder names and binder info are dropped (spec §1): they affect elaboration, not the logic
  | .lam _ t b _ => return node Tag.lam .empty #[← termDigest ctx t, ← termDigest ctx b]
  | .forallE _ t b _ => return node Tag.forallE .empty #[← termDigest ctx t, ← termDigest ctx b]
  | .letE _ t v b _ => return node Tag.letE .empty #[← termDigest ctx t, ← termDigest ctx v, ← termDigest ctx b]
  | .lit (.natVal n) => return node Tag.litNat (bigNat n) #[]
  | .lit (.strVal s) => return node Tag.litStr (str s) #[]
  | .mdata _ b => termDigest ctx b
  | .proj s i b => return node Tag.proj (int i) #[← declDigestIn ctx.env ctx.base ctx.visiting s, ← termDigest ctx b]
  | .fvar _ => throw "a free variable has no algebraic digest"
  | .mvar _ => throw "a metavariable has no algebraic digest"

/-- The digest of a declaration, through the memo; a cycle (an unsafe self-reference) is an error. -/
partial def declDigestIn (env : Environment) (base : Memo) (visiting : List Name) (n : Name) :
    StateT Memo (Except String) ByteArray := do
  if let some d := base[n]? then return d
  if let some d := (← get)[n]? then return d
  if visiting.contains n then throw s!"cycle through {n}"
  let some info := env.find? n | throw s!"unknown constant {n}"
  let d ← declNode env base (n :: visiting) n info
  modify (·.insert n d)
  return d

/-- One declaration's digest: its kind, level-parameter count, statement and proof or value. -/
partial def declNode (env : Environment) (base : Memo) (visiting : List Name) (n : Name) (info : ConstantInfo) :
    StateT Memo (Except String) ByteArray := do
  let top : Ctx := { env, params := info.levelParams, visiting, base }
  let run (ctx : Ctx) (e : Expr) : StateT Memo (Except String) ByteArray := (termDigest ctx e).run' {}
  let lp := int info.levelParams.length
  match info with
  | .thmInfo v => return node Tag.thm lp #[← run top v.type, ← run top v.value]
  | .defnInfo v =>
    return node Tag.defn (lp ++ ByteArray.mk #[safetyByte v.safety])
      #[← run top v.type, ← run top v.value]
  | .axiomInfo v => return node Tag.ax (lp ++ ByteArray.mk #[unsafeByte v.isUnsafe]) #[← run top v.type]
  | .opaqueInfo v => return node Tag.opaq (lp ++ ByteArray.mk #[unsafeByte v.isUnsafe]) #[← run top v.type, ← run top v.value]
  | .quotInfo v =>
    let kind : UInt8 := match v.kind with | .type => 0 | .ctor => 1 | .lift => 2 | .ind => 3
    return node Tag.quot (lp ++ ByteArray.mk #[kind]) #[← run top v.type]
  | .inductInfo v =>
    let (b, members) ← blockDigest env base visiting v.all
    return node Tag.induct (int (members.idxOf n)) #[b]
  | .ctorInfo v =>
    let some (.inductInfo iv) := env.find? v.induct | throw s!"{n}: no inductive {v.induct}"
    let (b, members) ← blockDigest env base visiting iv.all
    return node Tag.ctor (int (members.idxOf n)) #[b]
  | .recInfo v =>
    let (b, members) ← blockDigest env base visiting v.all
    return node Tag.recursor lp #[b, ← run { top with members := members.toArray } v.type]

/-- The digest of an inductive block and its members in order: each type, then its constructors. -/
partial def blockDigest (env : Environment) (base : Memo) (visiting : List Name) (all : List Name) :
    StateT Memo (Except String) (ByteArray × List Name) := do
  let types ← all.mapM fun t => do
    let some (.inductInfo v) := env.find? t | throw s!"no inductive {t}"
    pure v
  let members := all ++ types.flatMap (·.ctors)
  let key := blockKey (all.headD .anonymous)
  if let some d := base[key]? then return (d, members)
  if let some d := (← get)[key]? then return (d, members)
  let some first := types.head? | throw "empty inductive block"
  let ctx : Ctx := { env, params := first.levelParams, members := members.toArray, visiting := key :: visiting, base }
  let run (e : Expr) : StateT Memo (Except String) ByteArray := (termDigest ctx e).run' {}
  let mut children : Array ByteArray := #[]
  for v in types do
    children := children.push (← run v.type)
    for c in v.ctors do
      let some (.ctorInfo cv) := env.find? c | throw s!"no constructor {c}"
      children := children.push (← run cv.type)
  let fields := int first.levelParams.length ++ int first.numParams ++ int types.length ++
    types.foldl (fun acc v => acc ++ int v.ctors.length) .empty ++ ByteArray.mk #[unsafeByte first.isUnsafe]
  let d := node Tag.block fields children
  modify (·.insert key d)
  return (d, members)

end

/-- The digest of a term in a declaration with level parameters `params`. -/
def exprDigest (env : Environment) (params : List Name) (e : Expr) : StateT Memo (Except String) ByteArray :=
  (termDigest { env, params } e).run' {}

/-- The digest of a declaration: its statement and its proof or value (Option B), never its name. -/
def declDigest (env : Environment) (n : Name) : StateT Memo (Except String) ByteArray :=
  declDigestIn env {} [] n

/-- A declaration's digest over digests already known in `base`, which is only read: the state collects what this call
adds, so parallel calls share one `base` without copying it. -/
def declDigestWith (base : Memo) (env : Environment) (n : Name) : StateT Memo (Except String) ByteArray :=
  declDigestIn env base [] n

end Seal
