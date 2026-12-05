// The classical adapter's checks: every scheme qpu serves agrees with @noble on its seeded keys, and each side decapsulates or verifies the
// other's; the deterministic signatures (ML-DSA, SLH-DSA, Ed25519, ECDSA-P256) are equal byte for byte.
import test from 'node:test'
import assert from 'node:assert/strict'
import { KEM_PAIRS, SIGN_PAIRS, kemAgrees, signAgrees } from './index.ts'
import { ML_DSA, SLH_DSA, type SlhName } from '../../src/quantum/uuid/programs/4/3/a/3/9/a/e/6/index.ts'
import { ml_dsa44, ml_dsa65, ml_dsa87 } from '@noble/post-quantum/ml-dsa.js'
import * as slh from '@noble/post-quantum/slh-dsa.js'

const seedOf = (bytes: number, i: number) => new Uint8Array(bytes).map((_, j) => (i * 64 + j * 7) & 0xff)

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every KEM qpu serves agrees with @noble/post-quantum on 32 seeds, both directions. */
test('every KEM qpu serves agrees with @noble/post-quantum on 32 seeds, both directions', () => {
  for (const name of Object.keys(KEM_PAIRS)) for (let i = 0; i < 32; i += 1) assert.deepEqual(kemAgrees(name, seedOf(name === 'X-Wing' ? 32 : 64, i)), { keys: true, crossed: true }, `${name} seed ${i}`)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ML-DSA, Ed25519 and ECDSA-P256 agree with @noble on 32 seeds each, each side verifying the other and refusing a changed message. */
test('ML-DSA, Ed25519 and ECDSA-P256 agree with @noble on 32 seeds each, each side verifying the other and refusing a changed message', () => {
  for (const name of ['ML-DSA-44', 'ML-DSA-65', 'ML-DSA-87', 'Ed25519', 'ECDSA-P256']) for (let i = 0; i < 32; i += 1) {
    const r = signAgrees(name, seedOf(SIGN_PAIRS[name]!.seed, i), Uint8Array.of(i, 1, 2, 3))
    assert.deepEqual([r.keys, r.crossed, r.deterministic ?? true], [true, true, true], `${name} seed ${i}`)
  }
  // ML-DSA's deterministic signature is noble's byte for byte
  for (const [name, noble] of [['ML-DSA-44', ml_dsa44], ['ML-DSA-65', ml_dsa65], ['ML-DSA-87', ml_dsa87]] as const) for (let i = 0; i < 8; i += 1) {
    const seed = seedOf(32, i), m = Uint8Array.of(i), a = ML_DSA[name].keygen(seed), b = noble.keygen(seed)
    assert.equal(Buffer.from(ML_DSA[name].sign(m, a.secretKey, { deterministic: true })).toString('hex'), Buffer.from(noble.sign(m, b.secretKey, { extraEntropy: false })).toString('hex'), `${name} seed ${i}`)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: all twelve SLH-DSA sets agree with @noble on their keys and deterministic signatures, each side verifying the other. */
test('all twelve SLH-DSA sets agree with @noble on their keys and deterministic signatures, each side verifying the other', () => {
  for (const name of Object.keys(SLH_DSA) as SlhName[]) {
    const r = signAgrees(name, seedOf(SIGN_PAIRS[name]!.seed, 1), Uint8Array.of(7))
    assert.deepEqual([r.keys, r.crossed], [true, true], name)
    const noble = (slh as unknown as Record<string, { keygen(s: Uint8Array): { secretKey: Uint8Array }; sign(m: Uint8Array, sk: Uint8Array, o: object): Uint8Array }>)[`slh_dsa_${name.slice(8).toLowerCase().replace(/-/g, '_')}`]!
    const seed = seedOf(SLH_DSA[name].lengths.seed, 2), m = Uint8Array.of(9), context = Uint8Array.of(1, 2)
    assert.equal(Buffer.from(SLH_DSA[name].sign(m, SLH_DSA[name].keygen(seed).secretKey, { deterministic: true, context })).toString('hex'), Buffer.from(noble.sign(m, noble.keygen(seed).secretKey, { extraEntropy: false, context })).toString('hex'), name)
  }
})
