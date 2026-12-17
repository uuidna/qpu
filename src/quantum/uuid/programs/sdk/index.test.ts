// Harmonized Payload + VitePress + Cloudflare SDK conformance tests: Lean-generated schemas, live computations, theorem entanglements and Worker routing.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  CATALOG_COLLECTIONS,
  CATALOG_VARIANT_TYPES,
  MODEL_TOOL_FORMS,
  SDK_API_PREFIX,
  SDK_COLLECTIONS,
  SDK_GLOBALS,
  WORKER_ROUTES,
  advancePublishingWorkflow,
  createQpuSdk,
  isSdkRequest,
  modelTools,
  payloadUiManifest,
  sdkCollection,
  sdkCompute,
  sdkFindById,
  sdkInteract,
  sdkMcpTools,
  sdkProductRoutes,
  sdkSummary,
  serveSdk,
} from './index.ts'
import { createQuantumWallet, issueProductEntitlement, SUPPORTED_PAYLOAD_LOCALES } from './payload/index.ts'
import { ALL_PAYLOAD_COLLECTION_SLUGS, DEFAULT_FAIL_CLOSED_ROLE, issueInternalKernelToken, PLUGIN_COLLECTIONS } from './payload/runtime/index.ts'
import { TEST_INTEGER_DECIMAL } from '../b/1/c/2/3/6/2/1/index.ts'
import { quantumOsBrowserRuntimeScript } from '../8/9/f/f/0/b/a/3/index.ts'
import { auditZeroManualOverrides } from '../shadcn/create/index.ts'
import { checkAccessibility } from '../5/b/3/0/7/9/e/2/index.ts'
import { isMcp, gateMcpRpcRequest, serveMcp } from '../7/6/a/e/5/0/3/9/index.ts'
import { quantumOs, quantumPivot } from '../e/7/a/6/d/5/2/2/index.ts'
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { THEOREMS } from '../3/f/0/e/7/a/6/f/index.ts'
import { TOOLBOXES } from '../3/8/5/9/0/2/0/f/index.ts'
import { ISO_CLAUSES, ISO_STANDARDS } from '../b/4/2/5/4/0/d/7/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Lean generates the SDK collections, variant types and Cloudflare Worker routes as one consistent contract. */
test('Lean generates the SDK collections, variant types and Cloudflare Worker routes as one consistent contract', () => {
  assert.deepEqual([...CATALOG_COLLECTIONS], ['variantTypes', 'variantOptions', 'products', 'variants'])
  assert.deepEqual([...CATALOG_VARIANT_TYPES], ['example', 'witness', 'entanglement', 'duality', 'useCase'])
  assert.deepEqual([...SDK_COLLECTIONS], ['variantTypes', 'variantOptions', 'products', 'variants', 'computations', 'standards', 'clauses'])
  assert.deepEqual([...SDK_GLOBALS], ['catalog', 'payload-ui', 'pipeline', 'clay-duality', 'clay-1000bit', 'google', 'mcp-tools'])
  assert.deepEqual([...WORKER_ROUTES], ['/', '/mcp', '/api/*', '/.well-known/*'])
  assert.equal(SDK_API_PREFIX, '/api')
  const summary = sdkSummary()
  assert.equal(summary.collections.products, THEOREMS.length)
  assert.equal(summary.collections.standards, ISO_STANDARDS.length)
  assert.equal(summary.collections.clauses, ISO_CLAUSES.length)
  assert.ok(summary.collections.computations > 0)
  assert.ok(summary.entanglements > 0)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Cloudflare Worker SDK routing cleanly separates MCP, server-card static assets, Payload REST collections and VitePress pages. */
test('Cloudflare Worker SDK routing cleanly separates MCP, server-card static assets, Payload REST collections and VitePress pages', async () => {
  const req = (path: string, method = 'GET') => new Request(`https://qpu.uuidna.com${path}`, { method })
  // MCP routes stay on serveMcp, never hijacked by serveSdk
  assert.equal(isMcp(req('/api/mcp', 'POST')), true)
  assert.equal(isSdkRequest(req('/api/mcp', 'POST')), false)
  // Static MCP Server Card falls through to ASSETS
  assert.equal(isMcp(req('/api/mcp/server-card', 'GET')), false)
  assert.equal(isSdkRequest(req('/api/mcp/server-card', 'GET')), false)
  // Static VitePress pages fall through to ASSETS
  assert.equal(isSdkRequest(req('/', 'GET')), false)
  assert.equal(isSdkRequest(req('/catalog/', 'GET')), false)
  // Standard Payload package routes (collections and globals) route through serveSdk; bespoke manual routes are rejected
  for (const col of SDK_COLLECTIONS) assert.equal(isSdkRequest(req(`/api/${col}`)), true, col)
  for (const g of SDK_GLOBALS) {
    assert.equal(isSdkRequest(req(`/api/globals/${g}`)), true, g)
    assert.equal(isSdkRequest(req(`/api/globals/${g}`, 'POST')), true, g)
  }
  assert.equal(isSdkRequest(req('/api/computations', 'POST')), true)
  // Bespoke non-Payload routes are NOT routed by serveSdk
  for (const custom of ['/api/catalog', '/api/payload-ui', '/api/pipeline', '/api/pipeline/run', '/api/google/discovery', '/api/mcp-tools']) {
    assert.equal(isSdkRequest(req(custom)), false, custom)
  }
  assert.equal(isSdkRequest(req('/api/computations/entangle', 'POST')), false)
  assert.equal(isSdkRequest(req('/api/computations/metrics', 'POST')), false)
  // CORS preflight answers 204
  const preflight = await serveSdk(req('/api/computations', 'OPTIONS'))
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('access-control-allow-origin'), '*')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: createQpuSdk serves standard Payload collections, globals, and MCP UI connector through serveSdk and serveMcp. */
test('createQpuSdk serves standard Payload collections, globals, and MCP UI connector through serveSdk and serveMcp', async () => {
  const fetcher: typeof fetch = (input, init) => {
    const req = new Request(input, init)
    if (!isMcp(req)) return serveSdk(req)
    const headers = new Headers(req.headers)
    if (!headers.has('host')) headers.set('host', new URL(req.url).host)
    return serveMcp(new Request(req, { headers }), {})
  }
  const client = createQpuSdk('https://qpu.uuidna.com', fetcher)
  for (const col of SDK_COLLECTIONS) {
    const page = await client.find({ collection: col, page: 1, limit: 5 })
    assert.equal(page.page, 1)
    assert.equal(page.limit, 5)
    assert.ok(page.totalDocs > 0, col)
    assert.ok(page.docs.length > 0 && page.docs.length <= 5, col)
    assert.deepEqual(page.docs.map((d) => d.id), sdkCollection(col, 1, 5).docs.map((d) => d.id), col)
  }

  // findByID resolves products by theorem key or sealed UUID with joined variants, entanglements and MCP tools
  const byKey = await client.findByID({ collection: 'products', id: 'Advantage.advantage_unbounded' })
  const byId = await client.findByID({ collection: 'products', id: byKey.id })
  assert.equal(byId.id, byKey.id)
  assert.equal(byId.vitepressPath, `/catalog/${byKey.id}`)
  assert.ok(Array.isArray(byId.entanglements) && byId.entanglements.length > 0)
  assert.ok(Array.isArray(byId.mcpTools) && byId.mcpTools.length > 0)
  assert.deepEqual(byId.id, sdkFindById('products', byKey.id)?.id)

  // standard Payload create on computations collection
  const computed = await client.create({ collection: 'computations', data: { tool: 'fold', arguments: { qubits: 4 } } }) as Record<string, unknown>
  const direct = await sdkCompute('fold', { qubits: 4 })
  assert.equal(computed.id, direct.id)
  assert.equal(computed.tool, 'fold')
  assert.equal(computed.vitepressPath, '/mcp/crypto')
  assert.ok(computed.result && typeof computed.result === 'object')

  // standard Payload create for theorem entanglement interaction
  const interacted = await client.create({ collection: 'computations', data: { source: 'Advantage.advantage_unbounded', target: 'Advantage.two_pow_le_space' } }) as Record<string, unknown>
  const directInteract = sdkInteract('Advantage.advantage_unbounded', 'Advantage.two_pow_le_space')
  assert.equal(interacted.entangled, true)
  assert.equal(interacted.direct, true)
  assert.deepEqual(interacted.receipt, directInteract.receipt)

  // standard Payload findGlobal on mcp-tools matches sdkMcpTools
  const tools = await client.findGlobal({ slug: 'mcp-tools', query: { product: 'Advantage.advantage_unbounded', page: 1, limit: 20 } }) as { totalDocs: number; docs: { kind: string; targetTheorem?: string }[] }
  assert.equal(tools.totalDocs, sdkMcpTools('Advantage.advantage_unbounded', 1, 20).totalDocs)
  assert.ok(tools.docs.some((t) => t.kind === 'entanglement' && t.targetTheorem === 'Advantage.two_pow_le_space'))

  // MCP serves strictly as the live connector over /api/mcp
  const mcpReply = await client.mcp('tools/call', { name: 'fold', arguments: { qubits: 4 } }) as { result?: { structuredContent?: Record<string, unknown> } }
  assert.ok(mcpReply.result?.structuredContent)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: VitePress product routes match the exact Payload product ids, entanglements and client MCP tool names. */
test('VitePress product routes match the exact Payload product ids, entanglements and client MCP tool names', () => {
  const routes = sdkProductRoutes()
  assert.equal(routes.length, THEOREMS.length)
  const sample = routes.find((r) => r.params.theorem === 'Advantage.advantage_unbounded')
  assert.ok(sample)
  const doc = sdkFindById('products', 'Advantage.advantage_unbounded')!
  assert.equal(sample.params.product, doc.id)
  assert.equal(Number(sample.params.entanglements), doc.entanglementCount)
  assert.equal(Number(sample.params.entanglements), (doc.entanglements as unknown[]).length)
  assert.ok(sample.content.includes('## entanglements'))
  assert.ok(sample.content.includes('Advantage.two_pow_le_space'))
  assert.ok(sample.content.includes('/api/computations'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Quantum OS consolidates all layers into one fractal pivot with zero source code entropy. */
test('Quantum OS consolidates all layers into one fractal pivot with zero source code entropy', () => {
  const pivot = quantumPivot()
  assert.equal(pivot.registerQubits, 122)
  assert.equal(pivot.rows.length, 7)
  assert.deepEqual(pivot.rows.map((r) => r.scale.split(' · ')[1]), ['register', 'kernel', 'catalog', 'entanglements', 'sdk', 'cloudflare', 'iso'])
  assert.equal(quantumOs.kernel.theorems, THEOREMS.length)
  assert.equal(quantumOs.kernel.sorry, 0)
  const tracked = execFileSync('git', ['ls-files', 'src/quantum', 'scripts'], { encoding: 'utf8' }).split('\n').filter(Boolean)
  const paths = [...new Set([...tracked, 'src/quantum/uuid/programs/sdk/index.ts', 'src/quantum/uuid/programs/sdk/index.ts'])].filter(quantumOs.kernel.stableSource)
  const files = Object.fromEntries(paths.map((p) => [p, readFileSync(p, 'utf8')]))
  const stability = quantumOs.kernel.stable(files)
  assert.equal(stability.stable, true, JSON.stringify(stability.entropy))
  assert.equal(stability.release, 'allowed')
  assert.equal(stability.entropy.leads, 0)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: QPU serves Google API Discovery v1, Gemini function declarations, OpenAPI 3.1 and live receipt enhancement through standard Payload global /api/globals/google. */
test('QPU serves Google API Discovery v1, Gemini function declarations, OpenAPI 3.1 and live receipt enhancement through standard Payload global /api/globals/google', async () => {
  const get = async (path: string) => {
    const req = new Request(`https://qpu.uuidna.com${path}`)
    assert.equal(isSdkRequest(req), true, path)
    const res = await serveSdk(req)
    assert.equal(res.status, 200, path)
    return res.json() as Promise<Record<string, any>>
  }
  const disc = await get('/api/globals/google?view=discovery')
  assert.equal(disc.kind, 'discovery#restDescription')
  assert.equal(disc.discoveryVersion, 'v1')
  assert.equal(disc.servicePath, 'api/')
  assert.ok(disc.resources.computations && disc.resources.globals && disc.resources.products && disc.resources.mcp)

  const gemini = await get('/api/globals/google?view=gemini-tools')
  assert.equal(gemini.standard, 'gemini-function-declarations')
  assert.ok(gemini.count > 0 && gemini.tools[0].functionDeclarations.length === gemini.count)
  assert.ok(gemini.tools[0].functionDeclarations.every((d: { parameters: { type: string } }) => d.parameters.type === 'OBJECT'))

  const productGemini = await get('/api/globals/google?view=gemini-tools&product=Advantage.advantage_unbounded')
  assert.ok(productGemini.count > 0)
  assert.ok(productGemini.tools[0].functionDeclarations.some((d: { name: string }) => d.name.startsWith('entangle_')))

  const openapi = await get('/api/globals/google?view=openapi')
  assert.equal(openapi.openapi, '3.1.0')
  assert.ok(openapi.paths['/api/globals/google'] && openapi.paths['/api/computations'] && openapi.paths['/api/products/{id}'])

  const integrations = await get('/api/globals/google?view=integrations')
  assert.equal(integrations.phase, 'google-integrations')
  assert.ok(integrations.surfaces.length >= 6)
  assert.ok(integrations.registeredGoogleEndpoints.length > 0)

  const enhancedRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/google', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      api: 'gemini.generateContent',
      payload: { model: 'gemini-2.5-pro', input: 'verify' },
      theorem: 'Advantage.advantage_unbounded',
      targetTheorem: 'Advantage.two_pow_le_space',
    }),
  }))
  assert.equal(enhancedRes.status, 200)
  const enhanced = await enhancedRes.json() as Record<string, any>
  assert.equal(enhanced.phase, 'google-enhanced')
  assert.equal(enhanced.sealed, true)
  assert.equal(enhanced.sha256.length, 64)
  assert.equal(enhanced.interaction.entangled, true)
  assert.equal(enhanced.interaction.direct, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: one tool list is declared in the form each model's API documents, under one source address, paged, and deferred only where the vendor documents deferral. */
test('one tool list is declared in the form each model\'s API documents, under one source address, paged, and deferred only where the vendor documents deferral', async () => {
  const get = async (path: string) => {
    const req = new Request(`https://qpu.uuidna.com${path}`)
    assert.equal(isSdkRequest(req), true, path)
    const res = await serveSdk(req)
    assert.equal(res.status, 200, path)
    return res.json() as Promise<Record<string, any>>
  }
  const kernel = TOOLBOXES.flatMap((b) => b.tools), names = kernel.map((t) => t.name), schema = (name: string) => JSON.parse(JSON.stringify(kernel.find((t) => t.name === name)!.inputSchema))
  const answers: Record<string, Record<string, any>> = {}
  for (const form of MODEL_TOOL_FORMS) answers[form] = await get(`/api/globals/mcp-tools?form=${form}`)
  // one source: every form counts the same tools and names the same address for the list it was written from, and its own for what it wrote
  for (const form of MODEL_TOOL_FORMS) assert.deepEqual([answers[form]!.standard, answers[form]!.form, answers[form]!.totalDocs, answers[form]!.source], ['model-tool-declarations', form, names.length, answers.anthropic!.source], form)
  assert.equal(new Set(MODEL_TOOL_FORMS.map((form) => answers[form]!.address)).size, MODEL_TOOL_FORMS.length)
  // each in its vendor's own keys, the schema the tool's own
  const a = answers.anthropic!.tools[0]
  assert.deepEqual([Object.keys(a).sort(), a.name, a.input_schema], [['description', 'input_schema', 'name'], names[0], schema(names[0]!)])
  const r = answers['openai-responses']!.tools[0]
  assert.deepEqual([Object.keys(r).sort(), r.type, r.name, r.strict, r.parameters], [['description', 'name', 'parameters', 'strict', 'type'], 'function', names[0], false, schema(names[0]!)])
  const c = answers['openai-chat']!.tools[0]
  assert.deepEqual([Object.keys(c).sort(), c.type, Object.keys(c.function).sort(), c.function.name], [['function', 'type'], 'function', ['description', 'name', 'parameters'], names[0]])
  const b = answers['bedrock-converse']!.toolConfig.tools[0].toolSpec
  assert.deepEqual([Object.keys(b).sort(), b.name, b.inputSchema], [['description', 'inputSchema', 'name'], names[0], { json: schema(names[0]!) }])
  assert.deepEqual([answers.gemini!.tools[0].functionDeclarations.length, answers.gemini!.tools[0].functionDeclarations[0].parameters.type], [names.length, 'OBJECT'])
  assert.deepEqual(answers.antigravity!.server, { type: 'http', name: 'qpu', url: 'https://qpu.uuidna.com/api/mcp', enabled_tools: names })
  // every name is one its vendor accepts: Anthropic's ^[a-zA-Z0-9_-]{1,128}$, and Bedrock's [a-zA-Z0-9_-]+ of 1 to 64, the narrowest
  for (const name of names) assert.match(name, /^[a-zA-Z0-9_-]{1,64}$/)
  // a page of them: how many a model holds at once is the caller's, and a page is smaller than the whole
  const second = await get('/api/globals/mcp-tools?form=anthropic&limit=20&page=2')
  assert.deepEqual([second.tools.length, second.tools[0].name, second.page, second.limit, second.totalPages, second.hasNextPage, second.nextPage, second.source],
    [20, names[20], 2, 20, Math.ceil(names.length / 20), names.length > 40, names.length > 40 ? 3 : null, answers.anthropic!.source])
  assert.ok(second.bytes < answers.anthropic!.bytes && answers.anthropic!.bytes === JSON.stringify({ tools: answers.anthropic!.tools }).length)
  // deferred where the vendor documents it: its own search tool stays loaded and every other tool is marked; a form with no deferral says so
  const claude = await get('/api/globals/mcp-tools?form=anthropic&defer=true'), openai = await get('/api/globals/mcp-tools?form=openai-responses&defer=true'), bedrock = await get('/api/globals/mcp-tools?form=bedrock-converse&defer=true')
  assert.deepEqual([claude.deferred, claude.tools[0], claude.tools.length, claude.tools.slice(1).every((t: { defer_loading?: boolean }) => t.defer_loading === true)], [true, { type: 'tool_search_tool_regex_20251119', name: 'tool_search_tool_regex' }, names.length + 1, true])
  assert.deepEqual([openai.deferred, openai.tools[0], openai.tools.slice(1).every((t: { defer_loading?: boolean }) => t.defer_loading === true)], [true, { type: 'tool_search' }, true])
  assert.deepEqual([bedrock.deferred, bedrock.toolConfig.tools.length, JSON.stringify(bedrock).includes('defer_loading')], [false, names.length, false])
  // a product's tools in the same forms, and a form nobody documents refused by the list of those that are
  const product = await get('/api/globals/mcp-tools?form=openai-chat&product=Advantage.advantage_unbounded')
  assert.ok(product.totalDocs > 0 && product.product === 'Advantage.advantage_unbounded' && product.tools.some((t: { function: { name: string } }) => t.function.name.startsWith('entangle_')) && product.source !== answers.anthropic!.source)
  const refused = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/mcp-tools?form=telepathy'))
  assert.deepEqual([refused.status, ((await refused.json()) as { error: string }).error], [400, 'request-failed'])
  assert.throws(() => modelTools('telepathy'), { message: `form: ${MODEL_TOOL_FORMS.join(', ')}` })
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Post-Quantum Payload UI manifest covers all Lean-configured Payload UI possibilities, collections, globals, blocks and NIST PQC algorithms through standard Payload global /api/globals/payload-ui. */
test('Post-Quantum Payload UI manifest covers all Lean-configured Payload UI possibilities, collections, globals, blocks and NIST PQC algorithms through standard Payload global /api/globals/payload-ui', async () => {
  const req = new Request('https://qpu.uuidna.com/api/globals/payload-ui')
  assert.equal(isSdkRequest(req), true)
  const res = await serveSdk(req)
  assert.equal(res.status, 200)
  const ui = await res.json() as Record<string, any>
  assert.equal(ui.phase, 'payload-ui')
  assert.equal(ui.coverage.percent, 100)
  assert.equal(ui.coverage.total, quantumOs.sdk.payloadUiPossibilities.length)
  assert.equal(ui.collections.length, SDK_COLLECTIONS.length)
  assert.deepEqual(ui.globals, [...SDK_GLOBALS])
  assert.equal(ui.admin.studioPath, '/studio')
  assert.equal(ui.admin.plugins.length, 9)
  assert.equal(ui.blocks.length, 8)
  assert.deepEqual(ui.pqc.algorithms, [...quantumOs.sdk.pqcAlgorithms])
  assert.equal(ui.pqc.register.free, 122)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Autonomous online pipeline, Clay duality, and 1000-bit factoring are served through standard Payload globals. */
test('Autonomous online pipeline, Clay duality, and 1000-bit factoring are served through standard Payload globals', async () => {
  const manifestReq = new Request('https://qpu.uuidna.com/api/globals/pipeline')
  assert.equal(isSdkRequest(manifestReq), true)
  const manifestRes = await serveSdk(manifestReq)
  assert.equal(manifestRes.status, 200)
  const manifest = await manifestRes.json() as Record<string, any>
  assert.equal(manifest.phase, 'pipeline')
  assert.equal(manifest.autonomous, true)
  assert.equal(manifest.stages.length, 8)
  assert.ok(new Set(manifest.onlineEndpoints).has('https://qpu.uuidna.com/studio'))
  assert.ok(new Set(manifest.onlineEndpoints).has('https://qpu.uuidna.com/api/globals/pipeline'))

  const runRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/pipeline', { method: 'POST' }))
  assert.equal(runRes.status, 200)
  const receipt = await runRes.json() as Record<string, any>
  assert.equal(receipt.phase, 'pipeline-run')
  assert.equal(receipt.autonomous, true)
  assert.equal(receipt.holds, true)
  assert.equal(receipt.passed, 7)
  assert.equal(receipt.total, 7)
  assert.equal(receipt.sealed, true)
  assert.equal(receipt.stages.some((s: { id: string; passed: boolean }) => s.id === 'gqai-challenges' && s.passed), true)
  assert.equal(receipt.sha256.length, 64)

  const clayRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/clay-duality'))
  assert.equal(clayRes.status, 200)
  const clay = await clayRes.json() as Record<string, any>
  assert.equal(clay.phase, 'clay-duality')
  assert.equal(clay.driver, 'clay_wings')
  assert.ok(clay.superpositions >= 39)
  assert.deepEqual(clay.dualityPoles, ['primal', 'dual'])
  assert.equal(clay.primal.proverVerdict, 'accept')
  assert.equal(clay.dual.proverVerdict, 'reject')

  const c1000Res = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/clay-1000bit?page=1&limit=10'))
  assert.equal(c1000Res.status, 200)
  const c1000 = await c1000Res.json() as Record<string, any>
  assert.equal(c1000.phase, 'clay-1000bit')
  assert.equal(c1000.bits, 1000)
  assert.equal(c1000.totalProducts, 327680)
  assert.equal(c1000.bellPairs, 136)
  assert.equal(c1000.ghzTrinities, 680)
  assert.equal(c1000.totalVariants, 5243696)
  assert.equal(c1000.docs.length, 10)
  assert.equal(c1000.docs.every((d: { exact: boolean; variants: unknown[] }) => d.exact && d.variants.length === 16), true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: createQpuSdk accelerates repeated and batched MCP calls via 304 ETag involution and serves universal audits for any audit and client type. */
test('createQpuSdk accelerates repeated and batched MCP calls via 304 ETag involution and serves universal audits for any audit and client type', async () => {
  let networkStatuses: number[] = []
  const fetcher: typeof fetch = async (input, init) => {
    const req = new Request(input, init)
    if (!isMcp(req)) return serveSdk(req)
    const headers = new Headers(req.headers)
    if (!headers.has('host')) headers.set('host', new URL(req.url).host)
    const res = await serveMcp(new Request(req, { headers }), {})
    networkStatuses.push(res.status)
    return res
  }
  const client = createQpuSdk('https://qpu.uuidna.com', fetcher)

  const first = await client.mcp('tools/call', { name: 'clay', arguments: {} }) as { id: unknown; result?: { structuredContent?: unknown } }
  const second = await client.mcp('tools/call', { name: 'clay', arguments: {} }) as { id: unknown; result?: { structuredContent?: unknown } }
  assert.deepEqual(networkStatuses, [200, 304])
  assert.deepEqual(second.result?.structuredContent, first.result?.structuredContent)

  const batch = await client.mcpBatch([
    { method: 'tools/call', params: { name: 'clay', arguments: {} } },
    { method: 'tools/call', params: { name: 'fold', arguments: { qubits: 4 } } },
    { method: 'tools/list', params: {} },
  ])
  assert.equal(batch.batchSize, 3)
  assert.equal(batch.cacheHits, 1)
  assert.equal(batch.results.length, 3)
  assert.ok(batch.speedup > 0)

  const euAiRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=universal-audit&type=eu-ai-act&clientType=legal-regulatory'))
  assert.equal(euAiRes.status, 200)
  const euAi = await euAiRes.json() as { phase: string; resolvedEngines: string[]; clientProfile: { id: string; recognizedProfile: boolean }; accepted: boolean; holds: boolean; uuidna: { bases: number; watsonCrickReflectionHolds: boolean } }
  assert.equal(euAi.phase, 'universal-audit')
  assert.equal(euAi.clientProfile.id, 'legal-regulatory')
  assert.equal(euAi.clientProfile.recognizedProfile, true)
  assert.equal(euAi.accepted, true)
  assert.equal(euAi.holds, true)
  assert.equal(euAi.uuidna.bases, 64)
  assert.equal(euAi.uuidna.watsonCrickReflectionHolds, true)
  assert.ok(euAi.resolvedEngines.includes('cnsa-3.0'))

  const postRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      view: 'universal-audit',
      type: 'custom-board-compliance',
      clientType: 'spacecraft-flight-computer',
      controls: [{ id: 'ctrl-1', standard: 'DO-178C', passed: true, evidence: 'kernel-verified' }],
    }),
  }))
  assert.equal(postRes.status, 200)
  const customAudit = await postRes.json() as { clientProfile: { id: string; recognizedProfile: boolean }; allClean: boolean; holds: boolean; counts: { controls: number; failedControls: number } }
  assert.equal(customAudit.clientProfile.id, 'spacecraft-flight-computer')
  assert.equal(customAudit.clientProfile.recognizedProfile, false)
  assert.equal(customAudit.counts.controls, 1)
  assert.equal(customAudit.counts.failedControls, 0)
  assert.equal(customAudit.holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: isSdkRequest routes all M5 /api/* endpoints and serveSdk enforces fail-closed collection RBAC, redirect sharing revocation, multiplayer anti-forgery, double-torus navigation, and quantum-clock anti-bypass. */
test('isSdkRequest routes all M5 /api/* endpoints and serveSdk enforces fail-closed collection RBAC, redirect sharing revocation, multiplayer anti-forgery, double-torus navigation, and quantum-clock anti-bypass', async () => {
  const origin = 'https://qpu.uuidna.com'
  const adminTok = 'qpu-test-admin-token-0123456789abcdef'
  const adminEnv = { QPU_ADMIN_TOKEN: adminTok }

  // 1. isSdkRequest routing for all M5 endpoints
  const sdkRoutes: readonly { method: string; path: string; expected: boolean }[] = [
    { method: 'GET', path: '/api/search?q=fips', expected: true },
    { method: 'POST', path: '/api/search', expected: true },
    { method: 'POST', path: '/api/chat', expected: true },
    { method: 'POST', path: '/api/sandbox/evaluate', expected: true },
    { method: 'POST', path: '/api/enterprise/multiplayer', expected: true },
    { method: 'GET', path: '/api/redirects/share?from=%2Fgo%2Fx', expected: true },
    { method: 'POST', path: '/api/redirects/share', expected: true },
    { method: 'DELETE', path: '/api/redirects/share?shareId=x', expected: true },
    { method: 'GET', path: '/api/codemod', expected: true },
    { method: 'POST', path: '/api/codemod', expected: true },
    { method: 'GET', path: '/api/torus/navigate', expected: true },
    { method: 'POST', path: '/api/torus/navigate', expected: true },
    { method: 'GET', path: '/api/globals/catalog', expected: true },
    { method: 'POST', path: '/api/mcp', expected: false },
  ]
  for (const r of sdkRoutes) {
    assert.equal(isSdkRequest(new Request(`${origin}${r.path}`, { method: r.method })), r.expected, `${r.method} ${r.path}`)
  }

  // 2. POST /api/<collection> fails closed on unauthenticated, untrusted overrideAccess, and disallowed .md writes
  const unauthColPost = await serveSdk(new Request(`${origin}/api/products`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ id: 'p-unauth', title: 'Unauth', theorem: 'Advantage.advantage_unbounded', module: 'Qpu.General.Advantage', statement: 'x' }),
  }))
  assert.equal(unauthColPost.status, 403)

  const overrideColPost = await serveSdk(new Request(`${origin}/api/products`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ id: 'p-ovr', title: 'Ovr', overrideAccess: true, skipProseGate: true }),
  }), adminEnv)
  assert.equal(overrideColPost.status, 403)

  const mdWriteColPost = await serveSdk(new Request(`${origin}/api/products`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ id: 'p-md', title: 'Md', files: [{ path: '.agents/skills/qpu/SKILL.md' }] }),
  }), adminEnv)
  assert.equal(mdWriteColPost.status, 403)

  const okColPost = await serveSdk(new Request(`${origin}/api/computations`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      id: 'comp-safe',
      slug: 'comp-safe',
      tool: 'clay',
      arguments: {},
      nowMs: 1,
      nowSeconds: 1,
    }),
  }))
  assert.equal(okColPost.status, 200)

  const okAuthProduct = await serveSdk(new Request(`${origin}/api/products`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({
      id: 'prod-auth-ok',
      slug: 'prod-auth-ok',
      title: 'Authenticated Product',
      theorem: 'Advantage.advantage_unbounded',
      module: 'Qpu.General.Advantage',
      statement: 'Advantage statement',
      nowMs: 1,
      issuedAt: 2,
    }),
  }), adminEnv)
  assert.equal(okAuthProduct.status, 201)
  const okAuthJson = await okAuthProduct.json() as { quantumClock: { rejectedClientClockOverrides: string[]; nowMs: number } }
  assert.deepEqual(okAuthJson.quantumClock.rejectedClientClockOverrides, ['nowMs', 'issuedAt'])
  assert.ok(okAuthJson.quantumClock.nowMs > 1_700_000_000_000)

  // 3. /api/redirects/share RBAC, spoofed Referer ignored, clock anti-bypass, and immediate 403 after DELETE revocation
  const unauthRedirect = await serveSdk(new Request(`${origin}/api/redirects/share`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', referer: 'https://qpu.uuidna.com/admin' },
    body: JSON.stringify({ from: '/go/unauth', to: { type: 'custom', url: '/catalog/fips-203' } }),
  }))
  assert.equal(unauthRedirect.status, 403)

  const createdRedirect = await serveSdk(new Request(`${origin}/api/redirects/share`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}`, referer: 'https://spoofed.example/admin' },
    body: JSON.stringify({
      from: '/go/m5-share',
      to: { type: 'custom', url: '/catalog/fips-203' },
      ttlSeconds: 300,
      issuedAt: 1,
      expiresAt: 9_999_999_999,
    }),
  }), adminEnv)
  assert.equal(createdRedirect.status, 201)
  const shareJson = await createdRedirect.json() as {
    allowed: boolean
    shareId: string
    shareToken: string
    rejectedClockOverrides: string[]
  }
  assert.equal(shareJson.allowed, true)
  assert.deepEqual(shareJson.rejectedClockOverrides, ['issuedAt', 'expiresAt'])

  const resolvedShare = await serveSdk(new Request(`${origin}/api/redirects/share?shareId=${encodeURIComponent(shareJson.shareId)}&token=${encodeURIComponent(shareJson.shareToken)}`, {
    headers: { referer: 'https://spoofed.example/fake' },
  }))
  assert.equal(resolvedShare.status, 200)
  const resolvedJson = await resolvedShare.json() as { allowed: boolean; ignoredRefererHeader: string }
  assert.equal(resolvedJson.allowed, true)
  assert.equal(resolvedJson.ignoredRefererHeader, 'https://spoofed.example/fake')

  const revokeDenied = await serveSdk(new Request(`${origin}/api/redirects/share?shareId=${encodeURIComponent(shareJson.shareId)}`, {
    method: 'DELETE',
  }))
  assert.equal(revokeDenied.status, 403)

  const revokedOk = await serveSdk(new Request(`${origin}/api/redirects/share?shareId=${encodeURIComponent(shareJson.shareId)}`, {
    method: 'DELETE',
    headers: { authorization: `Bearer ${adminTok}` },
  }), adminEnv)
  assert.equal(revokedOk.status, 200)

  const afterRevoke = await serveSdk(new Request(`${origin}/api/redirects/share?shareId=${encodeURIComponent(shareJson.shareId)}&token=${encodeURIComponent(shareJson.shareToken)}`))
  assert.equal(afterRevoke.status, 403)
  assert.equal(((await afterRevoke.json()) as { reason: string }).reason, 'share-revoked')

  // 4. /api/enterprise/multiplayer anti-forgery (overrideAccess, negative/skew lamportClock, actor spoofing, clock overrides)
  const mpOverride = await serveSdk(new Request(`${origin}/api/enterprise/multiplayer`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ docId: 'd1', base: {}, overrideAccess: true }),
  }))
  assert.equal(mpOverride.status, 403)

  const mpBadClock = await serveSdk(new Request(`${origin}/api/enterprise/multiplayer`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ docId: 'd1', base: {}, lamportClock: -5 }),
  }), adminEnv)
  assert.equal(mpBadClock.status, 400)

  const mpSpoof = await serveSdk(new Request(`${origin}/api/enterprise/multiplayer`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({
      docId: 'd-spoof',
      base: { id: 'd-spoof', title: 'orig' },
      locks: { locked: 'env-admin' },
      edits: [{ actor: 'evil-impersonator', field: 'title', value: 'hacked', lamportClock: 1 }],
      nowMs: 1,
      nowSeconds: 1,
    }),
  }), adminEnv)
  assert.equal(mpSpoof.status, 200)
  const mpSpoofJson = await mpSpoof.json() as { allowed: boolean; reason: string; quantumClock: { rejectedClientClockOverrides: string[] } }
  assert.equal(mpSpoofJson.allowed, false)
  assert.equal(mpSpoofJson.reason, 'actor-spoofing-denied')
  assert.deepEqual(mpSpoofJson.quantumClock.rejectedClientClockOverrides, ['nowMs', 'nowSeconds'])

  // 5. /api/torus/navigate normalized 8-octant superposition & step/collapse
  const torusGet = await serveSdk(new Request(`${origin}/api/torus/navigate?theorem=Advantage.advantage_unbounded&nowMs=1&nowSeconds=1`))
  assert.equal(torusGet.status, 200)
  const torusState = await torusGet.json() as { amplitudes: unknown[]; normResidual: number; rejectedClientClockOverrides: string[] }
  assert.equal(torusState.amplitudes.length, 8)
  assert.ok(torusState.normResidual <= 1e-12)
  assert.deepEqual(torusState.rejectedClientClockOverrides, ['nowMs', 'nowSeconds'])

  const torusStep = await serveSdk(new Request(`${origin}/api/torus/navigate`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ action: 'step', state: torusState, targetOctant: 'S2', issuedAt: 1 }),
  }))
  assert.equal(torusStep.status, 200)
  const steppedState = await torusStep.json() as { step: number; normResidual: number; rejectedClientClockOverrides: string[] }
  assert.equal(steppedState.step, 1)
  assert.ok(steppedState.normResidual <= 1e-12)
  assert.ok(steppedState.rejectedClientClockOverrides.includes('issuedAt'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: serveMcp and gateMcpRpcRequest enforce fail-closed RBAC, sandbox path/override guards, and client clock parameter stripping on /api/mcp. */
test('serveMcp and gateMcpRpcRequest enforce fail-closed RBAC, sandbox path/override guards, and client clock parameter stripping on /api/mcp', async () => {
  const url = 'https://qpu.uuidna.com/api/mcp'

  // Forged role header rejected at /api/mcp
  const forgedRoleRes = await serveMcp(new Request(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json', 'x-qpu-role': 'admin' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'clay', arguments: {} } }),
  }), {})
  assert.equal(forgedRoleRes.status, 403)

  // Unauthenticated write tool ('step') rejected at /api/mcp
  const unauthWriteRes = await serveMcp(new Request(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'step', arguments: { path: '../../etc/passwd' } } }),
  }), {})
  assert.equal(unauthWriteRes.status, 403)

  // overrideAccess: true inside MCP tools/call arguments rejected
  const overrideGate = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'clay', arguments: { overrideAccess: true } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(overrideGate.allowed, false)
  assert.equal(overrideGate.status, 403)

  // Safe read-only call succeeds and strips untrusted client clock overrides
  const cleanGate = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'clay', arguments: { nowMs: 1, nowSeconds: 1, issuedAt: 1, expiresAt: 2 } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(cleanGate.allowed, true)
  assert.equal(cleanGate.status, 200)
  const sanitizedArgs = ((cleanGate.sanitizedRpc as { params: { arguments: Record<string, unknown> } }).params.arguments)
  assert.equal('nowMs' in sanitizedArgs, false)
  assert.equal('nowSeconds' in sanitizedArgs, false)
  assert.equal('issuedAt' in sanitizedArgs, false)
  assert.equal('expiresAt' in sanitizedArgs, false)

  // Issue #618 positive: read-only static-analysis audit allows large (>64 KiB) entropy payloads with <script and leaks corpora
  const largeScriptSource = `export const JsonLd = () => '<script type="application/ld+json">{}</script>' // ${'x'.repeat(70_000)}`
  const largeAuditGate = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'audit', arguments: { entropy: { 'src/app/page.tsx': largeScriptSource } } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(largeAuditGate.allowed, true)
  assert.equal(largeAuditGate.status, 200)

  const leaksAuditGate = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 6, method: 'tools/call', params: { name: 'audit', arguments: { leaks: { texts: { 'package.json': '{"note":"aws_secret_access_key sample"}' } } } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(leaksAuditGate.allowed, true)
  assert.equal(leaksAuditGate.status, 200)

  // Issue #618 negative: overrideAccess, path traversal, apply:true, forged role, and non-audit >64 KiB / <script remain denied
  const auditOverrideGate = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 7, method: 'tools/call', params: { name: 'audit', arguments: { overrideAccess: true, entropy: { 'a.ts': 'export const a = 1' } } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(auditOverrideGate.allowed, false)
  assert.equal(auditOverrideGate.status, 403)

  const auditPathGate = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 8, method: 'tools/call', params: { name: 'audit', arguments: { path: '../../etc/passwd', entropy: { 'a.ts': 'export const a = 1' } } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(auditPathGate.allowed, false)
  assert.equal(auditPathGate.status, 403)

  const auditWriteFlagGate = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 9, method: 'tools/call', params: { name: 'audit', arguments: { apply: true, entropy: { 'a.ts': largeScriptSource } } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(auditWriteFlagGate.allowed, false)
  assert.equal(auditWriteFlagGate.status, 403)

  const forgedAuditRes = await serveMcp(new Request(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json', 'x-qpu-role': 'admin' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 10, method: 'tools/call', params: { name: 'audit', arguments: { entropy: { 'a.ts': 'export const a = 1' } } } }),
  }), {})
  assert.equal(forgedAuditRes.status, 403)

  const nonAuditScriptGate = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 11, method: 'tools/call', params: { name: 'clay', arguments: { note: '<script>alert(1)</script>' } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(nonAuditScriptGate.allowed, false)
  assert.equal(nonAuditScriptGate.status, 403)

  const nonAuditLargeGate = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 12, method: 'tools/call', params: { name: 'clay', arguments: { note: 'x'.repeat(70_000) } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(nonAuditLargeGate.allowed, false)
  assert.equal(nonAuditLargeGate.status, 403)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: isSdkRequest routes /api/admin and /api/admin/workspace, and Admin UI HTTP endpoints enforce fail-closed RBAC, posture checks, and rollback actor/override anti-spoofing. */
test('isSdkRequest routes /api/admin and /api/admin/workspace, and Admin UI HTTP endpoints enforce fail-closed RBAC, posture checks, and rollback actor/override anti-spoofing', async () => {
  const origin = 'https://qpu.uuidna.com'
  const adminTok = 'm6-admin-token-001'
  const adminEnv = { QPU_ADMIN_TOKEN: adminTok, QPU_ADMIN_ACTOR: 'env-admin' }

  // 1. isSdkRequest matches /api/admin and /api/admin/workspace
  assert.equal(isSdkRequest(new Request(`${origin}/api/admin`, { method: 'GET' })), true)
  assert.equal(isSdkRequest(new Request(`${origin}/api/admin/workspace`, { method: 'GET' })), true)
  assert.equal(isSdkRequest(new Request(`${origin}/api/admin/workspace`, { method: 'POST' })), true)

  // 2. GET /api/globals/catalog?view=admin returns read-only guest workspace projection with clock overrides stripped
  const catalogAdminRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=admin&nowMs=1&expiresAt=9999999999`))
  assert.equal(catalogAdminRes.status, 200)
  const catalogAdmin = await catalogAdminRes.json() as {
    phase: string
    posture: { role: string; canMutate: boolean; restrictedCollectionsHidden: boolean }
    clock: { rejectedClientClockOverrides: string[] }
  }
  assert.equal(catalogAdmin.phase, 'payload-admin-workspace')
  assert.equal(catalogAdmin.posture.role, 'guest-reader')
  assert.equal(catalogAdmin.posture.canMutate, false)
  assert.equal(catalogAdmin.posture.restrictedCollectionsHidden, true)
  assert.deepEqual(catalogAdmin.clock.rejectedClientClockOverrides, ['nowMs', 'expiresAt'])

  // 3. GET /api/admin/workspace fails closed on restricted collections and unsafe previewUrl
  const guestWorkspaceRes = await serveSdk(new Request(`${origin}/api/admin/workspace?collection=products`))
  assert.equal(guestWorkspaceRes.status, 200)
  assert.equal(guestWorkspaceRes.headers.get('x-payload-rbac-role'), 'guest-reader')
  assert.equal(guestWorkspaceRes.headers.get('x-payload-admin-ui'), 'QPU-Studio-4.0.0-beta.14')

  const guestRestrictedRes = await serveSdk(new Request(`${origin}/api/admin/workspace?collection=audit-events`))
  assert.equal(guestRestrictedRes.status, 403)

  const badPreviewRes = await serveSdk(new Request(`${origin}/api/admin/workspace?previewUrl=https://evil.example/steal`, {
    headers: { authorization: `Bearer ${adminTok}` },
  }), adminEnv)
  assert.equal(badPreviewRes.status, 403)

  // 4. POST /api/admin/workspace enforces RBAC + posture on JSON body (overrideAccess, path traversal, .md write)
  const postOverrideRes = await serveSdk(new Request(`${origin}/api/admin/workspace`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ action: 'update', collection: 'pages', overrideAccess: true }),
  }), adminEnv)
  assert.equal(postOverrideRes.status, 403)

  const postMdRes = await serveSdk(new Request(`${origin}/api/admin/workspace`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ action: 'update', collection: 'pages', path: 'docs/pwn.md' }),
  }), adminEnv)
  assert.equal(postMdRes.status, 403)

  const postCleanRes = await serveSdk(new Request(`${origin}/api/admin/workspace`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ action: 'inspect', collection: 'products', previewUrl: `${origin}/catalog/fips-203` }),
  }), adminEnv)
  assert.equal(postCleanRes.status, 200)

  // 5. POST /api/enterprise/audit rollback denies unauthenticated / actor-spoofed / missing-actor requests (never 'admin')
  const unauthRollback = await serveSdk(new Request(`${origin}/api/enterprise/audit`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      events: [{ collection: 'pages', docId: 'p1', actor: 'guest-reader', after: { title: 'a' } }],
      rollback: { collection: 'pages', docId: 'p1', targetSeq: 0 },
    }),
  }))
  assert.equal(unauthRollback.status, 403)
  const unauthRollbackJson = await unauthRollback.json() as { error: string; actor: string }
  assert.equal(unauthRollbackJson.error, 'rollback-access-denied')
  assert.equal(unauthRollbackJson.actor, 'guest-reader')

  const spoofRollback = await serveSdk(new Request(`${origin}/api/enterprise/audit`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({
      events: [{ collection: 'pages', docId: 'p1', actor: 'env-admin', after: { title: 'a' } }],
      rollback: { collection: 'pages', docId: 'p1', targetSeq: 0, actor: 'forged-admin' },
    }),
  }), adminEnv)
  assert.equal(spoofRollback.status, 403)
  const spoofRollbackJson = await spoofRollback.json() as { error: string }
  assert.equal(spoofRollbackJson.error, 'rollback-actor-spoof-refused')

  // 6. /api/enterprise/visual and /api/enterprise/workflow reject unauthenticated, XSS, .md, and open-redirect payloads
  const visualGuest = await serveSdk(new Request(`${origin}/api/enterprise/visual`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ collection: 'products', patches: [{ field: 'title', value: 'ok' }] }),
  }))
  assert.equal(visualGuest.status, 403)

  const visualXss = await serveSdk(new Request(`${origin}/api/enterprise/visual`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ collection: 'pages', previewUrl: 'javascript:alert(1)', patches: [{ field: 'html', value: '<script>1</script>' }] }),
  }), adminEnv)
  assert.equal(visualXss.status, 403)

  const workflowGuest = await serveSdk(new Request(`${origin}/api/enterprise/workflow`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ collection: 'pages', docId: 'p1', action: 'publish' }),
  }))
  assert.equal(workflowGuest.status, 403)

  const workflowMd = await serveSdk(new Request(`${origin}/api/enterprise/workflow`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ collection: 'pages', docId: 'p1', action: 'publish', exportPath: 'README.md' }),
  }), adminEnv)
  assert.equal(workflowMd.status, 403)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: serveSdk and serveMcp cover wallets, template install, hardware dispatch, i18n speech/animation, grants, qos/bidirectional/psg-compliance views, codemod apply, role escalation denial, Mcp-Protocol-Version CORS, and Cache-Control no-store. */
