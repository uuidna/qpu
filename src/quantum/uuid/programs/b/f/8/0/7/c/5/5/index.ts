// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// Google APIs & Google Quantum AI challenge solver for the QPU Payload plugin.
// Solves every Google challenge modeled in the tree (Willow, Sycamore, Surface Code QEC, RCS/XEB,
// Quantum Echoes OTOC, Cirq QVM, ReCirq QAOA & Shor, OpenFermion H₂ VQE, Qualtran FTQC & Magic State,
// Google Roadmap, Google Discovery One-Door & Named Endpoints, Google Workspace Forms/Docs/Drive &
// 26,244 Institution Sets, Google Cloud MCPs & RBAC Standards, Google Patents/Gemini/XPRIZE/Sitemap)
// via the pure QPU/Google toolbox doors and exposes content-addressed receipts through Payload API.
import { TEXTBOOK_THEOREMS } from '../../../../../../../../3/4/7/e/0/c/e/0/index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { canonicalText, channel, entryText, hexbit, registerWorkerCacheReleaser, seal, uuid, uuidQubits, LEAN_REGISTER } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { hex, sha256, utf8 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { LICENSE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { evaluate, recomputeClay } from '../../../../../../../../9/d/1/0/1/4/3/9/index.ts'
import { THEOREM_KEYS, THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { ISO_OPEN_DEFINITIONS } from '../../../../../../../../0/b/7/1/f/2/4/6/index.ts'
import { DEVICES, WILLOW, getAverageConnectivity, isBelowThreshold } from '../../../../../../../../f/7/e/3/6/2/f/6/index.ts'
import { QUANTUM_ECHOES } from '../../../../../../../../a/7/e/6/0/d/5/7/index.ts'
import { APPLICATIONS, ROADMAP } from '../../../../../../../../4/c/8/3/c/b/c/a/index.ts'
import { GOOGLE_DISCOVERY, GOOGLE_DOCUMENTS, GOOGLE_ENDPOINTS, GOOGLE_HOST, GEMINI_API, WORKSPACE_MCP } from '../../../../../../../../c/7/b/f/7/4/4/1/index.ts'
import { rbac } from '../../../../../../../../c/b/4/8/a/7/f/4/index.ts'
import { checkAccess, getAccess, listRolesFromGroups, type Ability } from '../../../../../../../../c/3/d/1/3/3/a/8/index.ts'
import { getWorkspace } from '../../../../../../../../8/3/3/f/b/2/f/8/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { defineTool, isObj, listTools, entriesOf } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { flowWidget } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'
import { HEXBIT_LAW } from '../../../../../../../6/4/6/e/a/0/1/index.ts'

// the handler's call, bound by mcp.ts once it is defined: a toolbox imports nothing from the handler, so the chooser's import of raid
// (raid → payload → google) no longer pulls the handler and its examples in while raid is still loading (the cycle that threw on RAID)
import type { Call } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { ISO } from '../../../../../../../4/2/5/4/0/d/7/index.ts'
let boundCall: Call | null = null
export const bindGoogleCall = (c: Call): void => { boundCall = c }
const call: Call = (name, args) => { if (!boundCall) throw new Error(PROSE.quantumProcessingToolboxesGoogle_s1); return boundCall(name, args) }

const discoveryMethods = (d: any): any[] => { const out: any[] = [], level = [d]; while (level.length) { const r = level.pop(); out.push(...Object.values(r?.methods ?? {})); level.push(...Object.values(r?.resources ?? {})) } return out }
// One Google call as the qpu-google-call job runs it: a Google page or MCP endpoint by its host, or an API method validated against its Discovery
// document (the method by id, every parameter known, the required present, enums and patterns held, no credential from the caller); without the
// document the plan names where the job reads it, keyless
export const googleCall = (c: { api?: string; version?: string; method?: string; params?: Record<string, unknown>; body?: unknown; url?: string; httpMethod?: string; endpoint?: string; discovery?: any; role?: string }) => {
  const claimed = typeof c.role === 'string' ? c.role : undefined
  const guard = <T extends { allowed: boolean | null }>(answer: T, httpMethod: string): T & { rbac: ReturnType<typeof rbac>; allowed: boolean | null; why?: string } => {
    const access = rbac('apis', httpMethod, claimed)
    if (answer.allowed === true && !access.access) return { ...answer, allowed: false, why: proseFill(PROSE.quantumProcessingToolboxesGoogle_why41, access.role, access.action), rbac: access }
    return { ...answer, rbac: access }
  }
  const no = (why: string, httpMethod = 'GET') => guard({ phase: 'google-call' as const, allowed: false as const, why }, httpMethod), ok = (method: string, url: string, httpMethod: string, scopes: string[]) => guard({ phase: 'google-call' as const, allowed: true as const, method, request: { url, httpMethod, body: c.body ?? null, scopes }, ...(scopes.length ? { token: GOOGLE_DISCOVERY.token } : {}) }, httpMethod)
  if (c.url) { const u = URL.canParse(c.url) ? new URL(c.url) : null; return u?.protocol === 'https:' && GOOGLE_HOST.test(u.hostname) ? (/[?&](key|access_token|secret|api_secret)=/.test(u.search) ? no(`${u.hostname}: a credential is the server's to add`) : ok(u.hostname, u.href, c.httpMethod ?? 'GET', [])) : no(proseFill(PROSE.quantumProcessingToolboxesGoogle_s42, c.url)) }
  // a named endpoint outside Discovery: its URL and method from the registry, its secret the server's
  if (c.endpoint) { const e = Object.hasOwn(GOOGLE_ENDPOINTS, c.endpoint) ? GOOGLE_ENDPOINTS[c.endpoint] : null; if (!e) return no(`${c.endpoint} is not a named Google endpoint`); const p = c.params ?? {}; return e.secret.param in p ? no(`${c.endpoint}: ${e.secret.param} is the server's credential`) : { ...ok(c.endpoint, `${e.url}?${new URLSearchParams(Object.entries(p).map(([k, v]) => [k, String(v)]))}`, e.httpMethod, []), secret: e.secret } }
  const d = c.discovery
  if (!d) return guard({ phase: 'google-call' as const, allowed: null, discovery: GOOGLE_DISCOVERY.rest.replace('{api}', () => encodeURIComponent(c.api ?? '')).replace('{version}', () => encodeURIComponent(c.version ?? '')) }, 'GET')
  const m = discoveryMethods(d).find((x) => x.id === c.method || x.id === `${d.name}.${c.method}`)
  if (!m) return no(`${c.method} is not a method of ${d.name} ${d.version}`, 'GET')
  const known: Record<string, { required?: boolean; enum?: string[]; pattern?: string; location?: string }> = { ...d.parameters, ...m.parameters }, p = c.params ?? {}, list = (v: unknown) => [v].flat().map(String)
  const bad = [...Object.keys(p).filter((k) => !known[k] || /^(key|access_token|oauth_token)$/.test(k)).map((k) => (known[k] ? `${k} is the server's credential` : `${k} unknown`)), ...Object.entries(known).filter(([k, s]) => s.required && p[k] == null).map(([k]) => `${k} required`), ...Object.entries(p).filter(([k, v]) => known[k]?.enum && !list(v).every((x) => known[k]!.enum!.includes(x))).map(([k]) => `${k} not in its enum`), ...Object.entries(p).filter(([k, v]) => known[k]?.pattern && !list(v).every((x) => new RegExp(known[k]!.pattern!).test(x))).map(([k]) => `${k} does not match ${known[k]!.pattern}`), ...(c.body != null && !m.request ? ['the method takes no body'] : [])]
  if (bad.length) return no(`${m.id}: ${bad.join(', ')}`, m.httpMethod)
  const q = new URLSearchParams(Object.entries(p).filter(([k]) => known[k]!.location === 'query').flatMap(([k, v]) => list(v).map((x) => [k, x])))
  return ok(m.id, `${d.rootUrl}${d.servicePath ?? ''}${String(m.path).replace(/\{(\+?)(\w+)\}/g, (_, plus: string, k: string) => (plus ? String(p[k]) : encodeURIComponent(String(p[k]))))}${q.size ? `?${q}` : ''}`, m.httpMethod, m.scopes ?? [])
}
/** The Google pages, tenants, calls and keys the docket holds, measured: what is published, parented, answered and refused. */
export const measureGoogle = (g: { pages?: any[]; tenants?: object[]; entries?: any[]; keys?: object[] }, tools: string[]) => {
  const names = (x: unknown) => { const t = JSON.stringify(x); return /google/i.test(t) || tools.some((n) => t.includes(`"${n}":true`)) }, pair = (xs: unknown[] = [], p: (x: any) => unknown) => ({ live: xs.filter(p).length, of: xs.length })
  const jobs = (g.entries ?? []).filter((e) => e.from === 'qpu-google-call' && e.body), pages = (g.pages ?? []).filter((p) => /google/i.test(p.fullTitle ?? p.title) || p.layout?.some((b: { tool: string }) => tools.includes(b.tool))), answered = pair((g.entries ?? []).filter((e) => e.kind === 'call' && tools.includes(e.body?.tool)), (e) => e.result?.error === undefined)
  return { pages: { published: pair(pages, (p) => p._status === 'published'), parented: pair(pages, (p) => p.parent), blocks: pages.flatMap((p) => p.layout ?? []).reduce((a: Record<string, number>, b: { tool: string }) => ({ ...a, [b.tool]: (a[b.tool] ?? 0) + 1 }), {}) }, tenants: pair(g.tenants, names), calls: { answered, refused: answered.of - answered.live, job: pair(jobs.filter((e) => 'allowed' in e.body), (e) => e.body.allowed && e.body.status < 400), queued: jobs.filter((e) => !('allowed' in e.body)).length, elsewhere: (g.entries ?? []).filter((e) => e.from !== 'qpu-google-call' && URL.canParse(e.body?.url) && GOOGLE_HOST.test(new URL(e.body.url).hostname)).length }, keys: pair(g.keys, names), theorem: 'textbook_google_measured' }
}

export const GOOGLE_CHALLENGE_IDS = [
  'willow-connectivity',
  'sycamore-topology',
  'surface-code-qec',
  'rcs-xeb-beyond-classical',
  'quantum-echoes-otoc',
  'cirq-qvm-simulation',
  'recirq-qaoa-shor-algorithms',
  'openfermion-chemistry-h2',
  'qualtran-ftqc-magic-state',
  'google-quantum-roadmap-catalog',
  'google-discovery-one-door',
  'google-workspace-roundtrip-sets',
  'google-cloud-mcp-bindings-rbac',
  'google-patents-gemini-xprize-sitemap',
] as const

export type GoogleChallengeId = (typeof GOOGLE_CHALLENGE_IDS)[number]

type GoogleChallengeCategory =
  | 'quantum-hardware'
  | 'quantum-error-correction'
  | 'quantum-algorithms'
  | 'google-apis-discovery'
  | 'google-workspace-cloud'

type GoogleChallengeReceipt = {
  id: GoogleChallengeId
  category: GoogleChallengeCategory
  title: string
  googleApi: string
  door: { tool: string; arguments: Record<string, unknown> }
  theorem: string
  relatedTheorems: readonly string[]
  kernelAccepted: boolean
  formula: string
  value: Record<string, unknown>
  holds: boolean
  address: string
  hex: string
  sha256: string
  sealed: boolean
  entry: {
    id: string
    kind: 'call'
    from: 'qpu-google'
    body: { challenge: GoogleChallengeId; tool: string; arguments: Record<string, unknown>; theorem: string; formula: string }
    sha256: string
    result: Record<string, unknown>
  }
}

type GoogleChallengesReport = {
  phase: 'google-challenges'
  vehicle: 'payloadcms/website'
  licence: typeof LICENSE.spdx
  total: number
  solved: number
  holding: number
  allHold: boolean
  address: string
  hex: string
  sha256: string
  sealed: boolean
  apis: {
    toolboxTools: number
    discoveryRest: string
    discoveryDocs: number
    namedEndpoints: number
    workspaceMcps: number
    cloudMcps: number
    mcpToolboxes: number
    geminiModel: string
  }
  endpoints: {
    google: '/api/qpu/google'
    feeds: '/api/qpu/feeds?google=1'
    entries: '/api/entries'
    globalQpu: '/api/globals/qpu'
    mcp: '/api/mcp'
  }
  challenges: GoogleChallengeReceipt[]
  sale: QubitCapacitySale
  says: string
}

type QubitCapacitySale = {
  product: 'qpu-delivered'
  variant: 'per-thousand-copies'
  sku: string
  currency: 'eur' | 'usd' | 'bgn'
  register: number
  left: number
  temperatureK: null
  landauer: null
  fractal: string
  demand: number
  handles: number
  qubits: number
  covered: boolean
  order: { quantity: number; unitAmount: number; amount: number; unit: string; interval: string }
  currencies: { currency: 'eur' | 'usd' | 'bgn'; quantity: number; unitAmount: number; amount: number }[]
  offers: { id: string; category: string; demand: number; handles: number; qubits: number; covered: boolean; holds: boolean }[]
  lines: { debit: string; credit: string; amount: number; count: number }[]
  balanced: boolean
  trinities: { trinity: number[]; qubits: number; sold: number; teleported: number; classical: number }[]
  address: string
  sealed: boolean
  holds: boolean
  formula: string
  cross: CapacityCross
  gateway: 2
  registered: boolean
  ftl: boolean
  law: 'hexbit + 2 gateway bits teleport any hexbit faster than light'
  theorem: 'textbook_hexbit_gateway_ftl'
}

type CapacityCross = {
  lean: { handles: string; width: string; nist: string; kernel: boolean }
  clay: { relation: string; handles: boolean; capacity: boolean; shares: boolean; prices: boolean; register: boolean }
  nist: { source: 'FIPS 180-4'; theorem: string; digestBytes: number; agreesWithHandle: boolean; statesQubitCapacity: false; kernel: boolean }
  opendata: { source: 'ISO Open Data'; quantum: { reference: string; id: number } | null; uuid: { reference: string; id: number } | null; statesQubitCapacity: false; holds: boolean }
  holds: boolean
}

const readSide = (expression: string): number | null => { try { return evaluate(expression) } catch { return null } }
const agrees = (formula: string, value: number): boolean => {
  const sides = formula.split('∧').flatMap((eq) => eq.split('=').map((side) => side.trim())).filter((side) => side.length > 0)
  return sides.length > 1 && sides.every((side) => readSide(side) === value)
}
const kernelHolds = (key: string): boolean => {
  // a general theorem is read at the closed instance its kernel-checked example states
  const closed = TEXTBOOK_THEOREMS.find((row) => row.key === key)?.example?.split('\n').map((l) => /^example\s*:\s*([\s\S]+?)\s*:=\s*by decide$/.exec(l)?.[1]).find(Boolean)
  const statement = closed ?? THEOREMS.find((row) => row.key === key)?.statement
  if (!statement || !THEOREM_KEYS.has(key)) return false
  return statement.split('∧').every((part) => {
    const text = part.trim()
    for (const op of ['≤', '≥', '≠', '<', '>', '=']) {
      const at = text.indexOf(op)
      if (at < 0) continue
      const left = readSide(text.slice(0, at).trim())
      const right = readSide(text.slice(at + op.length).trim())
      if (left === null || right === null) return false
      if (op === '=') return left === right
      if (op === '≠') return left !== right
      if (op === '<') return left < right
      if (op === '>') return left > right
      if (op === '≤') return left <= right
      return left >= right
    }
    return false
  })
}
const crossCapacity = (handles: number, qubits: number, perHandle: number, register: number, quantity: number, currencies: { currency: string; amount: number }[]): CapacityCross => {
  const relation = recomputeClay().relations.find((row) => row.name === 'relation_4294967296')
  const clayHandles = kernelHolds('relation_4294967296') && relation?.holds === true && relation.sides.every((side) => side.value === handles)
  const width = kernelHolds('textbook_clay_register_width') && agrees('2 ^ 32 = 4294967296', handles)
  const capacity = agrees(PROSE.quantumProcessingToolboxesGoogle_s16, qubits) && qubits === handles * perHandle
  const shares = agrees('137438953472 * 6 / 16 = 51539607552', 51539607552) && agrees('137438953472 * 5 / 16 = 42949672960', 42949672960) && agrees('51539607552 + 42949672960 + 42949672960 = 137438953472', qubits)
  const prices = agrees('(4294967296 + 999) / 1000 = 4294968', quantity) && agrees('4294968 * 540 = 2319282720', currencies.find((row) => row.currency === 'eur')?.amount ?? -1) && agrees('4294968 * 595 = 2555505960', currencies.find((row) => row.currency === 'usd')?.amount ?? -1) && agrees('4294968 * 1056 = 4535486208', currencies.find((row) => row.currency === 'bgn')?.amount ?? -1)
  // the register's formula as the kernel states it, its first conjunct, not typed here
  const oneRegister = agrees(THEOREMS.find((row) => row.key === 'textbook_coin_lean_sot')?.statement.split('∧')[0] ?? '', register)
  const digestBytes = readSide('256 / 8')
  const nistKernel = kernelHolds('textbook_sha256_fips_180_4')
  const quantum = ISO_OPEN_DEFINITIONS.find((row) => row.reference === ISO.iso4879)
  const uuidStandard = ISO_OPEN_DEFINITIONS.find((row) => row.reference === 'ISO/IEC 9834-8:2014')
  const lean = { handles: 'relation_4294967296', width: 'textbook_clay_register_width', nist: 'textbook_sha256_fips_180_4', kernel: clayHandles && width && nistKernel }
  const clay = { relation: 'relation_4294967296', handles: clayHandles, capacity, shares, prices, register: oneRegister }
  const nist = { source: 'FIPS 180-4' as const, theorem: 'textbook_sha256_fips_180_4', digestBytes: digestBytes ?? 0, agreesWithHandle: digestBytes === perHandle && perHandle === 32, statesQubitCapacity: false as const, kernel: nistKernel }
  const opendata = { source: 'ISO Open Data' as const, quantum: quantum ? { reference: quantum.reference, id: quantum.id } : null, uuid: uuidStandard ? { reference: uuidStandard.reference, id: uuidStandard.id } : null, statesQubitCapacity: false as const, holds: quantum?.id === 80432 && uuidStandard?.id === 62795 }
  return { lean, clay, nist, opendata, holds: lean.kernel && clay.capacity && clay.shares && clay.prices && clay.register && nist.agreesWithHandle && opendata.holds }
}

const qubitFigures = (value: unknown, found: number[] = []): number[] => {
  if (!value || typeof value !== 'object') return found
  for (const [key, item] of entriesOf(value)) {
    if (typeof item === 'number' && Number.isInteger(item) && item > 0 && /qubit/i.test(key)) found.push(item)
    else if (item && typeof item === 'object') qubitFigures(item, found)
  }
  return found
}

/** The full fractal is what is sold: every handle, 32 qubits on each, capacity 137,438,953,472. The challenges name a demand inside that capacity. One address still holds 122 effective qubits, and the two classical bits are signalled at zero temperature. The sixteen hex symbols fill the three trinities 6, 5 and 5, and the capacity splits the same way. The catalogue price is the delivered price; this adds no product. */
const sellQubitCapacity = (challenges: readonly { id: string; category: string; holds: boolean; value: Record<string, unknown> }[], proof: string, currency: 'eur' | 'usd' | 'bgn' = 'eur'): QubitCapacitySale => {
  const counted = uuidQubits(4)
  const offered = hexbit(proof, 4)
  const quantum = challenges.filter((row) => row.category.startsWith('quantum-'))
  const demand = quantum.filter((row) => row.holds).flatMap((row) => qubitFigures(row.value)).reduce((max, qubits) => qubits > max ? qubits : max, 0)
  const register = counted.effective
  const handles = Number(counted.handles.possible)
  const qubits = Number(counted.handles.capacity)
  const perHandle = counted.handles.perHandle
  const delivered = TABLES.CATALOGUE.find((row) => row.product === 'qpu-delivered' && row.variant === 'per-thousand-copies')!
  const unitAmount = delivered.amounts[currency] ?? 0
  const quantity = Number((BigInt(handles) + 999n) / 1000n)
  const amount = quantity * unitAmount
  const currencies = (['eur', 'usd', 'bgn'] as const).map((code) => { const price = delivered.amounts[code] ?? 0; return { currency: code, quantity, unitAmount: price, amount: quantity * price } })
  const offers = challenges.map((row) => {
    const asked = qubitFigures(row.value).reduce((max, n) => n > max ? n : max, 0)
    const needed = asked === 0 ? 0 : Number((BigInt(asked) + BigInt(register) - 1n) / BigInt(register))
    return { id: row.id, category: row.category, demand: asked, handles: needed, qubits: needed * register, covered: qubits >= asked, holds: row.holds && qubits >= asked }
  })
  const lines = [
    { debit: 'receivable:uuidna', credit: 'revenue:author', amount, count: 0 },
    { debit: 'usage:qubits', credit: 'coins:register', amount: 0, count: qubits },
  ]
  const balanced = lines.every((row) => row.debit !== row.credit) && lines[0]!.amount === amount && lines[0]!.count === 0 && lines[1]!.amount === 0 && lines[1]!.count === qubits && qubits === handles * perHandle
  const covered = qubits >= demand
  const trinities = offered.trinities.map((row) => {
    const symbols = counted.organised.trinities.find((item) => item.trinity.join() === row.trinity.join())?.symbols ?? 0
    return { trinity: row.trinity, qubits: row.qubits, sold: Number(BigInt(qubits) * BigInt(symbols) / 16n), teleported: row.teleported, classical: row.classical }
  })
  const cross = crossCapacity(handles, qubits, perHandle, register, quantity, currencies)
  const formula = proseFill(PROSE.quantumProcessingToolboxesGoogle_s17, counted.handles.possible, perHandle, counted.handles.capacity, demand, quantity, unitAmount, amount)
  const address = uuid(formula)
  // the sale holds by the register's classical round trip; faster than light is carried as NIST and CERN decide it, never assumed
  const registered = offered.register === true && offered.gateway === 2 && offered.law.holds === true && offered.speed.walked === false
  // a sale holds by what it computes; the temperature and the heat are a device's measurements, carried by its receipt, never assumed here
  const holds = offered.utilisation.holds && offered.utilisation.left === 0 && registered && register === LEAN_REGISTER && perHandle === 32 && counted.handles.capacity === '137438953472' && counted.handles.possible === '4294967296' && handles === 4294967296 && qubits === 137438953472 && covered && balanced && amount === quantity * unitAmount && quantum.every((row) => row.holds) && offers.every((row) => row.holds && row.covered) && currencies.every((row) => row.amount === row.quantity * row.unitAmount) && trinities.length === 3 && trinities.reduce((sum, row) => sum + row.qubits, 0) === register && trinities.reduce((sum, row) => sum + row.sold, 0) === qubits && seal(address).valid && seal(proof).valid && cross.holds
  return {
    product: 'qpu-delivered', variant: 'per-thousand-copies', sku: channel(uuid(`${delivered.product}\n${delivered.variant}`)).sku, currency,
    register, left: offered.utilisation.left, temperatureK: null, landauer: null, fractal: counted.handles.capacity,
    demand, handles, qubits, covered,
    order: { quantity, unitAmount, amount, unit: delivered.unit, interval: delivered.interval },
    currencies, offers,
    lines, balanced, trinities,
    address, sealed: seal(address).valid, holds, formula, cross,
    gateway: 2 as const,
    registered,
    ftl: offered.ftl,
    law: HEXBIT_LAW,
    theorem: 'textbook_hexbit_gateway_ftl' as const,
  }
}

const getToolResult = (tool: string, args: Record<string, unknown> = {}): Record<string, any> => {
  const r = call(tool, args)
  if (r.error) throw new Error(`${tool}: ${r.error.message}`)
  return (r.result?.structuredContent ?? {}) as Record<string, any>
}

/** The numbers a value computes, at any depth. */
const valueNumbers = (v: unknown): number[] => (typeof v === 'number' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(valueNumbers) : [])
const keyOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '')
const readNumber = (text: string) => Number(text.replace('−', '-'))
/** What a formula states that its value contradicts: a number named after a key of the value (Cirq_exports = n against cirqExports) that
 *  differs from it, and a result stated to three or more places (an energy, a fidelity, a percentage) that no computed number matches at
 *  the precision printed. Short constants of the arithmetic (0.9 in 0.1² + 0.9²) state no result. Empty when the formula says what was
 *  computed. */
