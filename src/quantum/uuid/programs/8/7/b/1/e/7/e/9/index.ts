// The qpu Worker: the receipts streaming at /api/receipts through serveReceipts, MCP at /, /mcp or /api/mcp through serveMcp, harmonized Payload/VitePress/Google/Pipeline SDK at /api/* through serveSdk, autonomous scheduled edge self-audit, VitePress static assets, and the mail of its address through deliverMail: Email Routing hands it here and it is posted to the room the recipient names. Every answer leaves with the headers of Config.securityHeaders.
import { SECURITY_HEADERS } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { BACKEND_HOST, BACKEND_ORIGIN, FRONTEND_ORIGIN, GITHUB_FORENSICS_FALLBACK } from '../../../../../../../../4/a/1/6/6/9/b/c/index.ts'
import type { CloudflareWorkerEnv } from '../../../../../../../../sdk/schema/index.ts'
import type { MailboxNamespace } from '../../../../../../../../1/6/e/c/4/7/3/b/index.ts'
import type { ProverNamespace } from '../../../../../../../../6/a/b/e/3/a/d/f/index.ts'
export { Mailbox } from '../../../../../../../../6/1/8/6/1/c/e/2/index.ts'
export { Prover } from '../../../../../../../../3/6/6/e/b/a/3/b/index.ts'

type Env = CloudflareWorkerEnv<MailboxNamespace, ProverNamespace>

const MCP_PATHS = ['/', '/mcp', '/api/mcp']

let mcpMod: Promise<typeof import('../../../../../../../../7/6/a/e/5/0/3/9/index.ts')> | undefined
const loadMcp = () => (mcpMod ??= import('../../../../../../../../7/6/a/e/5/0/3/9/index.ts'))
let sdkMod: Promise<typeof import('../../../../../../../../sdk/index.ts')> | undefined
const loadSdk = () => (sdkMod ??= import('../../../../../../../../sdk/index.ts'))
let mailMod: Promise<typeof import('../../../../../../../../1/6/e/c/4/7/3/b/index.ts')> | undefined
const loadMail = () => (mailMod ??= import('../../../../../../../../1/6/e/c/4/7/3/b/index.ts'))
let qecMod: Promise<typeof import('../../../../../../../../5/b/3/0/7/9/e/2/index.ts')> | undefined
const loadQec = () => (qecMod ??= import('../../../../../../../../5/b/3/0/7/9/e/2/index.ts'))
let aiMod: Promise<typeof import('../../../../../../../../3/2/7/5/4/2/0/1/index.ts')> | undefined
const loadAi = () => (aiMod ??= import('../../../../../../../../3/2/7/5/4/2/0/1/index.ts'))
let uuidMod: Promise<typeof import('../../../../../../../../2/7/1/a/7/6/4/9/index.ts')> | undefined
const loadUuid = () => (uuidMod ??= import('../../../../../../../../2/7/1/a/7/6/4/9/index.ts'))
let tenantMod: Promise<typeof import('../../../../../../../../3/a/4/f/9/2/3/c/index.ts')> | undefined
const loadTenants = () => (tenantMod ??= import('../../../../../../../../3/a/4/f/9/2/3/c/index.ts'))
let versionMod: Promise<typeof import('../../../../../../../../c/0/7/0/9/8/4/3/index.ts')> | undefined
const loadVersion = () => (versionMod ??= import('../../../../../../../../c/0/7/0/9/8/4/3/index.ts'))
let receiptMod: Promise<typeof import('../../../../../../../../2/b/c/0/d/1/3/d/index.ts')> | undefined
const loadReceipt = () => (receiptMod ??= import('../../../../../../../../2/b/c/0/d/1/3/d/index.ts'))
let uiMod: Promise<typeof import('../../../../../../../../c/d/6/5/1/d/5/8/index.ts')> | undefined
const loadUi = () => (uiMod ??= import('../../../../../../../../c/d/6/5/1/d/5/8/index.ts'))
let buildFingerprintMemo: string | undefined

