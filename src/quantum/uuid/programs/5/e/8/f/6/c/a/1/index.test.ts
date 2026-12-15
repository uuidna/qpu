// Overclaims processed as underclaims: match never serves a weak or unreplayed match, and a genuine match still serves.
import test from 'node:test'
import assert from 'node:assert/strict'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'

const match = (statement: string) => (call('match', { statement }) as { result: { structuredContent: Record<string, unknown> } }).result.structuredContent

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an open frontier is an underclaim: unknown, routed towards discovery, never a false served. */
test('an open frontier is an underclaim: unknown, routed towards discovery, never a false served', () => {
  for (const q of ['Prove the Riemann hypothesis', 'Prove or disprove P equals NP', 'Prove Goldbach conjecture', 'Prove the Hodge conjecture']) {
    const m = match(q)
    assert.equal(m.verdict, 'unknown', q)
    assert.equal((m.lead as { tool?: string }).tool, 'discover', `${q} routed towards discovery`)
    assert.equal(m.theorem, undefined, `${q} names no theorem as its proof`)
    assert.match((m.evidence as string[]).join(' '), /only the proven is admitted|overclaim is processed as an underclaim/)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a genuine served match still serves (the gate downgrades only overclaims). */
test('a genuine served match still serves (the gate downgrades only overclaims)', () => {
  const m = match('show me the dashboard of algorithm')
  assert.equal(m.verdict, 'served')
  assert.equal(m.tool, 'dashboard')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an impossible frontier stays impossible, reflected towards its possibility (not served, not silently denied). */
test('an impossible frontier stays impossible, reflected towards its possibility (not served, not silently denied)', () => {
  const m = match('Factor a 2048-bit RSA modulus')
  assert.equal(m.verdict, 'impossible')
  assert.ok((m.reflection as { leads: unknown[] }).leads.length >= 1, 'the σ-reflection opens the possible neighbourhood')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: numeric overclaims and underclaims both receive symmetric verification treatment and never serve unverified */
test('numeric overclaims and underclaims both receive symmetric verification treatment and never serve unverified', () => {
  const over = match('Willow has 200 qubits')
  const under = match('Willow has 10 qubits')
  const procUnder = match('processor Willow has 10 qubits')
  assert.notEqual(over.verdict, 'served')
  assert.notEqual(under.verdict, 'served')
  assert.notEqual(procUnder.verdict, 'served')
  assert.deepEqual(over.claimAudit, { kind: 'overclaim', needsVerification: true, treatment: 'symmetric-kernel-verify' })
  assert.deepEqual(under.claimAudit, { kind: 'underclaim', needsVerification: true, treatment: 'symmetric-kernel-verify' })
  assert.deepEqual(procUnder.claimAudit, { kind: 'underclaim', needsVerification: true, treatment: 'symmetric-kernel-verify' })
})
