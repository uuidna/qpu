// Black-box acceptance tests for the Milestone M1 Payload 4.0.0-beta.14 runtime core, fail-closed RBAC, Where evaluation, field-level access, QFS Merkle integrity, and quantum clock anti-bypass.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  ALL_PAYLOAD_COLLECTION_SLUGS,
  DEFAULT_FAIL_CLOSED_ROLE,
  PAYLOAD_DEFAULT_POPULATE_DEPTH,
  PAYLOAD_PASSWORD_HASH_ITERATIONS,
  PAYLOAD_RUNTIME_VERSION,
  PLUGIN_COLLECTIONS,
  UNSAFE_OBJECT_KEYS,
  assertMonotonicQuantumTick,
  assertValidQuantumTimestamp,
  buildQpuCollectionConfigs,
  buildQpuPayloadConfig,
  combinePayloadWhere,
  createQfsInMemoryStore,
  createRuntimePayloadRequest,
  enforceRuntimeRateLimit,
  evaluateAccessSync,
  executePayloadAccess,
  filterDocsByAccess,
  getQpuPayloadRuntimeState,
  issueInternalKernelToken,
  isVerifiedSystemKernelToken,
  isWriteRole,
  matchesWhere,
  resolveAuthoritativeClock,
  resolveFailClosedRole,
  resolveOverrideAccess,
  resolveRuntimeAuthClock,
  resolveRuntimeSecret,
  resolveTenantConstraint,
  resolveWherePlaceholders,
  roleRank,
  runQpuPayloadOperation,
  stepSlidingWindowRateLimit,
  verifyQfsStoreIntegrity,
  type SlidingWindowEntry,
} from './index.ts'
import {
  checkContextWriteRateLimit,
  createUnifiedPayloadHooks,
  evaluateSlugContextRbac,
  executeViaContextHooks,
  issueOfflineLicenceCertificate,
  runPayloadHooks,
} from '../index.ts'
import { SDK_COLLECTIONS, SDK_GLOBALS } from '../../schema/index.ts'
import { clock, seconds, stamp } from '../../../clock/index.ts'
import type { Payload } from '../../../../../../../adapters/payload/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: buildQpuPayloadConfig constructs a real Payload 4.0.0-beta.14 SanitizedConfig in Node preserving 7 SDK_COLLECTIONS, 12 PLUGIN_COLLECTIONS including teams and wallets, defaultDepth 2, localization, and passwordHashIterations 100000. */
test('buildQpuPayloadConfig constructs a real Payload 4.0.0-beta.14 SanitizedConfig in Node preserving 7 SDK_COLLECTIONS, 12 PLUGIN_COLLECTIONS including teams and wallets, defaultDepth 2, localization, and passwordHashIterations 100000', async () => {
  assert.deepEqual([...SDK_COLLECTIONS], [
    'variantTypes',
    'variantOptions',
    'products',
    'variants',
    'computations',
    'standards',
    'clauses',
  ])
  assert.equal(SDK_COLLECTIONS.length, 7)
  assert.equal(PLUGIN_COLLECTIONS.length, 12)
  assert.ok(PLUGIN_COLLECTIONS.includes('teams'))
  assert.ok(PLUGIN_COLLECTIONS.includes('wallets'))
  assert.equal(ALL_PAYLOAD_COLLECTION_SLUGS.length, 19)

  const state = getQpuPayloadRuntimeState()
  assert.equal(state.payloadVersion, PAYLOAD_RUNTIME_VERSION)
  assert.equal(state.passwordHashIterations, 100000)
  assert.equal(state.failClosedRole, 'guest-reader')
  assert.equal(state.sdkCollectionsCount, 7)
  assert.equal(state.pluginCollectionsCount, 12)
  assert.equal(state.totalCollectionsCount, 19)
  assert.equal(state.globalsCount, SDK_GLOBALS.length)
  assert.equal(state.sealed, true)

  const fallbackSecret = resolveRuntimeSecret({})
  assert.ok(fallbackSecret.length >= 32)
  assert.equal(resolveRuntimeSecret({ PAYLOAD_SECRET: 'custom-runtime-secret-key-1234' }), 'custom-runtime-secret-key-1234')

  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  const registeredSlugs = new Set(config.collections.map((c) => c.slug))
  for (const slug of ALL_PAYLOAD_COLLECTION_SLUGS) {
    assert.equal(registeredSlugs.has(slug), true, `missing collection ${slug}`)
  }
  assert.ok(config.collections.length >= ALL_PAYLOAD_COLLECTION_SLUGS.length)
  assert.equal(config.globals.length, SDK_GLOBALS.length)
  assert.equal(config.auth.passwordHashIterations, PAYLOAD_PASSWORD_HASH_ITERATIONS)
  assert.equal(config.defaultDepth, PAYLOAD_DEFAULT_POPULATE_DEPTH)
  assert.equal(PAYLOAD_DEFAULT_POPULATE_DEPTH, 2)
  assert.ok(config.localization && config.localization.defaultLocale === 'en')
  assert.equal(config.admin.user, 'users')

  const adapter = config.db.init({ payload: { config } as unknown as Payload })
  const created = await adapter.create({
    collection: 'products',
    data: { id: 'qfs-prod-1', title: 'Qpu Test Product', tenant: 'qpu.uuidna.com', _status: 'published' },
    req: createRuntimePayloadRequest({ payload: { config } }),
  })
  assert.equal(created.id, 'qfs-prod-1')
  const found = await adapter.find({
    collection: 'products',
    where: { id: { equals: 'qfs-prod-1' } },
    req: createRuntimePayloadRequest({ payload: { config } }),
  })
  assert.equal(found.totalDocs, 1)
  assert.equal((found.docs[0] as Record<string, unknown> | undefined)?.title, 'Qpu Test Product')

  const integrity = verifyQfsStoreIntegrity(store)
  assert.equal(integrity.holds, true)
  assert.equal(integrity.intact, true)
  assert.ok(integrity.entriesCount >= 1)
  assert.deepEqual(integrity.violations, [])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: fail-closed RBAC defaults missing roles to guest-reader, denies guest mutations and draft/private/cross-tenant/tenantless reads, rejects unrecognized admin roles, enforces field-level access, and blocks untrusted overrideAccess true. */
test('fail-closed RBAC defaults missing roles to guest-reader, denies guest mutations and draft/private/cross-tenant/tenantless reads, rejects unrecognized admin roles, enforces field-level access, and blocks untrusted overrideAccess true', async () => {
  assert.equal(DEFAULT_FAIL_CLOSED_ROLE, 'guest-reader')
  assert.equal(resolveFailClosedRole(), 'guest-reader')
  assert.equal(resolveFailClosedRole({ contextRole: '', userRole: '   ', user: { id: 'u0', roles: [] } }), 'guest-reader')
  assert.equal(resolveFailClosedRole({ user: { id: 'u1', role: 'Editor' } }), 'editor')

  const kernelToken = issueInternalKernelToken()
  assert.equal(isVerifiedSystemKernelToken(kernelToken), true)
  assert.equal(isVerifiedSystemKernelToken('0'.repeat(kernelToken.length)), false)
  assert.equal(isVerifiedSystemKernelToken('a'.repeat(kernelToken.length)), false)
  assert.equal(resolveOverrideAccess({ overrideAccess: true }), false)
  assert.equal(resolveOverrideAccess({ overrideAccess: true, context: { systemKernelToken: 'forged' } }), false)
  assert.equal(resolveOverrideAccess({ overrideAccess: true, context: { systemKernelToken: kernelToken } }), true)

  const untrustedReq = createRuntimePayloadRequest({ context: { overrideAccess: true }, user: null })
  assert.equal(untrustedReq.context.overrideAccess, false)
  const trustedReq = createRuntimePayloadRequest({
    context: { overrideAccess: true, systemKernelToken: kernelToken },
    user: null,
  })
  assert.equal(trustedReq.context.overrideAccess, true)

  const missingRoleWrite = evaluateSlugContextRbac('', 'create', 'products')
  assert.equal(missingRoleWrite.allowed, false)
  assert.equal(missingRoleWrite.role, 'guest-reader')
  assert.equal(missingRoleWrite.reason, 'role-forbidden')

  const draftRead = evaluateSlugContextRbac('guest', 'read', 'products', {
    doc: { id: 'p-draft', _status: 'draft', tenant: 'tenant-a' },
    tenant: 'tenant-a',
  })
  assert.equal(draftRead.allowed, false)
  assert.equal(draftRead.reason, 'draft-read-forbidden')

  const privateRead = evaluateSlugContextRbac('guest-reader', 'read', 'products', {
    doc: { id: 'p-priv', _status: 'published', private: true, tenant: 'tenant-a' },
    tenant: 'tenant-a',
  })
  assert.equal(privateRead.allowed, false)
  assert.equal(privateRead.reason, 'private-read-forbidden')

  const restrictedUserRead = evaluateSlugContextRbac('guest-reader', 'read', 'users', {
    doc: { id: 'user-other', collection: 'users', _status: 'published' },
    user: { id: 'user-self', role: 'guest-reader' },
  })
  assert.equal(restrictedUserRead.allowed, false)
  assert.equal(restrictedUserRead.reason, 'restricted-collection-read-forbidden')

  const crossTenantRead = evaluateSlugContextRbac('guest-reader', 'read', 'products', {
    doc: { id: 'p-other-tenant', _status: 'published', tenant: 'tenant-b' },
    tenant: 'tenant-a',
  })
  assert.equal(crossTenantRead.allowed, false)
  assert.equal(crossTenantRead.reason, 'cross-tenant-forbidden')

  const publicSameTenantRead = evaluateSlugContextRbac('guest-reader', 'read', 'products', {
    doc: { id: 'p-pub', _status: 'published', tenant: 'tenant-a' },
    tenant: 'tenant-a',
  })
  assert.equal(publicSameTenantRead.allowed, true)
  assert.equal(publicSameTenantRead.reason, 'read-allowed')

  const hooks = createUnifiedPayloadHooks({ collection: 'products' })
  assert.throws(
    () => runPayloadHooks(hooks, { operation: 'create', doc: { id: 'p1', slug: 'p1' } }),
    /qpu-context-rbac-denied:products:role-forbidden/,
  )
  assert.throws(
    () => runPayloadHooks(hooks, {
      operation: 'read',
      doc: { id: 'p2', slug: 'p2', _status: 'draft', tenant: 'tenant-a' },
      context: { rbacRole: 'guest', tenant: 'tenant-a' },
    }),
    /qpu-context-rbac-denied:products:draft-read-forbidden/,
  )
  assert.throws(
    () => executeViaContextHooks({
      collection: 'products',
      operation: 'create',
      doc: { id: 'p3', slug: 'p3' },
      context: { overrideAccess: true },
      user: { id: 'attacker', role: 'guest-reader' },
    }),
    /qpu-context-rbac-denied:products/,
  )

  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  const productsCol = config.collections.find((c) => c.slug === 'products')!
  assert.equal(await productsCol.access.admin?.({ slug: 'products', req: createRuntimePayloadRequest({ user: { id: 'atk', role: 'attacker' }, payload: { config } }) }), false)
  assert.equal(await productsCol.access.admin?.({ slug: 'products', req: createRuntimePayloadRequest({ user: { id: 'gst', role: 'guest-reader' }, payload: { config } }) }), false)
  assert.equal(await productsCol.access.admin?.({ slug: 'products', req: createRuntimePayloadRequest({ user: { id: 'adm', role: 'admin' }, payload: { config } }) }), true)

  const deniedCreate = await runQpuPayloadOperation({
    collection: 'products',
    operation: 'create',
    user: null,
    context: { overrideAccess: true },
    data: { id: 'unauth-1', title: 'Should Fail', tenant: 'tenant-a', _status: 'published' },
    store,
    config,
  })
  assert.equal(deniedCreate.allowed, false)

  const trustedCreate = await runQpuPayloadOperation({
    collection: 'products',
    operation: 'create',
    user: null,
    context: { overrideAccess: true, systemKernelToken: kernelToken },
    data: { id: 'boot-draft', title: 'Bootstrap Draft', tenant: 'tenant-a', _status: 'draft' },
    store,
    config,
  })
  assert.equal(trustedCreate.allowed, true)

  // Field-level access: editor cannot mutate tenant, role, or revoked via runQpuPayloadOperation
  const editorUser = { id: 'ed-field', role: 'editor', tenant: 'tenant-a', allowedModules: ['Qpu.General.Advantage'] }
  const seedPage = await runQpuPayloadOperation({
    collection: 'pages',
    operation: 'create',
    user: { id: 'adm-seed', role: 'admin' },
    data: { id: 'pg-fld', title: 'Field Lock', tenant: 'tenant-a', _status: 'published' },
    store,
    config,
  })
  assert.equal(seedPage.allowed, true)

  const editorMutateTenant = await runQpuPayloadOperation({
    collection: 'pages',
    operation: 'update',
    id: 'pg-fld',
    user: editorUser,
    data: { tenant: 'tenant-hijack' },
    store,
    config,
  })
  assert.equal(editorMutateTenant.allowed, false)

  const editorCreateRole = await runQpuPayloadOperation({
    collection: 'users',
    operation: 'create',
    user: editorUser,
    data: { id: 'u-esc', title: 'Esc', role: 'admin' },
    store,
    config,
  })
  assert.equal(editorCreateRole.allowed, false)

  const editorMutateRevoked = await runQpuPayloadOperation({
    collection: 'redirects',
    operation: 'create',
    user: editorUser,
    data: { id: 'red-rev', from: '/a', to: { url: '/b' }, revoked: true },
    store,
    config,
  })
  assert.equal(editorMutateRevoked.allowed, false)

  // Tenantless guest cannot read tenant-scoped docs
  const tenantlessRead = await runQpuPayloadOperation({
    collection: 'pages',
    operation: 'read',
    user: { id: 'g-no-tenant', role: 'guest-reader' },
    where: { id: { equals: 'pg-fld' } },
    store,
    config,
  })
  assert.equal(tenantlessRead.allowed, true)
  assert.equal(tenantlessRead.docs.length, 0)

  // Tamper QFS store and confirm verifyQfsStoreIntegrity detects unlogged insertion, silent field tampering ('qfs-state-tampered'), and Merkle mismatch
  const preTamper = verifyQfsStoreIntegrity(store)
  assert.equal(preTamper.holds, true)

  const pagesBucket = store.collections.get('pages')!
  const origDoc = pagesBucket.get('pg-fld')!
  const savedTitle = origDoc.title
  origDoc.title = 'silently-mutated'
  const silentFieldTamper = verifyQfsStoreIntegrity(store)
  assert.equal(silentFieldTamper.holds, false)
  assert.ok(silentFieldTamper.violations.includes('qfs-state-tampered'))
  origDoc.title = savedTitle

  pagesBucket.set('rogue', { id: 'rogue', title: 'Unlogged Insert', _status: 'published' })
  const unloggedInsertTamper = verifyQfsStoreIntegrity(store)
  assert.equal(unloggedInsertTamper.holds, false)
  assert.ok(unloggedInsertTamper.violations.includes('qfs-state-tampered'))
  pagesBucket.delete('rogue')
  assert.equal(verifyQfsStoreIntegrity(store).holds, true)

  store.merkleLog[0] = { ...store.merkleLog[0]!, merkleRoot: '0'.repeat(96) }
  const postTamper = verifyQfsStoreIntegrity(store)
  assert.equal(postTamper.holds, false)
  assert.ok(postTamper.violations.some((v) => v.startsWith('qfs-merkle-mismatch:')))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: real Where constraint evaluation supports equals, not_equals, in, not_in, exists, like, contains, and/or, nested dot paths, and $user/$tenant/$tenants placeholders across matchesWhere, filterDocsByAccess, executePayloadAccess, and runQpuPayloadOperation. */
test('real Where constraint evaluation supports equals, not_equals, in, not_in, exists, like, contains, and/or, nested dot paths, and $user/$tenant/$tenants placeholders across matchesWhere, filterDocsByAccess, executePayloadAccess, and runQpuPayloadOperation', async () => {
  const user = { id: 'u-alice', role: 'viewer', tenant: 'tenant-a', tenants: ['tenant-a', 'tenant-shared'] }
  const docA = {
    id: 'doc-a',
    owner: { id: 'u-alice' },
    tenant: 'tenant-a',
    _status: 'published',
    title: 'Quantum Post-Crypto Lattice Proof',
    tags: ['iso-4879', 'fips-203'],
    meta: { nested: { level: 3, code: 'QPU-ALPHA' } },
  }
  const docB = {
    id: 'doc-b',
    owner: { id: 'u-bob' },
    tenant: 'tenant-b',
    _status: 'draft',
    title: 'Internal Draft Notes',
    tags: ['internal'],
    meta: { nested: { level: 1 } },
  }

  const cases: readonly { name: string; where: Record<string, unknown>; expectedA: boolean; expectedB: boolean }[] = [
    { name: 'equals with $user placeholder on nested path', where: { 'owner.id': { equals: '$user' } }, expectedA: true, expectedB: false },
    { name: 'not_equals', where: { _status: { not_equals: 'draft' } }, expectedA: true, expectedB: false },
    { name: 'in with $tenants placeholder', where: { tenant: { in: '$tenants' } }, expectedA: true, expectedB: false },
    { name: 'not_in', where: { _status: { not_in: ['draft', 'archived'] } }, expectedA: true, expectedB: false },
    { name: 'exists true', where: { 'meta.nested.code': { exists: true } }, expectedA: true, expectedB: false },
    { name: 'exists false', where: { 'meta.nested.code': { exists: false } }, expectedA: false, expectedB: true },
    { name: 'like multi-word case-insensitive', where: { title: { like: 'lattice quantum' } }, expectedA: true, expectedB: false },
    { name: 'contains in string and array', where: { tags: { contains: 'fips-203' } }, expectedA: true, expectedB: false },
    {
      name: 'and/or nested combinators with $tenant',
      where: {
        and: [
          { tenant: { equals: '$tenant' } },
          { or: [{ _status: { equals: 'published' } }, { 'meta.nested.code': { equals: 'QPU-ALPHA' } }] },
        ],
      },
      expectedA: true,
      expectedB: false,
    },
    { name: 'empty or fails closed', where: { or: [] }, expectedA: false, expectedB: false },
    { name: 'unsafe prototype segment ignored', where: { '__proto__.polluted': { exists: true } }, expectedA: false, expectedB: false },
  ]

  for (const tc of cases) {
    assert.equal(matchesWhere(docA, tc.where, user), tc.expectedA, `${tc.name} (docA)`)
    assert.equal(matchesWhere(docB, tc.where, user), tc.expectedB, `${tc.name} (docB)`)
  }

  const resolvedWhere = resolveWherePlaceholders({ owner: { equals: '$user' }, tenant: { in: '$tenants' } }, user)
  assert.deepEqual(resolvedWhere, { owner: { equals: 'u-alice' }, tenant: { in: ['tenant-a', 'tenant-shared'] } })

  assert.deepEqual(filterDocsByAccess([docA, docB], false, user), [])
  assert.deepEqual(filterDocsByAccess([docA, docB], { tenant: { equals: '$tenant' } }, user), [docA])

  const combined = combinePayloadWhere({ tenant: { equals: 'tenant-a' } }, { _status: { equals: 'published' } })
  assert.equal(matchesWhere(docA, combined, user), true)
  assert.equal(matchesWhere(docB, combined, user), false)

  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  const productsCol = config.collections.find((c) => c.slug === 'products')!
  const syncProductsCol = buildQpuCollectionConfigs().find((c) => c.slug === 'products')!
  const guestReq = createRuntimePayloadRequest({ user: { id: 'u-alice', role: 'guest-reader', tenant: 'tenant-a' }, payload: { config } })
  const accessRes = await executePayloadAccess({
    access: productsCol.access.read,
    req: guestReq,
    slug: 'products',
  })
  assert.equal(typeof accessRes, 'object')
  assert.deepEqual(filterDocsByAccess([docA, docB], accessRes, guestReq.user as never), [docA])
  assert.equal(evaluateAccessSync(syncProductsCol.access!.read as Parameters<typeof evaluateAccessSync>[0], guestReq, docA).allowed, true)
  assert.equal(evaluateAccessSync(syncProductsCol.access!.read as Parameters<typeof evaluateAccessSync>[0], guestReq, docB).allowed, false)

  const editorA = { id: 'ed-a', role: 'editor', tenant: 'tenant-a', allowedModules: ['Qpu.General.Advantage'] }
  const editorB = { id: 'ed-b', role: 'editor', tenant: 'tenant-b', allowedModules: ['Qpu.Verify.Uuid'] }

  assert.equal(
    (await runQpuPayloadOperation({
      collection: 'products',
      operation: 'create',
      user: editorA,
      data: { id: 'p-a-pub', title: 'Advantage Lattice', tenant: 'tenant-a', _status: 'published', module: 'Qpu.General.Advantage' },
      store,
      config,
    })).allowed,
    true,
  )
  assert.equal(
    (await runQpuPayloadOperation({
      collection: 'products',
      operation: 'create',
      user: editorA,
      data: { id: 'p-a-draft', title: 'Advantage Draft', tenant: 'tenant-a', _status: 'draft', module: 'Qpu.General.Advantage' },
      store,
      config,
    })).allowed,
    true,
  )
  assert.equal(
    (await runQpuPayloadOperation({
      collection: 'products',
      operation: 'create',
      user: editorB,
      data: { id: 'p-b-pub', title: 'Advantage Tenant B', tenant: 'tenant-b', _status: 'published', module: 'Qpu.Verify.Uuid' },
      store,
      config,
    })).allowed,
    true,
  )

  const outOfScopeCreate = await runQpuPayloadOperation({
    collection: 'products',
    operation: 'create',
    user: editorA,
    data: { id: 'p-scope-bad', title: 'Wrong Module', tenant: 'tenant-a', _status: 'published', module: 'Qpu.Verify.Uuid' },
    store,
    config,
  })
  assert.equal(outOfScopeCreate.allowed, false)

  const readRes = await runQpuPayloadOperation({
    collection: 'products',
    operation: 'read',
    user: { id: 'g1', role: 'guest-reader', tenant: 'tenant-a' },
    where: { title: { like: 'advantage' } },
    store,
    config,
  })
  assert.equal(readRes.allowed, true)
  assert.deepEqual(readRes.docs.map((d) => d.id), ['p-a-pub'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: quantum clock anti-bypass binds resolveAuthoritativeClock, resolveRuntimeAuthClock, stepSlidingWindowRateLimit, enforceRuntimeRateLimit, and issueOfflineLicenceCertificate to clock/seconds/stamp, ignores untrusted client clock overrides, and rejects negative or non-monotonic timestamps. */
test('quantum clock anti-bypass binds resolveAuthoritativeClock, resolveRuntimeAuthClock, stepSlidingWindowRateLimit, enforceRuntimeRateLimit, and issueOfflineLicenceCertificate to clock/seconds/stamp, ignores untrusted client clock overrides, and rejects negative or non-monotonic timestamps', () => {
  const baselineMs = clock()
  const resolved = resolveAuthoritativeClock({
    clientInput: { nowMs: 1000, nowSeconds: 1, issuedAt: 5, expiresAt: 9999999999 },
  })
  assert.ok(resolved.nowMs >= baselineMs)
  assert.equal(resolved.nowSeconds, seconds(resolved.nowMs))
  assert.equal(resolved.stampIso, stamp(resolved.nowMs))
  assert.deepEqual(resolved.rejectedClientClockOverrides, ['nowMs', 'nowSeconds', 'issuedAt', 'expiresAt'])

  assert.throws(() => assertValidQuantumTimestamp(-1), /invalid-quantum-clock/)
  assert.throws(() => assertValidQuantumTimestamp(Number.NaN), /invalid-quantum-clock/)
  assert.throws(() => assertValidQuantumTimestamp(Number.POSITIVE_INFINITY), /invalid-quantum-clock/)
  assert.throws(() => resolveAuthoritativeClock({ trustedNowMs: -500 }), /invalid-quantum-clock/)
  assert.throws(() => assertMonotonicQuantumTick(2000, 1999), /non-monotonic-quantum-clock/)
  assert.equal(assertMonotonicQuantumTick(2000, 2000), 2000)

  const authClock = resolveRuntimeAuthClock(
    { issuedAt: 10, expiresAt: 9999999999, nowSeconds: 10 },
    { ttlSeconds: 600, trustedNowSeconds: 1_750_000_000 },
  )
  assert.equal(authClock.issuedAtSeconds, 1_750_000_000)
  assert.equal(authClock.expiresAtSeconds, 1_750_000_600)
  assert.equal(authClock.issuedAtIso, stamp(1_750_000_000 * 1000))
  assert.equal(authClock.expiresAtIso, stamp(1_750_000_600 * 1000))
  assert.deepEqual(authClock.rejectedClientClockOverrides, ['nowSeconds', 'issuedAt', 'expiresAt'])

  const rlStore = new Map<string, SlidingWindowEntry>()
  const t0 = 1_750_000_000_000
  const s1 = stepSlidingWindowRateLimit(rlStore, 'actor-1', { limit: 2, windowMs: 10_000, trustedNowMs: t0 })
  assert.equal(s1.allowed, true)
  assert.equal(s1.remaining, 1)
  assert.equal(s1.clockStamp, stamp(t0))

  const s2 = stepSlidingWindowRateLimit(rlStore, 'actor-1', { limit: 2, windowMs: 10_000, trustedNowMs: t0 + 100 })
  assert.equal(s2.allowed, true)
  assert.equal(s2.remaining, 0)

  const s3BlockedWithRewindAttempt = stepSlidingWindowRateLimit(rlStore, 'actor-1', {
    limit: 2,
    windowMs: 10_000,
    trustedNowMs: t0 + 200,
    clientInput: { nowMs: 1, nowSeconds: 0 },
  })
  assert.equal(s3BlockedWithRewindAttempt.allowed, false)
  assert.ok(s3BlockedWithRewindAttempt.retryAfterMs > 0)
  assert.deepEqual(s3BlockedWithRewindAttempt.rejectedClockOverrides, ['nowMs', 'nowSeconds'])

  assert.throws(
    () => stepSlidingWindowRateLimit(rlStore, 'actor-1', { limit: 2, windowMs: 10_000, trustedNowMs: t0 + 50 }),
    /non-monotonic-quantum-clock/,
  )
  assert.throws(
    () => enforceRuntimeRateLimit('actor-bad', { trustedNowMs: -1 }),
    /invalid-quantum-clock/,
  )
  assert.throws(
    () => checkContextWriteRateLimit('actor-bad-2', { nowMs: Number.NaN }),
    /invalid-quantum-clock/,
  )

  const s4AfterWindow = stepSlidingWindowRateLimit(rlStore, 'actor-1', { limit: 2, windowMs: 10_000, trustedNowMs: t0 + 10_000 })
  assert.equal(s4AfterWindow.allowed, true)
  assert.equal(s4AfterWindow.remaining, 1)

  const beforeSec = seconds()
  const cert = issueOfflineLicenceCertificate({ subject: 'sub-1', product: 'qpu-domain' })
  const afterSec = seconds()
  assert.ok(cert.certificate.payload.notBeforeUnix >= beforeSec && cert.certificate.payload.notBeforeUnix <= afterSec)
  assert.ok(cert.certificate.payload.notAfterUnix > cert.certificate.payload.notBeforeUnix)
  assert.equal(cert.certificate.payload.notBeforeIso, stamp(cert.certificate.payload.notBeforeUnix * 1000))
  assert.equal(cert.certificate.payload.notAfterIso, stamp(cert.certificate.payload.notAfterUnix * 1000))

  const certRewindIgnored = issueOfflineLicenceCertificate({
    subject: 'sub-2',
    product: 'qpu-domain',
    issuedAt: 1_750_000_000,
    expiresAt: 1_749_000_000,
  })
  assert.equal(certRewindIgnored.certificate.payload.notBeforeUnix, 1_750_000_000)
  assert.ok(certRewindIgnored.certificate.payload.notAfterUnix > 1_750_000_000)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M4 runtime hardening locks swarm-worker ranking above viewer/reviewer, narrowing-only contextRole, UNSAFE_OBJECT_KEYS stripping, and sanitizeDocReadableFields on create/update. */
test('M4 runtime hardening locks swarm-worker ranking above viewer/reviewer, narrowing-only contextRole, UNSAFE_OBJECT_KEYS stripping, and sanitizeDocReadableFields on create/update', async () => {
  assert.equal(roleRank('swarm-worker'), 3)
  assert.equal(roleRank('viewer'), 2)
  assert.equal(roleRank('reviewer'), 2)
  assert.ok(roleRank('swarm-worker') > roleRank('viewer'))
  assert.equal(isWriteRole({ id: 'sw-1', role: 'swarm-worker' }), true)
  assert.equal(isWriteRole({ id: 'vw-1', role: 'viewer' }), false)
  assert.equal(isWriteRole({ id: 'rv-1', role: 'reviewer' }), false)

  assert.equal(resolveFailClosedRole({ contextRole: 'admin', userRole: 'viewer' }), 'viewer')
  assert.equal(resolveFailClosedRole({ contextRole: 'editor', user: { id: 'g-esc', role: 'guest-reader' } }), 'guest-reader')
  assert.equal(resolveFailClosedRole({ contextRole: 'viewer', userRole: 'admin' }), 'viewer')
  assert.equal(resolveFailClosedRole({ contextRole: 'reviewer', user: { id: 'sw-2', role: 'swarm-worker' } }), 'reviewer')

  assert.deepEqual([...UNSAFE_OBJECT_KEYS].sort(), ['__proto__', 'constructor', 'prototype'])
  const rawWhere = JSON.parse(
    '{"title":{"equals":"ok"},"__proto__":{"polluted":true},"constructor":{"bad":1},"prototype":{"bad":2}}',
  ) as Parameters<typeof resolveWherePlaceholders>[0]
  const cleanedWhere = resolveWherePlaceholders(rawWhere, { id: 'u-1', role: 'viewer' }) as Record<string, unknown>
  assert.deepEqual(Object.keys(cleanedWhere), ['title'])
  for (const k of UNSAFE_OBJECT_KEYS) {
    assert.equal(Object.hasOwn(cleanedWhere, k), false)
  }

  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  const editorUser = { id: 'ed-m4', role: 'editor', tenant: 'tenant-m4' }
  const unsafeCreateData = JSON.parse(
    '{"id":"pg-m4-1","title":"M4 Safe Page","tenant":"tenant-m4","_status":"published","__proto__":{"polluted":true},"constructor":{"x":1},"prototype":{"y":2}}',
  ) as Record<string, unknown>

  const created = await runQpuPayloadOperation({
    collection: 'pages',
    operation: 'create',
    user: editorUser,
    data: unsafeCreateData,
    store,
    config,
  })
  assert.equal(created.allowed, true)
  const createdDoc = created.docs[0] as Record<string, unknown>
  assert.equal(createdDoc.title, 'M4 Safe Page')
  assert.equal(createdDoc.tenant, undefined)
  for (const k of UNSAFE_OBJECT_KEYS) {
    assert.equal(Object.hasOwn(createdDoc, k), false)
  }
  assert.equal(Object.hasOwn(Object.prototype, 'polluted'), false)

  const unsafePatchData = JSON.parse(
    '{"title":"M4 Updated Page","__proto__":{"polluted2":true},"constructor":{"x":2},"prototype":{"y":3}}',
  ) as Record<string, unknown>
  const updated = await runQpuPayloadOperation({
    collection: 'pages',
    operation: 'update',
    id: 'pg-m4-1',
    user: editorUser,
    data: unsafePatchData,
    store,
    config,
  })
  assert.equal(updated.allowed, true)
  const updatedDoc = updated.docs[0] as Record<string, unknown>
  assert.equal(updatedDoc.title, 'M4 Updated Page')
  assert.equal(updatedDoc.tenant, undefined)
  for (const k of UNSAFE_OBJECT_KEYS) {
    assert.equal(Object.hasOwn(updatedDoc, k), false)
  }
  assert.equal(Object.hasOwn(Object.prototype, 'polluted2'), false)

  const kernelUpdate = await runQpuPayloadOperation({
    collection: 'pages',
    operation: 'update',
    id: 'pg-m4-1',
    user: null,
    context: { overrideAccess: true, systemKernelToken: issueInternalKernelToken() },
    data: { summary: 'Kernel verified' },
    store,
    config,
  })
  assert.equal(kernelUpdate.allowed, true)
  assert.equal((kernelUpdate.docs[0] as Record<string, unknown> | undefined)?.tenant, 'tenant-m4')
  assert.equal(verifyQfsStoreIntegrity(store).holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M4 Gate 1-2 runtime repairs deny tenantless cross-tenant scoping and reject out-of-range quantum timestamps cleanly. */
test('M4 Gate 1-2 runtime repairs deny tenantless cross-tenant scoping and reject out-of-range quantum timestamps cleanly', () => {
  const reqWithTenant = createRuntimePayloadRequest({ context: { tenant: 'tenant-x' } })

  const unauthScoped = resolveTenantConstraint(null, reqWithTenant)
  assert.equal(unauthScoped.conflict, true)
  assert.deepEqual(unauthScoped.tenants, [])
  assert.equal(unauthScoped.where, null)

  const tenantlessEditor = resolveTenantConstraint({ id: 'u-no-ten', role: 'editor' }, reqWithTenant)
  assert.equal(tenantlessEditor.conflict, true)
  assert.deepEqual(tenantlessEditor.tenants, [])
  assert.equal(tenantlessEditor.where, null)

  const matchedEditor = resolveTenantConstraint({ id: 'u-match', role: 'editor', tenant: 'tenant-x' }, reqWithTenant)
  assert.equal(matchedEditor.conflict, false)
  assert.deepEqual(matchedEditor.tenants, ['tenant-x'])

  const adminScoped = resolveTenantConstraint({ id: 'u-adm-x', role: 'admin' }, reqWithTenant)
  assert.equal(adminScoped.conflict, false)
  assert.deepEqual(adminScoped.tenants, ['tenant-x'])

  assert.throws(() => resolveRuntimeAuthClock(null, { trustedNowSeconds: 1e13 }), /invalid-quantum-clock/)
  assert.throws(() => assertValidQuantumTimestamp(8.64e15 + 1), /invalid-quantum-clock/)
  assert.equal(assertValidQuantumTimestamp(8.64e15), 8.64e15)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: buildQpuPayloadConfig wires createGhCloudflarePayloadPlugin preserving 19 collections and isomorphic hooks. */
test('buildQpuPayloadConfig wires createGhCloudflarePayloadPlugin preserving 19 collections and isomorphic hooks', async () => {
  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  assert.equal(config.collections.filter((c) => !c.slug.startsWith('payload-')).length, 19)
  assert.equal(config.globals.length, SDK_GLOBALS.length)
  assert.equal(config.defaultDepth, 2)
  assert.equal(config.auth.passwordHashIterations, 100000)
  const customMeta = config.custom as Record<string, { sameToolsInvariant?: boolean; checks?: { zeroSchemaMutation?: boolean }; extraLlmTokensSpent?: number; onlySurroundingSuperpositionsKept?: boolean; surroundingCount?: number }>
  assert.equal(customMeta.ghCloudflare?.sameToolsInvariant, true)
  assert.equal(customMeta.ghCloudflare?.checks?.zeroSchemaMutation, true)
  assert.equal(customMeta.agentContextCompaction?.extraLlmTokensSpent, 0)
  assert.equal(customMeta.agentContextCompaction?.onlySurroundingSuperpositionsKept, true)
  assert.equal(customMeta.agentContextCompaction?.surroundingCount, 14)
  const hooks = createUnifiedPayloadHooks({ collection: 'products' })
  const tok = issueInternalKernelToken(), adm = { id: 'admin-gh-cf', role: 'admin', collection: 'users' }
  const context: Record<string, unknown> = { rbacRole: 'admin', systemKernelToken: tok, tenant: 'qpu.uuidna.com', agentContext: ['verbose-raw-note'], messages: ['stale-msg'], history: ['old-history'] }
  const ok = runPayloadHooks(hooks, { operation: 'create', user: adm, doc: { id: 'p-gh-cf', slug: 'p-gh-cf', title: 'clay_wings', theorem: 'clay_wings', module: 'Qpu.General.Clay', statement: '∀ x : Nat, x = x', tenant: 'qpu.uuidna.com' }, context })
  assert.equal((ok.context as Record<string, { holds?: boolean }>).ghCloudflare?.holds, true)
  assert.ok(Array.isArray(ok.context.agentContext) && ok.context.agentContext.length === 14 && !('messages' in ok.context) && !('history' in ok.context))
  assert.throws(() => runPayloadHooks(hooks, { operation: 'create', user: adm, doc: { id: 'p-gh-fail', slug: 'p-gh-fail', title: 'clay_wings', theorem: 'clay_wings', module: 'Qpu.General.Clay', statement: '∀ x : Nat, x = x', tenant: 'qpu.uuidna.com' }, context: { rbacRole: 'admin', tenant: 'qpu.uuidna.com', ghCloudflareFault: 'refused-gh-op' } }), /fail:ghOperationPermitted/)
  assert.throws(() => runPayloadHooks(hooks, { operation: 'create', user: adm, doc: { id: 'p-cc-fail-1', slug: 'p-cc-fail-1', title: 'clay_wings', theorem: 'clay_wings', module: 'Qpu.General.Clay', statement: '∀ x : Nat, x = x', tenant: 'qpu.uuidna.com' }, context: { rbacRole: 'admin', tenant: 'qpu.uuidna.com', contextCompactionFault: 'llm-token-spend' } }), /fail:zeroExtraTokensSpent/)
  assert.throws(() => runPayloadHooks(hooks, { operation: 'create', user: adm, doc: { id: 'p-cc-fail-2', slug: 'p-cc-fail-2', title: 'clay_wings', theorem: 'clay_wings', module: 'Qpu.General.Clay', statement: '∀ x : Nat, x = x', tenant: 'qpu.uuidna.com' }, context: { rbacRole: 'admin', tenant: 'qpu.uuidna.com', contextCompactionFault: 'non-surrounding-retained' } }), /fail:onlySurroundingSuperpositionsKept/)
})