// An answer with every header of Config.securityHeaders set on a copy of it, its status, body and other headers kept: Cloudflare applies the
// _headers file the site build writes to the static assets it serves without the Worker, never to an answer the Worker gives, and an answer
// of the assets cannot be changed in place. A protocol switch (101) is handed back as it is.
const secured = (response: Response): Response => {
  if (response.status === 101) return response
  const answer = new Response(response.body, response)
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) answer.headers.set(name, value)
  answer.headers.set('x-qpu-role', 'backend')
  answer.headers.set('x-qpu-backend-origin', BACKEND_ORIGIN)
  answer.headers.set('x-qpu-frontend-origin', FRONTEND_ORIGIN)
  answer.headers.set('x-qpu-backend-fallback', GITHUB_FORENSICS_FALLBACK.rawOrigin)
  if (!answer.headers.has('x-qpu-shadcn-gate')) answer.headers.set('x-qpu-shadcn-gate', 'strict')
  if (!answer.headers.has('x-qpu-gh-cf')) answer.headers.set('x-qpu-gh-cf', 'synced')
  if (!answer.headers.has('x-qpu-entropy-bill')) answer.headers.set('x-qpu-entropy-bill', 'metered')
  if (!answer.headers.has('x-qpu-sanity-mcp')) answer.headers.set('x-qpu-sanity-mcp', 'agent-confirm')
  if (!answer.headers.has('x-qpu-context-compact')) answer.headers.set('x-qpu-context-compact', 'zero-token')
  if (!answer.headers.has('x-qpu-extra-tokens')) answer.headers.set('x-qpu-extra-tokens', '0')
  if (!answer.headers.has('x-qpu-surrounding-superpositions')) answer.headers.set('x-qpu-surrounding-superpositions', '14')
  if (!answer.headers.has('x-qpu-site-automation')) answer.headers.set('x-qpu-site-automation', 'zero-manual-internal-ids')
  if (!answer.headers.has('x-qpu-internal-links')) answer.headers.set('x-qpu-internal-links', 'id-bound')
  return answer
}

const withQecHeaders = (response: Response, qec: { outcome: string; bits: string; mode?: string; fallback?: { mode: string } }): Response => {
  if (response.status === 101) return response
  const answer = new Response(response.body, response)
  answer.headers.set('x-qpu-qec-outcome', qec.outcome)
  answer.headers.set('x-qpu-qec-syndrome', qec.bits)
  answer.headers.set('x-qpu-qec-mode', qec.fallback?.mode ?? qec.mode ?? 'correction')
  return answer
}

const hasAuthMaterial = (request: Request): boolean =>
  Boolean(request.headers.get('authorization') || request.headers.get('cookie') || request.headers.get('x-qpu-certificate') || request.headers.get('x-qpu-entitlement'))

const NON_CACHEABLE_API_PREFIXES = [
  '/api/receipts',
  '/api/mcp',
  '/api/computations',
  '/api/graphql',
  '/api/stripe/entitlement',
  '/api/stripe/certificate',
  '/api/redirects/share',
  '/api/torus/navigate',
  '/api/admin',
  '/api/codemod',
  '/api/wallets',
  '/api/enterprise',
  '/api/search',
] as const

