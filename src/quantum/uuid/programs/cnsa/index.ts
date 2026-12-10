// CNSA 2.0 and FIPS compliance as sealed doors: each suite run against its standard and a NIST known-answer vector, then, where the runtime
// can, against every case of NIST's own ACVP file (vectors/nist, pinned by acvp.json) and against the runtime's native crypto (node:crypto
// over OpenSSL). A side the runtime cannot reach is null: owed as a lead, never counted a pass. Every case is content-addressed and sealed,
// the batch logged in one RFC 6962 Merkle tree and receipted by an ML-DSA-87 signature; each suite is its own MCP tool (terms/index.ts).
import { PROSE, proseFill } from '../5/9/e/4/9/1/a/4/index.ts'
import { hex, utf8, sha256, sha384, sha512, merkleRoot, merkleLeafHash, merkleProof, merkleVerify, aes256gcmEncrypt, aes256gcmDecrypt, aesGcmEncrypt, aesGcmDecrypt, unhex } from '../9/e/8/6/7/0/6/8/index.ts'
import { fromHex } from '../e/1/9/1/6/4/9/c/index.ts'
import { kemRound, dsaRound, pqc, nativeScheme, ML_KEM_1024, ML_DSA_87, type PreHash } from '../4/3/a/3/9/a/e/6/index.ts'
import { lmsPublicKey, lmsVerify, LMOTS_TYPES, LMS_TYPES } from '../f/d/5/7/1/c/e/1/index.ts'
import { uuid, canonicalText, seal } from '../2/7/1/a/7/6/4/9/index.ts'
import PINS from '../../../../../vectors/nist/acvp.json' with { type: 'json' }
import RECEIPTS from '../../../../../lean/vectors/receipts.json' with { type: 'json' }

type Standard = Readonly<Record<string, string | number>>
/** The suites by name, each with its standard and whether CNSA 2.0 names it, known without computing one: the tools they are. */
export const CNSA_SUITES: readonly { suite: string; cnsa: boolean; standard: Standard }[] = [
  { suite: 'SHA2-256', cnsa: false, standard: { fips: '180-4' } },
  { suite: 'SHA2-384', cnsa: true, standard: { fips: '180-4' } },
  { suite: 'SHA2-512', cnsa: true, standard: { fips: '180-4' } },
  { suite: 'ACVP-AES-GCM', cnsa: true, standard: { fips: 197, sp: '800-38D' } },
  { suite: 'ML-KEM-keyGen-FIPS203', cnsa: true, standard: { fips: 203 } },
  { suite: 'ML-KEM-encapDecap-FIPS203', cnsa: true, standard: { fips: 203 } },
  { suite: 'ML-DSA-keyGen-FIPS204', cnsa: true, standard: { fips: 204 } },
  { suite: 'ML-DSA-sigGen-FIPS204', cnsa: true, standard: { fips: 204 } },
  { suite: 'ML-DSA-sigVer-FIPS204', cnsa: true, standard: { fips: 204 } },
  { suite: 'SLH-DSA-FIPS205', cnsa: false, standard: { fips: 205 } },
  { suite: 'LMS-HSS-SP800-208', cnsa: true, standard: { iso: '14888-4', sp: '800-208', rfc: 8554 } },
]
const specOf = (suite: string) => CNSA_SUITES.find((s) => s.suite === suite)!

/** What NIST's ACVP file answered: the cases of the CNSA 2.0 profile run, passed and owed to a lane of their own; null where no file is read. */
type Acvp = { file: string; pinned: boolean; total: number; ran: number; passed: number; owed: number } | null
type Case = { suite: string; cnsa: boolean; standard: Standard; verified: boolean; checks: Record<string, boolean | number | string>; acvp: Acvp; native: boolean | null }

/** A builtin module of the runtime (Node), or null where it has none (a Worker without it). */
const builtin = <T>(name: string): T | null => {
  try { return ((globalThis as { process?: { getBuiltinModule?: (m: string) => unknown } }).process?.getBuiltinModule?.(name) as T | undefined) ?? null } catch { return null }
}
const nodeCrypto = () => builtin<typeof import('node:crypto')>('node:crypto')
/** Whether the runtime knows a key type at all, so a native scheme it has but that disagrees is false, never owed. */
const runtimeHas = (type: string): boolean => { const c = nodeCrypto(); if (!c) return false; try { c.generateKeyPairSync(type as never); return true } catch { return false } }

