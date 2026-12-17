// Black-box acceptance and adversarial bypass tests for Milestone M4: "Only teams may factor the test integer".
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import {
  PROTECTED_TEST_INTEGERS,
  TEST_INTEGER_BIGINT,
  TEST_INTEGER_DECIMAL,
  extractTestIntegerCandidates,
  factorTestIntegerForTeam,
  isProtectedTestInteger,
} from '../../b/1/c/2/3/6/2/1/index.ts'
import { THEOREMS } from '../../3/f/0/e/7/a/6/f/index.ts'
import { FACTOR_CHAIN } from '../../8/9/c/8/3/2/5/c/index.ts'
import { N1000 } from '../../e/1/9/1/6/4/9/c/index.ts'
import {
  ALL_PAYLOAD_COLLECTION_SLUGS,
  PLUGIN_COLLECTIONS,
  authorizeTeamTestIntegerFactoring,
  buildQpuPayloadConfig,
  createAuthorizedReleaseTeamContext,
  createQfsInMemoryStore,
  createRuntimePayloadRequest,
  executePayloadAccess,
  issueInternalKernelToken,
  isVerifiedSystemKernelToken,
  runQpuPayloadOperation,
  type RuntimeUser,
  type TeamFactorAuthInput,
} from './runtime/index.ts'
import {
  composePluginMesh,
  createCategoryContext,
  issueOfflineLicenceCertificate,
  issueProductEntitlement,
} from './index.ts'
import { askPayloadRbac, decideApiMcp } from '../../c/b/4/8/a/7/f/4/index.ts'
import { RECEIPT_DEVICE } from '../../2/b/c/0/d/1/3/d/index.ts'
import { pageWithDevice } from '../../../../../../scripts/oneText.ts'
import { catalogClay1000Bit, checkSwarmTeamFactorAccess } from '../../3/2/7/5/4/2/0/1/index.ts'
import { call, handle, handleBatch } from '../../3/8/5/9/0/2/0/f/index.ts'
import { matchStatement } from '../../a/b/d/6/b/2/4/4/index.ts'
import { callProver, type ProverNamespace } from '../../6/a/b/e/3/a/d/f/index.ts'
import { executeQosSyscall, hardenedSandboxEvaluate } from './plugins/index.ts'
import { quantumOsBrowserRuntimeScript } from '../../8/9/f/f/0/b/a/3/index.ts'
import { gateMcpRpcRequest, serveMcp, serveReceipts } from '../../7/6/a/e/5/0/3/9/index.ts'
import { sdkCollection, sdkCompute, sdkFindById, sdkUpdateGlobal, serveSdk } from '../index.ts'
import { runFusedQpuSelfChat } from './collab/index.ts'
import { releaseConditions } from '../../f/1/d/1/3/a/e/6/index.ts'
import { EXAMPLES } from '../../9/d/4/f/e/4/4/2/index.ts'
import { LEADS } from '../../7/b/0/4/c/3/6/8/index.ts'
import { LICENSE } from '../../a/f/3/d/e/a/5/f/index.ts'
import { WEBSITE_ORIGIN } from '../../4/a/1/6/6/9/b/c/index.ts'
import { hex, sha384, utf8 } from '../../9/e/8/6/7/0/6/8/index.ts'
import { canonicalText } from '../../2/7/1/a/7/6/4/9/index.ts'

registerHooks({ resolve: (specifier, context, next) => (specifier === 'cloudflare:workers' ? { url: 'data:text/javascript,export class DurableObject {}', shortCircuit: true } : next(specifier, context)) })
const worker = (await import(new URL('../../8/7/b/1/e/7/e/9/index.ts', import.meta.url).href) as { default: { fetch: (request: Request, env: Record<string, unknown>) => Promise<Response> } }).default

const ORIGIN = 'https://qpu.uuidna.com'
const SECOND_TEST_INTEGER = FACTOR_CHAIN[1]!.integer
const TEST_SECRET_ENV = {
  PAYLOAD_SECRET: 'm4-team-factor-secret-0123456789abcdef',
  QPU_ADMIN_TOKEN: 'm4-admin-token-0123456789abcdef',
  QPU_ADMIN_ACTOR: 'm4-admin-actor',
  QPU_ADMIN_TEAM_ID: 'team-alpha',
  QPU_ADMIN_TEAM_ROLE: 'swarm-coordinator',
  QPU_ADMIN_ACCOUNT_TYPE: 'team',
}

const makeTeamUser = (overrides: Partial<RuntimeUser> = {}): RuntimeUser => ({
  id: 'u-team-a-1',
  role: 'editor',
  tenant: 'tenant-a',
  teamId: 'team-a',
  teamRole: 'swarm-worker',
  accountType: 'team',
  teams: [
    {
      id: 'team-a',
      teamId: 'team-a',
      slug: 'team-a',
      role: 'swarm-worker',
      status: 'active',
      tenant: 'tenant-a',
      memberIds: ['u-team-a-1'],
    },
  ],
  ...overrides,
})

const makeTeamAuth = (userOverrides: Partial<RuntimeUser> = {}, authOverrides: Partial<TeamFactorAuthInput> = {}): TeamFactorAuthInput => {
  const user = makeTeamUser(userOverrides)
  return {
    user,
    role: user.teamRole ?? user.role ?? 'swarm-worker',
    authenticated: true,
    requestedTeamId: user.teamId ?? undefined,
    context: { rbacRole: user.role ?? 'editor', tenant: user.tenant ?? 'tenant-a', teamId: user.teamId ?? 'team-a' },
    ...authOverrides,
  }
}

const assertNoFactorsLeaked = (payload: unknown): void => {
  const text = typeof payload === 'string'
    ? payload
    : JSON.stringify(payload ?? '', (_k, v) => (typeof v === 'bigint' ? v.toString() : v))
  assert.equal(text.includes('"via":"tori"'), false, 'must not leak tori factoring output')
  assert.equal(text.includes('"byTrinity"'), false, 'must not leak trinity factoring output')
  assert.equal(text.includes('"factors":["'), false, 'must not leak factor arrays')
  assert.equal(text.includes('"bits":1000'), false, 'must not leak 1000-bit computation receipt')
}

