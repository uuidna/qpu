// The flow toolbox: what `npm run next` used to do in scripts, as tools. Each is two-phase and pure: called without answers
// it says what to fetch; called with answers it reads them into data and a page. The client between the phases is thin and
// host-agnostic: it fetches what it is told, asks the doors discovery found, and writes what comes back. clone { toolbox:
// 'flow' } runs the toolbox's cross-test.
import { CLAY_RELATIONS } from '../../../../../../../../1/f/2/7/c/5/1/c/index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { getInteger, writeInteger } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { defineTool, isObj, type Toolbox, type Context } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { createDiscoveryRequests, leadDecode, listFollowUps, getDiscovery, getDiscoveryPage, textbookUpgrade, DEFAULT_MCP_HOSTS, UNIT_MCP, QPU_MCP, createRegistryRequests, listRelatedServers, createSearchRequest, listRegistryServers, createPageRequests, readPages, PAGE_TERMS, rpcBody, type Answer, type Discovery } from '../../../../../../../../c/7/b/f/7/4/4/1/index.ts'
import { asRequest, createWaveRequests, getWave, getWavePage, toAskAgain, unsealed, verifiedIndex, type WaveResult } from '../../../../../../../../a/1/d/e/a/c/c/2/index.ts'
import { followWave, processPhysics } from '../../../../../../../../9/0/e/0/c/2/f/4/index.ts'
import { indexPages, judgeLead, listSources, planBorder, getBorder, getReadinessPage, type BorderAnswer, type UnitAnswers } from '../../../../../../../../d/f/6/c/1/f/7/7/index.ts'
import { PRODUCT_AUDIT_SUITES, catalogInteract, catalogMcpTools, catalogNist, catalogOrder, catalogProduct, catalogSeeds, catalogSummary, runProductAuditSuites } from '../../../../../../../../3/2/7/5/4/2/0/1/index.ts'
import { ecommerceSeoMcp } from '../../../../../../../../seo/index.ts'
import { imagineLeads, getImaginePage, claySession, allAsUuid, integerLlm, imagineClayNext, imagineNilGame } from '../../../../../../../../9/c/3/d/1/3/4/3/index.ts'
import { block, canonicalText, seal, uuid, LEAN_REGISTER } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { runFlowSelftest } from '../../../../../../../../b/4/c/5/f/2/d/e/index.ts'
import { createMatcher } from '../../../../../../../../a/b/d/6/b/2/4/4/index.ts'
import { VERIFIERS } from '../../../../../../../../d/e/5/c/7/c/2/a/index.ts'
import { flowWidget } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'
import { createE2eRequests, decodeE2e, getE2ePage, hash as e2eHash, tree, type E2eAnswer } from '../../../../../../../4/1/9/b/9/0/e/index.ts'
import { standardsSeeds } from '../../../../../../../../8/c/0/d/7/7/7/4/index.ts'
import { TENANTS } from '../../../../../../../../3/a/4/f/9/2/3/c/index.ts'
import { clock, stamp } from '../../../../../../../../clock/index.ts'
import { callEnvelope } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { coordinate, usageReport } from '../../../../../../../../b/c/5/7/4/c/5/b/index.ts'

const BLOCK_IDS = new WeakMap<readonly unknown[], { example: string; id: string | undefined }[]>()
/** Every example's block address, once per examples registry: the core's pure function of tool and arguments, no replay. */
const listBlockIds = (ctx: Context) => { const found = BLOCK_IDS.get(ctx.examples); if (found) return found; const ids = ctx.examples.filter((e) => e.tool !== 'audit' && !['readiness', 'imagine', 'discover', 'wave'].includes(e.tool)).map((e) => ({ example: e.id, id: block(e.tool, e.arguments, null, '', '').id })); BLOCK_IDS.set(ctx.examples, ids); return ids }