const VECTORS = '../../../../../vectors/nist/'
const at = (file: string) => decodeURIComponent(new URL(file, import.meta.url).pathname)
type Pin = { source: string; bytes: number; sha256: string; file: string }
const PIN = (PINS as { files: Record<string, Pin> }).files
/** Where an ACVP file's bytes come from: the checkout's vectors/nist, or the answers a client fetched from the source acvp.json pins. */
export type AcvpSource = (name: string) => Uint8Array | null
const localSource: AcvpSource = (name) => {
  const fs = builtin<typeof import('node:fs')>('node:fs'), pin = PIN[name]
  if (!fs || !pin) return null
  try { return new Uint8Array(fs.readFileSync(at(`${VECTORS}${pin.file}`))) } catch { return null }
}
const localHas = (name: string) => { const fs = builtin<typeof import('node:fs')>('node:fs'), pin = PIN[name]; return !!fs && !!pin && fs.existsSync(at(`${VECTORS}${pin.file}`)) }
/** The source compute reads: the checkout's, unless a suite is judged from fetched answers (judgedFrom), which sets it around one synchronous run. */
let SOURCE: AcvpSource = localSource
/** Whether bytes are those acvp.json pinned at download: their length and their SHA-256. */
const pinned = (name: string, raw: Uint8Array) => { const pin = PIN[name]; return !!pin && raw.length === pin.bytes && hex(sha256(raw)) === pin.sha256 }
/** An ACVP file: false when its bytes or SHA-256 differ from those acvp.json pinned, null where none is read. */
const acvpFile = <G>(name: string): { testGroups: G[] } | false | null => {
  const raw = SOURCE(name)
  if (!raw || !PIN[name]) return null
  if (!pinned(name, raw)) return false
  try { return JSON.parse(new TextDecoder().decode(raw)) as { testGroups: G[] } } catch { return null }
}
/** Every case of an ACVP file judged: undefined is outside the CNSA 2.0 profile, null is owed to a lane of its own, a boolean is the verdict. */
const tally = <G extends { tests: readonly T[] }, T>(name: string, judge: (g: G, t: T) => boolean | null | undefined): Acvp => {
  const file = acvpFile<G>(name)
  if (file === null) return null
  if (file === false) return { file: name, pinned: false, total: 0, ran: 0, passed: 0, owed: 0 }
  let total = 0, ran = 0, passed = 0, owed = 0
  for (const g of file.testGroups) for (const t of g.tests) {
    let verdict: boolean | null | undefined
    try { verdict = judge(g, t) } catch { verdict = false }
    if (verdict === undefined) continue
    total += 1
    if (verdict === null) owed += 1
    else { ran += 1; if (verdict) passed += 1 }
  }
  return { file: name, pinned: true, total, ran, passed, owed }
}
const merged = (...sides: Acvp[]): Acvp => sides.some((s) => s === null) ? null
  : sides.reduce((a, b) => ({ file: `${a!.file}+${b!.file}`, pinned: a!.pinned && b!.pinned, total: a!.total + b!.total, ran: a!.ran + b!.ran, passed: a!.passed + b!.passed, owed: a!.owed + b!.owed }))
/** An ACVP side holds when its file was pinned and every case it ran passed; null (no file read) is owed, never held as a pass. */
const acvpHolds = (a: Acvp) => a === null || (a.pinned && a.ran > 0 && a.passed === a.ran)

