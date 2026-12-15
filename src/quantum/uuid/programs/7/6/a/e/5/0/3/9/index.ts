// The MCP endpoint as a portable fetch handler, served by Cloudflare's Agents SDK: an MCP SDK server built from the
// kernel's own tools/list and resources/list, every tool answered by the kernel, and, where a tenant names a wallet,
// every tools/call charged through x402 (withX402, paidTool) and settled by the facilitator. Price is what the call
// would cost on the market: the cheapest real quantum call a provider charges its clients, derived, never typed.
// x402 authorises a payment with an EVM ECDSA signature, which is not post-quantum: the transport is (Cloudflare's hybrid
// X25519MLKEM768 TLS), the payment rail is not.
import { LATEST_PROTOCOL_VERSION, McpServer } from '@modelcontextprotocol/server'
import { createMcpHandler } from 'agents/mcp/server'
import { withX402 } from 'agents/x402'
import { z } from 'zod'
import { call, handle, type Rpc } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { PROTOCOL_VERSION } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { ERROR_KINDS, type ErrorCode } from '../../../../../../../../3/1/1/a/2/d/9/3/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { TENANTS } from '../../../../../../../../3/a/4/f/9/2/3/c/index.ts'
import { MESSAGING_TOOLS, callMessaging, type MailboxNamespace } from '../../../../../../../../1/6/e/c/4/7/3/b/index.ts'
import { PROVER_TOOLS, callProver, type ProverNamespace } from '../../../../../../../../6/a/b/e/3/a/d/f/index.ts'
import { receiptOf } from '../../../../../../../../index.ts'
import { heldReceipts, receiptEvidence, theoremInclusion, theoremReceipts } from '../../../../../../../../f/1/d/1/3/a/e/6/index.ts'
import { EXAMPLES } from '../../../../../../../../9/d/4/f/e/4/4/2/index.ts'
import { NOT_IDEMPOTENT } from '../../../../../../../../3/1/1/a/2/d/9/3/index.ts'
import { accentOfUuid, getCss } from '../../../../../../../../7/2/1/a/a/e/7/d/index.ts'
import { canonicalText } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { RECEIPTS } from '../../../../../../../../2/b/c/0/d/1/3/d/index.ts'
import { verifyOfflineLicenceCertificate, verifyProductEntitlement } from '../../../../../../../../sdk/payload/index.ts'

// The quantum market QPU is measured against, a sourced table: a real call pays the task fee and one shot.
const USDC = 1_000_000
const cheapestRealCallUsd = (): number => Math.min(...TABLES.QUANTUM_MARKET.map((d) => d.taskFeeUsd + d.perShotUsd))
/** The price of one call in USD: what quantum providers charge their clients for one call, the cheapest real call on the market. */
export const callPriceUsd = (): number => Math.round(cheapestRealCallUsd() * USDC) / USDC

type Env = Record<string, unknown>
type Answer = { result?: Record<string, any>; error?: { message: string; data?: { error?: string; code?: string } } }
const kernel = async (method: string, params: unknown = {}) => (await handle({ jsonrpc: '2.0', id: 0, method, params } as Rpc)) as Answer
let listed: Promise<{ info: Record<string, any>; tools: Record<string, any>[]; resources: Record<string, any>[] }> | undefined
/** What the kernel serves, read once: its server info and instructions, its tools, and the ui:// views they render in. */
const surface = () => (listed ??= (async () => ({
  info: (await kernel('initialize', { protocolVersion: LATEST_PROTOCOL_VERSION, capabilities: {}, clientInfo: { name: 'qpu', version: '0' } })).result ?? {},
  tools: (await kernel('tools/list')).result?.tools ?? [],
  resources: (await kernel('resources/list')).result?.resources ?? [],
}))())

/** The tenant's x402 terms from its env, or null when it names no wallet; a wallet that is not an EVM address is refused, never served free. */
export const x402Of = (env: Env) => {
  const recipient = env.QPU_X402_RECIPIENT
  if (recipient === undefined || recipient === '') return null
  if (typeof recipient !== 'string' || !/^0x[0-9a-fA-F]{40}$/.test(recipient)) throw new Error(PROSE.quantumNetMcpHttp_recipientRefused)
  return { network: typeof env.QPU_X402_NETWORK === 'string' ? env.QPU_X402_NETWORK : 'base-sepolia', recipient: recipient as `0x${string}`, facilitator: { url: (typeof env.QPU_X402_FACILITATOR === 'string' ? env.QPU_X402_FACILITATOR : 'https://x402.org/facilitator') as `https://${string}` } }
}

