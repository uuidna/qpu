import test from 'node:test'
import assert from 'node:assert/strict'
import { handle, call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { listEnvelope } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { EXAMPLES } from '../../../../../../../../9/d/4/f/e/4/4/2/index.ts'
import { ANSWERS } from '../../../../../../../../f/e/e/2/8/4/4/7/index.ts'
import { TEST_INTEGER_DECIMAL } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { createAuthorizedReleaseTeamContext } from '../../../../../../../../sdk/payload/runtime/index.ts'
import { answerProofFault, runAudit } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the MCP surface audits itself through tools/call and every check passes. */
test('the MCP surface audits itself through tools/call and every check passes', () => {
  // one audit run: it replays every example and checks each against its documented expectation and, for an idempotent tool, against the
  // answer outputs:gen sealed in its own process, so no other test replays them again
  const known = Object.fromEntries(Object.entries(ANSWERS).map(([id, d]) => [`answer:${id}`, d])), r = call('audit', { known }, createAuthorizedReleaseTeamContext())
  assert.ok('result' in r)
  const a = (r.result as { structuredContent: { total: number; failed: number; checks: { id: string; passed: boolean; evidence: string }[] } }).structuredContent
  const failing = a.checks.filter((c) => !c.passed).map((c) => `${c.id}: ${c.evidence}`)
  assert.deepEqual(failing, [])
  assert.ok(a.total >= 3 * EXAMPLES.length - 1)
  assert.equal(a.failed, 0)
  assert.equal(a.checks.filter((c) => c.id.startsWith('idempotent:')).length, Object.keys(ANSWERS).filter((id) => EXAMPLES.find((e) => e.id === id)?.tool !== 'audit').length)
  // every answer carries its proof, whole enough to rebuild it through the Quantum OS: the audit decides it on its replay of each example, and
  // the audit's own answer is decided here
  assert.equal(a.checks.filter((c) => c.id.startsWith('proof:')).length, EXAMPLES.filter((e) => e.tool !== 'audit').length)
  assert.equal(answerProofFault('audit', { known }, r.result as never, (id, content) => (call('verify', { uuid: id, content }).result?.structuredContent as { valid?: boolean } | undefined)?.valid === true), null)
  // the audit's own example reads the same run
  assert.equal(EXAMPLES.find((e) => e.id === 'audit-self')!.expect(a), null)
})


/** ISO/IEC/IEEE 29119-3 test case. Identifier: the quantum advantage is unlimited by default and needs no interaction to compute. */
test('the quantum advantage is unlimited by default and needs no interaction to compute', () => {
  const metrics = (artefacts: unknown) => (call('metrics', { artefacts }) as { result: { structuredContent: { gateAdvantage: { copies: number; verified: number; recomputed: number; ratio: number | null; unbounded: boolean; interaction: string } | null } } }).result.structuredContent.gateAdvantage
  const every = metrics({ e2e: { copies: 660, involutions: 660 } })
  assert.equal(every?.unbounded, true, 'every copy an involution: no bound')
  assert.equal(every?.ratio, null)
  assert.match(every?.interaction ?? '', /none/)
  const some = metrics({ e2e: { copies: 663, involutions: 522 } })
  assert.equal(some?.unbounded, false)
  assert.equal(some?.ratio, 4.7)
  assert.equal(metrics({}), null, 'no run, no magnitude: never a default cap')
  const list = (handle(listEnvelope()) as { result: { tools: { name: string; inputSchema: { properties?: Record<string, unknown> } }[] } }).result.tools
  const schema = list.find((t) => t.name === 'metrics')!.inputSchema.properties ?? {}
  assert.deepEqual(Object.keys(schema), ['artefacts'], 'the metric takes the run and nothing else: no token, no approval')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: auditSecurity normalises mixed-case RFC 9110 headers, tolerates partial inputs, and listRemedies covers #287 SQLite and Workers errors. */
test('auditSecurity normalises mixed-case RFC 9110 headers, tolerates partial inputs, and listRemedies covers #287 SQLite and Workers errors', async () => {
  const { auditSecurity, listRemedies } = await import('./index.ts')
  const mixed = auditSecurity(
    {
      hosts: [{ host: 'qpu.uuidna.com', status: 200, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization', 'Strict-Transport-Security': 'max-age=31536000', 'X-Content-Type-Options': 'nosniff' } }],
      payloadMcp: { unauthenticated: 401 },
    },
    { vulnerabilities: {}, leaks: 0, envExampleValueless: true, access: { entries: { update: 'no one' }, tenants: { write: 'super admin' } }, hooks: ['collisionGuard', 'firstUserBootstrap', 'appRequest'], signing: 'ML-DSA', theorems: 10 },
  )
  assert.equal(mixed.failed, 0, JSON.stringify(mixed.leads))
  const partial = auditSecurity({ hosts: [{ host: 'partial.example', status: 200 }] }, {})
  assert.ok(partial.total >= 10 && Array.isArray(partial.leads))
  const remedies = listRemedies([
    'SQLITE_BUSY_RECOVERY during wrangler dev',
    'Cloudflare Error 1102 exceeded CPU limit on n >= 16',
    'Execution timed out after 30s',
    'updateGlobal failed with SQLITE_BUSY',
  ])
  assert.equal(remedies.remedied, 4, JSON.stringify(remedies))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: runAudit denies the protected 1000-bit test integer when called unauthenticated and passes it under an authorized release-team context. */
test('runAudit denies the protected 1000-bit test integer when called unauthenticated and passes it under an authorized release-team context', () => {
  const testIntExample = EXAMPLES.find((e) => e.id === 'algorithm-factor-test-integer')!
  assert.ok(testIntExample)
  const deniedAudit = runAudit((m, d, a) => handle(m, d, a), [testIntExample], [])
  const deniedCheck = deniedAudit.checks.find((c) => c.id === `example:${testIntExample.id}`)
  assert.equal(deniedCheck?.passed, false)
  assert.match(deniedCheck?.evidence ?? '', /team-required-for-test-integer/)

  const releaseAudit = runAudit((m, d, a) => handle(m, d, a), [testIntExample], [], [], {}, null, null, createAuthorizedReleaseTeamContext())
  assert.equal(releaseAudit.checks.find((c) => c.id === `example:${testIntExample.id}`)?.passed, true)
  const directDenied = call('algorithm', { name: 'factor', integer: TEST_INTEGER_DECIMAL })
  assert.equal(directDenied.error?.message, 'team-required-for-test-integer')
})
