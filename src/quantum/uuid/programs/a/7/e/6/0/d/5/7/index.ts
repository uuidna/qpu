// Quantum Echoes, as Google describes it: run the operations forward, perturb one qubit, run them backward, and measure
// the result. Without a perturbation the echo returns to the start with certainty; a perturbation that reaches the
// measured qubits leaves the echo disturbed, which is the out-of-time-order correlator the protocol measures. Every gate
// backward run applies the adjoint of each forward operation, in reverse order: the true inverse for any unitary, gate powers
// included, so the echo returns with certainty when nothing perturbs it.

import { Circuit, Simulator, adjointGate, applied, type Operation } from '../../../../../../../../9/3/0/a/3/9/2/7/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'

/** Google's Quantum Echoes result as its blog states it: the OTOC protocol run on the 105-qubit array of Willow, 13,000x
 *  faster than the fastest supercomputers, on molecules of 15 and 28 atoms. Figures as stated, none estimated here. */
export const QUANTUM_ECHOES = TABLES.QUANTUM_ECHOES

/** The echo's three segments, in order: the forward operations, the perturbation (none, or one), and the adjoint of each forward operation in reverse,
 *  so a walk over them reads the forward, perturbed and backward superpositions (textbook_superposition_direction). */
export const echoSegments = (forward: Operation[], perturbation?: Operation): [Operation[], Operation[], Operation[]] =>
  [forward, perturbation ? [perturbation] : [], [...forward].reverse().map((op) => (op.kind === 'gate' ? applied(adjointGate(op.gate), ...op.qubits) : op))]

/** The echo circuit: forward operations, an optional perturbation, then the adjoint of each forward operation in reverse. */
export const echoCircuit = (forward: Operation[], perturbation?: Operation): Circuit => {
  const circuit = new Circuit()
  for (const op of echoSegments(forward, perturbation).flat()) circuit.append(op)
  return circuit
}

/** The probability that every qubit of the echo returns to |0...0>. */
export const echoProbability = (forward: Operation[], perturbation?: Operation): number => {
  const { amplitudes } = new Simulator().simulate(echoCircuit(forward, perturbation))
  const [re, im] = amplitudes[0]!
  return re * re + im * im
}
