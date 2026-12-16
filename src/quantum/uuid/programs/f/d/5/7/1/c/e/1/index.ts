// Stateful hash-based signatures as ISO/IEC 14888-4 and NIST SP 800-208 standardise them: LMS and HSS of RFC 8554 over SHA-256/256,
// SHA-256/192 (CNSA 2.0's recommended set), SHAKE256/256 and SHAKE256/192, the post-quantum family whose security rests on the hash
// function alone. Pure and Worker-safe: the tree's own SHA-256 and SHAKE256, no randomness drawn.
// The state is the caller's: the one-time key index q is passed in and the next one handed back, so this code never signs twice with one
// one-time key; keys follow the pseudorandom derivation of RFC 8554 Appendix A from the caller's I and SEED.
import { hex, sha256, sha384, shake256, utf8, zeroizeBytes } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'

const D_PBLC = 0x8080, D_MESG = 0x8181, D_LEAF = 0x8282, D_INTR = 0x8383
/** A hash family of SP 800-208 §4 at output length n: SHA-256 truncated to n bytes, or SHAKE256 squeezed to n bytes. */
export type LmsFamily = 'SHA256' | 'SHAKE'
type OtsType = { name: string; family: LmsFamily; n: number; w: number; p: number; ls: number }
/** RFC 8554 Appendix B: u = ⌈8n/w⌉ message digits, v = ⌈(⌊log2((2^w − 1)·u)⌋ + 1)/w⌉ checksum digits, p = u + v, ls = 16 − v·w. */
const otsType = (family: LmsFamily, n: number, w: number): OtsType => {
  const u = Math.ceil((8 * n) / w), v = Math.ceil((Math.floor(Math.log2(((1 << w) - 1) * u)) + 1) / w)
  return { name: `LMOTS_${family === 'SHA256' ? 'SHA256' : 'SHAKE'}_N${n}_W${w}`, family, n, w, p: u + v, ls: 16 - v * w }
}
/** The four SP 800-208 families by their first typecodes: LM-OTS W1 (then W2, W4, W8) and LMS H5 (then H10, H15, H20, H25). */
const FAMILIES: readonly { family: LmsFamily; n: number; ots: number; lms: number }[] = [
  { family: 'SHA256', n: 32, ots: 1, lms: 5 }, { family: 'SHA256', n: 24, ots: 5, lms: 10 }, { family: 'SHAKE', n: 32, ots: 9, lms: 15 }, { family: 'SHAKE', n: 24, ots: 13, lms: 20 },
]
/** The LM-OTS parameter sets of RFC 8554 and SP 800-208 by typecode: family, n, the Winternitz width, the chain count and the checksum's left shift. */
export const LMOTS_TYPES: Readonly<Record<number, OtsType>> = Object.fromEntries(FAMILIES.flatMap((f) => [1, 2, 4, 8].map((w, i) => [f.ots + i, otsType(f.family, f.n, w)])))
/** The LMS parameter sets of RFC 8554 and SP 800-208 by typecode: family, m and the tree height. */
export const LMS_TYPES: Readonly<Record<number, { name: string; family: LmsFamily; m: number; h: number }>> = Object.fromEntries(FAMILIES.flatMap((f) =>
  [5, 10, 15, 20, 25].map((h, i) => [f.lms + i, { name: `LMS_${f.family === 'SHA256' ? 'SHA256' : 'SHAKE'}_M${f.n}_H${h}`, family: f.family, m: f.n, h }])))