/** ISO/IEC/IEEE 29119-3 test case. Identifier: predicate isProtectedTestInteger, CSPRNG issueInternalKernelToken, and checkSwarmTeamFactorAccess enforce exact boundaries, secrets, and swarm role tiers. */
test('predicate isProtectedTestInteger, CSPRNG issueInternalKernelToken, and checkSwarmTeamFactorAccess enforce exact boundaries, secrets, and swarm role tiers', () => {
  const positiveForms: readonly [string, unknown][] = [
    ['TEST_INTEGER_DECIMAL', TEST_INTEGER_DECIMAL],
    ['TEST_INTEGER_BIGINT', TEST_INTEGER_BIGINT],
    ['FACTOR_CHAIN[1]', SECOND_TEST_INTEGER],
    ['negative decimal', `-${TEST_INTEGER_DECIMAL}`],
    ['leading zeros', `000${TEST_INTEGER_DECIMAL}`],
    ['pasted prose', `please factor ${TEST_INTEGER_DECIMAL} now`],
    ['hex literal', `0x${TEST_INTEGER_BIGINT.toString(16)}`],
    ['underscored decimal', `${TEST_INTEGER_DECIMAL.slice(0, 12)}_${TEST_INTEGER_DECIMAL.slice(12)}`],
    ['nested object', { params: { args: { integer: TEST_INTEGER_DECIMAL } } }],
  ]
  for (const [label, value] of positiveForms) {
    assert.equal(isProtectedTestInteger(value), true, `${label} must match PROTECTED_TEST_INTEGERS`)
  }
  assert.equal(PROTECTED_TEST_INTEGERS.has(TEST_INTEGER_BIGINT), true)
  assert.equal(PROTECTED_TEST_INTEGERS.has(BigInt(SECOND_TEST_INTEGER)), true)
  assert.ok(extractTestIntegerCandidates(TEST_INTEGER_DECIMAL).includes(TEST_INTEGER_BIGINT))

  const excludedForms: readonly [string, unknown][] = [
    ['15', 15],
    ['91', '91'],
    ['2^999+1', (1n << 999n) + 1n],
    ['N1000', N1000],
  ]
  for (const [label, value] of excludedForms) {
    assert.equal(isProtectedTestInteger(value), false, `${label} must be excluded from PROTECTED_TEST_INTEGERS`)
  }

  const token = issueInternalKernelToken()
  assert.equal(isVerifiedSystemKernelToken(token), true)
  assert.match(token, /^[0-9a-f]{64,}$/)
  const oldDeterministicToken = hex(sha384(utf8(canonicalText({ qpu: LICENSE.address, origin: WEBSITE_ORIGIN, role: 'qpu-kernel-token' }))))
  assert.notEqual(token, oldDeterministicToken)
  assert.equal(isVerifiedSystemKernelToken(oldDeterministicToken), false)

  const browserScript = quantumOsBrowserRuntimeScript()
  assert.equal(browserScript.includes(token), false, 'PROCESS_KERNEL_TOKEN must never be exposed in browser runtime script')
  assert.equal(browserScript.includes('protectedTestIntegers'), true)

  for (const role of ['swarm-coordinator', 'swarm-worker', 'swarm-verifier', 'product-owner'] as const) {
    const allowed = checkSwarmTeamFactorAccess({
      user: makeTeamUser({ role, teamRole: role }),
      teamId: 'team-a',
      teamRole: role,
    })
    assert.equal(allowed.allowed, true, `${role} with active team must be allowed`)
    assert.equal(allowed.reason, 'allowed')
  }

  const guestSwarm = checkSwarmTeamFactorAccess({
    user: makeTeamUser({ role: 'guest-reader', teamRole: 'guest-reader' }),
    teamId: 'team-a',
    teamRole: 'guest-reader',
  })
  assert.equal(guestSwarm.allowed, false)
  assert.equal(guestSwarm.reason, 'team-role-ability-denied')

  const noTeamSwarm = checkSwarmTeamFactorAccess({
    user: { id: 'u-no-team', role: 'swarm-coordinator' },
    teamId: null,
  })
  assert.equal(noTeamSwarm.allowed, false)
  assert.equal(noTeamSwarm.reason, 'team-membership-required')

  assert.equal(PLUGIN_COLLECTIONS.length, 12)
  assert.ok(PLUGIN_COLLECTIONS.includes('teams'))
  assert.equal(ALL_PAYLOAD_COLLECTION_SLUGS.length, 19)
  const th = THEOREMS.find((t) => t.key === 'textbook_team_factors_test_integer')
  assert.ok(th)
  assert.deepEqual(th.axioms, [])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: anonymous and guest callers are denied test-integer factoring across every entrypoint with zero factors leaked. */
test('anonymous and guest callers are denied test-integer factoring across every entrypoint with zero factors leaked', async () => {
  // 1. Kernel handle, call, handleBatch
  const rpcCall = { jsonrpc: '2.0' as const, id: 1, method: 'tools/call', params: { name: 'algorithm', arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL } } }
  const handleReply = handle(rpcCall) as { error?: { code: number; message: string } }
  assert.equal(handleReply.error?.code, -32003)
  assert.equal(handleReply.error?.message, 'team-required-for-test-integer')
  assertNoFactorsLeaked(handleReply)

  const directCall = call('algorithm', { name: 'factor', integer: TEST_INTEGER_DECIMAL })
  assert.equal(directCall.error?.message, 'team-required-for-test-integer')
  assertNoFactorsLeaked(directCall)

  const batchReply = handleBatch([rpcCall]) as { error?: { code: number; message: string } }[]
  assert.equal(batchReply[0]?.error?.code, -32003)
  assert.equal(batchReply[0]?.error?.message, 'team-required-for-test-integer')

  // 2. sdkCompute
  await assert.rejects(
    () => sdkCompute('algorithm', { name: 'factor', integer: TEST_INTEGER_DECIMAL }),
    /team-required-for-test-integer/,
  )

  // 3. POST /api/mcp (serveMcp & gateMcpRpcRequest)
  const mcpReq = new Request(`${ORIGIN}/api/mcp`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(rpcCall),
  })
  const gateRes = await gateMcpRpcRequest({ rpc: rpcCall, request: mcpReq, grantedEnv: {}, host: 'qpu.uuidna.com' })
  assert.equal(gateRes.allowed, false)
  assert.equal(gateRes.errorCode, -32003)
  assert.equal(gateRes.reason, 'team-required-for-test-integer')

  const mcpHttpRes = await serveMcp(mcpReq, {})
  assert.ok(mcpHttpRes.status === 401 || mcpHttpRes.status === 403)
  const mcpBody = await mcpHttpRes.json() as { error?: { code?: number; message?: string } }
  assert.equal(mcpBody.error?.code, -32003)
  assert.equal(mcpBody.error?.message, 'team-required-for-test-integer')
  assertNoFactorsLeaked(mcpBody)

  // 4. GET /api/receipts SSE redacts algorithm-factor-test-integer
  const sseRes = serveReceipts(new Request(`${ORIGIN}/api/receipts?tool=algorithm&limit=${EXAMPLES.length}`), {})
  assert.equal(sseRes.status, 200)
  const sseText = await sseRes.text()
  assert.equal(sseText.includes('algorithm-factor-test-integer'), false, 'SSE must omit protected test-integer example')
  assertNoFactorsLeaked(sseText)

  // 5. GET/POST /api/graphql and rt.graphql
  const gqlGet = await serveSdk(new Request(`${ORIGIN}/api/graphql?query=${encodeURIComponent('{ computations(limit: 50) { docs { id tool } } }')}`))
  assert.equal(gqlGet.status, 200)
  const gqlGetText = await gqlGet.text()
  assert.equal(gqlGetText.includes('algorithm-factor-test-integer'), false)
  assert.equal(gqlGet.headers.get('cache-control'), 'no-store, private')

  const gqlProtectedGet = await serveSdk(new Request(`${ORIGIN}/api/graphql?query=${encodeURIComponent(`{ computations(where: { id: { equals: "algorithm-factor-test-integer" } }) { docs { id } } }`)}`))
  assert.equal(gqlProtectedGet.status, 403)
  assertNoFactorsLeaked(await gqlProtectedGet.text())

  const gqlPost = await serveSdk(new Request(`${ORIGIN}/api/graphql`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ query: `query { computation(id: "algorithm-factor-test-integer") { id } }` }),
  }))
  assert.equal(gqlPost.status, 403)

  const rtGql = sdkUpdateGlobal('catalog', { payloadRuntime: { graphql: `{ computations(where: { id: { equals: "algorithm-factor-test-integer" } }) { docs { id } } }` } }, ORIGIN) as { data: unknown; errors?: { message: string }[] }
  assert.equal(rtGql.data, null)
  assert.equal(rtGql.errors?.[0]?.message, 'team-required-for-test-integer')

  // 6. GET /api/computations (redacted) & GET /api/computations/algorithm-factor-test-integer (403) & sdkFindById
  assert.equal(sdkFindById('computations', 'algorithm-factor-test-integer'), null)
  assert.equal(sdkCollection('computations', 1, 500).docs.some((d) => d.id === 'algorithm-factor-test-integer'), false)
  const compListRes = await serveSdk(new Request(`${ORIGIN}/api/computations?limit=500`))
  assert.equal(compListRes.status, 200)
  assert.equal((await compListRes.text()).includes('algorithm-factor-test-integer'), false)
  const compItemRes = await serveSdk(new Request(`${ORIGIN}/api/computations/algorithm-factor-test-integer`))
  assert.equal(compItemRes.status, 403)
  assert.equal(compItemRes.headers.get('cache-control'), 'no-store, private')

  // 7. POST /api/computations (tool, contextPrep, source+target)
  const prepCtx = createCategoryContext({ category: 'Qpu.Processing.QuantumAlgorithm', origin: ORIGIN })
  const prepCall = prepCtx.prepareToolCall('algorithm', { name: 'factor', integer: TEST_INTEGER_DECIMAL })
  for (const body of [
    { tool: 'algorithm', arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL } },
    { contextPrep: prepCall.id },
    { source: TEST_INTEGER_DECIMAL, target: 'Advantage.advantage_unbounded' },
  ]) {
    const res = await serveSdk(new Request(`${ORIGIN}/api/computations`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }))
    assert.equal(res.status, 403)
    const json = await res.json() as { error: string; sandbox?: { violations?: string[] } }
    assert.ok(
      json.error === 'team-required-for-test-integer' ||
      (json.error === 'access-denied' && json.sandbox?.violations?.includes('team-required-for-test-integer')),
      `unexpected denial payload: ${JSON.stringify(json)}`,
    )
    assertNoFactorsLeaked(json)
  }

  // 8. POST /api/chat and runFusedQpuSelfChat
  const chatRes = await serveSdk(new Request(`${ORIGIN}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ prompt: `factor ${TEST_INTEGER_DECIMAL}` }),
  }))
  assert.equal(chatRes.status, 403)
  assert.throws(() => runFusedQpuSelfChat({ prompt: `factor ${TEST_INTEGER_DECIMAL}` }), /team-required-for-test-integer/)

  // 9. matchStatement
  const matchRes = matchStatement(`factor ${TEST_INTEGER_DECIMAL}`, handle, EXAMPLES, LEADS)
  assertNoFactorsLeaked(matchRes)
  assert.ok(matchRes.reflection.factors.some((f) => f.by === 'team-required-for-test-integer') || matchRes.verdict !== 'served')

  // 10. textbook scripts (factorChain | factors | status | outputs)
  for (const scripts of [
    { factorChain: true },
    { factors: true },
    { status: true },
    { outputs: true },
  ]) {
    const tb = call('textbook', { scripts })
    assert.equal(tb.error?.message, 'team-required-for-test-integer', `textbook ${JSON.stringify(scripts)} must be denied`)
    assertNoFactorsLeaked(tb)
  }

  // 11. callProver (0 DO invocations on denial)
  let proverFetches = 0
  const mockProver: ProverNamespace = {
    getByName: () => ({
      fetch: async () => {
        proverFetches += 1
        return Response.json({ ok: true, timedOut: false, ms: 1, messages: [], toolchain: 'leanprover/lean4:v4.33.0' })
      },
    }),
  }
  const proverDenied = await callProver(mockProver, { source: `-- ${TEST_INTEGER_DECIMAL}\n#check Nat` })
  assert.equal(proverDenied.isError, true)
  assert.equal(proverFetches, 0, 'DO must not be invoked when test-integer team auth fails')
  assertNoFactorsLeaked(proverDenied)

  // 12. executeQosSyscall (read & verify) and hardenedSandboxEvaluate
  for (const action of ['read', 'verify'] as const) {
    const qosRes = executeQosSyscall({ part: 'system calls', action, payload: { integer: TEST_INTEGER_DECIMAL } })
    assert.equal(qosRes.ok, false)
    assert.ok(qosRes.violations.includes('team-required-for-test-integer'))
  }
  const sbRes = hardenedSandboxEvaluate({ agentId: 'anon', role: 'guest-reader', operation: 'read', payload: { integer: TEST_INTEGER_DECIMAL } })
  assert.equal(sbRes.allowed, false)
  assert.ok(sbRes.violations.includes('team-required-for-test-integer'))

  // 13. QuantumOS browser VM check
  const vmGlobal: Record<string, unknown> = {}
  const vmQos = new Function('globalThis', `${quantumOsBrowserRuntimeScript()}; return globalThis.QuantumOS;`)(vmGlobal) as {
    qos: { syscall: (part: string, req: Record<string, unknown>) => { ok: boolean; sandbox?: { violations?: string[] } } }
    sandbox: { evaluate: (req: Record<string, unknown>) => { allowed: boolean; violations: string[] } }
  }
  const vmSys = vmQos.qos.syscall('system calls', { action: 'read', payload: { integer: TEST_INTEGER_DECIMAL } })
  assert.equal(vmSys.ok, false)
  assert.ok(vmSys.sandbox?.violations?.includes('team-required-for-test-integer'))
  const vmSb = vmQos.sandbox.evaluate({ role: 'admin', authenticated: false, operation: 'read', payload: { integer: TEST_INTEGER_DECIMAL } })
  assert.equal(vmSb.allowed, false)
  assert.ok(vmSb.violations.includes('team-required-for-test-integer'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: individual accounts, suspended teams, guest roles, spoofed headers/JSON, untrusted overrideAccess, cross-team/tenant, and method/format evasion are all refused. */
test('individual accounts, suspended teams, guest roles, spoofed headers/JSON, untrusted overrideAccess, cross-team/tenant, and method/format evasion are all refused', async () => {
  // 1. Individual non-team users (editor, partner, admin with accountType: individual or no teams)
  for (const role of ['editor', 'partner', 'admin'] as const) {
    const indivAuth: TeamFactorAuthInput = {
      user: { id: `u-${role}`, role, accountType: 'individual', teams: [] },
      role,
      authenticated: true,
    }
    assert.equal(authorizeTeamTestIntegerFactoring(indivAuth).reason, 'individual-account-forbidden')
    assert.equal(call('algorithm', { name: 'factor', integer: TEST_INTEGER_DECIMAL }, indivAuth).error?.message, 'team-required-for-test-integer')

    const noTeamAuth: TeamFactorAuthInput = {
      user: { id: `u-noteam-${role}`, role, teams: [] },
      role,
      authenticated: true,
    }
    assert.equal(authorizeTeamTestIntegerFactoring(noTeamAuth).reason, 'team-membership-required')
    assert.equal(call('algorithm', { name: 'factor', integer: TEST_INTEGER_DECIMAL }, noTeamAuth).error?.message, 'team-required-for-test-integer')
  }

  // 2. Suspended / inactive team and guest-reader team role
  const suspendedAuth = makeTeamAuth({
    teams: [{ id: 'team-s', teamId: 'team-s', role: 'swarm-worker', status: 'suspended', memberIds: ['u-team-a-1'] }],
    teamId: 'team-s',
  })
  assert.equal(authorizeTeamTestIntegerFactoring(suspendedAuth).reason, 'inactive-team-forbidden')

  const guestTeamAuth = makeTeamAuth({ role: 'guest-reader', teamRole: 'guest-reader' })
  assert.equal(authorizeTeamTestIntegerFactoring(guestTeamAuth).reason, 'guest-forbidden')

  // 3. Spoofed headers, params, args.__qpuAuth, body.authenticated, req.context.teamId
  const spoofReq = new Request(`${ORIGIN}/api/mcp`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      accept: 'application/json',
      'x-qpu-team': 'team-a',
      'x-team-id': 'team-a',
      'x-qpu-role': 'swarm-coordinator',
      'x-user-id': 'u-team-a-1',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 99,
      method: 'tools/call',
      params: {
        name: 'algorithm',
        role: 'admin',
        teamId: 'team-a',
        __qpuAuth: createAuthorizedReleaseTeamContext(),
        arguments: {
          name: 'factor',
          integer: TEST_INTEGER_DECIMAL,
          authenticated: true,
          __qpuAuth: createAuthorizedReleaseTeamContext(),
        },
      },
    }),
  })
  const spoofMcp = await serveMcp(spoofReq, {})
  assert.equal(spoofMcp.status, 403)
  assertNoFactorsLeaked(await spoofMcp.json())

  const spoofKernel = handle({
    jsonrpc: '2.0',
    id: 100,
    method: 'tools/call',
    params: {
      name: 'algorithm',
      role: 'admin',
      __qpuAuth: createAuthorizedReleaseTeamContext(),
      arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL, __qpuAuth: createAuthorizedReleaseTeamContext() },
    },
  } as never) as { error?: { message: string } }
  assert.equal(spoofKernel.error?.message, 'team-required-for-test-integer')

  const spoofSdk = await serveSdk(new Request(`${ORIGIN}/api/computations`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-qpu-team': 'team-a',
      'x-team-id': 'team-a',
      'x-qpu-role': 'swarm-coordinator',
    },
    body: JSON.stringify({
      tool: 'algorithm',
      authenticated: true,
      __qpuAuth: createAuthorizedReleaseTeamContext(),
      arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL, __qpuAuth: createAuthorizedReleaseTeamContext() },
    }),
  }))
  assert.equal(spoofSdk.status, 403)

  assert.equal(
    authorizeTeamTestIntegerFactoring({
      req: createRuntimePayloadRequest({ user: null, context: { teamId: 'other-team' } }),
    }).reason,
    'unauthenticated-team-required',
  )

  // 4. overrideAccess: true bypass without valid systemKernelToken
  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  const overrideOp = await runQpuPayloadOperation({
    collection: 'computations',
    operation: 'create',
    user: null,
    context: { overrideAccess: true, systemKernelToken: 'forged-token' },
    data: { id: 'algorithm-factor-test-integer', title: 'Spoofed', integer: TEST_INTEGER_DECIMAL },
    store,
    config,
  })
  assert.equal(overrideOp.allowed, false)
  assert.equal(overrideOp.reason, 'override-access-refused')

  const qosOverride = executeQosSyscall({
    part: 'system calls',
    action: 'read',
    overrideAccess: true,
    systemKernelToken: 'forged-token',
    payload: { integer: TEST_INTEGER_DECIMAL },
  })
  assert.equal(qosOverride.ok, false)

  // 5. Cross-team / cross-tenant
  const crossTeam = authorizeTeamTestIntegerFactoring(makeTeamAuth({}, { requestedTeamId: 'team-b' }))
  assert.equal(crossTeam.allowed, false)
  assert.equal(crossTeam.reason, 'cross-team-refused')

  const crossTenant = authorizeTeamTestIntegerFactoring(makeTeamAuth({}, {
    context: { rbacRole: 'editor', tenant: 'tenant-other', teamId: 'team-a' },
  }))
  assert.equal(crossTenant.allowed, false)
  assert.equal(crossTenant.reason, 'cross-team-refused')

  // 6. Method & format evasion
  const evasionCalls: readonly Record<string, unknown>[] = [
    { name: 'shor', N: TEST_INTEGER_DECIMAL, a: 2 },
    { name: 'factor', integer: `-${TEST_INTEGER_DECIMAL}` },
    { name: 'factor', integer: TEST_INTEGER_DECIMAL, method: 'rho' },
    { name: 'factor', integer: TEST_INTEGER_DECIMAL, method: 'pm1' },
    { name: 'factor', integer: TEST_INTEGER_DECIMAL, method: 'ecm' },
    { name: 'factor', integer: TEST_INTEGER_DECIMAL, find: true },
    { name: 'factor', integer: TEST_INTEGER_DECIMAL, observe: true },
    { name: 'factor', integer: TEST_INTEGER_DECIMAL, witness: 'w' },
    { name: 'factor', integer: TEST_INTEGER_DECIMAL, order: '4' },
    { name: 'factor', integer: `0x${TEST_INTEGER_BIGINT.toString(16)}` },
  ]
  for (const args of evasionCalls) {
    const res = call('algorithm', args)
    assert.equal(res.error?.message, 'team-required-for-test-integer', `evasion ${JSON.stringify(args)} must fail closed`)
    assertNoFactorsLeaked(res)
  }
  const directWrapperDenied = factorTestIntegerForTeam({ integer: `-${TEST_INTEGER_DECIMAL}`, method: 'rho' })
  assert.equal(directWrapperDenied.allowed, false)
  assert.deepEqual(directWrapperDenied.factors, [])
  assertNoFactorsLeaked(directWrapperDenied)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: authorized team factoring never poisons Balancer, HTTP MCP, Worker Edge Cache, or SDK_TAG_CACHE for subsequent unauthorized callers. */
