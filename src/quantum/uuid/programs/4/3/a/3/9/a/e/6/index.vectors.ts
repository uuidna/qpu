// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// The crypto toolbox's products as slim adapters: each ACVP case of ML-KEM, ML-DSA, SLH-DSA, EdDSA, ECDSA and deterministic ECDSA, and the
// X-Wing draft's vectors, handed to the native scheme that answers it, each with the refusals its own inputs imply. The products lane
// (3/2/7/5/4/2/0/1/index.vectors.ts) runs every variant through these, online (npm run test:vectors); SLH-DSA keygen and signing through
// the same ports in the slh lane (index.slh.ts).
import assert from 'node:assert/strict'
import { X448_BASE, hex, unhex, x25519, x25519KeyVer, x448, x448KeyVer, type AcvpPort, type PinPort } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { ECDSA, EDDSA, ML_DSA, ML_KEM, SLH_DSA, X_WING, type EcdsaCurveName, type EcdsaHash, type PreHash, type SlhName } from './index.ts'

const big = (h: string) => BigInt(`0x${h}`)
const kemJoin = (a: Uint8Array, b: Uint8Array) => { const out = new Uint8Array(a.length + b.length); out.set(a); out.set(b, a.length); return out }
const preHashed = (g: { preHash?: string }, t: { hashAlg?: string }) => (g.preHash === 'preHash' ? { preHash: t.hashAlg as PreHash } : {})

type KemSet = keyof typeof ML_KEM
type KemCase = { testPassed?: boolean; d?: string; z?: string; ek?: string; dk?: string; c?: string; k?: string; m?: string }
type DsaGroup = { parameterSet: keyof typeof ML_DSA; signatureInterface: 'external' | 'internal'; preHash: 'pure' | 'preHash' | 'none'; externalMu: boolean; deterministic?: boolean }
type DsaCase = { testPassed?: boolean; seed?: string; message?: string; mu?: string; pk?: string; sk?: string; context?: string; hashAlg?: string; rnd?: string; signature: string }
type EdGroup = { curve: keyof typeof EDDSA; d?: string; preHash?: boolean }
type EdCase = { d?: string; q?: string; message?: string; context?: string; signature?: string; testPassed?: boolean }
type EcGroup = { curve: EcdsaCurveName; hashAlg: EcdsaHash; d?: string }
type EcCase = { d?: string; qx?: string; qy?: string; message?: string; k?: string; r?: string; s?: string; randomValue?: string; randomValueLen?: number; testPassed?: boolean }
type SlhGroup = { parameterSet: SlhName; signatureInterface: 'internal' | 'external'; preHash: 'pure' | 'preHash' | 'none' }
type SlhCase = { testPassed?: boolean; pk: string; sk?: string; skSeed?: string; skPrf?: string; pkSeed?: string; message: string; context?: string; hashAlg?: string; additionalRandomness?: string; signature: string }
type SlhSigGroup = SlhGroup & { deterministic?: boolean }
/** The groups whose curve has had its own keygen checked: once a group, so on every curve the file names. */
const keygenChecked = new WeakSet<EcGroup>()
const X25519_BASE = (() => { const u = new Uint8Array(32); u[0] = 9; return u })()
type XwingCase = { pk?: string; dk?: string; ct?: string; ss?: string; seed?: string; eseed?: string; reason?: string }
type XecdhCase = { privateKey?: string; publicKey?: string; privateServer?: string; publicServer?: string; privateIut?: string; publicIut?: string; z?: string; testPassed?: boolean }
const randomized = (t: EcCase) => (t.randomValue ? { randomValue: unhex(t.randomValue), randomValueBits: t.randomValueLen } : {})

