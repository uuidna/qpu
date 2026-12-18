import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ghOperations, issueFeed, LEADS, listRunnableLeads, runGithub, type Lead } from './index.ts'

const lead = (id: string, status: Lead['status'], run?: Lead['run']): Lead => ({ id, source: 'test', statement: id + ' holds', status, ...(run ? { run } : {}) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: issueFeed opens one issue for each owed lead, found again by its address, and closes, reopens and rewrites by the lead. */
test('issueFeed opens one issue for each owed lead, found again by its address, and closes, reopens and rewrites by the lead', () => {
  const leads = [lead('a', 'open'), lead('b', 'served'), lead('c', 'partial'), lead('d', 'blocked'), lead('e', 'open')]
  const first = issueFeed([], leads, 2)
  assert.deepEqual(first.open.map((o) => o.lead), ['a', 'c'], 'the owed leads in their order, paced by limit')
  assert.equal(first.left, 2, 'the rest wait for the next run')
  assert.ok(first.open.every((o) => o.body.includes('**licence** CC-BY-NC-ND-4.0')), 'every issue carries the licence')
  const held = [{ number: 1, state: 'OPEN', body: first.open[0]!.body }, { number: 2, state: 'CLOSED', body: first.open[1]!.body }, { number: 3, state: 'OPEN', body: issueFeed([], [lead('b', 'open')]).open[0]!.body }]
  const next = issueFeed(held, leads, 100)
  assert.deepEqual(next.open.map((o) => o.lead), ['d', 'e'], 'a lead whose issue is held is never opened twice')
  assert.deepEqual(next.reopen, [{ lead: 'c', number: 2 }], 'an owed lead reopens its closed issue')
  assert.deepEqual(next.close, [{ lead: 'b', number: 3, status: 'served' }], 'a served lead closes its issue')
  assert.deepEqual(issueFeed(held, [lead('a', 'partial')]).rewrite.map((r) => r.number), [1], 'a lead that changed rewrites its issue')
  assert.equal(next.held, 3)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ghOperations runs the gh operations owed leads name and refuses merges, secrets, repository deletion and malformed words. */
test('ghOperations runs the gh operations owed leads name and refuses merges, secrets, repository deletion and malformed words', () => {
  const gh = (args: unknown, unless?: unknown) => ({ tool: 'gh', arguments: { args, ...(unless ? { unless } : {}) } })
  const ops = ghOperations([
    lead('tag', 'open', gh(['release', 'create', 'v1.2.0', '--generate-notes'], ['release', 'view', 'v1.2.0'])),
    lead('alert', 'partial', gh(['api', '-X', 'PATCH', 'repos/uuidna/qpu/code-scanning/alerts/1', '-f', 'state=dismissed'])),
    lead('done', 'served', gh(['issue', 'close', '1'])),
    lead('merge', 'open', gh(['pr', 'merge', '1'])),
    lead('secret', 'open', gh(['secret', 'set', 'X'])),
    lead('wipe', 'open', gh(['api', '-X', 'DELETE', 'repos/uuidna/qpu'])),
    lead('shape', 'open', gh('issue list')),
    lead('door', 'open', { tool: 'leads' }),
  ])
  assert.deepEqual(ops.run.map((o) => o.lead), ['tag', 'alert'], 'a release (its tag) and a security alert run; a served lead runs nothing')
  assert.deepEqual(ops.run[0]!.unless, ['release', 'view', 'v1.2.0'], 'the read that holds a done operation')
  assert.deepEqual(Object.fromEntries(ops.refused.map((o) => [o.lead, o.refused])), { merge: 'refused', secret: 'family', wipe: 'deletes-repository', shape: 'shape' })
  assert.deepEqual(listRunnableLeads([lead('tag', 'open', gh(['label', 'list'])), lead('door', 'open', { tool: 'leads' })]).map((r) => r.lead), ['door'], 'a gh lead is not a door next runs')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: runGithub reads the held issues back, runs every planned step through gh, holds a done operation, and counts the failed. */
test('runGithub reads the held issues back, runs every planned step through gh, holds a done operation, and counts the failed', () => {
  const calls: string[][] = []
  const gh = (args: readonly string[]) => { calls.push([...args]); return args[1] === 'list' ? { ok: true, out: '[]' } : { ok: args[1] !== 'edit', out: '' } }
  const r = runGithub(gh, [lead('a', 'open'), lead('tag', 'open', { tool: 'gh', arguments: { args: ['release', 'create', 'v1'], unless: ['release', 'view', 'v1'] } }), lead('lbl', 'open', { tool: 'gh', arguments: { args: ['label', 'edit', 'x'] } })])
  assert.deepEqual(calls[0]!.slice(0, 3), ['label', 'create', 'lead'], 'the label the feed files under comes first')
  assert.deepEqual(r.done.map((d) => [d.lead, d.step, d.ok]), [['a', 'open', true], ['tag', 'open', true], ['lbl', 'open', true], ['tag', 'held', true], ['lbl', 'gh', false]])
  assert.ok(!calls.some((c) => c[0] === 'release' && c[1] === 'create'), 'an operation its read finds done runs nothing')
  assert.equal(r.failed, 1, 'a failed step is counted and never stops the rest')
  assert.throws(() => runGithub(() => ({ ok: false, out: 'no token' }), []), /no token/, 'issues that cannot be read back stop the run before anything is opened twice')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: non-VERIFIED verification leads prepend LEADS and enter issueFeed. */
test('non-VERIFIED verification leads prepend LEADS and enter issueFeed', () => {
  const ids = ['verify-nist-cross-coverage', 'verify-cern-cross-coverage', 'verify-mathlib-unbound-symbols', 'verify-iso-17065-accreditation', 'verify-physical-quantum-behaviour', 'verify-clay-millennium-kernel-and-cmi', 'verify-rsa-1000-bit-blind-factoring', 'verify-quantumlib-and-openalex-gaps', 'verify-raid-cnsa3-zero-transmission']
  assert.deepEqual(LEADS.slice(0, 9).map((l) => l.id), ids)
  assert.deepEqual(issueFeed([], LEADS, 9).open.map((o) => o.lead), ids)
})
