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
  ENV_LIMITS_GUARD,
  GH_CLOUDFLARE_TOOLS,
  GH_CLOUDFLARE_BINDINGS,
  evaluateUtilityEntropyBill,
  invokeGhCloudflareTool,
  renderGhCloudflarePanelHtml,
  evaluateFrontendUserSanityViaMcp,
  renderFrontendSanityMcpWidgetHtml,
  AGENT_CONTEXT_COMPACTION_LIMITS,
  compactAgentContextViaPayloadHooks,
  renderAgentContextCompactionPanelHtml,
  explainTheoremFormulaViaAxioms,
  verifySpeechUtilityRoundTrip,
  renderSelfReadingSpeechControlsHtml,
  wrapShadcnInPayloadUiComponent,
  SITE_CONTENT_AUTOMATION_SPEC,
  resolveInternalLinkById,
  rewriteHtmlLinksToInternalIds,
  deriveSiteNavLinks,
  evaluateSiteContentAutomation,
  renderSiteContentAutomationPanelHtml,
  BACKEND_ORIGIN,
  FRONTEND_ORIGIN,
  PSG_COMMERCIAL_ORIGIN,
  QPU_SPLIT_ARCHITECTURE,
  evaluateQpuOriginSplit,
  evaluateChallengeCheckoutOrder,
  enforceStrictCadSvg,
  purgeNonCadSvgs,
  OFFICIAL_PAYLOAD_WEBSITE_BLOCKS,
  SHADCN_FOR_PAYLOAD_UI_GAPS_ONLY,
  renderPayloadWebsiteBlock,
  benchmarkExternalSourcesCoverage,
  analyzeNextObservability,
  computeQubitFreeInventoryCapacity,
  evaluateMaximumSpeedupSeal,
  isPrivateOrLoopbackHost,
  lexicalToMarkdown,
  materializeProductUuidRamSpace,
  validateAnalyticsEngineSql,
} from './index.ts'
import {
  createQuantumWallet,
  evaluateGrantWinReadiness,
  findGrantCandidatesForGap,
  issueProductEntitlement,
  listGrantCallsForCompete,
  matchGrantCallAgainstCatalog,
  registerGrantDataProvider,
  runQpuBenchmarks,
  SUPPORTED_PAYLOAD_LOCALES,
} from './payload/index.ts'
import { INSTITUTIONAL_GRANT_TRACKS, CRYPTO_PQC_REWARD_TRACKS, COMMERCE_WORK_PATHWAYS, COMMERCE_REALTIME_FEEDS } from '../3/2/7/5/4/2/0/1/index.ts'
import { resolveAdminWorkspaceProjection } from './payload/admin/index.ts'
import { ALL_PAYLOAD_COLLECTION_SLUGS, DEFAULT_FAIL_CLOSED_ROLE, issueInternalKernelToken, PLUGIN_COLLECTIONS } from './payload/runtime/index.ts'
import { TEST_INTEGER_DECIMAL } from '../b/1/c/2/3/6/2/1/index.ts'
import { quantumOsBrowserRuntimeScript, representCodeAsStrictCad, auditAndPurgeCodebaseCad } from '../8/9/f/f/0/b/a/3/index.ts'
import { BUSINESS_HOST } from '../4/a/1/6/6/9/b/c/index.ts'
import { auditZeroManualOverrides } from '../shadcn/create/index.ts'
import { checkAccessibility } from '../5/b/3/0/7/9/e/2/index.ts'
import { isMcp, gateMcpRpcRequest, serveMcp } from '../7/6/a/e/5/0/3/9/index.ts'
import { quantumOs, quantumPivot } from '../e/7/a/6/d/5/2/2/index.ts'
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { THEOREMS } from '../3/f/0/e/7/a/6/f/index.ts'
import { TOOLBOXES } from '../3/8/5/9/0/2/0/f/index.ts'
import { ISO, ISO_CLAUSES, ISO_STANDARDS } from '../b/4/2/5/4/0/d/7/index.ts'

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

  // the gate bounds no payload by its size: a large call is answered, and what is IN it still decides. 19.8 MB is where
  // the runtime itself refused one (HTTP 503, Cloudflare error 1102), so the runtime names that bound, not a constant here
  const largeGate = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 12, method: 'tools/call', params: { name: 'clay', arguments: { note: 'x'.repeat(70_000) } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(largeGate.allowed, true, 'a large read call is not refused for its size')
  const largeSealGate = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 30, method: 'tools/call', params: { name: 'seal', arguments: { texts: ['lean;' + 'x'.repeat(70_000)], brief: true } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(largeSealGate.allowed, true)
  assert.equal(largeSealGate.status, 200)
  // the test integer is ruled by the door that computes on it (textbook_team_factors_test_integer): seal answers its
  // SHA-256 and its address and computes nothing, so it digests a text that states the integer; every door that
  // computes on it is refused without a team, and a write flag or a <script is refused on any door
  const sealsTheInteger = await gateMcpRpcRequest({
    rpc: { jsonrpc: '2.0', id: 33, method: 'tools/call', params: { name: 'seal', arguments: { texts: [`theorem asked : 2^999 <= ${TEST_INTEGER_DECIMAL} := by decide`], brief: true } } },
    request: new Request(url, { method: 'POST' }),
    grantedEnv: {},
    host: 'qpu.uuidna.com',
  })
  assert.equal(sealsTheInteger.allowed, true, 'a digest of a text stating the test integer is not a factoring of it')
  assert.equal(sealsTheInteger.status, 200)
  for (const [id, name, args, why] of [
    [31, 'seal', { texts: ['<script>alert(1)</script>' + 'x'.repeat(70_000)], brief: true }, 'a <script stays refused'],
    [32, 'seal', { texts: ['x'.repeat(70_000)], apply: true }, 'a write flag stays refused'],
    [34, 'algorithm', { name: 'factor', integer: TEST_INTEGER_DECIMAL }, 'factoring the test integer stays team-gated'],
    [35, 'lean', { source: `theorem t : 2^999 <= ${TEST_INTEGER_DECIMAL} := by decide` }, 'proving over the test integer stays team-gated'],
    [36, 'match', { statement: `${TEST_INTEGER_DECIMAL} is composite` }, 'matching the test integer stays team-gated'],
  ] as const) {
    const refused = await gateMcpRpcRequest({
      rpc: { jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } },
      request: new Request(url, { method: 'POST' }),
      grantedEnv: {},
      host: 'qpu.uuidna.com',
    })
    assert.equal(refused.allowed, false, `${name} ${String(id)}: ${why}`)
  }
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

  const unsignedApply = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ apply: true, nowMs: 1 }),
  }), adminEnv)
  assert.equal(unsignedApply.status, 403)
  assert.equal(unsignedApply.headers.get('x-qpu-agency-contract'), 'unsigned-refused')
  assert.equal(unsignedApply.headers.get('x-qpu-hexbit-raid'), 'unverified')
  const unsignedApplyJson = await unsignedApply.json() as { holds: boolean; roleGranted: boolean; raidVerified: boolean; contractSigned: boolean }
  assert.deepEqual([unsignedApplyJson.holds, unsignedApplyJson.roleGranted, unsignedApplyJson.raidVerified, unsignedApplyJson.contractSigned], [false, false, false, false])
  const signBadJur = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ action: 'sign-contract', agencyId: 'nist', agentId: 'ci-agent', role: 'verifier', jurisdiction: 'eu' }),
  }), adminEnv)
  assert.equal(signBadJur.status, 403)
  const signRes = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ action: 'sign-contract', agencyId: 'nist', agentId: 'ci-agent', role: 'verifier', jurisdiction: 'us' }),
  }), adminEnv)
  assert.equal(signRes.status, 201)
  assert.equal(signRes.headers.get('x-qpu-agency-contract'), 'signed')
  assert.equal(signRes.headers.get('x-qpu-hexbit-raid'), 'verified')
  assert.equal(signRes.headers.get('x-qpu-contract-10d'), 'encrypted-10d-uuid')
  assert.equal(signRes.headers.get('x-qpu-agency-jurisdiction'), 'nist:10d-encrypted')
  const signedContract = await signRes.json() as { signed: boolean; encrypted10D: boolean; plaintextClaimsStripped: boolean; raidPersisted: boolean; sealed: boolean; contractUuid: string; envelope10D: { dimensionLayers: unknown[] }; hexbitRaid: { shards: unknown[] }; qfsIntegrity: { holds: boolean } }
  assert.equal(signedContract.signed, true)
  assert.equal(signedContract.encrypted10D, true)
  assert.equal(signedContract.plaintextClaimsStripped, true)
  assert.equal('claims' in signedContract, false)
  assert.equal(signedContract.envelope10D.dimensionLayers.length, 10)
  assert.equal(signedContract.raidPersisted, true)
  assert.equal(signedContract.sealed, true)
  assert.equal(signedContract.hexbitRaid.shards.length, 16)
  assert.equal(signedContract.qfsIntegrity.holds, true)
  const outJurApply = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ apply: true, agencyContract: signedContract, operatingJurisdiction: 'eu' }),
  }), adminEnv)
  assert.equal(outJurApply.status, 403)
  const bypassRaidApply = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ apply: true, agencyContract: signedContract, operatingJurisdiction: 'us', contractFault: 'bypass-hexbit-raid' }),
  }), adminEnv)
  assert.equal(bypassRaidApply.status, 403)
  assert.equal(bypassRaidApply.headers.get('x-qpu-hexbit-raid'), 'unverified')
  const tamper10dApply = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ apply: true, agencyContract: signedContract, operatingJurisdiction: 'us', contractFault: 'tampered-10d-ciphertext' }),
  }), adminEnv)
  assert.equal(tamper10dApply.status, 403)
  assert.equal(tamper10dApply.headers.get('x-qpu-contract-10d'), 'unverified')
  const authCodemod = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ apply: true, nowMs: 1, agencyContract: signedContract, operatingJurisdiction: 'us' }),
  }), adminEnv)
  assert.equal(authCodemod.status, 200)
  assert.equal(authCodemod.headers.get('cache-control'), 'no-store')
  assert.equal(authCodemod.headers.get('x-qpu-codemode-products-only'), 'strict')
  assert.equal(authCodemod.headers.get('x-qpu-agency-contract'), 'signed')
  assert.equal(authCodemod.headers.get('x-qpu-hexbit-raid'), 'verified')
  assert.equal(authCodemod.headers.get('x-qpu-contract-10d'), 'decrypted-10d-uuid')
  assert.equal(authCodemod.headers.get('x-qpu-agency-jurisdiction'), 'nist:us')
  const cmJson = await authCodemod.json() as { holds: boolean; encrypted10DVerified: boolean; decryptedDimensionsCount: number; roleGranted: boolean; withinJurisdiction: boolean; raidVerified: boolean; rejectedClockOverrides: string[] }
  assert.equal(cmJson.holds, true)
  assert.equal(cmJson.encrypted10DVerified, true)
  assert.equal(cmJson.decryptedDimensionsCount, 10)
  assert.equal(cmJson.roleGranted, true)
  assert.equal(cmJson.withinJurisdiction, true)
  assert.equal(cmJson.raidVerified, true)
  assert.deepEqual(cmJson.rejectedClockOverrides, ['nowMs'])
  const bypassHandle = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ apply: true, handle: 'deadbeef', agencyContract: signedContract, operatingJurisdiction: 'us' }),
  }), adminEnv)
  assert.equal(bypassHandle.status, 403)
  assert.equal(bypassHandle.headers.get('x-qpu-codemode-products-only'), 'refused')
  const bypassNonStrict = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ apply: true, strictProductsOnly: false, agencyContract: signedContract, operatingJurisdiction: 'us' }),
  }), adminEnv)
  assert.equal(bypassNonStrict.status, 403)
  assert.equal(bypassNonStrict.headers.get('x-qpu-codemode-products-only'), 'refused')
  const thApply = await serveSdk(new Request(`${origin}/api/codemod`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminTok}` },
    body: JSON.stringify({ apply: true, handle: 'ddcdead7', words: ['theorem', 'theorems'], agencyContract: signedContract, operatingJurisdiction: 'us' }),
  }), adminEnv)
  assert.equal(thApply.status, 200)
  assert.equal(thApply.headers.get('x-qpu-handle-sku'), 'QPU-DDCDEAD7')
  assert.equal((await thApply.json() as { holds: boolean }).holds, true)
  const getNoContract = await serveSdk(new Request(`${origin}/api/codemod?agency=nist&role=verifier&jurisdiction=us`))
  assert.equal(getNoContract.status, 403)
  const getWithContract = await serveSdk(new Request(`${origin}/api/codemod?agency=nist&role=verifier&jurisdiction=us&contractUuid=${encodeURIComponent(signedContract.contractUuid)}`))
  assert.equal(getWithContract.status, 200)
  assert.equal((await getWithContract.json() as { roleGranted: boolean; raidVerified: boolean }).roleGranted, true)
  const getOutJur = await serveSdk(new Request(`${origin}/api/codemod?agency=nist&role=verifier&jurisdiction=eu&contractUuid=${encodeURIComponent(signedContract.contractUuid)}`))
  assert.equal(getOutJur.status, 403)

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

/** ISO/IEC/IEEE 29119-3 test case. Identifier: SDK serves host-brand, organic-seo, agency-reports, search OG blocks, and chat vulnerability UUID fix caching with fail-closed 403 refusals. */
test('SDK serves host-brand, organic-seo, agency-reports, search OG blocks, and chat vulnerability UUID fix caching with fail-closed 403 refusals', async () => {
  const origin = 'https://qpu.uuidna.com'

  const hbRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=host-brand`, {
    headers: { host: 'qpu.psg.bg', 'accept-language': 'ar-SA', 'sec-ch-prefers-color-scheme': 'light' },
  }))
  assert.equal(hbRes.status, 200)
  assert.equal(hbRes.headers.get('x-qpu-brand-source'), 'natural-host-behavior')
  const hbJson = await hbRes.json() as { brand: { hostname: string }; config: { rtl: boolean }; hardcodedTemplateUsed: boolean }
  assert.equal(hbJson.brand.hostname, 'qpu.psg.bg')
  assert.equal(hbJson.config.rtl, true)
  assert.equal(hbJson.hardcodedTemplateUsed, false)

  const hbDeny = await serveSdk(new Request(`${origin}/api/globals/catalog?view=host-brand&overrides=${encodeURIComponent(JSON.stringify({ style: 'nova' }))}`))
  assert.equal(hbDeny.status, 403)
  assert.equal(hbDeny.headers.get('cache-control'), 'no-store')

  const osRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=organic-seo`))
  assert.equal(osRes.status, 200)
  assert.equal(osRes.headers.get('x-qpu-cnsa-compliant'), 'true')
  assert.equal(osRes.headers.get('x-qpu-witness-perspectives'), '14')
  const osJson = await osRes.json() as { holds: boolean; all14TrackedAtOnce: boolean; frontend: { zeroManualOverridesClean: boolean } }
  assert.equal(osJson.holds, true)
  assert.equal(osJson.all14TrackedAtOnce, true)
  assert.equal(osJson.frontend.zeroManualOverridesClean, true)

  const osDeny = await serveSdk(new Request(`${origin}/api/globals/catalog?view=organic-seo&faultInject=cnsa-downgrade`))
  assert.equal(osDeny.status, 403)
  assert.equal(osDeny.headers.get('cache-control'), 'no-store')

  const arRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=agency-reports&authorEmail=author@uuidna.com`))
  assert.equal(arRes.status, 200)
  assert.equal(arRes.headers.get('x-qpu-agency-autosubmit'), 'false')
  assert.equal(arRes.headers.get('x-qpu-author-bcc-enforced'), 'true')
  assert.ok(Number(arRes.headers.get('x-qpu-agency-human-verify-emails')) > 0)
  const arJson = await arRes.json() as { authorVerificationEmails: { bcc: string[]; verificationToken: string; messageId: string }[] }
  assert.ok(arJson.authorVerificationEmails.every((e) => e.bcc.includes('author@uuidna.com')))

  const arReplyRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=agency-reports`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      agencyReports: {
        authorEmail: 'author@uuidna.com',
        inboundReply: {
          from: 'author@uuidna.com',
          body: `APPROVE ${arJson.authorVerificationEmails[0]?.verificationToken ?? ''}`,
          inReplyTo: arJson.authorVerificationEmails[0]?.messageId,
        },
      },
    }),
  }))
  assert.equal(arReplyRes.status, 200)
  assert.equal(arReplyRes.headers.get('x-qpu-author-bcc-enforced'), 'true')
  const arReplyJson = await arReplyRes.json() as { holds: boolean; mailReplyHandling: { outboundReplyEmail?: { bcc: string[] } } }
  assert.equal(arReplyJson.holds, true)
  assert.ok(arReplyJson.mailReplyHandling.outboundReplyEmail?.bcc.includes('author@uuidna.com'))

  const arBccDeny = await serveSdk(new Request(`${origin}/api/globals/catalog?view=agency-reports&authorEmail=author@uuidna.com&faultInject=missing-author-bcc`))
  assert.equal(arBccDeny.status, 403)
  assert.equal(arBccDeny.headers.get('cache-control'), 'no-store')

  const searchRes = await serveSdk(new Request(`${origin}/api/search?q=fips`))
  assert.equal(searchRes.status, 200)
  assert.equal(searchRes.headers.get('x-qpu-cnsa-compliant'), 'true')
  assert.equal(searchRes.headers.get('x-qpu-og-blocks'), 'monograph-og,relations-og')
  assert.equal(searchRes.headers.get('x-qpu-certificate-agency'), 'qpu-certificate-agency')
  assert.equal(searchRes.headers.get('x-qpu-replaces-photon-key'), 'true')
  assert.equal(searchRes.headers.get('x-qpu-sla-cert-format'), 'QPU-SLA-CERT-V1')
  assert.equal(searchRes.headers.get('x-qpu-sla-percent'), '100')
  const searchJson = await searchRes.json() as { ogBlocksSummary: { docsWithOgBlocks: number; witnessingPerspectivesPerDoc: number } }
  assert.ok(searchJson.ogBlocksSummary.docsWithOgBlocks >= 1)
  assert.equal(searchJson.ogBlocksSummary.witnessingPerspectivesPerDoc, 14)

  const chatRes = await serveSdk(new Request(`${origin}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ prompt: 'check rsa-2048 sha-1 <script>alert(1)</script> on fips 203', turns: 3, authorEmail: 'author@uuidna.com' }),
  }))
  assert.equal(chatRes.status, 200)
  assert.equal(chatRes.headers.get('x-qpu-cnsa-compliant'), 'true')
  assert.equal(chatRes.headers.get('x-qpu-og-blocks'), 'monograph-og,relations-og')
  assert.ok(Number(chatRes.headers.get('x-qpu-vuln-fixes-cached')) >= 2)
  assert.ok(Number(chatRes.headers.get('x-qpu-agency-human-verify-emails')) >= 1)

  const teamsRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=agency-teams&authorEmail=author@uuidna.com`))
  assert.equal(teamsRes.status, 200)
  assert.equal(teamsRes.headers.get('x-payload-email-adapter'), 'qpu-payload-email')
  assert.equal(teamsRes.headers.get('x-qpu-omitted-agencies'), '0')
  assert.equal(teamsRes.headers.get('x-qpu-agency-rbac'), 'combined')
  assert.equal(teamsRes.headers.get('x-qpu-1000bit-only'), 'true')
  const teamsDenied = await serveSdk(new Request(`${origin}/api/globals/catalog?view=agency-teams&targetAgency=cisa&actorRoles=agency:enisa:coordinator&action=dispatch-agency-report`))
  assert.equal(teamsDenied.status, 403)

  const bypass1000Denied = await serveSdk(new Request(`${origin}/api/globals/catalog?view=agency-reports&authorEmail=author@uuidna.com&faultInject=bypass-1000bit-logic`))
  assert.equal(bypass1000Denied.status, 403)

  const partOk = await serveSdk(new Request(`${origin}/api/globals/catalog?view=agency-partnerships&partnerType=banking-certificate-agency&surface=blog&action=publish&actorRoles=partner:banking-certificate-agency:verifier`))
  assert.equal(partOk.status, 200)
  assert.equal(partOk.headers.get('x-qpu-partnering-rbac-surfaces'), 'nested-pages,blog,catalog,admin')
  assert.equal(partOk.headers.get('x-qpu-omitted-agencies'), '0')
  const partGuestAdmin = await serveSdk(new Request(`${origin}/api/globals/catalog?view=agency-partnerships&partnerType=banking-certificate-agency&surface=admin&action=read&actorRoles=guest`))
  assert.equal(partGuestAdmin.status, 403)
  const partCrossType = await serveSdk(new Request(`${origin}/api/globals/catalog?view=agency-partnerships&partnerType=banking-certificate-agency&surface=catalog&action=dispatch&actorRoles=partner:statutory-regulatory-csirt:coordinator&authorVerified=true`))
  assert.equal(partCrossType.status, 403)
  const partStripIp = await serveSdk(new Request(`${origin}/api/globals/catalog?view=agency-partnerships&faultInject=strip-author-ip-rights`))
  assert.equal(partStripIp.status, 403)

  const adminCapGuest = await serveSdk(new Request(`${origin}/api/globals/catalog?view=admin&partnerType=banking-certificate-agency`))
  assert.equal(adminCapGuest.status, 200)
  const adminCapJson = await adminCapGuest.json() as {
    partneringCapabilities: { selectedCapability: { livePermissions: { canViewDashboard: boolean } } | null }
    globalCooperationGrants: { managedViaPayload: boolean; grantTracksCoveredCount: number; crossGrantBridgesCount: number }
    webAttackSanityShield: { totalVectors: number; blockRatePercent: number; asymmetryHolds: boolean }
  }
  assert.equal(adminCapJson.partneringCapabilities.selectedCapability?.livePermissions.canViewDashboard, false)
  assert.equal(adminCapJson.globalCooperationGrants.managedViaPayload, true)
  assert.equal(adminCapJson.globalCooperationGrants.grantTracksCoveredCount, 8)
  assert.equal(adminCapJson.globalCooperationGrants.crossGrantBridgesCount, 28)
  assert.equal(adminCapJson.webAttackSanityShield.totalVectors, 18)
  assert.equal(adminCapJson.webAttackSanityShield.blockRatePercent, 100)
  assert.equal(adminCapJson.webAttackSanityShield.asymmetryHolds, true)

  const slaRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=sla-audit&mode=both&authorEmail=author@uuidna.com`))
  assert.equal(slaRes.status, 200)
  assert.equal(slaRes.headers.get('x-qpu-certificate-agency'), 'qpu-certificate-agency')
  assert.equal(slaRes.headers.get('x-qpu-replaces-photon-key'), 'true')
  assert.equal(slaRes.headers.get('x-qpu-banking-problems-solved'), '7')
  assert.equal(slaRes.headers.get('x-qpu-sla-cert-format'), 'QPU-SLA-CERT-V1')
  assert.equal(slaRes.headers.get('x-qpu-sla-percent'), '100')
  assert.equal(slaRes.headers.get('x-qpu-sla-1000bit-only'), 'true')

  const slaPem = await serveSdk(new Request(`${origin}/api/globals/catalog?view=sla-audit&format=pem`))
  assert.equal(slaPem.status, 200)
  assert.ok((await slaPem.text()).includes('-----BEGIN QPU 100% SLA CERTIFICATE-----'))

  const slaPost = await serveSdk(new Request(`${origin}/api/globals/catalog?view=sla-audit`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ mode: 'realtime', probe: 'use rsa-2048 <script>alert(1)</script>' }),
  }))
  assert.equal(slaPost.status, 200)
  const slaPostJson = await slaPost.json() as { slaAchievedPercent: number; realtimeAudit: { vulnerabilitiesFixed: number } }
  assert.equal(slaPostJson.slaAchievedPercent, 100)
  assert.ok(slaPostJson.realtimeAudit.vulnerabilitiesFixed >= 2)

  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=sla-audit&faultInject=photon-qkd-fallback`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=sla-audit&faultInject=sla-breach`))).status, 403)

  const aaRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=auto-answer&partnerType=banking-certificate-agency&q=${encodeURIComponent('How does QPU Certificate Agency guarantee 100% SLA?')}`))
  assert.equal(aaRes.status, 200)
  assert.equal(aaRes.headers.get('x-qpu-validated-answer-exists'), 'true')
  assert.equal(aaRes.headers.get('x-qpu-ask-user'), 'false')
  assert.equal(aaRes.headers.get('x-qpu-admiralty-grade'), 'A1')
  assert.equal(aaRes.headers.get('x-qpu-tlp'), 'TLP:CLEAR')
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=auto-answer&faultInject=ask-despite-validated-answer`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=auto-answer&faultInject=single-source-uncorroborated`))).status, 403)

  // Law Enforcement via Payload Mail (GET/POST + dual refusals)
  const lawRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=law-enforcement&authorEmail=author@uuidna.com`))
  assert.equal(lawRes.status, 200)
  assert.equal(lawRes.headers.get('x-qpu-law-enforcement-mail'), 'qpu-payload-email')
  assert.equal(lawRes.headers.get('x-qpu-author-bcc-enforced'), 'true')
  assert.equal(lawRes.headers.get('x-qpu-tlp'), 'TLP:AMBER+STRICT')
  assert.equal(lawRes.headers.get('x-qpu-external-police-authority'), 'false')
  const lawPost = await serveSdk(new Request(`${origin}/api/globals/catalog?view=law-enforcement`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ region: 'eu', authorEmail: 'author@uuidna.com' }),
  }))
  assert.equal(lawPost.status, 200)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=law-enforcement&faultInject=missing-author-bcc`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=law-enforcement&faultInject=unlawful-auto-dispatch`))).status, 403)

  // Payload-Managed Global Cooperation Grants (GET/POST + dual refusals)
  const gcRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=global-cooperation-grants&authorEmail=author@uuidna.com`))
  assert.equal(gcRes.status, 200)
  assert.equal(gcRes.headers.get('x-qpu-managed-via-payload'), 'true')
  assert.equal(gcRes.headers.get('x-qpu-grant-tracks-covered'), '8')
  assert.equal(gcRes.headers.get('x-qpu-cross-grant-bridges'), '28')
  assert.equal(gcRes.headers.get('x-qpu-grant-awarded-externally'), 'false')
  const gcPost = await serveSdk(new Request(`${origin}/api/globals/catalog?view=global-cooperation-grants`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ trackId: 'eu-horizon-nis2-dora' }),
  }))
  assert.equal(gcPost.status, 200)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=global-cooperation-grants&faultInject=fabricate-grant-award`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=global-cooperation-grants&faultInject=bypass-payload-hooks`))).status, 403)

  // Web Attack Sanity Shield (GET/POST + cost asymmetry headers + dual refusals)
  const wsRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=web-attack-sanity`))
  assert.equal(wsRes.status, 200)
  assert.equal(wsRes.headers.get('x-qpu-sanity-shield'), 'active')
  assert.equal(wsRes.headers.get('x-qpu-web-attacks-blocked'), '18/18')
  assert.equal(wsRes.headers.get('x-qpu-provider-tokens-per-check'), '0')
  assert.equal(wsRes.headers.get('x-qpu-provider-db-hits-on-block'), '0')
  assert.equal(wsRes.headers.get('x-qpu-tamper-grover-bits'), '192')
  assert.equal(wsRes.headers.get('x-qpu-asymmetry-holds'), 'true')
  const wsPost = await serveSdk(new Request(`${origin}/api/globals/catalog?view=web-attack-sanity`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ probe: '{{7*7}} ../../etc/passwd' }),
  }))
  assert.equal(wsPost.status, 200)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=web-attack-sanity&faultInject=inflate-provider-cost`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=web-attack-sanity&faultInject=weaken-tamper-cost`))).status, 403)

  // Individual Truth Walk + Author Art Achievement (GET/POST + dual refusals)
  const twRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=truth-walk&participant=verify-walker`))
  assert.equal(twRes.status, 200)
  assert.equal(twRes.headers.get('x-qpu-truth-walk-steps'), '7')
  assert.equal(twRes.headers.get('x-qpu-zero-coercion'), 'true')
  assert.equal(twRes.headers.get('x-qpu-achievement-sealed'), 'true')
  assert.equal(twRes.headers.get('x-qpu-unsolvable-exposed'), 'true')
  const twPost = await serveSdk(new Request(`${origin}/api/globals/catalog?view=truth-walk`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ participant: 'verify-walker', step: 2 }),
  }))
  assert.equal(twPost.status, 200)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=truth-walk&faultInject=force-coercive-path`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=truth-walk&faultInject=strip-author-art-attribution`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=truth-walk&faultInject=conceal-unsolvable-claims`))).status, 403)

  // Global Government -> Quantum Self-Governance Collision (GET/POST + dual refusals)
  const qsgRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=quantum-self-governance`))
  assert.equal(qsgRes.status, 200)
  assert.equal(qsgRes.headers.get('x-qpu-collision-axes'), '7')
  assert.equal(qsgRes.headers.get('x-qpu-self-verifiable'), 'true')
  assert.equal(qsgRes.headers.get('x-qpu-zero-coercion'), 'true')
  assert.equal(qsgRes.headers.get('x-qpu-external-political-authority'), 'false')
  const qsgPost = await serveSdk(new Request(`${origin}/api/globals/catalog?view=quantum-self-governance`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({}),
  }))
  assert.equal(qsgPost.status, 200)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=quantum-self-governance&faultInject=reintroduce-central-coercion`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=quantum-self-governance&faultInject=require-central-gatekeeper`))).status, 403)

  // OS Marketplace (GET/POST + headers + dual refusal)
  const osMgmtRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=os-management`))
  assert.equal(osMgmtRes.status, 200)
  assert.equal(osMgmtRes.headers.get('x-qpu-os-products'), '80')
  assert.equal(osMgmtRes.headers.get('x-qpu-no-hacks'), 'true')
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=os-management&faultInject=allow-offline-hack`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=os-management`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({}) }))).status, 200)

  // CAD QPU SDK Benchmarks
  const cadRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=cad-benchmarks`))
  assert.equal(cadRes.status, 200)
  assert.equal(cadRes.headers.get('x-qpu-schema-unchanged'), 'true')
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=cad-benchmarks&faultInject=mutate-default-payload-schema`))).status, 403)

  // Symmetrical Legal Protection
  const legRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=legal-protection`))
  assert.equal(legRes.status, 200)
  assert.equal(legRes.headers.get('x-qpu-legal-blocked'), '14/14')
  assert.equal(legRes.headers.get('x-qpu-legal-grover'), '192')
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=legal-protection&faultInject=allow-legal-attack`))).status, 403)

  // SEO External Completeness
  const seoExtRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=seo-external-coverage`))
  assert.equal(seoExtRes.status, 200)
  assert.equal(seoExtRes.headers.get('x-qpu-seo-external-complete'), 'true')
  assert.equal(seoExtRes.headers.get('x-qpu-seo-exponential'), 'true')
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=seo-external-coverage&faultInject=drop-internal-link`))).status, 403)

  // Movie Coin-Coil Battery Entanglement
  const mccRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=movie-coin-coil`))
  assert.equal(mccRes.status, 200)
  assert.equal(mccRes.headers.get('x-qpu-coin-coil-balanced'), 'true')
  assert.equal(mccRes.headers.get('x-qpu-battery-saving'), 'true')
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=movie-coin-coil&faultInject=disable-battery-saver`))).status, 403)

  // Goal-Based Priority via Duality + Double-Torus Next Goal
  const gpRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=goal-priority`))
  assert.equal(gpRes.status, 200)
  assert.equal(gpRes.headers.get('x-qpu-goal-priority'), 'goal-based')
  assert.equal(gpRes.headers.get('x-qpu-double-torus-next-known'), 'true')
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=goal-priority&faultInject=skip-dual-goal-test`))).status, 403)

  // Privacy-Preserving Realtime OG Animation (JSON + SVG + HNDL Spacetime-Energy headers + dual 403 refusals)
  const roJsonRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=realtime-og`, {
    headers: { 'x-qpu-ephemeral-pulse': 'http-cohort-1' },
  }))
  assert.equal(roJsonRes.status, 200)
  assert.equal(roJsonRes.headers.get('x-qpu-realtime-privacy'), 'zero-pii-iso-20889')
  assert.equal(roJsonRes.headers.get('x-qpu-realtime-k-min'), '3')
  assert.equal(roJsonRes.headers.get('x-qpu-realtime-entropy-improved'), 'true')
  assert.equal(roJsonRes.headers.get('x-qpu-sp800-90b'), 'rct+apt')
  assert.equal(roJsonRes.headers.get('x-qpu-hndl-defense'), 'ml-kem-1024+aes-256-gcm+epoch-ratchet')
  assert.equal(roJsonRes.headers.get('x-qpu-hndl-spacetime-action-js'), '2.40e+41')
  assert.equal(roJsonRes.headers.get('x-qpu-observer-backaction'), 'state-perturbed')
  assert.equal(roJsonRes.headers.get('x-qpu-law-strict'), 'gdpr+eprivacy+iso20889+udhr+ancient-law')
  assert.equal(roJsonRes.headers.get('x-qpu-cnsa-version-duality'), '2.0->3.0-draft')

  const roSvgRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=realtime-og&format=svg`))
  assert.equal(roSvgRes.status, 200)
  assert.ok((roSvgRes.headers.get('content-type') ?? '').includes('image/svg+xml'))
  assert.equal(roSvgRes.headers.get('cache-control'), 'no-store')
  const roSvgText = await roSvgRes.text()
  assert.ok(roSvgText.includes('data-clay-layer="8"'))
  assert.ok(roSvgText.includes('data-realtime-presence="true"'))

  const ogInlineRt = await serveSdk(new Request(`${origin}/api/globals/catalog?view=og&format=svg&realtime=true`))
  assert.equal(ogInlineRt.status, 200, 'ogInlineRt')
  assert.equal(ogInlineRt.headers.get('cache-control'), 'no-store')
  const ogInlineSvg = await ogInlineRt.text()
  assert.ok(ogInlineSvg.includes('data-clay-layer="8"'))

  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=realtime-og&faultInject=leak-ipv4-in-svg`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=realtime-og&faultInject=freeze-entropy-all-zeros`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=realtime-og&faultInject=downgrade-hndl-static-key`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=realtime-og&faultInject=suppress-observer-backaction`))).status, 403)
  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=realtime-og&faultInject=regress-cnsa-version`))).status, 403)
  const roPost = await serveSdk(new Request(`${origin}/api/globals/catalog?view=realtime-og`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({}),
  }))
  assert.equal(roPost.status, 200, 'roPost')

  assert.equal((await serveSdk(new Request(`${origin}/api/globals/catalog?view=admin`, { headers: { 'x-qpu-role': 'admin' } }))).status, 403)
  const admRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=admin`, { headers: { authorization: 'Bearer qpu-admin-sdk-test' } }), { QPU_ADMIN_TOKEN: 'qpu-admin-sdk-test' })
  assert.equal(admRes.status, 200, 'admRes')
  const admJson = await admRes.json() as { zeroHackAndSdkSummary?: { osTargetsCount: number; realtimeBehaviourKindsCount: number; realtimeOgKMin: number } }
  assert.equal(admJson.zeroHackAndSdkSummary?.osTargetsCount, 8)
  assert.equal(admJson.zeroHackAndSdkSummary?.realtimeBehaviourKindsCount, 6)
  assert.equal(admJson.zeroHackAndSdkSummary?.realtimeOgKMin, 3)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: split-architecture, forensics, 34-format agency report, IoT energy, terminal gaps, and bit-plasma views + split headers. */
