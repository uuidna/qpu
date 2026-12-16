// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// The native hashes and AES-GCM as slim adapters: each ACVP case of SHA2-384, SHA2-512 and AES-GCM, and NIST's CAVP AES-GCM archive, handed
// to the product that answers it. The products lane (3/2/7/5/4/2/0/1/index.vectors.ts) runs every variant through these, online
// (npm run test:vectors); the LDT cases, gigabytes each, through the same ports in the ldt lane (index.ldt.ts).
import assert from 'node:assert/strict'
import { crc32, inflateRawSync } from 'node:zlib'
import {
  APPROVED_HASHES,
  aesGcmDecrypt,
  aesGcmEncrypt,
  hex,
  hmacOf,
  pbkdf2,
  sha224,
  sha224Stream,
  sha256,
  sha256Stream,
  sha384,
  sha384Stream,
  sha3_224,
  sha3_224Stream,
  sha3_256,
  sha3_256Stream,
  sha3_384,
  sha3_384Stream,
  sha3_512,
  sha3_512Stream,
  sha512,
  sha512Stream,
  sha512_224,
  sha512_224Stream,
  sha512_256,
  sha512_256Stream,
  shake128,
  shake256,
  unhex,
  utf8,
  type AcvpPort,
  type HashName,
  type PinPort,
  type Sha512Stream,
} from './index.ts'

type ShaGroup = { testType: string; mctVersion?: 'standard' | 'alternate' }
type ShaCase = { msg?: string; len: number; md?: string; resultsArray?: { md: string }[]; largeMsg?: { content: string; contentLength: number; fullLength: number; expansionTechnique: string } }
/** An LDT message, its content repeated to fullLength bits, streamed through the hash a megabyte at a time: never held whole. */
const streamed = (stream: () => Sha512Stream, m: NonNullable<ShaCase['largeMsg']>): string => {
  assert.deepEqual([m.expansionTechnique, m.contentLength % 8, m.fullLength % m.contentLength], ['repeating', 0, 0])
  const unit = unhex(m.content), chunk = new Uint8Array(unit.length * Math.floor((1 << 20) / unit.length))
  for (let i = 0; i < chunk.length; i += unit.length) chunk.set(unit, i)
  let left = m.fullLength / 8; const s = stream()
  while (left > 0) { const n = Math.min(left, chunk.length); s.update(n === chunk.length ? chunk : chunk.subarray(0, n)); left -= n }
  return hex(s.digest())
}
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

/** One SHA-2 case: AFT reproduces the digest, MCT every Monte Carlo round, LDT the digest of the message streamed. */
const shaPort = (hash: (m: Uint8Array, bits?: number) => Uint8Array, stream: () => Sha512Stream) => (g: ShaGroup, t: ShaCase) => {
  if (g.testType === 'LDT') assert.equal(streamed(stream, t.largeMsg!), t.md!.toLowerCase())
  else if (g.testType === 'AFT') assert.equal(hex(hash(unhex(t.msg!), t.len)), t.md!.toLowerCase())
  else if (g.testType === 'MCT') assert.deepEqual(shaMonteCarlo(hash, unhex(t.msg!), t.len, g.mctVersion === 'alternate'), t.resultsArray!.map((r) => r.md.toLowerCase()))
  else assert.fail(g.testType)
}
/** ACVP SHA-3 Monte Carlo (FIPS 202): 100 outer checkpoints of 1000 chained hashes `md = hash(md)`. */
const sha3MonteCarlo = (hash: (m: Uint8Array, bits?: number) => Uint8Array, seed: Uint8Array): string[] => {
  const out: string[] = []; let md = seed
  for (let j = 0; j < 100; j += 1) { for (let i = 0; i < 1000; i += 1) md = hash(md); out.push(hex(md)) }
  return out
}
const sha3Port = (hash: (m: Uint8Array, bits?: number) => Uint8Array, stream: () => Sha512Stream) => (g: ShaGroup, t: ShaCase) => {
  if (g.testType === 'LDT') assert.equal(streamed(stream, t.largeMsg!), t.md!.toLowerCase())
  else if (g.testType === 'AFT') assert.equal(hex(hash(unhex(t.msg!), t.len)), t.md!.toLowerCase())
  else if (g.testType === 'MCT') assert.deepEqual(sha3MonteCarlo(hash, unhex(t.msg!)), t.resultsArray!.map((r) => r.md.toLowerCase()))
  else assert.fail(g.testType)
}
const shakePort = (xof: (m: Uint8Array, outBytes: number, bits?: number) => Uint8Array) => (_g: unknown, t: { msg: string; len: number; outLen: number; md: string }) => {
  const bytes = Math.ceil(t.outLen / 8), out = xof(unhex(t.msg), bytes, t.len), rem = t.outLen & 7
  if (rem) out[bytes - 1] = (out[bytes - 1]! & ((1 << rem) - 1)) << (8 - rem)
  assert.equal(hex(out), t.md.toLowerCase())
}
const hmacPort = (hash: (m: Uint8Array) => Uint8Array, blockBytes: number) => (_g: unknown, t: { key: string; msg: string; mac: string; macLen: number }) =>
  assert.equal(hex(hmacOf(hash, blockBytes)(unhex(t.key), unhex(t.msg)).subarray(0, t.macLen / 8)), t.mac.toLowerCase())
