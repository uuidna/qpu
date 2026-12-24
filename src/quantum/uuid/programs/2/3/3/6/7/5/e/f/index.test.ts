// ISO/IEC/IEEE 29119-3 test cases for the claims run: the searches sealed once answered, OpenAlex's refusals handled by their reason,
// every theorem claimed in the author's interest as far as the law carries it, and every work under the author's ORCID discovered and claimed.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CLAIMABLE, AUTHORSHIP_GROUNDS, DISCLOSURE_GROUNDS, PRECEDENCE_GROUNDS, claimLeads, claimWorks, connectWorks, listClaims, meaningsOf, planDiscovery, queryOf, readDiscovery, runClaims, runReferences, standardWords, type VerifiedRecord } from './index.ts'
import { CLAIMS, CONNECTIONS, RECORD, WORKS } from '../../../../../../../../7/2/b/f/9/7/c/c/index.ts'
import { TEXTBOOK_THEOREMS } from '../../../../../../../../3/4/7/e/0/c/e/0/index.ts'
import { LEAD_ROWS } from '../../../../../../../../f/3/5/3/8/2/1/2/index.ts'
import { addressOf } from '../../../../../../../../a/1/d/e/a/c/c/2/index.ts'
import { hex, sha256 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'

const page = (results: unknown[], count = results.length) => ({ id: 'works:1', status: 200, text: JSON.stringify({ meta: { count }, results }) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a run asks only what is unsealed, and always the discovery under the author's ORCID. */
test('a run asks only what is unsealed, and always the discovery under the author\'s ORCID', () => {
  const r = runClaims() as { requestList: { id: string; url: string; bearer?: string }[]; sealed: number }
  // a claim whose theorem the kernel no longer holds is pruned by the claims generator: the failure names that door call, so the pipeline fixes it
  const orphaned = CLAIMS.filter((c) => !CLAIMABLE.some((t) => t.key === c.theorem)).map((c) => c.theorem)
  if (orphaned.length) console.log(`FIX ${JSON.stringify({ tool: 'textbook', arguments: { scripts: { claims: true } } })}`)
  assert.deepEqual(orphaned, [])
  // a claim is sealed when its query is the one asked of the theorem it claims, among every theorem the claims are made of (CLAIMABLE)
  const sealed = CLAIMS.filter((c) => c.status !== 'unasked' && (c.kind === 'own' || c.query === queryOf(CLAIMABLE.find((t) => t.key === c.theorem)!))).length
  assert.equal(r.sealed, sealed)
  assert.equal(r.requestList[0]!.id, 'works:1')
  assert.ok(r.requestList[0]!.url.includes('filter=author.orcid:0009-0000-7312-9778'))
  assert.ok(r.requestList.every((q) => q.bearer === 'OPENALEX_API_KEY'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a rate refusal is asked again after OpenAlex's wait; a spent budget ends the run. */
test('a rate refusal is asked again after OpenAlex\'s wait; a spent budget ends the run', () => {
  const refresh = runClaims(undefined, 0, true) as { requestList: { id: string }[] }
  const first = refresh.requestList.find((q) => q.id !== 'works:1')!
  const rate = runClaims([page([]), { id: first.id, status: 429, text: JSON.stringify({ reason: 'first_dollar', retryAfter: 120 }) }], 0, true) as { requestList?: unknown[]; retry?: { says: string }[]; waitMs?: number; kept?: unknown[] }
  assert.ok(Array.isArray(rate.retry) && rate.retry.some((x) => x.says.includes('first_dollar')))
  assert.equal(rate.waitMs, 120_000)
  assert.equal(rate.kept!.length, 1)
  const spent = runClaims([page([]), { id: first.id, status: 429, text: JSON.stringify({ reason: 'daily_budget' }) }], 0, true) as { retry?: unknown; budget: { spent: boolean; resets: string } | null; owed: string[] }
  assert.equal(spent.retry, undefined)
  assert.deepEqual(spent.budget, { spent: true, resets: 'midnight UTC' })
  assert.ok(spent.owed.includes(first.id))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every theorem's authorship is claimed; precedence holds unless a confirmed earlier work states it. */
test('every theorem\'s authorship is claimed; precedence holds unless a confirmed earlier work states it', () => {
  const general = TEXTBOOK_THEOREMS.find((t) => CLAIMS.find((c) => c.theorem === t.key)?.kind === 'general')!
  const record: VerifiedRecord = { doi: '10.5281/zenodo.22700098', openalex: 'W1', date: '2026-09-11', verifiedBy: 'openalex' }
  const answer = { id: general.key, status: 200, text: JSON.stringify({ results: [] }) }
  assert.deepEqual(listClaims([answer]).find((c) => c.theorem === general.key)!.precedence, { holds: null, pending: 'record' })
  const plain = listClaims([answer], [], record).find((c) => c.theorem === general.key)!
  assert.equal(plain.disclosure.date, '2026-09-11')
  assert.deepEqual(plain.authorship.grounds, AUTHORSHIP_GROUNDS)
  assert.equal(plain.precedence.holds, true)
  assert.deepEqual(plain.disclosure.grounds, DISCLOSURE_GROUNDS)
  assert.equal(plain.disclosure.priority, true)
  const confirmed = listClaims([answer], [{ theorem: general.key, doi: '10.1/earlier', by: 'a reader' }], record).find((c) => c.theorem === general.key)!
  assert.deepEqual(confirmed.precedence, { holds: false, yieldsTo: '10.1/earlier', by: 'a reader' })
  assert.equal(confirmed.authorship.object, 'expression')
  assert.equal(confirmed.disclosure.priority, false)
  const unasked = listClaims([], [], record).find((c) => c.theorem === general.key)!
  assert.deepEqual(unasked.precedence, { holds: null, pending: 'search' })
  for (const c of CLAIMS) { assert.equal(c.authorship.author, 'Tsvetan Rouschev'); if (c.precedence.holds === true) assert.deepEqual(c.precedence.grounds, PRECEDENCE_GROUNDS) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the works under the author's ORCID are discovered once each, and each claimed with its grace day. */
test('the works under the author\'s ORCID are discovered once each, and each claimed with its grace day', () => {
  const zenodo = { source: { display_name: 'Zenodo', type: 'repository' } }
  const found = readDiscovery([page([{ id: 'W2', doi: 'https://doi.org/10.5281/zenodo.22700098', title: 'QPU', type: 'software', publication_date: '2026-09-11', locations: [zenodo] }, { id: 'W1', doi: 'https://doi.org/10.1/x', title: 'x', type: 'preprint', publication_date: '2026-08-04', locations: [zenodo, { source: { display_name: 'A journal', type: 'journal' } }] }, { id: 'W1', doi: 'https://doi.org/10.1/x', publication_date: '2026-08-04' }]).text])
  assert.equal(found.works.length, 2)
  assert.deepEqual(found.works.map((w) => [w.openalex, w.namedByTree]), [['W1', false], ['W2', true]])
  assert.deepEqual(found.works[0]!.repositories, ['Zenodo'])
  const [first] = claimWorks(found.works)
  assert.equal(first!.disclosure.from, '2026-08-04')
  assert.equal(first!.disclosure.usGraceUntil, '2027-08-04')
  assert.equal(first!.disclosure.europeanGrace, 0)
  assert.equal(planDiscovery(2).url.includes('page=2'), true)
  assert.ok(WORKS.length >= 3 && WORKS.every((w) => w.authorship.author === 'Tsvetan Rouschev'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: what connects the works is read only from the source: shared repositories, topics and citations. */
test('what connects the works is read only from the source: shared repositories, topics and citations', () => {
  const w = (openalex: string, repositories: string[], topics: string[], cites: string[] = []) => ({ doi: null, openalex, title: '', type: '', date: '2026-01-01', repositories, topics, cites, namedByTree: false })
  const c = connectWorks([w('W1', ['Zenodo'], ['Quantum', 'Algebra']), w('W2', ['Zenodo', 'arXiv'], ['Quantum'], ['W1', 'W9'])])
  assert.deepEqual(c.repositories, ['Zenodo'])
  assert.deepEqual(c.topicsInAll, ['Quantum'])
  assert.deepEqual(c.topics, [{ name: 'Quantum', works: 2 }, { name: 'Algebra', works: 1 }])
  assert.deepEqual(c.citations, [{ from: 'W2', to: 'W1' }])
  assert.deepEqual(connectWorks([]), { orcid: null, works: 0, repositories: [], topicsInAll: [], topics: [], citations: [] })
  assert.ok(RECORD === null || RECORD.verifiedBy === 'openalex')
  assert.equal(CONNECTIONS.works, WORKS.length)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: code and file names are read in their standard words, and only custom entropy is left out. */
test('code and file names are read in their standard words, and only custom entropy is left out', () => {
  assert.equal(standardWords('see `Fintype.card_sum` in src/quantum/uuid/programs/2/3/3/6/7/5/e/f/index.ts'), 'see fintype card sum in src quantum uuid programs index ts')
  assert.equal(standardWords('getAccessToken of 07ad7a89-b700-14bd-9fb6-aed470caba92 on 105 qubits'), 'get access token of on 105 qubits')
  const t = { key: 'textbook_integrations_are_thirty_five', says: 'a keyed integrations and b open ones make a + b, the cardinality of a disjoint union. From Mathlib\'s `Fintype.card_sum` and `Fintype.card_fin`' }
  assert.deepEqual(meaningsOf(t), ['keyed integrations and open ones make the cardinality of disjoint union', "from mathlib's fintype card sum and fintype card fin", 'integrations are thirty five'])
  assert.equal(queryOf(t), "(keyed integrations and open ones make the cardinality of disjoint union) OR (from mathlib's fintype card sum and fintype card fin) OR (integrations are thirty five)")
  assert.ok(meaningsOf({ key: 'lone', says: 'a' }).every((m) => m.length > 0))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every claim records the query it was searched with, so only a changed meaning is asked again. */
test('every claim records the query it was searched with, so only a changed meaning is asked again', () => {
  const r = runClaims() as { requestList: { id: string }[] }
  const changed = r.requestList.filter((q) => q.id !== 'works:1')
  // a theorem the kernel holds is asked when its query changed or it was never searched: every claimable theorem, not the textbook's alone
  for (const q of changed) assert.notEqual(CLAIMS.find((c) => c.theorem === q.id)?.query, queryOf(CLAIMABLE.find((t) => t.key === q.id)!))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the leads are found from what the source returned, one per unnamed work and per candidate. */
test('the leads are found from what the source returned, one per unnamed work and per candidate', () => {
  const work = { doi: '10.5281/zenodo.1', openalex: 'W1', title: 'A work', type: 'software', date: '2026-08-04', repositories: ['Zenodo'], topics: [], cites: [], namedByTree: false }
  const claim = listClaims([{ id: TEXTBOOK_THEOREMS[0]!.key, status: 200, text: '{}' }]).find((c) => c.kind === 'general') ?? CLAIMS.find((c) => c.kind === 'general')!
  const withCandidate = { ...claim, status: 'candidate' as const, candidates: [{ doi: '10.1/prior', title: 'Prior', date: '2020-01-01', shared: 3, meaning: 'm' }] }
  const none = claimLeads([], [], null)
  assert.deepEqual(none.map((l) => l.id), ['claims-record-unverified'])
  const leads = claimLeads([withCandidate], [work, { ...work, openalex: 'W2', doi: '10.5281/zenodo.2', namedByTree: true }], { doi: '10.5281/zenodo.22700098', openalex: 'W0', date: '2026-09-11', verifiedBy: 'openalex' })
  assert.deepEqual(leads.map((l) => l.id).sort(), [`candidate-${withCandidate.theorem.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-10-1-prior`, 'work-10-5281-zenodo-1'].sort())
  assert.ok(leads.every((l) => l.status === 'open' && l.run?.tool === 'textbook'))
  // every candidate of one theorem shares the theorem's topic, so its issue is one, listing each candidate (issueFeed)
  const two = claimLeads([{ ...withCandidate, candidates: [...withCandidate.candidates, { ...withCandidate.candidates[0]!, doi: '10.1/later' }] }], [], null).filter((l) => l.id.startsWith('candidate-'))
  assert.deepEqual([...new Set(two.map((l) => l.topic))], [`candidate-${withCandidate.theorem.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`])
  assert.equal(two.length, 2)
})

// OpenAlex's answers to the reference requests as recorded on 2026-12-05, cut to the works the decisions read
const author = { id: 'https://openalex.org/A5147588504', display_name: 'Tsvetan Rouschev', orcid: 'https://orcid.org/0009-0000-7312-9778' }
const RECORDED: Record<string, unknown> = {
  records: { meta: { count: 2 }, results: [{ id: 'https://openalex.org/W7172414958', authorships: [{ author }] }, { id: 'https://openalex.org/W7172265554', authorships: [{ author }] }] },
  citers: { meta: { count: 3 }, results: [{ id: 'https://openalex.org/W7172414958', authorships: [{ author }] }, { id: 'https://openalex.org/W7212369974', authorships: [{ author }] }, { id: 'https://openalex.org/W9', authorships: [{ author: { id: 'https://openalex.org/A1', display_name: 'Another' } }] }] },
  kolyvagin: { meta: { count: 1 }, results: [{ id: 'https://openalex.org/W2001247847', title: 'FINITENESS OF $ E(\\mathbf{Q})$ AND $ \\textrm{Ø}(E,\\mathbf{Q})$ FOR A SUBCLASS OF WEIL CURVES', publication_year: 1989, primary_location: { source: { display_name: 'Mathematics of the USSR-Izvestiya' } }, authorships: [{ author: { display_name: 'V. A. Kolyvagin' } }] }] },
  zeta: { meta: { count: 2 }, results: [{ id: 'https://openalex.org/W7201862493', title: 'Computational Verification of First 10^13 Zeros on Critical Line, Yet Riemann Hypothesis Unproven', publication_date: '2026-08-07' }, { id: 'https://openalex.org/W7242447993', title: 'First Distance-13 Binary Quantum Error-Correcting Code World Records: Pure [[62, 10, 13]]_2', publication_date: '2026-12-04' }] },
}
type Asked = { id: string; url: string; method: string; accept: string; bearer?: string }
const recorded = (q: Asked, body = RECORDED[q.id.slice(q.id.indexOf('#') + 1)]) => ({ ...q, status: 200, text: JSON.stringify(body) })
const sealOf = (a: { url: string; text: string }) => `${addressOf({ url: a.url })} sha256:${hex(sha256(new TextEncoder().encode(a.text)))}`

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the references door plans each OpenAlex request with the agents' key named, never held. */
test('the references door plans each OpenAlex request with the agents\' key named, never held', () => {
  const r = runReferences() as { requestList: Asked[] }
  assert.deepEqual(r.requestList.map((q) => q.id), ['openalex-citers-clay-2026-08-04#records', 'openalex-citers-clay-2026-08-04#citers', 'openalex-kolyvagin-1988#kolyvagin', 'openalex-zeta-zeros-1e13#zeta'])
  for (const q of r.requestList) { assert.equal(q.bearer, 'OPENALEX_API_KEY'); assert.equal(q.method, 'GET'); assert.ok(q.url.startsWith('https://api.openalex.org/works?')); assert.ok(!/api_key|Bearer/i.test(q.url)) }
  assert.ok(r.requestList[1]!.url.includes('filter=cites:W7172265554|W7172414958'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: each lead is decided from the answers, its reason naming every sealed answer it read. */
test('each lead is decided from the answers, its reason naming every sealed answer it read', () => {
  const asked = (runReferences() as { requestList: Asked[] }).requestList, answers = asked.map((q) => recorded(q))
  const r = runReferences(answers) as { decided: { id: string; status: string; reason: string; statement: string }[]; owed: string[] }
  assert.deepEqual(r.owed, [])
  const by = new Map(r.decided.map((l) => [l.id, l]))
  const citers = by.get('openalex-citers-clay-2026-08-04')!
  assert.equal(citers.status, 'served')
  assert.match(citers.reason, /3 work\(s\) citing/); assert.match(citers.reason, /2 of them sharing/)
  const koly = by.get('openalex-kolyvagin-1988')!
  assert.equal(koly.status, 'partial')
  assert.match(koly.reason, /W2001247847/); assert.match(koly.reason, /1989/)
  const zeta = by.get('openalex-zeta-zeros-1e13')!
  assert.equal(zeta.status, 'blocked')
  assert.match(zeta.reason, /W7201862493 2026-08-07/)
  assert.doesNotMatch(zeta.reason, /W7242447993/)
  // each decision names the address the runner sealed its answer under, with the SHA-256 of what came back
  for (const a of answers) assert.ok(by.get(a.id.slice(0, a.id.indexOf('#')))!.reason.includes(sealOf(a)))
  // every other field of the lead is kept as recorded: only the verdict changes
  for (const l of r.decided) assert.equal(l.statement, LEAD_ROWS.find((x) => x.id === l.id)!.statement)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a cited work with year and venue matching is served; a rate refusal is asked again. */
test('a cited work with year and venue matching is served; a rate refusal is asked again', () => {
  const asked = (runReferences() as { requestList: Asked[] }).requestList
  const k = RECORDED.kolyvagin as { results: Record<string, unknown>[] }
  const exact = runReferences(asked.map((q) => q.id.endsWith('#kolyvagin') ? recorded(q, { ...k, results: [{ ...k.results[0], publication_year: 1988 }] }) : recorded(q))) as { decided: { id: string; status: string }[] }
  assert.equal(exact.decided.find((l) => l.id === 'openalex-kolyvagin-1988')!.status, 'served')
  const rate = runReferences(asked.map((q) => q.id.endsWith('#zeta') ? { ...q, status: 429, text: JSON.stringify({ reason: 'rate', retryAfter: 2 }) } : recorded(q))) as { requestList: Asked[]; retry: { says: string }[]; kept: unknown[]; waitMs: number }
  assert.deepEqual(rate.requestList.map((q) => q.id), ['openalex-zeta-zeros-1e13#zeta'])
  assert.equal(rate.kept.length, 3); assert.equal(rate.waitMs, 2000)
  const spent = runReferences(asked.map((q) => q.id.endsWith('#zeta') ? { ...q, status: 429, text: JSON.stringify({ reason: 'daily_budget' }) } : recorded(q))) as { decided: { id: string }[]; owed: string[] }
  assert.deepEqual(spent.owed, ['openalex-zeta-zeros-1e13#zeta'])
  assert.deepEqual(spent.decided.map((l) => l.id).sort(), ['openalex-citers-clay-2026-08-04', 'openalex-kolyvagin-1988'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the committed lead record holds the three leads decided from sealed answers. */
test('the committed lead record holds the three leads decided from sealed answers', () => {
  for (const id of ['openalex-citers-clay-2026-08-04', 'openalex-kolyvagin-1988', 'openalex-zeta-zeros-1e13']) {
    const l = LEAD_ROWS.find((x) => x.id === id)!
    assert.notEqual(l.status, 'open', id)
    assert.match(l.reason ?? '', /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12} sha256:[0-9a-f]{64}/, id)
  }
})