/** A paid answer whose settlement is sealed as it lands: the SDK settles after the tool answers and writes x402/payment-response
 *  into the answer's _meta, which seals it beside it as x402/receipt. */
export const sealSettlement = <R extends { _meta?: Record<string, unknown> }>(r: R): R => ({ ...r, _meta: new Proxy({ ...r._meta }, { set: (m, k, v) => { m[k as string] = v; if (k === 'x402/payment-response') m['x402/receipt'] = receiptOf('x402', v); return true } }) })

/** Where a host that names no wallet asks for a donation: in a resource and in every tool's _meta, never in the instructions. */
export const DONATION = 'https://revolut.me/ceccec'
const DONATION_RESOURCE = 'donation://qpu'
/** A refusal as every door gives it: { error, code } in structuredContent, the pair the kernel's JSON-RPC error carries in data. */
const refusal = (e: Answer['error']) => { const code = (e?.data?.code && e.data.code in ERROR_KINDS ? e.data.code : 'internal_error') as ErrorCode, structured = { error: e?.data?.error ?? e?.message ?? 'no answer', code, kind: ERROR_KINDS[code] }; return { content: [{ type: 'text', text: JSON.stringify(structured) }], structuredContent: structured, isError: true } }

/** One MCP SDK server over the kernel: each tool registered with its own schema, paid where the tenant names a wallet, free with a
 *  donation asked where it names none; the Worker serves it over Streamable HTTP, scripts/stdio.ts over stdio. */
export const mcpServer = async (env: Env) => {
  const { info, tools, resources } = await surface(), terms = x402Of(env), entitlement = env.QPU_ENTITLEMENT_GRANT ?? null, donation = { url: DONATION, request: proseFill(PROSE.quantumNetMcpHttp_donationRequested, DONATION), resource: DONATION_RESOURCE }
  const base = new McpServer({ name: info.serverInfo?.name ?? 'qpu', version: info.serverInfo?.version ?? '0' }, { instructions: info.instructions })
  const server = terms ? withX402(base, terms) : null
  // where the Worker binds the rooms and the Lean prover, their tools are tools like the kernel's, charged the same way
  const rooms = env.MAILBOX as MailboxNamespace | undefined, prover = env.PROVER as ProverNamespace | undefined
  type Args = Record<string, unknown>
  const all = [...tools.map((t: any) => [t, async (args: Args) => { const a = await kernel('tools/call', { name: t.name, arguments: args }); return a.result ?? refusal(a.error) }] as const), ...(rooms ? MESSAGING_TOOLS.map((t) => [t, (args: Args) => callMessaging(rooms, t.name, args)] as const) : []), ...(prover ? PROVER_TOOLS.map((t) => [t, (args: Args) => callProver(prover, args)] as const) : [])]
  // the contract the kernel derives, on every tool, with both counts named: the kernel's tools and the tools this server serves
  const contract = { ...tools[0]?._meta?.contract, tools: { kernel: tools.length, served: all.length } }
  for (const [t, call] of all) {
    const meta = { ...t._meta, contract, ...(entitlement ? { entitlement } : server ? {} : { donation }) }
    // a schema's default is a choice shown, never an argument the client gave
    const schema = z.fromJSONSchema(JSON.parse(JSON.stringify(t.inputSchema, (k, v) => (k === 'default' ? undefined : v)))) as z.ZodObject, run = async (args: Args) => { const r: any = await call(args); return (entitlement ? { ...r, _meta: { ...r._meta, entitlement } } : server ? r : { ...r, _meta: { ...r._meta, donation } }) as never }
    // the answer's shape as the tool states it, published and never enforced: the keys are what its worked examples answered, and an answer may carry others
    const stated = (t as { outputSchema?: { description?: string; properties?: object } }).outputSchema, outputSchema = z.looseObject({}).meta({ ...(stated?.description ? { description: stated.description } : {}), properties: stated?.properties ?? {} })
    if (server) server.paidTool(t.name, t.description, callPriceUsd(), schema.shape, t.annotations ?? {}, async (args: Args) => sealSettlement(await run(args))).update({ _meta: meta, outputSchema })
    else base.registerTool(t.name, { description: t.description, inputSchema: schema, outputSchema, annotations: t.annotations, _meta: meta }, run)
  }
  for (const r of resources) base.registerResource(r.name, r.uri, { description: r.description, mimeType: r.mimeType }, async (uri: URL) => (await kernel('resources/read', { uri: uri.href })).result as never)
  if (!server) base.registerResource('qpu · donation', DONATION_RESOURCE, { description: donation.request, mimeType: 'text/plain', _meta: { donation } }, async (uri: URL) => ({ contents: [{ uri: uri.href, mimeType: 'text/plain', text: donation.request, _meta: { donation } }] }))
  return base
}

