import Seal.Sha384
import Seal.Address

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

namespace Seal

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

/-- The register: K's 32 hex digits as a `Qpu.Address.register` — variant and version stamped as every address of the
tree is, a dashed RFC 9562 UUID with 122 free bits. -/
def register (ch : Channels) : String := Qpu.Address.register (hex ch.k)

/-- A byte string read as a big-endian natural number. -/
def toNat (b : ByteArray) : Nat := b.foldl (fun n x => n * 256 + x.toNat) 0

/-- A channel's hue in thousandths of a degree, from the 432 key. -/
def hueMilli (channel : ByteArray) : Nat := ((toNat channel % 432) * 360000) / 432

/-- A channel's hue in degrees with three decimals, e.g. `359.166`. -/
def hueText (channel : ByteArray) : String :=
  let n := hueMilli channel
  let frac := toString (n % 1000)
  s!"{n / 1000}.{"".pushn '0' (3 - frac.length)}{frac}"

/-- base64url without padding (RFC 4648 §5), as RFC 6920 writes a digest. -/
def base64url (b : ByteArray) : String := Id.run do
  let alphabet := "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".toList.toArray
  let mut out := ""
  let mut i := 0
  while i + 3 ≤ b.size do
    let n := b[i]!.toNat * 65536 + b[i+1]!.toNat * 256 + b[i+2]!.toNat
    out := out.push alphabet[n / 262144]! |>.push alphabet[n / 4096 % 64]! |>.push alphabet[n / 64 % 64]!
      |>.push alphabet[n % 64]!
    i := i + 3
  if b.size - i == 1 then
    let n := b[i]!.toNat * 65536
    out := out.push alphabet[n / 262144]! |>.push alphabet[n / 4096 % 64]!
  else if b.size - i == 2 then
    let n := b[i]!.toNat * 65536 + b[i+1]!.toNat * 256
    out := out.push alphabet[n / 262144]! |>.push alphabet[n / 4096 % 64]! |>.push alphabet[n / 64 % 64]!
  return out

/-- A SHA-384 digest as an RFC 6920 Named Information URI, with the IANA hash name `sha-384`. -/
def ni (digest : ByteArray) : String := "ni:///sha-384;" ++ base64url digest

/-- A register as an RFC 9562 UUID URN. -/
def urn (uuid : String) : String := "urn:uuid:" ++ uuid

end Seal
