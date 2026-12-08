// The crypto toolbox computed end to end: CNSA 2.0's defaults and every set through pqc, each computed by qpu; then each native scheme
// against every case of NIST's files in vectors/nist (ML-KEM, ML-DSA, SLH-DSA, EdDSA, ECDSA, deterministic ECDSA) and the X-Wing draft's
// vectors, each file pinned by acvp.json and each test counting the cases it ran against the file's total, then the input rules. SLH-DSA's
// key and signature generation run in their own lane (index.slh.ts, npm run test:slh); agreement with other libraries is the classical
// adapter's (adapters/classical). Every parameter set's round trip is a row of nistScenariosReverse (index.test.ts).
import test from 'node:test'
import ACVP from '../../../../../../../../../../../../vectors/nist/acvp.json' with { type: 'json' }
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join, relative } from 'node:path'
import { acvpGroups, acvpTally, hex, sha256, unhex } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { CNSA_CORE, ECDSA, EDDSA, ML_DSA, ML_DSA_87, ML_KEM, ML_KEM_1024, ML_KEM_512, ML_KEM_768, SLH_DSA, X_WING, dsaRound, kemRound, pqc, type EcdsaCurveName, type EcdsaHash, type PreHash, type SlhName } from './index.ts'

const SOURCES: { files: Record<string, { bytes: number; sha256: string; file: string }> } = ACVP
/** A file in vectors/nist, refused unless its bytes and SHA-256 are those acvp.json pinned at download. */
const pinned = <T>(name: string): T => {
  const pin = SOURCES.files[name]
  assert.ok(pin, `${name} is listed in acvp.json`)
  const bytes = readFileSync(new URL(`../../../../../../../../../../../../vectors/nist/${pin.file}`, import.meta.url))
  assert.equal(bytes.length, pin.bytes); assert.equal(hex(sha256(bytes)), pin.sha256)
  return JSON.parse(bytes.toString('utf8')) as T
}
const fixture = <G extends { tests: readonly unknown[] }>(name: string): { testGroups: G[] } => pinned<{ testGroups: G[] }>(name)