const discover = defineTool('flow', {
  name: 'discover',
  description: PROSE.quantumProcessingToolboxesFlow_description2,
  inputSchema: { type: 'object', properties: { search: { type: 'object', description: '{ query, limit? }: the words a user types, asked of the official MCP registry online (one public GET, the limit within the registry\'s page of one hundred); with answers, the servers found, each installable one naming its install door, extend { install }' }, pages: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingToolboxesFlow_descriptionPages }, terms: { type: 'array', items: { type: 'string' }, default: PAGE_TERMS, description: PROSE.quantumProcessingToolboxesFlow_descriptionTerms }, quotes: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingToolboxesFlow_descriptionQuotes }, date: { type: 'string', description: PROSE.quantumProcessingToolboxesFlow_descriptionDate }, lead: { type: 'string', description: PROSE.quantumProcessingToolboxesFlow_description3 }, statement: { type: 'string', description: PROSE.quantumProcessingToolboxesFlow_description4 }, mcpHosts: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingToolboxesFlow_description5 }, auth: { type: 'object', description: PROSE.quantumProcessingToolboxesFlow_description6 }, answers: { type: 'array', items: { type: 'object' }, description: PROSE.quantumProcessingToolboxesFlow_description7 } } },
  run: (args, ctx) => {
    // a search typed by a user: the registry asked online by those words, then its answer read into servers, each installable one with its install door
    if (isObj(args.search)) {
      const s = args.search as { query?: unknown; limit?: unknown }
      const request = createSearchRequest(String(s.query ?? ''), typeof s.limit === 'number' ? s.limit : 10)
      if (!Array.isArray(args.answers)) return { phase: 'search' as const, query: request.query, limit: request.limit, requests: 1, requestList: [request], theorem: 'textbook_mcp_search_limit', note: PROSE.quantumProcessingToolboxesFlow_note8 }
      const read = listRegistryServers(args.answers as { status: number; text: string }[])
      return { phase: 'servers' as const, query: request.query, limit: request.limit, ...read, servers: read.servers.length, serverList: read.servers, theorem: 'textbook_mcp_search_limit', says: proseFill(PROSE.quantumProcessingToolboxesFlow_says9, read.servers.length, request.query, read.installable) }
    }
    // pages read as leads: each address asked once by the client, then each answer read into one lead, the page's own sentences or why it was not read
    if (Array.isArray(args.pages)) {
      const pages = args.pages.map(String), requests = createPageRequests(pages)
      if (!Array.isArray(args.answers)) return { phase: 'pages' as const, requests: requests.length, requestList: requests, theorem: 'textbook_pages_read_or_unread', note: PROSE.quantumProcessingToolboxesFlow_notePages }
      const terms = Array.isArray(args.terms) && args.terms.length ? args.terms.map(String) : PAGE_TERMS
      const read = readPages(pages, args.answers as { id?: string; url?: string; status?: number; text?: string; location?: string }[], terms, typeof args.date === 'string' ? args.date : stamp().slice(0, 10), typeof args.quotes === 'number' && args.quotes >= 1 ? Math.floor(args.quotes) : undefined)
      const held = new Map(ctx.leads.map((l) => [l.id, l]))
      const add = read.leads.filter((l) => !held.has(l.id)), changed = read.leads.filter((l) => held.has(l.id) && held.get(l.id)!.statement !== l.statement), same = read.leads.filter((l) => held.has(l.id) && held.get(l.id)!.statement === l.statement)
      return { phase: 'read' as const, ...read, add: add.map((l) => l.id), changed: changed.map((l) => l.id), same: same.map((l) => l.id), ...(add.length ? { record: { tool: 'textbook', arguments: { scripts: { leadsIndex: { add } } } } } : {}), theorem: 'textbook_pages_read_or_unread', says: proseFill(PROSE.quantumProcessingToolboxesFlow_saysPages, read.pages, read.read, read.unread, add.length, changed.length) }
    }
    // leads first: a lead's words asked of the public MCP registry before any guess; with the registry's answers, the servers related to it and the request that extends each through this catalogue
    if (typeof args.lead === 'string') {
      const lead = ctx.leads.find((l) => l.id === args.lead) ?? (typeof args.statement === 'string' ? { id: args.lead, statement: args.statement } : null)
      if (!lead) throw new Error(proseFill(PROSE.quantumProcessingToolboxesFlow_s10, args.lead))
      if (!Array.isArray(args.answers)) { const requests = createRegistryRequests(lead); return { phase: 'registry' as const, lead: lead.id, words: [...new Set(requests.filter((r) => r.accept === 'application/json').map((r) => r.word))], directories: [...new Set(requests.map((r) => r.directory))], requests: requests.length, requestList: requests, note: PROSE.quantumProcessingToolboxesFlow_note11 } }
      const related = listRelatedServers(lead.id, args.answers as { id: string; word?: string; status: number; text: string }[])
      return { phase: 'related' as const, ...related, servers: related.servers.length, serverList: related.servers, extendRequests: related.extend.length, extendList: related.extend, leads: related.servers.length ? [] : [{ id: `no-related-mcp-${lead.id}`, statement: proseFill(PROSE.quantumProcessingToolboxesFlow_statement12, lead.id, createRegistryRequests(lead).map((r) => r.word).join(', ')), status: 'open', reason: PROSE.quantumProcessingToolboxesFlow_reason13 }] }
    }
    const hosts = Array.isArray(args.mcpHosts) ? args.mcpHosts.map(String) : DEFAULT_MCP_HOSTS
    if (!Array.isArray(args.answers)) { const requests = createDiscoveryRequests(hosts, VERIFIERS, (args.auth && typeof args.auth === 'object' ? args.auth : {}) as Record<string, string>); const lead = leadDecode(); const upgrade = textbookUpgrade(); return { phase: 'requests' as const, lead, upgrade, requests: requests.length, requestList: requests, says: lead.advantage ? proseFill(PROSE.quantumProcessingToolboxesFlow_s14, lead.searched, upgrade.kernel, upgrade.awaiting, upgrade.uncovered, upgrade.novelties) : PROSE.quantumProcessingToolboxesFlow_s15 } }
    const answers = args.answers as Answer[]
    const followUps = listFollowUps(answers)
    if (followUps.length) return { phase: 'follow-ups' as const, requests: followUps.length, requestList: followUps }
    const discovery = getDiscovery(answers, VERIFIERS)
    return { phase: 'discovery' as const, hosts: discovery.hosts.length, doors: discovery.doors.length, statementVerdict: discovery.capabilities.statementVerdict.length, leads: discovery.leads.length, discovery, page: getDiscoveryPage(discovery, stamp()) }
  },
  widget: flowWidget,
})

const e2e = defineTool('flow', {
  name: 'e2e',
  description: PROSE.quantumProcessingToolboxesFlow_description16,
  inputSchema: { type: 'object', properties: { standards: { type: 'boolean', description: PROSE.quantumProcessingToolboxesFlow_description17 }, audit: { description: 'E2E product audit suites' }, hosts: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingToolboxesFlow_description18 }, tools: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingToolboxesFlow_description19 }, answers: { type: 'array', items: { type: 'object' } } } },
  run: (args, ctx) => {
    if (args.standards === true) return standardsSeeds() as never
    if (args.audit !== undefined) {
      const selectedSuites = args.audit === true
        ? [...PRODUCT_AUDIT_SUITES]
        : typeof args.audit === 'string'
          ? [args.audit]
          : Array.isArray(args.audit)
            ? args.audit.map(String)
            : [...PRODUCT_AUDIT_SUITES]
      if (Array.isArray(args.hosts) && args.hosts.length > 0 && !Array.isArray(args.answers)) {
        const hostUrls = args.hosts.map(String)
        const requestList = selectedSuites.flatMap((suite) => {
          const suiteArgs = { audit: suite }
          const combo = uuid(`e2e${JSON.stringify(suiteArgs)}`)
          const localRes = runProductAuditSuites({ suite })
          const local = e2eHash(localRes)
          return hostUrls.map((url) => ({
            id: `${combo}@${new URL(url).host}`,
            combo,
            tool: 'e2e',
            toolbox: 'flow',
            from: 'example' as const,
            arguments: suiteArgs,
            host: new URL(url).host,
            url,
            method: 'POST' as const,
            accept: PROSE.quantumProcessingE2e_accept3,
            headers: { 'if-none-match': `"${local}"` },
            body: rpcBody('tools/call', { name: 'e2e', arguments: suiteArgs }),
            local,
          }))
        })
        return { phase: 'requests' as const, mode: 'product-audit-e2e' as const, hosts: hostUrls, combos: selectedSuites.length, suites: selectedSuites, requests: requestList.length, requestList } as never
      }
      if (Array.isArray(args.answers)) {
        const decoded = decodeE2e(args.answers as E2eAnswer[])
        return { phase: 'decoded' as const, mode: 'product-audit-e2e' as const, hosts: args.hosts ?? [], ...decoded, ...decoded.outcomes } as never
      }
      return runProductAuditSuites({ suites: selectedSuites }) as never
    }
    const hosts = Array.isArray(args.hosts) ? args.hosts.map(String) : [...Object.keys(TENANTS).map((h) => `https://${h}/api/mcp`), 'https://qpu.ceci.workers.dev/api/mcp']
    if (!Array.isArray(args.answers)) { const requests = createE2eRequests(ctx, hosts, Array.isArray(args.tools) ? args.tools.map(String) : undefined); return { phase: 'requests' as const, hosts, combos: requests.combos, requests: requests.length, requestList: requests } }
    const r = decodeE2e(args.answers as E2eAnswer[], tree(ctx))
    return { phase: 'decoded' as const, hosts, ...r, ...r.outcomes, page: getE2ePage(r, stamp(), hosts, { remaining: 0 }) }
  },
  widget: flowWidget,
})

