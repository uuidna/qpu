import test from 'node:test'
import assert from 'node:assert/strict'
import { Circuit, DensityMatrixSimulator, LineQubit, Simulator, X, applied, getExpectation } from '../../../../../../../../9/3/0/a/3/9/2/7/index.ts'
import { FACTOR_CERTIFICATES, listFactors, searchFactors, pageInstance, groverCircuit, inverseOperations, messageCircuit, phaseEstimationCircuit, qaoaEstimate, qaoaExpectedCut, qaoaSweep, qftOperations, shorCircuit, shorFactors, teleportationCircuit } from './index.ts'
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
