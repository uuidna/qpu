// Tsvetan Rouschev, @uuidna/qpu-classical, MIT (https://orcid.org/0009-0000-7312-9778)
// qpu's classical adapter. qpu computes every scheme it serves in its own code (src/quantum, CC-BY-NC-ND-4.0) and imports no package for
// any of them; this adapter, under its own licence, holds the @noble libraries beside it, so each scheme is checked against an independent
// implementation: the same seed gives the same key pair, and each side decapsulates or verifies what the other produced.
import { ml_kem768_x25519 } from '@noble/post-quantum/hybrid.js'
import { ml_kem512, ml_kem768, ml_kem1024 } from '@noble/post-quantum/ml-kem.js'
import { ml_dsa44, ml_dsa65, ml_dsa87 } from '@noble/post-quantum/ml-dsa.js'
import * as slh from '@noble/post-quantum/slh-dsa.js'
import { ed25519 } from '@noble/curves/ed25519.js'
import { p256 } from '@noble/curves/nist.js'
import { ECDSA, ED25519, ML_DSA, ML_KEM, SLH_DSA, X_WING, type SlhName } from '../../src/quantum/uuid/programs/4/3/a/3/9/a/e/6/index.ts'

type Kem = { keygen(seed: Uint8Array): { publicKey: Uint8Array; secretKey: Uint8Array }; encapsulate(pk: Uint8Array): { cipherText: Uint8Array; sharedSecret: Uint8Array }; decapsulate(ct: Uint8Array, sk: Uint8Array): Uint8Array }
type Sign = { keygen(seed: Uint8Array): { publicKey: Uint8Array; secretKey: Uint8Array }; sign(m: Uint8Array, sk: Uint8Array): Uint8Array; verify(s: Uint8Array, m: Uint8Array, pk: Uint8Array): boolean }
const slhOf = (name: SlhName) => (slh as unknown as Record<string, Sign>)[`slh_dsa_${name.slice(8).toLowerCase().replace(/-/g, '_')}`]!

/** Each KEM qpu serves, as qpu computes it and as @noble/post-quantum does. */
export const KEM_PAIRS: Record<string, { qpu: Kem; noble: Kem }> = {
  'ML-KEM-512': { qpu: ML_KEM['ML-KEM-512'], noble: ml_kem512 }, 'ML-KEM-768': { qpu: ML_KEM['ML-KEM-768'], noble: ml_kem768 }, 'ML-KEM-1024': { qpu: ML_KEM['ML-KEM-1024'], noble: ml_kem1024 },
  'X-Wing': { qpu: X_WING, noble: ml_kem768_x25519 },
}
/** Each signature qpu serves, as qpu computes it and as @noble does; ECDSA-P256 over SHA-256 with s in the lower half, as the toolbox signs it. */
export const SIGN_PAIRS: Record<string, { qpu: Sign; noble: Sign; seed: number }> = {
  'ML-DSA-44': { qpu: ML_DSA['ML-DSA-44'], noble: ml_dsa44, seed: 32 }, 'ML-DSA-65': { qpu: ML_DSA['ML-DSA-65'], noble: ml_dsa65, seed: 32 }, 'ML-DSA-87': { qpu: ML_DSA['ML-DSA-87'], noble: ml_dsa87, seed: 32 },
  ...Object.fromEntries((Object.keys(SLH_DSA) as SlhName[]).map((name) => [name, { qpu: SLH_DSA[name], noble: slhOf(name), seed: SLH_DSA[name].lengths.seed }])),
  Ed25519: { qpu: ED25519, noble: ed25519, seed: 32 },
  'ECDSA-P256': {
    seed: 48,
    noble: { keygen: (seed) => { const { secretKey } = p256.keygen(seed); return { secretKey, publicKey: p256.getPublicKey(secretKey, false) } }, sign: (m, sk) => p256.sign(m, sk), verify: (s, m, pk) => p256.verify(s, m, pk) },
    qpu: {
      keygen: (seed) => { const n = ECDSA['P-256'].n, d = (BigInt(`0x${Buffer.from(seed).toString('hex')}`) % (n - 1n)) + 1n, Q = ECDSA['P-256'].getPublicKey(d), b = (v: bigint) => Uint8Array.from(Buffer.from(v.toString(16).padStart(64, '0'), 'hex')); return { secretKey: b(d), publicKey: Uint8Array.from([4, ...b(Q.x), ...b(Q.y)]) } },
      sign: (m, sk) => { const n = ECDSA['P-256'].n, { r, s } = ECDSA['P-256'].sign(m, BigInt(`0x${Buffer.from(sk).toString('hex')}`), 'SHA2-256', { deterministic: true }), b = (v: bigint) => Buffer.from(v.toString(16).padStart(64, '0'), 'hex'); return Uint8Array.from([...b(r), ...b(s > n >> 1n ? n - s : s)]) },
      verify: (s, m, pk) => { const big = (x: Uint8Array) => BigInt(`0x${Buffer.from(x).toString('hex')}`); return ECDSA['P-256'].verify({ r: big(s.subarray(0, 32)), s: big(s.subarray(32)) }, m, { x: big(pk.subarray(1, 33)), y: big(pk.subarray(33)) }, 'SHA2-256') },
    },
  },
}

const same = (a: Uint8Array, b: Uint8Array) => a.length === b.length && a.every((x, i) => x === b[i])
/** A KEM's agreement on one seed: the same key pair, and each side decapsulating the other's encapsulation to the same shared secret. */
export const kemAgrees = (name: string, seed: Uint8Array) => {
  const { qpu, noble } = KEM_PAIRS[name]!, a = qpu.keygen(seed), b = noble.keygen(seed), mine = qpu.encapsulate(a.publicKey), theirs = noble.encapsulate(b.publicKey)
  return { keys: same(a.publicKey, b.publicKey) && same(a.secretKey, b.secretKey), crossed: same(noble.decapsulate(mine.cipherText, b.secretKey), mine.sharedSecret) && same(qpu.decapsulate(theirs.cipherText, a.secretKey), theirs.sharedSecret) }
}
/** A signature's agreement on one seed: the same key pair, the same deterministic signature where both sign deterministically, and each side
 *  verifying the other's signature while refusing it over a changed message. */
export const signAgrees = (name: string, seed: Uint8Array, message: Uint8Array) => {
  const { qpu, noble } = SIGN_PAIRS[name]!, a = qpu.keygen(seed), b = noble.keygen(seed), mine = qpu.sign(message, a.secretKey), theirs = noble.sign(message, b.secretKey), changed = Uint8Array.from([...message, 1])
  return {
    keys: same(a.publicKey, b.publicKey),
    crossed: noble.verify(mine, message, b.publicKey) && qpu.verify(theirs, message, a.publicKey) && !noble.verify(mine, changed, b.publicKey) && !qpu.verify(theirs, changed, a.publicKey),
    deterministic: name === 'Ed25519' || name === 'ECDSA-P256' ? same(mine, theirs) : null,
  }
}