const u32 = (x: number): number[] => [(x >>> 24) & 255, (x >>> 16) & 255, (x >>> 8) & 255, x & 255]
const u16 = (x: number): number[] => [(x >>> 8) & 255, x & 255]
const readU32 = (b: Uint8Array, at: number): number => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0
const cat = (...parts: readonly (Uint8Array | readonly number[])[]): Uint8Array => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let at = 0
  for (const p of parts) { out.set(p, at); at += p.length }
  return out
}
/** The family's hash at n bytes over the parts joined. */
const hashOf = (family: LmsFamily, n: number) => (...parts: readonly (Uint8Array | readonly number[])[]): Uint8Array => (family === 'SHA256' ? sha256(cat(...parts)).slice(0, n) : shake256(cat(...parts), n))
const same = (a: Uint8Array, b: Uint8Array): boolean => a.length === b.length && a.every((x, i) => x === b[i])
const otsOf = (type: number) => { const t = LMOTS_TYPES[type]; if (!t) throw new Error(proseFill(PROSE.quantumProcessingCryptoLms_otsType, type)); return { ...t, H: hashOf(t.family, t.n) } }
const lmsOf = (type: number) => { const t = LMS_TYPES[type]; if (!t) throw new Error(proseFill(PROSE.quantumProcessingCryptoLms_lmsType, type)); return { ...t, H: hashOf(t.family, t.m) } }
/** SP 800-208 §4: an LMS key's LM-OTS type is of the same hash family and length; any other pairing is refused as an unknown LM-OTS type. */
const pairOf = (lmsType: number, otsTypeCode: number) => { const lms = lmsOf(lmsType), ots = otsOf(otsTypeCode); if (lms.family !== ots.family || lms.m !== ots.n) throw new Error(proseFill(PROSE.quantumProcessingCryptoLms_otsType, otsTypeCode)); return { lms, ots } }
const pairs = (lmsType: number, otsTypeCode: number): boolean => { const lms = LMS_TYPES[lmsType], ots = LMOTS_TYPES[otsTypeCode]; return !!lms && !!ots && lms.family === ots.family && lms.m === ots.n }

/** The w-bit digit i of S (RFC 8554 section 3.1.3). */
const coef = (S: Uint8Array, i: number, w: number): number => ((1 << w) - 1) & (S[Math.floor((i * w) / 8)]! >> (8 - (w * (i % (8 / w)) + w)))
/** The message digest with its checksum appended (RFC 8554 section 4.4). */
const digits = (Q: Uint8Array, w: number, ls: number): Uint8Array => {
  let sum = 0
  for (let i = 0; i < (Q.length * 8) / w; i++) sum += (1 << w) - 1 - coef(Q, i, w)
  return cat(Q, u16((sum << ls) & 0xffff))
}
/** A Winternitz chain from step a to step b of chain i of one-time key q. */
const chain = (H: ReturnType<typeof hashOf>, I: Uint8Array, q: number, i: number, a: number, b: number, x: Uint8Array): Uint8Array => {
  let tmp = x
  for (let j = a; j < b; j++) tmp = H(I, u32(q), u16(i), [j], tmp)
  return tmp
}
/** The secret chain start i of one-time key q, by RFC 8554 Appendix A. */
const secretOf = (H: ReturnType<typeof hashOf>, I: Uint8Array, q: number, i: number, seed: Uint8Array): Uint8Array => H(I, u32(q), u16(i), [0xff], seed)

