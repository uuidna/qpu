// Cryptography computed natively by qpu (FIPS 203, 204, 205, X-Wing, and the classical Ed25519 and ECDSA): no package computes any of it, and
// ML-KEM-1024 and ML-DSA-87, CNSA 2.0's own, are the defaults. The secret key never travels: the caller keeps its seed.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { APPROVED_HASHES, type HashName, type KeyPair, concatBytes, equalBytes, hex, hmacOf, randomBytes, sha256, sha256Seeded, sha3_256, sha3_512, sha512, sha512Seeded, shake128, shake256, utf8, x25519 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { fromHex } from '../../../../../../../../e/1/9/1/6/4/9/c/index.ts'
import { hssPublicKey, hssSign, hssVerify, LMOTS_TYPES, LMS_TYPES, type LmsKey } from '../../../../../../../../f/d/5/7/1/c/e/1/index.ts'
export type { KeyPair }

const OPS = ['kem-keygen', 'kem-encapsulate', 'kem-decapsulate', 'dsa-keygen', 'dsa-sign', 'dsa-verify', 'hss-keygen', 'hss-sign', 'hss-verify'] as const
type Scheme = { lengths: { seed?: number }; keygen: (seed?: Uint8Array) => { publicKey: Uint8Array; secretKey: Uint8Array } }
// The runtime's own post-quantum crypto, behind this door: Node's node:crypto (OpenSSL 3.5) implements ML-KEM (FIPS 203), ML-DSA (FIPS 204) and
// SLH-DSA (FIPS 205). It answers an algorithm only after a self-check on first use: its seeded key must be byte for byte the key qpu derives
// from the same seed, so both implement the one standard. Where the runtime lacks the algorithm (a Worker may, and OpenSSL takes no SLH-DSA
// seed) or the check fails, qpu's own code answers, as it always does for X-Wing, Ed25519 and ECDSA. The secret key here is the seed, as FIPS
// 203 and 204 allow.
/** OpenSSL's name of a FIPS 203, 204 or 205 set is its own name in lower case (ml-kem-1024, slh-dsa-shake-256f); every other set has none. */
const nativeType = (name: string): string | undefined => (/^(ML-KEM|ML-DSA|SLH-DSA)-/.test(name) ? name.toLowerCase() : undefined)
type NodeCrypto = typeof import('node:crypto')
let nodeCrypto: NodeCrypto | null | undefined
const runtimeCrypto = (): NodeCrypto | null => {
  if (nodeCrypto !== undefined) return nodeCrypto
  try { nodeCrypto = (globalThis as { process?: { getBuiltinModule?: (m: string) => unknown } }).process?.getBuiltinModule?.('node:crypto') as NodeCrypto ?? null } catch { nodeCrypto = null }
  return nodeCrypto
}
const checked = new Map<string, boolean>()
/** The runtime's implementation of an algorithm as a scheme of the library's shape, or null when it lacks it or its seeded key differs. */
export const nativeScheme = <S extends Scheme>(name: string, library: S): S | null => {
  const type = nativeType(name), c = runtimeCrypto()
  if (!type || !c) return null
  const fromSeed = (seed: Uint8Array) => c.createPrivateKey({ key: Buffer.from(seed), format: 'raw-seed', asymmetricKeyType: type } as never)
  const raw = (k: import('node:crypto').KeyObject, format: string) => new Uint8Array(k.export({ format } as never) as unknown as Buffer)
  const scheme = {
    ...library,
    keygen: (seed?: Uint8Array) => { const sk = seed ? fromSeed(seed) : c.generateKeyPairSync(type as never).privateKey as unknown as import('node:crypto').KeyObject; return { publicKey: raw(c.createPublicKey(sk), 'raw-public'), secretKey: raw(sk, 'raw-seed') } },
    encapsulate: (publicKey: Uint8Array) => { const e = c.encapsulate(c.createPublicKey({ key: Buffer.from(publicKey), format: 'raw-public', asymmetricKeyType: type } as never)) as unknown as { sharedKey: Buffer; ciphertext: Buffer }; return { cipherText: new Uint8Array(e.ciphertext), sharedSecret: new Uint8Array(e.sharedKey) } },
    decapsulate: (cipherText: Uint8Array, secretKey: Uint8Array) => new Uint8Array(c.decapsulate(fromSeed(secretKey), Buffer.from(cipherText)) as unknown as Buffer),
    sign: (message: Uint8Array, secretKey: Uint8Array) => new Uint8Array(c.sign(null, Buffer.from(message), fromSeed(secretKey))),
    verify: (signature: Uint8Array, message: Uint8Array, publicKey: Uint8Array) => c.verify(null, Buffer.from(message), c.createPublicKey({ key: Buffer.from(publicKey), format: 'raw-public', asymmetricKeyType: type } as never), Buffer.from(signature)),
  } as unknown as S
  if (!checked.has(name)) {
    let same = false
    try { const seed = new Uint8Array(library.lengths.seed ?? 32).fill(0x5a); same = hex(scheme.keygen(seed).publicKey) === hex(library.keygen(seed).publicKey) } catch { same = false }
    checked.set(name, same)
  }
  return checked.get(name) ? scheme : null
}
/** The named (or fallback) set of a family, its standard, and its key from the seed (a fresh one without). */
const use = <T extends Record<string, Scheme>>(sets: T, name: unknown, fallback: keyof T, seed?: unknown) => {
  const n = String(name ?? fallback)
  if (!Object.hasOwn(sets, n)) throw new Error(proseFill(PROSE.quantumProcessingCryptoPqc_algorithm, Object.keys(sets).join(', '), n))
  const library = sets[n]!, native = nativeScheme(n, library), s = native ?? library, bytes = s.lengths.seed!, given = seed === undefined ? undefined : fromHex(String(seed), 'seed')
  return { algorithm: n as keyof T & string, via: native ? 'node:crypto' as const : 'qpu' as const, s: s as T[keyof T], standard: n === 'Ed25519' ? { rfc: 8032 } : { fips: /^EC/.test(n) ? '186-5' : /^SL/.test(n) ? 205 : /^ML-D/.test(n) ? 204 : 203 }, key: () => { if (given && given.length !== bytes) throw new Error(proseFill(PROSE.quantumProcessingCryptoPqc_seed, bytes, 2 * bytes)); return s.keygen(given) } }
}
const specOf = (spec: unknown) => (spec && typeof spec === 'object' ? spec : { algorithm: spec === true ? undefined : spec }) as { algorithm?: unknown; seed?: string }

/** The levels of an HSS key as the caller names them: each its typecodes (LMS_SHA256_M32_H5 and LMOTS_SHA256_N32_W8 unless named), its
 *  SEED, its I (derived from the SEED unless named) and its one-time key q; one level when only a seed is given. */
const levelsOf = (a: Record<string, unknown>): (LmsKey & { q: number; C?: Uint8Array })[] => {
  const asked = Array.isArray(a.levels) ? (a.levels as Record<string, unknown>[]) : [{ seed: a.seed, q: a.q }]
  return asked.map((l, i) => {
    const seed = fromHex(String(l.seed ?? ''), `levels[${i}].seed`), lmsType = Number(l.lmsType ?? 5), otsType = Number(l.otsType ?? 4)
    if (!LMS_TYPES[lmsType] || !LMOTS_TYPES[otsType]) throw new Error(proseFill(PROSE.quantumProcessingCryptoPqc_hssTypes, Object.keys(LMS_TYPES).join(', '), Object.keys(LMOTS_TYPES).join(', ')))
    return { lmsType, otsType, seed, I: l.I === undefined ? sha256(seed).subarray(0, 16) : fromHex(String(l.I), `levels[${i}].I`), q: Number(l.q ?? 0), ...(l.C === undefined ? {} : { C: fromHex(String(l.C), `levels[${i}].C`) }) }
  })
}
/** A stateful hash-based operation (ISO/IEC 14888-4, NIST SP 800-208, RFC 8554): an HSS public key, a signature with the one-time keys
 *  the caller names and the state it signs with next, or a verification. */
const hss = (op: string, a: Record<string, unknown>, message: Uint8Array) => {
  const at = { phase: 'pqc' as const, op, algorithm: 'HSS/LMS' as const, via: 'qpu' as const, iso: '14888-4', sp: '800-208', rfc: 8554 }
  if (op === 'hss-verify') return { ...at, verified: hssVerify(fromHex(String(a.publicKey ?? ''), 'publicKey'), message, fromHex(String(a.signature ?? ''), 'signature')) }
  const levels = levelsOf(a)
  if (op === 'hss-keygen') return { ...at, levels: levels.map((l) => ({ lms: LMS_TYPES[l.lmsType]!.name, ots: LMOTS_TYPES[l.otsType]!.name, signatures: 2 ** LMS_TYPES[l.lmsType]!.h })), publicKey: hex(hssPublicKey(levels)) }
  const signed = hssSign(levels, message)
  return { ...at, signature: hex(signed.signature), next: signed.next, publicKey: hex(hssPublicKey(levels)) }
}
/** One post-quantum operation: a KEM key, encapsulation or decapsulation (ML-KEM-1024 by default), or a signature key, signature or verification (ML-DSA-87 by default). */
export const pqc = (raw: unknown) => {
  const a = (raw ?? {}) as Record<string, unknown>, op = String(a.op), bytes = (k: string) => fromHex(String(a[k] ?? ''), k), message = utf8(String(a.message ?? ''))
  if (!OPS.includes(op as never)) throw new Error(proseFill(PROSE.quantumProcessingCryptoPqc_op, OPS.join(', ')))
  if (op.startsWith('hss-')) return hss(op, a, message)
  const { algorithm, via, s, standard, key } = op.startsWith('kem-') ? use(KEMS, a.algorithm, 'ML-KEM-1024', a.seed ?? '') : use(SIGNS, a.algorithm, 'ML-DSA-87', a.seed ?? ''), at = { phase: 'pqc' as const, op, algorithm, via, ...standard, sizes: s.lengths }
  const k = s as unknown as KemScheme, d = s as unknown as DsaScheme
  if (op.endsWith('keygen')) return { ...at, publicKey: hex(key().publicKey) }
  if (op === 'kem-encapsulate') { const e = k.encapsulate(bytes('publicKey')); return { ...at, cipherText: hex(e.cipherText), sharedSecret: hex(e.sharedSecret) } }
  if (op === 'kem-decapsulate') return { ...at, sharedSecret: hex(k.decapsulate(bytes('cipherText'), key().secretKey)) }
  return op === 'dsa-verify' ? { ...at, verified: d.verify(bytes('signature'), message, bytes('publicKey')) } : { ...at, signature: hex(d.sign(message, key().secretKey)) }
}

/** A KEM round trip (ML-KEM-1024 by default): a key from the seed or a fresh one, encapsulated to and decapsulated; the secret stays here. */
export const kemRound = (spec: unknown) => {
  const o = specOf(spec), { algorithm, s, standard, key } = use(KEMS, o.algorithm, 'ML-KEM-1024', o.seed), k = key(), e = s.encapsulate(k.publicKey)
  return { algorithm, ...standard, sizes: { ...s.lengths, sharedSecret: e.sharedSecret.length }, publicKey: hex(k.publicKey), cipherText: hex(e.cipherText), agrees: hex(s.decapsulate(e.cipherText, k.secretKey)) === hex(e.sharedSecret) }
}

/** A signature key (the fallback by default) from the seed or a fresh one; given a message, its signature verified and a changed message refused. */
export const dsaRound = (spec: unknown, message?: string, fallback: keyof typeof SIGNS = 'ML-DSA-87') => {
  const o = specOf(spec), { algorithm, s, standard, key } = use(SIGNS, o.algorithm, fallback, o.seed), k = key(), m = message === undefined ? null : utf8(message), signature = m && s.sign(m, k.secretKey)
  return { algorithm, ...standard, sizes: s.lengths, publicKey: hex(k.publicKey), ...(m && signature ? { message, signature: hex(signature), verified: s.verify(signature, m, k.publicKey), refusesChanged: !s.verify(signature, utf8(message + '\u0000'), k.publicKey) } : {}) }
}

// ML-KEM (FIPS 203), computed natively: K-PKE and the ML-KEM internal algorithms (13–18) with the §7 input checks, for the three
// parameter sets; ML-KEM-1024 is CNSA 2.0's key establishment, 512 and 768 are the same code with smaller k.

const Q = 3329, N = 256
/** The lengths a parameter set fixes, in bytes. */
export type KemLengths = { seed: 64; publicKey: number; secretKey: number; cipherText: number; sharedSecret: 32; msg: 32 }
export type KemScheme = {
  readonly name: string
  readonly lengths: KemLengths
  keygen(seed?: Uint8Array): KeyPair
  encapsulate(publicKey: Uint8Array, m?: Uint8Array): { cipherText: Uint8Array; sharedSecret: Uint8Array }
  decapsulate(cipherText: Uint8Array, secretKey: Uint8Array): Uint8Array
  /** FIPS 203 §7.2 modulus check: the 384k-byte prefix re-encodes to itself (every coefficient below q) and the length is exact. */
  checkPublicKey(publicKey: Uint8Array): boolean
  /** FIPS 203 §7.3 hash check: the stored H(ek) is the hash of the stored ek, and the length is exact. */
  checkSecretKey(secretKey: Uint8Array): boolean
}

/** ζ = 17 to the bit-reversed 7-bit index, and γ = ζ^(2·BitRev7(i)+1) for the base-case products; computed on first use, never copied. */
let tables: { zetas: Int32Array; gammas: Int32Array } | null = null
const powmod = (b: number, e: number) => { let r = 1; for (let x = b % Q; e > 0; e >>= 1, x = (x * x) % Q) if (e & 1) r = (r * x) % Q; return r }
const rev7 = (i: number) => { let r = 0; for (let b = 0; b < 7; b += 1) r |= ((i >> b) & 1) << (6 - b); return r }
const zetaTables = () => tables ??= {
  zetas: Int32Array.from({ length: 128 }, (_, i) => powmod(17, rev7(i))),
  gammas: Int32Array.from({ length: 128 }, (_, i) => powmod(17, 2 * rev7(i) + 1)),
}
const mod = (x: number) => ((x % Q) + Q) % Q

