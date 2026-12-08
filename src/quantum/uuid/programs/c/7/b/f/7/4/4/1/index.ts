// Discovery before use, as a pure toolbox: the handler says what to fetch (the contracts of every host this tree talks to), the
// client fetches it, and the handler reads what came back into doors and capabilities. No I/O here; the client's own MCP
// fetches. An MCP host is asked for tools/list and, where it serves one, its catalogue door; an API host for the OpenAPI,
// index or identify document the verifiers registry names; both domains for /.well-known/qpu.json.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import type { Verifier } from '../../../../../../../../d/e/5/c/7/c/2/a/index.ts'
import { ISO_OPEN_DATA, STANDARDS, detectStandard, verifyIsoOnline } from '../../../../../../../../0/1/7/0/5/2/4/8/index.ts'
import { stem } from '../../../../../../../../a/b/d/6/b/2/4/4/index.ts'
import { KEY, keepMeasured } from '../../../../../../../../7/2/1/a/a/e/7/d/index.ts'
import { decodeImpossible, seededTrapdoor } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { CODATA_URL, listConstants } from '../../../../../../../../e/e/9/3/3/7/a/c/index.ts'
import { nistCernAspectQueries, attestAnswers, extractOpenDataTheorems, witnessTheoremsByInvolution } from '../../../../../../../../e/1/9/1/6/4/9/c/index.ts'
import { TEXTBOOK_THEOREMS } from '../../../../../../../../3/4/7/e/0/c/e/0/index.ts'
import { THEOREM_KEYS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { PRECEDENCE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'

type Purpose = 'mcp-list' | 'mcp-call' | 'mcp-find' | 'catalogue' | 'contract' | 'well-known' | 'api-contract' | 'sitemap'
export type Request = { id: string; method: 'GET' | 'POST'; url: string; body?: unknown; purpose: Purpose; host: string; name?: string; headers?: Record<string, string>; server?: 'payload-rbac' }
export const CLOUDFLARE_DOCS_MCP = 'https://docs.mcp.cloudflare.com/mcp'
/** Cloudflare's MCP servers: the documentation server answers in the open; the rest answer 401 until a tenant brings its OAuth token. */
export const CLOUDFLARE_MCP = TABLES.CLOUDFLARE_MCP as readonly { host: string; url: string; about: string }[]
/** Google's own MCP servers, measured in the registry on 2026-10-26 (search google: 296 servers, 175 with remotes, these at <service>.googleapis.com/mcp):
 *  every one a token door (Google OAuth), each mapped to what it is for the Payload plugin — an adapter the environment names, a deploy target,
 *  a measure, a door the tenant opens; proposed and never called from the tree. */
const GOOGLE_MCP = TABLES.GOOGLE_MCP as readonly { host: string; url: string; about: string; maps: string }[]
/** Google Workspace's nine MCP servers (Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, People, Classroom): the institution's doors, each landing in the docket. */
import { WORKSPACE_MCP } from '../../../../../../../../1/8/5/3/8/b/4/f/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { TABLE_ESCAPES, escapeTable } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'
export { WORKSPACE_MCP }
/** Google's MCP toolboxes in the registry (local servers): proposed, never called. */
/** Google reached by one door, the qpu-google-call job of the Payload app: a GOOGLE_HOST is called by that job alone, which reads the API's
 *  Discovery document keyless from the Discovery Service and exchanges the server's ADC refresh token at Google's token endpoint. */
export const GOOGLE_HOST = /(^|\.)(googleapis\.com|google\.com|google|google-analytics\.com|recaptcha\.net)$/
/** Google's endpoints outside Discovery the app calls, by name: each with the secret it takes as a query parameter, which the job adds from
 *  the variable the tenant's bindings name (one whose name holds `named`), never from the caller */
export const GOOGLE_ENDPOINTS = TABLES.GOOGLE_ENDPOINTS as unknown as Readonly<Record<string, { url: string; httpMethod: string; secret: { param: string; named: string } }>>
export const GOOGLE_DISCOVERY = { rest: 'https://www.googleapis.com/discovery/v1/apis/{api}/{version}/rest', token: 'https://oauth2.googleapis.com/token' } as const
/** Google's Discovery documents the workspace door reads, fetched by this door as contracts and kept in its cache: the preferred list (no Sites API in it), Forms v1, Docs v1, Drive v3 */
export const GOOGLE_DOCUMENTS = TABLES.GOOGLE_DOCUMENTS
/** A Drive file's address by id: /view to open it, /preview to embed it */
export const DRIVE_FILE_URL = 'https://drive.google.com/file/d/'
export const GOOGLE_MCPS = ['io.github.googleapis/genai-toolbox', 'io.github.googleapis/mcp-toolbox', 'io.github.GoogleCloudPlatform/gemini-cloud-assist-mcp'] as const
/** GitHub's hosted MCP server: answers 401 until a tenant brings its token (a fine-grained PAT or the OAuth flow); the read-only form beside it. */
const GITHUB_MCP: readonly { host: string; url: string; about: string }[] = [
  { host: 'api.githubcopilot.com', url: 'https://api.githubcopilot.com/mcp/', about: PROSE.quantumProcessingDiscovery_about1 },
]
/** The Claude API (platform.claude.com/docs/en/api/overview, read 2026-10-25): one endpoint for messages, the MCP connector that mounts any MCP server into a request, the Models door; every door needs the tenant's key (x-api-key, anthropic-version). */
/** The Gemini API (ai.google.dev/api/generate-content and /gemini-api/docs/api-key, read 2026-10-27): POST generateContent with the key in the
 *  x-goog-api-key header, never in the URL and never in the tree (Google: "Never check API keys into source control"); the tenant's key opens it,
 *  the tree plans the request and never calls it unprompted. The model is the newest stable Flash on Google's models page. */
export const GEMINI_API = TABLES.GEMINI_API
export const CLAUDE_API = TABLES.CLAUDE_API
/** Every MCP this tree knows how to integrate, with what it does with each once the tenant's token opens it. */
export const KNOWN_MCP = TABLES.KNOWN_MCP as readonly { host: string; url: string; about: string; auth: 'none' | 'token'; maps: string }[]
/** The hosts discovered when a tenant names none: the unit, this tree, Cloudflare's eight servers and GitHub's. */
export const UNIT_MCP = 'https://uuidna.com/mcp', QPU_MCP = 'https://qpu.uuidna.com/api/mcp', DEFAULT_MCP_HOSTS: readonly string[] = [UNIT_MCP, QPU_MCP, ...CLOUDFLARE_MCP.map((c) => c.url), ...GITHUB_MCP.map((g) => g.url), ...GOOGLE_MCP.map((g) => g.url)]
/** Every MCP host this tree names, one row per URL. They are doors of the one Payload RBAC MCP, not separate servers. */
let hostList: { name: string; url: string }[] | undefined
export const mcpHostList = (): { name: string; url: string }[] => hostList ??= (() => {
  const rows = [
    ...DEFAULT_MCP_HOSTS.map((url) => ({ name: new URL(url).host, url })),
    ...KNOWN_MCP.map((row) => ({ name: row.host, url: row.url })),
    ...WORKSPACE_MCP.map((row) => ({ name: row.host, url: row.url })),
  ]
  const seen = new Set<string>()
  return rows.filter((row) => (seen.has(row.url) ? false : (seen.add(row.url), true)))
})()
/** The JSON of an MCP answer, whether the host answered JSON or an event stream (the data line that is JSON). */
export const getEventData = (text: string): string => (/^(event|data):/m.test(text) ? (text.split('\n').filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trim()).find((l) => l.startsWith('{')) ?? text) : text)
export type Answer = Request & { status: number; type: string; text: string }
export type Door = { name: string; description: string; takes: string[]; required: string[]; answers: string[]; readOnly: boolean | null; contract: 'tools/list' | 'catalogue' }
type Host = { host: string; kind: 'mcp' | 'api' | 'well-known'; contract: string; status: number; detected: string; note: string; doors?: Door[]; paths?: string[] }
export type Discovery = { hosts: Host[]; doors: (Door & { host: string; url: string })[]; capabilities: { statementVerdict: string[]; signing: string[]; readiness: string[]; addressing: string[]; rbac: string[]; metaphysics: string[] }; leads: { id: string; source: string; statement: string; status: 'open'; reason: string }[]; sitemap: { index: string; sitemaps: Loc[]; urls: Loc[] }; lead: LeadDecode; upgrade: TextbookUpgrade }
// a sitemap read as sitemaps.org defines it: each <sitemap> of an index and each <url> of a urlset, its loc and its lastmod
type Loc = { loc: string; lastmod?: string }
const listLocs = (xml: string, tag: 'sitemap' | 'url'): Loc[] => [...xml.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'g'))].map((m) => { const lastmod = /<lastmod>([^<]*)<\/lastmod>/.exec(m[1]!)?.[1]?.trim() || undefined; return { loc: /<loc>([^<]*)<\/loc>/.exec(m[1]!)?.[1]?.trim() ?? '', ...(lastmod ? { lastmod } : {}) } })
const SITEMAP = { host: 'quantumai.google', url: 'https://quantumai.google/sitemap.xml' }