const PBKDF_BLOCKS: Partial<Record<HashName, number>> = { 'SHA2-224': 64, 'SHA2-256': 64, 'SHA2-384': 128, 'SHA2-512': 128, 'SHA2-512/224': 128, 'SHA2-512/256': 128, 'SHA3-224': 144, 'SHA3-256': 136, 'SHA3-384': 104, 'SHA3-512': 72 }

type GcmGroup = { direction: 'encrypt' | 'decrypt'; keyLen: number; ivLen: number; tagLen: number }
type GcmCase = { testPassed?: boolean; key: string; iv: string; pt?: string; aad: string; ct?: string; tag?: string }
/** Each ACVP product's modes, by algorithm as the file names it, each handed one case and its group. */
export const HASH_PORTS = {
  'SHA2-224': shaPort(sha224, sha224Stream),
  'SHA2-256': shaPort(sha256, sha256Stream),
  'SHA2-384': shaPort(sha384, sha384Stream),
  'SHA2-512': shaPort(sha512, sha512Stream),
  'SHA2-512/224': shaPort(sha512_224, sha512_224Stream),
  'SHA2-512/256': shaPort(sha512_256, sha512_256Stream),
  'SHA3-224': sha3Port(sha3_224, sha3_224Stream),
  'SHA3-256': sha3Port(sha3_256, sha3_256Stream),
  'SHA3-384': sha3Port(sha3_384, sha3_384Stream),
  'SHA3-512': sha3Port(sha3_512, sha3_512Stream),
  'SHAKE-128': shakePort(shake128),
  'SHAKE-256': shakePort(shake256),
  'HMAC-SHA2-256': hmacPort(sha256, 64),
  'HMAC-SHA2-384': hmacPort(sha384, 128),
  'HMAC-SHA2-512': hmacPort(sha512, 128),
  'HMAC-SHA3-256': hmacPort(sha3_256, 136),
  'HMAC-SHA3-512': hmacPort(sha3_512, 72),
  PBKDF: (g: { hmacAlg: HashName }, t: { password: string; salt: string; iterationCount: number; keyLen: number; derivedKey: string }) => {
    const prf = hmacOf(APPROVED_HASHES[g.hmacAlg].hash, PBKDF_BLOCKS[g.hmacAlg]!)
    assert.equal(hex(pbkdf2(prf, utf8(t.password), unhex(t.salt), t.iterationCount, t.keyLen / 8)), t.derivedKey.toLowerCase())
  },
  'ACVP-AES-GCM': (g: GcmGroup, t: GcmCase) => {
    assert.deepEqual([t.key.length * 4, t.iv.length * 4], [g.keyLen, g.ivLen])
    if (g.direction === 'encrypt') {
      const out = aesGcmEncrypt(unhex(t.key), unhex(t.iv), unhex(t.pt!), unhex(t.aad), g.tagLen / 8)
      assert.deepEqual([hex(out.ciphertext), hex(out.tag)], [t.ct!.toLowerCase(), t.tag!.toLowerCase()])
    } else {
      const pt = aesGcmDecrypt(unhex(t.key), unhex(t.iv), unhex(t.ct!), unhex(t.tag!), unhex(t.aad))
      assert.equal(pt && hex(pt), t.testPassed === false ? null : t.pt!.toLowerCase())
    }
  },
} satisfies Readonly<Record<string, AcvpPort>>

/** NIST's CAVP AES-GCM archive: every case of its six files (128-, 192- and 256-bit keys, 8-, 96- and 1024-bit IVs, every tag length)
 *  reproduces, and every forged tag is refused. */
export const HASH_PIN_PORTS = {
  gcmtestvectors: (bytes: Uint8Array) => {
    const files = unzip(Buffer.from(bytes))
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
        const at = `${name} Count ${v['Count']}`
        assert.equal(v['Key']!.length * 4, keyBits, at)
        if (name.startsWith('gcmEncrypt')) {
          const out = aesGcmEncrypt(unhex(v['Key']!), unhex(v['IV']!), unhex(v['PT']!), unhex(v['AAD']!), tagBits / 8)
          assert.deepEqual([hex(out.ciphertext), hex(out.tag)], [v['CT'], v['Tag']], at)
        } else {
          const pt = aesGcmDecrypt(unhex(v['Key']!), unhex(v['IV']!), unhex(v['CT']!), unhex(v['Tag']!), unhex(v['AAD']!))
          const fails = /^FAIL$/m.test(block)
          assert.equal(pt && hex(pt), fails ? null : v['PT'], at)
          if (fails) forged += 1
        }
        ran += 1
      }
      assert.deepEqual([ran, (text.match(/^Count = /gm) ?? []).length], [7875, 7875], name)
    }
    assert.equal(forged, 11908)
  },
} satisfies Readonly<Record<string, PinPort>>

/** The files of a stored or deflated zip, each checked against its recorded length and CRC-32; the zip is NIST's archive as downloaded. */
const unzip = (zip: Buffer): Map<string, Buffer> => {
  const eocd = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]))
  assert.ok(eocd >= 0)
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