/** Algorithm 9: the number-theoretic transform in place. */
const ntt = (f: Int32Array): Int32Array => {
  const { zetas } = zetaTables(); let i = 1
  for (let len = 128; len >= 2; len >>= 1) for (let start = 0; start < N; start += 2 * len) {
    const z = zetas[i++]!
    for (let j = start; j < start + len; j += 1) { const t = (z * f[j + len]!) % Q; f[j + len] = mod(f[j]! - t); f[j] = (f[j]! + t) % Q }
  }
  return f
}
/** Algorithm 10: the inverse transform in place, scaled by 128⁻¹ = 3303. */
const invNtt = (f: Int32Array): Int32Array => {
  const { zetas } = zetaTables(); let i = 127
  for (let len = 2; len <= 128; len <<= 1) for (let start = 0; start < N; start += 2 * len) {
    const z = zetas[i--]!
    for (let j = start; j < start + len; j += 1) { const t = f[j]!; f[j] = (t + f[j + len]!) % Q; f[j + len] = (z * mod(f[j + len]! - t)) % Q }
  }
  for (let j = 0; j < N; j += 1) f[j] = (f[j]! * 3303) % Q
  return f
}
/** Algorithms 11–12: the product of two transformed polynomials, added into acc. */
const mulAdd = (acc: Int32Array, f: Int32Array, g: Int32Array): void => {
  const { gammas } = zetaTables()
  for (let i = 0; i < 128; i += 1) {
    const a0 = f[2 * i]!, a1 = f[2 * i + 1]!, b0 = g[2 * i]!, b1 = g[2 * i + 1]!
    acc[2 * i] = (acc[2 * i]! + a0 * b0 + ((a1 * b1) % Q) * gammas[i]!) % Q
    acc[2 * i + 1] = (acc[2 * i + 1]! + a0 * b1 + a1 * b0) % Q
  }
}
/** Algorithms 5–6: d-bit little-endian packing of 256 coefficients (d = 12 decodes mod q). */
const encode = (f: Int32Array, d: number): Uint8Array => {
  const out = new Uint8Array(32 * d); let acc = 0, bits = 0, o = 0
  for (let i = 0; i < N; i += 1) { acc |= f[i]! << bits; bits += d; while (bits >= 8) { out[o++] = acc & 0xff; acc >>>= 8; bits -= 8 } }
  return out
}
const decode = (b: Uint8Array, d: number): Int32Array => {
  const f = new Int32Array(N), m = (1 << d) - 1; let acc = 0, bits = 0, o = 0
  for (let i = 0; i < N; i += 1) { while (bits < d) { acc |= b[o++]! << bits; bits += 8 } f[i] = acc & m; acc >>>= d; bits -= d; if (d === 12) f[i] = f[i]! % Q }
  return f
}
/** §4.2.1: Compress_d(x) = ⌈(2^d/q)·x⌋ mod 2^d and Decompress_d(y) = ⌈(q/2^d)·y⌋, rounding halves up, in integers. */
const compress = (f: Int32Array, d: number): Int32Array => f.map((x) => Math.floor(((x << (d + 1)) + Q) / (2 * Q)) & ((1 << d) - 1))
const decompress = (f: Int32Array, d: number): Int32Array => f.map((y) => (Q * y + (1 << (d - 1))) >> d)
/** Algorithm 7: a uniform transformed polynomial by rejection from SHAKE128(ρ‖j‖i). */
const sampleNtt = (seed: Uint8Array): Int32Array => {
  const a = new Int32Array(N)
  for (let want = 840; ; want *= 2) {
    const s = shake128(seed, want); let j = 0
    for (let o = 0; o + 3 <= s.length && j < N; o += 3) {
      const d1 = s[o]! | ((s[o + 1]! & 15) << 8), d2 = (s[o + 1]! >> 4) | (s[o + 2]! << 4)
      if (d1 < Q) a[j++] = d1
      if (d2 < Q && j < N) a[j++] = d2
    }
    if (j === N) return a
  }
}
/** Algorithm 8: a centred-binomial polynomial from 64η bytes. */
const cbd = (b: Uint8Array, eta: number): Int32Array => {
  const f = new Int32Array(N), bit = (i: number) => (b[i >> 3]! >> (i & 7)) & 1
  for (let i = 0; i < N; i += 1) { let x = 0, y = 0; for (let j = 0; j < eta; j += 1) { x += bit(2 * i * eta + j); y += bit(2 * i * eta + eta + j) } f[i] = mod(x - y) }
  return f
}
const prf = (s: Uint8Array, n: number, eta: number) => shake256(concatBytes(s, Uint8Array.of(n)), 64 * eta)
const need = (what: string, bytes: Uint8Array, length: number) => { if (!(bytes instanceof Uint8Array) || bytes.length !== length) throw new RangeError(proseFill(PROSE.quantumProcessingMlKem_length, what, length)) }

const scheme = (name: string, k: number, eta1: number, eta2: number, du: number, dv: number): KemScheme => {
  const lengths: KemLengths = { seed: 64, publicKey: 384 * k + 32, secretKey: 768 * k + 96, cipherText: 32 * (du * k + dv), sharedSecret: 32, msg: 32 }
  const matrix = (rho: Uint8Array) => Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => sampleNtt(concatBytes(rho, Uint8Array.of(j, i)))))
  /** Algorithm 13. */
  const pkeKeygen = (d: Uint8Array) => {
    const g = sha3_512(concatBytes(d, Uint8Array.of(k))), rho = g.subarray(0, 32), sigma = g.subarray(32)
    const A = matrix(rho); let n = 0
    const s = Array.from({ length: k }, () => ntt(cbd(prf(sigma, n++, eta1), eta1)))
    const e = Array.from({ length: k }, () => ntt(cbd(prf(sigma, n++, eta1), eta1)))
    const t = e.map((ei, i) => { const acc = Int32Array.from(ei); for (let j = 0; j < k; j += 1) mulAdd(acc, A[i]![j]!, s[j]!); return acc })
    return { ek: concatBytes(...t.map((p) => encode(p, 12)), rho), dk: concatBytes(...s.map((p) => encode(p, 12))) }
  }
  /** Algorithm 14. */
  const pkeEncrypt = (ek: Uint8Array, m: Uint8Array, r: Uint8Array): Uint8Array => {
    const t = Array.from({ length: k }, (_, i) => decode(ek.subarray(384 * i, 384 * (i + 1)), 12)), A = matrix(ek.subarray(384 * k)); let n = 0
    const y = Array.from({ length: k }, () => ntt(cbd(prf(r, n++, eta1), eta1)))
    const e1 = Array.from({ length: k }, () => cbd(prf(r, n++, eta2), eta2)), e2 = cbd(prf(r, n, eta2), eta2)
    const u = e1.map((e, i) => { const acc = new Int32Array(N); for (let j = 0; j < k; j += 1) mulAdd(acc, A[j]![i]!, y[j]!); return invNtt(acc).map((x, c) => (x + e[c]!) % Q) })
    const tv = new Int32Array(N); for (let j = 0; j < k; j += 1) mulAdd(tv, t[j]!, y[j]!)
    const mu = decompress(decode(m, 1), 1), v = invNtt(tv).map((x, c) => (x + e2[c]! + mu[c]!) % Q)
    return concatBytes(...u.map((p) => encode(compress(p, du), du)), encode(compress(v, dv), dv))
  }
  /** Algorithm 15. */
  const pkeDecrypt = (dk: Uint8Array, c: Uint8Array): Uint8Array => {
    const u = Array.from({ length: k }, (_, i) => ntt(decompress(decode(c.subarray(32 * du * i, 32 * du * (i + 1)), du), du)))
    const v = decompress(decode(c.subarray(32 * du * k), dv), dv), su = new Int32Array(N)
    for (let i = 0; i < k; i += 1) mulAdd(su, decode(dk.subarray(384 * i, 384 * (i + 1)), 12), u[i]!)
    const w = invNtt(su).map((x, c) => mod(v[c]! - x))
    return encode(compress(w, 1), 1)
  }
  const checkPublicKey = (ek: Uint8Array): boolean => {
    if (!(ek instanceof Uint8Array) || ek.length !== lengths.publicKey) return false
    for (let i = 0; i < k; i += 1) { const part = ek.subarray(384 * i, 384 * (i + 1)); if (!equalBytes(encode(decode(part, 12), 12), part)) return false }
    return true
  }
  const checkSecretKey = (dk: Uint8Array): boolean =>
    dk instanceof Uint8Array && dk.length === lengths.secretKey && equalBytes(sha3_256(dk.subarray(384 * k, 768 * k + 32)), dk.subarray(768 * k + 32, 768 * k + 64))
  return {
    name, lengths, checkPublicKey, checkSecretKey,
    /** Algorithm 16 (and 19 when no seed is given): seed = d‖z. */
    keygen(seed = randomBytes(64)) {
      need('seed', seed, 64)
      const { ek, dk } = pkeKeygen(seed.subarray(0, 32))
      return { publicKey: ek, secretKey: concatBytes(dk, ek, sha3_256(ek), seed.subarray(32)) }
    },
    /** Algorithm 17 (and 20 when no m is given), after the §7.2 checks. */
    encapsulate(publicKey, m = randomBytes(32)) {
      need('publicKey', publicKey, lengths.publicKey); need('m', m, 32)
      if (!checkPublicKey(publicKey)) throw new RangeError(PROSE.quantumProcessingMlKem_modulus)
      const g = sha3_512(concatBytes(m, sha3_256(publicKey)))
      return { sharedSecret: Uint8Array.from(g.subarray(0, 32)), cipherText: pkeEncrypt(publicKey, m, g.subarray(32)) }
    },
    /** Algorithm 18 (and 21), after the §7.3 checks; a tampered ciphertext yields the implicit-rejection key J(z‖c), never a throw. */
    decapsulate(cipherText, secretKey) {
      need('cipherText', cipherText, lengths.cipherText); need('secretKey', secretKey, lengths.secretKey)
      if (!checkSecretKey(secretKey)) throw new RangeError(PROSE.quantumProcessingMlKem_hash)
      const dk = secretKey.subarray(0, 384 * k), ek = secretKey.subarray(384 * k, 768 * k + 32)
      const h = secretKey.subarray(768 * k + 32, 768 * k + 64), z = secretKey.subarray(768 * k + 64)
      const m = pkeDecrypt(dk, cipherText), g = sha3_512(concatBytes(m, h)), reject = shake256(concatBytes(z, cipherText), 32)
      const same = equalBytes(pkeEncrypt(ek, m, g.subarray(32)), cipherText), out = new Uint8Array(32)
      for (let i = 0; i < 32; i += 1) out[i] = same ? g[i]! : reject[i]!
      return out
    },
  }
}
export const ML_KEM_512: KemScheme = scheme('ML-KEM-512', 2, 3, 2, 10, 4)
export const ML_KEM_768: KemScheme = scheme('ML-KEM-768', 3, 2, 2, 10, 4)
export const ML_KEM_1024: KemScheme = scheme('ML-KEM-1024', 4, 2, 2, 11, 5)
export const ML_KEM = { 'ML-KEM-512': ML_KEM_512, 'ML-KEM-768': ML_KEM_768, 'ML-KEM-1024': ML_KEM_1024 } as const

// ML-DSA (FIPS 204), computed natively: the internal algorithms (6–8) under the external pure and pre-hash interfaces (2–5) and the
// external-μ form, for the three parameter sets; ML-DSA-87 is CNSA 2.0's signature, 44 and 65 are the same code with other sizes.

const DSA_Q = 8380417, DSA_N = 256, D = 13
export type DsaLengths = { seed: 32; publicKey: number; secretKey: number; signature: number }
/** The pre-hashes HashML-DSA admits (FIPS 204 §5.4), by the names ACVP uses. */
export type PreHash = HashName
/** context: at most 255 bytes; random: 32 bytes of rnd; deterministic: rnd = 0³²; preHash: sign PH(M) as HashML-DSA. */
export type SignOptions = { context?: Uint8Array; random?: Uint8Array; deterministic?: boolean; preHash?: PreHash }
export type VerifyOptions = { context?: Uint8Array; preHash?: PreHash }
export type DsaScheme = {
  readonly name: string
  readonly lengths: DsaLengths
  keygen(seed?: Uint8Array): KeyPair
  sign(message: Uint8Array, secretKey: Uint8Array, options?: SignOptions): Uint8Array
  /** Never throws: any malformed input is false. */
  verify(signature: Uint8Array, message: Uint8Array, publicKey: Uint8Array, options?: VerifyOptions): boolean
  /** Algorithm 7 on a formatted M′, or on μ itself when mu is true (the external-μ form). */
  signInternal(mPrime: Uint8Array, secretKey: Uint8Array, rnd: Uint8Array, mu?: boolean): Uint8Array
  /** Algorithm 8 on a formatted M′, or on μ itself when mu is true; never throws. */
  verifyInternal(signature: Uint8Array, mPrime: Uint8Array, publicKey: Uint8Array, mu?: boolean): boolean
}