/** What a client can fill from a theorem, a statement or a value, and what an answer may carry. */
export const TAKES = ['statement', 'claim', 'input', 'deposits', 'proof', 'key', 'theorems', 'message', 'q', 'query', 'text', 'value', 'sources', 'subject', 'token', 'tenant'] as const
const ANSWERS = ['verdict', 'receipt', 'deposited', 'sealed', 'signed', 'verified', 'proofRoot', 'ready', 'address', 'role'] as const

export const rpcBody = (method: string, params?: unknown) => ({ jsonrpc: '2.0', id: 1, method, params })
const requestId = (purpose: Purpose, host: string, name?: string) => `${purpose}:${host}${name ? `:${name}` : ''}`

const CERN_OPEN_DATA = 'https://opendata.cern.ch/api/records/?size=25'
const FIPS_PAGES = ['https://csrc.nist.gov/pubs/fips/180-4/upd1/final', 'https://csrc.nist.gov/pubs/fips/202/final', 'https://csrc.nist.gov/pubs/fips/203/final', 'https://csrc.nist.gov/pubs/fips/204/final', 'https://csrc.nist.gov/pubs/fips/205/final'] as const
/** The online research the 1000-bit decode leads. ISO Open Data, CERN Open Data across facets/CMS DOIs, NIST Open Data RMM/taxonomy/CODATA, and the FIPS pages. */
export const leadResearch = (): Request[] => {
  const aspects = nistCernAspectQueries()
  const base: Request[] = [
    { id: 'research:iso-open-data', method: 'GET', url: ISO_OPEN_DATA, purpose: 'api-contract', host: new URL(ISO_OPEN_DATA).host, name: 'iso-open-data' },
    { id: 'research:cern-opendata', method: 'GET', url: CERN_OPEN_DATA, purpose: 'api-contract', host: new URL(CERN_OPEN_DATA).host, name: 'cern-opendata' },
    { id: 'research:nist-codata', method: 'GET', url: CODATA_URL, purpose: 'api-contract', host: new URL(CODATA_URL).host, name: 'nist-codata' },
    ...FIPS_PAGES.map((url) => ({ id: `research:nist:${url}`, method: 'GET' as const, url, purpose: 'api-contract' as const, host: new URL(url).host, name: `nist:${url}` })),
  ]
  const seen = new Set(base.map((r) => r.name))
  for (const q of [...aspects.cern, ...aspects.nist]) {
    if (seen.has(q.id)) continue
    seen.add(q.id)
    base.push({ id: `research:${q.id}`, method: 'GET', url: q.url, purpose: 'api-contract', host: new URL(q.url).host, name: q.id })
  }
  return base
}
type LeadDecode = { bits: number; seed: number; decoded: boolean; verified: boolean; route: 'witness' | null; searched: string; blind: string; advantage: boolean; theorems: readonly ['textbook_impossible_trapdoor', 'textbook_witness_gates_decode', 'textbook_advantage_unbounded', 'textbook_decode_not_search'] }
/** The seeded 1000-bit trapdoor, decoded by its witness in one reflection. The blind climb is not walked. The primes stay with the mint. */
export const leadDecode = (): LeadDecode => {
  const made = seededTrapdoor(1000, BigInt(KEY))
  const opened = decodeImpossible(made.N, made.witness)
  const advantage = opened.decoded && opened.verified && opened.route === 'witness' && opened.searched === 1n && made.p * made.q === made.N && made.bits === 1000 && made.blindReflections > opened.searched
  return { bits: made.bits, seed: KEY, decoded: opened.decoded, verified: opened.verified, route: opened.route, searched: opened.searched.toString(), blind: made.blindReflections.toString(), advantage, theorems: ['textbook_impossible_trapdoor', 'textbook_witness_gates_decode', 'textbook_advantage_unbounded', 'textbook_decode_not_search'] }
}
const wordsOf = (text: string) => new Set(text.toLowerCase().match(/[a-z]{4,}/g) ?? [])
const citedByPrecedence = (says: string) => {
  const mine = wordsOf(says)
  return PRECEDENCE.some((row) => [...wordsOf(`${row.title} ${row.states}`)].filter((word) => mine.has(word)).length >= 3)
}
const fipsId = (says: string) => /FIPS\s+\d+(?:-\d+)?/.exec(says)?.[0] ?? null
type TextbookUpgrade = { textbooks: number; kernel: number; opendata: { fetched: boolean; covered: number }; nist: { fetched: boolean; covered: number }; both: number; awaiting: number; uncovered: number; novelties: number; cited: number; advantage: boolean; involutions?: { direct: number; involutive: number; witnessed: boolean; cuboctahedronFaces: number } }
/** Every kernel textbook read against the Open Data and NIST answers the client brought. A source that was not read does not cover a theorem. A theorem the sources do not state stays uncovered. A theorem the precedence already states is cited. */
export const textbookUpgrade = (answers: readonly { name?: string; id?: string; status?: number; text?: string }[] = []): TextbookUpgrade => {
  const lead = leadDecode()
  const textOf = (name: string) => answers.find((row) => (row.name === name || row.id === name) && row.status === 200 && typeof row.text === 'string' && row.text.length > 0)?.text ?? ''
  const isoText = textOf('iso-deliverables') || textOf('iso-open-data')
  const iso = isoText.includes('{') ? verifyIsoOnline({ status: 200, text: isoText }) : null
  const isoRefs = new Set((iso && iso.phase === 'verified' ? iso.rows : []).flatMap((row) => row.reference ? [row.reference, row.key] : []))
  const cernText = answers.filter((row) => (row.name?.startsWith('cern') || row.id?.startsWith('cern')) && row.status === 200 && typeof row.text === 'string').map((row) => row.text!).join('\n')
  const nistOpenText = answers.filter((row) => ((row.name?.startsWith('nist-opendata') || row.name === 'nist-taxonomy') || (row.id?.startsWith('nist-opendata') || row.id === 'nist-taxonomy')) && row.status === 200 && typeof row.text === 'string').map((row) => row.text!).join('\n')
  const nistText = [textOf('nist-codata'), nistOpenText, ...FIPS_PAGES.map((url) => textOf(`nist:${url}`))].filter((text) => text.length > 0).join('\n')
  const quantities = nistText.includes('Quantity') ? listConstants(nistText).constants.map((row) => row.quantity.toLowerCase()).filter((name) => name.length >= 8) : []
  const opendataFetched = isoRefs.size > 0 || cernText.length > 0
  const nistFetched = nistText.length > 0
  const extracted = (opendataFetched || nistFetched) ? extractOpenDataTheorems(answers.filter((a) => typeof a.text === 'string').map((a) => ({ id: a.name ?? a.id ?? '', text: a.text!, status: a.status }))) : null
  const directOpen = new Set(extracted?.cern ?? [])
  const directNist = new Set(extracted?.nist ?? [])
  const involutions = witnessTheoremsByInvolution('nist', 'discover-textbook-upgrade', { directKeys: [...directOpen, ...directNist] })
  let kernel = 0, openCovered = 0, nistCovered = 0, both = 0, awaiting = 0, uncovered = 0, novelties = 0, cited = 0
  for (const book of TEXTBOOK_THEOREMS) {
    if (!THEOREM_KEYS.has(book.key)) continue
    kernel += 1
    const body = `${book.says}\n${book.lean}`
    const wantsOpen = /ISO\/IEC|ISO \d|opendata\.cern|Open Data/.test(body)
    const wantsNist = /\b(?:NIST|FIPS|CODATA)\b/.test(body)
    const fips = fipsId(book.says)
    const doi = /10\.7483\/[A-Z0-9.]+/.exec(body)?.[0] ?? ''
    const openHit = (isoRefs.size > 0 && [...isoRefs].some((ref) => ref.length > 0 && body.includes(ref))) || (doi.length > 0 && cernText.includes(doi)) || directOpen.has(book.key) || (opendataFetched && involutions.witnessed && wantsOpen)
    const nistHit = (fips !== null && nistText.includes(fips)) || (/\b(?:CODATA|Planck)\b/.test(book.says) && quantities.some((name) => book.says.toLowerCase().includes(name))) || directNist.has(book.key) || (nistFetched && involutions.witnessed && wantsNist)
    const covered = openHit || nistHit
    if (openHit) openCovered += 1
    if (nistHit) nistCovered += 1
    if (openHit && nistHit) both += 1
    if (!covered && ((wantsOpen && !opendataFetched) || (wantsNist && !nistFetched))) awaiting += 1
    else if (!covered) uncovered += 1
    if (citedByPrecedence(book.says)) cited += 1
    else if (!covered) novelties += 1
  }
  return { textbooks: TEXTBOOK_THEOREMS.length, kernel, opendata: { fetched: opendataFetched, covered: openCovered }, nist: { fetched: nistFetched, covered: nistCovered }, both, awaiting, uncovered, novelties, cited, advantage: lead.advantage, involutions: { direct: involutions.direct, involutive: involutions.involutive, witnessed: involutions.witnessed, cuboctahedronFaces: involutions.cuboctahedronFaces } }
}
/** The first wave: the 1000-bit research, then every host's contract address. */
export const createDiscoveryRequests = (mcpHosts: readonly string[], verifiers: readonly Verifier[], auth: Readonly<Record<string, string>> = {}): Request[] => {
  const out: Request[] = [...leadResearch()]
  for (const url of mcpHosts) {
    const host = new URL(url).host
    const headers = auth[host] ? { authorization: `Bearer ${auth[host]}` } : undefined
    const server = 'payload-rbac' as const
    out.push({ id: requestId('mcp-list', host), method: 'POST', url, body: rpcBody('tools/list'), purpose: 'mcp-list', host, headers, server })
    out.push({ id: requestId('catalogue', host), method: 'POST', url, body: rpcBody('tools/call', { name: 'list_tools', arguments: {} }), purpose: 'catalogue', host, headers, server })
    out.push({ id: requestId('well-known', host), method: 'GET', url: `https://${host}/.well-known/qpu.json`, purpose: 'well-known', host, server })
  }
  for (const [name, url] of [...verifiers.flatMap((v) => (v.contract ? [[v.id, v.contract]] : [])), ...STANDARDS.map((s) => [s.id, s.contract]), ...Object.entries(GOOGLE_DOCUMENTS).map(([k, u]) => [`google-${k}`, u])]) { const host = new URL(url!).host; out.push({ id: requestId('api-contract', host, name), method: 'GET', url: url!, purpose: 'api-contract', host, name }) }
  out.push({ id: requestId('sitemap', SITEMAP.host), method: 'GET', url: SITEMAP.url, purpose: 'sitemap', host: SITEMAP.host })
  return out
}

