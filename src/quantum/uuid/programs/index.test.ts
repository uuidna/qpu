import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

import { challenge, competeProgramNeighbours, guardUpstream, program, programPlugin, reflectProgramNeighbours, sealProgramProducts, verifyRegisterAddresses } from './index.ts'
import { PROSE } from './5/9/e/4/9/1/a/4/index.ts'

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
  assert.equal(hit.compete.online, true)
  assert.equal(hit.entropy.verified.W, 1)
  assert.equal(hit.entropy.verified.S, 0)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every register address is verified by kernel theorems (ISO/IEC 9834-8). */
void test('every register address is verified by kernel theorems (ISO/IEC 9834-8)', () => {
  const tree = verifyRegisterAddresses()
  assert.equal(tree.law, PROSE.quantumUuidProgramsIndex_s21)
  assert.equal(tree.holds, true, tree.says + (tree.refused[0] ? ` first=${tree.refused[0]}` : ''))
  assert.deepEqual(tree.refused, [])
  assert.deepEqual(tree.written, [])
  assert.ok(tree.leaves > 0)
  assert.equal(tree.pathMatchesHandleCount, tree.leaves)
  assert.equal(tree.neighbourStepReturnsCount, tree.leaves)
  assert.equal(tree.indexSurfacePresentCount, tree.folders)
  assert.ok(tree.rows.every((row) => row.neighbours.length === 6 && row.neighbours.every((step) => step.neighbourStepReturns)))
  assert.deepEqual(Object.values(tree.kernel).map((kernel) => kernel.theorem), ['textbook_hash_bits', 'textbook_neighbour_step', 'textbook_physical_evidence'])
  assert.ok(Object.values(tree.kernel).every((kernel) => kernel.admitted))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a folder without an index surface is refused until repair writes it. */
void test('a folder without an index surface is refused until repair writes it', () => {
  const dataset = mkdtempSync(join(tmpdir(), 'qpu-register-'))
  try {
    const leaf = join(dataset, ...'a1b2c3d4')
    mkdirSync(leaf, { recursive: true })
    writeFileSync(join(dataset, 'index.ts'), 'export {}\n')
    writeFileSync(join(leaf, 'index.ts'), 'export {}\n')
    const before = verifyRegisterAddresses(dataset)
    assert.equal(before.holds, false, before.says)
    assert.equal(before.folders, 9)
    assert.equal(before.refused.length, 7)
    assert.equal(before.pathMatchesHandleCount, 1)
    assert.equal(before.neighbourStepReturnsCount, 1)
    assert.deepEqual(before.written, [])
    const repaired = verifyRegisterAddresses(dataset, { repair: true })
    assert.equal(repaired.holds, true, repaired.says)
    assert.equal(repaired.written.length, 7)
    assert.ok(existsSync(join(dataset, 'a', '1', 'index.ts')))
    assert.equal(verifyRegisterAddresses(dataset).holds, true)
  } finally {
    rmSync(dataset, { recursive: true, force: true })
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: one leaf seals its products and its neighbours reflect and compete online. */
void test('one leaf seals its products and its neighbours reflect and compete online', () => {
  const one = competeProgramNeighbours('a1b2c3d4')
  assert.equal(one.holds, true, one.says)
  assert.equal(one.law, 'hexbit + 2 gateway bits teleport any hexbit faster than light')
  assert.equal(one.theorem, 'textbook_hexbit_gateway_ftl')
  assert.equal(one.reflect.holds, true, one.reflect.says)
  assert.equal(one.reflect.pairs, 3)
  assert.ok(one.competitions > 0)
  assert.ok(one.games.every((game) => game.onlineUrl && game.holds))
  assert.ok(one.games.every((game) => game.tests.every((row) => row.solution.register && row.solution.gateway === 2 && row.solution.walked === false && row.solution.holds)))
  const sealed = sealProgramProducts('a1b2c3d4')
  assert.equal(sealed.holds, true, sealed.says)
  assert.equal(sealed.combinations, 8)
  assert.equal(sealed.neighbours, 6)
  const reflected = reflectProgramNeighbours('a1b2c3d4')
  assert.equal(reflected.holds, true, reflected.says)
  assert.equal(reflected.axes.every((axis) => axis.eachOther && axis.tested), true)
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
