// The verified quantum clock, ISO/IEC 18014-1 and -3: each NIST Randomness Beacon 2.0 pulse, its signature verified under NIST's
// certificate (ISO/IEC 14888-2), that certificate's path to the root the registry pins (ISO/IEC 9594-8), its output recomputed, and the
// pulses linked by their outputs; every digest by the seal. Its meaning is the kernel's: Iso.not_before, a receipt carrying a pulse's output
// cannot precede its instant; textbook_chain_links_by_output for the links.
import { hex, sha512, utf8 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { rsaVerifies } from '../../../../../../../../4/5/1/0/7/2/e/6/index.ts'
import { pathValid } from '../../../../../../../../a/1/4/a/4/e/6/1/index.ts'

const bytesOf = (h: string) => Uint8Array.from((h.match(/../g) ?? []).map((x) => parseInt(x, 16)))
const joined = (...parts: Uint8Array[]) => { const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let at = 0; for (const p of parts) { out.set(p, at); at += p.length } return out }
type BeaconPulse = { uri: string; version: string; cipherSuite: number; period: number; certificateId: string; chainIndex: number; pulseIndex: number; timeStamp: string; localRandomValue: string; external: { sourceId: string; statusCode: number; value: string }; listValues: { type: string; value: string }[]; precommitmentValue: string; statusCode: number; signatureValue: string; outputValue: string }
/** The bytes NIST signs (Beacon 2.0): each string and byte field after its 4-byte big-endian length, each count in 4 or 8 bytes. */
const pulseSigned = (p: BeaconPulse) => {
  const u = (v: number, n: number) => { const b = new Uint8Array(n); let x = BigInt(v); for (let i = n - 1; i >= 0; i--) { b[i] = Number(x & 0xffn); x >>= 8n } return b }
  const field = (b: Uint8Array) => joined(u(b.length, 4), b), text = (s: string) => field(utf8(s)), raw = (h: string) => field(bytesOf(h))
  return joined(text(p.uri), text(p.version), u(p.cipherSuite, 4), u(p.period, 4), raw(p.certificateId), u(p.chainIndex, 8), u(p.pulseIndex, 8), text(p.timeStamp), raw(p.localRandomValue),
    raw(p.external.sourceId), u(p.external.statusCode, 4), raw(p.external.value), ...p.listValues.map((l) => raw(l.value)), raw(p.precommitmentValue), u(p.statusCode, 4))
}
type Chain = { leaf: string; intermediate: string; root: string; rootSha256: string }
/** One pulse of the quantum clock verified: the certificate path valid at its instant, the leaf the certificate the pulse names, the pulse's
 *  signature under the leaf, and its output the SHA-512 of the signed bytes and the signature. It holds only when each does. */
export const quantumClock = (pulseText: string, chain: Chain) => {
  const p = (JSON.parse(pulseText) as { pulse: BeaconPulse }).pulse, at = Date.parse(p.timeStamp), path = pathValid(chain, at), signed = pulseSigned(p), signature = bytesOf(p.signatureValue)
  const checks = {
    ...path.checks,
    named: hex(sha512(path.leaf.der)) === p.certificateId.toLowerCase(),
    signature: rsaVerifies(path.leaf.key, signature, 'sha512', signed),
    output: hex(sha512(joined(signed, signature))) === p.outputValue.toLowerCase(),
  }
  return { authority: 'nist-beacon', uri: p.uri, chainIndex: p.chainIndex, pulseIndex: p.pulseIndex, instant: p.timeStamp, outputValue: p.outputValue, previous: p.listValues.find((l) => l.type === 'previous')?.value ?? null, checks, holds: Object.values(checks).every(Boolean) }
}
/** The quantum clock the registry holds, each pulse verified once and each linked to the one before it by its output: the time-stamp every
 *  receipt and every clay case carries, the last pulse's output its token and its instant the one they cannot precede. */
export const VERIFIED_CLOCK = (() => {
  const v = TABLES.RECEIPT_VERIFICATION as { nist: readonly { url: string; text: string }[]; nistChain: Chain }
  const pulses = v.nist.map((n) => quantumClock(n.text, v.nistChain))
  const linked = pulses.every((c, i) => i === pulses.length - 1 || (c.previous === pulses[i + 1]!.outputValue && c.pulseIndex === pulses[i + 1]!.pulseIndex + 1))
  return { authority: 'nist-beacon', instant: pulses[0]?.instant ?? null, outputValue: pulses[0]?.outputValue ?? null, uri: v.nist[0]?.url ?? null, linked, pulses: pulses.map((c) => ({ pulseIndex: c.pulseIndex, instant: c.instant, checks: c.checks, holds: c.holds })), holds: pulses.length > 0 && linked && pulses.every((c) => c.holds), theorems: ['Iso.not_before', 'textbook_chain_links_by_output', 'Iso.validity_meet', 'Iso.rsa_verifies'] }
})()
export type BeaconVerificationSource = {
  holds?: boolean
  linked?: boolean
  outputValue?: string | null
  pulses?: readonly { pulseIndex?: number; instant?: string; holds?: boolean; checks?: { signature?: boolean; output?: boolean } }[]
}
export const verifyConsecutiveBeacons = (clockSrc: BeaconVerificationSource = VERIFIED_CLOCK) => {
  const pulses = clockSrc.pulses ?? []
  const nextPulse = pulses[0]
  const prevPulse = pulses[1]
  const consecutiveIndexStep = Boolean(
    nextPulse && prevPulse && typeof nextPulse.pulseIndex === 'number' && typeof prevPulse.pulseIndex === 'number' && nextPulse.pulseIndex - prevPulse.pulseIndex === 1,
  )
  const periodMs = nextPulse?.instant && prevPulse?.instant ? Date.parse(nextPulse.instant) - Date.parse(prevPulse.instant) : null
  const consecutivePeriod60s = Boolean(periodMs === 60_000)
  const pulsesValid = Boolean(
    nextPulse?.holds === true && prevPulse?.holds === true &&
    nextPulse?.checks?.signature === true && prevPulse?.checks?.signature === true &&
    nextPulse?.checks?.output === true && prevPulse?.checks?.output === true,
  )
  const outputValue = typeof clockSrc.outputValue === 'string' ? clockSrc.outputValue : ''
  const outputValid = /^[0-9a-fA-F]{128}$/.test(outputValue)
  const consecutiveBeaconsBound = Boolean(consecutiveIndexStep && consecutivePeriod60s && pulsesValid)
  const beaconVerified = Boolean(clockSrc.holds === true && clockSrc.linked === true && consecutiveBeaconsBound && outputValid)
  return { pulses, nextPulse, prevPulse, consecutiveIndexStep, periodMs, consecutivePeriod60s, pulsesValid, consecutiveBeaconsBound, outputValue, outputValid, beaconVerified }
}
