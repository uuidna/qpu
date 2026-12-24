import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

import { challenge, guardUpstream, program, programPlugin, quantumNeighbours, receiptOf, verifyRegisterAddresses } from './index.ts'
import { PROSE } from './5/9/e/4/9/1/a/4/index.ts'
import { ISO, ISO_STANDARDS } from './b/4/2/5/4/0/d/7/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: challenge physics and laws under adversarial register pressure. */
void test('challenge physics and laws under adversarial register pressure', () => {
  const hit = challenge()
  assert.equal(hit.phase, 'challenge')
  assert.equal(hit.theorem, 'textbook_hexbit_gateway_ftl')
  assert.equal(hit.law, 'hexbit + 2 gateway bits teleport any hexbit faster than light')
  assert.equal(hit.holds, true, hit.says)
  assert.equal(hit.adversarial.length, 5)
  assert.ok(hit.adversarial.every((row) => row.match))
  assert.equal(hit.physics.leafExists, true)
  assert.equal(hit.physics.conceptExists, true)
  assert.equal(hit.zero.viaProgram, true)
  assert.equal(hit.hexbit.gate, true)
  assert.equal(hit.neighbours.theorem, 'textbook_neighbour_step')
  assert.equal(hit.neighbours.back, 6)
  assert.equal(hit.neighbours.stepped, true)
  assert.equal(hit.entropy.verified.W, 1)
  assert.equal(hit.entropy.verified.S, 0)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: each of a leaf's 6 neighbours steps back to it in Z/16^w. */
void test('each of a leaf\'s 6 neighbours steps back to it in Z/16^w', () => {
  const around = quantumNeighbours('a1b2c3d4')
  assert.equal(around.theorem, 'textbook_neighbour_step')
  assert.equal(around.holds, true, around.says)
  assert.equal(around.neighbours.length, 6)
  assert.ok(around.neighbours.every((row) => row.back && row.kept && row.sealed))
  assert.deepEqual(around.neighbours.map((row) => `${row.axis}${row.step > 0 ? '+' : '-'}`), ['g1+', 'g1-', 'g2+', 'g2-', 'g3+', 'g3-'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ISO/IEC 9834-8 every register address verified by kernel theorems. */
void test('ISO/IEC 9834-8: every register address verified by kernel theorems', () => {
  const verified = verifyRegisterAddresses()
  assert.equal(verified.standard, ISO.iso9834_8)
  assert.deepEqual(verified.theorems, ['textbook_hash_bits', 'textbook_neighbour_step'])
  assert.equal(verified.law, PROSE.quantumUuidProgramsIndex_verify)
  assert.equal(verified.holds, true, verified.says)
  assert.ok(verified.leaves > 0)
  assert.equal(verified.holding, verified.leaves)
  assert.deepEqual(verified.refused, [])
  assert.deepEqual(verified.written, [])
  assert.equal(verified.repair, null)
  assert.ok(verified.folders > verified.leaves)
  assert.ok(verified.rows.every((row) => row.addressed && row.stepped && row.address.startsWith(row.handle)))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a folder without an index surface is refused, offered its repair, and repaired. */
void test('a folder without an index surface is refused, offered its repair, and repaired', () => {
  const dataset = mkdtempSync(join(tmpdir(), 'qpu-register-'))
  try {
    const leaf = join(dataset, ...'a1b2c3d4')
    mkdirSync(leaf, { recursive: true })
    writeFileSync(join(leaf, 'index.ts'), 'export default {}\n')
    writeFileSync(join(dataset, 'index.ts'), 'export default {}\n')
    const refused = verifyRegisterAddresses(dataset)
    assert.equal(refused.holds, false)
    assert.equal(refused.leaves, 1)
    assert.equal(refused.holding, 1)
    assert.equal(refused.refused.length, 7)
    assert.deepEqual(refused.repair?.arguments, { repair: true })
    assert.equal(refused.repair?.folders, 7)
    const repaired = verifyRegisterAddresses(dataset, { repair: true })
    assert.equal(repaired.written.length, 7)
    assert.ok(repaired.written.every((at) => existsSync(at)))
    assert.equal(repaired.holds, true, repaired.says)
    assert.equal(repaired.repair, null)
    writeFileSync(join(leaf, 'stray.ts'), 'export default {}\n')
    const stray = verifyRegisterAddresses(dataset)
    assert.equal(stray.holds, false)
    assert.deepEqual(stray.refused, [join(leaf, 'stray.ts')])
    assert.equal(stray.repair, null)
  } finally {
    rmSync(dataset, { recursive: true, force: true })
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: each UUID program is a Payload plugin guarded to upstream definePlugin standards. */
void test('each UUID program is a Payload plugin guarded to upstream definePlugin standards', () => {
  const handle = 'a1b2c3d4'
  const plugin = programPlugin(handle)
  const guard = guardUpstream(plugin)
  assert.equal(plugin.standard, 'definePlugin')
  assert.equal(plugin.slug, `qpu-program-${handle}`)
  assert.equal(plugin.package, '@payloadcms/plugin-mcp')
  assert.equal(guard.holds, true)
  assert.equal(guard.passed, guard.total)
  assert.equal(guard.standard, 'definePlugin')
  assert.ok(guard.reverseGuard.includes('payloadcms/website'))

  const installed = program(handle)
  assert.equal(installed.plugin.holds, true)
  assert.equal(installed.upstream.holds, true)
  assert.equal(installed.used, 9)
  assert.equal(installed.path, `src/quantum/uuid/programs/${[...handle].join('/')}/index.ts`)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: enabled: false leaves the incoming config untouched. */
void test('enabled: false leaves the incoming config untouched', () => {
  const plugin = programPlugin('00000000')
  const incoming = { collections: [{ slug: 'posts' }], plugins: [] as unknown[] }
  assert.equal(plugin({ enabled: false })(incoming), incoming)
  const next = plugin({ enabled: true })(incoming)
  assert.notEqual(next, incoming)
  assert.equal(next.collections?.[0], incoming.collections[0])
  assert.equal(next.collections?.length, 1)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a receipt names the standard it claims and whether a theorem witnesses it, so a process that is not quantum says what is missing. */
void test('a receipt names the standard it claims and whether a theorem witnesses it, so a process that is not quantum says what is missing', () => {
  const body = { amount: 1 }
  // a receipt that claims no standard says so rather than staying silent: an unstated claim is never read as a met one
  const bare = receiptOf('x402', body)
  assert.equal(bare.standard, null)
  assert.equal(bare.conforms, null, 'nothing decided it, so it is neither met nor refuted (legal_only_the_proven_is_admitted)')

  // a claimed standard the register witnesses reports the witnessing theorem: the kernel decided it, this door never asserts it
  const witnessed = ISO_STANDARDS.find((s) => s.witness !== null)
  assert.ok(witnessed, 'the register holds at least one witnessed standard')
  const met = receiptOf('x402', body, witnessed.reference)
  assert.equal(met.standard, witnessed.reference)
  assert.equal(met.witness, witnessed.witness)
  assert.equal(met.conforms, true)

  // a standard the register holds with no witness is reported unmet and names the absence: this is what makes a process visibly not quantum
  const unwitnessed = ISO_STANDARDS.find((s) => s.witness === null)
  if (unwitnessed !== undefined) {
    const unmet = receiptOf('x402', body, unwitnessed.reference)
    assert.equal(unmet.witness, null)
    assert.equal(unmet.conforms, false, 'a standard the tree fixes no fact for is not met, and the receipt says which')
  }

  // naming a standard the register does not hold decides nothing: an unknown claim stays undecided, never met
  assert.equal(receiptOf('x402', body, 'ISO 00000').conforms, null)

  // the claim never changes the address: the seal is of the body, so claiming a standard cannot re-seal what was sealed
  assert.equal(met.address, bare.address)
})