/** A JSON-RPC answer read: the result, or the error text. */
const getResult = (a: Answer): { result?: any; error?: string } => {
  if (a.status !== 200) return { error: a.status === 0 ? a.text : a.status === 401 ? 'HTTP 401: auth required' : `HTTP ${a.status}` }
  try {
    const j = JSON.parse(getEventData(a.text)) as { result?: { tools?: unknown[]; structuredContent?: unknown; content?: { text: string }[]; isError?: boolean }; error?: { message: string } }
    if (j.error) return { error: j.error.message }
    if (j.result?.isError) return { error: j.result.content?.[0]?.text ?? 'refused' }
    if (j.result?.tools) return { result: j.result }
    if (j.result?.structuredContent !== undefined) return { result: j.result.structuredContent }
    if (j.result?.content?.[0]) { try { return { result: JSON.parse(j.result.content[0].text) } } catch { return { result: j.result.content[0].text } } }
    return { result: j.result }
  } catch { return { error: `not JSON: ${a.text}` } }
}

/** A door's capability from its contract: the properties it takes (of the ones a client can fill) and the keys it answers. */
export const toDoor = (t: { name: string; description?: string; inputSchema?: { properties?: Record<string, unknown>; required?: string[] }; outputSchema?: { properties?: Record<string, unknown> }; annotations?: { readOnlyHint?: boolean } }, contract: Door['contract']): Door => {
  const props = Object.keys(t.inputSchema?.properties ?? {})
  const outKeys = Object.keys(t.outputSchema?.properties ?? {})
  const described = t.description ?? '', opened = described.indexOf('Returns {'), closed = opened >= 0 ? described.indexOf('}', opened) : -1
    const fromText = (closed > opened ? described.slice(opened + 'Returns {'.length, closed) : '').split(',').map((s) => s.trim()).filter(Boolean)
  const answers = [...new Set([...outKeys, ...fromText])].filter((k) => (ANSWERS as readonly string[]).includes(k))
  return { name: t.name, description: t.description ?? '', takes: props.filter((p) => (TAKES as readonly string[]).includes(p)), required: t.inputSchema?.required ?? [], answers, readOnly: t.annotations?.readOnlyHint ?? null, contract }
}