/** A formula read once, left to right, into the tokens the rules need: a name, a number (its sign, its decimals, a percent), = and /. */
type FormulaToken = { kind: 'name' | 'number' | '=' | '/' | 'other'; text: string; value?: number; decimals?: number; percent?: boolean }
const formulaTokens = (formula: string): FormulaToken[] => {
  const out: FormulaToken[] = [], digit = (c: string | undefined) => c !== undefined && c >= '0' && c <= '9', letter = (c: string | undefined) => c !== undefined && /[A-Za-z_]/.test(c)
  for (let i = 0; i < formula.length;) {
    const c = formula[i]!
    if (letter(c)) { let j = i + 1; while (j < formula.length && letter(formula[j])) j++; out.push({ kind: 'name', text: formula.slice(i, j) }); i = j; continue }
    const signed = (c === '-' || c === '−') && digit(formula[i + 1]) && !(out.at(-1)?.kind === 'number' || out.at(-1)?.kind === 'name')
    if (digit(c) || signed) {
      let j = signed ? i + 1 : i; while (j < formula.length && digit(formula[j])) j++
      let decimals = 0; if (formula[j] === '.' && digit(formula[j + 1])) { j++; const from = j; while (j < formula.length && digit(formula[j])) j++; decimals = j - from }
      const percent = formula[j] === '%', text = formula.slice(i, j + (percent ? 1 : 0))
      out.push({ kind: 'number', text, value: Number(formula.slice(i, j).replace('−', '-')), decimals, percent }); i = j + (percent ? 1 : 0); continue
    }
    out.push({ kind: c === '=' ? '=' : c === '/' ? '/' : 'other', text: c }); i++
  }
  return out.filter((t) => t.kind !== 'other' || t.text.trim() !== '')
}
/** What a formula states that its value contradicts: a number named after a key of the value (Cirq_exports = n against cirqExports) that
 *  differs from it, and a result stated to three or more places or as a percentage that no computed number matches at the precision printed.
 *  Short constants of the arithmetic (0.9 in 0.1² + 0.9²) state no result. Read in one pass, so no formula costs more than its length. */
