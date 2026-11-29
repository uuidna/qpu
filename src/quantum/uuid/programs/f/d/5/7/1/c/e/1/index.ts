// Stateful hash-based signatures as ISO/IEC 14888-4 and NIST SP 800-208 standardise them: LMS and HSS of RFC 8554 over SHA-256, the
// post-quantum family whose security rests on the hash function alone. Pure and Worker-safe: the tree's own SHA-256, no randomness drawn.
// The state is the caller's: the one-time key index q is passed in and the next one handed back, so this code never signs twice with one
// one-time key; keys follow the pseudorandom derivation of RFC 8554 Appendix A from the caller's I and SEED.
import { sha256 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'

const N = 32
const D_PBLC = 0x8080, D_MESG = 0x8181, D_LEAF = 0x8282, D_INTR = 0x8383
/** The LM-OTS parameter sets of RFC 8554 table 1, by typecode: the Winternitz width, the chain count and the checksum's left shift. */
export const LMOTS_TYPES: Readonly<Record<number, { name: string; w: number; p: number; ls: number }>> = {
  1: { name: 'LMOTS_SHA256_N32_W1', w: 1, p: 265, ls: 7 },
  2: { name: 'LMOTS_SHA256_N32_W2', w: 2, p: 133, ls: 6 },
  3: { name: 'LMOTS_SHA256_N32_W4', w: 4, p: 67, ls: 4 },
  4: { name: 'LMOTS_SHA256_N32_W8', w: 8, p: 34, ls: 0 },
}
/** The LMS parameter sets of RFC 8554 table 2, by typecode: the tree height. */
export const LMS_TYPES: Readonly<Record<number, { name: string; h: number }>> = {
  5: { name: 'LMS_SHA256_M32_H5', h: 5 }, 6: { name: 'LMS_SHA256_M32_H10', h: 10 }, 7: { name: 'LMS_SHA256_M32_H15', h: 15 }, 8: { name: 'LMS_SHA256_M32_H20', h: 20 }, 9: { name: 'LMS_SHA256_M32_H25', h: 25 },
}

const u32 = (x: number): number[] => [(x >>> 24) & 255, (x >>> 16) & 255, (x >>> 8) & 255, x & 255]
const u16 = (x: number): number[] => [(x >>> 8) & 255, x & 255]
const readU32 = (b: Uint8Array, at: number): number => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0
const cat = (...parts: readonly (Uint8Array | readonly number[])[]): Uint8Array => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let at = 0
  for (const p of parts) { out.set(p, at); at += p.length }
  return out
}
const H = (...parts: readonly (Uint8Array | readonly number[])[]): Uint8Array => sha256(cat(...parts))
const same = (a: Uint8Array, b: Uint8Array): boolean => a.length === b.length && a.every((x, i) => x === b[i])
const otsOf = (type: number) => { const t = LMOTS_TYPES[type]; if (!t) throw new Error(proseFill(PROSE.quantumProcessingCryptoLms_otsType, type)); return t }
const lmsOf = (type: number) => { const t = LMS_TYPES[type]; if (!t) throw new Error(proseFill(PROSE.quantumProcessingCryptoLms_lmsType, type)); return t }

/** The w-bit digit i of S (RFC 8554 section 3.1.3). */
const coef = (S: Uint8Array, i: number, w: number): number => ((1 << w) - 1) & (S[Math.floor((i * w) / 8)]! >> (8 - (w * (i % (8 / w)) + w)))
/** The message digest with its checksum appended (RFC 8554 section 4.4). */
const digits = (Q: Uint8Array, w: number, ls: number): Uint8Array => {
  let sum = 0
  for (let i = 0; i < (N * 8) / w; i++) sum += (1 << w) - 1 - coef(Q, i, w)
  return cat(Q, u16((sum << ls) & 0xffff))
}
/** A Winternitz chain from step a to step b of chain i of one-time key q. */
const chain = (I: Uint8Array, q: number, i: number, a: number, b: number, x: Uint8Array): Uint8Array => {
  let tmp = x
  for (let j = a; j < b; j++) tmp = H(I, u32(q), u16(i), [j], tmp)
  return tmp
}
/** The secret chain start i of one-time key q, by RFC 8554 Appendix A. */
const secretOf = (I: Uint8Array, q: number, i: number, seed: Uint8Array): Uint8Array => H(I, u32(q), u16(i), [0xff], seed)

