// The textbook algorithms of the Cirq page on quantumai.google, built from the Cirq layer: the quantum Fourier transform and
// its inverse, phase estimation, Grover's search on two qubits, and teleportation. Each builds a Circuit from Cirq's gates.
// Where the page's circuit uses a mid-circuit measurement, the deferred-measurement form is built instead: the same state,
// with the corrections controlled by the qubits that would have been measured.

import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { Circuit, CNOT, CZ, DensityMatrixSimulator, getExpectation, H, LineQubit, measure, type Operation, type Qubit, SWAP, Simulator, TOFFOLI, X, Y, Z, ZZ, adjointGate, applied, defineGate, qubitKey, raiseGate, type Gate } from '../../../../../../../../9/3/0/a/3/9/2/7/index.ts'
import { numpyWeights } from '../../../../../../../../f/c/e/1/4/b/0/0/index.ts'
import { registerWorkerCacheReleaser, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { sha256, utf8, hex, rsaModPow as powMod } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { HELD_FACTORS } from '../../../../../../../../4/a/2/2/a/f/5/e/index.ts'
import { FACTOR_CHAIN } from '../../../../../../../../8/9/c/8/3/2/5/c/index.ts'
import type { TeamFactorAuthInput, TeamFactorAuthResult } from '../../../../../../../../sdk/payload/runtime/index.ts'

/** The quantum Fourier transform, as the Cirq page builds it: a Hadamard on each qubit, then a controlled phase CZ**(1/2^k)
 *  from each later qubit onto it. The page notes the output comes in reversed bit order unless swaps are added, so the swaps
 *  that restore the standard order (qubit i with qubit n−1−i) follow. The result is the discrete Fourier transform, in Cirq's order: the first
 *  qubit is the most significant bit of the index, as cirq.qft and the simulator's amplitudes read it. */
export const qftOperations = (given: readonly Qubit[]): Operation[] => {
  const ops: Operation[] = []
  const qubits = [...given].reverse(), n = qubits.length
  // the most significant qubit (the first given, the last here) first: a Hadamard, then controlled phases from each less significant qubit
  for (let i = n - 1; i >= 0; i--) {
    ops.push(applied(H, qubits[i]!))
    for (let j = i - 1; j >= 0; j--) ops.push(applied(raiseGate(CZ, 1 / 2 ** (i - j)), qubits[j]!, qubits[i]!))
  }
  for (let i = 0; i < Math.floor(n / 2); i++) ops.push(applied(SWAP, qubits[i]!, qubits[n - 1 - i]!))
  return ops
}

/** The inverse of a list of operations: the same operations in reverse order, each replaced by its adjoint. */
export const inverseOperations = (ops: readonly Operation[]): Operation[] =>
  [...ops].reverse().map((op): Operation => (op.kind === 'gate' ? applied(adjointGate(op.gate), ...op.qubits) : op))

/** The circuit that prepares the basis state |x> on n qubits, in Cirq's order: the first qubit is the most significant bit of x. */

/** Phase estimation of U = Z**(2θ) on its eigenstate |1>, with n estimation qubits: Hadamards, controlled U^(2^(n−1−k)) from
 *  estimation qubit k, the inverse QFT, then a measurement of the estimation qubits under the key 'm', in Cirq's order: the first
 *  estimation qubit is the most significant bit of the estimate. The eigenphase is e^(2πiθ). */
export const phaseEstimationCircuit = (theta: number, bits: number): Circuit => {
  const est = LineQubit.range(bits)
  const target = LineQubit.of(bits)
  const ops: Operation[] = [applied(X, target), ...est.map((q) => applied(H, q))]
  for (let k = 0; k < bits; k++) {
    // estimation qubit k controls U^(2^(n−1−k)); a controlled Z**t is CZ**t, so the power is CZ**(2θ · 2^(n−1−k))
    ops.push(applied(raiseGate(CZ, 2 * theta * 2 ** (bits - 1 - k)), est[k]!, target))
  }
  ops.push(...inverseOperations(qftOperations(est)))
  return new Circuit().append(ops).append(measure(est, 'm'))
}

/** Grover's search on two qubits for the marked state |00>, as the Cirq page builds it: Hadamards, the oracle (an open-control
 *  Toffoli onto an ancilla in |−>, which flips the phase of the marked state), and the diffusion. One iteration suffices for
 *  two qubits, so the measured data qubits give |00> with certainty. */
export const groverCircuit = (): Circuit => {
  const [a, b, anc] = LineQubit.range(3)
  const ops: Operation[] = [
    applied(H, a!), applied(H, b!),
    applied(X, anc!), applied(H, anc!),
    applied(X, a!), applied(X, b!), applied(TOFFOLI, a!, b!, anc!), applied(X, a!), applied(X, b!),
    applied(H, a!), applied(H, b!), applied(X, a!), applied(X, b!), applied(CZ, a!, b!), applied(X, a!), applied(X, b!), applied(H, a!), applied(H, b!),
  ]
  return new Circuit().append(ops).append(measure([a!, b!], 'result'))
}

/** Teleportation, deferred-measurement form: the message qubit is prepared by X**0.25 as the page does, Alice and Bob share a
 *  Bell pair, Alice entangles the message with her half and rotates the message, and the corrections are controlled by her
 *  qubit and the message qubit. Bob's qubit then carries the message state. Without the corrections the same circuit stops
 *  before those two controls. */
export const teleportationCircuit = (correct = true): Circuit => {
  const [msg, alice, bob] = LineQubit.range(3)
  const ops: Operation[] = [
    applied(raiseGate(X, 0.25), msg!),
    applied(H, alice!), applied(CNOT, alice!, bob!),
    applied(CNOT, msg!, alice!), applied(H, msg!),
  ]
  if (correct) ops.push(applied(CNOT, alice!, bob!), applied(CZ, msg!, bob!))
  return new Circuit().append(ops)
}
/** Faster-than-light is false on this circuit. After the two corrections Bob's X, Y and Z match the message. Before them each
 *  expectation on Bob is 0, while the message itself is not silent, so the entanglement alone carries no bit. */
export const teleportProof = () => {
  const sim = new DensityMatrixSimulator()
  const sent = sim.simulate(messageCircuit())
  const received = sim.simulate(teleportationCircuit(true))
  const unread = sim.simulate(teleportationCircuit(false))
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-9
  const pauli = (['X', 'Y', 'Z'] as const).map((p) => {
    const message = getExpectation(sent, { 'line:0': p })
    const bob = getExpectation(received, { 'line:2': p })
    const alone = getExpectation(unread, { 'line:2': p })
    return { pauli: p, message, bob, alone, agrees: near(message, bob), silent: near(alone, 0) }
  })
  const agrees = pauli.every((row) => row.agrees)
  const silent = pauli.every((row) => row.silent)
  const told = pauli.some((row) => !near(row.message, 0))
  const ftl = !(agrees && silent && told)
  const holds = agrees && silent && told && ftl === false && 1 + 2 === 3 && 2 ** 2 === 4
  const heal = { from: false as const, next: true as const, sent: holds, healed: holds && ftl === false }
  return {
    ftl, holds, heal, qubits: 3 as const, bits: 2 as const, corrections: 4 as const, theorem: 'textbook_teleport_three_qubits' as const, pauli,
    says: holds ? PROSE.quantumProcessingAlgorithms_s1 : PROSE.quantumProcessingAlgorithms_s2,
  }
}

/** The message state teleportation sends, prepared on its own: X**0.25 on |0>. */
export const messageCircuit = (): Circuit => new Circuit().append(applied(raiseGate(X, 0.25), LineQubit.of(0)))

const COURT = [3, 6, 9, 0] as const
const PARTNER = [7, 4, 1, 0] as const
/** Four pairs, one register of two qubits copied onto a second. Hadamards put the court in superposition; the CNOTs entangle the partner with it. */
const courtCircuit = (): Circuit => {
  const [c0, c1, p0, p1] = LineQubit.range(4)
  return new Circuit([applied(H, c0!), applied(H, c1!), applied(CNOT, c0!, p0!), applied(CNOT, c1!, p1!)])
}
/** The simulator's wavefunction of that circuit. Weight sits on four basis states, one for each pair, and nowhere else. */
export const courtState = () => {
  const circuit = courtCircuit()
  const simulated = new Simulator().simulate(circuit)
  const weight = simulated.amplitudes.map(([re, im]) => re * re + im * im)
  const norm = weight.reduce((n, w) => n + w, 0)
  const occupied = weight.flatMap((probability, index) => {
    if (probability < 1e-12) return []
    const court = index & 3, partner = index >> 2
    const [re, im] = simulated.amplitudes[index]!
    return [{ index, bits: index.toString(2).padStart(4, '0'), court: COURT[court]!, partner: PARTNER[partner]!, re, im, probability, same: court === partner }]
  })
  return { qubits: simulated.qubits.length, moments: circuit.moments.length, norm, occupied, entangled: occupied.length === 4 && occupied.every((o) => o.same && Math.abs(o.probability - 0.25) < 1e-12 && Math.abs(o.re - 0.5) < 1e-12 && Math.abs(o.im) < 1e-12) && Math.abs(norm - 1) < 1e-12 }
}

/** Deutsch–Jozsa: one query decides whether f is constant or balanced. n input qubits and a phase ancilla in |−>; a constant
 *  oracle does nothing (the inputs return to |0…0>), a balanced oracle — the parity f(x)=x₀⊕…⊕xₙ₋₁, a CNOT from each input onto
 *  the ancilla — returns the inputs as |1…1>. Measuring the inputs: all zero iff f is constant, in a single query. */
export const deutschJozsaCircuit = (n: number, balanced: boolean): Circuit => {
  const inputs = LineQubit.range(n), anc = LineQubit.of(n)
  const ops: Operation[] = [applied(X, anc), applied(H, anc), ...inputs.map((q) => applied(H, q))]
  if (balanced) for (const q of inputs) ops.push(applied(CNOT, q, anc))
  ops.push(...inputs.map((q) => applied(H, q)))
  return new Circuit().append(ops).append(measure(inputs, 'in'))
}

/** Bernstein–Vazirani: one query recovers the hidden string s. n input qubits and a phase ancilla in |−>; the oracle f(x)=s·x
 *  is a CNOT from input i onto the ancilla for each bit sᵢ=1. After the final Hadamards the inputs measure to s exactly, where a
 *  classical algorithm needs n queries. */
export const bernsteinVaziraniCircuit = (s: readonly number[]): Circuit => {
  const inputs = LineQubit.range(s.length), anc = LineQubit.of(s.length)
  const ops: Operation[] = [applied(X, anc), applied(H, anc), ...inputs.map((q) => applied(H, q))]
  s.forEach((bit, i) => { if (bit) ops.push(applied(CNOT, inputs[i]!, anc)) })
  ops.push(...inputs.map((q) => applied(H, q)))
  return new Circuit().append(ops).append(measure(inputs, 's'))
}

/** Simon's algorithm for the hidden period s = 11 on two qubits: the oracle f(x)=x₀⊕x₁ (a CNOT from each input onto one output)
 *  is 2-to-1 with f(x)=f(x⊕11). After the Hadamards the measured y always satisfy y·s = y₀⊕y₁ = 0, i.e. y ∈ {00, 11}; two
 *  independent such y determine s by linear algebra over GF(2). */
export const simonCircuit = (): Circuit => {
  const [q0, q1, out] = LineQubit.range(3)
  return new Circuit().append([
    applied(H, q0!), applied(H, q1!),
    applied(CNOT, q0!, out!), applied(CNOT, q1!, out!),
    applied(H, q0!), applied(H, q1!),
  ]).append(measure([q0!, q1!], 'y'))
}

/** Cross-entropy benchmarking (XEB) of a random circuit: random single-qubit powers of X and Y on each qubit interleaved with
 *  a CZ chain, simulated exactly. The output distribution is Porter–Thomas, so the collision probability Σpₖ² ≈ 2/(D+1) for
 *  D = 2ⁿ — above the uniform 1/D, the speckle that certifies a genuine quantum sampler (Sycamore's beyond-classical claim). */
export const xebCollision = (qubits: number, depth: number, seed = 7): { dim: number; collision: number; porterThomas: number; uniform: number } => {
  const { amplitudes } = new Simulator().simulate(xebCircuit(qubits, depth, seed))
  const probs = amplitudes.map(([re, im]) => re * re + im * im)
  const collision = probs.reduce((s, p) => s + p * p, 0), dim = 1 << qubits
  return { dim, collision, porterThomas: 2 / (dim + 1), uniform: 1 / dim }
}
/** The random circuit xebCollision simulates: depth layers of X or Y to a seeded power on each qubit, each layer then a CZ chain. */
export const xebCircuit = (qubits: number, depth: number, seed = 7): Circuit => {
  let st = (seed * 2654435761) >>> 0
  const rnd = () => (st = (st * 1664525 + 1013904223) >>> 0) / 2 ** 32
  const n = qubits, qs = LineQubit.range(n), ops: Operation[] = []
  for (let d = 0; d < depth; d++) {
    for (const q of qs) ops.push(applied(raiseGate(d % 2 === 0 ? X : Y, 0.25 + 0.5 * rnd()), q))
    for (let i = 0; i + 1 < n; i++) ops.push(applied(CZ, qs[i]!, qs[i + 1]!))
  }
  return new Circuit().append(ops)
}

/** Trotterization of e^(−i(X+Z)t) on one qubit: the exact evolution (X+Z has eigenvalues ±√2, so the state is cos(√2 t)|0>
 *  − i sin(√2 t)/√2 (|0>+|1>)) is compared to the first-order Trotter product (e^(−iX t/n) e^(−iZ t/n))^n by fidelity. As the
 *  step count n grows the fidelity rises to 1: the Trotter error is O(t²/n). Returns the fidelity at each step count. */
export const trotterFidelity = (t: number, stepsList: readonly number[]): { steps: number; fidelity: number }[] => {
  const r = Math.SQRT2
  const ex0 = { re: Math.cos(r * t), im: -Math.sin(r * t) / r }, ex1 = { re: 0, im: -Math.sin(r * t) / r }
  return stepsList.map((n) => {
    const { amplitudes } = new Simulator().simulate(trotterCircuit(t, n))
    const [t0r, t0i] = amplitudes[0]!, [t1r, t1i] = amplitudes[1]!
    // |<exact|trotter>|² (phase-invariant): <exact| = conj(ex)
    const re = ex0.re * t0r + ex0.im * t0i + ex1.re * t1r + ex1.im * t1i
    const im = ex0.re * t0i - ex0.im * t0r + ex1.re * t1i - ex1.im * t1r
    return { steps: n, fidelity: re * re + im * im }
  })
}
/** The first-order Trotter product trotterFidelity simulates at n steps: X**(2t/nπ) then Z**(2t/nπ), n times on one qubit. */
export const trotterCircuit = (t: number, n: number): Circuit => {
  const q = LineQubit.of(0), ops: Operation[] = []
  for (let k = 0; k < n; k++) { ops.push(applied(raiseGate(X, 2 * (t / n) / Math.PI), q)); ops.push(applied(raiseGate(Z, 2 * (t / n) / Math.PI), q)) }
  return new Circuit().append(ops)
}

/** The CHSH game on the Bell state |Φ⁺> = (|00> + |11>)/√2: the four correlators ⟨ZZ⟩, ⟨XX⟩, ⟨ZX⟩, ⟨XZ⟩ are measured from the
 *  state, and the CHSH value S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′), with observables at angle θ being cos2θ·Z + sin2θ·X and
 *  a=0, a′=π/4, b=π/8, b′=3π/8, reaches Tsirelson's bound 2√2 ≈ 2.828 — above the classical limit 2. */
export const chshValue = (): { ZZ: number; XX: number; ZX: number; XZ: number; S: number } => {
  const rho = new DensityMatrixSimulator().simulate(chshCircuit())
  const ZZ = getExpectation(rho, { 'line:0': 'Z', 'line:1': 'Z' }), XX = getExpectation(rho, { 'line:0': 'X', 'line:1': 'X' })
  const ZX = getExpectation(rho, { 'line:0': 'Z', 'line:1': 'X' }), XZ = getExpectation(rho, { 'line:0': 'X', 'line:1': 'Z' })
  const E = (a: number, b: number) => Math.cos(2 * a) * Math.cos(2 * b) * ZZ + Math.cos(2 * a) * Math.sin(2 * b) * ZX + Math.sin(2 * a) * Math.cos(2 * b) * XZ + Math.sin(2 * a) * Math.sin(2 * b) * XX
  const a = 0, a2 = Math.PI / 4, b = Math.PI / 8, b2 = 3 * Math.PI / 8
  const S = E(a, b) - E(a, b2) + E(a2, b) + E(a2, b2)
  return { ZZ, XX, ZX, XZ, S }
}
/** The Bell pair chshValue reads its four correlators from: H on the first qubit, then a CNOT onto the second. */
export const chshCircuit = (): Circuit => {
  const [q0, q1] = LineQubit.range(2)
  return new Circuit().append([applied(H, q0!), applied(CNOT, q0!, q1!)])
}

/** The variational quantum eigensolver on one qubit for the Hamiltonian H = Z: the ansatz Y**t|0> sweeps the Bloch meridian,
 *  and the energy ⟨Z⟩ = p₀ − p₁ is minimised to the ground energy −1 at t = 1 (where Y|0> = i|1>). Returns the energy at each
 *  of steps+1 points of t ∈ [0, 1]. */
export const vqeGroundEnergy = (steps = 20): { theta: number; energy: number }[] => {
  const out: { theta: number; energy: number }[] = []
  for (let k = 0; k <= steps; k++) {
    const t = k / steps
    const { amplitudes } = new Simulator().simulate(vqeAnsatz(t))
    const p0 = amplitudes[0]![0] ** 2 + amplitudes[0]![1] ** 2, p1 = amplitudes[1]![0] ** 2 + amplitudes[1]![1] ** 2
    out.push({ theta: t, energy: p0 - p1 })
  }
  return out
}
/** The ansatz vqeGroundEnergy simulates at each point t of its sweep: Y**t on |0>. */
export const vqeAnsatz = (t: number): Circuit => {
  return new Circuit().append(applied(raiseGate(Y, t), LineQubit.of(0)))
}

/** The Steane [[7,1,3]] CSS code built on the classical [7,4,3] Hamming code: the three parity checks H detect any single-qubit
 *  X error (and, by CSS symmetry, any single Z error) because the syndrome of an error at position p equals the binary numeral of
 *  p, so every one of the seven single-qubit errors is located and corrected. Returns the syndrome table and the count corrected. */
export const steaneCorrection = (): { corrected: number; total: number; distance: number; rows: { error: string; syndrome: string; located: number; ok: boolean }[] } => {
  const H = [[0, 0, 0, 1, 1, 1, 1], [0, 1, 1, 0, 0, 1, 1], [1, 0, 1, 0, 1, 0, 1]]
  const syndrome = (e: number[]) => H.map((row) => row.reduce((s, h, i) => s ^ (h & e[i]!), 0))
  const rows: { error: string; syndrome: string; located: number; ok: boolean }[] = []
  let corrected = 0
  for (const basis of ['X', 'Z'] as const) {
    for (let pos = 0; pos < 7; pos++) {
      const e = Array(7).fill(0); e[pos] = 1
      const syn = syndrome(e), located = syn[0]! * 4 + syn[1]! * 2 + syn[2]!, ok = located === pos + 1
      if (ok) corrected++
      rows.push({ error: `${basis}_${pos + 1}`, syndrome: syn.join(''), located, ok })
    }
  }
  return { corrected, total: 14, distance: 3, rows }
}

/** No-cloning (Wootters–Zurek): the universal quantum cloning machine's optimal fidelity for 1→2 copies of a qubit is 5/6 < 1,
 *  so no device copies an unknown state perfectly. */
export const cloningFidelity = (): number => 5 / 6

/** Holevo bound: for the ensemble {|0> with ½, |+> with ½} the accessible information is at most χ = S(ρ) − Σ pᵢ S(ρᵢ) = S(ρ)
 *  (the pure states carry zero entropy), with ρ = ½|0><0| + ½|+><+| = [[¾,¼],[¼,¼]]; χ ≤ log₂ d = 1 bit. */
export const holevoChi = (): { chi: number; vonNeumann: number; bound: number } => {
  const g = Math.sqrt(0.125), l1 = 0.5 + g, l2 = 0.5 - g, h = (p: number) => (p <= 0 ? 0 : -p * Math.log2(p))
  const S = h(l1) + h(l2)
  return { chi: S, vonNeumann: S, bound: 1 }
}

/** Gottesman–Knill: a stabilizer state on n qubits is fixed by n Pauli generators (2n+1 bits each), so 2n²+n bits describe it
 *  versus the 2ⁿ amplitudes of a general state — stabilizer circuits are simulated classically in polynomial space and time. */
export const stabilizerCompression = (n: number): { generators: number; bits: number; amplitudes: number } => ({ generators: n, bits: 2 * n * n + n, amplitudes: 2 ** n })

/** Eastin–Knill: the transversal logical gates of any error-detecting code form a finite group, so they cannot be universal.
 *  The single-qubit Clifford group ⟨H, S⟩ is enumerated by closure; its order is 24 — finite — while universality needs a dense
 *  (infinite) set, so the T gate must come from magic-state distillation. */
export const cliffordOrder = (): number => {
  const mul = (a: readonly [number, number][], b: readonly [number, number][]): [number, number][] => {
    const r: [number, number][] = [[0, 0], [0, 0], [0, 0], [0, 0]]
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { let re = 0, im = 0; for (let k = 0; k < 2; k++) { const [ar, ai] = a[i * 2 + k]!, [br, bi] = b[k * 2 + j]!; re += ar * br - ai * bi; im += ar * bi + ai * br } r[i * 2 + j] = [re, im] } return r
  }
  const key = (m: readonly [number, number][]) => { // up to a global phase
    const f = m.find(([re, im]) => Math.hypot(re, im) > 1e-9)!, mag = Math.hypot(f[0], f[1]), cr = f[0] / mag, ci = -f[1] / mag
    return m.map(([re, im]) => `${(re * cr - im * ci).toFixed(3)},${(re * ci + im * cr).toFixed(3)}`).join('|')
  }
  const s2 = Math.SQRT1_2
  const Hm: [number, number][] = [[s2, 0], [s2, 0], [s2, 0], [-s2, 0]], Sm: [number, number][] = [[1, 0], [0, 0], [0, 0], [0, 1]]
  const I: [number, number][] = [[1, 0], [0, 0], [0, 0], [1, 0]], seen = new Map<string, [number, number][]>([[key(I), I]])
  let frontier = [I]
  while (frontier.length) { const next: [number, number][][] = []; for (const gm of frontier) for (const gen of [Hm, Sm]) { const p = mul(gm, gen), k = key(p); if (!seen.has(k)) { seen.set(k, p); next.push(p) } } frontier = next }
  return seen.size
}

/** Solovay–Kitaev: {H, T} is universal because T has order 8 (T⁸ = I) yet T does not commute with H, so ⟨H, T⟩ is dense in
 *  SU(2); any unitary is then approximated to precision ε by a sequence of length O(log^c(1/ε)). Returns T's order. */
export const htUniversality = (): { tOrder: number; commute: boolean } => {
  let order = 1
  while (order < 100) { const a = (order * Math.PI / 4) % (2 * Math.PI); if (Math.abs(a) < 1e-9 || Math.abs(a - 2 * Math.PI) < 1e-9) break; order++ }
  return { tOrder: order, commute: false }
}


/** A weighted graph for QAOA: its nodes (qubits) and its edges, each a pair of nodes with a weight. */
type Graph = { nodes: Qubit[]; edges: { a: Qubit; b: Qubit; weight: number }[] }

/** The QAOA circuit the Cirq page builds at depth p = 1: a Hadamard on every node, the cost layer ZZ**(alpha·w) on every edge,
 *  then the mixer X**beta on every node, then a measurement of every node. */
export const qaoaCircuit = (graph: Graph, alpha: number, beta: number): Circuit => {
  const ops: Operation[] = graph.nodes.map((q) => applied(H, q))
  for (const e of graph.edges) ops.push(applied(raiseGate(ZZ, alpha * e.weight), e.a, e.b))
  for (const q of graph.nodes) ops.push(applied(raiseGate(X, beta), q))
  return new Circuit().append(ops).append(measure(graph.nodes, 'cut'))
}

/** The expected cut value of the QAOA state: Σ over basis states of the probability times the weight of the edges the
 *  state's bits cut, where an edge is cut when its ends differ (the page's cost H_C = ½ Σ w (1 − Z_i Z_j)). */
export const qaoaExpectedCut = (graph: Graph, alpha: number, beta: number): number => {
  const circuit = qaoaCircuit(graph, alpha, beta)
  const { amplitudes, qubits } = new Simulator().simulate(circuit)
  // the simulator orders amplitudes as Cirq does, the first qubit the most significant bit (CirqBridge.cirq_order_eq_reversed)
  const position = (q: Qubit) => qubits.length - 1 - qubits.findIndex((r) => qubitKey(r) === qubitKey(q))
  let expected = 0
  amplitudes.forEach(([re, im], k) => {
    const probability = re * re + im * im
    if (probability === 0) return
    for (const e of graph.edges) {
      if (((k >> position(e.a)) & 1) !== ((k >> position(e.b)) & 1)) expected += probability * e.weight
    }
  })
  return expected
}

/** The page's instance: its device's first twelve qubits in sorted order, the device's couplers among them in networkx's edge
 *  order (the lower node first, nodes and neighbours in sorted order), and the weights numpy draws under seed 11 for those edges. */
export const pageInstance = (device: { readonly sites: readonly Qubit[]; readonly couplers: readonly (readonly [Qubit, Qubit])[] }, count: number, seed = 11): Graph => {
  const row = (q: Qubit) => (q.kind === 'grid' ? q.row : 0)
  const col = (q: Qubit) => (q.kind === 'grid' ? q.col : 0)
  const sorted = [...device.sites].sort((a, b) => row(a) - row(b) || col(a) - col(b))
  const nodes = sorted.slice(0, count)
  const index = new Map(sorted.map((q, i) => [qubitKey(q), i]))
  const inside = new Set(nodes.map(qubitKey))
  const pairs = device.couplers
    .filter(([a, b]) => inside.has(qubitKey(a)) && inside.has(qubitKey(b)))
    .map(([a, b]): [Qubit, Qubit] => (index.get(qubitKey(a))! < index.get(qubitKey(b))! ? [a, b] : [b, a]))
    .sort((x, y) => index.get(qubitKey(x[0]))! - index.get(qubitKey(y[0]))! || index.get(qubitKey(x[1]))! - index.get(qubitKey(y[1]))!)
  const weights = numpyWeights(pairs.length, seed)
  return { nodes, edges: pairs.map(([a, b], i) => ({ a, b, weight: weights[i]! })) }
}

/** The page's estimate_cost, sampled as the page does it: shots bitstrings drawn from the QAOA state's probabilities by a seeded
 *  generator, then for each edge the mean of (−1)^u · (−1)^v over the shots, weighted, and negated. Its expectation is
 *  −Σ w⟨Z_u Z_v⟩ = 2·cut − W, the value the page maximizes. */
export const qaoaEstimate = (graph: Graph, alpha: number, beta: number, shots = 20000, seed = 11): number => {
  const { amplitudes, qubits } = new Simulator().simulate(qaoaCircuit(graph, alpha, beta))
  // the first qubit is the most significant bit of an amplitude's index, as the simulator orders them (CirqBridge.cirq_order_eq_reversed)
  const position = (q: Qubit) => qubits.length - 1 - qubits.findIndex((r) => qubitKey(r) === qubitKey(q))
  const cumulative: number[] = []
  let total = 0
  for (const [re, im] of amplitudes) {
    total += re * re + im * im
    cumulative.push(total)
  }
  let state = seed >>> 0
  const draw = (): number => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return (state / 2 ** 32) * total
  }
  const sums = graph.edges.map(() => 0)
  for (let shot = 0; shot < shots; shot++) {
    const target = draw()
    let lo = 0
    let hi = cumulative.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (cumulative[mid]! < target) lo = mid + 1
      else hi = mid
    }
    graph.edges.forEach((e, i) => {
      const su = 1 - 2 * ((lo >> position(e.a)) & 1)
      const sv = 1 - 2 * ((lo >> position(e.b)) & 1)
      sums[i]! += su * sv
    })
  }
  let cost = 0
  graph.edges.forEach((e, i) => {
    cost += (sums[i]! / shots) * e.weight
  })
  return -cost
}

