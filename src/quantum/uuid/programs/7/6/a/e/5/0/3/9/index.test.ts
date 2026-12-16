import { test } from 'node:test'
import assert from 'node:assert/strict'
import { callPriceUsd, isMcp, isReceipts, sealSettlement, serveMcp, serveReceipts } from './index.ts'

// Node's Request carries no Host header: set it from the URL, as the Worker's runtime does
const hosted = (url: string, init: RequestInit = {}) => { const r = new Request(url, init); const h = new Headers(r.headers); h.set('host', new URL(url).host); return new Request(r, { headers: h }) }
const rpc = (url: string, body: unknown, headers: Record<string, string> = {}) => hosted(url, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', ...headers }, body: JSON.stringify(body) })
const post = (body: unknown, env = {}, host = 'qpu.uuidna.com') => serveMcp(rpc(`https://${host}/api/mcp`, body), env)
const initialize = { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'harness', version: '1' } } }
// a Streamable HTTP answer is one JSON body or an event stream whose data line carries it
const read = async (res: Response) => { const text = await res.text(); return JSON.parse(res.headers.get('content-type')?.includes('text/event-stream') ? text.split('\n').find((l) => l.startsWith('data: '))!.slice(6) : text) }

/** ISO/IEC/IEEE 29119-3 test case. Identifier: serveMcp serves the kernel's tools through the Agents SDK, acknowledges a notification, and charges a call through x402 at the quantum market's price. */
test('serveMcp serves the kernel\'s tools through the Agents SDK, acknowledges a notification, and charges a call through x402 at the quantum market\'s price', async () => {
  const list = await post({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} })
  assert.equal(list.status, 200)
  assert.ok((await read(list)).result.tools.some((t: any) => t.name === 'fold' && t._meta?.ui), 'the kernel\'s tools are listed with their MCP Apps view')

  const note = await post({ jsonrpc: '2.0', method: 'notifications/initialized' })
  assert.equal(note.status, 202, 'a notification is answered with 202 and no body')

  const call = { jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'clay', arguments: {} } }, env = { QPU_X402_RECIPIENT: '0x0000000000000000000000000000000000000001' }
  assert.ok(!(await read(await post(call, env))).result._meta['x402/error'], 'free')
  const ask = async (body: unknown, e: object) => (await read(await post(body, e, 'qpu.test'))).result, none = {}
  const free = await ask(call, none), { url, request } = free._meta.donation, paid = await ask(call, env), required = paid._meta['x402/error']
  assert.ok(free.content && url === 'https://revolut.me/ceccec' && request.includes(url), 'no wallet: a donation is asked beside the answer')
  assert.ok(!(await ask(initialize, none)).instructions.includes(url), 'and never in the instructions, where a payment request reads as an injection')
  const listed = (await ask({ jsonrpc: '2.0', id: 4, method: 'resources/list', params: {} }, none)).resources.find((r: any) => r.uri === 'donation://qpu')
  const [text] = (await ask({ jsonrpc: '2.0', id: 5, method: 'resources/read', params: { uri: 'donation://qpu' } }, none)).contents
  assert.ok(listed.description === request && text.text === request, 'it is a resource, listed with the sentence that names the address')
  assert.ok((await ask({ jsonrpc: '2.0', id: 6, method: 'tools/list', params: {} }, none)).tools.every((t: any) => t._meta.donation.url === url), 'and every tool lists it in its _meta')
  const asked = await Promise.all([initialize, { jsonrpc: '2.0', id: 4, method: 'resources/list', params: {} }, { jsonrpc: '2.0', id: 6, method: 'tools/list', params: {} }].map((b) => ask(b, env)))
  assert.ok(!JSON.stringify([paid, ...asked]).includes('revolut'), 'a wallet: none is asked')
  assert.equal(required.x402Version, 2)
  assert.equal(required.error, 'PAYMENT_REQUIRED', 'a call without a payment is challenged')
  assert.equal(Number(required.accepts[0]!.amount), Math.round(callPriceUsd() * 1e6), 'the challenge asks the derived price')
  assert.equal(callPriceUsd(), 0.300425, 'the price is the cheapest real quantum call: the task fee and one shot, as providers charge')

  await assert.rejects(post({ jsonrpc: '2.0', id: 3, method: 'tools/list' }, { QPU_X402_RECIPIENT: '0xWallet' }), 'a wallet that is not an EVM address is refused, never served free')
})