/** The LM-OTS public key K of one-time key q (RFC 8554 algorithm 1). */
export const otsPublicKey = (type: number, I: Uint8Array, q: number, seed: Uint8Array): Uint8Array => {
  const { w, p } = otsOf(type), ys: Uint8Array[] = []
  for (let i = 0; i < p; i++) ys.push(chain(I, q, i, 0, (1 << w) - 1, secretOf(I, q, i, seed)))
  return H(I, u32(q), u16(D_PBLC), ...ys)
}
/** The randomizer C of a signature when the caller names none: derived from the secret seed and q, so the signature is pure. */
const randomizerOf = (I: Uint8Array, q: number, seed: Uint8Array): Uint8Array => H(I, u32(q), u16(0xfffd), [0xff], seed)
/** An LM-OTS signature of a message under one-time key q (RFC 8554 algorithm 3). */
export const otsSign = (type: number, I: Uint8Array, q: number, seed: Uint8Array, message: Uint8Array, C = randomizerOf(I, q, seed)): Uint8Array => {
  const { w, p, ls } = otsOf(type), V = digits(H(I, u32(q), u16(D_MESG), C, message), w, ls), ys: Uint8Array[] = []
  for (let i = 0; i < p; i++) ys.push(chain(I, q, i, 0, coef(V, i, w), secretOf(I, q, i, seed)))
  return cat(u32(type), C, ...ys)
}
/** The public key an LM-OTS signature implies for a message (RFC 8554 algorithm 4b), or null when it is malformed. */
export const otsCandidate = (signature: Uint8Array, I: Uint8Array, q: number, message: Uint8Array, expected?: number): Uint8Array | null => {
  if (signature.length < 4) return null
  const type = readU32(signature, 0), t = LMOTS_TYPES[type]
  if (!t || (expected !== undefined && type !== expected) || signature.length !== 4 + N + t.p * N) return null
  const C = signature.subarray(4, 4 + N), V = digits(H(I, u32(q), u16(D_MESG), C, message), t.w, t.ls), zs: Uint8Array[] = []
  for (let i = 0; i < t.p; i++) zs.push(chain(I, q, i, coef(V, i, t.w), (1 << t.w) - 1, signature.subarray(4 + N + i * N, 4 + N + (i + 1) * N)))
  return H(I, u32(q), u16(D_PBLC), ...zs)
}

