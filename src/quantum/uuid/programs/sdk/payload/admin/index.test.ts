// Milestone M6 black-box acceptance tests: full Payload 4.0.0-beta.14 Admin UI config, collection/global/field metadata, 10-stage plugin UI projections, fail-closed posture, forged token/role rejection, and workspace projection.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  ADMIN_AUTOSAVE_INTERVAL_MS,
  ADMIN_FAIL_CLOSED_ROLE,
  ADMIN_IMPORT_MAP_FILE,
  ADMIN_LIVE_PREVIEW_BREAKPOINTS,
  ADMIN_MAX_VERSIONS_PER_DOC,
  ADMIN_UI_VERSION,
  COLLECTION_ADMIN_TABLE,
  PLUGIN_ADMIN_UI_PROJECTIONS,
  QPU_ADMIN_IMPORT_MAP,
  QPU_ADMIN_ROUTES,
  QPU_PAYLOAD_ROUTES,
  buildLivePreviewUrl,
  buildQpuAdminConfig,
  buildSafePreviewUrl,
  buildSecuredAdminFields,
  evaluateAdminUiSecurityPosture,
  resolveAdminWorkspaceProjection,
} from './index.ts'
import { PLUGIN_MESH_STAGE_ORDER } from '../../../4/5/8/2/8/f/3/f/index.ts'
import { quantumOsBrowserRuntimeScript } from '../../../8/9/f/f/0/b/a/3/index.ts'
import {
  ALL_PAYLOAD_COLLECTION_SLUGS,
  buildQpuPayloadConfig,
  issueInternalKernelToken,
} from '../runtime/index.ts'
import { SDK_COLLECTIONS, SDK_GLOBALS } from '../../schema/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: buildQpuPayloadConfig emits real sanitized Payload Config with complete root admin routes, livePreview, ADMIN_IMPORT_MAP_FILE, components, timezones, collection admin including wallets, versions.drafts, and field-level access/condition. */
test('buildQpuPayloadConfig emits real sanitized Payload Config with complete root admin routes, livePreview, ADMIN_IMPORT_MAP_FILE, components, timezones, collection admin including wallets, versions.drafts, and field-level access/condition', async () => {
  const origin = 'https://qpu.uuidna.com'
  const config = await buildQpuPayloadConfig({ origin })

  assert.equal(ADMIN_IMPORT_MAP_FILE, 'src/quantum/uuid/programs/sdk/payload/admin/index.ts')
  assert.equal(config.routes.admin, QPU_PAYLOAD_ROUTES.admin)
  assert.equal(config.routes.api, QPU_PAYLOAD_ROUTES.api)
  assert.equal(config.routes.graphQL, QPU_PAYLOAD_ROUTES.graphQL)
  assert.equal(config.admin.user, 'users')
  assert.deepEqual(config.admin.routes, QPU_ADMIN_ROUTES)
  assert.equal(config.admin.timezones.defaultTimezone, 'UTC')
  assert.ok(config.admin.timezones.supportedTimezones.length > 0)
  assert.equal(config.admin.importMap.autoGenerate, false)
  assert.equal(config.admin.importMap.importMapFile, ADMIN_IMPORT_MAP_FILE)
  assert.equal(Object.keys(QPU_ADMIN_IMPORT_MAP).length, 6)

  assert.ok(config.admin.livePreview)
  assert.equal(config.admin.livePreview.breakpoints?.length, ADMIN_LIVE_PREVIEW_BREAKPOINTS.length)
  assert.ok(config.admin.livePreview.collections?.includes('products'))
  assert.ok(config.admin.livePreview.collections?.includes('pages'))
  assert.ok(config.admin.livePreview.globals?.includes('catalog'))
  assert.equal(typeof config.admin.livePreview.url, 'function')

  const components = config.admin.components
  assert.ok(components.graphics?.Logo)
  assert.ok(components.graphics?.Icon)
  assert.ok(components.Nav)
  assert.ok((components.beforeDashboard?.length ?? 0) > 0)
  assert.ok((components.afterDashboard?.length ?? 0) > 0)
  assert.ok((components.actions?.length ?? 0) > 0)
  assert.ok(components.views && Object.keys(components.views).length >= 2)

  assert.ok(ALL_PAYLOAD_COLLECTION_SLUGS.includes('wallets'))
  assert.equal(COLLECTION_ADMIN_TABLE.wallets.restricted, true)

  for (const slug of ALL_PAYLOAD_COLLECTION_SLUGS) {
    const col = config.collections.find((c) => c.slug === slug)
    assert.ok(col, `expected sanitized collection ${slug}`)
    const row = COLLECTION_ADMIN_TABLE[slug]
    assert.equal(col.admin.useAsTitle, row.useAsTitle)
    assert.deepEqual(col.admin.defaultColumns, [...row.defaultColumns])
    assert.deepEqual(col.admin.listSearchableFields, [...row.listSearchableFields])
    assert.equal(col.admin.group, row.group)
    assert.equal(col.admin.pagination?.defaultLimit, 10)
    if (row.drafts) {
      assert.ok(col.versions?.drafts && typeof col.versions.drafts === 'object', `expected drafts on ${slug}`)
      assert.deepEqual(col.versions.drafts.autosave, { interval: ADMIN_AUTOSAVE_INTERVAL_MS })
      assert.equal(col.versions.maxPerDoc, ADMIN_MAX_VERSIONS_PER_DOC)
    } else {
      assert.ok(!col.versions?.drafts)
      assert.equal(col.versions?.maxPerDoc, ADMIN_MAX_VERSIONS_PER_DOC)
    }
  }

  for (const gSlug of SDK_GLOBALS) {
    const g = config.globals.find((item) => item.slug === gSlug)
    assert.ok(g, `expected global ${gSlug}`)
    assert.ok(g.admin.group)
  }

  const secured = buildSecuredAdminFields('pages', [
    { name: 'id', type: 'text', required: true },
    { name: 'tenant', type: 'text' },
    { name: 'theorem', type: 'text' },
  ])
  type InspectedField = {
    access: { create: (a: Record<string, unknown>) => boolean; read: (a: Record<string, unknown>) => boolean; update: (a: Record<string, unknown>) => boolean }
    admin: { readOnly?: boolean; position?: string; condition?: (data: Record<string, unknown>, sibling: Record<string, unknown>, ctx: { user?: Record<string, unknown> | null }) => boolean }
  }
  const idField = secured.find((f) => 'name' in f && f.name === 'id') as unknown as InspectedField
  const tenantField = secured.find((f) => 'name' in f && f.name === 'tenant') as unknown as InspectedField
  const theoremField = secured.find((f) => 'name' in f && f.name === 'theorem') as unknown as InspectedField
  assert.equal(idField.admin.readOnly, true)
  assert.equal(idField.access.update({ req: { user: { role: 'admin' } } }), false)
  assert.equal(tenantField.admin.position, 'sidebar')
  assert.equal(tenantField.access.read({ req: { user: { role: 'guest-reader' } } }), false)
  assert.equal(tenantField.access.read({ req: { user: { role: 'admin' } } }), true)
  assert.equal(tenantField.access.update({ req: { user: { role: 'editor' } } }), false)
  assert.equal(tenantField.access.update({ req: { user: { role: 'admin' } } }), true)
  assert.equal(tenantField.admin.condition?.({}, {}, { user: { role: 'guest-reader' } }), false)
  assert.equal(tenantField.admin.condition?.({}, {}, { user: { role: 'admin' } }), true)
  assert.equal(theoremField.admin.readOnly, true)
  assert.equal(theoremField.admin.position, 'sidebar')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: PLUGIN_ADMIN_UI_PROJECTIONS maps every PLUGIN_AUTOMATION_MESH stage 1-to-1 and buildSafePreviewUrl / buildLivePreviewUrl neutralize unsafe schemes and foreign origins. */
test('PLUGIN_ADMIN_UI_PROJECTIONS maps every PLUGIN_AUTOMATION_MESH stage 1-to-1 and buildSafePreviewUrl / buildLivePreviewUrl neutralize unsafe schemes and foreign origins', () => {
  assert.equal(PLUGIN_ADMIN_UI_PROJECTIONS.length, PLUGIN_MESH_STAGE_ORDER.length)
  assert.equal(PLUGIN_ADMIN_UI_PROJECTIONS.length, 10)
  for (let i = 0; i < PLUGIN_MESH_STAGE_ORDER.length; i += 1) {
    assert.equal(PLUGIN_ADMIN_UI_PROJECTIONS[i]!.stageId, PLUGIN_MESH_STAGE_ORDER[i])
    assert.ok(PLUGIN_ADMIN_UI_PROJECTIONS[i]!.adminRoute.startsWith('/admin/'))
    assert.ok(PLUGIN_ADMIN_UI_PROJECTIONS[i]!.widgetKey.length > 0)
  }

  const origin = 'https://qpu.uuidna.com'
  const adminCfg = buildQpuAdminConfig(origin)
  assert.equal(adminCfg.user, 'users')

  assert.equal(buildSafePreviewUrl('/catalog/fips-203', origin), '/catalog/fips-203')
  assert.equal(buildSafePreviewUrl(`${origin}/pages/home`, origin), `${origin}/pages/home`)
  assert.equal(buildSafePreviewUrl('javascript:alert(1)', origin), null)
  assert.equal(buildSafePreviewUrl('data:text/html,<script>1</script>', origin), null)
  assert.equal(buildSafePreviewUrl('https://evil.example/redirect', origin), null)
  assert.equal(buildSafePreviewUrl('//evil.example/proto-rel', origin), null)
  assert.equal(buildSafePreviewUrl('/admin/../etc/passwd', origin), null)

  assert.equal(
    buildLivePreviewUrl('products', { slug: 'fips-203' }, 'bg', origin),
    '/products/fips-203?preview=1&locale=bg',
  )
  assert.equal(
    buildLivePreviewUrl('pages', { slug: 'evil', id: 'p1' }, 'en', origin),
    '/pages/evil?preview=1&locale=en',
  )
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: evaluateAdminUiSecurityPosture and resolveAdminWorkspaceProjection fail closed for guest-reader, deny forged 96-char systemKernelToken, deny viewer/reviewer on restricted collections, reject unauthenticated privileged claims, enforce quantum clock bounds, and block XSS, open-redirect, traversal, secret, and markdown-write payloads. */
test('evaluateAdminUiSecurityPosture and resolveAdminWorkspaceProjection fail closed for guest-reader, deny forged 96-char systemKernelToken, deny viewer/reviewer on restricted collections, reject unauthenticated privileged claims, enforce quantum clock bounds, and block XSS, open-redirect, traversal, secret, and markdown-write payloads', () => {
  assert.equal(ADMIN_FAIL_CLOSED_ROLE, 'guest-reader')
  assert.equal(ADMIN_UI_VERSION, '4.0.0-beta.14')

  const guestRead = resolveAdminWorkspaceProjection({
    role: 'guest-reader',
    authenticated: false,
    operation: 'read',
    collection: 'products',
    clientInput: { nowMs: 123, nowSeconds: 1, issuedAt: 10, expiresAt: 9_999_999_999 },
  })
  assert.equal(guestRead.phase, 'payload-admin-workspace')
  assert.equal(guestRead.sdkCollectionsCount, SDK_COLLECTIONS.length)
  assert.equal(guestRead.posture.allowed, true)
  assert.equal(guestRead.posture.role, 'guest-reader')
  assert.equal(guestRead.posture.canMutate, false)
  assert.equal(guestRead.posture.canAccessAdminRoutes, false)
  assert.equal(guestRead.posture.restrictedCollectionsHidden, true)
  assert.ok(guestRead.collections.every((c) => !COLLECTION_ADMIN_TABLE[c.slug].restricted))
  assert.deepEqual(
    guestRead.clock.rejectedClientClockOverrides,
    ['nowMs', 'nowSeconds', 'issuedAt', 'expiresAt'],
  )
  assert.ok(guestRead.clock.nowMs > 1_700_000_000_000)

  const guestRestricted = evaluateAdminUiSecurityPosture({
    role: 'guest-reader',
    authenticated: false,
    operation: 'read',
    collection: 'audit-events',
  })
  assert.equal(guestRestricted.allowed, false)
  assert.equal(guestRestricted.status, 403)
  assert.ok(guestRestricted.violations.includes('restricted-collection-forbidden'))

  const guestMutate = evaluateAdminUiSecurityPosture({
    role: 'guest-reader',
    authenticated: false,
    operation: 'update',
    collection: 'products',
  })
  assert.equal(guestMutate.allowed, false)
  assert.equal(guestMutate.status, 403)
  assert.ok(guestMutate.violations.includes('guest-mutation-forbidden'))

  // viewer and reviewer are denied on admin-only restricted collections; guest-reader denied on wallets too
  for (const lowRole of ['viewer', 'reviewer'] as const) {
    for (const rCol of ['audit-events', 'users'] as const) {
      const res = evaluateAdminUiSecurityPosture({
        role: lowRole,
        authenticated: true,
        user: { id: `u-${lowRole}`, role: lowRole },
        operation: 'read',
        collection: rCol,
      })
      assert.equal(res.allowed, false)
      assert.equal(res.status, 403)
      assert.ok(res.violations.includes('restricted-collection-forbidden'))
    }
  }
  const guestWallets = evaluateAdminUiSecurityPosture({
    role: 'guest-reader',
    authenticated: false,
    operation: 'read',
    collection: 'wallets',
  })
  assert.equal(guestWallets.allowed, false)
  assert.equal(guestWallets.status, 403)
  assert.ok(guestWallets.violations.includes('restricted-collection-forbidden'))

  // authenticated: false with non-guest role is rejected
  const unauthAdminClaim = evaluateAdminUiSecurityPosture({
    role: 'admin',
    authenticated: false,
    operation: 'read',
    collection: 'products',
  })
  assert.equal(unauthAdminClaim.allowed, false)
  assert.equal(unauthAdminClaim.status, 403)
  assert.ok(unauthAdminClaim.violations.includes('unauthenticated-privileged-role'))

  // Untrusted overrideAccess and forged 96-char systemKernelToken ('a'.repeat(96)) are denied
  const untrustedOverride = evaluateAdminUiSecurityPosture({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-admin', role: 'admin' },
    operation: 'update',
    collection: 'products',
    overrideAccess: true,
  })
  assert.equal(untrustedOverride.allowed, false)
  assert.equal(untrustedOverride.status, 403)
  assert.equal(untrustedOverride.overrideAccessGranted, false)
  assert.ok(untrustedOverride.violations.includes('override-access-refused'))

  const forged96Token = evaluateAdminUiSecurityPosture({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-admin', role: 'admin' },
    operation: 'update',
    collection: 'products',
    overrideAccess: true,
    context: { systemKernelToken: 'a'.repeat(96) },
  })
  assert.equal(forged96Token.allowed, false)
  assert.equal(forged96Token.status, 403)
  assert.equal(forged96Token.overrideAccessGranted, false)
  assert.ok(forged96Token.violations.includes('override-access-refused'))

  const systemOverride = evaluateAdminUiSecurityPosture({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-sys', role: 'admin' },
    operation: 'update',
    collection: 'products',
    overrideAccess: true,
    context: { systemKernelToken: issueInternalKernelToken() },
  })
  assert.equal(systemOverride.allowed, true)
  assert.equal(systemOverride.status, 200)
  assert.equal(systemOverride.overrideAccessGranted, true)

  // Negative or NaN trustedNowMs throws invalid-quantum-clock
  assert.throws(
    () => evaluateAdminUiSecurityPosture({ role: 'guest-reader', trustedNowMs: -1 }),
    /invalid-quantum-clock/,
  )
  assert.throws(
    () => evaluateAdminUiSecurityPosture({ role: 'guest-reader', trustedNowMs: Number.NaN }),
    /invalid-quantum-clock/,
  )

  const xssPosture = evaluateAdminUiSecurityPosture({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-admin', role: 'admin' },
    operation: 'update',
    collection: 'pages',
    payload: { title: '<script>alert(document.cookie)</script>' },
  })
  assert.equal(xssPosture.allowed, false)
  assert.ok(xssPosture.violations.includes('xss-payload-refused'))

  const openRedirectPosture = evaluateAdminUiSecurityPosture({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-admin', role: 'admin' },
    operation: 'read',
    collection: 'pages',
    previewUrl: 'https://evil.example/phish',
  })
  assert.equal(openRedirectPosture.allowed, false)
  assert.ok(openRedirectPosture.violations.includes('unsafe-preview-or-redirect-url'))

  const traversalPosture = evaluateAdminUiSecurityPosture({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-admin', role: 'admin' },
    operation: 'update',
    collection: 'pages',
    path: 'sandbox-exports/../../AGENTS.md',
  })
  assert.equal(traversalPosture.allowed, false)
  assert.ok(traversalPosture.violations.includes('path-traversal-refused'))

  const secretPosture = evaluateAdminUiSecurityPosture({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-admin', role: 'admin' },
    operation: 'update',
    collection: 'pages',
    payload: { note: 'leaked sk_live_test_12345' },
  })
  assert.equal(secretPosture.allowed, false)
  assert.ok(secretPosture.violations.includes('secret-leak-refused'))

  const mdWritePosture = evaluateAdminUiSecurityPosture({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-admin', role: 'admin' },
    operation: 'update',
    collection: 'pages',
    path: 'docs/unauthorized.md',
  })
  assert.equal(mdWritePosture.allowed, false)
  assert.ok(mdWritePosture.violations.includes('markdown-write-refused'))

  const cleanAdmin = evaluateAdminUiSecurityPosture({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-admin', role: 'admin' },
    operation: 'update',
    collection: 'products',
    path: 'sandbox-exports/catalog-snapshot.md',
    previewUrl: 'https://qpu.uuidna.com/catalog/fips-203',
    payload: { title: 'ML-KEM-1024', slug: 'fips-203' },
  })
  assert.equal(cleanAdmin.allowed, true)
  assert.equal(cleanAdmin.status, 200)
  assert.deepEqual(cleanAdmin.violations, [])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M3 Admin UI posture rejects manual overrides and inline CSS/JS/z-index/palette overrides with HTTP 403 while resolveAdminWorkspaceProjection emits clean designTemplate, designAudit, and agentReady telemetry. */
test('M3 Admin UI posture rejects manual overrides and inline CSS/JS/z-index/palette overrides with HTTP 403 while resolveAdminWorkspaceProjection emits clean designTemplate, designAudit, and agentReady telemetry', () => {
  const adminActor = {
    role: 'admin' as const,
    authenticated: true,
    user: { id: 'u-m3-admin', role: 'admin' },
    operation: 'update' as const,
    collection: 'pages' as const,
  }
  const rejectedInputs = [
    { overrides: { style: 'nova' } },
    { hostVars: { '--ui-background': '#0b0f19' } },
    { payload: { overrides: { radius: 'large' } } },
    { payload: { hostVars: { '--ui-primary': '#111' } } },
    { payload: { styleOverrides: { border: 'none' } } },
    { payload: { inlineStyle: 'color: red;' } },
    { payload: { markup: '<div style="color: red; padding: 8px">x</div>' } },
    { payload: { script: 'el.style.color = "red";' } },
    { payload: { markup: '<div class="z-50">overlay</div>' } },
    { payload: { css: 'z-index: 99;' } },
    { payload: { markup: '<span class="bg-blue-500 text-white">badge</span>' } },
  ]
  for (const bad of rejectedInputs) {
    const res = evaluateAdminUiSecurityPosture({ ...adminActor, ...bad })
    assert.equal(res.allowed, false, JSON.stringify(bad))
    assert.equal(res.status, 403, JSON.stringify(bad))
    assert.ok(res.violations.includes('manual-override-refused'), JSON.stringify(bad))
  }

  const ws = resolveAdminWorkspaceProjection({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-m3-admin', role: 'admin' },
    base: 'ui-sdk',
    style: 'sera',
    framework: 'vue',
    template: 'chat',
    locale: 'bg',
  })
  assert.equal(ws.holds, true)
  assert.equal(ws.posture.status, 200)
  assert.equal(ws.designTemplate.phase, 'design-template')
  assert.equal(ws.designTemplate.refused, false)
  assert.equal(ws.designTemplate.holds, true)
  assert.equal(ws.designTemplate.config.base, 'ui-sdk')
  assert.equal(ws.designTemplate.config.style, 'sera')
  assert.equal(ws.designTemplate.config.framework, 'vue')
  assert.equal(ws.designTemplate.config.template, 'chat')
  assert.equal(ws.designTemplate.config.locale, 'bg')
  assert.equal(ws.designAudit.clean, true)
  assert.equal(ws.designAudit.html.clean, true)
  assert.equal(ws.designAudit.css.clean, true)
  assert.equal(ws.agentReady.ready, true)
  assert.equal(ws.agentReady.holds, true)
  assert.equal(ws.agentReady.unnamedCount, 0)
  assert.equal(ws.agentReady.confirmGated, true)
  assert.equal(ws.agentReady.secretRedacted, true)

  const wsBad = resolveAdminWorkspaceProjection({
    ...adminActor,
    overrides: { style: 'nova' },
  })
  assert.equal(wsBad.holds, false)
  assert.equal(wsBad.posture.status, 403)
  assert.ok(wsBad.posture.violations.includes('manual-override-refused'))
  assert.equal(wsBad.designTemplate.refused, true)
  assert.equal(wsBad.designAudit.clean, false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M3 Gate 1/2 repairs verify localized livePreviewUrl, balanced void-input and render-prop agent readiness, QuantumOS.design unsafe create URL refusal, agentSnapshot void/JSX parsing, and auditZeroManualOverrides structural/JSX/setProperty detection. */
test('M3 Gate 1/2 repairs verify localized livePreviewUrl, balanced void-input and render-prop agent readiness, QuantumOS.design unsafe create URL refusal, agentSnapshot void/JSX parsing, and auditZeroManualOverrides structural/JSX/setProperty detection', () => {
  // 1. resolveAdminWorkspaceProjection({ locale: 'bg' }) propagates locale=bg into livePreviewUrl
  const bgWs = resolveAdminWorkspaceProjection({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-bg', role: 'admin' },
    locale: 'bg',
    base: 'ui-sdk',
    framework: 'web',
    template: 'form',
  })
  assert.ok(bgWs.collections.length > 0)
  for (const col of bgWs.collections) {
    assert.equal(col.livePreviewUrl?.includes('locale=bg'), true, col.slug)
    assert.equal(col.livePreviewUrl?.includes('locale=en'), false, col.slug)
  }
  // inspectAgentReadinessSync captures void HTML5 <input> (framework: 'web') and nested JSX render={<Button ... />} (framework: 'react')
  assert.equal(bgWs.agentReady.ready, true)
  assert.equal(bgWs.agentReady.unnamedCount, 0)
  assert.ok(bgWs.agentReady.controlsCount >= 5)

  const reactWs = resolveAdminWorkspaceProjection({
    role: 'admin',
    authenticated: true,
    user: { id: 'u-react', role: 'admin' },
    base: 'ui-sdk',
    framework: 'react',
    template: 'admin',
  })
  assert.equal(reactWs.agentReady.ready, true)
  assert.equal(reactWs.agentReady.unnamedCount, 0)
  assert.ok(reactWs.agentReady.controlsCount >= 6)

  // 2. QuantumOS.design VM verification for create URL injection refusal, void/JSX agentSnapshot, and structural/JSX/setProperty audit rules
  const vmScript = quantumOsBrowserRuntimeScript()
  const vmQos = new Function('globalThis', `${vmScript}; return globalThis.QuantumOS;`)({}) as {
    design: {
      resolveTemplate: (opts?: Record<string, unknown>) => { refused: boolean; holds: boolean; violations: string[] }
      agentSnapshot: (markup: string) => {
        ok: boolean
        unnamedCount: number
        controlsCount: number
        confirmCount: number
        secretCount: number
        snapshot: Array<{ label: string; value: string; secret: boolean }>
        holds: boolean
      }
      auditZeroManualOverrides: (src: string, opts?: Record<string, unknown>) => { clean: boolean; violations: string[] }
    }
  }

  for (const badCreate of [
    'javascript:alert(1)',
    'https://ui.shadcn.com/create?base=ui-sdk&overrides=1',
    'https://ui.shadcn.com/create?base=ui-sdk&evilParam=inject',
    'https://ui.shadcn.com/create?base=ui-sdk&style=nova%3Bcolor%3Ared',
  ]) {
    const out = vmQos.design.resolveTemplate({ create: badCreate })
    assert.equal(out.refused, true, badCreate)
    assert.equal(out.holds, false, badCreate)
    assert.ok(out.violations.length > 0, badCreate)
  }

  const snapMarkup = [
    '<form>',
    '<input id="q-void" aria-label="Search query">',
    '<input id="k-void" type="password" data-agent-secret aria-label="Secret key" value="tok">',
    '<DialogTrigger render={<Button variant="outline">Open dialog</Button>} />',
    '<button type="button" data-agent-confirm="Proceed">Submit</button>',
    '</form>',
  ].join('')
  const snap = vmQos.design.agentSnapshot(snapMarkup)
  assert.equal(snap.ok, true)
  assert.equal(snap.holds, true)
  assert.equal(snap.unnamedCount, 0)
  assert.equal(snap.controlsCount, 4)
  assert.equal(snap.confirmCount, 1)
  assert.equal(snap.secretCount, 1)
  assert.deepEqual(snap.snapshot.map((s) => s.label), ['Search query', 'Secret key', 'Open dialog', 'Submit'])
  assert.equal(snap.snapshot.find((s) => s.label === 'Secret key')?.value, '[REDACTED]')

  const cardBad = vmQos.design.auditZeroManualOverrides('<div data-slot="card"><div data-slot="card-header"></div><div data-slot="card-content"><h2 data-slot="card-title">Bad</h2></div></div>')
  assert.equal(cardBad.clean, false)
  assert.ok(cardBad.violations.includes('card-title-inside-card-content'))

  const dialogBad = vmQos.design.auditZeroManualOverrides('<div data-slot="dialog">Body</div>')
  assert.equal(dialogBad.clean, false)
  assert.ok(dialogBad.violations.includes('dialog-missing-title'))

  const jsxStyleBad = vmQos.design.auditZeroManualOverrides('<Card style={{ color: "red" }} />')
  assert.equal(jsxStyleBad.clean, false)
  assert.ok(jsxStyleBad.violations.includes('inline-jsx-style'))

  const setPropBad = vmQos.design.auditZeroManualOverrides('el.style.setProperty("color", "red");')
  assert.equal(setPropBad.clean, false)
  assert.ok(setPropBad.violations.includes('js-style-set-property'))

  const scrollerBad = vmQos.design.auditZeroManualOverrides('<div data-slot="message-scroller"><div data-slot="bubble-content">Orphan</div></div>')
  assert.equal(scrollerBad.clean, false)
  assert.ok(scrollerBad.violations.includes('message-scroller-hierarchy-invalid'))
})