const PRE_HASH = APPROVED_HASHES
/** ζ = 1753 to the bit-reversed 8-bit index; computed on first use, never copied. */
let zetas: Int32Array | null = null
const mulmod = (a: number, b: number) => (a * b) % DSA_Q
const dsaPowmod = (b: number, e: number) => { let r = 1; for (let x = b; e > 0; e >>= 1, x = mulmod(x, x)) if (e & 1) r = mulmod(r, x); return r }
const rev8 = (i: number) => { let r = 0; for (let b = 0; b < 8; b += 1) r |= ((i >> b) & 1) << (7 - b); return r }
const zetaTable = () => zetas ??= Int32Array.from({ length: 256 }, (_, i) => dsaPowmod(1753, rev8(i)))
const dsaMod = (x: number) => ((x % DSA_Q) + DSA_Q) % DSA_Q
/** Algorithm 41. */
const dsaNtt = (f: Int32Array): Int32Array => {
  const w = Int32Array.from(f, dsaMod), z = zetaTable(); let m = 0
  for (let len = 128; len >= 1; len >>= 1) for (let start = 0; start < DSA_N; start += 2 * len) {
    const zeta = z[++m]!
    for (let j = start; j < start + len; j += 1) { const t = mulmod(zeta, w[j + len]!); w[j + len] = dsaMod(w[j]! - t); w[j] = (w[j]! + t) % DSA_Q }
  }
  return w
}
/** Algorithm 42, scaled by 256⁻¹ = 8347681. */
const dsaInvNtt = (f: Int32Array): Int32Array => {
  const w = Int32Array.from(f), z = zetaTable(); let m = 256
  for (let len = 1; len < DSA_N; len <<= 1) for (let start = 0; start < DSA_N; start += 2 * len) {
    const zeta = DSA_Q - z[--m]!
    for (let j = start; j < start + len; j += 1) { const t = w[j]!; w[j] = (t + w[j + len]!) % DSA_Q; w[j + len] = mulmod(zeta, dsaMod(t - w[j + len]!)) }
  }
  for (let j = 0; j < DSA_N; j += 1) w[j] = mulmod(w[j]!, 8347681)
  return w
}
const pointwise = (a: Int32Array, b: Int32Array) => a.map((x, i) => mulmod(x, b[i]!))
const dsaAdd = (a: Int32Array, b: Int32Array) => a.map((x, i) => (x + b[i]!) % DSA_Q)
const sub = (a: Int32Array, b: Int32Array) => a.map((x, i) => dsaMod(x - b[i]!))
/** r dsaMod± α: the representative in (−α/2, α/2]. */
const modPm = (r: number, alpha: number) => { const x = ((r % alpha) + alpha) % alpha; return x > alpha >> 1 ? x - alpha : x }
const centred = (x: number) => (x > (DSA_Q - 1) >> 1 ? x - DSA_Q : x)
const infNorm = (f: Int32Array) => { let m = 0; for (const x of f) { const a = Math.abs(centred(x)); if (a > m) m = a } return m }
const bitlen = (x: number) => (x === 0 ? 0 : Math.floor(Math.log2(x)) + 1)
/** Algorithms 16–19: little-endian packing of coefficients in [0, 2^bits). */
const pack = (values: ArrayLike<number>, bits: number): Uint8Array => {
  const out = new Uint8Array((values.length * bits) / 8); let acc = 0, have = 0, o = 0
  for (let i = 0; i < values.length; i += 1) { acc += values[i]! * 2 ** have; have += bits; while (have >= 8) { out[o++] = acc % 256; acc = Math.floor(acc / 256); have -= 8 } }
  return out
}
const unpack = (bytes: Uint8Array, bits: number, count = DSA_N): Int32Array => {
  const out = new Int32Array(count); let acc = 0, have = 0, o = 0
  for (let i = 0; i < count; i += 1) { while (have < bits) { acc += bytes[o++]! * 2 ** have; have += 8 } out[i] = acc % 2 ** bits; acc = Math.floor(acc / 2 ** bits); have -= bits }
  return out
}
/** BitPack(w, a, b): each coefficient in [−a, b] stored as b − w. */
const bitPack = (f: Int32Array, a: number, b: number) => pack(Array.from(f, (x) => b - centred(x)), bitlen(a + b))
const bitUnpack = (bytes: Uint8Array, a: number, b: number) => unpack(bytes, bitlen(a + b)).map((x) => dsaMod(b - x))
/** Algorithm 30: a uniform transformed polynomial by rejection from SHAKE128(ρ‖s‖r). */
const rejNttPoly = (seed: Uint8Array): Int32Array => {
  const a = new Int32Array(DSA_N)
  for (let want = 840; ; want *= 2) {
    const s = shake128(seed, want); let j = 0
    for (let o = 0; o + 3 <= s.length && j < DSA_N; o += 3) { const t = s[o]! | (s[o + 1]! << 8) | ((s[o + 2]! & 0x7f) << 16); if (t < DSA_Q) a[j++] = t }
    if (j === DSA_N) return a
  }
}
/** Algorithm 31: a polynomial with coefficients in [−η, η] by rejection from SHAKE256(ρ′‖r). */
const rejBoundedPoly = (seed: Uint8Array, eta: number): Int32Array => {
  const a = new Int32Array(DSA_N)
  const half = (b: number): number | null => (eta === 2 ? (b < 15 ? 2 - (b % 5) : null) : b < 9 ? 4 - b : null)
  for (let want = 272; ; want *= 2) {
    const s = shake256(seed, want); let j = 0
    for (let o = 0; o < s.length && j < DSA_N; o += 1) {
      const z0 = half(s[o]! & 15), z1 = half(s[o]! >> 4)
      if (z0 !== null) a[j++] = dsaMod(z0)
      if (z1 !== null && j < DSA_N) a[j++] = dsaMod(z1)
    }
    if (j === DSA_N) return a
  }
}
/** Algorithm 29: c with τ coefficients ±1, from SHAKE256(c̃). */
const sampleInBall = (seed: Uint8Array, tau: number): Int32Array => {
  const c = new Int32Array(DSA_N)
  for (let want = 272; ; want *= 2) {
    const s = shake256(seed, want); let o = 8, ok = true
    c.fill(0)
    for (let i = DSA_N - tau; i < DSA_N; i += 1) {
      let j: number
      do { if (o >= s.length) { ok = false; break } j = s[o++]! } while (j > i)
      if (!ok) break
      const bit = (s[(i + tau - DSA_N) >> 3]! >> ((i + tau - DSA_N) & 7)) & 1
      c[i] = c[j!]!; c[j!] = bit ? DSA_Q - 1 : 1
    }
    if (ok) return c
  }
}
const u16 = (x: number) => Uint8Array.of(x & 0xff, x >> 8)
const dsaNeed = (what: string, bytes: Uint8Array, length: number) => { if (!(bytes instanceof Uint8Array) || bytes.length !== length) throw new RangeError(proseFill(PROSE.quantumProcessingMlDsa_length, what, length)) }

const dsaScheme = (name: string, k: number, l: number, eta: number, tau: number, lambda: number, gamma1: number, gamma2: number, omega: number): DsaScheme => {
  const beta = tau * eta, ctilde = lambda / 4, etaBits = bitlen(2 * eta), zBits = 1 + bitlen(gamma1 - 1), w1Bits = bitlen((DSA_Q - 1) / (2 * gamma2) - 1)
  const lengths: DsaLengths = { seed: 32, publicKey: 32 + 320 * k, secretKey: 128 + 32 * ((k + l) * etaBits + D * k), signature: ctilde + 32 * l * zBits + omega + k }
  const expandA = (rho: Uint8Array) => Array.from({ length: k }, (_, r) => Array.from({ length: l }, (_, s) => rejNttPoly(concatBytes(rho, Uint8Array.of(s, r)))))
  const matVec = (A: Int32Array[][], v: Int32Array[]) => A.map((row) => row.reduce((acc, a, j) => dsaAdd(acc, pointwise(a, v[j]!)), new Int32Array(DSA_N)))
  /** Algorithm 36: (r1, r0) with r ≡ r1·2γ2 + r0. */
  const decompose = (r: number): [number, number] => { const rp = dsaMod(r); let r0 = modPm(rp, 2 * gamma2); if (rp - r0 === DSA_Q - 1) return [0, r0 - 1]; return [(rp - r0) / (2 * gamma2), r0] }
  const high = (f: Int32Array) => f.map((x) => decompose(x)[0])
  const useHint = (h: Uint8Array, r: Int32Array) => { const m = (DSA_Q - 1) / (2 * gamma2); return r.map((x, i) => { const [r1, r0] = decompose(x); return h[i] ? (r0 > 0 ? (r1 + 1) % m : (r1 - 1 + m) % m) : r1 }) }
  const w1Encode = (w1: Int32Array[]) => concatBytes(...w1.map((p) => pack(p, w1Bits)))
  const pkDecode = (pk: Uint8Array) => ({ rho: pk.subarray(0, 32), t1: Array.from({ length: k }, (_, i) => unpack(pk.subarray(32 + 320 * i, 32 + 320 * (i + 1)), 10)) })
  const skDecode = (sk: Uint8Array) => {
    let o = 128; const take = (n: number) => sk.subarray(o, (o += n))
    const s1 = Array.from({ length: l }, () => bitUnpack(take(32 * etaBits), eta, eta)), s2 = Array.from({ length: k }, () => bitUnpack(take(32 * etaBits), eta, eta))
    const t0 = Array.from({ length: k }, () => bitUnpack(take(32 * D), 2 ** (D - 1) - 1, 2 ** (D - 1)))
    return { rho: sk.subarray(0, 32), K: sk.subarray(32, 64), tr: sk.subarray(64, 128), s1, s2, t0 }
  }
  /** Algorithms 20–21: the hint as ω indices and k running counts; null for any non-canonical encoding. */
  const hintPack = (h: Uint8Array[]) => { const y = new Uint8Array(omega + k); let idx = 0; h.forEach((p, i) => { p.forEach((bit, j) => { if (bit) y[idx++] = j }); y[omega + i] = idx }); return y }
  const hintUnpack = (y: Uint8Array): Uint8Array[] | null => {
    const h = Array.from({ length: k }, () => new Uint8Array(DSA_N)); let idx = 0
    for (let i = 0; i < k; i += 1) {
      const end = y[omega + i]!; if (end < idx || end > omega) return null
      const first = idx
      while (idx < end) { if (idx > first && y[idx - 1]! >= y[idx]!) return null; h[i]![y[idx]!] = 1; idx += 1 }
    }
    for (let i = idx; i < omega; i += 1) if (y[i] !== 0) return null
    return h
  }
  const keygenInternal = (xi: Uint8Array) => {
    const seeds = shake256(concatBytes(xi, Uint8Array.of(k, l)), 128), rho = seeds.subarray(0, 32), rhoP = seeds.subarray(32, 96), K = seeds.subarray(96)
    const A = expandA(rho)
    const s1 = Array.from({ length: l }, (_, r) => rejBoundedPoly(concatBytes(rhoP, u16(r)), eta)), s2 = Array.from({ length: k }, (_, r) => rejBoundedPoly(concatBytes(rhoP, u16(r + l)), eta))
    const t = matVec(A, s1.map(dsaNtt)).map((p, i) => dsaAdd(dsaInvNtt(p), s2[i]!))
    const t1 = t.map((p) => p.map((x) => (x - modPm(x, 2 ** D)) / 2 ** D)), t0 = t.map((p) => p.map((x) => dsaMod(modPm(x, 2 ** D))))
    const pk = concatBytes(rho, ...t1.map((p) => pack(p, 10))), tr = shake256(pk, 64)
    const sk = concatBytes(rho, K, tr, ...s1.map((p) => bitPack(p, eta, eta)), ...s2.map((p) => bitPack(p, eta, eta)), ...t0.map((p) => bitPack(p, 2 ** (D - 1) - 1, 2 ** (D - 1))))
    return { publicKey: pk, secretKey: sk }
  }
  const signInternal = (mPrime: Uint8Array, sk: Uint8Array, rnd: Uint8Array, isMu = false): Uint8Array => {
    dsaNeed('secretKey', sk, lengths.secretKey); dsaNeed('rnd', rnd, 32); if (isMu) dsaNeed('mu', mPrime, 64)
    const { rho, K, tr, s1, s2, t0 } = skDecode(sk), s1h = s1.map(dsaNtt), s2h = s2.map(dsaNtt), t0h = t0.map(dsaNtt), A = expandA(rho)
    const mu = isMu ? mPrime : shake256(concatBytes(tr, mPrime), 64), rhoPP = shake256(concatBytes(K, rnd, mu), 64)
    for (let kappa = 0; ; kappa += l) {
      const y = Array.from({ length: l }, (_, r) => bitUnpack(shake256(concatBytes(rhoPP, u16(kappa + r)), 32 * zBits), gamma1 - 1, gamma1))
      const w = matVec(A, y.map(dsaNtt)).map(dsaInvNtt), w1 = w.map(high)
      const ct = shake256(concatBytes(mu, w1Encode(w1)), ctilde), ch = dsaNtt(sampleInBall(ct, tau))
      const cs1 = s1h.map((p) => dsaInvNtt(pointwise(ch, p))), cs2 = s2h.map((p) => dsaInvNtt(pointwise(ch, p)))
      const z = y.map((p, i) => dsaAdd(p, cs1[i]!)), wcs2 = w.map((p, i) => sub(p, cs2[i]!))
      if (z.some((p) => infNorm(p) >= gamma1 - beta) || wcs2.some((p) => { let m = 0; for (const x of p) m = Math.max(m, Math.abs(decompose(x)[1])); return m >= gamma2 - beta })) continue
      const ct0 = t0h.map((p) => dsaInvNtt(pointwise(ch, p)))
      if (ct0.some((p) => infNorm(p) >= gamma2)) continue
      const h = wcs2.map((p, i) => { const r = dsaAdd(p, ct0[i]!); return Uint8Array.from(p, (x, j) => (decompose(x)[0] !== decompose(r[j]!)[0] ? 1 : 0)) })
      if (h.reduce((n, p) => n + p.reduce((m, b) => m + b, 0), 0) > omega) continue
      return concatBytes(ct, ...z.map((p) => bitPack(p, gamma1 - 1, gamma1)), hintPack(h))
    }
  }
  const verifyInternal = (sig: Uint8Array, mPrime: Uint8Array, pk: Uint8Array, isMu = false): boolean => {
    try {
      if (!(sig instanceof Uint8Array) || !(pk instanceof Uint8Array) || !(mPrime instanceof Uint8Array)) return false
      if (sig.length !== lengths.signature || pk.length !== lengths.publicKey || (isMu && mPrime.length !== 64)) return false
      const { rho, t1 } = pkDecode(pk), ct = sig.subarray(0, ctilde)
      const z = Array.from({ length: l }, (_, i) => bitUnpack(sig.subarray(ctilde + 32 * zBits * i, ctilde + 32 * zBits * (i + 1)), gamma1 - 1, gamma1))
      const h = hintUnpack(sig.subarray(ctilde + 32 * zBits * l)); if (!h) return false
      if (z.some((p) => infNorm(p) >= gamma1 - beta)) return false
      const mu = isMu ? mPrime : shake256(concatBytes(shake256(pk, 64), mPrime), 64), ch = dsaNtt(sampleInBall(ct, tau)), A = expandA(rho)
      const az = matVec(A, z.map(dsaNtt))
      const w = az.map((p, i) => dsaInvNtt(sub(p, pointwise(ch, dsaNtt(t1[i]!.map((x) => mulmod(x, 2 ** D)))))))
      const w1 = w.map((p, i) => useHint(h[i]!, p))
      return equalBytes(shake256(concatBytes(mu, w1Encode(w1)), ctilde), ct)
    } catch { return false }
  }
  /** Algorithms 2–5: M′ = 0 ‖ |ctx| ‖ ctx ‖ M, or 1 ‖ |ctx| ‖ ctx ‖ OID ‖ PH(M) for HashML-DSA. */
  const formatted = (message: Uint8Array, context: Uint8Array, preHash?: PreHash): Uint8Array => {
    if (context.length > 255) throw new RangeError(proseFill(PROSE.quantumProcessingMlDsa_context, context.length))
    if (!preHash) return concatBytes(Uint8Array.of(0, context.length), context, message)
    const ph = PRE_HASH[preHash]; if (!ph) throw new RangeError(proseFill(PROSE.quantumProcessingMlDsa_preHash, String(preHash)))
    return concatBytes(Uint8Array.of(1, context.length), context, Uint8Array.of(0x06, 0x09, 0x60, 0x86, 0x48, 0x01, 0x65, 0x03, 0x04, 0x02, ph.oid), ph.hash(message))
  }
  return {
    name, lengths, signInternal, verifyInternal,
    /** Algorithm 1 (and 6): ξ is 32 bytes, drawn fresh when not given. */
    keygen(seed = randomBytes(32)) { dsaNeed('seed', seed, 32); return keygenInternal(seed) },
    sign(message, secretKey, options = {}) {
      const rnd = options.deterministic ? new Uint8Array(32) : options.random ?? randomBytes(32)
      if (options.deterministic && options.random) throw new RangeError(PROSE.quantumProcessingMlDsa_deterministic)
      return signInternal(formatted(message, options.context ?? new Uint8Array(0), options.preHash), secretKey, rnd)
    },
    verify(signature, message, publicKey, options = {}) {
      try { return verifyInternal(signature, formatted(message, options.context ?? new Uint8Array(0), options.preHash), publicKey) } catch { return false }
    },
  }
}
export const ML_DSA_44: DsaScheme = dsaScheme('ML-DSA-44', 4, 4, 2, 39, 128, 2 ** 17, (DSA_Q - 1) / 88, 80)
export const ML_DSA_65: DsaScheme = dsaScheme('ML-DSA-65', 6, 5, 4, 49, 192, 2 ** 19, (DSA_Q - 1) / 32, 55)
export const ML_DSA_87: DsaScheme = dsaScheme('ML-DSA-87', 8, 7, 2, 60, 256, 2 ** 19, (DSA_Q - 1) / 32, 75)
export const ML_DSA = { 'ML-DSA-44': ML_DSA_44, 'ML-DSA-65': ML_DSA_65, 'ML-DSA-87': ML_DSA_87 } as const

