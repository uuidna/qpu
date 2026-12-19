// Agents on the QPU: an agent's own usage report with its ledger of time and space, many agents coordinated on one list, and the bound on
// the answers a process remembers.
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { balancerRamStatus, balancerSnapshot, call, configureBalancerRamBudget, heldBytes, heldOf, unheld } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { ANSWER_MEMORY_BYTES } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { LICENSE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an agent's report debits what it computed and credits what an address would have served, with the licence's terms beside it. */
test('an agent\'s report debits what it computed and credits what an address would have served, with the licence\'s terms beside it', () => {
  const calls = [
    { tool: 'fold', arguments: { qubits: 4 }, tokens: 500, bytes: 9000, ms: 12 },
    { tool: 'fold', arguments: { qubits: 4 }, tokens: 500, bytes: 9000, ms: 12 },
    { tool: 'fold', arguments: { qubits: 4 }, tokens: 500, bytes: 9000, ms: 12 },
    { tool: 'metrics', arguments: {}, tokens: 17000, bytes: 70000, ms: 16 },
  ]
  const r = call('shard', { usage: { calls } }).result!.structuredContent
  assert.deepEqual([r.phase, r.calls, r.distinct, r.again, r.kept], ['usage', 4, 2, 2, false])
  const line = (account: string) => r.ledger.find((l: { account: string }) => l.account === account)
  assert.deepEqual([line('time').debit, line('time').credit, line('space').debit, line('space').credit, line('context').credit], [28, 24, 79000, 18000, 1000])
  assert.equal(line('time').reusable, 24 / 52)
  assert.deepEqual(r.repeats.map((x: { tool: string; times: number }) => [x.tool, x.times]), [['fold', 3]])
  assert.deepEqual(r.byTool.map((t: { tool: string; commercial: string }) => [t.tool, t.commercial]), [['metrics', 'a licence of the catalogue'], ['fold', 'free under attribution']])
  assert.deepEqual([r.licence.attribution, r.licence.terms, r.licence.spdx], [LICENSE.attribution, LICENSE.terms, LICENSE.spdx])
  // the keys of a call's arguments in any order are one call, as the kernel addresses it
  assert.equal(call('shard', { usage: { calls: [{ tool: 'seal', arguments: { text: 'a', brief: true } }, { tool: 'seal', arguments: { brief: true, text: 'a' } }] } }).result!.structuredContent.again, 1)
  assert.match(call('shard', { usage: { calls: [{ ms: 1 }] } }).error!.message, /usage takes \{ calls \}/)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: hundreds of agents on one list each have their own address and share, every item has exactly one agent, and a room is named only by their secret. */
test('hundreds of agents on one list each have their own address and share, every item has exactly one agent, and a room is named only by their secret', () => {
  const list = Array.from({ length: 5000 }, (_, k) => `task-${k}`)
  const r = call('shard', { list, agents: 300 }).result!.structuredContent
  assert.deepEqual([r.phase, r.agents, r.items, r.covered, r.largest, r.smallest, 'room' in r], ['coordinate', 300, 5000, true, 17, 16, false])
  const seen = new Map<string, number>()
  for (const row of r.rows) for (const item of row.shareList) seen.set(item, (seen.get(item) ?? 0) + 1)
  assert.deepEqual([seen.size, [...seen.values()].every((n) => n === 1), new Set(r.rows.map((x: { address: string }) => x.address)).size], [5000, true, 300])
  // agent i holds the positions i modulo the count, the share the shard door answers for that index
  const one = call('shard', { list, index: 7, count: 300 }).result!.structuredContent
  assert.deepEqual(r.rows[7].shareList, one.shareList)
  // used and left are measured from the list and the count the group's address is the UUID of
  assert.deepEqual([r.capacity.free, r.capacity.gate, r.capacity.most, r.capacity.used + r.capacity.left, r.capacity.used <= r.capacity.free], [122, true, 4096, 122, true])
  assert.equal(r.capacity.full, r.capacity.left === 0)
  const secret = call('shard', { list, agents: 300, secret: 'only we know' }).result!.structuredContent, other = call('shard', { list, agents: 300, secret: 'someone else' }).result!.structuredContent
  assert.match(secret.room.id, /^[0-9a-f]{64}$/)
  assert.notEqual(secret.room.id, other.room.id)
  assert.equal(secret.room.names.length, 300)
  for (const bad of [0, 4097, 1.5, 'many']) assert.match(call('shard', { list, agents: bad }).error!.message, /whole number from 1 to 4096/)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the answers a process remembers are bounded in bytes, and metrics states the bound and what is held. */
test('the answers a process remembers are bounded in bytes, and metrics states the bound and what is held', () => {
  for (let k = 0; k < 40; k++) call('seal', { text: `bounded-${k}`, brief: true })
  const m = call('metrics', {}).result!.structuredContent
  assert.deepEqual([m.balancerBound, ANSWER_MEMORY_BYTES], [16777216, 16777216])
  assert.ok(m.balancerBytes > 0 && m.balancerBytes <= m.balancerBound, `${m.balancerBytes}`)
  assert.ok(m.balancer >= 40 && Number.isInteger(m.balancerForgotten))
  // an answer asked again is still served from memory: between two readings of metrics, itself never remembered, nothing else is computed
  const before = call('metrics', {}).result!.structuredContent.toolMisses
  call('seal', { text: 'bounded-0', brief: true })
  assert.equal(call('metrics', {}).result!.structuredContent.toolMisses - before, 1)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an answer is held as its text, deflated where zlib is at hand, and counted at the bytes its held form takes, so the bound holds in bytes. */
test('an answer is held as its text, deflated where zlib is at hand, and counted at the bytes its held form takes, so the bound holds in bytes', () => {
  const bytes = () => call('metrics', {}).result!.structuredContent as { balancerBytes: number; balancerBound: number; balancerForgotten: number }
  const counted = () => balancerSnapshot().reduce((n, b) => n + heldBytes(heldOf(b)), 0)
  // a text held as text counts two bytes a code unit, the most the engine takes for it, whatever its characters
  assert.deepEqual([heldBytes('⟦⟦⟦'), heldBytes('abc')], [6, 6])
  // the held form gives back the answer it holds, whole
  const answer = { structured: { text: '⟦'.repeat(1000), n: 7 }, widget: '<p>⟦</p>' }
  assert.deepEqual(unheld(heldOf(answer)), answer)
  call('fold', { text: '⟦'.repeat(100000), bound: 1048576 })
  // every answer held is counted at what its held form takes, and nothing else is counted
  assert.equal(bytes().balancerBytes, counted())
  // answers past the bound, of text deflation barely shortens (a SHA-256 chain from a fixed seed in base64, no entropy): the oldest are
  // forgotten and what is counted stays within it
  const walk = (k: number) => { let h = String(k), s = ''; while (s.length < 2_000_000) { h = createHash('sha256').update(h).digest('base64'); s += h } return s }
  const forgotten = bytes().balancerForgotten
  for (let k = 0; k < 12; k++) call('fold', { text: walk(k), bound: 4194304 })
  const after = bytes()
  assert.ok(after.balancerBytes <= after.balancerBound && after.balancerForgotten > forgotten, `${after.balancerBytes} of ${after.balancerBound}, ${after.balancerForgotten} forgotten`)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Node runtime dynamically expands balancer RAM bound from available RAM and resets cleanly to ANSWER_MEMORY_BYTES. */
test('Node runtime dynamically expands balancer RAM bound from available RAM and resets cleanly to ANSWER_MEMORY_BYTES', () => {
  try {
    const expanded = configureBalancerRamBudget(16 * 1024 * 1024 * 1024)
    assert.ok(expanded > ANSWER_MEMORY_BYTES, `Expected expanded RAM budget > ${ANSWER_MEMORY_BYTES}, got ${expanded}`)
    assert.equal(balancerRamStatus().boundBytes, expanded)
  } finally {
    assert.equal(configureBalancerRamBudget(null), ANSWER_MEMORY_BYTES)
    assert.equal(balancerRamStatus().boundBytes, ANSWER_MEMORY_BYTES)
  }
})