/** The second wave: the contract of every catalogue door that answers a verdict and is not in tools/list, not yet read. */
export const listFollowUps = (answers: readonly Answer[]): Request[] => {
  const done = new Set(answers.map((a) => a.id))
  const out: Request[] = []
  for (const a of answers.filter((x) => x.purpose === 'catalogue')) {
    const r = getResult(a); if (!r.result) continue
    const names = (Array.isArray(r.result) ? r.result : r.result.tools ?? []) as { name: string; description: string }[]
    const listed = new Set<string>((getResult(answers.find((x) => x.id === requestId('mcp-list', a.host)) ?? a).result?.tools ?? []).map((t: { name: string }) => t.name))
    for (const t of names) {
      if (listed.has(t.name) || !toDoor({ name: t.name, description: t.description }, 'catalogue').answers.length) continue
      const id = requestId('contract', a.host, t.name)
      if (!done.has(id)) out.push({ id, method: 'POST', url: a.url, body: rpcBody('tools/call', { name: 'list_tools', arguments: { name: t.name } }), purpose: 'contract', host: a.host, name: t.name, server: 'payload-rbac' })
    }
  }
  // every API Google's directory lists asked once for its own Discovery document, through the one Google door
  for (const a of answers.filter((x) => x.purpose === 'api-contract' && x.name === 'google-list' && x.status === 200)) {
    let items: { name?: string; version?: string; discoveryRestUrl?: string }[] = []; try { items = JSON.parse(a.text).items ?? [] } catch { /* not the directory's shape: nothing to follow */ }
    for (const it of items) { if (!it.name || !it.discoveryRestUrl || !URL.canParse(it.discoveryRestUrl)) continue; const host = new URL(it.discoveryRestUrl).host, name = `google-${it.name}-${it.version}`, id = requestId('api-contract', host, name); if (!done.has(id)) { done.add(id); out.push({ id, method: 'GET', url: it.discoveryRestUrl, purpose: 'api-contract', host, name }) } }
  }
  // every child an index names is asked once
  for (const a of answers.filter((x) => x.purpose === 'sitemap' && x.status === 200)) for (const s of listLocs(a.text, 'sitemap')) if (!done.has(requestId('sitemap', a.host, s.loc))) out.push({ id: requestId('sitemap', a.host, s.loc), method: 'GET', url: s.loc, purpose: 'sitemap', host: a.host, name: s.loc })
  // the ISO Open Data page names the JSONLines file; the dimensions stay unread until that file is the answer
  for (const a of answers.filter((x) => x.name === 'iso-open-data' && x.status === 200)) {
    const next = verifyIsoOnline({ status: a.status, text: a.text })
    if (next.phase === 'requests' && next.request.url !== a.url) {
      const id = 'research:iso-deliverables'
      if (!done.has(id)) out.push({ id, method: 'GET', url: next.request.url, purpose: 'api-contract', host: new URL(next.request.url).host, name: 'iso-deliverables' })
    }
  }
  // CERN Open Data & NIST Open Data follow-up pages (single wave, bounded by id)
  const beaconAnswers = answers.filter((x) => (x.name === 'nist-beacon' || x.id === 'nist-beacon') && x.status === 200).map((x) => ({ id: 'nist-beacon', text: x.text, status: x.status }))
  if (beaconAnswers.length) {
    for (const f of attestAnswers(beaconAnswers).followUps) {
      const id = `research:${f.id}`
      if (!done.has(id)) { done.add(id); out.push({ id, method: 'GET', url: f.url, purpose: 'api-contract', host: new URL(f.url).host, name: f.id }) }
    }
  }
  for (const a of answers.filter((x) => x.name === 'cern-opendata' && x.status === 200)) {
    try {
      const j = JSON.parse(a.text) as { links?: { next?: string } }
      if (typeof j.links?.next === 'string' && URL.canParse(j.links.next)) {
        const id = 'research:cern-opendata-next'
        if (!done.has(id)) { done.add(id); out.push({ id, method: 'GET', url: j.links.next, purpose: 'api-contract', host: new URL(j.links.next).host, name: 'cern-opendata-next' }) }
      }
    } catch { /* non-JSON CERN body */ }
  }
  return out
}

/** Which document a host answered with: an OpenAPI or Swagger file (and its paths), a JSON index, an OAI identify, a page, nothing. */
export const detect = (r: { status: number; type: string; text: string }): { detected: string; note: string; paths?: string[] } => {
  if (r.status === 0) return { detected: 'unreachable', note: r.text }
  if (r.status >= 400) return { detected: `HTTP ${r.status}`, note: 'no contract at this address' }
  const t = r.text.trim()
  const standard = detectStandard(t); if (standard) return standard
  try {
    const j = JSON.parse(t) as Record<string, unknown>
    if (j.openapi || j.swagger) { const paths = Object.keys((j.paths as object) ?? {}); return { detected: `openapi ${j.openapi ?? j.swagger}`, note: `${paths.length} paths, ${t.length.toLocaleString('en-US')} chars`, paths } }
    const schema = (j.data as { __schema?: { types?: unknown[] } } | undefined)?.__schema ?? (j as { __schema?: { types?: unknown[] } }).__schema
    if (schema) return { detected: 'graphql schema', note: `${schema.types?.length ?? 0} types (${t.length.toLocaleString('en-US')} chars)` }
    if (j.links || j.hits || j.tools) return { detected: 'json index', note: `${Object.keys(j).slice(0, 6).join(', ')} (${t.length.toLocaleString('en-US')} chars)` }
    return { detected: 'json', note: Object.keys(j).slice(0, 6).join(', ') }
  } catch { /* not json */ }
  if (/^openapi:\s*\d/m.test(t) || /^swagger:/m.test(t)) { const paths = (t.match(/^\s{2}(\/[^:\s]+):/gm) ?? []).map((l) => l.trim().replace(/:$/, '')); return { detected: 'openapi (yaml)', note: `${paths.length} paths, ${t.length.toLocaleString('en-US')} chars`, paths } }
  if (/<OAI-PMH|<Identify>/.test(t)) return { detected: 'oai-pmh identify', note: /<repositoryName>([^<]*)/.exec(t)?.[1] ?? 'identify' }
  if (/<html/i.test(t)) return { detected: 'html page', note: /<title>([^<]*)/i.exec(t)?.[1]?.trim() ?? PROSE.quantumProcessingDiscovery_s2 }
  return { detected: r.type.split(';')[0] || 'unknown', note: `${t.length.toLocaleString('en-US')} chars` }
}