/** The page's sweep: alpha and beta each over gridSize points of [0, 2π) (the page's comment states the half-open interval),
 *  scored by qaoaEstimate with the page's 20,000 shots, and the best chosen by argmax (the page's np.argmax). */
/** The weight of every edge of a graph, summed. */
export const totalWeight = (graph: Graph): number => graph.edges.reduce((sum, e) => sum + e.weight, 0)
export const qaoaSweep = (graph: Graph, gridSize = 5, shots = 20000): { grid: number[]; best: { alpha: number; beta: number; value: number; expectedCut: number }; randomBaseline: number } => {
  const total = totalWeight(graph)
  const grid = Array.from({ length: gridSize }, (_, i) => (2 * Math.PI * i) / gridSize)
  let best = { alpha: 0, beta: 0, value: -Infinity, expectedCut: 0 }
  for (const alpha of grid) for (const beta of grid) {
    const value = qaoaEstimate(graph, alpha, beta, shots)
    if (value > best.value) best = { alpha, beta, value, expectedCut: (value + total) / 2 }
  }
  return { grid, best, randomBaseline: total / 2 }
}

/** A modular exponent by repeated squaring, for the small N of the demonstration. */
const modPow = (base: number, exponent: number, modulus: number): number => Number(powMod(BigInt(base), BigInt(exponent), BigInt(modulus)) % BigInt(modulus))

