import test from 'node:test'
import assert from 'node:assert/strict'
import { Circuit, DensityMatrixSimulator, LineQubit, Simulator, X, Z, applied, getExpectation, raiseGate } from '../../../../../../../../9/3/0/a/3/9/2/7/index.ts'
import { countResources } from '../../../../../../../../5/a/f/8/0/b/7/1/index.ts'
import { FACTOR_CERTIFICATES, listFactors, searchFactors, pageInstance, groverCircuit, inverseOperations, messageCircuit, phaseEstimationCircuit, qaoaEstimate, qaoaExpectedCut, qaoaSweep, qftOperations, shorCircuit, shorFactors, teleportationCircuit, modularOperations, circuitQasm, shorCost, shorVariants } from './index.ts'
import { numpyWeights } from '../../../../../../../../f/c/e/1/4/b/0/0/index.ts'
import { DEVICES } from '../../../../../../../../f/7/e/3/6/2/f/6/index.ts'

const n = 3
const N = 1 << n

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the QFT maps |x> to the discrete Fourier basis: amplitude e^(2πi·x·k/N)/√N at state k. */
test('the QFT maps |x> to the discrete Fourier basis: amplitude e^(2πi·x·k/N)/√N at state k', () => {
  const x = 5
  const qs = LineQubit.range(n)
  const c = new Circuit().append(qs.filter((_, i) => (x >> (qs.length - 1 - i)) & 1).map((q) => applied(X, q))).append(qftOperations(qs))
  const { amplitudes } = new Simulator().simulate(c)
  for (let k = 0; k < N; k++) {
    const angle = (2 * Math.PI * x * k) / N
    assert.ok(Math.abs(amplitudes[k]![0] - Math.cos(angle) / Math.sqrt(N)) < 1e-9, `re at ${k}`)
    assert.ok(Math.abs(amplitudes[k]![1] - Math.sin(angle) / Math.sqrt(N)) < 1e-9, `im at ${k}`)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the inverse QFT undoes the QFT: |x> is returned exactly. */
test('the inverse QFT undoes the QFT: |x> is returned exactly', () => {
  const x = 6
  const qs = LineQubit.range(n)
  const ops = qftOperations(qs)
  const c = new Circuit().append(qs.filter((_, i) => (x >> (qs.length - 1 - i)) & 1).map((q) => applied(X, q))).append(ops).append(inverseOperations(ops))
  const { amplitudes } = new Simulator().simulate(c)
  assert.ok(Math.abs(amplitudes[x]![0] - 1) < 1e-9)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: phase estimation of θ = 0.234 with three bits peaks at 0.25, the nearest multiple of 1/8. */
test('phase estimation of θ = 0.234 with three bits peaks at 0.25, the nearest multiple of 1/8', () => {
  const run = new Simulator().run(phaseEstimationCircuit(0.234, 3), 2000)
  const counts = new Map<number, number>()
  for (const bits of run.measurements('m')) {
    // the first measured qubit is the most significant bit of the estimate, as Cirq reads it
    const value = parseInt(bits, 2) / 8
    counts.set(value, (counts.get(value) ?? 0) + 1)
  }
  const [best] = [...counts.entries()].sort((a, b) => b[1] - a[1])
  assert.equal(best![0], 0.25)
  assert.ok(best![1] > 1500)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Grover on two qubits finds the marked |00> with certainty in one iteration. */
test('Grover on two qubits finds the marked |00> with certainty in one iteration', () => {
  const run = new Simulator().run(groverCircuit(), 10)
  assert.deepEqual([...new Set(run.measurements('result'))], ['00'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: teleportation carries the message state to Bob: his Pauli expectations equal the message's. */
test('teleportation carries the message state to Bob: his Pauli expectations equal the message\'s', () => {
  const sent = new DensityMatrixSimulator().simulate(messageCircuit())
  const bob = new DensityMatrixSimulator().simulate(teleportationCircuit())
  for (const pauli of ['X', 'Y', 'Z'] as const) {
    const want = getExpectation(sent, { 'line:0': pauli })
    const got = getExpectation(bob, { 'line:2': pauli })
    assert.ok(Math.abs(got - want) < 1e-9, `${pauli}: sent ${want}, received ${got}`)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: QAOA on a triangle: with no angles the state is uniform and cuts half the weight; some depth-1 angles beat that. */
test('QAOA on a triangle: with no angles the state is uniform and cuts half the weight; some depth-1 angles beat that', () => {
  const [a, b, c3] = LineQubit.range(3)
  const triangle = { nodes: [a!, b!, c3!], edges: [{ a: a!, b: b!, weight: 1 }, { a: b!, b: c3!, weight: 1 }, { a: a!, b: c3!, weight: 1 }] }
  assert.ok(Math.abs(qaoaExpectedCut(triangle, 0, 0) - 1.5) < 1e-9)
  let best = 0
  for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) best = Math.max(best, qaoaExpectedCut(triangle, (Math.PI * i) / 15, (Math.PI * j) / 30))
  assert.ok(best > 1.6, `best expected cut ${best} should beat the random 1.5`)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the QFT is the discrete Fourier transform for every input, not only a palindrome such as 5. */
test('the QFT is the discrete Fourier transform for every input, not only a palindrome such as 5', () => {
  for (const [n, x] of [[3, 3], [3, 6], [4, 11]] as const) {
    const N = 1 << n
    const qs = LineQubit.range(n)
    const c = new Circuit().append(qs.filter((_, i) => (x >> (qs.length - 1 - i)) & 1).map((q) => applied(X, q))).append(qftOperations(qs))
    const { amplitudes } = new Simulator().simulate(c)
    for (let k = 0; k < N; k++) {
      const angle = (2 * Math.PI * x * k) / N
      assert.ok(Math.abs(amplitudes[k]![0] - Math.cos(angle) / Math.sqrt(N)) < 1e-9, `n=${n} x=${x} re at ${k}`)
      assert.ok(Math.abs(amplitudes[k]![1] - Math.sin(angle) / Math.sqrt(N)) < 1e-9, `n=${n} x=${x} im at ${k}`)
    }
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Shor's order finding factors 15 into 3 and 5, from bases 7 and 2 (both of order 4). */
test('Shor\'s order finding factors 15 into 3 and 5, from bases 7 and 2 (both of order 4)', () => {
  for (const a of [7, 2]) {
    const run = new Simulator().run(shorCircuit(15, a), 20)
    const found = shorFactors(15, a, run.measurements('m'))
    // an order of 4 leaves only the four phases s/4: any other estimate is a counting qubit paired with the wrong power of U
    assert.deepEqual(found.estimates.filter((e) => ![0, 0.25, 0.5, 0.75].includes(e)), [], `estimates of ${a} mod 15`)
    assert.equal(found.order, 4, `order of ${a} mod 15`)
    assert.deepEqual(found.factors, [3, 5])
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: for N = 15 every a coprime to 15 is ±2^k, and its controlled multiplication written as Clifford gates and Toffolis sends each of the 32 basis states |c>|x> to |c>|a·x mod 15> (x = 15 fixed), its ancillas back to |0>. */
test('for N = 15 every a coprime to 15 is ±2^k, and its controlled multiplication written as Clifford gates and Toffolis sends each of the 32 basis states |c>|x> to |c>|a·x mod 15> (x = 15 fixed), its ancillas back to |0>', () => {
  const N = 15
  const control = LineQubit.of(0), work = [1, 2, 3, 4].map((i) => LineQubit.of(i)), ancillas = [5, 6].map((i) => LineQubit.of(i))
  const all = [control, ...work, ...ancillas]
  for (const a of [1, 2, 4, 7, 8, 11, 13, 14]) {
    assert.equal(shorCost(15n, BigInt(a), 1).multipliers.modularAdder, 0, `${a} is ±2^k mod 15: a cyclic shift, no modular adder`)
    const ops = modularOperations(a, N, control, work, ancillas)!
    assert.ok(ops.every((op) => op.kind === 'gate' && ['CNOT', 'TOFFOLI', 'X'].includes(op.gate.name)), `${a}: CNOT, TOFFOLI and X only`)
    for (let c = 0; c < 2; c++) for (let x = 0; x < 16; x++) {
      const prep = [...(c ? [applied(X, control)] : []), ...work.filter((_, j) => (x >> j) & 1).map((w) => applied(X, w))]
      // every qubit is named first, so the state lists all seven in order whatever the gates touch
      const circuit = new Circuit().append(all.map((q) => applied(raiseGate(Z, 0), q))).append(prep).append(ops)
      const { amplitudes } = new Simulator().simulate(circuit)
      const image = c ? (x < N ? (a * x) % N : x) : x
      const index = [c, ...[0, 1, 2, 3].map((j) => (image >> j) & 1), 0, 0].reduce((sum, bit) => sum * 2 + bit, 0)
      assert.ok(Math.abs(amplitudes[index]![0] - 1) < 1e-9 && Math.abs(amplitudes[index]![1]) < 1e-9, `a=${a} c=${c} x=${x}`)
    }
  }
  assert.equal(shorVariants({ N: 15, a: [3] }).variants[0]!.reason, 'a shares a factor with N', '3 is not coprime to 15: no ±2^k')
  assert.equal(modularOperations(2, 21, control, [1, 2, 3, 4, 5].map((i) => LineQubit.of(i)), ancillas), null, '21 is not 2^n − 1 and two ancillas are too few for the adder (it needs 2n + 3)')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Shor's circuit for 15 and 7 with its multiplications decomposed is the same state as with them whole, its two ancillas at |0>, it factors 15 into 3 and 5, and only the inverse QFT's small rotations are left uncounted. */
test('Shor\'s circuit for 15 and 7 with its multiplications decomposed is the same state as with them whole, its two ancillas at |0>, it factors 15 into 3 and 5, and only the inverse QFT\'s small rotations are left uncounted', () => {
  const unmeasured = (c: Circuit) => new Circuit().append(c.operations.filter((op) => op.kind !== 'measure'))
  const whole = new Simulator().simulate(unmeasured(shorCircuit(15, 7)))
  const written = new Simulator().simulate(unmeasured(shorCircuit(15, 7, { decompose: true })))
  assert.equal(written.amplitudes.length, whole.amplitudes.length * 4, 'two ancillas more')
  // the qubits are listed in the order of their keys, so each basis index is read qubit by qubit: an ancilla bit set is no amplitude,
  // and with both clear the index is the same qubits' bits in the whole circuit's order
  const keys = (qs: readonly { x?: number }[]) => qs.map((q) => q.x!)
  const wholeAt = new Map(keys(whole.qubits as never).map((x, i, all) => [x, all.length - 1 - i]))
  const writtenQubits = keys(written.qubits as never)
  written.amplitudes.forEach((z, k) => {
    let index = 0, ancilla = false
    writtenQubits.forEach((x, i) => { const bit = (k >> (writtenQubits.length - 1 - i)) & 1; if (!wholeAt.has(x)) ancilla ||= bit === 1; else index |= bit << wholeAt.get(x)! })
    const w = ancilla ? [0, 0] : whole.amplitudes[index]!
    assert.ok(Math.abs(z[0] - w[0]!) < 1e-9 && Math.abs(z[1] - w[1]!) < 1e-9, `amplitude ${k}`)
  })
  const run = new Simulator().run(shorCircuit(15, 7, { decompose: true }), 20)
  const found = shorFactors(15, 7, run.measurements('m'))
  assert.equal(found.order, 4)
  assert.deepEqual(found.factors, [3, 5])
  const count = countResources(shorCircuit(15, 7, { decompose: true }))
  assert.deepEqual(count.undecomposed, [], 'no gate left whole')
  // U4 is two controlled swaps (2 Toffolis), U7 three swaps and the 0 ↔ 15 correction (3 + 5 Toffolis), U1 is no gate: 10 Toffolis
  assert.equal(count.tCountBy.toffoli, 70)
  assert.deepEqual(count.rotations.map((r) => `${r.name}×${r.count}`).sort(), ['CZ**0.25†×6', 'CZ**0.125†×5', 'CZ**0.0625†×4', 'CZ**0.03125†×3', 'CZ**0.015625†×2', 'CZ**0.0078125†×1'].sort())
  assert.ok(count.rotations.every((r) => /^CZ\*\*0\.[0-9]+†$/.test(r.name) && Math.abs(r.angle) < Math.PI / 2), 'only the inverse QFT rotations')
  assert.equal(count.complete, false, 'the QFT rotations still need synthesis')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the decomposed Shor circuit for 15 and 7 is written as OpenQASM 2.0 with h, x, cx, ccx, swap, cp and measure only, one qreg of 14 and one creg of 8. */
test('the decomposed Shor circuit for 15 and 7 is written as OpenQASM 2.0 with h, x, cx, ccx, swap, cp and measure only, one qreg of 14 and one creg of 8', () => {
  const qasm = circuitQasm(shorCircuit(15, 7, { decompose: true }))
  assert.match(qasm, /^OPENQASM 2\.0;\ninclude "qelib1\.inc";\nqreg q\[14\];\ncreg c\[8\];\n/)
  const gates = new Set(qasm.split('\n').slice(4).filter(Boolean).map((line) => line.split(/[ (]/)[0]))
  assert.deepEqual([...gates].sort(), ['ccx', 'cp', 'cx', 'h', 'measure', 'swap', 'x'])
  assert.throws(() => circuitQasm(shorCircuit(15, 7)), /U1 has no OpenQASM/)
})

/** Runs a circuit of X, CNOT and TOFFOLI on a basis state, bit k the qubit LineQubit.of(k): such a circuit is a permutation of basis states. */
const permute = (ops: readonly { gate: { name: string }; qubits: readonly unknown[] }[], bits: number[]) => {
  for (const op of ops) {
    const [p, q, r] = op.qubits.map((x) => (x as { x: number }).x)
    if (op.gate.name === 'X') bits[p!] ^= 1
    else if (op.gate.name === 'CNOT') bits[q!] ^= bits[p!]!
    else if (op.gate.name === 'TOFFOLI') bits[r!] ^= bits[p!]! & bits[q!]!
    else throw new Error(`${op.gate.name} is not a permutation gate here`)
  }
  return bits
}

/** ISO/IEC/IEEE 29119-3 test case. Identifier: for any odd N the controlled modular multiplier built from the modular adder sends every |c>|x> with x < N to |c>|a·x mod N> with its 2n + 3 ancillas back to 0, for every a coprime to N. */
test('for any odd N the controlled modular multiplier built from the modular adder sends every |c>|x> with x < N to |c>|a·x mod N> with its 2n + 3 ancillas back to 0, for every a coprime to N', () => {
  const gcd = (x: number, y: number): number => (y ? gcd(y, x % y) : x)
  for (const N of [21, 33, 35, 39]) {
    const n = Math.ceil(Math.log2(N + 1))
    const control = LineQubit.of(0), work = Array.from({ length: n }, (_, j) => LineQubit.of(1 + j))
    const ancillas = Array.from({ length: 2 * n + 3 }, (_, j) => LineQubit.of(1 + n + j))
    assert.equal(modularOperations(2, N, control, work, ancillas.slice(1)), null, `${N} is not 2^n − 1: the modular adder needs all 2n + 3 ancillas`)
    for (let a = 2; a < N; a++) {
      if (gcd(a, N) !== 1) continue
      const ops = modularOperations(a, N, control, work, ancillas)!
      for (let c = 0; c < 2; c++) for (let x = 0; x < N; x++) {
        const bits = permute(ops as never, [c, ...work.map((_, j) => (x >> j) & 1), ...ancillas.map(() => 0)])
        const image = bits.slice(1, 1 + n).reduce((sum, bit, j) => sum + (bit << j), 0)
        assert.equal(image, c ? (a * x) % N : x, `N=${N} a=${a} c=${c} x=${x}`)
        assert.ok(bits[0] === c && bits.slice(1 + n).every((b) => b === 0), `N=${N} a=${a} c=${c} x=${x}: control kept, ancillas clean`)
      }
    }
    assert.equal(modularOperations(3, N, control, work, ancillas) === null, gcd(3, N) !== 1, `${N}: a sharing a factor has no inverse, so no form`)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: shorCost is the record countResources writes for the circuit shorCircuit builds, every field but depth, for identity, cyclic-shift and modular-adder multipliers alike. */
test('shorCost is the record countResources writes for the circuit shorCircuit builds, every field but depth, for identity, cyclic-shift and modular-adder multipliers alike', () => {
  const byName = <T extends { name: string }>(list: readonly T[]) => [...list].sort((p, q) => p.name.localeCompare(q.name))
  for (const [N, a, t] of [[15, 7, undefined], [15, 2, 6], [15, 4, 1], [21, 2, undefined], [21, 5, 8], [35, 2, undefined], [31, 3, undefined], [63, 2, 10]] as const) {
    const { depth: _built, ...built } = countResources(shorCircuit(N, a, { decompose: true, counting: t }))
    const { depth, counted, N: _N, a: _a, bits: _bits, counting, multipliers: _m, exactOn: _e, estimated, ...cost } = shorCost(BigInt(N), BigInt(a), t)
    const label = `N=${N} a=${a} t=${counting}`
    assert.deepEqual({ ...cost, gates: byName(cost.gates), rotations: byName(cost.rotations) }, { ...built, gates: byName(built.gates), rotations: byName(built.rotations) }, label)
    assert.deepEqual([depth, counted, estimated], [0, 'formula', []], label)
  }
  // a 330-bit modulus is priced without building it: 2n counting qubits, n work qubits, 2n + 3 ancillas
  const rsa100 = shorCost(1522605027922533360535618378132637429718068114961380688657908494580122963258952897654000350692006139n, 2n)
  assert.equal(rsa100.bits, 330)
  assert.equal(rsa100.qubits, 660 + 330 + 663)
  assert.deepEqual(rsa100.multipliers, { identity: 0, cyclicShift: 0, modularAdder: 660 })
  assert.equal(rsa100.exactOn, 'x < N')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: shorVariants takes many N and many a at once, settles classically what needs no quantum run, and pages through every a. */
test('shorVariants takes many N and many a at once, settles classically what needs no quantum run, and pages through every a', () => {
  const page = shorVariants({ N: [15, 16, 13, 49], a: [2, 3] })
  const at = (N: string, a: string) => page.variants.find((v) => v.N === N && v.a === a)!
  assert.equal(page.variants.length, 8, 'every N with every a')
  assert.equal(at('15', '2').quantum, true)
  assert.deepEqual([at('15', '3').reason, at('15', '3').factors], ['a shares a factor with N', ['3', '5']])
  assert.deepEqual([at('16', '3').reason, at('16', '3').factors], ['even', ['2', '8']])
  assert.equal(at('13', '2').reason, 'prime')
  assert.deepEqual([at('49', '2').reason, at('49', '2').factors], ['perfect power', ['7', '7']])
  const first = shorVariants({ N: 21, a: 'all', limit: 5 })
  assert.deepEqual(first.variants.map((v) => v.a), ['2', '3', '4', '5', '6'])
  assert.equal(first.more, true)
  const rest = shorVariants({ N: 21, a: 'all', offset: 5, limit: 100 })
  assert.equal(first.variants.length + rest.variants.length, 18, 'a = 2 … 19')
  assert.equal(rest.more, false)
  assert.deepEqual(rest.variants.filter((v) => v.quantum).map((v) => v.a), ['8', '10', '11', '13', '16', '17', '19'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Shor's circuit for 21 and 2 built from the modular adder finds the order 6 and the factors 3 and 7. */
test('Shor\'s circuit for 21 and 2 built from the modular adder finds the order 6 and the factors 3 and 7', () => {
  const circuit = shorCircuit(21, 2, { decompose: true })
  assert.deepEqual(countResources(circuit).undecomposed, [], 'no gate left whole')
  const found = shorFactors(21, 2, new Simulator().run(circuit, 16).measurements('m'))
  assert.equal(found.order, 6)
  assert.deepEqual(found.factors, [3, 7])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the QAOA sweep finds angles whose expected cut beats the random baseline, on seeded weights in [0, 5) to two decimals. */
test('the QAOA sweep finds angles whose expected cut beats the random baseline, on seeded weights in [0, 5) to two decimals', () => {
  const weights = numpyWeights(3)
  assert.deepEqual(weights, numpyWeights(3), 'the same seed gives the same weights')
  for (const w of weights) {
    assert.ok(w >= 0 && w < 5)
    assert.ok(Math.abs(w * 100 - Math.round(w * 100)) < 1e-9, 'two decimals')
  }
  const [a, b, c3] = LineQubit.range(3)
  const graph = { nodes: [a!, b!, c3!], edges: [{ a: a!, b: b!, weight: weights[0]! }, { a: b!, b: c3!, weight: weights[1]! }, { a: a!, b: c3!, weight: weights[2]! }] }
  const sweep = qaoaSweep(graph)
  assert.ok(sweep.best.expectedCut > sweep.randomBaseline, `best ${sweep.best.expectedCut} vs random ${sweep.randomBaseline}`)
  assert.equal(sweep.grid.length, 5)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the page's sampled estimate with 20,000 seeded shots agrees with the exact expectation to within sampling noise. */
test('the page\'s sampled estimate with 20,000 seeded shots agrees with the exact expectation to within sampling noise', () => {
  const [a, b, c3] = LineQubit.range(3)
  const graph = { nodes: [a!, b!, c3!], edges: [{ a: a!, b: b!, weight: 1.5 }, { a: b!, b: c3!, weight: 2.2 }, { a: a!, b: c3!, weight: 0.7 }] }
  const total = 4.4
  for (const [alpha, beta] of [[0.3, 0.9], [1.1, 0.4]] as const) {
    const exact = 2 * qaoaExpectedCut(graph, alpha, beta) - total
    assert.ok(Math.abs(qaoaEstimate(graph, alpha, beta, 20000) - exact) < 0.1)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 2^999 + 1, the 1000-bit integer, factors completely and the product is the integer. */
test('2^999 + 1, the 1000-bit integer, factors completely and the product is the integer', () => {
  const N = (1n << 999n) + 1n
  const f = listFactors(N, 1n << 12n)
  const product = [...f.factors, ...f.left].reduce((a, b) => a * b, 1n)
  assert.equal(product, N)
  assert.equal(f.verified, true)
  assert.deepEqual(f.left, [])
  assert.ok(f.factors.includes(3n))
  assert.ok(f.factors.length >= 20)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the certificate of 2^999 + 1 is the list the search itself finds, and it answers within a request's time where the search cannot. */
test('the certificate of 2^999 + 1 is the list the search itself finds, and it answers within a request\'s time where the search cannot', () => {
  const N = (1n << 999n) + 1n, held = FACTOR_CERTIFICATES[N.toString()]!
  // first, before anything has searched: the certificate alone answers, checked by primality and product, far inside one request
  const t0 = performance.now(), fast = listFactors(N, 1n << 12n), ms = performance.now() - t0
  assert.ok(ms < 5000, `${Math.round(ms)} ms`)
  assert.deepEqual([fast.factors.map(String), fast.left, String(fast.reached), String(fast.searched), fast.verified], [[...held.factors], [], held.reached, held.searched, true])
  // then the search with no certificate and no memory (tens of seconds: Lenstra's curves): it writes the same list
  const found = searchFactors(N, 1n << 12n)
  assert.deepEqual({ factors: found.factors.map(String), reached: String(found.reached), searched: String(found.searched) }, { factors: [...held.factors], reached: held.reached, searched: held.searched })
  assert.deepEqual([found.left, found.verified], [[], true])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the page's instance: the first twelve sorted Sycamore qubits, their 15 couplers in networkx order, and numpy's seed-11 weights. */
test('the page\'s instance: the first twelve sorted Sycamore qubits, their 15 couplers in networkx order, and numpy\'s seed-11 weights', () => {
  const graph = pageInstance(DEVICES.Sycamore, 12)
  assert.equal(graph.nodes.length, 12)
  assert.equal(graph.edges.length, 15)
  assert.deepEqual([graph.edges[0]!.weight, graph.edges[1]!.weight], [4.09, 1.91])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Lucas–Lehmer decides a Mersenne number for certain, prime or composite. */
test('Lucas–Lehmer decides a Mersenne number for certain, prime or composite', async () => {
  const { lucasLehmer, testPrimality } = await import('./index.ts')
  assert.equal(lucasLehmer((1n << 127n) - 1n), true)
  assert.equal(lucasLehmer((1n << 1279n) - 1n), true)
  assert.equal(lucasLehmer((1n << 1277n) - 1n), false)
  assert.equal(lucasLehmer(1000003n), null)
  assert.deepEqual(testPrimality((1n << 1279n) - 1n), { prime: true, certain: true })
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: rho and p − 1 split what they can and return the state to continue from, never a guess. */
test('rho and p − 1 split what they can and return the state to continue from, never a guess', async () => {
  const { pollardRho, pollardPm1, deepen } = await import('./index.ts')
  const n = 1000003n * 1000033n
  const rho = pollardRho(n, 100000n)
  assert.ok(rho.factor === 1000003n || rho.factor === 1000033n)
  assert.equal(pollardPm1(299n * 1000003n, 1000n).factor, 299n)
  const short = pollardRho(n, 1n)
  assert.equal(short.factor, null)
  assert.equal(short.state.done, 1n)
  const later = pollardRho(n, 100000n, short.state)
  assert.ok(later.factor === 1000003n || later.factor === 1000033n)
  const d = deepen([1000003n * 1000033n * 999983n])
  assert.deepEqual(d.factors, [999983n, 1000003n, 1000033n])
  assert.deepEqual(d.left, [])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ECM finds a factor curve after curve and resumes from the curve, k and point it returns. */
test('ECM finds a factor curve after curve and resumes from the curve, k and point it returns', async () => {
  const { ecm } = await import('./index.ts')
  assert.equal(ecm((2n ** 61n - 1n) * 1000003n, 2000n, 10n).factor, 1000003n)
  const n = 1000003n * 1000033n, first = ecm(n, 5n, 1n)
  assert.equal(first.factor, null)
  assert.equal(first.state.tried, 1n)
  const later = ecm(n, 2000n, 20n, first.state)
  assert.ok(later.factor === 1000003n || later.factor === 1000033n)
})
