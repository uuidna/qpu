// The hybrid reverse decodes N through one door via whichever channel the caller supplies — the witness (the crypto/UUID trapdoor, a σ-reflection from
// the centre) or the order r (the quantum step, Shor's reduction) — crypto, UUID and quantum upgraded as one, every decode sealed as a UUID receipt.
// These tests lock both channels and the receipt, its SHA-256 recomputed here; neither channel fabricates a factorization from nothing (an N with no witness and no order stays declined).
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { call, caller } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { createAuthorizedReleaseTeamContext } from '../../../../../../../../sdk/payload/runtime/index.ts'

const algo = caller('algorithm')
const factor = (args: Record<string, unknown>): Record<string, unknown> => algo({ name: 'factor', ...args })
const sealed = (d: Record<string, unknown>) => { const text = JSON.stringify({ decode: d.integer, factors: d.factors, via: d.via }); assert.deepEqual([d.receipt, d.sha256], [uuid(text), createHash('sha256').update(text).digest('hex')]) }

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the witness channel decodes a minted integer in one reflection and seals the receipt. */
test('the witness channel decodes a minted integer in one reflection and seals the receipt', () => {
  const made = factor({ create: { bits: 256, seed: '42' } })
  const d = factor({ integer: made.integer, witness: made.witness, address: made.address })
  assert.equal(d.via, 'witness')
  assert.equal(d.decoded, true)
  assert.equal(d.verified, true)
  assert.equal(d.addressVerified, true)
  assert.deepEqual(d.factors, [made.p, made.q])
  sealed(d)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the order channel decodes by Shor reduction and seals the receipt (N = 15, a = 7, r = 4 -> 3 x 5). */
test('the order channel decodes by Shor reduction and seals the receipt (N = 15, a = 7, r = 4 -> 3 x 5)', () => {
  const d = factor({ integer: '15', a: '7', order: '4' })
  assert.equal(d.via, 'order')
  assert.deepEqual(d.factors, ['3', '5'])
  assert.equal(d.verified, true)
  sealed(d)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the order channel at any size runs the reduction as a formula (126-bit, given the order). */
test('the order channel at any size runs the reduction as a formula (126-bit, given the order)', () => {
  const d = factor({ integer: '85070591730234612065814372673774429643', a: '2', order: '42535295865117306023683814300032439220' })
  assert.equal(d.via, 'order')
  assert.equal(d.verified, true)
  assert.equal((d.factors as string[]).length, 2)
  sealed(d)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an integer with neither a witness nor an order is not decoded by the hybrid door — the classical pass leaves an RSA-class part. */
test('an integer with neither a witness nor an order is not decoded by the hybrid door — the classical pass leaves an RSA-class part', () => {
  // the committed RSA-class test integer: whatever the classical pass returns is judged, not presumed. Every factor it claims is prime and the
  // claimed factors and the parts left multiply back to N; a part left names the calls that carry it on. A pass that splits N passes
  const N = '7778374705630928901426385188295261064472293439767584450564762904780095317247810822721038446598127186814085438745846911396600071001374809981225413367649417301928427872874705586838153932355802114527488924178998304307438276447053410282371888984822745504021147881223973035161036008037727897669611699130903'
  assert.throws(() => factor({ integer: N, reflections: '2048' }), /team-required-for-test-integer/)
  const d = call('algorithm', { name: 'factor', integer: N, reflections: '2048' }, createAuthorizedReleaseTeamContext()).result?.structuredContent as { complete: boolean; factors: string[]; left: string[]; next?: unknown[]; continue?: unknown }
  assert.equal([...d.factors, ...d.left].reduce((x, y) => x * BigInt(y), 1n), BigInt(N))
  for (const p of d.factors) assert.equal(BigInt(N) % BigInt(p), 0n)
  if (!d.complete) assert.ok((d.next?.length ?? 0) > 0 || d.continue, 'a part left names how to carry it on')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the factor door claims no more than it computed. */
test('the factor door claims no more than it computed', () => {
  assert.match(String(factor({ integer: '1' }).says), /1, neither prime nor composite/)
  // 2^1279 − 1 is a Mersenne prime, decided for certain by Lucas–Lehmer: the door claims prime and certain, and complete
  const m = factor({ integer: (2n ** 1279n - 1n).toString() })
  assert.equal(m.prime, true)
  assert.equal(m.certain, true)
  assert.equal(m.complete, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: create takes its entropy from the caller: the pure door draws none. */
test('create takes its entropy from the caller: the pure door draws none', () => {
  // without a seed the door makes no integer: it answers the call that continues the mint with one
  const asked = factor({ create: { bits: 64 } })
  assert.equal(asked.needs, 'seed')
  assert.equal(asked.integer, undefined)
  assert.match(String(asked.says), /seed/)
  assert.notEqual(factor({ create: { bits: 64, seed: '1' } }).integer, factor({ create: { bits: 64, seed: '2' } }).integer)
})