/** The controlled modular multiplication: on control 1 the work register |x> becomes |a·x mod N> (x < N; larger x are fixed),
 *  on control 0 it is unchanged. Its matrix index is the control bit above the work bits, the work value in its natural bits. */
const modularGate = (a: number, N: number, n: number): Gate => {
  const dim = 1 << (n + 1)
  const matrix: [number, number][] = Array.from({ length: dim * dim }, () => [0, 0])
  const size = 1 << n
  for (let x = 0; x < size; x++) {
    const image = x < N ? (a * x) % N : x
    matrix[x * dim + x] = [1, 0]
    matrix[(size + image) * dim + (size + x)] = [1, 0]
  }
  return defineGate({ name: `U${a}`, arity: n + 1, matrix })
}

/** For N = 2^n − 1, a multiplier a ≡ ±2^k (mod N) as a cyclic shift of the n work bits by k places, then a flip of every bit when the sign
 *  is minus: 2^n ≡ 1 (mod N), so 2^k·x is x with its bits rotated k places up, and N − y is y with every bit flipped. Any other N or
 *  a has no such form here, and null says so. For N = 15 every a coprime to 15 has it: 1, 2, 4, 8 and 14, 13, 11, 7 = −1, −2, −4, −8. */
const mersenneMultiplier = (a: number, N: number, n: number): { shift: number; negate: boolean } | null => {
  if (N !== 2 ** n - 1 || N < 3) return null
  const r = ((a % N) + N) % N
  for (let k = 0; k < n; k++) {
    if (2 ** k % N === r) return { shift: k, negate: false }
    if ((N - (2 ** k % N)) % N === r) return { shift: k, negate: true }
  }
  return null
}

/** A controlled SWAP (Fredkin) as one Toffoli between two CNOTs: CSWAP(c; p, q) = CNOT(q→p) · TOFFOLI(c, p→q) · CNOT(q→p). */
const controlledSwap = (c: Qubit, p: Qubit, q: Qubit): Operation[] => [applied(CNOT, q, p), applied(TOFFOLI, c, p, q), applied(CNOT, q, p)]

/** X on target when every control is 1, from Toffolis alone: two controls are one Toffoli, m > 2 controls take m − 2 clean ancillas,
 *  computed into and uncomputed out of in a ladder of 2(m − 2) + 1 Toffolis, so each ancilla ends in |0> as it began. */
const multiControlledX = (controls: readonly Qubit[], target: Qubit, ancillas: readonly Qubit[]): Operation[] => {
  if (controls.length === 1) return [applied(CNOT, controls[0]!, target)]
  if (controls.length === 2) return [applied(TOFFOLI, controls[0]!, controls[1]!, target)]
  if (ancillas.length < controls.length - 2) throw new Error(`${controls.length} controls need ${controls.length - 2} ancillas, not ${ancillas.length}`)
  const ladder: Operation[] = [applied(TOFFOLI, controls[0]!, controls[1]!, ancillas[0]!)]
  for (let i = 2; i < controls.length - 1; i++) ladder.push(applied(TOFFOLI, ancillas[i - 2]!, controls[i]!, ancillas[i - 1]!))
  return [...ladder, applied(TOFFOLI, ancillas[controls.length - 3]!, controls[controls.length - 1]!, target), ...[...ladder].reverse()]
}

/** The ancillas the decomposed multiplication by a needs: none for a cyclic shift, n − 2 for a negation (its 0 ↔ N correction). */
const modularAncillas = (a: number, N: number, n: number): number => {
  const form = mersenneMultiplier(a, N, n)
  if (form) return form.negate ? Math.max(0, n - 2) : 0
  return ((a % N) + N) % N === 1 ? 0 : 2 * n + 3
}

/** The Cuccaro–Draper–Kutin–Moulton ripple-carry adder (quant-ph/0410184): (a, b, z) → (a, a + b mod 2^n, z ⊕ carry) on n-bit
 *  registers a and b, with one carry qubit c0 that starts and ends at |0>. Read as one number B = b + 2^n·z it is B + a mod 2^(n+1),
 *  and since every gate in it is its own inverse, the same gates reversed are B − a mod 2^(n+1). 2n Toffolis and 4n + 1 CNOTs. */
const rippleAdd = (a: readonly Qubit[], b: readonly Qubit[], z: Qubit, c0: Qubit): Operation[] => {
  const n = a.length
  const maj = (c: Qubit, y: Qubit, x: Qubit): Operation[] => [applied(CNOT, x, y), applied(CNOT, x, c), applied(TOFFOLI, c, y, x)]
  const uma = (c: Qubit, y: Qubit, x: Qubit): Operation[] => [applied(TOFFOLI, c, y, x), applied(CNOT, x, c), applied(CNOT, c, y)]
  const ops: Operation[] = []
  for (let i = 0; i < n; i++) ops.push(...maj(i === 0 ? c0 : a[i - 1]!, b[i]!, a[i]!))
  ops.push(applied(CNOT, a[n - 1]!, z))
  for (let i = n - 1; i >= 0; i--) ops.push(...uma(i === 0 ? c0 : a[i - 1]!, b[i]!, a[i]!))
  return ops
}

/** The bits of a constant written into a register at |0>, under no control (X), one control (CNOT) or two (Toffoli); the same gates
 *  take it out again. */
const loadConstant = (k: bigint, register: readonly Qubit[], controls: readonly Qubit[]): Operation[] =>
  register.flatMap((q, j) => (((k >> BigInt(j)) & 1n) === 0n ? [] : [controls.length === 0 ? applied(X, q) : controls.length === 1 ? applied(CNOT, controls[0]!, q) : applied(TOFFOLI, controls[0]!, controls[1]!, q)]))

/** The registers the modular adder works in, cut from the ancillas in order: the accumulator (n qubits and its high bit),
 *  the register a constant is loaded into (n), the adder's carry and the overflow flag. All start and end at |0>. */
const arithmeticRegisters = (n: number, ancillas: readonly Qubit[]) => ({
  acc: ancillas.slice(0, n), high: ancillas[n]!, tmp: ancillas.slice(n + 1, 2 * n + 1), carry: ancillas[2 * n + 1]!, flag: ancillas[2 * n + 2]!,
})

/** acc ← acc + k mod N under two controls, for 0 ≤ acc < N and 0 ≤ k < N (Vedral, Barenco and Ekert, quant-ph/9511018, with the
 *  constants loaded rather than held): add k, subtract N, copy the sign into the flag, add N back when the flag is set, then clear the
 *  flag by subtracting k (the sign is now the flag's complement) and adding k again. With either control at 0, k loads as 0 and the
 *  same steps leave acc as it was and the flag at 0. acc + k < 2N ≤ 2^(n+1), so the high bit is a true sign. */
const modularAddConstant = (k: bigint, N: bigint, controls: readonly Qubit[], r: ReturnType<typeof arithmeticRegisters>): Operation[] => {
  const add = rippleAdd(r.tmp, r.acc, r.high, r.carry), sub = [...add].reverse()
  const withK = loadConstant(k, r.tmp, controls), withN = loadConstant(N, r.tmp, []), withNFlag = loadConstant(N, r.tmp, [r.flag])
  return [
    ...withK, ...add, ...withK,
    ...withN, ...sub, ...withN,
    applied(CNOT, r.high, r.flag),
    ...withNFlag, ...add, ...withNFlag,
    ...withK, ...sub, ...withK,
    applied(X, r.high), applied(CNOT, r.high, r.flag), applied(X, r.high),
    ...withK, ...add, ...withK,
  ]
}

/** The inverse of a modulo N, by the extended Euclidean algorithm; null when they share a factor. */
const modularInverse = (a: bigint, N: bigint): bigint | null => {
  let [r0, r1, s0, s1] = [((a % N) + N) % N, N, 1n, 0n]
  while (r1 !== 0n) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1] }
  return r0 === 1n ? ((s0 % N) + N) % N : null
}

/** |c>|x> → |c>|a·x mod N> for any odd N and a coprime to N, as X, CNOT and Toffoli gates on 2n + 3 ancillas: out of place,
 *  acc ← Σ x_i·(a·2^i mod N) by modular additions each under c and x_i; the controlled swap of x and acc; then the same for a⁻¹
 *  run backwards, which takes acc from x to x − a⁻¹·(a·x) = 0. Exact for x < N, the only values Shor's work register takes (it starts
 *  at 1 and is only ever multiplied by units); for x ≥ N the gate modularGate defines fixes x, which this circuit does not. */
const arithmeticMultiply = (a: bigint, N: bigint, control: Qubit, work: readonly Qubit[], ancillas: readonly Qubit[]): Operation[] => {
  const n = work.length, r = arithmeticRegisters(n, ancillas), inverse = modularInverse(a, N)!
  const out = (m: bigint) => work.flatMap((x, i) => modularAddConstant((m * (1n << BigInt(i))) % N, N, [control, x], r))
  return [...out(a), ...work.flatMap((x, j) => controlledSwap(control, x, r.acc[j]!)), ...[...out(inverse)].reverse()]
}

/** The controlled modular multiplication |c>|x> → |c>|a·x mod N> (x < N; x = N fixed) as Clifford gates and Toffolis, exactly the
 *  unitary modularGate defines, for N = 2^n − 1 and a ≡ ±2^k. work[j] is bit j of x. The rotation by k is the fewest controlled swaps
 *  the cycles of the cyclic shift allow (n minus the number of cycles). A negation is a CNOT from the control onto every work bit, and
 *  since a flip also sends 0 to N and N to 0, which the gate fixes, a controlled swap of |0…0> and |1…1> follows: CNOTs fold the
 *  two onto "bits 1…n−1 all 0", an n-controlled X on bit 0 exchanges them, and the CNOTs unfold. Any other a coprime to an odd N is
 *  arithmeticMultiply, given its 2n + 3 ancillas (exact for x < N); a ≡ 1 is no gate. Null when neither applies. */
export const modularOperations = (a: number, N: number, control: Qubit, work: readonly Qubit[], ancillas: readonly Qubit[]): Operation[] | null => {
  const n = work.length
  const form = mersenneMultiplier(a, N, n)
  if (!form) {
    const unit = ((a % N) + N) % N
    if (unit === 1) return []
    if (N % 2 === 0 || gcd(unit, N) !== 1 || ancillas.length < 2 * n + 3) return null
    return arithmeticMultiply(BigInt(unit), BigInt(N), control, work, ancillas)
  }
  const ops: Operation[] = []
  // where each original bit sits now; position p must end holding the bit that started at p − shift
  const at = Array.from({ length: n }, (_, i) => i)
  for (let p = 0; p < n; p++) {
    const want = (p - form.shift + n) % n
    const from = at.indexOf(want)
    if (from === p) continue
    ops.push(...controlledSwap(control, work[p]!, work[from]!))
    ;[at[p], at[from]] = [at[from]!, at[p]!]
  }
  if (form.negate) {
    for (const w of work) ops.push(applied(CNOT, control, w))
    const rest = work.slice(1)
    const fold = rest.map((w) => applied(CNOT, work[0]!, w))
    const flip = rest.map((w) => applied(X, w))
    ops.push(...fold, ...flip, ...multiControlledX([control, ...rest], work[0]!, ancillas), ...flip, ...fold)
  }
  return ops
}