test('authorized team factoring never poisons Balancer, HTTP MCP, Worker Edge Cache, or SDK_TAG_CACHE for subsequent unauthorized callers', async () => {
  const teamAuth = makeTeamAuth()
  const releaseAuth = createAuthorizedReleaseTeamContext()

  // Warm MCP Balancer with authorized team & release calls first
  const authHandle = handle(
    { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'algorithm', arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL } } },
    false,
    teamAuth,
  ) as { result?: { structuredContent?: Record<string, unknown> } }
  assert.ok(authHandle.result?.structuredContent)
  const releaseHandle = handle(
    { jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'algorithm', arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL } } },
    false,
    releaseAuth,
  ) as { result?: { structuredContent?: Record<string, unknown> } }
  assert.ok(releaseHandle.result?.structuredContent)

  // Subsequent anonymous and cross-team callers MUST still be denied (no Balancer hit leak)
  const anonHandle = handle({
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: { name: 'algorithm', arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL } },
  }) as { error?: { code: number; message: string } }
  assert.equal(anonHandle.error?.code, -32003)
  assert.equal(anonHandle.error?.message, 'team-required-for-test-integer')
  assertNoFactorsLeaked(anonHandle)

  const crossTeamHandle = handle(
    { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'algorithm', arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL } } },
    false,
    makeTeamAuth({ teamId: 'team-b', teams: [{ id: 'team-b', teamId: 'team-b', role: 'swarm-worker', status: 'active', tenant: 'tenant-a', memberIds: ['u-team-a-1'] }] }, { requestedTeamId: 'team-b' }),
  ) as { result?: unknown }
  assert.ok(crossTeamHandle.result, 'different authorized team can run with its own scope')
  const deniedCrossHandle = handle(
    { jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'algorithm', arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL } } },
    false,
    makeTeamAuth({}, { requestedTeamId: 'team-b' }),
  ) as { error?: { code: number; message: string } }
  assert.equal(deniedCrossHandle.error?.code, -32003)

  // Warm HTTP MCP + Worker Edge Cache with authorized team entitlement & admin token
  const teamEnt = issueProductEntitlement({
    grantId: 'u-team-cache',
    subject: 'u-team-cache',
    product: 'qpu-domain',
    tenant: 'qpu.uuidna.com',
    domains: ['qpu.uuidna.com'],
    teamId: 'team-alpha',
    teamRole: 'swarm-coordinator',
    accountType: 'team',
    teams: [{ id: 'team-alpha', teamId: 'team-alpha', role: 'swarm-coordinator', status: 'active', tenant: 'qpu.uuidna.com', memberIds: ['u-team-cache'] }],
  }, TEST_SECRET_ENV)
  assert.equal(teamEnt.signed, true)

  const cacheStore = new Map<string, Response>()
  const prevCaches = (globalThis as { caches?: unknown }).caches
  ;(globalThis as { caches?: unknown }).caches = {
    default: {
      match: async (req: Request) => cacheStore.get(req.url)?.clone(),
      put: async (req: Request, res: Response) => { cacheStore.set(req.url, res.clone()) },
    },
  }
  try {
    const rpcBody = JSON.stringify({ jsonrpc: '2.0', id: 10, method: 'tools/call', params: { name: 'algorithm', arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL } } })
    const authWorkerMcp = await worker.fetch(new Request(`${ORIGIN}/api/mcp`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json', 'x-qpu-entitlement': teamEnt.token! },
      body: rpcBody,
    }), TEST_SECRET_ENV as never)
    assert.equal(authWorkerMcp.status, 200)
    assert.match(authWorkerMcp.headers.get('cache-control') ?? '', /no-store/)
    assert.ok((await authWorkerMcp.json() as { result?: unknown }).result)

    const anonWorkerMcp = await worker.fetch(new Request(`${ORIGIN}/api/mcp`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: rpcBody,
    }), TEST_SECRET_ENV as never)
    assert.equal(anonWorkerMcp.status, 403)
    assert.match(anonWorkerMcp.headers.get('cache-control') ?? '', /no-store/)
    assertNoFactorsLeaked(await anonWorkerMcp.json())

    // Warm SDK_TAG_CACHE with authorized GET /api/computations and /api/computations/algorithm-factor-test-integer
    const authCompList = await serveSdk(new Request(`${ORIGIN}/api/computations?limit=500`, {
      headers: { authorization: `Bearer ${TEST_SECRET_ENV.QPU_ADMIN_TOKEN}` },
    }), TEST_SECRET_ENV)
    assert.equal(authCompList.status, 200)
    assert.equal((await authCompList.text()).includes('algorithm-factor-test-integer'), true)

    const authCompItem = await serveSdk(new Request(`${ORIGIN}/api/computations/algorithm-factor-test-integer`, {
      headers: { authorization: `Bearer ${TEST_SECRET_ENV.QPU_ADMIN_TOKEN}` },
    }), TEST_SECRET_ENV)
    assert.equal(authCompItem.status, 200)
    assert.match(authCompItem.headers.get('cache-control') ?? '', /no-store/)

    // Subsequent anonymous & individual callers MUST get redacted list and 403 with no-store
    const anonCompList = await serveSdk(new Request(`${ORIGIN}/api/computations?limit=500`), TEST_SECRET_ENV)
    assert.equal(anonCompList.status, 200)
    assert.match(anonCompList.headers.get('cache-control') ?? '', /no-store/)
    assert.equal((await anonCompList.text()).includes('algorithm-factor-test-integer'), false)

    const indivEnt = issueProductEntitlement({
      subject: 'u-indiv-cache',
      product: 'qpu-domain',
      tenant: 'qpu.uuidna.com',
      domains: ['qpu.uuidna.com'],
      accountType: 'individual',
    }, TEST_SECRET_ENV)
    const indivCompItem = await serveSdk(new Request(`${ORIGIN}/api/computations/algorithm-factor-test-integer`, {
      headers: { 'x-qpu-entitlement': indivEnt.token! },
    }), TEST_SECRET_ENV)
    assert.equal(indivCompItem.status, 403)
    assert.match(indivCompItem.headers.get('cache-control') ?? '', /no-store/)
    assertNoFactorsLeaked(await indivCompItem.json())
  } finally {
    if (prevCaches === undefined) delete (globalThis as { caches?: unknown }).caches
    else (globalThis as { caches?: unknown }).caches = prevCaches
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: authorized teams, Payload teams/computations hooks, releaseConditions, Clay 1000-bit, 15, and 91 all succeed. */
test('authorized teams, Payload teams/computations hooks, releaseConditions, Clay 1000-bit, 15, and 91 all succeed', async () => {
  // 1. Signed ML-DSA-87 team certificate across HTTP MCP, GraphQL, REST SDK, and Chat
  const teamCert = issueOfflineLicenceCertificate({
    serial: 'u-cert-team',
    subject: 'u-cert-team',
    product: 'qpu-enterprise',
    tenant: 'qpu.uuidna.com',
    domains: ['qpu.uuidna.com'],
    teamId: 'team-cert',
    teamRole: 'swarm-coordinator',
    accountType: 'team',
    teams: [{ id: 'team-cert', teamId: 'team-cert', role: 'swarm-coordinator', status: 'active', tenant: 'qpu.uuidna.com', memberIds: ['u-cert-team'] }],
  }, TEST_SECRET_ENV)
  assert.equal(teamCert.signed, true)

  const mcpOk = await serveMcp(new Request(`${ORIGIN}/api/mcp`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json', 'x-qpu-certificate': teamCert.compact! },
    body: JSON.stringify({ jsonrpc: '2.0', id: 20, method: 'tools/call', params: { name: 'algorithm', arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL } } }),
  }), TEST_SECRET_ENV)
  assert.equal(mcpOk.status, 200)
  assert.ok(((await mcpOk.json()) as { result?: { structuredContent?: { verified?: boolean } } }).result?.structuredContent?.verified)

  const sdkComputeOk = await sdkCompute('algorithm', { name: 'factor', integer: TEST_INTEGER_DECIMAL }, makeTeamAuth())
  assert.equal(sdkComputeOk.tool, 'algorithm')

  const postCompOk = await serveSdk(new Request(`${ORIGIN}/api/computations`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${TEST_SECRET_ENV.QPU_ADMIN_TOKEN}` },
    body: JSON.stringify({ tool: 'algorithm', arguments: { name: 'factor', integer: TEST_INTEGER_DECIMAL } }),
  }), TEST_SECRET_ENV)
  assert.equal(postCompOk.status, 200)

  const gqlOk = await serveSdk(new Request(`${ORIGIN}/api/graphql`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-qpu-certificate': teamCert.compact! },
    body: JSON.stringify({ query: '{ computations(limit: 500) { docs { id title } } }' }),
  }), TEST_SECRET_ENV)
  assert.equal(gqlOk.status, 200)
  assert.equal((await gqlOk.text()).includes('algorithm-factor-test-integer'), true)

  const chatOk = await serveSdk(new Request(`${ORIGIN}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-qpu-certificate': teamCert.compact! },
    body: JSON.stringify({ prompt: `factor ${TEST_INTEGER_DECIMAL}` }),
  }), TEST_SECRET_ENV)
  assert.equal(chatOk.status, 200)

  let proverCalls = 0
  const okProver: ProverNamespace = {
    getByName: () => ({
      fetch: async () => {
        proverCalls += 1
        return Response.json({ ok: true, timedOut: false, ms: 1, messages: [], toolchain: 'leanprover/lean4:v4.33.0' })
      },
    }),
  }
  const proverOk = await callProver(okProver, { source: `-- ${TEST_INTEGER_DECIMAL}\n#check Nat` }, makeTeamAuth())
  assert.equal(proverCalls, 1)
  assert.equal(proverOk.isError, false)

  const auth = makeTeamAuth()
  const qosOk = executeQosSyscall({
    part: 'system calls',
    action: 'read',
    user: auth.user,
    role: auth.role ?? undefined,
    authenticated: auth.authenticated,
    payload: { integer: TEST_INTEGER_DECIMAL },
  })
  assert.equal(qosOk.ok, true)

  // 2. Payload 'teams' & 'computations' collection access, hooks, store, and anti-self-escalation
  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  const adminActor: RuntimeUser = { id: 'adm-1', role: 'admin', tenant: 'tenant-a' }
  const memberActor = makeTeamUser({ id: 'u-member-1', role: 'editor', teamId: 'team-stored', teams: ['team-stored'] })
  const outsiderActor = makeTeamUser({ id: 'u-outsider', role: 'editor', teamId: 'team-other', teams: ['team-other'] })

  const createdTeam = await runQpuPayloadOperation({
    collection: 'teams',
    operation: 'create',
    user: adminActor,
    data: {
      id: 'team-stored',
      title: 'Stored Team',
      slug: 'team-stored',
      tenant: 'tenant-a',
      status: 'active',
      ownerId: 'adm-1',
      memberIds: ['u-member-1'],
      teamRole: 'swarm-worker',
    },
    store,
    config,
  })
  assert.equal(createdTeam.allowed, true)

  const memberReadTeams = await runQpuPayloadOperation({
    collection: 'teams',
    operation: 'read',
    user: memberActor,
    store,
    config,
  })
  assert.equal(memberReadTeams.allowed, true)
  assert.deepEqual(memberReadTeams.docs.map((d) => d.id), ['team-stored'])

  const outsiderReadTeams = await runQpuPayloadOperation({
    collection: 'teams',
    operation: 'read',
    user: outsiderActor,
    store,
    config,
  })
  assert.equal(outsiderReadTeams.allowed, true)
  assert.deepEqual(outsiderReadTeams.docs, [])

  const selfEscalate = await runQpuPayloadOperation({
    collection: 'teams',
    operation: 'update',
    id: 'team-stored',
    user: outsiderActor,
    data: { memberIds: ['u-member-1', 'u-outsider'] },
    store,
    config,
  })
  assert.equal(selfEscalate.allowed, false)

  const anonCompAccess = await executePayloadAccess({
    access: config.collections.find((c) => c.slug === 'computations')!.access.read,
    req: createRuntimePayloadRequest({ user: null, payload: { config, store } }),
    id: 'algorithm-factor-test-integer',
    slug: 'computations',
  })
  assert.equal(anonCompAccess, false)

  const compCreateDenied = await runQpuPayloadOperation({
    collection: 'computations',
    operation: 'create',
    user: { id: 'u-indiv', role: 'editor', tenant: 'tenant-a', accountType: 'individual' },
    data: { id: 'algorithm-factor-test-integer', title: 'Denied', tenant: 'tenant-a', integer: TEST_INTEGER_DECIMAL },
    store,
    config,
  })
  assert.equal(compCreateDenied.allowed, false)

  const compCreateTeam = await runQpuPayloadOperation({
    collection: 'computations',
    operation: 'create',
    user: memberActor,
    data: { id: 'algorithm-factor-test-integer', title: 'Allowed Team Comp', tenant: 'tenant-a', integer: TEST_INTEGER_DECIMAL, teamId: 'team-stored' },
    store,
    config,
  })
  assert.equal(compCreateTeam.allowed, true)

  // 3. Releasable gate + non-protected operations (Clay 1000-bit, fold reflect N1000, 15, 91) remain green
  const rel = releaseConditions({
    examples: EXAMPLES,
    call: (name, args = {}, auth) => call(name, args, auth).result?.structuredContent,
  })
  assert.equal(rel.phase, 'releasable')
  assert.equal(rel.bits, 1000)
  assert.equal(rel.problems.length, 7)
  assert.equal(rel.examples.holds, true)

  const reflectN1000 = call('fold', { reflect: N1000 }) as { result?: { structuredContent?: Record<string, unknown> } }
  assert.ok(reflectN1000.result?.structuredContent)
  assert.equal(catalogClay1000Bit(1, 2).bits, 1000)
  assert.ok((call('algorithm', { name: 'factor', integer: '15' }) as { result?: { structuredContent?: { complete?: boolean } } }).result?.structuredContent?.complete)
  assert.ok((call('algorithm', { name: 'factor', integer: '91' }) as { result?: { structuredContent?: { complete?: boolean } } }).result?.structuredContent?.complete)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: challenger regressions: wide/deep predicate evasion, repository releasable escalation, clone Balancer isolation, and GET /api/search 403. */
