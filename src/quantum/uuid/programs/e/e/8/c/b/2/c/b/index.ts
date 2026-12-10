// The verified quantum clock, ISO/IEC 18014-1 and -3: each NIST Randomness Beacon 2.0 pulse, its signature verified under NIST's
// certificate (ISO/IEC 14888-2), that certificate's path to the root the registry pins (ISO/IEC 9594-8), its output recomputed, and the
// pulses linked by their outputs; every digest by the seal. Its meaning is the kernel's: Iso.not_before, a receipt carrying a pulse's output
// cannot precede its instant; textbook_chain_links_by_output for the links.
import { hex, sha512 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { rsaVerifies } from '../../../../../../../../4/5/1/0/7/2/e/6/index.ts'
import { pathValid } from '../../../../../../../../a/1/4/a/4/e/6/1/index.ts'
import { ISO } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'

const bytesOf = (h: string) => Uint8Array.from((h.match(/../g) ?? []).map((x) => parseInt(x, 16)))
const joined = (...parts: Uint8Array[]) => { const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let at = 0; for (const p of parts) { out.set(p, at); at += p.length } return out }
type BeaconPulse = { uri: string; version: string; cipherSuite: number; period: number; certificateId: string; chainIndex: number; pulseIndex: number; timeStamp: string; localRandomValue: string; external: { sourceId: string; statusCode: number; value: string }; listValues: { type: string; value: string }[]; precommitmentValue: string; statusCode: number; signatureValue: string; outputValue: string }
/** The bytes NIST signs (Beacon 2.0): each string and byte field after its 4-byte big-endian length, each count in 4 or 8 bytes. */
const pulseSigned = (p: BeaconPulse) => {
  const u = (v: number, n: number) => { const b = new Uint8Array(n); let x = BigInt(v); for (let i = n - 1; i >= 0; i--) { b[i] = Number(x & 0xffn); x >>= 8n } return b }
  const field = (b: Uint8Array) => joined(u(b.length, 4), b), text = (s: string) => field(new TextEncoder().encode(s)), raw = (h: string) => field(bytesOf(h))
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
/** The time-stamp an answer carries, ISO/IEC 18014-1: the verified clock's authority, its newest pulse's output as the token and that
 *  pulse's instant as the time the answer cannot precede (Iso.not_before), with the pulse's address, the count of pulses linked by their
 *  outputs and the theorems that give the stamp its meaning; null while the clock does not hold, so no answer carries a time that was not
 *  verified under NIST's certificate. */
export const CLOCK_STAMP = VERIFIED_CLOCK.holds ? { authority: VERIFIED_CLOCK.authority, token: VERIFIED_CLOCK.outputValue, notBefore: VERIFIED_CLOCK.instant, uri: VERIFIED_CLOCK.uri, pulses: VERIFIED_CLOCK.pulses.length, linked: VERIFIED_CLOCK.linked, verified: VERIFIED_CLOCK.holds, standard: ISO.iso18014_1, theorems: VERIFIED_CLOCK.theorems } : null

/** The incomplete gamma function Q(a, x) = 1 − P(a, x) of NIST SP 800-22 Rev. 1a '5.5.3 (igamc), for a a multiple of ½ as every test here
 *  asks: Γ(a) exact from (n − 1)! or (2n)!√π / (4ⁿ n!), P by its series below a + 1 and Q by its continued fraction above. */
const lnGammaHalf = (a: number) => { let s = Number.isInteger(a) ? 0 : 0.5 * Math.log(Math.PI); for (let k = Number.isInteger(a) ? 1 : 0.5; k < a; k++) s += Math.log(k); return s }
const igamc = (a: number, x: number): number => {
  if (x <= 0) return 1
  const front = Math.exp(-x + a * Math.log(x) - lnGammaHalf(a))
  if (x < a + 1) { let term = 1 / a, sum = term; for (let n = 1; n < 10_000 && Math.abs(term) > Math.abs(sum) * 1e-16; n++) { term *= x / (a + n); sum += term } return Math.max(0, 1 - front * sum) }
  let b = x + 1 - a, c = 1 / Number.MIN_VALUE, d = 1 / b, h = d
  for (let i = 1; i < 10_000; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < Number.MIN_VALUE) d = Number.MIN_VALUE; c = b + an / c; if (Math.abs(c) < Number.MIN_VALUE) c = Number.MIN_VALUE; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-16) break }
  return front * h
}
/** erfc and the standard normal Φ of '5.5.3, through igamc: erfc(x) = Q(½, x²) for x ≥ 0 and 2 − erfc(−x) below. */
export const erfc = (x: number): number => (x >= 0 ? igamc(0.5, x * x) : 2 - igamc(0.5, x * x))
const phi = (z: number) => 0.5 * erfc(-z / Math.SQRT2)
/** The longest run of ones in a block, '2.4: M, K and N by the length of the sequence, the classes of ν and their probabilities π from '3.4. */
const LONGEST_RUN = [
  { min: 128, M: 8, K: 3, N: 16, low: 1, pi: [0.2148, 0.3672, 0.2305, 0.1875] },
  { min: 6272, M: 128, K: 5, N: 49, low: 4, pi: [0.1174, 0.2430, 0.2493, 0.1752, 0.1027, 0.1124] },
  { min: 750_000, M: 10_000, K: 6, N: 75, low: 10, pi: [0.0882, 0.2092, 0.2483, 0.1933, 0.1208, 0.0675, 0.0727] },
] as const
/** Five tests of NIST SP 800-22 Rev. 1a over a sequence of bits (a string of 0 and 1): the frequency (monobit) test '2.1, the frequency test
 *  within a block '2.2 (M given, else the least M ≥ 20 with M > n/100, so N < 100 by '2.2.7), the runs test '2.3, the longest run of ones in
 *  a block '2.4 and the cumulative sums test '2.13 forward and backward. Each P-value is judged at the 1% level of '2.x.5: random when it is
 *  at least 0.01. A test the sequence is too short for ('2.x.7) is answered null. */