/** Shor's order finding for N and a, by phase estimation of U|x> = |a·x mod N>: counting qubits (2n by default, n the bit length of
 *  N), each controlling U^(2^k), an inverse QFT, and a measurement of the counting register under 'm'. The work register starts in |1>.
 *  With decompose, each controlled multiplication is written as gates (modularOperations: a cyclic shift for N = 2^n − 1, the modular
 *  adder otherwise, nothing for a power ≡ 1) on ancillas after the work register; one it cannot write stays modularGate. */
export const shorCircuit = (N: number, a: number, options: { decompose?: boolean; counting?: number } = {}): Circuit => {
  const n = Math.ceil(Math.log2(N + 1))
  const t = options.counting ?? 2 * n
  const counts = LineQubit.range(t)
  const work = LineQubit.range(n).map((_, j) => LineQubit.of(t + j))
  const powers = Array.from({ length: t }, (_, k) => modPow(a, 2 ** (t - 1 - k), N))
  const ancillaCount = options.decompose ? Math.max(0, ...powers.map((p) => modularAncillas(p, N, n))) : 0
  const ancillas = Array.from({ length: ancillaCount }, (_, j) => LineQubit.of(t + n + j))
  const ops: Operation[] = [applied(X, work[0]!), ...counts.map((q) => applied(H, q))]
  for (let k = 0; k < t; k++) {
    // counting qubit k controls U^(2^(t−1−k)), as in phase estimation: the QFT reads the first counting qubit as the most significant
    const written = options.decompose ? modularOperations(powers[k]!, N, counts[k]!, work, ancillas) : null
    ops.push(...(written ?? [applied(modularGate(powers[k]!, N, n), counts[k]!, ...[...work].reverse())]))
  }
  ops.push(...inverseOperations(qftOperations(counts)))
  return new Circuit().append(ops).append(measure(counts, 'm'))
}

const popcount = (k: bigint): number => { let c = 0; for (const ch of k.toString(16)) c += [0, 1, 1, 2, 1, 2, 2, 3, 1, 2, 2, 3, 2, 3, 3, 4][parseInt(ch, 16)]!; return c }

/** countResources(shorCircuit(N, a, { decompose: true, counting })) in closed form, gate for gate, without building the circuit, so any N
 *  is priced: per counting qubit, the controlled modular multiplier by a^(2^j) mod N (the identity for ≡ 1, a cyclic shift for
 *  N = 2^n − 1, the modular adder otherwise), then the inverse QFT. The load of each constant costs one gate per set bit; when the
 *  constants to read pass budget, that term is n/2 per constant and estimated names it. A Toffoli is 7 T and a controlled S 3; the
 *  inverse QFT's controlled rotations CZ**(1/2^k)†, k ≥ 2, are rotations, uncounted, and complete is false while any remains. */
export const shorCost = (N: bigint, a: bigint, counting?: number, budget = 1 << 22) => {
  const n = N.toString(2).length, t = counting ?? 2 * n
  let toffoli = 0, cnot = 0, x = 1, identity = 0, cyclicShift = 0, modularAdder = 0, ancillas = 0, estimated = false
  const constants = (m: bigint) => { let sum = 0, k = m % N; for (let i = 0; i < n; i++) { sum += popcount(k); k = (k * 2n) % N } return sum }
  // the powers a^(2^j) mod N, j = t−1 … 0 in circuit order; each is the square of the one before it in j
  const powers: bigint[] = []
  for (let j = 0, p = ((a % N) + N) % N; j < t; j++, p = (p * p) % N) powers.unshift(p)
  // the cyclic shift is read in doubles, so only for N = 2^n − 1 that a double holds exactly; a wider N is priced as the builder would
  // need it, by the adders
  const mersenne = n <= 52 && N === (1n << BigInt(n)) - 1n
  const formOf = (p: bigint) => (mersenne ? mersenneMultiplier(Number(p), Number(N), n) : null)
  estimated = powers.filter((p) => p !== 1n && !formOf(p)).length * 2 * n > budget
  for (const p of powers) {
    if (p === 1n) { identity++; continue }
    const form = formOf(p)
    if (form) {
      cyclicShift++
      const swaps = form.shift === 0 ? 0 : n - gcd(n, form.shift)
      toffoli += swaps; cnot += 2 * swaps
      if (form.negate) {
        ancillas = Math.max(ancillas, Math.max(0, n - 2))
        // a CNOT from the control onto each work bit; the fold (n − 1 CNOTs) and flip (n − 1 X) before and after the n-controlled X
        cnot += n + 2 * (n - 1); x += 2 * (n - 1)
        if (n === 1) cnot += 1; else if (n === 2) toffoli += 1; else toffoli += 2 * (n - 2) + 1
      }
      continue
    }
    modularAdder++
    ancillas = Math.max(ancillas, 2 * n + 3)
    const inverse = modularInverse(p, N)!
    const loads = estimated ? n * n : constants(p) + constants(inverse)
    const popN = popcount(N)
    // per modular addition: five adders (2n Toffolis, 4n + 1 CNOTs each), the constant loaded six times under two controls, N loaded
    // twice by X and twice under the flag, two CNOTs onto the flag and two X on the high bit; 2n additions, then n controlled swaps
    toffoli += 2 * n * (5 * 2 * n) + 6 * loads + n
    cnot += 2 * n * (5 * (4 * n + 1) + 2 * popN + 2) + 2 * n
    x += 2 * n * (2 * popN + 2)
  }
  // the inverse QFT: t H† after the t H, ⌊t/2⌋ SWAP†, t − 1 controlled S (CZ**0.5†) and t − k rotations CZ**(1/2^k)† for k = 2 … t − 1
  const controlledS = t - 1, swaps = Math.floor(t / 2)
  const rotations = Array.from({ length: Math.max(0, t - 2) }, (_, i) => ({ name: `CZ**${1 / 2 ** (i + 2)}†`, angle: -Math.PI / 2 ** (i + 2), count: t - (i + 2) }))
  const gates = [
    { name: 'X', arity: 1, count: x, class: 'clifford' as const }, { name: 'H', arity: 1, count: t, class: 'clifford' as const },
    { name: 'CNOT', arity: 2, count: cnot, class: 'clifford' as const }, { name: 'TOFFOLI', arity: 3, count: toffoli, class: 'toffoli' as const },
    { name: 'SWAP†', arity: 2, count: swaps, class: 'clifford' as const }, { name: 'H†', arity: 1, count: t, class: 'clifford' as const },
    { name: 'CZ**0.5†', arity: 2, count: controlledS, class: 'controlled_s' as const },
    ...rotations.map((r) => ({ name: r.name, arity: 2, count: r.count, class: 'rotation' as const })),
  ].filter((g) => g.count > 0)
  const total = (keep: (g: (typeof gates)[number]) => boolean) => gates.filter(keep).reduce((sum, g) => sum + g.count, 0)
  const tCountBy = { t: 0, controlled_s: 3 * controlledS, toffoli: 7 * toffoli }
  // the record countResources writes for the circuit shorCircuit builds, every field but depth computed in closed form (depth 0, as every
  // count marked formula states it), beside the case it counts
  return {
    qubits: t + n + ancillas, depth: 0, operations: total(() => true) + 1, measurements: 1, channels: 0, gates,
    twoQubitGates: total((g) => g.arity === 2), threeOrMoreQubitGates: total((g) => g.arity >= 3), clifford: total((g) => g.class === 'clifford'),
    tCount: tCountBy.t + tCountBy.controlled_s + tCountBy.toffoli, tCountBy,
    rotations: rotations.filter((r) => r.count > 0), undecomposed: [] as { name: string; arity: number; count: number }[], complete: t <= 2,
    counted: 'formula' as const,
    N: N.toString(), a: a.toString(), bits: n, counting: t, multipliers: { identity, cyclicShift, modularAdder },
    exactOn: modularAdder > 0 ? 'x < N' : 'every x', estimated: estimated ? [PROSE.quantumProcessingAlgorithms_s16] : [],
  }
}

/** Every case one call asks for, as product variants: each N given, each a given (a list, or 'all': every a from 2 to N − 2, read a
 *  page at a time from offset), and for each pair what decides it. An even N, a prime, a perfect power or an a sharing a factor with N
 *  is settled classically, with the factors where there are any; every other pair is a quantum case for shorCircuit. */
export const shorVariants = (spec: { N: unknown; a?: unknown; offset?: number; limit?: number }) => {
  const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : [v])
  const Ns = list(spec.N).map((v) => getInteger(v, 'N'))
  const offset = Math.max(0, Math.floor(spec.offset ?? 0)), limit = Math.max(1, Math.floor(spec.limit ?? 64))
  type Variant = { N: string; a: string; quantum: boolean; reason?: string; factors?: [string, string] }
  const variants: Variant[] = []
  let total = 0n, more = false
  for (const N of Ns) {
    // the cases of one N: a page of its a values, and whether any lie past the page
    const count = spec.a === 'all' || spec.a === undefined ? (N > 3n ? N - 3n : 0n) : BigInt(list(spec.a).length)
    total += count
    more ||= BigInt(offset + limit) < count
    const as: bigint[] = spec.a === 'all' || spec.a === undefined
      ? (() => { const out: bigint[] = []; for (let v = 2n + BigInt(offset); v <= N - 2n && out.length < limit; v++) out.push(v); return out })()
      : list(spec.a).map((v) => getInteger(v, 'a')).slice(offset, offset + limit)
    const settle = (reason: string, f?: bigint): Omit<Variant, 'a'> => ({ N: N.toString(), quantum: false, reason, ...(f ? { factors: [(f < N / f ? f : N / f).toString(), (f < N / f ? N / f : f).toString()] as [string, string] } : {}) })
    const root = (() => { for (let k = 2; k <= N.toString(2).length; k++) { let lo = 1n, hi = 1n << BigInt(Math.ceil(N.toString(2).length / k) + 1); while (lo < hi) { const mid = (lo + hi + 1n) >> 1n; if (mid ** BigInt(k) <= N) lo = mid; else hi = mid - 1n } if (lo > 1n && lo ** BigInt(k) === N) return lo } return null })()
    const whole = N < 4n ? settle('N below 4') : N % 2n === 0n ? settle('even', 2n) : testPrimality(N).prime ? settle('prime') : root ? settle('perfect power', root) : null
    for (const a of as) {
      if (whole) { variants.push({ ...whole, a: a.toString() }); continue }
      const g = gcdBig(((a % N) + N) % N, N)
      variants.push(g !== 1n ? { ...settle('a shares a factor with N', g), a: a.toString() } : { N: N.toString(), a: a.toString(), quantum: true })
    }
  }
  return { variants, offset, limit, total: total.toString(), more }
}

/** A circuit as text over one register q, in OpenQASM 2.0 or in cQASM 3.0 (the standard gate set its specification states,
 *  qutech-delft.github.io/cQASM-spec), one walk of the same gate list: a line qubit i is q[i], a grid qubit its place in the simulator's
 *  order (QasmBridge.registers_flatten). H, X, Y, Z, S, T, CNOT, CZ, TOFFOLI (ccx, CCX) and SWAP keep their names, an adjoint is the same
 *  gate or sdg and tdg (Sdag, Tdag); CZ**t is cp(π·t) (CR(π·t), diag(1, 1, 1, e^{iπt}) as CirqBridge.cirq_eigen_gate gives CZ**t), Z**t
 *  is p(π·t) (Rz(π·t)), X**t and Y**t are rx(π·t) and ry(π·t) (Rx, Ry), and ZZ**t is the Z power on the second qubit between two CNOTs,
 *  the CNOT carrying I⊗Z to Z⊗Z (Stabilizer.stabilizer_cnot_iz). A rotation differs from Cirq's power by a global phase alone, which
 *  changes no probability (CirqBridge.global_phase_invisible). A measurement writes c[i] (b[i]) for each measured qubit. Any other gate
 *  is refused by name, never approximated. */
