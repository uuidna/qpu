// ISO/IEC/IEEE 29119-3 test cases for the Worker's own handler: every answer it gives, whichever door answered, leaves with the headers of
// Config.securityHeaders. The entry imports Cloudflare's runtime (cloudflare:workers), which Node does not hold, so that one module is
// resolved to a class of the same name before the entry is loaded; everything else is the code the Worker runs. The entry is loaded by its
// address beside this file, so the Node typecheck, which leaves the entry and its Durable Objects to the Worker's own, does not follow it.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { SECURITY_HEADERS } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { shadcnSurfaces } from '../../../../../../../../shadcn/index.ts'
import { apisDoors } from '../../../../../../../../apis/index.ts'
import { VERSION } from '../../../../../../../../c/0/7/0/9/8/4/3/index.ts'
import { RECEIPT } from '../../../../../../../../2/b/c/0/d/1/3/d/index.ts'
import { ui } from '../../../../../../../../c/d/6/5/1/d/5/8/index.ts'
import { canonicalText, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { LIMITS as MAILBOX_LIMITS, callMessaging, sendMail } from '../../../../../../../../1/6/e/c/4/7/3/b/index.ts'
import { callProver, packHolds, packOf, proverOf } from '../../../../../../../../6/a/b/e/3/a/d/f/index.ts'
import { TEST_INTEGER_DECIMAL } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { createQfsInMemoryStore, createQpuPayloadEmailAdapter, recordQfsMutation, verifyQfsStoreIntegrity } from '../../../../../../../../sdk/payload/runtime/index.ts'

registerHooks({ resolve: (specifier, context, next) => (specifier === 'cloudflare:workers' ? { url: 'data:text/javascript,export class DurableObject { constructor(ctx, env) { this.ctx = ctx; this.env = env; } }', shortCircuit: true } : next(specifier, context)) })
const workerMod = await import(new URL('./index.ts', import.meta.url).href) as {
  default: {
    fetch: (request: Request, env: Record<string, unknown>, ctx?: unknown) => Promise<Response>
    scheduled: (controller?: unknown, env?: Record<string, unknown>) => Promise<void>
    email: (message: Record<string, unknown>, env: Record<string, unknown>) => Promise<void>
  }
  Mailbox: new (ctx: unknown, env: unknown) => { post: (sender: string, recipient: string | null, text: string, at: number, limits: typeof MAILBOX_LIMITS) => { seq: number } | { refused: 'rate' }; read: (after: number, reader: string | null, limit: number) => Array<{ seq: number; from: string; to: string | null; text: string; at: string }> }
  Prover: new (ctx: unknown, env: unknown) => { fetch: (req: Request) => Promise<Response> }
}
const worker = workerMod.default

// the static assets as Cloudflare hands them to the Worker: an answer whose headers cannot be changed in place
const page = () => { const r = new Response('page', { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate' } }); r.headers.set = r.headers.append = () => { throw new TypeError('immutable') }; return r }
const env = (answer: () => Response) => ({ ASSETS: { fetch: async () => answer() } })
const carries = (response: Response, at: string) => { for (const [name, value] of Object.entries(SECURITY_HEADERS)) assert.equal(response.headers.get(name), value, `${at}: ${name}`) }

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every answer of the Worker leaves with each header of Config.securityHeaders, its status, body and other headers kept. */
test('every answer of the Worker leaves with each header of Config.securityHeaders, its status, body and other headers kept', async () => {
  assert.ok(Object.keys(SECURITY_HEADERS).length > 0)
  // a browser at the home page: the Worker is run first and hands the request to the static assets
  // canonical HTML host is qpu.psg.bg while qpu.uuidna.com redirects HTML routes with 301 for SEO
  const home = await worker.fetch(new Request("https://qpu.psg.bg/", { headers: { accept: "text/html" } }), env(page))
  carries(home, 'home')
  assert.deepEqual([home.status, home.headers.get('content-type'), home.headers.get('cache-control'), await home.text()], [200, 'text/html; charset=utf-8', 'public, max-age=0, must-revalidate', 'page'])
  // the security audit's own check (no-sniff) reads this header on every reply
  assert.equal(home.headers.get('x-content-type-options'), 'nosniff')
  const seoRedir = await worker.fetch(new Request("https://qpu.uuidna.com/", { headers: { accept: "text/html" } }), env(page))
  carries(seoRedir, "seo-redirect")
  assert.equal(seoRedir.status, 301)
  assert.equal(seoRedir.headers.get("location"), "https://qpu.psg.bg/")
  // a page that is not there, and a redirect, keep their status
  const missing = await worker.fetch(new Request('https://qpu.uuidna.com/api/no-such-file', { headers: { accept: 'text/html' } }), env(() => new Response('not found', { status: 404 })))
  carries(missing, 'missing'); assert.equal(missing.status, 404)
  const moved = await worker.fetch(new Request('https://qpu.uuidna.com/api/moved'), env(() => new Response(null, { status: 307, headers: { location: '/api/here' } })))
  carries(moved, 'moved'); assert.deepEqual([moved.status, moved.headers.get('location')], [307, '/api/here'])
  // the answers the Worker computes itself: the Lean feed and the MCP endpoint
  const feed = await worker.fetch(new Request('https://qpu.uuidna.com/api/feed'), env(page))
  carries(feed, 'feed'); assert.ok((await feed.json() as { items: unknown[] }).items.length > 0)
  const listed = await worker.fetch(new Request('https://qpu.uuidna.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json', host: 'qpu.uuidna.com' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }) }), env(page))
  carries(listed, 'mcp'); assert.ok((await listed.json() as { result: { tools: unknown[] } }).result.tools.length > 0)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the static assets Cloudflare serves without the Worker carry the same headers, by the first rule of the _headers file the site build writes. */
test('the static assets Cloudflare serves without the Worker carry the same headers, by the first rule of the _headers file the site build writes', async () => {
  const { readFileSync } = await import('node:fs')
  const site = readFileSync('scripts/site.ts', 'utf8')
  assert.match(site, /^import \{ SECURITY_HEADERS \} from '\.\.\/src\/quantum\/uuid\/programs\/d\/e\/a\/3\/e\/d\/e\/1\/index\.ts'$/m)
  assert.ok(site.includes("outFile('_headers', [\n  '/*', ...Object.entries(SECURITY_HEADERS).map(([name, value]) => `  ${name}: ${value}`), '',\n"), 'the first rule of _headers')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Worker QEC fallback recovers on cache failure and seals internal erasures without leaking exception text. */
test('Worker QEC fallback recovers on cache failure and seals internal erasures without leaking exception text', async () => {
  const thrown = await worker.fetch(new Request("https://qpu.psg.bg/missing-page"), env(() => { throw new Error("secret-stack-detail-must-not-leak") }))
  carries(thrown, 'qec-erasure')
  assert.equal(thrown.status, 500)
  assert.equal(thrown.headers.get('x-qpu-qec-outcome'), 'erased')
  assert.equal(thrown.headers.get('x-qpu-qec-syndrome'), '111')
  const raw = await thrown.text()
  assert.equal(raw.includes('secret-stack-detail-must-not-leak'), false)
  const parsed = JSON.parse(raw) as { error: string; qec: { syndrome: number; bits: string; code: string; fallback: { mode: string; terminated: boolean; swaps: number } } }
  assert.equal(thrown.headers.get('x-qpu-qec-mode'), parsed.qec.fallback.mode)
  assert.ok(['correction', 'handling'].includes(parsed.qec.fallback.mode))
  assert.equal(parsed.error, 'internal_error')
  assert.equal(parsed.qec.syndrome, 7)
  assert.equal(parsed.qec.bits, '111')
  assert.equal(parsed.qec.code, 'shor-9-1-3')
  assert.equal(parsed.qec.fallback.terminated, true)
  assert.ok(parsed.qec.fallback.swaps <= 2)

  const prevCaches = (globalThis as { caches?: unknown }).caches
  try {
    ;(globalThis as { caches?: unknown }).caches = {
      default: {
        match: async () => { throw new Error('edge-cache-down') },
        put: async () => undefined,
      },
    }
    const cacheRecovered = await worker.fetch(new Request('https://qpu.uuidna.com/api/feed'), env(page))
    carries(cacheRecovered, 'qec-cache-bypass')
    assert.equal(cacheRecovered.status, 200)
    assert.equal(cacheRecovered.headers.get('x-qpu-qec-outcome'), 'corrected')
    assert.equal(cacheRecovered.headers.get('x-qpu-qec-syndrome'), '010')
  } finally {
    if (prevCaches === undefined) delete (globalThis as { caches?: unknown }).caches
    else (globalThis as { caches?: unknown }).caches = prevCaches
  }

  const fav = await worker.fetch(new Request('https://qpu.uuidna.com/favicon.ico'), env(page))
  carries(fav, 'favicon-redirect')
  assert.equal(fav.status, 301)
  assert.equal(fav.headers.get('location'), '/favicon.svg')
  assert.ok((fav.headers.get('cache-control') ?? '').includes('max-age=86400'))

  const mtaSts = await worker.fetch(new Request('https://qpu.uuidna.com/.well-known/mta-sts.txt'), env(page))
  carries(mtaSts, 'mta-sts')
  assert.equal(mtaSts.status, 200)
  assert.match(await mtaSts.text(), /^version: STSv1\nmode: enforce\n/)

  const pagesRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/pages?page=1&limit=5'), env(page))
  carries(pagesRes, 'api-pages')
  assert.equal(pagesRes.status, 200)
  const pagesBody = await pagesRes.json() as { docs: unknown[] }
  assert.equal(pagesBody.docs.length, 5)

  const miss404 = await worker.fetch(new Request('https://qpu.uuidna.com/api/products/nonexistent-test-id'), env(page))
  carries(miss404, 'negative-cache-404')
  assert.equal(miss404.status, 404)
  assert.equal(miss404.headers.get('cache-control'), 'public, max-age=60')

  const aiNoBinding = await worker.fetch(new Request('https://qpu.uuidna.com/api/ai/research', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ pipeline: 'lead-routing-and-priority', state: { id: 'lead-1' } }),
  }), env(page))
  carries(aiNoBinding, 'ai-plan-only')
  assert.equal(aiNoBinding.status, 200)
  const aiPlanJson = await aiNoBinding.json() as { executionMode: string; truthBoundary: string; holds: boolean; modelId: string }
  assert.equal(aiPlanJson.executionMode, 'plan-only')
  assert.equal(aiPlanJson.truthBoundary, 'ai-proposal-requires-lean-kernel')
  assert.equal(aiPlanJson.holds, true)
  assert.equal(aiPlanJson.modelId, '@cf/cloudflare/clef-flash')

  const aiLiveEnv = {
    ASSETS: { fetch: async () => page() },
    AI: {
      run: async (model: string, input: Record<string, unknown>) => ({
        model,
        answers: {
          machine_solvable: { type: 'noul', noul: 0.94 },
          target_door: { type: 'choice', choice: 'textbook', confidence: 0.91, probabilities: { textbook: 0.91, audit: 0.09 } },
        },
        usage: { input_tokens: 42, output_tokens: 18 },
        echoedKeys: Object.keys(input),
      }),
    },
  }
  const aiLiveRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/ai/research', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ pipeline: 'openalex-precedence-triage', state: { theorem: 'textbook_hash_bits' } }),
  }), aiLiveEnv)
  carries(aiLiveRes, 'ai-live')
  assert.equal(aiLiveRes.status, 200)
  const aiLiveJson = await aiLiveRes.json() as { executionMode: string; modelId: string; truthBoundary: string; holds: boolean; answers: { machine_solvable?: { noul: number } } }
  assert.equal(aiLiveJson.executionMode, 'live-ai-binding')
  assert.equal(aiLiveJson.modelId, '@cf/cloudflare/clef-2')
  assert.equal(aiLiveJson.truthBoundary, 'ai-proposal-requires-lean-kernel')
  assert.equal(aiLiveJson.holds, true)
  assert.equal(aiLiveJson.answers?.machine_solvable?.noul, 0.94)

  const surfaces = shadcnSurfaces()
  assert.equal(surfaces.count, 5)
  assert.equal(surfaces.holds, true)
  assert.deepEqual(surfaces.surfaces.map((s) => s.id), ['blocks', 'charts', 'directory', 'typeset', 'create'])
  const doors = apisDoors('https://qpu.uuidna.com')
  assert.equal(doors.byProvider.shadcn, 7)
  assert.equal(doors.total, 37)
  const surfRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=shadcn-surfaces'), env(page))
  assert.equal(surfRes.status, 200)
  const surfJson = await surfRes.json() as { count: number; holds: boolean; surfaces: { qubits: { used: number; left: number; full: boolean } }[] }
  assert.equal(surfJson.count, 5)
  assert.equal(surfJson.holds, true)
  assert.equal(surfJson.surfaces.every((s) => s.qubits.used === 122 && s.qubits.left === 0 && s.qubits.full), true)

  const qubitRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=qubit-space'), env(page))
  assert.equal(qubitRes.status, 200)
  const qubitJson = await qubitRes.json() as { holds: boolean; qubits: { used: number; left: number; full: boolean }; widgets: { docsConformant: boolean; spaceOptimal: boolean }; gates: { totalGates: number; recycledGates: number } }
  assert.equal(qubitJson.holds, true)
  assert.equal(qubitJson.qubits.used, 122)
  assert.equal(qubitJson.qubits.left, 0)
  assert.equal(qubitJson.qubits.full, true)
  assert.equal(qubitJson.widgets.docsConformant, true)
  assert.equal(qubitJson.widgets.spaceOptimal, true)
  assert.equal(qubitJson.gates.recycledGates > 0, true)

  const foldRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=gate-fold'), env(page))
  assert.equal(foldRes.status, 200)
  const foldJson = await foldRes.json() as { holds: boolean; totalGates: number; collapsedClusters: number; qubits: { used: number; left: number } }
  assert.equal(foldJson.holds, true)
  assert.equal(foldJson.qubits.used, 122)
  assert.equal(foldJson.qubits.left, 0)
  assert.equal(foldJson.collapsedClusters < foldJson.totalGates, true)

  const mcpCacheStore = new Map<string, { status: number; headers: [string, string][]; body: string }>()
  try {
    ;(globalThis as { caches?: unknown }).caches = {
      default: {
        match: async (req: Request) => {
          const hit = mcpCacheStore.get(req.url)
          return hit ? new Response(hit.body, { status: hit.status, headers: hit.headers }) : undefined
        },
        put: async (req: Request, res: Response) => {
          mcpCacheStore.set(req.url, { status: res.status, headers: [...res.headers.entries()], body: await res.text() })
        },
      },
    }
    const mcpUrl = 'https://qpu.uuidna.com/api/mcp'
    const missRes = await worker.fetch(new Request(mcpUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 'caller-a', method: 'tools/call', params: { name: 'clay', arguments: {} } }),
    }), env(page))
    carries(missRes, 'mcp-edge-miss')
    assert.equal(missRes.status, 200)
    assert.equal(missRes.headers.get('x-qpu-edge-cache'), 'MISS')
    const etag = missRes.headers.get('etag')
    assert.ok(etag)
    assert.equal((await missRes.json() as { id: string }).id, 'caller-a')
    const buildFingerprint = uuid(`${VERSION}:${RECEIPT.uuid}:${ui('repository').html}`)
    const expectedCacheKey = `https://qpu.uuidna.com/__mcp_cache/${uuid(canonicalText({ v: VERSION, b: buildFingerprint, host: 'qpu.uuidna.com', rpc: { jsonrpc: '2.0', id: 0, method: 'tools/call', params: { name: 'clay', arguments: {} } } }))}`
    assert.ok(mcpCacheStore.has(expectedCacheKey))

    const hitRes = await worker.fetch(new Request(mcpUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 'caller-b', method: 'tools/call', params: { name: 'clay', arguments: {} } }),
    }), env(page))
    carries(hitRes, 'mcp-edge-hit')
    assert.equal(hitRes.status, 200)
    assert.equal(hitRes.headers.get('x-qpu-edge-cache'), 'HIT')
    assert.equal((await hitRes.json() as { id: string }).id, 'caller-b')

    const hit304 = await worker.fetch(new Request(mcpUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json', 'if-none-match': etag! },
      body: JSON.stringify({ jsonrpc: '2.0', id: 'caller-c', method: 'tools/call', params: { name: 'clay', arguments: {} } }),
    }), env(page))
    carries(hit304, 'mcp-edge-304')
    assert.equal(hit304.status, 304)
    assert.equal(hit304.headers.get('x-qpu-edge-cache'), 'HIT')
    assert.equal(hit304.headers.get('x-qpu-involution'), '304')

    const malformedWalletRes = await worker.fetch(new Request('https://qpu.test/api/mcp', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'clay', arguments: {} } }),
    }), { ...env(page), QPU_X402_RECIPIENT: '0xWallet' })
    assert.equal(malformedWalletRes.status, 503)
    assert.equal(malformedWalletRes.headers.get('x-qpu-qec-outcome'), 'erased')
  } finally {
    if (prevCaches === undefined) delete (globalThis as { caches?: unknown }).caches
    else (globalThis as { caches?: unknown }).caches = prevCaches
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Worker exposes split/fallback headers, OPTIONS /api/mcp CORS, and non-cacheable forensic views. */
test('Worker exposes split/fallback headers, OPTIONS /api/mcp CORS, and non-cacheable forensic views', async () => {
  const feedRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/feed'), env(page))
  carries(feedRes, 'split-feed')
  assert.equal(feedRes.headers.get('x-qpu-role'), 'backend')
  assert.equal(feedRes.headers.get('x-qpu-backend-origin'), 'https://qpu.uuidna.com')
  assert.equal(feedRes.headers.get('x-qpu-frontend-origin'), 'https://qpu.psg.bg')
  assert.equal(feedRes.headers.get('x-qpu-backend-fallback'), 'https://raw.githubusercontent.com/uuidna/qpu/main')

  const optRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/mcp', { method: 'OPTIONS' }), env(page))
  carries(optRes, 'mcp-options')
  assert.equal(optRes.status, 204)
  assert.ok((optRes.headers.get('access-control-allow-headers') ?? '').includes('Mcp-Protocol-Version'))

  for (const view of ['forensics-entropy', 'bit-plasma'] as const) {
    const r = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=' + view), env(page))
    carries(r, view)
    assert.equal(r.status, 200, view)
    assert.equal(r.headers.get('cache-control'), 'no-store', view)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Worker sets x-qpu-shadcn-gate strict header and enforces realtime 403 rejection on strict-shadcn-realtime faults. */
test('Worker sets x-qpu-shadcn-gate strict header and enforces realtime 403 rejection on strict-shadcn-realtime faults', async () => {
  const feedRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/feed'), env(page))
  carries(feedRes, 'shadcn-default')
  assert.equal(feedRes.headers.get('x-qpu-shadcn-gate'), 'strict')
  const okRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=strict-shadcn-realtime'), env(page))
  carries(okRes, 'shadcn-pass')
  assert.equal(okRes.status, 200)
  assert.equal(okRes.headers.get('x-qpu-shadcn-gate'), 'pass')
  assert.equal(okRes.headers.get('cache-control'), 'no-store')
  const badRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=strict-shadcn-realtime&fault=raw-palette'), env(page))
  assert.equal(badRes.status, 403)
  assert.ok((badRes.headers.get('x-qpu-shadcn-gate') ?? '').startsWith('fail:'))
  assert.equal(badRes.headers.get('cache-control'), 'no-store')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Worker deep strict nested slug entry resolves full answers with strict shadcn and SEO meaning headers and rejects non-strict slugs. */
test('Worker deep strict nested slug entry resolves full answers with strict shadcn and SEO meaning headers and rejects non-strict slugs', async () => {
  const miss = () => new Response('not found', { status: 404 })
  const agenciesRedir = await worker.fetch(new Request("https://qpu.uuidna.com/agencies/eu/cert-eu", { headers: { accept: "text/html" } }), env(miss))
  assert.equal(agenciesRedir.status, 301)
  assert.equal(agenciesRedir.headers.get("location"), "https://qpu.psg.bg/agencies/eu/cert-eu")
  const htmlRes = await worker.fetch(new Request("https://qpu.psg.bg/agencies/eu/cert-eu", { headers: { accept: "text/html" } }), env(miss))
  carries(htmlRes, 'nested-entry-html')
  assert.equal(htmlRes.status, 200)
  assert.ok((htmlRes.headers.get('content-type') ?? '').includes('text/html'))
  assert.equal(htmlRes.headers.get('x-qpu-nested-slug'), '/agencies/eu/cert-eu')
  assert.ok(Number(htmlRes.headers.get('x-qpu-answers-count') ?? '0') >= 6)
  assert.equal(htmlRes.headers.get('x-qpu-seo-meaning'), 'pass')
  assert.equal(htmlRes.headers.get('x-qpu-shadcn-gate'), 'strict')
  const html = await htmlRes.text()
  assert.ok(html.includes('data-qpu-nested-answers="true"') && html.includes('Formula:') && html.includes('Axioms:'))
  assert.ok(html.includes('data-qpu-self-reader="true"') && html.includes('data-qpu-dialect-select="true"') && html.includes('data-qpu-tts-play="true"') && html.includes('data-qpu-stt-listen="true"'))
  assert.ok(html.includes('data-link-type="internal"') && html.includes('data-internal-id=') && !/<a\b[^>]*\bhref=["']https?:\/\//i.test(html))
  const bgHtmlRes = await worker.fetch(new Request("https://qpu.psg.bg/agencies/eu/cert-eu", { headers: { accept: "text/html", "accept-language": "bg-BG,bg;q=0.9" } }), env(miss))
  const bgHtml = await bgHtmlRes.text()
  assert.ok(bgHtml.includes('data-qpu-dialect="bg-BG"'))
  const jsonRes = await worker.fetch(new Request("https://qpu.psg.bg/agencies/eu/cert-eu", { headers: { accept: "application/json" } }), env(miss))
  carries(jsonRes, 'nested-entry-json')
  assert.equal(jsonRes.status, 200)
  assert.ok((jsonRes.headers.get('content-type') ?? '').includes('application/json'))
  const payload = await jsonRes.json() as { holds: boolean; answers: unknown[]; seo: { holds: boolean; score: number } }
  assert.equal(payload.holds, true)
  assert.ok(payload.answers.length >= 6 && payload.seo.holds && payload.seo.score === 100)
  const badSlug = await worker.fetch(new Request("https://qpu.psg.bg/Agencies/BadSlug", { headers: { accept: "text/html" } }), env(miss))
  carries(badSlug, 'nested-entry-bad-slug')
  assert.equal(badSlug.status, 403)
  assert.equal((await badSlug.json() as { suggested: string }).suggested, '/agencies/bad-slug')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Worker serves isomorphic gh-cloudflare, utility-entropy-bill, and frontend-sanity views with strict headers. */
test('Worker serves isomorphic gh-cloudflare, utility-entropy-bill, and frontend-sanity views with strict headers', async () => {
  const ghRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=gh-cloudflare&perspective=both'), env(page))
  carries(ghRes, 'gh-cf-both')
  assert.equal(ghRes.status, 200)
  assert.equal(ghRes.headers.get('x-qpu-gh-cf'), 'pass')
  assert.equal(ghRes.headers.get('x-qpu-entropy-bill'), 'pass')
  assert.equal(ghRes.headers.get('cache-control'), 'no-store')
  const ghJson = await ghRes.json() as { serverPerspective: { envBindings: string[] }; holds: boolean }
  assert.equal(ghJson.holds, true)
  assert.ok(ghJson.serverPerspective.envBindings.includes('ASSETS'))

  const sanityRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=frontend-sanity&question=how%20does%201000bit%20plasma%20billing%20work'), env(page))
  carries(sanityRes, 'frontend-sanity')
  assert.equal(sanityRes.status, 200)
  assert.equal(sanityRes.headers.get('x-qpu-sanity-mcp'), 'pass')
  assert.equal(sanityRes.headers.get('cache-control'), 'no-store')
  const ccRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=context-compact'), env(page))
  carries(ccRes, 'context-compact')
  assert.equal(ccRes.status, 200)
  assert.equal(ccRes.headers.get('x-qpu-context-compact'), 'pass')
  assert.equal(ccRes.headers.get('x-qpu-extra-tokens'), '0')
  assert.equal(ccRes.headers.get('x-qpu-surrounding-superpositions'), '14')
  assert.equal(ccRes.headers.get('cache-control'), 'no-store')
  const saRes = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=site-automation'), env(page))
  carries(saRes, 'site-automation')
  assert.equal(saRes.status, 200)
  assert.equal(saRes.headers.get('x-qpu-site-automation'), 'pass')
  assert.equal(saRes.headers.get('cache-control'), 'no-store')
})

const parseMcpRpc = async <T>(res: Response): Promise<T> => {
  const ct = res.headers.get('content-type') ?? ''
  if (!ct.includes('text/event-stream')) return await res.json() as T
  const raw = await res.text()
  const frames = raw.split(/\r?\n/).filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trim()).filter(Boolean)
  return JSON.parse(frames.at(-1) ?? '{}') as T
}

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Worker live POST /mcp imagine dispatches frontendSanity answer and unanswered catalogGap lead. */
test('Worker live POST /mcp imagine dispatches frontendSanity answer and unanswered catalogGap lead', async () => {
  const okRpc = await worker.fetch(new Request('https://qpu.uuidna.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'imagine', arguments: { catalog: { frontendSanity: { question: 'what is the 1000bit plasma utility bill' } } } } }) }), env(page))
  assert.equal(okRpc.status, 200)
  const okData = await parseMcpRpc<{ result: { structuredContent?: { holds?: boolean; questionAnswered?: boolean }; content?: Array<{ text: string }> } }>(okRpc)
  const okParsed = okData.result.structuredContent ?? JSON.parse(okData.result.content?.[0]?.text ?? '{}')
  assert.equal(okParsed.holds, true)
  assert.equal(okParsed.questionAnswered, true)
  const gapRpc = await worker.fetch(new Request('https://qpu.uuidna.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'imagine', arguments: { catalog: { frontendSanity: { question: 'zz-unanswered-quantum-gap-query', faultInject: 'unanswered-question' } } } } }) }), env(page))
  assert.equal(gapRpc.status, 200)
  const gapData = await parseMcpRpc<{ result: { structuredContent?: { unansweredIsCatalogGap?: boolean; catalogGap?: { recorded: boolean; severity: string } | null }; content?: Array<{ text: string }> } }>(gapRpc)
  const gapParsed = gapData.result.structuredContent ?? JSON.parse(gapData.result.content?.[0]?.text ?? '{}')
  assert.equal(gapParsed.unansweredIsCatalogGap, true)
  assert.ok(gapParsed.catalogGap?.recorded === true && gapParsed.catalogGap?.severity === 'at-least-catalog-gap')
  const ccRpc = await worker.fetch(new Request('https://qpu.uuidna.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'imagine', arguments: { catalog: { contextCompact: { entries: ['dup-entry', 'dup-entry', 'unique-entry'] } } } } }) }), env(page))
  assert.equal(ccRpc.status, 200)
  const ccData = await parseMcpRpc<{ result: { structuredContent?: { holds?: boolean; extraLlmTokensSpent?: number; onlySurroundingSuperpositionsKept?: boolean; surroundingCount?: number }; content?: Array<{ text: string }> } }>(ccRpc)
  const ccParsed = ccData.result.structuredContent ?? JSON.parse(ccData.result.content?.[0]?.text ?? '{}')
  assert.ok(ccParsed.holds === true && ccParsed.extraLlmTokensSpent === 0 && ccParsed.onlySurroundingSuperpositionsKept === true && ccParsed.surroundingCount === 14)
  const saRpc = await worker.fetch(new Request('https://qpu.uuidna.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'imagine', arguments: { catalog: { siteAutomation: true } } } }) }), env(page))
  assert.equal(saRpc.status, 200)
  const saData = await parseMcpRpc<{ result: { structuredContent?: { holds?: boolean; zeroManualContentLogic?: boolean; internalIdLinksOnly?: boolean; rawExternalAnchorCount?: number }; content?: Array<{ text: string }> } }>(saRpc)
  const saParsed = saData.result.structuredContent ?? JSON.parse(saData.result.content?.[0]?.text ?? '{}')
  assert.ok(saParsed.holds === true && saParsed.zeroManualContentLogic === true && saParsed.internalIdLinksOnly === true && saParsed.rawExternalAnchorCount === 0)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Worker POST /mcp imagine next and Payload UI shadcn boundary enforcement. */
test('Worker POST /mcp imagine next and Payload UI shadcn boundary enforcement', async () => {
  const nxRpc = await worker.fetch(new Request('https://qpu.uuidna.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'imagine', arguments: { catalog: { next: { referrer: 'https://qpu.psg.bg/storefront', duality: 'primal', faceIndex: 0, factorStep: 0 } } } } }) }), env(page))
  assert.equal(nxRpc.status, 200)
  const nxData = await parseMcpRpc<{ result: { structuredContent?: { holds?: boolean; nextParamsDefineProgramsAndVariants?: boolean; nextPrimeFactors?: { verified?: boolean; blindRsaComplete?: boolean }; generatedNextParams?: { advancesChain?: boolean; faceIndex?: number; duality?: string } }; content?: Array<{ text: string }> } }>(nxRpc)
  const nxParsed = nxData.result.structuredContent ?? JSON.parse(nxData.result.content?.[0]?.text ?? '{}')
  assert.ok(nxParsed.holds === true && nxParsed.nextParamsDefineProgramsAndVariants === true && nxParsed.nextPrimeFactors?.verified === true && nxParsed.nextPrimeFactors?.blindRsaComplete === false)
  assert.ok(nxParsed.generatedNextParams?.advancesChain === true && nxParsed.generatedNextParams?.faceIndex === 1 && nxParsed.generatedNextParams?.duality === 'dual')
  const nxGet = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=next&referrer=https%3A%2F%2Fqpu.psg.bg%2Fstorefront'), env(page))
  assert.equal(nxGet.status, 200)
  assert.equal(nxGet.headers.get('cache-control'), 'no-store')
  const outShadcn = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=strict-shadcn-realtime&fault=shadcn-outside-payload-ui'), env(page))
  assert.equal(outShadcn.status, 403)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Cloudflare Workers, Routes, Assets, Edge Cache, Workers AI, and Cron adapters survive 16-lane hexbit burst and dual QEC fault stress */
test('Cloudflare Workers, Routes, Assets, Edge Cache, Workers AI, and Cron adapters survive 16-lane hexbit burst and dual QEC fault stress', async () => {
  const hosts = ['qpu.uuidna.com', 'qpu.psg.bg'] as const
  const burstReqs = Array.from({ length: 16 }, (_, i) => {
    const h = hosts[i % 2]
    const paths = ['/api/feed', '/api/globals/catalog?view=unreal-cad', '/api/globals/catalog?view=unreal-cad&format=glb', '/api/globals/catalog?view=unreal-cad&format=step', '/favicon.ico', '/.well-known/mta-sts.txt'] as const
    const p = paths[i % paths.length]!
    return worker.fetch(new Request(`https://${h}${p}`), env(page))
  })
  const burstRes = await Promise.all(burstReqs)
  for (let i = 0; i < burstRes.length; i += 1) {
    const r = burstRes[i]!
    carries(r, `burst-${i}`)
    assert.equal(r.headers.get('x-qpu-role'), 'backend')
    const m = i % 6
    if (m === 4) assert.equal(r.status, 301)
    else assert.equal(r.status, 200)
    if (m === 2) {
      const buf = new Uint8Array(await r.arrayBuffer())
      assert.equal(new DataView(buf.buffer, buf.byteOffset, buf.byteLength).getUint32(0, true), 0x46546c67)
    } else if (m === 3) {
      assert.ok((await r.text()).includes('ISO-10303-21;'))
    } else if (m === 5) {
      assert.ok((await r.text()).includes('mode: enforce'))
    }
  }

  const miss = () => new Response('not found', { status: 404 })
  const assetBurst = await Promise.all(Array.from({ length: 16 }, (_, i) =>
    worker.fetch(new Request(`https://qpu.psg.bg${i % 2 === 0 ? "/" : "/agencies/eu/cert-eu"}`, { headers: { accept: "text/html" } }), env(i % 2 === 0 ? page : miss)),
  ))
  assert.ok(assetBurst.every((r) => r.status === 200))
  const assetsCrash = await worker.fetch(new Request("https://qpu.psg.bg/broken"), env(() => { throw new Error("secret-assets-boom") }))
  assert.equal(assetsCrash.status, 500)
  assert.equal(assetsCrash.headers.get('x-qpu-qec-outcome'), 'erased')
  assert.equal(assetsCrash.headers.get('x-qpu-qec-syndrome'), '111')
  assert.equal((await assetsCrash.text()).includes('secret-assets-boom'), false)

  const prevCaches = (globalThis as { caches?: unknown }).caches
  const edgeStore = new Map<string, { status: number; headers: [string, string][]; body: string }>()
  try {
    ;(globalThis as { caches?: unknown }).caches = {
      default: {
        match: async (req: Request) => {
          const hit = edgeStore.get(req.url)
          return hit ? new Response(hit.body, { status: hit.status, headers: hit.headers }) : undefined
        },
        put: async (req: Request, res: Response) => {
          edgeStore.set(req.url, { status: res.status, headers: [...res.headers.entries()], body: await res.text() })
        },
      },
    }
    const cold = await worker.fetch(new Request('https://qpu.uuidna.com/api/mcp', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 'cold-0', method: 'tools/call', params: { name: 'clay', arguments: {} } }),
    }), env(page))
    assert.equal(cold.status, 200)
    assert.equal(cold.headers.get('x-qpu-edge-cache'), 'MISS')
    const etag = cold.headers.get('etag')!
    const warmHits = await Promise.all(Array.from({ length: 16 }, (_, i) =>
      worker.fetch(new Request('https://qpu.uuidna.com/api/mcp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: `stress-${i}`, method: 'tools/call', params: { name: 'clay', arguments: {} } }),
      }), env(page)),
    ))
    for (let i = 0; i < warmHits.length; i += 1) {
      const r = warmHits[i]!
      assert.equal(r.status, 200)
      assert.equal(r.headers.get('x-qpu-edge-cache'), 'HIT')
      assert.equal((await r.json() as { id: string }).id, `stress-${i}`)
    }
    const inv304 = await worker.fetch(new Request('https://qpu.uuidna.com/api/mcp', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json', 'if-none-match': etag },
      body: JSON.stringify({ jsonrpc: '2.0', id: 'inv-304', method: 'tools/call', params: { name: 'clay', arguments: {} } }),
    }), env(page))
    assert.equal(inv304.status, 304)
    assert.equal(inv304.headers.get('x-qpu-involution'), '304')
    ;(globalThis as { caches?: unknown }).caches = { default: { match: async () => { throw new Error('cache-down') }, put: async () => undefined } }
    const cacheFallback = await worker.fetch(new Request('https://qpu.uuidna.com/api/feed'), env(page))
    assert.equal(cacheFallback.status, 200)
    assert.equal(cacheFallback.headers.get('x-qpu-qec-outcome'), 'corrected')
    assert.equal(cacheFallback.headers.get('x-qpu-qec-syndrome'), '010')
  } finally {
    if (prevCaches === undefined) delete (globalThis as { caches?: unknown }).caches
    else (globalThis as { caches?: unknown }).caches = prevCaches
  }

  const aiLiveEnv = {
    ...env(page),
    AI: { run: async (model: string) => ({ model, answers: { ok: { type: 'noul', noul: 0.99 } }, usage: { input_tokens: 10, output_tokens: 4 } }) },
  }
  const aiBurst = await Promise.all(Array.from({ length: 16 }, () =>
    worker.fetch(new Request('https://qpu.uuidna.com/api/ai/research', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pipeline: 'openalex-precedence-triage', state: { theorem: 'textbook_hash_bits' } }) }), aiLiveEnv),
  ))
  for (const r of aiBurst) {
    assert.equal(r.status, 200)
    const j = await r.json() as { executionMode: string; holds: boolean }
    assert.deepEqual([j.executionMode, j.holds], ['live-ai-binding', true])
  }
  const aiMissing = await worker.fetch(new Request('https://qpu.uuidna.com/api/ai/research', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pipeline: 'lead-routing-and-priority' }) }), env(page))
  const aiMissingJson = await aiMissing.json() as { executionMode: string; holds: boolean }
  assert.deepEqual([aiMissing.status, aiMissingJson.executionMode, aiMissingJson.holds], [200, 'plan-only', true])
  const aiThrowEnv = { ...env(page), AI: { run: async () => { throw new Error('ai-down') } } }
  const aiErr = await worker.fetch(new Request('https://qpu.uuidna.com/api/ai/research', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pipeline: 'lead-routing-and-priority' }) }), aiThrowEnv)
  const aiErrJson = await aiErr.json() as { executionMode: string; holds: boolean }
  assert.deepEqual([aiErr.status, aiErrJson.executionMode, aiErrJson.holds], [200, 'ai-binding-error', false])

  await worker.scheduled({}, env(page))

  const stressOk = await worker.fetch(new Request('https://qpu.uuidna.com/api/globals/catalog?view=cloudflare-stress&burst=16'), env(page))
  carries(stressOk, 'cf-stress-ok')
  assert.equal(stressOk.status, 200)
  assert.equal(stressOk.headers.get('x-qpu-cf-stress'), 'pass')
  assert.equal(stressOk.headers.get('cache-control'), 'no-store')
  const stressJson = await stressOk.json() as { holds: boolean; productsTested: number; passedCount: number; failedCount: number }
  assert.deepEqual([stressJson.holds, stressJson.productsTested, stressJson.passedCount, stressJson.failedCount], [true, 10, 10, 0])
  for (const fault of ['pbkdf2-exceeded', 'qfs-tamper'] as const) {
    const bad = await worker.fetch(new Request(`https://qpu.uuidna.com/api/globals/catalog?view=cloudflare-stress&fault=${fault}`), env(page))
    assert.equal(bad.status, 403, fault)
    assert.ok((bad.headers.get('x-qpu-cf-stress') ?? '').startsWith('fail:'), fault)
    assert.equal((await bad.json() as { refused: boolean }).refused, true, fault)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Cloudflare Mailbox DO, Prover DO Container, Email Routing/Sending, and QFS adapters pass concurrency, rate-limit, and dual fault stress */
test('Cloudflare Mailbox DO, Prover DO Container, Email Routing/Sending, and QFS adapters pass concurrency, rate-limit, and dual fault stress', async () => {
  type Row = { seq: number; sender: string; recipient: string | null; text: string; at: number }
  const makeMailbox = () => {
    const rows: Row[] = []
    let nextSeq = 1
    const sql = {
      exec: (query: string, ...args: unknown[]) => {
        if (query.startsWith('CREATE TABLE')) return { one: () => ({}), toArray: () => [] }
        if (query.startsWith('SELECT COUNT(*)')) {
          const cutoff = Number(args[0])
          return { one: () => ({ n: rows.filter((r) => r.at > cutoff).length }), toArray: () => [] }
        }
        if (query.startsWith('INSERT INTO messages')) {
          const seq = nextSeq++
          rows.push({ seq, sender: String(args[0]), recipient: args[1] === null ? null : String(args[1]), text: String(args[2]), at: Number(args[3]) })
          return { one: () => ({ seq }), toArray: () => [{ seq }] }
        }
        if (query.startsWith('DELETE FROM messages')) {
          const minSeq = Number(args[0])
          const minAt = Number(args[1])
          for (let i = rows.length - 1; i >= 0; i -= 1) if (rows[i]!.seq <= minSeq || rows[i]!.at < minAt) rows.splice(i, 1)
          return { one: () => ({}), toArray: () => [] }
        }
        const after = Number(args[0])
        const reader = args[1] === null ? null : String(args[1])
        const limit = Number(args[4])
        const found = rows.filter((r) => r.seq > after && (reader === null || r.recipient === null || r.recipient === reader || r.sender === reader)).slice(0, limit)
        return { one: () => found[0], toArray: () => found }
      },
    }
    const ctx = { blockConcurrencyWhile: (fn: () => Promise<void>) => fn(), storage: { sql } }
    return new workerMod.Mailbox(ctx, {})
  }
  const rooms = new Map<string, ReturnType<typeof makeMailbox>>()
  const mailboxNs = { getByName: (name: string) => { let b = rooms.get(name); if (!b) { b = makeMailbox(); rooms.set(name, b) } return b } } as unknown as Parameters<typeof callMessaging>[0]
  const roomId = 'a'.repeat(64)
  const baseNow = 1_760_000_000_000
  for (let i = 0; i < MAILBOX_LIMITS.perMinute; i += 1) {
    const res = await callMessaging(mailboxNs, 'send', { room: roomId, from: 'agent', text: `msg-${i}` }, baseNow + i)
    assert.equal(Boolean(res.isError), false)
  }
  const recv = await callMessaging(mailboxNs, 'receive', { room: roomId, after: 0, limit: 100 }, baseNow + 100)
  const recvData = (recv as unknown as { structuredContent: { messages: Array<{ seq: number; receipt: { sealed: boolean } }> } }).structuredContent
  assert.equal(recvData.messages.length, MAILBOX_LIMITS.perMinute)
  assert.ok(recvData.messages.every((m, idx) => m.seq === idx + 1 && m.receipt.sealed))
  const rateHit = await callMessaging(mailboxNs, 'send', { room: roomId, from: 'agent', text: 'overflow' }, baseNow + 200)
  assert.equal(rateHit.isError, true)
  assert.equal((rateHit as unknown as { structuredContent: { code: string; retryAfterSeconds: number } }).structuredContent.code, 'limit_reached')
  const badRoom = await callMessaging(mailboxNs, 'send', { room: 'short', from: 'agent', text: 'x' }, baseNow)
  const bigText = await callMessaging(mailboxNs, 'send', { room: roomId, from: 'agent', text: 'x'.repeat(MAILBOX_LIMITS.text + 1) }, baseNow)
  assert.deepEqual([badRoom.isError, bigText.isError], [true, true])

  for (const n of [16, 64, 15000]) {
    const packed = packOf(Array.from({ length: n }, (_, i) => i + 1))
    assert.equal(packHolds(packed), true, `packHolds-${n}`)
    if (n === 15000) assert.equal(new Set(packed).size, 3744)
  }
  assert.ok(proverOf('theorem ok : True := trivial').startsWith('lean-'))
  let startCount = 0
  let proverMode: 'ok' | 'timeout' | 'fail' | 'throw' = 'ok'
  const container = {
    running: false,
    start: () => { startCount += 1; container.running = true },
    setInactivityTimeout: async () => undefined,
    getTcpPort: () => ({
      fetch: async (req: Request | string) => {
        const urlStr = typeof req === 'string' ? req : req.url
        if (urlStr.endsWith('/health')) return new Response('ok', { status: 200 })
        if (proverMode === 'throw') throw new Error('container-down')
        if (proverMode === 'fail') return new Response('boom', { status: 500 })
        if (proverMode === 'timeout') return Response.json({ ok: false, timedOut: true, ms: 1000, messages: [], toolchain: 'lean-test' })
        return Response.json({ ok: true, timedOut: false, ms: 12, messages: [], toolchain: 'lean-test' })
      },
    }),
  }
  const proverDo = new workerMod.Prover({ container, blockConcurrencyWhile: (fn: () => Promise<void>) => fn() }, {})
  const proverNs = { getByName: () => proverDo }
  const leanBurst = await Promise.all(Array.from({ length: 16 }, (_, i) =>
    callProver(proverNs, { source: `def x${i} : Nat := ${i}`, seconds: 5 }),
  ))
  assert.equal(startCount, 1)
  assert.ok(leanBurst.every((r) => !r.isError && (r as unknown as { structuredContent: { ok: boolean; receipt: { sealed: boolean } } }).structuredContent.ok && (r as unknown as { structuredContent: { receipt: { sealed: boolean } } }).structuredContent.receipt.sealed))
  const sorryRes = await callProver(proverNs, { source: 'theorem t : True := by sorry' })
  assert.equal((sorryRes as unknown as { structuredContent: { attestation: { requisites: { kernel: { holds: boolean } } } } }).structuredContent.attestation.requisites.kernel.holds, false)
  proverMode = 'timeout'
  assert.equal((await callProver(proverNs, { source: 'def a : Nat := 1' }) as unknown as { structuredContent: { code: string } }).structuredContent.code, 'time_limit')
  proverMode = 'fail'
  assert.equal((await callProver(proverNs, { source: 'def b : Nat := 1' }) as unknown as { structuredContent: { code: string } }).structuredContent.code, 'prover_failed')
  proverMode = 'throw'
  assert.equal((await callProver(proverNs, { source: 'def c : Nat := 1' }) as unknown as { structuredContent: { code: string } }).structuredContent.code, 'prover_unavailable')
  proverMode = 'ok'
  const guarded = await callProver(proverNs, { source: `def n : Nat := ${TEST_INTEGER_DECIMAL}` })
  assert.equal(guarded.isError, true)
  assert.equal((guarded as unknown as { structuredContent: { code: string } }).structuredContent.code, 'refused')

  const mailRoom = 'b'.repeat(64)
  const makeRawEmail = (i: number, opts: { dmarc?: string; rawSize?: number } = {}) => {
    const bodyText = `Subject: =?UTF-8?B?cXB1?= ${i}\r\nAuthentication-Results: mx; dmarc=${opts.dmarc ?? 'pass'}\r\n\r\nmail-${i}`
    const bytes = new TextEncoder().encode(bodyText)
    const rejected: string[] = []
    return {
      msg: {
        from: 'sender@example.com',
        to: `mail+${mailRoom}@qpu.uuidna.com`,
        headers: { get: (k: string) => (k.toLowerCase() === 'authentication-results' && opts.dmarc ? `mx; dmarc=${opts.dmarc}` : null) },
        raw: new ReadableStream({ start(c) { c.enqueue(bytes); c.close() } }),
        rawSize: opts.rawSize ?? bytes.byteLength,
        setReject: (reason: string) => { rejected.push(reason) },
      },
      rejected,
    }
  }
  const mailEnv = { ...env(page), MAILBOX: mailboxNs }
  const inBurst = Array.from({ length: 16 }, (_, i) => makeRawEmail(i))
  await Promise.all(inBurst.map((m) => worker.email(m.msg, mailEnv)))
  assert.ok(inBurst.every((m) => m.rejected.length === 0))
  const mailRecv = await callMessaging(mailboxNs, 'receive', { room: mailRoom, limit: 100 })
  assert.equal((mailRecv as unknown as { structuredContent: { messages: unknown[] } }).structuredContent.messages.length, 16)
  const badDmarc = makeRawEmail(99, { dmarc: 'fail' })
  await worker.email(badDmarc.msg, mailEnv)
  assert.equal(badDmarc.rejected[0], '550 5.7.1 DMARC fail')
  const tooBig = makeRawEmail(100, { rawSize: 26 * 1024 * 1024 })
  await worker.email(tooBig.msg, mailEnv)
  assert.equal(tooBig.rejected[0], '552 5.3.4 size')
  await assert.rejects(() => worker.email(makeRawEmail(101).msg, { ...env(page), MAILBOX: { getByName: () => ({ post: async () => { throw new Error('do-down') } }) } }), /email_erasure:/)

  const sentHeaders: Array<Record<string, string>> = []
  const emailBinding = { send: async (m: Record<string, unknown>) => { sentHeaders.push(m.headers as Record<string, string>); return { messageId: `id-${sentHeaders.length}` } } }
  const outBurst = await Promise.all(Array.from({ length: 16 }, (_, i) => sendMail(emailBinding, { from: 'ops@qpu.uuidna.com', to: 'team@uuidna.com', subject: `stress-${i}`, text: `ok-${i}` }, baseNow + i)))
  assert.equal(outBurst.every((r) => 'messageId' in r), true)
  assert.equal(sentHeaders.every((h) => Boolean(h['X-QPU-Receipt']) && h['Auto-Submitted'] === 'auto-generated'), true)
  assert.equal((await sendMail(emailBinding, { from: 'ops@qpu.uuidna.com', to: 'team@uuidna.com', subject: 'a\r\nb', text: 'x' }) as { refused: string }).refused, 'crlf')
  assert.equal((await sendMail(emailBinding, { from: 'ops@qpu.uuidna.com', to: 'team@uuidna.com', subject: 're', text: 'x', inReplyToAuto: true }) as { refused: string }).refused, 'loop')
  assert.equal((await sendMail(emailBinding, { from: 'user@evil.invalid', to: 'team@uuidna.com', subject: 'x', text: 'x' }) as { refused: string }).refused, 'domain')
  assert.equal((await sendMail(emailBinding, { from: 'ops@qpu.uuidna.com', to: Array.from({ length: 51 }, (_, i) => `u${i}@uuidna.com`), subject: 'x', text: 'x' }) as { refused: string }).refused, 'recipients')

  const qfs = createQfsInMemoryStore()
  const bucket = new Map<string, Record<string, unknown>>()
  qfs.collections.set('products', bucket)
  for (let i = 0; i < 16; i += 1) {
    const id = uuid(canonicalText({ phase: 'worker-qfs-stress', i }))
    const doc = { id, title: `qfs-${i}` }
    bucket.set(id, doc)
    recordQfsMutation(qfs, 'create', 'products', id, doc)
  }
  assert.equal(verifyQfsStoreIntegrity(qfs).holds, true)
  assert.equal(createQpuPayloadEmailAdapter()({ payload: {} as never }).name, 'qpu-payload-email')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: site builder wires real 10D CAD graphics for all theorem and Lake/Lean products and Worker serves valid CAD SVG and STEP AP242. */
test('site builder wires real 10D CAD graphics for all theorem and Lake/Lean products and Worker serves valid CAD SVG and STEP AP242', async () => {
  const { readFileSync } = await import('node:fs')
  const { enforceStrictCadSvg } = await import('../../../../../../../../8/9/f/f/0/b/a/3/index.ts')
  const { sdkProductRoutes } = await import('../../../../../../../../sdk/index.ts')
  const site = readFileSync('scripts/site.ts', 'utf8')
  for (const needle of [
    'renderProductCadCardHtml',
    'qpuCoreLogoSvg',
    'buildQuantumOsCadModel',
    'data-qpu-all-products-cad="true"',
    'data-qpu-lake-products-cad="true"',
    'api/lake-products/index.json',
    'non-cad-svg-in-html:',
    'lake-manifest.json',
    'lakefile.lean',
  ]) assert.ok(site.includes(needle), `missing site CAD wiring: ${needle}`)
  const firstProduct = sdkProductRoutes()[0]!
  const svgRes = await worker.fetch(new Request(`https://qpu.uuidna.com/api/globals/catalog?view=cad-og&format=svg&uuid=${encodeURIComponent(firstProduct.params.product)}`), env(page))
  carries(svgRes, 'cad-og-svg')
  assert.equal(svgRes.status, 200)
  assert.match(svgRes.headers.get('content-type') ?? '', /^image\/svg\+xml/i)
  const svgBody = await svgRes.text()
  assert.equal(enforceStrictCadSvg(svgBody).holds, true)
  const stepRes = await worker.fetch(new Request(`https://qpu.uuidna.com/api/globals/catalog?view=cad-og&format=step&uuid=${encodeURIComponent(firstProduct.params.product)}`), env(page))
  carries(stepRes, 'cad-og-step')
  assert.equal(stepRes.status, 200)
  const stepBody = await stepRes.text()
  assert.ok(stepBody.includes('ISO-10303-21') && stepBody.includes('AP242'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Worker redirects qpu.uuidna.com HTML routes to qpu.psg.bg with 301 for SEO compliance while keeping API and MCP on qpu.uuidna.com */
test("Worker redirects qpu.uuidna.com HTML routes to qpu.psg.bg with 301 for SEO compliance while keeping API and MCP on qpu.uuidna.com", async () => {
  const { THEOREM_BY_HANDLE, sdkFindById } = await import("../../../../../../../../sdk/index.ts")
  const sfRedir = await worker.fetch(new Request("https://qpu.uuidna.com/storefront?cat=pqc", { headers: { accept: "text/html" } }), env(page))
  carries(sfRedir, "seo-301-sf")
  assert.equal(sfRedir.status, 301)
  assert.equal(sfRedir.headers.get("location"), "https://qpu.psg.bg/storefront?cat=pqc")
  assert.equal(sfRedir.headers.get("x-qpu-seo-redirect"), "qpu.uuidna.com->qpu.psg.bg")
  assert.equal(sfRedir.headers.get("vary"), "Host")
  const headRedir = await worker.fetch(new Request("https://qpu.uuidna.com/", { method: "HEAD", headers: { accept: "text/html" } }), env(page))
  assert.equal(headRedir.status, 301)
  assert.equal(headRedir.headers.get("location"), "https://qpu.psg.bg/")
  const firstHandleEntry = [...THEOREM_BY_HANDLE.entries()].find(([, v]) => sdkFindById("products", v.key)?.id)
  assert.ok(firstHandleEntry)
  const [sampleHandle, sampleVal] = firstHandleEntry!
  const sampleId = sdkFindById("products", sampleVal.key)!.id
  const phBackend = await worker.fetch(new Request("https://qpu.uuidna.com/products/" + sampleHandle), env(page))
  assert.equal(phBackend.status, 301)
  assert.equal(phBackend.headers.get("location"), "https://qpu.psg.bg/catalog/" + sampleId)
  const phFrontend = await worker.fetch(new Request("https://qpu.psg.bg/products/" + sampleHandle), env(page))
  assert.equal(phFrontend.status, 301)
  assert.equal(phFrontend.headers.get("location"), "/catalog/" + sampleId)
  assert.equal((await worker.fetch(new Request("https://qpu.uuidna.com/api/feed"), env(page))).status, 200)
  assert.equal((await worker.fetch(new Request("https://qpu.uuidna.com/robots.txt"), env(page))).status, 200)
  assert.equal((await worker.fetch(new Request("https://qpu.uuidna.com/.well-known/mta-sts.txt"), env(page))).status, 200)
  assert.equal((await worker.fetch(new Request("https://qpu.uuidna.com/mcp", { method: "POST", headers: { "content-type": "application/json", accept: "application/json", host: "qpu.uuidna.com" }, body: JSON.stringify({ jsonrpc: "2.0", id: 99, method: "tools/list", params: {} }) }), env(page))).status, 200)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Worker rewrites sitemap and robots.txt origins to match the request host */
test("Worker rewrites sitemap and robots.txt origins to match the request host", async () => {
  const xmlSample = ["<?xml version=\"1.0\" encoding=\"UTF-8\"?>", "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">", "<url><loc>https://qpu.psg.bg/</loc></url>", "<url><loc>https://qpu.psg.bg/releases</loc></url>", "</urlset>"].join("\n")
  const idxSample = ["<?xml version=\"1.0\" encoding=\"UTF-8\"?>", "<sitemapindex xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">", "<sitemap><loc>https://qpu.psg.bg/sitemap-agencies.xml</loc></sitemap>", "<sitemap><loc>https://qpu.psg.bg/sitemap.xml</loc></sitemap>", "</sitemapindex>"].join("\n")
  const robotsSample = ["User-agent: *", "Allow: /", "", "Sitemap: https://qpu.psg.bg/sitemap-index.xml"].join("\n")
  const mapEnv = (body: string, ct: string) => env(() => new Response(body, { status: 200, headers: { "content-type": ct, "etag": "\"static\"", "content-length": String(body.length) } }))
  for (const host of ["qpu.psg.bg", "qpu.uuidna.com", "preview.example.org"] as const) {
    const rMap = await worker.fetch(new Request(`https://${host}/sitemap.xml`), mapEnv(xmlSample, "application/xml"))
    carries(rMap, `sitemap-${host}`)
    assert.equal(rMap.status, 200)
    assert.equal(rMap.headers.get("vary"), "Host")
    assert.equal(rMap.headers.get("x-qpu-sitemap-host"), host)
    assert.equal(rMap.headers.get("x-qpu-sitemap-origin"), `https://${host}`)
    assert.equal(rMap.headers.get("etag"), null)
    const txtMap = await rMap.text()
    assert.ok(txtMap.includes("xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\""))
    assert.ok(txtMap.includes(`<loc>https://${host}/</loc>`))
    assert.ok(txtMap.includes(`<loc>https://${host}/releases</loc>`))
    const rIdx = await worker.fetch(new Request(`https://${host}/sitemap-index.xml`), mapEnv(idxSample, "application/xml"))
    assert.ok((await rIdx.text()).includes(`<loc>https://${host}/sitemap-agencies.xml</loc>`))
    const rAg = await worker.fetch(new Request(`https://${host}/sitemap-agencies.xml`), mapEnv(xmlSample, "application/xml"))
    assert.ok((await rAg.text()).includes(`<loc>https://${host}/releases</loc>`))
    const rRob = await worker.fetch(new Request(`https://${host}/robots.txt`), mapEnv(robotsSample, "text/plain"))
    assert.ok((await rRob.text()).includes(`Sitemap: https://${host}/sitemap-index.xml`))
  }
  const rHdr = await worker.fetch(new Request("https://qpu.psg.bg/sitemap.xml", { headers: { host: "custom-tenant.bg" } }), mapEnv(xmlSample, "application/xml"))
  assert.equal(rHdr.headers.get("x-qpu-sitemap-host"), "custom-tenant.bg")
  assert.ok((await rHdr.text()).includes("<loc>https://custom-tenant.bg/releases</loc>"))
  const rBadHdr = await worker.fetch(new Request("https://qpu.psg.bg/sitemap.xml", { headers: { host: "evil.test/path?x=1" } }), mapEnv(xmlSample, "application/xml"))
  assert.equal(rBadHdr.headers.get("x-qpu-sitemap-host"), "qpu.psg.bg")
  assert.ok((await rBadHdr.text()).includes("<loc>https://qpu.psg.bg/releases</loc>"))
  const rHead = await worker.fetch(new Request("https://qpu.uuidna.com/sitemap.xml", { method: "HEAD" }), mapEnv(xmlSample, "application/xml"))
  assert.equal(rHead.status, 200)
  assert.equal(rHead.headers.get("vary"), "Host")
  assert.equal(rHead.headers.get("x-qpu-sitemap-host"), "qpu.uuidna.com")
  assert.equal(rHead.headers.get("content-type"), "application/xml; charset=utf-8")
  assert.equal(await rHead.text(), "")
})
