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

registerHooks({ resolve: (specifier, context, next) => (specifier === 'cloudflare:workers' ? { url: 'data:text/javascript,export class DurableObject {}', shortCircuit: true } : next(specifier, context)) })
const worker = (await import(new URL('./index.ts', import.meta.url).href) as { default: { fetch: (request: Request, env: Record<string, unknown>) => Promise<Response> } }).default

// the static assets as Cloudflare hands them to the Worker: an answer whose headers cannot be changed in place
const page = () => { const r = new Response('page', { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate' } }); r.headers.set = r.headers.append = () => { throw new TypeError('immutable') }; return r }
const env = (answer: () => Response) => ({ ASSETS: { fetch: async () => answer() } })
const carries = (response: Response, at: string) => { for (const [name, value] of Object.entries(SECURITY_HEADERS)) assert.equal(response.headers.get(name), value, `${at}: ${name}`) }

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every answer of the Worker leaves with each header of Config.securityHeaders, its status, body and other headers kept. */
test('every answer of the Worker leaves with each header of Config.securityHeaders, its status, body and other headers kept', async () => {
  assert.ok(Object.keys(SECURITY_HEADERS).length > 0)
  // a browser at the home page: the Worker is run first and hands the request to the static assets
  const home = await worker.fetch(new Request('https://qpu.uuidna.com/', { headers: { accept: 'text/html' } }), env(page))
  carries(home, 'home')
  assert.deepEqual([home.status, home.headers.get('content-type'), home.headers.get('cache-control'), await home.text()], [200, 'text/html; charset=utf-8', 'public, max-age=0, must-revalidate', 'page'])
  // the security audit's own check (no-sniff) reads this header on every reply
  assert.equal(home.headers.get('x-content-type-options'), 'nosniff')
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
  const thrown = await worker.fetch(new Request('https://qpu.uuidna.com/missing-page'), env(() => { throw new Error('secret-stack-detail-must-not-leak') }))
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
  const htmlRes = await worker.fetch(new Request('https://qpu.uuidna.com/agencies/eu/cert-eu', { headers: { accept: 'text/html' } }), env(miss))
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
  const bgHtmlRes = await worker.fetch(new Request('https://qpu.uuidna.com/agencies/eu/cert-eu', { headers: { accept: 'text/html', 'accept-language': 'bg-BG,bg;q=0.9' } }), env(miss))
  const bgHtml = await bgHtmlRes.text()
  assert.ok(bgHtml.includes('data-qpu-dialect="bg-BG"'))
  const jsonRes = await worker.fetch(new Request('https://qpu.uuidna.com/agencies/eu/cert-eu', { headers: { accept: 'application/json' } }), env(miss))
  carries(jsonRes, 'nested-entry-json')
  assert.equal(jsonRes.status, 200)
  assert.ok((jsonRes.headers.get('content-type') ?? '').includes('application/json'))
  const payload = await jsonRes.json() as { holds: boolean; answers: unknown[]; seo: { holds: boolean; score: number } }
  assert.equal(payload.holds, true)
  assert.ok(payload.answers.length >= 6 && payload.seo.holds && payload.seo.score === 100)
  const badSlug = await worker.fetch(new Request('https://qpu.uuidna.com/Agencies/BadSlug', { headers: { accept: 'text/html' } }), env(miss))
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