/** The share of a list among n shards: every item whose index mod n is the shard's index; proven to cover the list exactly once by textbook_shards_cover and textbook_shards_disjoint. */
const takeShare = <T>(list: readonly T[], index: number, count: number): T[] => list.filter((_, k) => k % count === index)
const shard = defineTool('flow', {
  name: 'shard',
  description: PROSE.quantumProcessingToolboxesFlow_description20,
  inputSchema: { type: 'object', properties: { list: { type: 'array', description: 'the items (or their ids)' }, index: { type: 'integer', minimum: 0 }, count: { type: 'integer', minimum: 1 }, agents: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingAgents_agents }, secret: { type: 'string', description: PROSE.quantumProcessingAgents_secret }, usage: { type: 'object', description: PROSE.quantumProcessingAgents_usage } } },
  run: (args, ctx) => {
    const list = Array.isArray(args.list) ? args.list : []
    if (isObj(args.usage)) return usageReport((args.usage as { calls?: unknown }).calls) as never
    if (args.agents !== undefined) return coordinate(list, args.agents, args.secret) as never
    // any index and count, exactly: a count of 0 is read as 1 (one shard holds the list), an index at or above the count as its residue mod
    // the count, the same shard (textbook_shards_cover); the share is every position the residue names, in BigInt when the count is large
    const asked = { index: getInteger(args.index, 'index', 0n), count: getInteger(args.count, 'count', 1n) }, c = asked.count < 1n ? 1n : asked.count, i = asked.index % c
    const share = c <= BigInt(Number.MAX_SAFE_INTEGER) ? takeShare(list, Number(i), Number(c)) : list.filter((_, p) => BigInt(p) === i)
    const index = writeInteger(i), count = writeInteger(c), reduced = i !== asked.index || c !== asked.count
    return { index, count, ...(reduced ? { asked: { index: writeInteger(asked.index), count: writeInteger(asked.count) }, reduced: PROSE.quantumProcessingToolboxesFlow_reduced21 } : {}), items: list.length, share: share.length, shareList: share, theorems: ['textbook_shards_cover', 'textbook_shards_disjoint'], covers: PROSE.quantumProcessingToolboxesFlow_covers22 }
  },
  widget: flowWidget,
})

const wave = defineTool('flow', {
  name: 'wave',
  description: PROSE.quantumProcessingToolboxesFlow_description23,
  inputSchema: { type: 'object', properties: { results: { type: 'array', items: { type: 'object' } }, answers: { type: 'array', items: { type: 'object' } }, refresh: { type: 'boolean' }, contracts: { type: 'object', description: PROSE.quantumProcessingToolboxesFlow_description24 }, leads: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingToolboxesFlow_description25 } } },
  run: (args, ctx) => {
    const chosen = Array.isArray(args.leads) ? ctx.leads.filter((l) => (args.leads as string[]).includes(l.id)) : ctx.leads
    const waveAccount = processPhysics(followWave(chosen.map((lead) => ({ id: lead.id, statement: lead.statement }))))
    // the runner hands what it fetched back as answers (status, text, the request echoed); a client may hand them as results
    const given = Array.isArray(args.results) ? args.results as WaveResult[] : Array.isArray(args.answers) ? (args.answers as WaveResult[]).map((a) => ({ ...a, leads: a.leads ?? [], ok: typeof a.ok === 'boolean' ? a.ok : a.status >= 200 && a.status < 300 })) : null
    // what a source already answered for good is read back by its address, never asked again; only what no sealed verification holds is asked
    const { ask, kept: held } = unsealed(createWaveRequests(chosen), undefined, args.refresh === true)
    if (!given && ask.length) return { phase: 'requests' as const, leads: chosen.length, requests: ask.length, sealed: held.length, requestList: ask, hz: waveAccount.hz, follow: waveAccount }
    // what the handling asks again now goes back to the runner with everything else kept, the wait doubling, at most eight attempts
    const fetched = given ?? [], again = toAskAgain(fetched), attempt = typeof args.attempt === 'number' ? args.attempt : 0
    if (again.length && Array.isArray(args.answers) && attempt < 8) return { phase: 'requests' as const, leads: chosen.length, requestList: again.map(asRequest), retry: again.map((r) => ({ says: `${r.verifier} ${r.status || 'no answer'} ${r.url}` })), kept: fetched.filter((r) => !again.includes(r)), waitMs: Math.min(60_000, 1000 * 2 ** attempt), hz: waveAccount.hz, follow: waveAccount }
    const w = getWave([...held, ...fetched], (args.contracts ?? {}) as Record<string, string[]>), index = verifiedIndex(w.results)
    return { phase: 'results' as const, leads: chosen.length, hz: waveAccount.hz, follow: waveAccount, requests: w.results.length, reachable: w.reachable, summary: w.summary, results: w.results, handled: w.handled, unhandled: w.unhandled, holds: w.holds, verified: w.verified, sealed: held.length, asked: fetched.length, path: index.path, text: index.text, page: getWavePage(w, chosen.length, stamp(), Object.keys((args.contracts ?? {}) as object).length > 0) }
  },
  widget: flowWidget,
})

