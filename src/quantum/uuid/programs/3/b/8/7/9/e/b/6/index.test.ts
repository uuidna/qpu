// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// End-to-end verification of all 14 Google challenges solved via Google APIs and exposed through the google door:
//   - google { challenges: true } / google { challenges: { challenge } } / google {} (the default)
import test from 'node:test'
import assert from 'node:assert/strict'
import { call } from '../../../../../../../8/5/9/0/2/0/f/index.ts'
import { seal } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { GOOGLE_CHALLENGE_IDS, googleChallenges } from '../../../../../../../../b/f/8/0/7/c/5/5/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: googleChallenges solves all 14 Google challenges with kernel-accepted theorems and sealed receipts. */
test('googleChallenges solves all 14 Google challenges with kernel-accepted theorems and sealed receipts', () => {
  const report = googleChallenges()
  assert.equal(report.phase, 'google-challenges')
  assert.equal(report.total, GOOGLE_CHALLENGE_IDS.length)
  assert.equal(report.solved, 14)
  assert.equal(report.holding, 14)
  assert.equal(report.allHold, true)
  assert.equal(report.sealed, true)
  assert.equal(seal(report.address).valid, true)
  assert.equal(report.hex.length, 32)
  assert.equal(report.sha256.length, 64)
  assert.equal(report.sale.holds, true)
  assert.equal(report.sale.product, 'qpu-delivered')
  assert.equal(report.sale.register, 122)
  assert.equal(report.sale.left, 0)
  assert.equal(report.sale.temperatureK, null)
  assert.equal(report.sale.landauer, null)
  assert.equal(report.sale.fractal, '137438953472')
  assert.equal(report.sale.demand, 1000000)
  assert.equal(report.sale.handles, 4294967296)
  assert.equal(report.sale.qubits, 137438953472)
  assert.equal(report.sale.qubits, report.sale.handles * 32)
  assert.equal(report.sale.covered, true)
  assert.equal(report.sale.order.quantity, 4294968)
  assert.equal(report.sale.order.unitAmount, 540)
  assert.equal(report.sale.order.amount, 2319282720)
  assert.equal(report.sale.balanced, true)
  assert.equal(report.sale.trinities.length, 3)
  assert.equal(report.sale.trinities.reduce((sum, row) => sum + row.qubits, 0), 122)
  assert.equal(report.sale.trinities.reduce((sum, row) => sum + row.sold, 0), 137438953472)
  assert.equal(report.sale.offers.length, 14)
  assert.equal(report.sale.offers.every((row) => row.holds && row.covered), true)
  assert.equal(report.sale.offers.find((row) => row.id === 'google-quantum-roadmap-catalog')?.demand, 1000000)
  assert.equal(report.sale.offers.find((row) => row.id === 'willow-connectivity')?.demand, 105)
  assert.equal(report.sale.currencies.map((row) => row.amount).join(), '2319282720,2555505960,4535486208')
  assert.equal(seal(report.sale.address).valid, true)
  assert.equal(report.sale.cross.holds, true)
  assert.equal(report.sale.cross.lean.kernel, true)
  assert.equal(report.sale.cross.lean.handles, 'relation_4294967296')
  assert.equal(report.sale.cross.clay.handles, true)
  assert.equal(report.sale.cross.clay.capacity, true)
  assert.equal(report.sale.cross.clay.shares, true)
  assert.equal(report.sale.cross.clay.prices, true)
  assert.equal(report.sale.cross.clay.register, true)
  assert.equal(report.sale.cross.nist.source, 'FIPS 180-4')
  assert.equal(report.sale.cross.nist.digestBytes, 32)
  assert.equal(report.sale.cross.nist.agreesWithHandle, true)
  assert.equal(report.sale.cross.nist.statesQubitCapacity, false)
  assert.equal(report.sale.cross.opendata.quantum?.id, 80432)
  assert.equal(report.sale.cross.opendata.uuid?.id, 62795)
  assert.equal(report.sale.cross.opendata.holds, true)
  assert.equal(report.sale.cross.opendata.statesQubitCapacity, false)

  for (const c of report.challenges) {
    assert.equal(c.holds, true, `${c.id} must hold`)
    assert.equal(c.kernelAccepted, true, `${c.id} theorem ${c.theorem} must be kernel-accepted`)
    assert.equal(c.sealed, true, `${c.id} receipt UUID ${c.address} must be sealed`)
    assert.equal(seal(c.address).valid, true, `${c.id} seal check`)
    assert.equal(c.hex.length, 32, `${c.id} hex length`)
    assert.equal(c.sha256.length, 64, `${c.id} sha256 length`)
    assert.equal(c.entry.kind, 'call')
    assert.equal(c.entry.from, 'qpu-google')
    assert.equal(seal(c.entry.id).valid, true)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the google door exposes the Google challenges: all of them by default, and one by { challenges: { challenge } }. */
test('the google door exposes the Google challenges: all of them by default, and one by { challenges: { challenge } }', () => {
  const all = call('google', { challenges: true }).result?.structuredContent
  assert.equal(all.phase, 'google-challenges')
  assert.equal(all.allHold, true)
  assert.equal(all.holding, 14)
  assert.equal(call('google', {}).result?.structuredContent.holding, 14)

  const one = call('google', { challenges: { challenge: 'quantum-echoes-otoc' } }).result?.structuredContent
  assert.equal(one.total, 1)
  assert.equal(one.challenges[0].id, 'quantum-echoes-otoc')
  assert.equal(one.challenges[0].holds, true)
  assert.equal(one.challenges[0].value.speedupOverFrontier, 13000)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: google { challenges: { gaps: true } } names, for each challenge, the formula conjuncts its theorems state closed and the open ones. */
test('google { challenges: { gaps: true } } names, for each challenge, the formula conjuncts its theorems state closed and the open ones', () => {
  const g = call('google', { challenges: { gaps: true } }).result?.structuredContent
  assert.equal(g.phase, 'google-challenge-gaps')
  assert.equal(g.total, 14)
  for (const r of g.gaps) assert.deepEqual([...r.stated, ...r.open].sort(), [...r.conjuncts].sort(), r.id)
  assert.equal(g.decided, g.gaps.filter((r: { open: string[] }) => r.open.length === 0).length)
  // asked to decide, every conjunct no theorem states is put to the match door: one it serves from an example is no longer open, and one
  // the tree refutes is named apart, since a challenge whose figure its kernel decides otherwise is not a challenge left to state
  const decided = call('google', { challenges: { gaps: true, decide: true } }).result?.structuredContent
  for (const r of decided.gaps) {
    assert.deepEqual([...r.stated, ...r.served.map((x: { conjunct: string }) => x.conjunct), ...r.refuted.map((x: { conjunct: string }) => x.conjunct), ...r.open].sort(), [...r.conjuncts].sort(), r.id)
    for (const x of [...r.served, ...r.refuted]) assert.ok(x.evidence.length > 0, `${r.id}: ${x.conjunct} is decided by nothing named`)
  }
  const servedCount = decided.gaps.reduce((n: number, r: { served: unknown[] }) => n + r.served.length, 0)
  assert.ok(servedCount > 0, 'the match door serves conjuncts the challenges\' own theorems do not state')
  assert.ok(decided.gaps.some((r: { refuted: unknown[] }) => r.refuted.length > 0), 'a figure the tree decides otherwise is named as refuted')
  assert.equal(decided.decided, decided.gaps.filter((r: { open: unknown[]; refuted: unknown[] }) => r.open.length === 0 && r.refuted.length === 0).length)
  const willow = g.gaps.find((r: { id: string }) => r.id === 'willow-connectivity')
  assert.ok(willow.stated.includes('(2 * 182 * 100 + 52) / 105 = 347'))
  assert.ok(willow.stated.includes('97 < 101'))
  const sets = g.gaps.find((r: { id: string }) => r.id === 'google-workspace-roundtrip-sets')
  assert.ok(sets.stated.includes('3 * 3^7 * 2^2 = 26244'))
  const xeb = g.gaps.find((r: { id: string }) => r.id === 'rcs-xeb-beyond-classical')
  assert.ok(xeb.conjuncts.every((p: string) => !p.endsWith('(2 * 16')))
})