const isEdgeCacheableGet = (request: Request, path: string): boolean => {
  if (request.method !== 'GET' || hasAuthMaterial(request)) return false
  if (path === '/api/feed') return true
  if (!path.startsWith('/api/')) return false
  if (NON_CACHEABLE_API_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))) return false
  if (path === '/api/globals/catalog') {
    const u = new URL(request.url)
    const view = u.searchParams.get('view')
    if (view === 'admin' || view === 'psg-compliance' || view === 'qos' || view === 'sla-audit' || view === 'agency-reports' || view === 'agency-teams' || view === 'agency-partnerships' || view === 'auto-answer' || view === 'law-enforcement' || view === 'global-cooperation-grants' || view === 'web-attack-sanity' || view === 'truth-walk' || view === 'quantum-self-governance' || view === 'os-management' || view === 'cad-benchmarks' || view === 'legal-protection' || view === 'seo-external-coverage' || view === 'movie-coin-coil' || view === 'goal-priority' || view === 'realtime-og' || view === 'split-architecture' || view === 'zenodo-claims' || view === 'forensics-entropy' || view === 'forensics-witnesses' || view === 'unreal-cad' || view === 'cloudflare-stress' || view === 'nist-term-stress' || view === 'nist-criminology' || view === 'telecom-bank-cnsa' || view === 'animation-stress' || view === 'blockchain-raid' || view === 'client-perspective' || view === 'glagolitic-streams' || view === 'court-closing' || view === 'human-design-10d' || view === "api-raid" || view === "ai-bill-estimate" || view === "security-stamp" || view === "object-presentation" || view === "color-violations" || view === "movie-raid-cert" || view === "movie-pixel-scan" || view === "prose-verify" || view === "a432-price-cert" || view === "og-1000b-seo" || view === "nis2-directive" || view === "hardware-polygraph" || view === "psg-proof-mirror" || view === "site-builder-product" || view === "nist-iaao-academic" || view === "utilities-via-products" || view === "quantum-watch-hardware" || view === "publish-readiness" || view === "wave-leads-bulk" || view === "academy-labs-hardware" || view === "context-collapse" || view === "eurlex-adapter" || view === "payload-blocks-achievements" || view === "human-design-nist" || view === "theorem-rd-seo-culture" || view === "grpc-transport" || view === "trinities-per-type" || view === "policy-badge-partner-report" || view === 'coordinated-release-sync' || view === 'agency-report-complete' || view === 'energy-benchmark' || view === 'terminal-gaps' || view === 'bit-plasma' || view === 'strict-shadcn-realtime' || view === 'nested-answers' || view === 'seo-slug-meaning' || view === 'gh-cloudflare' || view === 'utility-entropy-bill' || view === 'frontend-sanity' || view === 'context-compact' || view === 'site-automation' || view === 'next' || view === 'challenge-checkout' || (view === 'og' && u.searchParams.get('realtime') === 'true')) return false
  }
  return true
}

const CACHE_HEADER = ['public', 'max-age=300', 'stale-while-revalidate=3600'].join(', ')
const NEGATIVE_CACHE_HEADER = ['public', 'max-age=60'].join(', ')
const FAVICON_CACHE_HEADER = ['public', 'max-age=86400', 'immutable'].join(', ')

const edgeCacheStore = (): Cache | undefined =>
  typeof caches !== 'undefined' ? (caches as CacheStorage & { default?: Cache }).default : undefined

const withEdgeCache = async (request: Request, path: string, ctx: ExecutionContext | undefined, produce: () => Promise<Response> | Response): Promise<Response> => {
  if (!isEdgeCacheableGet(request, path)) return secured(await produce())
  const cache = edgeCacheStore()
  const cacheKey = new Request(request.url, { method: 'GET' })
  let cacheDegraded = false
  if (cache) {
    try {
      const hit = await cache.match(cacheKey)
      if (hit) {
        const cached = secured(hit)
        cached.headers.set('x-qpu-edge-cache', 'HIT')
        return cached
      }
    } catch {
      cacheDegraded = true
    }
  }
  const res = secured(await produce())
  if (cacheDegraded) {
    return withQecHeaders(res, { outcome: 'corrected', bits: '010', mode: 'correction' })
  }
  const cacheableStatus = res.status === 200 || res.status === 404
  if (cacheableStatus && !/no-store|private/i.test(res.headers.get('cache-control') ?? '')) {
    if (res.status === 404 || !res.headers.has('cache-control')) res.headers.set('cache-control', res.status === 404 ? NEGATIVE_CACHE_HEADER : CACHE_HEADER)
    res.headers.set('x-qpu-edge-cache', 'MISS')
    if (cache) {
      try {
        ctx?.waitUntil(cache.put(cacheKey, res.clone()))
      } catch {
        return withQecHeaders(res, { outcome: 'corrected', bits: '010', mode: 'correction' })
      }
    }
  }
  return res
}