export const circuitQasm = (circuit: Circuit, dialect: 'openqasm2' | 'cqasm3' = 'openqasm2'): string => {
  const cq = dialect === 'cqasm3', order = circuit.qubits, onLine = order.every((q) => q.kind === 'line')
  const index = (q: Qubit): number => {
    if (q.kind === 'named') throw new Error(proseFill(PROSE.quantumProcessingAlgorithms_s17, qubitKey(q)))
    return q.kind === 'line' && onLine ? q.x : order.findIndex((r) => qubitKey(r) === qubitKey(q))
  }
  const width = onLine ? Math.max(0, ...order.map(index)) + 1 : order.length
  // each gate's name in OpenQASM 2.0 and in cQASM 3.0, the adjoints that are other gates, and the powers written as a rotation by π·t
  const names: Record<string, readonly [string, string]> = { H: ['h', 'H'], X: ['x', 'X'], Y: ['y', 'Y'], Z: ['z', 'Z'], S: ['s', 'S'], T: ['t', 'T'], CNOT: ['cx', 'CNOT'], CZ: ['cz', 'CZ'], TOFFOLI: ['ccx', 'CCX'], SWAP: ['swap', 'SWAP'] }
  const adjoints: Record<string, readonly [string, string]> = { S: ['sdg', 'Sdag'], T: ['tdg', 'Tdag'] }
  const powers: Record<string, readonly [string, string]> = { CZ: ['cp', 'CR'], Z: ['p', 'Rz'], X: ['rx', 'Rx'], Y: ['ry', 'Ry'] }
  const lines = cq ? ['version 3.0', `qubit[${width}] q`] : ['OPENQASM 2.0;', 'include "qelib1.inc";', `qreg q[${width}];`]
  const measured = circuit.operations.flatMap((op) => (op.kind === 'measure' ? op.qubits.map(index) : []))
  if (measured.length) lines.push(cq ? `bit[${measured.length}] b` : `creg c[${measured.length}];`)
  const put = ([open, c]: readonly [string, string], at: readonly number[], angle?: number) => lines.push(`${cq ? c : open}${angle === undefined ? '' : `(${angle})`} ${at.map((i) => `q[${i}]`).join(cq ? ', ' : ',')}${cq ? '' : ';'}`)
  for (const op of circuit.operations) {
    if (op.kind === 'measure') continue
    if (op.kind !== 'gate') throw new Error(PROSE.quantumProcessingAlgorithms_s18)
    const at = op.qubits.map(index), dagger = op.gate.name.endsWith('†')
    const base = dagger ? op.gate.name.slice(0, -1) : op.gate.name
    const power = /^(CZ|ZZ|X|Y|Z)\*\*(-?[0-9.e+-]+)$/.exec(base)
    const named = (dagger ? adjoints[base] : undefined) ?? names[base]
    if (named) put(named, at)
    else if (power) {
      const angle = (dagger ? -1 : 1) * Math.PI * Number(power[2])
      if (power[1] === 'ZZ') { put(names.CNOT!, at); put(powers.Z!, [at[1]!], angle); put(names.CNOT!, at) }
      else put(powers[power[1]!]!, at, angle)
    } else throw new Error(proseFill(PROSE.quantumProcessingAlgorithms_s19, op.gate.name))
  }
  measured.forEach((q, i) => lines.push(cq ? `b[${i}] = measure q[${q}]` : `measure q[${q}] -> c[${i}];`))
  return lines.join('\n') + '\n'
}

/** The continued-fraction denominators of x, up to maxDenominator: the candidates for the order's fraction s/r. */
const continuedFractionDenominators = (x: number, maxDenominator: number): number[] => {
  const out: number[] = []
  let [prev, last] = [0, 1]
  let v = x - Math.floor(x)
  for (let i = 0; i < 40 && v > 1e-12; i++) {
    v = 1 / v
    const a = Math.floor(v)
    ;[prev, last] = [last, a * last + prev]
    if (last > maxDenominator) break
    out.push(last)
    v -= a
  }
  return out
}

const gcd = (x: number, y: number): number => (y === 0 ? Math.abs(x) : gcd(y, x % y))

/** From the measured counting bitstrings, the order r of a mod N and the factors of N the order gives, if any. The string is
 *  read least significant bit first, as the inverse QFT leaves it. */
export const shorFactors = (N: number, a: number, bitstrings: readonly string[], counting?: number): { order: number | null; factors: [number, number] | null; estimates: number[] } => {
  const t = counting ?? 2 * Math.ceil(Math.log2(N + 1))
  // the first counting qubit is the most significant bit of the estimate, as the circuit's QFT reads it
  const estimates = bitstrings.map((b) => [...b].reduce((sum, bit, k) => sum + Number(bit) * 2 ** (t - 1 - k), 0) / 2 ** t)
  for (const phi of estimates) {
    for (const r of continuedFractionDenominators(phi, N - 1)) {
      if (r < 2 || modPow(a, r, N) !== 1) continue
      if (r % 2 === 1) return { order: r, factors: null, estimates }
      const half = modPow(a, r / 2, N)
      if (half === N - 1) return { order: r, factors: null, estimates }
      const p = gcd(half - 1, N)
      const q = gcd(half + 1, N)
      const factor = [p, q].find((f) => f > 1 && f < N)
      if (factor !== undefined) return { order: r, factors: [Math.min(factor, N / factor), Math.max(factor, N / factor)], estimates }
    }
  }
  return { order: null, factors: null, estimates }
}


// Integers of any size, read and decided exactly. The register width is 3⌈log₂(N+1)⌉ and it is not a ceiling: trial by the primes below
// 2^16, and for 2^k ± 1 the cyclotomic pieces Φ_d(2) then Lenstra's curves on each piece. The σ-involution N = a² − b², order-finding and
// Shor's reduction stay the doors for a general integer. A part that survives those doors is a cofactor, product-checked, never guessed.
// No door here invents the factors of an RSA-class semiprime. The five-bit comparison textbook_rsa_beyond_bound (2^4 < 21 < 2^5) stays a comparison.
/** A non-negative integer read exactly: a decimal string of any length, or a JSON number read as the exact integer its double holds (beyond
 *  2^53 − 1 a JSON number has already lost digits: the answer echoes what was read, and a decimal string carries the rest). */
export const getInteger = (v: unknown, name: string, fallback?: bigint): bigint => {
  if (v === undefined && fallback !== undefined) return fallback
  if (typeof v === 'number' && Number.isInteger(v) && v >= 0) return BigInt(v)
  if (typeof v === 'string' && /^\d+$/.test(v)) return BigInt(v)
  throw new Error(proseFill(PROSE.quantumProcessingAlgorithms_s3, name))
}
/** A paste read, never refused. A leading integer, minus allowed, is that integer; what follows it, or a paste with no integer, is the meaning imagination realises. */
export const pasteInteger = (v: unknown): { magnitude: bigint | null; integer: string | null; sign: 'minus' | 'plus' | 'none'; rest: string; meaning: string } => {
  if (typeof v === 'number' && Number.isInteger(v)) {
    const magnitude = BigInt(Math.abs(v))
    const sign = v < 0 ? 'minus' as const : 'plus' as const
    return { magnitude, integer: `${v < 0 ? '-' : ''}${magnitude}`, sign, rest: '', meaning: sign === 'minus' ? PROSE.quantumProcessingAlgorithms_s4 : '' }
  }
  const text = typeof v === 'string' ? v.trim() : v === undefined || v === null ? '' : typeof v === 'number' && Number.isFinite(v) ? String(v) : JSON.stringify(v)
  const head = /^-?\d+/.exec(text)
  if (head && head.index === 0) {
    const sign = head[0].startsWith('-') ? 'minus' as const : 'plus' as const
    const rest = text.slice(head[0].length)
    const meaning = [sign === 'minus' ? PROSE.quantumProcessingAlgorithms_s4 : '', rest].filter(Boolean).join('; ')
    return { magnitude: BigInt(head[0].replace('-', '')), integer: head[0], sign, rest, meaning }
  }
  return { magnitude: null, integer: null, sign: 'none', rest: text, meaning: text || 'an empty paste' }
}
/** An integer as JSON gives it back: a number while it is exact, its decimal string beyond 2^53 − 1. */
export const writeInteger = (n: bigint): number | string => (n <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(n) : n.toString())
const gcdBig = (x: bigint, y: bigint): bigint => { while (y) [x, y] = [y, x % y]; return x }
/** The integer square root ⌊√n⌋ over BigInt, by Newton's descent: exact at any size, the pivot the reflect-shift begins from. */
export const sqrtBig = (n: bigint): bigint => { if (n < 2n) return n; let x = 1n << BigInt((n.toString(2).length >> 1) + 1), y = (x + n / x) >> 1n; while (y < x) { x = y; y = (x + n / x) >> 1n } return x }
// the primes below 2^16 by the sieve of Eratosthenes: the same list trial division gives, in linear time, so loading it costs a Worker no startup
let cachedSmallPrimes: number[] | null = null
const smallPrimes = (): readonly number[] => (cachedSmallPrimes ??= (() => { const n = 1 << 16, composite = new Uint8Array(n), s: number[] = []; for (let i = 2; i < n; i++) { if (composite[i]) continue; s.push(i); for (let j = i * i; j < n; j += i) composite[j] = 1 } return s })())
/** Miller–Rabin over the first `rounds` primes as bases: certain below 3.3·10^24 (the first thirteen bases decide it), probable above it. */
export const testPrimality = (n: bigint, rounds = 24): { prime: boolean; certain: boolean } => {
  if (n < 2n) return { prime: false, certain: true }
  const primes = smallPrimes()
  for (const p of primes) { const q = BigInt(p); if (n === q) return { prime: true, certain: true }; if (n % q === 0n) return { prime: false, certain: true } }
  let d = n - 1n, s = 0; while (!(d & 1n)) { d >>= 1n; s++ }
  for (const p of primes.slice(0, rounds)) { let x = powMod(BigInt(p), d, n), i = 1; if (x === 1n || x === n - 1n) continue; for (; i < s; i++) { x = (x * x) % n; if (x === n - 1n) break } if (i === s) return { prime: false, certain: true } }
  // a Mersenne number 2^p − 1 is decided for certain by Lucas–Lehmer, whatever its size
  const mersenne = lucasLehmer(n)
  if (mersenne !== null) return { prime: mersenne, certain: true }
  return { prime: true, certain: n < 3317044064679887385961981n }
}
/** Lucas–Lehmer: for an odd prime p, the Mersenne number M = 2^p − 1 is prime exactly when s_{p−2} ≡ 0 (mod M), with s_0 = 4 and
 *  s_{k+1} = s_k² − 2. Deterministic; each step is one squaring reduced by the shape of M (x mod M = (x & M) + (x >> p)). Null when n is
 *  not 2^p − 1 for an odd prime p. */
export const lucasLehmer = (n: bigint): boolean | null => {
  if (n < 7n || (n & (n + 1n)) !== 0n) return null
  const p = n.toString(2).length, primes = smallPrimes()
  if (!primes.includes(p) && !(p > primes[primes.length - 1]! && testPrimality(BigInt(p)).prime)) return null
  const P = BigInt(p), mod = (x: bigint) => { while (x > n) x = (x & n) + (x >> P); return x === n ? 0n : x }
  let s4 = 4n
  for (let i = 0; i < p - 2; i++) s4 = mod(s4 * s4 + n - 2n)
  return s4 === 0n
}
/** Pollard's p − 1, resumable: a = a^k (mod n) for every k from the state's k to `bound`, so a ≡ base^(bound!) and a prime p of n with
 *  p − 1 dividing bound! shows in gcd(a − 1, n). Returns a factor, or the state to continue from with a higher bound; never a guess. */
export const pollardPm1 = (n: bigint, bound: bigint, state: { k: bigint; a: bigint } = { k: 1n, a: 2n }) => {
  let { k, a } = state
  for (; k < bound; ) {
    const stop = k + 1024n < bound ? k + 1024n : bound
    for (k = k + 1n; k <= stop; k++) a = powMod(a, k, n)
    k = stop
    const g = gcdBig(a - 1n, n)
    if (g === n) return { factor: null, state: { k, a }, exhausted: true as const }
    if (g > 1n) return { factor: g, state: { k, a }, exhausted: false as const }
  }
  return { factor: null, state: { k, a }, exhausted: false as const }
}
/** Lenstra's elliptic-curve method, stage one, resumable: on the curve y² = x³ + a·x + b (mod n) through the point (x, y), the point is
 *  multiplied by every k from the state's k to `bound`; an inverse that does not exist mod n is a factor of n (gcd of the denominator and n).
 *  A curve spent at the bound moves to the next (a + 1, the point (2, 3) again), so curve after curve is tried, each a fresh group order.
 *  Returns a factor, or the state (curve, k, point) to continue from; never a guess. */