// EdDSA (FIPS 186-5 §7, RFC 8032), computed natively: Ed25519, Ed25519ctx and Ed25519ph over edwards25519, Ed448 and Ed448ph over
// edwards448, on one twisted-Edwards core in extended coordinates whose addition is complete for both curves.

/** A point in extended coordinates: x = X/Z, y = Y/Z, xy = T/Z. */
type EdPoint = { X: bigint; Y: bigint; Z: bigint; T: bigint }
type Curve = {
  name: 'Ed25519' | 'Ed448'
  p: bigint; a: bigint; d: bigint; L: bigint
  /** bytes of a point or a scalar encoding (b/8). */
  size: number
  base: EdPoint
  /** H of FIPS 186-5: SHA-512 or SHAKE256 to 2b bits. */
  hash: (m: Uint8Array) => Uint8Array
  /** the pre-hash PH of the ph variant. */
  prehash: (m: Uint8Array) => Uint8Array
  /** dom2 or dom4; null when the pure Ed25519 form takes none. */
  dom: (ph: boolean, context: Uint8Array) => Uint8Array
  clamp: (h: Uint8Array) => bigint
  sqrt: (u: bigint, v: bigint) => bigint | null
}

const modOf = (p: bigint) => (x: bigint) => { const r = x % p; return r < 0n ? r + p : r }
const pow = (b: bigint, e: bigint, p: bigint) => { let r = 1n; b %= p; if (b < 0n) b += p; while (e > 0n) { if (e & 1n) r = (r * b) % p; b = (b * b) % p; e >>= 1n } return r }
const inv = (x: bigint, p: bigint) => pow(x, p - 2n, p)
const le = (b: Uint8Array): bigint => { let n = 0n; for (let i = b.length - 1; i >= 0; i -= 1) n = (n << 8n) | BigInt(b[i]!); return n }
const toLe = (n: bigint, size: number): Uint8Array => { const out = new Uint8Array(size); for (let i = 0; i < size; i += 1) { out[i] = Number(n & 0xffn); n >>= 8n } return out }
const ascii = (s: string) => Uint8Array.from(s, (c) => c.charCodeAt(0))

const edAdd = (c: Curve, P: EdPoint, Q: EdPoint): EdPoint => {
  const m = modOf(c.p)
  const A = m(P.X * Q.X), B = m(P.Y * Q.Y), C = m(P.T * c.d * Q.T), D = m(P.Z * Q.Z)
  const E = m((P.X + P.Y) * (Q.X + Q.Y) - A - B), F = m(D - C), G = m(D + C), H = m(B - c.a * A)
  return { X: m(E * F), Y: m(G * H), T: m(E * H), Z: m(F * G) }
}
const identity: EdPoint = { X: 0n, Y: 1n, Z: 1n, T: 0n }
const times = (c: Curve, k: bigint, P: EdPoint): EdPoint => { let R = identity, S = P; while (k > 0n) { if (k & 1n) R = edAdd(c, R, S); S = edAdd(c, S, S); k >>= 1n } return R }
const same = (c: Curve, P: EdPoint, Q: EdPoint) => { const m = modOf(c.p); return m(P.X * Q.Z - Q.X * P.Z) === 0n && m(P.Y * Q.Z - Q.Y * P.Z) === 0n }
const affine = (c: Curve, x: bigint, y: bigint): EdPoint => ({ X: x, Y: y, Z: 1n, T: modOf(c.p)(x * y) })

const edEncode = (c: Curve, P: EdPoint): Uint8Array => {
  const m = modOf(c.p), zi = inv(P.Z, c.p), x = m(P.X * zi), y = m(P.Y * zi)
  const out = toLe(y, c.size); out[c.size - 1]! |= Number(x & 1n) << 7
  return out
}
/** RFC 8032 §5.1.3 and §5.2.3: null for a y at or above p, a y with no x on the curve, or x = 0 with its sign bit set. */
const edDecode = (c: Curve, bytes: Uint8Array): EdPoint | null => {
  if (!(bytes instanceof Uint8Array) || bytes.length !== c.size) return null
  const b = Uint8Array.from(bytes), sign = BigInt(b[c.size - 1]! >> 7); b[c.size - 1]! &= 0x7f
  if (c.name === 'Ed448' && b[c.size - 1] !== 0) return null
  const y = le(b)
  if (y >= c.p) return null
  const m = modOf(c.p), u = m(y * y - 1n), v = m(c.d * y * y - c.a)
  let x = c.sqrt(u, v)
  if (x === null || (x === 0n && sign === 1n)) return null
  if ((x & 1n) !== sign) x = c.p - x
  return affine(c, x, y)
}

const P25519 = (1n << 255n) - 19n
const SQRT_M1 = pow(2n, (P25519 - 1n) / 4n, P25519)
const P448 = (1n << 448n) - (1n << 224n) - 1n
const ED25519_CURVE: Curve = {
  name: 'Ed25519', p: P25519, a: P25519 - 1n, d: modOf(P25519)(-121665n * inv(121666n, P25519)), L: (1n << 252n) + 27742317777372353535851937790883648493n, size: 32,
  base: affine({ p: P25519 } as Curve, 15112221349535400772501151409588531511454012693041857206046113283949847762202n, 46316835694926478169428394003475163141307993866256225615783033603165251855960n),
  hash: (m) => sha512(m),
  prehash: (m) => sha512(m),
  dom: (ph, context) => (!ph && context.length === 0 ? new Uint8Array(0) : concatBytes(ascii('SigEd25519 no Ed25519 collisions'), Uint8Array.of(ph ? 1 : 0, context.length), context)),
  clamp: (h) => { const s = Uint8Array.from(h.subarray(0, 32)); s[0]! &= 248; s[31]! &= 127; s[31]! |= 64; return le(s) },
  // p ≡ 5 (mod 8): RFC 8032 §5.1.3 step 3
  sqrt: (u, v) => {
    const m = modOf(P25519), v3 = m(v * v * v)
    let x = m(u * v3 * pow(m(u * v3 * v3 * v), (P25519 - 5n) / 8n, P25519))
    const vx2 = m(v * x * x)
    if (vx2 === u) return x
    if (vx2 === m(-u)) { x = m(x * SQRT_M1); return x }
    return null
  },
}
const ED448_CURVE: Curve = {
  name: 'Ed448', p: P448, a: 1n, d: P448 - 39081n, L: (1n << 446n) - 13818066809895115352007386748515426880336692474882178609894547503885n, size: 57,
  base: affine({ p: P448 } as Curve,
    224580040295924300187604334099896036246789641632564134246125461686950415467406032909029192869357953282578032075146446173674602635247710n,
    298819210078481492676017930443930673437544040154080242095928241372331506189835876003536878655418784733982303233503462500531545062832660n),
  hash: (m) => shake256(m, 114),
  prehash: (m) => shake256(m, 64),
  dom: (ph, context) => concatBytes(ascii('SigEd448'), Uint8Array.of(ph ? 1 : 0, context.length), context),
  clamp: (h) => { const s = Uint8Array.from(h.subarray(0, 57)); s[0]! &= 252; s[55]! |= 128; s[56] = 0; return le(s) },
  // p ≡ 3 (mod 4): RFC 8032 §5.2.3 step 3
  sqrt: (u, v) => {
    const m = modOf(P448), x = m(u * u * u * v * pow(m(u * u * u * u * u * v * v * v), (P448 - 3n) / 4n, P448))
    return m(v * x * x) === u ? x : null
  },
}

export type EdSignOptions = { /** at most 255 bytes; a non-empty context with Ed25519 is Ed25519ctx. */ context?: Uint8Array; /** sign PH(M): Ed25519ph or Ed448ph. */ preHash?: boolean }
export type EdScheme = {
  readonly name: 'Ed25519' | 'Ed448'
  readonly lengths: { secretKey: number; publicKey: number; signature: number }
  /** FIPS 186-5 §7.4: the public key Q = [s]G of a secret key d. */
  getPublicKey(secretKey: Uint8Array): Uint8Array
  keygen(seed?: Uint8Array): KeyPair
  sign(message: Uint8Array, secretKey: Uint8Array, options?: EdSignOptions): Uint8Array
  /** Never throws: any malformed input is false. Cofactored: [2^c·S]G = [2^c]R + [2^c·k]Q. */
  verify(signature: Uint8Array, message: Uint8Array, publicKey: Uint8Array, options?: EdSignOptions): boolean
  /** SP 800-186 §D.1.3 full validation: Q decodes to a point of the curve and [n]Q is the neutral point. */
  checkPublicKey(publicKey: Uint8Array): boolean
}

const edNeed = (what: string, bytes: Uint8Array, length: number) => { if (!(bytes instanceof Uint8Array) || bytes.length !== length) throw new RangeError(proseFill(PROSE.quantumProcessingEdDsa_length, what, length)) }
const contextOf = (o: EdSignOptions) => { const ctx = o.context ?? new Uint8Array(0); if (ctx.length > 255) throw new RangeError(proseFill(PROSE.quantumProcessingEdDsa_context, ctx.length)); return ctx }