const normalizeRpcForCache = (body: unknown): { normalized: unknown; ids: unknown; isBatch: boolean } => {
  if (Array.isArray(body)) {
    return {
      isBatch: true,
      ids: body.map((item) => (item && typeof item === 'object' ? (item as { id?: unknown }).id ?? null : null)),
      normalized: body.map((item) => (item && typeof item === 'object' ? { ...(item as Record<string, unknown>), id: 0 } : item)),
    }
  }
  const obj = body && typeof body === 'object' ? (body as Record<string, unknown>) : {}
  return { isBatch: false, ids: obj.id ?? null, normalized: { ...obj, id: 0 } }
}

const restoreRpcIds = (text: string, ids: unknown, isBatch: boolean): string => {
  try {
    const parsed = JSON.parse(text) as unknown
    if (isBatch && Array.isArray(parsed) && Array.isArray(ids)) {
      return JSON.stringify(parsed.map((item, idx) => (item && typeof item === 'object' ? { ...(item as Record<string, unknown>), id: ids[idx] ?? null } : item)))
    }
    if (!isBatch && parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return JSON.stringify({ ...(parsed as Record<string, unknown>), id: ids ?? null })
    }
  } catch {
    return text
  }
  return text
}

const handleMcpEdge = async (request: Request, env: Env, ctx?: ExecutionContext): Promise<Response> => {
  const mcp = await loadMcp()
  const accept = request.headers.get('accept') ?? ''
  if (request.method !== 'POST' || hasAuthMaterial(request) || accept.includes('text/event-stream')) {
    return secured(await mcp.serveMcp(request, env, ctx))
  }
  const rawText = await request.text()
  const forwardReq = new Request(request.url, { method: 'POST', headers: request.headers, body: rawText })
  const parsed = mcp.parseJsonSafe(rawText)
  const isProtectedRpc = parsed !== undefined && mcp.isProtectedTestIntegerMcpRpc(parsed)
  if (parsed === undefined || isProtectedRpc || !mcp.isCacheableMcpRpc(parsed)) {
    const res = secured(await mcp.serveMcp(forwardReq, env, ctx))
    if (isProtectedRpc) {
      res.headers.set('cache-control', 'no-store, private')
      res.headers.set('vary', 'Authorization, Cookie')
    }
    return res
  }
  const reqUrl = new URL(request.url)
  const [{ TENANTS }, { canonicalText, uuid }, { VERSION }, { RECEIPT }, { ui }] = await Promise.all([loadTenants(), loadUuid(), loadVersion(), loadReceipt(), loadUi()])
  const isFreeTenant = reqUrl.hostname in TENANTS || !env.QPU_X402_RECIPIENT
  if (!isFreeTenant) {
    return secured(await mcp.serveMcp(forwardReq, env, ctx))
  }
  const buildFingerprint = (buildFingerprintMemo ??= uuid(`${VERSION}:${RECEIPT.uuid}:${ui('repository').html}`))
  const { normalized, ids, isBatch } = normalizeRpcForCache(parsed)
  const cacheKey = new Request(`${reqUrl.origin}/__mcp_cache/${uuid(canonicalText({ v: VERSION, b: buildFingerprint, host: reqUrl.hostname, rpc: normalized }))}`, { method: 'GET' })
  const cache = edgeCacheStore()
  let cacheDegraded = false
  if (cache) {
    try {
      const hit = await cache.match(cacheKey)
      if (hit) {
        const hitEtag = hit.headers.get('etag')
        if (hitEtag && mcp.etagMatches(request.headers.get('if-none-match'), hitEtag)) {
          const hdrs = new Headers(hit.headers)
          hdrs.set('cache-control', 'no-cache')
          hdrs.set('x-qpu-edge-cache', 'HIT')
          hdrs.set('x-qpu-involution', '304')
          hdrs.delete('content-length')
          return secured(new Response(null, { status: 304, headers: hdrs }))
        }
        const restored = restoreRpcIds(await hit.text(), ids, isBatch)
        const hdrs = new Headers(hit.headers)
        hdrs.set('content-type', 'application/json')
        hdrs.set('cache-control', 'no-cache')
        hdrs.set('x-qpu-edge-cache', 'HIT')
        hdrs.delete('content-length')
        return secured(new Response(restored, { status: 200, headers: hdrs }))
      }
    } catch {
      cacheDegraded = true
    }
  }
  const res = secured(await mcp.serveMcp(forwardReq, env, ctx))
  if (cacheDegraded) {
    return withQecHeaders(res, { outcome: 'corrected', bits: '010', mode: 'correction' })
  }
  if (res.status === 200 && res.headers.has('etag') && !/no-store|private/i.test(res.headers.get('cache-control') ?? '')) {
    res.headers.set('x-qpu-edge-cache', 'MISS')
    if (cache) {
      try {
        const cacheCopy = new Response(res.clone().body, { status: 200, headers: new Headers(res.headers) })
        cacheCopy.headers.set('cache-control', CACHE_HEADER)
        const putOp = cache.put(cacheKey, cacheCopy)
        if (ctx?.waitUntil) ctx.waitUntil(putOp)
        else await putOp
      } catch {
        return withQecHeaders(res, { outcome: 'corrected', bits: '010', mode: 'correction' })
      }
    }
  }
  return res
}