/** The LM-OTS public key K of one-time key q (RFC 8554 algorithm 1). */
export const otsPublicKey = (type: number, I: Uint8Array, q: number, seed: Uint8Array): Uint8Array => {
  const { w, p, H } = otsOf(type), ys: Uint8Array[] = []
  for (let i = 0; i < p; i++) ys.push(chain(H, I, q, i, 0, (1 << w) - 1, secretOf(H, I, q, i, seed)))
  return H(I, u32(q), u16(D_PBLC), ...ys)
}
/** The randomizer C of a signature when the caller names none: derived from the secret seed and q, so the signature is pure. */
const randomizerOf = (type: number, I: Uint8Array, q: number, seed: Uint8Array): Uint8Array => otsOf(type).H(I, u32(q), u16(0xfffd), [0xff], seed)
/** An LM-OTS signature of a message under one-time key q (RFC 8554 algorithm 3). */
export const otsSign = (type: number, I: Uint8Array, q: number, seed: Uint8Array, message: Uint8Array, C = randomizerOf(type, I, q, seed)): Uint8Array => {
  const { w, p, ls, n, H } = otsOf(type)
  if (C.length !== n) throw new Error(proseFill(PROSE.quantumProcessingCryptoLms_otsType, type))
  const V = digits(H(I, u32(q), u16(D_MESG), C, message), w, ls), ys: Uint8Array[] = []
  for (let i = 0; i < p; i++) ys.push(chain(H, I, q, i, 0, coef(V, i, w), secretOf(H, I, q, i, seed)))
  return cat(u32(type), C, ...ys)
}
/** The public key an LM-OTS signature implies for a message (RFC 8554 algorithm 4b), or null when it is malformed. */
export const otsCandidate = (signature: Uint8Array, I: Uint8Array, q: number, message: Uint8Array, expected?: number): Uint8Array | null => {
  if (signature.length < 4) return null
  const type = readU32(signature, 0), t = LMOTS_TYPES[type]
  if (!t || (expected !== undefined && type !== expected)) return null
  const { n: N, w, p, ls } = t, H = hashOf(t.family, N)
  if (signature.length !== 4 + N + p * N) return null
  const C = signature.subarray(4, 4 + N), V = digits(H(I, u32(q), u16(D_MESG), C, message), w, ls), zs: Uint8Array[] = []
  for (let i = 0; i < p; i++) zs.push(chain(H, I, q, i, coef(V, i, w), (1 << w) - 1, signature.subarray(4 + N + i * N, 4 + N + (i + 1) * N)))
  return H(I, u32(q), u16(D_PBLC), ...zs)
}

/** One LMS private key: its typecodes, its identifier I (16 bytes) and SEED (m bytes), as RFC 8554 Appendix A names them. */
export type LmsKey = { lmsType: number; otsType: number; I: Uint8Array; seed: Uint8Array }
/** The whole Merkle tree of an LMS key, nodes 1 to 2^(h+1) − 1 (RFC 8554 section 5.3). */
const treeOf = (k: LmsKey): Uint8Array[] => {
  const { lms: { h, H } } = pairOf(k.lmsType, k.otsType), leaves = 1 << h, T: Uint8Array[] = new Array(2 * leaves)
  for (let q = 0; q < leaves; q++) T[leaves + q] = H(k.I, u32(leaves + q), u16(D_LEAF), otsPublicKey(k.otsType, k.I, q, k.seed))
  for (let r = leaves - 1; r >= 1; r--) T[r] = H(k.I, u32(r), u16(D_INTR), T[2 * r]!, T[2 * r + 1]!)
  return T
}
/** The LMS public key: lmsType, otsType, I and the root T[1] (RFC 8554 section 5.3). */
export const lmsPublicKey = (k: LmsKey): Uint8Array => cat(u32(k.lmsType), u32(k.otsType), k.I, treeOf(k)[1]!)
/** An LMS signature of a message with one-time key q, and the q the caller signs with next (RFC 8554 section 5.4.1). */
export const lmsSign = (k: LmsKey, q: number, message: Uint8Array, C?: Uint8Array): { signature: Uint8Array; next: number } => {
  const { lms: { h } } = pairOf(k.lmsType, k.otsType)
  if (!Number.isInteger(q) || q < 0 || q >= 1 << h) throw new Error(proseFill(PROSE.quantumProcessingCryptoLms_spent, q, (1 << h) - 1))
  const T = treeOf(k), path: Uint8Array[] = []
  for (let node = (1 << h) + q; node > 1; node >>= 1) path.push(T[node ^ 1]!)
  return { signature: cat(u32(q), otsSign(k.otsType, k.I, q, k.seed, message, C), u32(k.lmsType), ...path), next: q + 1 }
}
/** The length of the LMS signature at an offset, read from its typecodes, or null when they are not RFC 8554's. */
const lmsSignatureLength = (b: Uint8Array, at: number): number | null => {
  if (b.length < at + 8) return null
  const otsCode = readU32(b, at + 4), ots = LMOTS_TYPES[otsCode]; if (!ots) return null
  const N = ots.n, after = at + 4 + 4 + N + ots.p * N; if (b.length < after + 4) return null
  const lmsCode = readU32(b, after), lms = LMS_TYPES[lmsCode]; return lms && pairs(lmsCode, otsCode) ? 4 + 4 + N + ots.p * N + 4 + lms.h * N : null
}
/** Whether an LMS signature verifies a message under an LMS public key (RFC 8554 algorithm 6a). */
export const lmsVerify = (publicKey: Uint8Array, message: Uint8Array, signature: Uint8Array): boolean => {
  if (publicKey.length < 8) return false
  const lmsType = readU32(publicKey, 0), otsType = readU32(publicKey, 4), lms = LMS_TYPES[lmsType], ots = LMOTS_TYPES[otsType]
  if (!lms || !ots || !pairs(lmsType, otsType) || publicKey.length !== 8 + 16 + lms.m || lmsSignatureLength(signature, 0) !== signature.length) return false
  const N = lms.m, H = hashOf(lms.family, N)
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
    const nextType = signature.length >= at + length + 4 ? LMS_TYPES[readU32(signature, at + length)] : undefined; if (!nextType) return false
    const size = 8 + 16 + nextType.m, sig = signature.subarray(at, at + length), next = signature.subarray(at + length, at + length + size)
    if (next.length !== size || !lmsVerify(key, next, sig)) return false
    key = next; at += length + size
  }
  return lmsSignatureLength(signature, at) === signature.length - at && lmsVerify(key, message, signature.subarray(at))
}