const edSchemeOf = (c: Curve): EdScheme => {
  const expand = (secretKey: Uint8Array) => { edNeed('secretKey', secretKey, c.size); const h = c.hash(secretKey); return { s: c.clamp(h), prefix: h.subarray(c.size) } }
  const getPublicKey = (secretKey: Uint8Array) => edEncode(c, times(c, expand(secretKey).s, c.base))
  const challenge = (dom: Uint8Array, R: Uint8Array, A: Uint8Array, M: Uint8Array) => le(c.hash(concatBytes(dom, R, A, M))) % c.L
  const sign = (message: Uint8Array, secretKey: Uint8Array, options: EdSignOptions = {}) => {
    const context = contextOf(options), ph = options.preHash === true, { s, prefix } = expand(secretKey)
    const A = edEncode(c, times(c, s, c.base)), M = ph ? c.prehash(message) : message, dom = c.dom(ph, context)
    const r = le(c.hash(concatBytes(dom, prefix, M))) % c.L, R = edEncode(c, times(c, r, c.base))
    const S = (r + challenge(dom, R, A, M) * s) % c.L
    return concatBytes(R, toLe(S, c.size))
  }
  const verify = (signature: Uint8Array, message: Uint8Array, publicKey: Uint8Array, options: EdSignOptions = {}) => {
    try {
      if (!(signature instanceof Uint8Array) || signature.length !== 2 * c.size || !(message instanceof Uint8Array)) return false
      const context = options.context ?? new Uint8Array(0)
      if (context.length > 255) return false
      const Q = edDecode(c, publicKey), Rb = signature.subarray(0, c.size), R = edDecode(c, Rb), S = le(signature.subarray(c.size))
      if (!Q || !R || S >= c.L) return false
      const ph = options.preHash === true, M = ph ? c.prehash(message) : message
      const k = challenge(c.dom(ph, context), Rb, publicKey, M), h = c.name === 'Ed25519' ? 8n : 4n
      return same(c, times(c, h * S, c.base), edAdd(c, times(c, h, R), times(c, h * k, Q)))
    } catch { return false }
  }
  const checkPublicKey = (publicKey: Uint8Array) => { const Q = edDecode(c, publicKey); return Q !== null && same(c, times(c, c.L, Q), identity) }
  return {
    name: c.name,
    lengths: { secretKey: c.size, publicKey: c.size, signature: 2 * c.size },
    getPublicKey,
    keygen: (seed = randomBytes(c.size)) => { edNeed('seed', seed, c.size); const secretKey = Uint8Array.from(seed); return { secretKey, publicKey: getPublicKey(secretKey) } },
    sign,
    verify,
    checkPublicKey,
  }
}

export const ED25519 = edSchemeOf(ED25519_CURVE)
export const ED448 = edSchemeOf(ED448_CURVE)
/** By the ACVP curve names. */
export const EDDSA = { 'ED-25519': ED25519, 'ED-448': ED448 } as const

// X-Wing (draft-connolly-cfrg-xwing-kem), computed natively: the hybrid KEM of ML-KEM-768 and X25519, with its 32-byte seed as the
// decapsulation key and SHA3-256 as the combiner over both shared secrets, the X25519 ciphertext and public key, and the label.

/** The label \.//^\ the combiner ends with. */
const LABEL = Uint8Array.of(0x5c, 0x2e, 0x2f, 0x2f, 0x5e, 0x5c)
const BASE = Uint8Array.of(9, ...new Uint8Array(31))
const M_PK = ML_KEM_768.lengths.publicKey, M_CT = ML_KEM_768.lengths.cipherText
const XWING_LENGTHS = { seed: 32, secretKey: 32, publicKey: M_PK + 32, cipherText: M_CT + 32, sharedSecret: 32, encapsulationSeed: 64 } as const

const xwNeed = (what: string, bytes: Uint8Array, length: number) => { if (!(bytes instanceof Uint8Array) || bytes.length !== length) throw new RangeError(proseFill(PROSE.quantumProcessingXWing_length, what, length)) }
/** The seed's expansion: ML-KEM-768's key pair from its first 64 bytes, the X25519 secret from its last 32. */
const expand = (secretKey: Uint8Array) => {
  xwNeed('secretKey', secretKey, 32)
  const e = shake256(secretKey, 96), mlkem = ML_KEM_768.keygen(e.subarray(0, 64)), skX = e.slice(64, 96)
  return { pkM: mlkem.publicKey, skM: mlkem.secretKey, skX, pkX: x25519(skX, BASE) }
}
const combine = (ssM: Uint8Array, ssX: Uint8Array, ctX: Uint8Array, pkX: Uint8Array) => sha3_256(concatBytes(ssM, ssX, ctX, pkX, LABEL))

export const X_WING = {
  name: 'X-Wing',
  lengths: XWING_LENGTHS,
  keygen(seed: Uint8Array = randomBytes(32)): KeyPair {
    const { pkM, pkX } = expand(seed)
    return { secretKey: Uint8Array.from(seed), publicKey: concatBytes(pkM, pkX) }
  },
  /** eseed is 64 bytes: ML-KEM's m, then the ephemeral X25519 secret. */
  encapsulate(publicKey: Uint8Array, eseed: Uint8Array = randomBytes(64)): { cipherText: Uint8Array; sharedSecret: Uint8Array } {
    xwNeed('publicKey', publicKey, XWING_LENGTHS.publicKey); xwNeed('eseed', eseed, 64)
    const pkM = publicKey.subarray(0, M_PK), pkX = publicKey.subarray(M_PK), ekX = eseed.subarray(32, 64)
    const ctX = x25519(ekX, BASE), ssX = x25519(ekX, pkX), m = ML_KEM_768.encapsulate(pkM, eseed.subarray(0, 32))
    return { cipherText: concatBytes(m.cipherText, ctX), sharedSecret: combine(m.sharedSecret, ssX, ctX, pkX) }
  },
  decapsulate(cipherText: Uint8Array, secretKey: Uint8Array): Uint8Array {
    xwNeed('cipherText', cipherText, XWING_LENGTHS.cipherText)
    const { skM, skX, pkX } = expand(secretKey), ctX = cipherText.subarray(M_CT)
    return combine(ML_KEM_768.decapsulate(cipherText.subarray(0, M_CT), skM), x25519(skX, ctX), ctX, pkX)
  },
} as const

// ECDSA (FIPS 186-5 §6), computed natively over the twelve curves of SP 800-186: P-224, P-256, P-384, P-521 in Jacobian coordinates
// over GF(p), and B-233…571, K-233…571 in homogeneous coordinates over GF(2^m) with a polynomial basis; key pair generation by both
// methods of Appendix A.2, signing with a given or drawn k, verification, and full public-key validation (SP 800-186 §D.1.1).

export type EcdsaCurveName = 'P-224' | 'P-256' | 'P-384' | 'P-521' | 'B-233' | 'B-283' | 'B-409' | 'B-571' | 'K-233' | 'K-283' | 'K-409' | 'K-571'
/** SP 800-186 §3 and §4: the field modulus (a prime, or the reduction polynomial), a, b, the base point G = (gx, gy), its order n, cofactor h. */
const CURVES: Record<EcdsaCurveName, { binary: boolean; modulus: string; a: string; b: string; gx: string; gy: string; n: string; h: number }> = {
  'P-224': { binary: false, modulus: 'ffffffffffffffffffffffffffffffff000000000000000000000001', a: 'fffffffffffffffffffffffffffffffefffffffffffffffffffffffe', b: 'b4050a850c04b3abf54132565044b0b7d7bfd8ba270b39432355ffb4', gx: 'b70e0cbd6bb4bf7f321390b94a03c1d356c21122343280d6115c1d21', gy: 'bd376388b5f723fb4c22dfe6cd4375a05a07476444d5819985007e34', n: 'ffffffffffffffffffffffffffff16a2e0b8f03e13dd29455c5c2a3d', h: 1 },
  'P-256': { binary: false, modulus: 'ffffffff00000001000000000000000000000000ffffffffffffffffffffffff', a: 'ffffffff00000001000000000000000000000000fffffffffffffffffffffffc', b: '5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b', gx: '6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296', gy: '4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5', n: 'ffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551', h: 1 },
  'P-384': { binary: false, modulus: 'fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000ffffffff', a: 'fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000fffffffc', b: 'b3312fa7e23ee7e4988e056be3f82d19181d9c6efe8141120314088f5013875ac656398d8a2ed19d2a85c8edd3ec2aef', gx: 'aa87ca22be8b05378eb1c71ef320ad746e1d3b628ba79b9859f741e082542a385502f25dbf55296c3a545e3872760ab7', gy: '3617de4a96262c6f5d9e98bf9292dc29f8f41dbd289a147ce9da3113b5f0b8c00a60b1ce1d7e819d7a431d7c90ea0e5f', n: 'ffffffffffffffffffffffffffffffffffffffffffffffffc7634d81f4372ddf581a0db248b0a77aecec196accc52973', h: 1 },
  'P-521': { binary: false, modulus: '1ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff', a: '1fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffc', b: '51953eb9618e1c9a1f929a21a0b68540eea2da725b99b315f3b8b489918ef109e156193951ec7e937b1652c0bd3bb1bf073573df883d2c34f1ef451fd46b503f00', gx: 'c6858e06b70404e9cd9e3ecb662395b4429c648139053fb521f828af606b4d3dbaa14b5e77efe75928fe1dc127a2ffa8de3348b3c1856a429bf97e7e31c2e5bd66', gy: '11839296a789a3bc0045c8a5fb42c7d1bd998f54449579b446817afbd17273e662c97ee72995ef42640c550b9013fad0761353c7086a272c24088be94769fd16650', n: '1fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffa51868783bf2f966b7fcc0148f709a5d03bb5c9b8899c47aebb6fb71e91386409', h: 1 },
  'B-233': { binary: true, modulus: '20000000000000000000000000000000000000004000000000000000001', a: '1', b: '66647ede6c332c7f8c0923bb58213b333b20e9ce4281fe115f7d8f90ad', gx: 'fac9dfcbac8313bb2139f1bb755fef65bc391f8b36f8f8eb7371fd558b', gy: '1006a08a41903350678e58528bebf8a0beff867a7ca36716f7e01f81052', n: '1000000000000000000000000000013e974e72f8a6922031d2603cfe0d7', h: 2 },
  'B-283': { binary: true, modulus: '800000000000000000000000000000000000000000000000000000000000000000010a1', a: '1', b: '27b680ac8b8596da5a4af8a19a0303fca97fd7645309fa2a581485af6263e313b79a2f5', gx: '5f939258db7dd90e1934f8c70b0dfec2eed25b8557eac9c80e2e198f8cdbecd86b12053', gy: '3676854fe24141cb98fe6d4b20d02b4516ff702350eddb0826779c813f0df45be8112f4', n: '3ffffffffffffffffffffffffffffffffffef90399660fc938a90165b042a7cefadb307', h: 2 },
  'B-409': { binary: true, modulus: '2000000000000000000000000000000000000000000000000000000000000000000000000000000008000000000000000000001', a: '1', b: '21a5c2c8ee9feb5c4b9a753b7b476b7fd6422ef1f3dd674761fa99d6ac27c8a9a197b272822f6cd57a55aa4f50ae317b13545f', gx: '15d4860d088ddb3496b0c6064756260441cde4af1771d4db01ffe5b34e59703dc255a868a1180515603aeab60794e54bb7996a7', gy: '61b1cfab6be5f32bbfa78324ed106a7636b9c5a7bd198d0158aa4f5488d08f38514f1fdf4b4f40d2181b3681c364ba0273c706', n: '10000000000000000000000000000000000000000000000000001e2aad6a612f33307be5fa47c3c9e052f838164cd37d9a21173', h: 2 },
  'B-571': { binary: true, modulus: '80000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000425', a: '1', b: '2f40e7e2221f295de297117b7f3d62f5c6a97ffcb8ceff1cd6ba8ce4a9a18ad84ffabbd8efa59332be7ad6756a66e294afd185a78ff12aa520e4de739baca0c7ffeff7f2955727a', gx: '303001d34b856296c16c0d40d3cd7750a93d1d2955fa80aa5f40fc8db7b2abdbde53950f4c0d293cdd711a35b67fb1499ae60038614f1394abfa3b4c850d927e1e7769c8eec2d19', gy: '37bf27342da639b6dccfffeb73d69d78c6c27a6009cbbca1980f8533921e8a684423e43bab08a576291af8f461bb2a8b3531d2f0485c19b16e2f1516e23dd3c1a4827af1b8ac15b', n: '3ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffe661ce18ff55987308059b186823851ec7dd9ca1161de93d5174d66e8382e9bb2fe84e47', h: 2 },
  'K-233': { binary: true, modulus: '20000000000000000000000000000000000000004000000000000000001', a: '0', b: '1', gx: '17232ba853a7e731af129f22ff4149563a419c26bf50a4c9d6eefad6126', gy: '1db537dece819b7f70f555a67c427a8cd9bf18aeb9b56e0c11056fae6a3', n: '8000000000000000000000000000069d5bb915bcd46efb1ad5f173abdf', h: 4 },
  'K-283': { binary: true, modulus: '800000000000000000000000000000000000000000000000000000000000000000010a1', a: '0', b: '1', gx: '503213f78ca44883f1a3b8162f188e553cd265f23c1567a16876913b0c2ac2458492836', gy: '1ccda380f1c9e318d90f95d07e5426fe87e45c0e8184698e45962364e34116177dd2259', n: '1ffffffffffffffffffffffffffffffffffe9ae2ed07577265dff7f94451e061e163c61', h: 4 },
  'K-409': { binary: true, modulus: '2000000000000000000000000000000000000000000000000000000000000000000000000000000008000000000000000000001', a: '0', b: '1', gx: '60f05f658f49c1ad3ab1890f7184210efd0987e307c84c27accfb8f9f67cc2c460189eb5aaaa62ee222eb1b35540cfe9023746', gy: '1e369050b7c4e42acba1dacbf04299c3460782f918ea427e6325165e9ea10e3da5f6c42e9c55215aa9ca27a5863ec48d8e0286b', n: '7ffffffffffffffffffffffffffffffffffffffffffffffffffe5f83b2d4ea20400ec4557d5ed3e3e7ca5b4b5c83b8e01e5fcf', h: 4 },
  'K-571': { binary: true, modulus: '80000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000425', a: '0', b: '1', gx: '26eb7a859923fbc82189631f8103fe4ac9ca2970012d5d46024804801841ca44370958493b205e647da304db4ceb08cbbd1ba39494776fb988b47174dca88c7e2945283a01c8972', gy: '349dc807f4fbf374f4aeade3bca95314dd58cec9f307a54ffc61efc006d8a2c9d4979c0ac44aea74fbebbb9f772aedcb620b01a7ba7af1b320430c8591984f601cd4c143ef1c7a3', n: '20000000000000000000000000000000000000000000000000000000000000000000000131850e1f19a63e4b391a8db917f4138b630d84be5d639381e91deb45cfe778f637c1001', h: 4 },
}

export type EcdsaHash = HashName

