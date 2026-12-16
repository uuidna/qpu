// Black-box acceptance tests for the Milestone M5 double-torus 8-octant superposition, serpentine sharding, bidirectional navigation, multi-lane hardware dispatch, and quantum-clock monotonicity.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  OCTANT_IDS,
  QPU_HARDWARE_LANES,
  TORUS_NORM_TOLERANCE,
  UNIFORM_OCTANT_AMPLITUDE,
  collapseAgentSuperposition,
  createAgentSuperposition,
  dispatchHardwareCompute,
  navigateDoubleTorusBidirectional,
  selectShard,
  stepDoubleTorusNavigation,
} from './index.ts'
import { DOUBLE_TORUS_SHARDS, resolveTheoremTeamRole } from '../../../3/2/7/5/4/2/0/1/index.ts'
import { nextWaves } from '../../../3/3/0/8/2/1/e/a/index.ts'
import { THEOREMS } from '../../../3/f/0/e/7/a/6/f/index.ts'
import { createFusedSearchIndex } from '../collab/index.ts'
import { stamp } from '../../../clock/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: createAgentSuperposition normalizes 8-octant amplitudes within 1e-12 including 1e155 scaling, falls back to uniform 1/sqrt(8) on zero-norm weights, and aligns with DOUBLE_TORUS_SHARDS, serpentine selectShard, nextWaves, THEOREMS deps, and fused search. */
test('createAgentSuperposition normalizes 8-octant amplitudes within 1e-12 including 1e155 scaling, falls back to uniform 1/sqrt(8) on zero-norm weights, and aligns with DOUBLE_TORUS_SHARDS, serpentine selectShard, nextWaves, THEOREMS deps, and fused search', () => {
  assert.equal(DOUBLE_TORUS_SHARDS.length, 8)
  assert.deepEqual([...OCTANT_IDS], DOUBLE_TORUS_SHARDS.map((s) => s.octant))
  assert.ok(Math.abs(UNIFORM_OCTANT_AMPLITUDE - 1 / Math.sqrt(8)) <= TORUS_NORM_TOLERANCE)

  const zeroState = createAgentSuperposition({
    agentId: 'zero-agent',
    weights: [0, 0, 0, 0, Number.NaN, 0, 0, 0],
    trustedNowMs: 1_750_000_000_000,
  })
  assert.equal(zeroState.usedZeroNormFallback, true)
  assert.equal(zeroState.normalized, true)
  assert.ok(zeroState.normResidual <= TORUS_NORM_TOLERANCE)
  for (const amp of zeroState.amplitudes) {
    assert.ok(Math.abs(amp.re - UNIFORM_OCTANT_AMPLITUDE) <= TORUS_NORM_TOLERANCE)
    assert.equal(amp.im, 0)
    assert.ok(Math.abs(amp.probability - 0.125) <= TORUS_NORM_TOLERANCE)
  }

  // Huge weights (1e155) normalize cleanly without Infinity/NaN
  const hugeState = createAgentSuperposition({
    agentId: 'huge-agent',
    weights: [1e155, 1e155, 0, 0, 0, 0, 0, 0],
    trustedNowMs: 1_750_000_000_000,
  })
  assert.equal(hugeState.normalized, true)
  assert.equal(Number.isFinite(hugeState.normSquared), true)
  assert.ok(hugeState.normResidual <= TORUS_NORM_TOLERANCE)

  const idx = createFusedSearchIndex()
  idx.syncDoc('products', {
    id: 'prod-adv',
    title: 'Advantage.advantage_unbounded',
    slug: 'advantage-unbounded',
    module: 'Qpu.General.Advantage',
    theoremKey: 'Advantage.advantage_unbounded',
    _status: 'published',
  })

  const advTheorem = THEOREMS.find((t) => t.key === 'Advantage.advantage_unbounded')!
  const advRole = resolveTheoremTeamRole('Qpu.General.Advantage')!
  const wavesOut = nextWaves()

  const s = createAgentSuperposition({
    agentId: 'adv-agent',
    theoremKey: advTheorem.key,
    weights: {
      N0: { re: 3, im: 4 },
      S2: { re: 1, im: -1 },
    },
    shard: '3/8',
    query: 'Advantage',
    searchIndex: idx,
    trustedNowMs: 1_750_000_000_000,
  })

  assert.equal(s.usedZeroNormFallback, false)
  assert.equal(s.normalized, true)
  assert.ok(s.normResidual <= TORUS_NORM_TOLERANCE)
  assert.ok(Math.abs(s.normSquared - 1) <= TORUS_NORM_TOLERANCE)
  assert.equal(s.teamRole?.roleId, advRole.roleId)
  assert.deepEqual([...s.deps], [...advTheorem.deps])
  assert.equal(s.waveSummary.totalWaves, wavesOut.waves.length)
  assert.equal(s.waveSummary.goal, wavesOut.steps.length)
  assert.ok(s.searchMatchedKeys.includes('advantage-unbounded'))
  const items16 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
  assert.deepEqual(selectShard(items16, '3/8'), [2, 13])
  assert.deepEqual(selectShard(items16, 'N2'), [2, 13])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: stepDoubleTorusNavigation and collapseAgentSuperposition are deterministic, pure request-scoped, preserve unit norm, and enforce monotonic quantum clock including 1e13 future tick rejection. */
test('stepDoubleTorusNavigation and collapseAgentSuperposition are deterministic, pure request-scoped, preserve unit norm, and enforce monotonic quantum clock including 1e13 future tick rejection', () => {
  const t0 = 1_750_000_000_000
  const baseA = createAgentSuperposition({
    agentId: 'det-agent',
    theoremKey: 'Advantage.advantage_unbounded',
    trustedNowMs: t0,
    clientInput: { nowMs: 1, nowSeconds: 1 },
  })
  const baseB = createAgentSuperposition({
    agentId: 'det-agent',
    theoremKey: 'Advantage.advantage_unbounded',
    trustedNowMs: t0,
    clientInput: { nowMs: 1, nowSeconds: 1 },
  })
  assert.deepEqual(baseA.amplitudes, baseB.amplitudes)
  assert.deepEqual(baseA.rejectedClientClockOverrides, ['nowMs', 'nowSeconds'])
  assert.equal(baseA.issuedAtStamp, stamp(t0))

  const snapshotBefore = JSON.stringify(baseA)
  const step1A = stepDoubleTorusNavigation(baseA, {
    targetOctant: 'S1',
    trustedNowMs: t0 + 100,
    clientInput: { issuedAt: 5 },
  })
  const step1B = stepDoubleTorusNavigation(baseB, {
    targetOctant: 'S1',
    trustedNowMs: t0 + 100,
    clientInput: { issuedAt: 5 },
  })
  assert.equal(JSON.stringify(baseA), snapshotBefore, 'baseA must remain immutable')
  assert.deepEqual(step1A.amplitudes, step1B.amplitudes)
  assert.equal(step1A.step, 1)
  assert.equal(step1A.normalized, true)
  assert.ok(step1A.normResidual <= TORUS_NORM_TOLERANCE)
  assert.deepEqual(step1A.rejectedClientClockOverrides, ['nowMs', 'nowSeconds', 'issuedAt'])

  const colNorth = collapseAgentSuperposition(step1A, {
    preferOctant: 'N2',
    trustedNowMs: t0 + 200,
    clientInput: { expiresAt: 9 },
  })
  const colSouth = collapseAgentSuperposition(step1A, {
    preferOctant: 'S3',
    trustedNowMs: t0 + 250,
  })
  assert.equal(colNorth.collapsedOctant, 'N2')
  assert.equal(colNorth.collapsedPyramid, 'north')
  assert.equal(colSouth.collapsedOctant, 'S3')
  assert.equal(colSouth.collapsedPyramid, 'south')
  assert.ok(colNorth.normResidual <= TORUS_NORM_TOLERANCE)
  assert.ok(colNorth.shannonInformationBits > 0)
  assert.equal(colNorth.collapsedAtStamp, stamp(t0 + 200))
  assert.ok(colNorth.rejectedClientClockOverrides.includes('expiresAt'))

  assert.throws(
    () => stepDoubleTorusNavigation(step1A, { trustedNowMs: t0 + 50 }),
    /non-monotonic-quantum-clock/,
  )
  assert.throws(
    () => stepDoubleTorusNavigation({ ...step1A, quantumTickMs: 1e13 }),
    /non-monotonic-quantum-clock/,
  )
  assert.throws(
    () => collapseAgentSuperposition(step1A, { trustedNowMs: t0 + 50 }),
    /non-monotonic-quantum-clock/,
  )
  assert.throws(
    () => createAgentSuperposition({ trustedNowMs: -10 }),
    /invalid-quantum-clock/,
  )
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: navigateDoubleTorusBidirectional and dispatchHardwareCompute coordinate non-CPU quantum/GPU/TPU/NPU/SIMD lanes alongside CPU across all 6 hardware lanes. */
test('navigateDoubleTorusBidirectional and dispatchHardwareCompute coordinate non-CPU quantum/GPU/TPU/NPU/SIMD lanes alongside CPU across all 6 hardware lanes', () => {
  const nav = navigateDoubleTorusBidirectional({
    theoremKey: 'Advantage.advantage_unbounded',
    octant: 'N2',
  })
  assert.equal(nav.theorem, 'textbook_double_torus')
  assert.equal(nav.octant, 'N2')
  assert.equal(nav.shard, '3/8')
  assert.equal(nav.pyramid, 'north')
  assert.equal(nav.face, 3)
  assert.ok(nav.productId.length > 0)
  assert.ok(nav.role)

  assert.equal(QPU_HARDWARE_LANES.length, 6)
  const dispatched = dispatchHardwareCompute({
    task: 'matrix-superposition',
    theoremKey: 'Advantage.advantage_unbounded',
    octant: 'N2',
    units: 2,
    clientInput: { nowMs: 1 },
  })
  assert.equal(dispatched.phase, 'qpu-hardware-dispatch')
  assert.equal(dispatched.cpuOnly, false)
  assert.equal(dispatched.activeLanesCount, 6)
  assert.equal(dispatched.acceleratorCount, 5)
  assert.equal(dispatched.primaryLane, 'qpu-willow')
  assert.deepEqual([...dispatched.activeHardwareLanes], [
    'qpu-willow',
    'gpu-webgpu',
    'tpu-workers-ai',
    'npu-tpm-nv',
    'wasm-simd',
    'cpu-node',
  ])
  assert.equal(dispatched.holds, true)
  assert.deepEqual(dispatched.quantumClock.rejectedClientClockOverrides, ['nowMs'])
})
