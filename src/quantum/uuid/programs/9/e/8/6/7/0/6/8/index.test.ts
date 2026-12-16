// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// The native hashes are checked against FIPS 180-4's own examples here; against every case of the NIST files acvp.json pins as the products
// test them, online: each case a variant of its product, handed through its port (index.vectors.ts) by the products and ldt lanes.
import test from 'node:test'
import assert from 'node:assert/strict'
import { createCipheriv, createHash, randomBytes } from 'node:crypto'
import { HmacDrbg, X448_BASE, acvpGroups, acvpPinHolds, acvpTally, aes256gcmDecrypt, aes256gcmEncrypt, aesGcmDecrypt, aesGcmEncrypt, ctEqualBytes, hex, hmacOf, pbkdf2, sha224, sha224Stream, sha256, sha256Stream, sha384, sha3_224, sha3_224Stream, sha3_256, sha3_256Stream, sha3_384, sha3_384Stream, sha3_512, sha3_512Stream, sha3Stream, sha512, sha512_224, sha512_224Stream, sha512_256, sha512_256Stream, shake128, shake256, sp800_90bAptCheck, sp800_90bRctCheck, unhex, utf8, x25519, x25519KeyVer, x448, x448KeyVer, zeroizeBytes } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: SHA-384 gives FIPS 180-4 example digests for "" and "abc". */
test('SHA-384 gives FIPS 180-4 example digests for "" and "abc"', () => {
  assert.equal(hex(sha384(utf8(''))), '38b060a751ac96384cd9327eb1b1e36a21fdb71114be07434c0cc7bf63f6e1da274edebfe76f65fbd51ad2f14898b95b')
  assert.equal(hex(sha384(utf8('abc'))), 'cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7')
  assert.equal(sha384(utf8('abc')).length, 48)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: SHA-384 pads across the 128-byte block edge. */
test('SHA-384 pads across the 128-byte block edge', () => {
  const two = utf8('abcdefghbcdefghicdefghijdefghijkefghijklfghijklmghijklmnhijklmnoijklmnopjklmnopqklmnopqrlmnopqrsmnopqrstnopqrstu')
  assert.equal(hex(sha384(two)), '09330c33f71147e83d192fc782cd1b4753111b173b3b05d22fa08086e3b0f712fcc7c71a557e2db966c3e9fa91746039')
  assert.equal(hex(sha512(two)), '8e959b75dae313da8cf4f72814fc143f8f7779c6eb9f7fa17299aeadb6889018501d289e4900f7e4331b99dec4b5433ac7d329eeb6dd26545e96e55b874be909')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: acvpGroups keeps every group and acvpTally counts every case. */
test('acvpGroups keeps every group and acvpTally counts every case', () => {
  const fixture = { testGroups: [{ tgId: 1, tests: [{ tcId: 1 }, { tcId: 2 }] }, { tgId: 2, tests: [{ tcId: 3 }] }] }
  assert.equal(acvpGroups(fixture).length, 2)
  assert.deepEqual(acvpTally(fixture), { groups: 2, tests: 3 })
  const bytes = utf8('abc'), pin = { source: 'https://example.org/abc', bytes: 3, sha256: hex(sha256(bytes)), file: 'abc' }
  assert.deepEqual([acvpPinHolds(pin, bytes).holds, acvpPinHolds(pin, utf8('abd')).holds, acvpPinHolds({ ...pin, bytes: 4 }, bytes).holds], [true, false, false])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: AES-256-GCM gives GCM test cases 13 and 14. */
test('AES-256-GCM gives GCM test cases 13 and 14', () => {
  const zero = (n: number) => new Uint8Array(n)
  assert.equal(hex(aes256gcmEncrypt(zero(32), zero(12), zero(0)).tag), '530f8afbc74536b9a963b4f1c4cb738b')
  const c14 = aes256gcmEncrypt(zero(32), zero(12), zero(16))
  assert.equal(hex(c14.ciphertext), 'cea7403d4d606b6e074ec5d3baf39d18'); assert.equal(hex(c14.tag), 'd0d1c8a799996bf0265b98b5d48ab919')
  assert.equal(aes256gcmDecrypt(zero(32), zero(12), c14.ciphertext, c14.tag.subarray(0, 12)), null, 'the CNSA entry point refuses a short tag')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: AES-GCM agrees with node:crypto for every key size, IV length and tag length. */
test('AES-GCM agrees with node:crypto for every key size, IV length and tag length', () => {
  for (const keyBytes of [16, 24, 32]) for (const ivBytes of [1, 8, 12, 13, 16, 32]) for (const tagBytes of [4, 8, 12, 13, 14, 15, 16]) for (const n of [0, 1, 15, 16, 17, 64]) {
    const key = randomBytes(keyBytes), iv = randomBytes(ivBytes), pt = randomBytes(n), aad = randomBytes((n * 7) % 37)
    const c = createCipheriv(`aes-${keyBytes * 8}-gcm` as 'aes-256-gcm', key, iv, { authTagLength: tagBytes }); c.setAAD(aad)
    const ct = Buffer.concat([c.update(pt), c.final()]), tag = c.getAuthTag()
    const out = aesGcmEncrypt(key, iv, pt, aad, tagBytes)
    assert.equal(hex(out.ciphertext), ct.toString('hex')); assert.equal(hex(out.tag), tag.toString('hex'))
    assert.equal(hex(aesGcmDecrypt(key, iv, ct, tag, aad)!), pt.toString('hex'))
    const forged = Uint8Array.from(tag); forged[0]! ^= 1
    assert.equal(aesGcmDecrypt(key, iv, ct, forged, aad), null)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: SHA-224, SHA-512/224, SHA-512/256, SHA3-224 and SHA3-384 give their FIPS examples for "abc", and every SHA-2, SHA-3 and SHAKE agrees with node:crypto. */
test('SHA-224, SHA-512/224, SHA-512/256, SHA3-224 and SHA3-384 give their FIPS examples for "abc", and every SHA-2, SHA-3 and SHAKE agrees with node:crypto', () => {
  const abc = utf8('abc')
  assert.equal(hex(sha224(abc)), '23097d223405d8228642a477bda255b32aadbce4bda0b3f7e36c9da7')
  assert.equal(hex(sha512_224(abc)), '4634270f707b6a54daae7530460842e20e37ed265ceee9a43e8924aa')
  assert.equal(hex(sha512_256(abc)), '53048e2681941ef99b2e29b76b4c7dabe4c2d0c634fc6d46e0e2f13107e7af23')
  assert.equal(hex(sha3_224(abc)), 'e642824c3f8cf24ad09234ee7d3c766fc9a3a5168d0c94ad73b46fdf')
  assert.equal(hex(sha3_384(abc)), 'ec01498288516fc926459f58e2c6ad8df9b473cb0fc08c2596da7cf0e49be4b298d88cea927ac7f539f1edf228376d25')
  const ours: [string, (m: Uint8Array) => Uint8Array][] = [['sha224', sha224], ['sha256', sha256], ['sha384', sha384], ['sha512', (m) => sha512(m)], ['sha512-224', (m) => sha512_224(m)], ['sha512-256', (m) => sha512_256(m)],
    ['sha3-224', sha3_224], ['sha3-256', sha3_256], ['sha3-384', sha3_384], ['sha3-512', sha3_512]]
  for (let n = 0; n < 300; n += 7) {
    const m = randomBytes(n)
    for (const [name, f] of ours) assert.equal(hex(f(m)), createHash(name).update(m).digest('hex'), `${name} ${n}`)
    for (const out of [1, 32, 167, 168, 169, 500]) {
      assert.equal(hex(shake128(m, out)), createHash('shake128', { outputLength: out }).update(m).digest('hex'), `shake128 ${n}/${out}`)
      assert.equal(hex(shake256(m, out)), createHash('shake256', { outputLength: out }).update(m).digest('hex'), `shake256 ${n}/${out}`)
    }
  }
  const msg = utf8('streaming-hash-and-kdf-check'), half = msg.subarray(0, 11), rest = msg.subarray(11)
  for (const [oneShot, mk] of [
    [sha224, sha224Stream], [sha256, sha256Stream], [sha512_224, sha512_224Stream], [sha512_256, sha512_256Stream],
    [sha3_224, sha3_224Stream], [sha3_256, sha3_256Stream], [sha3_384, sha3_384Stream], [sha3_512, sha3_512Stream],
  ] as const) {
    assert.equal(hex(mk().update(half).update(rest).digest()), hex(oneShot(msg)))
  }
  assert.equal(hex(sha3Stream(1088, 0x06, 32).update(msg).digest()), hex(sha3_256(msg)))
  assert.equal(hex(pbkdf2(hmacOf(sha256, 64), utf8('password'), utf8('salt'), 2, 32)).length, 64)
  const scalar = new Uint8Array(56).fill(7), scalar2 = new Uint8Array(32).fill(9)
  assert.equal(x25519KeyVer(x25519(scalar2, Uint8Array.from([9, ...new Array(31).fill(0)]))), true)
  assert.equal(x25519KeyVer(new Uint8Array(31)), false)
  assert.equal(x448KeyVer(x448(scalar, X448_BASE)), true)
  assert.equal(x448KeyVer(new Uint8Array(55)), false)

  const csp = new Uint8Array([1, 2, 3, 4])
  assert.equal(ctEqualBytes(csp, new Uint8Array([1, 2, 3, 4])), true)
  assert.equal(ctEqualBytes(csp, new Uint8Array([1, 2, 3, 5])), false)
  assert.deepEqual(zeroizeBytes(csp), { zeroized: true, bytesCleared: 4 })
  assert.equal(csp.every((b) => b === 0), true)

  const healthy = Array.from({ length: 512 }, (_, i) => (i * 73 + 19) & 0xff)
  assert.equal(sp800_90bRctCheck(healthy, 6).passed, true)
  assert.equal(sp800_90bRctCheck(new Array(21).fill(0xaa), 21).passed, false)
  assert.equal(sp800_90bAptCheck(healthy, 512, 64).passed, true)
  assert.equal(sp800_90bAptCheck(new Array(512).fill(0x55), 512, 64).passed, false)

  const ent = sha384(utf8('drbg-ent')), nonce = sha256(utf8('drbg-nonce')).subarray(0, 16)
  const d1 = new HmacDrbg('SHA-384', ent, nonce), d2 = new HmacDrbg('SHA-384', ent, nonce)
  assert.equal(hex(d1.generate(48)), hex(d2.generate(48)))
  d1.reseed(sha384(utf8('drbg-reseed')))
  assert.equal(d1.state().reseedCounter, 1)
  d1.generate(48)
  assert.equal(d1.state().reseedCounter, 2)
  assert.equal(d1.uninstantiate().zeroized, true)
  assert.throws(() => d1.generate(16), /DRBG_ZEROIZED/)
  d2.uninstantiate()
})