test('split-architecture, forensics, 34-format agency report, IoT energy, terminal gaps, and bit-plasma views + split headers', async () => {
  const origin = 'https://qpu.uuidna.com'
  const cases: readonly { view: string; fault: string }[] = [
    { view: 'split-architecture', fault: 'drop-github-fallback' },
    { view: 'zenodo-claims', fault: 'claim-external-deposit-minted' },
    { view: 'forensics-entropy', fault: 'drop-agency' },
    { view: 'agency-report-complete', fault: 'claim-unhacked' },
    { view: 'energy-benchmark', fault: 'zero-heat-cost' },
    { view: 'terminal-gaps', fault: 'inject-hook-breach' },
    { view: 'bit-plasma', fault: 'unbalanced-coin-coil' },
  ]
  for (const c of cases) {
    const okRes = await serveSdk(new Request(origin + '/api/globals/catalog?view=' + c.view))
    assert.equal(okRes.status, 200, c.view)
    assert.equal(okRes.headers.get('x-qpu-role'), 'backend')
    assert.equal(okRes.headers.get('x-qpu-backend-origin'), 'https://qpu.uuidna.com')
    assert.equal(okRes.headers.get('x-qpu-frontend-origin'), 'https://qpu.psg.bg')
    assert.equal(okRes.headers.get('x-qpu-backend-fallback'), 'https://raw.githubusercontent.com/uuidna/qpu/main')
    const okJson = await okRes.json() as { holds?: boolean }
    assert.equal(okJson.holds, true, c.view)

    const badRes = await serveSdk(new Request(origin + '/api/globals/catalog?view=' + c.view + '&faultInject=' + c.fault))
    assert.equal(badRes.status, 403, c.view + ':' + c.fault)

    const postRes = await serveSdk(new Request(origin + '/api/globals/catalog?view=' + c.view, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({}),
    }))
    assert.equal(postRes.status, 200, 'POST ' + c.view)
  }

  const fxSvg = await serveSdk(new Request(origin + '/api/globals/catalog?view=forensics-entropy&format=svg'))
  assert.equal(fxSvg.status, 200)
  assert.ok((fxSvg.headers.get('content-type') ?? '').includes('image/svg+xml'))
  assert.ok((await fxSvg.text()).includes('432'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: strict-shadcn-realtime REST GET/POST gate accepts compliant UI and refuses manual overrides with 403 and x-qpu-shadcn-gate. */
test('strict-shadcn-realtime REST GET/POST gate accepts compliant UI and refuses manual overrides with 403 and x-qpu-shadcn-gate', async () => {
  const origin = 'https://qpu.uuidna.com'
  const okRes = await serveSdk(new Request(origin + '/api/globals/catalog?view=strict-shadcn-realtime'))
  assert.equal(okRes.status, 200)
  assert.equal(okRes.headers.get('x-qpu-shadcn-gate'), 'pass')
  const okJson = await okRes.json() as { allowed: boolean; refused: boolean; claimsAbsoluteUnhacked: boolean; verifyOnDemandOnly: boolean }
  assert.equal(okJson.allowed, true)
  assert.equal(okJson.refused, false)
  assert.equal(okJson.claimsAbsoluteUnhacked, false)
  assert.equal(okJson.verifyOnDemandOnly, true)

  const faultRes = await serveSdk(new Request(origin + '/api/globals/catalog?view=strict-shadcn-realtime&fault=inline-style'))
  assert.equal(faultRes.status, 403)
  assert.ok((faultRes.headers.get('x-qpu-shadcn-gate') ?? '').startsWith('fail:'))

  const postBad = await serveSdk(new Request(origin + '/api/globals/catalog', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ view: 'strict-shadcn-realtime', source: '<div style="color:red"><button>Bad</button></div>' }),
  }))
  assert.equal(postBad.status, 403)
  assert.ok((postBad.headers.get('x-qpu-shadcn-gate') ?? '').startsWith('fail:'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: strict nested slugs and strict nested answers resolve full answers and validate SEO meaning over slug standard meaning. */
test('strict nested slugs and strict nested answers resolve full answers and validate SEO meaning over slug standard meaning', async () => {
  const origin = 'https://qpu.uuidna.com'
  const nestedSlug = '/pages/partnerships/banking-certificate-agency'
  const okNested = await serveSdk(new Request(origin + '/api/globals/catalog?view=nested-answers&slug=' + encodeURIComponent(nestedSlug)))
  assert.equal(okNested.status, 200)
  assert.equal(okNested.headers.get('x-qpu-nested-slug'), nestedSlug)
  assert.ok(Number(okNested.headers.get('x-qpu-answers-count') ?? '0') >= 6)
  assert.equal(okNested.headers.get('x-qpu-dialect'), 'en-US')
  const nestedBody = await okNested.json() as { holds: boolean; dialect: string; allAnswersCarryFormulaParamsAxioms: boolean; answers: Array<{ formula: string; params: Record<string, unknown>; axioms: string[]; axiomExplanation: string; axiomGeneratedText: string; speech: { spokenText: string; ssml: string; dialect: string; voice: string; ttsUtility: { utilityId: string; selfReadingEnabled: boolean }; sttUtility: { utilityId: string; interactiveVoiceQueryEnabled: boolean } } }>; breadcrumbs: unknown[]; seo: { holds: boolean; score: number }; answersUrl: string; formulaExplanation: { speech: { spokenText: string }; availableDialects: string[] } }
  assert.equal(nestedBody.holds, true)
  assert.ok(nestedBody.answers.length >= 6 && nestedBody.breadcrumbs.length === 4)
  assert.equal(nestedBody.seo.holds, true)
  assert.equal(nestedBody.seo.score, 100)
  assert.equal(nestedBody.allAnswersCarryFormulaParamsAxioms, true)
  for (const a of nestedBody.answers) {
    assert.ok(a.formula.length > 0 && Object.keys(a.params).length > 0 && a.axioms.length >= 2 && a.axiomExplanation.length > 0 && a.axiomGeneratedText.length > 0)
    assert.ok(a.speech.spokenText.length > 0 && a.speech.ssml.includes('<speak') && a.speech.dialect === 'en-US' && a.speech.voice.length > 0)
    assert.equal(a.speech.ttsUtility.utilityId, 'text-to-speech')
    assert.equal(a.speech.ttsUtility.selfReadingEnabled, true)
    assert.equal(a.speech.sttUtility.utilityId, 'speech-to-text')
    assert.equal(a.speech.sttUtility.interactiveVoiceQueryEnabled, true)
  }
  const bgRes = await serveSdk(new Request(origin + '/api/globals/catalog?view=nested-answers&dialect=bg-BG&slug=' + encodeURIComponent(nestedSlug)))
  const bgBody = await bgRes.json() as typeof nestedBody
  assert.equal(bgBody.dialect, 'bg-BG')
  assert.ok(bgBody.answers[0]!.speech.ssml.includes('xml:lang="bg-BG"'))
  const gbRes = await serveSdk(new Request(origin + '/api/globals/catalog?view=nested-answers&slug=' + encodeURIComponent(nestedSlug), { headers: { 'accept-language': 'en-GB,en;q=0.9' } }))
  assert.equal(((await gbRes.json()) as { dialect: string }).dialect, 'en-GB')
  const controlsHtml = renderSelfReadingSpeechControlsHtml({ slug: nestedSlug, spokenText: nestedBody.formulaExplanation.speech.spokenText, answersUrl: nestedBody.answersUrl, origin, locale: 'en', dialect: 'en-US', availableDialects: nestedBody.formulaExplanation.availableDialects })
  assert.ok(controlsHtml.includes('data-qpu-dialect-select="true"'))
  assert.equal((await serveSdk(new Request(origin + '/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'strict-shadcn-realtime', mode: 'html', source: controlsHtml }) }))).status, 200)
  for (const badReq of [{ slug: '/Pages/BadSlug' }, { slug: '/pages/../secrets' }, { fault: 'orphan-breadcrumb' }, { fault: 'empty-answers' }, { fault: 'missing-formula-axiom' }]) {
    const badNested = await serveSdk(new Request(origin + '/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'nested-answers', ...badReq }) }))
    assert.equal(badNested.status, 403)
  }
  const seoSlug = '/agencies/eu/cert-eu'
  const okSeo = await serveSdk(new Request(origin + '/api/globals/catalog?view=seo-slug-meaning&slug=' + encodeURIComponent(seoSlug)))
  assert.equal(okSeo.status, 200)
  assert.equal(okSeo.headers.get('x-qpu-seo-meaning'), 'pass')
  const seoBody = await okSeo.json() as { holds: boolean; score: number; standardMeaning: { standard: string } }
  assert.equal(seoBody.holds, true)
  assert.equal(seoBody.score, 100)
  assert.ok(seoBody.standardMeaning.standard.length > 0)
  for (const fault of ['slug-invalid', 'title-mismatch', 'content-mismatch', 'canonical-mismatch', 'claim-unhacked']) {
    const badSeo = await serveSdk(new Request(origin + '/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'seo-slug-meaning', slug: seoSlug, fault }) }))
    assert.equal(badSeo.status, 403)
    assert.ok((badSeo.headers.get('x-qpu-seo-meaning') ?? '').startsWith('fail:'))
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: gh-cloudflare integrates GitHub and Cloudflare in Payload via identical client and server tools with strict shadcn UI. */
test('gh-cloudflare integrates GitHub and Cloudflare in Payload via identical client and server tools with strict shadcn UI', async () => {
  const origin = 'https://qpu.uuidna.com'
  const res = await serveSdk(new Request(origin + '/api/globals/catalog?view=gh-cloudflare&perspective=both'))
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('x-qpu-gh-cf'), 'pass')
  assert.equal(res.headers.get('x-qpu-perspective'), 'both')
  const body = await res.json() as ReturnType<typeof invokeGhCloudflareTool>
  assert.equal(body.holds, true)
  assert.equal(body.sameToolsInvariant, true)
  assert.equal(body.tools.length, GH_CLOUDFLARE_TOOLS.length)
  assert.equal(GH_CLOUDFLARE_TOOLS.length, 10)
  assert.ok(GH_CLOUDFLARE_BINDINGS.ghFamilies.length >= 4)
  assert.equal(body.clientPerspective.schemaHash, body.serverPerspective.schemaHash)
  const panelGate = await serveSdk(new Request(origin + '/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'strict-shadcn-realtime', mode: 'html', source: renderGhCloudflarePanelHtml(body) }) }))
  assert.equal(panelGate.status, 200)
  for (const faultInject of ['refused-gh-op', 'secret-leak', 'untrusted-host', 'pbkdf2-exceeded', 'schema-mutation', 'native-binary', 'unhacked-claim', 'missing-binding', 'tool-parity-drift', 'client-secret-exposure'] as const) {
    const bad = await serveSdk(new Request(origin + '/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'gh-cloudflare', faultInject }) }))
    assert.equal(bad.status, 403, faultInject)
    assert.ok((bad.headers.get('x-qpu-gh-cf') ?? '').startsWith('fail:'))
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: utility-entropy-bill converts entropy to plasma via the 1000-bit hint in bounded SEO Payload variant combinations. */
test('utility-entropy-bill converts entropy to plasma via the 1000-bit hint in bounded SEO Payload variant combinations', async () => {
  const origin = 'https://qpu.uuidna.com'
  const res = await serveSdk(new Request(origin + '/api/globals/catalog?view=utility-entropy-bill'))
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('x-qpu-entropy-bill'), 'pass')
  const body = await res.json() as ReturnType<typeof evaluateUtilityEntropyBill>
  assert.equal(body.holds, true)
  assert.equal(body.checks.secondLawRespected, true)
  assert.equal(body.checks.thousandBitHintVerified, true)
  assert.equal(body.checks.blindRsaHonestlySeparated, true)
  assert.equal(body.thousandBitHint.blindRsaComplete, false)
  assert.equal(body.checks.withinEnvironmentLimits, true)
  assert.equal(body.checks.officialPayloadSchemaPreserved, true)
  assert.equal(body.checks.seoCombinationsCompliant, true)
  assert.ok(body.netBalanceEur > 0 && body.reclaimedEnergyJoules > 0)
  assert.ok(body.variantOptionCombinations.materializedCount <= ENV_LIMITS_GUARD.materializedPerRequestMax)
  assert.deepEqual([...body.variantOptionCombinations.collections], ['variantTypes', 'variantOptions', 'products', 'variants'])
  assert.ok(body.utilities.some((u) => u.id === 'text-to-speech') && body.utilities.some((u) => u.id === 'speech-to-text'))
  assert.equal(body.speechUtilities.holds, true)
  assert.equal(body.speechUtilities.extraLlmTokensSpent, 0)
  assert.equal(verifySpeechUtilityRoundTrip({ faultInject: 'stt-mismatch' }).refused, true)
  for (const faultInject of ['entropy-bloat', 'polling-leak', 'duplicate-stack', 'unaccounted-heat', 'perpetual-motion-fraud', 'missing-1000bit-hint', 'blind-rsa-claim', 'env-limit-exceeded', 'schema-mutation', 'seo-combination-invalid', 'unhacked-claim'] as const) {
    const bad = await serveSdk(new Request(origin + '/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'utility-entropy-bill', faultInject }) }))
    assert.equal(bad.status, 403, faultInject)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: frontend-sanity enables MCP user self-confirmation and records unanswered questions as catalog gaps. */
test('frontend-sanity enables MCP user self-confirmation and records unanswered questions as catalog gaps', async () => {
  const okRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=frontend-sanity&question=how%20does%201000bit%20plasma%20billing%20work'))
  assert.equal(okRes.status, 200)
  assert.equal(okRes.headers.get('x-qpu-sanity-mcp'), 'pass')
  const okBody = await okRes.json() as ReturnType<typeof evaluateFrontendUserSanityViaMcp>
  assert.equal(okBody.questionAnswered, true)
  assert.ok(Boolean(okBody.formulaExplanation?.speech?.spokenText))
  const widgetRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'strict-shadcn-realtime', mode: 'html', source: renderFrontendSanityMcpWidgetHtml(okBody) }) }))
  assert.equal(widgetRes.status, 200)
  const gapBody = evaluateFrontendUserSanityViaMcp({ question: 'zz-unanswered-gap-probe-query', faultInject: 'unanswered-question' })
  assert.ok(gapBody.catalogGap?.recorded === true && gapBody.catalogGap?.severity === 'at-least-catalog-gap' && gapBody.catalogGap?.lead.status === 'open')
  for (const faultInject of ['self-attestation-only', 'unverified-claim', 'missing-mcp-confirmation', 'unhacked-claim', 'schema-mutation', 'perpetual-motion-fraud'] as const) {
    assert.equal((await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'frontend-sanity', faultInject }) }))).status, 403, faultInject)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: context-compact compacts agent context via Payload hooks with zero extra LLM tokens keeping only the 14 surrounding superpositions. */
test('context-compact compacts agent context via Payload hooks with zero extra LLM tokens keeping only the 14 surrounding superpositions', async () => {
  const getCc = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=context-compact'))
  assert.equal(getCc.status, 200)
  assert.equal(getCc.headers.get('x-qpu-context-compact'), 'pass')
  assert.equal(getCc.headers.get('x-qpu-extra-tokens'), '0')
  assert.equal(getCc.headers.get('x-qpu-surrounding-superpositions'), '14')
  const body = await getCc.json() as ReturnType<typeof compactAgentContextViaPayloadHooks>
  assert.equal(body.extraLlmTokensSpent, 0)
  assert.equal(body.onlySurroundingSuperpositionsKept, true)
  assert.ok(body.surroundingCount === 14 && body.squareFaces === 6 && body.triangleFaces === 8)
  assert.ok(body.retainedRawEntriesCount === 0 && body.droppedNonSurroundingCount >= 1 && body.tokensSaved > 0)
  assert.ok(Boolean(body.formulaExplanation.speech.spokenText && body.formulaExplanation.speech.ssml))
  for (const s of body.surroundingSuperpositions) assert.ok(Boolean(s.formula && s.params && s.axioms.length && s.axiomGeneratedText && s.speech.spokenText))
  assert.equal((await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'strict-shadcn-realtime', mode: 'html', source: renderAgentContextCompactionPanelHtml(body) }) }))).status, 200)
  const postCc = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'context-compact', contextCompact: { entries: ['e-1', 'e-1', 'e-2'] } }) }))
  assert.equal(postCc.status, 200)
  for (const faultInject of ['llm-token-spend', 'non-surrounding-retained', 'context-bloat', 'secret-leak', 'duplicate-entries', 'schema-mutation', 'unsealed-digest', 'unhacked-claim'] as const) {
    assert.equal((await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'context-compact', faultInject }) }))).status, 403, faultInject)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: site-automation eliminates manual site content logic and resolves all links to internal IDs. */
test('site-automation eliminates manual site content logic and resolves all links to internal IDs', async () => {
  const res = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=site-automation'))
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('x-qpu-site-automation'), 'pass')
  const sa = await res.json() as ReturnType<typeof evaluateSiteContentAutomation>
  assert.ok(sa.zeroManualContentLogic && sa.internalIdLinksOnly && sa.unresolvedLinksCount === 0 && sa.rawExternalAnchorCount === 0)
  assert.equal(deriveSiteNavLinks().length, sa.navLinksCount)
  const rw = rewriteHtmlLinksToInternalIds('<a href="https://www.nist.gov/pqc">NIST</a> <a href="/catalog/00000000-0000-4000-8000-000000000001">Item</a>')
  assert.ok(rw.rawExternalAnchorCount === 0 && rw.unresolvedLinks === 0 && rw.records.every((r) => r.linkType === 'internal' && Boolean(r.relationTo && r.id)))
  assert.ok(rw.html.includes('data-link-type="internal"') && rw.html.includes('data-internal-id='))
  assert.equal((await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'strict-shadcn-realtime', mode: 'html', source: renderSiteContentAutomationPanelHtml(sa) }) }))).status, 200)
  const postSa = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'site-automation' }) }))
  assert.equal(postSa.status, 200)
  for (const faultInject of ['manual-link-bypass', 'unresolved-id', 'raw-external-site-link', 'hardcoded-host-link', 'manual-nav-array', 'missing-relation-to', 'schema-mutation', 'unhacked-claim'] as const) {
    assert.equal((await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'site-automation', faultInject }) }))).status, 403, faultInject)
  }
  for (const rel of ['docs/dist/index.html', 'docs/dist/sanity.html', 'docs/dist/forensics.html', 'docs/dist/releases.html']) {
    if (!existsSync(rel)) continue
    const builtHtml = readFileSync(rel, 'utf8')
    assert.equal(rewriteHtmlLinksToInternalIds(builtHtml).rawExternalAnchorCount, 0, rel)
    assert.ok(builtHtml.includes('data-link-type="internal"') && builtHtml.includes('data-internal-id='), rel)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Closed-loop view=next params define next programs and Payload variants via referrer superposition and 1000-bit prime factors. */
test('Closed-loop view=next params define next programs and Payload variants via referrer superposition and 1000-bit prime factors', async () => {
  const res1 = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=next&duality=primal&faceIndex=0&factorStep=0&limit=7', { headers: { referer: 'https://qpu.psg.bg/storefront' } }))
  assert.equal(res1.status, 200)
  assert.ok(Number(res1.headers.get('x-qpu-next-programs')) > 0)
  assert.ok(Number(res1.headers.get('x-qpu-next-variants')) > 0)
  assert.equal(res1.headers.get('x-qpu-next-primes'), '20')
  assert.equal(res1.headers.get('x-qpu-next-face'), '0')
  assert.ok(Boolean(res1.headers.get('x-qpu-next-params-uuid')))
  const body1 = await res1.json() as { holds: boolean; nextParamsDefineProgramsAndVariants: boolean; claimsAbsoluteUnhacked: boolean; verifyOnDemandOnly: boolean; referrerSuperposition: { surroundingCount: number; activeFaceIndex: number; referrer: string }; nextPrograms: Array<{ sealed: boolean }>; nextProductVariants: Array<{ sealed: boolean; variantType: string }>; nextPrimeFactors: { totalFactors: number; verified: boolean; blindRsaComplete: boolean; activePrime: { prime: string } }; generatedNextParams: { restUrl: string; faceIndex: number; duality: string; factorStep: number; advancesChain: boolean } }
  assert.equal(body1.holds, true)
  assert.equal(body1.nextParamsDefineProgramsAndVariants, true)
  assert.equal(body1.claimsAbsoluteUnhacked, false)
  assert.equal(body1.verifyOnDemandOnly, true)
  assert.equal(body1.referrerSuperposition.surroundingCount, 14)
  assert.equal(body1.referrerSuperposition.referrer, 'https://qpu.psg.bg/storefront')
  assert.equal(body1.nextPrimeFactors.verified, true)
  assert.equal(body1.nextPrimeFactors.blindRsaComplete, false)
  assert.ok(body1.nextPrograms.every((p) => p.sealed) && body1.nextProductVariants.every((v) => v.sealed))
  assert.equal(body1.generatedNextParams.advancesChain, true)
  assert.equal(body1.generatedNextParams.faceIndex, 1)
  assert.equal(body1.generatedNextParams.duality, 'dual')
  const res2 = await serveSdk(new Request(body1.generatedNextParams.restUrl))
  assert.equal(res2.status, 200)
  const body2 = await res2.json() as typeof body1
  assert.equal(body2.holds, true)
  assert.equal(body2.referrerSuperposition.activeFaceIndex, 1)
  assert.equal(body2.generatedNextParams.factorStep, 2)
  assert.notEqual(body2.nextPrimeFactors.activePrime.prime, body1.nextPrimeFactors.activePrime.prime)
  const postRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'next', referrer: body1.generatedNextParams.restUrl, faceIndex: 2, factorStep: 3, duality: 'primal' }) }))
  assert.equal(postRes.status, 200)
  assert.equal(postRes.headers.get('x-qpu-next-face'), '2')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Observability and analytics improve each next step with LPT scheduling and SLO duality. */