export const sp800_22 = (bits: string, o: { blockM?: number } = {}) => {
  const n = bits.length, x = [...bits].map((b) => (b === '1' ? 1 : -1)), ones = x.filter((v) => v === 1).length
  const judged = <E extends Record<string, number>>(p: number | null, extra: E) => (p === null ? null : { pValue: p, random: p >= 0.01, ...extra })
  const sum = x.reduce((s, v) => s + v, 0), sObs = Math.abs(sum) / Math.sqrt(n)
  const frequency = judged(n >= 100 || o.blockM !== undefined ? erfc(sObs / Math.SQRT2) : null, { S: sum, sObs })
  const M = o.blockM ?? Math.max(20, Math.floor(n / 100) + 1), N = Math.floor(n / M)
  let chi = 0; for (let i = 0; i < N; i++) { let k = 0; for (let j = 0; j < M; j++) k += bits[i * M + j] === '1' ? 1 : 0; chi += (k / M - 0.5) ** 2 } chi *= 4 * M
  const blockFrequency = judged(N > 0 && (n >= 100 || o.blockM !== undefined) ? igamc(N / 2, chi / 2) : null, { M, N, chi2: chi })
  const pi = ones / n; let V = 1; for (let k = 0; k + 1 < n; k++) if (bits[k] !== bits[k + 1]) V++
  const runs = judged(n >= 100 || o.blockM !== undefined ? (Math.abs(pi - 0.5) >= 2 / Math.sqrt(n) ? 0 : erfc(Math.abs(V - 2 * n * pi * (1 - pi)) / (2 * Math.sqrt(2 * n) * pi * (1 - pi)))) : null, { pi, V })
  const lr = [...LONGEST_RUN].reverse().find((r) => n >= r.min)
  let longestRun: { pValue: number; random: boolean; M: number; K: number; N: number; chi2: number } | null = null
  if (lr) {
    const nu = new Array<number>(lr.K + 1).fill(0), blocks = Math.floor(n / lr.M)
    for (let b = 0; b < blocks; b++) { let run = 0, best = 0; for (let j = 0; j < lr.M; j++) { run = bits[b * lr.M + j] === '1' ? run + 1 : 0; best = Math.max(best, run) } nu[Math.min(lr.K, Math.max(0, best - lr.low))]!++ }
    const chi2 = nu.reduce((s, v, i) => s + (v - blocks * lr.pi[i]!) ** 2 / (blocks * lr.pi[i]!), 0)
    longestRun = judged(igamc(lr.K / 2, chi2 / 2), { M: lr.M, K: lr.K, N: blocks, chi2 })
  }
  const cusum = (backward: boolean) => {
    let s = 0, z = 0; for (let k = 0; k < n; k++) { s += x[backward ? n - 1 - k : k]!; z = Math.max(z, Math.abs(s)) }
    const r = Math.sqrt(n); let a = 0, b = 0
    // the limits of the sums truncated toward zero: the P-values §2.13.4 and §2.13.8 print (0.4116588 for 1011010111) are the truncated ones
    for (let k = Math.trunc((-n / z + 1) / 4); k <= Math.trunc((n / z - 1) / 4); k++) a += phi(((4 * k + 1) * z) / r) - phi(((4 * k - 1) * z) / r)
    for (let k = Math.trunc((-n / z - 3) / 4); k <= Math.trunc((n / z - 1) / 4); k++) b += phi(((4 * k + 3) * z) / r) - phi(((4 * k + 1) * z) / r)
    return judged(n >= 100 || o.blockM !== undefined ? 1 - a + b : null, { z, zNormal: z / r })
  }
  const tests = { frequency, blockFrequency, runs, longestRun, cusumForward: cusum(false), cusumBackward: cusum(true) }
  const ran = Object.values(tests).filter((t) => t !== null)
  return { standard: 'NIST SP 800-22 Rev. 1a' as const, n, ones, alpha: 0.01, tests, ran: ran.length, random: ran.length > 0 && ran.every((t) => t!.random) }
}
/** The bits of a hex string, four a digit. */
const bitsOfHex = (h: string) => [...h.toLowerCase()].map((c) => parseInt(c, 16).toString(2).padStart(4, '0')).join('')