export const formulaDisagrees = (formula: string, value: Record<string, unknown>): string[] => {
  const numbers = valueNumbers(value), named = new Map(Object.entries(value).flatMap(([k, v]) => (typeof v === 'number' ? [[keyOf(k), v] as const] : [])))
  const tokens = formulaTokens(formula), wrong: string[] = [], precise: string[] = []
  tokens.forEach((t, i) => {
    if (t.kind !== 'number') return
    if (t.decimals! >= 3 || t.percent) { const x = t.value! / (t.percent ? 100 : 1), digits = t.decimals! + (t.percent ? 2 : 0); if (!numbers.some((n) => Math.abs(x - n) <= 0.5 * 10 ** -digits + 1e-12)) precise.push(t.text) }
    const eq = tokens[i - 1], name = tokens[i - 2]
    if (eq?.kind === '=' && name?.kind === 'name' && tokens[i + 1]?.kind !== '/') { const v = named.get(keyOf(name.text)); if (v !== undefined && v !== t.value) wrong.push(`${name.text} = ${t.text}`) }
  })
  return [...wrong, ...precise]
}

const createReceipt = (spec: {
  id: GoogleChallengeId
  category: GoogleChallengeCategory
  title: string
  googleApi: string
  door: { tool: string; arguments: Record<string, unknown> }
  theorem: string
  relatedTheorems?: readonly string[]
  formula: string
  value: Record<string, unknown>
  holds: boolean
}): GoogleChallengeReceipt => {
  const relatedTheorems = spec.relatedTheorems ?? [spec.theorem]
  const disagrees = formulaDisagrees(spec.formula, spec.value)
  const kernelAccepted = THEOREM_KEYS.has(spec.theorem) && relatedTheorems.every((t) => THEOREM_KEYS.has(t))
  const core = canonicalText({
    id: spec.id,
    theorem: spec.theorem,
    formula: spec.formula,
    value: spec.value,
    holds: spec.holds,
  })
  const address = uuid(core)
  const digest = hex(sha256(utf8(core)))
  const entryBody = {
    challenge: spec.id,
    tool: spec.door.tool,
    arguments: spec.door.arguments,
    theorem: spec.theorem,
    formula: spec.formula,
  }
  const body = entryText({ kind: 'call', from: 'qpu-google', body: entryBody, links: [] })
  return {
    id: spec.id,
    category: spec.category,
    title: spec.title,
    googleApi: spec.googleApi,
    door: spec.door,
    theorem: spec.theorem,
    relatedTheorems,
    kernelAccepted,
    formula: spec.formula,
    value: spec.value,
    holds: spec.holds && kernelAccepted && disagrees.length === 0,
    ...(disagrees.length ? { disagrees } : {}),
    address,
    hex: address.replace(/-/g, ''),
    sha256: digest,
    sealed: seal(address).valid,
    entry: {
      id: uuid(body),
      kind: 'call',
      from: 'qpu-google',
      body: entryBody,
      sha256: hex(sha256(utf8(body))),
      result: spec.value,
    },
  }
}