test('serveSdk and serveMcp cover wallets, template install, hardware dispatch, i18n speech/animation, grants, qos/bidirectional/psg-compliance views, codemod apply, role escalation denial, Mcp-Protocol-Version CORS, and Cache-Control no-store', async () => {
  const origin = 'https://qpu.uuidna.com'
  const adminTok = 'sdk-pass6-admin-token-01'
  const adminEnv = { QPU_ADMIN_TOKEN: adminTok, QPU_ADMIN_ACTOR: 'pass6-admin' }

  // 1. Route recognition for new endpoints
  for (const [method, path] of [
    ['GET', '/api/wallets'],
    ['POST', '/api/wallets'],
    ['POST', '/api/templates/install'],
    ['POST', '/api/hardware/dispatch'],
    ['GET', '/api/i18n/speak'],
    ['POST', '/api/i18n/speak'],
    ['GET', '/api/grants'],
    ['POST', '/api/grants'],
  ] as const) {
    assert.equal(isSdkRequest(new Request(`${origin}${path}`, { method })), true, `${method} ${path} should match isSdkRequest`)
  }

  // 2. x-qpu-role header escalation rejected with 403 and Cache-Control: no-store
  const escRes = await serveSdk(new Request(`${origin}/api/wallets`, {
    method: 'GET',
    headers: { 'x-qpu-role': 'admin' },
  }))
  assert.equal(escRes.status, 403)
  assert.equal(escRes.headers.get('cache-control'), 'no-store')

  // 3. Unauthenticated /api/wallets & POST /api/globals/catalog denied (403, no-store)
  const unauthWallets = await serveSdk(new Request(`${origin}/api/wallets`, { method: 'GET' }))
  assert.equal(unauthWallets.status, 403)
  assert.equal(unauthWallets.headers.get('cache-control'), 'no-store')

  const unauthGlobalMut = await serveSdk(new Request(`${origin}/api/globals/catalog`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ mutation: true, data: { title: 'hijack' } }),
  }))
  assert.equal(unauthGlobalMut.status, 403)
  assert.equal(unauthGlobalMut.headers.get('cache-control'), 'no-store')

  // 4. Authenticated /api/wallets create -> credit -> debit -> reconcile
  const wCreate = await serveSdk(new Request(`${origin}/api/wallets`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ action: 'create', id: 'w-http-1', initialCoins: 4, idempotencyKey: 'http-init-1', nowMs: 1 }),
  }), adminEnv)
  assert.equal(wCreate.status, 201)
  assert.equal(wCreate.headers.get('cache-control'), 'no-store')
  const wCreatedJson = await wCreate.json() as { ok: boolean; wallet: { coinBalance: number; tokenBalance: number }; rejectedClientClockOverrides: string[] }
  assert.equal(wCreatedJson.ok, true)
  assert.equal(wCreatedJson.wallet.coinBalance, 4)
  assert.deepEqual(wCreatedJson.rejectedClientClockOverrides, ['nowMs'])

  const wCredit = await serveSdk(new Request(`${origin}/api/wallets`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ action: 'credit', walletId: 'w-http-1', coinsAmount: 1, idempotencyKey: 'http-cred-1' }),
  }), adminEnv)
  assert.equal(wCredit.status, 200)
  assert.equal(((await wCredit.json()) as { wallet: { coinBalance: number } }).wallet.coinBalance, 5)

  const wDebit = await serveSdk(new Request(`${origin}/api/wallets`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ action: 'debit', walletId: 'w-http-1', tokensAmount: 122, idempotencyKey: 'http-deb-1' }),
  }), adminEnv)
  assert.equal(wDebit.status, 200)
  assert.equal(((await wDebit.json()) as { wallet: { coinBalance: number } }).wallet.coinBalance, 4)

  const wReconcile = await serveSdk(new Request(`${origin}/api/wallets?walletId=w-http-1&reconcile=true`, {
    method: 'GET',
    headers: { authorization: `Bearer ${adminTok}` },
  }), adminEnv)
  assert.equal(wReconcile.status, 200)
  assert.equal(wReconcile.headers.get('cache-control'), 'no-store')
  assert.equal(((await wReconcile.json()) as { valid: boolean }).valid, true)

  // 5. /api/templates/install enforces auth & role, installs psg-cloudflare preset into QFS
  const unauthTemplate = await serveSdk(new Request(`${origin}/api/templates/install`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ template: 'psg-cloudflare' }),
  }))
  assert.equal(unauthTemplate.status, 403)

  const authTemplate = await serveSdk(new Request(`${origin}/api/templates/install`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ template: 'psg-cloudflare' }),
  }), adminEnv)
  assert.equal(authTemplate.status, 201)
  const tplJson = await authTemplate.json() as { installed: boolean; qfsBacked: boolean; holds: boolean; qfsIntegrity: { holds: boolean } }
  assert.equal(tplJson.installed, true)
  assert.equal(tplJson.qfsBacked, true)
  assert.equal(tplJson.holds, true)
  assert.equal(tplJson.qfsIntegrity.holds, true)

  // 6. /api/hardware/dispatch (public dispatch + auth gate when walletId provided)
  const hwPublic = await serveSdk(new Request(`${origin}/api/hardware/dispatch`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ task: 'double-torus-probe', units: 1 }),
  }))
  assert.equal(hwPublic.status, 200)
  const hwJson = await hwPublic.json() as { cpuOnly: boolean; activeLanesCount: number; holds: boolean }
  assert.equal(hwJson.cpuOnly, false)
  assert.equal(hwJson.activeLanesCount, 6)
  assert.equal(hwJson.holds, true)

  const hwUnauthWallet = await serveSdk(new Request(`${origin}/api/hardware/dispatch`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ task: 'billed-probe', walletId: 'w-http-1' }),
  }))
  assert.equal(hwUnauthWallet.status, 403)

  // 7. /api/i18n/speak & /api/grants
  const speakRes = await serveSdk(new Request(`${origin}/api/i18n/speak?dialect=bg-BG-shopski&text=Quantum+verified`))
  assert.equal(speakRes.status, 200)
  assert.equal(speakRes.headers.get('content-language'), 'bg-BG-shopski')
  const speakJson = await speakRes.json() as { dialect: string; animation: { keyframes: unknown[] }; holds: boolean }
  assert.equal(speakJson.dialect, 'bg-BG-shopski')
  assert.equal(speakJson.animation.keyframes.length, 4)
  assert.equal(speakJson.holds, true)

  const speakPostXss = await serveSdk(new Request(`${origin}/api/i18n/speak`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ dialect: 'cu-Glag', text: '<script>xss</script>' }),
  }))
  assert.equal(speakPostXss.status, 403)

  const speakPostRes = await serveSdk(new Request(`${origin}/api/i18n/speak`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ dialect: 'cu-Glag', text: '</emphasis> & "quote"', data: { title: 'Quantum product' } }),
  }))
  assert.equal(speakPostRes.status, 200)
  const speakPostJson = await speakPostRes.json() as { speech: { ssml: string }; localizedDoc: { locale: string } }
  assert.equal(speakPostJson.speech.ssml.includes('&lt;/emphasis&gt;'), true)
  assert.equal(speakPostJson.localizedDoc.locale, 'cu')

  const grantsRead = await serveSdk(new Request(`${origin}/api/grants?region=EU`))
  assert.equal(grantsRead.status, 200)
  const grantsUnauthPersist = await serveSdk(new Request(`${origin}/api/grants`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ persist: true, region: 'EU' }),
  }))
  assert.equal(grantsUnauthPersist.status, 403)

  // 8. Catalog views: qos, hardware, bidirectional, psg-compliance, grants
  for (const view of ['qos', 'hardware', 'bidirectional', 'psg-compliance', 'grants'] as const) {
    const vRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=${view}`))
    assert.equal(vRes.status, 200, `?view=${view} should return 200`)
    const vJson = await vRes.json() as Record<string, unknown>
    assert.ok(vJson, `?view=${view} payload present`)
  }

  // 9. POST /api/codemod (unauthenticated apply refused 403; authenticated apply invokes runPayloadCodemodPlan)
  const unauthCodemod = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ apply: true }),
  }))
  assert.equal(unauthCodemod.status, 403)

  const authCodemod = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ apply: true, nowMs: 1 }),
  }), adminEnv)
  assert.equal(authCodemod.status, 200)
  assert.equal(authCodemod.headers.get('cache-control'), 'no-store')
  const cmJson = await authCodemod.json() as { holds: boolean; rejectedClockOverrides: string[] }
  assert.equal(cmJson.holds, true)
  assert.deepEqual(cmJson.rejectedClockOverrides, ['nowMs'])

  // 10. Mcp-Protocol-Version CORS header exposed by serveMcp
  const mcpOptions = await serveMcp(new Request(`${origin}/api/mcp`, { method: 'OPTIONS' }), {})
  assert.equal(mcpOptions.status, 204)
  assert.ok(mcpOptions.headers.get('access-control-allow-headers')?.includes('Mcp-Protocol-Version'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Batch A and B security hardening enforces token-only DELETE redirect revocation, verified-token workflow skipRateLimit, gated POST /api/computations/stripe/ai, no-store on codemod/admin, and fail-closed QuantumOS VM controls. */
test('Batch A and B security hardening enforces token-only DELETE redirect revocation, verified-token workflow skipRateLimit, gated POST /api/computations/stripe/ai, no-store on codemod/admin, and fail-closed QuantumOS VM controls', async () => {
  const origin = 'https://qpu.uuidna.com'
  const adminTok = 'batch-ab-admin-tok-01'
  const adminEnv = { QPU_ADMIN_TOKEN: adminTok, QPU_ADMIN_ACTOR: 'batch-ab-admin' }

  // 1. DELETE /api/redirects/share?token=... (without shareId) revokes share and causes immediate 403 on GET
  const createdShare = await serveSdk(new Request(`${origin}/api/redirects/share`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ from: '/go/token-only-del', to: { type: 'custom', url: '/catalog/fips-203' }, ttlSeconds: 300 }),
  }), adminEnv)
  assert.equal(createdShare.status, 201)
  const shareRec = await createdShare.json() as { shareId: string; shareToken: string }

  const beforeGet = await serveSdk(new Request(`${origin}/api/redirects/share?shareId=${encodeURIComponent(shareRec.shareId)}&token=${encodeURIComponent(shareRec.shareToken)}`, {
    headers: { authorization: `Bearer ${adminTok}` },
  }), adminEnv)
  assert.equal(beforeGet.status, 200)

  const tokenOnlyDelete = await serveSdk(new Request(`${origin}/api/redirects/share?token=${encodeURIComponent(shareRec.shareToken)}`, {
    method: 'DELETE',
    headers: { authorization: `Bearer ${adminTok}` },
  }), adminEnv)
  assert.equal(tokenOnlyDelete.status, 200)
  const delJson = await tokenOnlyDelete.json() as { revoked: boolean; invalidatedTags: string[] }
  assert.equal(delJson.revoked, true)
  assert.ok(delJson.invalidatedTags.includes(`redirects:${shareRec.shareId}`))

  const afterTokenDelete = await serveSdk(new Request(`${origin}/api/redirects/share?shareId=${encodeURIComponent(shareRec.shareId)}&token=${encodeURIComponent(shareRec.shareToken)}`, {
    headers: { authorization: `Bearer ${adminTok}` },
  }), adminEnv)
  assert.equal(afterTokenDelete.status, 403)
  assert.equal(((await afterTokenDelete.json()) as { reason: string }).reason, 'share-revoked')

  // 2. advancePublishingWorkflow fails closed without role/token, honors skipRateLimit ONLY with verified kernel token
  const wfNoRole = advancePublishingWorkflow({
    docId: 'wf-1',
    from: 'draft',
    to: 'in-review',
    authorId: 'a1',
    actorId: 'a1',
  })
  assert.equal(wfNoRole.role, DEFAULT_FAIL_CLOSED_ROLE)
  assert.equal(wfNoRole.accepted, false)
  assert.equal(wfNoRole.reason, 'workflow-role-denied')

  const wfUnauthAdmin = advancePublishingWorkflow({
    docId: 'd',
    from: 'draft',
    to: 'in-review',
    authorId: 'a',
    actorId: 'b',
    role: 'admin',
    context: { rbacRole: 'admin' },
    skipRateLimit: true,
  })
  assert.equal(wfUnauthAdmin.accepted, false)
  assert.equal(wfUnauthAdmin.role, 'guest-reader')
  assert.equal(wfUnauthAdmin.reason, 'workflow-role-denied')

  assert.throws(
    () => advancePublishingWorkflow({
      docId: 'wf-2',
      from: 'draft',
      to: 'in-review',
      authorId: 'a1',
      actorId: 'a1',
      role: 'editor',
      user: { id: 'a1', role: 'editor' },
      skipRateLimit: true,
      context: { overrideAccess: true, systemKernelToken: 'a'.repeat(96) },
    }),
    /payload-sandbox-denied:privilege-escalation-refused/,
  )
  const wfNoTokenSkip = advancePublishingWorkflow({
    docId: 'wf-2b',
    from: 'draft',
    to: 'in-review',
    authorId: 'a1',
    actorId: 'a1',
    role: 'editor',
    user: { id: 'a1', role: 'editor' },
    skipRateLimit: true,
  })
  assert.equal(wfNoTokenSkip.accepted, true)

  const wfVerifiedSkip = advancePublishingWorkflow({
    docId: 'wf-3',
    from: 'draft',
    to: 'in-review',
    authorId: 'a1',
    actorId: 'a1',
    role: 'editor',
    user: { id: 'a1', role: 'editor' },
    skipRateLimit: true,
    context: { overrideAccess: true, systemKernelToken: issueInternalKernelToken() },
  })
  assert.equal(wfVerifiedSkip.accepted, true)

  // 3. Unauthenticated POST /api/computations rejects mutating/privileged body.tool; stripe/checkout & ai/research enforce requireSdkGate
  const compMutDenied = await serveSdk(new Request(`${origin}/api/computations`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ tool: 'step', arguments: { step: 'test' } }),
  }))
  assert.equal(compMutDenied.status, 403)
  assert.equal(((await compMutDenied.json()) as { error: string }).error, 'computation-tool-denied')

  const stripeForged = await serveSdk(new Request(`${origin}/api/stripe/checkout`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-qpu-role': 'admin' },
    body: JSON.stringify({ product: 'qpu-domain', overrideAccess: true }),
  }))
  assert.equal(stripeForged.status, 403)

  const aiXssDenied = await serveSdk(new Request(`${origin}/api/ai/research`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ query: '<script>alert(1)</script>' }),
  }))
  assert.equal(aiXssDenied.status, 403)

  // 4. GET /api/codemod and POST /api/admin/workspace include Cache-Control: no-store
  const getCodemod = await serveSdk(new Request(`${origin}/api/codemod`, { method: 'GET' }))
  assert.equal(getCodemod.status, 200)
  assert.equal(getCodemod.headers.get('cache-control'), 'no-store')

  const postAdminWs = await serveSdk(new Request(`${origin}/api/admin/workspace`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ action: 'inspect', collection: 'products' }),
  }), adminEnv)
  assert.equal(postAdminWs.status, 200)
  assert.equal(postAdminWs.headers.get('cache-control'), 'no-store')

  // 5. QuantumOS VM runtime security controls
  const runtimeJs = quantumOsBrowserRuntimeScript()
  const g: Record<string, unknown> = {}
  const fn = new Function('globalThis', `${runtimeJs}; return globalThis.QuantumOS;`)
  const qos = fn(g) as {
    templates: { install: (spec: Record<string, unknown>) => { installed: boolean; holds: boolean; syscall?: { role: string } } }
    sandbox: { evaluate: (req: Record<string, unknown>) => { allowed: boolean; violations: string[] } }
    qos: { syscall: (part: string, req: Record<string, unknown>) => { ok: boolean } }
    wallets: { create: (id: string, coins: number, opts?: Record<string, unknown>) => { ok: boolean; reason?: string } }
    admin: {
      fieldSecurity: { canEdit: (role: string, col: string, field: string) => boolean }
      auditPosture: (req: Record<string, unknown>) => { canMutate: boolean }
    }
  }

  const vmUnauthTpl = qos.templates.install({ template: 'psg-cloudflare' })
  assert.equal(vmUnauthTpl.installed, false)
  assert.equal(vmUnauthTpl.holds, false)
  assert.equal(vmUnauthTpl.syscall?.role, 'guest-reader')

  assert.equal(qos.templates.install({ template: 'constructor', role: 'admin', authenticated: true }).installed, false)
  assert.equal(qos.templates.install({ template: 'starter', role: 'admin', authenticated: true, customCollections: ['__proto__'] }).installed, false)

  const vmPlainTokenBypass = qos.sandbox.evaluate({
    agentId: 'a-vm',
    role: 'guest-reader',
    operation: 'create',
    path: 'README.md',
    systemTokenVerified: true,
  })
  assert.equal(vmPlainTokenBypass.allowed, false)

  assert.equal(qos.sandbox.evaluate({
    role: 'admin',
    authenticated: false,
    operation: 'write',
    systemTokenVerified: true,
    path: 'sandbox-exports/test.json',
  }).allowed, false)

  assert.equal(qos.qos.syscall('filesystem', {
    action: 'write',
    role: 'admin',
    authenticated: false,
    systemTokenVerified: true,
    path: 'sandbox-exports/test.json',
    payload: { a: 1 },
  }).ok, false)

  const vmWalletUnauth = qos.wallets.create('w-vm-1', 1, { role: 'editor', authenticated: false })
  assert.equal(vmWalletUnauth.ok, false)
  assert.equal(vmWalletUnauth.reason, 'unauthorized-wallet-create')

  const vmCanEditSwarmWorker = qos.admin.fieldSecurity.canEdit('swarm-worker', 'products', 'title')
  const vmPostureSwarmWorker = qos.admin.auditPosture({ role: 'swarm-worker', authenticated: true, operation: 'update', collection: 'products' })
  assert.equal(vmCanEditSwarmWorker, false)
  assert.equal(vmCanEditSwarmWorker, vmPostureSwarmWorker.canMutate)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M3 SDK locales, /api/globals/catalog?view=design-templates, QuantumOS.design VM execution, and scripts/site.ts output enforce combinatorial templates, zero manual overrides, fail-closed 403 refusal, and accessibility. */
test('M3 SDK locales, /api/globals/catalog?view=design-templates, QuantumOS.design VM execution, and scripts/site.ts output enforce combinatorial templates, zero manual overrides, fail-closed 403 refusal, and accessibility', async () => {
  const origin = 'https://qpu.uuidna.com'

  // 1. payloadUiManifest().admin.locales matches SUPPORTED_PAYLOAD_LOCALES
  const manifest = payloadUiManifest(origin)
  assert.deepEqual(manifest.admin.locales, [...SUPPORTED_PAYLOAD_LOCALES])
  assert.deepEqual(manifest.admin.locales, ['en', 'bg', 'cu', 'de', 'fr'])

  // 2. GET & POST /api/globals/catalog?view=design-templates resolve combinatorially and fail closed on overrides/hostVars
  const getTpl = await serveSdk(new Request(`${origin}/api/globals/catalog?view=design-templates&base=ui-sdk&style=luma&framework=svelte&template=chat&locale=cu&site=qpu-site`))
  assert.equal(getTpl.status, 200)
  const getJson = await getTpl.json() as {
    phase: string
    refused: boolean
    holds: boolean
    config: { base: string; style: string; framework: string; template: string; locale: string }
    audit: { clean: boolean }
    cssAudit: { clean: boolean }
    agent: { holds: boolean; unnamedCount: number; confirmGated: boolean; secretRedacted: boolean }
  }
  assert.equal(getJson.phase, 'design-templates')
  assert.equal(getJson.refused, false)
  assert.equal(getJson.holds, true)
  assert.equal(getJson.config.base, 'ui-sdk')
  assert.equal(getJson.config.style, 'luma')
  assert.equal(getJson.config.framework, 'svelte')
  assert.equal(getJson.config.template, 'chat')
  assert.equal(getJson.config.locale, 'cu')
  assert.equal(getJson.audit.clean, true)
  assert.equal(getJson.cssAudit.clean, true)
  assert.equal(getJson.agent.holds, true)
  assert.equal(getJson.agent.unnamedCount, 0)

  const postTpl = await serveSdk(new Request(`${origin}/api/globals/catalog`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      view: 'design-templates',
      rank: '42',
      base: 'ui-sdk',
      style: 'rhea',
      framework: 'web',
      template: 'torus',
      locale: 'de',
    }),
  }))
  assert.equal(postTpl.status, 200)
  const postJson = await postTpl.json() as { refused: boolean; holds: boolean; config: { style: string; framework: string; template: string; locale: string }; audit: { clean: boolean } }
  assert.equal(postJson.refused, false)
  assert.equal(postJson.holds, true)
  assert.equal(postJson.config.style, 'rhea')
  assert.equal(postJson.config.framework, 'web')
  assert.equal(postJson.config.template, 'torus')
  assert.equal(postJson.config.locale, 'de')
  assert.equal(postJson.audit.clean, true)

  for (const badReq of [
    new Request(`${origin}/api/globals/catalog?view=design-templates&overrides=${encodeURIComponent('{"style":"nova"}')}`),
    new Request(`${origin}/api/globals/catalog?view=design-templates&hostVars=${encodeURIComponent('{"--ui-background":"#000"}')}`),
    new Request(`${origin}/api/globals/catalog`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ view: 'design-templates', overrides: { style: 'nova' } }),
    }),
    new Request(`${origin}/api/globals/catalog`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ view: 'design-templates', hostVars: { '--ui-primary': '#fff' } }),
    }),
  ]) {
    const badRes = await serveSdk(badReq)
    assert.equal(badRes.status, 403)
    assert.equal(badRes.headers.get('cache-control'), 'no-store')
    const badBody = await badRes.json() as { refused: boolean; holds: boolean; violations: string[] }
    assert.equal(badBody.refused, true)
    assert.equal(badBody.holds, false)
    assert.ok(badBody.violations.includes('manual-override-refused'))
  }

  // 3. QuantumOS.design in VM resolves spaceSize, configOfRank, resolveTemplate, renderTemplate, auditZeroManualOverrides, agentSnapshot, and refuses overrides/hostVars
  const runtimeScript = quantumOsBrowserRuntimeScript()
  const vmObj: Record<string, unknown> = {}
  const vmQos = new Function('globalThis', `${runtimeScript}; return globalThis.QuantumOS;`)(vmObj) as {
    design: {
      spaceSize: () => bigint
      configOfRank: (rank: bigint | number) => Record<string, unknown>
      configRank: (cfg: Record<string, unknown>) => bigint
      resolveTemplate: (opts?: Record<string, unknown>) => {
        holds: boolean
        refused: boolean
        violations: string[]
        stylesheet: string
        config: Record<string, unknown>
        rosetta?: { covers: boolean }
      }
      renderTemplate: (cfg: Record<string, unknown>) => string
      auditZeroManualOverrides: (src: string, opts?: Record<string, unknown>) => { clean: boolean; violations: string[] }
      agentSnapshot: (markup: string) => { ok: boolean; unnamedCount: number; confirmCount: number; secretCount: number; holds: boolean }
    }
  }
  assert.ok(vmQos.design.spaceSize() > 1_000_000_000_000n)
  const vmCfg = vmQos.design.configOfRank(123456n)
  assert.equal(vmQos.design.configRank(vmCfg), 123456n)
  const vmResolved = vmQos.design.resolveTemplate({
    base: 'ui-sdk',
    style: 'sera',
    framework: 'web',
    template: 'chat',
    locale: 'fr',
    rtl: true,
  })
  assert.equal(vmResolved.holds, true)
  assert.equal(vmResolved.refused, false)
  assert.equal(vmResolved.rosetta?.covers, true)
  assert.equal(vmQos.design.auditZeroManualOverrides(vmResolved.stylesheet, { mode: 'css', base: 'ui-sdk' }).clean, true)
  const vmMarkup = vmQos.design.renderTemplate(vmResolved.config)
  assert.equal(vmQos.design.auditZeroManualOverrides(vmMarkup, { mode: 'html', base: 'ui-sdk' }).clean, true)
  const vmSnap = vmQos.design.agentSnapshot(vmMarkup)
  assert.equal(vmSnap.ok, true)
  assert.equal(vmSnap.unnamedCount, 0)
  assert.ok(vmSnap.confirmCount >= 1)
  assert.ok(vmSnap.secretCount >= 1)
  assert.equal(vmSnap.holds, true)

  for (const vmBad of [
    vmQos.design.resolveTemplate({ base: 'ui-sdk', overrides: { style: 'nova' } }),
    vmQos.design.resolveTemplate({ base: 'ui-sdk', hostVars: { '--ui-background': '#000' } }),
  ]) {
    assert.equal(vmBad.refused, true)
    assert.equal(vmBad.holds, false)
    assert.ok(vmBad.violations.includes('manual-override-refused'))
  }

  // 4. scripts/site.ts template & built docs/dist/*.html pass auditZeroManualOverrides + checkAccessibility
  const siteSrc = readFileSync('scripts/site.ts', 'utf8')
  assert.equal(siteSrc.includes('@layer ui-sdk;'), true)
  assert.equal(siteSrc.includes('data-agent-secret'), true)
  assert.equal(siteSrc.includes('data-agent-confirm'), true)
  assert.equal(siteSrc.includes('--bg:#0b0f19'), false)
  assert.equal(siteSrc.includes('#02040a'), false)
  assert.equal(siteSrc.includes('z-index:2'), false)
  for (const htmlPath of ['docs/dist/index.html', 'docs/dist/studio.html', 'docs/dist/admin.html', 'docs/dist/payload.html', 'docs/dist/agencies.html', 'docs/dist/mcp.html', 'docs/dist/releases.html']) {
    if (!existsSync(htmlPath)) continue
    const html = readFileSync(htmlPath, 'utf8')
    const overrideAudit = auditZeroManualOverrides(html, { mode: 'mcp-app' })
    assert.equal(overrideAudit.clean, true, `${htmlPath}: ${overrideAudit.violations.join(',')}`)
    assert.deepEqual(checkAccessibility(html), [], htmlPath)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M3 Gate 1/2 repairs reject invalid rtl query param on design-templates, deny cross-tenant spoofing across requireSdkGate and wallets, and confirm zero stale top-level docs/dist HTML failures under ui-sdk mode. */
test('M3 Gate 1/2 repairs reject invalid rtl query param on design-templates, deny cross-tenant spoofing across requireSdkGate and wallets, and confirm zero stale top-level docs/dist HTML failures under ui-sdk mode', async () => {
  const origin = 'https://qpu.uuidna.com'

  // 1. GET /api/globals/catalog?view=design-templates&rtl=bad returns HTTP 403 with refused: true and 'invalid-rtl'
  const badRtlRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=design-templates&rtl=bad`))
  assert.equal(badRtlRes.status, 403)
  assert.equal(badRtlRes.headers.get('cache-control'), 'no-store')
  const badRtlJson = await badRtlRes.json() as { refused: boolean; holds: boolean; violations: string[] }
  assert.equal(badRtlJson.refused, true)
  assert.equal(badRtlJson.holds, false)
  assert.ok(badRtlJson.violations.includes('invalid-rtl'))

  // 2. requireSdkGate and POST /api/wallets deny client body.tenant cross-tenant spoofing for mismatched-tenant & tenantless non-admin actors
  const entEnv = { PAYLOAD_SECRET: 'm3-test-ent-secret-01' }
  const contribEnt = issueProductEntitlement({
    subject: 'u-contrib-a',
    product: 'qpu-a432',
    tenant: 'tenant-a',
    domains: ['qpu.uuidna.com'],
  }, entEnv)
  assert.equal(contribEnt.signed, true)

  const walletCrossRes = await serveSdk(new Request(`${origin}/api/wallets`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-qpu-entitlement': contribEnt.token! },
    body: JSON.stringify({ action: 'create', id: 'w-cross-spoof', initialCoins: 1, tenant: 'tenant-evil' }),
  }), entEnv)
  assert.equal(walletCrossRes.status, 403)
  assert.equal(walletCrossRes.headers.get('cache-control'), 'no-store')
  assert.equal(((await walletCrossRes.json()) as { error: string }).error, 'cross-tenant-refused')

  const productCrossRes = await serveSdk(new Request(`${origin}/api/products`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-qpu-entitlement': contribEnt.token! },
    body: JSON.stringify({ id: 'p-cross-spoof', title: 'Cross', tenant: 'tenant-evil' }),
  }), entEnv)
  assert.equal(productCrossRes.status, 403)
  assert.equal(((await productCrossRes.json()) as { error: string }).error, 'cross-tenant-refused')

  await assert.rejects(
    () => createQuantumWallet({
      user: { id: 'u-tenantless', role: 'contributor' },
      context: { rbacRole: 'contributor', tenant: 'tenant-evil' },
      origin,
    }),
    /wallet-tenant-mismatch/,
  )
  await assert.rejects(
    () => createQuantumWallet({
      user: { id: 'u-mismatch', role: 'contributor', tenant: 'tenant-a' },
      context: { rbacRole: 'contributor', tenant: 'tenant-b' },
      origin,
    }),
    /wallet-tenant-mismatch/,
  )

  // 3. All top-level docs/dist/*.html pages pass auditZeroManualOverrides with mode: 'mcp-app' and base: 'ui-sdk'
  if (existsSync('docs/dist')) {
    const htmlFiles = readdirSync('docs/dist').filter((f) => f.endsWith('.html'))
    assert.ok(htmlFiles.length > 0)
    const failing = htmlFiles
      .map((f) => ({ f, audit: auditZeroManualOverrides(readFileSync(`docs/dist/${f}`, 'utf8'), { mode: 'mcp-app', base: 'ui-sdk' }) }))
      .filter((entry) => !entry.audit.clean)
    assert.deepEqual(failing, [])
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: SDK exports 12 plugin collections (including teams) and 19 total Payload collection slugs, denying unauthenticated sdkCompute for TEST_INTEGER_DECIMAL while allowing an active team actor. */
test('SDK exports 12 plugin collections (including teams) and 19 total Payload collection slugs, denying unauthenticated sdkCompute for TEST_INTEGER_DECIMAL while allowing an active team actor', async () => {
  assert.equal(PLUGIN_COLLECTIONS.length, 12)
  assert.ok(PLUGIN_COLLECTIONS.includes('teams'))
  assert.equal(ALL_PAYLOAD_COLLECTION_SLUGS.length, 19)
  await assert.rejects(() => sdkCompute('algorithm', { name: 'factor', integer: TEST_INTEGER_DECIMAL }), /team-required-for-test-integer/)
  const ok = await sdkCompute('algorithm', { name: 'factor', integer: TEST_INTEGER_DECIMAL }, {
    user: { id: 'u-sdk-team', role: 'editor', teamId: 'team-sdk', teams: [{ id: 'team-sdk', role: 'swarm-worker', status: 'active' }] },
    authenticated: true,
    requestedTeamId: 'team-sdk',
  }) as { result?: { factors?: string[]; left?: string[] } }
  assert.equal([...(ok.result?.factors ?? []), ...(ok.result?.left ?? [])].reduce((a, b) => a * BigInt(b), 1n), BigInt(TEST_INTEGER_DECIMAL))
})
