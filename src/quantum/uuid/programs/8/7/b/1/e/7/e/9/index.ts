// The qpu Worker: the receipts streaming at /api/receipts through serveReceipts, MCP at /, /mcp or /api/mcp through serveMcp, harmonized Payload/VitePress/Google/Pipeline SDK at /api/* through serveSdk, autonomous scheduled edge self-audit, VitePress static assets, and the mail of its address through deliverMail: Email Routing hands it here and it is posted to the room the recipient names. Every answer leaves with the headers of Config.securityHeaders.
import { SECURITY_HEADERS } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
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

// An answer with every header of Config.securityHeaders set on a copy of it, its status, body and other headers kept: Cloudflare applies the
// _headers file the site build writes to the static assets it serves without the Worker, never to an answer the Worker gives, and an answer
// of the assets cannot be changed in place. A protocol switch (101) is handed back as it is.
const secured = (response: Response): Response => {
  if (response.status === 101) return response
  const answer = new Response(response.body, response)
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) answer.headers.set(name, value)
  return answer
}

const hasAuthMaterial = (request: Request): boolean =>
  Boolean(request.headers.get('authorization') || request.headers.get('cookie') || request.headers.get('x-qpu-certificate') || request.headers.get('x-qpu-entitlement'))

const isEdgeCacheableGet = (request: Request, path: string): boolean => {
  if (request.method !== 'GET' || hasAuthMaterial(request)) return false
  if (path === '/api/feed') return true
  if (!path.startsWith('/api/')) return false
  return !['/api/receipts', '/api/mcp', '/api/stripe/entitlement', '/api/stripe/certificate'].includes(path)
}

const CACHE_HEADER = ['public', 'max-age=300', 'stale-while-revalidate=3600'].join(', ')

const edgeCacheStore = (): Cache | undefined =>
  typeof caches !== 'undefined' ? (caches as CacheStorage & { default?: Cache }).default : undefined

const withEdgeCache = async (request: Request, path: string, ctx: ExecutionContext | undefined, produce: () => Promise<Response> | Response): Promise<Response> => {
  if (!isEdgeCacheableGet(request, path)) return secured(await produce())
  const cache = edgeCacheStore()
  const cacheKey = new Request(request.url, { method: 'GET' })
  if (cache) {
    const hit = await cache.match(cacheKey)
    if (hit) {
      const cached = secured(hit)
      cached.headers.set('x-qpu-edge-cache', 'HIT')
      return cached
    }
  }
  const res = secured(await produce())
  if (res.status === 200 && !/no-store|private/i.test(res.headers.get('cache-control') ?? '')) {
    if (!res.headers.has('cache-control')) res.headers.set('cache-control', CACHE_HEADER)
    res.headers.set('x-qpu-edge-cache', 'MISS')
    if (cache) ctx?.waitUntil(cache.put(cacheKey, res.clone()))
  }
  return res
}

export default {
  fetch: async (request: Request, env: Env, ctx?: ExecutionContext): Promise<Response> => {
    const path = new URL(request.url).pathname
    try {
      const accept = request.headers.get('accept') ?? ''
      if (request.method === 'GET' && (path === '/api/receipts' || path === '/api/feed')) {
        return await withEdgeCache(request, path, ctx, async () => (await loadMcp()).serveReceipts(request))
      }
      if (path === '/api/mcp' || (MCP_PATHS.includes(path) && (!['GET', 'HEAD'].includes(request.method) || (accept.includes('text/event-stream') && !accept.includes('text/html'))))) {
        return secured(await (await loadMcp()).serveMcp(request, env))
      }
      if (path.startsWith('/api/')) {
        return await withEdgeCache(request, path, ctx, async () => {
          const sdk = await loadSdk()
          return sdk.isSdkRequest(request) ? sdk.serveSdk(request, env) : env.ASSETS.fetch(request)
        })
      }
      return secured(await env.ASSETS.fetch(request))
    } catch (error) {
      console.error(JSON.stringify({ message: 'worker_error', method: request.method, path, error: error instanceof Error ? error.message : String(error) }))
      return secured(Response.json({ error: 'internal_error' }, { status: 500 }))
    }
  },
  scheduled: async (): Promise<void> => {
    const { runAutonomousPipeline } = await loadSdk()
    const receipt = runAutonomousPipeline('https://qpu.uuidna.com')
    if (!receipt.holds) throw new Error(`pipeline ${receipt.passed}/${receipt.total}`)
  },
  // the mail of the Worker's address: a message of the room its recipient names, or a refusal the sender reads (1/6/e/c/4/7/3/b)
  email: async (message: ForwardableEmailMessage, env: Env): Promise<void> => {
    const { deliverMail } = await loadMail()
    await deliverMail(env.MAILBOX, message)
  },
}