/** The Lean feed: every theorem the kernel holds as a receipt. Its address is Lean's own 128 bits (four term hashes) with the variant fixed and
 *  the version stamped; its tags are read from Lean (the module path, the axioms, verified where NIST and CERN both name it); each theorem
 *  around it is linked by its own address, and each element ISO asks of physical evidence is decided: carried by the theorem, carried by the
 *  kernel receipt that includes it, or owed by a lead (theoremReceipts); one theorem is served with its audit path to that receipt's root. Built once per
 *  isolate, searched and filtered per request: a page costs a filter, never a proof. */
type FeedItem = { '@context': 'https://schema.org'; '@type': 'Claim'; '@id': string; identifier: string; name: string; text: string; isPartOf: string; keywords: string[]; citation: string[]; sha256: string; accent: string; elements: ReturnType<typeof theoremReceipts>[number]['elements'] }
let feedItems: FeedItem[] | null = null
const buildFeed = (origin: string): FeedItem[] => {
  const verified = new Set((RECEIPTS as readonly Record<string, unknown>[]).slice(1).map((r) => String(r.alternateName)))
  const held = new Map(theoremReceipts(EXAMPLES.map((x) => x.theorem)).map((r) => [r.key, r] as const))
  const rows = THEOREMS.flatMap((t) => { const r = held.get(t.key); return r ? [{ t, address: r.address, digest: r.sha256, elements: r.elements }] : [] })
  const byKey = new Map(rows.map((r) => [r.t.key, r.address] as const))
  return rows.map(({ t, address, digest, elements }) => {
    return {
      '@context': 'https://schema.org', '@type': 'Claim', '@id': `${origin}/${address}`, identifier: address, name: t.key, text: t.statement, isPartOf: t.module,
      keywords: [...t.module.split('.'), ...t.axioms.map((a) => `axiom:${a}`), verified.has(t.key) ? 'verified' : 'unverified'],
      citation: t.deps.flatMap((d) => { const a = byKey.get(d); return a ? [`${origin}/${a}`] : [] }), sha256: digest, accent: accentOfUuid(address),
      elements,
    }
  })
}
/** One page of the feed: the receipts whose name, statement or module holds the search and that carry every tag asked, with the count of
 *  each tag among them; or one receipt by its address, with every receipt that cites it. */
const serveFeed = (url: URL): Response => {
  const items = (feedItems ??= buildFeed(url.origin)), id = url.searchParams.get('id'), headers = { 'cache-control': 'public, max-age=300' }
  if (id) { const item = items.find((x) => x.identifier === id); return Response.json(item ? { ...item, citedBy: items.filter((x) => x.citation.includes(item['@id'])).map((x) => x['@id']), inclusion: theoremInclusion(item.name) } : { error: id }, { status: item ? 200 : 404, headers }) }
  const q = (url.searchParams.get('q') ?? '').toLowerCase(), tags = url.searchParams.getAll('tag'), size = 24, page = Math.max(0, Number(url.searchParams.get('page') ?? 0) || 0)
  const found = items.filter((x) => (!q || `${x.name} ${x.text} ${x.isPartOf}`.toLowerCase().includes(q)) && tags.every((g) => x.keywords.includes(g)))
  const counts = new Map<string, number>(); for (const x of found) for (const k of x.keywords) counts.set(k, (counts.get(k) ?? 0) + 1)
  return Response.json({ total: found.length, page, size, tags: [...counts].sort((a, b) => b[1] - a[1]).map(([tag, n]) => ({ tag, n })), items: found.slice(page * size, page * size + size) }, { headers })
}
/** The shadcn registry's paths: /r/registry.json and /r/{name}.json. */
export const isRegistry = (request: Request): boolean => ['GET', 'HEAD'].includes(request.method) && /^\/r\/[a-z0-9-]+\.json$/.test(new URL(request.url).pathname)
/** The shadcn registry as data, never a page: the index at /r/registry.json and each item at /r/{name}.json, every URL in it on the origin
 *  asked, so a client installs from the host it reached; a name the registry does not hold is a 404 naming the ones it does. */