/** ISO/IEC/IEEE 29119-3 test case. Identifier: X-Wing and ML-DSA round-trip, and a changed message or another seed is refused. */
test('X-Wing and ML-DSA round-trip, and a changed message or another seed is refused', () => {
  const seed = 'a5'.repeat(32), { publicKey } = pqc({ op: 'kem-keygen', algorithm: 'X-Wing', seed }) as { publicKey: string }
  const sent = pqc({ op: 'kem-encapsulate', algorithm: 'X-Wing', publicKey }) as { cipherText: string; sharedSecret: string }, back = (s: string) => (pqc({ op: 'kem-decapsulate', algorithm: 'X-Wing', seed: s, cipherText: sent.cipherText }) as { sharedSecret: string }).sharedSecret
  assert.deepEqual([publicKey.length, back(seed) === sent.sharedSecret, back('5a'.repeat(32)) === sent.sharedSecret], [2 * 1216, true, false])
  const { signature } = pqc({ op: 'dsa-sign', seed, message: 'qpu' }) as { signature: string }, key = (pqc({ op: 'dsa-keygen', seed }) as { publicKey: string }).publicKey
  assert.deepEqual(['qpu', 'qpU'].map((message) => (pqc({ op: 'dsa-verify', publicKey: key, message, signature }) as { verified: boolean }).verified), [true, false])
  assert.equal((pqc({ op: 'dsa-keygen', algorithm: 'ML-DSA-44', seed }) as { publicKey: string }).publicKey.length, 2 * 1312)
  assert.throws(() => pqc({ op: 'kem-keygen', seed: 'ab' }))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the crypto toolbox serves CNSA 2.0's ML-KEM-1024 and ML-DSA-87 by default, each computed by qpu or by the runtime. */
test("the crypto toolbox serves CNSA 2.0's ML-KEM-1024 and ML-DSA-87 by default, each computed by qpu or by the runtime", () => {
  const kem = pqc({ op: 'kem-keygen', seed: '07'.repeat(64) }) as { algorithm: string; via: string; publicKey: string }, dsa = pqc({ op: 'dsa-keygen', seed: '07'.repeat(32) }) as { algorithm: string; via: string; publicKey: string }
  assert.deepEqual([kem.algorithm, kem.publicKey.length / 2, dsa.algorithm, dsa.publicKey.length / 2], ['ML-KEM-1024', 1568, 'ML-DSA-87', 2592])
  assert.ok(['qpu', 'node:crypto'].includes(kem.via) && ['qpu', 'node:crypto'].includes(dsa.via), `${kem.via} ${dsa.via}`)
  assert.equal(kemRound(true).algorithm, 'ML-KEM-1024'); assert.equal(dsaRound(true, 'qpu').algorithm, 'ML-DSA-87')
  assert.deepEqual([...CNSA_CORE], ['ML-KEM-1024', 'ML-DSA-87', 'HSS/LMS', 'SHA-384', 'SHA-512', 'AES-256-GCM'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every set the toolbox names round-trips through qpu's own code, the KEMs agreeing and the signatures verifying and refusing a changed message; the small SLH-DSA sets in the slh lane. */
test("every set the toolbox names round-trips through qpu's own code, the KEMs agreeing and the signatures verifying and refusing a changed message; the small SLH-DSA sets in the slh lane", () => {
  for (const algorithm of ['ML-KEM-512', 'ML-KEM-768', 'ML-KEM-1024', 'X-Wing']) {
    const r = kemRound({ algorithm }); assert.equal(r.agrees, true, algorithm)
  }
  const signs = ['ML-DSA-44', 'ML-DSA-65', 'ML-DSA-87', ...Object.keys(SLH_DSA), 'Ed25519', 'ECDSA-P256']
  for (const algorithm of signs.filter((a) => !/^SLH-DSA-.*s$/.test(a))) {
    const r = dsaRound({ algorithm }, 'qpu') as { verified?: boolean; refusesChanged?: boolean }
    assert.deepEqual([r.verified, r.refusesChanged], [true, true], algorithm)
  }
  assert.equal(signs.length, 3 + 12 + 2)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the runtime's post-quantum crypto and qpu's implement one standard: same seeded keys, each verifying and decapsulating the other's. */
test("the runtime's post-quantum crypto and qpu's implement one standard: same seeded keys, each verifying and decapsulating the other's", async () => {
  const { nativeScheme } = await import('./index.ts')
  const hexOf = (b: Uint8Array) => Buffer.from(b).toString('hex'), message = new TextEncoder().encode('qpu')
  for (const [name, lib] of Object.entries(ML_KEM)) {
    const native = nativeScheme(name, lib as never) as typeof lib | null
    if (!native) continue // the runtime lacks it: qpu answers alone, as on a Worker without it
    const seed = new Uint8Array(64).fill(7), n = native.keygen(seed), l = lib.keygen(seed)
    assert.equal(hexOf(n.publicKey), hexOf(l.publicKey), `${name}: seeded public keys`)
    const toLib = native.encapsulate(l.publicKey), toNative = lib.encapsulate(n.publicKey)
    assert.equal(hexOf(lib.decapsulate(toLib.cipherText, l.secretKey)), hexOf(toLib.sharedSecret), `${name}: qpu decapsulates the runtime's`)
    assert.equal(hexOf(native.decapsulate(toNative.cipherText, n.secretKey)), hexOf(toNative.sharedSecret), `${name}: the runtime decapsulates qpu's`)
  }
  for (const [name, lib] of Object.entries(ML_DSA)) {
    const native = nativeScheme(name, lib as never) as typeof lib | null
    if (!native) continue
    const seed = new Uint8Array(32).fill(9), n = native.keygen(seed), l = lib.keygen(seed)
    assert.equal(hexOf(n.publicKey), hexOf(l.publicKey), `${name}: seeded public keys`)
    assert.equal(native.verify(lib.sign(message, l.secretKey), message, n.publicKey), true, `${name}: the runtime verifies qpu's signature`)
    assert.equal(lib.verify(native.sign(message, n.secretKey), message, l.publicKey), true, `${name}: qpu verifies the runtime's signature`)
    assert.equal(native.verify(lib.sign(message, l.secretKey), new TextEncoder().encode('qpU'), n.publicKey), false, `${name}: a changed message is refused`)
  }
  for (const [name, lib] of Object.entries(SLH_DSA)) {
    if (!name.endsWith('f')) continue // the small sets sign in seconds; their keys and signatures are the slh lane's
    const native = nativeScheme(name, lib as never) as typeof lib | null
    if (!native) continue
    const seed = new Uint8Array(lib.lengths.seed).fill(3), n = native.keygen(seed), l = lib.keygen(seed)
    assert.equal(hexOf(n.publicKey), hexOf(l.publicKey), `${name}: seeded public keys`)
    assert.equal(lib.verify(native.sign(message, n.secretKey), message, l.publicKey), true, `${name}: qpu verifies the runtime's signature`)
  }
})

type KemSet = keyof typeof ML_KEM
const kemJoin = (a: Uint8Array, b: Uint8Array) => { const out = new Uint8Array(a.length + b.length); out.set(a); out.set(b, a.length); return out }

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ML-KEM keygen from d‖z gives every ACVP encapsulation and decapsulation key, for 512, 768 and 1024. */
test('ML-KEM keygen from d‖z gives every ACVP encapsulation and decapsulation key, for 512, 768 and 1024', () => {
  const file = fixture<{ parameterSet: KemSet; tests: { tcId: number; d: string; z: string; ek: string; dk: string }[] }>('ML-KEM-keyGen-FIPS203')
  let ran = 0
  for (const g of acvpGroups(file)) for (const t of g.tests) {
    const pair = ML_KEM[g.parameterSet].keygen(kemJoin(unhex(t.d), unhex(t.z)))
    assert.equal(hex(pair.publicKey), t.ek.toLowerCase(), `${g.parameterSet} tcId ${t.tcId}`); assert.equal(hex(pair.secretKey), t.dk.toLowerCase(), `${g.parameterSet} tcId ${t.tcId}`)
    ran += 1
  }
  assert.equal(ran, acvpTally(file).tests)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ML-KEM encapsulation, decapsulation and both key checks give every ACVP answer, implicit rejection included. */
test('ML-KEM encapsulation, decapsulation and both key checks give every ACVP answer, implicit rejection included', () => {
  type Case = { tcId: number; testPassed?: boolean; ek?: string; dk?: string; c?: string; k?: string; m?: string }
  const file = fixture<{ parameterSet: KemSet; function: string; tests: Case[] }>('ML-KEM-encapDecap-FIPS203')
  let ran = 0, rejected = 0
  for (const g of acvpGroups(file)) for (const t of g.tests) {
    const s = ML_KEM[g.parameterSet], at = `${g.parameterSet} ${g.function} tcId ${t.tcId}`
    if (g.function === 'encapsulation') {
      const out = s.encapsulate(unhex(t.ek!), unhex(t.m!))
      assert.equal(hex(out.cipherText), t.c!.toLowerCase(), at); assert.equal(hex(out.sharedSecret), t.k!.toLowerCase(), at)
    } else if (g.function === 'decapsulation') {
      assert.equal(hex(s.decapsulate(unhex(t.c!), unhex(t.dk!))), t.k!.toLowerCase(), at)
      if (t.testPassed === false) rejected += 1
    } else if (g.function === 'encapsulationKeyCheck') assert.equal(s.checkPublicKey(unhex(t.ek!)), t.testPassed, at)
    else if (g.function === 'decapsulationKeyCheck') assert.equal(s.checkSecretKey(unhex(t.dk!)), t.testPassed, at)
    else assert.fail(`unknown ACVP function ${g.function}`)
    ran += 1
  }
  assert.equal(ran, acvpTally(file).tests)
  assert.ok(rejected > 0, 'the decapsulation groups include tampered ciphertexts')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ML-KEM refuses wrong lengths by name, and a public key failing the modulus check or a secret key failing the hash check. */
test('ML-KEM refuses wrong lengths by name, and a public key failing the modulus check or a secret key failing the hash check', () => {
  const { publicKey, secretKey } = ML_KEM_1024.keygen(new Uint8Array(64).fill(7))
  const { cipherText } = ML_KEM_1024.encapsulate(publicKey, new Uint8Array(32))
  assert.throws(() => ML_KEM_1024.encapsulate(new Uint8Array(1567)), /publicKey.*1568/)
  assert.throws(() => ML_KEM_1024.decapsulate(cipherText, new Uint8Array(10)), /secretKey.*3168/)
  assert.throws(() => ML_KEM_1024.decapsulate(new Uint8Array(1567), secretKey), /cipherText.*1568/)
  assert.throws(() => ML_KEM_1024.keygen(new Uint8Array(63)), /seed.*64/)
  assert.throws(() => ML_KEM_1024.encapsulate(publicKey, new Uint8Array(31)), /m.*32/)
  const high = Uint8Array.from(publicKey); high[0] = 0xff; high[1] |= 0x0f // first coefficient 4095 ≥ q
  assert.equal(ML_KEM_1024.checkPublicKey(high), false)
  assert.throws(() => ML_KEM_1024.encapsulate(high), /modulus check/)
  const bent = Uint8Array.from(secretKey); bent[3168 - 64]! ^= 1 // the stored H(ek)
  assert.equal(ML_KEM_1024.checkSecretKey(bent), false)
  assert.throws(() => ML_KEM_1024.decapsulate(cipherText, bent), /hash check/)
  assert.deepEqual([ML_KEM_512, ML_KEM_768, ML_KEM_1024].map((s) => [s.lengths.publicKey, s.lengths.secretKey, s.lengths.cipherText]), [[800, 1632, 768], [1184, 2400, 1088], [1568, 3168, 1568]])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a tampered ML-KEM-1024 ciphertext decapsulates to a 32-byte key unequal to the honest one, without throwing. */
test('a tampered ML-KEM-1024 ciphertext decapsulates to a 32-byte key unequal to the honest one, without throwing', () => {
  const { publicKey, secretKey } = ML_KEM_1024.keygen()
  const { cipherText, sharedSecret } = ML_KEM_1024.encapsulate(publicKey)
  const tampered = Uint8Array.from(cipherText); tampered[100]! ^= 0x40
  const rejected = ML_KEM_1024.decapsulate(tampered, secretKey)
  assert.equal(rejected.length, 32); assert.notEqual(hex(rejected), hex(sharedSecret))
  assert.equal(hex(ML_KEM_1024.decapsulate(cipherText, secretKey)), hex(sharedSecret))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ML-KEM keygen with no seed draws 64 fresh bytes, and its round trip agrees. */
test('ML-KEM keygen with no seed draws 64 fresh bytes, and its round trip agrees', () => {
  for (const s of [ML_KEM_512, ML_KEM_768, ML_KEM_1024]) {
    const a = s.keygen(), b = s.keygen()
    assert.notEqual(hex(a.publicKey), hex(b.publicKey))
    const { cipherText, sharedSecret } = s.encapsulate(a.publicKey)
    assert.equal(hex(s.decapsulate(cipherText, a.secretKey)), hex(sharedSecret))
  }
})

type DsaSet = keyof typeof ML_DSA
type SigCase = { tcId: number; testPassed?: boolean; message?: string; mu?: string; pk?: string; sk?: string; context?: string; hashAlg?: string; rnd?: string; signature: string }
type SigGroup = { parameterSet: DsaSet; signatureInterface: 'external' | 'internal'; preHash: 'pure' | 'preHash' | 'none'; externalMu: boolean; deterministic?: boolean; tests: SigCase[] }

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ML-DSA keygen from ξ gives every ACVP key pair, for 44, 65 and 87. */
test('ML-DSA keygen from ξ gives every ACVP key pair, for 44, 65 and 87', () => {
  const file = fixture<{ parameterSet: DsaSet; tests: { tcId: number; seed: string; pk: string; sk: string }[] }>('ML-DSA-keyGen-FIPS204')
  let ran = 0
  for (const g of acvpGroups(file)) for (const t of g.tests) {
    const pair = ML_DSA[g.parameterSet].keygen(unhex(t.seed))
    assert.equal(hex(pair.publicKey), t.pk.toLowerCase(), `${g.parameterSet} tcId ${t.tcId}`); assert.equal(hex(pair.secretKey), t.sk.toLowerCase(), `${g.parameterSet} tcId ${t.tcId}`)
    ran += 1
  }
  assert.equal(ran, acvpTally(file).tests)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ML-DSA signs every ACVP sigGen case: pure, pre-hash, internal and external μ, deterministic and with the given rnd. */
test('ML-DSA signs every ACVP sigGen case: pure, pre-hash, internal and external μ, deterministic and with the given rnd', () => {
  const file = fixture<SigGroup>('ML-DSA-sigGen-FIPS204')
  let ran = 0
  for (const g of acvpGroups(file)) for (const t of g.tests) {
    const s = ML_DSA[g.parameterSet], sk = unhex(t.sk!), at = `${g.parameterSet} ${g.signatureInterface}/${g.preHash}/mu=${g.externalMu} tcId ${t.tcId}`
    const rnd = g.deterministic ? new Uint8Array(32) : unhex(t.rnd!)
    let sig: Uint8Array
    if (g.signatureInterface === 'internal') sig = g.externalMu ? s.signInternal(unhex(t.mu!), sk, rnd, true) : s.signInternal(unhex(t.message!), sk, rnd)
    else sig = s.sign(unhex(t.message!), sk, { context: unhex(t.context ?? ''), random: rnd, ...(g.preHash === 'preHash' ? { preHash: t.hashAlg as PreHash } : {}) })
    assert.equal(hex(sig), t.signature.toLowerCase(), at)
    ran += 1
  }
  assert.equal(ran, acvpTally(file).tests)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ML-DSA verify agrees with every ACVP sigVer verdict, each modified z, hint, commitment and message refused. */
test('ML-DSA verify agrees with every ACVP sigVer verdict, each modified z, hint, commitment and message refused', () => {
  const file = fixture<SigGroup>('ML-DSA-sigVer-FIPS204')
  let ran = 0, refused = 0
  for (const g of acvpGroups(file)) for (const t of g.tests) {
    const s = ML_DSA[g.parameterSet], pk = unhex(t.pk!), sig = unhex(t.signature), at = `${g.parameterSet} ${g.signatureInterface}/${g.preHash}/mu=${g.externalMu} tcId ${t.tcId}`
    const ok = g.signatureInterface === 'internal'
      ? (g.externalMu ? s.verifyInternal(sig, unhex(t.mu!), pk, true) : s.verifyInternal(sig, unhex(t.message!), pk))
      : s.verify(sig, unhex(t.message!), pk, { context: unhex(t.context ?? ''), ...(g.preHash === 'preHash' ? { preHash: t.hashAlg as PreHash } : {}) })
    assert.equal(ok, t.testPassed, at)
    if (!t.testPassed) refused += 1
    ran += 1
  }
  assert.equal(ran, acvpTally(file).tests)
  assert.equal(refused, 144)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ML-DSA-87 refuses a context over 255 bytes. */
test('ML-DSA-87 refuses a context over 255 bytes', () => {
  const { publicKey, secretKey } = ML_DSA_87.keygen(new Uint8Array(32).fill(1)), m = new Uint8Array([1, 2, 3])
  assert.throws(() => ML_DSA_87.sign(m, secretKey, { context: new Uint8Array(256) }), /context.*255/)
  const sig = ML_DSA_87.sign(m, secretKey, { context: new Uint8Array(255), deterministic: true })
  assert.equal(ML_DSA_87.verify(sig, m, publicKey, { context: new Uint8Array(255) }), true)
  assert.equal(ML_DSA_87.verify(sig, m, publicKey, { context: new Uint8Array(256) }), false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ML-DSA-87 verify returns false, never throws, for a signature, key or message of the wrong length. */
test('ML-DSA-87 verify returns false, never throws, for a signature, key or message of the wrong length', () => {
  const { publicKey, secretKey } = ML_DSA_87.keygen(new Uint8Array(32).fill(2)), m = new Uint8Array([9])
  const sig = ML_DSA_87.sign(m, secretKey, { deterministic: true })
  assert.deepEqual([ML_DSA_87.lengths.publicKey, ML_DSA_87.lengths.secretKey, ML_DSA_87.lengths.signature], [2592, 4896, 4627])
  assert.equal(ML_DSA_87.verify(sig.subarray(1), m, publicKey), false)
  assert.equal(ML_DSA_87.verify(sig, m, publicKey.subarray(1)), false)
  assert.equal(ML_DSA_87.verify(sig, new Uint8Array([8]), publicKey), false)
  assert.equal(ML_DSA_87.verify(null as unknown as Uint8Array, m, publicKey), false)
  assert.equal(ML_DSA_87.verifyInternal(sig, new Uint8Array(63), publicKey, true), false)
  const badHint = Uint8Array.from(sig); badHint[4627 - 1] = 76 // a running count above ω
  assert.equal(ML_DSA_87.verify(badHint, m, publicKey), false)
  assert.throws(() => ML_DSA_87.sign(m, secretKey.subarray(1)), /secretKey.*4896/)
  assert.throws(() => ML_DSA_87.sign(m, secretKey, { random: new Uint8Array(31) }), /rnd.*32/)
  assert.throws(() => ML_DSA_87.keygen(new Uint8Array(31)), /seed.*32/)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ML-DSA-87 deterministic signing repeats and hedged signing differs, both verifying. */
test('ML-DSA-87 deterministic signing repeats and hedged signing differs, both verifying', () => {
  const { publicKey, secretKey } = ML_DSA_87.keygen(), m = new TextEncoder().encode('qpu receipt')
  const a = ML_DSA_87.sign(m, secretKey, { deterministic: true }), b = ML_DSA_87.sign(m, secretKey, { deterministic: true })
  const c = ML_DSA_87.sign(m, secretKey), d = ML_DSA_87.sign(m, secretKey)
  assert.equal(hex(a), hex(b)); assert.notEqual(hex(c), hex(d))
  for (const sig of [a, c, d]) assert.equal(ML_DSA_87.verify(sig, m, publicKey), true)
})

type EdCurve = keyof typeof EDDSA

/** ISO/IEC/IEEE 29119-3 test case. Identifier: EdDSA derives every ACVP public key and validates every ACVP key as NIST judged it, for Ed25519 and Ed448. */
test('EdDSA derives every ACVP public key and validates every ACVP key as NIST judged it, for Ed25519 and Ed448', () => {
  const gen = fixture<{ curve: EdCurve; tests: { tcId: number; d: string; q: string }[] }>('EDDSA-KeyGen-1.0'), ver = fixture<{ curve: EdCurve; tests: { tcId: number; q: string; testPassed: boolean }[] }>('EDDSA-KeyVer-1.0')
  let ran = 0
  for (const g of acvpGroups(gen)) for (const t of g.tests) { assert.equal(hex(EDDSA[g.curve].getPublicKey(unhex(t.d))), t.q.toLowerCase(), `${g.curve} tcId ${t.tcId}`); ran += 1 }
  for (const g of acvpGroups(ver)) for (const t of g.tests) { assert.equal(EDDSA[g.curve].checkPublicKey(unhex(t.q)), t.testPassed, `${g.curve} tcId ${t.tcId}`); ran += 1 }
  assert.equal(ran, acvpTally(gen).tests + acvpTally(ver).tests)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: EdDSA signs every ACVP sigGen case and agrees with every ACVP sigVer verdict: pure, with a context, and pre-hashed. */
test('EdDSA signs every ACVP sigGen case and agrees with every ACVP sigVer verdict: pure, with a context, and pre-hashed', () => {
  type Case = { tcId: number; message: string; context?: string; signature: string; q?: string; testPassed?: boolean }
  const gen = fixture<{ curve: EdCurve; d: string; preHash: boolean; tests: Case[] }>('EDDSA-SigGen-1.0'), ver = fixture<{ curve: EdCurve; preHash: boolean; tests: Case[] }>('EDDSA-SigVer-1.0')
  let ran = 0, refused = 0
  for (const g of acvpGroups(gen)) for (const t of g.tests) {
    const options = { context: unhex(t.context ?? ''), preHash: g.preHash }
    assert.equal(hex(EDDSA[g.curve].sign(unhex(t.message), unhex(g.d), options)), t.signature.toLowerCase(), `${g.curve} tcId ${t.tcId}`); ran += 1
  }
  for (const g of acvpGroups(ver)) for (const t of g.tests) {
    const options = { context: unhex(t.context ?? ''), preHash: g.preHash }
    assert.equal(EDDSA[g.curve].verify(unhex(t.signature), unhex(t.message), unhex(t.q!), options), t.testPassed, `${g.curve} tcId ${t.tcId}`); ran += 1
    if (t.testPassed === false) refused += 1
  }
  assert.equal(ran, acvpTally(gen).tests + acvpTally(ver).tests)
  assert.ok(refused > 0, 'the sigVer groups include modified signatures, keys and messages')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: X-Wing gives every key pair, ciphertext and shared secret of the draft's vectors, and decapsulates each. */
test("X-Wing gives every key pair, ciphertext and shared secret of the draft's vectors, and decapsulates each", () => {
  const vectors = pinned<{ seed: string; eseed: string; sk: string; pk: string; ct: string; ss: string }[]>('xwing-test-vectors')
  for (const v of vectors) {
    const k = X_WING.keygen(unhex(v.seed)), e = X_WING.encapsulate(k.publicKey, unhex(v.eseed))
    assert.deepEqual([hex(k.secretKey), hex(k.publicKey), hex(e.cipherText), hex(e.sharedSecret), hex(X_WING.decapsulate(unhex(v.ct), unhex(v.sk)))], [v.sk, v.pk, v.ct, v.ss, v.ss])
  }
  assert.ok(vectors.length >= 3)
  assert.throws(() => X_WING.encapsulate(new Uint8Array(1215)), /publicKey.*1216/)
  assert.throws(() => X_WING.decapsulate(new Uint8Array(1119), new Uint8Array(32)), /cipherText.*1120/)
})

const big = (h: string) => BigInt(`0x${h}`)
/** ISO/IEC/IEEE 29119-3 test case. Identifier: ECDSA derives every ACVP public key and validates every ACVP key as NIST judged it, over all twelve curves. */
test('ECDSA derives every ACVP public key and validates every ACVP key as NIST judged it, over all twelve curves', () => {
  const gen = fixture<{ curve: EcdsaCurveName; tests: { tcId: number; d: string; qx: string; qy: string }[] }>('ECDSA-KeyGen-FIPS186-5'), ver = fixture<{ curve: EcdsaCurveName; tests: { tcId: number; qx: string; qy: string; testPassed: boolean }[] }>('ECDSA-KeyVer-FIPS186-5')
  let ran = 0
  for (const g of acvpGroups(gen)) for (const t of g.tests) { const Q = ECDSA[g.curve].getPublicKey(big(t.d)); assert.deepEqual([Q.x, Q.y], [big(t.qx), big(t.qy)], `${g.curve} tcId ${t.tcId}`); ran += 1 }
  for (const g of acvpGroups(ver)) for (const t of g.tests) { assert.equal(ECDSA[g.curve].checkPublicKey({ x: big(t.qx), y: big(t.qy) }), t.testPassed, `${g.curve} tcId ${t.tcId}`); ran += 1 }
  assert.equal(ran, acvpTally(gen).tests + acvpTally(ver).tests)
  for (const name of Object.keys(ECDSA) as EcdsaCurveName[]) { const { d, Q } = ECDSA[name].keygen(); assert.deepEqual(ECDSA[name].getPublicKey(d), Q, name) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ECDSA signs every ACVP sigGen case with its k, SP 800-106 randomized hashing included, and agrees with every sigVer verdict. */
test('ECDSA signs every ACVP sigGen case with its k, SP 800-106 randomized hashing included, and agrees with every sigVer verdict', () => {
  type Case = { tcId: number; message: string; k?: string; r: string; s: string; randomValue?: string; randomValueLen?: number; qx?: string; qy?: string; testPassed?: boolean }
  const gen = fixture<{ curve: EcdsaCurveName; hashAlg: EcdsaHash; d: string; tests: Case[] }>('ECDSA-SigGen-FIPS186-5'), ver = fixture<{ curve: EcdsaCurveName; hashAlg: EcdsaHash; tests: Case[] }>('ECDSA-SigVer-FIPS186-5')
  const randomized = (t: Case) => (t.randomValue ? { randomValue: unhex(t.randomValue), randomValueBits: t.randomValueLen } : {})
  let ran = 0, rv = 0, refused = 0
  for (const g of acvpGroups(gen)) for (const t of g.tests) {
    const sig = ECDSA[g.curve].sign(unhex(t.message), big(g.d), g.hashAlg, { k: big(t.k!), ...randomized(t) })
    assert.deepEqual([sig.r, sig.s], [big(t.r), big(t.s)], `${g.curve} ${g.hashAlg} tcId ${t.tcId}`); ran += 1
    if (t.randomValue) rv += 1
  }
  for (const g of acvpGroups(ver)) for (const t of g.tests) {
    assert.equal(ECDSA[g.curve].verify({ r: big(t.r), s: big(t.s) }, unhex(t.message), { x: big(t.qx!), y: big(t.qy!) }, g.hashAlg, randomized(t)), t.testPassed, `${g.curve} ${g.hashAlg} tcId ${t.tcId}`); ran += 1
    if (t.testPassed === false) refused += 1
  }
  assert.equal(ran, acvpTally(gen).tests + acvpTally(ver).tests)
  assert.ok(rv > 0 && refused > 0, 'SP 800-106 groups ran and the sigVer groups include modified cases')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: deterministic ECDSA derives every ACVP k and signs every case with it, SP 800-106 randomized hashing included, over all twelve curves. */
test('deterministic ECDSA derives every ACVP k and signs every case with it, SP 800-106 randomized hashing included, over all twelve curves', () => {
  type Case = { tcId: number; message: string; k: string; r: string; s: string; randomValue?: string; randomValueLen?: number }
  const file = fixture<{ curve: EcdsaCurveName; hashAlg: EcdsaHash; d: string; conformance?: string; tests: Case[] }>('DetECDSA-SigGen-FIPS186-5')
  let ran = 0, rv = 0
  for (const g of acvpGroups(file)) for (const t of g.tests) {
    const sig = ECDSA[g.curve].sign(unhex(t.message), big(g.d), g.hashAlg, { deterministic: true, ...(t.randomValue ? { randomValue: unhex(t.randomValue), randomValueBits: t.randomValueLen } : {}) })
    assert.deepEqual([sig.r, sig.s], [big(t.r), big(t.s)], `${g.curve} ${g.hashAlg} tcId ${t.tcId}`); ran += 1
    if (t.randomValue) rv += 1
  }
  assert.equal(ran, acvpTally(file).tests); assert.ok(rv > 0, 'the SP 800-106 groups ran')
  assert.throws(() => ECDSA['P-256'].sign(unhex('00'), 1n, 'SHA2-256', { deterministic: true, k: 1n }), /RFC 6979/)
  assert.throws(() => ECDSA['P-256'].sign(unhex('00'), 1n, 'SHAKE-128', { deterministic: true }), /SHAKE-128/)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the toolbox's ECDSA-P256 signs deterministically with s in the lower half, and verifies a signature in either half. */
test("the toolbox's ECDSA-P256 signs deterministically with s in the lower half, and verifies a signature in either half", () => {
  const seed = '5a'.repeat(48), a = dsaRound({ algorithm: 'ECDSA-P256', seed }, 'nist') as { signature: string; publicKey: string; verified: boolean }, b = dsaRound({ algorithm: 'ECDSA-P256', seed }, 'nist') as { signature: string }
  const n = ECDSA['P-256'].n, s = big(a.signature.slice(64))
  assert.deepEqual([a.signature === b.signature, a.verified, s <= n >> 1n, a.publicKey.slice(0, 2), a.publicKey.length / 2], [true, true, true, '04', 65])
  const high = a.signature.slice(0, 64) + (n - s).toString(16).padStart(64, '0')
  assert.equal((pqc({ op: 'dsa-verify', algorithm: 'ECDSA-P256', publicKey: a.publicKey, message: 'nist', signature: high }) as { verified: boolean }).verified, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: SLH-DSA verify agrees with every ACVP sigVer verdict, pure, pre-hash and internal, for all twelve sets. */
test('SLH-DSA verify agrees with every ACVP sigVer verdict, pure, pre-hash and internal, for all twelve sets', () => {
  type Case = { tcId: number; testPassed: boolean; pk: string; message: string; context?: string; hashAlg?: PreHash | 'none'; signature: string }
  const file = fixture<{ parameterSet: SlhName; signatureInterface: 'internal' | 'external'; preHash: 'pure' | 'preHash' | 'none'; tests: Case[] }>('SLH-DSA-sigVer-FIPS205')
  let ran = 0, refused = 0
  for (const g of acvpGroups(file)) for (const t of g.tests) {
    const s = SLH_DSA[g.parameterSet], sig = unhex(t.signature), m = unhex(t.message), pk = unhex(t.pk)
    const verdict = g.signatureInterface === 'internal' ? s.verifyInternal(sig, m, pk) : s.verify(sig, m, pk, { context: unhex(t.context ?? ''), ...(g.preHash === 'preHash' ? { preHash: t.hashAlg as PreHash } : {}) })
    assert.equal(verdict, t.testPassed, `${g.parameterSet} ${g.signatureInterface} ${g.preHash} tcId ${t.tcId}`); ran += 1
    if (!t.testPassed) refused += 1
  }
  assert.equal(ran, acvpTally(file).tests); assert.ok(refused > 0, 'the modified signatures were refused')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: SLH-DSA refuses a context over 255 bytes and a seed of the wrong length by name, and its verify returns false, never throws, for wrong lengths. */
test('SLH-DSA refuses a context over 255 bytes and a seed of the wrong length by name, and its verify returns false, never throws, for wrong lengths', () => {
  const s = SLH_DSA['SLH-DSA-SHA2-128f'], k = s.keygen(new Uint8Array(48).fill(1)), m = unhex('7170 75'.replace(/ /g, ''))
  assert.throws(() => s.sign(m, k.secretKey, { context: new Uint8Array(256) }), /256/)
  assert.throws(() => s.keygen(new Uint8Array(47)), /seed must be 48 bytes/)
  assert.throws(() => s.sign(m, k.secretKey, { deterministic: true, random: new Uint8Array(16) }), /PK\.seed/)
  const sig = s.sign(m, k.secretKey, { deterministic: true })
  assert.deepEqual([s.verify(sig, m, k.publicKey), s.verify(sig.subarray(1), m, k.publicKey), s.verify(sig, m, k.publicKey.subarray(1)), s.verify(sig, m, k.publicKey, { context: new Uint8Array(256) })], [true, false, false, false])
  assert.equal(sig.length, s.lengths.signature); assert.equal(s.lengths.signature, 17088)
})

/** The package imports the core still holds, each one a lead to remove: the MCP SDK, agents and zod in the server, the MCP SDK's protocol
 *  versions in the standards program, the MCP surface and the server's contract test, ESLint in the linter. A
 *  platform's own modules (node:, cloudflare:) are not packages. */
const CORE_IMPORT_BASELINE = [
  'src/quantum/uuid/programs/0/1/7/0/5/2/4/8/index.ts @modelcontextprotocol/server',
  'src/quantum/uuid/programs/2/2/3/5/f/b/e/d/index.ts @eslint/js',
  'src/quantum/uuid/programs/2/2/3/5/f/b/e/d/index.ts eslint/universal',
  'src/quantum/uuid/programs/3/8/5/9/0/2/0/f/index.ts @modelcontextprotocol/server',
  'src/quantum/uuid/programs/7/6/a/e/5/0/3/9/index.test.ts @modelcontextprotocol/server',
  'src/quantum/uuid/programs/7/6/a/e/5/0/3/9/index.test.ts zod',
  'src/quantum/uuid/programs/7/6/a/e/5/0/3/9/index.ts @modelcontextprotocol/server',
  'src/quantum/uuid/programs/7/6/a/e/5/0/3/9/index.ts agents/mcp/server',
  'src/quantum/uuid/programs/7/6/a/e/5/0/3/9/index.ts agents/x402',
  'src/quantum/uuid/programs/7/6/a/e/5/0/3/9/index.ts zod',
]
/** Every import specifier in src/quantum (test files included) that is neither relative nor a platform module, as `file specifier`. */
const coreImports = (): string[] => {
  const root = fileURLToPath(new URL('../../../../../../../../../../../../', import.meta.url)), quantum = join(root, 'src/quantum')
  const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (e.name === 'node_modules' ? [] : files(join(dir, e.name))) : e.name.endsWith('.ts') ? [join(dir, e.name)] : [])
  const spec = /^\s*(?:import|export)\s[^'"\n]*?\bfrom\s*'([^']+)'|^\s*import\s*'([^']+)'|\bimport\(\s*'([^']+)'\s*\)/gm
  return [...new Set(files(quantum).flatMap((f) => [...readFileSync(f, 'utf8').matchAll(spec)].map((m) => m[1] ?? m[2] ?? m[3]!).filter((s) => !/^(\.|node:|cloudflare:)/.test(s)).map((s) => `${relative(root, f)} ${s}`)))].sort()
}

/** ISO/IEC/IEEE 29119-3 test case. Identifier: no core file imports a package outside the baseline, and the baseline only shrinks. */
test('no core file imports a package outside the baseline, and the baseline only shrinks', () => {
  const found = coreImports()
  assert.deepEqual(found.filter((x) => !CORE_IMPORT_BASELINE.includes(x)), [], 'a package import the baseline does not hold')
  assert.deepEqual(CORE_IMPORT_BASELINE.filter((x) => !found.includes(x)), [], 'a removed import is struck from the baseline')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: no @noble import remains in the core, and neither package.json names a cryptography package. */
test('no @noble import remains in the core, and neither package.json names a cryptography package', () => {
  assert.deepEqual(coreImports().filter((x) => x.includes('@noble/')), [])
  for (const file of ['package.json', 'src/quantum/package.json']) {
    const pkg = JSON.parse(readFileSync(new URL(`../../../../../../../../../../../../${file}`, import.meta.url), 'utf8')) as { dependencies?: Record<string, string>; devDependencies?: Record<string, string> }
    assert.deepEqual(Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }).filter((d) => /^@noble\/|crypto|curve|sodium|tweetnacl|elliptic/.test(d)), [], file)
  }
})