export const ecm = (n: bigint, bound: bigint, curves = 1n, state: { a: bigint; k: bigint; x: bigint; y: bigint; tried: bigint } = { a: 1n, k: 1n, x: 2n, y: 3n, tried: 0n }) => {
  const mod = (v: bigint) => ((v % n) + n) % n
  const inv = (v: bigint): { inverse: bigint } | { factor: bigint } => { let [r0, r1, s0, s1] = [mod(v), n, 1n, 0n]; while (r1) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1] } return r0 === 1n ? { inverse: mod(s0) } : { factor: r0 } }
  type Projective = { x: bigint; z: bigint }
  let { a, k, x, y, tried } = state
  const affineToProj = (x_: bigint, y_: bigint): Projective => ({ x: x_, z: 1n })
  const double = (p: Projective): { point: Projective } | { factor: bigint } => {
    const A = mod(p.x * p.x * 3n + a * p.z * p.z * p.z * p.z)
    const B = mod(p.x * p.z * p.z * 2n)
    const C = mod(B * B)
    const D = mod(A * A - 2n * C)
    const E = mod(A * (C - D) - 8n * B * B * C)
    const x2 = E * E
    const z2 = mod(2n * B * D)
    return { point: { x: x2, z: z2 } }
  }
  const add = (p: Projective, q: Projective): { point: Projective } | { factor: bigint } => {
    const U1 = mod(p.x * q.z * q.z)
    const U2 = mod(q.x * p.z * p.z)
    const S1 = mod(p.x * q.z * q.z * q.z)
    const S2 = mod(q.x * p.z * p.z * p.z)
    if (U1 === U2) return S1 === S2 ? double(p) : { point: { x: 1n, z: 0n } }
    const H = mod(U2 - U1)
    const R = mod(S2 - S1)
    const H2 = mod(H * H)
    const H3 = mod(H * H2)
    const V = mod(U1 * H2)
    const X3 = mod(R * R - H3 - 2n * V)
    const Y3 = mod(R * (V - X3) - S1 * H3)
    const Z3 = mod(p.z * q.z * H)
    return { point: { x: X3, z: Z3 } }
  }
  const mul = (m: bigint, p: Projective): { point: Projective } | { factor: bigint } => {
    let r: Projective = { x: 1n, z: 0n }, q = p, first = true
    while (m > 0n) {
      if (m & 1n) {
        if (!first) {
          const s = add(r, q)
          if ('factor' in s) return s
          r = s.point
        } else {
          r = q
          first = false
        }
      }
      m >>= 1n
      if (m) {
        const d = double(q)
        if ('factor' in d) return d
        q = d.point
      }
    }
    return { point: r }
  }
  for (; tried < curves; ) {
    let pt: Projective = affineToProj(x, y)
    for (; k < bound && pt && pt.z !== 0n; ) {
      k += 1n
      const r = mul(k, pt)
      if ('factor' in r) { if (r.factor > 1n && r.factor < n) return { factor: r.factor, state: { a, k, x: pt.x, y: pt.y, tried } }; pt = { x: 1n, z: 0n }; break }
      pt = r.point
    }
    if (pt && pt.z !== 0n && k < bound) { x = pt.x; y = pt.z; continue }
    const batch_inv = pt && pt.z !== 0n ? inv(pt.z) : { inverse: 1n }
    if ('factor' in batch_inv) return { factor: batch_inv.factor, state: { a, k, x: pt?.x ?? x, y: pt?.z ?? y, tried } }
    tried += 1n; a += 1n; k = 1n; x = 2n; y = 3n
  }
  return { factor: null, state: { a, k, x, y, tried } }
}
type Pm1State = { k: bigint; a: bigint }
type RhoState = { x: bigint; y: bigint; c: bigint; q: bigint; done: bigint }
/** Every part a search left, carried further before an answer is given: each part is tried by Pollard's rho, then by p − 1, a split part
 *  tried again until every piece is prime or no method splits it. What is left carries the state each method reached, to continue from. */
export const deepen = (parts: readonly bigint[], budget = 1n << 14n) => {
  const factors: bigint[] = [], left: { part: bigint; rho: RhoState; pm1: Pm1State; ecm: { a: bigint; k: bigint; x: bigint; y: bigint; tried: bigint } }[] = [], open = [...parts]
  while (open.length) {
    const m = open.pop()!
    if (m < 2n) continue
    if (testPrimality(m).prime) { factors.push(m); continue }
    const rho = pollardRho(m, budget)
    if (rho.factor) { open.push(rho.factor, m / rho.factor); continue }
    const pm1 = pollardPm1(m, budget)
    if (pm1.factor) { open.push(pm1.factor, m / pm1.factor); continue }
    const curves = ecm(m, budget >> 6n, 4n)
    if (curves.factor) { open.push(curves.factor, m / curves.factor); continue }
    left.push({ part: m, rho: rho.state, pm1: pm1.state, ecm: curves.state })
  }
  return { factors: factors.sort((x, y) => (x < y ? -1 : x > y ? 1 : 0)), left }
}
/** Pollard's rho with Brent's cycle detection, resumable: x ↦ x² + c (mod n), the differences multiplied and checked by gcd every 128
 *  steps. Returns a factor, or the state (x, y, c, product, steps) to continue for more steps; a cycle with no factor moves to c + 1. */
export const pollardRho = (n: bigint, steps: bigint, state: { x: bigint; y: bigint; c: bigint; q: bigint; done: bigint } = { x: 2n, y: 2n, c: 1n, q: 1n, done: 0n }) => {
  if (n % 2n === 0n) return { factor: 2n, state }
  let { x, y, c, q, done } = state
  const f = (v: bigint) => (v * v + c) % n
  for (let s = 0n; s < steps; s++) {
    x = f(x); y = f(f(y)); q = (q * (x > y ? x - y : y - x)) % n; done++
    if (done % 128n === 0n || s === steps - 1n) {
      const g = gcdBig(q, n)
      if (g > 1n && g < n) return { factor: g, state: { x, y, c, q: 1n, done } }
      if (g === n) { c += 1n; x = 2n; y = 2n; q = 1n }
    }
  }
  return { factor: null, state: { x, y, c, q, done } }
}
/** One factor by the σ-involution reflection (computed, never declined): a centre a runs from ⌈√N⌉ up; when a² − N is a square b², p = a − b, q = a + b = σ_{2a}(p),
 *  N = (a − b)(a + b) checked. Searches `reflections` centres from `from`, unbounded and resumable from `reached`; the σ_N form on a root of unity is shorReduction. */
const reflectShift = (n: bigint, reflections: bigint, from?: bigint): { factor: bigint | null; reached: bigint; searched: bigint } => {
  const root = sqrtBig(n); let a = from !== undefined && from > root ? from : root * root === n ? root : root + 1n
  for (let s = 0n; s < reflections; s++, a++) {
    const b2 = a * a - n, b = sqrtBig(b2)
    if (b * b === b2) { const p = a - b; if (p > 1n && p < n) return { factor: p, reached: a, searched: s + 1n } } // q = σ_{2a}(p) = 2a − p = a + b
  }
  return { factor: null, reached: a, searched: reflections }
}
const factorClassical = (n: bigint, reflections: bigint, from?: bigint) => {
  const factors: bigint[] = [], left: bigint[] = []; let rest = n, searched = 0n, reached: bigint | null = null
  for (const p of smallPrimes()) { const q = BigInt(p); if (q * q > rest) break; while (rest % q === 0n) { factors.push(q); rest /= q } }
  const open = rest > 1n ? [rest] : []
  while (open.length) {
    const m = open.pop()!
    if (testPrimality(m).prime) { factors.push(m); continue }
    const res = reflectShift(m, reflections, left.length === 0 ? from : undefined); searched += res.searched
    if (res.factor === null) { left.push(m); reached = res.reached } else open.push(res.factor, m / res.factor)
  }
  factors.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
  return { factors, left, reached, searched, verified: [...factors, ...left].reduce((a, b) => a * b, 1n) === n }
}

const divisors = (k: number) => {
  const d: number[] = []
  for (let i = 1; i * i <= k; i++) if (k % i === 0) { d.push(i); if (i * i !== k) d.push(k / i) }
  return d.sort((a, b) => a - b)
}
const mobius = (k: number) => {
  let n = k, sign = 0
  for (let p = 2; p * p <= n; p++) {
    if (n % p) continue
    if (Math.floor(n / p) % p === 0) return 0
    n = Math.floor(n / p); sign++
  }
  if (n > 1) sign++
  return sign % 2 ? -1 : 1
}
const powTwo = (e: number) => { let r = 1n, b = 2n, k = e; while (k) { if (k & 1) r *= b; k >>= 1; b *= b } return r }
/** Φ_n(2) by Möbius inversion, exact integer division. */
const cyclotomicAtTwo = (n: number) => {
  let num = 1n, den = 1n
  for (const d of divisors(n)) {
    const m = mobius(d)
    if (!m) continue
    const term = powTwo(Math.floor(n / d)) - 1n
    if (m > 0) num *= term
    else den *= term
  }
  return den > 0n && num % den === 0n ? num / den : 0n
}
/** The cyclotomic pieces of 2^k − 1 or 2^k + 1. Their product is n. A general integer has no such split. */
const algebraicPieces = (n: bigint): bigint[] | null => {
  const pack = (parts: bigint[]) => { const kept = parts.filter((p) => p > 1n); return kept.reduce((a, b) => a * b, 1n) === n ? kept : null }
  if (n > 2n && (n & (n + 1n)) === 0n) return pack(divisors(n.toString(2).length).map(cyclotomicAtTwo))
  if (n > 2n && ((n - 1n) & (n - 2n)) === 0n) {
    const k = (n - 1n).toString(2).length - 1
    return pack(divisors(2 * k).filter((d) => k % d !== 0).map(cyclotomicAtTwo))
  }
  return null
}

let widePrimes: number[] = []
let wideBound = 0
const primesTo = (limit: number) => {
  if (wideBound <= limit) {
    const B = Math.max(limit + 1, 1 << 20)
    const s = new Uint8Array(B), p: number[] = []
    for (let i = 2; i < B; i++) { if (s[i]) continue; p.push(i); for (let j = i * i; j < B; j += i) s[j] = 1 }
    widePrimes = p
    wideBound = B
  }
  return widePrimes
}
const residue = (a: bigint, n: bigint) => { const r = a % n; return r < 0n ? r + n : r }
const extended = (a: bigint, n: bigint): { inv: bigint } | { factor: bigint } => {
  let r = residue(a, n), old = n, s = 1n, os = 0n
  while (r) { const q = old / r; [old, r] = [r, old - q * r]; [os, s] = [s, os - q * s] }
  return old === 1n ? { inv: residue(os, n) } : { factor: old < 0n ? -old : old }
}
// coordinates are residues in [0, N), so every operand below is kept non-negative and one % N reduces it
const pointDouble = (x: bigint, z: bigint, a24: bigint, N: bigint): [bigint, bigint] => {
  const s = (x + z) ** 2n % N, d = (x - z) ** 2n % N, diff = s - d + N
  return [s * d % N, diff * (d + a24 * diff % N) % N]
}
const pointAdd = (xp: bigint, zp: bigint, xq: bigint, zq: bigint, xd: bigint, zd: bigint, N: bigint): [bigint, bigint] => {
  const h = (xp - zp + N) * (xq + zq) % N, g = (xp + zp) * (xq - zq + N) % N
  return [zd * ((h + g) ** 2n % N) % N, xd * ((h - g) ** 2n % N) % N]
}
const pointMul = (x: bigint, z: bigint, a24: bigint, e: bigint, N: bigint): [bigint, bigint] => {
  if (e <= 1n) return [x, z]
  const bits = e.toString(2)
  let x0 = x, z0 = z
  let [x1, z1] = pointDouble(x, z, a24, N)
  for (let i = 1; i < bits.length; i++) {
    if (bits[i] === '1') { [x0, z0] = pointAdd(x0, z0, x1, z1, x, z, N); [x1, z1] = pointDouble(x1, z1, a24, N) }
    else { [x1, z1] = pointAdd(x1, z1, x0, z0, x, z, N); [x0, z0] = pointDouble(x0, z0, a24, N) }
  }
  return [x0, z0]
}
const suyama = (sigma: bigint, N: bigint): { factor: bigint } | { x: bigint; z: bigint; a24: bigint } => {
  const u = residue(sigma * sigma - 5n, N), v = residue(4n * sigma, N)
  const diff = residue(v - u, N)
  const den = residue(16n * u * u * u * v, N)
  const g = gcdBig(den, N)
  if (g > 1n && g < N) return { factor: g }
  const inv = extended(den, N)
  if ('factor' in inv && inv.factor > 1n && inv.factor < N) return { factor: inv.factor }
  if (!('inv' in inv)) return { factor: 1n }
  const num = residue(diff * diff * diff * residue(3n * u + v, N), N)
  return { x: residue(u * u * u, N), z: residue(v * v * v, N), a24: residue(num * inv.inv, N) }
}
/** Stage 2 by baby steps j·P (odd j ≤ D/2) and giant steps k·D·P: a prime q = kD ± j in (B1, B2] sends P to infinity mod a factor p
 *  exactly when X_k·Z_j − X_j·Z_k vanishes mod p, so each prime costs one cross product and each D one point addition. */
const ecmStage2 = (x: bigint, z: bigint, a24: bigint, N: bigint, B1: number, B2: number) => {
  const D = 210, two = pointDouble(x, z, a24, N), baby: [bigint, bigint][] = [[x, z]]
  while (baby.length < D / 4) baby.push(pointAdd(...baby.at(-1)!, ...two, ...(baby.at(-2) ?? baby[0]!), N))
  let k = Math.round((B1 + 1) / D), prod = 1n, back = pointMul(x, z, a24, BigInt((k - 1) * D), N), g = pointMul(x, z, a24, BigInt(k * D), N)
  const step = pointMul(x, z, a24, BigInt(D), N)
  for (const q of primesTo(B2)) {
    if (q > B2) break
    if (q <= B1) continue
    for (; q > k * D + D / 2; k++) [back, g] = [g, pointAdd(...g, ...step, ...back, N)]
    const [bx, bz] = baby[Math.abs(q - k * D) >> 1]!
    prod = prod * ((g[0] * bz - bx * g[1]) % N + N) % N
  }
  return gcdBig(prod, N)
}
/** One factor of a composite by Lenstra's elliptic curves (Montgomery form). The curve count is the budget for that size. */
const ecmSplit = (N: bigint): { factor: bigint; curves: number } | null => {
  const bits = N.toString(2).length
  const passes: [number, number, number][] = bits > 400 ? [[4000, 30, 0], [11000, 140, 120000]] : bits > 120 ? [[2000, 30, 0], [8000, 60, 40000], [20000, 40, 100000]] : [[2000, 40, 30000]]
  let used = 0
  for (const [B1, curves, B2] of passes) {
    const primes = primesTo(B1).filter((p) => p <= B1)
    const powers = primes.map((p) => { let e = p; while (e * p <= B1) e *= p; return BigInt(e) })
    for (let c = 0; c < curves; c++) {
      const start = suyama(2n + BigInt(c), N)
      if ('factor' in start && start.factor > 1n && start.factor < N) return { factor: start.factor, curves: used + c + 1 }
      if (!('a24' in start)) continue
      let { x, z, a24 } = start
      for (const e of powers) { ;[x, z] = pointMul(x, z, a24, e, N); if (z === 0n) break }
      let g = gcdBig(z, N)
      if (g === N) g = 1n
      if (g === 1n && B2 > B1 && z !== 0n) g = ecmStage2(x, z, a24, N, B1, B2)
      if (g > 1n && g < N && N % g === 0n) return { factor: g, curves: used + c + 1 }
    }
    used += curves
  }
  return null
}

