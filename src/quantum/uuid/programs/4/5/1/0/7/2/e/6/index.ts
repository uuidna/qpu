// ISO/IEC 14888-2, digital signatures with appendix whose security rests on integer factorization, as RSASSA-PKCS1-v1_5 verifies one
// (RFC 8017 §8.2.2): s^e mod n is 00 01 FF…FF 00, the DigestInfo of the hash, the digest of the message; every digest by the seal (FIPS
// 180-4). Its meaning is the kernel's: Iso.rsa_verifies, (m^e)^d = m for a unit m of ZMod n when e·d ≡ 1 modulo φ(n).
import { hex, sha256, sha512 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'

/** The unsigned integer a big-endian byte string writes. */
export const bigOf = (b: Uint8Array): bigint => (b.length ? BigInt(`0x${hex(b)}`) : 0n)
const modPow = (b: bigint, e: bigint, m: bigint) => { let r = 1n; b %= m; while (e > 0n) { if (e & 1n) r = (r * b) % m; b = (b * b) % m; e >>= 1n } return r }
/** The DigestInfo prefixes of RFC 8017 §9.2 note 1, by hash, and the hash itself, by the seal. */
const DIGESTS = { sha256: { info: '3031300d060960864801650304020105000420', of: sha256 }, sha512: { info: '3051300d060960864801650304020305000440', of: sha512 } } as const
export type RsaHash = keyof typeof DIGESTS
/** RSASSA-PKCS1-v1_5 verification of a signature over a message under a public key (n, e), by the hash named. */
export const rsaVerifies = (key: { n: bigint; e: bigint }, signature: Uint8Array, hash: RsaHash | null, message: Uint8Array): boolean => {
  if (!hash) return false
  const k = (key.n.toString(16).length + 1) >> 1, t = DIGESTS[hash].info + hex(DIGESTS[hash].of(message))
  return signature.length === k && modPow(bigOf(signature), key.e, key.n).toString(16).padStart(k * 2, '0') === `0001${'ff'.repeat(k - 3 - t.length / 2)}00${t}`
}