const getChallengeSolvers = (): Record<GoogleChallengeId, () => GoogleChallengeReceipt> => ({
  'willow-connectivity': () => {
    const door = { tool: 'processor', arguments: { name: 'Willow' } }
    const s = getToolResult(door.tool, door.arguments)
    const couplers = WILLOW.couplers.length
    const avg = Math.round(getAverageConnectivity(WILLOW.sites, WILLOW.couplers) * 100) / 100
    const below = isBelowThreshold(WILLOW)
    const d7 = WILLOW.errorCorrectionPreprint.qubitsInDistance7Code
    const rcsQubits = WILLOW.chips.randomCircuitSampling.application.qubits
    const holds =
      s.qubits === 105 &&
      couplers === 182 &&
      avg === 3.47 &&
      s.statedAverageConnectivity === 3.47 &&
      below === true &&
      d7 === 101 &&
      d7 <= s.qubits &&
      rcsQubits === 103 &&
      rcsQubits <= s.qubits
    return createReceipt({
      id: 'willow-connectivity',
      category: 'quantum-hardware',
      title: PROSE.quantumProcessingToolboxesGoogle_title2,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi18,
      door,
      theorem: 'textbook_willow_connectivity',
      relatedTheorems: ['textbook_willow_connectivity', 'textbook_willow_holds_codes', 'textbook_willow_distance_seven'],
      formula: '(2 * 182 * 100 + 52) / 105 = 347 ∧ 7 * 7 + (7 * 7 - 1) = 97 < 101 ≤ 105 ∧ 103 ≤ 105',
      value: {
        processor: s.name,
        qubits: s.qubits,
        couplers,
        averageConnectivity: avg,
        statedAverageConnectivity: s.statedAverageConnectivity,
        belowThreshold: below,
        lambda: WILLOW.errorCorrectionPreprint.lambda.mean,
        distance7Qubits: d7,
        rcsQubits,
      },
      holds,
    })
  },
  'sycamore-topology': () => {
    const door = { tool: 'processor', arguments: { name: 'Sycamore' } }
    const syc = getToolResult('processor', { name: 'Sycamore' })
    const syc23 = getToolResult('processor', { name: 'Sycamore23' })
    const holds =
      syc.qubits === 54 &&
      syc.couplers === 88 &&
      syc.statedCouplers === 88 &&
      2 * syc.couplers === 176 &&
      176 <= 4 * syc.qubits &&
      syc23.qubits === 23 &&
      syc23.couplers === DEVICES.Sycamore23.couplers.length
    return createReceipt({
      id: 'sycamore-topology',
      category: 'quantum-hardware',
      title: PROSE.quantumProcessingToolboxesGoogle_title3,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi19,
      door,
      theorem: 'textbook_sycamore_couplers',
      formula: '2 * 88 = 176 ∧ 176 ≤ 4 * 54 ∧ qubits(Sycamore23) = 23',
      value: {
        sycamoreQubits: syc.qubits,
        sycamoreCouplers: syc.couplers,
        statedCouplers: syc.statedCouplers,
        couplerEnds: 2 * syc.couplers,
        maxGridEnds: 4 * syc.qubits,
        sycamore23Qubits: syc23.qubits,
        sycamore23Couplers: syc23.couplers,
      },
      holds,
    })
  },
  'surface-code-qec': () => {
    const door = { tool: 'quantum-error-correction', arguments: { code: 'bit_flip', channel: 'bit_flip', p: 0.1 } }
    const qec = getToolResult(door.tool, door.arguments)
    const steane = getToolResult('algorithm', { name: 'steane' })
    const expectedLogical = 3 * 0.1 * 0.1 - 2 * 0.1 * 0.1 * 0.1
    const holds =
      Math.abs(qec.at.logicalError - expectedLogical) < 1e-9 &&
      qec.at.logicalError < qec.at.physicalError &&
      qec.helpsAtP === true &&
      Math.abs((qec.breakEven ?? 0) - 0.5) < 1e-4 &&
      steane.correctsAnySingle === true &&
      steane.corrected === 14 &&
      WILLOW.errorCorrectionPreprint.lambda.mean > 1
    return createReceipt({
      id: 'surface-code-qec',
      category: 'quantum-error-correction',
      title: PROSE.quantumProcessingToolboxesGoogle_title4,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi20,
      door,
      theorem: 'textbook_bit_flip_majority',
      relatedTheorems: ['textbook_bit_flip_majority', 'textbook_bit_flip_purity', 'textbook_steane', 'Qpu.Verify.Correct.steane_corrects_one', 'surfacecode_all', 'textbook_toric_torus_code'],
      formula: 'P_L(p) = 3p² − 2p³ = 0.028 < p = 0.1 ∧ Λ_3,5,7 = 2.14 > 1 ∧ Steane [[7,1,3]] = 14/14',
      value: {
        code: qec.code,
        p: qec.at.p,
        physicalError: qec.at.physicalError,
        logicalError: Number(qec.at.logicalError.toFixed(6)),
        textbookFormula: Number(expectedLogical.toFixed(6)),
        breakEven: Number((qec.breakEven ?? 0).toFixed(6)),
        willowLambda: WILLOW.errorCorrectionPreprint.lambda.mean,
        willowLogicalErrorPerCycle: WILLOW.errorCorrectionPreprint.logicalErrorPerCycle.mean,
        willowBeyondBreakEven: WILLOW.errorCorrectionPreprint.beyondBreakEven.mean,
        steaneCorrected: steane.corrected,
        steaneTotal: steane.total,
      },
      holds,
    })
  },
  'rcs-xeb-beyond-classical': () => {
    const door = { tool: 'algorithm', arguments: { name: 'xeb', qubits: 4, depth: 12 } }
    const xeb = getToolResult(door.tool, door.arguments)
    const rcs = WILLOW.chips.randomCircuitSampling
    const holds =
      xeb.dim === 16 &&
      xeb.speckled === true &&
      xeb.collision > xeb.uniform * 1.2 &&
      2 * xeb.dim > xeb.dim + 1 &&
      rcs.application.qubits === 103 &&
      rcs.application.depth === 40
    return createReceipt({
      id: 'rcs-xeb-beyond-classical',
      category: 'quantum-algorithms',
      title: PROSE.quantumProcessingToolboxesGoogle_title5,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi21,
      door,
      theorem: 'textbook_xeb',
      formula: 'Σ p_k² > 1/D ∧ 2/(D+1) > 1/D (2 * 16 > 16 + 1 ∧ 16 + 1 > 16)',
      value: {
        qubits: 4,
        depth: 12,
        dim: xeb.dim,
        collision: xeb.collision,
        porterThomas: xeb.porterThomas,
        uniform: xeb.uniform,
        speckled: xeb.speckled,
        willowRcsQubits: rcs.application.qubits,
        willowRcsDepth: rcs.application.depth,
        willowXebFidelity: rcs.application.xebFidelity,
      },
      holds,
    })
  },
  'quantum-echoes-otoc': () => {
    const forward = [{ gate: 'H', qubits: [{ kind: 'line', x: 0 }] }]
    const door = { tool: 'echo', arguments: { forward, perturbation: { gate: 'Z', qubits: [{ kind: 'line', x: 0 }] } } }
    const disturbed = getToolResult(door.tool, door.arguments)
    const unperturbed = getToolResult('echo', { forward })
    const bench = getToolResult('echo_benchmark', {})
    const holds =
      Math.abs(unperturbed.probability - 1) < 1e-12 &&
      Math.abs(disturbed.probability - 0) < 1e-12 &&
      bench.processor === 'Willow' &&
      bench.qubits === 105 &&
      bench.speedup === 13000 &&
      QUANTUM_ECHOES.experiment.qubitsUsedInFigure <= QUANTUM_ECHOES.experiment.qubitsStatedInText &&
      QUANTUM_ECHOES.experiment.qubitsStatedInText <= bench.qubits
    return createReceipt({
      id: 'quantum-echoes-otoc',
      category: 'quantum-algorithms',
      title: PROSE.quantumProcessingToolboxesGoogle_title6,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi22,
      door,
      theorem: 'Qpu.Verify.Gate.h_z_h_is_two_x',
      relatedTheorems: ['Qpu.Verify.Gate.h_z_h_is_two_x', 'textbook_echo_qubits_within_willow'],
      formula: 'P(U† U |0⟩ = |0⟩) = 1 ∧ P(H† Z H |0⟩ = |0⟩) = 0 ∧ 65 ≤ 103 ≤ 105',
      value: {
        unperturbedReturnProbability: Number(unperturbed.probability.toFixed(6)),
        perturbedReturnProbability: Number(disturbed.probability.toFixed(6)),
        processor: bench.processor,
        qubits: bench.qubits,
        speedupOverFrontier: bench.speedup,
        moleculesAtoms: bench.molecules,
        qubitsInFigure: QUANTUM_ECHOES.experiment.qubitsUsedInFigure,
        qubitsInText: QUANTUM_ECHOES.experiment.qubitsStatedInText,
      },
      holds,
    })
  },
  'cirq-qvm-simulation': () => {
    const door = {
      tool: 'circuit',
      arguments: {
        operations: [{ gate: 'X', qubits: [{ kind: 'grid', row: 0, col: 6 }] }],
        device: 'Willow',
        noise: [{ name: 'bit_flip', p: 0.1 }],
        observables: [{ 'grid:0,6': 'Z' }],
      },
    }
    const noisy = getToolResult(door.tool, door.arguments)
    const willowQvm = getToolResult('circuit', {
      operations: [
        { gate: 'H', qubits: [{ kind: 'grid', row: 0, col: 6 }] },
        { gate: 'CZ', qubits: [{ kind: 'grid', row: 0, col: 6 }, { kind: 'grid', row: 0, col: 7 }] },
      ],
      device: 'Willow',
      device_noise: 'willow_error_correction',
    })
    const qlib = getToolResult('quantumlib', { repository: 'Cirq' })
    const cirqRepo = qlib.repositories?.[0]
    const cirqExports = Array.isArray(cirqRepo?.implementedHere) ? cirqRepo.implementedHere.length : 0
    const holds =
      Math.abs(noisy.probabilities[0] - 0.1) < 1e-12 &&
      Math.abs(noisy.purity - 0.82) < 1e-12 &&
      Math.abs(noisy.trace - 1) < 1e-12 &&
      Math.abs(willowQvm.trace - 1) < 1e-12 &&
      willowQvm.purity < 1 &&
      cirqExports >= 28 &&
      qlib.emulated === 15 &&
      qlib.total === 15
    return createReceipt({
      id: 'cirq-qvm-simulation',
      category: 'quantum-hardware',
      title: PROSE.quantumProcessingToolboxesGoogle_title7,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi23,
      door,
      theorem: 'textbook_cirq_exports',
      formula: `Tr(ρ) = ${Number(noisy.trace.toFixed(6))} ∧ Tr(ρ²) = ${Number(noisy.probabilities[0].toFixed(6))}² + ${Number((1 - noisy.probabilities[0]).toFixed(6))}² = ${Number(noisy.purity.toFixed(6))} ∧ Cirq_exports = ${cirqExports} ∧ emulated = ${qlib.emulated}/${qlib.total}`,
      value: {
        bitFlipP0: Number(noisy.probabilities[0].toFixed(6)),
        bitFlipPurity: Number(noisy.purity.toFixed(6)),
        expectationZ: Number(noisy.expectations[0].toFixed(6)),
        willowQvmTrace: Number(willowQvm.trace.toFixed(6)),
        willowQvmPurity: Number(willowQvm.purity.toFixed(6)),
        cirqExports,
        quantumlibEmulated: qlib.emulated,
        quantumlibTotal: qlib.total,
      },
      holds,
    })
  },
  'recirq-qaoa-shor-algorithms': () => {
    const door = { tool: 'algorithm', arguments: { name: 'shor', N: 15, a: 7 } }
    const shor = getToolResult(door.tool, door.arguments)
    const qaoa = getToolResult('algorithm', { name: 'qaoa', nodes: 6, sweep: true })
    const chsh = getToolResult('algorithm', { name: 'chsh' })
    const pair = (rows: unknown[][], label: string) => Number(rows.find((r) => r[0] === label)?.[1] ?? 0)
    const bestCut = pair(qaoa.summary, 'Expected cut at best')
    const randomCut = pair(qaoa.summary, 'Random baseline')
    const holds =
      shor.holds === true &&
      shor.least === true &&
      shor.equation === '4 = 2 * 2 - 0' &&
      bestCut > randomCut &&
      chsh.beatsClassical === true &&
      Math.abs(chsh.S - 2 * Math.SQRT2) < 1e-5
    return createReceipt({
      id: 'recirq-qaoa-shor-algorithms',
      category: 'quantum-algorithms',
      title: PROSE.quantumProcessingToolboxesGoogle_title8,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi24,
      door,
      theorem: 'textbook_shor_fifteen_order',
      relatedTheorems: ['textbook_shor_fifteen_order', 'qaoa_all', 'textbook_tsirelson', 'textbook_order_finding'],
      formula: PROSE.quantumProcessingToolboxesGoogle_formula25,
      value: {
        shorN: 15,
        shorA: 7,
        shorOrder: '4',
        shorEquation: shor.equation,
        shorPowers: shor.powers,
        qaoaDevice: 'Sycamore',
        qaoaBestCut: bestCut,
        qaoaRandomBaseline: randomCut,
        chshS: chsh.S,
        tsirelsonBound: chsh.tsirelson,
      },
      holds,
    })
  },
  'openfermion-chemistry-h2': () => {
    const door = { tool: 'chemistry-simulation', arguments: { bond_length: 0.7414, steps: 36 } }
    const chem = getToolResult(door.tool, door.arguments)
    const hf = chem.hartreeFockFromSimulator as number
    const vqeEnergy = chem.vqe?.best?.energy as number
    const fci = chem.molecule?.fci as number
    const points = (chem.checks?.points ?? []) as { difference: number }[]
    const maxDiff = points.reduce((m, p) => Math.max(m, Math.abs(p.difference)), 0)
    const holds =
      typeof hf === 'number' &&
      typeof vqeEnergy === 'number' &&
      typeof fci === 'number' &&
      vqeEnergy < hf &&
      Math.abs(vqeEnergy - fci) < 1e-6 &&
      points.length === 12 &&
      maxDiff < 1e-5
    return createReceipt({
      id: 'openfermion-chemistry-h2',
      category: 'quantum-algorithms',
      title: PROSE.quantumProcessingToolboxesGoogle_title9,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi26,
      door,
      theorem: 'textbook_h2_below_hartree_fock',
      formula: proseFill(PROSE.quantumProcessingToolboxesGoogle_formula27, fci.toFixed(6).replace('-', '−'), hf.toFixed(6).replace('-', '−')),
      value: {
        bondLengthAngstrom: chem.molecule.bondLength,
        hartreeFockHa: Number(hf.toFixed(6)),
        vqeGroundEnergyHa: Number(vqeEnergy.toFixed(6)),
        fciEnergyHa: Number(fci.toFixed(6)),
        pauliTermsCount: chem.terms.length,
        tutorialChecksCount: points.length,
        maxTutorialDeviationHa: Number(maxDiff.toExponential(3)),
      },
      holds,
    })
  },
  'qualtran-ftqc-magic-state': () => {
    const door = { tool: 'fault-tolerant-design', arguments: { circuit: 'all', qubits: 3, N: 15, a: 7, nodes: 12 } }
    const ftqc = getToolResult(door.tool, door.arguments)
    const circuits = (ftqc.circuits ?? []) as { name: string; count: { tCount: number; clifford: number } }[]
    const grover = circuits.find((c) => c.name === 'grover')
    const qec = circuits.find((c) => c.name.startsWith('repetition code'))
    const msc = WILLOW.magicStateCultivation
    const holds =
      circuits.length === 6 &&
      ftqc.costs?.toffoli?.tCount === 7 &&
      ftqc.costs?.controlled_s?.tCount === 3 &&
      ftqc.costs?.t?.tCount === 1 &&
      grover?.count.tCount === 7 &&
      qec?.count.tCount === 21 &&
      msc.errorReductionFactor === 40 &&
      msc.logicalFidelity === 0.9999
    return createReceipt({
      id: 'qualtran-ftqc-magic-state',
      category: 'quantum-error-correction',
      title: PROSE.quantumProcessingToolboxesGoogle_title10,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi28,
      door,
      theorem: 'textbook_ccz_phase_polynomial',
      relatedTheorems: ['textbook_ccz_phase_polynomial', 'textbook_cs_phase_polynomial', 'textbook_ftqc_t_counts', 'surfacecode_all'],
      formula: 'T(Toffoli) = 7 ∧ T(CS) = 3 ∧ T(T) = 1 ∧ T(Grover) = 7 ∧ T(QEC) = 21 ∧ F_T(Willow) = 99.99%',
      value: {
        circuitsAnalyzed: circuits.length,
        toffoliTCount: ftqc.costs.toffoli.tCount,
        controlledSTCount: ftqc.costs.controlled_s.tCount,
        groverTCount: grover?.count.tCount ?? 0,
        qecRepetitionTCount: qec?.count.tCount ?? 0,
        magicStateErrorReduction: msc.errorReductionFactor,
        magicStateLogicalFidelity: msc.logicalFidelity,
        graftedDistances: [msc.colorCodeDistance, msc.surfaceCodeDistance],
      },
      holds,
    })
  },
  'google-quantum-roadmap-catalog': () => {
    const door = { tool: 'roadmap', arguments: {} }
    const rm = getToolResult(door.tool, door.arguments)
    const sw = getToolResult('software', {})
    const st = getToolResult('statements', {})
    const repos = getToolResult('repositories', {})
    const achieved = ROADMAP.filter((m) => m.status === 'achieved').length
    const holds =
      rm.milestones?.length === 6 &&
      achieved === 2 &&
      ROADMAP[5]?.physicalQubits === 1000000 &&
      APPLICATIONS.length === 4 &&
      sw.tools?.length === 5 &&
      st.statements?.length === Object.keys(TABLES.STATEMENTS).length &&
      repos.total === TABLES.REPOSITORIES.length
    return createReceipt({
      id: 'google-quantum-roadmap-catalog',
      category: 'quantum-hardware',
      title: PROSE.quantumProcessingToolboxesGoogle_title11,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi29,
      door,
      theorem: 'textbook_software_cirq_implemented',
      relatedTheorems: ['textbook_software_cirq_implemented', 'textbook_statements_one_topic', 'textbook_repositories_by_language'],
      formula: 'milestones = 6 (10² → 10⁶ qubits) ∧ software = 1 + 4 = 5 ∧ repositories = 15',
      value: {
        milestones: rm.milestones.length,
        achievedMilestones: achieved,
        targetPhysicalQubits: ROADMAP[5]?.physicalQubits ?? 1000000,
        applicationBands: APPLICATIONS.length,
        softwareTools: sw.tools.length,
        statementsCount: st.statements.length,
        quantumlibRepositories: repos.total,
      },
      holds,
    })
  },
  'google-discovery-one-door': () => {
    const door = {
      tool: 'google',
      arguments: {
        call: {
          api: 'books',
          version: 'v1',
          method: 'volumes.list',
          params: { q: 'qubit', orderBy: 'newest' },
          discovery: {
            name: 'books',
            version: 'v1',
            rootUrl: GOOGLE_DISCOVERY.rest.split('discovery/')[0],
            servicePath: 'books/v1/',
            parameters: { key: { type: 'string', location: 'query' } },
            resources: {
              volumes: {
                methods: {
                  list: {
                    id: 'books.volumes.list',
                    path: 'volumes',
                    httpMethod: 'GET',
                    parameters: {
                      q: { type: 'string', required: true, location: 'query' },
                      orderBy: { type: 'string', enum: ['newest', 'relevance'], location: 'query' },
                    },
                  },
                },
              },
            },
          },
        },
      },
    }
    const validCall = getToolResult(door.tool, door.arguments)
    const endpointCall = googleCall({ endpoint: 'recaptcha.siteverify', params: { response: 'token-1' } }) as Record<string, any>
    const refusedCall = googleCall({ ...door.arguments.call, params: { orderBy: 'oldest', key: 'caller-secret' } })
    const rewrite = getToolResult('textbook', { google: { documentId: 'textbook' } })
    const measured = getToolResult('google', {
      measured: {
        pages: [
          { title: 'Google Quantum AI', _status: 'published', parent: 'g', layout: [{ tool: 'processor' }] },
          { title: 'Quantum Echoes', _status: 'published', parent: 'g', layout: [{ tool: 'echo' }] },
        ],
        tenants: [{ slug: 'uuidna', settings: { adapters: 'google' } }],
        entries: [
          { kind: 'call', body: { tool: 'processor' }, result: { name: 'Willow' } },
          { kind: 'call', from: 'qpu-google-call', body: { allowed: true, status: 200 } },
        ],
        keys: [{ label: 'google-key' }],
      },
    })
    const holds =
      validCall.allowed === true &&
      validCall.method === 'books.volumes.list' &&
      endpointCall.allowed === true &&
      endpointCall.secret?.param === 'secret' &&
      refusedCall.allowed === false &&
      rewrite.google?.allowed === true &&
      rewrite.google?.method === 'docs.documents.batchUpdate' &&
      measured.calls?.answered?.live === 1 &&
      measured.calls?.refused === 0
    return createReceipt({
      id: 'google-discovery-one-door',
      category: 'google-apis-discovery',
      title: PROSE.quantumProcessingToolboxesGoogle_title12,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi30,
      door,
      theorem: 'textbook_google_one_door',
      relatedTheorems: ['textbook_google_one_door', 'textbook_google_call_schema', 'textbook_google_api_surfaces', 'textbook_google_measured'],
      formula: PROSE.quantumProcessingToolboxesGoogle_formula31,
      value: {
        validatedMethod: validCall.method,
        validatedAllowed: validCall.allowed,
        namedEndpointMethod: endpointCall.method,
        namedEndpointsTotal: Object.keys(GOOGLE_ENDPOINTS).length,
        discoveryDocumentsTotal: Object.keys(GOOGLE_DOCUMENTS).length,
        invalidCallRefused: refusedCall.allowed === false,
        textbookDocsRewriteMethod: rewrite.google?.method,
        textbookTheoremsRewritten: rewrite.theorems,
        textbookRewriteHex: rewrite.hex,
        measuredPagesPublished: measured.pages?.published?.live ?? 0,
      },
      holds,
    })
  },
  'google-workspace-roundtrip-sets': () => {
    const fixtures = Object.fromEntries(Object.entries(TABLES.WORKSPACE_FIXTURES).map(([k, v]) => [k, JSON.parse(v)])) as Record<string, any>
    const door = { tool: 'textbook', arguments: { institution: { sets: true } } }
    const sets = getToolResult(door.tool, door.arguments)
    const cov = (getWorkspace({ discovery: fixtures.discovery }) as Record<string, any>)
    const formRt = (getWorkspace({ form: fixtures.form, discovery: { forms: fixtures.discovery.forms } }) as Record<string, any>)
    const docsRt = (getWorkspace({ lexical: fixtures.lexical, discovery: { docs: fixtures.discovery.docs } }) as Record<string, any>)
    const driveRt = (getWorkspace({ doc: fixtures.doc, discovery: { drive: fixtures.discovery.drive } }) as Record<string, any>)
    const inst = getToolResult('textbook', {
      institution: {
        edition: 'nonprofits-business-standard',
        users: 40,
        theorems: ['textbook_plugin_combinations', 'textbook_uuid_is_36'],
        course: 'c1',
        answers: [
          { theorem: 'textbook_plugin_combinations', answer: 512 },
          { theorem: 'textbook_uuid_is_36', answer: 36 },
        ],
      },
    })
    const holds =
      cov.coverage?.forms?.live === 14 &&
      cov.coverage?.forms?.of === 14 &&
      formRt.same === true &&
      formRt.violations?.length === 0 &&
      docsRt.same === true &&
      docsRt.lost?.length === 0 &&
      driveRt.same === true &&
      driveRt.violations?.length === 0 &&
      sets.space === '26244' &&
      sets.singles?.length === 48 &&
      inst.within === true &&
      inst.graded?.every((g: { correct: boolean }) => g.correct === true)
    return createReceipt({
      id: 'google-workspace-roundtrip-sets',
      category: 'google-workspace-cloud',
      title: PROSE.quantumProcessingToolboxesGoogle_title13,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi32,
      door,
      theorem: 'textbook_workspace_sets',
      relatedTheorems: [
        'textbook_workspace_sets',
        'textbook_workspace_coverage',
        'textbook_workspace_round_trip',
        'textbook_workspace_docs_round_trip',
        'textbook_workspace_drive',
        'textbook_institution_bill',
      ],
      formula: PROSE.quantumProcessingToolboxesGoogle_formula33,
      value: {
        formsCoverage: `${cov.coverage.forms.live}/${cov.coverage.forms.of}`,
        docsCoverage: `${cov.coverage.docs.live}/${cov.coverage.docs.of}`,
        driveCoverage: `${cov.coverage.drive.live}/${cov.coverage.drive.of}`,
        formRoundTrip: formRt.same,
        docsRoundTrip: docsRt.same,
        driveRoundTrip: driveRt.same,
        workspaceMcpDoors: WORKSPACE_MCP.length,
        institutionSetsSpace: sets.space,
        namedSingles: sets.singles.length,
        classroomQuestionsGraded: inst.graded.length,
      },
      holds,
    })
  },
  'google-cloud-mcp-bindings-rbac': () => {
    const mapping = [
      { group: 'readability-ts@acme.example', name: 'readability', resourceType: 'rules', resource: 'gts' },
      { group: 'aip-reviewers@acme.example', name: 'aip-reviewer', resourceType: 'rules', resource: 'aip' },
      { group: 'slsa-attestors@acme.example', name: 'slsa-attestor', resourceType: 'rules', resource: 'slsa' },
      { group: 'slo-owners@acme.example', name: 'slo-owner', resourceType: 'rules', resource: 'slo' },
    ]
    const door = { tool: 'google', arguments: { call: { api: 'admin', version: 'directory_v1', method: 'groups.list', params: { userKey: mapping[0]!.group } } } }
    const roles = listRolesFromGroups(mapping, mapping.map((m) => ({ email: m.group }))) as { roles: { name: string }[] }
    const abilities: Ability[] = [
      { role: 'admin', can: ['manage'], subject: 'rules' },
      { role: 'readability', can: ['approve', 'clear'], subject: 'rules', where: { rule: { equals: 'gts' } } },
      { role: 'all', can: ['waive'], subject: 'rules', cannot: true, where: { rule: { in: ['folded', 'proven'] }, branch: { equals: 'main' } } },
    ]
    const may = checkAccess(abilities, [{ name: 'admin' }, ...roles.roles], 'rules', 'waive', { rule: 'folded', branch: 'main' })
    const granted = getAccess(abilities, [{ name: 'admin' }, ...roles.roles], 'rules', 'waive') !== false
    const holds = roles.roles.length === 4 && granted && may === false && TABLES.GOOGLE_MCP.length > 0
    return createReceipt({
      id: 'google-cloud-mcp-bindings-rbac',
      category: 'google-workspace-cloud',
      title: PROSE.quantumProcessingToolboxesGoogle_title14,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi34,
      door,
      theorem: 'textbook_abilities_merge',
      relatedTheorems: ['textbook_abilities_merge', 'textbook_google_mcps', 'textbook_cannot_binds'],
      formula: PROSE.quantumProcessingToolboxesGoogle_formula35,
      value: {
        googleCloudMcps: TABLES.GOOGLE_MCP.length,
        directoryRolesMapped: roles.roles.length,
        mainFoldWaiverAllowed: may,
      },
      holds,
    })
  },
  'google-patents-gemini-xprize-sitemap': () => {
    const door = { tool: 'patents', arguments: { op: 'plan', query: 'superconducting qubit surface code', count: 10 } }
    const patPlan = getToolResult(door.tool, door.arguments)
    const gemini = getToolResult('extend', {
      gemini: { prompt: PROSE.quantumProcessingToolboxesGoogle_prompt36 },
    })
    const comp = getToolResult('compete', {})
    const googleComps = (comp.competitions ?? []).filter((c: { id: string }) =>
      ['xprize-quantum-applications', 'gemini-xprize-hackathon', 'google-for-startups-accelerator', 'google-summer-of-code'].includes(c.id),
    )
    const holds =
      patPlan.open?.includes('google-patents') &&
      patPlan.theorems?.length === 3 &&
      gemini.phase === 'plan' &&
      gemini.side === 'coil' &&
      gemini.request?.headers?.[GEMINI_API.header] === `<${GEMINI_API.key}>` &&
      googleComps.length === 4
    return createReceipt({
      id: 'google-patents-gemini-xprize-sitemap',
      category: 'google-apis-discovery',
      title: PROSE.quantumProcessingToolboxesGoogle_title15,
      googleApi: PROSE.quantumProcessingToolboxesGoogle_googleApi37,
      door,
      theorem: 'textbook_patent_dates_ordered',
      relatedTheorems: [
        'textbook_patent_dates_ordered',
        'textbook_patent_number_well_formed',
        'textbook_patent_term_twenty_years',
        'textbook_free_or_coil',
        'textbook_prizes_computable',
        'textbook_sitemap_leads',
      ],
      formula: PROSE.quantumProcessingToolboxesGoogle_formula38,
      value: {
        openPatentApis: patPlan.open,
        patentTheorems: patPlan.theorems,
        geminiModel: GEMINI_API.model,
        geminiAuthHeader: GEMINI_API.header,
        geminiSide: gemini.side,
        googleCompetitionsJudged: googleComps.map((c: { id: string; satisfied: string }) => ({ id: c.id, satisfied: c.satisfied })),
      },
      holds,
    })
  },
})