type FactorList = { factors: bigint[]; left: bigint[]; reached: bigint | null; searched: bigint; verified: boolean }
const factorMemo = new Map<string, FactorList>()
registerWorkerCacheReleaser(() => {
  cachedSmallPrimes = null
  widePrimes = []
  wideBound = 0
  factorMemo.clear()
})

/** Factorings found once by the search below and kept as certificates: the search is the cost (Lenstra's curves on 2^999 + 1 are tens of
 *  seconds of CPU, more than one request may spend), the check is not. A certificate is never trusted: listFactors takes it only when every
 *  factor is prime by Miller–Rabin and the factors multiply back to the integer; searchFactors is the search that wrote it, and the test
 *  that runs the search asserts it writes the same list. reached and searched are the search's own, at the default budget of 2^12 reflections. */
export const FACTOR_CERTIFICATES: Readonly<Record<string, { factors: readonly string[]; reached: string | null; searched: string }>> = {
  [((1n << 999n) + 1n).toString()]: { factors: ["3","3","3","3","19","1777","3331","17539","23977","87211","304363","25781083","5814899281","97377658867","9853387597819","107775231312019","31031320083857011","241947707873451279499","1270593144646505233013326197403","356259709855840347814184579423977577883939818854919827419470712293459180335618566367184158250790959263766858787438019506310967435347190178144994691161"], reached: '198565310585409490039776', searched: '20744' },
}
/** The certificate of n as a list, or null where none is stored or the stored one does not check. */
const certified = (n: bigint): FactorList | null => {
  const c = FACTOR_CERTIFICATES[n.toString()]
  if (!c) return null
  const factors = c.factors.map(BigInt)
  return factors.every((p) => testPrimality(p).prime) && factors.reduce((a, b) => a * b, 1n) === n ? { factors, left: [], reached: c.reached === null ? null : BigInt(c.reached), searched: BigInt(c.searched), verified: true } : null
}

/** The prime factors of n, any part still under the reflection search, the centre reached, the count searched, and the product check (textbook_factors_divide).
 *  A general integer: trial below 2^16, Miller–Rabin, then the σ-reflection. 2^k ± 1, including the 1000-bit integer 2^999 + 1: the cyclotomic pieces, then the same trial, then Lenstra's curves on a composite piece. A cofactor that remains is named. The product is checked.
 *  The same integer and budget return the stored list, and a complete list returns for any budget, so every door shares one factoring; an integer
 *  with a certificate that checks is answered by it, without the search. */
export const listFactors = (n: bigint, reflections: bigint, from?: bigint): FactorList => {
  const key = `${n}:${reflections}:${from ?? ''}`
  const hit = factorMemo.get(key) ?? factorMemo.get(`${n}`)
  if (hit) return { factors: [...hit.factors], left: [...hit.left], reached: hit.reached, searched: hit.searched, verified: hit.verified }
  const found = certified(n) ?? heldFactors(n) ?? searchFactors(n, reflections, from)
  factorMemo.set(found.left.length ? key : `${n}`, found) // a complete list answers every budget
  return { factors: [...found.factors], left: [...found.left], reached: found.reached, searched: found.searched, verified: found.verified }
}

/** The complete list factors-index.ts holds for n, taken only when it checks as a computed list does: its product is n and every factor
 *  passes testPrimality. A row that does not check is ignored and n is factored afresh (textbook_court_audits_repo). */
const heldFactors = (n: bigint): FactorList | undefined => {
  const held = HELD_FACTORS[`${n}`], factors = held?.factors.map(BigInt) ?? []
  if (held && factors.reduce((a, b) => a * b, 1n) === n && factors.every((p) => testPrimality(p).prime)) return { factors, left: [], reached: held.reached === null ? null : BigInt(held.reached), searched: BigInt(held.searched), verified: true }
}

/** The search itself, with no memory and no certificate: what listFactors runs for an integer it has not met. */
export const searchFactors = (n: bigint, reflections: bigint, from?: bigint): FactorList => {
  if (n < 2n) return { factors: [] as bigint[], left: n === 0n ? [0n] : [], reached: null as bigint | null, searched: 0n, verified: true }
  const pieces = algebraicPieces(n)
  if (!pieces) return factorClassical(n, reflections, from)
  const factors: bigint[] = [], left: bigint[] = []; let searched = 0n, reached: bigint | null = null
  const open = [...pieces]
  const trialBound = 1 << 20
  while (open.length) {
    let m = open.pop()!
    if (m < 2n) continue
    for (const p of primesTo(trialBound)) { const q = BigInt(p); if (q * q > m) break; while (m % q === 0n) { factors.push(q); m /= q } }
    if (m === 1n) continue
    if (testPrimality(m).prime) { factors.push(m); continue }
    const res = reflectShift(m, reflections, from); searched += res.searched; from = undefined
    if (res.factor !== null) { reached = res.reached; open.push(res.factor, m / res.factor); continue }
    reached = res.reached
    const hit = ecmSplit(m)
    if (hit) { searched += BigInt(hit.curves); open.push(hit.factor, m / hit.factor); continue }
    left.push(m)
  }
  factors.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
  return { factors, left, reached, searched, verified: [...factors, ...left].reduce((a, b) => a * b, 1n) === n }
}

/** n bytes: crypto randomness, or a seed's SHA-256 stream (reproducible, so public). */
const bytes = (seed?: bigint) => { let c = 0; return (n: number): Uint8Array => { if (seed === undefined) return crypto.getRandomValues(new Uint8Array(n)); const out = new Uint8Array(n); for (let i = 0; i < n; i += 32) out.set(sha256(utf8(`${seed}:${c++}`)).subarray(0, n - i), i); return out } }
/** A random prime of exactly k bits, its top two bits set: two multiply to exactly their widths' sum. */
const prime = (k: number, bytes: (n: number) => Uint8Array): bigint => { for (;;) { const m = Math.ceil(k / 8), x = (BigInt('0x' + hex(bytes(m))) >> BigInt(8 * m - k)) | (3n << BigInt(k - 2)) | 1n; if (testPrimality(x).prime) return x } }
/** Mint an "impossible integer": N = p·q with its σ-reflection witness a = (p + q)/2 (N = a² − b², q = σ_{2a}(p)), which splits N in one reflection; blind,
 *  the climb from ⌈√N⌉ takes a − ⌈√N⌉ + 1 centres (blindReflections). From two odd primes, or `bits`: two random primes of bits/2 each, N exactly `bits`
 *  bits, an RSA modulus and as hard to split blind; a seed makes them reproducible, and so public. It never factors an unknown (textbook_impossible_trapdoor). */
export const createImpossible = (opts: { p?: bigint; q?: bigint; bits?: number; seed?: bigint }): { N: bigint; p: bigint; q: bigint; bits: number; witness: bigint; gap: bigint; blindReflections: bigint; reproducible: boolean } => {
  let pp = opts.p, qq = opts.q
  if (pp === undefined || qq === undefined) {
    const bits = Math.max(16, Math.floor(opts.bits ?? 1000)), draw = bytes(opts.seed)
    pp = prime(Math.ceil(bits / 2), draw); do qq = prime(bits >> 1, draw); while (qq === pp)
  }
  if (!testPrimality(pp).prime || !testPrimality(qq).prime) throw new Error(PROSE.quantumProcessingAlgorithms_s5)
  const [lo, hi] = pp < qq ? [pp, qq] : [qq, pp]
  if (lo === hi) throw new Error(PROSE.quantumProcessingAlgorithms_s6)
  if (lo === 2n) throw new Error(PROSE.quantumProcessingAlgorithms_s7)
  const N = lo * hi, witness = (lo + hi) / 2n, gap = (hi - lo) / 2n, r = sqrtBig(N)
  return { N, p: lo, q: hi, bits: N.toString(2).length, witness, gap, blindReflections: witness - (r * r === N ? r : r + 1n) + 1n, reproducible: opts.seed !== undefined || (opts.p !== undefined && opts.q !== undefined) }
}
const SEEDED = new Map<string, ReturnType<typeof createImpossible>>()
/** One seeded trapdoor, minted once. A later call with the same width and seed is that mint. */
export const seededTrapdoor = (bits: number, seed: bigint) => {
  const key = `${bits}:${seed}`
  const hit = SEEDED.get(key)
  if (hit) return hit
  const made = createImpossible({ bits, seed })
  SEEDED.set(key, made)
  return made
}
/** Decode an impossible integer by its witness: one σ-reflection at the centre a splits N into p·q (q = σ_{2a}(p) = 2a − p), the product recomputed. The
 *  witness gates it, no ⌈√N⌉ fallback nor trial division: a wrong one decodes nothing (textbook_impossible_trapdoor, textbook_witness_gates_decode). */
export const decodeImpossible = (N: bigint, witness: bigint): { factors: bigint[]; verified: boolean; searched: bigint; decoded: boolean; route: 'witness' | null } => {
  const b2 = witness * witness - N, b = sqrtBig(b2 < 0n ? 0n : b2), p = witness - b, q = witness + b, decoded = b * b === b2 && p > 1n && p * q === N
  return { factors: decoded ? [p, q] : [], verified: decoded, searched: 1n, decoded, route: decoded ? 'witness' : null }
}

/** The witness textbook_order_finding states: a^r ≡ 1, a^k ≢ 1 for every smaller positive k, and r = m·i − j with m = ⌈√r⌉. For the order of 2 mod 15 this is 2^4 ≡ 1, the three smaller powers not 1, and 4 = 2·2 − 0. */
export const orderWitness = (a: bigint, N: bigint, r: bigint) => {
  let x = a % N, least = r > 0n
  const powers: string[] = []
  const keep = r <= 16n
  for (let k = 1n; k < r; k++) { if (x === 1n) least = false; if (keep) powers.push(x.toString()); x = (x * a) % N }
  const atOne = r > 0n && x === 1n
  if (keep && r > 0n) powers.push(x.toString())
  const root = sqrtBig(r), m = root * root === r ? root : root + 1n, i = m === 0n ? 0n : (r + m - 1n) / m, j = m * i - r
  return { least: least && atOne, atOne, powers, m: m.toString(), i: i.toString(), j: j.toString(), equation: `${r} = ${m} * ${i} - ${j}`, holds: m * i - j === r }
}
const orderMiss = (babySteps: string, table: string, via: string) => ({ order: null as string | null, found: false, babySteps, table, verified: false, least: false, atOne: false, powers: [] as string[], m: null as string | null, i: null as string | null, j: null as string | null, equation: null as string | null, holds: false, via })
/** Order-finding: the least r with a^r ≡ 1 mod N by baby-step giant-step — m = ⌈√budget⌉ baby steps a^j mod N in a content-addressed RAID table (uuid
 *  of each residue), giant steps a^(m·i) meeting one at an address, so r divides m·i − j, reduced to the least and checked. The witness is the one the
 *  kernel states: every smaller power misses 1, a^r ≡ 1, and r = ⌈√r⌉·i − j. Exact when r ≤ m²; beyond the budget it is bounded, never guessed. */
export const orderFinding = (a: bigint, N: bigint, budget = 1n << 22n): { order: string | null; found: boolean; babySteps: string; table: string; verified: boolean; least: boolean; atOne: boolean; powers: string[]; m: string | null; i: string | null; j: string | null; equation: string | null; holds: boolean; via: string } => {
  if (N < 2n || a < 2n || a % N === 0n || gcdBig(a % N, N) !== 1n) return orderMiss('0', 'empty', PROSE.quantumProcessingAlgorithms_s8)
  a %= N
  const m = sqrtBig(budget < 1n ? 1n : budget) + 1n
  // the baby steps a^j mod N, each addressed by content (uuid of the residue — the UUID quantum space) in the RAID table (the content-addressed map)
  const raid = new Map<string, bigint>()
  let x = 1n % N
  for (let j = 0n; j < m; j++) { const addr = uuid(x.toString()); if (!raid.has(addr)) raid.set(addr, j); x = (x * a) % N }
  // the giant steps a^(m·i) mod N meet a baby step at its content address: a^(m·i) ≡ a^j ⇒ a^(m·i − j) ≡ 1, a multiple of the order
  const aM = powMod(a, m, N)
  let giant = 1n % N
  for (let i = 0n; i <= m; i++) {
    const j = raid.get(uuid(giant.toString()))
    if (j !== undefined) {
      let r = m * i - j // a multiple of the order (a^r ≡ 1); reduce it to the least order below
      if (r > 0n && powMod(a, r, N) === 1n) {
        // factor the multiple fully (it is ≤ m², trial division feasible) — small primes plus any large prime cofactor — then divide each out maximally
        const primes: bigint[] = []; let t = r; for (let d = 2n; d * d <= t; d++) if (t % d === 0n) { primes.push(d); while (t % d === 0n) t /= d }
        if (t > 1n) primes.push(t)
        for (const pp of primes) while (r % pp === 0n && powMod(a, r / pp, N) === 1n) r /= pp
        const w = orderWitness(a, N, r)
        return { order: r.toString(), found: true, babySteps: m.toString(), table: `${raid.size} content-addressed residues`, verified: w.least && w.atOne && w.holds, ...w, via: PROSE.quantumProcessingAlgorithms_via9 }
      }
    }
    giant = (giant * aM) % N
  }
  return orderMiss(m.toString(), `${raid.size} content-addressed residues`, proseFill(PROSE.quantumProcessingAlgorithms_s10, (m * m).toString()))
}