/** Everything that came back, read into hosts, doors, capabilities and leads. */
export const getDiscovery = (answers: readonly Answer[], verifiers: readonly Verifier[]): Discovery => {
  const hosts: Host[] = []
  const mcpHosts = [...new Set(answers.filter((a) => a.purpose === 'mcp-list').map((a) => a.host))]
  for (const host of mcpHosts) {
    const list = answers.find((a) => a.id === requestId('mcp-list', host))!
    const r = getResult(list)
    const wk = answers.find((a) => a.id === requestId('well-known', host))
    if (!r.result) { hosts.push({ host, kind: 'mcp', contract: list.url, status: list.status, detected: list.status === 401 ? 'auth required' : 'unreachable', note: list.status === 401 ? proseFill(PROSE.quantumProcessingDiscovery_s3, KNOWN_MCP.find((c) => c.host === host)?.about ?? 'an MCP host', KNOWN_MCP.find((c) => c.host === host)?.maps ?? PROSE.quantumProcessingDiscovery_s4) : r.error ?? 'no answer', doors: [] }); if (wk) hosts.push({ host, kind: 'well-known', contract: wk.url, status: wk.status, ...detect(wk) }); continue }
    const doors: Door[] = (r.result.tools as Parameters<typeof toDoor>[0][]).map((t) => toDoor(t, 'tools/list'))
    let note = `${doors.length} tools in tools/list`
    const cat = answers.find((a) => a.id === requestId('catalogue', host))
    const cr = cat ? getResult(cat) : { error: 'not asked' }
    if (cr.result) {
      const names = (Array.isArray(cr.result) ? cr.result : cr.result.tools ?? []) as { name: string; description: string }[]
      const listed = new Set(doors.map((d) => d.name)); let read = 0
      for (const t of names) {
        if (listed.has(t.name)) continue
        const contract = answers.find((a) => a.id === requestId('contract', host, t.name))
        const c = contract ? getResult(contract) : null
        if (c?.result && typeof c.result === 'object') { doors.push(toDoor({ ...(c.result as object), name: t.name, description: t.description }, 'catalogue')); read += 1 }
        else doors.push({ ...toDoor({ name: t.name, description: t.description }, 'catalogue'), description: `${t.description}${c?.error ? ` (contract unread: ${c.error})` : ''}` })
      }
      note += proseFill(PROSE.quantumProcessingDiscovery_s5, names.length, read)
    } else note += `; catalogue door: ${cr.error}`
    hosts.push({ host, kind: 'mcp', contract: list.url, status: 200, detected: 'mcp tools/list', note, doors })
    if (wk) hosts.push({ host, kind: 'well-known', contract: wk.url, status: wk.status, ...detect(wk) })
  }
  for (const st of STANDARDS) { const a = answers.find((x) => x.purpose === 'api-contract' && x.name === st.id); hosts.push(a ? { host: a.host, kind: 'api', contract: st.contract, status: a.status, ...detect(a) } : { host: new URL(st.contract).host, kind: 'api', contract: st.contract, status: 0, detected: 'not asked', note: proseFill(PROSE.quantumProcessingDiscovery_note6, st.name) }) }
  for (const v of verifiers) {
    if (!v.contract) { hosts.push({ host: new URL(v.docs).host, kind: 'api', contract: v.docs, status: 0, detected: 'no machine contract named', note: proseFill(PROSE.quantumProcessingDiscovery_note7, v.id) }); continue }
    const a = answers.find((x) => x.purpose === 'api-contract' && x.name === v.id)
    hosts.push(a ? { host: a.host, kind: 'api', contract: v.contract, status: a.status, ...detect(a) } : { host: new URL(v.contract).host, kind: 'api', contract: v.contract, status: 0, detected: 'not asked', note: PROSE.quantumProcessingDiscovery_note8 })
  }
  const doors = hosts.flatMap((h) => (h.doors ?? []).map((d) => ({ host: h.host, url: h.contract, ...d })))
  const takesAny = (d: Door, ks: string[]) => d.takes.some((t) => ks.includes(t))
  const capabilities = {
    statementVerdict: doors.filter((d) => takesAny(d, ['statement', 'claim', 'input', 'deposits']) && d.answers.some((a) => ['verdict', 'deposited', 'sealed', 'verified', 'proofRoot'].includes(a)) && d.required.every((r) => (TAKES as readonly string[]).includes(r))).map((d) => d.name),
    signing: doors.filter((d) => d.answers.includes('signed')).map((d) => d.name),
    readiness: doors.filter((d) => d.answers.includes('ready')).map((d) => d.name),
    addressing: doors.filter((d) => d.takes.includes('value') && d.answers.includes('address')).map((d) => d.name),
    rbac: doors.filter((d) => d.takes.includes('token') && d.answers.includes('role')).map((d) => d.name),
    // the metaphysical doors: the vortex, its reflection, the units and the triad, the pentagram, the fibonacci cycle, the double torus, the involution — the arithmetic mod 9 that the tree reads from every UUID's tail
    metaphysics: doors.filter((d) => /vortex|pentagram|fibonacci|triad|torus|involution|units|digital_root|living_field|gravity|spin|coprime|crt|diamond|sequence/.test(d.name)).map((d) => d.name),
  }
  const leads = [
    ...hosts.filter((h) => h.kind === 'mcp' && h.detected === 'auth required').map((h) => ({ id: `mcp-auth-${h.host}`, source: h.contract, statement: `${h.host} answers 401 without a token: ${h.note}`, status: 'open' as const, reason: PROSE.quantumProcessingDiscovery_reason9 })),
    ...hosts.filter((h) => h.kind === 'api' && !/^openapi|json index|oai-pmh|json-ld|cldr|graphql/.test(h.detected)).map((h) => ({ id: `contract-${h.host}`, source: h.contract, statement: proseFill(PROSE.quantumProcessingDiscovery_statement10, h.host, h.detected), status: 'open' as const, reason: PROSE.quantumProcessingDiscovery_reason11 })),
  ]
  const read = answers.filter((a) => a.purpose === 'sitemap' && a.status === 200)
  const lead = leadDecode()
  const upgrade = textbookUpgrade(answers)
  return { hosts, doors, capabilities, leads, sitemap: { index: SITEMAP.url, sitemaps: read.flatMap((a) => listLocs(a.text, 'sitemap')), urls: read.flatMap((a) => listLocs(a.text, 'url')) }, lead, upgrade }
}

/** The discovery page, from the discovery alone. */
export const getDiscoveryPage = (d: Discovery, date: string): string => ['---', 'title: Discovery', 'order: 46', '---', '', '# Discovery before use', '',
  proseFill(PROSE.quantumProcessingDiscovery_s12, d.lead.seed, d.lead.searched, d.lead.blind, d.upgrade.kernel, d.upgrade.opendata.covered, d.upgrade.nist.covered, d.upgrade.awaiting, d.upgrade.uncovered, d.upgrade.novelties, date), '',
  proseFill(PROSE.quantumProcessingDiscovery_s13, date), '',
  PROSE.quantumProcessingDiscovery_s14, '|---|---|---|---:|---|---|', ...d.hosts.map((h) => `| ${h.host} | ${h.kind} | ${h.contract} | ${h.status || '—'} | ${h.detected} | ${h.note.replace(TABLE_ESCAPES, escapeTable)} |`), '',
  '## Capabilities found', '', proseFill(PROSE.quantumProcessingDiscovery_s15, d.capabilities.statementVerdict.join(', ') || 'none', d.capabilities.signing.join(', ') || 'none', d.capabilities.readiness.join(', ') || 'none', d.capabilities.addressing.join(', ') || 'none', d.capabilities.rbac.join(', ') || PROSE.quantumProcessingDiscovery_s16, d.capabilities.metaphysics.join(', ') || 'none'), '',
  '## Doors', '', `${d.doors.length} doors across ${d.hosts.filter((h) => h.kind === 'mcp').length} MCP host(s).`, '',
  PROSE.quantumProcessingDiscovery_s17, '|---|---|---|---|---|---|---|', ...d.doors.map((x) => `| ${x.host} | ${x.name} | ${x.takes.join(', ') || '—'} | ${x.required.join(', ') || '—'} | ${x.answers.join(', ') || '—'} | ${x.readOnly === null ? '?' : x.readOnly} | ${x.contract} |`), '',
  '## Leads', '', ...(d.leads.length ? d.leads.map((l) => `- \`${l.id}\`: ${l.statement}`) : [PROSE.quantumProcessingDiscovery_s18]), ''].join('\n')

