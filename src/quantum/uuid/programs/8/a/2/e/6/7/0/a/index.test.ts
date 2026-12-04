import assert from 'node:assert/strict'
import test from 'node:test'
import { DISCOVERED_THEOREM_ASPECTS, DISCOVERED_THEOREM_SUMMARY, DISCOVERED_THEOREMS } from './index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: saved discovered theorems cover all kernel theorems via algebraic involutions. */
test('saved discovered theorems cover all kernel theorems via algebraic involutions', () => {
  const expectedKernel = THEOREMS.filter((t) => !t.axioms.includes('sorryAx')).length
  assert.equal(DISCOVERED_THEOREM_SUMMARY.kernel, expectedKernel)
  assert.equal(DISCOVERED_THEOREMS.length, expectedKernel)
  assert.equal(DISCOVERED_THEOREM_SUMMARY.unprobed, 0)
  assert.equal(DISCOVERED_THEOREM_SUMMARY.witnessed, true)
  assert.equal(DISCOVERED_THEOREM_SUMMARY.cuboctahedronFaces, 14)
  assert.equal(DISCOVERED_THEOREM_SUMMARY.xorPassed, expectedKernel)
  assert.equal(DISCOVERED_THEOREM_SUMMARY.sigmaPassed, expectedKernel)
  assert.equal(DISCOVERED_THEOREM_SUMMARY.cernSigmaPassed, expectedKernel)
  assert.ok(DISCOVERED_THEOREM_ASPECTS.queries.nist.length >= 3)
  assert.ok(DISCOVERED_THEOREM_ASPECTS.queries.cern.length >= 5)
  assert.ok(DISCOVERED_THEOREMS.every((row) => row.xorHolds && row.sigmaHolds && row.cernSigmaHolds))
})