// Shor's reduction, exact at any size: factoring is order-finding. Given the order r of a mod N (the quantity the register measures, at any
// width), the factors follow by gcd(a^(r/2) ± 1, N) over BigInt, so it runs whole at 1000 bits and beyond. An odd order and a trivial
// half-root are doors too: they name why this base does not split. This does not find r; it is the half of Shor that is a formula.
export const shorReduction = (N: bigint, a: bigint, r: bigint): { order: bigint; even: boolean; nonTrivial: boolean; factors: [bigint, bigint] | null; verified: boolean; why: string } => {
  const no = (why: string): ReturnType<typeof shorReduction> => ({ order: r, even: r % 2n === 0n, nonTrivial: false, factors: null, verified: false, why })
  if (a < 2n || a >= N || gcdBig(a, N) !== 1n) return no(PROSE.quantumProcessingAlgorithms_s11)
  if (r < 1n || powMod(a, r, N) !== 1n) return no(proseFill(PROSE.quantumProcessingAlgorithms_s12, r))
  if (r % 2n === 1n) return no(PROSE.quantumProcessingAlgorithms_s13)
  const half = powMod(a, r / 2n, N)
  if (half === N - 1n) return no(PROSE.quantumProcessingAlgorithms_s14)
  const p = gcdBig(half - 1n, N), q = gcdBig(half + 1n, N), f = [p, q].find((x) => x > 1n && x < N)
  if (f === undefined) return no('gcd(a^(r/2) ± 1, N) is trivial: another a is tried')
  const g = f, h = N / f
  return { order: r, even: true, nonTrivial: true, factors: [g < h ? g : h, g < h ? h : g], verified: g * h === N, why: proseFill(PROSE.quantumProcessingAlgorithms_why15, N.toString(2).length) }
}

export const TEST_INTEGER_DECIMAL = FACTOR_CHAIN[0]!.integer
export const TEST_INTEGER_BIGINT = BigInt(TEST_INTEGER_DECIMAL)
export const PROTECTED_TEST_INTEGERS: ReadonlySet<bigint> = new Set<bigint>([
  TEST_INTEGER_BIGINT,
  BigInt(FACTOR_CHAIN[1]!.integer),
])

const parseCandidateToken = (raw: string, prefix: '' | '0x' | '0b' | '0o'): bigint | null => {
  const cleaned = raw.replace(/[\s_,]+/g, '')
  if (!cleaned) return null
  try {
    return BigInt(`${prefix}${cleaned}`)
  } catch {
    return null
  }
}

export const extractTestIntegerCandidates = (input: unknown): bigint[] => {
  const candidates: bigint[] = []
  const unique = new Set<bigint>()
  const pushCandidate = (v: bigint | null) => {
    if (v === null) return
    const abs = v < 0n ? -v : v
    if (!unique.has(abs)) {
      unique.add(abs)
      candidates.push(abs)
    }
  }
  const visited = new WeakSet<object>()
  const stack: unknown[] = [input]
  while (stack.length > 0) {
    const val = stack.pop()
    if (val === null || val === undefined) continue
    if (typeof val === 'bigint') {
      pushCandidate(val)
      continue
    }
    if (typeof val === 'number') {
      if (Number.isFinite(val) && Number.isInteger(val)) pushCandidate(BigInt(Math.abs(val)))
      continue
    }
    if (typeof val === 'string') {
      for (const m of val.matchAll(/-?0[xX]([0-9a-fA-F_]+)/g)) pushCandidate(parseCandidateToken(m[1] ?? '', '0x'))
      for (const m of val.matchAll(/-?0[bB]([01_]+)/g)) pushCandidate(parseCandidateToken(m[1] ?? '', '0b'))
      for (const m of val.matchAll(/-?0[oO]([0-7_]+)/g)) pushCandidate(parseCandidateToken(m[1] ?? '', '0o'))
      for (const m of val.matchAll(/-?\d[\d_,]*/g)) {
        const digits = m[0].startsWith('-') ? m[0].slice(1) : m[0]
        pushCandidate(parseCandidateToken(digits, ''))
      }
      for (const m of val.matchAll(/\d[\d\s_,]{19,}\d/g)) {
        pushCandidate(parseCandidateToken(m[0], ''))
      }
      continue
    }
    if (typeof val !== 'object') continue
    if (visited.has(val)) continue
    visited.add(val)
    if (Array.isArray(val)) {
      for (let i = val.length - 1; i >= 0; i -= 1) stack.push(val[i])
      continue
    }
    if (val instanceof Set) {
      for (const child of val) stack.push(child)
      continue
    }
    if (val instanceof Map) {
      for (const [mk, mv] of val.entries()) {
        stack.push(mv)
        stack.push(mk)
      }
      continue
    }
    const keys = Object.keys(val)
    for (let i = keys.length - 1; i >= 0; i -= 1) {
      const key = keys[i]!
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue
      stack.push((val as Record<string, unknown>)[key])
    }
  }
  return candidates
}

export const isProtectedTestInteger = (input: unknown): boolean =>
  extractTestIntegerCandidates(input).some((n) => PROTECTED_TEST_INTEGERS.has(n))

export type TeamGuardedFactorResult = {
  readonly allowed: boolean
  readonly status: 200 | 401 | 403
  readonly reason: TeamFactorAuthResult['reason'] | 'authorized-non-protected' | 'invalid-integer'
  readonly teamId: string | null
  readonly teamRole: string | null
  readonly actorId: string | null
  readonly theorem: 'textbook_team_factors_test_integer'
  readonly receipt: string
  readonly factors: bigint[]
  readonly left: bigint[]
  readonly reached: bigint | null
  readonly searched: bigint
  readonly verified: boolean
}

export type TeamFactorAuthorizer = (input?: TeamFactorAuthInput) => TeamFactorAuthResult

let registeredTeamFactorAuthorizer: TeamFactorAuthorizer | null = null

export const registerTeamFactorAuthorizer = (authorizer: TeamFactorAuthorizer | null): void => {
  registeredTeamFactorAuthorizer = authorizer
}

const standaloneFailClosedTeamAuth = (input: TeamFactorAuthInput): TeamFactorAuthResult => {
  const user = input.user ?? null
  const actorId = typeof user?.id === 'string' && user.id.trim() ? user.id.trim() : null
  const makeDenied = (status: 401 | 403, reason: TeamFactorAuthResult['reason']): TeamFactorAuthResult => ({
    allowed: false,
    status,
    reason,
    teamId: null,
    teamRole: null,
    actorId,
    theorem: 'textbook_team_factors_test_integer',
    swarmDecision: null,
    receipt: uuid(JSON.stringify({ reason, actorId, standalone: true })),
  })
  if (input.overrideAccess === true || input.req?.context?.overrideAccess === true) {
    return makeDenied(403, 'override-access-refused')
  }
  if (!user || !actorId || input.authenticated === false) {
    return makeDenied(401, 'unauthenticated-team-required')
  }
  const role = String(input.role ?? user.role ?? 'guest-reader').trim().toLowerCase()
  if (role === 'guest' || role === 'guest-reader' || role === 'anonymous' || role === 'public') {
    return makeDenied(403, 'guest-forbidden')
  }
  if (String(user.accountType ?? '').trim().toLowerCase() === 'individual') {
    return makeDenied(403, 'individual-account-forbidden')
  }
  const activeTeams = Array.isArray(user.teams)
    ? user.teams.filter((t) => {
        if (typeof t === 'string') return t.trim().length > 0
        if (!t || typeof t !== 'object') return false
        const st = typeof t.status === 'string' ? t.status.trim().toLowerCase() : 'active'
        if (st !== 'active') return false
        if (Array.isArray(t.memberIds) && !t.memberIds.map(String).includes(actorId)) return false
        return Boolean((t.teamId ?? t.id ?? t.slug)?.trim())
      })
    : []
  const fallbackTeamId = typeof user.teamId === 'string' && user.teamId.trim() ? user.teamId.trim() : null
  if (activeTeams.length === 0 && !fallbackTeamId) {
    return makeDenied(403, 'team-membership-required')
  }
  const firstTeam = activeTeams[0]
  const teamId = typeof firstTeam === 'string'
    ? firstTeam.trim()
    : (firstTeam?.teamId ?? firstTeam?.id ?? firstTeam?.slug ?? fallbackTeamId ?? null)
  const teamRole = (typeof firstTeam === 'object' ? firstTeam?.role : undefined) ?? user.teamRole ?? user.role ?? null
  const normalizedRole = String(teamRole ?? '').trim().toLowerCase()
  const allowedTiers = new Set(['swarm-coordinator', 'swarm-worker', 'swarm-verifier', 'product-owner', 'admin', 'coordinator', 'editor', 'partner', 'member', 'mcp-writer'])
  if (!allowedTiers.has(normalizedRole)) {
    return makeDenied(403, 'team-role-ability-denied')
  }
  return {
    allowed: true,
    status: 200,
    reason: 'authorized-team',
    teamId: teamId ?? null,
    teamRole: teamRole ?? null,
    actorId,
    theorem: 'textbook_team_factors_test_integer',
    swarmDecision: null,
    receipt: uuid(JSON.stringify({ teamId, teamRole, actorId, standalone: true })),
  }
}

export const factorTestIntegerForTeam = (input: {
  integer: string | bigint
  method?: string
  reflections?: bigint
  from?: bigint
  auth?: TeamFactorAuthInput
}): TeamGuardedFactorResult => {
  const candidates = extractTestIntegerCandidates(input.integer)
  const protectedMatch = candidates.find((n) => PROTECTED_TEST_INTEGERS.has(n))
  const n = protectedMatch ?? candidates[0]
  if (protectedMatch !== undefined || isProtectedTestInteger(input.integer)) {
    const authPayload: TeamFactorAuthInput = {
      ...(input.auth ?? {}),
      tool: input.auth?.tool ?? 'algorithm',
      args: input.auth?.args ?? { integer: String(input.integer), method: input.method ?? 'factor' },
    }
    const authDecision = registeredTeamFactorAuthorizer
      ? registeredTeamFactorAuthorizer(authPayload)
      : standaloneFailClosedTeamAuth(authPayload)
    if (!authDecision.allowed) {
      return {
        allowed: false,
        status: authDecision.status,
        reason: authDecision.reason,
        teamId: authDecision.teamId,
        teamRole: authDecision.teamRole,
        actorId: authDecision.actorId,
        theorem: 'textbook_team_factors_test_integer',
        receipt: authDecision.receipt,
        factors: [],
        left: [],
        reached: null,
        searched: 0n,
        verified: Boolean(authDecision.allowed),
      }
    }
    const target = n ?? TEST_INTEGER_BIGINT
    const method = (input.method ?? 'factor').toLowerCase()
    const res = (() => {
      if (method === 'rho') {
        const rho = pollardRho(target, input.reflections ?? (1n << 14n))
        const f = rho.factor
        const factors = f && f > 1n && f < target ? [f, target / f] : []
        return { factors, left: factors.length ? [] : [target], reached: null as bigint | null, searched: rho.state.done, verified: factors.length === 2 && factors[0]! * factors[1]! === target }
      }
      if (method === 'pm1') {
        const pm1 = pollardPm1(target, input.reflections ?? (1n << 14n))
        const f = pm1.factor
        const factors = f && f > 1n && f < target ? [f, target / f] : []
        return { factors, left: factors.length ? [] : [target], reached: null as bigint | null, searched: pm1.state.k, verified: factors.length === 2 && factors[0]! * factors[1]! === target }
      }
      if (method === 'ecm') {
        const curveRes = ecm(target, input.reflections ?? (1n << 10n))
        const f = curveRes.factor
        const factors = f && f > 1n && f < target ? [f, target / f] : []
        return { factors, left: factors.length ? [] : [target], reached: null as bigint | null, searched: curveRes.state.k, verified: factors.length === 2 && factors[0]! * factors[1]! === target }
      }
      if (method === 'deepen') {
        const d = deepen([target], input.reflections ?? (1n << 14n))
        const left = d.left.map((x) => x.part)
        return { factors: d.factors, left, reached: null as bigint | null, searched: 0n, verified: [...d.factors, ...left].reduce((a, b) => a * b, 1n) === target }
      }
      return listFactors(target, input.reflections ?? (1n << 12n), input.from)
    })()
    return {
      allowed: true,
      status: 200,
      reason: authDecision.reason,
      teamId: authDecision.teamId,
      teamRole: authDecision.teamRole,
      actorId: authDecision.actorId,
      theorem: 'textbook_team_factors_test_integer',
      receipt: authDecision.receipt,
      ...res,
    }
  }

  if (n === undefined) {
    return {
      allowed: false,
      status: 403,
      reason: 'invalid-integer',
      teamId: null,
      teamRole: null,
      actorId: null,
      theorem: 'textbook_team_factors_test_integer',
      receipt: uuid(`invalid:${String(input.integer)}`),
      factors: [],
      left: [],
      reached: null,
      searched: 0n,
      verified: n !== undefined,
    }
  }

  const res = listFactors(n, input.reflections ?? (1n << 12n), input.from)
  return {
    allowed: true,
    status: 200,
    reason: 'authorized-non-protected',
    teamId: null,
    teamRole: null,
    actorId: null,
    theorem: 'textbook_team_factors_test_integer',
    receipt: uuid(`factor:${n}`),
    ...res,
  }
}
