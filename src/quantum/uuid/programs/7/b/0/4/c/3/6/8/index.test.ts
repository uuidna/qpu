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

const member = (id: string, topic: string, status: Lead['status']): Lead => ({ ...lead(id, status), source: `https://doi.org/${id}`, topic })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: issueFeed keeps one issue for each topic, listing every owed lead of it, and folds the issues each lead held into it as duplicates. */
test('issueFeed keeps one issue for each topic, listing every owed lead of it, and folds the issues each lead held into it as duplicates', () => {
  const leads = [member('k1', 'candidate-t', 'open'), lead('plain', 'open'), member('k2', 'candidate-t', 'partial'), member('k3', 'candidate-t', 'served')]
  const first = issueFeed([], leads, 100)
  assert.deepEqual(first.open.map((o) => o.title), ['candidate-t', 'plain'], 'one issue for the topic, one for the lead with none')
  const topicBody = first.open[0]!.body
  assert.ok(topicBody.includes('https://doi.org/k1') && topicBody.includes('https://doi.org/k2'), 'the topic issue lists every owed lead of it')
  assert.ok(!topicBody.includes('https://doi.org/k3'), 'a served lead of the topic is not listed')
  assert.equal(topicBody.match(/<!-- lead:/g)?.length, 1, 'the topic issue carries one mark, the address of its topic')
  assert.equal(first.open[1]!.body, issueFeed([], [lead('plain', 'open')]).open[0]!.body, 'a lead with no topic keeps the issue it had')

  // the issues opened one per lead before topics: the first of them becomes the topic's issue, the rest close as its duplicates
  // each was opened while its lead was owed, by the feed that knew no topics
  const perLead = (n: number, l: Lead) => ({ number: n, state: 'OPEN', body: issueFeed([], [{ ...l, status: 'open', topic: undefined }]).open[0]!.body })
  const old = [perLead(5, leads[0]!), perLead(7, leads[2]!), perLead(9, leads[3]!)]
  const folded = issueFeed(old, leads, 100)
  assert.deepEqual(folded.open.map((o) => o.title), ['plain'], 'a topic whose leads held issues opens none')
  assert.deepEqual(folded.adopt.map((a) => [a.number, a.title]), [[5, 'candidate-t']], 'the lowest-numbered issue of its leads becomes the topic issue')
  assert.equal(folded.adopt[0]!.body, topicBody)
  assert.deepEqual(folded.duplicate, [{ lead: 'candidate-t', number: 7, of: 5 }, { lead: 'candidate-t', number: 9, of: 5 }], 'every other open issue of its leads closes as a duplicate of it')
  assert.deepEqual(issueFeed(old, leads, 1).duplicate.map((d) => d.number), [7], 'folding is paced by limit like opening')

  // once folded, the topic issue is found again by the topic's address, and a lead's issue left open still folds into it
  const settled = [{ number: 5, state: 'OPEN', body: topicBody }, { number: 7, state: 'OPEN', body: old[1]!.body }]
  const again = issueFeed(settled, leads, 100)
  assert.deepEqual([again.adopt, again.rewrite], [[], []], 'nothing to adopt or rewrite')
  assert.deepEqual(again.duplicate, [{ lead: 'candidate-t', number: 7, of: 5 }])
  const done = issueFeed(settled, leads.map((l) => (l.topic ? { ...l, status: 'served' as const } : l)), 100)
  assert.deepEqual(done.close, [{ lead: 'candidate-t', number: 5, status: 'served' }], 'a topic with no owed lead closes its issue')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: runGithub retitles an adopted issue and closes a folded one as a duplicate through gh. */
test('runGithub retitles an adopted issue and closes a folded one as a duplicate through gh', () => {
  const leads = [member('k1', 'candidate-t', 'open'), member('k2', 'candidate-t', 'open')]
  const perLead = (n: number, l: Lead) => ({ number: n, state: 'OPEN', body: issueFeed([], [{ ...l, topic: undefined }]).open[0]!.body })
  const calls: string[][] = []
  const gh = (args: readonly string[]) => { calls.push([...args]); return { ok: true, out: args[1] === 'list' ? JSON.stringify([perLead(5, leads[0]!), perLead(7, leads[1]!)].map((i) => ({ ...i, labels: [{ name: 'lead' }] }))) : '' } }
  runGithub(gh, leads)
  assert.deepEqual(calls.find((c) => c[1] === 'edit')?.slice(0, 5), ['issue', 'edit', '5', '--title', 'candidate-t'])
  assert.deepEqual(calls.find((c) => c[1] === 'close'), ['issue', 'close', '7', '--duplicate-of', '5'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: issueFeed keeps one of the issues one address holds, an open one first, and closes the other open ones as its duplicates. */
test('issueFeed keeps one of the issues one address holds, an open one first, and closes the other open ones as its duplicates', () => {
  const body = issueFeed([], [lead('a', 'open')]).open[0]!.body
  const twice = issueFeed([{ number: 9, state: 'OPEN', body }, { number: 4, state: 'OPEN', body }, { number: 6, state: 'CLOSED', body }], [lead('a', 'open')], 100)
  assert.deepEqual(twice.open, [], 'a held lead opens nothing')
  assert.deepEqual(twice.duplicate, [{ lead: 'a', number: 9, of: 4 }], 'the open copies close as duplicates of the first; a closed copy stays closed')
  assert.deepEqual(twice.rewrite, [])
  const reopened = issueFeed([{ number: 2, state: 'CLOSED', body }, { number: 5, state: 'OPEN', body }], [lead('a', 'open')], 100)
  assert.deepEqual([reopened.reopen, reopened.duplicate], [[], []], 'an open copy is the issue before a closed one: nothing is reopened to close another')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: runGithub reads every issue back, past the thousand a label search answers, and takes the lead ones. */
test('runGithub reads every issue back, past the thousand a label search answers, and takes the lead ones', () => {
  const body = issueFeed([], [lead('a', 'open')]).open[0]!.body
  const calls: string[][] = []
  const gh = (args: readonly string[]) => {
    calls.push([...args])
    const listed = [{ number: 1, state: 'OPEN', body, labels: [{ name: 'lead' }] }, { number: 2, state: 'OPEN', body: issueFeed([], [lead('b', 'open')]).open[0]!.body, labels: [{ name: 'bug' }] }]
    return { ok: true, out: args[1] === 'list' ? JSON.stringify(listed) : '' }
  }
  const r = runGithub(gh, [lead('a', 'open'), lead('b', 'open')])
  const list = calls.find((c) => c[1] === 'list')!
  assert.ok(!list.includes('--label'), 'the list is not a label search, which GitHub stops at a thousand')
  assert.ok(list.some((a) => a.split(',').includes('labels')), 'it reads each issue\'s labels')
  assert.equal(r.held, 1, 'only an issue labelled lead is held')
  assert.deepEqual(calls.filter((c) => c[0] === 'issue' && c[1] === 'create').map((c) => c[3]), ['b'], 'the unlabelled issue holds no lead')
})
