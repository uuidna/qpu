// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// The native hashes are checked against FIPS 180-4's own examples here, and against every NIST ACVP file in vectors/nist (pinned in its acvp.json):
// no group is filtered out, and each test counts the cases it ran against the fixture's total, so a skipped case fails the run.
import test from 'node:test'
import ACVP from '../../../../../../../../../../../../vectors/nist/acvp.json' with { type: 'json' }
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createCipheriv, createHash, randomBytes } from 'node:crypto'
import { crc32, inflateRawSync } from 'node:zlib'
import { acvpGroups, acvpTally, aes256gcmDecrypt, aes256gcmEncrypt, aesGcmDecrypt, aesGcmEncrypt, hex, sha224, sha256, sha384, sha3_224, sha3_256, sha3_384, sha3_512, sha512, sha512_224, sha512_256, shake128, shake256, unhex, utf8 } from './index.ts'

const SOURCES: { files: Record<string, { bytes: number; sha256: string }> } = ACVP
/** An ACVP file in vectors/nist, refused unless its bytes and SHA-256 are those acvp.json pinned at download. */
const fixture = <G extends { tests: readonly unknown[] }>(name: string): { testGroups: G[] } => {
  const bytes = readFileSync(new URL(`../../../../../../../../../../../../vectors/nist/${name}.json`, import.meta.url)), pin = SOURCES.files[name]
  assert.ok(pin, `${name} is listed in acvp.json`)
  assert.equal(bytes.length, pin.bytes); assert.equal(hex(sha256(bytes)), pin.sha256)
  return JSON.parse(bytes.toString('utf8')) as { testGroups: G[] }
}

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
})

type ShaCase = { tcId: number; msg?: string; len: number; md?: string; resultsArray?: { md: string }[]; largeMsg?: unknown }
type ShaGroup = { tgId: number; testType: 'AFT' | 'MCT' | 'LDT'; mctVersion?: 'standard' | 'alternate'; tests: ShaCase[] }
/** ACVP SHA-2 Monte Carlo (draft-celi-acvp-sha §6.2): 100 outer rounds of 1000 chained hashes of A‖B‖C; the alternate version fits each
 *  message to the seed's bit length (truncating or zero-padding), the standard one hashes A‖B‖C as it is. */
const shaMonteCarlo = (hash: (m: Uint8Array, bits?: number) => Uint8Array, seed: Uint8Array, seedBits: number, alternate: boolean): string[] => {
  const out: string[] = []
  let md = seed
  for (let j = 0; j < 100; j += 1) {
    let a = md, b = md, c = md
    for (let i = 0; i < 1000; i += 1) {
      const joined = new Uint8Array(a.length + b.length + c.length); joined.set(a); joined.set(b, a.length); joined.set(c, a.length + b.length)
      let message = joined, bits = joined.length * 8
      if (alternate) { message = new Uint8Array(Math.ceil(seedBits / 8)); message.set(joined.subarray(0, message.length)); bits = seedBits }
      const next = hash(message, bits); a = b; b = c; c = next
    }
    md = c; out.push(hex(md))
  }
  return out
}
for (const [name, hash] of [['SHA2-384-1.0', sha384], ['SHA2-512-1.0', sha512]] as const) {
  /** ISO/IEC/IEEE 29119-3 test case. Identifier: every ACVP AFT and MCT case of the file is reproduced, and with the LDT lane's cases they are all of it. */
  test(`${name}: every ACVP AFT and MCT case reproduces, and AFT + MCT + LDT is the whole file`, () => {
    const file = fixture<ShaGroup>(name)
    let ran = 0, ldt = 0
    for (const group of acvpGroups(file)) for (const t of group.tests) {
      if (group.testType === 'AFT') { assert.equal(hex(hash(unhex(t.msg!), t.len)), t.md!.toLowerCase(), `${name} tcId ${t.tcId}`); ran += 1 }
      else if (group.testType === 'MCT') {
        assert.deepEqual(shaMonteCarlo(hash, unhex(t.msg!), t.len, group.mctVersion === 'alternate'), t.resultsArray!.map((r) => r.md.toLowerCase()), `${name} MCT tcId ${t.tcId}`); ran += 1
      } else if (group.testType === 'LDT') ldt += 1
      else assert.fail(`${name}: unknown test type ${String(group.testType)}`)
    }
    assert.equal(ran + ldt, acvpTally(file).tests)
    assert.equal(ldt, 4, 'the LDT lane (index.ldt.ts) runs these four')
  })
}