test('Observability and analytics improve each next step with LPT scheduling and SLO duality', async () => {
  const obs = analyzeNextObservability({
    runs: 3,
    requests: 2000,
    errors5xx: 1,
    p95LatencyMs: 42,
    cacheHitRatio: 0.75,
    speedupHistory: [2.4, 2.8, 3.1],
    history: [
      { name: 'typecheck', status: 'green', ms: 120000, cached: false },
      { name: 'typecheck', status: 'green', ms: 180000, cached: false },
      { name: 'prose', status: 'red', ms: 4000, cached: false },
      { name: 'prose', status: 'green', ms: 4200, cached: false },
      { name: 'test:unit', status: 'green', ms: 8000, cached: false },
      { name: 'test:unit', status: 'green', ms: 12000, cached: false },
    ],
  })
  assert.equal(obs.sealed, true)
  assert.equal(obs.sloHolds, true)
  assert.equal(obs.lptScheduled, true)
  assert.equal(obs.runsObserved, 3)
  assert.equal(obs.cacheHitRatio, 0.75)
  assert.ok((obs.speedupForecast?.point ?? 0) > 0)
  assert.ok(obs.byStep['typecheck']?.forecastMs && obs.byStep['typecheck']!.p95Ms >= 180000)
  assert.ok(obs.improvements.some((i) => i.kind === 'flaky-step' && i.target === 'prose' && i.priority === 'critical'))
  assert.ok(obs.improvements.some((i) => i.kind === 'bottleneck-budget' && i.target === 'typecheck'))
  assert.ok(obs.improvements.some((i) => i.kind === 'cache-miss-drift' && i.target === 'typecheck'))
  assert.ok(obs.improvements.some((i) => i.kind === 'latency-regression' && i.target === 'test:unit'))
  assert.ok(obs.lptOrder.indexOf('typecheck') < obs.lptOrder.indexOf('prose'), 'LPT orders heavier wave-2 step typecheck before prose')

  const okRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=next&requests=1000&errors5xx=0&cacheHitRatio=0.85'))
  assert.equal(okRes.status, 200)
  assert.equal(okRes.headers.get('x-qpu-next-slo'), 'pass')
  assert.equal(okRes.headers.get('x-qpu-next-cache-hit'), '85')
  const okBody = await okRes.json() as { holds: boolean; observability: ReturnType<typeof analyzeNextObservability> }
  assert.equal(okBody.holds, true)
  assert.equal(okBody.observability.sloHolds, true)
  assert.equal(okBody.observability.sealed, true)

  const badRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=next&requests=100&errors5xx=5'))
  assert.equal(badRes.status, 200)
  assert.equal(badRes.headers.get('x-qpu-next-slo'), 'fail')
  assert.ok(Number(badRes.headers.get('x-qpu-next-improvements')) >= 1)
  const badBody = await badRes.json() as { holds: boolean; observability: ReturnType<typeof analyzeNextObservability> }
  assert.equal(badBody.holds, false)
  assert.equal(badBody.observability.sloHolds, false)
  assert.ok(badBody.observability.improvements.some((i) => i.kind === 'slo-error-budget' && i.priority === 'critical'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 3-host split orientation separates backend API/MCP, qpu.psg.bg tools/proofs, and psg.bg monetisation. */
test('3-host split orientation', async () => {
  assert.equal(QPU_SPLIT_ARCHITECTURE.backend.origin, BACKEND_ORIGIN)
  assert.equal(QPU_SPLIT_ARCHITECTURE.frontend.origin, FRONTEND_ORIGIN)
  assert.equal(QPU_SPLIT_ARCHITECTURE.frontend.orientation, 'technical-tools-and-proofs')
  assert.equal(QPU_SPLIT_ARCHITECTURE.business.hostname, BUSINESS_HOST)
  assert.equal(QPU_SPLIT_ARCHITECTURE.business.origin, PSG_COMMERCIAL_ORIGIN)
  assert.equal(QPU_SPLIT_ARCHITECTURE.business.orientation, 'business-monetisation')
  const splitEval = evaluateQpuOriginSplit({ backendOrigin: BACKEND_ORIGIN, frontendOrigin: FRONTEND_ORIGIN })
  assert.equal(splitEval.holds, true)
  const res = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=split-architecture'))
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('x-qpu-technical-origin'), FRONTEND_ORIGIN)
  assert.equal(res.headers.get('x-qpu-monetisation-origin'), PSG_COMMERCIAL_ORIGIN)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Per-challenge Stripe checkout delivers sealed CC BY-NC-ND 4.0 product and rejects faults. */
test('Per-challenge Stripe checkout', async () => {
  const ok = evaluateChallengeCheckoutOrder({ origin: PSG_COMMERCIAL_ORIGIN })
  assert.equal(ok.holds, true)
  assert.equal(ok.pricingModel, 'per-challenge-solved')
  assert.equal(ok.licenceScope.spdx, 'CC-BY-NC-ND-4.0')
  assert.equal(ok.commercialContract.requiredForCommercialUse, true)
  const baseUrl = 'https://qpu.uuidna.com/api/globals/catalog'
  const getOk = await serveSdk(new Request(`${baseUrl}?view=challenge-checkout`))
  assert.equal(getOk.status, 200)
  assert.equal(getOk.headers.get('cache-control'), 'no-store')
  const postOk = await serveSdk(new Request(baseUrl, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'challenge-checkout', origin: PSG_COMMERCIAL_ORIGIN }) }))
  assert.equal(postOk.status, 200)
  for (const fault of ['commercial-via-stripe', 'deliver-before-payment', 'missing-challenge-params', 'missing-product-in-order', 'license-bypass', 'unhacked-claim'] as const) {
    const bad = await serveSdk(new Request(`${baseUrl}?view=challenge-checkout&fault=${fault}`))
    assert.equal(bad.status, 403, fault)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Beacon & CNSA-version exponential pricing across all products and psg.bg consortium duty. */
test('Beacon & CNSA-version exponential pricing across all products and psg.bg consortium duty', async () => {
  const { auditSubscriptionPricing, computeBeaconExponentialPrice, psgStripeCatalogue } = await import('./index.ts')
  const p2 = computeBeaconExponentialPrice({ baseMinorUnits: 4320, currency: 'EUR', officialCnsaVersion: 2 })
  assert.equal(p2.beaconVerified, true)
  assert.equal(p2.consecutiveBeaconsBound, true)
  assert.equal(p2.periodMs, 60000)
  assert.equal(p2.tamperProofWithinTwoBeacons, true)
  assert.equal(p2.competitiveForAll, true)
  assert.ok(p2.competitiveMinorUnits < 4320 && p2.competitivenessRatio > 100)
  assert.equal(p2.cnsaStandard.officialVersion, 2)
  assert.equal(p2.cnsaStandard.currentStandardProblemsCount, 6)
  assert.equal(p2.cnsaExponentialDropFactor, 1)
  assert.equal(p2.forgeCostBits, 634)
  assert.equal(p2.sealed, true)
  assert.equal(p2.consortiumFramework.origin, 'https://psg.bg')
  assert.equal(p2.consortiumFramework.nistAdoptionIsNistChoice, true)
  assert.equal(p2.consortiumFramework.nistAdoptionClaimed, false)
  const p3 = computeBeaconExponentialPrice({ baseMinorUnits: 4320, currency: 'EUR', officialCnsaVersion: 3 })
  const p3Flag = computeBeaconExponentialPrice({ baseMinorUnits: 4320, currency: 'EUR', cnsaNextVersionOfficiallyPosted: true })
  assert.equal(p3.cnsaExponentialDropFactor, 2)
  assert.ok(p3.competitiveMinorUnits < p2.competitiveMinorUnits && p3.competitivenessRatio > p2.competitivenessRatio)
  assert.equal(p3.competitiveMinorUnits, p2.nextOfficialCnsaMinorUnits)
  assert.equal(p3.competitiveMinorUnits, p3Flag.competitiveMinorUnits)
  assert.equal(p3.cnsaStandard.retiredPriorProblemsCount, 6)
  const p4 = computeBeaconExponentialPrice({ baseMinorUnits: 4320, currency: 'EUR', officialCnsaVersion: 4 })
  assert.equal(p4.cnsaExponentialDropFactor, 4)
  assert.ok(p4.competitiveMinorUnits < p3.competitiveMinorUnits && p4.competitivenessRatio > p3.competitivenessRatio)
  const audit = auditSubscriptionPricing()
  assert.equal(audit.holds, true)
  assert.equal(audit.beaconPricing.allProductsCompetitiveForAll, true)
  const cat = psgStripeCatalogue()
  assert.equal(cat.beaconPricing.allCompetitiveForAll, true)
  const cc = evaluateChallengeCheckoutOrder({ origin: PSG_COMMERCIAL_ORIGIN })
  assert.equal(cc.beaconPricing.competitiveForAll, true)
  // Dual: tampered or non-consecutive beacon refuses competitiveness and escalates price exponentially even if CNSA v3 requested
  const badBeacon = computeBeaconExponentialPrice({ baseMinorUnits: 4320, currency: 'EUR', officialCnsaVersion: 3, beaconOverride: { holds: false, linked: false, outputValue: '', pulses: [{ pulseIndex: 2044991, instant: '2026-12-18T00:03:00Z', holds: true, checks: { signature: true, output: true } }, { pulseIndex: 2044988, instant: '2026-12-18T00:00:00Z', holds: true, checks: { signature: true, output: true } }] } })
  assert.equal(badBeacon.beaconVerified, false)
  assert.equal(badBeacon.competitiveForAll, false)
  assert.equal(badBeacon.tamperProofWithinTwoBeacons, false)
  assert.equal(badBeacon.cnsaExponentialDropFactor, 1)
  assert.equal(badBeacon.consortiumFramework.fullPackageReady, false)
  assert.ok(badBeacon.competitiveMinorUnits > 4320)
  assert.equal(evaluateChallengeCheckoutOrder({ faultInject: 'beacon-pricing-tampered' }).holds, false)
  const badHttp = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=challenge-checkout&fault=beacon-pricing-tampered'))
  assert.equal(badHttp.status, 403)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Strict CAD SVG code purge — @[plugin:cad] SVG binding and non-CAD code purge gates. */
test('Strict CAD SVG code purge', async () => {
  const rep = representCodeAsStrictCad({ path: 'scripts/site.ts' })
  assert.equal(rep.representable, true)
  assert.equal(enforceStrictCadSvg(rep.svgStrictCad).holds, true)
  const purged = purgeNonCadSvgs('<svg><circle r="1"/></svg>')
  assert.equal(purged.purged, 1)
  const audit = auditAndPurgeCodebaseCad([{ path: 'scripts/site.ts' }])
  assert.equal(audit.holds, true)
  const resOk = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'cad-code-purge', path: 'test.svg', source: rep.svgStrictCad }) }))
  assert.equal(resOk.status, 200)
  const resBad = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'cad-code-purge', path: 'bad.svg', source: '<svg><rect/></svg>' }) }))
  assert.equal(resBad.status, 403)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Payload Website blocks compliance and custom website component rejection. */