/** Each ACVP product's modes, by algorithm and mode as the file names them, each handed one case and its group. */
export const CRYPTO_PORTS = {
  'ML-KEM keyGen': (g: { parameterSet: KemSet }, t: KemCase) => {
    const pair = ML_KEM[g.parameterSet].keygen(kemJoin(unhex(t.d!), unhex(t.z!)))
    assert.deepEqual([hex(pair.publicKey), hex(pair.secretKey)], [t.ek!.toLowerCase(), t.dk!.toLowerCase()])
  },
  'ML-KEM encapDecap': (g: { parameterSet: KemSet; function: string }, t: KemCase) => {
    const s = ML_KEM[g.parameterSet]
    if (g.function === 'encapsulation') { const out = s.encapsulate(unhex(t.ek!), unhex(t.m!)); assert.deepEqual([hex(out.cipherText), hex(out.sharedSecret)], [t.c!.toLowerCase(), t.k!.toLowerCase()]) }
    else if (g.function === 'decapsulation') assert.equal(hex(s.decapsulate(unhex(t.c!), unhex(t.dk!))), t.k!.toLowerCase())
    else if (g.function === 'encapsulationKeyCheck') assert.equal(s.checkPublicKey(unhex(t.ek!)), t.testPassed)
    else if (g.function === 'decapsulationKeyCheck') assert.equal(s.checkSecretKey(unhex(t.dk!)), t.testPassed)
    else assert.fail(g.function)
  },
  'ML-DSA keyGen': (g: DsaGroup, t: DsaCase) => {
    const pair = ML_DSA[g.parameterSet].keygen(unhex(t.seed!))
    assert.deepEqual([hex(pair.publicKey), hex(pair.secretKey)], [t.pk!.toLowerCase(), t.sk!.toLowerCase()])
  },
  'ML-DSA sigGen': (g: DsaGroup, t: DsaCase) => {
    const s = ML_DSA[g.parameterSet], sk = unhex(t.sk!), rnd = g.deterministic ? new Uint8Array(32) : unhex(t.rnd!)
    const sig = g.signatureInterface === 'internal'
      ? (g.externalMu ? s.signInternal(unhex(t.mu!), sk, rnd, true) : s.signInternal(unhex(t.message!), sk, rnd))
      : s.sign(unhex(t.message!), sk, { context: unhex(t.context ?? ''), random: rnd, ...preHashed(g, t) })
    assert.equal(hex(sig), t.signature.toLowerCase())
  },
  'ML-DSA sigVer': (g: DsaGroup, t: DsaCase) => {
    const s = ML_DSA[g.parameterSet], pk = unhex(t.pk!), sig = unhex(t.signature)
    const ok = g.signatureInterface === 'internal'
      ? (g.externalMu ? s.verifyInternal(sig, unhex(t.mu!), pk, true) : s.verifyInternal(sig, unhex(t.message!), pk))
      : s.verify(sig, unhex(t.message!), pk, { context: unhex(t.context ?? ''), ...preHashed(g, t) })
    assert.equal(ok, t.testPassed)
  },
  'SLH-DSA keyGen': (g: SlhGroup, t: SlhCase) => {
    const pair = SLH_DSA[g.parameterSet].keygen(unhex(`${t.skSeed}${t.skPrf}${t.pkSeed}`))
    assert.deepEqual([hex(pair.secretKey), hex(pair.publicKey)], [t.sk!.toLowerCase(), t.pk.toLowerCase()])
  },
  'SLH-DSA sigGen': (g: SlhSigGroup, t: SlhCase) => {
    const s = SLH_DSA[g.parameterSet], m = unhex(t.message), sk = unhex(t.sk!), addrnd = g.deterministic ? undefined : unhex(t.additionalRandomness!)
    const sig = g.signatureInterface === 'internal' ? s.signInternal(m, sk, addrnd)
      : s.sign(m, sk, { context: unhex(t.context ?? ''), ...(g.deterministic ? { deterministic: true } : { random: addrnd }), ...preHashed(g, t) })
    assert.equal(hex(sig), t.signature.toLowerCase())
  },
  'SLH-DSA sigVer': (g: SlhGroup, t: SlhCase) => {
    const s = SLH_DSA[g.parameterSet], sig = unhex(t.signature), m = unhex(t.message), pk = unhex(t.pk)
    assert.equal(g.signatureInterface === 'internal' ? s.verifyInternal(sig, m, pk) : s.verify(sig, m, pk, { context: unhex(t.context ?? ''), ...preHashed(g, t) }), t.testPassed)
  },
  'EDDSA keyGen': (g: EdGroup, t: EdCase) => assert.equal(hex(EDDSA[g.curve].getPublicKey(unhex(t.d!))), t.q!.toLowerCase()),
  'EDDSA keyVer': (g: EdGroup, t: EdCase) => assert.equal(EDDSA[g.curve].checkPublicKey(unhex(t.q!)), t.testPassed),
  'EDDSA sigGen': (g: EdGroup, t: EdCase) =>
    assert.equal(hex(EDDSA[g.curve].sign(unhex(t.message!), unhex(g.d!), { context: unhex(t.context ?? ''), preHash: g.preHash })), t.signature!.toLowerCase()),
  'EDDSA sigVer': (g: EdGroup, t: EdCase) =>
    assert.equal(EDDSA[g.curve].verify(unhex(t.signature!), unhex(t.message!), unhex(t.q!), { context: unhex(t.context ?? ''), preHash: g.preHash }), t.testPassed),
  'ECDSA keyGen': (g: EcGroup, t: EcCase) => {
    const curve = ECDSA[g.curve], Q = curve.getPublicKey(big(t.d!))
    assert.deepEqual([Q.x, Q.y], [big(t.qx!), big(t.qy!)])
    if (!keygenChecked.has(g)) { const pair = curve.keygen(); assert.deepEqual(curve.getPublicKey(pair.d), pair.Q); keygenChecked.add(g) }
  },
  'ECDSA keyVer': (g: EcGroup, t: EcCase) => assert.equal(ECDSA[g.curve].checkPublicKey({ x: big(t.qx!), y: big(t.qy!) }), t.testPassed),
  'ECDSA sigGen': (g: EcGroup, t: EcCase) => {
    const sig = ECDSA[g.curve].sign(unhex(t.message!), big(g.d!), g.hashAlg, { k: big(t.k!), ...randomized(t) })
    assert.deepEqual([sig.r, sig.s], [big(t.r!), big(t.s!)])
  },
  'ECDSA sigVer': (g: EcGroup, t: EcCase) =>
    assert.equal(ECDSA[g.curve].verify({ r: big(t.r!), s: big(t.s!) }, unhex(t.message!), { x: big(t.qx!), y: big(t.qy!) }, g.hashAlg, randomized(t)), t.testPassed),
  'DetECDSA sigGen': (g: EcGroup, t: EcCase) => {
    const curve = ECDSA[g.curve], m = unhex(t.message!), d = big(g.d!), sig = curve.sign(m, d, g.hashAlg, { deterministic: true, ...randomized(t) })
    assert.deepEqual([sig.r, sig.s], [big(t.r!), big(t.s!)])
    // RFC 6979 derives k itself: the case's own k given beside it is refused, and so is an extendable-output function in place of its hash
    assert.throws(() => curve.sign(m, d, g.hashAlg, { deterministic: true, k: big(t.k!) }), /RFC 6979/)
    assert.throws(() => curve.sign(m, d, 'SHAKE-128', { deterministic: true }), /SHAKE-128/)
  },
  'X-WING keyGen': (_g: unknown, t: XwingCase) => {
    const pair = X_WING.keygen(unhex(t.seed!))
    assert.deepEqual([hex(pair.publicKey), hex(pair.secretKey)], [t.pk!.toLowerCase(), t.dk!.toLowerCase()])
  },
  'X-WING encapDecap': (g: { function: string }, t: XwingCase & { testPassed?: boolean }) => {
    if (g.function === 'encapsulation') {
      const pk = unhex(t.pk!), dk = unhex(t.dk!), ct = unhex(t.ct!), eseed = unhex(t.eseed!), out = X_WING.encapsulate(pk, eseed)
      assert.deepEqual([hex(X_WING.keygen(dk).publicKey), hex(X_WING.decapsulate(ct, dk))], [t.pk!.toLowerCase(), t.ss!.toLowerCase()])
      if (eseed.subarray(0, 32).some((b) => b !== 0)) assert.deepEqual([hex(out.cipherText), hex(out.sharedSecret)], [t.ct!.toLowerCase(), t.ss!.toLowerCase()])
      else assert.equal(hex(out.cipherText.subarray(1088)), t.ct!.toLowerCase().slice(2176))
    } else if (g.function === 'decapsulation') {
      const ct = unhex(t.ct!), dk = unhex(t.dk!), got = hex(X_WING.decapsulate(ct, dk)), want = t.ss!.toLowerCase()
      if (t.reason === 'valid decapsulation' || t.testPassed === true) assert.equal(got, want)
      else {
        assert.notEqual(got, want)
        const repaired = Uint8Array.from(ct)
        repaired[t.reason === 'modified ctM' ? 0 : 1088]! ^= 1
        assert.equal(hex(X_WING.decapsulate(repaired, dk)), want)
      }
    } else assert.fail(g.function)
  },
  'XECDH keyGen': (g: { curve: 'Curve25519' | 'Curve448' }, t: XecdhCase) => {
    const pub = g.curve === 'Curve25519' ? x25519(unhex(t.privateKey!), X25519_BASE) : x448(unhex(t.privateKey!), X448_BASE)
    assert.equal(hex(pub), t.publicKey!.toLowerCase())
  },
  'XECDH keyVer': (g: { curve: 'Curve25519' | 'Curve448' }, t: XecdhCase) => {
    const ok = g.curve === 'Curve25519' ? x25519KeyVer(unhex(t.publicKey!)) : x448KeyVer(unhex(t.publicKey!))
    assert.equal(ok, t.testPassed)
  },
  'XECDH SSC': (g: { curve: 'Curve25519' | 'Curve448' }, t: XecdhCase) => {
    const fn = g.curve === 'Curve25519' ? x25519 : x448
    const z1 = fn(unhex(t.privateIut!), unhex(t.publicServer!))
    const z2 = fn(unhex(t.privateServer!), unhex(t.publicIut!))
    assert.deepEqual([hex(z1), hex(z2)], [t.z!.toLowerCase(), t.z!.toLowerCase()])
  },
} satisfies Readonly<Record<string, AcvpPort>>