/** One LMS private key: its typecodes, its identifier I (16 bytes) and SEED (32 bytes), as RFC 8554 Appendix A names them. */
export type LmsKey = { lmsType: number; otsType: number; I: Uint8Array; seed: Uint8Array }
/** The whole Merkle tree of an LMS key, nodes 1 to 2^(h+1) − 1 (RFC 8554 section 5.3). */
const treeOf = (k: LmsKey): Uint8Array[] => {
  const { h } = lmsOf(k.lmsType), leaves = 1 << h, T: Uint8Array[] = new Array(2 * leaves)
  for (let q = 0; q < leaves; q++) T[leaves + q] = H(k.I, u32(leaves + q), u16(D_LEAF), otsPublicKey(k.otsType, k.I, q, k.seed))
  for (let r = leaves - 1; r >= 1; r--) T[r] = H(k.I, u32(r), u16(D_INTR), T[2 * r]!, T[2 * r + 1]!)
  return T
}
/** The LMS public key: lmsType, otsType, I and the root T[1] (RFC 8554 section 5.3). */
export const lmsPublicKey = (k: LmsKey): Uint8Array => cat(u32(k.lmsType), u32(k.otsType), k.I, treeOf(k)[1]!)
/** An LMS signature of a message with one-time key q, and the q the caller signs with next (RFC 8554 section 5.4.1). */
export const lmsSign = (k: LmsKey, q: number, message: Uint8Array, C?: Uint8Array): { signature: Uint8Array; next: number } => {
  const { h } = lmsOf(k.lmsType)
  if (!Number.isInteger(q) || q < 0 || q >= 1 << h) throw new Error(proseFill(PROSE.quantumProcessingCryptoLms_spent, q, (1 << h) - 1))
  const T = treeOf(k), path: Uint8Array[] = []
  for (let node = (1 << h) + q; node > 1; node >>= 1) path.push(T[node ^ 1]!)
  return { signature: cat(u32(q), otsSign(k.otsType, k.I, q, k.seed, message, C), u32(k.lmsType), ...path), next: q + 1 }
}
/** The length of the LMS signature at an offset, read from its typecodes, or null when they are not RFC 8554's. */
const lmsSignatureLength = (b: Uint8Array, at: number): number | null => {
  if (b.length < at + 8) return null
  const ots = LMOTS_TYPES[readU32(b, at + 4)]; if (!ots) return null
  const after = at + 4 + 4 + N + ots.p * N; if (b.length < after + 4) return null
  const lms = LMS_TYPES[readU32(b, after)]; return lms ? 4 + 4 + N + ots.p * N + 4 + lms.h * N : null
}
/** Whether an LMS signature verifies a message under an LMS public key (RFC 8554 algorithm 6a). */
export const lmsVerify = (publicKey: Uint8Array, message: Uint8Array, signature: Uint8Array): boolean => {
  if (publicKey.length !== 8 + 16 + N) return false
  const lmsType = readU32(publicKey, 0), otsType = readU32(publicKey, 4), lms = LMS_TYPES[lmsType], ots = LMOTS_TYPES[otsType]
  if (!lms || !ots || lmsSignatureLength(signature, 0) !== signature.length) return false
  const I = publicKey.subarray(8, 24), root = publicKey.subarray(24), q = readU32(signature, 0), otsEnd = 4 + 4 + N + ots.p * N
  if (q >= 1 << lms.h || readU32(signature, otsEnd) !== lmsType) return false
  const Kc = otsCandidate(signature.subarray(4, otsEnd), I, q, message, otsType); if (!Kc) return false
  let node = (1 << lms.h) + q, tmp = H(I, u32(node), u16(D_LEAF), Kc)
  for (let i = 0; node > 1; i++, node >>= 1) {
    const sibling = signature.subarray(otsEnd + 4 + i * N, otsEnd + 4 + (i + 1) * N)
    tmp = node % 2 === 1 ? H(I, u32(node >> 1), u16(D_INTR), sibling, tmp) : H(I, u32(node >> 1), u16(D_INTR), tmp, sibling)
  }
  return same(tmp, root)
}

/** The HSS public key of a chain of LMS keys: the level count and the top key's public key (RFC 8554 section 6.1). */
export const hssPublicKey = (levels: readonly LmsKey[]): Uint8Array => cat(u32(levels.length), lmsPublicKey(levels[0]!))
/** An HSS signature: each level signs the public key of the next with its one-time key, the last signs the message (RFC 8554 section 6.2).
 *  Each level's q is the caller's; a randomizer per level may be named, else it is derived from that level's seed. */
export const hssSign = (levels: readonly (LmsKey & { q: number; C?: Uint8Array })[], message: Uint8Array): { signature: Uint8Array; next: number[] } => {
  const parts: Uint8Array[] = [new Uint8Array(u32(levels.length - 1))]
  for (let i = 0; i < levels.length - 1; i++) parts.push(lmsSign(levels[i]!, levels[i]!.q, lmsPublicKey(levels[i + 1]!), levels[i]!.C).signature, lmsPublicKey(levels[i + 1]!))
  const last = levels.at(-1)!
  parts.push(lmsSign(last, last.q, message, last.C).signature)
  return { signature: cat(...parts), next: levels.map((l, i) => (i === levels.length - 1 ? l.q + 1 : l.q)) }
}
/** Whether an HSS signature verifies a message under an HSS public key (RFC 8554 algorithm 6b). */
export const hssVerify = (publicKey: Uint8Array, message: Uint8Array, signature: Uint8Array): boolean => {
  if (publicKey.length < 4 || signature.length < 4) return false
  const L = readU32(publicKey, 0), nspk = readU32(signature, 0)
  if (L < 1 || L > 8 || nspk + 1 !== L) return false
  let key = publicKey.subarray(4), at = 4
  for (let i = 0; i < nspk; i++) {
    const length = lmsSignatureLength(signature, at); if (length === null) return false
    const sig = signature.subarray(at, at + length), next = signature.subarray(at + length, at + length + 8 + 16 + N)
    if (next.length !== 8 + 16 + N || !lmsVerify(key, next, sig)) return false
    key = next; at += length + 8 + 16 + N
  }
  return lmsSignatureLength(signature, at) === signature.length - at && lmsVerify(key, message, signature.subarray(at))
}
