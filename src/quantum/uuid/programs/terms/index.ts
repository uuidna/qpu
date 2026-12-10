// Every term as its own MCP tool, called by its name: each CNSA 2.0 and FIPS suite (cnsa/index.ts) and each theorem the Lean kernel accepted
// (THEOREMS, generated from the kernel). Held beside the toolboxes, never in them, so the default tools/list keeps its size; listed page by page
// from the cursor terms:0 and called by name through the same tools/call. Every description is read from the kernel or the standard, never
// written here; every answer is content-addressed and sealed, and names the next terms to call.
import { THEOREMS } from '../3/f/0/e/7/a/6/f/index.ts'
import { defineTool, type Tool } from '../d/e/7/d/b/7/1/6/index.ts'
import { flowWidget } from '../3/2/b/b/2/3/c/c/index.ts'
import { uuid, canonicalText, seal } from '../2/7/1/a/7/6/4/9/index.ts'
import { CNSA_SUITES, cnsaSuite } from '../cnsa/index.ts'
import { DATASETS, datasetJudge } from '../datasets/index.ts'

const NONE = { type: 'object', properties: {}, additionalProperties: false } as const
/** A suite reads NIST's files from the checkout, or with online (or no copy here) asks the client to fetch them from their pinned sources and is answered with them. */
const SUITE_INPUT = { type: 'object', properties: { online: { type: 'boolean' }, answers: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, text: { type: 'string' }, status: { type: 'integer' } } } }, attempt: { type: 'integer' } }, additionalProperties: false } as const
type Theorem = (typeof THEOREMS)[number]
const SENTENCE = /[.…)}\]"'”]$/
const KEYS = new Set(THEOREMS.map((t) => t.key))
/** A theorem's description: its docstring where that is a whole sentence, else its key, statement and module, all read from the kernel. */
const described = (t: Theorem) => { const doc = t.doc?.trim(); return doc && SENTENCE.test(doc) ? doc : `${t.key}: ${t.statement} (${t.module})` }
/** A suite's description: its name, its standards and CNSA 2.0 where it names the suite. */
const suiteDescribed = (s: (typeof CNSA_SUITES)[number]) => `${s.suite} (${[...Object.entries(s.standard).map(([body, id]) => `${body.toUpperCase()} ${id}`), ...(s.cnsa ? ['CNSA 2.0'] : [])].join(', ')})`

const theoremTool = (t: Theorem, name: string): Tool => defineTool('terms', {
  name, description: described(t), inputSchema: NONE,
  run: () => {
    const address = uuid(canonicalText({ term: t.key, module: t.module, hex: t.hex, statement: t.statement }))
    const next = t.deps.filter((d) => KEYS.has(d)).map((d) => ({ tool: d, arguments: {} }))
    return { phase: 'term' as const, kind: 'theorem' as const, term: t.key, module: t.module, statement: t.statement, tex: t.tex, axioms: t.axioms, deps: t.deps, bound: t.bound, doc: t.doc ?? null, hex: t.hex, kernel: true, address, sealed: seal(address).valid, next }
  },
  widget: (d) => flowWidget(d as unknown as Record<string, unknown>),
})
const suiteTool = (s: (typeof CNSA_SUITES)[number]): Tool => defineTool('terms', {
  name: s.suite, description: suiteDescribed(s), inputSchema: SUITE_INPUT,
  run: (args) => cnsaSuite(s.suite, args as { online?: unknown; answers?: unknown }),
  widget: (d) => flowWidget(d as unknown as Record<string, unknown>),
})

/** A dataset as its own door: its name, its domain and publisher, and the requests its published sources are fetched by. */
const datasetTool = (d: (typeof DATASETS)[number]): Tool => defineTool('terms', {
  name: d.name, description: `${d.name} (${d.domain}, ${d.publisher}, ${d.licence})`, inputSchema: SUITE_INPUT,
  run: (args) => datasetJudge(d.name, args as { answers?: unknown }),
  widget: (w) => { const r = w as unknown as Record<string, unknown>, checks = Array.isArray(r.checks) ? (r.checks as { name: string; holds: boolean; stated: unknown; computed: unknown }[]).map((c) => ({ id: c.name, passed: c.holds, evidence: `${String(c.stated)} | ${String(c.computed)}` })) : r.checks; return flowWidget({ ...r, checks }) },
})

export const TERMS_PAGE = 200
export const TERMS_CURSOR = 'terms:0'
export type Terms = { tools: readonly Tool[]; tool: (name: unknown) => Tool | undefined; page: (cursor: string) => { tools: readonly Tool[]; next: string | null } | null }
/** The term tools beside a server's own (taken): the CNSA suites first, then every kernel theorem by its key, or by its module and key where a
 *  tool of the server already holds the key; one by name, and one page from an MCP cursor terms:<offset> with the next page's cursor. */
export const termTools = (taken: ReadonlySet<string>): Terms => {
  const tools: readonly Tool[] = [...CNSA_SUITES.map(suiteTool), ...DATASETS.map(datasetTool), ...THEOREMS.map((t) => theoremTool(t, taken.has(t.key) ? `${t.module}.${t.key}` : t.key))]
  const byName = new Map(tools.map((t) => [t.name, t]))
  return {
    tools,
    tool: (name) => typeof name === 'string' ? byName.get(name) : undefined,
    page: (cursor) => {
      const m = /^terms:(\d+)$/.exec(cursor)
      if (!m) return null
      const at = Number(m[1])
      if (at % TERMS_PAGE !== 0 || at >= tools.length) return null
      return { tools: tools.slice(at, at + TERMS_PAGE), next: at + TERMS_PAGE < tools.length ? `terms:${at + TERMS_PAGE}` : null }
    },
  }
}