let kernelMod: Promise<typeof import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts')> | undefined
const loadKernel = () => (kernelMod ??= import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts'))

const HOST_HEADER_RE = /^[a-z0-9.-]+(?::\d{1,5})?$/i
const resolveRequestOrigin = (request: Request, requestUrl: URL): { origin: string; host: string } => {
  const hdrHost = (request.headers.get("host") ?? "").trim()
  if (hdrHost && HOST_HEADER_RE.test(hdrHost)) return { origin: `${requestUrl.protocol}//${hdrHost}`, host: hdrHost }
  return { origin: requestUrl.origin, host: requestUrl.host }
}
const SITEMAP_PATHS = new Set(["/sitemap.xml", "/sitemap-index.xml", "/sitemap-agencies.xml", "/robots.txt"])
const rewriteSitemapForOrigin = (path: string, body: string, origin: string): string => {
  if (path === "/robots.txt") return body.replace(/^(Sitemap:\s*)https?:\/\/[^/\s]+/gmi, `$1${origin}`)
  return body.replace(/(<loc>)https?:\/\/[^/<]+/gi, `$1${origin}`)
}

export default {
  fetch: async (request: Request, env: Env, ctx?: ExecutionContext): Promise<Response> => {
    const requestUrl = new URL(request.url)
    const path = requestUrl.pathname
    try {
      if ((request.method === 'GET' || request.method === 'HEAD') && path === '/favicon.ico') {
        return secured(new Response(null, { status: 301, headers: { location: '/favicon.svg', 'cache-control': FAVICON_CACHE_HEADER } }))
      }
      if ((request.method === 'GET' || request.method === 'HEAD') && path === '/.well-known/mta-sts.txt') {
        const { MTA_STS_POLICY } = await loadMail()
        return secured(new Response(MTA_STS_POLICY, { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } }))
      }
      const accept = request.headers.get('accept') ?? ''
      if (request.method === 'GET' && (path === '/api/receipts' || path === '/api/feed')) {
        return await withEdgeCache(request, path, ctx, async () => (await loadMcp()).serveReceipts(request, env))
      }
      if (request.method === 'OPTIONS' && (path === '/mcp' || path === '/api/mcp')) {
        return secured(new Response(null, {
          status: 204,
          headers: {
            'access-control-allow-origin': '*',
            'access-control-allow-methods': 'GET, POST, OPTIONS',
            'access-control-allow-headers': ['Content-Type', 'Accept', 'Authorization', 'Mcp-Protocol-Version', 'Mcp-Session-Id', 'Last-Event-ID', 'If-None-Match'].join(', '),
            'access-control-max-age': '86400',
          },
        }))
      }
      if (path === '/api/mcp' || (MCP_PATHS.includes(path) && (!['GET', 'HEAD'].includes(request.method) || (accept.includes('text/event-stream') && !accept.includes('text/html'))))) {
        const fallbackClone = request.method === 'POST' ? request.clone() : null
        try {
          return await handleMcpEdge(request, env, ctx)
        } catch (mcpError) {
          if (fallbackClone) {
            try {
              const [{ TENANTS }, mcp] = await Promise.all([loadTenants(), loadMcp()])
              mcp.x402Of(env)
              const reqUrl = new URL(request.url)
              const reqHost = reqUrl.hostname
              if (reqHost in TENANTS || !env.QPU_X402_RECIPIENT) {
                const rawRpc = await fallbackClone.json()
                const { grantedEnv, trustedAuth } = mcp.resolveGrant(request, env, reqUrl)
                const checkOne = async (item: unknown) =>
                  mcp.gateMcpRpcRequest({
                    rpc: item,
                    request,
                    grantedEnv,
                    host: reqHost,
                    trustedAuth,
                  })
                let sanitizedRpc: unknown = rawRpc
                if (Array.isArray(rawRpc)) {
                  const gated = await Promise.all(rawRpc.map((item) => checkOne(item)))
                  const denied = gated.find((g) => !g.allowed)
                  if (denied) {
                    return secured(mcp.mcpGateDeniedResponse(denied, null))
                  }
                  sanitizedRpc = gated.map((g) => g.sanitizedRpc)
                } else {
                  const gate = await checkOne(rawRpc)
                  if (!gate.allowed) {
                    const rpcId = (rawRpc && typeof rawRpc === 'object' ? (rawRpc as { id?: unknown }).id ?? null : null)
                    return secured(mcp.mcpGateDeniedResponse(gate, rpcId))
                  }
                  sanitizedRpc = gate.sanitizedRpc
                }
                const kernelModLoaded = await loadKernel()
                const rpc = sanitizedRpc as Parameters<typeof kernelModLoaded.handle>[0]
                const rawReply = (kernelModLoaded.handle as (m: unknown, decided?: boolean, auth?: typeof trustedAuth) => unknown)(rpc, false, trustedAuth)
                const reply = Array.isArray(rawReply) ? await Promise.all(rawReply) : await rawReply
                const res = secured(withQecHeaders(Response.json(reply, { status: 200 }), { outcome: 'corrected', bits: '100', mode: 'correction' }))
                if (mcp.isProtectedTestIntegerMcpRpc(rawRpc)) {
                  res.headers.set('cache-control', 'no-store, private')
                  res.headers.set('vary', 'Authorization, Cookie')
                }
                return res
              }
            } catch {
              throw mcpError
            }
          }
          throw mcpError
        }
      }
      if (path.startsWith("/qpu.v1.QuantumProcessingService/") || path.startsWith("/grpc.health.v1.Health/") || path.startsWith("/api/grpc/")) {
        const sdk = await loadSdk()
        return secured(await sdk.serveGrpcRequest(request, { origin: new URL(request.url).origin }))
      }
      if (path.startsWith('/api/')) {
        return await withEdgeCache(request, path, ctx, async () => {
          const sdk = await loadSdk()
          if (!sdk.isSdkRequest(request)) return env.ASSETS.fetch(request)
          try {
            return await sdk.serveSdk(request, env)
          } catch (sdkError) {
            if (request.method !== 'GET') throw sdkError
            const qec = await loadQec()
            const res = await qec.qecExecute({
              layer: 'sdk',
              idempotent: true,
              primary: () => sdk.serveSdk(request, env),
              fallbacks: [
                {
                  name: 'stale-edge-cache',
                  run: async () => {
                    if (!isEdgeCacheableGet(request, path)) throw sdkError
                    const cache = edgeCacheStore()
                    const hit = cache ? await cache.match(new Request(request.url, { method: 'GET' })) : undefined
                    if (!hit) throw sdkError
                    return hit
                  },
                },
                { name: 'static-assets', run: () => env.ASSETS.fetch(request) },
                {
                  name: 'github-raw-fallback',
                  run: async () => {
                    const routes = GITHUB_FORENSICS_FALLBACK.routes as Readonly<Record<string, string>>
                    const artifact = routes[path]
                    if (!artifact) throw sdkError
                    const upstream = await fetch(GITHUB_FORENSICS_FALLBACK.rawOrigin + '/' + artifact)
                    if (!upstream.ok) throw sdkError
                    return new Response(upstream.body, {
                      status: 200,
                      headers: {
                        'content-type': 'application/json; charset=utf-8',
                        'access-control-allow-origin': '*',
                        'x-qpu-fallback-source': 'github-raw',
                      },
                    })
                  },
                },
              ],
            })
            if (!res.ok) throw res.error
            return withQecHeaders(res.value, res.qec)
          }
        })
      }
      const prodHandleMatch = request.method === "GET" ? path.match(/^\/products\/([0-9a-f]{8})(?:\.html)?$/i) : null
      if (prodHandleMatch) {
        const sdkH = await loadSdk()
        const entry = sdkH.THEOREM_BY_HANDLE.get(prodHandleMatch[1]!.toLowerCase())
        const targetId = entry ? sdkH.sdkFindById("products", entry.key)?.id : null
        if (targetId) {
          const isBackend = requestUrl.hostname === BACKEND_HOST
          const loc = isBackend ? `${FRONTEND_ORIGIN}/catalog/${targetId}` : `/catalog/${targetId}`
          const hdrs: Record<string, string> = isBackend ? { location: loc, "cache-control": "public, max-age=86400", "x-qpu-seo-redirect": "qpu.uuidna.com->qpu.psg.bg", vary: "Host" } : { location: loc, "cache-control": "public, max-age=86400" }
          return secured(new Response(null, { status: 301, headers: hdrs }))
        }
      }
      if ((request.method === "GET" || request.method === "HEAD") && requestUrl.hostname === BACKEND_HOST && !path.startsWith("/.") && !/\.(css|js|svg|json|xml|txt|webmanifest|png|webp|ico|glb|step|wasm)$/i.test(path)) {
        return secured(new Response(null, { status: 301, headers: { location: `${FRONTEND_ORIGIN}${path}${requestUrl.search}`, "cache-control": "public, max-age=86400", "x-qpu-seo-redirect": "qpu.uuidna.com->qpu.psg.bg", vary: "Host" } }))
      }
      if ((request.method === "GET" || request.method === "HEAD") && SITEMAP_PATHS.has(path)) {
        const mapRes = await env.ASSETS.fetch(request)
        if (!mapRes.ok) return secured(mapRes)
        const { origin: reqOrigin, host: reqHost } = resolveRequestOrigin(request, requestUrl)
        const hdrs = new Headers(mapRes.headers)
        hdrs.delete("content-length")
        hdrs.delete("etag")
        hdrs.set("vary", "Host")
        hdrs.set("x-qpu-sitemap-host", reqHost)
        hdrs.set("x-qpu-sitemap-origin", reqOrigin)
        hdrs.set("content-type", path === "/robots.txt" ? ("text/plain; charset=utf-8" as const) : ("application/xml; charset=utf-8" as const))
        if (request.method === "HEAD") return secured(new Response(null, { status: mapRes.status, headers: hdrs }))
        const rewritten = rewriteSitemapForOrigin(path, await mapRes.text(), reqOrigin)
        return secured(new Response(rewritten, { status: mapRes.status, headers: hdrs }))
      }
      const assetRes = await env.ASSETS.fetch(request)
      if (assetRes.status !== 404 || request.method !== 'GET' || path.startsWith('/.') || path.startsWith('/api/') || /\.[a-z0-9]{1,8}$/i.test(path)) return secured(assetRes)
      const sdk = await loadSdk()
      const slugCheck = sdk.validateStrictNestedSlug(path)
      if (!slugCheck.valid) return secured(Response.json({ error: 'strict-nested-slug-refused', path, violations: slugCheck.violations, suggested: slugCheck.canonical }, { status: 403, headers: { 'cache-control': 'no-store' } }))
      const nested = sdk.resolveStrictNestedAnswers({ slug: slugCheck.canonical, origin: requestUrl.origin, locale: requestUrl.searchParams.get('locale') ?? undefined, dialect: requestUrl.searchParams.get('dialect') ?? undefined, headers: request.headers })
      const seo = sdk.validateSeoAndContentOverSlugMeaning({ slug: slugCheck.canonical, origin: requestUrl.origin })
      const wantsJson = accept.includes('application/json') && !accept.includes('text/html')
      return secured(wantsJson
        ? Response.json({ ...nested, seo }, { status: 200, headers: { 'x-qpu-nested-slug': nested.slug, 'x-qpu-answers-count': String(nested.answersCount), 'x-qpu-seo-meaning': seo.header, 'cache-control': 'no-store' } })
        : new Response(sdk.renderStrictNestedEntryPageHtml(nested), { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'x-qpu-nested-slug': nested.slug, 'x-qpu-answers-count': String(nested.answersCount), 'x-qpu-seo-meaning': seo.header, 'cache-control': 'no-store' } }))
    } catch (error) {
      const qecModLoaded = await loadQec()
      const layer = (path.startsWith('/api/mcp') || path === '/mcp') ? 'mcp' : path.startsWith('/api/') ? 'sdk' : 'worker'
      const qec = qecModLoaded.qecFallbackReceipt(error, { layer, recovered: false })
      console.error(JSON.stringify({ message: 'worker_qec_fallback', method: request.method, path, syndrome: qec.bits, outcome: qec.outcome, error: error instanceof Error ? error.message : String(error) }))
      return secured(withQecHeaders(Response.json({ error: qec.publicError, qec }, { status: qec.httpStatus }), qec))
    }
  },
  scheduled: async (_controller?: unknown, env?: Env): Promise<void> => {
    const qec = await loadQec()
    const { runAutonomousPipeline } = await loadSdk()
    let aiNote: unknown = null
    const res = await qec.qecExecute({
      layer: 'scheduled',
      idempotent: true,
      primary: async () => {
        const receipt = runAutonomousPipeline('https://qpu.uuidna.com')
        if (!receipt.holds || !receipt.slaAudit.holds || receipt.slaAudit.slaAchievedPercent !== 100 || !receipt.slaAudit.replacesPhotonKeyVerification) {
          if (env?.AI) {
            const aiModLoaded = await loadAi()
            try { aiNote = await aiModLoaded.executeWorkersAiResearch({ pipeline: 'lead-routing-and-priority', state: { passed: receipt.passed, total: receipt.total, version: receipt.version } }, env as Parameters<typeof aiModLoaded.executeWorkersAiResearch>[1]) } catch { /* free fallback only */ }
          }
          throw new Error(`pipeline ${receipt.passed}/${receipt.total}`)
        }
        console.log(JSON.stringify({
          message: 'scheduled_sla_certificate',
          issuer: receipt.slaAudit.issuer,
          format: receipt.slaAudit.format,
          slaAchievedPercent: receipt.slaAudit.slaAchievedPercent,
          replacesPhotonKeyVerification: receipt.slaAudit.replacesPhotonKeyVerification,
          bankingProblemsSolvedCount: receipt.slaAudit.bankingProblemsSolvedCount,
          certificateUuid: receipt.slaAudit.certificateUuid,
          handle: receipt.slaAudit.handle,
          sha384: receipt.slaAudit.sha384,
          vulnerabilitiesFixed: receipt.slaAudit.vulnerabilitiesFixed,
        }))
        return receipt
      },
    })
    if (!res.ok) {
      console.error(JSON.stringify({ message: 'scheduled_qec_erasure', syndrome: res.qec.bits, address: res.qec.address, aiNote }))
      throw new Error(`pipeline_erasure:${res.qec.bits}`)
    }
  },
  // the mail of the Worker's address: a message of the room its recipient names, or a refusal the sender reads (1/6/e/c/4/7/3/b)
  email: async (message: ForwardableEmailMessage, env: Env): Promise<void> => {
    const qec = await loadQec()
    const { deliverMail } = await loadMail()
    const res = await qec.qecExecute({
      layer: 'email',
      idempotent: false,
      primary: () => deliverMail(env.MAILBOX, message),
    })
    if (!res.ok) {
      console.error(JSON.stringify({ message: 'email_qec_erasure', syndrome: res.qec.bits, address: res.qec.address }))
      throw new Error(`email_erasure:${res.qec.bits}`)
    }
  },
}
