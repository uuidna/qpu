// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// LMS (NIST SP 800-208) as a slim adapter: each case of NIST's ACVP LMS files handed to the product that answers it. The products lane
// (3/2/7/5/4/2/0/1/index.vectors.ts) runs every variant through these, online (npm run test:vectors).
import assert from 'node:assert/strict'
import { LMOTS_TYPES, LMS_TYPES, lmsPublicKey, lmsSign, lmsVerify } from './index.ts'
import { hex, unhex, type AcvpPort } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'

const codeOf = (table: Readonly<Record<number, { name: string }>>, name: string): number => {
  const hit = Object.entries(table).find(([, t]) => t.name === name); assert.ok(hit, name); return Number(hit[0])
}
type LmsGroup = { lmsMode: string; lmOtsMode: string; publicKey?: string }
type LmsCase = { testPassed?: boolean; seed?: string; i?: string; publicKey?: string; message?: string; signature?: string }
const types = (g: LmsGroup) => ({ lmsType: codeOf(LMS_TYPES, g.lmsMode), otsType: codeOf(LMOTS_TYPES, g.lmOtsMode) })
/** A fresh key of a group's types, made once per group: sigGen's signatures are checked by verifying NIST's and signing anew at the same q. */
const fresh = new WeakMap<LmsGroup, { key: Parameters<typeof lmsSign>[0]; pk: Uint8Array }>()
const freshKey = (g: LmsGroup) => {
  const made = fresh.get(g); if (made) return made
  const t = types(g), key = { ...t, I: new Uint8Array(16).fill(g.lmsMode.length), seed: new Uint8Array(LMS_TYPES[t.lmsType]!.m).fill(7) }
  return fresh.set(g, { key, pk: lmsPublicKey(key) }).get(g)!
}

/** Each ACVP product's modes, by algorithm and mode as the file names them, each handed one case and its group. */
export const LMS_PORTS = {
  'LMS keyGen': (g: LmsGroup, t: LmsCase) => assert.equal(hex(lmsPublicKey({ ...types(g), I: unhex(t.i!), seed: unhex(t.seed!) })), t.publicKey!.toLowerCase()),
  'LMS sigGen': (g: LmsGroup, t: LmsCase) => {
    const message = unhex(t.message!), reference = unhex(t.signature!), { key, pk } = freshKey(g)
    assert.equal(lmsVerify(unhex(g.publicKey!), message, reference), true)
    const q = ((reference[0]! << 24) | (reference[1]! << 16) | (reference[2]! << 8) | reference[3]!) >>> 0, ours = lmsSign(key, q, message).signature
    assert.deepEqual([ours.length, hex(ours.subarray(0, 4)), lmsVerify(pk, message, ours)], [reference.length, hex(reference.subarray(0, 4)), true])
  },
  'LMS sigVer': (g: LmsGroup, t: LmsCase) => {
    const pk = unhex(g.publicKey!), message = unhex(t.message!), signature = unhex(t.signature!)
    assert.deepEqual([lmsVerify(pk, message, signature), lmsVerify(pk, message, signature.subarray(0, signature.length - 1))], [t.testPassed, false])
  },
} satisfies Readonly<Record<string, AcvpPort>>