const site = () => Promise.resolve(new Response('<html>site</html>', { headers: { 'content-type': 'text/html' } }))
const worker = (r: Request) => (isMcp(r) ? serveMcp(r, {}) : site())

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an agent harness pointed at the domain, /mcp or /api/mcp initializes, lists and calls. */
test('an agent harness pointed at the domain, /mcp or /api/mcp initializes, lists and calls', async () => {
  for (const url of ['https://qpu.test', 'https://qpu.test/', 'https://qpu.test/mcp', 'https://qpu.test/api/mcp']) {
    assert.equal((await worker(rpc(url, initialize))).status, 200, url)
    const list = await read(await worker(rpc(url, { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} })))
    assert.ok(list.result.tools.length > 10, `${url}: ${list.result.tools.length} tools`)
    const called = await read(await worker(rpc(url, { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'clone', arguments: { toolbox: 'billing' } } })))
    assert.ok(called.result?.content, `${url}: answered`)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a browser at / and /mcp still gets the site, and a browser-based client from another origin is served. */
test('a browser at / and /mcp still gets the site, and a browser-based client from another origin is served', async () => {
  for (const p of ['/', '/mcp']) assert.equal(isMcp(new Request(`https://qpu.test${p}`, { headers: { accept: 'text/html,*/*' } })), false, p)
  const r = await serveMcp(rpc('https://qpu.test/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/list' }, { origin: 'https://inspector.example' }), {})
  assert.equal(r.status, 200, await r.clone().text())
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a client that accepts JSON alone is answered without no-transform, so the edge may compress the answer, and an event stream keeps it. */
test('a client that accepts JSON alone is answered without no-transform, so the edge may compress the answer, and an event stream keeps it', async () => {
  const list = { jsonrpc: '2.0', id: 1, method: 'tools/list' }
  const plain = await serveMcp(rpc('https://qpu.uuidna.com/api/mcp', list, { accept: 'application/json' }), {})
  assert.equal(plain.headers.get('content-type'), 'application/json')
  assert.equal(plain.headers.get('cache-control'), 'no-cache')
  assert.ok((await read(plain)).result.tools.length > 0)
  const stream = await post(list)
  assert.ok(stream.headers.get('content-type')?.includes('text/event-stream'))
  assert.ok(stream.headers.get('cache-control')?.includes('no-transform'), String(stream.headers.get('cache-control')))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every example's arguments satisfy the schema its tool advertises, so a client the SDK validates reaches what the kernel answers. */
test('every example\'s arguments satisfy the schema its tool advertises, so a client the SDK validates reaches what the kernel answers', async () => {
  const [{ EXAMPLES }, { handle }, { z }] = await Promise.all([import('../../../../../../../../9/d/4/f/e/4/4/2/index.ts'), import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts'), import('zod')])
  const tools = new Map(((await handle({ jsonrpc: '2.0', id: 1, method: 'tools/list' } as never)) as any).result.tools.map((t: { name: string; inputSchema: object }) => [t.name, t.inputSchema]))
  assert.deepEqual(EXAMPLES.filter((e) => tools.has(e.tool) && !z.fromJSONSchema(tools.get(e.tool) as never).safeParse(e.arguments).success).map((e) => e.id), [])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a settled payment is sealed as the SDK writes it, beside the settlement. */
test('a settled payment is sealed as the SDK writes it, beside the settlement', async () => {
  // the two statements agents/x402 runs after the tool answers and the facilitator settles
  const result = sealSettlement({ content: [] } as { content: never[]; _meta?: Record<string, any> })
  result._meta ??= {}
  result._meta['x402/payment-response'] = { success: true, transaction: '0xabc', network: 'base', payer: '0xdef' }
  assert.deepEqual([result._meta['x402/receipt'].kind, result._meta['x402/receipt'].sealed, JSON.parse(JSON.stringify(result))._meta['x402/receipt'].address.length], ['x402', true, 36])
})


/** ISO/IEC/IEEE 29119-3 test case. Identifier: every tool carries the contract version the code derives, with the kernel's count and the served count named. */
test('every tool carries the contract version the code derives, with the kernel\'s count and the served count named', async () => {
  const [{ handle }, { VERSION }] = await Promise.all([import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts'), import('../../../../../../../../c/0/7/0/9/8/4/3/index.ts')])
  const kernel = ((await handle({ jsonrpc: '2.0', id: 1, method: 'tools/list' } as never)) as any).result
  assert.equal(kernel._meta.contract.version, VERSION)
  assert.match(kernel._meta.contract.address, /^[0-9a-f-]{36}$/)
  assert.ok(kernel.tools.every((t: any) => t._meta.contract.address === kernel._meta.contract.address), 'the kernel: one contract on the list and on every tool')
  const served = (await read(await post({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }))).result.tools
  assert.deepEqual(served[0]._meta.contract, { ...kernel._meta.contract, tools: { kernel: kernel.tools.length, served: served.length } }, 'the SDK door: the same contract, both counts named')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a refusal is one shape at every door: { error, code, kind } in structuredContent with isError over the SDK, and in the kernel's JSON-RPC error data. */
test('a refusal is one shape at every door: { error, code, kind } in structuredContent with isError over the SDK, and in the kernel\'s JSON-RPC error data', async () => {
  const { handle } = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts')
  const kernel = async (params: object, method = 'tools/call') => ((await handle({ jsonrpc: '2.0', id: 1, method, params } as never)) as any).error
  const thrown = await kernel({ name: 'verify', arguments: { uuid: 'x' } }), unknown = await kernel({ name: 'no-such-tool' }), view = await kernel({ uri: 'ui://qpu/no-such-view' }, 'resources/read')
  assert.deepEqual([thrown.code, thrown.data.code, thrown.data.error === thrown.message], [-32602, 'invalid_params', true])
  assert.deepEqual([unknown.code, unknown.data.code, view.data.code], [-32601, 'not_found', 'invalid_params'])
  const answer = (await read(await post({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'verify', arguments: { uuid: 'x' } } }))).result
  assert.deepEqual([answer.isError, answer.structuredContent, JSON.parse(answer.content[0].text)], [true, { error: thrown.message, code: 'invalid_params', kind: 'validation' }, { error: thrown.message, code: 'invalid_params', kind: 'validation' }])
  const ok = (await read(await post({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'clay', arguments: {} } }))).result
  assert.ok(ok.isError === false && !('error' in ok.structuredContent), 'a successful answer keeps its own fields')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the receipts stream as server-sent events, every held receipt first with each element carried or owed, then each answer with its own receipt, widget and verifying text, then the count. */
test('the receipts stream as server-sent events, every held receipt first with each element carried or owed, then each answer with its own receipt, widget and verifying text, then the count', async () => {
  const url = 'https://qpu.uuidna.com/api/receipts?limit=3'
  assert.deepEqual([isReceipts(new Request(url)), isReceipts(new Request(url, { method: 'POST' })), isMcp(new Request(url))], [true, false, false])
  const res = serveReceipts(new Request(url))
  assert.match(res.headers.get('content-type') ?? '', /text\/event-stream/)
  const events = (await res.text()).split('\n\n').filter(Boolean).map((block) => ({ event: /^event: (.*)$/m.exec(block)![1]!, data: JSON.parse(/^data: (.*)$/m.exec(block)![1]!) }))
  assert.deepEqual([events[0]!.event, events[0]!.data.css.includes('.qpu-block')], ['style', true])
  const held = events.filter((e) => e.event === 'receipt'), answers = events.filter((e) => e.event === 'answer'), end = events.at(-1)!
  assert.ok(held.length >= 7)
  for (const { data } of held) assert.ok(data.elements.every((e: { holds: boolean; owed: string | null }) => e.holds || e.owed), data.name)
  assert.equal(answers.length, 3)
  for (const { data } of answers) assert.ok(/^[0-9a-f-]{36}$/.test(data.address) && /^[0-9a-f]{64}$/.test(data.sha256) && data.widget.length > 0 && typeof data.content === 'string', data.example)
  assert.deepEqual([end.event, end.data.receipts, end.data.answers], ['end', held.length, 3])
  assert.ok(events.findIndex((e) => e.event === 'answer') > events.findLastIndex((e) => e.event === 'receipt'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the Lean feed serves every theorem as a receipt at its Lean address, filtered by search and tags, each one linking the theorems around it. */
test('the Lean feed serves every theorem as a receipt at its Lean address, filtered by search and tags, each one linking the theorems around it', async () => {
  const origin = 'https://qpu.uuidna.com', ask = async (q: string) => (await serveReceipts(new Request(`${origin}/api/feed${q}`))).json() as Promise<any>
  assert.ok(isReceipts(new Request(`${origin}/api/feed`)))
  const all = await ask('')
  assert.ok(all.total > 1000 && all.items.length === all.size, JSON.stringify({ total: all.total }))
  const first = all.items[0]
  assert.ok(/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(first.identifier) && first['@id'] === `${origin}/${first.identifier}`, first.identifier)
  assert.ok(first.elements.length > 0 && /^[0-9a-f]{64}$/.test(first.sha256) && first.keywords.includes(first.isPartOf.split('.')[0]))
  const tagged = await ask(`?tag=${encodeURIComponent(first.keywords[0])}`)
  assert.ok(tagged.total > 0 && tagged.items.every((x: any) => x.keywords.includes(first.keywords[0])))
  const searched = await ask(`?q=${encodeURIComponent(first.name)}`)
  assert.ok(searched.items.some((x: any) => x.identifier === first.identifier))
  const one = await ask(`?id=${first.identifier}`)
  assert.ok(one.name === first.name && Array.isArray(one.citedBy) && one.citation.every((c: string) => c.startsWith(`${origin}/`)))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every theorem the Lean feed serves lacks no element, each carried by the theorem, by the kernel receipt that includes it or owed by a lead, and one theorem is served with the audit path that reaches that receipt's root. */
test('every theorem the Lean feed serves lacks no element, each carried by the theorem, by the kernel receipt that includes it or owed by a lead, and one theorem is served with the audit path that reaches that receipt\'s root', async () => {
  const origin = 'https://qpu.uuidna.com', ask = async (q: string) => (await serveReceipts(new Request(`${origin}/api/feed${q}`))).json() as Promise<any>
  const { merkleTree } = await import('../../../../../../../../e/1/9/1/6/4/9/c/index.ts'), { RECEIPT_KERNEL } = await import('../../../../../../../../2/b/c/0/d/1/3/d/index.ts')
  const receipt = (RECEIPT_KERNEL as { uuid: string }).uuid
  const first = await ask(''), pages = Math.ceil(first.total / first.size), items: any[] = [...first.items]
  for (let page = 1; page < pages; page++) items.push(...(await ask(`?page=${page}`)).items)
  assert.equal(items.length, first.total)
  for (const x of items) assert.ok(x.elements.every((e: any) => e.holds || e.owed), `${x.name}: ${x.elements.filter((e: any) => !e.holds && !e.owed).map((e: any) => e.element).join(', ')}`)
  const signature = items[0].elements.find((e: any) => e.element === 'signature')
  assert.deepEqual([signature.holds, signature.by], [true, receipt])
  const one = await ask(`?id=${items[0].identifier}`)
  assert.deepEqual([one.inclusion.receipt, one.inclusion.leaf, one.inclusion.leaves, one.inclusion.verified], [receipt, one.identifier, first.total, true])
  assert.equal((merkleTree({ leaf: one.identifier, proof: one.inclusion.path, root: one.inclusion.root }) as { verified: boolean }).verified, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: initialize answers the MCP SDK's newest protocol version, or an older one it supports when asked, over HTTP, from the kernel and in the discovery document. */
test('initialize answers the MCP SDK\'s newest protocol version, or an older one it supports when asked, over HTTP, from the kernel and in the discovery document', async () => {
  const [{ LATEST_PROTOCOL_VERSION: latest, SUPPORTED_PROTOCOL_VERSIONS: all }, { handle }, { createOpenapi }] = await Promise.all([import('@modelcontextprotocol/server'), import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts'), import('../../../../../../../../0/1/7/0/5/2/4/8/index.ts')])
  assert.equal(latest, [...all].sort().at(-1))
  for (const v of ['1999-01-01', ...all]) {
    const ask = { ...initialize, params: { ...initialize.params, protocolVersion: v } }, want = all.includes(v) ? v : latest
    assert.deepEqual([(await read(await post(ask))).result.protocolVersion, ((await handle(ask as never)) as any).result.protocolVersion], [want, want], v)
  }
  assert.equal(createOpenapi('https://qpu.test', [])['x-mcp'].protocol, latest)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: serveMcp answers the os plugin-mcp catalogue's calls as it reads them: no session, a licence and structured content in the shapes it builds from. */
test('serveMcp answers the os plugin-mcp catalogue\'s calls as it reads them: no session, a licence and structured content in the shapes it builds from', async () => {
  // the calls of src/plugins/qpu/catalogue/sync.ts in uuidna/os, sent as its mcp.ts sends them
  const call = async (args: object) => { const r = (await read(await post({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'textbook', arguments: args } }))).result; assert.ok(!r.isError && r.structuredContent && ['spdx', 'url', 'copyright'].every((k) => typeof r._meta.license[k] === 'string'), JSON.stringify(args)); return r.structuredContent }
  const tools = (await read(await post({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }))).result.tools, s = (x: unknown) => typeof x === 'string'
  const { clauses, pages } = await call({ nested: true }), theorem = await call({ theorem: 'textbook_uuid_is_36' }), { tool } = (await call({ category: 'tool' })).textbook, { toolbox } = (await call({ category: 'toolbox' })).textbook
  assert.ok(tools.every((t: any) => s(t.name) && s(t.description)) && clauses.every((c: any) => s(c.slug) && s(c.title) && Number.isInteger(c.pages)))
  assert.ok(pages.every((m: any) => s(m.title) && s(m.slug) && clauses.some((c: any) => c.slug === m.parent) && Number.isInteger(m.productCount + m.variantCount)))
  assert.ok(s(theorem.doc ?? theorem.statement) && s(theorem.module) && [tool, toolbox].every((c) => Object.values(c).flat().every(s)) && tools.some((t: any) => tool[t.name]?.length))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: serveMcp executes JSON-RPC batches concurrently with Server-Timing and ETag 304 involution while bypassing non-idempotent calls. */
test('serveMcp executes JSON-RPC batches concurrently with Server-Timing and ETag 304 involution while bypassing non-idempotent calls', async () => {
  const { isCacheableMcpRpc } = await import('./index.ts')
  assert.equal(isCacheableMcpRpc({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }), true)
  assert.equal(isCacheableMcpRpc({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'clay', arguments: {} } }), true)
  assert.equal(isCacheableMcpRpc({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'metrics', arguments: {} } }), false)

  const singleReq = { jsonrpc: '2.0', id: 10, method: 'tools/call', params: { name: 'clay', arguments: {} } }
  const first = await serveMcp(rpc('https://qpu.uuidna.com/api/mcp', singleReq, { accept: 'application/json' }), {})
  assert.equal(first.status, 200)
  const etag = first.headers.get('etag')
  assert.ok(etag && /^"[0-9a-f-]{36}"$/.test(etag), String(etag))
  assert.match(first.headers.get('server-timing') ?? '', /qpu;dur=/)
  assert.equal(first.headers.get('cache-control'), 'no-cache')
  await first.text()

  const revalidated = await serveMcp(rpc('https://qpu.uuidna.com/api/mcp', singleReq, { accept: 'application/json', 'if-none-match': etag! }), {})
  assert.equal(revalidated.status, 304)
  assert.equal(revalidated.headers.get('x-qpu-involution'), '304')
  assert.equal(await revalidated.text(), '')

  const nonCache = await serveMcp(rpc('https://qpu.uuidna.com/api/mcp', { jsonrpc: '2.0', id: 11, method: 'tools/call', params: { name: 'metrics', arguments: {} } }, { accept: 'application/json' }), {})
  assert.equal(nonCache.status, 200)
  assert.equal(nonCache.headers.get('etag'), null)

  const batch = [
    { jsonrpc: '2.0', id: 'b1', method: 'tools/list', params: {} },
    { jsonrpc: '2.0', id: 'b2', method: 'tools/call', params: { name: 'clay', arguments: {} } },
    { jsonrpc: '2.0', id: 'b3', method: 'tools/call', params: { name: 'fold', arguments: { qubits: 4 } } },
  ]
  const batchRes = await serveMcp(rpc('https://qpu.uuidna.com/api/mcp', batch, { accept: 'application/json' }), {})
  assert.equal(batchRes.status, 200)
  assert.equal(batchRes.headers.get('x-qpu-batch-size'), '3')
  assert.match(batchRes.headers.get('x-qpu-speedup') ?? '', /x$/)
  assert.match(batchRes.headers.get('server-timing') ?? '', /sum;dur=/)
  const batchEtag = batchRes.headers.get('etag')
  assert.ok(batchEtag)
  const batchArr = await batchRes.json() as { id: string; result?: unknown }[]
  assert.equal(batchArr.length, 3)

  const batch304 = await serveMcp(rpc('https://qpu.uuidna.com/api/mcp', batch, { accept: 'application/json', 'if-none-match': batchEtag! }), {})
  assert.equal(batch304.status, 304)
  assert.equal(batch304.headers.get('x-qpu-involution'), '304')

  const notesOnly = await serveMcp(rpc('https://qpu.uuidna.com/api/mcp', [{ jsonrpc: '2.0', method: 'notifications/initialized' }], { accept: 'application/json' }), {})
  assert.equal(notesOnly.status, 202)

  // Preserve agents-x402 discovery metadata on paid tools, resource _meta, ID-independent ETag, and invalid empty batch -32600.
  const paidEnv = { QPU_X402_RECIPIENT: '0x0000000000000000000000000000000000000001' }
  const paidList = await read(await post({ jsonrpc: '2.0', id: 21, method: 'tools/list', params: {} }, paidEnv, 'qpu.test'))
  assert.equal(paidList.result.tools[0]._meta['agents-x402/paymentRequired'], true)
  assert.equal(paidList.result.tools[0]._meta['agents-x402/priceUSD'], callPriceUsd())

  const freeResources = await read(await post({ jsonrpc: '2.0', id: 22, method: 'resources/list', params: {} }, {}, 'qpu.test'))
  const donationRes = freeResources.result.resources.find((r: { uri: string }) => r.uri === 'donation://qpu')
  assert.equal(donationRes._meta?.donation?.url, 'https://revolut.me/ceccec')

  const listId1 = await serveMcp(rpc('https://qpu.uuidna.com/api/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }, { accept: 'application/json' }), {})
  const listEtag1 = listId1.headers.get('etag')
  assert.ok(listEtag1)
  await listId1.text()
  const listId2Reval = await serveMcp(rpc('https://qpu.uuidna.com/api/mcp', { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }, { accept: 'application/json', 'if-none-match': listEtag1! }), {})
  assert.equal(listId2Reval.status, 304)

  const emptyBatch = await serveMcp(rpc('https://qpu.uuidna.com/api/mcp', [], { accept: 'application/json' }), {})
  assert.equal(emptyBatch.status, 400)
  assert.equal((await emptyBatch.json() as { error: { code: number } }).error.code, -32600)
})
