// Order-finding completed over the UUID quantum space and the RAID controller: baby-step giant-step over a content-addressed power table finds the least
// r with a^r ≡ 1 mod N, in O(√r). These tests lock its correctness (the true least order, not a multiple), the end-to-end factor-find where σ-reflection
// cannot reach, and the honest bound at scale — order-finding at RSA scale stays bounded, never guessed.
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { orderFinding, shorReduction } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { call, caller } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { createAuthorizedReleaseTeamContext } from '../../../../../../../../sdk/payload/runtime/index.ts'

const factor = (args: Record<string, unknown>): Record<string, unknown> => caller('algorithm')(args)

/** ISO/IEC/IEEE 29119-3 test case. Identifier: orderFinding returns the least order, verified (not merely a multiple). */
test('orderFinding returns the least order, verified (not merely a multiple)', () => {
  for (const [a, N, ord] of [[7n, 15n, 4n], [2n, 21n, 6n], [8n, 91n, 4n], [2n, 91n, 12n], [7n, 143n, 60n]] as const) {
    const o = orderFinding(a, N)
    assert.equal(o.order, ord.toString(), `ord(${a}, ${N})`)
    assert.equal(o.verified, true)
    assert.equal((a ** ord) % N, 1n % N) // the found order really closes the cycle
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: order-finding plus Shor reduction factors a semiprime σ-reflection cannot split (both primes above 2^16). */
test('order-finding plus Shor reduction factors a semiprime σ-reflection cannot split (both primes above 2^16)', () => {
  const N = 65537n * 178481n // distant primes; reflection leaves it, order-finding reaches it (order 736 within budget)
  const o = orderFinding(2n, N)
  assert.equal(o.found, true)
  assert.equal(o.order, '736')
  const red = shorReduction(N, 2n, BigInt(o.order!))
  assert.deepEqual(red.factors?.map(String).sort(), ['178481', '65537'])
  assert.equal(red.verified, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the order door and factor find complete over the UUID/RAID space through the tool. */
test('the order door and factor find complete over the UUID/RAID space through the tool', () => {
  const od = factor({ name: 'order', N: '143', a: '7' })
  assert.equal(od.order, '60')
  assert.equal(od.found, true)
  assert.ok((od.table as string).includes('content-addressed'))
  const fd = factor({ name: 'factor', integer: (65537n * 178481n).toString(), a: '2', find: true })
  assert.equal(fd.mode, 'find')
  assert.equal(fd.sha256, createHash('sha256').update(JSON.stringify({ decode: fd.integer, factors: fd.factors, via: 'order' })).digest('hex'))
  assert.equal(fd.order, '736')
  assert.deepEqual((fd.factors as string[]).sort(), ['178481', '65537'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: order-finding at RSA scale is bounded, never guessed. */
test('order-finding at RSA scale is bounded, never guessed', () => {
  // the committed 1000-bit RSA-class test integer: an order found must verify (2^r ≡ 1 mod N, the least such r); none found must say so,
  // bounded and without a guess. Neither outcome is presumed, so code that finds the order passes by its verification
  const N = 7778374705630928901426385188295261064472293439767584450564762904780095317247810822721038446598127186814085438745846911396600071001374809981225413367649417301928427872874705586838153932355802114527488924178998304307438276447053410282371888984822745504021147881223973035161036008037727897669611699130903n
  const o = orderFinding(2n, N, 1n << 16n)
  if (o.found) { assert.equal(o.verified, true); assert.equal(o.least, true) }
  else { assert.equal(o.order, null); assert.match(o.via, /bounded/) }
  assert.equal(call('algorithm', { name: 'order', N: N.toString(), a: '2' }).error?.message, 'team-required-for-test-integer')
  const authedOrder = call('algorithm', { name: 'order', N: N.toString(), a: '2' }, createAuthorizedReleaseTeamContext())
  assert.ok('result' in authedOrder)
})
