// ISO/IEC/IEEE 29119-3 test cases for the factoring that carries on: an incomplete answer names, for every part it leaves, each method that
// carries it further and the exact call that continues it from where it stopped (the σ-reflection on, Pollard's rho and p − 1 from their
// states, order-finding, and last the vortex), and no limit is put on any search.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { createAuthorizedReleaseTeamContext } from '../../../../../../../../sdk/payload/runtime/index.ts'

type Next = { method: string; tool: string; arguments: Record<string, unknown> }
type Answer = { complete?: unknown; next?: Next[]; continue?: { run?: { tool: string; arguments: Record<string, unknown> } }; result?: Answer; lead?: { id?: string } }

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an incomplete factoring always names its next calls, one per method, each callable, and gates the test integer to verified teams. */
test('an incomplete factoring always names its next calls, one per method, each callable, and gates the test integer to verified teams', () => {
  const N = '7778374705630928901426385188295261064472293439767584450564762904780095317247810822721038446598127186814085438745846911396600071001374809981225413367649417301928427872874705586838153932355802114527488924178998304307438276447053410282371888984822745504021147881223973035161036008037727897669611699130903'
  const denied = call('algorithm', { name: 'factor', integer: N })
  assert.equal(denied.error?.message, 'team-required-for-test-integer')
  assert.equal(denied.result, undefined)
  const releaseAuth = createAuthorizedReleaseTeamContext()
  const s = call('algorithm', { name: 'factor', integer: N }, releaseAuth).result?.structuredContent as Answer & { factors: string[]; left: string[] }
  // the conclusive part, in both outcomes: the factors found and the part left multiply back to N (textbook_factors_divide)
  assert.equal([...s.factors, ...s.left].reduce((a, b) => a * BigInt(b), 1n), BigInt(N))
  if (s.complete) { assert.deepEqual(s.left, []); return }
  assert.deepEqual(s.factors, [])
  assert.deepEqual([...new Set(s.next!.map((n) => n.method))].sort(), ['ecm', 'order', 'p-1', 'rho', 'vortex', 'σ-reflection'])
  // when every method is spent, the last way on is the vortex: the coin polarity, the digital root on the circuit or the court, its reflection
  const v = s.next!.at(-1)! as Next & { reading: { polarity: number; root: number; reflected: number; sequence: string; mirror: string } }
  assert.equal(v.method, 'vortex')
  assert.equal(v.reading.polarity, Number(BigInt(N) % 2n))
  assert.equal(v.reading.root + v.reading.reflected, v.reading.root === 0 ? 0 : 10)
  assert.deepEqual([v.reading.sequence, v.reading.mirror], ['012487536901', '098623574109'])
  assert.ok(call(v.tool, v.arguments).result, 'the sequence UUID verifies')
  // the same part read from two referrers: the part's own reading holds, its place counted from each referrer's angle differs by that angle
  const read = (referrer: string) => ((call('algorithm', { name: 'factor', integer: N, referrer }, releaseAuth).result?.structuredContent as Answer).next!.at(-1) as Next & { reading: { root: number; relative?: { angle: number } } }).reading
  const one = read('10000000-0000-4000-8000-000000000000'), two = read('20000000-0000-4000-8000-000000000000')
  assert.equal(one.root, two.root)
  assert.notDeepEqual(one.relative, two.relative)
  for (const n of s.next!.filter((x) => x.method === 'order')) {
    assert.equal(call(n.tool, n.arguments).error?.message, 'team-required-for-test-integer')
    assert.ok(call(n.tool, n.arguments, releaseAuth).result, n.method)
  }
})

// no clamp or cap stands between the methods and a result: a budget of 10^30 is passed through, and each search stops at its factor
/** ISO/IEC/IEEE 29119-3 test case. Identifier: no limit is put on a search: a budget far beyond any run is accepted and the search stops at its factor. */
test('no limit is put on a search: a budget far beyond any run is accepted and the search stops at its factor', () => {
  const huge = (10n ** 30n).toString(), n = (1000003n * 1000033n).toString()
  const rho = call('algorithm', { name: 'factor', integer: n, method: 'rho', iterations: huge }).result?.structuredContent as { complete: boolean; factors: string[] }
  const pm1 = call('algorithm', { name: 'factor', integer: (299n * 1000003n).toString(), method: 'pm1', bound: huge }).result?.structuredContent as { complete: boolean; factors: string[] }
  const sigma = call('algorithm', { name: 'factor', integer: n, reflections: huge }).result?.structuredContent as { complete: boolean; factors: string[] }
  for (const [name, s] of [['rho', rho], ['p-1', pm1], ['σ-reflection', sigma]] as const) assert.equal(s?.complete, true, name)
})