const readiness = defineTool('flow', {
  name: 'readiness',
  description: PROSE.quantumProcessingToolboxesFlow_description26,
  inputSchema: { type: 'object', properties: { verification: { type: 'object', description: PROSE.quantumProcessingToolboxesFlow_description27 }, discovery: { type: 'object', description: PROSE.quantumProcessingToolboxesFlow_description28 }, present: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingToolboxesFlow_description29 }, ledger: { type: 'array', items: { type: 'object' }, description: 'theorem rows {key, statement} from the theorem ledger' }, probeKey: { type: 'string', description: PROSE.quantumProcessingToolboxesFlow_description30 }, border: { type: 'array', items: { type: 'object' }, description: PROSE.quantumProcessingToolboxesFlow_description31 }, unit: { type: 'object', description: PROSE.quantumProcessingToolboxesFlow_description32 } } },
  run: (args, ctx) => {
    const verification = args.verification as { date?: string; results?: WaveResult[] } | undefined
    const discovery = (args.discovery as (Discovery & { date?: string }) | undefined) ?? null
    const present = new Set(Array.isArray(args.present) ? args.present.map(String) : [])
    const probeKey = typeof args.probeKey === 'string' ? args.probeKey : 'clay_sigma'
    const probeRow = (Array.isArray(args.ledger) ? (args.ledger as { key: string; statement: string }[]) : []).find((r) => r.key === probeKey)
    const probe = { key: probeKey, statement: probeRow?.statement ?? null }
    const match = createMatcher(ctx.handle, ctx.examples, ctx.leads)
    const pages = indexPages(verification?.results ?? [])
    const judged = ctx.leads.map((l) => judgeLead(l, pages, present, match, verification?.date ?? null))
    const classes = { served: judged.filter((x) => x.class === 'served').length, refuted: judged.filter((x) => x.class === 'refuted').length, trial: judged.filter((x) => x.class === 'trial').length }
    const sources = listSources(judged, ctx.leads)
    const plan = planBorder(discovery, probe)
    const auraSubjects = listBlockIds(ctx)
    const unitPlan = [{ name: 'check_release_readiness', arguments: { sources } }, { name: 'get_rights', arguments: {} }, { name: 'compute_address', arguments: { value: 'qpu' } }, { name: 'get_vortex_reflection', arguments: {} }, { name: 'get_triad', arguments: {} }, { name: 'compute_double_torus', arguments: { addresses: auraSubjects.map((a) => a.id) } }, ...((ctx.handle(callEnvelope('clay', { technique: 'reflection' })) as { result?: { structuredContent: { unitPlan: { name: string; arguments: Record<string, unknown> }[] } } }).result?.structuredContent.unitPlan ?? []), ...auraSubjects.map((a) => ({ name: 'compute_aura', arguments: { subject: a.id }, example: a.example }))]
    const base = { probe, judged, classes, sources, borderPlan: plan.calls, unfillable: plan.unfillable, unitPlan, leads: ctx.leads.length }
    if (!Array.isArray(args.border) || !args.unit) return { phase: 'plan' as const, served: classes.served, refuted: classes.refuted, trial: classes.trial, borderCalls: plan.calls.length, unitCalls: unitPlan.length, ...base }
    const border = [...getBorder(args.border as BorderAnswer[]), ...plan.unfillable]
    const sealedBy = border.filter((b) => b.sealed).map((b) => b.door)
    const answers = args.unit as UnitAnswers
    const date = stamp()
    return { phase: 'judged' as const, served: classes.served, refuted: classes.refuted, trial: classes.trial, ready: answers.readiness.ready, sealedBy: sealedBy.length, ...base, border, sealedByDoors: sealedBy, page: getReadinessPage({ unit: typeof args.unitUrl === 'string' ? args.unitUrl : UNIT_MCP, date, measured: verification?.date ?? null, discovered: discovery?.date ?? null, probe, judged, classes, sources, border, sealedBy, answers }) }
  },
  widget: flowWidget,
})