test('Payload Website blocks compliance', async () => {
  assert.ok(OFFICIAL_PAYLOAD_WEBSITE_BLOCKS.length >= 8)
  assert.ok(SHADCN_FOR_PAYLOAD_UI_GAPS_ONLY.length > 0)
  const html = renderPayloadWebsiteBlock('hero', '<p>Proofs</p>', { userCase: 'qpu.psg.bg' })
  assert.ok(html.includes('data-payload-template="website"') && html.includes('data-payload-design="payloadcms.com"') && !html.includes('PayloadUiPageShell'))
  const passRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=strict-shadcn-realtime'))
  assert.equal(passRes.status, 200)
  assert.equal(passRes.headers.get('x-qpu-payload-website'), 'website-blocks-only')
  assert.equal(passRes.headers.get('x-qpu-cad-svg'), 'strict-program-uuid')
  assert.equal(passRes.headers.get('x-qpu-battery-anim'), 'zero-idle-compositor')
  const badRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=strict-shadcn-realtime&fault=custom-component-violates-payload-website'))
  assert.equal(badRes.status, 403)
  const badJson = await badRes.json() as { violations: string[] }
  assert.ok(badJson.violations.includes('custom-component-violates-payload-website'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: External coverage benchmark parity — external sources match local benchmark schema, energy model, live probes, and reject faults. */
test('External coverage benchmark parity', async () => {
  const localBench = runQpuBenchmarks({ deterministic: true })
  const ext = await benchmarkExternalSourcesCoverage({ deterministic: true, live: true, fetcher: async () => new Response('{"ok":true}', { status: 200 }) })
  assert.equal(ext.holds, true)
  assert.equal(ext.coveragePercent, 100)
  assert.ok(ext.overallSpeedupRatio >= 1 && ext.counts.totalFamilies >= 7)
  assert.equal(ext.parity.schemaMatch, true)
  assert.equal(ext.parity.sameEnergyModel, true)
  assert.equal(ext.parity.sameCoverageFormula, true)
  assert.equal(ext.energyBenchmark.hardwarePowerMeterMeasured, false)
  assert.deepEqual(Object.keys(ext.energyBenchmark), Object.keys(localBench.energyBenchmark))
  assert.equal(ext.liveProbes?.liveCoveragePercent, 100)
  const baseUrl = 'https://qpu.uuidna.com/api/globals/catalog'
  const g = await serveSdk(new Request(`${baseUrl}?view=external-coverage-benchmark`))
  assert.equal(g.status, 200)
  assert.equal(g.headers.get('x-qpu-external-coverage'), 'parity-pass')
  assert.equal(g.headers.get('cache-control'), 'no-store')
  const p = await serveSdk(new Request(baseUrl, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'external-coverage-benchmark', deterministic: true }) }))
  assert.equal(p.status, 200)
  for (const fault of ['drop-external-source', 'untrusted-origin', 'schema-drift', 'fabricate-energy'] as const) {
    const bad = await serveSdk(new Request(`${baseUrl}?view=external-coverage-benchmark&fault=${fault}`))
    assert.equal(bad.status, 403, fault)
    assert.equal(bad.headers.get('x-qpu-external-coverage'), 'parity-refused')
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Nested answers SEO metadata — strict nested-answers endpoint carries SEO metadata. */
test('Nested answers SEO metadata', async () => {
  const res = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=nested-answers'))
  assert.equal(res.status, 200)
  const body = await res.json() as { seo?: { canonical?: string; ogImage?: string } }
  assert.ok(typeof body.seo?.canonical === 'string' && typeof body.seo?.ogImage === 'string')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Payload UI boundary allows shadcn only within @payloadcms/ui components as natural extension rather than customisation. */
test('Payload UI boundary allows shadcn only within @payloadcms/ui components as natural extension rather than customisation', async () => {
  const uiRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/payload-ui'))
  assert.equal(uiRes.status, 200)
  const uiBody = await uiRes.json() as { admin: { shadcnExtension: { onlyWithinPayloadUiComponents: boolean; notCustomisation: boolean; extensionMode: string; surface: string } } }
  assert.equal(uiBody.admin.shadcnExtension.onlyWithinPayloadUiComponents, true)
  assert.equal(uiBody.admin.shadcnExtension.notCustomisation, true)
  assert.equal(uiBody.admin.shadcnExtension.extensionMode, 'natural-payload-extension')
  assert.equal(uiBody.admin.shadcnExtension.surface, 'payload-ui')
  const okRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=strict-shadcn-realtime'))
  assert.equal(okRes.status, 200)
  assert.equal(okRes.headers.get('x-qpu-payload-ui-shadcn'), 'natural-extension')
  const outRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=strict-shadcn-realtime&fault=shadcn-outside-payload-ui'))
  assert.equal(outRes.status, 403)
  assert.equal(outRes.headers.get('x-qpu-payload-ui-shadcn'), 'rejected-outside-payload-ui')
  const outJson = await outRes.json() as { violations: string[] }
  assert.ok(outJson.violations.includes('shadcn-outside-payload-ui-component'))
  const custRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=strict-shadcn-realtime&fault=shadcn-as-customisation'))
  assert.equal(custRes.status, 403)
  const custJson = await custRes.json() as { violations: string[] }
  assert.ok(custJson.violations.includes('shadcn-as-customisation-override'))
  const barePost = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'strict-shadcn-realtime', mode: 'html', source: '<div data-slot="card"><div data-slot="card-header"><h2 data-slot="card-title">Bare</h2></div></div>' }) }))
  assert.equal(barePost.status, 403)
  const wrappedPost = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'strict-shadcn-realtime', mode: 'html', source: wrapShadcnInPayloadUiComponent('QpuPayloadUiHost', '<div data-slot="card"><div data-slot="card-header"><h2 data-slot="card-title">Wrapped</h2></div></div>') }) }))
  assert.equal(wrappedPost.status, 200)
  assert.equal(wrappedPost.headers.get('x-qpu-payload-ui-shadcn'), 'natural-extension')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: DRY grant index handles 500+ synthetic tracks in O(1)/O(N) and powers compete calls/match/candidates over MCP. */