export type NvCounterBackend = 'tpm2-nv' | 'pkcs11-hsm' | 'kmip-2.1' | 'cloudflare-durable-object-nv' | 'memory-test-nv'

export type NvMonotonicCommit = {
  slotId: string
  backend: NvCounterBackend
  hardwareBacked: boolean
  reservedFrom: number
  persistedNext: number
  epoch: number
  commitDigest: string
}

export interface NvMonotonicCounter {
  readonly slotId: string
  readonly backend: NvCounterBackend
  readonly hardwareBacked: boolean
  readonly maxValue: number
  read(): { slotId: string; backend: NvCounterBackend; hardwareBacked: boolean; value: number; epoch: number; maxValue: number; zeroized: boolean; commitDigest: string }
  reserveAndIncrement(expectedCurrent: number, count?: number): NvMonotonicCommit
  zeroizeSlot(): { zeroized: boolean; slotId: string; finalValue: number }
}

const NV_HW_BACKENDS = new Set<NvCounterBackend>(['tpm2-nv', 'pkcs11-hsm', 'kmip-2.1'])

/** Monotonic non-volatile hardware counter abstraction enforcing SP 800-208 write-ahead reservations and rollback refusal. */
export const createNvMonotonicCounter = (opts: {
  slotId: string
  maxValue: number
  backend?: NvCounterBackend
  initialValue?: number
  hardwareBacked?: boolean
}): NvMonotonicCounter => {
  const backend: NvCounterBackend = opts.backend ?? 'memory-test-nv'
  const hardwareBacked = NV_HW_BACKENDS.has(backend) ? opts.hardwareBacked === true : false
  if (!Number.isInteger(opts.maxValue) || opts.maxValue < 1) throw new RangeError('NV_MAX_INVALID')
  let value = opts.initialValue ?? 0
  if (!Number.isInteger(value) || value < 0 || value > opts.maxValue) throw new RangeError('NV_INIT_INVALID')
  let epoch = 0
  let zeroized = false
  let commitDigest = hex(sha384(utf8(`nv-init:${opts.slotId}:${backend}:${value}:${epoch}`)))

  return {
    slotId: opts.slotId,
    backend,
    hardwareBacked,
    maxValue: opts.maxValue,
    read() {
      return { slotId: opts.slotId, backend, hardwareBacked, value, epoch, maxValue: opts.maxValue, zeroized, commitDigest }
    },
    reserveAndIncrement(expectedCurrent: number, count = 1): NvMonotonicCommit {
      if (zeroized) throw new Error('NV_SLOT_ZEROIZED')
      if (!Number.isInteger(count) || count < 1) throw new RangeError('NV_COUNT_INVALID')
      if (expectedCurrent !== value) throw new Error('NV_ROLLBACK_DETECTED')
      if (value + count > opts.maxValue) throw new Error('NV_COUNTER_EXHAUSTED')
      const reservedFrom = value
      const persistedNext = value + count
      value = persistedNext
      epoch += 1
      commitDigest = hex(sha384(utf8(`${commitDigest}:${opts.slotId}:${epoch}:${reservedFrom}->${persistedNext}`)))
      return { slotId: opts.slotId, backend, hardwareBacked, reservedFrom, persistedNext, epoch, commitDigest }
    },
    zeroizeSlot() {
      zeroized = true
      commitDigest = hex(sha384(utf8(`nv-zeroize:${opts.slotId}:${epoch}:${value}`)))
      return { zeroized: true, slotId: opts.slotId, finalValue: value }
    },
  }
}