/** A statement to imagine is a string or { id, statement }: a string is addressed by the UUID of its text, so the same sentence is always the same lead. */
const statementsOf = (raw: unknown): { id: string; statement: string }[] | undefined => {
  if (!Array.isArray(raw)) return undefined
  return raw.map((s, i) => {
    if (typeof s === 'string') return { id: `statement-${uuid(s).slice(0, 8)}`, statement: s }
    if (s && typeof s === 'object' && typeof (s as { statement?: unknown }).statement === 'string') return { id: String((s as { id?: unknown }).id ?? `statement-${uuid((s as { statement: string }).statement).slice(0, 8)}`), statement: (s as { statement: string }).statement }
    throw new Error(proseFill(PROSE.quantumProcessingToolboxesFlow_s33, i))
  })
}
/** open: n takes the first n open leads (of the ids named, else of the tree), the slice a job or a cell imagines in one run. */
const openOf = (open: unknown, leads: readonly { id: string; status: string }[], ids?: string[]): string[] | undefined => {
  if (typeof open !== 'number' || !Number.isInteger(open) || open < 0) return ids
  const pool = ids ? leads.filter((l) => ids.includes(l.id)) : leads
  return pool.filter((l) => l.status === 'open').slice(0, open).map((l) => l.id)
}
const imagine = defineTool('flow', {
  name: 'imagine',
  description: PROSE.quantumProcessingToolboxesFlow_description34,
  inputSchema: { type: 'object', properties: { leads: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingToolboxesFlow_description35 }, all: { type: 'boolean', description: PROSE.quantumProcessingToolboxesFlow_description36 }, next: { type: 'boolean', description: PROSE.quantumProcessingToolboxesFlow_description37 }, game: { type: 'boolean', description: PROSE.quantumProcessingToolboxesFlow_description38 }, open: { type: 'integer', description: PROSE.quantumProcessingToolboxesFlow_description39 }, statements: { type: 'array', items: { type: ['string', 'object'] }, description: PROSE.quantumProcessingToolboxesFlow_description40 }, clay: { description: PROSE.quantumProcessingToolboxesFlow_description42 }, catalog: { description: PROSE.quantumProcessingToolboxesFlow_catalog }, llm: { description: PROSE.quantumProcessingToolboxesFlow_description43 } } },
  run: (args, ctx) => {
    if (args.game === true) return imagineNilGame() as never
    if (args.catalog === true) return catalogSummary(ctx.examples) as never
    if (isObj(args.catalog)) {
      const a = args.catalog as { product?: unknown; seeds?: unknown; page?: unknown; limit?: unknown; order?: unknown; interact?: unknown; tools?: unknown; seo?: unknown; nist?: unknown; positiveNegative?: unknown; dualityChallenge?: unknown; saneInsane?: unknown; standardsDuality?: unknown; humanSpeaker?: unknown; modernWebGuidance?: unknown; everydayFrontend?: unknown; movieHarmonics?: unknown; storefront?: unknown; monographContext?: unknown; harmonicAudit?: unknown; a432A440?: unknown; cadOgSanity?: unknown; healInsane?: unknown; achievements?: unknown; programPatterns?: unknown; harmonicPrompts?: unknown; leanDecideGate?: unknown; hostBrand?: unknown; organicSeo?: unknown; agencyReports?: unknown; agencyTeams?: unknown; agencyPartnerships?: unknown; slaAudit?: unknown; autoAnswer?: unknown; lawEnforcement?: unknown; globalCooperationGrants?: unknown; webAttackSanity?: unknown; truthWalk?: unknown; quantumSelfGovernance?: unknown; osManagement?: unknown; cadBenchmarks?: unknown; legalProtection?: unknown; seoExternalCoverage?: unknown; movieCoinCoil?: unknown; goalPriority?: unknown; realtimeOg?: unknown; ghCloudflare?: unknown; utilityEntropyBill?: unknown; frontendSanity?: unknown; contextCompact?: unknown; siteAutomation?: unknown; next?: unknown; challengeCheckout?: unknown }
      if (a.seo !== undefined) return ecommerceSeoMcp(a.seo, ctx.examples) as never
      if (a.storefront !== undefined) return catalogNist({ storefront: a.storefront }) as never
      if (a.monographContext !== undefined) return catalogNist({ monographContext: a.monographContext }) as never
      if (a.harmonicAudit !== undefined) return catalogNist({ harmonicAudit: a.harmonicAudit }) as never
      if (a.a432A440 !== undefined) return catalogNist({ a432A440: a.a432A440 }) as never
      if (a.cadOgSanity !== undefined) return catalogNist({ cadOgSanity: a.cadOgSanity }) as never
      if (a.healInsane !== undefined) return catalogNist({ healInsane: a.healInsane }) as never
      if (a.achievements !== undefined) return catalogNist({ achievements: a.achievements }) as never
      if (a.programPatterns !== undefined) return catalogNist({ programPatterns: a.programPatterns }) as never
      if (a.harmonicPrompts !== undefined) return catalogNist({ harmonicPrompts: a.harmonicPrompts }) as never
      if (a.leanDecideGate !== undefined) return catalogNist({ leanDecideGate: a.leanDecideGate }) as never
      if (a.hostBrand !== undefined) return catalogNist({ hostBrand: a.hostBrand }) as never
      if (a.organicSeo !== undefined) return catalogNist({ organicSeo: a.organicSeo }) as never
      if (a.agencyReports !== undefined) return catalogNist({ agencyReports: a.agencyReports }) as never
      if (a.agencyTeams !== undefined) return catalogNist({ agencyTeams: a.agencyTeams }) as never
      if (a.agencyPartnerships !== undefined) return catalogNist({ agencyPartnerships: a.agencyPartnerships }) as never
      if (a.slaAudit !== undefined) return catalogNist({ slaAudit: a.slaAudit }) as never
      if (a.autoAnswer !== undefined) return catalogNist({ autoAnswer: a.autoAnswer }) as never
      if (a.lawEnforcement !== undefined) return catalogNist({ lawEnforcement: a.lawEnforcement }) as never
      if (a.globalCooperationGrants !== undefined) return catalogNist({ globalCooperationGrants: a.globalCooperationGrants }) as never
      if (a.webAttackSanity !== undefined) return catalogNist({ webAttackSanity: a.webAttackSanity }) as never
      if (a.truthWalk !== undefined) return catalogNist({ truthWalk: a.truthWalk }) as never
      if (a.quantumSelfGovernance !== undefined) return catalogNist({ quantumSelfGovernance: a.quantumSelfGovernance }) as never
      if (a.osManagement !== undefined) return catalogNist({ osManagement: a.osManagement }) as never
      if (a.cadBenchmarks !== undefined) return catalogNist({ cadBenchmarks: a.cadBenchmarks }) as never
      if (a.legalProtection !== undefined) return catalogNist({ legalProtection: a.legalProtection }) as never
      if (a.seoExternalCoverage !== undefined) return catalogNist({ seoExternalCoverage: a.seoExternalCoverage }) as never
      if (a.movieCoinCoil !== undefined) return catalogNist({ movieCoinCoil: a.movieCoinCoil }) as never
      if (a.goalPriority !== undefined) return catalogNist({ goalPriority: a.goalPriority }) as never
      if (a.realtimeOg !== undefined) return catalogNist({ realtimeOg: a.realtimeOg }) as never
      if (a.ghCloudflare !== undefined) return catalogNist({ ghCloudflare: a.ghCloudflare }) as never
      if (a.utilityEntropyBill !== undefined) return catalogNist({ utilityEntropyBill: a.utilityEntropyBill }) as never
      if (a.frontendSanity !== undefined) return catalogNist({ frontendSanity: a.frontendSanity }) as never
      if (a.contextCompact !== undefined) return catalogNist({ contextCompact: a.contextCompact }) as never
      if (a.siteAutomation !== undefined) return catalogNist({ siteAutomation: a.siteAutomation }) as never
      if (a.next !== undefined) return catalogNist({ next: a.next }) as never
      if (a.challengeCheckout !== undefined) return catalogNist({ challengeCheckout: a.challengeCheckout }) as never
      // the asks the products program answers by name through extraAsked (catalogNist): forwarded as asked, none dropped at the door
      for (const key of ['academyLabsHardware', 'contextCollapse', 'eurLexAdapter', 'grpcTransport', 'humanDesignNist', 'payloadBlocksAchievements', 'policyBadgePartnerReport', 'publishReadiness', 'theoremRdSeoCulture', 'trinitiesPerType', 'waveLeadsBulk'] as const) { const asked = (a as Record<string, unknown>)[key]; if (asked !== undefined) return catalogNist({ [key]: asked } as Parameters<typeof catalogNist>[0]) as never }
      if (a.movieHarmonics !== undefined) return catalogNist({ movieHarmonics: a.movieHarmonics }) as never
      if (a.everydayFrontend !== undefined) return catalogNist({ everydayFrontend: a.everydayFrontend }) as never
      if (a.modernWebGuidance !== undefined) return catalogNist({ modernWebGuidance: a.modernWebGuidance }) as never
      if (a.humanSpeaker !== undefined) return catalogNist({ humanSpeaker: a.humanSpeaker }) as never
      if (a.standardsDuality !== undefined) return catalogNist({ standardsDuality: a.standardsDuality }) as never
      if (a.saneInsane !== undefined) return catalogNist({ saneInsane: a.saneInsane }) as never
      if (a.positiveNegative !== undefined) return catalogNist({ positiveNegative: a.positiveNegative }) as never
      if (a.dualityChallenge !== undefined) return catalogNist({ dualityChallenge: a.dualityChallenge }) as never
      if (a.nist !== undefined) return catalogNist(isObj(a.nist) ? a.nist : undefined) as never
      if (isObj(a.interact)) return catalogInteract(ctx.examples, a.interact) as never
      if (a.tools !== undefined) return catalogMcpTools(ctx.examples, typeof a.tools === 'string' ? a.tools : undefined, a.page === undefined ? undefined : Number(a.page), a.limit === undefined ? undefined : Number(a.limit)) as never
      return (isObj(a.order) ? catalogOrder(ctx.examples, a.order) : typeof a.seeds === 'string' ? catalogSeeds(ctx.examples, a.seeds, a.page === undefined ? undefined : Number(a.page), a.limit === undefined ? undefined : Number(a.limit)) : catalogProduct(ctx.examples, String(a.product))) as never
    }
    if (args.llm !== undefined) return { ...integerLlm(args.llm === true ? '' : args.llm), llmMode: 'strict-lite-movie-router' as const, movieRouter: { script: 'https://qpu.psg.bg/movie.js', inlineDocsKey: '@qpu-movie-inline-docs', polygraph: 'https://qpu.psg.bg/polygraph', pixelScan: 'https://qpu.psg.bg/movie/pixel-scan', raidCert: 'https://qpu.psg.bg/raid/movie-cert', nis2: 'https://qpu.psg.bg/nis2', canvasId: 'qpu-bg-movie', lite: true as const, challengeCta: { id: 'movie-cnsa-flaw-hunt', action: 'audit-movie-cnsa-flaws', suite: 'CNSA-2.0', target: 'https://qpu.psg.bg/movie.js', auditUrl: 'https://qpu.psg.bg/api/globals/catalog?view=hardware-polygraph', cnsaAuditUrl: 'https://qpu.psg.bg/api/globals/catalog?view=movie-raid-cert', mcpCall: { tool: 'e2e', arguments: { audit: ['hardware-movie-polygraph', 'movie-host-cert-raid-signing', 'movie-pixel-fusion-scan'] } } } } } as never
    if (args.next === true) { const clay = ctx.call('clay', {}) as { relations?: { name: string; statement: string; holds: boolean; sides: { value: number }[]; theorems: { theorem: string; proof: string }[] }[] }; return imagineClayNext(clay.relations ?? []) as never }
    if (args.all === true) return allAsUuid(ctx.leads)
    if (args.clay === true || isObj(args.clay)) return claySession(ctx.leads, args.clay === true ? true : args.clay as { session?: unknown; microdata?: unknown }) as never
    const started = clock()
    const im = imagineLeads(ctx.handle, ctx.examples, ctx.leads, openOf(args.open, ctx.leads, Array.isArray(args.leads) ? args.leads.map(String) : undefined), statementsOf(args.statements))
    return { leads: im.leads, served: im.verdicts.served ?? 0, impossible: im.verdicts.impossible ?? 0, unknown: im.verdicts.unknown ?? 0, verifyRequests: im.verifyRequests, imaginedLeads: im.imaginedLeads, ms: clock() - started, imagination: im, page: getImaginePage(im, stamp(), clock() - started) }
  },
  widget: flowWidget,
})