/** How random the beacon is, as far as NIST SP 800-22 Rev. 1a can say: each pulse verified as the clock verifies it (quantumClock) and the
 *  pulses linked by their outputs; the outputs of the pulses that hold, oldest first, joined into one sequence of bits and the five tests run
 *  over it, and again over their local random values. A test can only reject randomness, never prove it (proves: non-rejection), and every
 *  value tested is a SHA-512 output (hashed), which passes whatever the source behind it. */
export const beaconRandomness = (pulseTexts: readonly string[]) => {
  const v = TABLES.RECEIPT_VERIFICATION as { nistChain: Chain }
  const read = pulseTexts.map((t) => ({ clock: quantumClock(t, v.nistChain), local: String((JSON.parse(t) as { pulse: { localRandomValue?: string } }).pulse.localRandomValue ?? '') }))
  const pulses = [...read].sort((a, b) => b.clock.pulseIndex - a.clock.pulseIndex)
  const linked = pulses.every((c, i) => i === pulses.length - 1 || (c.clock.previous === pulses[i + 1]!.clock.outputValue && c.clock.pulseIndex === pulses[i + 1]!.clock.pulseIndex + 1))
  const held = pulses.filter((c) => c.clock.holds).reverse()
  const failed = pulses.filter((c) => !c.clock.holds).map((c) => ({ pulseIndex: c.clock.pulseIndex, failing: Object.entries(c.clock.checks).filter(([, ok]) => !ok).map(([k]) => k) }))
  return {
    authority: 'nist-beacon' as const, pulses: pulses.length, verified: held.length, linked, failed,
    from: held[0]?.clock.pulseIndex ?? null, to: held.at(-1)?.clock.pulseIndex ?? null, fromInstant: held[0]?.clock.instant ?? null, toInstant: held.at(-1)?.clock.instant ?? null,
    output: sp800_22(held.map((c) => bitsOfHex(c.clock.outputValue)).join('')), local: sp800_22(held.map((c) => bitsOfHex(c.local)).join('')),
    hashed: 'SHA-512' as const, proves: 'non-rejection' as const, standard: ISO.iso18014_1,
  }
}