/** A point; z = 0 is the point at infinity. Prime curves read (x/z², y/z³), binary curves (x/z, y/z). */
type EcPoint = { x: bigint; y: bigint; z: bigint }
export type EcPublicKey = { x: bigint; y: bigint }
export type EcdsaSignature = { r: bigint; s: bigint }
type Arith = { add(P: EcPoint, Q: EcPoint): EcPoint; double(P: EcPoint): EcPoint; affine(P: EcPoint): EcPublicKey | null; onCurve(x: bigint, y: bigint): boolean; inField(v: bigint): boolean; mul(x: bigint, y: bigint): bigint; inv(x: bigint): bigint; toAffine(P: EcPoint, zi: bigint): EcPoint }

const bitLength = (v: bigint) => (v === 0n ? 0 : v.toString(2).length)
const big = (h: string) => BigInt(`0x${h}`)
const INFINITY: EcPoint = { x: 1n, y: 1n, z: 0n }

const primeArith = (p: bigint, a: bigint, b: bigint): Arith => {
  const m = (v: bigint) => { const r = v % p; return r < 0n ? r + p : r }
  const pow = (x: bigint, e: bigint) => { let r = 1n; x = m(x); while (e > 0n) { if (e & 1n) r = (r * x) % p; x = (x * x) % p; e >>= 1n } return r }
  const double = (P: EcPoint): EcPoint => {
    if (P.z === 0n || P.y === 0n) return INFINITY
    const XX = m(P.x * P.x), YY = m(P.y * P.y), YYYY = m(YY * YY), ZZ = m(P.z * P.z)
    const S = m(2n * ((P.x + YY) ** 2n - XX - YYYY)), M = m(3n * XX + a * ZZ * ZZ), T = m(M * M - 2n * S)
    return { x: T, y: m(M * (S - T) - 8n * YYYY), z: m((P.y + P.z) ** 2n - YY - ZZ) }
  }
  const add = (P: EcPoint, Q: EcPoint): EcPoint => {
    if (P.z === 0n) return Q
    if (Q.z === 0n) return P
    const Z1Z1 = m(P.z * P.z), Z2Z2 = m(Q.z * Q.z), U1 = m(P.x * Z2Z2), U2 = m(Q.x * Z1Z1), S1 = m(P.y * Q.z * Z2Z2), S2 = m(Q.y * P.z * Z1Z1)
    const H = m(U2 - U1), r = m(S2 - S1)
    if (H === 0n) return r === 0n ? double(P) : INFINITY
    const HH = m(H * H), HHH = m(H * HH), V = m(U1 * HH), X3 = m(r * r - HHH - 2n * V)
    return { x: X3, y: m(r * (V - X3) - S1 * HHH), z: m(P.z * Q.z * H) }
  }
  const toAffine = (P: EcPoint, zi: bigint): EcPoint => { const zi2 = m(zi * zi); return { x: m(P.x * zi2), y: m(P.y * zi2 * zi), z: 1n } }
  const affine = (P: EcPoint) => { if (P.z === 0n) return null; const A = toAffine(P, pow(P.z, p - 2n)); return { x: A.x, y: A.y } }
  return { add, double, affine, toAffine, mul: (x, y) => m(x * y), inv: (x) => pow(x, p - 2n), onCurve: (x, y) => m(y * y - (x * x * x + a * x + b)) === 0n, inField: (v) => v >= 0n && v < p }
}

/** GF(2^m) with the reduction polynomial f = x^m + r(x); y² + xy = x³ + ax² + b. */
const binaryArith = (f: bigint, a: bigint, b: bigint): Arith => {
  const m = bitLength(f) - 1, mask = (1n << BigInt(m)) - 1n
  const low: bigint[] = []; for (let i = 0; i < m; i += 1) if ((f >> BigInt(i)) & 1n) low.push(BigInt(i))
  const reduce = (c: bigint) => { while (c >> BigInt(m)) { const hi = c >> BigInt(m); c &= mask; for (const e of low) c ^= hi << e } return c }
  const mul = (x: bigint, y: bigint) => {
    const t: bigint[] = [0n, x]; for (let i = 2; i < 16; i += 1) t.push(i & 1 ? t[i - 1]! ^ x : t[i >> 1]! << 1n)
    let c = 0n; for (const ch of y.toString(16)) c = (c << 4n) ^ t[parseInt(ch, 16)]!
    return reduce(c)
  }
  /** x^(2^m − 2) = ∏ x^(2^i), i = 1…m−1. */
  const inv = (x: bigint) => { let s = x, r = 1n; for (let i = 1; i < m; i += 1) { s = mul(s, s); r = mul(r, s) } return r }
  const double = (P: EcPoint): EcPoint => {
    if (P.z === 0n || P.x === 0n) return INFINITY
    const s = mul(P.x, P.z), x2 = mul(P.x, P.x), t = x2 ^ mul(P.y, P.z), B = mul(t, t) ^ mul(t, s) ^ (a ? mul(s, s) : 0n)
    return { x: mul(s, B), y: mul(mul(x2, x2), s) ^ mul(t ^ s, B), z: mul(mul(s, s), s) }
  }
  const add = (P: EcPoint, Q: EcPoint): EcPoint => {
    if (P.z === 0n) return Q
    if (Q.z === 0n) return P
    const u = mul(P.y, Q.z) ^ mul(Q.y, P.z), v = mul(P.x, Q.z) ^ mul(Q.x, P.z)
    if (v === 0n) return u === 0n ? double(P) : INFINITY
    const W = mul(P.z, Q.z), v2 = mul(v, v), A = mul(W, mul(u, u) ^ mul(u, v) ^ (a ? v2 : 0n)) ^ mul(v2, v)
    return { x: mul(v, A), y: mul(u ^ v, A) ^ mul(v2, mul(Q.z, mul(u, P.x) ^ mul(v, P.y))), z: mul(mul(v2, v), W) }
  }
  const toAffine = (P: EcPoint, zi: bigint): EcPoint => ({ x: mul(P.x, zi), y: mul(P.y, zi), z: 1n })
  const affine = (P: EcPoint) => { if (P.z === 0n) return null; const A = toAffine(P, inv(P.z)); return { x: A.x, y: A.y } }
  return { add, double, affine, toAffine, mul, inv, onCurve: (x, y) => (mul(y, y) ^ mul(x, y) ^ mul(mul(x, x), x) ^ (a ? mul(x, x) : 0n) ^ b) === 0n, inField: (v) => v >= 0n && bitLength(v) <= m }
}

export type KeyGenerationMode = 'testing candidates' | 'extra bits'
/** A per-message secret k (drawn by A.3.2 when absent), and SP 800-106's random value rv of rvBits bits for randomized hashing. */
export type EcdsaSignOptions = { k?: bigint; /** k by RFC 6979 from d and the digest (FIPS 186-5 §6.3.2), never drawn. */ deterministic?: boolean; randomValue?: Uint8Array; randomValueBits?: number }
export type EcdsaVerifyOptions = { randomValue?: Uint8Array; randomValueBits?: number }
export type EcdsaScheme = {
  readonly name: EcdsaCurveName
  readonly n: bigint
  /** the bit length N of n. */
  readonly bits: number
  getPublicKey(d: bigint): EcPublicKey
  /** FIPS 186-5 A.2.1 (extra bits) or A.2.2 (testing candidates), drawing from random. */
  keygen(mode?: KeyGenerationMode, random?: (n: number) => Uint8Array): { d: bigint; Q: EcPublicKey }
  sign(message: Uint8Array, d: bigint, hash: EcdsaHash, options?: EcdsaSignOptions): EcdsaSignature
  /** Never throws: any malformed input is false. */
  verify(signature: EcdsaSignature, message: Uint8Array, Q: EcPublicKey, hash: EcdsaHash, options?: EcdsaVerifyOptions): boolean
  checkPublicKey(Q: EcPublicKey): boolean
}

/** SP 800-106 §3.3: M′ = rv ‖ ((M ‖ padding) ⊕ R) ‖ |rv| as 16 bits, with its bit length, bits read most significant first; R is rv repeated, its
 *  last partial copy the rightmost remainder bits of rv, as NIST's ACVP vectors compute it. */
export const randomizeMessage = (message: Uint8Array, rv: Uint8Array, rvBits = rv.length * 8): { bytes: Uint8Array; bitLength: number } => {
  if (!(rv instanceof Uint8Array) || !Number.isInteger(rvBits) || rvBits < 80 || rvBits > 1024 || rvBits > rv.length * 8) throw new RangeError(proseFill(PROSE.quantumProcessingEcdsa_randomValue, rvBits))
  const bit = (b: Uint8Array, i: number) => (b[i >> 3]! >> (7 - (i & 7))) & 1
  const mBits = message.length * 8, padLength = mBits >= rvBits - 1 ? 1 : rvBits - mBits, total = rvBits + mBits + padLength + 16
  const out = new Uint8Array(Math.ceil(total / 8)), set = (i: number, v: number) => { if (v) out[i >> 3]! |= 0x80 >> (i & 7) }
  for (let i = 0; i < rvBits; i += 1) set(i, bit(rv, i))
  const whole = Math.floor((mBits + padLength) / rvBits) * rvBits, remainder = mBits + padLength - whole
  for (let i = 0; i < mBits + padLength; i += 1) set(rvBits + i, (i < mBits ? bit(message, i) : i === mBits ? 1 : 0) ^ bit(rv, i < whole ? i % rvBits : rvBits - remainder + (i - whole)))
  for (let i = 0; i < 16; i += 1) set(rvBits + mBits + padLength + i, (rvBits >> (15 - i)) & 1)
  return { bytes: out, bitLength: total }
}

const ecSchemeOf = (name: EcdsaCurveName): EcdsaScheme => {
  const c = CURVES[name], n = big(c.n), N = bitLength(n)
  const ar = c.binary ? binaryArith(big(c.modulus), big(c.a), big(c.b)) : primeArith(big(c.modulus), big(c.a), big(c.b))
  const G: EcPoint = { x: big(c.gx), y: big(c.gy), z: 1n }
  const times = (k: bigint, P: EcPoint): EcPoint => { let R = INFINITY; for (let i = bitLength(k) - 1; i >= 0; i -= 1) { R = ar.double(R); if ((k >> BigInt(i)) & 1n) R = ar.add(R, P) } return R }
  /** j·16^i·G for j = 1…15, made affine at once (Montgomery's simultaneous inversion), so [k]G is one addition per hex digit of k. */
  let table: EcPoint[][] | undefined
  const fixed = () => {
    if (table) return table
    const rows: EcPoint[][] = []; let B = G
    for (let i = 0; i * 4 < N; i += 1) { const row = [B]; for (let j = 2; j < 16; j += 1) row.push(j & 1 ? ar.add(row[j - 2]!, B) : ar.double(row[(j >> 1) - 1]!)); rows.push(row); B = ar.double(row[7]!) }
    const flat = rows.flat(), prefix: bigint[] = []; let acc = 1n
    for (const P of flat) { prefix.push(acc); acc = ar.mul(acc, P.z) }
    let inv = ar.inv(acc)
    for (let i = flat.length - 1; i >= 0; i -= 1) { const zi = ar.mul(inv, prefix[i]!); inv = ar.mul(inv, flat[i]!.z); flat[i] = ar.toAffine(flat[i]!, zi) }
    table = rows.map((_, i) => flat.slice(i * 15, i * 15 + 15))
    return table
  }
  const timesG = (k: bigint): EcPoint => { const t = fixed(); let R = INFINITY; for (let i = 0; k > 0n; i += 1, k >>= 4n) { const j = Number(k & 15n); if (j) R = ar.add(R, t[i]![j - 1]!) } return R }
  const modN = (v: bigint) => { const r = v % n; return r < 0n ? r + n : r }
  const invN = (v: bigint) => { let r = 1n, x = modN(v), e = n - 2n; while (e > 0n) { if (e & 1n) r = (r * x) % n; x = (x * x) % n; e >>= 1n } return r }
  /** §6.4.1 step 2: H(M), or H(M′) under randomized hashing, and its leftmost min(N, hashlen) bits as an integer. */
  const hashed = (message: Uint8Array, hash: EcdsaHash, o: EcdsaVerifyOptions) => {
    const h = APPROVED_HASHES[hash]; if (!h) throw new RangeError(proseFill(PROSE.quantumProcessingEcdsa_hash, hash))
    const H = o.randomValue ? (({ bytes, bitLength }) => h.hash(bytes, bitLength))(randomizeMessage(message, o.randomValue, o.randomValueBits)) : h.hash(message)
    return { H, e: bits2int(H) }
  }
  /** RFC 6979 §2.3.2: the leftmost N bits of b as an integer. */
  const bits2int = (b: Uint8Array) => { const v = BigInt(`0x${hex(b) || '0'}`); return b.length * 8 > N ? v >> BigInt(b.length * 8 - N) : v }
  /** RFC 6979 §3.2 (FIPS 186-5 §6.3.2): the candidates k from d and H by HMAC_DRBG over the signing hash, whose block is 64 or 128 bytes for
   *  SHA-2 and the sponge rate 200 − 2·hashlen for SHA-3; the first in [1, n − 1] signs, the next only if r or s is 0. */
  function* deterministicK(d: bigint, H: Uint8Array, hash: EcdsaHash): Generator<bigint> {
    const sha3 = /^SHA3-(\d+)$/.exec(hash), block = sha3 ? 200 - Number(sha3[1]) / 4 : /^SHA2-(224|256)$/.test(hash) ? 64 : /^SHA2-/.test(hash) ? 128 : 0
    if (!block) throw new RangeError(proseFill(PROSE.quantumProcessingEcdsa_deterministic, hash))
    const mac = hmacOf((x) => APPROVED_HASHES[hash].hash(x), block), rlen = Math.ceil(N / 8)
    const octets = (v: bigint) => { const o = new Uint8Array(rlen); for (let i = rlen - 1; i >= 0; i -= 1, v >>= 8n) o[i] = Number(v & 255n); return o }
    const x = octets(d), h1 = octets(modN(bits2int(H)))
    let V: Uint8Array = new Uint8Array(H.length).fill(1), K: Uint8Array = new Uint8Array(H.length)
    K = mac(K, concatBytes(V, Uint8Array.of(0), x, h1)); V = mac(K, V)
    K = mac(K, concatBytes(V, Uint8Array.of(1), x, h1)); V = mac(K, V)
    for (;;) {
      let T: Uint8Array = new Uint8Array(0); while (T.length * 8 < N) { V = mac(K, V); T = concatBytes(T, V) }
      const k = bits2int(T); if (k >= 1n && k < n) yield k
      K = mac(K, concatBytes(V, Uint8Array.of(0))); V = mac(K, V)
    }
  }
  const scalar = (what: string, v: bigint) => { if (typeof v !== 'bigint' || v < 1n || v >= n) throw new RangeError(proseFill(PROSE.quantumProcessingEcdsa_scalar, what)) }
  const getPublicKey = (d: bigint) => { scalar('d', d); return ar.affine(timesG(d))! }
  const draw = (random: (n: number) => Uint8Array, bits: number) => { const bytes = random(Math.ceil(bits / 8)); let v = 0n; for (const x of bytes) v = (v << 8n) | BigInt(x); return v >> BigInt(bytes.length * 8 - bits) }
  /** A.2.2 / A.3.2: an N-bit candidate c, refused while c > n − 2; then c + 1. */
  const candidate = (random: (n: number) => Uint8Array) => { for (;;) { const v = draw(random, N); if (v <= n - 2n) return v + 1n } }
  const checkPublicKey = (Q: EcPublicKey) => {
    if (!Q || typeof Q.x !== 'bigint' || typeof Q.y !== 'bigint' || !ar.inField(Q.x) || !ar.inField(Q.y) || !ar.onCurve(Q.x, Q.y)) return false
    return times(n, { x: Q.x, y: Q.y, z: 1n }).z === 0n
  }
  return {
    name, n, bits: N, getPublicKey,
    keygen: (mode = 'testing candidates', random = randomBytes) => {
      const d = mode === 'extra bits' ? (draw(random, N + 64) % (n - 1n)) + 1n : candidate(random)
      return { d, Q: getPublicKey(d) }
    },
    sign: (message, d, hash, options = {}) => {
      scalar('d', d)
      if (options.deterministic && options.k !== undefined) throw new RangeError(proseFill(PROSE.quantumProcessingEcdsa_deterministic, hash))
      const { H, e } = hashed(message, hash, options), ks = options.deterministic ? deterministicK(d, H, hash) : null
      for (;;) {
        const k = ks ? ks.next().value as bigint : options.k ?? candidate(randomBytes); scalar('k', k)
        const r = modN(ar.affine(timesG(k))!.x), s = modN(invN(k) * (e + r * d))
        if (r !== 0n && s !== 0n) return { r, s }
        if (options.k !== undefined) throw new RangeError(proseFill(PROSE.quantumProcessingEcdsa_scalar, 'k'))
      }
    },
    verify: (signature, message, Q, hash, options = {}) => {
      try {
        const { r, s } = signature
        if (typeof r !== 'bigint' || typeof s !== 'bigint' || r < 1n || r >= n || s < 1n || s >= n || !checkPublicKey(Q)) return false
        const w = invN(s), R = ar.affine(ar.add(timesG(modN(hashed(message, hash, options).e * w)), times(modN(r * w), { x: Q.x, y: Q.y, z: 1n })))
        return R !== null && modN(R.x) === r
      } catch { return false }
    },
    checkPublicKey,
  }
}

