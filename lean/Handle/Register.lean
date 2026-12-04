import Handle.Sha384
import Handle.Address

/-! # Register and hue

A 48-byte SHA-384 digest is three 16-byte thirds named C, M and Y, with `K = C ⊕ M ⊕ Y`, so each channel is
recomputable from the other three (D3). The register is K stamped exactly as `Qpu.Address.stamp` stamps every address
of the tree: an ISO/IEC 9834-8 UUID of 122 free qubits. K adds no entropy (`textbook_referer_binds_not_entropy`), and
2^122 registers give about 2^61 collision work, so the digest, never the register, is the witness. Each channel's hue
comes from the 432 key: `hueMilli X = ((X mod 432) * 360000) / 432`. -/

/-- Byte-wise combination of two byte strings, as long as the shorter one. -/
def ByteArray.zipWith (f : UInt8 → UInt8 → UInt8) (a b : ByteArray) : ByteArray := Id.run do
  let mut out := ByteArray.emptyWithCapacity (min a.size b.size)
  for i in [0:min a.size b.size] do
    out := out.push (f a[i]! b[i]!)
  return out

namespace Handle

/-- The four colour channels of a digest: three 16-byte thirds and their exclusive or. -/
structure Channels where
  c : ByteArray
  m : ByteArray
  y : ByteArray
  k : ByteArray
  deriving BEq, Inhabited

/-- The channels of a 48-byte digest: C, M and Y are its thirds in order, `K = C ⊕ M ⊕ Y`. -/
def channels (digest : ByteArray) : Channels :=
  let c := digest.extract 0 16
  let m := digest.extract 16 32
  let y := digest.extract 32 48
  { c, m, y, k := ByteArray.zipWith (· ^^^ ·) c (ByteArray.zipWith (· ^^^ ·) m y) }

/-- The register: K's 32 hex digits stamped as every address of the tree is stamped, a dashed UUID. -/
def register (ch : Channels) : String := Qpu.Address.stamp (hex ch.k)

/-- A byte string read as a big-endian natural number. -/
def toNat (b : ByteArray) : Nat := b.foldl (fun n x => n * 256 + x.toNat) 0

/-- A channel's hue in thousandths of a degree, from the 432 key. -/
def hueMilli (channel : ByteArray) : Nat := ((toNat channel % 432) * 360000) / 432

/-- A channel's hue in degrees with three decimals, e.g. `359.166`. -/
def hueText (channel : ByteArray) : String :=
  let n := hueMilli channel
  let frac := toString (n % 1000)
  s!"{n / 1000}.{"".pushn '0' (3 - frac.length)}{frac}"

end Handle
