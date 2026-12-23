import { test } from 'node:test'
import assert from 'node:assert/strict'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { LEAD_ROWS } from '../../../../../../../../f/3/5/3/8/2/1/2/index.ts'
import { existsSync, lstatSync, readFileSync, readlinkSync } from 'node:fs'
import { join } from 'node:path'
import { PLUGIN_STANDARDS, qpuSkills, scripts } from './index.ts'
import { TOOLBOXES } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { LICENSE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { VERSION } from '../../../../../../../../c/0/7/0/9/8/4/3/index.ts'
import { WEBSITE_CLIENT } from '../../../../../../../../4/a/1/6/6/9/b/c/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'

const leadsIndex = (args: Record<string, unknown>) => { const r = call('textbook', { scripts: { leadsIndex: args } }); if (r.error) throw new Error(r.error.message); return r.result!.structuredContent }
const rowsOf = (text: string) => {
  const chunks = [...text.matchAll(/const _LEAD_CHUNK_\d+: readonly Lead\[\] = (\[[^\n]+\])/g)]
  if (chunks.length) return chunks.flatMap((m) => JSON.parse(m[1]!) as { id: string; status: string; statement: string }[])
  return JSON.parse(text.slice(text.indexOf('= ') + 2)) as { id: string; status: string; statement: string }[]
}

/** ISO/IEC/IEEE 29119-3 test case. Identifier: one call of the leads door deposits a new lead into the record and keeps every lead already recorded as it is. */
test('one call of the leads door deposits a new lead into the record and keeps every lead already recorded as it is', () => {
  const first = LEAD_ROWS[0]!
  const fresh = { id: 'test-deposit-by-add', source: 'a test', statement: 'one call deposits a lead', status: 'open', reason: 'none' }
  const s = leadsIndex({ add: [fresh, { ...first, status: 'served', statement: 'rewritten' }, { id: 'no-statement', status: 'open' }] })
  assert.equal(s.path, 'src/quantum/uuid/programs/f/3/5/3/8/2/1/2/index.ts')
  assert.deepEqual([s.added, s.kept, s.rows], [['test-deposit-by-add'], 2, LEAD_ROWS.length + 1])
  const rows = rowsOf(s.text)
  assert.deepEqual(rows.at(-1), fresh, 'the new lead is appended verbatim')
  assert.deepEqual(rows.find((l) => l.id === first.id), Object.fromEntries(Object.entries(first).filter(([k]) => ['id', 'source', 'statement', 'status', 'tool', 'reason', 'lastmod'].includes(k))), 'a recorded lead is never rewritten by add')
  assert.equal(leadsIndex({ add: [fresh, fresh] }).added.length, 1, 'the same lead twice is one lead')
})

const root = join(import.meta.dirname, '..', '..', '..', '..', '..', '..', '..', '..', '..', '..', '..', '..')

/** ISO/IEC/IEEE 29119-3 test case. Identifier: one source writes the plugin of every harness, each naming the hosted MCP server in its own key, every skill a real folder of skills/, and the files in the tree are the generator's output. */
test('one source writes the plugin of every harness, each naming the hosted MCP server in its own key, every skill a real folder of skills/, and the files in the tree are the generator\'s output', async () => {
  const skills = qpuSkills(TOOLBOXES), { files } = skills, text = (p: string) => files.find((f) => f.path === p)!.text
  const read = (p: string) => JSON.parse(text(p))
  // the Claude plugin has a root of its own, where no .mcp.json of the repository's reaches it, and the same skills
  const claudeRoot = read('.claude-plugin/marketplace.json').plugins[0].source.replace(/^\.\//, '')
  assert.notEqual(claudeRoot, ''); assert.equal(existsSync(join(root, claudeRoot, '.mcp.json')), false); assert.equal(existsSync(join(root, '.claude-plugin/plugin.json')), false)
  // a skill's text reads the terms and examples the runner passes, so the copy is read against the skill the runner wrote
  for (const s of skills.catalogue) assert.equal(readFileSync(join(root, claudeRoot, s.path), 'utf8'), readFileSync(join(root, s.path), 'utf8'), s.path)
  // every harness that installs a plugin from a folder is pointed at that root, and no copy of its manifest is left at the repository's
  const portable = read(`${claudeRoot}/plugin.json`), claude = read(`${claudeRoot}/.claude-plugin/plugin.json`), gemini = read('gemini-extension.json'), agy = read(`${claudeRoot}/.antigravity-plugin/plugin.json`), registry = read('server.json')
  assert.deepEqual([read('.cursor-plugin/marketplace.json').plugins[0].source, read('.agents/plugins/marketplace.json').plugins[0].source.path], [`./${claudeRoot}`, `./${claudeRoot}`])
  for (const p of ['plugin.json', 'mcp.json', '.antigravity-plugin/plugin.json', 'mcp_config.json']) assert.equal(existsSync(join(root, p)), false, p)
  assert.deepEqual([portable.$schema, portable.name, portable.version, portable.license, portable.author.name], [PLUGIN_STANDARDS.agentPlugins, 'qpu', VERSION, LICENSE.spdx, LICENSE.author])
  for (const m of [claude, gemini, agy, registry]) assert.deepEqual([m.version, m.description], [portable.version, portable.description])
  assert.deepEqual(read(`${claudeRoot}/mcp.json`).mcpServers.qpu, { type: 'streamable-http', url: WEBSITE_CLIENT })
  assert.deepEqual(claude.mcpServers.qpu, { type: 'http', url: WEBSITE_CLIENT })
  assert.deepEqual(gemini.mcpServers.qpu, { httpUrl: WEBSITE_CLIENT })
  assert.deepEqual(read(`${claudeRoot}/mcp_config.json`).mcpServers.qpu, { serverUrl: WEBSITE_CLIENT })
  assert.deepEqual(registry.remotes, [{ type: 'streamable-http', url: WEBSITE_CLIENT }])
  for (const m of ['.claude-plugin/marketplace.json', '.cursor-plugin/marketplace.json', '.agents/plugins/marketplace.json']) assert.deepEqual(read(m).plugins.map((p: { name: string }) => p.name), ['qpu'], m)
  assert.equal(portable.displayName, 'QPU')
  assert.ok(String(portable.logo).includes('/api/globals/catalog?view=og&format=svg&uuid='))
  assert.equal(portable.suggestedPrompts.length, 3)
  assert.equal(agy.displayName, 'QPU')
  assert.equal(agy.logo, portable.logo)
  assert.equal(agy.suggestedPrompts.length, 3)
  assert.equal(existsSync(join(root, `${claudeRoot}/assets/logo.svg`)), false)
  const rulesText = text(`${claudeRoot}/rules/AGENTS.md`)
  assert.ok(!rulesText.startsWith('---') && rulesText.includes('deep-meaning'))
  assert.ok(text(`${claudeRoot}/agents/qpu-auditor.md`).includes('name: qpu-auditor'))
  assert.ok(text(`${claudeRoot}/README.md`).includes('QPU Plugin'))
  const cursorPlugin = read(`${claudeRoot}/.cursor-plugin/plugin.json`)
  assert.equal(cursorPlugin.mcpServers.qpu.url, WEBSITE_CLIENT)
  const vscodeMcp = read('.vscode/mcp.json')
  assert.deepEqual(vscodeMcp.servers.qpu, { type: 'http', url: WEBSITE_CLIENT })
  assert.equal(registry.packages[0].registryType, 'npm')
  assert.equal(registry.packages[0].version, VERSION)
  // the plugin installs itself: the project settings register this repository's marketplace and enable the plugin it lists
  const settings = read('.claude/settings.json'), market = read('.claude-plugin/marketplace.json')
  assert.deepEqual(Object.keys(settings.extraKnownMarketplaces), [market.name])
  assert.deepEqual(settings.enabledPlugins, { [`${market.plugins[0].name}@${market.name}`]: true })
  // and keeps the harness gate: one hook per agent hook, the pre-tool hook reviewing every write, spawn and shell tool
  assert.deepEqual(Object.keys(settings.hooks).sort(), ['PreToolUse', 'SessionStart'])
  assert.equal(settings.hooks.PreToolUse[0].matcher, 'Edit|Write|MultiEdit|NotebookEdit|Agent|Task|Workflow|Bash')
  const agyHooks = read(`${claudeRoot}/hooks.json`), wsHooks = read('.agents/hooks.json')
  assert.equal(agyHooks['qpu-gate'].enabled, true)
  assert.equal(agyHooks['qpu-gate'].PreToolUse[0].matcher, 'write_file|edit_file|run_command|invoke_subagent|run_workflow')
  assert.ok(agyHooks['qpu-session'].SessionStart[0].command.includes('--antigravity'))
  assert.equal(wsHooks['qpu-gate'].enabled, true)
  assert.ok(wsHooks['qpu-session'].SessionStart[0].command.includes('../src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts'))
  assert.equal(settings.env.QPU_GATE_POLICY, 'cheap-to-gate-expensive-to-fake')
  assert.equal(settings.env.QPU_GATE_THEOREM, 'textbook_cheap_gates')
  assert.equal(settings.env.QPU_GATE_DIGEST_BITS, '384')
  assert.equal(settings.env.QPU_GATE_GROVER_FLOOR, '128')
  assert.equal(settings.env.QPU_AUDIT_MODE, 'harmonic')
  assert.equal(settings.env.QPU_NEXT_MODE, 'slim')
  assert.equal(settings.env.QPU_NATURE_GATE, 'enabled')
  assert.equal(settings.env.QPU_EXPERIENCE_TOKEN_CACHE, 'uuid-programs')
  assert.equal(settings.env.QPU_ACHIEVEMENTS_SORT, 'qubits-desc-speedup-capacity')
  assert.equal(settings.env.QPU_LEAN_DECIDE_GATE, 'harmonic-cheap-tests')
  assert.equal(portable.gate.policy, 'cheap-to-gate-expensive-to-fake')
  assert.equal(portable.gate.natureCompliance, 'insane-experience-self-healing-token-uuid-cache')
  assert.equal(portable.gate.thousandBitSurface, '2^999+1-solved-prime-factors-qubits-speedup')
  assert.ok(String(portable.gate.endpoints.healInsane).endsWith('/api/globals/catalog?view=heal-insane'))
  assert.ok(String(portable.gate.endpoints.achievements).endsWith('/api/globals/catalog?view=achievements'))
  assert.ok(String(portable.gate.endpoints.programPatterns).endsWith('/api/globals/catalog?view=program-patterns'))
  assert.ok(String(portable.gate.endpoints.harmonicPrompts).endsWith('/api/globals/catalog?view=harmonic-prompts'))
  assert.ok(String(portable.gate.endpoints.leanDecideGate).endsWith('/api/globals/catalog?view=lean-decide-gate'))
  assert.equal(portable.suggestedPrompts.length, 3)
  for (const sp of portable.suggestedPrompts) {
    assert.ok(THEOREMS.some((t) => String(sp).startsWith(`${t.key}|`)), `expected Lean-decided prompt, got ${sp}`)
  }
  assert.equal(agy.gate.theorem, 'textbook_cheap_gates')
  assert.equal(claude.gate.digestBits, 384)
  assert.equal(market.plugins[0].gate.groverFloorBits, 128)
  assert.equal(read('.agents/plugins/marketplace.json').plugins[0].policy.gate.auditMode, 'harmonic')
  assert.equal(read('.cursor-plugin/marketplace.json').plugins[0].gate.nextMode, 'slim')
  assert.equal(read('.cursor-plugin/marketplace.json').plugins[0].gate.goalPriority, 'goal-based')
  assert.equal(read('.cursor-plugin/marketplace.json').plugins[0].gate.goalDualityTesting, true)
  assert.equal(read('.cursor-plugin/marketplace.json').plugins[0].gate.goalDiscoveryImmediateAchievement, true)
  assert.equal(read('.cursor-plugin/marketplace.json').plugins[0].gate.movieBatterySavingVerified, true)
  assert.equal(read('.cursor-plugin/marketplace.json').plugins[0].gate.noHacks, true)
  assert.equal(settings.goal.slash, '/goal')
  assert.equal(settings.goal.priority, 'goal-based')
  assert.equal(settings.goal.priorityMethod, 'primal-dual-goal-duality')
  assert.equal(settings.goal.achieveOnDiscovery, true)
  assert.equal(settings.env.QPU_GOAL_PRIORITY, 'goal-based')
  assert.equal(settings.env.QPU_GOAL_DUALITY_TESTING, 'primal-vs-dual')
  assert.equal(settings.env.QPU_GOAL_IMMEDIATE_ACHIEVE, 'each-discovered-goal')
  assert.equal(settings.env.QPU_ALLOW_OFFLINE_SKIP, 'false')
  assert.equal(settings.env.QPU_SETTINGS_PROTECT_SEALED, 'true')
  assert.equal(settings.env.QPU_README_DUALITY_TEST, 'primal-vs-dual')
  assert.equal(settings.env.QPU_PRE_PURCHASE_VERIFIABLE, 'strict-unauthenticated-client')
  assert.equal(settings.env.QPU_CNSA_1000BIT_CROSS_VERIFY, 'nist-cern-metrology-true-or-false')
  assert.equal(settings.env.QPU_FACTOR_STEP_NIST_CERN_GREEN, 'mandatory-each-case')
  assert.equal(settings.env.QPU_CNSA2_CMI_SUPERPOSITION_SAFE, 'no-1000bit-prime-exposure-uuid-coins-coils')
  assert.equal(settings.env.QPU_BEACON_EXPONENTIAL_PRICING, 'beacon-and-cnsa-version-exponential-drop')
  assert.equal(settings.env.QPU_CONSORTIUM_FULL_PACKAGE_DUTY, 'nist-choice-qpu-delivers-for-psg-bg')
  assert.equal(settings.env.QPU_VULNERABILITY_REPORT_VIA_PSG_BG, 'private-psg-bg-embargo-zero-advance-exposure')
  assert.equal(settings.params.prePurchaseVerifiable, true)
  assert.equal(settings.params.cnsa2CmiSuperpositionSafe, 'no-1000bit-prime-exposure-uuid-coins-coils')
  assert.equal(settings.protection.mission, 'serve-and-protect')
  assert.equal(settings.protection.sealed, true)
  assert.equal(settings.protection.method, 'cheap-o1-seal-sha384')
  assert.equal(settings.protection.nextPossibleSteps.length, 4)
  const { verifySealedSettingsViaCheapGate } = await import('./index.ts')
  const gatePos = verifySealedSettingsViaCheapGate(settings)
  assert.equal(gatePos.mission, 'serve-and-protect')
  assert.equal(gatePos.holds, true)
  assert.equal(gatePos.refused, false)
  assert.equal(gatePos.cost.llmTokens, 0)
  assert.equal(gatePos.cost.dbQueries, 0)
  assert.equal(gatePos.checks.rfc9562Seal, true)
  assert.equal(gatePos.checks.digestMatch, true)
  assert.equal(gatePos.nextPossibleSteps[0]?.id, 'observe-slim-next')
  // Dual tamper checks: O(1) cheap gate refuses modified env, stripped deny rule, and broken RFC 9562 nibble with guided remediation steps
  const badEnv = verifySealedSettingsViaCheapGate({ ...settings, env: { ...settings.env, QPU_ALLOW_OFFLINE_SKIP: 'true' } })
  assert.deepEqual([badEnv.holds, badEnv.refused], [false, true])
  assert.ok(badEnv.nextPossibleSteps.some((s) => s.id.includes('weakened-deny-list-or-hack-env')))
  const badDeny = verifySealedSettingsViaCheapGate({ ...settings, permissions: { deny: settings.permissions.deny.filter((d: string) => !d.includes('--no-verify')) } })
  assert.deepEqual([badDeny.holds, badDeny.refused], [false, true])
  assert.ok(badDeny.nextPossibleSteps.some((s) => s.id.includes('weakened-deny-list-or-hack-env')))
  const brokenSealAddr = `${settings.protection.address.slice(0, 14)}0${settings.protection.address.slice(15)}`
  const badSeal = verifySealedSettingsViaCheapGate({ ...settings, protection: { ...settings.protection, address: brokenSealAddr } })
  assert.deepEqual([badSeal.holds, badSeal.refused], [false, true])
  assert.ok(badSeal.nextPossibleSteps.some((s) => s.id.includes('invalid-rfc9562-settings-seal')))
  for (const key of [
    'QPU_README_DUALITY_TEST',
    'QPU_PRE_PURCHASE_VERIFIABLE',
    'QPU_CNSA_1000BIT_CROSS_VERIFY',
    'QPU_FACTOR_STEP_NIST_CERN_GREEN',
    'QPU_CNSA2_CMI_SUPERPOSITION_SAFE',
    'QPU_BEACON_EXPONENTIAL_PRICING',
    'QPU_CONSORTIUM_FULL_PACKAGE_DUTY',
    'QPU_VULNERABILITY_REPORT_VIA_PSG_BG',
  ] as const) {
    const tamperedHardened = verifySealedSettingsViaCheapGate({ ...settings, env: { ...settings.env, [key]: 'weakened' } })
    assert.deepEqual([tamperedHardened.holds, tamperedHardened.refused], [false, true])
    assert.ok(tamperedHardened.violations.includes('weakened-deny-list-or-hack-env'))
  }
  assert.equal(registry._meta['com.uuidna/gate'].digestGroverBits, 192)
  for (const s of skills.catalogue) { assert.match(s.path, /^skills\/qpu[^/]*\/SKILL\.md$/); assert.equal(lstatSync(join(root, s.path.replace(/\/SKILL\.md$/, ''))).isDirectory(), true, s.path); for (const l of s.links) assert.equal(readlinkSync(join(root, l.path)), l.target, l.path) }
  for (const f of files.filter((f) => !f.path.endsWith('/SKILL.md'))) assert.equal(readFileSync(join(root, f.path), 'utf8'), f.text, f.path)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: each part of a skill is sealed as the catalogue seals its documents, by its hexbit handle and a register of 122 qubits, and the skill is the RFC 6962 root over its parts, which a changed part changes. */
test('each part of a skill is sealed as the catalogue seals its documents, by its hexbit handle and a register of 122 qubits, and the skill is the RFC 6962 root over its parts, which a changed part changes', async () => {
  const { seal } = await import('../../../../../../../7/1/a/7/6/4/9/index.ts')
  const { merkleTree } = await import('../../../../../../../../e/1/9/1/6/4/9/c/index.ts')
  const { hexagonHandle } = await import('../../../../../../../../d/7/8/3/e/4/6/3/index.ts')
  const skills = qpuSkills(TOOLBOXES).catalogue.filter((r) => r.toolbox !== null) as unknown as { name: string; qubits: number; root: string; parts: { kind: string; name: string; uuid: string; handle: string }[] }[]
  assert.ok(skills.length > 0)
  for (const s of skills) {
    assert.equal(s.qubits, 122, s.name)
    assert.ok(s.parts.length >= 5 && s.parts.every((p) => seal(p.uuid).valid && p.handle === p.uuid.slice(0, 8)), s.name)
    // every handle is its hexagon's: the six rotations of its program over its tail give it back, and a changed tail gives another
    assert.ok(s.parts.every((p) => hexagonHandle(p.uuid).holds), `${s.name}: handles are their hexagons'`)
    const [first] = s.parts, tail = first!.uuid.slice(-12), changed = `${first!.uuid.slice(0, -12)}${tail.slice(0, 11)}${((parseInt(tail.at(-1)!, 16) + 1) % 16).toString(16)}`
    assert.equal(hexagonHandle(changed).holds, false, `${s.name}: a changed tail breaks its handle`)
    assert.equal(new Set(s.parts.map((p) => p.handle)).size, s.parts.length, `${s.name}: one handle per part`)
    assert.equal(s.root, (merkleTree({ leaves: s.parts.map((p) => p.uuid.replace(/-/g, '')), hex: true }) as { root: string }).root, s.name)
  }
  // a toolbox whose one tool is described otherwise is another skill root
  const [box] = TOOLBOXES, changed = { ...box!, tools: box!.tools.map((t, i) => (i === 0 ? { ...t, description: `${t.description} (changed)` } : t)) }
  const before = (qpuSkills([box!]).catalogue.find((r) => r.toolbox === box!.name) as unknown as { root: string }).root
  const after = (qpuSkills([changed]).catalogue.find((r) => r.toolbox === box!.name) as unknown as { root: string }).root
  assert.notEqual(before, after)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the seed of the Lean algebra is the 64 hex digits of every theorem the kernel holds, a changed statement another, and a part's coin sealed in the post-quantum witness ring from it closes and refuses every change. */
test('the seed of the Lean algebra is the 64 hex digits of every theorem the kernel holds, a changed statement another, and a part\'s coin sealed in the post-quantum witness ring from it closes and refuses every change', async () => {
  const { THEOREMS } = await import('../../../../../../../../3/f/0/e/7/a/6/f/index.ts')
  const { leanAlgebraSeed } = await import('../../../../../../../../3/1/0/2/7/5/b/a/index.ts')
  const { skillRing } = await import('./index.ts')
  const algebra = THEOREMS.map((t) => ({ key: t.key, statement: t.statement })), seed = leanAlgebraSeed(algebra)
  assert.match(seed, /^[0-9a-f]{64}$/)
  assert.equal(leanAlgebraSeed([...algebra].reverse()), seed, 'the order the theorems come in does not change the seed')
  assert.notEqual(leanAlgebraSeed(algebra.map((t, i) => (i === 0 ? { ...t, statement: `${t.statement} ` } : t))), seed, 'a changed statement changes the seed')
  const part = (qpuSkills(TOOLBOXES).catalogue.find((r) => r.toolbox !== null) as unknown as { parts: { uuid: string }[] }).parts[0]!
  const ring = skillRing(part, algebra)
  assert.equal(ring.seed, seed)
  assert.equal(ring.faces, 14)
  assert.ok(ring.holds && ring.closes && ring.refused)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the skills are a Payload ecommerce catalog in the plugin's own collections, a variant for each part named by its unique hexagon handle and carrying how much of its UUID's register its content fills, used and left making the register. */
test('the skills are a Payload ecommerce catalog in the plugin\'s own collections, a variant for each part named by its unique hexagon handle and carrying how much of its UUID\'s register its content fills, used and left making the register', async () => {
  const { handleCatalog } = await import('./index.ts')
  const { quantumCapacity } = await import('../../../../../../../../0/8/7/0/6/d/2/8/index.ts')
  const skills = qpuSkills(TOOLBOXES).catalogue.filter((r) => r.toolbox !== null) as unknown as { parts: unknown[] }[]
  const c = handleCatalog(qpuSkills(TOOLBOXES).catalogue as never), qubits = quantumCapacity().register.free
  assert.deepEqual(c.order, ['variantTypes', 'variantOptions', 'products', 'variants'])
  assert.ok(c.unique)
  const parts = skills.reduce((n, s) => n + s.parts.length, 0)
  assert.deepEqual([c.collections.variantTypes.length, c.collections.products.length, c.collections.variantOptions.length, c.collections.variants.length], [1, skills.length, parts, parts])
  const optionOf = new Map(c.collections.variantOptions.map((o) => [o.id, o.data as { value: string; variantType: string }]))
  for (const v of c.collections.variants) {
    const d = v.data as { product: string; options: string[]; quantum: { receipt: string; program: { handle: string }; outcome: { qubits: number; used: number; left: number; holds: boolean } } }
    assert.ok(c.collections.products.some((p) => p.id === d.product), v.id)
    assert.equal(optionOf.get(d.options[0]!)!.value, d.quantum.program.handle, `${v.id}: the option is the handle`)
    assert.equal(d.quantum.receipt.slice(0, d.quantum.program.handle.length), d.quantum.program.handle)
    assert.deepEqual([d.quantum.outcome.qubits, d.quantum.outcome.used + d.quantum.outcome.left, d.quantum.outcome.holds], [qubits, qubits, true])
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the factor chain carries every incomplete factoring on from where the last run stopped, timed per method, and seeds no prime. */
test('the factor chain carries every incomplete factoring on from where the last run stopped, timed per method, and seeds no prime', async () => {
  const { factorChain } = await import('./index.ts')
  const { EXAMPLES } = await import('../../../../../../../../9/d/4/f/e/4/4/2/index.ts')
  const { createAuthorizedReleaseTeamContext } = await import('../../../../../../../../sdk/payload/runtime/index.ts')
  const small = { sigma: 1n << 10n, rho: 1n << 10n, pm1: 1n << 8n }
  assert.throws(() => factorChain(EXAMPLES, [], small), /team-required-for-test-integer/)
  const releaseAuth = createAuthorizedReleaseTeamContext()
  const { HARDWARE_MARK } = await import('../../../../../../../../3/3/0/8/2/1/e/a/index.ts')
  const chainLine = (text: string) => text.split('\n').find((line) => line.startsWith('export const FACTOR_CHAIN'))!
  const read = (text: string) => JSON.parse(chainLine(text).slice(chainLine(text).indexOf('= ') + 2)) as { integer: string; bits: number; from: string | null; rho: { done: string }; pm1: { k: string }; runs: number; last: { rho: { perS: number } } }[]
  const first = factorChain(EXAMPLES, [], small, releaseAuth).text
  // the search's progress is the run's own measurement: it follows the hardware mark, so nothing that compares the tree reads it
  const [above, below] = first.split(`// ${HARDWARE_MARK}\n`)
  assert.ok(above !== undefined && below !== undefined && below.startsWith('export const FACTOR_CHAIN'))
  const one = read(first)
  assert.ok(one.length >= 2 && one.every((c) => c.bits >= 1000 && c.runs === 1 && c.last.rho.perS > 0))
  const second = factorChain(EXAMPLES, one as never, small, releaseAuth).text
  assert.equal(second.split(`// ${HARDWARE_MARK}\n`)[0], above)
  const two = read(second)
  for (const c of two) { const was = one.find((x) => x.integer === c.integer)!; assert.equal(c.runs, 2); assert.equal(BigInt(c.rho.done), BigInt(was.rho.done) + small.rho); assert.ok(BigInt(c.pm1.k) > BigInt(was.pm1.k)) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Payload's documentation index is read into parts, topics and pages, and a link off payloadcms.com is left out. */
test('Payload\'s documentation index is read into parts, topics and pages, and a link off payloadcms.com is left out', async () => {
  const { payloadDocsFrom } = await import('./index.ts')
  const docs = payloadDocsFrom(['# Payload 3.x Documentation', '', '## Basics', '', '### Getting Started', '', '- [What is Payload?](https://payloadcms.com/docs/v3/getting-started/what-is-payload.md): Payload is a framework.', '- [Elsewhere](https://evil.example/payloadcms.com.md): not Payload', '', '### Configuration', '', '- [The Payload Config](https://payloadcms.com/docs/v3/configuration/overview.md)', '', '## Ecosystem', '', '### Plugins', '', '- [MCP](https://payloadcms.com/docs/v3/plugins/mcp.md): MCP plugin.'].join('\n'), 'https://payloadcms.com/docs/v3/llms.txt')
  assert.equal(docs.title, 'Payload 3.x Documentation')
  assert.deepEqual(docs.parts.map((p) => [p.part, p.topics.map((t) => [t.topic, t.pages.map((g) => g.title)])]), [['Basics', [['Getting Started', ['What is Payload?']], ['Configuration', ['The Payload Config']]]], ['Ecosystem', [['Plugins', ['MCP']]]]])
  assert.deepEqual(docs.parts[0]!.topics[0]!.pages[0], { title: 'What is Payload?', url: 'https://payloadcms.com/docs/v3/getting-started/what-is-payload.md' })
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the outputs door keeps a tool's inputs on its own record, so an example named __proto__ cannot write onto every object. */
test('the outputs door keeps a tool\'s inputs on its own record, so an example named __proto__ cannot write onto every object', () => {
  const examples = [{ id: 'proto', tool: '__proto__', arguments: JSON.parse('{"polluted": 1, "__proto__": {"polluted": 2}}') as Record<string, unknown> }]
  try {
    scripts({ outputs: true }, { examples, call: () => ({}) })
    assert.equal(({} as Record<string, unknown>).polluted, undefined)
  } finally {
    delete (Object.prototype as Record<string, unknown>).polluted
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the reflections the kernel has not accepted are written beside the theorem each one reflects, and one the kernel holds is left as it stands. */
test('the reflections the kernel has not accepted are written beside the theorem each one reflects, and one the kernel holds is left as it stands', async () => {
  const { listReflections } = await import('../../../../../../../../3/4/7/e/0/c/e/0/index.ts')
  const reflections = (lean: Record<string, string>, kernel: readonly string[]) => {
    const r = call('textbook', { scripts: { reflections: { lean, kernel } } })
    if (r.error) throw new Error(JSON.stringify(r.error))
    return r.result!.structuredContent as { path: string; text: string; added: string[]; owed: number }
  }
  const path = 'lean/Qpu/General/Textbook.lean'
  const owed = listReflections().filter((r) => r.lean.length > 0)
  const first = owed[0]!, name = /^theorem (\S+)/.exec(first.lean[0]!)![1]!
  const body = [
    `theorem ${first.key} : True := by`,
    '  decide',
    `example := @${first.key}`,
    '/-- another theorem -/',
    'theorem other : True := by',
    '  decide',
  ].join('\n')
  // the kernel holds every reflection: nothing is owed and the textbook stands as it is
  const held = reflections({ [path]: body }, listReflections().flatMap((r) => r.lean.map((one) => /^theorem (\S+)/.exec(one)![1]!)))
  assert.deepEqual(held.added, [])
  assert.equal(held.text, body)
  // the kernel holds none: each owed reflection is written after its theorem's examples, before the next doc comment
  const written = reflections({ [path]: body }, [])
  assert.ok(written.added.includes(name), name)
  const at = written.text.split('\n')
  assert.equal(at[3], `/-- ${first.key} reflected by its shape -/`)
  assert.ok(at[4]!.startsWith('@[reflection] theorem '), at[4])
  assert.equal(at.at(-2), 'theorem other : True := by')
  assert.throws(() => reflections({}, []), /was not read/)
})
