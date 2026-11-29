// X-Wing and ML-DSA computed end to end; every parameter set's round trip is a row of nistScenariosReverse (index.test.ts).
import test from 'node:test'
import assert from 'node:assert/strict'
import { pqc } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: X-Wing and ML-DSA round-trip, and a changed message or another seed is refused. */
test('X-Wing and ML-DSA round-trip, and a changed message or another seed is refused', () => {
  const seed = 'a5'.repeat(32), { publicKey } = pqc({ op: 'kem-keygen', seed }) as { publicKey: string }
  const sent = pqc({ op: 'kem-encapsulate', publicKey }) as { cipherText: string; sharedSecret: string }, back = (s: string) => (pqc({ op: 'kem-decapsulate', seed: s, cipherText: sent.cipherText }) as { sharedSecret: string }).sharedSecret
  assert.deepEqual([publicKey.length, back(seed) === sent.sharedSecret, back('5a'.repeat(32)) === sent.sharedSecret], [2 * 1216, true, false])
  const { signature } = pqc({ op: 'dsa-sign', seed, message: 'qpu' }) as { signature: string }, key = (pqc({ op: 'dsa-keygen', seed }) as { publicKey: string }).publicKey
  assert.deepEqual(['qpu', 'qpU'].map((message) => (pqc({ op: 'dsa-verify', publicKey: key, message, signature }) as { verified: boolean }).verified), [true, false])
  assert.equal((pqc({ op: 'dsa-keygen', algorithm: 'ML-DSA-44', seed }) as { publicKey: string }).publicKey.length, 2 * 1312)
  assert.throws(() => pqc({ op: 'kem-keygen', seed: 'ab' }))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the runtime's post-quantum crypto and the library implement one standard: same seeded keys, each verifying and decapsulating the other's. */
test("the runtime's post-quantum crypto and the library implement one standard: same seeded keys, each verifying and decapsulating the other's", async () => {
  const { nativeScheme } = await import('./index.ts')
  const { ml_kem512, ml_kem768, ml_kem1024 } = await import('@noble/post-quantum/ml-kem.js')
  const { ml_dsa44, ml_dsa65, ml_dsa87 } = await import('@noble/post-quantum/ml-dsa.js')
  const hexOf = (b: Uint8Array) => Buffer.from(b).toString('hex'), message = new TextEncoder().encode('qpu')
  for (const [name, lib] of [['ML-KEM-512', ml_kem512], ['ML-KEM-768', ml_kem768], ['ML-KEM-1024', ml_kem1024]] as const) {
    const native = nativeScheme(name, lib as never) as typeof ml_kem768 | null
    if (!native) continue // the runtime lacks it: the library answers alone, as on a Worker without it
    const seed = new Uint8Array(64).fill(7), n = native.keygen(seed), l = lib.keygen(seed)
    assert.equal(hexOf(n.publicKey), hexOf(l.publicKey), `${name}: seeded public keys`)
    const toLib = native.encapsulate(l.publicKey), toNative = lib.encapsulate(n.publicKey)
    assert.equal(hexOf(lib.decapsulate(toLib.cipherText, l.secretKey)), hexOf(toLib.sharedSecret), `${name}: the library decapsulates the runtime's`)
    assert.equal(hexOf(native.decapsulate(toNative.cipherText, n.secretKey)), hexOf(toNative.sharedSecret), `${name}: the runtime decapsulates the library's`)
  }
  for (const [name, lib] of [['ML-DSA-44', ml_dsa44], ['ML-DSA-65', ml_dsa65], ['ML-DSA-87', ml_dsa87]] as const) {
    const native = nativeScheme(name, lib as never) as typeof ml_dsa65 | null
    if (!native) continue
    const seed = new Uint8Array(32).fill(9), n = native.keygen(seed), l = lib.keygen(seed)
    assert.equal(hexOf(n.publicKey), hexOf(l.publicKey), `${name}: seeded public keys`)
    assert.equal(native.verify(lib.sign(message, l.secretKey), message, n.publicKey), true, `${name}: the runtime verifies the library's signature`)
    assert.equal(lib.verify(native.sign(message, n.secretKey), message, l.publicKey), true, `${name}: the library verifies the runtime's signature`)
    assert.equal(native.verify(lib.sign(message, l.secretKey), new TextEncoder().encode('qpU'), n.publicKey), false, `${name}: a changed message is refused`)
  }
})