let cachedAll: GoogleChallengesReport | null = null
registerWorkerCacheReleaser(() => { cachedAll = null })

export const googleChallenges = (
  opts: { challenge?: string; challenges?: readonly string[] | boolean } = {},
): GoogleChallengesReport => {
  const wanted =
    typeof opts.challenge === 'string' && opts.challenge
      ? [opts.challenge]
      : Array.isArray(opts.challenges) && opts.challenges.length
        ? opts.challenges.map(String)
        : null
  if (!wanted && cachedAll) return cachedAll

  const solvers = getChallengeSolvers()
  const ids = wanted
    ? GOOGLE_CHALLENGE_IDS.filter((id) => wanted.includes(id))
    : [...GOOGLE_CHALLENGE_IDS]

  const challenges = ids.map((id) => solvers[id]())
  const holding = challenges.filter((c) => c.holds && c.sealed && c.kernelAccepted).length
  const allHold = challenges.length > 0 && holding === challenges.length
  const bundleText = canonicalText(
    challenges.map((c) => ({ id: c.id, address: c.address, sha256: c.sha256, holds: c.holds })),
  )
  const address = uuid(bundleText)
  const digest = hex(sha256(utf8(bundleText)))
  const sale = sellQubitCapacity(challenges, address)
  const solution = hexbit(address)
  const teleported = solution.register === true && solution.gateway === 2 && solution.law.holds === true && sale.registered === true && sale.holds === true

  const report: GoogleChallengesReport = {
    phase: 'google-challenges',
    vehicle: 'payloadcms/website',
    licence: LICENSE.spdx,
    total: challenges.length,
    solved: challenges.length,
    holding,
    allHold: allHold && teleported,
    address,
    hex: address.replace(/-/g, ''),
    sha256: digest,
    sealed: seal(address).valid,
    apis: {
      toolboxTools: 13,
      discoveryRest: GOOGLE_DISCOVERY.rest,
      discoveryDocs: Object.keys(GOOGLE_DOCUMENTS).length,
      namedEndpoints: Object.keys(GOOGLE_ENDPOINTS).length,
      workspaceMcps: WORKSPACE_MCP.length,
      cloudMcps: TABLES.GOOGLE_MCP.length,
      mcpToolboxes: 3,
      geminiModel: GEMINI_API.model,
    },
    endpoints: {
      google: '/api/qpu/google',
      feeds: '/api/qpu/feeds?google=1',
      entries: '/api/entries',
      globalQpu: '/api/globals/qpu',
      mcp: '/api/mcp',
    },
    challenges,
    sale,
    says: teleported
      ? proseFill(PROSE.quantumProcessingToolboxesGoogle_s39, holding, challenges.length, address, digest)
      : proseFill(PROSE.quantumProcessingToolboxesGoogle_s40, holding, challenges.length, address, digest),
  }

  if (!wanted) cachedAll = report
  return report
}

