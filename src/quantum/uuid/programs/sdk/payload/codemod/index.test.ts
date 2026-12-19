// Black-box acceptance tests for the Milestone M3 Node-only Payload 3.x -> 4.x codemod, migration planner, and Worker isolation.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  PAYLOAD_CODEMOD_PACKAGE_VERSION,
  PAYLOAD_CODEMOD_REGISTRY,
  QPU_CUSTOM_CODEMOD_TRANSFORMS,
  codemodV3ToV4Config,
  codemodV3ToV4Handler,
  codemodV3ToV4Source,
  generateV4MigrationPlan,
  runPayloadCodemodPlan,
  validateMigratedPayloadConfig,
} from './index.ts'
import { createQfsInMemoryStore, createRuntimePayloadRequest } from '../runtime/index.ts'
import { signAgencyRoleContract } from '../../../8/9/f/f/0/b/a/3/index.ts'
import { seconds, stamp } from '../../../clock/index.ts'
import type { PayloadRequest } from '../../../../../../../adapters/payload/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: PAYLOAD_CODEMOD_REGISTRY includes official @payloadcms/codemod 4.0.0-beta.14 transforms and keeps add-override-access-true excluded-fail-closed. */
test('PAYLOAD_CODEMOD_REGISTRY includes official @payloadcms/codemod 4.0.0-beta.14 transforms and keeps add-override-access-true excluded-fail-closed', () => {
  assert.equal(PAYLOAD_CODEMOD_PACKAGE_VERSION, '4.0.0-beta.14')
  assert.ok(PAYLOAD_CODEMOD_REGISTRY.length > QPU_CUSTOM_CODEMOD_TRANSFORMS.length)

  const addOverride = PAYLOAD_CODEMOD_REGISTRY.find((t) => t.name === 'add-override-access-true')
  assert.ok(addOverride, 'expected add-override-access-true in PAYLOAD_CODEMOD_REGISTRY')
  assert.equal(addOverride.securityPolicy, 'excluded-fail-closed')

  const noop = PAYLOAD_CODEMOD_REGISTRY.find((t) => t.name === 'example-noop')
  assert.ok(noop)
  assert.equal(noop.securityPolicy, 'excluded-noop')

  const sharpTransform = PAYLOAD_CODEMOD_REGISTRY.find((t) => t.name.includes('sharp'))
  assert.ok(sharpTransform)
  assert.equal(sharpTransform.securityPolicy, 'apply')

  const qpuOverride = PAYLOAD_CODEMOD_REGISTRY.find((t) => t.name === 'qpu-enforce-override-access-false')
  assert.ok(qpuOverride)
  assert.equal(qpuOverride.securityPolicy, 'qpu-hardening')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: codemodV3ToV4Config migrates legacy v3 config, collections, fields, endpoints, and globals into a Payload 4.0.0-beta.14 Config passing buildConfig and validateMigratedPayloadConfig. */
test('codemodV3ToV4Config migrates legacy v3 config, collections, fields, endpoints, and globals into a Payload 4.0.0-beta.14 Config passing buildConfig and validateMigratedPayloadConfig', async () => {
  const legacyConfig: Record<string, unknown> = {
    admin: { autoLogin: true },
    sharp: {},
    experimental: { localizeStatus: true },
    localization: {
      locales: ['en', 'fr'],
      defaultLocale: 'en',
      defaultLocalePublishOption: 'active',
    },
    storageAdapters: { s3: { bucket: 'legacy-bucket' } },
    custom: { overrideAccess: true, skipProseGate: true },
    endpoints: [
      {
        path: '/legacy-ping',
        method: 'get',
        overrideAccess: true,
        handler: (req: PayloadRequest) => Response.json({ context: req.context }),
      },
    ],
    collections: [
      {
        slug: 'articles',
        forceSelect: { slug: true },
        admin: {
          hideAPIURL: true,
          enableListViewSelectAPI: true,
          groupBy: true,
        },
        upload: {
          imageSizes: [{ name: 'thumb', width: 200 }],
          resizeOptions: { width: 200 },
          formatOptions: { format: 'webp' },
        },
        custom: { overrideAccess: true, skipProseGate: true },
        endpoints: [
          {
            path: '/col-ep',
            method: 'post',
            overrideAccess: true,
            handler: (req: PayloadRequest) => ({ context: req.context }),
          },
        ],
        fields: [
          {
            name: 'title',
            type: 'text',
            typescriptSchema: [() => ({ type: 'string' })],
            admin: {
              disableBulkEdit: true,
              disableGroupBy: true,
              disableListColumn: true,
              disableListFilter: true,
            },
            custom: {
              'plugin-import-export': {
                toCSV: () => 'csv',
                fromCSV: () => ({}),
              },
            },
          },
          {
            name: 'layout',
            type: 'blocks',
            blockReferences: [{ slug: 'hero', fields: [{ name: 'heading', type: 'text' }] }],
          },
          {
            name: 'body',
            type: 'richText',
          },
        ],
      },
    ],
    globals: [
      {
        slug: 'site-settings',
        admin: {
          components: {
            elements: {
              Description: 'LegacyDesc',
              SaveButton: 'CustomSave',
            },
          },
        },
        fields: [{ name: 'notice', type: 'richText' }],
      },
    ],
  }

  const res = await codemodV3ToV4Config(legacyConfig)
  assert.equal(res.valid, true, `codemod errors: ${res.errors.join('; ')}`)
  assert.ok(res.sanitizedConfig)
  assert.equal(res.errors.length, 0)
  assert.equal(res.sealed, true)

  const val = await validateMigratedPayloadConfig(res.config)
  assert.equal(val.valid, true, `validation errors: ${val.errors.join('; ')}`)
  assert.deepEqual(val.checks, {
    buildOrSanitizePassed: true,
    hasLexicalEditor: true,
    passwordHashIterationsValid: true,
    autoLoginRemoved: true,
    noLegacySharp: true,
    overrideAccessDefaultFalse: true,
  })

  const cfgObj = res.config as unknown as Record<string, unknown>
  assert.equal('sharp' in cfgObj, false)
  assert.equal('storageAdapters' in cfgObj, false)
  assert.ok('storage' in cfgObj)
  assert.equal('experimental' in cfgObj, false)
  assert.equal('defaultLocalePublishOption' in (cfgObj.localization as Record<string, unknown>), false)
  assert.equal('autoLogin' in (cfgObj.admin as Record<string, unknown>), false)
  assert.equal(res.config.auth?.passwordHashIterations, 100000)
  assert.equal((cfgObj.custom as Record<string, unknown>).overrideAccess, false)
  assert.equal((cfgObj.custom as Record<string, unknown>).skipProseGate, false)

  const articles = res.config.collections!.find((c) => c.slug === 'articles') as unknown as Record<string, unknown>
  assert.ok(articles)
  assert.equal('forceSelect' in articles, false)
  assert.equal(typeof articles.select, 'function')
  const articlesAdmin = articles.admin as Record<string, unknown>
  assert.equal('hideAPIURL' in articlesAdmin, false)
  assert.equal('enableListViewSelectAPI' in articlesAdmin, false)
  assert.equal('groupBy' in articlesAdmin, false)
  const tabCond = (
    ((articlesAdmin.components as Record<string, unknown>).views as Record<string, unknown>)
      .edit as Record<string, unknown>
  ).api as Record<string, unknown>
  assert.equal(((tabCond.tab as Record<string, unknown>).condition as () => boolean)(), false)

  assert.ok(res.extractedSharpCollections.articles)
  assert.ok('variants' in res.extractedSharpCollections.articles)
  assert.equal('imageSizes' in (articles.upload as Record<string, unknown>), false)
  assert.equal('resizeOptions' in (articles.upload as Record<string, unknown>), false)
  assert.equal('formatOptions' in (articles.upload as Record<string, unknown>), false)

  const fields = articles.fields as Record<string, unknown>[]
  const titleField = fields.find((f) => f.name === 'title')!
  assert.equal('typescriptSchema' in titleField, false)
  assert.ok('jsonSchema' in titleField)
  assert.deepEqual((titleField.admin as Record<string, unknown>).disabled, {
    bulkEdit: true,
    groupBy: true,
    column: true,
    filter: true,
  })
  const ie = (titleField.custom as Record<string, unknown>)['plugin-import-export'] as Record<string, unknown>
  assert.equal('toCSV' in ie, false)
  assert.equal('fromCSV' in ie, false)
  assert.ok((ie.hooks as Record<string, unknown>).beforeExport)
  assert.ok((ie.hooks as Record<string, unknown>).beforeImport)

  const layoutField = fields.find((f) => f.name === 'layout')!
  assert.equal('blockReferences' in layoutField, false)
  assert.ok(Array.isArray(layoutField.blocks) && layoutField.blocks.length === 1)

  const bodyField = fields.find((f) => f.name === 'body')!
  assert.ok(bodyField.editor)

  const siteSettings = res.config.globals!.find((g) => g.slug === 'site-settings') as unknown as Record<string, unknown>
  const gComponents = (siteSettings.admin as Record<string, unknown>).components as Record<string, unknown>
  assert.equal('elements' in gComponents, false)
  assert.equal(gComponents.Description, 'LegacyDesc')
  assert.equal((gComponents.edit as Record<string, unknown>).SaveButton, 'CustomSave')

  const badVal = await validateMigratedPayloadConfig(
    {
      secret: 'test-secret-key-at-least-16-chars',
      admin: { autoLogin: true },
      sharp: {},
      auth: { passwordHashIterations: 10000 },
      custom: { overrideAccess: true, skipProseGate: true },
      collections: [{ slug: 'users', auth: true, fields: [] }],
    } as unknown as Parameters<typeof validateMigratedPayloadConfig>[0],
    { useSanitizeOnly: true },
  )
  assert.equal(badVal.valid, false)
  assert.ok(badVal.errors.length >= 4)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: codemodV3ToV4Source and codemodV3ToV4Handler transform TypeScript v3 sources via @payloadcms/codemod virtual projects and strip overrideAccess and skipProseGate bypasses. */
test('codemodV3ToV4Source and codemodV3ToV4Handler transform TypeScript v3 sources via @payloadcms/codemod virtual projects and strip overrideAccess and skipProseGate bypasses', async () => {
  const legacyTs = [
    `export const cfg = {`,
    `  admin: { autoLogin: true },`,
    `  experimental: { localizeStatus: true },`,
    `  run: async (payload) => {`,
    `    await payload.find({ collection: 'products' })`,
    `    await payload.create({ collection: 'products', overrideAccess: true, skipProseGate: true, data: {} })`,
    `  },`,
    `}`,
  ].join('\n')

  const srcRes = await codemodV3ToV4Source({ source: legacyTs, filename: 'legacy.ts' })
  assert.equal(srcRes.changed, true)
  assert.equal(srcRes.sourceAfter.includes('overrideAccess: true'), false)
  assert.equal(srcRes.sourceAfter.includes('skipProseGate: true'), false)
  assert.equal(srcRes.sourceAfter.includes('overrideAccess: false'), true)
  assert.equal(srcRes.sourceAfter.includes('skipProseGate: false'), true)
  assert.equal(srcRes.sourceAfter.includes('autoLogin'), false)
  assert.equal(srcRes.sourceAfter.includes('localizeStatus'), false)
  assert.ok(srcRes.transformsApplied.includes('qpu-enforce-override-access-false'))
  assert.ok(srcRes.transformsApplied.includes('qpu-strip-legacy-config-props'))
  assert.ok(srcRes.diagnostics.includes('policy:override-access-false-enforced'))

  const migratedHandler = await codemodV3ToV4Handler({
    path: '/legacy-ep',
    method: 'post',
    overrideAccess: true,
    skipProseGate: true,
    context: { overrideAccess: true, skipProseGate: true },
    handler: (req) => ({ role: req.context.rbacRole, overrideAccess: req.context.overrideAccess, skipProseGate: req.context.skipProseGate }),
  })
  assert.equal(migratedHandler.overrideAccess, false)
  assert.equal(migratedHandler.skipProseGate, false)
  assert.ok(migratedHandler.endpoint)
  const req = createRuntimePayloadRequest({
    user: null,
    context: { overrideAccess: true, skipProseGate: true },
  })
  const out = (await migratedHandler.handler(req)) as Record<string, unknown>
  assert.deepEqual(out, { role: 'guest-reader', overrideAccess: false, skipProseGate: false })
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: generateV4MigrationPlan uses payload/migrations calculateVersionLocaleStatuses and toSnakeCase and runs createMigration in an isolated temporary directory without leaving repo artifacts. */
test('generateV4MigrationPlan uses payload/migrations calculateVersionLocaleStatuses and toSnakeCase and runs createMigration in an isolated temporary directory without leaving repo artifacts', () => {
  const scratchDir = mkdtempSync(join(tmpdir(), 'qpu-m3-migration-'))
  try {
    const plan = generateV4MigrationPlan({
      migrationName: 'M3UpgradeTest',
      collections: [{ slug: 'blogPosts', fields: [{ name: 'heroTitle' }] }],
      globals: [{ slug: 'siteSettings', fields: [{ name: 'brandName' }] }],
      locales: ['en', 'fr'],
      versions: [
        { id: 'v1', parent: 'doc1', _status: 'published', publishedLocale: 'en' },
        { id: 'v2', parent: 'doc1', _status: 'draft', snapshot: true },
      ],
      migrationDir: scratchDir,
      writeToDisk: true,
    })

    assert.equal(plan.sealed, true)
    assert.equal(plan.createdViaPayloadCreateMigration, true)
    assert.ok(plan.createdFilePath && existsSync(plan.createdFilePath))
    assert.ok(plan.createdFilePath.startsWith(scratchDir))

    assert.ok(plan.snakeCaseMappings.some((m) => m.source === 'blogPosts' && m.snakeCase === 'blog_posts'))
    assert.ok(plan.snakeCaseMappings.some((m) => m.source === 'heroTitle' && m.snakeCase === 'hero_title'))
    assert.ok(plan.snakeCaseMappings.some((m) => m.source === 'siteSettings' && m.snakeCase === 'site_settings'))
    assert.ok(plan.snakeCaseMappings.some((m) => m.source === 'brandName' && m.snakeCase === 'brand_name'))

    assert.equal(plan.versionLocaleStatuses.length, 2)
    assert.deepEqual(plan.versionLocaleStatuses[0]?.locales, { en: 'published', fr: 'draft' })
    assert.equal(plan.migrationSource.includes("from 'payload/migrations'"), true)
    assert.ok(readFileSync(plan.createdFilePath, 'utf8').length > 0)
  } finally {
    rmSync(scratchDir, { recursive: true, force: true })
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: runPayloadCodemodPlan binds quantum clock stamp/seconds/tick, rejects untrusted client clock overrides, and preserves strict Worker entrypoint isolation. */
test('runPayloadCodemodPlan binds quantum clock stamp/seconds/tick, rejects untrusted client clock overrides, and preserves strict Worker entrypoint isolation', async () => {
  const trustedMs = 1_750_000_000_000
  const unsignedPlan = await runPayloadCodemodPlan({
    collections: [{ slug: 'notes', fields: [{ name: 'title', type: 'text' }] }],
    trustedNowMs: trustedMs,
  })
  assert.equal(unsignedPlan.holds, false)
  assert.equal(unsignedPlan.roleGranted, false)
  assert.equal(unsignedPlan.raidVerified, false)
  const raidStore = createQfsInMemoryStore()
  const signedContract = signAgencyRoleContract({ agencyId: 'nist', agentId: 'codemod-agent', role: 'verifier', jurisdiction: 'us', raidStore })
  assert.equal(signedContract.signed, true)
  assert.equal(signedContract.raidPersisted, true)
  const plan = await runPayloadCodemodPlan({
    store: raidStore,
    agencyContract: signedContract,
    agencyId: 'nist',
    agentId: 'codemod-agent',
    requestedRole: 'verifier',
    operatingJurisdiction: 'us',
    config: {
      admin: { autoLogin: true },
      collections: [{ slug: 'notes', fields: [{ name: 'title', type: 'text' }] }],
    },
    handlers: [{ path: '/check', method: 'get', overrideAccess: true }],
    sources: [{ source: 'export const x = { overrideAccess: true }', filename: 'x.ts' }],
    clientInput: { nowMs: 1, nowSeconds: 1, issuedAt: 1, expiresAt: 2 },
    trustedNowMs: trustedMs,
  })

  assert.equal(plan.holds, true)
  assert.equal(plan.encrypted10DVerified, true)
  assert.equal(plan.decryptedDimensionsCount, 10)
  assert.equal(plan.roleGranted, true)
  assert.equal(plan.withinJurisdiction, true)
  assert.equal(plan.raidVerified, true)
  assert.equal(plan.sealed, true)
  assert.equal(plan.clockStamp, stamp(trustedMs))
  assert.equal(plan.nowSeconds, seconds(trustedMs))
  assert.deepEqual(plan.rejectedClockOverrides, ['nowMs', 'nowSeconds', 'issuedAt', 'expiresAt'])
  assert.ok(plan.elapsedMs >= 0)
  const outJurPlan = await runPayloadCodemodPlan({ store: raidStore, agencyContract: signedContract, operatingJurisdiction: 'eu', trustedNowMs: trustedMs })
  assert.equal(outJurPlan.holds, false)
  assert.equal(outJurPlan.withinJurisdiction, false)
  const raidBypassPlan = await runPayloadCodemodPlan({ agencyContract: signedContract, operatingJurisdiction: 'us', trustedNowMs: trustedMs })
  assert.equal(raidBypassPlan.holds, false)
  assert.equal(raidBypassPlan.raidVerified, false)
  const noJurPlan = await runPayloadCodemodPlan({ store: raidStore, agencyContract: signedContract, trustedNowMs: trustedMs })
  assert.equal(noJurPlan.holds, false)
  assert.equal(noJurPlan.encrypted10DVerified, false)

  await assert.rejects(
    () => runPayloadCodemodPlan({ trustedNowMs: -1 }),
    /invalid-quantum-clock/,
  )

  const here = fileURLToPath(new URL('.', import.meta.url))
  const workerFiles = [
    join(here, '../../../8/7/b/1/e/7/e/9/index.ts'),
    join(here, '../runtime/index.ts'),
    join(here, '../../index.ts'),
  ]
  for (const file of workerFiles) {
    const src = readFileSync(file, 'utf8')
    assert.equal(/['"](?:\.\.?\/)*codemod(?:\/index)?(?:\.ts)?['"]/.test(src), false, `Worker-reachable file imports codemod: ${file}`)
    assert.equal(/['"]@payloadcms\/codemod/.test(src), false, `Worker-reachable file imports @payloadcms/codemod: ${file}`)
    assert.equal(/['"]payload\/migrations['"]/.test(src), false, `Worker-reachable file imports payload/migrations: ${file}`)
  }
})