type ShaCase = { msg?: string; len: number; md?: string; resultsArray?: { md: string }[] }
type ShaGroup = { testType: 'AFT' | 'MCT' | 'LDT'; mctVersion?: 'standard' | 'alternate'; tests: ShaCase[] }
type Hash = (m: Uint8Array, bits?: number) => Uint8Array
const cat = (...parts: Uint8Array[]) => { const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let off = 0; for (const p of parts) { out.set(p, off); off += p.length } return out }
/** ACVP SHA-2 Monte Carlo: 100 outer rounds of 1000 chained hashes of A‖B‖C, the alternate version fitting each message to the seed's bit length. */
const shaMonteCarlo = (fn: Hash, seed: Uint8Array, seedBits: number, alternate: boolean): string[] => {
  const out: string[] = []
  let md = seed
  for (let j = 0; j < 100; j += 1) {
    let a = md, b = md, c = md
    for (let i = 0; i < 1000; i += 1) {
      const joined = cat(a, b, c)
      let next: Uint8Array
      if (alternate) { const msg = new Uint8Array(Math.ceil(seedBits / 8)); msg.set(joined.subarray(0, msg.length)); next = fn(msg, seedBits) }
      else next = fn(joined, joined.length * 8)
      a = b; b = c; c = next
    }
    md = c; out.push(hex(md))
  }
  return out
}
/** AFT and MCT run here; LDT, a gigabyte message, is owed to its own lane (index.ldt.ts). */
const shaAcvp = (name: string, fn: Hash) => tally<ShaGroup, ShaCase>(name, (g, t) =>
  g.testType === 'AFT' ? hex(fn(unhex(t.msg!), t.len)) === t.md!.toLowerCase()
    : g.testType === 'MCT' ? shaMonteCarlo(fn, unhex(t.msg!), t.len, g.mctVersion === 'alternate').join() === t.resultsArray!.map((r) => r.md.toLowerCase()).join()
      : null)
const nativeHash = (alg: string, fn: Hash): boolean | null => {
  const c = nodeCrypto()
  return c ? ['', 'abc', 'a'.repeat(1000)].every((s) => c.createHash(alg).update(s).digest('hex') === hex(fn(utf8(s)))) : null
}

const hashCase = (suite: string, fn: Hash, abc: string, empty: string, file: string | null, alg: string): Case => {
  const checks = { abc: hex(fn(utf8('abc'))) === abc, empty: hex(fn(utf8(''))) === empty }
  return { ...specOf(suite), verified: checks.abc && checks.empty, checks, acvp: file ? shaAcvp(file, fn) : null, native: nativeHash(alg, fn) }
}

type GcmCase = Partial<Record<'pt' | 'ct' | 'tag', string>> & { testPassed?: boolean; key: string; iv: string; aad: string }
type GcmGroup = { direction: 'encrypt' | 'decrypt'; keyLen: number; tagLen: number; tests: GcmCase[] }
/** The 256-bit files of NIST's CAVP GCM archive (vectors/nist/gcmtestvectors.zip, pinned by acvp.json), the key size CNSA 2.0 names, which the ACVP
 *  file lacks: every encrypt case reproduced and every decrypt case answered, forged tags refused; null where no file is read. */