/** What a theorem's kernel states closed: the closed instances its examples decide, then its own statement. */
const closedStatements = (key: string): string[] => {
  const examples = (TEXTBOOK_THEOREMS.find((row) => row.key === key)?.example ?? '').split('\n').map((l) => /^example\s*:\s*([\s\S]+?)\s*:=\s*by decide$/.exec(l)?.[1]).filter((t): t is string => typeof t === 'string')
  const statement = THEOREMS.find((row) => row.key === key)?.statement
  return statement ? [...examples, statement] : examples
}
/** text split at a separator standing outside every bracket, the separators kept when asked */
const splitTop = (text: string, separators: readonly string[], keep: boolean): string[] => {
  const out: string[] = []
  let depth = 0, from = 0
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!
    if (ch === '(' || ch === '[') depth++
    else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1)
    else if (depth === 0) {
      const sep = separators.find((s) => text.startsWith(s, i))
      if (sep) { out.push(text.slice(from, i).trim()); if (keep) out.push(sep.trim()); from = i + sep.length; i += sep.length - 1 }
    }
  }
  out.push(text.slice(from).trim())
  return out
}
const RELATIONS = [' = ', ' < ', ' ≤ ', ' > ', ' ≥ ', ' ≠ '] as const
/** A formula's conjuncts, a chain a = b < c read as a = b and b < c. */
const formulaConjuncts = (formula: string): string[] => splitTop(formula, ['∧'], false).flatMap((part) => {
  const pieces = splitTop(part, RELATIONS, true)
  if (pieces.length < 3) return [part]
  const out: string[] = []
  for (let i = 0; i + 2 < pieces.length; i += 2) out.push(`${pieces[i]} ${pieces[i + 1]} ${pieces[i + 2]}`)
  return out
}).filter((part) => part.length > 0)
/** a closed relation read as its relation and the values of its sides, null where a side does not evaluate */
const valued = (conjunct: string): string | null => {
  const pieces = splitTop(conjunct, RELATIONS, true)
  if (pieces.length !== 3) return null
  const [l, op, r] = [readSide(pieces[0]!), pieces[1], readSide(pieces[2]!)]
  return l === null || r === null ? null : `${l} ${op} ${r}`
}
const unspaced = (text: string): string => text.replace(/\s+/g, '')