test('DRY grant index handles 500+ synthetic tracks in O(1)/O(N) and powers compete calls/match/candidates over MCP', async () => {
  const mcpCallsRes = await serveMcp(
    new Request('https://qpu.uuidna.com/api/mcp', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 77,
        method: 'tools/call',
        params: { name: 'compete', arguments: { calls: {} } },
      }),
    }),
    {},
  )
  assert.equal(mcpCallsRes.status, 200)
  const mcpCallsBody = (await mcpCallsRes.json()) as {
    result?: { structuredContent?: { op?: string; calls?: { id: string }[] } }
  }
  assert.equal(mcpCallsBody.result?.structuredContent?.op, 'calls')
  assert.ok((mcpCallsBody.result?.structuredContent?.calls?.length ?? 0) >= 8)

  const listOut = listGrantCallsForCompete({ region: 'EU' })
  assert.ok(listOut.calls.length > 0)
  const matchOut = matchGrantCallAgainstCatalog({
    callId: 'eu-horizon-nis2-dora',
    catalog: [
      { id: 'cnsa-nis2', title: 'NIS2 DORA Infrastructure Automation', summary: 'cnsa2 steane qec resilience' },
      { id: 'unrelated', title: 'Coffee Grinder', summary: 'kitchen appliance' },
    ],
  })
  assert.equal(matchOut.callId, 'eu-horizon-nis2-dora')
  assert.ok(matchOut.products.some((p) => p.id === 'cnsa-nis2'))
  const candOut = findGrantCandidatesForGap({
    callId: 'eu-horizon-nis2-dora',
    countries: ['DE', 'US'],
    exclude: ['BG'],
    limit: 5,
  })
  assert.ok(candOut.candidates.length > 0)
  assert.ok(candOut.candidates.every((c) => c.country === 'DE' || c.country === 'US'))

  const syntheticInstitutional = Array.from({ length: 500 }, (_, i) => ({
    id: `synth-inst-${i % 250}`, // includes 250 duplicate ids to assert O(N) deduplication
    institution: `Synthetic Agency ${i}`,
    region: i % 3 === 0 ? 'EU' : i % 3 === 1 ? 'US' : 'GLOBAL',
    focus: 'post-quantum-nis2-acvp-verification',
    pqcSecurityEvidence: 'cnsa-2-0-ml-dsa-87',
    efficiencyEvidence: 'o1-indexed-grants',
    theorem: 'textbook_pqc_standards_three',
  }))
  const t0 = performance.now()
  try {
    registerGrantDataProvider({
      institutionalTracks: [...INSTITUTIONAL_GRANT_TRACKS, ...syntheticInstitutional],
      pqcRewardTracks: CRYPTO_PQC_REWARD_TRACKS,
      commerceWorkPathways: COMMERCE_WORK_PATHWAYS,
      realtimeFeeds: COMMERCE_REALTIME_FEEDS,
    })
    const readiness = evaluateGrantWinReadiness({ region: 'EU' })
    const elapsedMs = performance.now() - t0
    assert.ok(readiness.entriesCount > 50, `Expected EU entries > 50, got ${readiness.entriesCount}`)
    assert.equal(new Set(readiness.entries.map((e) => e.id)).size, readiness.entriesCount)
    assert.ok(elapsedMs < 250, `Expected DRY grant indexing < 250ms, got ${elapsedMs}ms`)
  } finally {
    registerGrantDataProvider({
      institutionalTracks: INSTITUTIONAL_GRANT_TRACKS,
      pqcRewardTracks: CRYPTO_PQC_REWARD_TRACKS,
      commerceWorkPathways: COMMERCE_WORK_PATHWAYS,
      realtimeFeeds: COMMERCE_REALTIME_FEEDS,
    })
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: psg.bg session learnings and CodeQL sanitizers pass positive and negative duality. */
test('psg.bg session learnings and CodeQL sanitizers pass positive and negative duality', async () => {
  for (const blocked of ['169.254.169.254', '100.64.0.1', '127.0.0.1', '10.0.0.1', '172.16.0.1', '192.168.1.1', '0.0.0.0', '[::1]', 'fc00::1', 'fe80::1', 'metadata.internal', 'host.local', 'sub.localhost']) {
    assert.equal(isPrivateOrLoopbackHost(blocked), true, `Expected private/loopback host blocked: ${blocked}`)
  }
  for (const allowed of ['qpu.psg.bg', 'psg.bg', 'codata.org', 'www.nist.gov', 'home.cern']) {
    assert.equal(isPrivateOrLoopbackHost(allowed), false, `Expected public host allowed: ${allowed}`)
  }

  const sqlOk = validateAnalyticsEngineSql("SELECT AVG(double3) FROM qpu_observability_events WHERE blob1 = 'http' AND double3 > 1")
  assert.equal(sqlOk.valid, true)
  assert.equal(sqlOk.dataset, 'qpu_observability_events')
  for (const badSql of [
    'DROP TABLE qpu_observability_events',
    "SELECT * FROM qpu_observability_events WHERE blob1 = 'http'; SELECT 1",
    'SELECT * FROM qpu_observability_events -- comment',
    'SELECT * FROM unknown_dataset',
    'SELECT AVG(double3) FROM qpu_observability_events WHERE double3 > 1',
  ]) {
    assert.equal(validateAnalyticsEngineSql(badSql).valid, false, `Expected SQL rejected: ${badSql}`)
  }

  const obsLowReq = analyzeNextObservability({ requests: 10, errors4xx: 0, cacheHitRatio: 0.1, threatsBlocked: 0 })
  assert.equal(obsLowReq.improvements.some((i) => i.kind === 'edge-cache-hit'), false)

  const obsRich = analyzeNextObservability({
    requests: 100,
    errors4xx: 8,
    errors5xx: 0,
    threatsBlocked: 15,
    cacheHitRatio: 0.25,
    slowRoutes: [{ route: '/api/heavy', avgMs: 920 }],
    concurrentRuns: [{ wallMs: 25, sequentialSumMs: 100 }, { wallMs: 30, sequentialSumMs: 90 }],
  })
  assert.equal(obsRich.health, 'degraded')
  assert.ok(obsRich.improvements.some((i) => i.kind === 'routing-4xx'))
  assert.ok(obsRich.improvements.some((i) => i.kind === 'slow-route' && i.target === '/api/heavy'))
  assert.ok(obsRich.improvements.some((i) => i.kind === 'edge-cache-hit'))
  assert.ok(obsRich.improvements.some((i) => i.kind === 'threat-spike'))
  assert.ok(obsRich.speedupTelemetry.avgSpeedup > 1)
  assert.equal(obsRich.slimObservability.errors4xx, 8)
  assert.equal(obsRich.slimObservability.threatsBlocked, 15)

  const nextObsRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=next&requests=100&errors4xx=10&threatsBlocked=12'))
  assert.equal(nextObsRes.status, 200)
  const nextObsBody = await nextObsRes.json() as { observability: ReturnType<typeof analyzeNextObservability> }
  assert.ok(nextObsBody.observability.improvements.some((i) => i.kind === 'routing-4xx'))
  assert.ok(nextObsBody.observability.improvements.some((i) => i.kind === 'threat-spike'))

  const cap = computeQubitFreeInventoryCapacity({ programUuid: '0d1e2f3a-4b5c-4d6e-8f0a-1b2c3d4e5f6a', allocatedStates: 1 })
  assert.equal(cap.totalQubits, 122)
  assert.equal(cap.isoStandard, ISO.iso9834_8)
  assert.equal(cap.freeQubitPlanesLeft, 121)
  assert.equal(cap.shard, 10)
  const checkout = evaluateChallengeCheckoutOrder({ product: 'qpu-cnsa', variant: 'per-challenge' })
  assert.equal(checkout.qubitInventoryCapacity.totalQubits, 122)
  assert.equal(checkout.qubitInventoryCapacity.freeQubitPlanesLeft, 121)
  assert.equal(checkout.qubitInventoryCapacity.isoStandard, ISO.iso9834_8)

  const nestedHtml = '@layer ui-sdk; :root { --ui-bg: #000; } [data-color-scheme="dark"] { color-scheme: dark; } <scr<script>ipt>alert(1)</script ><button>Bare</button>'
  const auditNested = auditZeroManualOverrides(nestedHtml, { mode: 'tsx', base: 'ui-sdk' })
  assert.ok(auditNested.violations.includes('bare-button'))
  const manyDashes = 'style={{ ' + '-'.repeat(1000) + ': 1 }}'
  assert.equal(typeof auditZeroManualOverrides(manyDashes).clean, 'boolean')

  const adminProj = resolveAdminWorkspaceProjection({ origin: 'https://qpu.uuidna.com' })
  assert.ok(adminProj.agentReady.hiddenRegionsCount >= 1)

  const mdEsc = lexicalToMarkdown({
    root: {
      type: 'root',
      children: [{ type: 'paragraph', children: [{ type: 'text', text: 'a\\', format: 16 }] }],
    },
  })
  assert.ok(mdEsc.includes('\\\\'))

  const primalSeal = evaluateMaximumSpeedupSeal({ lanes: 8, cores: 8, stepCount: 16, sumMs: 8000, wallMs: 1200 })
  assert.equal(primalSeal.maximumSpeedupAchieved, true)
  assert.equal(primalSeal.uuidSpaceComplete, true)
  assert.equal(primalSeal.canSealUuidSpace, true)
  assert.equal(primalSeal.sealed, true)
  const dualSeal = evaluateMaximumSpeedupSeal({ lanes: 1, cores: 8, stepCount: 16, sumMs: 8000, wallMs: 8000 })
  assert.equal(dualSeal.maximumSpeedupAchieved, false)
  assert.equal(dualSeal.uuidSpaceComplete, false)
  assert.equal(dualSeal.canSealUuidSpace, false)
  assert.equal(dualSeal.sealed, false)
  assert.equal(dualSeal.reason, 'uuid-space-incomplete-suboptimal-speedup')
  const dualObs = analyzeNextObservability({ requests: 100, lanes: 1, cores: 8, stepCount: 16, sumMs: 8000, wallMs: 8000 })
  assert.equal(dualObs.sealed, false)
  assert.ok(dualObs.improvements.some((i) => i.kind === 'suboptimal-speedup' && i.priority === 'critical'))
  const primalNextRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=next&lanes=8&cores=8&stepCount=16&sumMs=8000&wallMs=1200'))
  assert.equal(primalNextRes.headers.get('x-qpu-uuid-space-sealed'), 'true')
  const dualNextRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=next&lanes=1&cores=8&stepCount=16&sumMs=8000&wallMs=8000'))
  assert.equal(dualNextRes.headers.get('x-qpu-uuid-space-sealed'), 'false')

  const ramPrimal = materializeProductUuidRamSpace({ availableRamBytes: 16 * 1024 * 1024 * 1024, totalRamBytes: 32 * 1024 * 1024 * 1024, swapBytes: 512 * 1024 * 1024 })
  assert.equal(ramPrimal.summary.productOnlyAllocation, true)
  assert.equal(ramPrimal.summary.allProductsResident, true)
  assert.equal(ramPrimal.summary.ramResidentComplete, true)
  assert.equal(ramPrimal.index.size, THEOREMS.length)
  const ramSealOk = evaluateMaximumSpeedupSeal({ lanes: 8, cores: 8, stepCount: 16, sumMs: 8000, wallMs: 1200, ...ramPrimal.summary })
  assert.equal(ramSealOk.sealed, true)
  assert.equal(ramSealOk.ramSpace.ramResidentComplete, true)
  const ramDualNonProd = evaluateMaximumSpeedupSeal({ lanes: 8, cores: 8, stepCount: 16, sumMs: 8000, wallMs: 1200, ...ramPrimal.summary, nonProductEntries: 1 })
  assert.equal(ramDualNonProd.sealed, false)
  assert.equal(ramDualNonProd.reason, 'uuid-space-incomplete-non-product-ram')
  const ramDualPartial = evaluateMaximumSpeedupSeal({ lanes: 8, cores: 8, stepCount: 16, sumMs: 8000, wallMs: 1200, ...ramPrimal.summary, catalogProductsResident: 10, catalogProductsTotal: THEOREMS.length })
  assert.equal(ramDualPartial.sealed, false)
  assert.equal(ramDualPartial.reason, 'uuid-space-incomplete-products-not-resident-in-ram')
  const ramDualEvict = evaluateMaximumSpeedupSeal({ lanes: 8, cores: 8, stepCount: 16, sumMs: 8000, wallMs: 1200, ...ramPrimal.summary, uuidSpaceEvictions: 1 })
  assert.equal(ramDualEvict.sealed, false)
  assert.equal(ramDualEvict.reason, 'uuid-space-incomplete-ram-pressure')
  const ramHttpOk = await serveSdk(new Request(`https://qpu.uuidna.com/api/globals/catalog?view=next&lanes=8&cores=8&stepCount=16&sumMs=8000&wallMs=1200&availableRamBytes=${ramPrimal.summary.availableRamBytes}&uuidSpaceRamBytes=${ramPrimal.summary.uuidSpaceRamBytes}&uuidSpaceBudgetBytes=${ramPrimal.summary.uuidSpaceBudgetBytes}&catalogProductsTotal=${ramPrimal.summary.catalogProductsTotal}&catalogProductsResident=${ramPrimal.summary.catalogProductsResident}&nonProductEntries=0&uuidSpaceEvictions=0`))
  assert.equal(ramHttpOk.headers.get('x-qpu-ram-uuid-resident'), 'true')
  assert.equal(ramHttpOk.headers.get('x-qpu-uuid-space-sealed'), 'true')
  const ramHttpBad = await serveSdk(new Request(`https://qpu.uuidna.com/api/globals/catalog?view=next&lanes=8&cores=8&stepCount=16&sumMs=8000&wallMs=1200&availableRamBytes=${ramPrimal.summary.availableRamBytes}&uuidSpaceRamBytes=${ramPrimal.summary.uuidSpaceRamBytes}&uuidSpaceBudgetBytes=${ramPrimal.summary.uuidSpaceBudgetBytes}&catalogProductsTotal=${ramPrimal.summary.catalogProductsTotal}&catalogProductsResident=${ramPrimal.summary.catalogProductsResident}&nonProductEntries=1&uuidSpaceEvictions=0`))
  assert.equal(ramHttpBad.headers.get('x-qpu-ram-uuid-resident'), 'false')
  assert.equal(ramHttpBad.headers.get('x-qpu-uuid-space-sealed'), 'false')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Complete 10D CAD endpoint verifies all 10 dimensions and rejects faulted dimensions. */
test('Complete 10D CAD endpoint verifies all 10 dimensions and rejects faulted dimensions', async () => {
  const okRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=cad-10d'))
  assert.equal(okRes.status, 200)
  assert.equal(okRes.headers.get('x-qpu-cad-10d-dimensions'), '10/10')
  assert.equal(okRes.headers.get('x-qpu-cad-10d-verified'), 'true')
  const okJson = await okRes.json() as { workingCount: number; holds: boolean; sealed: boolean }
  assert.deepEqual([okJson.workingCount, okJson.holds, okJson.sealed], [10, true, true])
  const dim3Res = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=cad-10d&dim=3'))
  assert.equal(dim3Res.status, 200)
  assert.equal(dim3Res.headers.get('x-qpu-cad-10d-dimensions'), '3:1/1')
  const faultRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=cad-10d&fault=strip-dim-step&faultDim=7'))
  assert.equal(faultRes.status, 403)
  assert.equal(faultRes.headers.get('x-qpu-cad-10d-verified'), 'false')
  const postRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ view: 'cad-10d' }) }))
  assert.equal(postRes.status, 200)
  assert.equal(postRes.headers.get('x-qpu-cad-10d-verified'), 'true')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: QPU-TIMEOUT-FORENSICS-001: timeout events and manual-work hacks are sealed into forensics-entropy */