type GcmCase = { tcId: number; testPassed?: boolean; key: string; iv: string; pt?: string; aad: string; ct?: string; tag?: string }
type GcmGroup = { tgId: number; testType: string; direction: 'encrypt' | 'decrypt'; keyLen: number; ivLen: number; payloadLen: number; aadLen: number; tagLen: number; tests: GcmCase[] }
/** ISO/IEC/IEEE 29119-3 test case. Identifier: ACVP-AES-GCM-1.0: every encrypt and decrypt case reproduces, forged tags included. */
test('ACVP-AES-GCM-1.0: every encrypt and decrypt case reproduces, forged tags included', () => {
  const file = fixture<GcmGroup>('ACVP-AES-GCM-1.0')
  let ran = 0
  for (const g of acvpGroups(file)) for (const t of g.tests) {
    assert.equal(t.key.length * 4, g.keyLen); assert.equal(t.iv.length * 4, g.ivLen)
    if (g.direction === 'encrypt') {
      const out = aesGcmEncrypt(unhex(t.key), unhex(t.iv), unhex(t.pt!), unhex(t.aad), g.tagLen / 8)
      assert.equal(hex(out.ciphertext), t.ct!.toLowerCase(), `tcId ${t.tcId}`); assert.equal(hex(out.tag), t.tag!.toLowerCase(), `tcId ${t.tcId}`)
    } else {
      const pt = aesGcmDecrypt(unhex(t.key), unhex(t.iv), unhex(t.ct!), unhex(t.tag!), unhex(t.aad))
      if (t.testPassed === false) assert.equal(pt, null, `tcId ${t.tcId} must fail`)
      else assert.equal(pt && hex(pt), t.pt!.toLowerCase(), `tcId ${t.tcId}`)
    }
    ran += 1
  }
  assert.equal(ran, acvpTally(file).tests)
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

/** The files of a stored or deflated zip, each checked against its recorded length and CRC-32; the zip is NIST's archive as downloaded. */
const unzip = (zip: Buffer): Map<string, Buffer> => {
  const eocd = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]))
  assert.ok(eocd >= 0, 'zip has an end-of-central-directory record')
  const count = zip.readUInt16LE(eocd + 10), files = new Map<string, Buffer>()
  let p = zip.readUInt32LE(eocd + 16)
  for (let i = 0; i < count; i += 1) {
    assert.equal(zip.readUInt32LE(p), 0x02014b50, 'central directory entry')
    const method = zip.readUInt16LE(p + 10), crc = zip.readUInt32LE(p + 16), packed = zip.readUInt32LE(p + 20), size = zip.readUInt32LE(p + 24)
    const nameLength = zip.readUInt16LE(p + 28), extra = zip.readUInt16LE(p + 30), comment = zip.readUInt16LE(p + 32), local = zip.readUInt32LE(p + 42)
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28), raw = zip.subarray(start, start + packed)
    assert.ok(method === 0 || method === 8, 'stored or deflated')
    const data = method === 0 ? raw : inflateRawSync(raw)
    assert.equal(data.length, size); assert.equal(crc32(data), crc)
    files.set(zip.toString('latin1', p + 46, p + 46 + nameLength), data); p += 46 + nameLength + extra + comment
  }
  return files
}
/** ISO/IEC/IEEE 29119-3 test case. Identifier: every NIST CAVP AES-GCM case (128-, 192- and 256-bit keys, 8-, 96- and 1024-bit IVs, every tag length) reproduces, 11908 forged tags refused. */
test('every NIST CAVP AES-GCM case (128-, 192- and 256-bit keys, 8-, 96- and 1024-bit IVs, every tag length) reproduces, 11908 forged tags refused', () => {
  const zipBytes = readFileSync(new URL('../../../../../../../../../../../../vectors/nist/gcmtestvectors.zip', import.meta.url)), pin = SOURCES.files['gcmtestvectors']!
  assert.equal(zipBytes.length, pin.bytes); assert.equal(hex(sha256(zipBytes)), pin.sha256)
  const files = unzip(zipBytes)
  assert.deepEqual([...files.keys()].sort(), ['gcmDecrypt128.rsp', 'gcmDecrypt192.rsp', 'gcmDecrypt256.rsp', 'gcmEncryptExtIV128.rsp', 'gcmEncryptExtIV192.rsp', 'gcmEncryptExtIV256.rsp'])
  let forged = 0
  for (const [name, data] of files) {
    const text = data.toString('latin1'), keyBits = Number(/(\d+)\.rsp$/.exec(name)![1])
    let ran = 0, tagBits = 0
    for (const block of text.split(/\r?\n\r?\n/)) {
      const taglen = /\[Taglen = (\d+)\]/.exec(block); if (taglen) tagBits = Number(taglen[1])
      if (!/^Count = /m.test(block)) continue
      const v: Record<string, string> = {}
      for (const m of block.matchAll(/^(\w+) = ?(.*)$/gm)) v[m[1]!] = m[2]!.trim()
      assert.equal(v['Key']!.length * 4, keyBits, `${name} Count ${v['Count']}`)
      if (name.startsWith('gcmEncrypt')) {
        const out = aesGcmEncrypt(unhex(v['Key']!), unhex(v['IV']!), unhex(v['PT']!), unhex(v['AAD']!), tagBits / 8)
        assert.equal(hex(out.ciphertext), v['CT'], `${name} Count ${v['Count']}`); assert.equal(hex(out.tag), v['Tag'], `${name} Count ${v['Count']}`)
      } else {
        const pt = aesGcmDecrypt(unhex(v['Key']!), unhex(v['IV']!), unhex(v['CT']!), unhex(v['Tag']!), unhex(v['AAD']!))
        if (/^FAIL$/m.test(block)) { assert.equal(pt, null, `${name} Count ${v['Count']} must fail`); forged += 1 }
        else assert.equal(pt && hex(pt), v['PT'], `${name} Count ${v['Count']}`)
      }
      ran += 1
    }
    assert.equal(ran, (text.match(/^Count = /gm) ?? []).length, `${name}: every Count ran`)
    assert.equal(ran, 7875, `${name}: 7875 cases`)
  }
  assert.equal(forged, 11908)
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
})