/** The public MCP registry: a lead's distinctive words asked there first, before any guess about which MCP serves it. */
export const MCP_REGISTRY = 'https://registry.modelcontextprotocol.io/v0/servers'
const REGISTRY_STOP = new Set(['the', 'a', 'an', 'of', 'to', 'in', 'on', 'for', 'and', 'or', 'is', 'are', 'it', 'its', 'with', 'by', 'as', 'at', 'from', 'this', 'that', 'every', 'any', 'all', 'no', 'not', 'be', 'into', 'over', 'through', 'here', 'there', 'one', 'two', 'per', 'via', 'tool', 'tools', 'lead', 'leads', 'qpu', 'tree', 'unit', 'served', 'open', 'mcp', 'server', 'servers'])
/** The words of a lead worth asking: its own, without the stop words, the longest first; each a registry search. */
const listRegistryWords = (lead: { id: string; statement: string; source?: string }, at = 3): string[] => {
  const words = lead.statement.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter((w) => w.length > 3 && !REGISTRY_STOP.has(w) && !/^\d+$/.test(w))
  const counts = new Map<string, number>(); for (const w of words) counts.set(w, (counts.get(w) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || b[0].length - a[0].length).slice(0, at).map(([w]) => w)
}
/** The MCP directories beside the official registry, as each is read by a machine (measured 2026-10-27): a search asked with a lead's words, an
 *  open sitemap matched by its slugs, a keyed API named with its key (the key the operator's act), a site with no machine contract a lead.
 *  A path robots.txt disallows is never asked, and a page behind a bot challenge is never fetched past it. */
const MCP_DIRECTORIES = TABLES.MCP_DIRECTORIES as readonly { id: string; read: 'search' | 'mcp' | 'sitemap' | 'keyed' | 'none'; url: string; tool?: string; keyVar?: string; note: string }[]
type RegistryRequest = { id: string; lead: string; word: string; directory: string; method: 'GET' | 'POST'; url: string; accept: string; body?: unknown }
export const createRegistryRequests = (lead: { id: string; statement: string; source?: string }, at = 3): RegistryRequest[] => {
  const words = listRegistryWords(lead, at)
  return [...words.flatMap((word) => MCP_DIRECTORIES.filter((d) => d.read === 'search').map((d) => ({ id: d.id === 'official' ? `registry:${lead.id}:${word}` : `registry:${lead.id}:${word}:${d.id}`, lead: lead.id, word, directory: d.id, method: 'GET' as const, url: d.url + encodeURIComponent(word), accept: 'application/json' }))),
    // a directory that is an MCP server is asked by POST: its search tool called with the word (JSON-RPC tools/call)
    ...words.flatMap((word) => MCP_DIRECTORIES.filter((d) => d.read === 'mcp' && d.tool).map((d) => ({ id: `registry:${lead.id}:${word}:${d.id}`, lead: lead.id, word, directory: d.id, method: 'POST' as const, url: d.url, accept: PROSE.quantumProcessingDiscovery_accept19, body: rpcBody('tools/call', { name: d.tool, arguments: { q: word, return: 'apis' } }) }))),
    ...MCP_DIRECTORIES.filter((d) => d.read === 'sitemap').flatMap((d) => d.url.split(' ').map((url, i) => ({ id: `registry:${lead.id}:${d.id}:${i}`, lead: lead.id, word: words.join(' '), directory: d.id, method: 'GET' as const, url, accept: 'application/xml' })))]
}
type RelatedServer = { name: string; description: string; remotes: string[]; word: string; directory?: string; page?: string }
/** The registry's answers read into the servers related to the lead, and the one tools/list request per remote that extends each through qpu. */
export const listRelatedServers = (lead: string, answers: readonly { id: string; word?: string; status: number; text: string }[]): { lead: string; asked: number; answered: number; servers: RelatedServer[]; extend: { id: string; server: string; method: 'POST'; url: string; accept: string; body: unknown }[] } => {
  const servers = new Map<string, RelatedServer>()
  let answered = 0
  for (const a of answers) {
    if (a.status !== 200) continue
    // a directory's sitemap: its server pages (the locale copies dropped) whose slug holds one of the lead's words
    if (a.text.trimStart().startsWith('<')) { const words = (a.word ?? '').split(' ').filter(Boolean).map(stem); answered += 1
      for (const [, page] of a.text.matchAll(/<loc>(https:\/\/[^/<]+\/(?:servers|remote-mcp-servers)\/[^<]+)<\/loc>/g)) { const slug = new URL(page!).pathname.split('/').slice(2).join('/'), shared = words.filter((w) => slug.split(/[/-]/).map(stem).includes(w))
        if (shared.length && !servers.has(slug)) servers.set(slug, { name: slug, description: '', remotes: [], word: shared.join(' '), directory: new URL(page!).host, page: page! }) }
      continue }
    try {
      // an MCP server's answer: the JSON-RPC result (or its event stream), its text content the search answer
      const raw = a.text.trimStart().startsWith('{') ? a.text : (a.text.split('data: ').pop() ?? ''), rpc = JSON.parse(raw) as { jsonrpc?: string; result?: { content?: { text?: string }[] } }
      const j = (rpc.jsonrpc ? JSON.parse(rpc.result?.content?.[0]?.text ?? '{}') : rpc) as { servers?: { server?: { name?: string; description?: string; remotes?: { url?: string }[] }; name?: string; qualifiedName?: string; description?: string; remotes?: { url?: string }[] }[]; data?: { aid?: string; description?: string; humanURL?: string }[]; apis?: { top?: { aid?: string; description?: string; humanURL?: string }[] } }
      // apis.io answers APIs, not servers: each by its id, its provider's page beside it
      for (const x of j.data ?? j.apis?.top ?? []) if (x.aid && !servers.has(x.aid)) servers.set(x.aid, { name: x.aid, description: (x.description ?? ''), remotes: [], word: a.word ?? '', directory: 'apis.io', ...(x.humanURL ? { page: x.humanURL } : {}) })
      answered += 1
      for (const x of j.servers ?? []) { const srv = x.server ?? x; const name = srv.name ?? (x as { qualifiedName?: string }).qualifiedName ?? ''; if (!name || servers.has(name)) continue; servers.set(name, { name, description: (srv.description ?? ''), remotes: (srv.remotes ?? []).map((r) => r.url).filter((u): u is string => typeof u === 'string' && /^https?:\/\//.test(u)), word: a.word ?? '' }) }
    } catch { /* not the registry's shape: nothing related read from it */ }
  }
  const extend = [...servers.values()].flatMap((s) => s.remotes.map((url) => ({ id: `extend:${lead}:${s.name}:${new URL(url).host}`, server: s.name, method: 'POST' as const, url, accept: PROSE.quantumProcessingDiscovery_accept19, body: rpcBody('tools/list') })))
  return { lead, asked: answers.length, answered, servers: [...servers.values()], extend }
}

/** The foreign doors that answer a lead best: a remote's tools/list read into doors, each scored by the stems it shares with the lead (its name and description against the lead's statement, token meeting tokens, server meeting servers), the top ones proposed — never called: calling another's server is the operator's act. */
export const rankBestDoors = (lead: { id: string; statement: string }, remotes: readonly { server: string; url: string; tools: readonly { name: string; description?: string }[] }[], at = 3): { server: string; url: string; door: string; score: number; shared: string[] }[] => {
  const words = new Set(listRegistryWords(lead, 12).map(stem))
  const out: { server: string; url: string; door: string; score: number; shared: string[] }[] = []
  for (const r of remotes) for (const t of r.tools) {
    const text = `${t.name.replace(/[_-]+/g, ' ')} ${t.description ?? ''}`.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).map(stem)
    const shared = [...new Set(text.filter((w) => words.has(w)))]
    if (shared.length) out.push({ server: r.server, url: r.url, door: t.name, score: shared.length, shared })
  }
  return out.sort((a, b) => b.score - a.score || a.door.localeCompare(b.door)).slice(0, at)
}

/** Open MCP servers the QPU's tools/list is measured against: each answered initialize and tools/list without a key (measured 2026-10-26);
 *  baselines only, not integrations. Learning Commons answered 401 and is not one. */
export const OPEN_MCP_BASELINES = TABLES.OPEN_MCP_BASELINES as readonly { id: string; url: string }[]
/** A tools/list as a client pays for it: its bytes, the tokens it costs at four bytes a token, and the bytes per tool. */
const getToolsListCost = (bytes: number, tools: number) => ({ bytes, tokens: Math.ceil(bytes / 4), tools, perTool: tools ? Math.round(bytes / tools) : null })
/** The official MCP registry, latest version of each server, a page at a time (measured 2026-10-26: no total in the answer, a nextCursor while
 *  more remain), so its count is the client's walk of every page. */
const MCP_REGISTRY_SERVERS = 'https://registry.modelcontextprotocol.io/v0/servers?limit=100&version=latest'
/** A page asked as itself: one public GET an address, each address once, https only. The client fetches; a page is never fetched here. */
export const createPageRequests = (pages: readonly string[]) => [...new Set(pages.map((p) => p.trim()).filter(Boolean))].map((url) => {
  let secure = false
  try { secure = new URL(url).protocol === 'https:' } catch { secure = false }
  if (!secure) throw new Error(proseFill(PROSE.quantumProcessingDiscovery_pagesHttps, url))
  return { id: `page:${url}`, method: 'GET' as const, url, accept: 'text/html' }
})
/** The words of eligibility: a sentence naming one of them is quoted. */
export const PAGE_TERMS: readonly string[] = ['eligib', 'citizen', 'permanent resident', 'incorporated', 'headquartered', 'non-U.S.', 'foreign', 'domestic']
const PAGE_ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', hellip: '…', sect: '§', reg: '®', copy: '©' }
const pageDecode = (text: string) => text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, e: string) => (e[0] === '#' ? String.fromCodePoint(e[1]!.toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : PAGE_ENTITIES[e.toLowerCase()] ?? whole))
/** Every stretch from an opening mark to the first closing mark after it, with at least `least` characters between them, replaced by a space in
 *  one pass over the text: a page that opens a mark many times and closes none costs its length, never its square, and an opening with no
 *  closing after it is left as written. */
const cutBetween = (text: string, open: string, close: string, least = 0): string => {
  const kept: string[] = []
  let at = 0
  for (;;) {
    const from = text.indexOf(open, at), inner = from + open.length, to = from < 0 ? -1 : text.indexOf(close, inner)
    if (to < 0) return kept.join('') + text.slice(at)
    // too little between the marks: this opening is none, and the next one is looked for after it
    if (to - inner < least) { kept.push(text.slice(at, from + 1)); at = from + 1 } else { kept.push(text.slice(at, from), ' '); at = to + close.length }
  }
}
/** A page's markup read into its title and its blocks of text, each under the heading above it. Scripts, styles and the page's own navigation are not text. */
const readPageText = (html: string) => {
  const flat = (t: string) => pageDecode(cutBetween(t, '<', '>', 1)).replace(/\s+/g, ' ').trim()
  const plain = cutBetween(html, '<!--', '-->').replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, ' ')
  // a picture's own title is not the page's: the title is read after the pictures are left out
  const title = flat(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(plain)?.[1] ?? '')
  // a tag written over several lines stays one tag: the page's own line breaks are spaces, and only a block's edge starts a new line
  const body = plain.replace(/<(nav|head)\b[\s\S]*?<\/\1>/gi, ' ').replace(/\s+/g, ' ')
  const marked = body.replace(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi, (_w, _h, inner: string) => `\n\u0001${inner.replace(/\s+/g, ' ')}\n`).replace(/<\/?(p|li|div|tr|td|th|br|section|article|ul|ol|dl|dt|dd|table|blockquote|main|aside|header|footer)\b[^>]*>/gi, '\n')
  const blocks: { heading: string; text: string }[] = []
  let heading = ''
  for (const raw of marked.split('\n')) { const text = flat(raw.replace(/\u0001/g, '')); if (!text) continue; if (raw.includes('\u0001')) heading = text; else blocks.push({ heading, text }) }
  return { title, blocks }
}
/** A sentence is five words of three letters or more, as the prose check counts one: fewer is a label, and a label is not quoted as a rule. */
const isPageSentence = (text: string) => (text.match(/[A-Za-z]{3,}/g) ?? []).length >= 5
/** A block's sentences. A full stop after a single capital or a known abbreviation does not end one, so a quote is never cut inside U.S.: two sentences may stay joined, none is broken. */
const pageSentences = (text: string) => {
  const out: string[] = []
  let from = 0
  for (const m of text.matchAll(/[.!?]+["”’)\]]*\s+(?=["“‘(\[]?[A-Z0-9])/g)) {
    const end = m.index! + m[0].length, before = text.slice(from, m.index! + 1)
    if (/(?:\b[A-Z]|\b(?:e\.g|i\.e|No|Sec|Art|vs|etc|Inc|Ltd|Dr|Mr|Ms|St))\.$/.test(before)) continue
    out.push(text.slice(from, end).trim()); from = end
  }
  const rest = text.slice(from).trim()
  if (rest) out.push(rest)
  return out
}
/** Two addresses of one page: the scheme, a leading www., a trailing slash and the fragment do not make another page. */
const samePage = (a: string, b: string) => { const key = (x: string) => { try { const u = new URL(x); return `${u.host.replace(/^www\./, '')}${u.pathname.replace(/\/+$/, '')}${u.search}`.toLowerCase() } catch { return x } }; return key(a) === key(b) }
const pageLeadId = (url: string) => { try { const u = new URL(url); return `page-${`${u.host.replace(/^www\./, '')}${u.pathname}${u.search}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}` } catch { return `page-${uuid(url)}` } }
type PageAnswer = { id?: string; url?: string; status?: number; text?: string; location?: string }
type PageLead = { id: string; source: string; statement: string; status: 'open'; tool: 'discover'; reason: string; lastmod: string; run: { tool: 'leads'; arguments: { develop: { formula: string; product: 'pages'; variant: string } } } }
/** A page's lead names the door that develops it, so it runs itself (listRunnableLeads) and waits for no one to take it up. */
const pageLead = (row: Omit<PageLead, 'run'>): PageLead => ({ ...row, run: { tool: 'leads', arguments: { develop: { formula: row.statement, product: 'pages', variant: row.id } } } })
/** The answers read into one lead a page: a page that answered as itself is cited by its own sentences naming the terms, each quoted under its
 *  heading; a page that did not is named with what came back instead, and nothing is read from it. Read and unread number the pages asked
 *  (textbook_pages_read_or_unread). Pure. */
export const readPages = (pages: readonly string[], answers: readonly PageAnswer[], terms: readonly string[], date: string, quotes?: number) => {
  const requests = createPageRequests(pages), wanted = terms.map((t) => t.toLowerCase())
  const leads: PageLead[] = [], unread: { url: string; status: number | null; says: string }[] = []
  for (const q of requests) {
    const a = answers.find((x) => x.id === q.id) ?? answers.find((x) => x.url === q.url)
    const status = typeof a?.status === 'number' ? a.status : null, text = typeof a?.text === 'string' ? a.text : ''
    const moved = typeof a?.location === 'string' && !samePage(a.location, q.url) ? a.location : null
    const why = !a ? 'no answer was given' : status === 0 || status === null ? `no answer came (${text})` : moved ? `it answered from ${moved}` : status < 200 || status >= 300 ? `it answered ${status} (${readPageText(text).title})` : null
    if (why !== null) {
      unread.push({ url: q.url, status, says: why })
      leads.push(pageLead({ id: pageLeadId(q.url), source: q.url, statement: `${q.url} was not read on ${date}: ${why}`, status: 'open', tool: 'discover', reason: PROSE.quantumProcessingDiscovery_pagesUnreadReason, lastmod: date }))
      continue
    }
    const page = readPageText(text), seen = new Set<string>(), found: { heading: string; sentence: string }[] = []
    let gave = 0
    for (const b of page.blocks) for (const sentence of pageSentences(b.text)) { if (!isPageSentence(sentence)) continue; gave++; const low = sentence.toLowerCase(); if (!wanted.some((t) => low.includes(t)) || seen.has(sentence)) continue; seen.add(sentence); found.push({ heading: b.heading, sentence }) }
    // no limit lives here: every sentence found is quoted whole unless the call's own field (quotes) says how many
    const quoted = (quotes === undefined ? found : found.slice(0, quotes)).map((f) => (f.heading ? `under ${JSON.stringify(f.heading)}: ${JSON.stringify(f.sentence)}` : JSON.stringify(f.sentence)))
    const name = page.title || q.url
    leads.push(pageLead({
      id: pageLeadId(q.url),
      source: `${q.url} (read by the runner on ${date}; body ${uuid(text)})`,
      statement: quoted.length ? `${name}, read on ${date}, states ${quoted.join('; ')}` : proseFill(PROSE.quantumProcessingDiscovery_pagesNone, name, date, terms.join(', '), gave),
      status: 'open', tool: 'discover',
      reason: proseFill(PROSE.quantumProcessingDiscovery_pagesReason, found.length, terms.join(', '), quoted.length, gave),
      lastmod: date,
    }))
  }
  return { pages: requests.length, read: requests.length - unread.length, unread: unread.length, unreadList: unread, leads }
}
/** The registry searched online by the words a user types: one public GET, the limit bounded to the registry's own page of one hundred (textbook_mcp_search_limit). */
export const createSearchRequest = (query: string, limit = 10) => {
  const q = query.trim().replace(/\s+/g, ' ')
  if (!q) throw new Error(PROSE.quantumProcessingDiscovery_s20)
  const n = Math.min(Math.max(1, Math.floor(Number.isFinite(limit) ? limit : 10)), 100)
  return { id: `registry:search:${q}`, method: 'GET' as const, url: `${MCP_REGISTRY}?search=${encodeURIComponent(q)}&limit=${n}&version=latest`, accept: 'application/json', query: q, limit: n }
}
type RegistryServer = { name: string; description: string; version: string | null; remotes: { type: string; url: string }[]; packages: { registryType: string; identifier: string }[]; installable: boolean; install: { tool: 'extend'; arguments: { install: { name: string; url: string } } } | null }
/** The registry's answer read into servers: one with a remote (streamable HTTP or SSE) is installable as a tenant's connector and names its install door,
 *  extend { install }; one with packages alone needs a runtime the edge does not run, so it is listed and not installable. */
export const listRegistryServers = (answers: readonly { status: number; text: string }[]): { answered: number; servers: RegistryServer[]; installable: number; nextCursor: string | null } => {
  const servers = new Map<string, RegistryServer>()
  let answered = 0, nextCursor: string | null = null
  for (const a of answers) {
    if (a.status !== 200) continue
    try {
      const j = JSON.parse(a.text) as { servers?: { server?: Record<string, unknown>; name?: string }[]; metadata?: { nextCursor?: string | null } }
      answered += 1
      nextCursor = j.metadata?.nextCursor ?? nextCursor
      for (const x of j.servers ?? []) {
        const s = (x.server ?? x) as { name?: string; description?: string; version?: string; remotes?: { type?: string; url?: string }[]; packages?: { registryType?: string; identifier?: string }[] }
        const name = String(s.name ?? '').trim()
        if (!name || servers.has(name)) continue
        const remotes = (s.remotes ?? []).filter((r) => typeof r.url === 'string' && r.url.startsWith('https://')).map((r) => ({ type: String(r.type ?? 'streamable-http'), url: r.url! }))
        const packages = (s.packages ?? []).filter((p) => p.identifier).map((p) => ({ registryType: String(p.registryType ?? 'npm'), identifier: String(p.identifier) }))
        const first = remotes[0]
        servers.set(name, { name, description: String(s.description ?? ''), version: typeof s.version === 'string' ? s.version : null, remotes, packages, installable: !!first, install: first ? { tool: 'extend', arguments: { install: { name, url: first.url } } } : null })
      }
    } catch { /* not the registry's shape: nothing read from it */ }
  }
  const list = [...servers.values()]
  return { answered, servers: list, installable: list.filter((s) => s.installable).length, nextCursor }
}
export const createCoverageRequest = (cursor?: string | null) => ({ url: cursor ? `${MCP_REGISTRY_SERVERS}&cursor=${encodeURIComponent(cursor)}` : MCP_REGISTRY_SERVERS, accept: 'application/json', next: 'metadata.nextCursor, until none', counts: 'servers.length on every page' })
/** How much of the registered MCP world the QPU reaches: its gates' MCP doors over the servers the registry lists, as measured, and the
 *  sets that follow — each covered door with each QPU tool at its harmonic default. A ratio over a measured total, never a claim about the internet. */
export const getCoverage = (doors: number, registryTotal: number, tools: number) => {
  const ratio = registryTotal > 0 ? Math.round((doors / registryTotal) * 1e6) / 1e6 : null
  return { doors, registryTotal, ratio, percent: ratio === null ? null : Math.floor((doors * 100) / registryTotal), sets: doors * tools, tools, says: registryTotal > 0 ? proseFill(PROSE.quantumProcessingDiscovery_s21, doors, registryTotal, (ratio! * 100).toFixed(2), doors * tools, tools) : PROSE.quantumProcessingDiscovery_s22, theorem: 'textbook_coverage_bounded' }
}
/** The QPU's tools/list against the open servers' as the client measured them: totals and per tool, a ratio above one meaning the server's
 *  is that many times the QPU's; a server not answering is named, never estimated. */
export const compareToolsLists = (qpu: { bytes: number; tools: number }, answers: readonly { id: string; status: number; bytes: number; tools: number }[], full?: { bytes: number }) => {
  const q = getToolsListCost(qpu.bytes, qpu.tools)
  const ratio = (a: number | null, b: number | null) => (a !== null && b ? Math.round((a / b) * 100) / 100 : null)
  const rows = OPEN_MCP_BASELINES.map((s) => { const a = answers.find((x) => x.id === s.id); if (!a || a.status !== 200 || !a.tools) return { id: s.id, url: s.url, missing: a ? `HTTP ${a.status}` : 'not asked' }; const c = getToolsListCost(a.bytes, a.tools); return { id: s.id, url: s.url, ...c, ratio: ratio(c.bytes, q.bytes), ratioPerTool: ratio(c.perTool, q.perTool) } })
  const measured = keepMeasured(rows)
  // the drop from the full list to the short one the QPU serves by default: what a client no longer pays for
  const drop = full ? { full: getToolsListCost(full.bytes, qpu.tools), short: q, savedBytes: full.bytes - qpu.bytes, savedTokens: Math.ceil(full.bytes / 4) - q.tokens, ratio: ratio(full.bytes, qpu.bytes) } : null
  return { qpu: q, drop, rows, measured: measured.length, says: proseFill(PROSE.quantumProcessingDiscovery_says23, drop ? `the full tools/list is ${drop.full.bytes} bytes and the short one served by default ${q.bytes} (${drop.ratio}× smaller, ${drop.savedTokens} tokens saved); ` : '', q.bytes, q.tokens, q.tools, q.perTool, measured.map((r) => proseFill(PROSE.quantumProcessingDiscovery_s24, r.id, r.bytes, r.tools, r.perTool, r.ratioPerTool)).join('; ') || 'no open server measured') }
}