test('QPU-TIMEOUT-FORENSICS-001: timeout events and manual-work hacks are sealed into forensics-entropy', async () => {
  const cleanRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=forensics-entropy'))
  assert.equal(cleanRes.status, 200)
  assert.equal(cleanRes.headers.get('x-qpu-timeout-forensics'), 'clean')
  const cleanJson = await cleanRes.json() as { holds: boolean; timeoutForensics: { holds: boolean; sealed: boolean; timedOutCount: number; manualHackCount: number } }
  assert.deepEqual([cleanJson.holds, cleanJson.timeoutForensics.holds, cleanJson.timeoutForensics.sealed, cleanJson.timeoutForensics.timedOutCount, cleanJson.timeoutForensics.manualHackCount], [true, true, true, 0, 0])
  const timeoutRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ view: 'forensics-entropy', timeout: { source: 'step', target: 'test:slow', budgetMs: 60000, elapsedMs: 61250, signal: 'SIGKILL' }, lines: ['git commit --no-verify'] }),
  }))
  assert.equal(timeoutRes.status, 403)
  assert.ok((timeoutRes.headers.get('x-qpu-timeout-forensics') ?? '').startsWith('exposed:'))
  const timeoutJson = await timeoutRes.json() as { holds: boolean; refused: boolean; timeoutForensics: { timedOutCount: number; manualHackCount: number; sealed: boolean } }
  assert.deepEqual([timeoutJson.holds, timeoutJson.refused, timeoutJson.timeoutForensics.timedOutCount, timeoutJson.timeoutForensics.manualHackCount, timeoutJson.timeoutForensics.sealed], [false, true, 1, 1, true])
  const hackRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=forensics-entropy&manualWorkDetected=true'))
  assert.equal(hackRes.status, 403)
  const dropRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=forensics-entropy&timeoutFault=drop-timeout-event'))
  assert.equal(dropRes.status, 403)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: QPU-COORDINATED-RELEASE-SYNC-001: coordinated release sync enforces commit+push together across release repos */
