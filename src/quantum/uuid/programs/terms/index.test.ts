// Every term as an MCP tool: each CNSA suite, each published dataset and each kernel theorem listed page by page from the cursor terms:0 and called by its name.
import test from 'node:test'
import assert from 'node:assert/strict'
import { handle, type Reply } from '../3/8/5/9/0/2/0/f/index.ts'
import { THEOREMS } from '../3/f/0/e/7/a/6/f/index.ts'
import { CNSA_SUITES } from '../cnsa/index.ts'
import { DATASETS } from '../datasets/index.ts'
import { termTools, TERMS_CURSOR, TERMS_PAGE } from './index.ts'

const rpc = (method: string, params: unknown): Reply => {
  const reply = handle({ jsonrpc: '2.0', id: 1, method, params })
  assert.ok(!(reply instanceof Promise), `${method} answers at once`)
  return reply
}
type Listed = { result?: { tools: { name: string; description: string; inputSchema: object }[]; nextCursor?: string; _meta?: { terms?: { tools: number; cursor: string } } }; error?: { code: number } }
const first = rpc('tools/list', {}) as Listed
const taken = new Set(first.result!.tools.map((t) => t.name)), terms = termTools(taken), names = terms.tools.map((t) => t.name)

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every CNSA suite, every published dataset and every kernel theorem is a tool of its own name, never shadowing a toolbox's tool. */
test("every CNSA suite, every published dataset and every kernel theorem is a tool of its own name, never shadowing a toolbox's tool", () => {
  assert.equal(names.length, CNSA_SUITES.length + DATASETS.length + THEOREMS.length)
  assert.equal(new Set(names).size, names.length)
  assert.deepEqual(names.slice(CNSA_SUITES.length, CNSA_SUITES.length + DATASETS.length), DATASETS.map((d) => d.name))
  assert.deepEqual(names.slice(0, CNSA_SUITES.length), CNSA_SUITES.map((s) => s.suite))
  assert.deepEqual(names.filter((n) => taken.has(n)), [])
  const moved = THEOREMS.filter((t) => taken.has(t.key))
  assert.deepEqual(moved.map((t) => names.includes(`${t.module}.${t.key}`)), moved.map(() => true))
  assert.equal(first.result!.nextCursor, undefined)
  assert.deepEqual(first.result!._meta!.terms, { tools: names.length, cursor: TERMS_CURSOR })
  for (const t of terms.tools) assert.match(t.description, /[.…)}\]"'”]$/, t.name)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the pages from terms:0 list every term tool once, in order, and a cursor of no page is refused. */
test("the pages from terms:0 list every term tool once, in order, and a cursor of no page is refused", () => {
  const seen: string[] = []
  let cursor: string | undefined = TERMS_CURSOR, pages = 0
  while (cursor !== undefined) {
    const page = rpc('tools/list', { cursor }) as Listed
    assert.ok(page.result, cursor)
    assert.ok(page.result.tools.length <= TERMS_PAGE)
    seen.push(...page.result.tools.map((t) => t.name))
    cursor = page.result.nextCursor
    pages += 1
  }
  assert.deepEqual(seen, names)
  assert.equal(pages, Math.ceil(names.length / TERMS_PAGE))
  for (const bad of ['terms:7', 'terms:999999', 'nope']) assert.equal((rpc('tools/list', { cursor: bad }) as Listed).error?.code, -32602, bad)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a theorem called by its name answers the kernel's statement, sealed under its address, with its dependencies as the next calls. */
test("a theorem called by its name answers the kernel's statement, sealed under its address, with its dependencies as the next calls", () => {
  const keys = new Set(THEOREMS.map((t) => t.key))
  for (const t of THEOREMS.filter((x, i) => i % 97 === 0 || taken.has(x.key))) {
    const name = taken.has(t.key) ? `${t.module}.${t.key}` : t.key
    const r = rpc('tools/call', { name, arguments: {} }) as { result?: { structuredContent: { kind: string; term: string; statement: string; module: string; kernel: boolean; sealed: boolean; address: string; next: { tool: string }[] } } }
    const s = r.result!.structuredContent
    assert.deepEqual([s.kind, s.term, s.statement, s.module, s.kernel, s.sealed], ['theorem', t.key, t.statement, t.module, true, true], name)
    assert.match(s.address, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
    assert.ok(s.next.every((n) => keys.has(n.tool)), name)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a CNSA suite called by its name holds, its leaf in the batch's Merkle log, the batch signed, and names the next suite. */
test("a CNSA suite called by its name holds, its leaf in the batch's Merkle log, the batch signed, and names the next suite", () => {
  const r = rpc('tools/call', { name: 'ML-DSA-sigVer-FIPS204', arguments: { answers: [] } }) as { result?: { structuredContent: { kind: string; holds: boolean; cnsa: boolean; native: boolean | null; log: { included: boolean }; signature: { verified: boolean }; next: { tool: string } } } }
  const s = r.result!.structuredContent
  assert.deepEqual([s.kind, s.holds, s.cnsa, s.native, s.log.included, s.signature.verified, s.next.tool], ['suite', true, true, true, true, true, 'SLH-DSA-FIPS205'])
})