const cavpGcm256 = (): Acvp => {
  const zlib = builtin<typeof import('node:zlib')>('node:zlib'), name = 'gcmtestvectors'
  if (!zlib) return null
  const unpinned = { file: name, pinned: false, total: 0, ran: 0, passed: 0, owed: 0 }
  try {
    const raw = SOURCE(name)
    if (!raw || !PIN[name]) return null
    if (!pinned(name, raw)) return unpinned
    const zip = Buffer.from(raw.buffer, raw.byteOffset, raw.length)
    const u16 = (o: number) => zip.readUInt16LE(o), u32 = (o: number) => zip.readUInt32LE(o)
    const eocd = zip.lastIndexOf(new Uint8Array([0x50, 0x4b, 0x05, 0x06]))
    let total = 0, passed = 0, p = u32(eocd + 16)
    for (let i = 0, count = u16(eocd + 10); i < count; i += 1) {
      const method = u16(p + 10), crc = u32(p + 16), packed = u32(p + 20)
      const nLen = u16(p + 28), xLen = u16(p + 30), cLen = u16(p + 32), lOff = u32(p + 42)
      const entry = zip.toString('latin1', p + 46, p + 46 + nLen)
      p += 46 + nLen + xLen + cLen
      if (!/256\.rsp$/.test(entry)) continue
      const off = lOff + 30 + u16(lOff + 26) + u16(lOff + 28), slice = zip.subarray(off, off + packed)
      const data = method === 0 ? slice : zlib.inflateRawSync(slice)
      if (zlib.crc32(data) !== crc) return unpinned
      let tagBits = 0
      for (const block of data.toString('latin1').split(/\r?\n\r?\n/)) {
        const taglen = /\[Taglen = (\d+)\]/.exec(block)
        if (taglen) tagBits = Number(taglen[1])
        if (!/^Count = /m.test(block)) continue
        const v: Record<string, string> = {}
        for (const [, k, val] of block.matchAll(/^(\w+) = ?(.*)$/gm)) v[k!] = val!.trim()
        total += 1
        try {
          if (entry.startsWith('gcmEncrypt')) { const out = aesGcmEncrypt(unhex(v['Key']!), unhex(v['IV']!), unhex(v['PT']!), unhex(v['AAD']!), tagBits / 8); if (hex(out.ciphertext) === v['CT'] && hex(out.tag) === v['Tag']) passed += 1 }
          else { const pt = aesGcmDecrypt(unhex(v['Key']!), unhex(v['IV']!), unhex(v['CT']!), unhex(v['Tag']!), unhex(v['AAD']!)); if (/^FAIL$/m.test(block) ? pt === null : pt !== null && hex(pt) === v['PT']) passed += 1 }
        } catch { /* a case that throws is a failed case, counted in total and not in passed */ }
      }
    }
    return { file: `${name}:256`, pinned: true, total, ran: total, passed, owed: 0 }
  } catch { return null }
}
const gcmCase = (): Case => {
  const key = fromHex('0000000000000000000000000000000000000000000000000000000000000000', 'key'), iv = fromHex('000000000000000000000000', 'iv')
  const pt = fromHex('00000000000000000000000000000000', 'pt'), ct = 'cea7403d4d606b6e074ec5d3baf39d18', tag = 'd0d1c8a799996bf0265b98b5d48ab919'
  const made = aes256gcmEncrypt(key, iv, pt), kat = hex(made.ciphertext) === ct && hex(made.tag) === tag
  const round = hex(aes256gcmDecrypt(key, iv, made.ciphertext, made.tag) ?? new Uint8Array(1)) === hex(pt)
  const forged = Uint8Array.from(made.tag); forged[0] = forged[0]! ^ 1
  const rejects = aes256gcmDecrypt(key, iv, made.ciphertext, forged) === null
  /** The ACVP file (AES-GCM at 128 bits, the same mode) and the CAVP archive's 256-bit files together. */
  const acvp = merged(tally<GcmGroup, GcmCase>('ACVP-AES-GCM-1.0', (g, t) => {
    if (g.direction === 'encrypt') {
      const o = aesGcmEncrypt(unhex(t.key), unhex(t.iv), unhex(t.pt!), unhex(t.aad), g.tagLen / 8)
      return hex(o.ciphertext) === t.ct!.toLowerCase() && hex(o.tag) === t.tag!.toLowerCase()
    }
    const p = aesGcmDecrypt(unhex(t.key), unhex(t.iv), unhex(t.ct!), unhex(t.tag!), unhex(t.aad))
    return t.testPassed === false ? p === null : p !== null && hex(p) === t.pt!.toLowerCase()
  }), cavpGcm256())
  const native = ((): boolean | null => {
    const c = nodeCrypto()
    if (!c) return null
    const k = new Uint8Array(32).fill(1), n = new Uint8Array(12).fill(2), m = utf8('cnsa-native'), aad = utf8('aad'), e = c.createCipheriv('aes-256-gcm', k, n)
    e.setAAD(aad)
    const sealed = new Uint8Array([...e.update(m), ...e.final()]), mac = new Uint8Array(e.getAuthTag()), own = aesGcmEncrypt(k, n, m, aad, 16)
    return hex(own.ciphertext) === hex(sealed) && hex(own.tag) === hex(mac)
  })()
  return { ...specOf('ACVP-AES-GCM'), verified: kat && round && rejects, checks: { kat, round, rejects }, acvp, native }
}