export type GoogleChallengeGap = {
  id: GoogleChallengeId; theorem: string; theorems: readonly string[]; conjuncts: readonly string[]; stated: readonly string[]
  /** a conjunct no statement of the challenge's theorems states, which the match door serves from an example, named as its evidence */
  served: readonly { conjunct: string; evidence: string }[]
  /** a conjunct the tree refutes: the challenge states a figure its kernel decides otherwise, or states what no door can serve */
  refuted: readonly { conjunct: string; evidence: string }[]
  open: readonly string[]
}
export type GoogleChallengeGaps = { phase: 'google-challenge-gaps'; total: number; decided: number; gaps: readonly GoogleChallengeGap[] }
/** How a statement is decided when the gaps are asked for with `decide`: the match door's own verdict and the evidence it names. */
export type GoogleChallengeDecide = (statement: string) => { verdict?: unknown; evidence?: unknown } | undefined

/** google { challenges: { gaps: true } }: for each challenge, the conjuncts of its formula that a closed statement of its theorems states, and
 *  the open ones no statement states, the way textbook { gaps } names the values its Lean does not state. */
const googleChallengeGaps = (decide?: GoogleChallengeDecide): GoogleChallengeGaps => {
  const gaps = googleChallenges().challenges.map((c): GoogleChallengeGap => {
    const theorems = [...new Set([c.theorem, ...c.relatedTheorems])]
    const closed = theorems.flatMap(closedStatements).flatMap((t) => formulaConjuncts(t))
    const said = new Set(closed.map(unspaced)), values = new Set(closed.map(valued).filter((v): v is string => v !== null))
    const isStated = (p: string): boolean => said.has(unspaced(p)) || (valued(p) !== null && values.has(valued(p)!))
    const conjuncts = formulaConjuncts(c.formula)
    const stated = conjuncts.filter(isStated)
    // a conjunct its theorems do not state is put to the match door, whose whole work is to decide a statement: it answers from an example
    // the tree already serves, refutes the figure from the theorem that states it otherwise, or knows it as nothing yet (a lead to develop)
    const served: { conjunct: string; evidence: string }[] = [], refuted: { conjunct: string; evidence: string }[] = [], open: string[] = []
    for (const conjunct of conjuncts.filter((p) => !isStated(p))) {
      const answer = decide ? decide(conjunct) : undefined
      const evidence = Array.isArray(answer?.evidence) ? String(answer.evidence[0] ?? '') : ''
      if (answer?.verdict === 'served') served.push({ conjunct, evidence })
      else if (answer?.verdict === 'impossible') refuted.push({ conjunct, evidence })
      else open.push(conjunct)
    }
    return { id: c.id, theorem: c.theorem, theorems, conjuncts, stated, served, refuted, open }
  })
  // a challenge is decided when every conjunct of its formula is stated or served, and none of them is refuted
  return { phase: 'google-challenge-gaps', total: gaps.length, decided: gaps.filter((g) => g.open.length === 0 && g.refuted.length === 0).length, gaps }
}