export const FLOW: Toolbox = {
  name: 'flow',
  idea: PROSE.quantumProcessingToolboxesFlow_idea44,
  tools: [discover, wave, readiness, imagine, e2e, shard],
  examples: [
    { id: 'wave-answers-handled', tool: 'wave', theorem: 'textbook_artifacts_verified', arguments: { leads: ['willow-spec'], refresh: true, answers: [{ verifier: 'openalex', url: 'https://api.openalex.org/works/doi:10.1/x', check: '', status: 429, text: '{"reason":"daily_budget"}' }] }, shows: PROSE.quantumProcessingToolboxesFlow_showsAnswersHandled, expect: (s) => (s.phase === 'results' && s.unhandled === 0 && s.holds === true && s.handled.budget === 1 ? null : JSON.stringify({ phase: s.phase, unhandled: s.unhandled, handled: s.handled })) },
    { id: 'wave-requests', tool: 'wave', theorem: 'textbook_wave_requests_by_lead', arguments: { leads: ['willow-spec', 'repo-cirq'], refresh: true }, shows: PROSE.quantumProcessingToolboxesFlow_shows45, expect: (s) => (s.phase === 'requests' && s.leads === 2 && s.requests > 0 && s.requestList.every((r: { leads: string[] }) => r.leads.length > 0) ? null : `${s.phase}, ${s.requests} requests for ${s.leads} leads`) },
    { id: 'readiness-plan', tool: 'readiness', theorem: 'textbook_readiness_judged', arguments: {}, shows: PROSE.quantumProcessingToolboxesFlow_shows46, expect: (s) => (s.phase === 'plan' && s.served + s.refuted + s.trial === s.leads && s.borderCalls === 0 && s.unitCalls >= 3 ? null : `${s.phase}: ${s.served}+${s.refuted}+${s.trial} of ${s.leads}, ${s.borderCalls} border calls`) },
    { id: 'shard-agents', tool: 'shard', theorem: 'textbook_shards_disjoint', arguments: { list: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], agents: 3 }, shows: PROSE.quantumProcessingAgents_showsAgents, expect: (s) => (s.phase === 'coordinate' && s.covered === true && s.rows.length === 3 && s.rows[1].shareList.join() === 'b,e' && s.largest === 3 && s.smallest === 2 && s.capacity.gate === true && s.capacity.used + s.capacity.left === s.capacity.free && !('room' in s) ? null : JSON.stringify(s.rows)) },
    { id: 'shard-agents-room', tool: 'shard', theorem: 'textbook_shards_cover', arguments: { list: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], agents: 3, secret: 'only we know' }, shows: PROSE.quantumProcessingAgents_showsRoom, expect: (s) => (/^[0-9a-f]{64}$/.test(s.room.id) && s.room.names.join() === 'agent-0,agent-1,agent-2' && s.room.tools.join() === 'send,receive' ? null : JSON.stringify(s.room)) },
    { id: 'shard-usage', tool: 'shard', theorem: 'textbook_coins_coils_balanced', arguments: { usage: { calls: [{ tool: 'fold', arguments: { qubits: 4 }, tokens: 500, bytes: 9000, ms: 12 }, { tool: 'fold', arguments: { qubits: 4 }, tokens: 500, bytes: 9000, ms: 12 }] } }, shows: PROSE.quantumProcessingAgents_showsUsage, expect: (s) => (s.phase === 'usage' && s.calls === 2 && s.distinct === 1 && s.again === 1 && s.ledger[0].debit === 12 && s.ledger[0].credit === 12 && s.ledger[1].credit === 9000 && s.kept === false && s.licence.spdx === 'CC-BY-NC-ND-4.0' ? null : JSON.stringify(s.ledger)) },
    { id: 'shard-share', tool: 'shard', theorem: 'textbook_shards_cover', arguments: { list: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], index: 1, count: 4 }, shows: PROSE.quantumProcessingToolboxesFlow_shows47, expect: (s) => (s.share === 2 && s.shareList.join() === 'b,f' && s.items === 7 && s.theorems.length === 2 ? null : `${s.share} ${s.shareList}`) },
    { id: 'discover-lead-registry', tool: 'discover', theorem: 'textbook_mcp_directories', arguments: { lead: 'rbac-standards-as-subjects' }, shows: PROSE.quantumProcessingToolboxesFlow_shows48, expect: (s) => (s.phase === 'registry' && s.requests >= 1 && ['official', 'smithery', 'mcpservers.org'].every((d) => s.requestList.some((r: { directory: string }) => r.directory === d)) ? null : `${s.phase} ${s.requests}`) },
    { id: 'discover-requests', tool: 'discover', theorem: 'textbook_discovery_requests', arguments: { mcpHosts: [UNIT_MCP] }, shows: PROSE.quantumProcessingToolboxesFlow_shows49, expect: (s) => (s.phase === 'requests' && s.requests >= 3 + VERIFIERS.filter((v) => v.contract).length ? null : `${s.phase}, ${s.requests} requests`) },
    { id: 'discover-thousand-bit', tool: 'discover', theorem: 'textbook_impossible_trapdoor', arguments: { mcpHosts: [UNIT_MCP] }, shows: PROSE.quantumProcessingToolboxesFlow_shows50, expect: (s) => (s.phase === 'requests' && s.lead.bits === 1000 && s.lead.seed === 432 && s.lead.decoded === true && s.lead.verified === true && s.lead.route === 'witness' && s.lead.searched === '1' && s.lead.advantage === true && BigInt(s.lead.blind) > 1n && s.upgrade.advantage === true && s.upgrade.awaiting + s.upgrade.uncovered === s.upgrade.kernel && s.upgrade.cited + s.upgrade.novelties === s.upgrade.kernel && s.upgrade.opendata.fetched === false && s.upgrade.nist.fetched === false && s.requestList.some((r: { url: string }) => r.url === 'https://www.iso.org/open-data.html') && s.requestList.some((r: { url: string }) => r.url === 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt') && s.requestList.some((r: { url: string }) => r.url.startsWith('https://opendata.cern.ch/api/records/')) && !('N' in s.lead) && !('p' in s.lead) && !('q' in s.lead) ? null : JSON.stringify({ bits: s.lead?.bits, advantage: s.lead?.advantage, upgrade: s.upgrade })) },
    { id: 'e2e-requests', tool: 'e2e', theorem: 'textbook_e2e_combos', arguments: { hosts: [QPU_MCP], tools: ['clay', 'processor', 'algorithm'] }, shows: PROSE.quantumProcessingToolboxesFlow_shows51, expect: (s) => (s.phase === 'requests' && s.combos >= 10 && s.requests === s.combos && s.requestList.every((r: { local: string; method: string }) => r.method === 'POST' && /^[0-9a-f-]{36}$/.test(r.local)) ? null : `${s.phase} ${s.combos} ${s.requests}`) },
    { id: 'imagine-catalog', tool: 'imagine', theorem: 'textbook_cuboctahedron_faces', arguments: { catalog: true }, shows: PROSE.quantumProcessingToolboxesFlow_showsCatalog, expect: (s) => (s.phase === 'catalog' && s.walked === true && s.witnesses === 14 && s.variants === s.collections.variants && s.variants === s.witnessVariants + s.entanglements + s.dualityVariants + s.useCaseVariants && s.useCaseVariants > 0 && s.entanglements > 0 && s.products === s.collections.products && s.claimed + s.unclaimed.products === s.products && s.unclaimed.modules.reduce((n: number, m: { products: number }) => n + m.products, 0) === s.unclaimed.products && /^[0-9a-f]{64}$/.test(s.receipt.root) && s.funding.price === 0 && s.order.join() === 'variantTypes,variantOptions,products,variants' ? null : JSON.stringify({ walked: s.walked, discovered: s.discovered, products: s.products, entanglements: s.entanglements })) },
    { id: 'imagine-catalog-nist', tool: 'imagine', theorem: 'Nist.registries_count', arguments: { catalog: { nist: true } }, shows: PROSE.scriptsDoiRecord_showsCatalogNist, expect: (s) => (s.phase === 'requests' && s.registries.length === 16 && s.requests.length === 16 && s.taxonomy.pillars.length === 7 && s.taxonomy.topics.length === 27 ? null : JSON.stringify({ phase: s.phase, registries: s.registries?.length, requests: s.requests?.length })) },
    { id: 'imagine-catalog-nist-architecture', tool: 'imagine', theorem: 'Nist.uuidna_mirrors_count', arguments: { catalog: { nist: { architecture: true } } }, shows: PROSE.scriptsDoiRecord_showsCatalogNistArchitecture, expect: (s) => (s.phase === 'nist-architecture' && s.audiences.length === 4 && s.mirrors.length === 8 && s.registries.length === 16 && s.mcpTools.length === 28 && s.tally.holds === true ? null : JSON.stringify({ phase: s.phase, audiences: s.audiences?.length, mirrors: s.mirrors?.length, mcpTools: s.mcpTools?.length })) },
    { id: 'imagine-catalog-product', tool: 'imagine', theorem: 'textbook_clay_register_width', arguments: { catalog: { product: 'textbook_clay_register_width' } }, shows: PROSE.quantumProcessingToolboxesFlow_showsCatalogProduct, expect: (s) => (s.phase === 'product' && s.discovered === true && s.witnesses.length === 14 && s.witnessVariants.length === s.examples.length * 14 && s.variants.length === s.witnessVariants.length + s.entanglements.length + s.dualityVariants.length && s.mcpTools.length === s.variants.length && s.examples.some((e: { example: string }) => e.example === 'clay-walk') && s.variants.every((v: { collection: string; data: { product: string; options: string[]; mcpTool?: { name: string } } }) => v.collection === 'variants' && v.data.product === s.product.id && v.data.options.length >= 1 && Boolean(v.data.mcpTool?.name)) && new Set(s.variants.map((v: { id: string }) => v.id)).size === s.variants.length ? null : JSON.stringify({ examples: s.examples?.length, variants: s.variants?.length })) },
    { id: 'imagine-catalog-orders', tool: 'imagine', theorem: 'textbook_hexbit_gateway_ftl', arguments: { catalog: { order: { product: 'textbook_clay_register_width', example: 'clay-walk', witness: 'square-1' } } }, shows: PROSE.quantumProcessingToolboxesFlow_showsCatalogOrder, expect: (s) => (s.phase === 'order' && s.price === 0 && s.funding.by === 'public' && s.order.collection === 'orders' && s.order.data.status === 'completed' && s.order.data.transactions[0] === s.transaction.id && s.receipt.uuid === s.order.id && s.use.variations === s.use.examples * s.use.witnesses + s.use.entanglements + s.use.dualities && s.use.calls.some((c: { example: string; tool: string }) => c.example === 'clay-walk' && c.tool === 'clay') && s.use.register.qubits === LEAN_REGISTER ? null : JSON.stringify(s.use)) },
    { id: 'imagine-two', tool: 'imagine', theorem: 'textbook_imagine_verdicts', arguments: { leads: ['willow-spec', 'learn'] }, shows: PROSE.quantumProcessingToolboxesFlow_shows52, expect: (s) => (s.leads === 2 && s.served + s.impossible + s.unknown === 2 && s.imaginedLeads > 0 ? null : `${s.leads} leads, ${s.served}/${s.impossible}/${s.unknown}, ${s.imaginedLeads} imagined`) },
    { id: 'imagine-statement', tool: 'imagine', theorem: 'textbook_uuid_is_36', arguments: { statements: [PROSE.quantumProcessingToolboxesFlow_s53] }, shows: PROSE.quantumProcessingToolboxesFlow_shows54, expect: (s) => ((s.leads === 1 && s.imagination.rows.length === 1 && String(s.imagination.rows[0].lead).startsWith('statement-') && s.imagination.rows[0].lead.length === 'statement-'.length + 8) ? null : PROSE.quantumProcessingToolboxesFlow_s55 + JSON.stringify({ leads: s.leads, rows: s.imagination?.rows?.map((r: { lead: unknown }) => r.lead) })) },
    { id: 'imagine-open', tool: 'imagine', theorem: 'textbook_uuid_is_36', arguments: { open: 1 }, shows: PROSE.quantumProcessingToolboxesFlow_shows56, expect: (s) => ((s.leads === 1 && s.imagination.rows.length === 1 && s.imagination.rows[0].status === 'open') ? null : PROSE.quantumProcessingToolboxesFlow_s57 + JSON.stringify({ leads: s.leads, rows: s.imagination?.rows })) },
    { id: 'imagine-clay-session', tool: 'imagine', theorem: 'textbook_search_proven', arguments: { clay: { session: 's1', microdata: [{ '@type': 'DefinedTerm', name: 'relation_15', identifier: 'clay-relation_15' }] } }, shows: PROSE.quantumProcessingToolboxesFlow_shows58, expect: (s) => (s.phase === 'verified' && s.via === 'client-session' && s.tokenFree === true && s.session === 's1' && s.possible === s.leads && s.collected === 1 && s.verified === 1 && s.open === s.leads - 1 && s.rows.length === s.leads && s.rows.find((r: { id: string }) => r.id === 'clay-relation_15')?.verified === true && s.rows.filter((r: { verified: boolean }) => r.verified).length === 1 ? null : JSON.stringify({ phase: s.phase, verified: s.verified, possible: s.possible, leads: s.leads })) },
    { id: 'imagine-integer-llm', tool: 'imagine', theorem: 'textbook_chat_call_or_question', arguments: { llm: PROSE.quantumProcessingToolboxesFlow_llm60 }, shows: PROSE.quantumProcessingToolboxesFlow_shows61, expect: (s) => (s.phase === 'llm' && s.kind === 'integer-only' && s.prose === false && s.computed === false && s.integers.join() === '72,432' && s.count === 2 && s.decimals[0].written === '1.5' && s.decimals[0].factors.join() === '1,5' && s.factors.join() === '1,5' && !/\d/.test(s.dropped) ? null : JSON.stringify({ integers: s.integers, decimals: s.decimals, dropped: s.dropped })) },
    { id: 'imagine-nil-game', tool: 'imagine', theorem: 'textbook_impossible_trapdoor', arguments: { game: true }, shows: PROSE.quantumProcessingToolboxesFlow_shows62, expect: (s) => (s.phase === 'game' && s.via === 'imagine' && s.computer === 'quantum' && s.holds === true && s.tokens === 0 && s.queue === 0 && s.fetched === false && s.written === false && s.nil === '00000000-0000-0000-0000-000000000000' && s.form === 'nil' && s.zeros === true && s.priority === 0 && s.bits.join() === '0,0,0,0,0,0,0,0' && s.depth === 7 && s.max === 7 && s.folder === 'src/quantum/uuid/programs/0/0/0/0/0/0/0/0' && s.collision.into === s.nil && s.collision.singularity === s.nil && s.collision.programs === 2 && s.involution.key === 432 && s.involution.sigma === '432 - x' && s.involution.forth === '432' && s.involution.back === '0' && s.involution.holds === true && s.example.bits === 1000 && s.example.seed === 432 && s.example.decoded === true && s.example.verified === true && s.example.route === 'witness' && s.example.product === true && s.claim.voice === 'author' && s.claim.author === 'Tsvetan Rouschev' && s.claim.doi === '10.5281/zenodo.21781602' && s.claim.year === 2026 && s.claim.submitted === '2026-08-04' && s.claim.tree === false ? null : JSON.stringify({ holds: s.holds, nil: s.nil, example: s.example, claim: s.claim, says: s.says })) },
    { id: 'imagine-clay-next', tool: 'imagine', theorem: 'textbook_clay_bridge', arguments: { all: true, next: true }, shows: PROSE.quantumProcessingToolboxesFlow_shows63, expect: (s) => (s.phase === 'next' && s.via === 'imagine' && s.practice === 'clay' && s.all === true && s.tokens === 0 && s.queue === 0 && s.fetched === false && s.written === false && s.proved === s.relations && s.relations === CLAY_RELATIONS.length && s.rows.length === CLAY_RELATIONS.length && s.rows.every((row: { proves: boolean; sealed: boolean; uuid: string; witnesses: { squares: number; triangles: number; faces: number; exact: boolean }; next: { id: string; executable: boolean } | null }, index: number) => row.proves && row.sealed && seal(row.uuid).valid && row.witnesses.squares === 6 && row.witnesses.triangles === 8 && row.witnesses.faces === 14 && row.witnesses.exact === true && (index === s.rows.length - 1 ? row.next === null : row.next !== null && row.next.id === s.rows[index + 1].uuid && row.next.executable === true && row.next.id !== row.uuid)) ? null : JSON.stringify({ all: s.all, relations: s.relations, proved: s.proved, says: s.says })) },
    { id: 'imagine-all', tool: 'imagine', theorem: 'textbook_uuid_core', arguments: { all: true }, shows: PROSE.quantumProcessingToolboxesFlow_shows64, expect: (s) => { const members = [...new Set(s.rows.map((r: { uuid: string }) => r.uuid))].sort(); return s.phase === 'uuid' && s.members + s.collapsed === s.leads && s.leads > 0 && s.sealed === true && s.core === true && s.all === uuid(canonicalText(members)) && seal(s.all).valid && s.rows.every((r: { handle: number; program: number; tail: number; stamp: number; uuid: string }) => r.handle === 8 && r.program === 10 && r.tail === 12 && r.stamp === 2 && r.handle + r.program + r.tail + r.stamp === 32 && seal(r.uuid).valid) ? null : JSON.stringify({ phase: s.phase, leads: s.leads, members: s.members, collapsed: s.collapsed, sealed: s.sealed, core: s.core }) } },
  ],
  skill: {
    instructions: PROSE.quantumProcessingToolboxesFlow_instructions65,
    directions: [PROSE.quantumProcessingToolboxesFlow_s66, PROSE.quantumProcessingToolboxesFlow_s67, PROSE.quantumProcessingToolboxesFlow_s68, PROSE.quantumProcessingToolboxesFlow_s69],
    selftest: (ctx) => runFlowSelftest(ctx.handle, ctx.examples, ctx.leads),
  },
}