export const ECDSA = Object.fromEntries((Object.keys(CURVES) as EcdsaCurveName[]).map((name) => [name, ecSchemeOf(name)])) as Record<EcdsaCurveName, EcdsaScheme>

// SLH-DSA (FIPS 205), computed natively: WOTS+, XMSS, the hypertree and FORS under the SHA2 and SHAKE instantiations (§11), for the
// twelve parameter sets of Table 2; the internal algorithms (18–20) under the external pure and pre-hash interfaces (22–25).

export type SlhLengths = { seed: number; publicKey: number; secretKey: number; signature: number }
/** context: at most 255 bytes; random: n bytes of addrnd; deterministic: addrnd = PK.seed; preHash: sign PH(M) as HashSLH-DSA. */
export type SlhSignOptions = { context?: Uint8Array; random?: Uint8Array; deterministic?: boolean; preHash?: HashName }
export type SlhVerifyOptions = { context?: Uint8Array; preHash?: HashName }
export type SlhScheme = {
  readonly name: string
  readonly lengths: SlhLengths
  /** Algorithm 21 (and 18): the seed is SK.seed ‖ SK.prf ‖ PK.seed, 3n bytes, drawn fresh when not given. */
  keygen(seed?: Uint8Array): KeyPair
  sign(message: Uint8Array, secretKey: Uint8Array, options?: SlhSignOptions): Uint8Array
  /** Never throws: any malformed input is false. */
  verify(signature: Uint8Array, message: Uint8Array, publicKey: Uint8Array, options?: SlhVerifyOptions): boolean
  /** Algorithm 19 on a formatted M′; addrnd absent is the deterministic variant (opt_rand = PK.seed). */
  signInternal(mPrime: Uint8Array, secretKey: Uint8Array, addrnd?: Uint8Array): Uint8Array
  /** Algorithm 20 on a formatted M′; never throws. */
  verifyInternal(signature: Uint8Array, mPrime: Uint8Array, publicKey: Uint8Array): boolean
}

// ADRS (§4.2): layer at 0, tree at 4 (12 bytes), type at 16, then three words at 20, 24 and 28 whose meaning the type fixes.
const SLH_WOTS_HASH = 0, SLH_WOTS_PK = 1, SLH_TREE = 2, SLH_FORS_TREE = 3, SLH_FORS_ROOTS = 4, SLH_WOTS_PRF = 5, SLH_FORS_PRF = 6
const slhPut = (a: Uint8Array, at: number, x: number) => { a[at] = x >>> 24; a[at + 1] = (x >>> 16) & 255; a[at + 2] = (x >>> 8) & 255; a[at + 3] = x & 255 }
const slhWord = (a: Uint8Array, at: number) => ((a[at]! << 24) | (a[at + 1]! << 16) | (a[at + 2]! << 8) | a[at + 3]!) >>> 0
const slhSetTree = (a: Uint8Array, t: bigint) => { slhPut(a, 4, 0); slhPut(a, 8, Number(t >> 32n)); slhPut(a, 12, Number(t & 0xffffffffn)) }
const slhSetType = (a: Uint8Array, type: number) => { slhPut(a, 16, type); a.fill(0, 20) }
/** A copy of ADRS of another type that keeps the key pair address (the SLH_WOTS_PRF, SLH_WOTS_PK, SLH_FORS_PRF and SLH_FORS_ROOTS addresses). */
const slhSibling = (a: Uint8Array, type: number) => { const b = a.slice(); slhSetType(b, type); slhPut(b, 20, slhWord(a, 20)); return b }
/** Algorithm 4: the out digits of b bits each that X holds, most significant first. */
const slhBase2b = (X: Uint8Array, b: number, out: number): number[] => {
  const digits: number[] = []; let at = 0, bits = 0, total = 0
  for (let o = 0; o < out; o += 1) {
    while (bits < b) { total = (total << 8) | X[at++]!; bits += 8 }
    bits -= b; digits.push((total >>> bits) & ((1 << b) - 1)); total &= (1 << bits) - 1
  }
  return digits
}
const slhToInt = (X: Uint8Array): bigint => X.reduce((t, x) => (t << 8n) | BigInt(x), 0n)

