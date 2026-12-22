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
import { canonicalText, goalDiscoveryFor, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { RECEIPTS } from '../../../../../../../../2/b/c/0/d/1/3/d/index.ts'
import { isProtectedTestInteger } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { isProtectedTestIntegerMcpOp } from '../../../../../../../../c/b/4/8/a/7/f/4/index.ts'
import { verifyOfflineLicenceCertificate, verifyProductEntitlement } from '../../../../../../../../sdk/payload/index.ts'
import { stamp, tick } from '../../../../../../../../clock/index.ts'
import {
  authorizeTeamTestIntegerFactoring,
  buildQpuCollectionConfigs,
  createRuntimePayloadRequest,
  executePayloadAccess,
  resolveAuthoritativeClock,
  resolveFailClosedRole,
  roleRank,
  type RuntimeUser,
  type TeamFactorAuthInput,
  type TeamMembershipRecord,
} from '../../../../../../../../sdk/payload/runtime/index.ts'
import { hardenedSandboxEvaluate } from '../../../../../../../../sdk/payload/plugins/index.ts'
import { TOKENS_PER_COIN } from '../../../../../../../../sdk/payload/wallets/index.ts'

// The quantum market QPU is measured against, a sourced table: a real call pays the task fee and one shot.
const USDC = 1_000_000
const cheapestRealCallUsd = (): number => Math.min(...TABLES.QUANTUM_MARKET.map((d) => d.taskFeeUsd + d.perShotUsd))
/** The price of one call in USD: what quantum providers charge their clients for one call, the cheapest real call on the market. */
export const callPriceUsd = (): number => Math.round(cheapestRealCallUsd() * USDC) / USDC

type Env = Record<string, unknown>
type Answer = { result?: Record<string, any>; error?: { message: string; data?: { error?: string; code?: string } } }
const DEFAULT_FAIL_CLOSED_AUTH: TeamFactorAuthInput = { user: null, role: 'guest-reader', authenticated: false }
const kernel = async (method: string, params: unknown = {}, trustedAuth: TeamFactorAuthInput = DEFAULT_FAIL_CLOSED_AUTH) =>
  (await (handle as (m: Rpc, decided?: boolean, trustedAuth?: TeamFactorAuthInput) => Promise<unknown>)({ jsonrpc: '2.0', id: 0, method, params } as Rpc, false, trustedAuth)) as Answer
const constantTimeEqual = (a: string, b: string): boolean => {
  const len = Math.max(a.length, b.length)
  let diff = a.length ^ b.length
  for (let i = 0; i < len; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0)
  return diff === 0 && a.length > 0
}
const targetsProtectedTestIntegerToolCall = (toolName: string, args: Record<string, unknown>): boolean =>
  (toolName === 'repository' && args.releasable === true) || isProtectedTestIntegerMcpOp({ toolName, args })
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

const toolSchemaCache = new Map<string, { input: z.ZodObject; output: z.ZodObject }>()

const compiledSchemas = (t: { name: string; inputSchema: unknown; outputSchema?: { description?: string; properties?: object } }) => {
  const cached = toolSchemaCache.get(t.name)
  if (cached) return cached
  const schema = z.fromJSONSchema(JSON.parse(JSON.stringify(t.inputSchema, (k, v) => (k === 'default' ? undefined : v)))) as z.ZodObject
  const stated = t.outputSchema
  const outputSchema = z.looseObject({}).meta({ ...(stated?.description ? { description: stated.description } : {}), properties: stated?.properties ?? {} })
  const pair = { input: schema, output: outputSchema }
  toolSchemaCache.set(t.name, pair)
  return pair
}

/** One MCP SDK server over the kernel: each tool registered with its own schema, paid where the tenant names a wallet, free with a
 *  donation asked where it names none; the Worker serves it over Streamable HTTP, scripts/stdio.ts over stdio. */
export const mcpServer = async (env: Env, trustedAuth: TeamFactorAuthInput = DEFAULT_FAIL_CLOSED_AUTH) => {
  const { info, tools, resources } = await surface(), terms = x402Of(env), entitlement = env.QPU_ENTITLEMENT_GRANT ?? null, donation = { url: DONATION, request: proseFill(PROSE.quantumNetMcpHttp_donationRequested, DONATION), resource: DONATION_RESOURCE }
  const base = new McpServer({ name: info.serverInfo?.name ?? 'qpu', version: info.serverInfo?.version ?? '0' }, { instructions: info.instructions })
  const server = terms ? withX402(base, terms) : null
  // where the Worker binds the rooms and the Lean prover, their tools are tools like the kernel's, charged the same way
  const rooms = env.MAILBOX as MailboxNamespace | undefined, prover = env.PROVER as ProverNamespace | undefined
  type Args = Record<string, unknown>
  const gateMcpFnCall = (
    toolName: string,
    args: Args,
    isWrite: boolean,
    fn: (cleanArgs: Args) => Promise<any>,
  ) => async () => {
    const role = trustedAuth.role ?? (entitlement ? 'contributor' : 'guest-reader')
    const check = sanitizeAndSandboxMcpTool({
      toolName,
      rawArgs: args,
      role,
      isWrite,
      user: trustedAuth.user ?? null,
      authenticated: Boolean(trustedAuth.authenticated),
      teamId: trustedAuth.requestedTeamId ?? trustedAuth.user?.teamId ?? null,
      context: trustedAuth.context ?? { rbacRole: role },
      trustedAuth,
    })
    if (check.overrideAttempt || !check.sandbox.allowed || (isWrite && !entitlement)) {
      return refusal({ message: 'mcp_sandbox_denied', data: { code: 'internal_error', error: 'mcp_sandbox_denied' } })
    }
    if (targetsProtectedTestIntegerToolCall(toolName, check.cleanArgs)) {
      const teamAuth = authorizeTeamTestIntegerFactoring({ ...trustedAuth, tool: toolName, args: check.cleanArgs })
      if (!teamAuth.allowed) {
        return refusal({ message: 'team-required-for-test-integer', data: { code: '-32003', error: 'team-required-for-test-integer' } })
      }
    }
    return fn(check.cleanArgs)
  }
  const all = [
    ...tools.map((t: any) => [t, async (args: Args) => {
      const role = trustedAuth.role ?? (entitlement ? 'contributor' : 'guest-reader')
      const check = sanitizeAndSandboxMcpTool({
        toolName: t.name,
        rawArgs: args,
        role,
        user: trustedAuth.user ?? null,
        authenticated: Boolean(trustedAuth.authenticated),
        teamId: trustedAuth.requestedTeamId ?? trustedAuth.user?.teamId ?? null,
        context: trustedAuth.context ?? { rbacRole: role },
        trustedAuth,
      })
      if (check.overrideAttempt || !check.sandbox.allowed) {
        return refusal({ message: 'mcp_sandbox_denied', data: { code: 'internal_error', error: 'mcp_sandbox_denied' } })
      }
      if (targetsProtectedTestIntegerToolCall(t.name, check.cleanArgs)) {
        const teamAuth = authorizeTeamTestIntegerFactoring({ ...trustedAuth, tool: t.name, args: check.cleanArgs })
        if (!teamAuth.allowed) {
          return refusal({ message: 'team-required-for-test-integer', data: { code: '-32003', error: 'team-required-for-test-integer' } })
        }
      }
      const a = await kernel('tools/call', { name: t.name, arguments: check.cleanArgs }, trustedAuth)
      return a.result ?? refusal(a.error)
    }] as const),
    ...(rooms ? MESSAGING_TOOLS.map((t) => [t, (args: Args) => gateMcpFnCall(t.name, args, t.name === 'send', (clean) => callMessaging(rooms, t.name, clean))()] as const) : []),
    ...(prover ? PROVER_TOOLS.map((t) => [t, (args: Args) => gateMcpFnCall(t.name, args, false, (clean) => (callProver as (p: ProverNamespace, a: Args, auth?: TeamFactorAuthInput) => Promise<unknown>)(prover, clean, trustedAuth))()] as const) : []),
  ]
  // the contract the kernel derives, on every tool, with both counts named: the kernel's tools and the tools this server serves
  const contract = { ...tools[0]?._meta?.contract, tools: { kernel: tools.length, served: all.length } }
  for (const [t, call] of all) {
    const meta = { ...t._meta, contract, ...(entitlement ? { entitlement } : server ? {} : { donation }) }
    // a schema's default is a choice shown, never an argument the client gave
    const { input: schema, output: outputSchema } = compiledSchemas(t)
    const run = async (args: Args) => { const r: any = await call(args); return (entitlement ? { ...r, _meta: { ...r._meta, entitlement } } : server ? r : { ...r, _meta: { ...r._meta, donation } }) as never }
    // the answer's shape as the tool states it, published and never enforced: the keys are what its worked examples answered, and an answer may carry others
    if (server) {
      const reg = server.paidTool(t.name, t.description, callPriceUsd(), schema.shape, t.annotations ?? {}, async (args: Args) => sealSettlement(await run(args)))
      reg.update({ _meta: { ...(reg as { _meta?: Record<string, unknown> })._meta, ...meta }, outputSchema })
    } else base.registerTool(t.name, { description: t.description, inputSchema: schema, outputSchema, annotations: t.annotations, _meta: meta }, run)
  }
  for (const r of resources) base.registerResource(r.name, r.uri, { description: r.description, mimeType: r.mimeType, ...(r._meta ? { _meta: r._meta } : {}) }, async (uri: URL) => (await kernel('resources/read', { uri: uri.href })).result as never)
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
/** The receipt stream's path. */
export const isReceipts = (request: Request): boolean => request.method === 'GET' && ['/api/receipts', '/api/feed'].includes(new URL(request.url).pathname)
/** The receipts as they are made, one server-sent event each: every receipt the tree holds first, each element ISO asks of physical
 *  evidence decided (textbook_physical_evidence), then the worked examples of the idempotent tools answered now, each answer's own receipt
 *  (address, digest, proof) with its widget and the canonical text that verifies it; a client builds each one's widget as it arrives, with
 *  the one stylesheet every widget is drawn by, sent first. The
 *  stream yields after every event, so each reaches the client the moment it is sealed, and ends with the count. */
const SSE_ENCODER = new TextEncoder()
export const serveReceipts = (request: Request, env: Env = (globalThis as { process?: { env?: Env } }).process?.env ?? {}): Response => {
  if (new URL(request.url).pathname === '/api/feed') return serveFeed(new URL(request.url))
  const url = new URL(request.url), limit = Math.max(0, Math.min(Number(url.searchParams.get('limit') ?? 48) || 0, EXAMPLES.length)), tool = url.searchParams.get('tool')
  const { trustedAuth } = resolveGrant(request, env, url)
  const teamAllowed = authorizeTeamTestIntegerFactoring(trustedAuth).allowed
  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>(), writer = writable.getWriter()
  const send = async (event: string, data: unknown) => { await writer.write(SSE_ENCODER.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)); await new Promise((r) => setTimeout(r, 0)) }
  void (async () => {
    await send('style', { css: getCss() })
    const held = heldReceipts()
    for (const { name, receipt } of held) { const e = receiptEvidence(name, receipt); await send('receipt', { ...e, accent: accentOfUuid(e.uuid) }) }
    let answers = 0
    for (const e of EXAMPLES.filter((x) => !(x.tool in NOT_IDEMPOTENT) && (!tool || x.tool === tool)).slice(0, limit)) {
      if (!teamAllowed && (e.id === 'algorithm-factor-test-integer' || isProtectedTestInteger(e.arguments))) continue
      const r = (call as (n: string, a: unknown, t?: TeamFactorAuthInput) => ReturnType<typeof call>)(e.tool, e.arguments, trustedAuth).result as { structuredContent?: unknown; _meta?: { widget?: string; proof?: { answer?: { address: string; handle: string; sha256: string }; rebuild?: { by?: string }; theorems?: string[] } } } | undefined, proof = r?._meta?.proof
      if (!r || !proof?.answer) continue
      const content = canonicalText(r.structuredContent)
      await send('answer', { example: e.id, tool: e.tool, arguments: e.arguments, shows: e.shows, theorem: e.theorem ?? null, address: proof.answer.address, handle: proof.answer.handle, sha256: proof.answer.sha256, rebuild: proof.rebuild?.by ?? null, theorems: proof.theorems ?? [], accent: accentOfUuid(proof.answer.address), widget: r._meta?.widget ?? '', content: content.length <= 1 << 16 ? content : null })
      answers++
    }
    await send('end', { receipts: held.length, answers })
    await writer.close()
  })()
  return new Response(readable, { headers: { 'content-type': 'text/event-stream', 'cache-control': 'no-store, private', vary: 'Authorization, Cookie', 'access-control-allow-origin': '*' } })
}

/** Where an agent harness may be pointed: the domain itself, the conventional /mcp, and /api/mcp. */
export const MCP_PATHS = ['/', '/mcp', '/api/mcp']
/** A request of the MCP protocol, not a browser's: anything but a GET at /api/mcp; elsewhere a POST, DELETE or
 *  preflight, or a GET that asks for an event stream and not for a page. */
export const isMcp = (request: Request): boolean => {
  const path = new URL(request.url).pathname, accept = request.headers.get('accept') ?? ''
  return path === '/api/mcp' || (MCP_PATHS.includes(path) && (!['GET', 'HEAD'].includes(request.method) || (accept.includes('text/event-stream') && !accept.includes('text/html'))))
}

const NON_CACHEABLE_TOOLS = new Set(['send', 'receive', 'lean'])

const isProtectedTestIntegerMcpItem = (item: unknown): boolean => {
  if (!item || typeof item !== 'object') return false
  if ((item as { method?: unknown }).method !== 'tools/call') return false
  const params = (item as { params?: unknown }).params
  if (!params || typeof params !== 'object') return false
  const name = String((params as { name?: unknown }).name ?? '')
  const rawArgs = (params as { arguments?: unknown }).arguments
  const args = (rawArgs && typeof rawArgs === 'object' ? rawArgs : {}) as Record<string, unknown>
  return targetsProtectedTestIntegerToolCall(name, args)
}

export const isProtectedTestIntegerMcpRpc = (body: unknown): boolean =>
  Array.isArray(body) ? body.length > 0 && body.some(isProtectedTestIntegerMcpItem) : isProtectedTestIntegerMcpItem(body)

const isCacheableItem = (item: unknown): boolean => {
  if (!item || typeof item !== 'object') return false
  if (isProtectedTestIntegerMcpItem(item)) return false
  const method = (item as { method?: unknown }).method
  if (method === 'tools/list' || method === 'resources/list' || method === 'resources/read') return true
  if (method !== 'tools/call') return false
  const params = (item as { params?: unknown }).params
  if (!params || typeof params !== 'object') return false
  const name = (params as { name?: unknown }).name
  return typeof name === 'string' && !(name in NOT_IDEMPOTENT) && !NON_CACHEABLE_TOOLS.has(name)
}

/** Whether an MCP JSON-RPC single or batch request is purely read-only / idempotent and safe to ETag/edge-cache. */
export const isCacheableMcpRpc = (body: unknown): boolean =>
  Array.isArray(body) ? body.length > 0 && body.every(isCacheableItem) : isCacheableItem(body)

const stripWeakQuote = (tag: string): string => tag.trim().replace(/^W\//i, '').replace(/^"(.*)"$/, '$1')

export const etagMatches = (ifNoneMatch: string | null, etag: string): boolean => {
  if (!ifNoneMatch) return false
  const want = stripWeakQuote(etag)
  return ifNoneMatch.split(',').some((tok) => tok.trim() === '*' || stripWeakQuote(tok) === want)
}

export const parseJsonSafe = (raw: string): unknown => { try { return JSON.parse(raw) } catch { return undefined } }

const stableReplyKey = (item: unknown): string => {
  const addr = (item as { result?: { _meta?: { proof?: { answer?: { address?: unknown } } } } } | null)?.result?._meta?.proof?.answer?.address
  if (typeof addr === 'string' && addr) return addr
  if (item && typeof item === 'object' && !Array.isArray(item)) {
    return canonicalText({ ...(item as Record<string, unknown>), id: 0 }).replace(/"dateModified":"[^"]*"/g, '"dateModified":""')
  }
  return canonicalText(item)
}

const etagOfMcpBody = (text: string, parsed?: unknown): string => {
  if (Array.isArray(parsed)) return `"${uuid(parsed.map(stableReplyKey).join('|'))}"`
  if (parsed && typeof parsed === 'object') {
    const addr = (parsed as { result?: { _meta?: { proof?: { answer?: { address?: unknown } } } } }).result?._meta?.proof?.answer?.address
    return `"${typeof addr === 'string' && addr ? addr : uuid(stableReplyKey(parsed))}"`
  }
  return `"${uuid(text)}"`
}

const MCP_ALLOW_HEADERS = [
  'Content-Type',
  'Authorization',
  'Mcp-Protocol-Version',
  'Mcp-Session-Id',
  'Last-Event-ID',
  'X-QPU-Certificate',
  'X-QPU-Entitlement',
  'X-QPU-Role',
].join(', ')

const MCP_EXPOSE_HEADERS = [
  'ETag', 'Link', 'X-QPU-Goal', 'X-QPU-Swarm', 'Server-Timing', 'X-QPU-Speedup', 'X-QPU-Batch-Size', 'X-QPU-Edge-Cache', 'X-QPU-Involution',
  'Mcp-Protocol-Version', 'Mcp-Session-Id', 'Last-Event-ID', 'x-qpu-entitlement-grant', 'x-qpu-entitlement-access', 'x-qpu-entitlement-mode', 'x-qpu-cert-expires',
  'x-qpu-wallet-tokens', 'x-qpu-wallet-coins',
].join(', ')

type McpCtx = { waitUntil?: (promise: Promise<unknown>) => void; passThroughOnException?: () => void; props?: unknown }
const mcpHandlerCache = new Map<string, ReturnType<typeof createMcpHandler>>()

const mcpHandlerFor = (pathname: string, grantedEnv: Env, trustedAuth?: TeamFactorAuthInput) => {
  if (grantedEnv.QPU_ENTITLEMENT_GRANT || trustedAuth?.authenticated || trustedAuth?.user) {
    return createMcpHandler(() => mcpServer(grantedEnv, trustedAuth ?? DEFAULT_FAIL_CLOSED_AUTH), { route: pathname, responseMode: 'json', allowedOriginHostnames: '*' })
  }
  const key = [
    pathname,
    String(grantedEnv.QPU_X402_RECIPIENT ?? ''),
    String(grantedEnv.QPU_X402_NETWORK ?? ''),
    String(grantedEnv.QPU_X402_FACILITATOR ?? ''),
    Boolean(grantedEnv.MAILBOX),
    Boolean(grantedEnv.PROVER),
  ].join('|')
  let cached = mcpHandlerCache.get(key)
  if (!cached) {
    cached = createMcpHandler(() => mcpServer(grantedEnv, DEFAULT_FAIL_CLOSED_AUTH), { route: pathname, responseMode: 'json', allowedOriginHostnames: '*' })
    mcpHandlerCache.set(key, cached)
  }
  return cached
}

const MCP_WRITE_TOOLS = new Set(['send', 'land', 'commit', 'push', 'deploy', 'step', 'run'])
const MCP_STATIC_ANALYSIS_TOOLS = new Set(['audit'])
// tools whose payload is only the text they digest: the 64 KiB default refused receipts a client must re-seal whole
// (uuidna's claim receipts, up to 67 KB), so they take the static-analysis size and keep every content scan
const MCP_DIGEST_TOOLS = new Set(['seal'])
const MCP_STATIC_ANALYSIS_MAX_BYTES = 16 * 1024 * 1024

const isMcpWriteOrScriptTool = (toolName: string, args: Record<string, unknown>): boolean => {
  if (MCP_WRITE_TOOLS.has(toolName)) return true
  if (toolName === 'textbook' && args.scripts !== undefined) return true
  if (args.write === true || args.apply === true) return true
  return false
}

export const sanitizeAndSandboxMcpTool = (opts: {
  readonly toolName: string
  readonly rawArgs: Record<string, unknown>
  readonly role: string
  readonly isWrite?: boolean
  readonly user?: RuntimeUser | null
  readonly authenticated?: boolean
  readonly teamId?: string | null
  readonly context?: Record<string, unknown> | null
  readonly trustedAuth?: TeamFactorAuthInput
}) => {
  const clockCheck = resolveAuthoritativeClock({ clientInput: opts.rawArgs })
  const cleanArgs = { ...opts.rawArgs }
  delete cleanArgs.nowMs
  delete cleanArgs.nowSeconds
  delete cleanArgs.issuedAt
  delete cleanArgs.expiresAt
  delete cleanArgs.__qpuAuth
  const writeTool = opts.isWrite ?? isMcpWriteOrScriptTool(opts.toolName, cleanArgs)
  const op: 'read' | 'update' = writeTool ? 'update' : 'read'
  const isReadOnlyStaticAnalysis = !writeTool && MCP_STATIC_ANALYSIS_TOOLS.has(opts.toolName)
  const overrideAttempt = opts.rawArgs.overrideAccess === true || opts.rawArgs.skipProseGate === true
  const sandboxUser = opts.user ?? opts.trustedAuth?.user ?? null
  const sandbox = hardenedSandboxEvaluate(
    {
      agentId: `mcp:${opts.toolName}`,
      operation: op,
      role: opts.role,
      overrideAccess: overrideAttempt,
      path: typeof cleanArgs.path === 'string' ? cleanArgs.path : (typeof cleanArgs.targetPath === 'string' ? cleanArgs.targetPath : undefined),
      command: typeof cleanArgs.command === 'string' ? cleanArgs.command : undefined,
      payload: cleanArgs,
      urls: Array.isArray(cleanArgs.urls) ? cleanArgs.urls.map(String) : undefined,
      user: sandboxUser,
      authenticated: opts.authenticated ?? opts.trustedAuth?.authenticated ?? Boolean(sandboxUser?.id),
      teamId: opts.teamId ?? opts.trustedAuth?.requestedTeamId ?? sandboxUser?.teamId ?? null,
      context: opts.context ?? opts.trustedAuth?.context ?? null,
      trustedNowMs: clockCheck.nowMs,
    },
    isReadOnlyStaticAnalysis
      ? { maxPayloadBytes: MCP_STATIC_ANALYSIS_MAX_BYTES, readOnlyStaticAnalysis: true }
      : !writeTool && MCP_DIGEST_TOOLS.has(opts.toolName) ? { maxPayloadBytes: MCP_STATIC_ANALYSIS_MAX_BYTES } : {},
  )
  return { cleanArgs, clockCheck, writeTool, op, overrideAttempt, sandbox }
}

export const mcpGateDeniedJson = (gate: { readonly errorCode?: number; readonly reason?: string }, rpcId: unknown = null) =>
  JSON.stringify({ jsonrpc: '2.0', id: rpcId, error: { code: gate.errorCode ?? -32603, message: gate.reason ?? 'mcp_access_denied' } })

export const mcpGateDeniedResponse = (gate: { readonly status: number; readonly errorCode?: number; readonly reason?: string }, rpcId: unknown = null, extraHeaders?: Record<string, string>) =>
  new Response(mcpGateDeniedJson(gate, rpcId), {
    status: gate.status,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'no-store, private',
      vary: 'Authorization, Cookie',
      ...(extraHeaders ?? {}),
    },
  })

export const gateMcpRpcRequest = async (opts: {
  readonly rpc: unknown
  readonly request: Request
  readonly grantedEnv: Env
  readonly host: string
  readonly trustedAuth?: TeamFactorAuthInput
}): Promise<{
  readonly allowed: boolean
  readonly status: number
  readonly sanitizedRpc: unknown
  readonly reason?: string
  readonly errorCode?: number
}> => {
  const { rpc, request, grantedEnv } = opts
  const grant = grantedEnv.QPU_ENTITLEMENT_GRANT as {
    grantId?: string
    fullAccess?: boolean
    tier?: string
    tenant?: string
    teamId?: string
    teams?: TeamMembershipRecord[]
    teamRole?: string
    accountType?: string
  } | undefined
  const claimedRole = request.headers.get('x-qpu-role')?.trim().toLowerCase() ?? null
  const grantTier = String(grant?.tier ?? '').toLowerCase()
  const verifiedGrantRole = grant
    ? (grant.fullAccess === true || grantTier === 'enterprise' || grantTier === 'admin' ? 'admin' : 'contributor')
    : 'guest-reader'
  const grantUser: RuntimeUser | null = opts.trustedAuth?.user ?? (grant
    ? {
        id: grant.grantId ?? 'entitled-holder',
        role: verifiedGrantRole,
        collection: 'users',
        ...(grant.tenant ? { tenant: grant.tenant } : {}),
        ...(grant.teamId ? { teamId: grant.teamId } : {}),
        ...(Array.isArray(grant.teams) ? { teams: grant.teams } : {}),
        ...(grant.teamRole ? { teamRole: grant.teamRole } : {}),
        ...(grant.accountType ? { accountType: grant.accountType } : {}),
      }
    : null)
  const authenticated = Boolean(opts.trustedAuth?.authenticated ?? grantUser)
  const role = grantUser
    ? resolveFailClosedRole({
        userRole: grantUser.role,
        user: grantUser,
      })
    : resolveFailClosedRole({ user: null })
  const forgedRole = authenticated
    ? Boolean(claimedRole && roleRank(claimedRole) > roleRank(role))
    : Boolean(claimedRole && claimedRole !== 'guest-reader' && claimedRole !== 'reader')
  if (forgedRole) {
    return { allowed: false, status: 403, sanitizedRpc: rpc, reason: 'forged_role_refused' }
  }
  if (!rpc || typeof rpc !== 'object' || Array.isArray(rpc)) {
    return { allowed: true, status: 200, sanitizedRpc: rpc }
  }
  const obj = rpc as Record<string, unknown>
  if (obj.method !== 'tools/call') {
    return { allowed: true, status: 200, sanitizedRpc: rpc }
  }
  const params = (obj.params && typeof obj.params === 'object' ? obj.params : {}) as Record<string, unknown>
  const toolName = String(params.name ?? '')
  const rawArgs = (params.arguments && typeof params.arguments === 'object' ? params.arguments : {}) as Record<string, unknown>
  const { cleanArgs, clockCheck, op, overrideAttempt, sandbox } = sanitizeAndSandboxMcpTool({
    toolName,
    rawArgs,
    role,
    user: grantUser,
    authenticated,
    teamId: (typeof params.teamId === 'string' ? params.teamId : grantUser?.teamId) ?? null,
    context: opts.trustedAuth?.context ?? { rbacRole: role },
    trustedAuth: opts.trustedAuth,
  })
  const reqCtx = createRuntimePayloadRequest({
    user: grantUser,
    context: { rbacRole: role },
    operation: op,
    pathname: '/api/mcp',
    headers: Object.fromEntries(request.headers.entries()),
  })
  const effectiveAuth: TeamFactorAuthInput = opts.trustedAuth ?? {
    user: grantUser,
    req: reqCtx,
    role,
    authenticated,
    overrideAccess: overrideAttempt,
    requestedTeamId: typeof params.teamId === 'string' ? params.teamId : undefined,
    tool: toolName,
    args: cleanArgs,
  }
  if (targetsProtectedTestIntegerToolCall(toolName, cleanArgs)) {
    const teamAuth = authorizeTeamTestIntegerFactoring({
      ...effectiveAuth,
      req: reqCtx,
      overrideAccess: overrideAttempt,
      requestedTeamId: typeof params.teamId === 'string' ? params.teamId : effectiveAuth.requestedTeamId,
      tool: toolName,
      args: cleanArgs,
    })
    if (!teamAuth.allowed) {
      return {
        allowed: false,
        status: 403,
        sanitizedRpc: rpc,
        reason: 'team-required-for-test-integer',
        errorCode: -32003,
      }
    }
  }
  const colCfg = buildQpuCollectionConfigs().find((c) => c.slug === 'computations')
  const accessFn = op === 'read' ? colCfg?.access?.read : colCfg?.access?.update
  const access = await executePayloadAccess({
    access: accessFn,
    req: reqCtx,
    slug: 'computations',
    disableErrors: true,
  })
  if (overrideAttempt || !sandbox.allowed || access === false) {
    return {
      allowed: false,
      status: 403,
      sanitizedRpc: rpc,
      reason: clockCheck.rejectedClientClockOverrides.length ? 'mcp_access_or_sandbox_denied' : 'mcp_access_denied',
    }
  }
  return {
    allowed: true,
    status: 200,
    sanitizedRpc: {
      ...obj,
      params: {
        ...params,
        arguments: cleanArgs,
      },
    },
  }
}

export const resolveGrant = (request: Request, env: Env, reqUrl: URL) => {
  const authHeader = request.headers.get('authorization')
  const bearerTok = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : null
  const rawCert = request.headers.get('x-qpu-certificate') ?? (bearerTok?.startsWith('qpu_cert_') || bearerTok?.includes('BEGIN QPU LICENCE CERTIFICATE') ? bearerTok : null)
  const rawEnt = request.headers.get('x-qpu-entitlement') ?? (bearerTok?.startsWith('qpu_ent_') ? bearerTok : null)
  const verifiedCert = rawCert ? verifyOfflineLicenceCertificate(rawCert, env, reqUrl.hostname) : null
  const verifiedEnt = !verifiedCert?.valid && rawEnt ? verifyProductEntitlement(rawEnt, env, reqUrl.hostname) : null
  const verified = verifiedCert?.valid ? verifiedCert : verifiedEnt?.valid ? verifiedEnt : null
  const verifiedMode = verifiedCert?.valid ? 'offline-ml-dsa-87' : verifiedEnt?.valid ? 'hmac-sha256' : null

  const adminTok = typeof env.QPU_ADMIN_TOKEN === 'string' ? env.QPU_ADMIN_TOKEN : ''
  const adminMatch = !verified?.valid && Boolean(adminTok && bearerTok && constantTimeEqual(bearerTok, adminTok))
  const adminActor = typeof env.QPU_ADMIN_ACTOR === 'string' && env.QPU_ADMIN_ACTOR.trim() ? env.QPU_ADMIN_ACTOR.trim() : 'env-admin'
  const adminTeamId = typeof env.QPU_ADMIN_TEAM_ID === 'string' && env.QPU_ADMIN_TEAM_ID.trim() ? env.QPU_ADMIN_TEAM_ID.trim() : undefined
  const adminTeamRole = typeof env.QPU_ADMIN_TEAM_ROLE === 'string' && env.QPU_ADMIN_TEAM_ROLE.trim() ? env.QPU_ADMIN_TEAM_ROLE.trim() : undefined
  const adminAccountType = typeof env.QPU_ADMIN_ACCOUNT_TYPE === 'string' && env.QPU_ADMIN_ACCOUNT_TYPE.trim() ? env.QPU_ADMIN_ACCOUNT_TYPE.trim() : undefined
  const adminTeams = Array.isArray(env.QPU_ADMIN_TEAMS)
    ? (env.QPU_ADMIN_TEAMS as TeamMembershipRecord[])
    : typeof env.QPU_ADMIN_TEAMS === 'string' && env.QPU_ADMIN_TEAMS.trim()
      ? (() => { try { const p = JSON.parse(env.QPU_ADMIN_TEAMS as string); return Array.isArray(p) ? p as TeamMembershipRecord[] : undefined } catch { return (env.QPU_ADMIN_TEAMS as string).split(',').map((s) => s.trim()).filter(Boolean) } })()
      : undefined

  let grantUser: RuntimeUser | null = null
  let trustedAuth: TeamFactorAuthInput = DEFAULT_FAIL_CLOSED_AUTH
  let grantedEnv: Env = reqUrl.hostname in TENANTS ? { ...env, QPU_X402_RECIPIENT: '' } : env
  let entHeaders: Record<string, string> | null = null

  if (verified?.valid && verified.grant) {
    const grantAny = verified.grant as {
      grantId: string
      fullAccess?: boolean
      tier?: string
      tenant?: string
      expiresAt?: number
      teamId?: string
      teams?: TeamMembershipRecord[]
      teamRole?: string
      accountType?: string
    }
    const grantTier = String(grantAny.tier ?? '').toLowerCase()
    const grantRole = verified.fullAccess === true || grantTier === 'enterprise' || grantTier === 'admin' ? 'admin' : 'contributor'
    grantUser = {
      id: grantAny.grantId ?? 'entitled-holder',
      role: grantRole,
      collection: 'users',
      ...(grantAny.tenant ? { tenant: grantAny.tenant } : {}),
      ...(grantAny.teamId ? { teamId: grantAny.teamId } : {}),
      ...(Array.isArray(grantAny.teams) ? { teams: grantAny.teams } : {}),
      ...(grantAny.teamRole ? { teamRole: grantAny.teamRole } : {}),
      ...(grantAny.accountType ? { accountType: grantAny.accountType } : {}),
    }
    trustedAuth = {
      user: grantUser,
      role: grantRole,
      authenticated: true,
      context: { rbacRole: grantRole, ...(grantAny.tenant ? { tenant: grantAny.tenant } : {}) },
    }
    if (verified.x402Exempt) {
      grantedEnv = { ...env, QPU_X402_RECIPIENT: '', QPU_ENTITLEMENT_GRANT: verified.grant }
    }
    const expiresAtUnix = grantAny.expiresAt
    entHeaders = {
      'x-qpu-entitlement-grant': grantAny.grantId,
      'x-qpu-entitlement-access': verified.fullAccess ? 'full' : 'algebra',
      ...(verifiedMode ? { 'x-qpu-entitlement-mode': verifiedMode } : {}),
      ...(typeof expiresAtUnix === 'number' ? { 'x-qpu-cert-expires': stamp(expiresAtUnix * 1000) } : {}),
    }
  } else if (adminMatch) {
    grantUser = {
      id: adminActor,
      role: 'admin',
      collection: 'users',
      ...(adminTeamId ? { teamId: adminTeamId } : {}),
      ...(adminTeams ? { teams: adminTeams as unknown as TeamMembershipRecord[] } : {}),
      ...(adminTeamRole ? { teamRole: adminTeamRole } : {}),
      ...(adminAccountType ? { accountType: adminAccountType } : {}),
    }
    trustedAuth = {
      user: grantUser,
      role: 'admin',
      authenticated: true,
      context: { rbacRole: 'admin' },
    }
    grantedEnv = {
      ...env,
      QPU_X402_RECIPIENT: '',
      QPU_ENTITLEMENT_GRANT: {
        grantId: adminActor,
        fullAccess: true,
        tier: 'admin',
        ...(adminTeamId ? { teamId: adminTeamId } : {}),
        ...(adminTeams ? { teams: adminTeams } : {}),
        ...(adminTeamRole ? { teamRole: adminTeamRole } : {}),
        ...(adminAccountType ? { accountType: adminAccountType } : {}),
      },
    }
    entHeaders = {
      'x-qpu-entitlement-grant': adminActor,
      'x-qpu-entitlement-access': 'full',
      'x-qpu-entitlement-mode': 'admin-token',
    }
  }

  return { grantedEnv, entHeaders, trustedAuth, grantUser }
}

const serveMcpSingle = async (
  request: Request,
  env: Env,
  reqUrl: URL,
  grantedEnv: Env,
  entHeaders: Record<string, string> | null,
  plain: boolean,
  ctx?: McpCtx,
  trustedAuth?: TeamFactorAuthInput,
): Promise<Response> => {
  const handler = mcpHandlerFor(reqUrl.pathname, grantedEnv, trustedAuth)
  const headers = new Headers(request.headers); if (plain) headers.set('accept', 'application/json, text/event-stream')
  const execCtx = {
    waitUntil: (p: Promise<unknown>) => ctx?.waitUntil?.(p),
    passThroughOnException: () => ctx?.passThroughOnException?.(),
    props: ctx?.props ?? {},
  } as unknown as Parameters<typeof handler>[2]
  const response = await handler(plain ? new Request(request, { headers }) : request, env, execCtx)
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

/** The MCP endpoint at every path of MCP_PATHS: Streamable HTTP through the Agents SDK, with parallel JSON-RPC batching and ETag 304 involution. */
export const serveMcp = async (request: Request, env: Env = (globalThis as { process?: { env?: Env } }).process?.env ?? {}, ctx?: McpCtx): Promise<Response> => {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'access-control-allow-origin': '*',
        'access-control-allow-methods': 'GET, POST, DELETE, OPTIONS',
        'access-control-allow-headers': MCP_ALLOW_HEADERS,
        'access-control-expose-headers': MCP_EXPOSE_HEADERS,
      },
    })
  }
  x402Of(env) // a tenant whose wallet is not an address is refused before anything is served
  const reqUrl = new URL(request.url)
  const { grantedEnv, entHeaders, trustedAuth } = resolveGrant(request, env, reqUrl)
  // a client that accepts JSON alone is answered JSON: the transport underneath insists on an event stream beside it, so the stream is asked for here
  // and its one message handed back as the plain JSON-RPC answer
  const plain = request.method === 'POST' && !(request.headers.get('accept') ?? '').includes('text/event-stream')
  if (request.method !== 'POST') {
    const t0 = tick()
    const goalRef = goalDiscoveryFor({ step: 'mcp', origin: reqUrl.origin })
    const res = await serveMcpSingle(request, env, reqUrl, grantedEnv, entHeaders, false, ctx, trustedAuth)
    const hdrs = new Headers(res.headers)
    hdrs.set('server-timing', `qpu;dur=${(tick() - t0).toFixed(2)}`)
    hdrs.set('access-control-allow-headers', MCP_ALLOW_HEADERS)
    hdrs.set('access-control-expose-headers', MCP_EXPOSE_HEADERS)
    hdrs.set('link', goalRef.linkHeader)
    hdrs.set('x-qpu-goal', goalRef.path)
    hdrs.set('x-qpu-swarm', goalRef.swarm.rest)
    return new Response(res.body, { status: res.status, headers: hdrs })
  }

  const rawText = await request.text()
  const parsed = parseJsonSafe(rawText)

  if (Array.isArray(parsed)) {
    if (parsed.length === 0) {
      return Response.json(
        { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'invalid_batch' } },
        { status: 400, headers: { 'access-control-allow-headers': MCP_ALLOW_HEADERS, 'access-control-expose-headers': MCP_EXPOSE_HEADERS } },
      )
    }
    const batchStart = tick()
    const baseHeaders = new Headers(request.headers)
    baseHeaders.set('content-type', 'application/json')
    baseHeaders.set('accept', 'application/json, text/event-stream')
    baseHeaders.delete('content-length')
    const settled = await Promise.all(parsed.map(async (item) => {
      const t0 = tick()
      const gate = await gateMcpRpcRequest({ rpc: item, request, grantedEnv, host: reqUrl.hostname, trustedAuth })
      if (!gate.allowed) {
        const rpcId = (item && typeof item === 'object' ? (item as { id?: unknown }).id ?? null : null)
        return {
          status: gate.status,
          text: mcpGateDeniedJson(gate, rpcId),
          ms: tick() - t0,
        }
      }
      const subReq = new Request(request.url, { method: 'POST', headers: baseHeaders, body: JSON.stringify(gate.sanitizedRpc) })
      const subRes = await serveMcpSingle(subReq, env, reqUrl, grantedEnv, entHeaders, true, ctx, trustedAuth)
      const ms = tick() - t0
      const text = subRes.status === 202 ? '' : await subRes.text()
      return { status: subRes.status, text, ms }
    }))
    const wallMs = Math.max(0.01, tick() - batchStart)
    const sumMs = settled.reduce((s, r) => s + r.ms, 0)
    const speedup = `${(sumMs / wallMs).toFixed(2)}x`
    const goalRef = goalDiscoveryFor({ step: 'mcp-batch', origin: reqUrl.origin })
    const tokenCalls = parsed.filter((item) => item && typeof item === 'object' && (item as { method?: unknown }).method === 'tools/call').length
    const hdrs = new Headers({
      'server-timing': `qpu;dur=${wallMs.toFixed(2)}, sum;dur=${sumMs.toFixed(2)}`,
      'x-qpu-batch-size': String(parsed.length),
      'x-qpu-speedup': speedup,
      'x-qpu-wallet-tokens': String(tokenCalls),
      'x-qpu-wallet-coins': (tokenCalls / TOKENS_PER_COIN).toFixed(6),
      link: goalRef.linkHeader,
      'x-qpu-goal': goalRef.path,
      'x-qpu-swarm': goalRef.swarm.rest,
      'access-control-allow-headers': MCP_ALLOW_HEADERS,
      'access-control-expose-headers': MCP_EXPOSE_HEADERS,
    })
    if (entHeaders) for (const [k, v] of Object.entries(entHeaders)) hdrs.set(k, v)
    const nonEmpty = settled.filter((r) => r.status !== 202 && r.text.length > 0)
    if (nonEmpty.length === 0) return new Response(null, { status: 202, headers: hdrs })
    const jsonBody = `[${nonEmpty.map((r) => r.text).join(',')}]`
    hdrs.set('content-type', 'application/json')
    const hasProtectedBatch = isProtectedTestIntegerMcpRpc(parsed)
    hdrs.set('cache-control', hasProtectedBatch ? 'no-store, private' : 'no-cache')
    if (hasProtectedBatch) hdrs.set('vary', 'Authorization, Cookie')
    if (!hasProtectedBatch && isCacheableMcpRpc(parsed) && settled.every((r) => r.status === 200) && !jsonBody.includes('"x402/error"')) {
      const parsedBatch = parseJsonSafe(jsonBody)
      const etag = etagOfMcpBody(jsonBody, parsedBatch)
      hdrs.set('etag', etag)
      if (etagMatches(request.headers.get('if-none-match'), etag)) {
        hdrs.set('x-qpu-involution', '304')
        return new Response(null, { status: 304, headers: hdrs })
      }
    }
    return new Response(jsonBody, { status: 200, headers: hdrs })
  }

  const gate = parsed !== undefined
    ? await gateMcpRpcRequest({ rpc: parsed, request, grantedEnv, host: reqUrl.hostname, trustedAuth })
    : { allowed: true, status: 200, sanitizedRpc: parsed }
  if (!gate.allowed) {
    const rpcId = (parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as { id?: unknown }).id ?? null : null)
    return mcpGateDeniedResponse(gate, rpcId, {
      'access-control-allow-headers': MCP_ALLOW_HEADERS,
      'access-control-expose-headers': MCP_EXPOSE_HEADERS,
    })
  }
  const t0 = tick()
  const rpcName = parsed && typeof parsed === 'object' && !Array.isArray(parsed) && (parsed as { method?: unknown }).method === 'tools/call'
    ? String(((parsed as { params?: { name?: unknown } }).params?.name) ?? 'mcp')
    : 'mcp'
  const goalRef = goalDiscoveryFor({ step: rpcName, tool: rpcName, origin: reqUrl.origin })
  const sanitizedBody = parsed !== undefined ? JSON.stringify(gate.sanitizedRpc) : rawText
  const singleReq = new Request(request.url, { method: 'POST', headers: request.headers, body: sanitizedBody })
  const response = await serveMcpSingle(singleReq, env, reqUrl, grantedEnv, entHeaders, plain, ctx, trustedAuth)
  const durMs = Math.max(0.01, tick() - t0)
  const hdrs = new Headers(response.headers)
  const singleTokens = parsed && typeof parsed === 'object' && !Array.isArray(parsed) && (parsed as { method?: unknown }).method === 'tools/call' ? 1 : 0
  const hasProtectedSingle = parsed !== undefined && isProtectedTestIntegerMcpRpc(parsed)
  hdrs.set('server-timing', `qpu;dur=${durMs.toFixed(2)}`)
  hdrs.set('access-control-allow-headers', MCP_ALLOW_HEADERS)
  hdrs.set('access-control-expose-headers', MCP_EXPOSE_HEADERS)
  hdrs.set('x-qpu-wallet-tokens', String(singleTokens))
  hdrs.set('x-qpu-wallet-coins', (singleTokens / TOKENS_PER_COIN).toFixed(6))
  hdrs.set('link', goalRef.linkHeader)
  hdrs.set('x-qpu-goal', goalRef.path)
  hdrs.set('x-qpu-swarm', goalRef.swarm.rest)
  if (hasProtectedSingle) {
    hdrs.set('cache-control', 'no-store, private')
    hdrs.set('vary', 'Authorization, Cookie')
  }
  if (response.status !== 200 || !(hdrs.get('content-type') ?? '').includes('application/json')) {
    return new Response(response.body, { status: response.status, headers: hdrs })
  }
  const bodyText = await response.text()
  const parsedReply = parseJsonSafe(bodyText)
  if (!hasProtectedSingle && parsed !== undefined && isCacheableMcpRpc(parsed) && !bodyText.includes('"x402/error"')) {
    const etag = etagOfMcpBody(bodyText, parsedReply)
    hdrs.set('etag', etag)
    if (etagMatches(request.headers.get('if-none-match'), etag)) {
      hdrs.set('x-qpu-involution', '304')
      return new Response(null, { status: 304, headers: hdrs })
    }
  }
  return new Response(bodyText, { status: 200, headers: hdrs })
}