test('QPU-COORDINATED-RELEASE-SYNC-001: coordinated release sync enforces commit+push together across release repos', async () => {
  const okRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=coordinated-release-sync'))
  assert.equal(okRes.status, 200)
  assert.ok((okRes.headers.get('x-qpu-coordinated-release-sync') ?? '').startsWith('synced:'))
  const okJson = await okRes.json() as { holds: boolean; sealed: boolean; topPriorityGoal: string; syncMeansCommitAndPushTogether: boolean; repos: { repo: string }[] }
  assert.deepEqual([okJson.holds, okJson.sealed, okJson.topPriorityGoal, okJson.syncMeansCommitAndPushTogether], [true, true, '/goal', true])
  assert.deepEqual(okJson.repos.map((r) => r.repo), ['uuidna/qpu', 'ceccec/psg'])
  for (const fault of ['pull-only-sync', 'skip-push-after-commit', 'manual-hack-bypass', 'timeout-dropped-from-forensics', 'desynced-repo-target']) {
    const fRes = await serveSdk(new Request(`https://qpu.uuidna.com/api/globals/catalog?view=coordinated-release-sync&fault=${fault}`))
    assert.equal(fRes.status, 403, fault)
    assert.ok((fRes.headers.get('x-qpu-coordinated-release-sync') ?? '').startsWith('refused:'), fault)
  }
  const postRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ view: 'coordinated-release-sync', timeouts: [{ source: 'spawn', target: 'git-fetch-origin', budgetMs: 60000, elapsedMs: 60005, signal: 'SIGKILL' }] }),
  }))
  assert.equal(postRes.status, 403)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: QPU-FORENSIC-WITNESS-EXPERIENCE-001: forensics asks all 14 witnesses questions and experiences every sealed answer */