/** The X-Wing draft's vectors: every key pair, ciphertext and shared secret given, each decapsulated, and each public key and ciphertext
 *  one byte short refused by name and length. */
export const CRYPTO_PIN_PORTS = {
  'xwing-test-vectors': (bytes: Uint8Array) => {
    const vectors = JSON.parse(new TextDecoder().decode(bytes)) as { seed: string; eseed: string; sk: string; pk: string; ct: string; ss: string }[]
    assert.ok(vectors.length >= 3)
    for (const v of vectors) {
      const k = X_WING.keygen(unhex(v.seed)), e = X_WING.encapsulate(k.publicKey, unhex(v.eseed))
      assert.deepEqual([hex(k.secretKey), hex(k.publicKey), hex(e.cipherText), hex(e.sharedSecret), hex(X_WING.decapsulate(unhex(v.ct), unhex(v.sk)))], [v.sk, v.pk, v.ct, v.ss, v.ss])
      assert.throws(() => X_WING.encapsulate(k.publicKey.subarray(1)), new RegExp(`publicKey.*${k.publicKey.length}`))
      assert.throws(() => X_WING.decapsulate(e.cipherText.subarray(1), k.secretKey), new RegExp(`cipherText.*${e.cipherText.length}`))
    }
  },
} satisfies Readonly<Record<string, PinPort>>