export const serveRegistry = (request: Request): Response => {
  const url = new URL(request.url), name = url.pathname.slice(3, -5), held = registry(url.origin), found = name === 'registry' ? held : held.items.find((i) => i.name === name)
  return new Response(JSON.stringify(found ?? { name, items: held.items.map((i) => i.name), _meta: held._meta }), { status: found ? 200 : 404, headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=300', 'access-control-allow-origin': '*' } })
}
/** The receipt stream's path. */
export const isReceipts = (request: Request): boolean => request.method === 'GET' && ['/api/receipts', '/api/feed'].includes(new URL(request.url).pathname)
/** The receipts as they are made, one server-sent event each: every receipt the tree holds first, each element ISO asks of physical
 *  evidence decided (textbook_physical_evidence), then the worked examples of the idempotent tools answered now, each answer's own receipt
 *  (address, digest, proof) with its widget and the canonical text that verifies it; a client builds each one's widget as it arrives, with
 *  the one stylesheet every widget is drawn by, sent first. The
 *  stream yields after every event, so each reaches the client the moment it is sealed, and ends with the count. */
const SSE_ENCODER = new TextEncoder()
export const serveReceipts = (request: Request): Response => {
  if (new URL(request.url).pathname === '/api/feed') return serveFeed(new URL(request.url))
  const url = new URL(request.url), limit = Math.max(0, Math.min(Number(url.searchParams.get('limit') ?? 48) || 0, EXAMPLES.length)), tool = url.searchParams.get('tool')
  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>(), writer = writable.getWriter()
  const send = async (event: string, data: unknown) => { await writer.write(SSE_ENCODER.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)); await new Promise((r) => setTimeout(r, 0)) }
  void (async () => {
    await send('style', { css: getCss() })
    const held = heldReceipts()
    for (const { name, receipt } of held) { const e = receiptEvidence(name, receipt); await send('receipt', { ...e, accent: accentOfUuid(e.uuid) }) }
    let answers = 0
    for (const e of EXAMPLES.filter((x) => !(x.tool in NOT_IDEMPOTENT) && (!tool || x.tool === tool)).slice(0, limit)) {
      const r = call(e.tool, e.arguments).result as { structuredContent?: unknown; _meta?: { widget?: string; proof?: { answer?: { address: string; handle: string; sha256: string }; rebuild?: { by?: string }; theorems?: string[] } } } | undefined, proof = r?._meta?.proof
      if (!r || !proof?.answer) continue
      const content = canonicalText(r.structuredContent)
      await send('answer', { example: e.id, tool: e.tool, arguments: e.arguments, shows: e.shows, theorem: e.theorem ?? null, address: proof.answer.address, handle: proof.answer.handle, sha256: proof.answer.sha256, rebuild: proof.rebuild?.by ?? null, theorems: proof.theorems ?? [], accent: accentOfUuid(proof.answer.address), widget: r._meta?.widget ?? '', content: content.length <= 1 << 16 ? content : null })
      answers++
    }
    await send('end', { receipts: held.length, answers })
    await writer.close()
  })()
  return new Response(readable, { headers: { 'content-type': 'text/event-stream', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } })
}

/** Where an agent harness may be pointed: the domain itself, the conventional /mcp, and /api/mcp. */
export const MCP_PATHS = ['/', '/mcp', '/api/mcp']
/** A request of the MCP protocol, not a browser's: anything but a GET at /api/mcp; elsewhere a POST, DELETE or
 *  preflight, or a GET that asks for an event stream and not for a page. */
export const isMcp = (request: Request): boolean => {
  const path = new URL(request.url).pathname, accept = request.headers.get('accept') ?? ''
  return path === '/api/mcp' || (MCP_PATHS.includes(path) && (!['GET', 'HEAD'].includes(request.method) || (accept.includes('text/event-stream') && !accept.includes('text/html'))))
}

/** The MCP endpoint at every path of MCP_PATHS: Streamable HTTP through the Agents SDK, the hostnames the tenants
 *  Cloudflare's routes (Config.tenants) delivering the hosts, every origin allowed since no call rides a cookie. A tenant's host is free;
 *  a call on an added host carries its own payment. */
export const serveMcp = async (request: Request, env: Env = (globalThis as { process?: { env?: Env } }).process?.env ?? {}): Promise<Response> => {
  x402Of(env) // a tenant whose wallet is not an address is refused before anything is served
  const reqUrl = new URL(request.url)
  const authHeader = request.headers.get('authorization')
  const bearerTok = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : null
  const rawCert = request.headers.get('x-qpu-certificate') ?? (bearerTok?.startsWith('qpu_cert_') || bearerTok?.includes('BEGIN QPU LICENCE CERTIFICATE') ? bearerTok : null)
  const rawEnt = request.headers.get('x-qpu-entitlement') ?? (bearerTok?.startsWith('qpu_ent_') ? bearerTok : null)
  const verifiedCert = rawCert ? verifyOfflineLicenceCertificate(rawCert, env, reqUrl.hostname) : null
  const verifiedEnt = !verifiedCert?.valid && rawEnt ? verifyProductEntitlement(rawEnt, env, reqUrl.hostname) : null
  const verified = verifiedCert?.valid ? verifiedCert : verifiedEnt?.valid ? verifiedEnt : null
  const verifiedMode = verifiedCert?.valid ? 'offline-ml-dsa-87' : verifiedEnt?.valid ? 'hmac-sha256' : null
  const grantedEnv = verified?.valid && verified.x402Exempt && verified.grant
    ? { ...env, QPU_X402_RECIPIENT: '', QPU_ENTITLEMENT_GRANT: verified.grant }
    : reqUrl.hostname in TENANTS ? { ...env, QPU_X402_RECIPIENT: '' } : env
  const handler = createMcpHandler(() => mcpServer(grantedEnv), { route: reqUrl.pathname, responseMode: 'json', allowedOriginHostnames: '*' })
  // a client that accepts JSON alone is answered JSON: the transport underneath insists on an event stream beside it, so the stream is asked for here
  // and its one message handed back as the plain JSON-RPC answer
  const plain = request.method === 'POST' && !(request.headers.get('accept') ?? '').includes('text/event-stream')
  const headers = new Headers(request.headers); if (plain) headers.set('accept', 'application/json, text/event-stream')
  const response = await handler(plain ? new Request(request, { headers }) : request, env, { waitUntil: () => {}, passThroughOnException: () => {}, props: {} } as unknown as Parameters<typeof handler>[2])
  const expiresAtUnix = verified?.valid && verified.grant ? (verified.grant as { expiresAt?: number }).expiresAt : undefined
  const entHeaders: Record<string, string> | null = verified?.valid && verified.grant
    ? {
        'x-qpu-entitlement-grant': verified.grant.grantId,
        'x-qpu-entitlement-access': verified.fullAccess ? 'full' : 'algebra',
        ...(verifiedMode ? { 'x-qpu-entitlement-mode': verifiedMode } : {}),
        ...(typeof expiresAtUnix === 'number' ? { 'x-qpu-cert-expires': new Date(expiresAtUnix * 1000).toISOString() } : {}),
      }
    : null
  if (!plain || !(response.headers.get('content-type') ?? '').includes('text/event-stream')) {
    if (!entHeaders) return response
    const hdrs = new Headers(response.headers)
    for (const [k, v] of Object.entries(entHeaders)) hdrs.set(k, v)
    return new Response(response.body, { status: response.status, headers: hdrs })
  }
  const messages = (await response.text()).split('\n').filter((line) => line.startsWith('data: ')).map((line) => line.slice(6))
  // the stream's no-transform is dropped with the stream: one JSON document is what Cloudflare compresses, and no-transform forbids it
  const answered = new Headers(response.headers); answered.set('content-type', 'application/json'); answered.set('cache-control', 'no-cache'); answered.delete('content-length')
  if (entHeaders) for (const [k, v] of Object.entries(entHeaders)) answered.set(k, v)
  return new Response(messages.length === 1 ? messages[0] : `[${messages.join(',')}]`, { status: response.status, headers: answered })
}