const slhSchemeOf = (name: string, family: 'SHA2' | 'SHAKE', n: number, h: number, d: number, a: number, k: number): SlhScheme => {
  // §5: w = 16; len1 and len2 the message and checksum digits; §9-10: the digest splits into md, the tree index and the leaf index.
  const hp = h / d, len1 = 2 * n, len2 = Math.floor(Math.log2(len1 * 15) / 4) + 1, len = len1 + len2, csumShift = (8 - ((len2 * 4) % 8)) % 8, csumBytes = Math.ceil((len2 * 4) / 8)
  const mdBytes = Math.ceil((k * a) / 8), treeBytes = Math.ceil((h - hp) / 8), leafBytes = Math.ceil(hp / 8), m = mdBytes + treeBytes + leafBytes
  const lengths: SlhLengths = { seed: 3 * n, publicKey: 2 * n, secretKey: 4 * n, signature: (1 + k * (1 + a) + h + d * len) * n }
  type Hashes = { prf: (skSeed: Uint8Array, adrs: Uint8Array) => Uint8Array; f: (adrs: Uint8Array, x: Uint8Array) => Uint8Array; h: (adrs: Uint8Array, x: Uint8Array) => Uint8Array }
  /** §11.1 (SHAKE) or §11.2 (SHA2) bound to PK.seed: F, H and T share one form, PRF is F on SK.seed; SHA2's ADRS is compressed to 22 bytes. */
  const hashesOf = (pkSeed: Uint8Array): Hashes => {
    if (family === 'SHAKE') { const g = (adrs: Uint8Array, x: Uint8Array) => shake256(concatBytes(pkSeed, adrs, x), n); return { prf: (s, adrs) => g(adrs, s), f: g, h: g } }
    const small = sha256Seeded(concatBytes(pkSeed, new Uint8Array(64 - n))), big = n === 16 ? small : sha512Seeded(concatBytes(pkSeed, new Uint8Array(128 - n)))
    const via = (hash: (rest: Uint8Array) => Uint8Array) => (adrs: Uint8Array, x: Uint8Array) => {
      const rest = new Uint8Array(22 + x.length); rest[0] = adrs[3]!; rest.set(adrs.subarray(8, 16), 1); rest[9] = adrs[19]!; rest.set(adrs.subarray(20, 32), 10); rest.set(x, 22)
      return hash(rest).subarray(0, n)
    }
    const f = via(small)
    return { prf: (s, adrs) => f(adrs, s), f, h: via(big) }
  }
  const msgHash = n === 16 ? (x: Uint8Array) => sha256(x) : (x: Uint8Array) => sha512(x)
  const hmac = hmacOf(msgHash, n === 16 ? 64 : 128)
  /** PRF_msg: the randomizer R from SK.prf, opt_rand and M. */
  const prfMsg = (skPrf: Uint8Array, optRand: Uint8Array, M: Uint8Array) => family === 'SHAKE' ? shake256(concatBytes(skPrf, optRand, M), n) : hmac(skPrf, concatBytes(optRand, M)).slice(0, n)
  /** H_msg: m bytes from R, PK.seed, PK.root and M (SHA2: MGF1 over the hash of all four). */
  const hMsg = (R: Uint8Array, pkSeed: Uint8Array, pkRoot: Uint8Array, M: Uint8Array) => {
    if (family === 'SHAKE') return shake256(concatBytes(R, pkSeed, pkRoot, M), m)
    const seed = concatBytes(R, pkSeed, msgHash(concatBytes(R, pkSeed, pkRoot, M))), out = new Uint8Array(m)
    for (let c = 0, at = 0; at < m; c += 1) { const block = msgHash(concatBytes(seed, Uint8Array.of(c >>> 24, (c >>> 16) & 255, (c >>> 8) & 255, c & 255))); out.set(block.subarray(0, m - at), at); at += block.length }
    return out
  }

  /** Algorithm 5: s steps of the chain from step i. */
  const chain = (H: Hashes, X: Uint8Array, i: number, s: number, adrs: Uint8Array) => { let t = X; for (let j = i; j < i + s; j += 1) { slhPut(adrs, 28, j); t = H.f(adrs, t) } return t }
  /** §5.2: the len base-16 digits WOTS+ signs, the message's then its checksum's. */
  const digits = (M: Uint8Array) => {
    const msg = slhBase2b(M, 4, len1); let csum = 0; for (const x of msg) csum += 15 - x
    csum <<= csumShift; const bytes = new Uint8Array(csumBytes); for (let i = 0; i < csumBytes; i += 1) bytes[i] = (csum >>> (8 * (csumBytes - 1 - i))) & 255
    return msg.concat(slhBase2b(bytes, 4, len2))
  }
  /** Algorithms 6 and 7 together: the chains run to step `to(i)` from the secret start (pkGen when to is 15, sign otherwise). */
  const wotsChains = (H: Hashes, skSeed: Uint8Array, adrs: Uint8Array, to: (i: number) => number) => {
    const sk = slhSibling(adrs, SLH_WOTS_PRF), out = new Uint8Array(len * n)
    for (let i = 0; i < len; i += 1) { slhPut(sk, 24, i); slhPut(adrs, 24, i); out.set(chain(H, H.prf(skSeed, sk), 0, to(i), adrs), i * n) }
    return out
  }
  const wotsPk = (H: Hashes, ends: Uint8Array, adrs: Uint8Array) => H.h(slhSibling(adrs, SLH_WOTS_PK), ends)
  /** Algorithm 8: the WOTS+ public key a signature of M implies. */
  const wotsPkFromSig = (H: Hashes, sig: Uint8Array, M: Uint8Array, adrs: Uint8Array) => {
    const msg = digits(M), ends = new Uint8Array(len * n)
    for (let i = 0; i < len; i += 1) { slhPut(adrs, 24, i); ends.set(chain(H, sig.subarray(i * n, (i + 1) * n), msg[i]!, 15 - msg[i]!, adrs), i * n) }
    return wotsPk(H, ends, adrs)
  }
  /** Algorithms 9 and 10 at once: every leaf of the XMSS tree at ADRS, its root, and the authentication path of leaf idx. */
  const xmssTree = (H: Hashes, skSeed: Uint8Array, adrs: Uint8Array, idx: number) => {
    let level: Uint8Array[] = []
    for (let i = 0; i < 2 ** hp; i += 1) { slhSetType(adrs, SLH_WOTS_HASH); slhPut(adrs, 20, i); level.push(wotsPk(H, wotsChains(H, skSeed, adrs, () => 15), adrs)) }
    const auth: Uint8Array[] = []
    for (let z = 1; z <= hp; z += 1) {
      auth.push(level[(idx >> (z - 1)) ^ 1]!); const next: Uint8Array[] = []
      for (let i = 0; i < level.length / 2; i += 1) { slhSetType(adrs, SLH_TREE); slhPut(adrs, 24, z); slhPut(adrs, 28, i); next.push(H.h(adrs, concatBytes(level[2 * i]!, level[2 * i + 1]!))) }
      level = next
    }
    return { root: level[0]!, auth }
  }
  /** Algorithm 11: the root an XMSS signature of M at leaf idx implies. */
  const xmssPkFromSig = (H: Hashes, idx: number, sig: Uint8Array, M: Uint8Array, adrs: Uint8Array) => {
    slhSetType(adrs, SLH_WOTS_HASH); slhPut(adrs, 20, idx)
    let node = wotsPkFromSig(H, sig.subarray(0, len * n), M, adrs), at = idx
    slhSetType(adrs, SLH_TREE)
    for (let z = 0; z < hp; z += 1) {
      const auth = sig.subarray((len + z) * n, (len + z + 1) * n); slhPut(adrs, 24, z + 1); at >>>= 1; slhPut(adrs, 28, at)
      node = H.h(adrs, ((idx >> z) & 1) === 0 ? concatBytes(node, auth) : concatBytes(auth, node))
    }
    return node
  }
  /** Algorithm 12: the hypertree signature of M, each layer's XMSS root signed by the layer above. */
  const htSign = (H: Hashes, M: Uint8Array, skSeed: Uint8Array, tree: bigint, leaf: number) => {
    const adrs = new Uint8Array(32), parts: Uint8Array[] = []; let msg = M
    for (let j = 0; j < d; j += 1) {
      if (j > 0) { leaf = Number(tree & BigInt(2 ** hp - 1)); tree >>= BigInt(hp); slhPut(adrs, 0, j) }
      slhSetTree(adrs, tree)
      const { root, auth } = xmssTree(H, skSeed, adrs, leaf)
      slhSetType(adrs, SLH_WOTS_HASH); slhPut(adrs, 20, leaf); const m = digits(msg)
      parts.push(wotsChains(H, skSeed, adrs, (i) => m[i]!), ...auth); msg = root
    }
    return concatBytes(...parts)
  }
  /** Algorithm 13. */
  const htVerify = (H: Hashes, M: Uint8Array, sig: Uint8Array, tree: bigint, leaf: number, root: Uint8Array) => {
    const adrs = new Uint8Array(32), size = (len + hp) * n; let node = M
    for (let j = 0; j < d; j += 1) {
      if (j > 0) { leaf = Number(tree & BigInt(2 ** hp - 1)); tree >>= BigInt(hp); slhPut(adrs, 0, j) }
      slhSetTree(adrs, tree); node = xmssPkFromSig(H, leaf, sig.subarray(j * size, (j + 1) * size), node, adrs)
    }
    return equalBytes(node, root)
  }
  const forsSk = (H: Hashes, skSeed: Uint8Array, adrs: Uint8Array, idx: number) => { const s = slhSibling(adrs, SLH_FORS_PRF); slhPut(s, 28, idx); return H.prf(skSeed, s) }
  /** Algorithms 14–16 at once: per FORS tree, the secret of the leaf md picks and its authentication path. */
  const forsSign = (H: Hashes, md: Uint8Array, skSeed: Uint8Array, adrs: Uint8Array) => {
    const picks = slhBase2b(md, a, k), parts: Uint8Array[] = []
    for (let i = 0; i < k; i += 1) {
      let level: Uint8Array[] = []
      for (let j = 0; j < 2 ** a; j += 1) {
        const sk = forsSk(H, skSeed, adrs, i * 2 ** a + j); if (j === picks[i]) parts.push(sk)
        slhPut(adrs, 24, 0); slhPut(adrs, 28, i * 2 ** a + j); level.push(H.f(adrs, sk))
      }
      for (let z = 1; z <= a; z += 1) {
        parts.push(level[(picks[i]! >> (z - 1)) ^ 1]!); const next: Uint8Array[] = []
        for (let t = 0; t < level.length / 2; t += 1) { slhPut(adrs, 24, z); slhPut(adrs, 28, i * 2 ** (a - z) + t); next.push(H.h(adrs, concatBytes(level[2 * t]!, level[2 * t + 1]!))) }
        level = next
      }
    }
    return concatBytes(...parts)
  }
  /** Algorithm 17: the FORS public key a signature of md implies. */
  const forsPkFromSig = (H: Hashes, sig: Uint8Array, md: Uint8Array, adrs: Uint8Array) => {
    const picks = slhBase2b(md, a, k), roots = new Uint8Array(k * n)
    for (let i = 0; i < k; i += 1) {
      const off = i * (a + 1) * n; let at = i * 2 ** a + picks[i]!
      slhPut(adrs, 24, 0); slhPut(adrs, 28, at); let node = H.f(adrs, sig.subarray(off, off + n))
      for (let j = 0; j < a; j += 1) {
        const auth = sig.subarray(off + (j + 1) * n, off + (j + 2) * n); slhPut(adrs, 24, j + 1); at >>>= 1; slhPut(adrs, 28, at)
        node = H.h(adrs, ((picks[i]! >> j) & 1) === 0 ? concatBytes(node, auth) : concatBytes(auth, node))
      }
      roots.set(node, i * n)
    }
    return H.h(slhSibling(adrs, SLH_FORS_ROOTS), roots)
  }
  /** The digest's three parts (Algorithms 19–20, lines 6–11). */
  const split = (digest: Uint8Array) => ({
    md: digest.subarray(0, mdBytes),
    tree: slhToInt(digest.subarray(mdBytes, mdBytes + treeBytes)) & ((1n << BigInt(h - hp)) - 1n),
    leaf: Number(slhToInt(digest.subarray(mdBytes + treeBytes, m)) & BigInt(2 ** hp - 1)),
  })
  const need = (field: string, x: Uint8Array, bytes: number) => { if (!(x instanceof Uint8Array) || x.length !== bytes) throw new RangeError(proseFill(PROSE.quantumProcessingSlhDsa_length, field, bytes)) }
  /** Algorithm 18. */
  const keygenInternal = (skSeed: Uint8Array, skPrf: Uint8Array, pkSeed: Uint8Array): KeyPair => {
    const adrs = new Uint8Array(32); slhPut(adrs, 0, d - 1)
    const root = xmssTree(hashesOf(pkSeed), skSeed, adrs, 0).root
    return { publicKey: concatBytes(pkSeed, root), secretKey: concatBytes(skSeed, skPrf, pkSeed, root) }
  }
  const signInternal = (M: Uint8Array, secretKey: Uint8Array, addrnd?: Uint8Array) => {
    need('secretKey', secretKey, 4 * n); if (addrnd !== undefined) need('addrnd', addrnd, n)
    const skSeed = secretKey.subarray(0, n), skPrf = secretKey.subarray(n, 2 * n), pkSeed = secretKey.subarray(2 * n, 3 * n), pkRoot = secretKey.subarray(3 * n), H = hashesOf(pkSeed)
    const R = prfMsg(skPrf, addrnd ?? pkSeed, M), { md, tree, leaf } = split(hMsg(R, pkSeed, pkRoot, M))
    const adrs = new Uint8Array(32); slhSetTree(adrs, tree); slhSetType(adrs, SLH_FORS_TREE); slhPut(adrs, 20, leaf)
    const sigFors = forsSign(H, md, skSeed, adrs), pkFors = forsPkFromSig(H, sigFors, md, adrs)
    return concatBytes(R, sigFors, htSign(H, pkFors, skSeed, tree, leaf))
  }
  const verifyInternal = (signature: Uint8Array, M: Uint8Array, publicKey: Uint8Array) => {
    try {
      if (signature.length !== lengths.signature || publicKey.length !== 2 * n) return false
      const pkSeed = publicKey.subarray(0, n), pkRoot = publicKey.subarray(n), H = hashesOf(pkSeed), R = signature.subarray(0, n), forsEnd = n + k * (1 + a) * n
      const { md, tree, leaf } = split(hMsg(R, pkSeed, pkRoot, M))
      const adrs = new Uint8Array(32); slhSetTree(adrs, tree); slhSetType(adrs, SLH_FORS_TREE); slhPut(adrs, 20, leaf)
      return htVerify(H, forsPkFromSig(H, signature.subarray(n, forsEnd), md, adrs), signature.subarray(forsEnd), tree, leaf, pkRoot)
    } catch { return false }
  }
  /** Algorithms 22–25: M′ = 0 ‖ |ctx| ‖ ctx ‖ M, or 1 ‖ |ctx| ‖ ctx ‖ OID ‖ PH(M) for HashSLH-DSA. */
  const formatted = (message: Uint8Array, context: Uint8Array, preHash?: HashName): Uint8Array => {
    if (context.length > 255) throw new RangeError(proseFill(PROSE.quantumProcessingSlhDsa_context, context.length))
    if (!preHash) return concatBytes(Uint8Array.of(0, context.length), context, message)
    const ph = APPROVED_HASHES[preHash]; if (!ph) throw new RangeError(proseFill(PROSE.quantumProcessingSlhDsa_preHash, String(preHash)))
    return concatBytes(Uint8Array.of(1, context.length), context, Uint8Array.of(0x06, 0x09, 0x60, 0x86, 0x48, 0x01, 0x65, 0x03, 0x04, 0x02, ph.oid), ph.hash(message))
  }
  return {
    name, lengths, signInternal, verifyInternal,
    keygen(seed = randomBytes(3 * n)) { need('seed', seed, 3 * n); return keygenInternal(seed.subarray(0, n), seed.subarray(n, 2 * n), seed.subarray(2 * n)) },
    sign(message, secretKey, options = {}) {
      if (options.deterministic && options.random) throw new RangeError(PROSE.quantumProcessingSlhDsa_deterministic)
      return signInternal(formatted(message, options.context ?? new Uint8Array(0), options.preHash), secretKey, options.deterministic ? undefined : options.random ?? randomBytes(n))
    },
    verify(signature, message, publicKey, options = {}) {
      try { return verifyInternal(signature, formatted(message, options.context ?? new Uint8Array(0), options.preHash), publicKey) } catch { return false }
    },
  }
}
// Table 2: n, h, d, a, k for each set; h′, m and the signature size follow from them.
export type SlhName = `SLH-DSA-${'SHA2' | 'SHAKE'}-${'128' | '192' | '256'}${'s' | 'f'}`
const SLH_SETS = [['128s', 16, 63, 7, 12, 14], ['128f', 16, 66, 22, 6, 33], ['192s', 24, 63, 7, 14, 17], ['192f', 24, 66, 22, 8, 33], ['256s', 32, 64, 8, 14, 22], ['256f', 32, 68, 17, 9, 35]] as const
export const SLH_DSA = Object.fromEntries((['SHA2', 'SHAKE'] as const).flatMap((family) => SLH_SETS.map(([set, n, h, d, a, k]) => {
  const name = `SLH-DSA-${family}-${set}`; return [name, slhSchemeOf(name, family, n, h, d, a, k)]
}))) as Record<SlhName, SlhScheme>

// The toolbox's sets, every one computed above. ECDSA-P256 keeps the form it always had: a 48-byte seed reduced to d = (seed mod (n − 1)) + 1
// (FIPS 186-5 A.2.1), the public key uncompressed (0x04 ‖ x ‖ y), and a deterministic signature r ‖ s over SHA-256 with s in the lower half.
const P256 = () => ECDSA['P-256']
const bigOf = (b: Uint8Array) => BigInt(`0x${hex(b) || '0'}`)
const fixed32 = (v: bigint) => { const o = new Uint8Array(32); for (let i = 31; i >= 0; i -= 1, v >>= 8n) o[i] = Number(v & 255n); return o }
const ECDSA_P256 = {
  name: 'ECDSA-P256',
  lengths: { seed: 48, secretKey: 32, publicKey: 65, signature: 64 },
  keygen(seed: Uint8Array = randomBytes(48)): KeyPair {
    const d = (bigOf(seed) % (P256().n - 1n)) + 1n, Q = P256().getPublicKey(d)
    return { secretKey: fixed32(d), publicKey: concatBytes(Uint8Array.of(4), fixed32(Q.x), fixed32(Q.y)) }
  },
  sign(message: Uint8Array, secretKey: Uint8Array): Uint8Array {
    const { r, s } = P256().sign(message, bigOf(secretKey), 'SHA2-256', { deterministic: true }), n = P256().n
    return concatBytes(fixed32(r), fixed32(s > n >> 1n ? n - s : s))
  },
  verify(signature: Uint8Array, message: Uint8Array, publicKey: Uint8Array): boolean {
    if (signature.length !== 64 || publicKey.length !== 65 || publicKey[0] !== 4) return false
    return P256().verify({ r: bigOf(signature.subarray(0, 32)), s: bigOf(signature.subarray(32)) }, message, { x: bigOf(publicKey.subarray(1, 33)), y: bigOf(publicKey.subarray(33)) }, 'SHA2-256')
  },
}
const KEMS = { ...ML_KEM, 'X-Wing': X_WING }
const SIGNS = { ...ML_DSA, ...SLH_DSA, Ed25519: { ...ED25519, lengths: { ...ED25519.lengths, seed: 32 } }, 'ECDSA-P256': ECDSA_P256 }
/** CNSA 2.0's algorithms, exactly: what National Security Systems may use; every other set here is served beside them, never in their place. */
export const CNSA_CORE = ['ML-KEM-1024', 'ML-DSA-87', 'HSS/LMS', 'XMSS', 'SHA-384', 'SHA-512', 'AES-256-GCM'] as const