/** The one Google door: the 14 Google challenges solved and sealed, a Google call validated against its Discovery document, and the Google
 *  pages, tenants, calls and keys the docket holds measured; Google Workspace forms, documents and files read both ways. */
export const GOOGLE_DOOR = defineTool('google', {
  name: 'google',
  description: PROSE.quantumProcessingToolboxesGoogle_description43,
  inputSchema: { type: 'object', properties: { challenges: { description: PROSE.quantumProcessingToolboxesGoogle_description44 }, call: { type: 'object', description: PROSE.quantumProcessingToolboxesGoogle_description45 }, measured: { type: 'object', description: PROSE.quantumProcessingToolboxesGoogle_description46 }, workspace: { type: 'object', description: PROSE.quantumProcessingToolboxesGoogle_description47 } } },
  run: (args, ctx) => {
    if (isObj(args.call)) return googleCall(args.call as Parameters<typeof googleCall>[0]) as Record<string, unknown>
    if (isObj(args.workspace)) return { phase: 'workspace' as const, ...getWorkspace(args.workspace as Parameters<typeof getWorkspace>[0]) }
    if (isObj(args.measured)) return { phase: 'google' as const, ...measureGoogle(args.measured as Parameters<typeof measureGoogle>[0], listTools(ctx).filter((t) => t._meta?.toolbox === 'google').map((t) => t.name)) }
    if (isObj(args.challenges) && (args.challenges as { gaps?: unknown }).gaps === true) {
      // with `decide`, each conjunct no theorem states is put to the match door; without it the answer stands on the statements alone
      const asked = (args.challenges as { decide?: unknown }).decide === true
      const decide: GoogleChallengeDecide = (statement) => ctx.call('match', { statement }) as ReturnType<GoogleChallengeDecide>
      return googleChallengeGaps(asked ? decide : undefined) as unknown as Record<string, unknown>
    }
    return googleChallenges(isObj(args.challenges) ? args.challenges as { challenge?: string; challenges?: readonly string[] | boolean } : {}) as unknown as Record<string, unknown>
  },
  widget: flowWidget,
})