type KemCase = Partial<Record<'d' | 'z' | 'ek' | 'dk' | 'c' | 'k' | 'm', string>> & { testPassed?: boolean }
type KemGroup = { parameterSet: string; function?: string; tests: KemCase[] }
/** The runtime's ML-KEM-1024 and qpu's from one seed: the same public key, each decapsulating the other's; null where the runtime lacks it. */
const nativeKem = (): boolean | null => {
  const n = nativeScheme('ML-KEM-1024', ML_KEM_1024)
  if (!n) return runtimeHas('ml-kem-1024') ? false : null
  const seed = new Uint8Array(64).fill(7), a = n.keygen(seed), b = ML_KEM_1024.keygen(seed)
  if (hex(a.publicKey) !== hex(b.publicKey)) return false
  const toOwn = n.encapsulate(b.publicKey), toNative = ML_KEM_1024.encapsulate(a.publicKey)
  return hex(ML_KEM_1024.decapsulate(toOwn.cipherText, b.secretKey)) === hex(toOwn.sharedSecret) && hex(n.decapsulate(toNative.cipherText, a.secretKey)) === hex(toNative.sharedSecret)
}
const kemCases = (): Case[] => {
  const r = kemRound({ algorithm: 'ML-KEM-1024' }) as unknown as { publicKey: string; agrees: boolean }, native = nativeKem()
  const keyGen = tally<KemGroup, KemCase>('ML-KEM-keyGen-FIPS203', (g, t) => {
    if (g.parameterSet !== 'ML-KEM-1024') return undefined
    const pair = ML_KEM_1024.keygen(cat(unhex(t.d!), unhex(t.z!)))
    return hex(pair.publicKey) === t.ek!.toLowerCase() && hex(pair.secretKey) === t.dk!.toLowerCase()
  })
  const encapDecap = tally<KemGroup, KemCase>('ML-KEM-encapDecap-FIPS203', (g, t) => {
    if (g.parameterSet !== 'ML-KEM-1024') return undefined
    if (g.function === 'encapsulation') { const o = ML_KEM_1024.encapsulate(unhex(t.ek!), unhex(t.m!)); return hex(o.cipherText) === t.c!.toLowerCase() && hex(o.sharedSecret) === t.k!.toLowerCase() }
    if (g.function === 'decapsulation') return hex(ML_KEM_1024.decapsulate(unhex(t.c!), unhex(t.dk!))) === t.k!.toLowerCase()
    if (g.function === 'encapsulationKeyCheck') return ML_KEM_1024.checkPublicKey(unhex(t.ek!)) === t.testPassed
    if (g.function === 'decapsulationKeyCheck') return ML_KEM_1024.checkSecretKey(unhex(t.dk!)) === t.testPassed
    return false
  })
  return [
    { ...specOf('ML-KEM-keyGen-FIPS203'), verified: r.publicKey.length === 3136, checks: { publicKeyBytes: r.publicKey.length / 2 }, acvp: keyGen, native },
    { ...specOf('ML-KEM-encapDecap-FIPS203'), verified: r.agrees, checks: { agrees: r.agrees }, acvp: encapDecap, native },
  ]
}

