import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { handle, ledgerCheck, replayExample, type Reply } from './index.ts'
import { circuitQasm, shorCircuit, shorCost } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { Circuit, Simulator } from '../../../../../../../../9/3/0/a/3/9/2/7/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { LEADS, listCleanupSubjects } from '../../../../../../../../7/b/0/4/c/3/6/8/index.ts'

const call = (name: string, args: unknown): Reply => {
  const reply = handle({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })
  assert.ok(!(reply instanceof Promise), `${name} answers at once`)
  return reply
}

/** ISO/IEC/IEEE 29119-3 test case. Identifier: tools/list serves the fifty-one tools in twelve toolboxes with input schemas, and initialize names the server. */
test('tools/list serves the fifty-one tools in twelve toolboxes with input schemas, and initialize names the server', () => {
  const init = handle({ jsonrpc: '2.0', id: 0, method: 'initialize' })
  assert.ok('result' in init && (init.result as { serverInfo: { name: string } }).serverInfo.name === 'qpu')
  const list = handle({ jsonrpc: '2.0', id: 1, method: 'tools/list' })
  assert.ok('result' in list)
  const tools = (list.result as { tools: { name: string; inputSchema: object }[] }).tools
  const byToolbox: Record<string, string[]> = {}
  for (const t of tools as { name: string; _meta?: { toolbox?: string } }[]) (byToolbox[t._meta?.toolbox ?? 'none'] ??= []).push(t.name)
  assert.deepEqual(byToolbox, {
    google: ['processor', 'circuit', 'echo', 'echo_benchmark', 'roadmap', 'algorithm', 'software', 'statements', 'repositories', 'quantumlib', 'quantum-error-correction', 'chemistry-simulation', 'fault-tolerant-design', 'google'],
    tree: ['clay', 'match', 'verify', 'leads', 'audit', 'metrics', 'textbook', 'css', 'dashboard', 'clone', 'apis'], // the Clay set first
    flow: ['discover', 'wave', 'readiness', 'imagine', 'e2e', 'shard'],
    language: ['translate', 'prose'],
    raid: ['mongo'],
    billing: ['stripe', 'currency'],
    legal: ['legal', 'compete', 'patents'],
    repository: ['repository'],
    standards: ['jsonld', 'codes', 'validate'],
    extension: ['extend'],
    crypto: ['fold', 'seal', 'attest'],
    computers: ['ibm', 'quantinuum', 'ionq', 'rigetti'],
  }, 'every tool names its toolbox in _meta, and the twelve toolboxes hold the fifty-one tools')
  for (const t of tools) assert.equal(typeof t.inputSchema, 'object')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the processor tool returns the Willow figures typed by name. */
test('the processor tool returns the Willow figures typed by name', () => {
  const r = call('processor', { name: 'Willow' })
  assert.ok('result' in r)
  const data = (r.result as { structuredContent: { qubits: number; statedAverageConnectivity: number } }).structuredContent
  assert.equal(data.qubits, 105)
  assert.equal(data.statedAverageConnectivity, 3.47)
  const unknown = call('processor', { name: 'Mars' })
  assert.ok('error' in unknown && unknown.error.code === -32602)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a circuit compiles from POST parameters: a Hadamard on a grid qubit gives equal weight, sampled by key. */
test('a circuit compiles from POST parameters: a Hadamard on a grid qubit gives equal weight, sampled by key', () => {
  const r = call('circuit', { operations: [{ gate: 'H', qubits: [{ kind: 'grid', row: 0, col: 0 }] }], measure: { key: 'm', qubits: [{ kind: 'grid', row: 0, col: 0 }] }, repetitions: 400 })
  assert.ok('result' in r)
  const data = (r.result as { structuredContent: { bitstrings: string[]; histogram: Record<string, number> } }).structuredContent
  assert.equal(data.bitstrings.length, 400)
  assert.ok(data.bitstrings.every((b) => b === '0' || b === '1'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an exponent compiles the gate power: X with exponent 0.5 squared is X, so two of them flip the qubit. */
test('an exponent compiles the gate power: X with exponent 0.5 squared is X, so two of them flip the qubit', () => {
  const r = call('circuit', { operations: [{ gate: 'X', qubits: [{ kind: 'line', x: 0 }], exponent: 0.5 }, { gate: 'X', qubits: [{ kind: 'line', x: 0 }], exponent: 0.5 }] })
  assert.ok('result' in r)
  const amps = (r.result as { structuredContent: { amplitudes: { re: number; im: number }[] } }).structuredContent.amplitudes
  assert.ok(Math.abs(amps[0]!.re) < 1e-12 && Math.abs(amps[1]!.re - 1) < 1e-12)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: echo returns probability 1 without a perturbation, and less than 1 when a perturbation reaches the measured qubits. */
test('echo returns probability 1 without a perturbation, and less than 1 when a perturbation reaches the measured qubits', () => {
  const forward = [{ gate: 'H', qubits: [{ kind: 'line', x: 0 }] }, { gate: 'CNOT', qubits: [{ kind: 'line', x: 0 }, { kind: 'line', x: 1 }] }]
  const clean = call('echo', { forward })
  assert.ok('result' in clean && Math.abs((clean.result as { structuredContent: { probability: number } }).structuredContent.probability - 1) < 1e-12)
  const perturbed = call('echo', { forward, perturbation: { gate: 'X', qubits: [{ kind: 'line', x: 1 }] } })
  assert.ok('result' in perturbed && (perturbed.result as { structuredContent: { probability: number } }).structuredContent.probability < 1 - 1e-6)
})

// a UUID moved by a direction, nibble by nibble in ℤ/16: referrer + direction is the next superposition (textbook_superposition_direction)
const moved = (from: string, direction: string) => { const a = from.replace(/-/g, ''), b = [...a].map((c, i) => ((parseInt(c, 16) + parseInt(direction[i]!, 16)) % 16).toString(16)).join(''); return `${b.slice(0, 8)}-${b.slice(8, 12)}-${b.slice(12, 16)}-${b.slice(16, 20)}-${b.slice(20)}` }
const added = (directions: readonly string[]) => [...directions[0]!].map((_, i) => (directions.reduce((n, d) => n + parseInt(d[i]!, 16), 0) % 16).toString(16)).join('')
type Step = { referrer: string; next_superposition: string; direction: string; superpositions?: { next_superposition: string; direction: string; at?: string }[] }
const structured = <T>(r: Reply) => { assert.ok('result' in r, JSON.stringify(r)); return (r.result as { structuredContent: T }).structuredContent }
const REFERRER = '07f88f07-b4ba-1038-a90e-f92bc70c6282'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: algorithm binds the referrer: Shor and Grover answer a concrete next superposition, a UUID for it and the direction from the referrer. */
test('algorithm binds the referrer: Shor and Grover answer a concrete next superposition, a UUID for it and the direction from the referrer', () => {
  type Shor = Step & { superposition: { support: string[]; amplitude: number } }
  const plain = structured<Shor>(call('algorithm', { name: 'shor', N: 15, a: 7 }))
  const referred = structured<Shor>(call('algorithm', { name: 'shor', N: 15, a: 7, referrer: REFERRER }))
  assert.deepEqual(referred.superposition, plain.superposition, 'the next superposition is the state reached, whoever refers')
  assert.deepEqual([referred.superposition.support, referred.superposition.amplitude], [['1', '7', '4', '13'], 0.5], 'a^x mod 15 for a = 7 is 1, 7, 4, 13, each with amplitude 1/√4')
  assert.equal(referred.referrer, REFERRER)
  assert.notEqual(referred.direction, plain.direction, 'a referrer passed in changes the answer')
  assert.equal(referred.next_superposition, plain.next_superposition)
  for (const s of [plain, referred]) assert.equal(moved(s.referrer, s.direction), s.next_superposition, 'referrer + direction = next')
  type Grover = Step & { superposition: { iteration: number; marked: number; others: number } }
  const grover = structured<Grover>(call('algorithm', { name: 'grover', qubits: 3, referrer: REFERRER }))
  assert.equal(grover.superposition.iteration, 1)
  assert.ok(Math.abs(grover.superposition.marked ** 2 + 7 * grover.superposition.others ** 2 - 1) < 1e-9, 'the next superposition is a unit vector')
  assert.ok(Math.abs(grover.superposition.marked - Math.sin(3 * Math.asin(1 / Math.sqrt(8)))) < 1e-9, 'one Grover iteration turns the marked amplitude to sin 3θ')
  assert.equal(moved(grover.referrer, grover.direction), grover.next_superposition)
  assert.notEqual(grover.direction, structured<Step>(call('algorithm', { name: 'grover', qubits: 3 })).direction)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: circuit takes a referrer and traces each moment's next superposition, and the moments' directions add up to the whole. */
test("circuit takes a referrer and traces each moment's next superposition, and the moments' directions add up to the whole", () => {
  const operations = [{ gate: 'H', qubits: [{ kind: 'line', x: 0 }] }, { gate: 'CNOT', qubits: [{ kind: 'line', x: 0 }, { kind: 'line', x: 1 }] }, { gate: 'Z', qubits: [{ kind: 'line', x: 1 }] }]
  const plain = structured<Step>(call('circuit', { operations }))
  const referred = structured<Step>(call('circuit', { operations, referrer: REFERRER }))
  assert.equal(referred.superpositions?.length, 3, 'one step per moment')
  assert.equal(referred.referrer, REFERRER)
  assert.equal(referred.next_superposition, plain.next_superposition)
  assert.notEqual(referred.direction, plain.direction)
  assert.equal(referred.superpositions!.at(-1)!.next_superposition, referred.next_superposition, 'the last moment reaches the answer')
  for (const s of [plain, referred]) assert.equal(added(s.superpositions!.map((t) => t.direction)), s.direction, "the moments' directions add up to the whole")
  assert.equal(moved(referred.referrer, referred.direction), referred.next_superposition)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: echo answers its forward, perturbed and backward superpositions, and an unperturbed echo has no direction from the ground state. */
test('echo answers its forward, perturbed and backward superpositions, and an unperturbed echo has no direction from the ground state', () => {
  const forward = [{ gate: 'H', qubits: [{ kind: 'line', x: 0 }] }], perturbation = { gate: 'Z', qubits: [{ kind: 'line', x: 0 }] }
  const clean = structured<Step>(call('echo', { forward }))
  assert.equal(clean.direction, '0'.repeat(32), 'nothing perturbs it, so it returns to where it started')
  const perturbed = structured<Step & { probability: number }>(call('echo', { forward, perturbation }))
  assert.deepEqual(perturbed.superpositions?.map((t) => t.at), ['forward', 'perturbed', 'backward'])
  assert.notEqual(perturbed.direction, '0'.repeat(32), 'H·Z·H is X: the echo comes back as |1>, away from |0>')
  assert.equal(perturbed.probability, 0)
  const referred = structured<Step>(call('echo', { forward, perturbation, referrer: REFERRER }))
  assert.equal(referred.next_superposition, perturbed.next_superposition)
  assert.notEqual(referred.direction, perturbed.direction)
  assert.equal(moved(referred.referrer, referred.direction), referred.next_superposition)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: verify orients witnesses from referrer to destination, and a referrer chooses the way a move goes. */
test('verify orients witnesses from referrer to destination, and a referrer chooses the way a move goes', () => {
  const destination = 'de369917-8fd9-7f0b-8704-1f7ba26d198e'
  const merged = structured<{ direction: string; invalid: string[] }>(call('verify', { witnesses: { referrer: REFERRER, destination } }))
  assert.deepEqual(merged.invalid, [])
  assert.equal(moved(REFERRER, merged.direction), destination, 'referrer + direction = destination')
  const back = structured<{ direction: string }>(call('verify', { witnesses: { referrer: destination, destination: REFERRER } }))
  assert.equal(added([merged.direction, back.direction]), '0'.repeat(32), 'the way back is the negation')
  type Move = Step & { heading: 'up' | 'down'; next: { k: number; span: number } }
  const up = structured<Move>(call('verify', { move: 7, referrer: '00000000-0000-4000-8000-000000000000' }))
  const down = structured<Move>(call('verify', { move: 7, referrer: '00000000-0000-4000-8000-000000000001' }))
  assert.deepEqual([up.heading, up.next], ['up', { k: 8, span: 16 }])
  assert.deepEqual([down.heading, down.next], ['down', { k: 6, span: 12 }])
  for (const s of [up, down]) assert.equal(moved(s.referrer, s.direction), s.next_superposition)
  assert.ok(['up', 'down'].includes(structured<Move>(call('verify', { move: 7 })).heading), 'with no referrer the move still has a heading')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the echo benchmark is the figures Google states. */
test('the echo benchmark is the figures Google states', () => {
  const r = call('echo_benchmark', {})
  assert.ok('result' in r)
  const benchmark = (r.result as { structuredContent: { processor: string; qubits: number; speedup: number; molecules: number[]; experiment: { qubitsStatedInText: number } } }).structuredContent
  assert.deepEqual([benchmark.processor, benchmark.qubits, benchmark.speedup, benchmark.molecules], ['Willow', 105, 13000, [15, 28]])
  assert.equal(benchmark.experiment.qubitsStatedInText, 103)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: invalid parameters are refused with a JSON-RPC invalid-params error, and an unknown tool or method is not served. */
test('invalid parameters are refused with a JSON-RPC invalid-params error, and an unknown tool or method is not served', () => {
  const badGate = call('circuit', { operations: [{ gate: 'NOT', qubits: [{ kind: 'line', x: 0 }] }] })
  assert.ok('error' in badGate && badGate.error.code === -32602)
  const badArity = call('circuit', { operations: [{ gate: 'CZ', qubits: [{ kind: 'line', x: 0 }] }] })
  assert.ok('error' in badArity && badArity.error.code === -32602)
  assert.ok('error' in call('nope', {}))
  assert.ok('error' in handle({ jsonrpc: '2.0', id: 2, method: 'prompts/list' })) // resources are served now (MCP Apps); prompts are not
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the handler runs in a browser: it imports nothing from Node. */
test('the handler runs in a browser: it imports nothing from Node', () => {
  for (const file of ['./index.ts', '../../../../../../../../9/3/0/a/3/9/2/7/index.ts', '../../../../../../../../a/7/e/6/0/d/5/7/index.ts', '../../../../../../../../f/7/e/3/6/2/f/6/index.ts']) {
    assert.doesNotMatch(readFileSync(new URL(file, import.meta.url), 'utf8'), /from ['"]node:/, `${file} imports a Node built-in`)
  }
})

const readWidget = (reply: ReturnType<typeof handle>): string => {
  assert.ok('result' in reply)
  const widget = (reply.result as { _meta?: { widget?: unknown } })._meta?.widget
  assert.equal(typeof widget, 'string')
  return widget as string
}

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every tool returns a widget that uses the host tokens and no literal colours. */
test('every tool returns a widget that uses the host tokens and no literal colours', () => {
  const widgets = [
    readWidget(call('processor', { name: 'Willow' })),
    readWidget(call('circuit', { operations: [{ gate: 'H', qubits: [{ kind: 'line', x: 0 }] }] })),
    readWidget(call('circuit', { operations: [{ gate: 'H', qubits: [{ kind: 'line', x: 0 }] }], measure: { key: 'm', qubits: [{ kind: 'line', x: 0 }] }, repetitions: 50 })),
    readWidget(call('echo', { forward: [{ gate: 'H', qubits: [{ kind: 'line', x: 0 }] }] })),
    readWidget(call('echo_benchmark', {})),
    readWidget(call('roadmap', {})),
  ]
  for (const widget of widgets) {
    assert.ok(widget.length > 0 && widget.includes('var(--'))
    assert.doesNotMatch(widget, /#[0-9a-f]{3,6}\b/i, 'a widget writes no literal hex colour')
    assert.doesNotMatch(widget, /<(script|style)\b/i, 'a widget carries no script or style block')
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the widget shows the result it was built from: the processor qubit count and the benchmark speedup. */
test('the widget shows the result it was built from: the processor qubit count and the benchmark speedup', () => {
  assert.match(readWidget(call('processor', { name: 'Willow' })), />105</)
  assert.match(readWidget(call('echo_benchmark', {})), />13,000×</)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a widget escapes text from the caller, so a name cannot inject markup. */
test('a widget escapes text from the caller, so a name cannot inject markup', () => {
  const widget = readWidget(call('circuit', { operations: [], measure: { key: '<img src=x onerror=1>', qubits: [{ kind: 'line', x: 0 }] }, repetitions: 1 }))
  assert.doesNotMatch(widget, /<img/)
  assert.match(widget, /&lt;img/)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the roadmap tool serves the six milestones of the Google figure, and one milestone on request. */
test('the roadmap tool serves the six milestones of the Google figure, and one milestone on request', () => {
  const all = call('roadmap', {})
  assert.ok('result' in all)
  const milestones = (all.result as { structuredContent: { milestones: { number: number; physicalQubits: number; status: string }[] } }).structuredContent.milestones
  assert.deepEqual(milestones.map((m) => m.number), [1, 2, 3, 4, 5, 6])
  assert.deepEqual(milestones.map((m) => m.physicalQubits), [54, 100, 1000, 10000, 100000, 1000000])
  assert.deepEqual(milestones.filter((m) => m.status === 'achieved').map((m) => m.number), [1, 2])
  const one = call('roadmap', { milestone: 3 })
  assert.ok('result' in one && (one.result as { structuredContent: { milestones: { number: number }[] } }).structuredContent.milestones[0]!.number === 3)
  assert.ok('error' in call('roadmap', { milestone: 7 }) && (call('roadmap', { milestone: 7 }) as { error: { code: number } }).error.code === -32602)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the roadmap tool also serves the four application bands of the figure, each with its qubit range. */
test('the roadmap tool also serves the four application bands of the figure, each with its qubit range', () => {
  const r = call('roadmap', {})
  assert.ok('result' in r)
  const apps = (r.result as { structuredContent: { applications: { band: string; low: number; high: number }[] } }).structuredContent.applications
  assert.deepEqual(apps.map((a) => a.band), ['50k–100k', '100k–500k', '500k–5M', '5M–50M'])
  assert.equal(apps[0]!.low, 50000)
  assert.equal(apps[3]!.high, 50000000)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the circuit tool runs noise channels on the density matrix and returns expectations for Pauli observables. */
test('the circuit tool runs noise channels on the density matrix and returns expectations for Pauli observables', () => {
  const r = call('circuit', { operations: [{ gate: 'X', qubits: [{ kind: 'line', x: 0 }] }], noise: [{ name: 'amplitude_damp', gamma: 0.2 }] })
  assert.ok('result' in r)
  const data = (r.result as { structuredContent: { probabilities: number[]; trace: number } }).structuredContent
  assert.ok(Math.abs(data.probabilities[1]! - 0.8) < 1e-12 && Math.abs(data.trace - 1) < 1e-12)
  const bell = call('circuit', { operations: [{ gate: 'H', qubits: [{ kind: 'line', x: 0 }] }, { gate: 'CNOT', qubits: [{ kind: 'line', x: 0 }, { kind: 'line', x: 1 }] }], observables: [{ 'line:0': 'Z', 'line:1': 'Z' }, { 'line:0': 'X', 'line:1': 'X' }] })
  assert.ok('result' in bell)
  assert.deepEqual((bell.result as { structuredContent: { expectations: number[] } }).structuredContent.expectations.map((e) => Math.round(e)), [1, 1])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the circuit tool refuses a noisy run that also measures, an unknown channel, and a circuit that does not fit its device. */
test('the circuit tool refuses a noisy run that also measures, an unknown channel, and a circuit that does not fit its device', () => {
  const both = call('circuit', { operations: [], noise: [{ name: 'reset' }], measure: { key: 'm', qubits: [{ kind: 'line', x: 0 }] } })
  assert.ok('error' in both && both.error.code === -32602)
  const unknown = call('circuit', { operations: [{ gate: 'X', qubits: [{ kind: 'line', x: 0 }] }], noise: [{ name: 'thermal' }] })
  assert.ok('error' in unknown && unknown.error.code === -32602)
  const off = call('circuit', { operations: [{ gate: 'X', qubits: [{ kind: 'line', x: 0 }] }], device: 'Willow' })
  assert.ok('error' in off && off.error.code === -32602)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: PhasedXZ is served by the circuit tool, and a call that omits its exponents does not run. */
test('PhasedXZ is served by the circuit tool, and a call that omits its exponents does not run', () => {
  const y = call('circuit', { operations: [{ gate: 'PhasedXZ', x: 1, z: 0, axis: 0.5, qubits: [{ kind: 'line', x: 0 }] }] })
  assert.ok('result' in y)
  const amplitudes = (y.result as { structuredContent: { amplitudes: { re: number; im: number }[] } }).structuredContent.amplitudes
  assert.ok(Math.abs(amplitudes[1]!.im - 1) < 1e-12)
  const missing = call('circuit', { operations: [{ gate: 'PhasedXZ', qubits: [{ kind: 'line', x: 0 }] }] })
  assert.ok('error' in missing && missing.error.code === -32602)
  const number = call('chemistry-simulation', { jordan_wigner: { operators: [{ mode: 0, dagger: true }, { mode: 0, dagger: false }] } })
  assert.ok('result' in number)
  const terms = (number.result as { structuredContent: { mapping: string; terms: { label: string; coefficient: number }[] } }).structuredContent
  assert.equal(terms.mapping, 'Jordan–Wigner')
  assert.equal(terms.terms.length, 2)
  const leads = call('leads', { sitemap: { urls: [
    { loc: 'https://quantumai.google/reference/python/cirq/PhasedXZGate', lastmod: '2024-01-01' },
    { loc: 'https://quantumai.google/reference/python/openfermion/transforms/jordan_wigner', lastmod: '2024-01-01' },
  ] } })
  assert.ok('result' in leads)
  const rows = (leads.result as { structuredContent: { leads: { status: string; tool: string }[] } }).structuredContent.leads
  assert.equal(rows.length, 2)
  assert.ok(rows.every((row) => row.status === 'served' && row.tool === (row === rows[0] ? 'circuit' : 'chemistry-simulation')))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the circuit tool places operations by the insert strategy and the Toffoli gate is served. */
test('the circuit tool places operations by the insert strategy and the Toffoli gate is served', () => {
  const r = call('circuit', { operations: [{ gate: 'X', qubits: [{ kind: 'line', x: 0 }] }, { gate: 'X', qubits: [{ kind: 'line', x: 1 }] }, { gate: 'TOFFOLI', qubits: [{ kind: 'line', x: 0 }, { kind: 'line', x: 1 }, { kind: 'line', x: 2 }] }], insert: 'NEW' })
  assert.ok('result' in r)
  const amps = (r.result as { structuredContent: { amplitudes: { re: number }[] } }).structuredContent.amplitudes
  assert.ok(Math.abs(amps[7]!.re - 1) < 1e-12)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every lead that is served or partial names a tool the server serves, and every other lead says why. */
test('every lead that is served or partial names a tool the server serves, and every other lead says why', async () => {

  const served = new Set(((handle({ jsonrpc: '2.0', id: 1, method: 'tools/list' }) as { result: { tools: { name: string }[] } }).result).tools.map((t) => t.name))
  for (const lead of LEADS) {
    if (lead.status === 'served' || lead.status === 'partial') assert.ok(lead.tool && served.has(lead.tool), `${lead.id} names no served tool`)
    else assert.ok(lead.reason && lead.reason.length > 0, `${lead.id} has no reason`)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the algorithm tool answers each textbook algorithm: the QFT rows, the phase estimate, Grover and teleportation. */
test('the algorithm tool answers each textbook algorithm: the QFT rows, the phase estimate, Grover and teleportation', () => {
  const qft = call('algorithm', { name: 'qft', qubits: 3, input: 5 })
  assert.ok('result' in qft && (qft.result as { structuredContent: { rows: string[][] } }).structuredContent.rows.length === 8)
  const pe = call('algorithm', { name: 'phase_estimation', theta: 0.234, bits: 3, repetitions: 2000 })
  assert.ok('result' in pe)
  const peRows = (pe.result as { structuredContent: { rows: string[][] } }).structuredContent.rows
  assert.equal(Number(peRows[0]![0]), 0.25)
  const grover = call('algorithm', { name: 'grover', qubits: 2, repetitions: 10 })
  assert.ok('result' in grover && (grover.result as { structuredContent: { rows: string[][] } }).structuredContent.rows.every((r) => r[0] === '|00>'))
  const tele = call('algorithm', { name: 'teleportation' })
  assert.ok('result' in tele && (tele.result as { structuredContent: { rows: string[][] } }).structuredContent.rows.every((r) => r[1] === r[2]))
  const qaoa = call('algorithm', { name: 'qaoa', nodes: 6 })
  assert.ok('result' in qaoa)
  const summary = (qaoa.result as { structuredContent: { summary: string[][] } }).structuredContent.summary
  assert.equal(summary.find((r) => r[0] === 'Nodes')![1], '6')
  assert.ok('error' in call('algorithm', { name: 'grover_shor' }))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the software and statements and leads tools serve the stated lists, and an unknown topic is refused. */
test('the software and statements and leads tools serve the stated lists, and an unknown topic is refused', () => {
  const sw = call('software', {})
  assert.ok('result' in sw && (sw.result as { structuredContent: { tools: { name: string; implemented: boolean }[] } }).structuredContent.tools.length === 5)
  const impl = (sw.result as { structuredContent: { tools: { name: string; implemented: boolean }[] } }).structuredContent.tools.filter((t) => t.implemented).map((t) => t.name)
  assert.deepEqual(impl, ['Cirq'])
  const st = call('statements', { topic: 'hardware' })
  assert.ok('result' in st && (st.result as { structuredContent: { statements: unknown[] } }).structuredContent.statements.length === 1)
  assert.ok('error' in call('statements', { topic: 'rumour' }))
  const lead = call('leads', { status: 'blocked' })
  assert.ok('result' in lead)
  const counts = (lead.result as { structuredContent: { counts: Record<string, number>; total: number } }).structuredContent
  assert.equal(Object.values(counts.counts).reduce((a, b) => a + b, 0), counts.total)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every new tool returns a widget that uses only the host tokens. */
test('every new tool returns a widget that uses only the host tokens', () => {
  const widgets = [
    readWidget(call('algorithm', { name: 'qft' })),
    readWidget(call('algorithm', { name: 'phase_estimation' })),
    readWidget(call('algorithm', { name: 'grover', qubits: 2, repetitions: 5 })),
    readWidget(call('algorithm', { name: 'teleportation' })),
    readWidget(call('algorithm', { name: 'qaoa', nodes: 4 })),
    readWidget(call('software', {})),
    readWidget(call('statements', {})),
    readWidget(call('leads', {})),
    readWidget(call('circuit', { operations: [{ gate: 'X', qubits: [{ kind: 'line', x: 0 }] }], noise: [{ name: 'depolarize', p: 0.1 }] })),
  ]
  for (const widget of widgets) {
    assert.ok(widget.includes('var(--'))
    assert.doesNotMatch(widget, /style="[^"]*#[0-9a-f]{3,6}\b/i)
    assert.doesNotMatch(widget, /<(script|style)\b/i)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the processor tool serves the Willow preprint figures and the Sycamore counts the Devices page states. */
test('the processor tool serves the Willow preprint figures and the Sycamore counts the Devices page states', () => {
  const willow = call('processor', { name: 'Willow' })
  assert.ok('result' in willow)
  const preprint = (willow.result as { structuredContent: { errorCorrectionPreprint: { lambda: { mean: number }; qubitsInDistance7Code: number; decoderLatencyMicroseconds: number } } }).structuredContent.errorCorrectionPreprint
  assert.equal(preprint.lambda.mean, 2.14)
  assert.equal(preprint.qubitsInDistance7Code, 101)
  assert.equal(preprint.decoderLatencyMicroseconds, 63)
  const sycamore = call('processor', { name: 'Sycamore' })
  assert.ok('result' in sycamore)
  const counts = (sycamore.result as { structuredContent: { qubits: number; couplers: number; statedQubits: number; statedCouplers: number } }).structuredContent
  assert.deepEqual([counts.qubits, counts.couplers], [counts.statedQubits, counts.statedCouplers])
  assert.deepEqual([counts.qubits, counts.couplers], [54, 88])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the algorithm tool factors N = 15 by Shor's order finding, and runs the QAOA sweep on request. */
test('the algorithm tool factors N = 15 by Shor\'s order finding, and runs the QAOA sweep on request', () => {
  const shor = call('algorithm', { name: 'shor', N: 15, a: 7, repetitions: 20 })
  assert.ok('result' in shor)
  const summary = (shor.result as { structuredContent: { summary: string[][] } }).structuredContent.summary
  assert.equal(summary.find((r) => r[0] === 'Order of a mod N')?.[1], '4')
  assert.equal(summary.find((r) => r[0] === 'Factors')?.[1], '3 × 5')
  // re-fused, not refused: a that shares a factor with N is that factor already (Euclid, Shor's own classical step)
  const shared = (call('algorithm', { name: 'shor', N: 15, a: 5 }) as { result?: { structuredContent?: { sharedFactor?: number; factors?: string[] } } }).result?.structuredContent
  assert.deepEqual([shared?.sharedFactor, shared?.factors], [5, [3, 5]], 'a = 5 shares the factor 5 with N = 15: Euclid finds it, the factors sorted')
  const sweep = call('algorithm', { name: 'qaoa', nodes: 6, sweep: true })
  assert.ok('result' in sweep)
  const sw = (sweep.result as { structuredContent: { summary: string[][] } }).structuredContent.summary
  const label = (l: string) => Number(sw.find((r) => r[0] === l)![1])
  assert.ok(label('Expected cut at best') > label('Random baseline'), 'the expected cut at the best angles beats the random baseline')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every device the processor tool names is served, and Sycamore23 has 23 qubits. */
test('every device the processor tool names is served, and Sycamore23 has 23 qubits', () => {
  const s23 = call('processor', { name: 'Sycamore23' })
  assert.ok('result' in s23 && (s23.result as { structuredContent: { qubits: number } }).structuredContent.qubits === 23)
  for (const topic of ['qsim', 'qualtran', 'openfermion', 'cirq_known_devices']) {
    const r = call('statements', { topic })
    assert.ok('result' in r && (r.result as { structuredContent: { statements: { text: string }[] } }).structuredContent.statements[0]!.text.length > 20, topic)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the repositories tool serves the quantumlib repositories and filters by language. */
test('the repositories tool serves the quantumlib repositories and filters by language', () => {
  const all = call('repositories', {})
  assert.match((all as { result: { _meta: { quantum: { formula: string } } } }).result._meta.quantum.formula, /^\d+(\.\d+)* \S/, 'a google call carries the ISO/IEC 4879:2024 term its address picks')
  assert.ok('result' in all && (all.result as { structuredContent: { repositories: unknown[]; total: number } }).structuredContent.total === 15)
  const py = call('repositories', { language: 'Python' })
  assert.ok('result' in py && (py.result as { structuredContent: { repositories: { language: string }[] } }).structuredContent.repositories.every((r) => r.language === 'Python'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a cleanup lead parses to the subjects whose absence settles it: paths or git branches, and nothing else parses. */
test('a cleanup lead parses to the subjects whose absence settles it: paths or git branches, and nothing else parses', () => {
  const cleanups = LEADS.filter((l) => listCleanupSubjects(l))
  assert.equal(cleanups.length, 4)
  assert.deepEqual(listCleanupSubjects(LEADS.find((l) => l.id === 'cleanup-census-consolidated')!), { kind: 'paths', names: ['scripts/census.lean'] })
  assert.deepEqual(listCleanupSubjects(LEADS.find((l) => l.id === 'cleanup-auto-release-script')!), { kind: 'paths', names: ['scripts/auto-release.ts'] })
  assert.deepEqual(listCleanupSubjects(LEADS.find((l) => l.id === 'cleanup-next-build-dir')!), { kind: 'paths', names: ['.next'] })
  assert.deepEqual(listCleanupSubjects(LEADS.find((l) => l.id === 'cleanup-stale-branches')!), { kind: 'branches', names: ['snapshot/pre-purge', 'purge/google-only'] })
  assert.equal(listCleanupSubjects(LEADS.find((l) => l.id === 'cleanup-fnv1a-consolidated')!), null, 'a cleanup served by a tool is settled by that tool, not by absence')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a tools/call publishes a token only as its kind, and the Lean formula found - redacted = 0 holds. */
test('a tools/call publishes a token only as its kind, and the Lean formula found - redacted = 0 holds', () => {
  const token = 'gh' + 'p_' + 'b'.repeat(20)
  const r = call('translate', { text: `note ${token}` })
  assert.ok('result' in r)
  assert.equal(JSON.stringify(r).includes(token), false)
  const body = r.result as { _meta: { leaks: { theorem: string; publish: string; lean: string; found: number; redacted: number; holds: boolean } } }
  const proof = body._meta.leaks
  assert.equal(proof.theorem, 'textbook_leaks_redacted')
  assert.equal(proof.publish, 'textbook_redact_before_publish')
  assert.equal(proof.lean, 'found - redacted = 0')
  assert.ok(proof.found >= 1)
  assert.equal(proof.redacted, proof.found)
  assert.equal(proof.found - proof.redacted, 0)
  assert.equal(proof.holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the cheapest view: an LLM reads only the cheapest way to have the answer and what tampering with it would cost, the full answer kept in structuredContent. */
test('the cheapest view: an LLM reads only the cheapest way to have the answer and what tampering with it would cost, the full answer kept in structuredContent', () => {
  const call = (meta?: Record<string, unknown>) => handle({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'processor', arguments: {}, ...(meta ? { _meta: meta } : {}) } }) as { result: { content: { text: string }[]; structuredContent: unknown; _meta: { block: { meta: { id: string } } } } }
  const full = call(), cheap = call({ view: 'cheapest' })
  const v = JSON.parse(cheap.result.content[0]!.text) as { address: string; sha256: string; recompute: { tool: string }; tamper: { collision: string }; coins: number; unlock: string; theorem: string; tokens: number }
  assert.equal(v.address, full.result._meta.block.meta.id, 'the same address: the answer is the same block')
  assert.equal(v.recompute.tool, 'processor')
  assert.equal(v.sha256.length, 64)
  assert.equal(v.tamper.collision, '2^128')
  assert.ok(v.coins > 0 && v.unlock.startsWith('If-None-Match') && v.theorem === 'textbook_advantage_unbounded', 'a coil names its price in coins a call and how the address unlocks the unbounded advantage')
  const l = JSON.parse(cheap.result.content[0]!.text) as { licence: string; commercial: string }
  assert.ok(l.licence === 'CC-BY-NC-ND-4.0' && l.commercial === 'a licence of the catalogue', 'the view carries the licence: a coil\'s commercial use needs a licence of the catalogue')
  const small = handle({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'fold', arguments: { radices: [10, 10], index: '42' }, _meta: { view: 'cheapest' } } }) as { result: { content: { text: string }[]; structuredContent: unknown } }
  assert.equal(small.result.content[0]!.text, JSON.stringify(small.result.structuredContent), 'a small answer is its own cheapest form')
  assert.ok(cheap.result.content[0]!.text.length * 4 < full.result.content[0]!.text.length, 'the cheapest view is a fraction of the full answer')
  assert.deepEqual(cheap.result.structuredContent, full.result.structuredContent, 'the full answer stays for the interfaces that render it')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: harmonic options by default: every enum of a schema a superposition of its combinations, the referrer or the a432 key choosing the default. */
test('harmonic options by default: every enum of a schema a superposition of its combinations, the referrer or the a432 key choosing the default', () => {
  const list = (params?: Record<string, unknown>) => (handle({ jsonrpc: '2.0', id: 1, method: 'tools/list', ...(params ? { params } : {}) }) as { result: { tools: { name: string; inputSchema: { properties: Record<string, { enum?: unknown[]; default?: unknown }>; 'x-harmonic'?: { combinations: string; index: string; from: string } } }[] } }).result.tools
  const plain = list(), referred = list({ prev: '941ef62e-d97b-2438-bfc8-22ae9e5da781' })
  const withEnums = plain.filter((t) => t.inputSchema['x-harmonic'] !== undefined) // the tools whose enums carry no default of their own
  assert.ok(withEnums.length > 5)
  for (const t of withEnums) {
    const h = t.inputSchema['x-harmonic']!
    assert.equal(h.from, 'a432')
    assert.ok(BigInt(h.index) < BigInt(h.combinations), 'the remainder names a combination')
    for (const p of Object.values(t.inputSchema.properties)) if (Array.isArray(p.enum) && p.default !== undefined) assert.ok(p.enum.includes(p.default), 'the default is one of the values: the superposition is kept')
  }
  const r = referred.find((t) => t.name === withEnums[0]!.name)!
  assert.equal(r.inputSchema['x-harmonic']!.from, 'referrer')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a quantum tool stays unlimited. A superposition does not set its default, and an omitted size is the register. An example passes the size it proves. */
/** ISO/IEC/IEEE 29119-3 test case. Identifier: a quantum tool stays unlimited: a superposition does not set its default, and an omitted size is the register. */
test('a quantum tool stays unlimited: a superposition does not set its default, and an omitted size is the register', () => {
  const tools = (handle({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: { toolbox: 'google', full: true } }) as { result: { tools: { name: string; inputSchema: { properties: Record<string, { enum?: unknown[]; default?: unknown }>; 'x-harmonic'?: { unlimited?: boolean; from: string } } }[] } }).result.tools
  const algorithm = tools.find((t) => t.name === 'algorithm')!
  assert.equal(algorithm.inputSchema.properties.name!.default, undefined, 'the superposition does not choose an algorithm')
  assert.equal(algorithm.inputSchema['x-harmonic']!.unlimited, true)
  assert.equal(algorithm.inputSchema.properties.depth!.default, undefined)
  assert.equal(algorithm.inputSchema.properties.steps!.default, undefined)
  const bare = (name: string, args: Record<string, unknown> = {}) => (call(name, args) as { result?: { structuredContent: Record<string, unknown> } }).result!.structuredContent
  const vqe = bare('algorithm', { name: 'vqe' })
  assert.equal(vqe.phase, 'unlimited')
  assert.equal(vqe.unlimited, true)
  assert.equal(vqe.bounded, false)
  const proved = bare('algorithm', { name: 'vqe', steps: 20 })
  assert.ok(Math.abs(Number(proved.groundEnergy) + 1) < 1e-6, 'steps 20 is the example that proves the ground energy')
  const qaoa = bare('algorithm', { name: 'qaoa' })
  assert.equal(qaoa.unlimited, true)
  assert.equal(qaoa.nodes, 122)
  assert.equal(qaoa.sampled, false)
  const page = bare('algorithm', { name: 'qaoa', nodes: 12 })
  assert.ok(Array.isArray(page.rows) && (page.rows as unknown[]).length > 0, 'twelve nodes is the page the example proves')
  assert.equal(bare('chemistry-simulation').phase, 'unlimited')
  assert.equal(bare('quantum-error-correction').phase, 'unlimited')
  const coded = bare('quantum-error-correction', { p: 0.1 })
  assert.ok(Math.abs(Number((coded.at as { logicalError: number }).logicalError) - 0.028) < 1e-9)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: selecting options in combinatorial RBAC: a role lists only the enum values it may choose, an enum with none withheld, the default within its options. */
test('selecting options in combinatorial RBAC: a role lists only the enum values it may choose, an enum with none withheld, the default within its options', () => {
  const tool = (role: string, name: string) => ((handle({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: { role } }) as { result: { tools: { name: string; inputSchema: { properties: Record<string, { enum?: string[]; default?: string }>; 'x-harmonic'?: { withheld?: string[] } } }[] } }).result.tools.find((t) => t.name === name)!)
  assert.deepEqual(tool('reader', 'mongo').inputSchema.properties.op!.enum, ['find', 'restore', 'verify', 'health', 'associate', 'validate'])
  assert.deepEqual(tool('writer', 'mongo').inputSchema.properties.op!.enum, ['find', 'insert', 'update', 'mirror', 'restore', 'verify', 'health', 'associate', 'validate'])
  assert.deepEqual(tool('admin', 'mongo').inputSchema.properties.op!.enum, ['find', 'insert', 'update', 'delete', 'mirror', 'restore', 'verify', 'health', 'associate', 'validate'])
  assert.ok(!('workflow' in tool('reader', 'repository').inputSchema.properties), 'a reader chooses no workflow: the enum is withheld')
  assert.ok(tool('reader', 'repository').inputSchema['x-harmonic']!.withheld!.includes('workflow'))
  assert.ok(!tool('writer', 'stripe').inputSchema.properties.op!.enum!.includes('settle'), 'settling is the admin\'s')
})
/** ISO/IEC/IEEE 29119-3 test case. Identifier: a circuit as cirq.to_json writes it runs on the circuit door, its amplitudes Cirq's own, its measurement Cirq's support, Rx, Ry, Rz and global shifts carried exactly, and a gate the door does not compute refused by its cirq_type. */
test('a circuit as cirq.to_json writes it runs on the circuit door, its amplitudes Cirq\'s own, its measurement Cirq\'s support, Rx, Ry, Rz and global shifts carried exactly, and a gate the door does not compute refused by its cirq_type', () => {
  // the fixture is Cirq's own output (cirq.json): each circuit as cirq.to_json writes it, its qubits in Cirq's order, and what Cirq's simulator computes
  const fixture = JSON.parse(readFileSync(new URL('./cirq.json', import.meta.url), 'utf8')) as { cirq: string; circuits: Record<string, { json: unknown; qubits: string[]; amplitudes?: [number, number][]; support?: number[] }> }
  const cirqKey = (s: string) => /^q\((\d+)\)$/.test(s) ? `line:${s.slice(2, -1)}` : /^q\((\d+), (\d+)\)$/.test(s) ? `grid:${s.slice(2, -1).replace(' ', '')}` : `named:${s}`
  const ran = (name: string, extra: object = {}) => call('circuit', { cirq: fixture.circuits[name]!.json, ...extra }) as { result?: { structuredContent: any; isError?: boolean } }
  for (const [name, c] of Object.entries(fixture.circuits)) {
    if (c.amplitudes && !name.endsWith('-refused')) {
      const s = ran(name).result!.structuredContent as { qubits: string[]; amplitudes: { re: number; im: number }[] | [number, number][] }
      assert.deepEqual(s.qubits, c.qubits.map(cirqKey), name)
      const pairs = s.amplitudes.map((z) => Array.isArray(z) ? z : [z.re, z.im])
      c.amplitudes.forEach(([re, im], i) => { assert.ok(Math.abs(pairs[i]![0]! - re) < 1e-9 && Math.abs(pairs[i]![1]! - im) < 1e-9, `${name}[${i}] ${pairs[i]} vs ${re},${im}`) })
    }
  }
  // every measured circuit samples only the outcomes Cirq's simulator gives, read in Cirq's bit order
  for (const [name, c] of Object.entries(fixture.circuits)) {
    if (!c.support) continue
    const sampled = ran(name, { repetitions: 64 }).result!.structuredContent as { key: string; histogram: Record<string, number> }
    assert.equal(sampled.key, 'm', name)
    assert.deepEqual(Object.keys(sampled.histogram).map(Number).filter((k) => !c.support!.includes(k)), [], name)
  }
  // the bridge rests on theorems the kernel holds, each on Lean's standard axioms alone
  const kernel = new Map(THEOREMS.map((t) => [t.key, t]))
  for (const key of ['Advantage.fold_unfold', 'CirqBridge.cirq_order_eq_reversed', 'CirqBridge.global_phases_add', 'CirqBridge.shift_phase', 'CirqBridge.brief_sound', 'CirqBridge.currency_beside_every_coin', 'CirqBridge.cirq_eigen_gate', 'CirqBridge.involution_pow_one', 'CirqBridge.involution_pow_zero', 'CirqBridge.s_power', 'CirqBridge.global_phase_invisible']) {
    const t = kernel.get(key)
    assert.ok(t, key)
    assert.deepEqual(t!.axioms.filter((a: string) => !['propext', 'Classical.choice', 'Quot.sound'].includes(a)), [], key)
  }
  // a gate the door does not compute is refused by its cirq_type, never approximated
  const refused = ran('fsim-refused')
  assert.ok(refused.result?.isError || 'error' in (refused as object), JSON.stringify(refused).slice(0, 200))
  assert.match(JSON.stringify(refused), /FSimGate/)
})
/** ISO/IEC/IEEE 29119-3 test case. Identifier: a circuit as Stim writes it runs on the circuit door, its state Stim's own up to the global phase a tableau leaves free, its measurement Stim's support, and an instruction the door does not compute refused by its name. */
test('a circuit as Stim writes it runs on the circuit door, its state Stim\'s own up to the global phase a tableau leaves free, its measurement Stim\'s support, and an instruction the door does not compute refused by its name', () => {
  // the fixture is Stim's own output (stim.json): each circuit as Stim's text, its state vector in Stim's big-endian order and its sampled support
  const fixture = JSON.parse(readFileSync(new URL('./stim.json', import.meta.url), 'utf8')) as { stim: string; circuits: Record<string, { text: string; qubits: number; amplitudes?: [number, number][]; support?: number[] }> }
  const ran = (name: string, extra: object = {}) => call('circuit', { stim: fixture.circuits[name]!.text, ...extra }) as { result?: { structuredContent: any; isError?: boolean }; error?: unknown }
  for (const [name, c] of Object.entries(fixture.circuits)) {
    if (!c.amplitudes) continue
    const s = ran(name).result!.structuredContent as { amplitudes: { re: number; im: number }[] }
    // Stim computes its state vector in single precision, so the two agree to the 1e-6 a 32-bit float resolves
    const near = (a: number, b: number) => Math.abs(a - b) < 1e-6
    // a tableau fixes a state up to a global phase, which changes no probability (CirqBridge.global_phase_invisible): the phase is read at
    // Stim's first nonzero amplitude and every amplitude must agree under it
    const k = c.amplitudes.findIndex(([re, im]) => Math.hypot(re, im) > 1e-9), [sr, si] = c.amplitudes[k]!, q = s.amplitudes[k]!
    const norm = sr * sr + si * si, phase = { re: (q.re * sr + q.im * si) / norm, im: (q.im * sr - q.re * si) / norm }
    assert.ok(near(Math.hypot(phase.re, phase.im), 1), `${name}: a phase of modulus one`)
    c.amplitudes.forEach(([re, im], i) => {
      const want = { re: re * phase.re - im * phase.im, im: re * phase.im + im * phase.re }
      assert.ok(near(s.amplitudes[i]!.re, want.re) && near(s.amplitudes[i]!.im, want.im), `${name}[${i}]`)
    })
  }
  for (const [name, c] of Object.entries(fixture.circuits)) {
    if (!c.support) continue
    const sampled = ran(name, { repetitions: 64 }).result!.structuredContent as { key: string; histogram: Record<string, number> }
    assert.deepEqual(Object.keys(sampled.histogram).map(Number).filter((k) => !c.support!.includes(k)), [], name)
  }
  const refused = ran('noise-refused')
  assert.ok(refused.result?.isError || 'error' in (refused as object))
  assert.match(JSON.stringify(refused), /DEPOLARIZE1/)
})
/** ISO/IEC/IEEE 29119-3 test case. Identifier: a fermion operator as OpenFermion prints it maps on the chemistry door to the Pauli strings OpenFermion's own jordan_wigner gives, the anticommutator to the identity and a squared ladder to nothing. */
test('a fermion operator as OpenFermion prints it maps on the chemistry door to the Pauli strings OpenFermion\'s own jordan_wigner gives, the anticommutator to the identity and a squared ladder to nothing', () => {
  // the fixture is OpenFermion's own output (openfermion.json): each operator as str() prints it and the terms jordan_wigner gives
  const fixture = JSON.parse(readFileSync(new URL('./openfermion.json', import.meta.url), 'utf8')) as { openfermion: string; operators: Record<string, { text: string; terms: { paulis: [number, string][]; re: number; im: number }[] }> }
  for (const [name, o] of Object.entries(fixture.operators)) {
    const s = (call('chemistry-simulation', { fermion: o.text }) as { result: { structuredContent: { terms: { label: string; coefficient: number; imaginary: number }[] } } }).result.structuredContent
    const want = o.terms.map((t) => ({ label: t.paulis.length ? t.paulis.map(([i, p]) => `${p}${i}`).join('') : 'I', re: t.re, im: t.im })).sort((a, b) => (a.label < b.label ? -1 : a.label > b.label ? 1 : 0))
    assert.deepEqual(s.terms.map((t) => t.label), want.map((t) => t.label), name)
    s.terms.forEach((t, i) => assert.ok(Math.abs(t.coefficient - want[i]!.re) < 1e-12 && Math.abs(t.imaginary - want[i]!.im) < 1e-12, `${name}: ${t.label}`))
  }
  // the canonical relations the transform keeps, as OpenFermion computes them: {a, a†} is the identity and a a is nothing
  assert.deepEqual(fixture.operators.anticommutator!.terms.map((t) => [t.paulis.length, t.re]), [[0, 1]])
  assert.deepEqual(fixture.operators.square!.terms, [])
  // and the kernel holds them for every mode, each on Lean's standard axioms alone
  const kernel = new Map(THEOREMS.map((t) => [t.key, t]))
  for (const key of ['FermionBridge.anticommutator_expand', 'FermionBridge.square_expand', 'FermionBridge.ladder_anticommute', 'FermionBridge.ladder_square_zero']) {
    const t = kernel.get(key)
    assert.ok(t, key)
    assert.deepEqual(t!.axioms.filter((a: string) => !['propext', 'Classical.choice', 'Quot.sound'].includes(a)), [], key)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a circuit in qsim's own text format runs on the circuit door to the amplitudes qsim's own qsim_amplitudes computes, every rotation's global phase carried, and a gate the door does not compute is refused. */
test('a circuit in qsim\'s own text format runs on the circuit door to the amplitudes qsim\'s own qsim_amplitudes computes, every rotation\'s global phase carried, and a gate the door does not compute is refused', () => {
  // the fixture is qsim's own output (qsim.json): each circuit as qsim reads it and the amplitude of every bitstring, character j qubit j
  const fixture = JSON.parse(readFileSync(new URL('./qsim.json', import.meta.url), 'utf8')) as { qsim: string; circuits: Record<string, { text: string; amplitudes: { bits: string; re: number; im: number }[] }> }
  for (const [name, c] of Object.entries(fixture.circuits)) {
    if (name.endsWith('-refused')) continue
    const s = (call('circuit', { qsim: c.text }) as { result: { structuredContent: { amplitudes: { re: number; im: number }[] } } }).result.structuredContent
    assert.equal(s.amplitudes.length, c.amplitudes.length, name)
    // the door orders amplitudes as Cirq does, qubit 0 the most significant bit, so a bitstring read left to right is its index; qsim
    // computes in single precision
    for (const a of c.amplitudes) {
      const z = s.amplitudes[parseInt(a.bits, 2)]!
      assert.ok(Math.abs(z.re - a.re) < 1e-6 && Math.abs(z.im - a.im) < 1e-6, `${name} ${a.bits}: ${z.re} ${z.im} against ${a.re} ${a.im}`)
    }
  }
  // iSWAP is not one of the door's gates: the call is refused by qsim's own name, never approximated
  const refused = call('circuit', { qsim: fixture.circuits['iswap-refused']!.text })
  assert.ok((refused as { result?: { isError?: boolean } }).result?.isError || 'error' in (refused as object), JSON.stringify(refused).slice(0, 200))
  assert.match(JSON.stringify(refused), /gate is is not/)
  // the reading rests on theorems the kernel holds, each on Lean's standard axioms alone
  const kernel = new Map(THEOREMS.map((t) => [t.key, t]))
  for (const key of ['QsimBridge.rotation_phase', 'CirqBridge.shift_phase', 'CirqBridge.involution_pow_zero', 'CirqBridge.global_phases_add']) {
    const t = kernel.get(key)
    assert.ok(t, key)
    assert.deepEqual(t!.axioms.filter((a: string) => !['propext', 'Classical.choice', 'Quot.sound'].includes(a)), [], key)
  }
})
/** ISO/IEC/IEEE 29119-3 test case. Identifier: a circuit as cirq.to_json writes it is counted on the fault-tolerant door as Qualtran's own QECGatesCost counts it, and a power of Z at three or five quarter turns is one T where Qualtran keeps a rotation. */
test('a circuit as cirq.to_json writes it is counted on the fault-tolerant door as Qualtran\'s own QECGatesCost counts it, and a power of Z at three or five quarter turns is one T where Qualtran keeps a rotation', () => {
  // the fixture is Qualtran's own output (qualtran.json): each circuit through Qualtran's Cirq interop, costed by QECGatesCost and QubitCount
  type Counts = { t: number; toffoli: number; clifford: number; rotation: number }
  const fixture = JSON.parse(readFileSync(new URL('./qualtran.json', import.meta.url), 'utf8')) as { qualtran: string; circuits: Record<string, { cirq: unknown; qubits: number; counts: Counts }> }
  for (const [name, c] of Object.entries(fixture.circuits)) {
    const r = (call('fault-tolerant-design', { cirq: c.cirq }) as { result: { structuredContent: { circuits: { count: { qubits: number; clifford: number; tCountBy: { t: number; toffoli: number; controlled_s: number }; rotations: { count: number }[] } }[] } } }).result.structuredContent.circuits[0]!.count
    const rotations = r.rotations.reduce((s, g) => s + g.count, 0)
    assert.equal(r.qubits, c.qubits, `${name}: qubits`)
    // at three and five quarter turns the T stands beside a Clifford (S·T, Z·T), which the door counts with the others
    assert.equal(r.clifford, c.counts.clifford + (name === 'three-quarter-turns' ? c.counts.rotation : 0), `${name}: clifford`)
    // the door spells a Toffoli as its seven T gates, Qualtran counts the Toffoli itself
    assert.equal(r.tCountBy.toffoli, 7 * c.counts.toffoli, `${name}: toffoli`)
    if (name === 'three-quarter-turns') {
      // Z^¾ = S·T and Z^{5/4} = Z·T (QualtranBridge.z_powers_add): each of Qualtran's two rotations here is one T on the door
      assert.equal(r.tCountBy.t, c.counts.t + c.counts.rotation, `${name}: t`)
      assert.equal(rotations, 0, `${name}: rotations`)
    } else {
      assert.equal(r.tCountBy.t, c.counts.t, `${name}: t`)
      assert.equal(rotations, c.counts.rotation, `${name}: rotations`)
    }
  }
  const kernel = new Map(THEOREMS.map((t) => [t.key, t]))
  const t = kernel.get('QualtranBridge.z_powers_add')
  assert.ok(t, 'QualtranBridge.z_powers_add')
  assert.deepEqual(t!.axioms.filter((a: string) => !['propext', 'Classical.choice', 'Quot.sound'].includes(a)), [], 'QualtranBridge.z_powers_add')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Shor's circuit for 15 and 7, its multiplications decomposed and written as OpenQASM 2.0, runs on the circuit door to the state the simulator gives the circuit itself, and fault-tolerant-design counts it with no gate left whole. */
test('Shor\'s circuit for 15 and 7, its multiplications decomposed and written as OpenQASM 2.0, runs on the circuit door to the state the simulator gives the circuit itself, and fault-tolerant-design counts it with no gate left whole', () => {
  const circuit = shorCircuit(15, 7, { decompose: true })
  const unmeasured = new Circuit().append(circuit.operations.filter((op) => op.kind !== 'measure'))
  const direct = new Simulator().simulate(unmeasured).amplitudes
  const qasm = circuitQasm(unmeasured)
  const door = (call('circuit', { qasm }) as { result: { structuredContent: { amplitudes: { re: number; im: number }[] } } }).result.structuredContent.amplitudes
  assert.equal(door.length, direct.length)
  door.forEach((z, k) => assert.ok(Math.abs(z.re - direct[k]![0]) < 1e-9 && Math.abs(z.im - direct[k]![1]) < 1e-9, `amplitude ${k}`))
  const design = (call('fault-tolerant-design', { circuit: 'shor', N: 15, a: 7 }) as { result: { structuredContent: { circuits: { name: string; count: { undecomposed: unknown[]; tCountBy: { toffoli: number }; qubits: number } }[] } } }).result.structuredContent.circuits
  const shor = design.find((c) => c.name.startsWith('shor'))!
  assert.deepEqual(shor.count.undecomposed, [])
  assert.equal(shor.count.tCountBy.toffoli, 70)
  assert.equal(shor.count.qubits, 14)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: fault-tolerant-design and algorithm take N and a as lists (a also 'all', paged), one entry per variant: small ones built or run, large ones priced by shorCost, the rest settled classically with the reason. */
test('fault-tolerant-design and algorithm take N and a as lists (a also \'all\', paged), one entry per variant: small ones built or run, large ones priced by shorCost, the rest settled classically with the reason', () => {
  const rsa100 = '1522605027922533360535618378132637429718068114961380688657908494580122963258952897654000350692006139'
  type Count = { qubits: number; tCount: number; counted?: string; tCountBy?: { toffoli: number } }
  type Design = { circuits: { name: string; count: Count }[]; variants: { N: string; a: string; quantum: boolean; reason?: string; factors?: string[] }[]; total: string; more: boolean; costs?: unknown }
  const design = (call('fault-tolerant-design', { circuit: 'shor', N: [15, 16, rsa100], a: [2, 7] }) as { result: { structuredContent: Design } }).result.structuredContent
  assert.equal(design.variants.length, 6, 'every N with every a')
  assert.deepEqual(design.variants.filter((v) => !v.quantum).map((v) => [v.N, v.a, v.reason, v.factors]), [['16', '2', 'even', ['2', '8']], ['16', '7', 'even', ['2', '8']]])
  assert.deepEqual(design.circuits.map((c) => c.name), ['shor N=15 a=2 t=8', 'shor N=15 a=7 t=8', `shor N=${rsa100} a=2 t=660`, `shor N=${rsa100} a=7 t=660`])
  assert.equal(design.circuits[1]!.count.tCountBy!.toffoli, 70, 'N = 15, a = 7 is the circuit built, as the single call counts it')
  const priced = design.circuits[2]!.count
  assert.equal(priced.counted, 'formula', 'RSA-100 is priced, not built')
  assert.equal(priced.qubits, shorCost(BigInt(rsa100), 2n).qubits)
  assert.equal(priced.tCount, shorCost(BigInt(rsa100), 2n).tCount)
  assert.ok(design.costs, 'the gate costs are said once')
  type Algorithm = { variants: { N: string; a: string; quantum: boolean; reason?: string }[]; rows: string[][]; total: string; more: boolean }
  const algorithm = (call('algorithm', { name: 'shor', N: [15, 13], a: 'all', limit: 3, repetitions: 12 }) as { result: { structuredContent: Algorithm } }).result.structuredContent
  assert.deepEqual(algorithm.variants.map((v) => `${v.N}:${v.a}:${v.quantum ? 'quantum' : v.reason}`), ['15:2:quantum', '15:3:a shares a factor with N', '15:4:quantum', '13:2:prime', '13:3:prime', '13:4:prime'])
  assert.deepEqual([algorithm.total, algorithm.more], ['22', true], '12 values of a for 15 and 10 for 13, three of each shown')
  assert.deepEqual(algorithm.rows[0]!.slice(6), ['4', '3 × 5'], '15 and 2: order 4, factors 3 and 5')
  assert.deepEqual(algorithm.rows[2]!.slice(6), ['2', '3 × 5'], '15 and 4: order 2, factors 3 and 5')
  // with qasm a variant within the bounds carries its decomposed circuit for a backend outside the tree, and counts read that backend back
  type Carried = { variants: { N: string; a: string; counting: number; bounds: string[]; qasm?: string; result: { order: number | null; factors: number[] | null; referenceOrder: number | null; idealShare: number; chanceShare: number } | null }[] }
  const carried = (call('algorithm', { name: 'shor', N: [15, rsa100], a: 7, counting: [6, 8], qasm: true }) as { result: { structuredContent: Carried } }).result.structuredContent.variants
  assert.deepEqual(carried.map((v) => [v.N === rsa100 ? 'rsa100' : v.N, v.counting, v.qasm === undefined, v.bounds.length > 0]), [['15', 6, false, false], ['15', 8, false, false], ['rsa100', 6, true, true], ['rsa100', 8, true, true]])
  assert.equal(carried[1]!.qasm, circuitQasm(shorCircuit(15, 7, { decompose: true, counting: 8 })), 'the door carries the circuit circuitQasm writes')
  // the ideal answer for 15 and 7 at t = 8: the four phases 0, 1/4, 1/2, 3/4, written as Qiskit writes them (c[0] last)
  const counts = Object.fromEntries([0, 64, 128, 192].map((y) => [y.toString(2).padStart(8, '0').split('').reverse().join(''), 250]))
  const read = (call('algorithm', { name: 'shor', counts: [{ N: 15, a: 7, counting: 8, counts }] }) as { result: { structuredContent: Carried } }).result.structuredContent.variants[0]!.result!
  assert.deepEqual([read.order, read.factors, read.referenceOrder, read.idealShare, read.chanceShare], [4, [3, 5], 4, 1, 4 / 256])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a circuit in OpenQASM 2.0 runs on the circuit door to the state Cirq's own qasm importer and simulator give, its registers laid out in order, and a gate the door does not compute is refused. */
test('a circuit in OpenQASM 2.0 runs on the circuit door to the state Cirq\'s own qasm importer and simulator give, its registers laid out in order, and a gate the door does not compute is refused', () => {
  // the fixture is Cirq's own output (qasm.json): each circuit through cirq.contrib.qasm_import and cirq.final_state_vector, in Cirq's order
  const fixture = JSON.parse(readFileSync(new URL('./qasm.json', import.meta.url), 'utf8')) as { cirq: string; circuits: Record<string, { text: string; qubits: string[]; amplitudes: { re: number; im: number }[] }> }
  for (const [name, c] of Object.entries(fixture.circuits)) {
    if (name.endsWith('-refused')) continue
    const s = (call('circuit', { qasm: c.text }) as { result: { structuredContent: { amplitudes: { re: number; im: number }[] } } }).result.structuredContent
    assert.equal(s.amplitudes.length, c.amplitudes.length, name)
    c.amplitudes.forEach((a, k) => assert.ok(Math.abs(s.amplitudes[k]!.re - a.re) < 1e-12 && Math.abs(s.amplitudes[k]!.im - a.im) < 1e-12, `${name} ${k}: ${JSON.stringify(s.amplitudes[k])} against ${JSON.stringify(a)}`))
  }
  // an angle is read as OpenQASM writes it, pi and arithmetic included: rz(pi/2) is rz(1.5707963…)
  const written = (call('circuit', { qasm: 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[1];\nh q[0];\nrz(-(pi/4)*2) q;\n' }) as { result: { structuredContent: { amplitudes: { re: number; im: number }[] } } }).result.structuredContent.amplitudes
  const decimal = (call('circuit', { qasm: 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[1];\nh q[0];\nrz(-1.5707963267948966) q[0];\n' }) as { result: { structuredContent: { amplitudes: { re: number; im: number }[] } } }).result.structuredContent.amplitudes
  written.forEach((z, k) => assert.ok(Math.abs(z.re - decimal[k]!.re) < 1e-12 && Math.abs(z.im - decimal[k]!.im) < 1e-12, `angle ${k}`))
  // u3 is not one of the door's gates: the call is refused by its OpenQASM name, never approximated
  const refused = call('circuit', { qasm: fixture.circuits['u3-refused']!.text })
  assert.ok((refused as { result?: { isError?: boolean } }).result?.isError || 'error' in (refused as object), JSON.stringify(refused).slice(0, 200))
  assert.match(JSON.stringify(refused), /gate u3 is not/)
  const kernel = new Map(THEOREMS.map((t) => [t.key, t]))
  for (const key of ['QasmBridge.registers_flatten', 'CirqBridge.shift_phase', 'CirqBridge.involution_pow_zero']) {
    const t = kernel.get(key)
    assert.ok(t, key)
    assert.deepEqual(t!.axioms.filter((a: string) => !['propext', 'Classical.choice', 'Quot.sound'].includes(a)), [], key)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a ReCirq QAOA problem, its graph as networkx writes it, is answered on the algorithm door by the energy ReCirq's own exact simulation gives at each of its angles. */
test('a ReCirq QAOA problem, its graph as networkx writes it, is answered on the algorithm door by the energy ReCirq\'s own exact simulation gives at each of its angles', () => {
  // the fixture is ReCirq's own output (recirq.json): problems from its SK and 3-regular generators, each graph as node_link_data, and
  // the p = 1 energies exact_qaoa_values_on_grid computes over a grid of gamma and beta
  const fixture = JSON.parse(readFileSync(new URL('./recirq.json', import.meta.url), 'utf8')) as { recirq: string; problems: Record<string, { graph: unknown; energies: { gamma: number; beta: number; energy: number }[] }> }
  let nonzero = 0
  for (const [name, p] of Object.entries(fixture.problems)) {
    for (const e of p.energies) {
      const r = (call('algorithm', { name: 'qaoa', recirq: { graph: p.graph, gamma: e.gamma, beta: e.beta } }) as { result: { structuredContent: { energy: number } } }).result.structuredContent
      assert.ok(Math.abs(r.energy - e.energy) < 1e-9, `${name} at γ=${e.gamma} β=${e.beta}: ${r.energy} against ${e.energy}`)
      if (Math.abs(e.energy) > 0.1) nonzero++
    }
  }
  // the grid reaches energies away from zero, so the agreement is not the trivial one at γ = 0 or β = 0
  assert.ok(nonzero >= 8, `nonzero energies: ${nonzero}`)
  const kernel = new Map(THEOREMS.map((t) => [t.key, t]))
  for (const key of ['RecirqBridge.ising_cut', 'CirqBridge.cirq_eigen_gate']) {
    const t = kernel.get(key)
    assert.ok(t, key)
    assert.deepEqual(t!.axioms.filter((a: string) => !['propext', 'Classical.choice', 'Quot.sound'].includes(a)), [], key)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a noisy circuit on the circuit door gives the probabilities and Pauli expectations Cirq's own DensityMatrixSimulator gives, in Cirq's order, line 0 the most significant qubit. */
test('a noisy circuit on the circuit door gives the probabilities and Pauli expectations Cirq\'s own DensityMatrixSimulator gives, in Cirq\'s order, line 0 the most significant qubit', () => {
  // the fixture is Cirq's own output (density.json): the door's noise, each channel after every gate on that gate's qubits, built
  // explicitly in Cirq and simulated by its DensityMatrixSimulator
  const fixture = JSON.parse(readFileSync(new URL('./density.json', import.meta.url), 'utf8')) as { cirq: string; cases: Record<string, { operations: unknown[]; noise: unknown[]; observables: Record<string, string>[]; probabilities: number[]; expectations: number[] }> }
  for (const [name, c] of Object.entries(fixture.cases)) {
    const r = (call('circuit', { operations: c.operations, noise: c.noise, observables: c.observables }) as { result: { structuredContent: { probabilities: number[]; expectations: number[] } } }).result.structuredContent
    assert.equal(r.probabilities.length, c.probabilities.length, name)
    c.probabilities.forEach((p, k) => assert.ok(Math.abs(r.probabilities[k]! - p) < 1e-12, `${name} probability ${k}: ${r.probabilities[k]} against ${p}`))
    c.expectations.forEach((e, k) => assert.ok(Math.abs(r.expectations[k]! - e) < 1e-12, `${name} expectation ${k}: ${r.expectations[k]} against ${e}`))
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the algorithm door's QFT and inverse QFT of |x> are the states Cirq's own cirq.qft gives, for inputs whose bits do not read the same both ways. */
test('the algorithm door\'s QFT and inverse QFT of |x> are the states Cirq\'s own cirq.qft gives, for inputs whose bits do not read the same both ways', () => {
  // the fixture is Cirq's own output (qft.json): |x> in Cirq's order, the first qubit the most significant bit, then cirq.qft or its inverse
  const fixture = JSON.parse(readFileSync(new URL('./qft.json', import.meta.url), 'utf8')) as { cirq: string; cases: { qubits: number; input: number; transform: string; amplitudes: { re: number; im: number }[] }[] }
  for (const c of fixture.cases) {
    const rows = (call('algorithm', { name: c.transform, qubits: c.qubits, input: c.input }) as { result: { structuredContent: { rows: string[][] } } }).result.structuredContent.rows
    // a row writes its amplitude to four places as re ± im i
    rows.forEach(([, amplitude], k) => {
      const [, re = '', sign = '', im = ''] = /^(-?[\d.]+) ([+−]) ([\d.]+)i$/.exec(amplitude!) ?? []
      const z = { re: Number(re), im: (sign === '−' ? -1 : 1) * Number(im) }
      const want = c.amplitudes[k]!
      assert.ok(Math.abs(z.re - want.re) < 5e-5 && Math.abs(z.im - want.im) < 5e-5, `${c.transform} n=${c.qubits} x=${c.input} at ${k}: ${amplitude} against ${want.re} ${want.im}`)
    })
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a ledger is read with every aspect exposed: held by the kernel, witnessed by a computation its example proves, or an underclaim carried on, and never called false. */
test('a ledger is read with every aspect exposed: held by the kernel, witnessed by a computation its example proves, or an underclaim carried on, and never called false', () => {
  const s = ledgerCheck([{ witness: 'groverSize_eq_two_pow', claimed: 'Kernel Accepted' }, { witness: 'cloningFidelity', claimed: 'Kernel Accepted' }, { witness: 'vqeAnsatz_eq_mul', claimed: 'Kernel Accepted' }, { witness: 'relation_7 / groverSize_eq_two_pow' }, { claimed: 'Repository Source' }, { witness: 'cliffordOrder' }])
  assert.deepEqual([s.total, s.held, s.witnessed, s.underclaimed], [6, 2, 2, 1])
  assert.deepEqual(s.rows.map((r) => r.status), ['held', 'witnessed', 'underclaimed', 'held', 'unnamed', 'witnessed'])
  // a claim of kernel acceptance for a computation is shown as what it is: witnessed through its example's theorem, the name itself no theorem
  assert.deepEqual([s.rows[1].kernel, s.rows[1].aspects.map((a) => [a.via, a.theorem, a.example])], [false, [['example', 'textbook_no_cloning', 'algorithm-no-cloning']]])
  // every aspect, not the first: cliffordOrder is witnessed by Eastin-Knill and by its own clay walk
  assert.deepEqual(s.rows[5].aspects.map((a) => a.example).sort(), ['algorithm-eastin-knill', 'clay-walk-cliffordorder'])
  // text that merely names a witness binds nothing: the ledger example's own words do not witness vqeAnsatz_eq_mul
  assert.deepEqual([s.rows[2].aspects, s.rows[2].next?.tool], [[], 'leads'])
  assert.ok(!s.rows.some((r) => 'misclaimed' in r), 'no row is called false')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: textbook { cross } answers the same whether true arrives as a boolean or as the string a page block or an MCP client sends. */
test('textbook { cross } answers the same whether true arrives as a boolean or as the string a page block or an MCP client sends', () => {
  const as = (cross: unknown) => (call('textbook', { cross }) as { result?: { structuredContent?: { cross: unknown; total: number; address: string; holds: boolean } } }).result?.structuredContent
  const b = as(true), s = as('true')
  assert.equal(b?.holds, true)
  assert.ok((b?.total ?? 0) > 0)
  assert.deepEqual([s?.cross, s?.total, s?.address, s?.holds], [true, b?.total, b?.address, true])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the software door plans the quantumlib notebooks as requests, and computes each adapter's emulated and verified from the published examples it compares, each comparison sealed. */
test('the software door plans the quantumlib notebooks as requests, and computes each adapter\'s emulated and verified from the published examples it compares, each comparison sealed', () => {
  const planCall = call('software', { examples: true })
  assert.ok('result' in planCall)
  const plan = (planCall.result as { structuredContent: { requestList: { url: string; method: string }[] } }).structuredContent
  assert.ok(plan.requestList.length > 0 && plan.requestList.every((q) => q.method === 'GET' && q.url.startsWith('https://raw.githubusercontent.com/quantumlib/')))
  assert.ok('error' in call('software', { examples: true, answers: [] }))
  const swCall = call('software', {})
  assert.ok('result' in swCall)
  const sw = (swCall.result as { structuredContent: { tools: { name: string; examples: number; agreed: number; emulated: boolean | null; verified: boolean }[]; allEmulated: boolean; examples: { compared: number; agreed: number; disagreed: number; comparisons: { agrees: boolean; address: string; sealed: boolean }[] } } }).structuredContent
  assert.equal(sw.examples.compared, sw.examples.agreed + sw.examples.disagreed)
  assert.ok(sw.examples.comparisons.every((c) => c.sealed && typeof c.address === 'string'))
  for (const t of sw.tools) assert.equal(t.emulated, t.examples ? t.agreed === t.examples : null)
  assert.ok(sw.tools.every((t) => !t.verified || t.emulated === true))
  assert.equal(sw.allEmulated, sw.tools.every((t) => t.emulated === true))
  // every published example in the Cirq interop notebook (Cirq JSON, OpenQASM 2.0 and OpenQASM 3.0) agrees with the diagram Cirq prints
  assert.deepEqual(sw.examples.comparisons.map((c) => c.agrees), [true, true, true])
  // OpenQASM 3.0 scalar and indexed declarations plus assignment measurements compute the exact state and readout
  const qasm3Src = 'OPENQASM 3.0;\ninclude "stdgates.inc";\nqubit q;\nbit c;\nx q;\nc = measure q;\n'
  const qasm3 = call('circuit', { qasm: qasm3Src }) as { result?: { structuredContent?: { amplitudes?: { re: number; im: number }[] } } }
  assert.equal(qasm3.result?.structuredContent?.amplitudes?.[1]?.re, 1)
  const qasm3Sampled = call('circuit', { qasm: qasm3Src, repetitions: 4 }) as { result?: { structuredContent?: { histogram?: Record<string, number> } } }
  assert.deepEqual(qasm3Sampled.result?.structuredContent?.histogram, { 1: 4 })
})

// ── THE COMPUTERS. Each fixture is the machine's own SDK at work: the program as the machine accepts it and the state vector its SDK
// computes (ibm.json: Qiskit reading IBM's qelib1.inc text; quantinuum.json: pytket compiling to Quantinuum's native gates; ionq.json:
// qiskit_ionq's converter and IonQ's gate matrices; rigetti.json: pyquil's program_unitary), in this core's order, nonzero amplitudes only.
type ComputerFixture = { circuits: Record<string, { text?: string; program?: unknown; qubits?: number; amplitudes?: [number, number, number][]; shots?: number; records?: { bits: Record<string, number>; probability: number }[] }> }
const computerFixture = (name: string) => JSON.parse(readFileSync(new URL(`./${name}.json`, import.meta.url), 'utf8')) as ComputerFixture
/** the largest distance between the door's amplitudes and the SDK's, over every basis state */
const computerError = (tool: string, input: string, given: unknown, expected: [number, number, number][], qubits: number): number => {
  const reply = call(tool, { [input]: given }) as { result?: { structuredContent?: { amplitudes: { re: number; im: number }[] }; isError?: boolean } }
  assert.ok(!reply.result?.isError, `${tool}: ${JSON.stringify(reply).slice(0, 300)}`)
  const got = reply.result!.structuredContent!.amplitudes
  assert.equal(got.length, 2 ** qubits, `${tool}: ${got.length} amplitudes for ${qubits} qubits`)
  const want = new Map(expected.map(([k, re, im]) => [k, { re, im }]))
  let largest = 0
  got.forEach((z, k) => { const w = want.get(k) ?? { re: 0, im: 0 }; largest = Math.max(largest, Math.hypot(z.re - w.re, z.im - w.im)) })
  return largest
}
for (const [tool, input, file] of [['ibm', 'qasm', 'ibm'], ['quantinuum', 'qasm', 'quantinuum'], ['ionq', 'program', 'ionq'], ['rigetti', 'quil', 'rigetti']] as const) {
  /** ISO/IEC/IEEE 29119-3 test case. Identifier: each published program the machine's SDK runs is answered on the machine's tool by the amplitudes that SDK computes. */
  test(`${tool}: each published program the machine's SDK runs is answered on the ${tool} tool by the amplitudes that SDK computes`, () => {
    const fixture = computerFixture(file)
    let ran = 0
    for (const [name, c] of Object.entries(fixture.circuits)) {
      if (!c.amplitudes) continue
      const error = computerError(tool, input, c.program ?? c.text, c.amplitudes, c.qubits!)
      assert.ok(error < 1e-9, `${tool} ${name}: largest amplitude error ${error}`)
      ran++
    }
    assert.ok(ran >= 5, `${tool}: ${ran} programs ran`)
    // a program with classical control or reset is answered by every record it can make with its Born probability, and each agrees with the
    // distribution the machine's reference simulator sampled, within five standard errors of its shots (ISO/IEC Guide 98-3, coverage k = 5)
    for (const [name, c] of Object.entries(fixture.circuits)) {
      if (!c.records) continue
      const r = call(tool, { [input]: c.text }) as { result: { structuredContent: { record: string[]; records: { bits: string; probability: number }[] } } }
      const { record, records } = r.result.structuredContent
      const names = record.map((k) => k.replace(/#\d+$/, '')), got = new Map<string, number>(), want = new Map<string, number>()
      for (const x of records) got.set(x.bits, (got.get(x.bits) ?? 0) + x.probability)
      for (const x of c.records) { const k = names.map((n) => x.bits[n]).join(''); want.set(k, (want.get(k) ?? 0) + x.probability) }
      assert.ok(Math.abs([...got.values()].reduce((a, b) => a + b, 0) - 1) < 1e-9, `${tool} ${name}: the records' probabilities add to one`)
      for (const k of new Set([...got.keys(), ...want.keys()])) {
        const p = want.get(k) ?? 0, error = Math.sqrt(Math.max(p * (1 - p), 1 / c.shots!) / c.shots!)
        assert.ok(Math.abs((got.get(k) ?? 0) - p) < 5 * error, `${tool} ${name}: record ${k} has probability ${got.get(k) ?? 0}, the SDK sampled ${p}`)
      }
      ran++
    }
  })
}

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a measurement is computed where it stands, never refused, and a record conditions later gates. */
test('a measurement is computed where it stands, never refused, and a record conditions later gates', () => {
  const records = (name: string, args: unknown) => {
    const r = call(name, args) as { result: { isError?: boolean; structuredContent: { records?: { bits: string; probability: number }[]; histogram?: Record<string, number> } } }
    assert.ok(!r.result.isError, `${name} ${JSON.stringify(args).slice(0, 80)} is computed`)
    return r.result.structuredContent
  }
  const exact = (name: string, args: unknown) => Object.fromEntries((records(name, args).records ?? []).filter((x) => x.probability > 1e-12).map((x) => [x.bits, Math.round(x.probability * 1e9) / 1e9]))
  // Stim's classical control, inverted record, gate after measurement, reset and the X basis, each as Stim computes it
  assert.deepEqual(records('circuit', { stim: 'X 0\nM 0\nCX rec[-1] 1\nM 1\n', repetitions: 4 }).histogram, { 3: 4 })
  assert.deepEqual(records('circuit', { stim: 'X 0\nM !0\n', repetitions: 4 }).histogram, { 0: 4 })
  assert.deepEqual(exact('circuit', { stim: 'X 0\nM 0\nX 0\nM 0\n' }), { 10: 1 })
  assert.deepEqual(exact('circuit', { stim: 'X 0\nR 0\nM 0\n' }), { 0: 1 })
  assert.deepEqual(exact('circuit', { stim: 'H 0\nM 0\nH 0\nM 0\n' }), { '00': 0.25, '01': 0.25, 10: 0.25, 11: 0.25 })
  // a sweep bit the call does not set reads 0, as Stim reads it, so its gate does not act
  assert.deepEqual(records('circuit', { stim: 'CX sweep[0] 1\nM 1\n', repetitions: 4 }).histogram, { 0: 4 })
  // qsim's m and OpenQASM's measure where they stand; OpenQASM's reset and if (c == n)
  assert.deepEqual(exact('circuit', { qsim: '1\n0 x 0\n1 m 0\n2 x 0\n3 m 0\n' }), { 10: 1 })
  assert.deepEqual(exact('circuit', { qasm: 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[1];\ncreg c[1];\nx q[0];\nmeasure q[0] -> c[0];\nx q[0];\nmeasure q[0] -> c[0];\n' }), { 0: 1 })
  assert.deepEqual(exact('circuit', { qasm: 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[1];\ncreg c[1];\nx q[0];\nreset q[0];\nmeasure q[0] -> c[0];\n' }), { 0: 1 })
  assert.deepEqual(exact('ibm', { qasm: 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[2];\ncreg c[2];\nh q[0];\nmeasure q[0] -> c[0];\nif(c==1) x q[1];\nmeasure q[1] -> c[1];\n' }), { '00': 0.5, 11: 0.5 })
  // Quil's RESET and a forward JUMP-UNLESS, the statements it skips run when the bit is 1
  assert.deepEqual(exact('rigetti', { quil: 'DECLARE ro BIT[2]\nH 0\nMEASURE 0 ro[0]\nJUMP-UNLESS @end ro[0]\nX 1\nLABEL @end\nMEASURE 1 ro[1]\n' }), { '00': 0.5, 11: 0.5 })
  assert.deepEqual(exact('rigetti', { quil: 'DECLARE ro BIT[1]\nX 0\nRESET 0\nMEASURE 0 ro[0]\n' }), { 0: 1 })
  // Cirq's invert_mask and ClassicallyControlledOperation: X on q1 when the recorded (inverted) m is 1
  const op = (gate: unknown, x: number) => ({ cirq_type: 'GateOperation', gate, qubits: [{ cirq_type: 'LineQubit', x }] })
  const H = { cirq_type: 'HPowGate', exponent: 1, global_shift: 0 }
  const cc = { cirq_type: 'Circuit', moments: [
    { cirq_type: 'Moment', operations: [op(H, 0)] },
    { cirq_type: 'Moment', operations: [op({ cirq_type: 'MeasurementGate', num_qubits: 1, key: 'm', invert_mask: [true] }, 0)] },
    { cirq_type: 'Moment', operations: [{ cirq_type: 'ClassicallyControlledOperation', conditions: [{ cirq_type: 'KeyCondition', key: { cirq_type: 'MeasurementKey', name: 'm', path: [] }, index: -1 }], sub_operation: { cirq_type: 'SingleQubitPauliStringGateOperation', pauli: { cirq_type: '_PauliX', exponent: 1, global_shift: 0 }, qubit: { cirq_type: 'LineQubit', x: 1 } } }] },
    { cirq_type: 'Moment', operations: [op({ cirq_type: 'MeasurementGate', num_qubits: 1, key: 'z', invert_mask: [] }, 1)] },
  ] }
  assert.deepEqual(exact('circuit', { cirq: cc }), { '00': 0.5, 11: 0.5 })
  const refused = (name: string, args: unknown, why: RegExp) => {
    const r = call(name, args) as { result?: { isError?: boolean } }
    assert.ok(r.result?.isError || 'error' in (r as object), `${name} ${JSON.stringify(args).slice(0, 80)} is refused`)
    assert.match(JSON.stringify(r), why)
  }
  // qsim text outside qsim's grammar, found answered wrongly by qsim-qpu's probes
  refused('circuit', { qsim: '1\n0 rx 0\n' }, /rx is missing its angle/)
  refused('circuit', { qsim: '1\n0 h 3\n' }, /h names qubit 3 outside the register of 1/)
  refused('circuit', { qsim: '0 h 0\n' }, /is not the register's size/)
  // a payload that is not a circuit is refused, where it once counted as an empty one
  refused('circuit', { cirq: { a: { cirq_type: 'Circuit', moments: [] } } }, /is not a circuit as cirq\.to_json writes one/)
  // OpenFermion text that does not parse is refused, where it once mapped to the zero operator
  refused('chemistry-simulation', { fermion: 'garbage [[[' }, /is not written as OpenFermion prints one/)
  // and what does parse is computed: a FrozenCircuit in its VAL wrapper is the circuit it wraps, and (0.5+0j) is 0.5
  const h = { cirq_type: 'GateOperation', gate: { cirq_type: 'HPowGate', exponent: 1.0, global_shift: 0.0 }, qubits: [{ cirq_type: 'LineQubit', x: 0 }] }
  const frozen = call('circuit', { cirq: JSON.stringify({ cirq_type: 'VAL', key: 0, val: { cirq_type: 'FrozenCircuit', moments: [{ cirq_type: 'Moment', operations: [h] }] } }) }) as { result: { structuredContent: { amplitudes: { re: number }[] } } }
  assert.deepEqual(frozen.result.structuredContent.amplitudes.map((z) => Math.round(z.re * 1e12) / 1e12), [Math.round(Math.SQRT1_2 * 1e12) / 1e12, Math.round(Math.SQRT1_2 * 1e12) / 1e12])
  const terms = (text: string) => JSON.stringify((call('chemistry-simulation', { fermion: text }) as { result: { structuredContent: { terms: unknown } } }).result.structuredContent.terms)
  assert.equal(terms('(0.5+0j) [1^ 0]\n'), terms('0.5 [1^ 0]\n'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the computers benchmark holds every machine to its own SDK, each agreeing to better than 1e-9 over every basis state, and counts what it refused and what the SDK could not write. */
test('the computers benchmark holds every machine to its own SDK, each agreeing to better than 1e-9 over every basis state', async () => {
  const { computersBenchmark } = await import('./index.ts')
  const rows = computersBenchmark()
  assert.deepEqual(rows.map((r) => r.computer), ['ibm', 'quantinuum', 'ionq', 'rigetti'])
  for (const r of rows) {
    assert.ok(r.agrees && r.programs >= 5, `${r.computer}: ${JSON.stringify(r)}`)
    assert.ok(r.largestErrorDecade === null || r.largestErrorDecade <= -9, `${r.computer}: decade ${r.largestErrorDecade}`)
    assert.match(r.sdk, /\d/, `${r.computer}: the SDK and its version`)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an example replayed against its own check answers a verdict in every case: a door that fails and a check that throws are the reason it is not as documented, never an error of the replay. */
test('an example replayed against its own check answers a verdict in every case: a door that fails and a check that throws are the reason it is not as documented, never an error of the replay.', () => {
  const held = { id: 'held', tool: 'door', arguments: {}, expect: (s: { n: number }) => (s.n === 1 ? null : 'n is not 1') }
  assert.deepEqual(replayExample(held, () => ({ result: { structuredContent: { n: 1 } } })), { asDocumented: true, why: null, result: { n: 1 } })
  assert.deepEqual(replayExample(held, () => ({ result: { structuredContent: { n: 2 } } })), { asDocumented: false, why: 'n is not 1', result: { n: 2 } })
  assert.deepEqual(replayExample(held, () => ({ error: { message: 'the door failed' } })), { asDocumented: false, why: 'the door failed', result: null })
  assert.deepEqual(replayExample(held, () => { throw new Error('the door threw') }), { asDocumented: false, why: 'the door threw', result: null })
  const thrower = { id: 'thrower', tool: 'door', arguments: {}, expect: (s: { rows: unknown[] }) => (s.rows.length ? null : 'empty') }
  const thrown = replayExample(thrower, () => ({ result: { structuredContent: {} } }))
  assert.equal(thrown.asDocumented, false)
  assert.match(String(thrown.why), /length/)
  assert.deepEqual(thrown.result, {})
  // through the door: an example the tree holds is as documented, by the same verdict
  const r = call('textbook', { reuse: 'textbook-leads-index-keeps-run' })
  assert.ok('result' in r)
  const reused = (r.result as { structuredContent: { asDocumented: boolean; why: string | null } }).structuredContent
  assert.equal(reused.asDocumented, true)
  assert.equal(reused.why, null)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a page that opens a comment or a tag many times and closes none is read in a time that follows its length, and the sentences after it are still quoted. */
test('a page that opens a comment or a tag many times and closes none is read in a time that follows its length, and the sentences after it are still quoted', () => {
  const sentence = 'Eligible teams register before the first deadline of the year.'
  for (const mark of ['<!--', '<']) {
    const text = `<html><body><p>${mark.repeat(100000)}</p><p>${sentence}</p></body></html>`
    const began = performance.now()
    const s = structured<{ read: number; leads: { statement: string }[] }>(call('discover', { date: '2026-12-08', pages: ['https://example.org/long'], answers: [{ id: 'page:https://example.org/long', status: 200, text }] }))
    const took = performance.now() - began
    assert.equal(s.read, 1)
    assert.ok(s.leads[0]!.statement.includes(sentence), `${mark} repeated: the sentence after it is quoted`)
    assert.ok(took < 2000, `${mark} repeated 100000 times was read in ${Math.round(took)} ms`)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a circuit in kickmix text is read on the circuit door as kickmix's own documents state it, its instructions counted by name and its qubits, bits and registers named, and a line the format does not allow is refused by its number. */
test('a circuit in kickmix text is read on the circuit door as kickmix\'s own documents state it, its instructions counted by name and its qubits, bits and registers named, and a line the format does not allow is refused by its number', () => {
  type Read = { format: string; lines: number; instructions: number; counts: Record<string, number>; conditioned: number; qubits: number; bits: number; largestQubit: number | null; largestBit: number | null; largestRegister: number | null; registers: { id: number; name: string | null; qubits: number; bits: number }[] }
  const read = (kickmix: string) => structured<Read>(call('circuit', { kickmix }))
  // every one of the 21 instructions once or twice, with a comment, an indent, a blank line, conditions, a name with escapes and an exponent no float holds
  const all = [
    '# written for this test', 'REGISTER r1 "out \\Q1\\Q \\P \\B"   # the name is: out "1" # \\', 'APPEND_TO_REGISTER q0 r0', 'APPEND_TO_REGISTER b0 r1', '', '\t  X q0', 'CX q0 q1 if b2', 'CCX q0 q1 q2', 'Z q0', 'CZ q0 q1', 'CCZ q0 q1 q2',
    'Z_POW q3 -0.5', 'Z_POW q3 +1.50000000000000000000000000000000000000000000000000000000000000000001 if b0', 'NEG if b1', 'SWAP q0 q1', 'CSWAP q0 q1 q2', 'R q4', 'HMR q4 b0', 'BIT_INVERT b1', 'BIT_STORE0 b1 if b2', 'BIT_STORE1 b3',
    'PUSH_CONDITION if b0', 'POP_CONDITION', 'DEBUG_PRINT', 'DEBUG_PRINT q0 b0 r1 if b3', 'INFO_TAG "@enter:sub"  # é is allowed in a comment',
  ].join('\n')
  const s = read(all)
  assert.equal(s.format, 'kickmix')
  assert.equal(s.lines, 26)
  assert.equal(s.instructions, 24)
  // the names in the order kickmix's instructions document lists them, each with how often it was read
  assert.deepEqual(Object.entries(s.counts), [['X', 1], ['CX', 1], ['CCX', 1], ['Z', 1], ['CZ', 1], ['CCZ', 1], ['Z_POW', 2], ['NEG', 1], ['SWAP', 1], ['CSWAP', 1], ['R', 1], ['HMR', 1], ['BIT_INVERT', 1], ['BIT_STORE0', 1], ['BIT_STORE1', 1], ['PUSH_CONDITION', 1], ['POP_CONDITION', 1], ['REGISTER', 1], ['APPEND_TO_REGISTER', 2], ['DEBUG_PRINT', 2], ['INFO_TAG', 1]])
  // the counts by name add up to the instructions read (KickmixBridge.counts_sum)
  assert.equal(Object.values(s.counts).reduce((a, b) => a + b, 0), s.instructions)
  assert.equal(s.conditioned, 6)
  assert.deepEqual([s.qubits, s.largestQubit, s.bits, s.largestBit, s.largestRegister], [5, 4, 4, 3, 1])
  // a register is declared by REGISTER or by a member appended to it; r0 has no name
  assert.deepEqual(s.registers, [{ id: 0, name: null, qubits: 1, bits: 0 }, { id: 1, name: 'out "1" # \\', qubits: 0, bits: 1 }])
  // the registers listed are the ones named or given a member: REGISTER r2 lists r2 alone, and its number says kickmix holds r0 and r1 too, so a large number costs nothing
  assert.deepEqual([read('REGISTER r2').registers, read('REGISTER r2').largestRegister, read('REGISTER r4000000000').registers.length], [[{ id: 2, name: null, qubits: 0, bits: 0 }], 2, 1])
  // an empty text is a circuit of no instruction
  assert.deepEqual(read(''), { format: 'kickmix', lines: 0, instructions: 0, counts: {}, conditioned: 0, qubits: 0, bits: 0, largestQubit: null, largestBit: null, largestRegister: null, registers: [] })
  // a line may end with a carriage return, and the qubits are counted as named, never laid out as a state: two thousand of them answer at once
  assert.deepEqual([read('X q0\r\nCX q0 q1\r\n').instructions, read('CCX q0 q1 q1999').qubits, read('CCX q0 q1 q1999').largestQubit], [2, 3, 1999])
  // each refusal names the line and says why in a word, the word kickmix's own reader uses where it has one
  const refusals: [string, number, string][] = [
    ['X q0\nH q0', 2, 'unknown_operation'], ['x q0', 1, 'unknown_operation'], ['CX q0', 1, 'expected_a_qubit_id'], ['CX q0 b1', 1, 'expected_a_qubit_id'], ['CX q0 q0', 1, 'qubit_collision'], ['CSWAP q2 q1 q2', 1, 'qubit_collision'],
    ['X q0 q1', 1, 'unexpected_term'], ['X q0 if', 1, 'unexpected_term'], ['X q0 if q1', 1, 'expected_a_bit_id'], ['HMR q0 q1', 1, 'expected_a_bit_id'], ['PUSH_CONDITION', 1, 'missing_condition'], ['POP_CONDITION if b0', 1, 'unexpected_condition'],
    ['INFO_TAG "a" if b0', 1, 'unexpected_condition'], ['INFO_TAG "a" q0', 1, 'unexpected_term'], ['Z_POW q0 1e-3', 1, 'expected_an_exponent'], ['Z_POW q0 1', 1, 'expected_an_exponent'], ['INFO_TAG', 1, 'expected_quoted_string'], ['INFO_TAG "open', 1, 'expected_quoted_string'], ['INFO_TAG "a\\x"', 1, 'unknown_escape'],
    ['X q0 "name"', 1, 'unexpected_term'], ['REGISTER r0 "a"\n\nREGISTER r1 "a"', 3, 'duplicate_register_name'], ['REGISTER q0', 1, 'expected_a_register_id'], ['APPEND_TO_REGISTER r0 r0', 1, 'expected_a_bit_or_qubit_id'], ['APPEND_TO_REGISTER q0', 1, 'expected_a_register_id'],
    ['DEBUG_PRINT x0', 1, 'expected_a_bit_or_qubit_or_reg_id'], ['X q0 é', 1, 'not_ascii'], ['X q99999999999999999999', 1, 'number_too_large'], ['constructor q0', 1, 'unknown_operation'],
  ]
  for (const [kickmix, line, why] of refusals) {
    const refused = call('circuit', { kickmix })
    assert.ok((refused as { result?: { isError?: boolean } }).result?.isError || 'error' in (refused as object), `${JSON.stringify(kickmix)} is refused`)
    assert.ok(JSON.stringify(refused).includes(`kickmix line ${line} is refused (${why})`), `${JSON.stringify(kickmix)}: ${JSON.stringify(refused).slice(0, 240)}`)
  }
  const t = new Map(THEOREMS.map((theorem) => [theorem.key, theorem])).get('KickmixBridge.counts_sum')
  assert.ok(t, 'KickmixBridge.counts_sum')
  assert.deepEqual(t.axioms.filter((a: string) => !['propext', 'Classical.choice', 'Quot.sound'].includes(a)), [])
})
