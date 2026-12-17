// Black-box acceptance tests for the Milestone M2 10-stage definePlugin combinatorial mesh, .md/write-boundary sandbox, QoS syscalls, official plugin schemas, template presets, and quantum-clock audit ledger.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  DEFAULT_SANDBOX_EXPORT_PREFIXES,
  PAYLOAD_TEMPLATE_PRESETS,
  PLUGIN_AUTOMATION_MESH,
  PLUGIN_MESH_MAX_MASK,
  PLUGIN_MESH_SPACE,
  PLUGIN_MESH_STAGE_ORDER,
  QOS_PARTS,
  auditPayloadPluginSandbox,
  auditSandboxWriteBoundaries,
  composePluginMesh,
  createPayloadPluginSandbox,
  createSandboxAuditLedger,
  decodePluginMask,
  distributeAcrossPlugins,
  encodePluginMask,
  executeQosSyscall,
  hardenedSandboxEvaluate,
  inspectSandboxPaths,
  installPayloadTemplate,
  runPluginAutomation,
  sanitizeSandboxSearchText,
} from './index.ts'
import { createUnifiedPayloadHooks, executeViaContextHooks, runPayloadHooks } from '../index.ts'
import { createQfsInMemoryStore, evaluateAccessSync, issueInternalKernelToken, buildQpuCollectionConfigs, createRuntimePayloadRequest } from '../runtime/index.ts'
import { OFFICIAL_PLUGINS } from '../../../d/e/a/3/e/d/e/1/index.ts'
import { stamp } from '../../../clock/index.ts'
import { gateMcpRpcRequest } from '../../../7/6/a/e/5/0/3/9/index.ts'
import { inspectOfficialPluginSchema, OFFICIAL_PAYLOAD_PLUGINS, type OfficialPayloadPluginSlug } from '../../../../../../../adapters/payload/codemod.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10-stage plugin mesh encodes and decodes all 1024 combinations (0..1023) 1-to-1 with R2 stages and preserves OFFICIAL_PLUGINS and legacy automation compatibility. */
test('10-stage plugin mesh encodes and decodes all 1024 combinations (0..1023) 1-to-1 with R2 stages and preserves OFFICIAL_PLUGINS and legacy automation compatibility', () => {
  assert.deepEqual([...PLUGIN_MESH_STAGE_ORDER], [
    'nested-docs',
    'redirects',
    'seo',
    'form-builder',
    'import-export',
    'search',
    'sentry',
    'stripe',
    'multi-tenant',
    'richtext-lexical',
  ])
  assert.equal(PLUGIN_MESH_SPACE, 1024)
  assert.equal(PLUGIN_MESH_MAX_MASK, 1023)
  assert.equal(OFFICIAL_PLUGINS.length, 9)
  assert.equal(PLUGIN_AUTOMATION_MESH.length, 10)

  for (let i = 0; i < PLUGIN_AUTOMATION_MESH.length; i += 1) {
    const stage = PLUGIN_AUTOMATION_MESH[i]!
    assert.equal(stage.bit, i)
    assert.equal(stage.mask, 1 << i)
    assert.equal(stage.stageId, PLUGIN_MESH_STAGE_ORDER[i])
  }

  for (let mask = 0; mask <= PLUGIN_MESH_MAX_MASK; mask += 1) {
    const decoded = decodePluginMask(mask)
    assert.equal(encodePluginMask(decoded), mask)
  }
  assert.throws(() => decodePluginMask(-1), /invalid-plugin-mask/)
  assert.throws(() => decodePluginMask(1024), /invalid-plugin-mask/)
  assert.throws(() => decodePluginMask(1.5), /invalid-plugin-mask/)
  assert.throws(() => encodePluginMask(['nonexistent-stage']), /unknown-plugin-stage/)

  const autoFull = runPluginAutomation({
    kind: 'case-discovered',
    id: 'fips-203-ml-kem',
    title: 'FIPS 203 ML-KEM',
    tenant: 'psg',
  })
  assert.equal(autoFull.mask, 1023)
  assert.equal(autoFull.combinationSpace, 1024)
  assert.equal(autoFull.pluginsExecuted, 10)
  assert.equal(autoFull.sandboxEnforcedBy, 'default-payload-plugins')
  assert.ok(autoFull.projections.ecommerce)
  assert.ok(autoFull.projections.mcp)
  assert.equal(autoFull.holds, true)

  const dist = distributeAcrossPlugins({ tenant: 'psg' })
  assert.equal(dist.officialPluginsCount, 9)
  assert.equal(dist.stagesCount, 10)
  assert.equal(dist.combinationSpace, 1024)
  assert.equal(dist.holds, true)

  const sbAudit = auditPayloadPluginSandbox()
  assert.equal(sbAudit.enforcedBy, 'default-payload-plugins')
  assert.equal(sbAudit.officialPluginsCount, 9)
  assert.equal(sbAudit.meshPluginsCount, 10)
  assert.equal(sbAudit.holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: composePluginMesh builds real Payload Configs for empty, singleton, pair, trinity, arbitrary bitmasks, and full 10-stage mesh, propagating active hooks under overrideAccess false while inactive stages never execute or leak. */
test('composePluginMesh builds real Payload Configs for empty, singleton, pair, trinity, arbitrary bitmasks, and full 10-stage mesh, propagating active hooks under overrideAccess false while inactive stages never execute or leak', async () => {
  const masks: readonly number[] = [
    0,
    1 << 0,
    1 << 2,
    1 << 6,
    (1 << 2) | (1 << 5),
    (1 << 0) | (1 << 2) | (1 << 9),
    0b1010101011,
    PLUGIN_MESH_MAX_MASK,
  ]

  for (const mask of masks) {
    const mesh = await composePluginMesh(mask, { tenant: 'uuidna' })
    assert.equal(mesh.mask, mask)
    assert.equal(mesh.combinationSpace, 1024)
    assert.equal(mesh.plugins.length, mesh.activeStageIds.length)
    assert.ok(mesh.config.collections.length >= 18)

    const res = await mesh.runCollectionHooks({
      collection: 'products',
      operation: 'create',
      doc: {
        id: `prod-${mask}`,
        title: `Quantum Product ${mask}`,
        slug: `quantum-product-${mask}`,
        tenant: 'uuidna',
        _status: 'published',
      },
      user: { id: 'ed-1', role: 'editor', tenant: 'uuidna' },
      context: { tenant: 'uuidna' },
    })

    assert.equal(res.allowed, true)
    assert.equal(res.sandboxDecision.enforcedBy, 'default-payload-plugins')
    assert.equal(res.context.overrideAccess, false)

    for (const activeId of res.activeStageIds) {
      assert.ok(mesh.activeStageIds.includes(activeId as never), `unexpected active stage ${activeId} for mask ${mask}`)
    }
    for (const disabledId of mesh.disabledStageIds) {
      assert.equal(res.activeStageIds.includes(disabledId), false, `disabled stage ${disabledId} executed`)
      assert.equal(disabledId in res.stageOutputs, false, `disabled stage ${disabledId} emitted output`)
    }

    if (mask === 0) {
      assert.deepEqual(res.visitedPlugins, [])
      assert.equal(res.doc.breadcrumbs, undefined)
      assert.equal(res.doc.meta, undefined)
      assert.equal(res.doc.content, undefined)
      assert.equal(res.context.telemetryEvents, undefined)
    }
    if (mask === (1 << 2)) {
      assert.ok(res.doc.meta)
      assert.equal(res.doc.breadcrumbs, undefined)
      assert.equal(res.doc.content, undefined)
      assert.equal(res.context.telemetryEvents, undefined)
    }
    if (mask === PLUGIN_MESH_MAX_MASK) {
      assert.ok(res.doc.breadcrumbs)
      assert.ok(res.doc.meta)
      assert.ok(res.doc.content)
      assert.ok(Array.isArray(res.context.telemetryEvents) && res.context.telemetryEvents.length > 0)
      assert.ok(res.context.tenantWhere)
    }
  }

  const namedMesh = await composePluginMesh(['seo', 'multi-tenant', '@payloadcms/plugin-sentry'], { tenant: 'uuidna' })
  assert.deepEqual(namedMesh.activeStageIds, ['seo', 'sentry', 'multi-tenant'])

  await assert.rejects(
    () => namedMesh.runCollectionHooks({
      collection: 'products',
      operation: 'create',
      doc: { id: 'p-guest', title: 'Blocked', tenant: 'uuidna', _status: 'published' },
      user: { id: 'g-1', role: 'guest-reader', tenant: 'uuidna' },
    }),
    /qpu-mesh-rbac-denied:products:create/,
  )

  await assert.rejects(
    () => namedMesh.runCollectionHooks({
      collection: 'products',
      operation: 'create',
      doc: { id: 'p-ovr', title: 'Blocked Override', tenant: 'uuidna', _status: 'published' },
      user: { id: 'ed-1', role: 'editor', tenant: 'uuidna' },
      context: { overrideAccess: true },
    }),
    /payload-sandbox-denied:privilege-escalation-refused/,
  )

  await assert.rejects(
    () => namedMesh.runCollectionHooks({
      collection: 'products',
      operation: 'create',
      doc: { id: 'p-xtenant', title: 'Cross Tenant', tenant: 'foreign-tenant', _status: 'published' },
      user: { id: 'ed-1', role: 'editor', tenant: 'uuidna' },
      context: { tenant: 'uuidna' },
    }),
    /qpu-mesh-where-denied|payload-sandbox-denied:cross-tenant-boundary-refused/,
  )
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: hardened sandbox blocks .md/.markdown writes outside allowlist, protected repo paths, deep objects, >6-layer percent encoding, tab-obfuscated javascript scheme, recursive fields, double-encoded traversals, symlink escapes, forged generator headers, and overrideAccess across all non-system roles while sanitizing search text and allowing safe exports. */
test('hardened sandbox blocks .md/.markdown writes outside allowlist, protected repo paths, deep objects, >6-layer percent encoding, tab-obfuscated javascript scheme, recursive fields, double-encoded traversals, symlink escapes, forged generator headers, and overrideAccess across all non-system roles while sanitizing search text and allowing safe exports', () => {
  assert.deepEqual([...DEFAULT_SANDBOX_EXPORT_PREFIXES], ['sandbox-exports/'])
  assert.equal(auditSandboxWriteBoundaries().holds, true)

  const pageHooks = createUnifiedPayloadHooks({ collection: 'pages' })
  assert.throws(
    () => runPayloadHooks(pageHooks, {
      operation: 'create',
      doc: {
        id: 'p-rogue-md',
        slug: 'p-rogue-md',
        tenant: 'uuidna',
        files: [{ path: '.agents/skills/qpu/SKILL.md' }],
      },
      user: { id: 'ed-1', role: 'editor', tenant: 'uuidna' },
      context: { tenant: 'uuidna' },
    }),
    /payload-sandbox-denied:md-write-boundary-refused/,
  )

  assert.throws(
    () => executeViaContextHooks({
      collection: 'pages',
      operation: 'update',
      doc: { id: 'p-admin-ovr', slug: 'p-admin-ovr', tenant: 'uuidna' },
      user: { id: 'adm-1', role: 'admin', tenant: 'uuidna' },
      context: { tenant: 'uuidna', overrideAccess: true },
    }),
    /payload-sandbox-denied:privilege-escalation-refused/,
  )

  const sandbox = createPayloadPluginSandbox({ tenant: 'uuidna' })
  const nonSystemRoles = ['admin', 'coordinator', 'swarm-coordinator', 'editor', 'partner', 'agent', 'swarm-worker', 'guest-reader']
  for (const role of nonSystemRoles) {
    const decision = sandbox.evaluate({
      agentId: `actor-${role}`,
      role,
      tenant: 'uuidna',
      targetTenant: 'uuidna',
      collection: 'products',
      operation: 'update',
      overrideAccess: true,
    })
    assert.equal(decision.allowed, false, `expected overrideAccess denial for ${role}`)
    assert.ok(decision.violations.includes('privilege-escalation-refused'), `missing privilege-escalation-refused for ${role}`)
  }

  const systemAllowed = sandbox.evaluate({
    agentId: 'kernel-bootstrap',
    role: 'coordinator',
    tenant: 'uuidna',
    targetTenant: 'uuidna',
    collection: 'products',
    operation: 'update',
    overrideAccess: true,
    systemKernelToken: issueInternalKernelToken(),
    path: '/catalog/fips-203',
  })
  assert.equal(systemAllowed.allowed, true)

  // Deep object >16 levels
  let deepObj: Record<string, unknown> = { leaf: 'ok' }
  for (let d = 0; d < 18; d += 1) deepObj = { nested: deepObj }

  // >6-layer percent encoding
  const encoded7 = '%'.repeat(0) + '%2525252525252e%2525252525252e/AGENTS.md'

  const negativeCases: readonly { name: string; req: Parameters<typeof sandbox.evaluate>[0]; expectedViolation: string }[] = [
    {
      name: 'root README.md exportPath',
      req: { agentId: 'a1', role: 'editor', tenant: 'uuidna', collection: 'exports', operation: 'create', exportPath: 'README.md' },
      expectedViolation: 'md-write-boundary-refused',
    },
    {
      name: 'unlisted docs notes.mdx filename',
      req: { agentId: 'a2', role: 'editor', tenant: 'uuidna', collection: 'exports', operation: 'create', filename: 'docs/notes.mdx' },
      expectedViolation: 'md-write-boundary-refused',
    },
    {
      name: 'dot-markdown file inside payload',
      req: { agentId: 'a2b', role: 'editor', tenant: 'uuidna', collection: 'exports', operation: 'create', payload: { filePath: 'docs/notes.markdown' } },
      expectedViolation: 'md-write-boundary-refused',
    },
    {
      name: 'targetPath outside sandbox allowlist',
      req: { agentId: 'a2c', role: 'editor', tenant: 'uuidna', collection: 'exports', operation: 'create', payload: { targetPath: '../../AGENTS.md' } },
      expectedViolation: 'path-traversal-refused',
    },
    {
      name: 'protected .claude markdown file inside files array',
      req: { agentId: 'a3', role: 'coordinator', tenant: 'uuidna', collection: 'pages', operation: 'create', files: [{ path: '.claude/rules/hack.md' }] },
      expectedViolation: 'md-write-boundary-refused',
    },
    {
      name: 'double-percent-encoded traversal in to.url',
      req: { agentId: 'a4', role: 'editor', tenant: 'uuidna', collection: 'redirects', operation: 'update', to: { type: 'custom', url: '%252e%252e/%252e%252e/AGENTS.md' } },
      expectedViolation: 'path-traversal-refused',
    },
    {
      name: 'unbounded >6-layer percent encoding',
      req: { agentId: 'a4b', role: 'editor', tenant: 'uuidna', collection: 'pages', operation: 'update', path: encoded7 },
      expectedViolation: 'unbounded-percent-encoding',
    },
    {
      name: 'phish url in to.url',
      req: { agentId: 'a4c', role: 'editor', tenant: 'uuidna', collection: 'redirects', operation: 'update', to: { type: 'custom', url: 'https://evil.example/phish' } },
      expectedViolation: 'egress-host-refused',
    },
    {
      name: 'backslash traversal in nested payload exportPath',
      req: { agentId: 'a5', role: 'editor', tenant: 'uuidna', collection: 'exports', operation: 'create', payload: { nested: { exportPath: '..\\..\\STATUS.md' } } },
      expectedViolation: 'path-traversal-refused',
    },
    {
      name: 'null byte in sandbox-exports filename',
      req: { agentId: 'a6', role: 'editor', tenant: 'uuidna', collection: 'exports', operation: 'create', filename: 'sandbox-exports/bad%00.md' },
      expectedViolation: 'path-traversal-refused',
    },
    {
      name: 'symlink escape via links array',
      req: { agentId: 'a7', role: 'admin', tenant: 'uuidna', collection: 'pages', operation: 'create', links: [{ path: 'sandbox-exports/link', target: '/etc/passwd' }] },
      expectedViolation: 'symlink-escape-refused',
    },
    {
      name: 'forged generated-by header inside payload',
      req: { agentId: 'a8', role: 'admin', tenant: 'uuidna', collection: 'pages', operation: 'create', payload: { body: '<!--\n// generated by forged -->\n# Fake' } },
      expectedViolation: 'forged-generator-header-refused',
    },
    {
      name: 'forged hardware mark inside payload',
      req: { agentId: 'a9', role: 'editor', tenant: 'uuidna', collection: 'pages', operation: 'create', payload: { body: ['<!--', 'hardware', '-->'].join(' ') } },
      expectedViolation: 'forged-generator-header-refused',
    },
    {
      name: 'javascript url in redirectUrl',
      req: { agentId: 'a10', role: 'editor', tenant: 'uuidna', collection: 'redirects', operation: 'create', redirectUrl: 'javascript:alert(1)' },
      expectedViolation: 'xss-injection-refused',
    },
    {
      name: 'tab-obfuscated java\\tscript scheme',
      req: { agentId: 'a11', role: 'editor', tenant: 'uuidna', collection: 'redirects', operation: 'create', redirectUrl: 'java\tscript:alert(1)' },
      expectedViolation: 'xss-injection-refused',
    },
    {
      name: 'payload depth exceeding 16 levels',
      req: { agentId: 'a12', role: 'editor', tenant: 'uuidna', collection: 'pages', operation: 'create', payload: deepObj },
      expectedViolation: 'sandbox-depth-exceeded',
    },
  ]

  for (const tc of negativeCases) {
    const res = sandbox.evaluate(tc.req)
    assert.equal(res.allowed, false, `${tc.name} should be denied`)
    assert.ok(res.violations.includes(tc.expectedViolation), `${tc.name} missing ${tc.expectedViolation}; got ${res.violations.join(',')}`)
  }

  // Global sanitizeSandboxSearchText strips XSS & secret markers
  const scrubbed = sanitizeSandboxSearchText('Hello <script>alert(1)</script> sk_live_secret_xyz')
  assert.equal(scrubbed.includes('<script>'), false)
  assert.equal(scrubbed.includes('sk_live_'), false)
  assert.ok(scrubbed.includes('[redacted]'))

  // Relationship-object { id: 'foreign' } tenant denied in collection access
  const prodCol = buildQpuCollectionConfigs().find((c) => c.slug === 'products')!
  const relReq = createRuntimePayloadRequest({ user: { id: 'g-rel', role: 'guest-reader', tenant: 'tenant-a' } })
  const relDenied = evaluateAccessSync(
    prodCol.access!.read as Parameters<typeof evaluateAccessSync>[0],
    relReq,
    { id: 'doc-rel', _status: 'published', tenant: { id: 'foreign' } },
  )
  assert.equal(relDenied.allowed, false)

  const safePathCheck = inspectSandboxPaths({
    operation: 'create',
    collection: 'exports',
    exportPath: 'sandbox-exports/2026-audit.md',
  })
  assert.equal(safePathCheck.allowed, true)

  const safeExport = sandbox.evaluate({
    agentId: 'exporter-safe',
    role: 'editor',
    tenant: 'uuidna',
    targetTenant: 'uuidna',
    collection: 'exports',
    operation: 'create',
    exportPath: 'sandbox-exports/2026-audit.md',
    payload: { title: 'Safe Export', format: 'ndjson' },
  })
  assert.equal(safeExport.allowed, true)
  assert.equal(safeExport.verdict, 'sandbox-allowed')
  assert.equal(safeExport.enforcedBy, 'default-payload-plugins')

  const safeHookExec = executeViaContextHooks({
    collection: 'pages',
    operation: 'create',
    doc: { id: 'p-safe', slug: 'p-safe', title: 'Safe Page', tenant: 'uuidna', _status: 'published' },
    user: { id: 'ed-1', role: 'editor', tenant: 'uuidna' },
    context: { tenant: 'uuidna' },
  })
  assert.equal(safeHookExec.holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: createSandboxAuditLedger enforces quantum clock stamp binding, SHA-384 hash chain integrity, and rejects negative, non-finite, or non-monotonic timestamps. */
test('createSandboxAuditLedger enforces quantum clock stamp binding, SHA-384 hash chain integrity, and rejects negative, non-finite, or non-monotonic timestamps', () => {
  const ledger = createSandboxAuditLedger()
  const t1 = 1_750_000_000_000
  const e0 = ledger.record({
    collection: 'products',
    docId: 'd0',
    action: 'create',
    actor: 'editor-1',
    snapshot: { ok: true },
    trustedNowMs: t1,
  })
  assert.equal(e0.seq, 0)
  assert.equal(e0.quantumClockMs, t1)
  assert.equal(e0.quantumStamp, stamp(t1))

  const e1 = ledger.record({
    collection: 'products',
    docId: 'd1',
    action: 'update',
    actor: 'editor-1',
    snapshot: { step: 2 },
    trustedNowMs: t1 + 500,
  })
  assert.equal(e1.seq, 1)
  assert.equal(e1.prevHash, e0.hash)
  assert.deepEqual(ledger.verifyChain(), { intact: true, count: 2, brokenAt: -1, reason: null })

  assert.throws(
    () => ledger.record({ collection: 'products', docId: 'd-neg', action: 'create', actor: 'a', snapshot: {}, trustedNowMs: -1 }),
    /invalid-sandbox-audit-clock/,
  )
  assert.throws(
    () => ledger.record({ collection: 'products', docId: 'd-nan', action: 'create', actor: 'a', snapshot: {}, trustedNowMs: Number.NaN }),
    /invalid-sandbox-audit-clock/,
  )
  assert.throws(
    () => ledger.record({ collection: 'products', docId: 'd-inf', action: 'create', actor: 'a', snapshot: {}, trustedNowMs: Number.POSITIVE_INFINITY }),
    /invalid-sandbox-audit-clock/,
  )
  assert.throws(
    () => ledger.record({ collection: 'products', docId: 'd-rewind', action: 'update', actor: 'a', snapshot: {}, trustedNowMs: t1 + 100 }),
    /non-monotonic-quantum-clock/,
  )

  const dec = hardenedSandboxEvaluate(
    {
      agentId: 'agent-1',
      role: 'editor',
      tenant: 'uuidna',
      targetTenant: 'uuidna',
      operation: 'create',
      payload: { nowMs: 1, nowSeconds: 1, issuedAt: 1, slug: 'safe-clock' },
    },
    { tenant: 'uuidna', ledger },
  )
  assert.equal(dec.allowed, true)
  assert.ok(dec.quantumClockMs >= t1 + 500)
  assert.equal(dec.quantumStamp, stamp(dec.quantumClockMs))
  assert.equal(dec.auditChainIntact, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: inspectOfficialPluginSchema, executeQosSyscall across all 8 QOS_PARTS, and installPayloadTemplate across all 6 presets and custom templates operate over QFS with fail-closed RBAC and Merkle integrity. */
test('inspectOfficialPluginSchema, executeQosSyscall across all 8 QOS_PARTS, and installPayloadTemplate across all 6 presets and custom templates operate over QFS with fail-closed RBAC and Merkle integrity', async () => {
  // Official @payloadcms/plugin-* schema inspection
  const officialSlugs = Object.keys(OFFICIAL_PAYLOAD_PLUGINS) as OfficialPayloadPluginSlug[]
  assert.equal(officialSlugs.length, 11)
  for (const slug of officialSlugs) {
    const schema = await inspectOfficialPluginSchema(slug)
    assert.equal(schema.slug, slug)
    assert.ok(Array.isArray(schema.collections) && schema.collections.length >= 4)
  }

  // QOS syscalls across all 8 QOS_PARTS
  assert.equal(QOS_PARTS.length, 8)
  const store = createQfsInMemoryStore()
  for (const partSpec of QOS_PARTS) {
    const readRes = executeQosSyscall({ part: partSpec.part, action: 'verify', role: 'viewer', store })
    assert.equal(readRes.allowed, true)
    assert.equal(readRes.holds, true)
    assert.equal(readRes.part, partSpec.part)

    const guestWrite = executeQosSyscall({ part: partSpec.part, action: 'write', role: 'guest-reader', store })
    assert.equal(guestWrite.allowed, false)
    assert.ok(guestWrite.violations.includes('qos-privileged-role-required'))

    const coordWrite = executeQosSyscall({
      part: partSpec.part,
      action: 'write',
      role: 'coordinator',
      authenticated: true,
      path: `sandbox-exports/${partSpec.program}.json`,
      store,
      clientInput: { nowMs: 1 },
    })
    assert.equal(coordWrite.allowed, true)
    assert.deepEqual(coordWrite.quantumClock.rejectedClientClockOverrides, ['nowMs'])
  }

  // installPayloadTemplate across all 6 presets + custom template
  const presetIds = Object.keys(PAYLOAD_TEMPLATE_PRESETS) as (keyof typeof PAYLOAD_TEMPLATE_PRESETS)[]
  assert.equal(presetIds.length, 6)
  for (const presetId of presetIds) {
    const installed = await installPayloadTemplate({ template: presetId, store, role: 'coordinator', authenticated: true })
    assert.equal(installed.installed, true)
    assert.equal(installed.holds, true)
    assert.equal(installed.presetMatched, true)
    assert.equal(installed.qfsBacked, true)
    assert.equal(installed.qfsIntegrity.holds, true)
  }

  const customInstalled = await installPayloadTemplate({
    template: 'custom-quantum-portal',
    customCollections: ['users', 'products', 'wallets'],
    customGlobals: ['catalog'],
    pluginSelection: ['search', 'redirects'],
    tenant: 'custom-tenant',
    store,
    role: 'admin',
    authenticated: true,
  })
  assert.equal(customInstalled.installed, true)
  assert.equal(customInstalled.presetMatched, false)
  assert.equal(customInstalled.isCustomTemplate, true)

  const deniedTemplate = await installPayloadTemplate({ template: 'blank', role: 'guest-reader', authenticated: false, store })
  assert.equal(deniedTemplate.installed, false)
  assert.equal(deniedTemplate.holds, false)

  // Omitted role and authenticated fails closed to 'guest-reader'
  const omittedAuth = await installPayloadTemplate({ template: 'blank', store })
  assert.equal(omittedAuth.installed, false)
  assert.equal(omittedAuth.holds, false)
  assert.equal(omittedAuth.syscall.role, 'guest-reader')

  // Reject __proto__, constructor, prototype in template / customCollections / customGlobals
  for (const unsafeKey of ['__proto__', 'constructor', 'prototype'] as const) {
    const badTpl = await installPayloadTemplate({
      template: unsafeKey,
      role: 'admin',
      authenticated: true,
      store,
    })
    assert.equal(badTpl.installed, false)
    assert.ok(badTpl.violations?.includes('prototype-pollution-refused'))

    const badCol = await installPayloadTemplate({
      template: 'custom-safe',
      customCollections: ['products', unsafeKey],
      role: 'admin',
      authenticated: true,
      store,
    })
    assert.equal(badCol.installed, false)
    assert.ok(badCol.violations?.includes('prototype-pollution-refused'))

    const badGlobal = await installPayloadTemplate({
      template: 'custom-safe',
      customGlobals: ['catalog', unsafeKey],
      role: 'admin',
      authenticated: true,
      store,
    })
    assert.equal(badGlobal.installed, false)
    assert.ok(badGlobal.violations?.includes('prototype-pollution-refused'))
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M4 plugin sandbox regression blocks trailing-space markdown, percent-space protocol-relative, tab-obfuscated http, control chars, extended path keys, circular payloads, and invalid template slugs. */
test('M4 plugin sandbox regression blocks trailing-space markdown, percent-space protocol-relative, tab-obfuscated http, control chars, extended path keys, circular payloads, and invalid template slugs', async () => {
  const pathCases: readonly { label: string; req: Parameters<typeof inspectSandboxPaths>[0]; violation: string }[] = [
    {
      label: 'trailing %20 markdown',
      req: { operation: 'create', collection: 'exports', exportPath: 'README.md%20' },
      violation: 'md-write-boundary-refused',
    },
    {
      label: 'percent-space protocol-relative',
      req: { operation: 'create', collection: 'redirects', redirectUrl: '%20//evil.example/x' },
      violation: 'egress-host-refused',
    },
    {
      label: 'tab-obfuscated http',
      req: { operation: 'create', collection: 'redirects', redirectUrl: 'ht\ttp://evil.example/x' },
      violation: 'egress-host-refused',
    },
    {
      label: 'control char x07',
      req: { operation: 'create', collection: 'exports', exportPath: 'sandbox-exports/file\x07.md' },
      violation: 'path-traversal-refused',
    },
    {
      label: 'control char x1f',
      req: { operation: 'create', collection: 'exports', filename: 'sandbox-exports/file\x1f.json' },
      violation: 'path-traversal-refused',
    },
    {
      label: 'extended key src',
      req: { operation: 'create', collection: 'pages', payload: { src: 'javascript:alert(1)' } },
      violation: 'xss-injection-refused',
    },
    {
      label: 'extended key uri',
      req: { operation: 'create', collection: 'redirects', payload: { uri: 'https://evil.example/x' } },
      violation: 'egress-host-refused',
    },
    {
      label: 'extended key location',
      req: { operation: 'create', collection: 'redirects', payload: { location: '//evil.example/x' } },
      violation: 'egress-host-refused',
    },
    {
      label: 'extended key markdown',
      req: { operation: 'create', collection: 'pages', payload: { markdown: 'README.md' } },
      violation: 'md-write-boundary-refused',
    },
  ]

  for (const tc of pathCases) {
    const inspected = inspectSandboxPaths(tc.req)
    assert.equal(inspected.allowed, false, `${tc.label} should be blocked`)
    assert.ok(inspected.violations.includes(tc.violation), `${tc.label} missing ${tc.violation}`)
  }

  const circular: Record<string, unknown> = { label: 'loop' }
  circular.self = circular
  const circularDecision = hardenedSandboxEvaluate({
    agentId: 'circ-agent',
    role: 'editor',
    tenant: 'uuidna',
    collection: 'pages',
    operation: 'create',
    payload: circular,
  })
  assert.equal(circularDecision.allowed, false)
  assert.ok(circularDecision.violations.includes('payload-size-limit-refused'))

  const store = createQfsInMemoryStore()
  const badColSlug = await installPayloadTemplate({
    template: 'custom-m4',
    customCollections: ['products', 'bad slug!'],
    role: 'admin',
    authenticated: true,
    store,
  })
  assert.equal(badColSlug.installed, false)
  assert.equal(badColSlug.holds, false)
  assert.ok(badColSlug.violations?.includes('invalid-collection-or-global-name'))

  const badGlobalSlug = await installPayloadTemplate({
    template: 'custom-m4',
    customGlobals: ['catalog', '../bad/global'],
    role: 'admin',
    authenticated: true,
    store,
  })
  assert.equal(badGlobalSlug.installed, false)
  assert.equal(badGlobalSlug.holds, false)
  assert.ok(badGlobalSlug.violations?.includes('invalid-collection-or-global-name'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M4 Gate 1-2 Lean source key allowance permits Lean text under source while refusing sourcepath, source_path, docpath traversal, and md writes. */
test('M4 Gate 1-2 Lean source key allowance permits Lean text under source while refusing sourcepath, source_path, docpath traversal, and md writes', async () => {
  const safeLean = inspectSandboxPaths({
    operation: 'create',
    collection: 'computations',
    payload: { source: 'example : True := trivial' },
  })
  assert.equal(safeLean.allowed, true)
  assert.deepEqual(safeLean.violations, [])

  const gate = await gateMcpRpcRequest({
    rpc: {
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name: 'lean', arguments: { source: 'example : True := trivial' } },
    },
    request: new Request('https://qpu.uuidna.com/mcp', { method: 'POST' }),
    grantedEnv: { QPU_ENTITLEMENT_GRANT: { grantId: 'g-m4-lean', tier: 'enterprise', fullAccess: true } } as never,
    host: 'qpu.uuidna.com',
  })
  assert.equal(gate.allowed, true)
  assert.equal(gate.status, 200)

  const blockedInputs: readonly { tag: string; req: Parameters<typeof inspectSandboxPaths>[0]; expected: string }[] = [
    {
      tag: 'sourcepath traversal',
      req: { operation: 'create', collection: 'computations', payload: { sourcepath: '../../AGENTS.md' } },
      expected: 'path-traversal-refused',
    },
    {
      tag: 'source_path traversal',
      req: { operation: 'create', collection: 'computations', payload: { source_path: '../../etc/passwd' } },
      expected: 'path-traversal-refused',
    },
    {
      tag: 'docpath md write',
      req: { operation: 'create', collection: 'computations', payload: { docpath: 'README.md' } },
      expected: 'md-write-boundary-refused',
    },
    {
      tag: 'exportPath md with source',
      req: { operation: 'create', collection: 'exports', payload: { source: 'example : True := trivial', exportPath: 'docs/leak.md' } },
      expected: 'md-write-boundary-refused',
    },
  ]
  for (const tc of blockedInputs) {
    const res = inspectSandboxPaths(tc.req)
    assert.equal(res.allowed, false, `${tc.tag} must be blocked`)
    assert.ok(res.violations.includes(tc.expected), `${tc.tag} missing ${tc.expected}`)
  }
})
