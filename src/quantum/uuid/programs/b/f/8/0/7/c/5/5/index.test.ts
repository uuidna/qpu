// ISO/IEC/IEEE 29119-3 test cases for the Google challenges: every formula states what its value computed, and one that contradicts its
// value does not hold.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formulaDisagrees } from './index.ts'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a formula that contradicts its value is caught, by the name it gives a number or by a result it states. */
test('a formula that contradicts its value is caught, by the name it gives a number or by a result it states', () => {
  assert.deepEqual(formulaDisagrees('Cirq_exports = 28 ∧ emulated = 15/15', { cirqExports: 36 }), ['Cirq_exports = 28'])
  assert.deepEqual(formulaDisagrees('E_FCI = −1.137284 Ha < E_HF = −1.116759 Ha', { fciEnergyHa: -1.13727, hartreeFockHa: -1.116684 }), ['−1.137284', '−1.116759'])
  assert.deepEqual(formulaDisagrees('Tr(ρ²) = 0.1² + 0.9² = 0.82 ∧ F = 99.99%', { purity: 0.82, fidelity: 0.9999 }), [])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every one of the 14 Google challenges holds and its formula states what its value computed. */
test('every one of the 14 Google challenges holds and its formula states what its value computed', () => {
  const s = call('google', { challenges: true }).result?.structuredContent as { total: number; challenges: { id: string; holds: boolean; formula: string; value: Record<string, unknown>; disagrees?: string[] }[] }
  assert.equal(s.total, 14)
  for (const c of s.challenges) {
    assert.deepEqual(formulaDisagrees(c.formula, c.value), [], `${c.id}: ${c.formula}`)
    assert.equal(c.holds, true, c.id)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a formula is read in time linear in its length, however many digits or letters it repeats. */
test('a formula is read in time linear in its length, however many digits or letters it repeats', () => {
  const t0 = performance.now()
  assert.equal(formulaDisagrees('0'.repeat(200_000) + '.' + '0'.repeat(10), {}).length, 1, 'a precise result no value computes is reported')
  assert.deepEqual(formulaDisagrees('A'.repeat(200_000) + ' = 1', { a: 2 }), [])
  assert.ok(performance.now() - t0 < 1000, 'a hostile formula is read once')
  // a ratio is no named value: emulated = 15/15 states two counts, not emulated = 15
  assert.deepEqual(formulaDisagrees('emulated = 15/15', { emulated: 14 }), [])
})