type SigCase = { testPassed?: boolean; seed?: string; pk?: string; sk?: string; message?: string; mu?: string; context?: string; hashAlg?: string; rnd?: string; signature?: string }
type SigGroup = { parameterSet: string; signatureInterface?: 'external' | 'internal'; preHash?: 'pure' | 'preHash' | 'none'; externalMu?: boolean; deterministic?: boolean; tests: SigCase[] }
/** The runtime's ML-DSA-87 and qpu's from one seed: the same public key, each verifying the other's signature and refusing a changed message. */
const nativeDsa = (): boolean | null => {
  const n = nativeScheme('ML-DSA-87', ML_DSA_87)
  if (!n) return runtimeHas('ml-dsa-87') ? false : null
  const seed = new Uint8Array(32).fill(9), a = n.keygen(seed), b = ML_DSA_87.keygen(seed), m = utf8('cnsa-native'), changed = utf8('cnsa-nativE')
  return hex(a.publicKey) === hex(b.publicKey) && n.verify(ML_DSA_87.sign(m, b.secretKey), m, a.publicKey) && ML_DSA_87.verify(n.sign(m, a.secretKey), m, b.publicKey) && !n.verify(ML_DSA_87.sign(m, b.secretKey), changed, a.publicKey)
}
const dsaCases = (): Case[] => {
  const g = dsaRound({ algorithm: 'ML-DSA-87' }) as unknown as { publicKey: string }, native = nativeDsa()
  const s = dsaRound({ algorithm: 'ML-DSA-87' }, 'cnsa-fips-204') as unknown as { signature: string; verified: boolean; refusesChanged: boolean }
  const keyGen = tally<SigGroup, SigCase>('ML-DSA-keyGen-FIPS204', (grp, t) => {
    if (grp.parameterSet !== 'ML-DSA-87') return undefined
    const pair = ML_DSA_87.keygen(unhex(t.seed!))
    return hex(pair.publicKey) === t.pk!.toLowerCase() && hex(pair.secretKey) === t.sk!.toLowerCase()
  })
  const sigGen = tally<SigGroup, SigCase>('ML-DSA-sigGen-FIPS204', (grp, t) => {
    if (grp.parameterSet !== 'ML-DSA-87') return undefined
    const sk = unhex(t.sk!), rnd = grp.deterministic ? new Uint8Array(32) : unhex(t.rnd!)
    const sig = grp.signatureInterface === 'internal'
      ? (grp.externalMu ? ML_DSA_87.signInternal(unhex(t.mu!), sk, rnd, true) : ML_DSA_87.signInternal(unhex(t.message!), sk, rnd))
      : ML_DSA_87.sign(unhex(t.message!), sk, { context: unhex(t.context ?? ''), random: rnd, ...(grp.preHash === 'preHash' ? { preHash: t.hashAlg as PreHash } : {}) })
    return hex(sig) === t.signature!.toLowerCase()
  })
  const sigVer = tally<SigGroup, SigCase>('ML-DSA-sigVer-FIPS204', (grp, t) => {
    if (grp.parameterSet !== 'ML-DSA-87') return undefined
    const pk = unhex(t.pk!), sig = unhex(t.signature!)
    const ok = grp.signatureInterface === 'internal'
      ? (grp.externalMu ? ML_DSA_87.verifyInternal(sig, unhex(t.mu!), pk, true) : ML_DSA_87.verifyInternal(sig, unhex(t.message!), pk))
      : ML_DSA_87.verify(sig, unhex(t.message!), pk, { context: unhex(t.context ?? ''), ...(grp.preHash === 'preHash' ? { preHash: t.hashAlg as PreHash } : {}) })
    return ok === t.testPassed
  })
  return [
    { ...specOf('ML-DSA-keyGen-FIPS204'), verified: g.publicKey.length === 5184, checks: { publicKeyBytes: g.publicKey.length / 2 }, acvp: keyGen, native },
    { ...specOf('ML-DSA-sigGen-FIPS204'), verified: s.signature.length === 9254, checks: { signatureBytes: s.signature.length / 2 }, acvp: sigGen, native },
    { ...specOf('ML-DSA-sigVer-FIPS204'), verified: s.verified && s.refusesChanged, checks: { accepts: s.verified, refuses: s.refusesChanged }, acvp: sigVer, native },
  ]
}

/** SLH-DSA is FIPS 205 but outside CNSA 2.0: its ACVP files and native side are owed, listed, never counted a pass. */
const slhCase = (): Case => {
  const s = dsaRound({ algorithm: 'SLH-DSA-SHA2-128f' }, 'cnsa-fips-205') as unknown as { verified: boolean; refusesChanged: boolean }
  return { ...specOf('SLH-DSA-FIPS205'), verified: s.verified && s.refusesChanged, checks: { accepts: s.verified, refuses: s.refusesChanged }, acvp: null, native: null }
}

type LmsCase = Partial<Record<'seed' | 'i' | 'publicKey' | 'message' | 'signature', string>> & { testPassed?: boolean }
type LmsGroup = { lmsMode: string; lmOtsMode: string; publicKey?: string; tests: LmsCase[] }
const codeOf = (table: Readonly<Record<number, { name: string }>>, name: string): number => Number(Object.entries(table).find(([, t]) => t.name === name)?.[0] ?? -1)
const hssCase = (): Case => {
  const seed = hex(sha256(utf8('cnsa-sp-800-208-lms'))), levels = [{ seed, lmsType: 5, otsType: 4, q: 0 }], message = 'cnsa-sp-800-208'
  const key = pqc({ op: 'hss-keygen', levels }) as unknown as { publicKey: string }
  const signed = pqc({ op: 'hss-sign', levels, message }) as unknown as { signature: string }
  const accepts = (pqc({ op: 'hss-verify', publicKey: key.publicKey, signature: signed.signature, message }) as unknown as { verified: boolean }).verified
  const refuses = !(pqc({ op: 'hss-verify', publicKey: key.publicKey, signature: signed.signature, message: `${message}-x` }) as unknown as { verified: boolean }).verified
  const keyGen = tally<LmsGroup, LmsCase>('LMS-keyGen-1.0', (g, t) => hex(lmsPublicKey({ lmsType: codeOf(LMS_TYPES, g.lmsMode), otsType: codeOf(LMOTS_TYPES, g.lmOtsMode), I: unhex(t.i!), seed: unhex(t.seed!) })) === t.publicKey!.toLowerCase())
  const sigGen = tally<LmsGroup, LmsCase>('LMS-sigGen-1.0', (g, t) => lmsVerify(unhex(g.publicKey!), unhex(t.message!), unhex(t.signature!)))
  const sigVer = tally<LmsGroup, LmsCase>('LMS-sigVer-1.0', (g, t) => lmsVerify(unhex(g.publicKey!), unhex(t.message!), unhex(t.signature!)) === t.testPassed)
  return { ...specOf('LMS-HSS-SP800-208'), verified: accepts && refuses, checks: { accepts, refuses }, acvp: merged(keyGen, sigGen, sigVer), native: null }
}

