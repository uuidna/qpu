// The datasets read where they are published: each asks for its sources, judges what it is handed, and owes what does not answer.
import test from 'node:test'
import assert from 'node:assert/strict'
import { DATASETS, datasetJudge } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every dataset asks for its published sources over https and is judged from what it is handed, a source that does not answer owed and never counted a pass. */
test('every dataset asks for its published sources over https and is judged from what it is handed, a source that does not answer owed and never counted a pass', () => {
  assert.equal(DATASETS.length, 10)
  for (const d of DATASETS) {
    const ask = datasetJudge(d.name) as unknown as { phase: string; requestList: { id: string; url: string; method: string }[] }
    assert.deepEqual([ask.phase, ask.requestList.map((r) => r.id)], ['requests', d.requests.map((r) => r.id)], d.name)
    assert.ok(ask.requestList.every((r) => r.url.startsWith('https://') && r.method === 'GET'), d.name)
  }
  const refused = datasetJudge('IERS-leap-seconds', { answers: [{ id: 'iers', status: 403, text: 'Forbidden' }] })
  assert.deepEqual([refused.reached, refused.holds, refused.owed, refused.checks.length, refused.sources[0]?.said], [false, false, ['iers'], 0, 'Forbidden'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the leap-second and chirp-mass judges recompute what the source states and name a changed figure. */
test('the leap-second and chirp-mass judges recompute what the source states and name a changed figure', () => {
  const iers = '#  File expires on 28 June 2099\n    41317.0    1  1 1972       10\n    41499.0    1  7 1972       11\n'
  const held = datasetJudge('IERS-leap-seconds', { answers: [{ id: 'iers', status: 200, text: iers }] })
  assert.deepEqual([held.holds, held.passed, held.sources[0]?.bytes], [true, 4, iers.length])
  const moved = datasetJudge('IERS-leap-seconds', { answers: [{ id: 'iers', status: 200, text: iers.replace('41499.0', '41500.0') }] })
  assert.deepEqual([moved.holds, moved.failed], [false, ['MJD of 1972-07-01']])
  const gw = (mc: number) => JSON.stringify({ events: { a: { commonName: 'GW150914', mass_1_source: 35.6, mass_2_source: 30.6, chirp_mass_source: mc, chirp_mass_source_lower: -1.5, chirp_mass_source_upper: 1.7 } } })
  assert.equal(datasetJudge('GWOSC-GWTC-1', { answers: [{ id: 'gwtc', status: 200, text: gw(28.6) }] }).holds, true)
  assert.deepEqual(datasetJudge('GWOSC-GWTC-1', { answers: [{ id: 'gwtc', status: 200, text: gw(32.6) }] }).failed, ['GW150914 chirp mass (M☉)'])
})
