import assert from 'node:assert/strict'
import test from 'node:test'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { cadInspectStep } from '../../../../../../../../3/2/7/5/4/2/0/1/index.ts'
import { QPU_LOGO_DIMENSIONS, buildQuantumOsCadModel, verifyCadDimension, verifyComplete10DCad } from './index.ts'

const THEOREM_SET = new Set(THEOREMS.map((t) => t.key))

const assertCadDimensionWorking = (dim: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10) => {
  const spec = QPU_LOGO_DIMENSIONS.find((d) => d.dim === dim)
  assert.ok(spec)
  const primal = verifyCadDimension(dim)
  assert.equal(primal.phase, 'cad-10d-dimension-test')
  assert.equal(primal.dim, spec.dim)
  assert.equal(primal.id, spec.id)
  assert.equal(primal.layer, spec.layer)
  assert.equal(primal.theorem, spec.theorem)
  assert.equal(THEOREM_SET.has(primal.theorem), true)
  assert.equal(primal.dim + primal.sigmaMirrorDim, 10)
  assert.equal(primal.working, true, primal.violations.join(','))
  assert.equal(primal.sealed, true)
  assert.deepEqual(primal.violations, [])
  for (const checkVal of Object.values(primal.checks)) assert.equal(checkVal, true)
  for (const fault of ['strip-dim-svg', 'strip-dim-step', 'break-harmonic-dur', 'corrupt-step-header', 'non-finite-coord', 'tamper-dim-uuid'] as const) {
    const dual = verifyCadDimension(dim, { fault })
    assert.equal(dual.working, false, fault)
    assert.equal(dual.sealed, false, fault)
    assert.ok(dual.violations.length > 0, fault)
  }
}

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D1 proves working condition and dual fault rejection. */
test('10D CAD dimension D1 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(1) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D2 proves working condition and dual fault rejection. */
test('10D CAD dimension D2 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(2) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D3 proves working condition and dual fault rejection. */
test('10D CAD dimension D3 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(3) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D4 proves working condition and dual fault rejection. */
test('10D CAD dimension D4 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(4) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D5 proves working condition and dual fault rejection. */
test('10D CAD dimension D5 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(5) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D6 proves working condition and dual fault rejection. */
test('10D CAD dimension D6 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(6) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D7 proves working condition and dual fault rejection. */
test('10D CAD dimension D7 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(7) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D8 proves working condition and dual fault rejection. */
test('10D CAD dimension D8 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(8) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D9 proves working condition and dual fault rejection. */
test('10D CAD dimension D9 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(9) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D10 proves working condition and dual fault rejection. */
test('10D CAD dimension D10 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(10) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Complete 10D CAD verifies all 10 working dimensions, STEP AP242 entities, and rejects any faulted dimension. */
test('Complete 10D CAD verifies all 10 working dimensions, STEP AP242 entities, and rejects any faulted dimension', () => {
  for (const variant of ['hero', 'icon'] as const) {
    const complete = verifyComplete10DCad({ variant })
    assert.equal(complete.phase, 'cad-10d-complete')
    assert.equal(complete.dimensionsTotal, 10)
    assert.equal(complete.workingCount, 10)
    assert.deepEqual(complete.workingDimensions, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    assert.deepEqual(complete.failedDimensions, [])
    assert.equal(complete.eulerHolds, true)
    assert.equal(complete.solids, 2)
    assert.equal(complete.closedShells, 2)
    assert.equal(complete.advancedFaces, 14)
    assert.equal(complete.wireframeEdges, 24)
    assert.equal(complete.holds, true)
    assert.equal(complete.sealed, true)
  }
  const cadModel = buildQuantumOsCadModel('qpu-10d-cad')
  const stepCheck = cadInspectStep(cadModel.stepAp242)
  assert.equal(stepCheck.holds, true)
  assert.equal(stepCheck.dimensions10D.complete, true)
  assert.equal(stepCheck.dimensions10D.count, 10)
  assert.deepEqual(stepCheck.dimensions10D.present, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  for (const spec of QPU_LOGO_DIMENSIONS) {
    const broken = verifyComplete10DCad({ fault: { dim: spec.dim, kind: 'strip-dim-step' } })
    assert.equal(broken.holds, false, spec.id)
    assert.equal(broken.sealed, false, spec.id)
    assert.deepEqual(broken.failedDimensions, [spec.dim], spec.id)
    assert.equal(broken.workingCount, 9, spec.id)
  }
})
