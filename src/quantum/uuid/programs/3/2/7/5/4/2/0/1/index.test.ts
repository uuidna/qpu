// The kernel as a catalog (catalog.ts): products, witness variants, theorem entanglement variants and client MCP tools in Payload ecommerce shapes, each document a receipt.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  CATALOG_COLLECTIONS,
  CATALOG_RELATIONS,
  CATALOG_VARIANT_TYPES,
  SWARM_RBAC_ABILITIES,
  SWARM_TEAMWORK_ROLES,
  catalogDoc,
  catalogHostShadcnSites,
  catalogInteract,
  catalogMcpTools,
  catalogOrder,
  catalogProduct,
  catalogSeeds,
  catalogStrictShadcnWidgets,
  catalogSummary,
  catalogSwarmTeamwork,
  checkSwarmRbac,
  deriveTheoremTeamRoles,
  foldQuantumSingularity,
  isoUseCases,
  productSwarmAgent,
  recognisePayload,
  resolveTheoremTeamRole,
  runProductAuditSuites,
  seedCatalog,
  theoremTeamTopology,
  type CatalogDoc,
} from './index.ts'
import { SHADCN_DESIGN } from '../../../../../../../../3/3/f/b/b/6/0/1/index.ts'
import {
  SHADCN_ALL_STYLES,
  STRICT_DESIGN_TEMPLATES,
  UI_SDK_BASES,
  UI_SDK_FRAMEWORKS,
  UI_SDK_LOCALES,
  uiSdkSpaceSize,
} from '../../../../../../../../shadcn/create/index.ts'
import { CLAY_RELATIONS } from '../../../../../../../../1/f/2/7/c/5/1/c/index.ts'
import { EXAMPLES } from '../../../../../../../../9/d/4/f/e/4/4/2/index.ts'
import { call } from '../../../../../../../8/5/9/0/2/0/f/index.ts'
import { THEOREMS } from '../../../../../../../f/0/e/7/a/6/f/index.ts'
import { THOUSAND_WALK } from '../../../../../../../../6/6/3/7/3/f/6/6/index.ts'
import { evaluateKernel, kernelBindingFor, kernelStatement } from '../../../../../../../../2/4/6/5/f/6/3/f/index.ts'
import { canonicalText, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { ISO_CLAUSES, ISO_DIMENSIONS, ISO_USE_CASES, ISO_VOCABULARY } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'
import { TOOLBOXES } from '../../../../../../../8/5/9/0/2/0/f/index.ts'

const sealed = (d: CatalogDoc) => d.id === uuid(`${d.collection};${canonicalText(d.data)}`)

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every theorem is a product, every worked example from each of fourteen witnesses and every kernel entanglement is a variant usable as a client MCP tool. */
test('every theorem is a product, every worked example from each of fourteen witnesses and every kernel entanglement is a variant usable as a client MCP tool', () => {
  const s = catalogSummary(EXAMPLES)
  assert.deepEqual([s.products, s.witnesses, s.walked, s.collections.variantTypes, s.funding.price], [THEOREMS.length, 14, true, 5, 0])
  assert.deepEqual([...CATALOG_VARIANT_TYPES], ['example', 'witness', 'entanglement', 'duality', 'useCase'])
  assert.equal(s.claimed + s.unclaimed.products, s.products)
  assert.equal(s.discovered, `${Math.floor((s.claimed * 100) / s.products)}%`)
  assert.equal(s.unclaimed.modules.reduce((n, m) => n + m.products, 0), s.unclaimed.products)
  assert.equal(s.witnessVariants % s.witnesses, 0)
  assert.equal(s.dualityVariants, s.products * 2)
  assert.equal(s.useCaseVariants, ISO_USE_CASES.length)
  assert.equal(s.variants, s.witnessVariants + s.entanglements + s.dualityVariants + s.useCaseVariants)
  assert.equal(s.mcpTools, s.variants)
  assert.ok(s.entanglements > 0)
  assert.ok(s.entangledProducts > 0)
  for (const r of CLAY_RELATIONS) assert.equal(catalogProduct(EXAMPLES, r.name).discovered, true, r.name)
  for (const f of THOUSAND_WALK.formulas) assert.equal(catalogProduct(EXAMPLES, f.binding!).examples.some((e) => e.example === `clay-walk-${f.name.toLowerCase()}`), true, f.name)
  // the door answers the same count
  assert.deepEqual(call('imagine', { catalog: true }).result!.structuredContent.receipt, s.receipt)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every use case a standard defines is a variant of the product of its theorem, called through its door as a worked example or the verify door calls it. */
test('every use case a standard defines is a variant of the product of its theorem, called through its door as a worked example or the verify door calls it', () => {
  const cases = isoUseCases(EXAMPLES), doors = new Set(TOOLBOXES.flatMap((b) => b.tools.map((t) => t.name)))
  assert.equal(cases.length, ISO_USE_CASES.length)
  // every application ISO/IEC 4879:2024 defines (3.5 applications, 3.6 communication and sensing) is a use case of it
  const applications = ISO_CLAUSES.filter((c) => /^3\.[56]\./.test(c.clause)).map((c) => c.name)
  assert.deepEqual(cases.filter((u) => u.standard === ISO_VOCABULARY).map((u) => u.name), applications)
  for (const u of cases) {
    assert.ok((ISO_DIMENSIONS as readonly string[]).includes(u.standard), `${u.name}: ${u.standard} is in the register`)
    assert.ok(doors.has(u.door), `${u.name}: the door ${u.door} is a tool`)
    // the door is called as a worked example of the same theorem calls it, or as verify looks the theorem up
    const example = EXAMPLES.find((e) => e.tool === u.door && canonicalText(e.arguments) === canonicalText(u.arguments))
    assert.ok(example ? example.theorem === u.theorem : u.door === 'verify' && u.arguments.theorem === u.theorem, `${u.name}: ${u.door} ${canonicalText(u.arguments)} witnesses ${u.theorem}`)
    // a variant of the product of its theorem, its option the standard, its client tool the door
    const p = catalogProduct(EXAMPLES, u.theorem)
    const v = p.useCaseVariants.find((x) => x.id === u.variant)
    assert.ok(v, `${u.name}: a variant of ${u.theorem}`)
    assert.equal(sealed(v), true)
    assert.deepEqual([v.data.kind, v.data.product, v.data.standard, v.data.useCase, v.data.tool], ['useCase', p.product.id, u.standard, u.name, u.door])
    assert.deepEqual(v.data.mcpTool.call.params, { name: u.door, arguments: u.arguments })
    assert.equal(p.useCases.find((x) => x.variant.id === v.id)!.option.data.value, u.standard)
  }
  // the seeds a site creates carry every use case
  const seeded: string[] = []
  for (let page = 1; ; page++) { const got = catalogSeeds(EXAMPLES, 'variants', page, 5000); seeded.push(...got.docs.filter((d) => (d as { kind?: string }).kind === 'useCase').map((d) => d.id)); if (!got.hasNextPage) break }
  assert.deepEqual(seeded.sort(), cases.map((u) => u.variant).sort())
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every document is a receipt whose id is the address of its collection and content, and a document names only documents of the collections before its own. */
test('every document is a receipt whose id is the address of its collection and content, and a document names only documents of the collections before its own', () => {
  const p = catalogProduct(EXAMPLES, 'textbook_clay_register_width')
  const docs = [p.product, ...p.variantTypes, ...p.witnesses, ...p.examples.map((e) => e.option), ...p.entanglements.map((e) => e.option), ...p.dualities.map((d) => d.option), ...p.variants]
  assert.equal(docs.every(sealed), true)
  assert.equal(p.witnessVariants.length, p.examples.length * 14)
  assert.equal(p.dualityVariants.length, 2)
  assert.equal(p.variants.length, p.witnessVariants.length + p.entanglementVariants.length + p.dualityVariants.length)
  assert.equal(p.mcpTools.length, p.variants.length)
  assert.equal(new Set(p.variants.map((v) => v.id)).size, p.variants.length)
  const types = new Set(p.variantTypes.map((t) => t.id))
  const options = new Set([...p.witnesses, ...p.examples.map((e) => e.option), ...p.entanglements.map((e) => e.option), ...p.dualities.map((d) => d.option)].map((o) => o.id))
  assert.deepEqual(p.product.data.variantTypes, p.variantTypes.map((t) => t.id))
  assert.equal([...p.witnesses, ...p.examples.map((e) => e.option), ...p.entanglements.map((e) => e.option), ...p.dualities.map((d) => d.option)].every((o) => types.has(String(o.data.variantType))), true)
  assert.equal(p.witnessVariants.every((v) => v.data.product === p.product.id && v.data.options.length === 2 && v.data.options.every((o) => options.has(o)) && Boolean(v.data.mcpTool.name)), true)
  assert.equal(p.entanglementVariants.every((v) => v.data.product === p.product.id && v.data.options.length === 1 && v.data.options.every((o) => options.has(o)) && Boolean(v.data.targetProduct) && Boolean(v.data.mcpTool.name)), true)
  assert.deepEqual([...CATALOG_COLLECTIONS], ['variantTypes', 'variantOptions', 'products', 'variants'])
  // a changed document is another receipt
  assert.notEqual(catalogDoc('products', { ...p.product.data, title: 'another' }).id, p.product.id)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: theorems interact through the product catalog via kernel entanglement variants usable as client MCP tools. */
test('theorems interact through the product catalog via kernel entanglement variants usable as client MCP tools', () => {
  const source = 'Advantage.advantage_unbounded'
  const target = 'Advantage.two_pow_le_space'
  const p = catalogProduct(EXAMPLES, source)
  const ent = p.entanglements.find((e) => e.targetTheorem === target)
  assert.ok(ent, 'expected kernel entanglement Advantage.advantage_unbounded -> Advantage.two_pow_le_space')
  assert.equal(ent.direction, 'uses')
  assert.equal(ent.mcpTool.kind, 'entanglement')
  assert.equal(ent.mcpTool.call.method, 'tools/call')
  assert.equal(ent.mcpTool.call.params.name, 'imagine')
  assert.equal(ent.mcpTool.rest.path, '/api/computations')

  const interacted = catalogInteract(EXAMPLES, { source, target })
  assert.equal(interacted.phase, 'interact')
  assert.equal(interacted.entangled, true)
  assert.equal(interacted.direct, true)
  assert.equal(interacted.source.theorem, source)
  assert.equal(interacted.target.theorem, target)
  assert.ok(interacted.variants.length >= 2)
  assert.ok(interacted.mcpTools.length >= 2)
  // the MCP tool call on the entanglement variant replays the exact same interaction receipt over imagine
  const replayed = call(ent.mcpTool.call.params.name, ent.mcpTool.call.params.arguments)
  assert.equal(replayed.result!.structuredContent.receipt.uuid, interacted.receipt.uuid)

  // ordering an entanglement variant returns a free receipt and exposes all variant MCP tools
  const ordered = catalogOrder(EXAMPLES, { product: source, entanglement: target })
  assert.equal(ordered.price, 0)
  assert.equal(ordered.use.variant, ent.variant.id)
  assert.ok(ordered.use.mcpTools.some((t) => t.variantId === ent.variant.id))

  // catalogMcpTools packages variants for one product and paginated across the catalog
  const forProduct = catalogMcpTools(EXAMPLES, source)
  assert.equal(forProduct.totalDocs, p.mcpTools.length)
  assert.ok(forProduct.docs.some((t) => t.name === ent.mcpTool.name))
  const viaDoor = call('imagine', { catalog: { tools: source } })
  assert.equal(viaDoor.result!.structuredContent.totalDocs, p.mcpTools.length)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a collection is served a page at a time as a find answers, the pages together being the collection once. */
test('a collection is served a page at a time as a find answers, the pages together being the collection once', () => {
  const s = catalogSummary(EXAMPLES)
  for (const collection of CATALOG_COLLECTIONS) assert.equal(catalogSeeds(EXAMPLES, collection, 1, 1).totalDocs, s.collections[collection], collection)
  const options: string[] = []
  for (let page = 1; ; page++) {
    const got = catalogSeeds(EXAMPLES, 'variantOptions', page, 100)
    options.push(...got.docs.map((d) => d.id))
    assert.deepEqual([got.page, got.limit, got.hasPrevPage, got.prevPage], [page, 100, page > 1, page > 1 ? page - 1 : null])
    if (!got.hasNextPage) { assert.equal(got.nextPage, null); break }
  }
  assert.deepEqual([options.length, new Set(options).size], [s.collections.variantOptions, s.collections.variantOptions])
  // two pages of variants follow one another, and each variant names a product of the catalog
  const first = catalogSeeds(EXAMPLES, 'variants', 1, 20), second = catalogSeeds(EXAMPLES, 'variants', 2, 20), both = catalogSeeds(EXAMPLES, 'variants', 1, 40)
  assert.deepEqual([...first.docs, ...second.docs].map((d) => d.id), both.docs.map((d) => d.id))
  assert.deepEqual([first.docs.length, first.pagingCounter, second.pagingCounter, first.totalPages], [20, 1, 21, Math.ceil(s.variants / 20)])
  assert.throws(() => catalogSeeds(EXAMPLES, 'orders'))
  assert.throws(() => catalogSeeds(EXAMPLES, 'products', 0))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a variant ordered costs nothing, its order is one receipt, and the receipt opens every variation of the product; a variant the catalog does not hold is refused. */
test('a variant ordered costs nothing, its order is one receipt, and the receipt opens every variation of the product; a variant the catalog does not hold is refused', () => {
  const asked = { product: 'textbook_clay_register_width', example: 'clay-walk', witness: 'triangle-7' }
  const o = catalogOrder(EXAMPLES, asked), p = catalogProduct(EXAMPLES, asked.product)
  assert.deepEqual([o.price, o.funding.by, o.order.data.status, o.transaction.data.status, o.order.data.amount, o.transaction.data.amount], [0, 'public', 'completed', 'succeeded', 0, 0])
  assert.equal(sealed(o.order) && sealed(o.transaction), true)
  assert.deepEqual([o.receipt.uuid, o.order.data.transactions], [o.order.id, [o.transaction.id]])
  const variant = p.witnessVariants.find((v) => v.data.example === asked.example && v.data.witness === asked.witness)!
  assert.deepEqual(o.order.data.items, [{ product: p.product.id, variant: variant.id, quantity: 1 }])
  assert.deepEqual([o.use.variations, o.use.examples, o.use.witnesses, o.use.entanglements, o.use.address], [p.variants.length, p.examples.length, 14, p.entanglementVariants.length, variant.data.address])
  assert.deepEqual(o.use.calls.map((c) => c.example), p.examples.map((e) => e.example))
  assert.equal(o.use.calls.every((c) => c.witnesses.length === 14), true)
  // the same order is the same receipt, another witness another one
  assert.equal(catalogOrder(EXAMPLES, asked).order.id, o.order.id)
  assert.notEqual(catalogOrder(EXAMPLES, { ...asked, witness: 'square-1' }).order.id, o.order.id)
  assert.throws(() => catalogOrder(EXAMPLES, { ...asked, witness: 'square-7' }))
  assert.throws(() => catalogOrder(EXAMPLES, { ...asked, product: 'no_such_theorem' }))
  // no detail of a person is in an order
  assert.deepEqual(Object.keys(o.order.data).sort(), ['amount', 'items', 'status', 'transactions'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: where Payload is installed the catalog is created collection by collection, each receipt handed on as the id Payload gave; where it is not, it is recognised as absent and nothing is created. */
test('where Payload is installed the catalog is created collection by collection, each receipt handed on as the id Payload gave; where it is not, it is recognised as absent and nothing is created', async () => {
  // a stand-in for Payload's create: every document is given the next number as its id, as a database does
  const made: { collection: string; data: Record<string, unknown> }[] = []
  const sdk = { create: async (args: { collection: string; data: Record<string, unknown> }) => { made.push(args); return { id: made.length } } }
  const few = EXAMPLES.filter((e) => e.theorem === 'textbook_clay_register_width')
  const s = catalogSummary(few), seeded = await seedCatalog(sdk, few, 100)
  assert.deepEqual(seeded.created, s.collections)
  assert.equal(seeded.receipts, made.length)
  assert.deepEqual([...new Set(made.map((m) => m.collection))], [...CATALOG_COLLECTIONS])
  // no receipt is left where a relation stands: each names the number Payload gave, of a document created before it
  const at = (collection: string) => made.flatMap((m, i) => (m.collection === collection ? [i + 1] : []))
  const types = new Set(at('variantTypes')), options = new Set(at('variantOptions')), products = new Set(at('products'))
  assert.equal(made.filter((m) => m.collection === 'variantOptions').every((m) => types.has(m.data.variantType as number)), true)
  assert.equal(made.filter((m) => m.collection === 'products').every((m) => (m.data.variantTypes as number[]).every((id) => types.has(id))), true)
  assert.equal(
    made.filter((m) => m.collection === 'variants').every((m) =>
      products.has(m.data.product as number) &&
      (m.data.options as number[]).length >= 1 &&
      (m.data.options as number[]).every((id) => options.has(id)) &&
      (m.data.targetProduct === undefined || products.has(m.data.targetProduct as number)),
    ),
    true,
  )
  assert.deepEqual(Object.keys(CATALOG_RELATIONS), [...CATALOG_COLLECTIONS])
  // Payload 4.0.0-beta.14 SDK is installed in this tree: recognisePayload resolves the live PayloadSDK constructor
  const recognised = await recognisePayload()
  assert.equal(recognised.installed, true)
  assert.equal(typeof recognised.sdk, 'function')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a theorem of the kernel stated over the naturals is evaluated from the statement Lean printed, at values that meet its premises, none the kernel holds evaluates false, and each one bound has its example. */
test('a theorem of the kernel stated over the naturals is evaluated from the statement Lean printed, at values that meet its premises, none the kernel holds evaluates false, and each one bound has its example', () => {
  assert.deepEqual(kernelStatement('∀ c < 6 * 7, c % (6 * 7) = c'), { variables: ['c'], premises: ['v0 < 6 * 7'], conclusion: 'v0 % (6 * 7) = v0' })
  assert.deepEqual(kernelStatement('∀ (g₁ Δ : ℕ), g₁ ≤ Δ → Δ - g₁ + g₁ = Δ'), { variables: ['g₁', 'Δ'], premises: ['v0 ≤ v1'], conclusion: 'v1 - v0 + v0 = v1' })
  assert.equal(kernelStatement('∀ (s : Finset ℕ), s.card = s.card'), null)
  const closed = evaluateKernel('Qpu.Harmonic.merkaba_frames_agree')
  assert.deepEqual([closed.evaluable, 'premises' in closed && closed.premises, 'holds' in closed && closed.holds], [true, true, true])
  // a premise that fails holds the theorem vacuously; the binding found meets it
  const outside = evaluateKernel('Qpu.Harmonic.merkaba_cells_covered', { c: 50 }), found = kernelBindingFor('Qpu.Harmonic.merkaba_cells_covered')!
  assert.deepEqual(['premises' in outside && outside.premises, 'holds' in outside && outside.holds], [false, true])
  const inside = evaluateKernel('Qpu.Harmonic.merkaba_cells_covered', found)
  assert.deepEqual(['premises' in inside && inside.premises, 'holds' in inside && inside.holds], [true, true])
  // the clay register's own port agrees with the kernel wherever a premise holds, at every small value of up to two naturals
  let checked = 0
  for (const t of THEOREMS) {
    const s = kernelStatement(t.statement)
    if (!s || s.variables.length > 2) continue
    for (const c of s.variables.reduce<number[][]>((acc) => acc.flatMap((x) => [0, 1, 2, 3, 7].map((n) => [...x, n])), [[]])) {
      const values: Record<string, number> = Object.fromEntries(s.variables.map((v, i) => [v, c[i]!]))
      const r = evaluateKernel(t.key, values)
      if (r.evaluable && 'premises' in r && r.premises === true) { assert.equal(r.holds, true, `${t.key} at ${JSON.stringify(values)}`); checked += 1 }
    }
  }
  assert.ok(checked > 1000, `${checked} evaluations compared with the kernel`)
  // each theorem the evaluator binds has a variant in the catalog, and the door computes it
  const unbound = THEOREMS.filter((t) => kernelBindingFor(t.key) && !catalogProduct(EXAMPLES, t.key).discovered).map((t) => t.key)
  assert.deepEqual(unbound, [])
  const door = call('textbook', { evaluate: { theorem: 'mint_eq_two_pow', values: { k: 10 } } }).result!.structuredContent
  assert.deepEqual([door.holds, door.conclusion.parts[0].left, door.conclusion.parts[0].right], [true, '1024', '1024'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: theorem-backed /teamwork and /swarm roles derive directly from THEOREMS modules, deps, and catalogProduct while preserving SWARM_TEAMWORK_ROLES compatibility. */
test('theorem-backed /teamwork and /swarm roles derive directly from THEOREMS modules, deps, and catalogProduct while preserving SWARM_TEAMWORK_ROLES compatibility', () => {
  assert.deepEqual([...SWARM_TEAMWORK_ROLES], [
    'swarm-coordinator',
    'swarm-worker',
    'swarm-verifier',
    'swarm-monitor',
    'product-owner',
    'guest-reader',
  ])
  assert.ok(SWARM_RBAC_ABILITIES.length >= 10)

  const roles = deriveTheoremTeamRoles()
  const distinctModules = new Set(THEOREMS.map((t) => t.module))
  assert.equal(roles.length, distinctModules.size)
  assert.equal(roles.reduce((sum, r) => sum + r.skills.length, 0), THEOREMS.length)

  // Every skill binds its real THEOREMS entry and catalogProduct id
  const advantageRole = resolveTheoremTeamRole('Qpu.General.Advantage')
  assert.ok(advantageRole)
  assert.equal(resolveTheoremTeamRole(advantageRole.roleId)?.module, 'Qpu.General.Advantage')
  const advSkill = advantageRole.skills.find((s) => s.theoremKey === 'Advantage.advantage_unbounded')
  assert.ok(advSkill)
  assert.equal(advSkill.productId, catalogProduct(EXAMPLES, 'Advantage.advantage_unbounded').product.id)
  assert.deepEqual(advSkill.deps, ['Advantage.two_pow_le_space'])
  assert.ok(advSkill.mcpTools.includes('lean') && advSkill.mcpTools.includes('verify') && advSkill.mcpTools.includes('imagine'))

  // Cross-module theorem deps propagate into dependencyRoles and allowedModules
  const withCrossDep = THEOREMS.find((t) => t.deps.some((d) => {
    const dep = THEOREMS.find((x) => x.key === d)
    return dep && dep.module !== t.module
  }))
  assert.ok(withCrossDep)
  const crossRole = resolveTheoremTeamRole(withCrossDep.module)!
  const depTarget = THEOREMS.find((x) => x.key === withCrossDep.deps.find((d) => {
    const dep = THEOREMS.find((y) => y.key === d)
    return dep && dep.module !== withCrossDep.module
  })!)!
  assert.ok(crossRole.allowedModules.includes(depTarget.module))
  assert.ok(crossRole.allowedProducts.includes(catalogProduct(EXAMPLES, depTarget.key).product.id))
  assert.ok(crossRole.dependencyRoles.includes(resolveTheoremTeamRole(depTarget.module)!.roleId))

  const topology = theoremTeamTopology()
  assert.equal(topology.rolesCount, roles.length)
  assert.equal(topology.theoremsCount, THEOREMS.length)
  assert.equal(topology.edgesCount, roles.reduce((acc, r) => acc + r.dependencyRoles.length, 0))

  const agent = productSwarmAgent({
    id: advSkill.productId,
    theorem: 'Advantage.advantage_unbounded',
    module: 'Qpu.General.Advantage',
  })
  assert.equal(agent.teamRole, advantageRole.roleId)
  assert.ok(agent.allowedModules.includes('Qpu.General.Advantage'))
  assert.ok(agent.allowedProducts.includes(advSkill.productId))
  assert.ok(agent.skills.some((s) => s.theoremKey === 'Advantage.two_pow_le_space'))
  assert.equal(agent.holds, true)

  const sw = catalogSwarmTeamwork({ page: 1, limit: 5 })
  assert.deepEqual([...sw.roles], [...SWARM_TEAMWORK_ROLES])
  assert.equal(sw.theoremRolesCount, roles.length)
  assert.equal(sw.teamTopology.rolesCount, roles.length)
  assert.equal(sw.rbacMatrix.coordinatorSpawn, true)
  assert.equal(sw.rbacMatrix.workerExecute, true)
  assert.equal(sw.rbacMatrix.verifierAttest, true)
  assert.equal(sw.rbacMatrix.guestSpawnDenied, true)
  assert.equal(sw.rbacMatrix.guestKillDenied, true)
  assert.equal(sw.rbacMatrix.theoremScopeDenied, true)
  assert.equal(sw.holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: checkSwarmRbac enforces ability rules and theorem/module/product closure, rejecting out-of-closure targets with role-theorem-scope-denied. */
test('checkSwarmRbac enforces ability rules and theorem/module/product closure, rejecting out-of-closure targets with role-theorem-scope-denied', () => {
  // Backward compatibility with static SWARM_TEAMWORK_ROLES
  assert.equal(checkSwarmRbac([{ name: 'swarm-coordinator' }], 'products', 'spawn').allowed, true)
  assert.equal(checkSwarmRbac([{ name: 'swarm-worker' }], 'products', 'execute').allowed, true)
  assert.equal(checkSwarmRbac([{ name: 'swarm-worker' }], 'products', 'kill').allowed, false)
  assert.equal(checkSwarmRbac([{ name: 'swarm-verifier' }], 'products', 'attest').allowed, true)
  assert.equal(checkSwarmRbac([{ name: 'guest-reader' }], 'products', 'read').allowed, true)
  const deniedGuest = checkSwarmRbac([{ name: 'guest-reader' }], 'products', 'spawn')
  assert.equal(deniedGuest.allowed, false)
  assert.equal(deniedGuest.reason, 'role-ability-denied')

  // $user product-owner Where constraint
  assert.equal(
    checkSwarmRbac([{ name: 'product-owner' }], 'products', 'approve', { productId: 'prod-1' }, { id: 'prod-1' }).allowed,
    true,
  )
  assert.equal(
    checkSwarmRbac([{ name: 'product-owner' }], 'products', 'approve', { productId: 'prod-2' }, { id: 'prod-1' }).allowed,
    false,
  )

  // Theorem-role scope enforcement
  const roles = deriveTheoremTeamRoles()
  const roleA = roles[0]!
  const roleB = roles.find((r) => !roleA.allowedModules.includes(r.module) && !roleA.allowedProducts.includes(r.skills[0]!.productId))!
  assert.ok(roleA && roleB)

  const inClosure = checkSwarmRbac(
    [{ name: roleA.roleId }],
    'products',
    'execute',
    {
      id: roleA.skills[0]!.productId,
      productId: roleA.skills[0]!.productId,
      theorem: roleA.skills[0]!.theoremKey,
      module: roleA.module,
    },
  )
  assert.equal(inClosure.allowed, true)
  assert.equal(inClosure.reason, 'allowed')
  assert.equal(inClosure.sealed, true)

  const outOfModule = checkSwarmRbac(
    [{ name: roleA.roleId }],
    'products',
    'execute',
    {
      id: roleB.skills[0]!.productId,
      productId: roleB.skills[0]!.productId,
      theorem: roleB.skills[0]!.theoremKey,
      module: roleB.module,
    },
  )
  assert.equal(outOfModule.allowed, false)
  assert.equal(outOfModule.reason, 'role-theorem-scope-denied')

  // Explicit theoremKey scopes swarm-worker to that theorem + its deps closure
  const scopedWorkerDenied = checkSwarmRbac(
    [{ name: 'swarm-worker', theoremKey: 'Advantage.advantage_unbounded' }],
    'products',
    'execute',
    { productId: roleB.skills[0]!.productId, module: roleB.module },
  )
  assert.equal(scopedWorkerDenied.allowed, false)
  assert.equal(scopedWorkerDenied.reason, 'role-theorem-scope-denied')

  const depProductId = catalogProduct(EXAMPLES, 'Advantage.two_pow_le_space').product.id
  const scopedWorkerDepAllowed = checkSwarmRbac(
    [{ name: 'swarm-worker', theoremKey: 'Advantage.advantage_unbounded' }],
    'products',
    'execute',
    { productId: depProductId, theorem: 'Advantage.two_pow_le_space', module: 'Qpu.General.Advantage' },
  )
  assert.equal(scopedWorkerDepAllowed.allowed, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: checkSwarmRbac denies empty doc, unknown theorem, and out-of-scope steps, resolves 2-hop transitive deps closure, and productSwarmAgent accepts non-UUID product ids without throwing RangeError. */
test('checkSwarmRbac denies empty doc, unknown theorem, and out-of-scope steps, resolves 2-hop transitive deps closure, and productSwarmAgent accepts non-UUID product ids without throwing RangeError', () => {
  const emptyDocDenied = checkSwarmRbac([{ name: 'swarm-worker', theoremKey: 'Advantage.advantage_unbounded' }], 'products', 'execute', {})
  assert.equal(emptyDocDenied.allowed, false)
  assert.equal(emptyDocDenied.reason, 'role-theorem-scope-denied')

  const unknownThmDenied = checkSwarmRbac(
    [{ name: 'swarm-worker', theoremKey: 'Advantage.advantage_unbounded' }],
    'products',
    'execute',
    { theorem: ['Nonexistent', 'fake_theorem'].join('.') },
  )
  assert.equal(unknownThmDenied.allowed, false)
  assert.equal(unknownThmDenied.reason, 'role-theorem-scope-denied')

  const stepsDenied = checkSwarmRbac(
    [{ name: 'swarm-worker', theoremKey: 'Advantage.advantage_unbounded' }],
    'steps',
    'execute',
    { productId: 'foreign-step-prod', module: 'Qpu.Verify.Uuid' },
  )
  assert.equal(stepsDenied.allowed, false)
  assert.equal(stepsDenied.reason, 'role-theorem-scope-denied')

  // 2-hop transitive deps closure: all_complete -> around -> mintOf_succ
  const mintThm = THEOREMS.find((t) => t.key === 'mintOf_succ')!
  const mintProd = catalogProduct(EXAMPLES, 'mintOf_succ').product
  const twoHop = checkSwarmRbac(
    [{ name: 'swarm-worker', theoremKey: 'all_complete' }],
    'products',
    'execute',
    { id: mintProd.id, productId: mintProd.id, theorem: 'mintOf_succ', module: mintThm.module },
  )
  assert.equal(twoHop.allowed, true)
  assert.ok(twoHop.allowedProducts.includes(mintProd.id))

  // Non-UUID product id must not throw RangeError in productSwarmAgent
  const agent = productSwarmAgent({
    id: 'non-uuid-product-id',
    theorem: 'Advantage.advantage_unbounded',
    module: 'Qpu.General.Advantage',
  })
  assert.ok(agent.agentId)
  assert.equal(agent.holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M3 catalogStrictShadcnWidgets, catalogHostShadcnSites, foldQuantumSingularity, and runProductAuditSuites strict-shadcn enforce ui-sdk combinatorics across 4 bases, 8 styles, 5 frameworks, 6 templates, and zero manual overrides. */
test('M3 catalogStrictShadcnWidgets, catalogHostShadcnSites, foldQuantumSingularity, and runProductAuditSuites strict-shadcn enforce ui-sdk combinatorics across 4 bases, 8 styles, 5 frameworks, 6 templates, and zero manual overrides', () => {
  const expectedSpace = uiSdkSpaceSize(SHADCN_DESIGN).toString()

  const widgets = catalogStrictShadcnWidgets()
  assert.equal(widgets.phase, 'strict-shadcn-widgets')
  assert.equal(widgets.strict, true)
  assert.equal(widgets.unused.length, 0)
  assert.equal(widgets.zeroManualOverrides, true)
  assert.equal(widgets.accessibilityClean, true)
  assert.equal(widgets.uiSdkSpaceSize, expectedSpace)
  assert.equal(widgets.combinatorics.bases, UI_SDK_BASES.length)
  assert.equal(widgets.combinatorics.styles, SHADCN_ALL_STYLES.length)
  assert.equal(widgets.combinatorics.frameworks, UI_SDK_FRAMEWORKS.length)
  assert.equal(widgets.combinatorics.templates, STRICT_DESIGN_TEMPLATES.length)
  assert.equal(widgets.combinatorics.locales, UI_SDK_LOCALES.length)
  assert.equal(widgets.combinatorics.allClean, true)
  assert.equal(widgets.combinatorics.overrideRefused, true)
  assert.equal(widgets.combinatorics.hostVarsRefused, true)
  assert.equal(widgets.combinatorics.holds, true)
  assert.equal(widgets.holds, true)

  const hosts = catalogHostShadcnSites()
  assert.equal(hosts.phase, 'host-shadcn-sites')
  if (hosts.phase !== 'host-shadcn-sites') throw new Error('expected host-shadcn-sites')
  assert.equal(hosts.count, 8)
  assert.equal(hosts.uiSdkSpaceSize, expectedSpace)
  assert.equal(hosts.zeroManualOverridesClean, true)
  assert.equal(hosts.holds, true)

  const hostRefused = catalogHostShadcnSites({
    site: 'antigravity',
    overrides: { style: 'nova' },
    hostVars: { '--color-background-primary': '#0b0f19' },
  })
  assert.equal(hostRefused.phase, 'host-shadcn-create')
  if (hostRefused.phase !== 'host-shadcn-create') throw new Error('expected host-shadcn-create')
  assert.equal(hostRefused.refused, true)
  assert.equal(hostRefused.holds, false)
  assert.ok(hostRefused.violations.includes('manual-override-refused'))

  const singularity = foldQuantumSingularity()
  assert.equal(singularity.phase, 'quantum-singularity')
  assert.equal(singularity.strictShadcnWidgetsClean, true)
  assert.equal(singularity.uiSdkSpaceSize, expectedSpace)
  assert.equal(singularity.holds, true)

  const auditSuite = runProductAuditSuites({ suite: 'strict-shadcn' })
  assert.equal(auditSuite.holds, true)
  assert.equal(auditSuite.passedCount, 1)
  assert.equal(auditSuite.failedCount, 0)
  assert.equal(auditSuite.results[0]!.suite, 'strict-shadcn')
  assert.equal(auditSuite.results[0]!.passed, true)
  assert.equal(auditSuite.results[0]!.holds, true)
  assert.ok(auditSuite.results[0]!.evidence.includes(`space=${expectedSpace}`))
})
