// Every lead on quantumai.google, its PDFs and the quantumlib repositories, with its status and serving tool: served, partial, blocked (the
// reason dated), out of scope (not technical content) or open; every sitemap page no hand-written lead names is a lead through leads { sitemap }.

import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import * as cirq from '../../../../../../../../9/3/0/a/3/9/2/7/index.ts'
import { recomputeClay } from '../../../../../../../../9/d/1/0/1/4/3/9/index.ts'
import { uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { LEAD_ROWS } from '../../../../../../../../f/3/5/3/8/2/1/2/index.ts'
import { quantumStandardLeads } from '../../../../../../../../d/f/0/d/9/1/3/b/index.ts'

export type LeadStatus = 'served' | 'partial' | 'blocked' | 'out_of_scope' | 'open'

export type Lead = { id: string; source: string; statement: string; status: LeadStatus; tool?: string; reason?: string; lastmod?: string; /** the subject its issue is kept under: the leads of one topic share one issue (issueFeed) */ topic?: string; /** the door that serves it, run as the Payload job qpu-lead-run */ run?: { tool: string; arguments?: Record<string, unknown> } }

/** The door a lead names, by one rule for every lead: its own run when it carries one, else the develop door (leads { develop }) with its
 *  statement as the formula, the door that serves it as the product and its id as the variant. */
const leadRun = (l: Pick<Lead, 'id' | 'statement' | 'tool' | 'run'>): { tool: string; arguments: Record<string, unknown> } => (l.run?.tool ? { tool: l.run.tool, arguments: l.run.arguments ?? {} } : { tool: 'leads', arguments: { develop: { formula: l.statement, product: l.tool ?? 'leads', variant: l.id } } })

/** The leads that run themselves: open, partial or blocked, each by the door the one rule gives it (leadRun), so a lead naming no door of
 *  its own is developed; each run by next as a Payload job. */
export const listRunnableLeads = (leads: readonly Lead[]) => leads.filter((l) => l.status !== 'served' && l.status !== 'out_of_scope' && l.run?.tool !== 'gh').map((l) => ({ lead: l.id, ...leadRun(l) }))

/** The ActionStatusType member a lead's status reads as. schema.org/ActionStatusType names four members; out of scope reads as none, and
 *  no two statuses read as the same member (textbook_lead_action_status). */
const LEAD_ACTION_STATUS: Readonly<Partial<Record<LeadStatus, string>>> = { open: 'PotentialActionStatus', partial: 'ActiveActionStatus', served: 'CompletedActionStatus', blocked: 'FailedActionStatus' }
/** Every lead in one schema: the lead, the run the one rule gives it, and the two framed as a schema.org Action in the terms schema.org/Action
 *  and schema.org/EntryPoint state — actionStatus, the door as instrument, the endpoint that takes the call as target, and a blocked lead's
 *  reason as error. */
export const listLeadActions = (leads: readonly Lead[], endpoint: string) => leads.map((l) => {
  const run = leadRun(l), member = LEAD_ACTION_STATUS[l.status]
  const action = { '@context': 'https://schema.org' as const, '@type': 'Action' as const, '@id': `urn:uuid:${uuid(l.id)}`, identifier: l.id, description: l.statement, ...(member ? { actionStatus: `https://schema.org/${member}` } : {}), instrument: { '@type': 'Thing' as const, name: run.tool }, target: { '@type': 'EntryPoint' as const, urlTemplate: endpoint, httpMethod: 'POST' as const, contentType: 'application/json' as const, encodingType: 'application/json' as const }, ...(l.status === 'blocked' && l.reason ? { error: { '@type': 'Thing' as const, description: l.reason } } : {}) }
  return { lead: l.id, member: member ?? 'none', run, action }
})

// A cleanup lead names what was removed (paths or branches), settled by measuring its absence; this parse is shared by purify and readiness.
export const listCleanupSubjects = (l: Lead): { kind: 'branches' | 'paths'; names: string[] } | null => {
  if (!l.id.startsWith('cleanup-') || l.status !== 'out_of_scope') return null
  const branches = /^git branches (.+)$/.exec(l.source)
  return branches ? { kind: 'branches', names: branches[1]!.split(/,\s*/) } : { kind: 'paths', names: [l.source.split(/\s/)[0]!.replace(/\/$/, '')] }
}



/** The Cirq API symbols the sitemap documents that cirq.ts implements, each with its export; an entry without one is never used. */
const CIRQ_SYMBOLS = TABLES.CIRQ_SYMBOLS as unknown as readonly [symbol: string, exported: string, note: string][]
const CIRQ_EXPORT_ALIASES: Readonly<Record<string, keyof typeof cirq>> = {
  key: 'qubitKey',
  power: 'raiseGate',
  adjoint: 'adjointGate',
  expectation: 'getExpectation',
  Result: 'Simulator',
}
const EXTRA_CIRQ_SYMBOLS: readonly [symbol: string, exported: keyof typeof cirq, note: string][] = [
  ['QuantumVirtualMachine', 'QuantumVirtualMachine', PROSE.quantumProcessingLeads_s1],
  ['exponentiateGate', 'exponentiateGate', 'exp(−iθG) for every gate'],
  ['seededRandom', 'seededRandom', PROSE.quantumProcessingLeads_s2],
  ['PhasedXZGate', 'phasedXZGate', 'Z^{−a} X^x Z^{a+z}: every one-qubit unitary'],
]
const CIRQ_IMPLEMENTED = new Map(
  [...CIRQ_SYMBOLS, ...EXTRA_CIRQ_SYMBOLS]
    .map(([symbol, exported, note]) => [symbol, (exported in cirq ? exported : CIRQ_EXPORT_ALIASES[exported]) ?? '', note] as const)
    .filter(([, exported]) => exported in cirq)
    .map(([symbol, exported, note]) => [symbol, { exported, note }]),
)

/** The paths a hand-written lead names on quantumai.google, so the sitemap's leads do not repeat them. */
const coveredPaths = (): Set<string> => {
  const covered = new Set<string>()
  // every lead Payload holds names the pages it covers, the sitemap's own leads aside (their id is the one sitemapLead builds)
  const own = sitemapLead('', '').id.split(':')[0] + ':'
  for (const lead of LEAD_ROWS.filter((l) => !l.id.startsWith(own))) {
    for (const match of lead.source.matchAll(/quantumai\.google\/([^\s;,()]+)/g)) covered.add(match[1]!.replace(/^static\//, ''))
    if (lead.source === 'quantumai.google') covered.add('')
  }
  return covered
}

const OTHER_VENDORS = TABLES.OTHER_VENDORS as unknown as Record<string, string>

/** The lead one page of the sitemap makes, by what the page is and what this repository implements of it. */
const sitemapLead = (path: string, lastmod: string): Lead => {
  const base = { id: `page:${path || 'home'}`, source: `quantumai.google/${path}`, lastmod }
  const open = (statement: string): Lead => ({ ...base, statement, status: 'open', reason: proseFill(PROSE.quantumProcessingLeads_reason3, lastmod) })
  if (path.startsWith('?hl=')) return { ...base, statement: proseFill(PROSE.quantumProcessingLeads_statement4, path.slice(4)), status: 'out_of_scope', reason: PROSE.quantumProcessingLeads_reason5 }
  if (path === 'robots.txt') return { ...base, statement: 'the crawler rules file', status: 'out_of_scope', reason: 'site plumbing, not content' }
  if (/^google[0-9a-f]+$/.test(path)) return { ...base, statement: 'a site-verification token page', status: 'out_of_scope', reason: 'site plumbing, not content' }
  const reference = /^reference\/(python|cc)\/([^/]+)\/(.+)$/.exec(path)
  if (reference) {
    const [, , pkg, symbol] = reference as unknown as [string, string, string, string]
    if (pkg === 'cirq') {
      const found = CIRQ_IMPLEMENTED.get(symbol)
      if (found) return { ...base, statement: proseFill(PROSE.quantumProcessingLeads_statement6, symbol, found.exported, found.note ? ` (${found.note})` : ''), status: 'served', tool: 'circuit' }
      return open(proseFill(PROSE.quantumProcessingLeads_s7, symbol.replace(/\//g, '.')))
    }
    if (pkg === 'cirq_google') {
      if (symbol === 'Sycamore' || symbol === 'Sycamore23' || symbol === 'devices/known_devices') return { ...base, statement: proseFill(PROSE.quantumProcessingLeads_statement8, symbol.replace(/\//g, '.')), status: 'served', tool: 'processor' }
      return open(proseFill(PROSE.quantumProcessingLeads_s9, symbol.replace(/\//g, '.')))
    }
    if (pkg === 'openfermion') {
      if (symbol === 'transforms/jordan_wigner') return { ...base, statement: PROSE.quantumProcessingLeads_statement10, status: 'served', tool: 'chemistry-simulation' }
      if (symbol === 'chem/MolecularData' || symbol === 'ops/QubitOperator') return { ...base, statement: proseFill(PROSE.quantumProcessingLeads_statement11, symbol.replace(/\//g, '.')), status: 'partial', tool: 'chemistry-simulation', reason: PROSE.quantumProcessingLeads_reason12 }
      return open(proseFill(PROSE.quantumProcessingLeads_s13, symbol.replace(/\//g, '.')))
    }
    if (pkg in OTHER_VENDORS) return { ...base, statement: `API reference of ${pkg}.${symbol.replace(/\//g, '.')}`, status: 'out_of_scope', reason: `${OTHER_VENDORS[pkg]}, not Google Quantum AI's layer` }
    return open(proseFill(PROSE.quantumProcessingLeads_s14, pkg, symbol.replace(/\//g, '.')))
  }
  return open(`the page ${path}`)
}

/** The leads of a sitemap's urls (sitemaps.org: loc, lastmod) that no hand-written lead names, in its sorted order; a url off the site or a
 *  lastmod not a W3C date is refused by name. */
export const sitemapLeads = (urls: readonly { loc: string; lastmod?: string }[]) => {
  const covered = coveredPaths(), site = 'https://quantumai.google/', valid = urls.filter((u) => typeof u?.loc === 'string' && u.loc.startsWith(site) && (u.lastmod === undefined || /^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2}))?$/.test(u.lastmod)))
  const paths = valid.map((u) => [u.loc.slice(site.length), (u.lastmod ?? '').slice(0, 10)] as const).sort((a, b) => (a[0] < b[0] ? -1 : 1))
  return { leads: paths.filter(([p]) => !covered.has(p)).map(([p, d]) => sitemapLead(p, d)), urls: urls.length, covered: paths.filter(([p]) => covered.has(p)).length, refused: urls.filter((u) => !valid.includes(u)).map((u) => String(u?.loc)), theorem: 'textbook_sitemap_leads' }
}

/** Every relation of the Clay register as a lead served by the clay tool, its integers facts for the wave. */
const CLAY_LEADS: readonly Lead[] = recomputeClay().relations.map((r) => ({ id: `clay-${r.name}`, source: proseFill(PROSE.quantumProcessingLeads_source15, r.name), statement: `${r.name}: ${r.statement} = ${r.sides[0]!.value} (${r.bits} bits, seed ${1 + ((r.sides[0]!.value - 1) % 9)})`, status: 'served', tool: 'clay' }))
const STANDARD_LEADS: readonly Lead[] = quantumStandardLeads().map(({ id, source, statement, status, tool, reason, run }) => ({ id, source, statement, status, tool, ...(reason ? { reason } : {}), ...(run ? { run } : {}) }))

// every lead Payload holds, the ones this module computes taking their place: Payload is the source, the generated index its copy
const NON_VERIFIED_LEADS: readonly Lead[] = [
  { id: 'verify-nist-cross-coverage', source: 'NIST ACVP ledger', statement: 'NIST ACVP theorem verify', status: 'open', tool: 'verify', reason: 'NIST unverified' },
  { id: 'verify-cern-cross-coverage', source: 'CERN Open Data', statement: 'CERN Open Data verify', status: 'open', tool: 'verify', reason: 'CERN unverified' },
  { id: 'verify-mathlib-unbound-symbols', source: 'Mathlib ledger', statement: 'Mathlib unbound kernel verify', status: 'open', tool: 'match', reason: 'Mathlib unbound' },
  { id: 'verify-iso-17065-accreditation', source: 'ISO 17065 ledger', statement: 'ISO 17065 state verify', status: 'open', tool: 'verify', reason: 'ISO 17065 open' },
  { id: 'verify-physical-quantum-behaviour', source: 'physical evidence', statement: 'Physical Quantum hardware verify', status: 'open', tool: 'processor', reason: 'quantumBehaviour UNVERIFIED' },
  { id: 'verify-clay-millennium-kernel-and-cmi', source: 'Clay register', statement: 'Clay Millennium CMI verify', status: 'open', tool: 'clay', reason: 'Clay CMI unverified' },
  { id: 'verify-rsa-1000-bit-blind-factoring', source: 'RSA-1000 ledger', statement: 'RSA-1000 blind verify', status: 'open', tool: 'verify', reason: 'RSA blind incomplete' },
  { id: 'verify-quantumlib-and-openalex-gaps', source: 'Quantumlib OpenAlex', statement: 'Quantumlib OpenAlex gap verify', status: 'open', tool: 'leads', reason: 'Quantumlib OpenAlex gaps' },
  { id: 'verify-raid-cnsa3-zero-transmission', source: 'RAID CNSA 3.0', statement: 'RAID CNSA zero-tx verify', status: 'open', tool: 'fold', reason: 'RAID CNSA3 unverified' },
]
const COMPUTED = new Set([...CLAY_LEADS, ...STANDARD_LEADS, ...NON_VERIFIED_LEADS].map((l) => l.id))
// a lead is its id: of the docket's entries for one lead (one per run), the tree carries the first
const byId = (ls: readonly Lead[]): Lead[] => { const seen = new Set<string>(); return ls.filter((l) => (seen.has(l.id) ? false : (seen.add(l.id), true))) }
export const LEADS: readonly Lead[] = byId([...NON_VERIFIED_LEADS, ...LEAD_ROWS.filter((l) => !COMPUTED.has(l.id)), ...CLAY_LEADS, ...STANDARD_LEADS])

/** The leads by status: the counts the leads tool reports. */
export const leadCounts = (leads: readonly Lead[] = LEADS): Record<LeadStatus, number> => {
  const counts: Record<LeadStatus, number> = { served: 0, partial: 0, blocked: 0, out_of_scope: 0, open: 0 }
  for (const l of leads) counts[l.status] += 1
  return counts
}

/** An issue of the repository as gh issue list answers it: the feed reads back the lead each one carries by the lead's address. */
export type HeldIssue = { number: number; state: string; body: string }
const ISSUE_MARK = /<!-- lead:([0-9a-f-]{36}) -->/
/** GitHub issues as the development feed every agent and team works from: one issue for each lead still owed (open, partial or blocked),
 *  found again by the lead's address marked in its body, so a run never opens one twice (textbook_court_audits_repo); an issue whose lead
 *  is served or out of scope is closed, one whose lead is owed again reopened, one whose lead changed rewritten. Opening is paced by limit,
 *  the leads taken in their order, so a run stays inside GitHub's content-creation limits and the next run carries on where it stopped. */
export const issueFeed = (issues: readonly HeldIssue[] = [], leads: readonly Lead[] = LEADS, limit = 100) => {
  const license = TABLES.LICENSE as { spdx: string; url: string }, owed = (l: Lead) => l.status === 'open' || l.status === 'partial' || l.status === 'blocked'
  // one address may hold several issues (a run that could not read them all back opened its lead again): the lowest-numbered open one is its issue, else the lowest-numbered
  const byMark = new Map<string, HeldIssue[]>()
  for (const i of issues) { const at = ISSUE_MARK.exec(i.body)?.[1]; if (!at) continue; const list = byMark.get(at); if (list) list.push(i); else byMark.set(at, [i]) }
  for (const list of byMark.values()) list.sort((a, b) => Number(b.state === 'OPEN') - Number(a.state === 'OPEN') || a.number - b.number)
  const held = new Map([...byMark].map(([at, list]) => [at, list[0]!] as const))
  const body = (l: Lead) => [l.statement, '', ...[['status', l.status], ['reason', l.reason], ['door', l.run ? `${l.run.tool} ${JSON.stringify(l.run.arguments ?? {})}` : l.tool], ['source', l.source], ['licence', `${license.spdx} ${license.url}`]].filter(([, v]) => v).map(([k, v]) => `**${k}** ${v}`), `<!-- lead:${uuid(l.id)} -->`].join('\n')
  // the leads of one topic share one issue: each owed lead of it listed in its own words, the topic's address the issue's one mark
  const topicBody = (key: string, members: readonly Lead[]) =>
    [...members.filter(owed).map((l) => body(l).split('\n').filter((line) => !line.startsWith('**licence**') && !ISSUE_MARK.test(line)).join('\n')), `**licence** ${license.spdx} ${license.url}`, `<!-- lead:${uuid(key)} -->`].join('\n\n')
  const groups = new Map<string, Lead[]>()
  for (const l of leads) { const key = l.topic ? `topic:${l.topic}` : l.id; const at = groups.get(key); if (at) at.push(l); else groups.set(key, [l]) }
  const rows = [...groups].map(([key, members]) => {
    const topic = members[0]!.topic
    const leadIssues = topic ? members.flatMap((l) => byMark.get(uuid(l.id)) ?? []).sort((a, b) => a.number - b.number) : []
    const own = held.get(uuid(key))
    const issue = own ?? leadIssues[0]
    const status = members.every((l) => l.status === 'served') ? 'served' as const : (members.find((l) => !owed(l))?.status ?? members[0]!.status)
    return { key, title: topic ?? members[0]!.id, owed: members.some(owed), status, issue, adopted: !own && issue !== undefined, folded: [...(byMark.get(uuid(key)) ?? []), ...leadIssues].filter((i) => i !== issue && i.state === 'OPEN'), body: topic ? topicBody(key, members) : body(members[0]!) }
  })
  const label = (r: (typeof rows)[number]) => r.title
  const open = rows.filter((r) => r.owed && !r.issue).slice(0, Math.max(0, limit)).map((r) => ({ lead: label(r), title: r.title, body: r.body }))
  const adopt = rows.filter((r) => r.owed && r.adopted).map((r) => ({ lead: label(r), number: r.issue!.number, title: r.title, body: r.body }))
  const duplicate = rows.flatMap((r) => (r.issue ? r.folded.map((i) => ({ lead: label(r), number: i.number, of: r.issue!.number })) : [])).slice(0, Math.max(0, limit))
  const close = rows.filter((r) => !r.owed && r.issue?.state === 'OPEN').map((r) => ({ lead: label(r), number: r.issue!.number, status: r.status }))
  const reopen = rows.filter((r) => r.owed && r.issue && r.issue.state !== 'OPEN').map((r) => ({ lead: label(r), number: r.issue!.number }))
  const rewrite = rows.filter((r) => r.owed && r.issue && !r.adopted && r.issue.body !== r.body).map((r) => ({ lead: label(r), number: r.issue!.number, body: r.body }))
  return { owed: leads.filter(owed).length, held: byMark.size, open, adopt, duplicate, close, reopen, rewrite, left: rows.filter((r) => r.owed && !r.issue).length - open.length, theorem: 'textbook_court_audits_repo' as const }
}

/** The gh command families a lead may run, and the commands refused whatever the family: GitHub is the memory, so tags, releases, issues,
 *  labels, pull request comments, security alerts, rulesets, variables and workflow runs all go through the github workflow once the lead
 *  naming them has landed on main; merging stays with land (after every gate), a secret's value never sits in the tree, and nothing deletes
 *  or archives the repository. */
export const GH_FAMILIES = ['api', 'attestation', 'cache', 'issue', 'label', 'pr', 'release', 'ruleset', 'run', 'variable', 'workflow'] as const
const GH_REFUSED = [['pr', 'merge'], ['repo', 'delete'], ['repo', 'archive'], ['secret'], ['auth']] as const
/** Every gh operation an owed lead names (run: { tool: 'gh', arguments: { args, unless } }): args the command's words, unless an optional gh
 *  read that succeeds once the operation is done, so a run that finds it done holds it and none runs twice (textbook_court_audits_repo). An
 *  operation outside the families, among the refused, deleting a repository through the API, or not a list of words is refused by code. */
export const ghOperations = (leads: readonly Lead[] = LEADS) => {
  const words = (v: unknown): string[] | null => (Array.isArray(v) && v.length > 0 && v.every((w) => typeof w === 'string') ? v as string[] : null)
  const ops = leads.filter((l) => l.run?.tool === 'gh' && (l.status === 'open' || l.status === 'partial' || l.status === 'blocked')).map((l) => {
    const args = words(l.run!.arguments?.args), unless = l.run!.arguments?.unless === undefined ? [] : words(l.run!.arguments?.unless)
    const deletes = !!args && args.some((w, i) => /^(-X|--method)$/.test(w) && args[i + 1]?.toUpperCase() === 'DELETE') && args.some((w) => /^repos\/[^/]+\/[^/]+\/?$/.test(w))
    const refused = !args || !unless ? 'shape' : !(GH_FAMILIES as readonly string[]).includes(args[0]!) ? 'family' : GH_REFUSED.some((r) => r.every((w, i) => args[i] === w)) ? 'refused' : deletes ? 'deletes-repository' : null
    return { lead: l.id, args: args ?? [], unless: unless ?? [], refused }
  })
  return { run: ops.filter((o) => !o.refused), refused: ops.filter((o) => o.refused), families: GH_FAMILIES, theorem: 'textbook_court_audits_repo' as const }
}

/** One gh command: its words in, whether it succeeded and what it printed. */
export type GhRun = (args: readonly string[]) => { ok: boolean; out: string }
/** gh itself, taken from the runtime when the workflow calls (process.getBuiltinModule), so a Worker mounting this module carries none. */
export const ghCli: GhRun = (args) => { const r = (process.getBuiltinModule('node:child_process') as typeof import('node:child_process')).spawnSync('gh', [...args], { encoding: 'utf8' }); return { ok: r.status === 0, out: (r.stdout ?? '') + (r.stderr ?? '') } }
/** The github workflow's run, all of it here and none in the workflow's shell: the label the feed files under, the issues the leads already
 *  have read back, then every issue opened, rewritten, reopened or closed as issueFeed plans, and every gh operation ghOperations lets run,
 *  held where its read finds it done. One step failing never stops the rest; the count of failed steps is what turns the run red. */
export const runGithub = (gh: GhRun = ghCli, leads: readonly Lead[] = LEADS, limit = 100) => {
  gh(['label', 'create', 'lead', '--color', '5319e7', '--description', 'A lead the pipeline owes', '--force'])
  // every issue, read without --label: a label filter is a search, and GitHub answers a search with its first thousand only, so the
  // leads past them read as having no issue and were opened again at every run; the lead ones are taken here by their labels
  const listed = gh(['issue', 'list', '--state', 'all', '--limit', '1000000', '--json', 'number,state,body,labels'])
  if (!listed.ok) throw new Error(listed.out)
  const all = JSON.parse(listed.out) as (HeldIssue & { labels?: { name: string }[] })[]
  const feed = issueFeed(all.filter((i) => (i.labels ?? []).some((l) => l.name === 'lead')), leads, limit), ops = ghOperations(leads)
  const done = [
    ...feed.open.map((o) => ({ lead: o.lead, step: 'open', ...gh(['issue', 'create', '--title', o.title, '--body', o.body, '--label', 'lead']) })),
    ...feed.adopt.map((a) => ({ lead: a.lead, step: 'adopt', ...gh(['issue', 'edit', String(a.number), '--title', a.title, '--body', a.body]) })),
    ...feed.duplicate.map((d) => ({ lead: d.lead, step: 'duplicate', ...gh(['issue', 'close', String(d.number), '--duplicate-of', String(d.of)]) })),
    ...feed.rewrite.map((r) => ({ lead: r.lead, step: 'rewrite', ...gh(['issue', 'edit', String(r.number), '--body', r.body]) })),
    ...feed.reopen.map((r) => ({ lead: r.lead, step: 'reopen', ...gh(['issue', 'reopen', String(r.number)]) })),
    ...feed.close.map((c) => ({ lead: c.lead, step: 'close', ...gh(['issue', 'close', String(c.number), '--reason', c.status === 'served' ? 'completed' : 'not planned']) })),
    ...ops.run.map((o) => (o.unless.length && gh(o.unless).ok ? { lead: o.lead, step: 'held', ok: true, out: '' } : { lead: o.lead, step: 'gh', ...gh(o.args) })),
  ]
  return { owed: feed.owed, held: feed.held, left: feed.left, refused: ops.refused, done, failed: done.filter((d) => !d.ok).length }
}

// a432 = 2⁴ · 3³ is the lead space: four binary dimensions and three ternary read from the lead's fields, so every lead lands in exactly one
// cell by mixed radix; the default cell is the key (or a referrer's address) mod 432 (textbook_lead_cells).
const RADICES = [2, 2, 2, 2, 3, 3, 3] as const
const PLACES = RADICES.map((_, i) => RADICES.filter((__, j) => j < i).reduce((p, r) => p * r, 1))
const CELLS = RADICES.reduce((p: number, r) => p * r, 1)
const DIMENSIONS = [['open', 'closed'], ['code', 'payload'], ['offline', 'online'], ['harmonic', 'gravity'], ['cleanable', 'judgment', 'blocked'], ['high', 'mid', 'low'], ['doubling', 'axis', 'zero']] as const
/** a lead of any docket: the leads tool's, next's, purify's, the entropy stream's, or an Open work item */
export type CellLead = { id: string; statement: string; status: string; source?: string; kind?: string; tool?: string; priority?: 'high' | 'mid' | 'low'; payload?: boolean }
const CLOSED = /^(served|out_of_scope|published|closed|done|settled)$/
const ENTROPY_KINDS = /^(literal|typed-path|cap|clock|duplicate|shape|todo|leak|repeat|address)$/
const GRAVITY_IDS = /^(next-|leak-|unproven-|orphan-|collision-|email-leak|double-escaped|entropy-|e2e-|errors?-)/
const BLOCKER = /\bblocked\b|\bneeds? (?:the |a )?(?:tenant(?:'s)? )?(?:key|token|secret|credential|approval)\b|\bapi key\b|\bunauthori[sz]ed\b|\bforbidden\b|\b(?:401|403|429)\b|\bno key\b/i
const HIGH = /\btop priority\b|\bimportant\b|\burgent\b|\bcritical\b|\basap\b/i
const ONLINE = /https?:\/\/|\b[a-z0-9-]+\.(?:com|org|net|io|dev|google|bg|ai|gov|int|edu)\b/i
const digitsOfCell = (cell: number) => RADICES.map((r, k) => Math.floor(cell / PLACES[k]!) % r)
const labelsOfCell = (cell: number) => digitsOfCell(cell).map((d, k) => DIMENSIONS[k]![d]!).join(' · ')
const digitsOfLead = (l: CellLead): number[] => {
  const closed = CLOSED.test(l.status), source = l.source ?? ''
  const gravity = (!!l.kind && ENTROPY_KINDS.test(l.kind)) || GRAVITY_IDS.test(l.id)
  const blocked = l.status === 'blocked' || (!closed && BLOCKER.test(l.statement))
  const cleanable = !blocked && (gravity || closed)
  const priority = l.priority ?? (HIGH.test(l.statement) ? 'high' : closed ? 'low' : 'mid')
  const root = Number(BigInt(`0x${uuid(l.id).replace(/-/g, '')}`) % 9n)
  return [closed ? 1 : 0, l.payload || /^site\/|payload/i.test(source) ? 1 : 0, ONLINE.test(source) && !/^(src|scripts|docs|site)\//.test(source) ? 1 : 0, gravity ? 1 : 0, blocked ? 2 : cleanable ? 0 : 1, ['high', 'mid', 'low'].indexOf(priority), root === 0 ? 2 : root % 3 === 0 ? 1 : 0]
}
const cellOfLead = (l: CellLead) => digitsOfLead(l).reduce((n, d, k) => n + d * PLACES[k]!, 0)

/** Every lead in its a432 cell: all 432 counted, the filled ones as work clusters, and the values the Clay rosetta reads with their calls. */
export const combineLeads = (leads: readonly CellLead[], referrer?: string) => {
  const byCell = Array.from({ length: CELLS }, () => [] as string[])
  for (const l of leads) byCell[cellOfLead(l)]!.push(l.id)
  const cells = byCell.map((ids, cell) => ({ cell, digits: digitsOfCell(cell), labels: labelsOfCell(cell), count: ids.length, value: ids.length || cell }))
  const hex = (referrer ?? '').replace(/-/g, ''), fromReferrer = /^[0-9a-f]{32}$/i.test(hex)
  const cell = Number((fromReferrer ? BigInt(`0x${hex}`) : 432n) % BigInt(CELLS))
  const filled = cells.filter((c) => c.count > 0)
  const values = [...new Set(filled.map((c) => c.value))].sort((a, b) => a - b), grid = [...new Set(cells.map((c) => c.value))].sort((a, b) => a - b)
  return {
    radices: [...RADICES], places: PLACES, dimensions: DIMENSIONS.map((d) => [...d]), total: CELLS, placed: leads.length, filled: filled.length, empty: CELLS - filled.length, cells,
    clusters: filled.map((c) => ({ ...c, ids: byCell[c.cell]! })).sort((a, b) => b.count - a.count || a.cell - b.cell),
    default: { cell, from: fromReferrer ? 'referrer' : 'a432', labels: labelsOfCell(cell), count: byCell[cell]!.length },
    rosetta: { values, grid, plan: values.map((input) => ({ name: 'run_sequence', arguments: { input } })), conventions: { tree: 'the digital root, 1 + (n − 1) mod 9', unit: PROSE.quantumProcessingLeads_unit16, both: 'seed + reflection ≡ 0 (mod 10)' } },
    theorem: 'textbook_lead_cells',
    says: proseFill(PROSE.quantumProcessingLeads_says17, leads.length, filled.length, CELLS, CELLS - filled.length, cell, labelsOfCell(cell), fromReferrer ? 'the referrer' : 'the a432 key'),
  }
}

// The session door: every user directive of every session decides what is next and how. Pure: the client reads the transcripts and Open work.
const SESSION_RULES: readonly [string, RegExp][] = [
  [PROSE.quantumProcessingLeads_s18, /\bgit (commit|push)\b/],
  ['--no-verify', /--no-verify/],
  ['killing by name', /\b(pkill|killall)\b/],
  ['raw npm or pnpm install', /\b(npm|pnpm)( --dir \S+)? (install|i|add|update)\b/],
  [PROSE.quantumProcessingLeads_s19, /\.replace\([^,]+,\s*['"`][^)]*\$[&'`]/],
  ['raw createEntries from a script', /createEntries/],
]
/** the standing rules every item inherits as its acceptance, never restated per request */
// quality before any lead: cleans, standards fixes, folds and speed come first in every plan
const QUALITY = /\b(clean\w*|fold\w*|dedup\w*|duplicat\w*|standard\w*|style|lint\w*|speed\w*|fast\w*|slow\w*|perform\w*|simplif\w*|consolidat\w*|entropy|refactor\w*|quality|efficien\w*|defragment\w*|remov\w*)\b/i
// a proposal states an act when its title opens on a verb, not on a question word, a pronoun or a link, and names three stems at least
const NOT_AN_ACT = /^(why|how|what|where|when|who|which|is|are|do|does|did|can|could|would|should|shall|will|and|but|or|i|you|we|it|this|that|these|those|there|so|if|then|also|ok|okay|yes|no|now|the|a|an|https?:)\b/i
const STANDING = [PROSE.quantumProcessingLeads_s20, PROSE.quantumProcessingLeads_s21, 'no added collection', PROSE.quantumProcessingLeads_s23, 'a Google CL description', 'measured by the gate', 'recorded in Payload Open work']
const STOP = new Set(PROSE.quantumProcessingLeads_s22.split(' '))
const leadStems = (text: string): Set<string> => new Set(text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !STOP.has(w) && !/^\d+$/.test(w)).map((w) => w.replace(/(?:ings|ing|edly|ed|es|s|ly)$/, (m) => (w.length - m.length >= 4 ? '' : m))))
type Directive = { session: string; at: string; text: string }
export type SessionInput = {
  directives?: Directive[]; answers?: { session: string; at: string; question: string; answer: string }[]
  breaks?: ({ session?: string; tool?: string; text: string } | { rule: string; count: number })[]; errors?: { session?: string; tool: string }[]
  open?: { id: string; title: string; statement?: string; status?: string; createdAt?: string; started?: boolean }[]
  files?: string[]; now?: string
  /** the bytes the quality wave frees (measured from the entropy docket) and the net bytes one predicted file of a lead adds (measured from the history) */
  quality?: { freed: number; cost: number }
  /** the forecast of one commit of one predicted file, in ms, with its 95 % interval (forecast over the commit runs) */
  forecast?: { ms: number; interval?: readonly [number, number] | null }
}
/** The waves as a Routes API route: each wave a leg lasting its longest item, the route their sum; staticDuration the items one after another,
 *  never shorter (textbook_route_waves). Absent without a forecast. */
const routeLeads = (waves: readonly { files: Set<string>; items: readonly { id: string; files: readonly string[] }[] }[], f?: SessionInput['forecast']) => {
  if (!f) return null
  const span = (k: number, x: number) => Math.max(...waves[k]!.items.map((i) => x * Math.max(1, i.files.length))), sum = (x: number) => waves.reduce((n, _, k) => n + span(k, x), 0), s = (ms: number) => `${Math.round(ms / 1000)}s`
  const all = waves.flatMap((w) => w.items).reduce((n, i) => n + f.ms * Math.max(1, i.files.length), 0)
  return { estimated: true as const, legs: waves.map((w, k) => ({ startLocation: w.items[0]!.id, endLocation: w.items.at(-1)!.id, steps: w.items.map((i) => i.id), distance: w.files.size, duration: s(span(k, f.ms)), staticDuration: s(w.items.reduce((n, i) => n + f.ms * Math.max(1, i.files.length), 0)) })), distance: waves.reduce((n, w) => n + w.files.size, 0), duration: s(sum(f.ms)), staticDuration: s(all), interval: f.interval ? [s(sum(f.interval[0])), s(sum(f.interval[1]))] : null, theorem: 'textbook_route_waves' }
}
/** Every directive folded into an Open work item or proposed new; items ranked (started first), routed, given their files and cell, and packed
 *  into parallel waves of disjoint files; a blocker is a probe-closed lead, never a wait (textbook_session_partition). */
export const runSession = (input: SessionInput, route: (statement: string) => { call?: { name: string; arguments: Record<string, unknown> } | null; by?: string } = () => ({})) => {
  const now = Date.parse(input.now ?? '1970-01-01T00:00:00Z')
  const said: Directive[] = [...(input.directives ?? []), ...(input.answers ?? []).map((a) => ({ session: a.session, at: a.at, text: `${a.question} ${a.answer}` }))]
  const items = (input.open ?? []).map((o) => ({ ...o, stems: leadStems(`${o.title} ${o.statement ?? ''}`), folded: [] as Directive[] }))
  const docs = [...items.map((i) => i.stems), ...said.map((d) => leadStems(d.text))]
  const df = new Map<string, number>(); for (const d of docs) for (const w of d) df.set(w, (df.get(w) ?? 0) + 1)
  const idf = (w: string) => Math.log((1 + docs.length) / (1 + (df.get(w) ?? 0)))
  const weight = (s: Set<string>) => [...s].reduce((n, w) => n + idf(w), 0)
  const score = (a: Set<string>, b: Set<string>) => { const shared = [...a].filter((w) => b.has(w)); return shared.length < 2 ? 0 : shared.reduce((n, w) => n + idf(w), 0) / Math.sqrt(weight(a) * weight(b) || 1) }
  const FOLD = 0.3
  const proposals: { stems: Set<string>; title: string; folded: Directive[] }[] = []
  let assents = 0
  for (const d of said) {
    const s = leadStems(d.text)
    if (s.size < 2) { assents += 1; continue }
    const best = items.map((i) => ({ i, v: score(s, i.stems) })).sort((a, b) => b.v - a.v)[0]
    if (best && best.v >= FOLD) { best.i.folded.push(d); continue }
    const near = proposals.map((p) => ({ p, v: score(s, p.stems) })).sort((a, b) => b.v - a.v)[0]
    if (near && near.v >= FOLD) { near.p.folded.push(d); continue }
    proposals.push({ stems: s, title: d.text.split('\n')[0]!.split(/(?<=[.?!])\s/)[0]!.split(/\s+/).filter(Boolean).slice(0, 12).join(' '), folded: [d] })
  }
  // a directive said once in one session was acted on where it was said; said again, in another session or with the user's emphasis, it is work
  const evident = proposals.filter((p) => new Set(p.folded.map((d) => d.session)).size >= 2 || p.folded.some((d) => HIGH.test(d.text)))
  const once = proposals.filter((p) => !evident.includes(p)).reduce((n, p) => n + p.folded.length, 0)
  const fileStems = (input.files ?? []).map((f) => ({ f, s: new Set(f.split('/').pop()!.replace(/([a-z])([A-Z])/g, (_, a: string, b: string) => `${a} ${b}`).toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !/^(test|lean|index|config)$/.test(w)).map((w) => w.replace(/(?:ings|ing|es|s)$/, (m) => (w.length - m.length >= 4 ? '' : m)))) }))
  const fdf = new Map<string, number>(); for (const { s } of fileStems) for (const w of s) fdf.set(w, (fdf.get(w) ?? 0) + 1)
  const files = (stems: Set<string>): string[] => { const scored = fileStems.map(({ f, s }) => ({ f, v: [...s].filter((w) => stems.has(w)).reduce((n, w) => n + Math.log((1 + fileStems.length) / (fdf.get(w) ?? 1)), 0) })); const top = Math.max(0, ...scored.map((x) => x.v)); return top > 0 ? scored.filter((x) => x.v === top).map((x) => x.f) : [] }
  const all = [
    ...items.filter((i) => !CLOSED.test(i.status ?? 'draft')).map((i) => ({ id: i.id, title: i.title, statement: i.statement ?? '', created: i.createdAt ?? null, started: !!i.started, stems: i.stems, folded: i.folded, proposed: false })),
    ...evident.map((p) => ({ id: `proposed-${uuid(p.title)}`, title: p.title, statement: '', created: p.folded.map((d) => d.at).sort()[0] ?? null, started: false, stems: p.stems, folded: p.folded, proposed: true })),
  ].map((i) => {
    const emphatic = HIGH.test(`${i.title} ${i.statement}`) || i.folded.some((d) => HIGH.test(d.text))
    const ageDays = i.created ? Math.max(0, (now - Date.parse(i.created)) / 86_400_000) : 0
    const priority: 'high' | 'mid' | 'low' = emphatic || i.folded.length >= 3 ? 'high' : i.folded.length >= 1 || ageDays >= 1 ? 'mid' : 'low'
    const r = route(`${i.title}. ${i.statement}`)
    const blocked = BLOCKER.test(`${i.title} ${i.statement}`)
    const cell = cellOfLead({ id: i.id, statement: `${i.title} ${i.statement}`, status: 'open', source: 'payload open work', payload: true, priority })
    return {
      id: i.id, title: i.title, kind: QUALITY.test(`${i.title} ${i.statement}`) ? 'quality' as const : 'lead' as const, proposed: i.proposed, act: !i.proposed || (!/\?\s*$/.test(i.title) && !NOT_AN_ACT.test(i.title.trim()) && leadStems(i.title).size >= 3), started: i.started, priority, rank: (emphatic ? 3 : 0) + i.folded.length + ageDays / 7, directives: i.folded.length, sessions: new Set(i.folded.map((d) => d.session)).size,
      how: r.call ?? null, by: r.by ?? null, files: files(i.stems), cell, labels: labelsOfCell(cell),
      blocker: blocked ? { id: `probe-${i.id}`, probe: r.call ?? { name: 'readiness', arguments: {} }, closes: PROSE.quantumProcessingLeads_closes23 } : null,
      acceptance: STANDING,
      evident: [['tests', 'audit'], ['docs page', 'textbook'], ['textbook theorem and example', 'textbook'], ['measure', 'metrics']].map(([what, tool]) => ({ title: `${i.title}: ${what}`, tool })),
    }
  }).sort((a, b) => Number(a.kind === 'lead') - Number(b.kind === 'lead') || Number(b.started) - Number(a.started) || ['high', 'mid', 'low'].indexOf(a.priority) - ['high', 'mid', 'low'].indexOf(b.priority) || a.cell - b.cell || b.rank - a.rank || a.id.localeCompare(b.id))
  // parallel waves of disjoint files: each item in the first wave none of whose items touches its files (an item with no predicted file stands alone)
  // the quality waves first; a lead after them, in a wave only while the bytes the quality wave frees cover its predicted net bytes (the rule folded)
  const freed = input.quality?.freed ?? 0, cost = input.quality?.cost ?? 0
  let owed = 0
  const priced = all.map((i) => { const netBytes = i.kind === 'quality' ? null : cost * Math.max(1, i.files.length); const paid = netBytes === null || owed + netBytes <= freed; if (netBytes !== null && paid) owed += netBytes; return { ...i, netBytes, paid } })
  const waves: { files: Set<string>; items: typeof priced; kind: 'quality' | 'lead' }[] = []
  for (const i of priced.filter((x) => x.paid)) { const keys = i.files.length ? i.files : [`item:${i.id}`]; const w = waves.find((x) => x.kind === i.kind && keys.every((k) => !x.files.has(k))); if (w) { w.items.push(i); for (const k of keys) w.files.add(k) } else waves.push({ files: new Set(keys), items: [i], kind: i.kind }) }
  const breaks: Record<string, number> = Object.fromEntries(SESSION_RULES.map(([r]) => [r, 0]))
  for (const b of input.breaks ?? []) { if ('rule' in b) { if (b.rule in breaks) breaks[b.rule]! += b.count; continue } for (const [r, re] of SESSION_RULES) if (re.test(b.text)) breaks[r]! += 1 }
  const errorsByTool: Record<string, number> = {}; for (const e of input.errors ?? []) errorsByTool[e.tool] = (errorsByTool[e.tool] ?? 0) + 1
  const folded = items.reduce((n, i) => n + i.folded.length, 0), proposedCount = evident.reduce((n, p) => n + p.folded.length, 0)
  return {
    directives: { total: said.length, sessions: new Set(said.map((d) => d.session)).size, folded, proposed: proposedCount, once, assents, answers: (input.answers ?? []).length },
    breaks, errors: { total: (input.errors ?? []).length, byTool: errorsByTool },
    items: priced, quality: { items: priced.filter((i) => i.kind === 'quality').length, waves: waves.filter((w) => w.kind === 'quality').length, freed, cost, owed, unpaid: priced.filter((i) => !i.paid).length }, proposed: all.filter((i) => i.proposed).length, started: all.filter((i) => i.started).length, blockers: all.filter((i) => i.blocker).length,
    waves: waves.map((w, k) => ({ wave: k + 1, kind: w.kind, head: w.items[0]!.id, items: w.items.map((i) => i.id) })),
    route: routeLeads(waves, input.forecast),
    next: waves.map((w, k) => ({ wave: k + 1, item: w.items[0]!.title, how: w.items[0]!.how })),
    theorem: 'textbook_session_partition',
    says: proseFill(PROSE.quantumProcessingLeads_says24, said.length, new Set(said.map((d) => d.session)).size, folded, proposedCount, evident.length, once, assents, priced.filter((i) => i.paid).length, waves.length, waves.filter((w) => w.kind === 'quality').length, priced.filter((i) => !i.paid).length),
  }
}
