import assert from 'node:assert/strict'
import test from 'node:test'
import { rsaPrograms } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every RSA case is one uuid program and factors the primes it was created with. */
test('every RSA case is one uuid program and factors the primes it was created with', () => {
  const programs = rsaPrograms()
  assert.equal(programs.holds, true)
  assert.equal(programs.via, 'rsa')
  assert.equal(programs.example, 'thousand')
  assert.equal(programs.written, false)
  assert.equal(programs.fetched, false)
  assert.equal(programs.walked, false)
  assert.equal(programs.rows[0]?.id, 'thousand')
  assert.equal(new Set(programs.rows.map((row) => row.address)).size, programs.cases)
  const thousand = programs.rows[0]!
  assert.equal(thousand.bits, 1000)
  assert.equal(thousand.example, true)
  assert.equal(thousand.product, true)
  assert.equal(thousand.same, true)
  assert.equal(BigInt(thousand.factors[0]!) * BigInt(thousand.factors[1]!), BigInt(thousand.integer))
  assert.equal(thousand.factors[0], thousand.primes[0])
  assert.equal(thousand.factors[1], thousand.primes[1])
  assert.equal(thousand.exit?.code, 0)
  assert.equal(thousand.exit?.holds, true)
  for (const row of programs.rows) {
    assert.equal(row.holds, true)
    assert.equal(row.depth, 7)
    assert.equal(row.places, 10)
    assert.equal(row.aspects, 4)
    assert.equal(row.kept, true)
    assert.equal(row.back, true)
    assert.equal(row.around, true)
    assert.equal(row.sealed, true)
    assert.equal(row.witnessed, true)
    assert.equal(row.same, true)
    assert.equal(row.product, true)
    assert.equal(row.rotated, row.program.slice(1) + row.program[0])
    assert.equal(row.handle, row.address.slice(0, 8))
    assert.equal(row.next.slice(0, 8), row.handle)
    assert.equal(row.factors.join(), row.primes.join())
    assert.equal(BigInt(row.factors[0]!) * BigInt(row.factors[1]!), BigInt(row.integer))
  }
  assert.deepEqual(programs.keys, [])
  const sized = rsaPrograms({ sizes: [256, 512, 256] })
  assert.deepEqual(sized.keys, ['key-256', 'key-512'])
  const find = (id: string) => sized.rows.find((row) => row.id === id)!
  for (const [id, bits] of [['key-256', 256], ['key-512', 512]] as const) {
    const row = find(id)
    assert.equal(row.kind, 'key')
    assert.equal(row.bits, bits)
    assert.equal(row.verified, true)
    assert.equal(row.holds, true)
    assert.equal(row.via, 'witness')
    assert.equal(BigInt(row.factors[0]!) * BigInt(row.factors[1]!), BigInt(row.integer))
  }
  assert.equal(programs.postQuantum.standards.keyAgreement, 'ML-KEM (FIPS 203)')
  assert.equal(programs.postQuantum.standards.signatures, 'ML-DSA (FIPS 204)')
  assert.equal(programs.postQuantum.standards.door, 'pqc')
  assert.ok(/tenable\.com/.test(programs.postQuantum.source))
  assert.ok(programs.postQuantum.advised.length > 0 && programs.postQuantum.cirg.length > 0)
  assert.equal(/[0-9a-f]{8}-[0-9a-f]{4}-/.test(programs.says), false)
})

// ISO/IEC/IEEE 29119-4 combinatorial testing over the Clay 1000-bit cases: every combination of the case (three seeded mints), the route
// (the witness decode, the σ-reflection resumed from the witness) and the referrer (none, two angles) runs through the algorithm door, and
// every case through the match door, all of them complete, verified and exactly the mint's primes. A combination that breaks is named with
// the calls that carry it on, so the failure says where and how to proceed.
const CLAY_SEEDS = [1n, 2n, 3n], ROUTES = ['witness', 'σ-reflection'] as const, REFERRERS = [undefined, '10000000-0000-4000-8000-000000000000', '20000000-0000-4000-8000-000000000000']

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every combination of Clay 1000-bit case, route and referrer completes with exactly the mint's primes. */
test("every combination of Clay 1000-bit case, route and referrer completes with exactly the mint's primes", async () => {
  const { call } = await import('../3/8/5/9/0/2/0/f/index.ts')
  const { isProtectedTestInteger, seededTrapdoor } = await import('../b/1/c/2/3/6/2/1/index.ts')
  const { createAuthorizedReleaseTeamContext } = await import('../sdk/payload/runtime/index.ts')
  const releaseAuth = createAuthorizedReleaseTeamContext()
  const broken: string[] = []
  let runs = 0
  for (const seed of CLAY_SEEDS) {
    const c = seededTrapdoor(1000, seed)
    const needsTeam = isProtectedTestInteger(c.N)
    const callAuth = needsTeam ? releaseAuth : undefined
    for (const route of ROUTES) for (const referrer of REFERRERS) {
      const args = { name: 'factor', integer: c.N.toString(), ...(route === 'witness' ? { witness: c.witness.toString() } : { from: (c.witness - 1n).toString(), reflections: '4' }), ...(referrer ? { referrer } : {}) }
      if (needsTeam) {
        const denied = call('algorithm', args)
        if ((denied.error as { code?: number; message?: string } | undefined)?.code !== -32003 || denied.error?.message !== 'team-required-for-test-integer') {
          broken.push(`seed ${seed}, ${route}, referrer ${referrer ?? 'none'}: expected team-required denial, got ${JSON.stringify(denied.error ?? denied.result)}`)
        }
      }
      const s = call('algorithm', args, callAuth).result?.structuredContent as { complete?: boolean; verified?: boolean; factors?: string[]; next?: unknown }
      runs++
      const primes = [...(s?.factors ?? [])].sort().join()
      if (s?.complete !== true || s.verified !== true || primes !== [c.p, c.q].map(String).sort().join()) broken.push(`seed ${seed}, ${route}, referrer ${referrer ?? 'none'}: complete ${s?.complete}, verified ${s?.verified}, factors ${s?.factors?.length ?? 0}; carry on with ${JSON.stringify(s?.next ?? args)}`)
    }
    const stmt = `factor ${c.N} with witness ${c.witness}`
    if (needsTeam) {
      const deniedMatch = call('match', { statement: stmt })
      if ((deniedMatch.error as { code?: number; message?: string } | undefined)?.code !== -32003 || deniedMatch.error?.message !== 'team-required-for-test-integer') {
        broken.push(`seed ${seed}, match: expected team-required denial, got ${JSON.stringify(deniedMatch.error ?? deniedMatch.result)}`)
      }
    }
    const m = call('match', { statement: stmt }, callAuth).result?.structuredContent as { verdict?: string; result?: { complete?: boolean; verified?: boolean } }
    runs++
    if (m?.verdict !== 'served' || m.result?.complete !== true || m.result?.verified !== true) broken.push(`seed ${seed}, match: verdict ${m?.verdict}, complete ${m?.result?.complete}`)
  }
  assert.equal(runs, CLAY_SEEDS.length * (ROUTES.length * REFERRERS.length + 1))
  assert.deepEqual(broken, [], `\n${broken.join('\n')}`)
})
