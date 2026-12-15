// ISO/IEC/IEEE 29119-3 test cases for the Worker's own handler: every answer it gives, whichever door answered, leaves with the headers of
// Config.securityHeaders. The entry imports Cloudflare's runtime (cloudflare:workers), which Node does not hold, so that one module is
// resolved to a class of the same name before the entry is loaded; everything else is the code the Worker runs. The entry is loaded by its
// address beside this file, so the Node typecheck, which leaves the entry and its Durable Objects to the Worker's own, does not follow it.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { SECURITY_HEADERS } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'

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
})
