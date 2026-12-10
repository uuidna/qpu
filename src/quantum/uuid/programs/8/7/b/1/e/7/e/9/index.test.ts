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
  const site = readFileSync('docs/.vitepress/config.ts', 'utf8')
  assert.match(site, /^import \{ SECURITY_HEADERS \} from '\.\.\/\.\.\/src\/quantum\/uuid\/programs\/d\/e\/a\/3\/e\/d\/e\/1\/index\.ts'$/m)
  assert.ok(site.includes("out('_headers', [\n      '/*', ...Object.entries(SECURITY_HEADERS).map(([name, value]) => `  ${name}: ${value}`), '',\n"), 'the first rule of _headers')
})