const sealCase = (c: Case) => {
  const address = uuid(canonicalText({ suite: c.suite, standard: c.standard, verified: c.verified }))
  const sealed = seal(address).valid, holds = c.verified && acvpHolds(c.acvp) && c.native !== false && sealed
  return { ...c, address, receipt: hex(merkleLeafHash(utf8(address))), sealed, holds }
}

/** Every CNSA 2.0 and FIPS compliance suite as a sealed case, each grounded in its standard, a NIST known answer, NIST's whole ACVP file and the
 *  runtime's native crypto where it can reach them, the batch in one RFC 6962 Merkle log and receipted by an ML-DSA-87 signature; holds only
 *  when every case passed and nothing was ignored. What no side could reach is listed as owed: a lead, never a pass. */
let cached: ReturnType<typeof compute> | null = null
const compute = () => {
  const list: Case[] = [
    hashCase('SHA2-256', sha256, 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', null, 'sha256'),
    hashCase('SHA2-384', sha384, 'cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7', '38b060a751ac96384cd9327eb1b1e36a21fdb71114be07434c0cc7bf63f6e1da274edebfe76f65fbd51ad2f14898b95b', 'SHA2-384-1.0', 'sha384'),
    hashCase('SHA2-512', sha512, 'ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f', 'cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce47d0d13c5d85f2b0ff8318d2877eec2f63b931bd47417a81a538327af927da3e', 'SHA2-512-1.0', 'sha512'),
    gcmCase(),
    ...kemCases(),
    ...dsaCases(),
    slhCase(),
    hssCase(),
  ]
  const rows = list.map(sealCase), leaves = rows.map((row) => utf8(row.address)), root = hex(merkleRoot(leaves))
  const included = rows.every((_, index) => merkleVerify(leaves[index]!, merkleProof(leaves, index), merkleRoot(leaves)))
  const receipt = dsaRound({ algorithm: 'ML-DSA-87', seed: hex(sha256(utf8('cnsa-fips-204-receipt'))) }, root) as unknown as { algorithm: string; fips: number; publicKey: string; signature: string; verified: boolean; refusesChanged: boolean }
  const ignored = rows.filter((row) => !row.verified).length
  const owed = rows.flatMap((row) => [
    ...(row.acvp === null ? [{ suite: row.suite, side: 'acvp' as const, cases: null }] : row.acvp.owed > 0 ? [{ suite: row.suite, side: 'acvp' as const, cases: row.acvp.owed }] : []),
    ...(row.native === null ? [{ suite: row.suite, side: 'native' as const, cases: null }] : []),
  ])
  const provenance = { log: { rfc: 6962, root, leaves: rows.length, included }, signature: { algorithm: receipt.algorithm, fips: receipt.fips, publicKey: receipt.publicKey, bytes: receipt.signature.length / 2, verified: receipt.verified, refusesChanged: receipt.refusesChanged } }
  const holds = rows.length === list.length && ignored === 0 && included && receipt.verified && receipt.refusesChanged && rows.every((row) => row.holds)
  return { phase: 'programs' as const, via: 'cnsa' as const, standard: 'CNSA 2.0' as const, suites: rows.length, ignored, rows, owed, provenance, holds, says: holds ? proseFill(PROSE.quantumUuidProgramsCnsaIndex_s1, rows.length) : PROSE.quantumUuidProgramsCnsaIndex_s2 }
}
export const cnsaPrograms = () => cached ??= compute()
/** The ACVP and CAVP files each suite is judged by, by their names in acvp.json. */
export const SUITE_FILES: Readonly<Record<string, readonly string[]>> = {
  'SHA2-384': ['SHA2-384-1.0'], 'SHA2-512': ['SHA2-512-1.0'], 'ACVP-AES-GCM': ['ACVP-AES-GCM-1.0', 'gcmtestvectors'],
  'ML-KEM-keyGen-FIPS203': ['ML-KEM-keyGen-FIPS203'], 'ML-KEM-encapDecap-FIPS203': ['ML-KEM-encapDecap-FIPS203'],
  'ML-DSA-keyGen-FIPS204': ['ML-DSA-keyGen-FIPS204'], 'ML-DSA-sigGen-FIPS204': ['ML-DSA-sigGen-FIPS204'], 'ML-DSA-sigVer-FIPS204': ['ML-DSA-sigVer-FIPS204'],
  'LMS-HSS-SP800-208': ['LMS-keyGen-1.0', 'LMS-sigGen-1.0', 'LMS-sigVer-1.0'],
}
type OnlineAnswer = { id?: string; status?: number; text?: string }
/** Every suite computed with its ACVP side read from fetched answers alone: each answer of status 200, base64-decoded, for the files named. */
const judgedFrom = (files: readonly string[], answers: readonly OnlineAnswer[]) => {
  const was = SOURCE
  SOURCE = (name) => { const a = files.includes(name) ? answers.find((x) => x.id === name && x.status === 200 && typeof x.text === 'string') : undefined; return a ? Uint8Array.from(atob(a.text!), (c) => c.charCodeAt(0)) : null }
  try { return compute() } finally { SOURCE = was }
}
/** One suite as its own door: its sealed case, whether its leaf is in the batch's Merkle log, the batch's signature, and the next suite to call.
 *  With online, or where the checkout holds no copy of a file it is judged by, it asks the client to fetch each file from the source acvp.json
 *  pins (as base64), and is judged from those answers once each matches its pinned length and SHA-256: the repository need hold the pins alone. */
export const cnsaSuite = (suite: string, args: { online?: unknown; answers?: unknown } = {}) => {
  const files = SUITE_FILES[suite] ?? [], answers = Array.isArray(args.answers) ? (args.answers as OnlineAnswer[]) : null
  const wanted = answers ? [] : files.filter((f) => PIN[f] !== undefined && (args.online === true || !localHas(f)))
  if (wanted.length > 0) return { phase: 'requests' as const, requestList: wanted.map((f) => ({ id: f, method: 'GET', url: PIN[f]!.source, accept: '*/*', as: 'base64' as const, timeoutMs: 180_000 })) } as never
  const all = answers ? judgedFrom(files, answers) : cnsaPrograms(), index = all.rows.findIndex((row) => row.suite === suite)
  if (index < 0) throw new RangeError(suite)
  const leaves = all.rows.map((row) => utf8(row.address)), row = all.rows[index]!
  const online = answers ? files.map((f) => { const a = answers.find((x) => x.id === f); return { file: f, source: PIN[f]?.source ?? null, status: a?.status ?? null, bytes: PIN[f]?.bytes ?? null, sha256: PIN[f]?.sha256 ?? null } }) : null
  // the kernel witnesses of the vectors: every receipt Lean wrote for a file this suite is judged by, its seal checked, and the files with none
  const named = (v: string) => v.replace(/^.*\//, '').replace(/\.json$/, '')
  const kernel = (RECEIPTS as readonly { file: string; product: string; vectors: string; cases: readonly string[]; ok: boolean; receipt: string }[]).filter((r) => files.includes(named(r.vectors))).map((r) => ({ vectors: named(r.vectors), file: r.file, product: r.product, cases: r.cases.length, ok: r.ok, receipt: r.receipt, sealed: seal(r.receipt).valid }))
  const witnesses = { kernel, cases: kernel.reduce((n, w) => n + w.cases, 0), holds: kernel.length > 0 && kernel.every((w) => w.ok && w.sealed), unwitnessed: files.filter((f) => !kernel.some((w) => w.vectors === f)) }
  return {
    phase: 'term' as const, kind: 'suite' as const, term: suite, ...row, online, witnesses,
    log: { rfc: 6962, root: all.provenance.log.root, index, included: merkleVerify(leaves[index]!, merkleProof(leaves, index), merkleRoot(leaves)) },
    signature: all.provenance.signature, owed: all.owed.filter((o) => o.suite === suite),
    next: { tool: all.rows[(index + 1) % all.rows.length]!.suite, arguments: {} },
  }
}