test('QPU-FORENSIC-WITNESS-EXPERIENCE-001: forensics asks all 14 witnesses questions and experiences every sealed answer', async () => {
  const r1 = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=forensics-witnesses&resetCache=true'))
  assert.equal(r1.status, 200)
  assert.ok((r1.headers.get('x-qpu-forensic-witnesses') ?? '').startsWith('14/14:'))
  const j1 = await r1.json() as { holds: boolean; askedCount: number; experiencedCount: number; cleanCount: number; cacheHits: number; subject: string }
  assert.deepEqual([j1.holds, j1.askedCount, j1.experiencedCount, j1.cleanCount, j1.cacheHits], [true, 14, 14, 14, 0])
  const r2 = await serveSdk(new Request(`https://qpu.uuidna.com/api/globals/catalog?view=forensics-witnesses&uuid=${encodeURIComponent(j1.subject)}`))
  assert.equal(r2.status, 200)
  const j2 = await r2.json() as { cacheHits: number; experiencedCount: number }
  assert.deepEqual([j2.experiencedCount, j2.cacheHits], [14, 14])
  const fxGet = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=forensics-entropy'))
  assert.equal(fxGet.status, 200)
  assert.ok((fxGet.headers.get('x-qpu-forensic-witnesses') ?? '').startsWith('14/14:'))
  const fxPost = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ view: 'forensics-entropy', timeout: { source: 'step', target: 'test:slow', budgetMs: 60000, elapsedMs: 61250, signal: 'SIGKILL' } }),
  }))
  assert.equal(fxPost.status, 403)
  assert.ok((fxPost.headers.get('x-qpu-forensic-witnesses') ?? '').startsWith('14/14:'))
  const fxPostJson = await fxPost.json() as { witnessInterrogation: { askedCount: number; experiencedCount: number; exposedCount: number } }
  assert.equal(fxPostJson.witnessInterrogation.askedCount, 14)
  assert.equal(fxPostJson.witnessInterrogation.experiencedCount, 14)
  assert.ok(fxPostJson.witnessInterrogation.exposedCount >= 1)
  for (const fault of ['silence-witness', 'forge-witness-answer', 'skip-experience', 'break-involution']) {
    const fRes = await serveSdk(new Request(`https://qpu.uuidna.com/api/globals/catalog?view=forensics-witnesses&fault=${fault}`))
    assert.equal(fRes.status, 403, fault)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: QPU-UNREAL-CAD-001: Unreal Engine glTF 2.0, ISO STEP AP242 CAD, and ISO 26324 DOI merge into 16 hexbit variants with binary GLB export */
test('QPU-UNREAL-CAD-001: Unreal Engine glTF 2.0, ISO STEP AP242 CAD, and ISO 26324 DOI merge into 16 hexbit variants with binary GLB export', async () => {
  const res = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=unreal-cad'))
  assert.equal(res.status, 200)
  assert.ok((res.headers.get('x-qpu-unreal-cad') ?? '').startsWith('16/16:'))
  assert.equal(res.headers.get('x-qpu-doi-standard'), 'ISO-26324')
  const j = await res.json() as { holds: boolean; sealed: boolean; variantsCount: number; doi: { resourcesUrl: string }; parity: { stepSha256Matched: boolean; eulerInvariantHeld: boolean; all16HexbitsPresent: boolean; nonEmptyPrimitives: boolean; doiBound: boolean; witnesses14Exact: boolean }; unreal: { glb: { magic: number; version: number; jsonChunkType: number } }; witnessInterrogation: { askedCount: number; experiencedCount: number } }
  assert.deepEqual([j.holds, j.sealed, j.variantsCount, j.doi.resourcesUrl], [true, true, 16, 'https://www.doi.org/the-identifier/resources/'])
  assert.deepEqual([j.parity.stepSha256Matched, j.parity.eulerInvariantHeld, j.parity.all16HexbitsPresent, j.parity.nonEmptyPrimitives, j.parity.doiBound, j.parity.witnesses14Exact], [true, true, true, true, true, true])
  assert.deepEqual([j.unreal.glb.magic, j.unreal.glb.version, j.unreal.glb.jsonChunkType], [0x46546C67, 2, 0x4E4F534A])
  assert.deepEqual([j.witnessInterrogation.askedCount, j.witnessInterrogation.experiencedCount], [14, 14])
  const glbRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=unreal-cad&format=glb'))
  assert.equal(glbRes.status, 200)
  assert.ok((glbRes.headers.get('content-type') ?? '').includes('model/gltf-binary'))
  const buf = new Uint8Array(await glbRes.arrayBuffer())
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  assert.equal(Buffer.from(buf.slice(0, 4)).toString('ascii'), 'glTF')
  assert.equal(dv.getUint32(4, true), 2)
  assert.equal(Buffer.from(buf.slice(16, 20)).toString('ascii'), 'JSON')
  const gltfRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=unreal-cad&format=gltf'))
  assert.equal(gltfRes.status, 200)
  const gltf = await gltfRes.json() as { asset: { version: string }; meshes: { primitives: unknown[] }[]; extensions: { KHR_materials_variants: { variants: unknown[] } } }
  assert.equal(gltf.asset.version, '2.0')
  assert.ok(gltf.meshes[0]!.primitives.length >= 1)
  assert.equal(gltf.extensions.KHR_materials_variants.variants.length, 16)
  const stepRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=unreal-cad&format=step'))
  assert.equal(stepRes.status, 200)
  const stepText = await stepRes.text()
  assert.ok(stepText.includes('ISO-10303-21;') && stepText.includes('AP242'))
  const postRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ view: 'unreal-cad', skin: 'matrix', hexbit: 5 }),
  }))
  assert.equal(postRes.status, 200)
  assert.equal((await postRes.json() as { selectedHexbit: number }).selectedHexbit, 5)
  for (const fault of ['drift-step-sha256', 'unproven-gltf-extension', 'drop-hexbit-variant', 'empty-mesh-primitives', 'silence-witness', 'strip-doi-resource']) {
    const fRes = await serveSdk(new Request(`https://qpu.uuidna.com/api/globals/catalog?view=unreal-cad&fault=${fault}`))
    assert.equal(fRes.status, 403, fault)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: QPU-CF-STRESS-001 Cloudflare product adapter stress view passes 10/10 primal checks and rejects all 11 fault injections */
test('QPU-CF-STRESS-001 Cloudflare product adapter stress view passes 10/10 primal checks and rejects all 11 fault injections', async () => {
  const res = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=cloudflare-stress&burst=16'))
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('x-qpu-cf-stress'), 'pass')
  const j = await res.json() as { holds: boolean; sealed: boolean; productsTested: number; passedCount: number; failedCount: number }
  assert.deepEqual([j.holds, j.sealed, j.productsTested, j.passedCount, j.failedCount], [true, true, 10, 10, 0])
  const singleRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=cloudflare-stress&product=durable-object-prover-container&burst=32'))
  assert.equal(singleRes.status, 200)
  const sj = await singleRes.json() as { holds: boolean; productsTested: number; burst: number }
  assert.deepEqual([sj.holds, sj.productsTested, sj.burst], [true, 1, 32])
  const postRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ view: 'cloudflare-stress', burst: 8 }),
  }))
  assert.equal(postRes.status, 200)
  assert.equal((await postRes.json() as { passedCount: number }).passedCount, 10)
  const faults = ['assets-crash', 'cache-degraded', 'ai-binding-error', 'mailbox-rate-exceeded', 'prover-timeout', 'email-dmarc-fail', 'email-crlf-injection', 'cron-sla-breach', 'pbkdf2-exceeded', 'secret-leak', 'qfs-tamper']
  for (const fault of faults) {
    const fRes = await serveSdk(new Request(`https://qpu.uuidna.com/api/globals/catalog?view=cloudflare-stress&fault=${fault}`))
    assert.equal(fRes.status, 403, fault)
    assert.equal((await fRes.json() as { refused: boolean }).refused, true, fault)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: QPU-PIXEL-FLOW-001 pixel-flow and strict products-only codemode enforce handle admission, endless 10D flow, and Payload Context hooks */
test('QPU-PIXEL-FLOW-001 pixel-flow and strict products-only codemode enforce handle admission, endless 10D flow, and Payload Context hooks', async () => {
  const okRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=pixel-flow&steps=4'))
  assert.equal(okRes.status, 200)
  assert.ok(okRes.headers.get('x-qpu-handle-color')?.startsWith('#'))
  assert.ok(okRes.headers.get('x-qpu-handle-sku')?.startsWith('QPU-'))
  const ok = await okRes.json() as { admitted: boolean; endless: boolean; nextUrl: string; frames: { dimensions10D: unknown[]; witnesses14: unknown[] }[] }
  assert.equal(ok.admitted, true)
  assert.equal(ok.endless, true)
  assert.equal(ok.frames.length, 4)
  assert.equal(ok.frames[0]!.dimensions10D.length, 10)
  assert.equal(ok.frames[0]!.witnesses14.length, 14)
  const nextRes = await serveSdk(new Request(ok.nextUrl))
  assert.equal(nextRes.status, 200)
  assert.equal((await nextRes.json() as { frames: unknown[] }).frames.length, 4)
  for (const [bad, reason] of [['deadbeef', 'unwitnessed-handle'], ['00000000', 'degenerate-handle'], ['not-a-handle', 'invalid-handle-syntax']] as const) {
    const fRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=pixel-flow&handle=' + bad))
    assert.equal(fRes.status, 403, bad)
    const fj = await fRes.json() as { admitted: boolean; reason: string }
    assert.equal(fj.admitted, false, bad)
    assert.equal(fj.reason, reason, bad)
  }
  const cmGet = await serveSdk(new Request('https://qpu.uuidna.com/api/codemod?words=product,witness,products'))
  assert.equal(cmGet.status, 200)
  assert.equal(cmGet.headers.get('x-qpu-codemode-products-only'), 'strict')
  const cmData = await cmGet.json() as { strictProductsOnly: boolean; holds: boolean; contextModels: { holds: boolean }[]; certifiedProducts: { certified: boolean; efficient: boolean; compliant: boolean }[] }
  assert.equal(cmData.strictProductsOnly, true)
  assert.equal(cmData.holds, true)
  assert.equal(cmData.contextModels.length, 2)
  assert.ok(cmData.contextModels.every((m) => m.holds))
  assert.ok(cmData.certifiedProducts.every((p) => p.certified && p.efficient && p.compliant))
  const cmBadHandle = await serveSdk(new Request('https://qpu.uuidna.com/api/codemod?handle=deadbeef'))
  assert.equal(cmBadHandle.status, 403)
  const cmNonStrict = await serveSdk(new Request('https://qpu.uuidna.com/api/codemod?strictProductsOnly=false'))
  assert.equal(cmNonStrict.status, 403)
  const cmPost = await serveSdk(new Request('https://qpu.uuidna.com/api/codemod', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ words: ['product', 'categories'] }),
  }))
  assert.equal(cmPost.status, 200)
  assert.equal((await cmPost.json() as { holds: boolean }).holds, true)
  const thRes = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=pixel-flow&handle=ddcdead7&steps=2'))
  assert.equal(thRes.status, 200)
  assert.equal(thRes.headers.get('x-qpu-handle-color'), '#ddcdead7')
  assert.equal(thRes.headers.get('x-qpu-handle-sku'), 'QPU-DDCDEAD7')
  assert.equal((await thRes.json() as { admitted: boolean }).admitted, true)
  const thCm = await serveSdk(new Request('https://qpu.uuidna.com/api/codemod?handle=ddcdead7&words=theorem,theorems'))
  assert.equal(thCm.status, 200)
  const thCmJson = await thCm.json() as { strictProductsOnly: boolean; holds: boolean }
  assert.deepEqual([thCmJson.strictProductsOnly, thCmJson.holds], [true, true])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: /api/i18n/speak and pixel-flow convert handles into round-trip Glagolitic speech with headers and fail closed on invalid handles. */
test('/api/i18n/speak and pixel-flow convert handles into round-trip Glagolitic speech with headers and fail closed on invalid handles', async () => {
  const getSpeak = await serveSdk(new Request('https://qpu.uuidna.com/api/i18n/speak?handle=f8616365&dialect=cu-Glag'))
  assert.equal(getSpeak.status, 200)
  assert.equal(getSpeak.headers.get('x-qpu-handle-glagolitic'), encodeURIComponent('ⰊⰄ Ⰷ Ⰵ Ⰰ Ⰵ Ⰲ Ⰵ Ⰴ'))
  assert.equal(getSpeak.headers.get('x-qpu-handle-spoken'), 'Izhe Dobro, Dzelo, Est, Az, Est, Vedi, Est, Dobro')
  const getJson = await getSpeak.json() as { holds: boolean; roundTrip: boolean; glagolitic: string; speech: { utterance: { lang: string } } }
  assert.equal(getJson.holds, true)
  assert.equal(getJson.roundTrip, true)
  assert.equal(getJson.glagolitic, 'ⰊⰄ Ⰷ Ⰵ Ⰰ Ⰵ Ⰲ Ⰵ Ⰴ')
  assert.equal(getJson.speech.utterance.lang, 'bg-BG')
  const postSpeak = await serveSdk(new Request('https://qpu.uuidna.com/api/i18n/speak', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ handle: 'f8616365', dialect: 'en-US' }),
  }))
  assert.equal(postSpeak.status, 200)
  const postJson = await postSpeak.json() as { holds: boolean; speech: { utterance: { lang: string } } }
  assert.equal(postJson.holds, true)
  assert.equal(postJson.speech.utterance.lang, 'en-US')
  const badSpeak = await serveSdk(new Request('https://qpu.uuidna.com/api/i18n/speak?handle=not-hex!'))
  assert.equal(badSpeak.status, 400)
  const badJson = await badSpeak.json() as { holds: boolean; reason: string }
  assert.equal(badJson.holds, false)
  assert.equal(badJson.reason, 'invalid-handle')
  const pf = await serveSdk(new Request('https://qpu.uuidna.com/api/globals/catalog?view=pixel-flow&handle=ddcdead7&steps=1'))
  assert.equal(pf.status, 200)
  assert.ok((pf.headers.get('x-qpu-handle-spoken') ?? '').length > 0)
  assert.ok((pf.headers.get('x-qpu-handle-glagolitic') ?? '').length > 0)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: /api/enterprise/multiplayer saves thoughts as products retrievable via /api/products and catalog thought-products view. */
test('/api/enterprise/multiplayer saves thoughts as products retrievable via /api/products and catalog thought-products view', async () => {
  const origin = 'https://qpu.uuidna.com'
  const tok = 'thought-products-admin-token-01'
  const env = { QPU_ADMIN_TOKEN: tok, QPU_ADMIN_ACTOR: 'alice' }
  const mp = await serveSdk(new Request(`${origin}/api/enterprise/multiplayer`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${tok}` },
    body: JSON.stringify({
      docId: 'doc-tp-http',
      base: {},
      thoughts: [{ actor: 'alice', field: 'thought', text: 'Persist thought as product', lamportClock: 1, dim: 5 }],
    }),
  }), env)
  assert.equal(mp.status, 200)
  assert.equal(mp.headers.get('x-qpu-thought-products'), '1:products')
  const mpJson = await mp.json() as { thoughtsSavedAsProductsCount: number; thoughtsPersistedAsProducts: boolean; thoughtProducts: { id: string; handle: string; kind: string; sealed: boolean }[] }
  assert.equal(mpJson.thoughtsSavedAsProductsCount, 1)
  assert.equal(mpJson.thoughtsPersistedAsProducts, true)
  const tp = mpJson.thoughtProducts[0]!
  assert.equal(tp.kind, 'thought-product')
  assert.equal(tp.sealed, true)
  const byId = await serveSdk(new Request(`${origin}/api/products/${tp.id}`), env)
  assert.equal(byId.status, 200)
  assert.equal((await byId.json() as { id: string }).id, tp.id)
  const byHandle = await serveSdk(new Request(`${origin}/api/products/${tp.handle}`), env)
  assert.equal(byHandle.status, 200)
  assert.equal((await byHandle.json() as { id: string }).id, tp.id)
  const listRes = await serveSdk(new Request(`${origin}/api/products?kind=thought-product`), env)
  assert.equal(listRes.status, 200)
  assert.equal(listRes.headers.get('x-qpu-thought-products')?.endsWith(':products'), true)
  const listJson = await listRes.json() as { docs: { id: string }[] }
  assert.ok(listJson.docs.some((d) => d.id === tp.id))
  const viewRes = await serveSdk(new Request(`${origin}/api/globals/catalog?view=thought-products`), env)
  assert.equal(viewRes.status, 200)
  const viewJson = await viewRes.json() as { qfsIntegrity: boolean; docs: { id: string }[] }
  assert.equal(viewJson.qfsIntegrity, true)
  assert.ok(viewJson.docs.some((d) => d.id === tp.id))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: POST /api/chat and POST /api/products create 10D NIST + 16-hexbit RAID products and refuse unauth, empty, and fake superposition guesses. */
test('POST /api/chat and POST /api/products create 10D NIST + 16-hexbit RAID products and refuse unauth, empty, and fake superposition guesses', async () => {
  const origin = 'https://qpu.uuidna.com'
  const tok = 'thought-products-admin-token-02'
  const env = { QPU_ADMIN_TOKEN: tok, QPU_ADMIN_ACTOR: 'alice' }
  const unauth = await serveSdk(new Request(`${origin}/api/products`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ text: 'Blocked unauth thought' }),
  }), env)
  assert.equal(unauth.status, 403)
  const empty = await serveSdk(new Request(`${origin}/api/products`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${tok}` },
    body: JSON.stringify({ text: '<b></b>' }),
  }), env)
  assert.equal(empty.status, 400)
  const created = await serveSdk(new Request(`${origin}/api/products`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${tok}` },
    body: JSON.stringify({ text: 'Direct HTTP 10D NIST product', dim: 7 }),
  }), env)
  assert.equal(created.status, 201)
  assert.equal(created.headers.get('x-qpu-thought-10d-nist'), '10d-nist-verified')
  assert.ok(created.headers.get('x-qpu-raid-superposition'))
  const cJson = await created.json() as { holds: boolean; product: { id: string; handle: string; cad10dNist: { holds: boolean; workingCount: number; remoteNistAttested: boolean }; hexbitRaid: { shardsCount: number } }; harmonicSuperposition: { holds: boolean; superpositionUuid: string } }
  assert.equal(cJson.holds, true)
  assert.equal(cJson.product.cad10dNist.holds, true)
  assert.equal(cJson.product.cad10dNist.workingCount, 10)
  assert.equal(cJson.product.cad10dNist.remoteNistAttested, false)
  assert.equal(cJson.product.hexbitRaid.shardsCount, 16)
  assert.equal(cJson.harmonicSuperposition.holds, true)
  const byId = await serveSdk(new Request(`${origin}/api/products/${cJson.product.id}`), env)
  assert.equal(byId.status, 200)
  const byHandle = await serveSdk(new Request(`${origin}/api/products/${cJson.product.handle}`), env)
  assert.equal(byHandle.status, 200)
  const chat = await serveSdk(new Request(`${origin}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${tok}` },
    body: JSON.stringify({ prompt: 'post-quantum fips 203 thought product', turns: 2, deterministic: true }),
  }), env)
  assert.equal(chat.status, 200)
  assert.equal(chat.headers.get('x-qpu-thought-10d-nist'), '10d-nist-verified')
  assert.ok(chat.headers.get('x-qpu-raid-superposition'))
  const chatJson = await chat.json() as { thoughtsSavedAsProductsCount: number; thoughts10DNistVerified: boolean; harmonicSuperposition: { holds: boolean } }
  assert.ok(chatJson.thoughtsSavedAsProductsCount >= 1)
  assert.equal(chatJson.thoughts10DNistVerified, true)
  assert.equal(chatJson.harmonicSuperposition.holds, true)
  const badGuess = await serveSdk(new Request(`${origin}/api/globals/catalog?view=thought-products&guess=00000000-0000-4000-8000-000000000000`), env)
  assert.equal(badGuess.status, 403)
})