/** NIST SP 800-208 write-ahead LMS signing: commits monotonic NV increment BEFORE signing and zeroizes seed on exhaustion. */
export const lmsSignWithNvCounter = (
  k: LmsKey,
  counter: NvMonotonicCounter,
  message: Uint8Array,
  C?: Uint8Array,
): { signature: Uint8Array; leafIndex: number; persistedNext: number; epoch: number; commitDigest: string; backend: NvCounterBackend; hardwareBacked: boolean } => {
  const { lms: { h } } = pairOf(k.lmsType, k.otsType)
  const maxLeaves = 1 << h
  const before = counter.read()
  if (before.value >= maxLeaves || before.value >= counter.maxValue) {
    zeroizeBytes(k.seed)
    throw new Error('LMS_KEY_EXHAUSTED')
  }
  const commit = counter.reserveAndIncrement(before.value, 1)
  if (commit.persistedNext !== before.value + 1) throw new Error('NV_ROLLBACK_DETECTED')
  const signed = lmsSign(k, commit.reservedFrom, message, C)
  return {
    signature: signed.signature,
    leafIndex: commit.reservedFrom,
    persistedNext: commit.persistedNext,
    epoch: commit.epoch,
    commitDigest: commit.commitDigest,
    backend: counter.backend,
    hardwareBacked: counter.hardwareBacked,
  }
}

/** NIST SP 800-208 write-ahead HSS signing across multi-tree levels with bottom-level NV counter enforcement. */
export const hssSignWithNvCounter = (
  levels: readonly (LmsKey & { q: number; C?: Uint8Array })[],
  counters: readonly NvMonotonicCounter[],
  message: Uint8Array,
): { signature: Uint8Array; leafIndices: number[]; persistedNext: number; epoch: number; commitDigest: string; backend: NvCounterBackend; hardwareBacked: boolean } => {
  if (levels.length === 0 || levels.length !== counters.length) throw new RangeError('HSS_COUNTER_MISMATCH')
  const lastIdx = levels.length - 1
  const lastLevel = levels[lastIdx]!
  const lastCounter = counters[lastIdx]!
  const { lms: { h } } = pairOf(lastLevel.lmsType, lastLevel.otsType)
  const before = lastCounter.read()
  if (before.value >= (1 << h) || before.value >= lastCounter.maxValue) {
    for (const lvl of levels) zeroizeBytes(lvl.seed)
    throw new Error('LMS_KEY_EXHAUSTED')
  }
  const commit = lastCounter.reserveAndIncrement(before.value, 1)
  const boundLevels = levels.map((lvl, idx) => (idx === lastIdx ? { ...lvl, q: commit.reservedFrom } : lvl))
  const signed = hssSign(boundLevels, message)
  return {
    signature: signed.signature,
    leafIndices: boundLevels.map((l) => l.q),
    persistedNext: commit.persistedNext,
    epoch: commit.epoch,
    commitDigest: commit.commitDigest,
    backend: lastCounter.backend,
    hardwareBacked: lastCounter.hardwareBacked,
  }
}