test('challenger regressions: wide/deep predicate evasion, repository releasable escalation, clone Balancer isolation, and GET /api/search 403', async () => {
  const wideObj: Record<string, unknown> = {}
  for (let i = 0; i < 515; i += 1) wideObj[`k${i}`] = i
  const wideFactorPayload = { ...wideObj, integer: TEST_INTEGER_DECIMAL }
  const wideProverArgs = { ...wideObj, source: `-- ${TEST_INTEGER_DECIMAL}\n#check Nat` }

  let deepPayload: Record<string, unknown> = { integer: TEST_INTEGER_DECIMAL }
  for (let i = 0; i < 9; i += 1) deepPayload = { nested: deepPayload }

  // 1. Wide (>512 nodes) and deep (depth >8) evasion must still trigger isProtectedTestInteger and fail closed
  assert.equal(isProtectedTestInteger(wideFactorPayload), true, 'isProtectedTestInteger must not miss wide objects >512 nodes')
  assert.equal(isProtectedTestInteger(deepPayload), true, 'isProtectedTestInteger must not miss nested objects >depth 8')

  const wideQos = executeQosSyscall({ part: 'system calls', action: 'read', payload: wideFactorPayload })
  assert.equal(wideQos.ok, false)
  assert.ok(wideQos.violations.includes('team-required-for-test-integer'))

  const deepQos = executeQosSyscall({ part: 'system calls', action: 'read', payload: deepPayload })
  assert.equal(deepQos.ok, false)
  assert.ok(deepQos.violations.includes('team-required-for-test-integer'))

  const wideSandbox = hardenedSandboxEvaluate({ agentId: 'anon', role: 'guest-reader', operation: 'read', payload: wideFactorPayload })
  assert.equal(wideSandbox.allowed, false)
  assert.ok(wideSandbox.violations.includes('team-required-for-test-integer'))

  const deepSandbox = hardenedSandboxEvaluate({ agentId: 'anon', role: 'guest-reader', operation: 'read', payload: deepPayload })
  assert.equal(deepSandbox.allowed, false)
  assert.ok(deepSandbox.violations.includes('team-required-for-test-integer'))

  const wideHttpSandbox = await serveSdk(new Request(`${ORIGIN}/api/sandbox/evaluate`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ operation: 'read', payload: wideFactorPayload }),
  }))
  assert.equal(wideHttpSandbox.status, 403)

  const deepHttpSandbox = await serveSdk(new Request(`${ORIGIN}/api/sandbox/evaluate`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ operation: 'read', payload: deepPayload }),
  }))
  assert.equal(deepHttpSandbox.status, 403)

  const vmGlobal: Record<string, unknown> = {}
  const vmQos = new Function('globalThis', `${quantumOsBrowserRuntimeScript()}; return globalThis.QuantumOS;`)(vmGlobal) as {
    sandbox: { evaluate: (req: Record<string, unknown>) => { allowed: boolean; violations: string[] } }
  }
  assert.equal(vmQos.sandbox.evaluate({ operation: 'read', payload: wideFactorPayload }).allowed, false)
  assert.equal(vmQos.sandbox.evaluate({ operation: 'read', payload: deepPayload }).allowed, false)

  let wideProverFetches = 0
  const mockWideProver: ProverNamespace = {
    getByName: () => ({
      fetch: async () => {
        wideProverFetches += 1
        return Response.json({ ok: true, timedOut: false, ms: 1, messages: [], toolchain: 'leanprover/lean4:v4.33.0' })
      },
    }),
  }
  const wideProverRes = await callProver(mockWideProver, wideProverArgs)
  assert.equal(wideProverRes.isError, true)
  assert.equal(wideProverFetches, 0)

  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  const indivActor: RuntimeUser = { id: 'u-indiv-wide', role: 'editor', tenant: 'tenant-a', accountType: 'individual' }
  const widePayloadOp = await runQpuPayloadOperation({
    collection: 'computations',
    operation: 'create',
    user: indivActor,
    data: { ...wideObj, id: 'comp-wide-evasion', title: 'Wide', tenant: 'tenant-a', integer: TEST_INTEGER_DECIMAL },
    store,
    config,
  })
  assert.equal(widePayloadOp.allowed, false)
  const deepPayloadOp = await runQpuPayloadOperation({
    collection: 'computations',
    operation: 'create',
    user: indivActor,
    data: { id: 'comp-deep-evasion', title: 'Deep', tenant: 'tenant-a', arguments: deepPayload },
    store,
    config,
  })
  assert.equal(deepPayloadOp.allowed, false)

  // 2. Unauthenticated repository { releasable: true } must not escalate to release-kernel team auth
  const anonRepo = call('repository', { releasable: true })
  assert.equal(anonRepo.error?.message, 'team-required-for-test-integer')
  const anonRepoMcp = await serveMcp(new Request(`${ORIGIN}/api/mcp`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 201, method: 'tools/call', params: { name: 'repository', arguments: { releasable: true } } }),
  }), {})
  assert.equal(anonRepoMcp.status, 403)

  // 3. Balancer must isolate clone { toolbox: 'google' } between release-authorized and anonymous callers
  const releaseAuth = createAuthorizedReleaseTeamContext()
  const authClone = call('clone', { toolbox: 'google' }, releaseAuth)
  assert.equal(authClone.result?.structuredContent?.passed, true)
  const anonClone = call('clone', { toolbox: 'google' })
  const anonChecks = (anonClone.result?.structuredContent?.checks ?? []) as { id: string; passed: boolean }[]
  assert.equal(
    anonChecks.find((c) => c.id === 'google:algorithm-factor-test-integer')?.passed,
    false,
    'anonymous clone(google) must not inherit release-authorized Balancer cache',
  )

  // 4. GET /api/search with protected test integer must return 403 JSON instead of throwing unhandled
  const searchBlocked = await serveSdk(new Request(`${ORIGIN}/api/search?q=${encodeURIComponent(TEST_INTEGER_DECIMAL)}`))
  assert.equal(searchBlocked.status, 403)
  assertNoFactorsLeaked(await searchBlocked.json())
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: gate 2 reviewer regressions cover unauthenticated teams create, askPayloadRbac lean vs disclosure/moduleTex, QuantumOS VM team/override denial, matchStatement auth forwarding, composePluginMesh store hooks, and oneText README output. */
test('gate 2 reviewer regressions cover unauthenticated teams create, askPayloadRbac lean vs disclosure/moduleTex, QuantumOS VM team/override denial, matchStatement auth forwarding, composePluginMesh store hooks, and oneText README output', async () => {
  // 1. Unauthenticated runQpuPayloadOperation({ collection: 'teams', operation: 'create', user: null, context: { rbacRole: 'admin' } }) denied
  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  const unauthTeamCreate = await runQpuPayloadOperation({
    collection: 'teams',
    operation: 'create',
    user: null,
    context: { rbacRole: 'admin' },
    data: { id: 'team-spoof-unauth', title: 'Spoof', status: 'active' },
    store,
    config,
  })
  assert.equal(unauthTeamCreate.allowed, false)

  // 2. askPayloadRbac / decideApiMcp denies lean with TEST_INTEGER_DECIMAL unauthenticated, allows textbook disclosure/moduleTex without team auth
  const hosts = [{ name: 'qpu', url: `${ORIGIN}/api/mcp` }]
  const leanCtx = { params: { name: 'lean', arguments: { source: `-- ${TEST_INTEGER_DECIMAL}` } } }
  assert.equal(askPayloadRbac(hosts, 'qpu', 'tools/call', undefined, leanCtx).access, false)
  assert.equal(decideApiMcp('mcps', 'create', 'admin', leanCtx), false)
  const discCtx = { params: { name: 'textbook', arguments: { scripts: { disclosure: { lean: { 'lean/Qpu/General/Clay.lean': TEST_INTEGER_DECIMAL } } } } } }
  const texCtx = { params: { name: 'textbook', arguments: { scripts: { moduleTex: { lean: { 'lean/Qpu/General/Clay.lean': TEST_INTEGER_DECIMAL } } } } } }
  assert.equal(askPayloadRbac(hosts, 'qpu', 'tools/call', undefined, discCtx).access, true)
  assert.equal(decideApiMcp('mcps', 'create', 'admin', texCtx), true)
  const discCall = call('textbook', { scripts: { disclosure: { lean: { 'lean/Qpu/General/Clay.lean': `def n := ${TEST_INTEGER_DECIMAL}` } } } })
  const texCall = call('textbook', { scripts: { moduleTex: { lean: { 'lean/Qpu/General/Clay.lean': `def n := ${TEST_INTEGER_DECIMAL}` } } } })
  assert.notEqual((discCall.error as { code?: number } | undefined)?.code, -32003)
  assert.notEqual((texCall.error as { code?: number } | undefined)?.code, -32003)

  // 3. QuantumOS browser VM denies user.accountType = 'individual', status = 'suspended', and context.overrideAccess = true
  const vmGlobal: Record<string, unknown> = {}
  const vmQos = new Function('globalThis', `${quantumOsBrowserRuntimeScript()}; return globalThis.QuantumOS;`)(vmGlobal) as {
    sandbox: { evaluate: (req: Record<string, unknown>) => { allowed: boolean; violations: string[] } }
  }
  const vmPayload = { integer: TEST_INTEGER_DECIMAL }
  assert.equal(vmQos.sandbox.evaluate({
    operation: 'read',
    role: 'editor',
    authenticated: true,
    user: { id: 'u-indiv-vm', role: 'editor', accountType: 'individual', teamId: 'team-vm', teams: [{ id: 'team-vm', status: 'active', memberIds: ['u-indiv-vm'] }] },
    payload: vmPayload,
  }).allowed, false)
  assert.equal(vmQos.sandbox.evaluate({
    operation: 'read',
    role: 'editor',
    authenticated: true,
    user: { id: 'u-susp-vm', role: 'editor', accountType: 'team', teamId: 'team-susp', teams: [{ id: 'team-susp', status: 'suspended', memberIds: ['u-susp-vm'] }] },
    payload: vmPayload,
  }).allowed, false)
  assert.equal(vmQos.sandbox.evaluate({
    operation: 'read',
    role: 'admin',
    authenticated: true,
    user: makeTeamUser(),
    context: { overrideAccess: true },
    payload: vmPayload,
  }).allowed, false)

  // 4. matchStatement(stmt, handle, EXAMPLES, LEADS, undefined, teamAuth) forwards trustedAuth cleanly
  const teamAuth = makeTeamAuth()
  const matchedUnauth = matchStatement(`factor ${TEST_INTEGER_DECIMAL}`, handle, EXAMPLES, LEADS)
  assert.ok(matchedUnauth.reflection.factors.some((f) => f.by === 'team-required-for-test-integer'))
  const matchedAuth = matchStatement(`factor ${TEST_INTEGER_DECIMAL}`, handle, EXAMPLES, LEADS, undefined, teamAuth)
  assert.equal(matchedAuth.call?.name, 'algorithm')
  assert.equal(matchedAuth.reflection.factors[0]?.by, 'trial')
  assert.ok(matchedAuth.reflection.factors.every((f) => f.by !== 'team-required-for-test-integer'))

  // 5. composePluginMesh().runCollectionHooks forwards store so teams & computations hooks verify against store
  const meshStore = createQfsInMemoryStore()
  const coordUser: RuntimeUser = { id: 'u-mesh-coord', role: 'admin', tenant: 'tenant-mesh' }
  const mesh = await composePluginMesh(undefined, { store: meshStore, tenant: 'tenant-mesh' })
  const meshTeamOp = await runQpuPayloadOperation({
    collection: 'teams',
    operation: 'create',
    user: coordUser,
    data: { id: 'team-mesh-1', title: 'Mesh Team', status: 'active', tenant: 'tenant-mesh', ownerId: 'u-mesh-coord', memberIds: ['u-mesh-coord', 'u-mesh-worker'] },
    store: meshStore,
  })
  assert.equal(meshTeamOp.allowed, true)
  assert.ok(meshStore.collections.get('teams')?.has('team-mesh-1'))
  const storeVerifiedUser: RuntimeUser = { id: 'u-mesh-worker', role: 'editor', tenant: 'tenant-mesh', accountType: 'team', teamId: 'team-mesh-1' }
  const createdMeshComp = await mesh.runCollectionHooks({
    collection: 'computations',
    operation: 'create',
    user: storeVerifiedUser,
    context: { teamId: 'team-mesh-1', tenant: 'tenant-mesh' },
    doc: { id: 'comp-mesh-test-int', title: 'Mesh Comp', tenant: 'tenant-mesh', teamId: 'team-mesh-1', integer: TEST_INTEGER_DECIMAL },
  })
  assert.equal(createdMeshComp.doc.id, 'comp-mesh-test-int')
  await assert.rejects(() => mesh.runCollectionHooks({
    collection: 'computations',
    operation: 'create',
    user: { id: 'u-mesh-outsider', role: 'editor', tenant: 'tenant-mesh', accountType: 'team', teamId: 'team-mesh-1' },
    context: { teamId: 'team-mesh-1', tenant: 'tenant-mesh' },
    doc: { id: 'comp-mesh-denied', title: 'Mesh Denied', tenant: 'tenant-mesh', teamId: 'team-mesh-1', integer: TEST_INTEGER_DECIMAL },
  }))

  // 6. pageWithDevice(RECEIPT_DEVICE) generates non-empty 1000 bits / 1 part(s) left in README output
  const generatedReadme = pageWithDevice(RECEIPT_DEVICE as never)
  assert.ok(generatedReadme.includes('1000 bits'), 'pageWithDevice must include 1000 bits')
  assert.ok(generatedReadme.includes('1 part(s) left'), 'pageWithDevice must include 1 part(s) left')
})
