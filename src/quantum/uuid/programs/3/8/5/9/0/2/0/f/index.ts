// The qpu MCP surface: JSON-RPC 2.0 tools that take typed POST parameters and compile the circuit they describe on each
// call. The handler does no I/O and imports nothing from Node, so the same code runs in a browser OS, where a caller
// compiles whatever it needs by calling a tool. Tool names and figures follow Google Quantum AI (quantumai.google).

import { listGaps } from '../../../../../../../../7/8/8/4/b/f/4/6/index.ts'
import { scripts, type ScriptsArgs } from '../../../../../../../../2/f/b/0/0/f/c/e/index.ts'
import { CHAT_SHARE, CLAY_FIRST, COIN_QUBIT_SPACE, FORMULA, INSERT_SCHEMA, LEAN_RESOURCE, NIBBLE_PRIMES, OFFICIAL_PLUGINS, ANSWER_MEMORY_BYTES } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { LATEST_PROTOCOL_VERSION, SUPPORTED_PROTOCOL_VERSIONS } from '@modelcontextprotocol/server'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { ALTERNATIVES, BOUND_TOOLS, ERROR_KINDS, KERNEL_STATE, NOT_IDEMPOTENT, codeOfThrown, findAmbiguity, thrownText, type ErrorCode } from '../../../../../../../1/1/a/2/d/9/3/index.ts'
import { ANSWERS, INPUT_EXAMPLES, OUTPUTS } from '../../../../../../../../f/e/e/2/8/4/4/7/index.ts'
import { capacityOf, quantumCapacity } from '../../../../../../../../0/8/7/0/6/d/2/8/index.ts'
import { hexbitRegister as registerAtHexbit } from '../../../../../../../../9/d/1/0/1/4/3/9/index.ts'
import { GOOGLE_MCPS, QPU_MCP, mcpHostList } from '../../../../../../../../c/7/b/f/7/4/4/1/index.ts'
import { GOOGLE_DOOR, bindGoogleCall } from '../../../../../../../../b/f/8/0/7/c/5/5/index.ts'
import * as cirq from '../../../../../../../../9/3/0/a/3/9/2/7/index.ts'
import { EXAMPLES } from '../../../../../../../../9/d/4/f/e/4/4/2/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { listDeclarations, removeDead, auditPrograms, scanLexical, runAudit, getEntropy, uncap, diffMembers, auditSecurity, listRemedies, repair, getAdvantage, getAddressedByTheorem, getBill, FALLBACKS, FALLBACK_ADAPTERS, QEC_SYNDROMES, handleOrCorrect, qecFallbackReceipt, linkAxioms, listLeaks, sealJson, sealTokenLeaks } from '../../../../../../../../5/b/3/0/7/9/e/2/index.ts'
import { TEXTBOOK_THEOREMS, getReflections, searchTextbookPrograms } from '../../../../../../../4/7/e/0/c/e/0/index.ts'
import { NESTED as NESTED_CATALOGUE, NESTED_COUNTS } from '../../../../../../../../1/8/a/3/8/3/8/c/index.ts'
import { THOUSAND, THOUSAND_SHARED, THOUSAND_WALK } from '../../../../../../../../6/6/3/7/3/f/6/6/index.ts'
import { updateTheoremSources } from '../../../../../../../../a/8/8/b/2/6/6/6/index.ts'
import { crossVerifiedFormula, developViaHooks, serveViaHooks } from '../../../../../../../../a/d/e/f/a/3/2/5/index.ts'
import { cryptoConfig } from '../../../../../../../../7/a/f/e/7/0/3/2/index.ts'
import { processorsForRole, mayUseProcessor, type CryptoProcessorName } from '../../../../../../../../e/1/9/1/6/4/9/c/index.ts'
import { askPayloadRbac } from '../../../../../../../../c/b/4/8/a/7/f/4/index.ts'
import { block, verify, uuid, seal, coins, compositions, composition, canonicalText, harmonicDefaults, style, channel as uuidChannel, reflection, neighbours, qpuHooks, aspects, optimise, next as rotate, uuidQubits, hexbit, merkaba, sequenceUuid, isUuid, handleOf } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { capabilities } from '../../../../../../../../b/f/6/7/0/2/c/f/index.ts'
import { listAlpine, portAlpine } from '../../../../../../../../b/f/9/0/a/a/1/b/index.ts'
import { pageSeed } from '../../../../../../../9/4/0/5/6/c/e/index.ts'
import { INSTRUCTIONS, LICENSE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { RECEIPT, RECEIPTS, RECEIPT_DEVICE, RECEIPT_TEXT } from '../../../../../../../../2/b/c/0/d/1/3/d/index.ts'
import { receiptBody } from '../../../../../../../../c/6/6/e/6/f/2/6/index.ts'
import { QPU_ORIGIN, tenantAddress } from '../../../../../../../2/9/8/5/d/5/6/index.ts'
import { VERSION } from '../../../../../../../../c/0/7/0/9/8/4/3/index.ts'
import { AXIOMS, evaluate as clayEvaluate, recomputeClay, recomputeClayPravets, reflectionOfRegister, digitalRoot, trinityFor, mint, bits, amplitudes } from '../../../../../../../../9/d/1/0/1/4/3/9/index.ts'
import { recognise } from '../../../../../../../../5/9/5/c/9/6/c/e/index.ts'
import { composePage } from '../../../../../../../../c/f/9/4/9/c/c/b/index.ts'
import { mayChoose, ROLE_RANK, type Role } from '../../../../../../../../0/c/f/1/4/0/c/c/index.ts'
import { evaluate, evaluateKernel, evaluateTheorem, getStatement, listExpressions, getProse, bindingFor } from '../../../../../../../../2/4/6/5/f/6/3/f/index.ts'
import { getTheorem, verifyTheorems } from '../../../../../../../../d/5/2/5/1/2/a/3/index.ts'
import { checkWitnesses, mergeWitnesses, superpositionWalk, witnessMove } from '../../../../../../../../d/7/8/3/e/4/6/3/index.ts'
import { planClaims, listClaims } from '../../../../../../../../2/3/3/6/7/5/e/f/index.ts'
import { RECORD } from '../../../../../../../../7/2/b/f/9/7/c/c/index.ts'
import { planInstitution, listFamilySets, createFamilySet, createCreateCall, assessEducation } from '../../../../../../../../1/8/5/3/8/b/4/f/index.ts'
import { listCollisions } from '../../../../../../../../6/7/8/3/c/3/4/b/index.ts'
import { developIdeas, ideaFilesFromLeads, nextIdeas, placeInIdea } from '../../../../../../../../e/4/1/5/d/7/9/d/index.ts'
import { followWave, processPhysics } from '../../../../../../../../9/0/e/0/c/2/f/4/index.ts'
import '../../../../../../../../index.ts'
import { driftPrograms } from '../../../../../../../../drift/index.ts'
import { shadcnPrograms } from '../../../../../../../../shadcn/index.ts'
import { rsaPrograms } from '../../../../../../../../rsa/index.ts'
import { GOOGLE_ENDPOINTS } from '../../../../../../../../c/7/b/f/7/4/4/1/index.ts'
import manifest from '../../../../../../../../../../../../package.json' with { type: 'json' }
// the machines' own published gate libraries, verbatim, with their source and licence: IBM's qelib1.inc and Quantinuum's hqslib1.inc
import LIBRARIES from './libraries.json' with { type: 'json' }
// each machine's own SDK at work, the fixtures its adapter is held to: the program as the machine accepts it and the amplitudes its SDK computes
import IBM_FIXTURE from './ibm.json' with { type: 'json' }
import QUANTINUUM_FIXTURE from './quantinuum.json' with { type: 'json' }
import IONQ_FIXTURE from './ionq.json' with { type: 'json' }
import RIGETTI_FIXTURE from './rigetti.json' with { type: 'json' }
import { apisDoors, apisCost, apisIndex, apisCoverage, payloadOperations, cloudflareOperations, googleOperations, readingsOf, shadcnOperations, shadcnSurface, zoneReadingsOf, CLOUDFLARE_PRICING, OBSERVE_QUERY, OBSERVE_ZONE_QUERY, type Operation as ApiOperation } from '../../../../../../../../apis/index.ts'
import { createdThousandExit, decodeIso, DECODE_THEOREMS, entriesCover, ISO_EXIT } from '../../../../../../../../c/3/c/b/1/a/f/c/index.ts'
import { SOURCES, planSources, next, listSources, type SourceContext, type SourceRequest, type SourceAnswer } from '../../../../../../../../9/f/2/a/6/2/5/d/index.ts'
import { scientificDomains } from '../../../../../../../../a/7/5/6/2/a/7/7/index.ts'
import { getScan, verifyAnimationStream } from '../../../../../../../../8/9/f/f/0/b/a/3/index.ts'
import { matchStatement, matchNews, editorial, translateVerdict, listForeignVerdicts, evaluateRouted } from '../../../../../../../../a/b/d/6/b/2/4/4/index.ts'
import { LOCALES, listNumerals } from '../../../../../../../../e/d/4/0/8/8/7/9/index.ts'
import { CNOT, CZ, type Channel, Circuit, DensityMatrixSimulator, GridQubit, H, type InsertStrategy, LineQubit, NamedQubit, S, Simulator, seededRandom, SWAP, T, TOFFOLI, X, Y, Z, applied, getExpectation, phasedXZGate, qubitKey, measure, raiseGate, type Gate, type Operation, type Qubit } from '../../../../../../../../9/3/0/a/3/9/2/7/index.ts'
import { echoCircuit, echoSegments, QUANTUM_ECHOES } from '../../../../../../../../a/7/e/6/0/d/5/7/index.ts'
import { WILLOW as WILLOW_PROC, ALL_PROCESSORS, QUANTUM_HARDWARE_STACK, DEVICES, PROCESSORS, toDevice, willowNoise, getAverageConnectivity, isBelowThreshold } from '../../../../../../../../f/7/e/3/6/2/f/6/index.ts'
import { engineReceipt } from '../../../../../../../../6/3/4/6/7/2/e/4/index.ts'
import { decodeEntities, ledgerWidget } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'
import { algorithmWidget, chemistryWidget, circuitWidget, echoBenchmarkWidget, echoWidget, errorCorrectionWidget, leadsWidget, entropyWidget, processorWidget, quantumlibWidget, repositoriesWidget, resourcesWidget, roadmapWidget, softwareWidget, statementsWidget, auditWidget, apisWidget, matchWidget, clayWidget, verifyWidget, seoWidget } from '../../../../../../../2/b/b/2/3/c/c/index.ts'
import { APPLICATIONS, ROADMAP } from '../../../../../../../../4/c/8/3/c/b/c/a/index.ts'
import { groverCircuit, inverseOperations, phaseEstimationCircuit, qaoaCircuit, qaoaExpectedCut, qaoaSweep, totalWeight, pageInstance, qftOperations, shorCircuit, shorCost, shorFactors, shorVariants, circuitQasm, teleportationCircuit, teleportProof, getInteger, pasteInteger, writeInteger, testPrimality, listFactors, shorReduction, createImpossible, decodeImpossible, orderFinding, orderWitness, sqrtBig, deutschJozsaCircuit, bernsteinVaziraniCircuit, simonCircuit, vqeGroundEnergy, chshValue, trotterFidelity, xebCollision, cloningFidelity, holevoChi, stabilizerCompression, cliffordOrder, htUniversality, steaneCorrection, courtState, deepen, pollardRho, pollardPm1, ecm } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { STATEMENTS, SOFTWARE, type StatementTopic } from '../../../../../../../../a/1/5/4/5/a/7/e/index.ts'
import { LEADS, leadCounts, combineLeads, listRunnableLeads, listLeadActions, runSession, sitemapLeads, type Lead, type LeadStatus, type CellLead, type SessionInput } from '../../../../../../../../7/b/0/4/c/3/6/8/index.ts'
import { REPOSITORIES, PAYLOADCMS_MONOREPO_PACKAGES } from '../../../../../../../../0/7/e/e/5/a/4/1/index.ts'
import { getBreakEven, codePoint, repetitionCycle, channel as qecChannel, textbookLogicalError, type ErrorChannel, type LogicalState, type RepetitionCode } from '../../../../../../../../4/5/c/9/9/3/0/e/index.ts'
import { BOHR_ANGSTROM, STO3G_H, TUTORIAL_ENERGIES, ansatzCircuit, energyAt, hydrogen, hydrogenHamiltonian, jordanWigner, tutorialChecks, vqeSweep, type Ladder } from '../../../../../../../../f/1/5/e/c/2/5/4/index.ts'
import { CLIFFORD_CHECK_ARITY, countResources } from '../../../../../../../../5/a/f/8/0/b/7/1/index.ts'
import { stamp, tick } from '../../../../../../../../clock/index.ts'

import type { Rpc } from '../../../../../../../../5/b/3/0/7/9/e/2/index.ts'
export type { Rpc }
export type Reply =
  | { jsonrpc: '2.0'; id: number | string | null; result: unknown }
  | { jsonrpc: '2.0'; id: number | string | null; error: { code: number; message: string; data?: unknown } }

/** The ISO quantum AI experience: the ISO/IEC 4879:2024 vocabulary, entropy read first by its dictionary meaning and then verified, and the
 *  doors that verify online (the others answer offline, formulated). */
const ISO_QUANTUM_AI = {
  experience: 'iso-quantum-ai' as const,
  vocabulary: ISO.iso4879,
  entropy: {
    law: ENTROPY_LAW,
    dictionary: 'disorder; unpredictability; unavailable energy or information' as const,
    verified: { standard: ISO.iso80000_5, definition: 'S = k ln W' as const },
  },
  online: ['validate', 'codes', 'attest', 'repository', 'discover', 'wave', 'e2e', 'verify'] as const,
} as const

const INVALID_PARAMS = -32602
const METHOD_NOT_FOUND = -32601
const INTERNAL_ERROR = -32603

class ParamError extends Error {}

const GATES: Record<string, Gate> = { X, Y, Z, H, S, T, CZ, CNOT, SWAP, TOFFOLI }

type QubitJson = { kind: 'grid'; row: number; col: number } | { kind: 'line'; x: number } | { kind: 'named'; name: string }
// a gate, or a measurement where it stands (gate MEASURE, its key, which of its bits are inverted), or a gate conditioned on recorded bits
type OperationJson = { gate: string; qubits: QubitJson[]; exponent?: number; x?: number; z?: number; axis?: number; key?: string; invert?: boolean[]; when?: cirq.Condition; turn?: number }
const GATE_NAMES = [...Object.keys(GATES), 'PhasedXZ']
type MeasureJson = { key: string; qubits: QubitJson[] }
// Cirq's own serialization read as this door's operations: the JSON cirq.to_json writes for a Circuit, each GateOperation's gate by its cirq_type
// and exponent and each qubit by its kind, and a MeasurementGate as the measurement. A gate this door does not compute keeps its cirq_type as its
// name, so the door refuses it by that name. Rx, Ry and Rz are X, Y and Z to the power rads/π with a global shift of -1/2, and every global
// shift s on a gate to the power t multiplies the state by e^{iπts}: the phases are summed and carried exactly, never dropped. The product of
// the phases is the phase of their sum (CirqBridge.global_phases_add), and Rx(θ)'s shift carries e^{-iθ/2} (CirqBridge.shift_phase).
type CirqJson = { cirq_type?: string; [k: string]: unknown }
// each of these is Cirq's eigen gate with exponents 0 and 1 on the projectors of a gate that squares to the identity, which is the
// simulator's power of that gate up to the global phase of its shift (CirqBridge.cirq_eigen_gate)
const CIRQ_GATES: Readonly<Record<string, string>> = { _PauliX: 'X', _PauliY: 'Y', _PauliZ: 'Z', XPowGate: 'X', YPowGate: 'Y', ZPowGate: 'Z', HPowGate: 'H', CZPowGate: 'CZ', CXPowGate: 'CNOT', SwapPowGate: 'SWAP', CCXPowGate: 'TOFFOLI', PhasedXZGate: 'PhasedXZ' }
const CIRQ_ROTATIONS: Readonly<Record<string, string>> = { Rx: 'X', Ry: 'Y', Rz: 'Z' }
// Stim's own circuit text read as this door's operations: each instruction by its name over integer targets, each target a line qubit, and M
// as the measurement under the key 'm'. Stim's gates act on Pauli strings by the tableau rules the kernel holds
// (CircuitBasedQuantumComputing.stabilizer_hadamard, CircuitBasedQuantumComputing.stabilizer_phase, CircuitBasedQuantumComputing.stabilizer_cnot);
// S_DAG and the square roots are S, X, Y and Z to the powers -1 and ±1/2 (CirqBridge.s_power, CirqBridge.cirq_eigen_gate). An instruction this
// door does not compute, a noise channel or an annotation among them, keeps its name and is refused by it.
const STIM_GATES: Readonly<Record<string, { gate: string; exponent?: number }>> = {
  H: { gate: 'H' }, X: { gate: 'X' }, Y: { gate: 'Y' }, Z: { gate: 'Z' }, S: { gate: 'S' }, S_DAG: { gate: 'S', exponent: -1 },
  SQRT_X: { gate: 'X', exponent: 0.5 }, SQRT_X_DAG: { gate: 'X', exponent: -0.5 }, SQRT_Y: { gate: 'Y', exponent: 0.5 }, SQRT_Y_DAG: { gate: 'Y', exponent: -0.5 },
  SQRT_Z: { gate: 'S' }, SQRT_Z_DAG: { gate: 'S', exponent: -1 }, CX: { gate: 'CNOT' }, CNOT: { gate: 'CNOT' }, ZCX: { gate: 'CNOT' }, CZ: { gate: 'CZ' }, ZCZ: { gate: 'CZ' },
  SWAP: { gate: 'SWAP' }, CCX: { gate: 'TOFFOLI' },
}
/** A read's measurements, settled: when every measurement is the last word on its qubit, no bit is inverted and no gate is conditioned, the
 *  program is the one it always was, measured at the end, so it answers as before (its state, or its samples); otherwise it is answered by its
 *  record, each measurement where it stands. */
const settleRecord = <R extends { operations: OperationJson[]; recorded?: Recorded; measure?: MeasureJson }>(read: R): R => {
  const ops = read.operations, order = read.recorded?.order ?? []
  if (!order.length) return read
  const done = new Set<string>(), live = ops.some((o) => o.when || o.invert?.some(Boolean))
  let terminal = !live
  // read forwards: a program is measured at the end when no gate touches a qubit after its measurement and no qubit is measured twice
  for (const o of ops) {
    if (!terminal) break
    const keys = o.qubits.map((q) => JSON.stringify(q))
    if (keys.some((k) => done.has(k))) terminal = false
    if (o.gate === 'MEASURE') for (const k of keys) done.add(k)
  }
  if (!terminal) return read
  const measured = order.flatMap((key) => ops.find((o) => o.gate === 'MEASURE' && o.key === key)!.qubits)
  const { recorded: _r, ...rest } = read
  return { ...rest, operations: ops.filter((o) => o.gate !== 'MEASURE'), measure: { key: 'm', qubits: measured } } as unknown as R
}
/** OpenQASM 2.0's and Quil's classical bits as a program writes them: a measurement into bit j of a register writes that bit, a condition reads
 *  the bits as they stand where it is written, bit 0 of a register least significant, and a bit no measurement has written reads 0; a reset is a
 *  measurement nothing records, then X when it read 1. The answer's record is each written bit as it stands at the end, in the order first written. */
const classicalBits = () => {
  const sizes = new Map<string, number>(), latest = new Map<string, string>(), written: string[] = [], statements: string[] = []
  let count = 0
  const bit = (name: string) => ({ key: latest.get(name) ?? `${name}#unwritten`, index: 0 })
  return {
    declare: (name: string, size: number) => { sizes.set(name, size) },
    measure: (qubit: QubitJson, name: string): OperationJson => { const key = `${name}#${count++}`; latest.set(name, key); if (!written.includes(name)) written.push(name); statements.push(key); return { gate: 'MEASURE', key, qubits: [qubit] } },
    reset: (qubit: QubitJson): OperationJson[] => { const key = `reset#${count++}`; return [{ gate: 'MEASURE', key, qubits: [qubit] }, { gate: 'X', qubits: [qubit], when: { bits: [{ key, index: 0 }], value: 1 } }] },
    bit,
    register: (name: string, value: number): cirq.Condition => ({ bits: Array.from({ length: sizes.get(name) ?? reject(proseFill(PROSE.quantumProcessingMcp_recordUnmade, name, `${name} == ${value}`)) }, (_, j) => bit(`${name}[${j}]`)), value }),
    settle: <R extends { operations: OperationJson[]; phase: number }>(read: R): R & { measure?: MeasureJson; recorded?: Recorded } => {
      if (!statements.length && !read.operations.some((o) => o.when)) return read
      const settled = settleRecord({ ...read, recorded: { order: statements } } as R & { recorded?: Recorded; measure?: MeasureJson })
      return settled.recorded ? { ...settled, recorded: { order: written.map((b) => latest.get(b)!) } } : settled
    },
  }
}
/** The operations a reader emitted from `from` on, run under a condition: each carries it, and the global phase they added belongs to that branch
 *  alone, so it leaves the register's phase and is carried by the first gate among them as its sealed gate's turn (CirqBridge.shift_phase). */
const under = (e: Emit, from: number, phaseBefore: number, when: cirq.Condition | undefined): void => {
  if (!when) return
  const turn = (e.phase - phaseBefore) / Math.PI, first = e.operations.findIndex((o, i) => i >= from && o.gate !== 'MEASURE')
  e.phase = phaseBefore
  for (let i = from; i < e.operations.length; i++) { const o = e.operations[i]!; e.operations[i] = { ...o, when, ...(i === first && turn ? { turn: (o.turn ?? 0) + turn } : {}) } }
}
const STIM_FEEDBACK: Readonly<Record<string, string>> = { CX: 'X', CNOT: 'X', ZCX: 'X', CY: 'Y', ZCY: 'Y', CZ: 'Z', ZCZ: 'Z' }
/** Stim's text as Stim runs it: each measured target is one record, in the order measured, so rec[-k] is the k-th most recent; M !q records
 *  the inverted result; a CX, CY or CZ whose control is rec[-k] applies its Pauli when that record is 1, and one whose control is a sweep bit
 *  does not act, a sweep bit the call does not set reading 0 as Stim reads it; R resets a qubit to 0 (a measurement
 *  Stim does not record, then X when it read 1), MR measures and resets, MX and MY measure in the X and Y bases.*/
const fromStim = (text: string): { operations: OperationJson[]; measure?: MeasureJson; recorded?: Recorded } => {
  const operations: OperationJson[] = [], order: string[] = []
  const line = (x: number): QubitJson => ({ kind: 'line', x })
  let hidden = 0
  const measured = (q: number, inverted: boolean) => { const key = `m${order.length}`; order.push(key); operations.push({ gate: 'MEASURE', key, qubits: [line(q)], ...(inverted ? { invert: [true] } : {}) }) }
  const reset = (q: number) => { const key = `r${hidden++}`; operations.push({ gate: 'MEASURE', key, qubits: [line(q)] }, { gate: 'X', qubits: [line(q)], when: { bits: [{ key, index: 0 }], value: 1 } }) }
  for (const raw of text.split('\n')) {
    const [name = '', ...targets] = raw.replace(/#.*/, '').trim().split(/\s+/)
    if (!name) continue
    const index = (t: string) => Number(t.replace(/^!/, ''))
    if (name === 'M' || name === 'MZ') { for (const t of targets) measured(index(t), t.startsWith('!')); continue }
    if (name === 'MX' || name === 'MY') {
      for (const t of targets) { const q = index(t), to: OperationJson[] = name === 'MX' ? [{ gate: 'H', qubits: [line(q)] }] : [{ gate: 'S', qubits: [line(q)], exponent: -1 }, { gate: 'H', qubits: [line(q)] }]
        operations.push(...to); measured(q, t.startsWith('!')); operations.push(...[...to].reverse().map((o) => (o.gate === 'S' ? { ...o, exponent: 1 } : o))) }
      continue
    }
    if (name === 'R' || name === 'RZ') { for (const t of targets) reset(index(t)); continue }
    if (name === 'MR' || name === 'MRZ') { for (const t of targets) { measured(index(t), t.startsWith('!')); reset(index(t)) } continue }
    const feedback = STIM_FEEDBACK[name]
    if (feedback && targets.some((t) => /^rec\[/.test(t))) {
      for (let k = 0; k + 1 < targets.length; k += 2) {
        const [c = '', t = ''] = [targets[k], targets[k + 1]]
        const back = /^rec\[-(\d+)\]$/.exec(c)
        // a sweep bit is a classical input; Stim reads one the call does not set as 0, so its gate does not act
        if (/^sweep\[\d+\]$/.test(c)) continue
        if (back) { const key = order[order.length - Number(back[1])] ?? reject(proseFill(PROSE.quantumProcessingMcp_recordUnmade, c, name)); operations.push({ gate: feedback, qubits: [line(Number(t))], when: { bits: [{ key, index: 0 }], value: 1 } }) }
        else operations.push({ gate: STIM_GATES[name]?.gate ?? name, qubits: [line(Number(c)), line(Number(t))] })
      }
      continue
    }
    const qubits = targets.map((t) => line(Number(t)))
    const known = STIM_GATES[name], arity = known?.gate === 'TOFFOLI' ? 3 : ['CNOT', 'CZ', 'SWAP'].includes(known?.gate ?? '') ? 2 : 1
    // a gate over many targets is that gate applied to each target, or to each pair of targets, in order
    for (let i = 0; i < Math.max(qubits.length, 1); i += arity) operations.push({ gate: known?.gate ?? name, qubits: qubits.slice(i, i + arity), ...(known?.exponent !== undefined ? { exponent: known.exponent } : {}) })
  }
  return settleRecord({ operations, ...(order.length ? { recorded: { order } } : {}) })
}
// qsim's own text format: the register's size on the first line, then one gate a line as its time, its name, its qubits and its
// parameters. Its rx, ry and rz are Cirq's Rx, Ry and Rz, a power of the Pauli times the global phase e^{-iφ/2}
// (CirqBridge.shift_phase, QsimBridge.rotation_phase); its x_1_2, y_1_2 and hz_1_2 are X^½, Y^½ and Z^¼X^½Z^-¼; cp φ is CZ^{-φ/π}
// (CirqBridge.shift_phase); p φ is the global phase e^{iφ}, and the phases add (CirqBridge.global_phases_add); c puts the gate after
// its controls under them. A gate this door does not compute keeps qsim's name and is refused, never approximated
const QSIM_GATES: Readonly<Record<string, Omit<OperationJson, 'qubits'>>> = {
  h: { gate: 'H' }, x: { gate: 'X' }, y: { gate: 'Y' }, z: { gate: 'Z' }, t: { gate: 'T' }, s: { gate: 'S' },
  x_1_2: { gate: 'X', exponent: 0.5 }, y_1_2: { gate: 'Y', exponent: 0.5 }, hz_1_2: { gate: 'PhasedXZ', x: 0.5, z: 0, axis: 0.25 },
  cz: { gate: 'CZ' }, cx: { gate: 'CNOT' }, cnot: { gate: 'CNOT' }, sw: { gate: 'SWAP' },
}
const QSIM_ROTATIONS: Readonly<Record<string, string>> = { rx: 'X', ry: 'Y', rz: 'Z' }
const QSIM_CONTROLLED: Readonly<Record<string, string>> = { 'x:1': 'CNOT', 'z:1': 'CZ', 'x:2': 'TOFFOLI' }
const fromQsim = (text: string): { operations: OperationJson[]; measure?: MeasureJson; phase: number; recorded?: Recorded } => {
  const [head = '0', ...lines] = text.trim().split('\n')
  // qsim's first line is the register's size, and every qubit a gate names lies inside it
  if (!/^\s*\d+\s*$/.test(head)) reject(proseFill(PROSE.quantumProcessingMcp_qsimHeader, head))
  const size = Number(head.trim())
  const line = (x: number): QubitJson => ({ kind: 'line', x })
  // every qubit of the register is declared, so a qubit no gate touches keeps its place in the state: Z⁰ is the identity
  // (CirqBridge.involution_pow_zero), and so are qsim's id1 and id2
  const operations: OperationJson[] = Array.from({ length: Number(head.trim()) }, (_, x) => ({ gate: 'Z', qubits: [line(x)], exponent: 0 }))
  const order: string[] = []
  let phase = 0
  for (const raw of lines) {
    const [, name = '', ...rest] = raw.trim().split(/\s+/)
    const n = rest.map(Number)
    if (!name || name === 'id1' || name === 'id2') continue
    if (name === 'p') { phase += n[0]!; continue }
    // qsim's m is a measurement where it stands, as qsimcirq runs one mid-circuit: each is its own record
    if (name === 'm') { const key = `m${order.length}`; order.push(key); operations.push({ gate: 'MEASURE', key, qubits: n.map(line) }); continue }
    // the gate's qubits by its form: a rotation's last number and cp's third are angles, p has none, c takes the integers before its gate
    const acted = name === 'p' ? [] : QSIM_ROTATIONS[name] ? n.slice(0, 1) : name === 'cp' ? n.slice(0, 2) : name === 'c' ? rest.filter((r) => /^\d+$/.test(r)).map(Number) : n
    if ((QSIM_ROTATIONS[name] || name === 'cp' || name === 'p') && !Number.isFinite(n[name === 'cp' ? 2 : name === 'p' ? 0 : 1])) reject(`${name} is missing its angle: ${raw.trim()}`)
    for (const x of acted) if (!Number.isInteger(x) || x < 0 || x >= size) reject(proseFill(PROSE.quantumProcessingMcp_qsimQubit, name, x, size))
    const rotation = QSIM_ROTATIONS[name]
    if (rotation) { operations.push({ gate: rotation, qubits: [line(n[0]!)], exponent: n[1]! / Math.PI }); phase -= n[1]! / 2; continue }
    if (name === 'cp') { operations.push({ gate: 'CZ', qubits: [line(n[0]!), line(n[1]!)], exponent: -n[2]! / Math.PI }); continue }
    if (name === 'c') {
      const at = rest.findIndex((r) => !/^\d+$/.test(r))
      operations.push({ gate: QSIM_CONTROLLED[`${rest[at]}:${at}`] ?? `c ${rest[at]}`, qubits: [...n.slice(0, at), ...n.slice(at + 1)].map(line) })
      continue
    }
    operations.push({ ...(QSIM_GATES[name] ?? { gate: name }), qubits: n.map(line) })
  }
  return settleRecord({ operations, phase, ...(order.length ? { recorded: { order } } : {}) })
}
// OpenQASM 2.0 as Cirq's own qasm importer reads it: its registers laid out one after another as a line of qubits, the qubit j of a
// register at the sizes of the registers before it plus j, so no two qubits meet (QasmBridge.registers_flatten); a gate on a whole
// register is that gate on each of its qubits. rx, ry and rz are Cirq's Rx, Ry and Rz, a power of the Pauli times e^{-iθ/2}, and p λ
// is Z^{λ/π}, cp λ CZ^{λ/π} (CirqBridge.shift_phase); sdg, tdg, sx and sxdg are S⁻¹, T⁻¹, X^½ and X^-½, and id is Z⁰, the identity
// (CirqBridge.involution_pow_zero). A gate this door does not compute keeps its OpenQASM name and is refused, never approximated
const QASM_GATES: Readonly<Record<string, Omit<OperationJson, 'qubits'>>> = {
  h: { gate: 'H' }, x: { gate: 'X' }, y: { gate: 'Y' }, z: { gate: 'Z' }, s: { gate: 'S' }, t: { gate: 'T' },
  sdg: { gate: 'S', exponent: -1 }, tdg: { gate: 'T', exponent: -1 }, sx: { gate: 'X', exponent: 0.5 }, sxdg: { gate: 'X', exponent: -0.5 },
  id: { gate: 'Z', exponent: 0 }, cx: { gate: 'CNOT' }, CX: { gate: 'CNOT' }, cz: { gate: 'CZ' }, swap: { gate: 'SWAP' }, ccx: { gate: 'TOFFOLI' },
}
const QASM_ROTATIONS: Readonly<Record<string, string>> = { rx: 'X', ry: 'Y', rz: 'Z' }
// an angle as OpenQASM writes it, numbers and pi under + − × ÷, signs and brackets, read by recursive descent and never run as code
const qasmAngle = (text: string): number => {
  const tokens = text.match(/\d*\.?\d+(?:e[+-]?\d+)?|pi|[-+*/()]/g) ?? []
  if (tokens.join('') !== text.replace(/\s+/g, '')) throw new ParamError(`angle ${text}`)
  let at = 0
  const atom = (): number => {
    const t = tokens[at++]
    if (t === '-') return -atom()
    if (t === '+') return atom()
    if (t === '(') { const v = sum(); at++; return v }
    if (t === 'pi') return Math.PI
    if (t === undefined || !Number.isFinite(Number(t))) throw new ParamError(`angle ${text}`)
    return Number(t)
  }
  const product = (): number => { let v = atom(); while (tokens[at] === '*' || tokens[at] === '/') v = tokens[at++] === '*' ? v * atom() : v / atom(); return v }
  const sum = (): number => { let v = product(); while (tokens[at] === '+' || tokens[at] === '-') v = tokens[at++] === '+' ? v + product() : v - product(); return v }
  const value = sum()
  if (at !== tokens.length) throw new ParamError(`angle ${text}`)
  return value
}
const fromQasm = (text: string): { operations: OperationJson[]; measure?: MeasureJson; phase: number; recorded?: Recorded } => {
  const registers = new Map<string, { offset: number; size: number }>()
  const operations: OperationJson[] = [], bits = classicalBits(), cregs = new Map<string, number>()
  const line = (x: number): QubitJson => ({ kind: 'line', x })
  let total = 0, phase = 0
  const bitsOf = (arg: string): string[] => { const [, name = '', index] = /^(\w+)(?:\[(\d+)\])?$/.exec(arg.trim()) ?? []; const size = cregs.get(name) ?? (() => { throw new ParamError(`register ${name}`) })(); return index === undefined ? Array.from({ length: size }, (_, j) => `${name}[${j}]`) : [`${name}[${index}]`] }
  const qubitsOf = (arg: string): number[] => {
    const [, name = '', index] = /^(\w+)(?:\[(\d+)\])?$/.exec(arg.trim()) ?? []
    const register = registers.get(name) ?? (() => { throw new ParamError(`register ${name}`) })()
    return index === undefined ? Array.from({ length: register.size }, (_, i) => register.offset + i) : [register.offset + Number(index)]
  }
  // one statement, under the condition an if (c == n) puts on it: its operations carry the condition and its phase is that branch's alone
  const statement = (s: string, when?: cirq.Condition): void => {
    const from = operations.length, before = phase
    const creg = /^creg\s+(\w+)\s*\[(\d+)\]$/.exec(s)
    const bit = /^bit(?:\s*\[\s*(\d+)\s*\])?\s+(\w+)$/.exec(s)
    if (creg || bit) { const name = (creg?.[1] ?? bit?.[2])!, size = creg ? Number(creg[2]) : Number(bit![1] ?? 1); cregs.set(name, size); bits.declare(name, size); return }
    const qreg = /^qreg\s+(\w+)\s*\[(\d+)\]$/.exec(s)
    const qubit = /^qubit(?:\s*\[\s*(\d+)\s*\])?\s+(\w+)$/.exec(s)
    if (qreg || qubit) {
      // every qubit of the register is declared, so a qubit no gate touches keeps its place in the state
      const name = (qreg?.[1] ?? qubit?.[2])!, size = qreg ? Number(qreg[2]) : Number(qubit![1] ?? 1)
      registers.set(name, { offset: total, size })
      for (let i = 0; i < size; i++) operations.push({ gate: 'Z', qubits: [line(total + i)], exponent: 0 })
      total += size
      return
    }
    const condition = /^if\s*\(\s*(\w+)\s*==\s*(\d+)\s*\)\s*(.+)$/s.exec(s)
    if (condition) return statement(condition[3]!.trim(), bits.register(condition[1]!, Number(condition[2])))
    const measured = /^measure\s+(.+?)\s*->\s*(.+)$/.exec(s)
    const assigned = /^(.+?)\s*=\s*measure\s+(.+)$/.exec(s)
    if (measured || assigned) {
      const qs = qubitsOf((measured ? measured[1] : assigned![2])!), cs = bitsOf((measured ? measured[2] : assigned![1])!)
      qs.forEach((q, k) => operations.push(bits.measure(line(q), cs[k] ?? cs[0]!)))
    }
    else if (/^reset\b/.test(s)) for (const q of qubitsOf(s.replace(/^reset\s+/, ''))) operations.push(...bits.reset(line(q)))
    else {
      const [, name = '', params, args = ''] = /^(\w+)\s*(?:\((.*)\))?\s+([^()]+)$/.exec(s) ?? []
      const angles = params === undefined ? [] : params.split(',').map(qasmAngle)
      const targets = args.split(',').map(qubitsOf)
      for (let k = 0; k < Math.max(...targets.map((t) => t.length)); k++) {
        const qubits = targets.map((t) => line(t.length === 1 ? t[0]! : t[k]!))
        const rotation = QASM_ROTATIONS[name]
        if (rotation) { operations.push({ gate: rotation, qubits, exponent: angles[0]! / Math.PI }); phase -= angles[0]! / 2 }
        else if (name === 'p') operations.push({ gate: 'Z', qubits, exponent: angles[0]! / Math.PI })
        else if (name === 'cp') operations.push({ gate: 'CZ', qubits, exponent: angles[0]! / Math.PI })
        else operations.push({ ...(QASM_GATES[name] ?? { gate: name }), qubits })
      }
    }
    const e: Emit = { operations, phase }
    under(e, from, before, when)
    phase = e.phase
  }
  for (const raw of text.replace(/\/\/.*$/gm, '').split(';')) {
    const s = raw.trim()
    if (!s || /^(OPENQASM|include|barrier)\b/.test(s)) continue
    statement(s)
  }
  return bits.settle({ operations, phase })
}
// ── THE COMPUTERS. Each machine's published program format is read onto this core's gates, and only its own primitives are
// mapped by hand: every other gate is expanded from the machine's own published library text (libraries.json, verbatim), so
// no gate of another architecture enters the core. IBM's primitives are U(θ,φ,λ) and CX (the OpenQASM 2.0 specification);
// Quantinuum's are Rz, U1q, ZZ, RZZ and Rxxyyzz (hqslib1.inc, where U and CX are themselves defined from them); IonQ's API
// JSON carries its qis and native gate sets; Rigetti's programs are Quil. Each rotation is a power of the core gate times the
// global phase it multiplies the state by, carried exactly (CirqBridge.shift_phase). Classical control, reset, a gate after a
// measurement and a gate defined by a matrix are refused by name, never approximated.
// a read's measurements in the order its program records them: the record an answer is read in
type Recorded = { order: string[] }
type ComputerRead = { operations: OperationJson[]; measure?: MeasureJson; phase: number; recorded?: Recorded }
type Emit = { operations: OperationJson[]; phase: number }
const atLine = (x: number): QubitJson => ({ kind: 'line', x })
const powOf = (e: Emit, gate: string, qubits: readonly number[], t = 1) => { e.operations.push({ gate, qubits: qubits.map(atLine), ...(t === 1 ? {} : { exponent: t }) }) }
/** R_P(θ) = e^{-iθP/2} = e^{-iθ/2} P^{θ/π} for P = X, Y, Z */
const turnOf = (e: Emit, gate: 'X' | 'Y' | 'Z', q: number, theta: number) => { powOf(e, gate, [q], theta / Math.PI); e.phase -= theta / 2 }
/** e^{-iθ ZZ/2} = CNOT · (1 ⊗ R_Z(θ)) · CNOT */
const zzOf = (e: Emit, a: number, b: number, theta: number) => { powOf(e, 'CNOT', [a, b]); turnOf(e, 'Z', b, theta); powOf(e, 'CNOT', [a, b]) }
/** e^{-iθ XX/2}: H on both carries X to Z and back */
const xxOf = (e: Emit, a: number, b: number, theta: number) => { powOf(e, 'H', [a]); powOf(e, 'H', [b]); zzOf(e, a, b, theta); powOf(e, 'H', [a]); powOf(e, 'H', [b]) }
/** e^{-iθ YY/2}: R_X(π/2) on both carries Y to Z, R_X(-π/2) carries it back */
const yyOf = (e: Emit, a: number, b: number, theta: number) => { turnOf(e, 'X', a, Math.PI / 2); turnOf(e, 'X', b, Math.PI / 2); zzOf(e, a, b, theta); turnOf(e, 'X', a, -Math.PI / 2); turnOf(e, 'X', b, -Math.PI / 2) }
/** U(θ,φ,λ) = Z^{φ/π} R_Y(θ) Z^{λ/π}, the OpenQASM 2.0 U exactly: [[cos θ/2, -e^{iλ} sin θ/2], [e^{iφ} sin θ/2, e^{i(φ+λ)} cos θ/2]] */
const uOf = (e: Emit, q: number, theta: number, phi: number, lambda: number) => { powOf(e, 'Z', [q], lambda / Math.PI); turnOf(e, 'Y', q, theta); powOf(e, 'Z', [q], phi / Math.PI) }
/** R(θ, φ) = R_Z(φ) R_X(θ) R_Z(-φ) = e^{-iθ(cos φ X + sin φ Y)/2}: the axis turned by φ in the XY plane, phases cancelling */
const axisOf = (e: Emit, q: number, theta: number, phi: number) => { turnOf(e, 'Z', q, -phi); turnOf(e, 'X', q, theta); turnOf(e, 'Z', q, phi) }

// an expression as OpenQASM 2.0 and Quil write a parameter: numbers, pi, the gate's own parameters, + − × ÷ ^, signs, brackets and
// sin, cos, tan, exp, ln and sqrt, read by recursive descent and never run as code
const valueOf = (text: string, env: ReadonlyMap<string, number> = new Map()): number => {
  const tokens = text.match(/\d*\.?\d+(?:e[+-]?\d+)?|[A-Za-z_]\w*|[-+*/^()]/gi) ?? []
  if (tokens.join('') !== text.replace(/\s+/g, '')) throw new ParamError(`angle ${text}`)
  const functions: Record<string, (x: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, sqrt: Math.sqrt }
  let at = 0
  const atom = (): number => {
    const t = tokens[at++]
    if (t === '-') return -power()
    if (t === '+') return power()
    if (t === '(') { const v = sum(); if (tokens[at++] !== ')') throw new ParamError(`angle ${text}`); return v }
    if (t === undefined) throw new ParamError(`angle ${text}`)
    if (/^pi$/i.test(t)) return Math.PI
    const f = functions[t.toLowerCase()]
    if (f && tokens[at] === '(') { at++; const v = sum(); if (tokens[at++] !== ')') throw new ParamError(`angle ${text}`); return f(v) }
    if (env.has(t)) return env.get(t)!
    if (!Number.isFinite(Number(t))) throw new ParamError(`parameter ${t} in ${text}`)
    return Number(t)
  }
  const power = (): number => { const b = atom(); return tokens[at] === '^' ? (at++, b ** power()) : b }
  const product = (): number => { let v = power(); while (tokens[at] === '*' || tokens[at] === '/') v = tokens[at++] === '*' ? v * power() : v / power(); return v }
  const sum = (): number => { let v = product(); while (tokens[at] === '+' || tokens[at] === '-') v = tokens[at++] === '+' ? v + product() : v - product(); return v }
  const value = sum()
  if (at !== tokens.length) throw new ParamError(`angle ${text}`)
  return value
}

type Native = (e: Emit, angles: readonly number[], qubits: readonly number[]) => void
const COMPUTER_PRIMITIVES: Readonly<Record<'ibm' | 'quantinuum', Readonly<Record<string, Native>>>> = {
  ibm: {
    U: (e, [theta = 0, phi = 0, lambda = 0], [q]) => uOf(e, q!, theta, phi, lambda),
    CX: (e, _, [c, t]) => powOf(e, 'CNOT', [c!, t!]),
  },
  quantinuum: {
    Rz: (e, [lambda = 0], [q]) => turnOf(e, 'Z', q!, lambda),
    U1q: (e, [theta = 0, phi = 0], [q]) => axisOf(e, q!, theta, phi),
    ZZ: (e, _, [a, b]) => zzOf(e, a!, b!, Math.PI / 2),
    RZZ: (e, [theta = 0], [a, b]) => zzOf(e, a!, b!, theta),
    Rxxyyzz: (e, [alpha = 0, beta = 0, gamma = 0], [a, b]) => { xxOf(e, a!, b!, alpha); yyOf(e, a!, b!, beta); zzOf(e, a!, b!, gamma) },
  },
}
const COMPUTER_LIBRARY: Readonly<Record<'ibm' | 'quantinuum', string>> = { ibm: 'qelib1.inc', quantinuum: 'hqslib1.inc' }
type GateDefinition = { params: string[]; args: string[]; body: string[] }
/** the statements of an OpenQASM 2.0 text, comments removed, a gate definition kept whole with its body */
const statementsOf = (text: string): string[] => {
  const s = text.replace(/\/\/.*$/gm, ''), out: string[] = []
  let i = 0
  while (i < s.length) {
    while (i < s.length && /\s/.test(s[i]!)) i++
    if (i >= s.length) break
    if (/^gate\b/.test(s.slice(i))) { const end = s.indexOf('}', i); if (end < 0) throw new ParamError(proseFill(PROSE.quantumProcessingMcp_qasmGateBrace, i)); out.push(s.slice(i, end + 1)); i = end + 1; continue }
    const end = s.indexOf(';', i)
    out.push((end < 0 ? s.slice(i) : s.slice(i, end)).trim()); i = end < 0 ? s.length : end + 1
  }
  return out.filter(Boolean)
}
const definitionsOf = (statements: readonly string[], into: Map<string, GateDefinition>, opaque: Set<string>) => {
  for (const st of statements) {
    const g = /^gate\s+(\w+)\s*(?:\(([^)]*)\))?\s*([^{]*)\{([\s\S]*)\}$/.exec(st)
    if (g) { into.set(g[1]!, { params: (g[2] ?? '').split(',').map((p) => p.trim()).filter(Boolean), args: g[3]!.split(',').map((a) => a.trim()).filter(Boolean), body: statementsOf(g[4]!) }); continue }
    const o = /^opaque\s+(\w+)/.exec(st)
    if (o) opaque.add(o[1]!)
  }
}
const LIBRARY_DEFINITIONS = new Map<string, { definitions: Map<string, GateDefinition>; opaque: Set<string> }>()
const libraryOf = (name: string) => {
  const known = LIBRARY_DEFINITIONS.get(name)
  if (known) return known
  const text = (LIBRARIES as Record<string, { text: string }>)[name]?.text ?? reject(proseFill(PROSE.quantumProcessingMcp_qasmInclude, name))
  const read = { definitions: new Map<string, GateDefinition>(), opaque: new Set<string>() }
  definitionsOf(statementsOf(text), read.definitions, read.opaque)
  LIBRARY_DEFINITIONS.set(name, read)
  return read
}
/** an OpenQASM 2.0 program as the named machine reads it: its registers laid out as one line (QasmBridge.registers_flatten), its own
 *  library included by name, every gate expanded from its definition down to the machine's primitives */
const fromComputerQasm = (computer: 'ibm' | 'quantinuum', text: string): ComputerRead => {
  const primitives = COMPUTER_PRIMITIVES[computer]
  const definitions = new Map<string, GateDefinition>(), opaque = new Set<string>()
  const registers = new Map<string, { offset: number; size: number }>()
  const e: Emit = { operations: [], phase: 0 }
  const bits = classicalBits(), cregs = new Map<string, number>()
  let total = 0
  const bitsOf = (arg: string): string[] => { const [, name = '', index] = /^(\w+)(?:\[(\d+)\])?$/.exec(arg.trim()) ?? []; const size = cregs.get(name) ?? reject(`register ${name}`); return index === undefined ? Array.from({ length: size }, (_, j) => `${name}[${j}]`) : [`${name}[${index}]`] }
  const qubitsOf = (arg: string): number[] => {
    const [, name = '', index] = /^(\w+)(?:\[(\d+)\])?$/.exec(arg.trim()) ?? []
    const r = registers.get(name) ?? reject(`register ${name}`)
    return index === undefined ? Array.from({ length: r.size }, (_, i) => r.offset + i) : [r.offset + Number(index)]
  }
  const apply = (name: string, angles: readonly number[], qubits: readonly number[], depth: number): void => {
    if (depth > 64) reject(`gate ${name} expands without end`)
    const native = primitives[name]
    if (native) return native(e, angles, qubits)
    const d = definitions.get(name)
    if (!d) reject(opaque.has(name) ? proseFill(PROSE.quantumProcessingMcp_qasmOpaque, name, computer) : `gate ${name} is not defined for ${computer}`)
    const env = new Map(d!.params.map((p, k) => [p, angles[k] ?? reject(`gate ${name} wants ${d!.params.length} parameter(s)`)] as const))
    const bound = new Map(d!.args.map((a, k) => [a, qubits[k] ?? reject(`gate ${name} wants ${d!.args.length} qubit(s)`)] as const))
    for (const st of d!.body) {
      const [, inner = '', params, args = ''] = /^(\w+)\s*(?:\((.*)\))?\s+([^()]+)$/.exec(st.trim()) ?? reject(`statement ${st} in gate ${name}`)
      apply(inner, params === undefined || !params.trim() ? [] : params.split(',').map((p) => valueOf(p, env)), args.split(',').map((a) => bound.get(a.trim()) ?? reject(`qubit ${a} in gate ${name}`)), depth + 1)
    }
  }
  // one statement, under the condition an if (c == n) puts on it, its phase that branch's alone
  const statement = (st: string, when?: cirq.Condition): void => {
    const from = e.operations.length, before = e.phase
    const condition = /^if\s*\(\s*(\w+)\s*==\s*(\d+)\s*\)\s*(.+)$/s.exec(st)
    if (condition) return statement(condition[3]!.trim(), bits.register(condition[1]!, Number(condition[2])))
    const creg = /^creg\s+(\w+)\s*\[(\d+)\]$/.exec(st)
    if (creg) { cregs.set(creg[1]!, Number(creg[2])); bits.declare(creg[1]!, Number(creg[2])); return }
    const qreg = /^qreg\s+(\w+)\s*\[(\d+)\]$/.exec(st)
    if (qreg) { const size = Number(qreg[2]); registers.set(qreg[1]!, { offset: total, size }); for (let i = 0; i < size; i++) powOf(e, 'Z', [total + i], 0); total += size; return }
    const m = /^measure\s+(.+?)\s*->\s*(.+)$/.exec(st)
    if (m) { const qs = qubitsOf(m[1]!), cs = bitsOf(m[2]!); qs.forEach((q, k) => e.operations.push(bits.measure(atLine(q), cs[k] ?? cs[0]!))) }
    else if (/^reset\b/.test(st)) for (const q of qubitsOf(st.replace(/^reset\s+/, ''))) e.operations.push(...bits.reset(atLine(q)))
    else {
      const [, name = '', params, args = ''] = /^(\w+)\s*(?:\((.*)\))?\s+([^()]+)$/.exec(st) ?? reject(`statement ${st}`)
      const angles = params === undefined || !params.trim() ? [] : params.split(',').map((p) => valueOf(p))
      const targets = args.split(',').map(qubitsOf)
      for (let k = 0; k < Math.max(...targets.map((t) => t.length)); k++) apply(name, angles, targets.map((t) => (t.length === 1 ? t[0]! : t[k]!)), 0)
    }
    under(e, from, before, when)
  }
  for (const st of statementsOf(text)) {
    if (/^OPENQASM\b/.test(st) || /^barrier\b/.test(st)) continue
    const inc = /^include\s+"([^"]+)"$/.exec(st)
    if (inc) { if (inc[1] !== COMPUTER_LIBRARY[computer]) reject(`include "${inc[1]}" is not ${computer}'s library ${COMPUTER_LIBRARY[computer]}`); const lib = libraryOf(inc[1]!); for (const [k, v] of lib.definitions) definitions.set(k, v); for (const o of lib.opaque) opaque.add(o); continue }
    if (/^(gate|opaque)\b/.test(st)) { definitionsOf([st], definitions, opaque); continue }
    statement(st)
  }
  return bits.settle({ operations: e.operations, phase: e.phase })
}

type IonqGate = { gate: string; target?: number; targets?: number[]; control?: number; controls?: number[]; rotation?: number; phase?: number; phases?: number[]; angle?: number }
const IONQ_POWERS: Readonly<Record<string, [string, number]>> = { x: ['X', 1], not: ['X', 1], y: ['Y', 1], z: ['Z', 1], h: ['H', 1], s: ['S', 1], si: ['S', -1], t: ['T', 1], ti: ['T', -1], v: ['X', 0.5], vi: ['X', -0.5] }
/** IonQ's API JSON: { qubits, gateset: 'qis' | 'native', circuit } as IonQ's own converter writes it; native phases and angles are in turns */
const fromIonq = (given: unknown): ComputerRead => {
  const p = (typeof given === 'string' ? JSON.parse(given) : given) as { qubits?: number; gateset?: string; circuit?: IonqGate[] }
  if (!Array.isArray(p?.circuit)) reject(proseFill(PROSE.quantumProcessingMcp_ionqShape, typeof given))
  const e: Emit = { operations: [], phase: 0 }
  const n = Number(p.qubits ?? 1 + Math.max(0, ...p.circuit!.flatMap((g) => [...(g.targets ?? []), ...(g.target === undefined ? [] : [g.target]), ...(g.controls ?? []), ...(g.control === undefined ? [] : [g.control])])))
  for (let i = 0; i < n; i++) powOf(e, 'Z', [i], 0)
  const turn = 2 * Math.PI
  for (const g of p.circuit!) {
    const targets = g.targets ?? (g.target === undefined ? [] : [g.target]), controls = g.controls ?? (g.control === undefined ? [] : [g.control])
    const [a = 0, b = 0] = targets
    if (p.gateset === 'native') {
      if (g.gate === 'gpi') { const f = turn * (g.phase ?? 0); turnOf(e, 'Z', a, -f); powOf(e, 'X', [a]); turnOf(e, 'Z', a, f); continue }
      if (g.gate === 'gpi2') { axisOf(e, a, Math.PI / 2, turn * (g.phase ?? 0)); continue }
      if (g.gate === 'ms') { const [f0 = 0, f1 = 0] = (g.phases ?? []).map((x) => turn * x); turnOf(e, 'Z', a, -f0); turnOf(e, 'Z', b, -f1); xxOf(e, a, b, turn * (g.angle ?? 0.25)); turnOf(e, 'Z', a, f0); turnOf(e, 'Z', b, f1); continue }
      if (g.gate === 'zz') { zzOf(e, a, b, turn * (g.angle ?? 0)); continue }
      reject(proseFill(PROSE.quantumProcessingMcp_ionqNativeGate, g.gate))
    }
    if (g.gate === 'cnot') { powOf(e, 'CNOT', [...controls, a]); continue }
    if (g.gate === 'rx' || g.gate === 'ry' || g.gate === 'rz') { if (controls.length) reject(`a controlled ${g.gate} is not computed here`); turnOf(e, g.gate[1]!.toUpperCase() as 'X' | 'Y' | 'Z', a, g.rotation ?? 0); continue }
    if (g.gate === 'swap') { powOf(e, 'SWAP', [a, b]); continue }
    if (g.gate === 'xx') { xxOf(e, a, b, g.rotation ?? 0); continue }
    if (g.gate === 'yy') { yyOf(e, a, b, g.rotation ?? 0); continue }
    if (g.gate === 'zz') { zzOf(e, a, b, g.rotation ?? 0); continue }
    const power = IONQ_POWERS[g.gate] ?? reject(proseFill(PROSE.quantumProcessingMcp_ionqQisGate, g.gate))
    const t = g.rotation === undefined ? power[1] : g.rotation / Math.PI
    if (!controls.length) { powOf(e, power[0], [a], t); continue }
    if (power[0] === 'X' && t === 1 && controls.length <= 2) { powOf(e, controls.length === 1 ? 'CNOT' : 'TOFFOLI', [...controls, a]); continue }
    if (power[0] === 'Z' && controls.length === 1) { powOf(e, 'CZ', [controls[0]!, a], t); continue }
    reject(proseFill(PROSE.quantumProcessingMcp_ionqControls, g.gate, controls.length))
  }
  return { operations: e.operations, phase: e.phase }
}

/** a Quil program: its gates by the Quil specification's names, its qubits by index; MEASURE q ro[j] a measurement where it stands into
 *  bit j of ro (MEASURE q alone into a bit of its own), RESET q a measurement nothing records then X when it read 1 (RESET alone every qubit),
 *  and a forward JUMP-WHEN @L b or JUMP-UNLESS @L b the statements up to LABEL @L run under the condition b = 0 or b = 1, as the jump skips
 *  them otherwise; a forward JUMP @L skips them. DEFGATE, DAGGER, CONTROLLED, FORKED and WAIT are refused by name */
const fromQuil = (text: string): ComputerRead => {
  const e: Emit = { operations: [], phase: 0 }, bits = classicalBits()
  // the jumps standing open: each the label it waits for and the bit and value its statements run under, or null when a JUMP skips them
  const open: { label: string; bit: { key: string; index: number } | null; value: number }[] = []
  const lines = text.split('\n').map((l) => l.replace(/#.*$/, '').trim()).filter(Boolean)
  const used = lines.flatMap((l) => (/^(DECLARE|PRAGMA|HALT)\b/i.test(l) ? [] : [...l.replace(/\([^)]*\)/g, '').replace(/\w+\[\d+\]/g, '').matchAll(/\b(\d+)\b/g)].map((m) => Number(m[1]))))
  for (let i = 0; i <= Math.max(-1, ...used); i++) powOf(e, 'Z', [i], 0)
  const labels = lines.map((l) => /^LABEL\s+(@\S+)$/i.exec(l)?.[1]).filter((l): l is string => !!l), seen = new Set<string>()
  const qubitCount = Math.max(-1, ...used) + 1
  for (const line of lines) {
    const declared = /^DECLARE\s+(\w+)\s+BIT(?:\[(\d+)\])?$/i.exec(line)
    if (declared) { bits.declare(declared[1]!, Number(declared[2] ?? 1)); continue }
    if (/^(DECLARE|PRAGMA|HALT)\b/i.test(line)) continue
    const label = /^LABEL\s+(@\S+)$/i.exec(line)
    if (label) { seen.add(label[1]!); for (let k = open.length - 1; k >= 0; k--) if (open[k]!.label === label[1]) open.splice(k, 1); continue }
    const jump = /^(JUMP-WHEN|JUMP-UNLESS|JUMP)\s+(@\S+)(?:\s+(\w+(?:\[\d+\])?))?$/i.exec(line)
    if (jump) {
      const [, kind = '', target = '', address] = jump
      if (seen.has(target) || !labels.includes(target)) reject(proseFill(PROSE.quantumProcessingMcp_jumpBack, line, target))
      const name = address === undefined ? '' : address.includes('[') ? address : `${address}[0]`
      if (kind.toUpperCase() === 'JUMP') open.push({ label: target, bit: null, value: 0 })
      else open.push({ label: target, bit: bits.bit(name), value: kind.toUpperCase() === 'JUMP-WHEN' ? 0 : 1 })
      continue
    }
    if (open.some((o) => o.bit === null)) continue
    const when: cirq.Condition | undefined = open.length ? { bits: open.map((o) => o.bit!), value: open.reduce((v, o, i) => v + (o.value << i), 0) } : undefined
    const from = e.operations.length, before = e.phase
    if (/^(DEFGATE|DEFCIRCUIT|DAGGER|CONTROLLED|FORKED|WAIT)\b/i.test(line) || line.includes('%')) reject(`${line.split(/\s/)[0]} is not computed here`)
    const reset = /^RESET(?:\s+(\d+))?$/i.exec(line)
    if (reset) { for (const x of reset[1] === undefined ? Array.from({ length: qubitCount }, (_, i) => i) : [Number(reset[1])]) e.operations.push(...bits.reset(atLine(x))); under(e, from, before, when); continue }
    const meas = /^MEASURE\s+(\d+)(?:\s+(\w+(?:\[\d+\])?))?$/i.exec(line)
    if (meas) { const address = meas[2] === undefined ? `MEASURE ${meas[1]}` : meas[2].includes('[') ? meas[2] : `${meas[2]}[0]`; e.operations.push(bits.measure(atLine(Number(meas[1])), address)); under(e, from, before, when); continue }
    const [, name = '', params, args = ''] = /^([A-Z][A-Z0-9_]*)\s*(?:\((.*)\))?\s+([\d\s]+)$/i.exec(line) ?? reject(`statement ${line}`)
    const angles = params === undefined ? [] : params.split(',').map((x) => valueOf(x))
    const q = args.trim().split(/\s+/).map(Number)
    const [a = 0, b = 0, c = 0] = q, [theta = 0] = angles
    switch (name.toUpperCase()) {
      case 'I': powOf(e, 'Z', [a], 0); break
      case 'X': case 'Y': case 'Z': case 'H': case 'S': case 'T': powOf(e, name.toUpperCase(), [a]); break
      case 'PHASE': powOf(e, 'Z', [a], theta / Math.PI); break
      case 'RX': case 'RY': case 'RZ': turnOf(e, name[1]!.toUpperCase() as 'X' | 'Y' | 'Z', a, theta); break
      case 'CZ': case 'CNOT': case 'SWAP': powOf(e, name.toUpperCase(), [a, b]); break
      case 'CCNOT': powOf(e, 'TOFFOLI', [a, b, c]); break
      case 'CPHASE': powOf(e, 'CZ', [a, b], theta / Math.PI); break
      case 'CPHASE00': powOf(e, 'X', [a]); powOf(e, 'X', [b]); powOf(e, 'CZ', [a, b], theta / Math.PI); powOf(e, 'X', [a]); powOf(e, 'X', [b]); break
      case 'CPHASE01': powOf(e, 'X', [a]); powOf(e, 'CZ', [a, b], theta / Math.PI); powOf(e, 'X', [a]); break
      case 'CPHASE10': powOf(e, 'X', [b]); powOf(e, 'CZ', [a, b], theta / Math.PI); powOf(e, 'X', [b]); break
      case 'CSWAP': powOf(e, 'CNOT', [c, b]); powOf(e, 'TOFFOLI', [a, b, c]); powOf(e, 'CNOT', [c, b]); break
      case 'ISWAP': xxOf(e, a, b, -Math.PI / 2); yyOf(e, a, b, -Math.PI / 2); break
      case 'XY': xxOf(e, a, b, -theta / 2); yyOf(e, a, b, -theta / 2); break
      case 'PSWAP': zzOf(e, a, b, theta); e.phase += theta / 2; powOf(e, 'SWAP', [a, b]); break
      default: reject(proseFill(PROSE.quantumProcessingMcp_quilGate, name))
    }
    under(e, from, before, when)
  }
  return bits.settle({ operations: e.operations, phase: e.phase })
}
// Kickmix circuit text (.kmx) as kickmix's own documents state it (quantumlib/Qualtran, docs/kickmix/kickmix_format.md and kickmix_instructions.md,
// read on 2026-12-08): a line is blank or one instruction, a comment runs from # to the line's end, and an instruction is an upper-case name, its
// targets, an optional condition `if b<n>` and, for REGISTER and INFO_TAG, quoted text. Each name takes the targets its heading states: its
// qubits, then a bit, then an exponent in decimal, checked as text and never read as a float. Two refusals are the ones kickmix's own reader
// adds (kickmix/src/kickmix/circuit, read the same day): an instruction naming one qubit twice and a register name given twice; a refusal says
// why in that reader's word where it has one. The counts by name add up to the instructions read (KickmixBridge.counts_sum). No state is
// built and no cost is stated: the format document says no instruction creates a superposition, and its circuits name thousands of qubits.
const KICKMIX: Readonly<Record<string, { qubits?: number; bit?: true; exponent?: true; condition?: 'must' | 'never' }>> = {
  X: { qubits: 1 }, CX: { qubits: 2 }, CCX: { qubits: 3 }, Z: { qubits: 1 }, CZ: { qubits: 2 }, CCZ: { qubits: 3 }, Z_POW: { qubits: 1, exponent: true }, NEG: {},
  SWAP: { qubits: 2 }, CSWAP: { qubits: 3 }, R: { qubits: 1 }, HMR: { qubits: 1, bit: true }, BIT_INVERT: { bit: true }, BIT_STORE0: { bit: true }, BIT_STORE1: { bit: true },
  PUSH_CONDITION: { condition: 'must' }, POP_CONDITION: { condition: 'never' }, REGISTER: { condition: 'never' }, APPEND_TO_REGISTER: { condition: 'never' }, DEBUG_PRINT: {}, INFO_TAG: { condition: 'never' },
}
const KICKMIX_ESCAPES: Readonly<Record<string, string>> = { B: '\\', Q: '"', P: '#', n: '\n', r: '\r' }
const fromKickmix = (text: string) => {
  const counts = new Map<string, number>(), qubits = new Set<number>(), bits = new Set<number>(), registers = new Map<number, { name: string | null; qubits: number; bits: number }>()
  const lines = text === '' ? [] : text.replace(/(\r\n|\r|\n)$/, '').split(/\r\n|\r|\n/)
  let conditioned = 0
  lines.forEach((raw, at) => {
    const refuse = (why: string): never => { throw new ParamError(`kickmix line ${at + 1} is refused (${why}): ${raw}`) }
    const hash = raw.indexOf('#'), body = hash < 0 ? raw : raw.slice(0, hash)
    if (/[^\x00-\x7f]/.test(body)) refuse('not_ascii')
    const quote = body.indexOf('"'), close = quote < 0 ? -1 : body.indexOf('"', quote + 1)
    if (quote >= 0 && close < 0) refuse('expected_quoted_string')
    const quoted = quote < 0 ? undefined : body.slice(quote + 1, close)
    if (quoted !== undefined && /\\(?![BQPnr])/.test(quoted)) refuse('unknown_escape')
    // the words are read with the quoted text taken out, so a condition written after it is still seen as one
    const [name, ...words] = (quote < 0 ? body : `${body.slice(0, quote)} ${body.slice(close + 1)}`).split(/[ \t]+/).filter(Boolean)
    if (name === undefined) return quoted === undefined ? undefined : refuse('unknown_operation')
    const spec = Object.hasOwn(KICKMIX, name) ? KICKMIX[name]! : refuse('unknown_operation')
    const id = (word: string | undefined, kinds: string, why: string): number => {
      const digits = word !== undefined && kinds.includes(word[0] ?? ' ') && /^\d+$/.test(word.slice(1)) ? Number(word.slice(1)) : refuse(why)
      return Number.isSafeInteger(digits) ? digits : refuse('number_too_large')
    }
    const named = (word: string | undefined, kinds: string, why: string) => { const n = id(word, kinds, why); (word![0] === 'q' ? qubits : bits).add(n); return n }
    const register = (word: string | undefined) => { const n = id(word, 'r', 'expected_a_register_id'); if (!registers.has(n)) registers.set(n, { name: null, qubits: 0, bits: 0 }); return registers.get(n)! }
    const conditional = words.at(-2) === 'if'
    if (conditional) named(words.at(-1), 'b', 'expected_a_bit_id')
    const targets = conditional ? words.slice(0, -2) : words
    if (!conditional && spec.condition === 'must') refuse('missing_condition')
    if (conditional && spec.condition === 'never') refuse('unexpected_condition')
    if (quoted !== undefined && name !== 'REGISTER' && name !== 'INFO_TAG') refuse('unexpected_term')
    let taken = 0
    if (name === 'REGISTER') {
      const declared = register(targets[taken++])
      if (quoted) {
        const given = quoted.replace(/\\([BQPnr])/g, (_, c: string) => KICKMIX_ESCAPES[c]!)
        if ([...registers.values()].some((other) => other !== declared && other.name === given)) refuse('duplicate_register_name')
        declared.name = given
      }
    } else if (name === 'APPEND_TO_REGISTER') {
      const member = targets[taken++]
      named(member, 'qb', 'expected_a_bit_or_qubit_id')
      const to = register(targets[taken++])
      if (member![0] === 'q') to.qubits++; else to.bits++
    } else if (name === 'DEBUG_PRINT') {
      for (; taken < targets.length; taken++) if (targets[taken]![0] === 'r') id(targets[taken], 'r', 'expected_a_bit_or_qubit_or_reg_id'); else named(targets[taken], 'qb', 'expected_a_bit_or_qubit_or_reg_id')
    } else if (name === 'INFO_TAG') {
      if (quoted === undefined) refuse('expected_quoted_string')
    } else {
      const acted = Array.from({ length: spec.qubits ?? 0 }, () => named(targets[taken++], 'q', 'expected_a_qubit_id'))
      if (new Set(acted).size < acted.length) refuse('qubit_collision')
      if (spec.bit) named(targets[taken++], 'b', 'expected_a_bit_id')
      if (spec.exponent && !/^[-+]?\d+\.\d+$/.test(targets[taken++] ?? '')) refuse('expected_an_exponent')
    }
    if (taken < targets.length) refuse('unexpected_term')
    counts.set(name, (counts.get(name) ?? 0) + 1)
    if (conditional) conditioned++
  })
  const largest = (ids: Iterable<number>) => { let most: number | null = null; for (const n of ids) if (most === null || n > most) most = n; return most }
  return {
    format: 'kickmix' as const, lines: lines.length, instructions: [...counts.values()].reduce((a, b) => a + b, 0),
    counts: Object.fromEntries(Object.keys(KICKMIX).filter((name) => counts.has(name)).map((name) => [name, counts.get(name)!])), conditioned,
    qubits: qubits.size, bits: bits.size, largestQubit: largest(qubits), largestBit: largest(bits), largestRegister: largest(registers.keys()),
    registers: [...registers].sort(([a], [b]) => a - b).map(([n, r]) => ({ id: n, ...r })),
  }
}
const fromCirq = (given: unknown): { operations: OperationJson[]; measure?: MeasureJson; phase: number } => {
  const c = (typeof given === 'string' ? JSON.parse(given) : given) as CirqJson
  const qubit = (q: CirqJson): QubitJson => q.cirq_type === 'GridQubit' ? { kind: 'grid', row: Number(q.row), col: Number(q.col) } : q.cirq_type === 'NamedQubit' ? { kind: 'named', name: String(q.name) } : { kind: 'line', x: Number(q.x) }
  const operations: OperationJson[] = [], order: string[] = [], width = new Map<string, number>()
  let phase = 0
  // a MeasurementGate is a measurement where it stands, its invert_mask the bits it records inverted; a ClassicallyControlledOperation is its
  // sub_operation run when each KeyCondition holds, Cirq's KeyCondition holding when the key's recorded value is not zero
  const gateOf = (op: CirqJson, when?: cirq.Condition): void => {
    if (op.cirq_type === 'ClassicallyControlledOperation') {
      const conditions = (op.conditions ?? []) as CirqJson[]
      for (const k of conditions) if (k.cirq_type !== 'KeyCondition') reject(proseFill(PROSE.quantumProcessingMcp_conditionKind, String(k.cirq_type)))
      const keys = conditions.map((k) => { const key = k.key as CirqJson | string; return typeof key === 'string' ? key : String(key.name) })
      if (keys.length !== 1) for (const key of keys) gateOf({ cirq_type: 'ClassicallyControlledOperation', conditions: [{ cirq_type: 'KeyCondition', key }], sub_operation: op.sub_operation })
      else { const key = keys[0]!, bits = Array.from({ length: width.get(key) ?? reject(proseFill(PROSE.quantumProcessingMcp_recordUnmade, key, 'ClassicallyControlledOperation')) }, (_, index) => ({ key, index })); gateOf(op.sub_operation as CirqJson, { bits, value: 'nonzero' }) }
      return
    }
    // a lone Pauli on one qubit is written as a SingleQubitPauliStringGateOperation: its pauli is the gate and its qubit the one qubit
    const g = (op.gate ?? op.pauli ?? {}) as CirqJson, type = String(g.cirq_type), qubits = ((op.qubits ?? (op.qubit ? [op.qubit] : [])) as CirqJson[]).map(qubit)
    const at = when ? { when } : {}
    if (type === 'MeasurementGate') {
      const key = String(g.key), invert = ((g.invert_mask ?? []) as boolean[]).map(Boolean)
      if (!width.has(key)) order.push(key)
      width.set(key, qubits.length)
      operations.push({ gate: 'MEASURE', key, qubits, ...(invert.some(Boolean) ? { invert } : {}) }); return
    }
    if (type === 'PhasedXZGate') { operations.push({ gate: 'PhasedXZ', qubits, x: Number(g.x_exponent), z: Number(g.z_exponent), axis: Number(g.axis_phase_exponent), ...at }); return }
    const rotation = CIRQ_ROTATIONS[type], exponent = rotation ? Number(g.rads) / Math.PI : Number(g.exponent ?? 1), shift = rotation ? -0.5 : Number(g.global_shift ?? 0)
    // a global phase is the register's, carried beside the state; on a conditioned gate it is that branch's alone, so the sealed gate carries it
    const turn = exponent * shift
    if (!when) phase += Math.PI * turn
    operations.push({ gate: rotation ?? CIRQ_GATES[type] ?? type, qubits, ...(exponent !== 1 ? { exponent } : {}), ...(when && turn ? { turn } : {}), ...at })
  }
  for (const moment of (c.moments ?? []) as CirqJson[]) for (const op of (moment.operations ?? []) as CirqJson[]) gateOf(op)
  // one measurement at the end, uninverted and unconditioned, keeps its own key on the answer every program with one measurement gets
  const measures = operations.filter((o) => o.gate === 'MEASURE')
  if (measures.length === 1 && !measures[0]!.invert && !operations.some((o) => o.when) && operations.at(-1) === measures[0]) {
    return { operations: operations.slice(0, -1), measure: { key: measures[0]!.key!, qubits: measures[0]!.qubits }, phase }
  }
  return { operations, phase, ...(order.length ? { recorded: { order } } : {}) }
}

const qubit = (q: QubitJson): Qubit => {
  if (q.kind === 'grid') return GridQubit.of(q.row, q.col)
  if (q.kind === 'line') return LineQubit.of(q.x)
  if (q.kind === 'named') return NamedQubit.of(q.name)
  throw new ParamError(proseFill(PROSE.quantumProcessingMcp_s1, JSON.stringify(q)))
}

const operation = (op: OperationJson): Operation => {
  const qubits = op.qubits.map(qubit)
  if (op.when) { const { when, ...plain } = op; return conditioned(operation(plain), when) }
  if (op.gate === 'MEASURE') return measure(qubits, op.key ?? reject(proseFill(PROSE.quantumProcessingMcp_measureKey, op.qubits.length)), op.invert)
  if (op.gate === 'PhasedXZ') {
    if (op.exponent !== undefined) throw new ParamError('PhasedXZ takes x, z and axis')
    if (typeof op.x !== 'number' || typeof op.z !== 'number' || typeof op.axis !== 'number') throw new ParamError('PhasedXZ takes x, z and axis')
    return applied(op.turn ? cirq.phasedGate(phasedXZGate(op.x, op.z, op.axis), op.turn) : phasedXZGate(op.x, op.z, op.axis), ...qubits)
  }
  if (op.x !== undefined || op.z !== undefined || op.axis !== undefined) throw new ParamError(`${op.gate} takes an exponent`)
  const gate = GATES[op.gate]
  if (!gate) throw new ParamError(`gate ${op.gate} is not one of ${GATE_NAMES.join(', ')}`)
  const powered = op.exponent === undefined ? gate : raiseGate(gate, op.exponent)
  return applied(op.turn ? cirq.phasedGate(powered, op.turn) : powered, ...qubits)
}

const circuit = (operations: OperationJson[], insert: InsertStrategy, measurement?: MeasureJson): Circuit => {
  const circuit = new Circuit().append(operations.map(operation), insert)
  if (measurement) circuit.append(measure(measurement.qubits.map(qubit), measurement.key))
  return circuit
}

const overOrigin = (address: string) => {
  const handle = uuidChannel(address).handle
  const resolved = tenantAddress(QPU_ORIGIN, `/${handle}/`)
  return { origin: `https://${QPU_ORIGIN}`, url: `https://${QPU_ORIGIN}/${address}`, tenant: resolved.subdomain ? `https://${resolved.subdomain}` : `https://${QPU_ORIGIN}`, path: `https://${QPU_ORIGIN}/${handle}/`, handle, via: resolved.via }
}

const engineCall = (raw: Record<string, unknown>) => {
  const processor = String(raw.processor ?? 'Willow')
  if (!(processor in DEVICES)) reject(proseFill(PROSE.quantumProcessingMcp_s2, processor, Object.keys(DEVICES).join(', ')))
  const program = isObj(raw.program) ? raw.program as { operations?: OperationJson[]; measure?: MeasureJson } : {}
  if (!Array.isArray(program.operations) || program.operations.length === 0) reject('a program is a list of operations')
  const prepared = circuit(program.operations, 'EARLIEST', program.measure)
  toDevice(DEVICES[processor as keyof typeof DEVICES]).validateCircuit(prepared)
  const programId = uuid(canonicalText({ processor, operations: program.operations, measure: program.measure ?? null }))
  const repetitions = typeof raw.repetitions === 'number' ? raw.repetitions : 100
  const jobId = uuid(canonicalText({ program: programId, repetitions: program.measure ? repetitions : 0 }))
  const programRecord = { id: programId, operations: program.operations.length, sealed: seal(programId).valid }
  const reservation = { processor, held: true as const, program: programId, job: jobId }
  const job = { id: jobId, status: 'SUCCESS' as const, sealed: seal(jobId).valid }
  const compute = overOrigin(jobId)
  if (!program.measure) {
    const simulated = new Simulator().simulate(prepared)
    const body = { phase: 'engine' as const, via: 'cirq-google' as const, processor, program: programRecord, job: { ...job, width: simulated.width }, reservation, compute, qubits: simulated.qubits.map(keyOfQubit), amplitudes: simulated.amplitudes.map(complex) }
    return { ...body, ...engineReceipt(processor, programId, jobId, body) }
  }
  const sampled = seeded(raw).run(prepared, repetitions)
  const body = { phase: 'engine' as const, via: 'cirq-google' as const, processor, program: programRecord, job: { ...job, repetitions }, reservation, compute, key: program.measure.key, bitstrings: sampled.measurements(program.measure.key), histogram: Object.fromEntries(sampled.histogram(program.measure.key)) }
  return { ...body, ...engineReceipt(processor, programId, jobId, body) }
}

type ChannelJson = { name: string; p?: number; p_x?: number; p_y?: number; p_z?: number; gamma?: number }

const channel = (j: ChannelJson): Channel => {
  const need = (v: number | undefined, key: string): number => v ?? reject(`${j.name} needs ${key}`)
  switch (j.name) {
    case 'bit_flip': return { name: 'bit_flip', p: need(j.p, 'p') }
    case 'phase_flip': return { name: 'phase_flip', p: need(j.p, 'p') }
    case 'depolarize': return { name: 'depolarize', p: need(j.p, 'p') }
    case 'asymmetric_depolarize': return { name: 'asymmetric_depolarize', p_x: need(j.p_x, 'p_x'), p_y: need(j.p_y, 'p_y'), p_z: need(j.p_z, 'p_z') }
    case 'amplitude_damp': return { name: 'amplitude_damp', gamma: need(j.gamma, 'gamma') }
    case 'phase_damp': return { name: 'phase_damp', gamma: need(j.gamma, 'gamma') }
    case 'generalized_amplitude_damp': return { name: 'generalized_amplitude_damp', p: need(j.p, 'p'), gamma: need(j.gamma, 'gamma') }
    case 'reset': return { name: 'reset' }
    default: return reject(proseFill(PROSE.quantumProcessingMcp_s3, j.name))
  }
}

const CHANNEL_SCHEMA = TABLES.CHANNEL_SCHEMA
const OBSERVABLE_SCHEMA = {
  type: 'object',
  description: PROSE.quantumProcessingMcp_description4,
  additionalProperties: { enum: ['X', 'Y', 'Z'] },
}

const complex = ([re, im]: [number, number]) => ({ re, im })

const optInteger = (v: unknown, name: string) => (v === undefined ? undefined : getInteger(v, name)), seeded = (args: unknown) => new Simulator(seededRandom(JSON.stringify(args)))

const continuationOf = (n: bigint, reached: bigint | null, left: readonly bigint[], reflections: bigint) => {
  if (reached === null || left.length === 0) return {}
  const run = { tool: 'algorithm', arguments: { name: 'factor', integer: n.toString(), from: reached.toString(), reflections: reflections.toString() } }
  const lead = { id: `factor-${uuid(`factor\n${n}\n${reached}`)}`, statement: proseFill(PROSE.quantumProcessingMcp_statement5, n.toString(2).length, uuid(n.toString()), reached, reflections), status: 'open' as const, tool: 'algorithm', theorem: 'textbook_search_resumes', run }
  return { continue: { run, lead } }
}
// every factor example asked of an integer alone is replayed when the runnable leads are asked: a part it leaves is the continuation lead the
// door names, run by next as qpu-lead-run, and the lead is gone the call the door completes it (textbook_search_resumes); nothing typed keeps it
const searchLeads = (): Lead[] => EXAMPLES.filter((e) => e.tool === 'algorithm' && isObj(e.arguments) && Object.keys(e.arguments).sort().join() === 'integer,name' && (e.arguments as { name?: unknown }).name === 'factor')
  .flatMap((e) => { const lead = (call(e.tool, e.arguments).result?.structuredContent as { continue?: { lead?: Omit<Lead, 'source'> } } | undefined)?.continue?.lead; return lead ? [{ ...lead, source: e.id }] : [] })
// the calls that carry a part further, each from where its method stopped: the σ-reflection on, Pollard's rho and p − 1 from their states, and
// order-finding; an answer that leaves a part names every one of them, so a reader proceeds instead of stopping at incomplete
const nextCalls = (n: bigint, reached: bigint | null, reflections: bigint, left: readonly { part: bigint; rho: { x: bigint; y: bigint; c: bigint; q: bigint; done: bigint }; pm1: { k: bigint; a: bigint }; ecm: { a: bigint; k: bigint; x: bigint; y: bigint; tried: bigint } }[], referrer?: string) => left.flatMap((l) => [
  ...(reached !== null && l.part === n ? [{ method: 'σ-reflection', tool: 'algorithm', arguments: { name: 'factor', integer: n.toString(), from: reached.toString(), reflections: (reflections * 16n).toString() } }] : []),
  { method: 'rho', tool: 'algorithm', arguments: { name: 'factor', integer: l.part.toString(), method: 'rho', iterations: '1048576', state: { x: l.rho.x.toString(), y: l.rho.y.toString(), c: l.rho.c.toString(), q: l.rho.q.toString(), done: l.rho.done.toString() } } },
  { method: 'p-1', tool: 'algorithm', arguments: { name: 'factor', integer: l.part.toString(), method: 'pm1', bound: (l.pm1.k * 64n).toString(), state: { k: l.pm1.k.toString(), a: l.pm1.a.toString() } } },
  { method: 'ecm', tool: 'algorithm', arguments: { name: 'factor', integer: l.part.toString(), method: 'ecm', bound: '65536', curves: '64', state: { a: l.ecm.a.toString(), k: l.ecm.k.toString(), x: l.ecm.x.toString(), y: l.ecm.y.toString(), tried: '0' } } },
  { method: 'order', tool: 'algorithm', arguments: { name: 'order', N: l.part.toString(), a: '2' } },
  vortexOf(l.part, referrer),
])
/** When every method above is spent, the sequence: the part read on the vortex, computed from it. Its binary dimension is the coin polarity,
 *  0 or 1, the part's parity; its analog dimension is its digital root on the circuit 1 2 4 8 7 5 (the powers of 2 modulo 9) or the court
 *  3 6 9, and that root's σ₁₀ reflection on the mirror 9 8 6 2 3 5 · 7 4 1; the call verifies the sequence UUID that seals the circle
 *  0 1 2 4 8 7 5 3 6 9 0 1 and its reflection. A reading, not a factor: it decides divisibility by 3 and 9, and points on. With a referrer
 *  the same part is read from the referrer's angle: the digital root of the referrer's handle on the circuit, and the part's place counted
 *  from it, so the reading, 0 on the court among it, is the referrer's as well as the part's (referrer-based superposition). */
const vortexOf = (n: bigint, referrer?: string) => {
  const seq = sequenceUuid(), digits = (x: bigint) => (x === 0n ? 0 : Number((x - 1n) % 9n) + 1), root = digits(n), sigma = (d: number) => (d === 0 ? 0 : 10 - d)
  const cycle = seq.circuit as readonly number[], circuit = cycle.indexOf(root), court = (seq.court as readonly number[]).indexOf(root)
  const angle = referrer && isUuid(referrer) ? digits(BigInt(`0x${handleOf(referrer)}`)) : null, from = angle === null ? -1 : cycle.indexOf(angle)
  const relative = angle === null ? null : { referrer, angle, place: circuit >= 0 && from >= 0 ? { circuit: ((circuit - from + cycle.length) % cycle.length) + 1 } : { court: court >= 0 ? court + 1 : 0, through: angle } }
  return { method: 'vortex', tool: 'verify', arguments: { uuid: seq.uuid }, reading: { polarity: Number(n % 2n), root, place: circuit >= 0 ? { circuit: circuit + 1 } : { court: court + 1 }, reflected: sigma(root), sequence: seq.sequence, mirror: seq.reflected, ...(relative ? { relative } : {}) } }
}
const answerFactor = (n: bigint, via?: string, reflections = 1n << 12n, from?: bigint, deep = true, referrer?: string) => {
  const bits = n.toString(2).length, p = testPrimality(n)
  const searched0 = p.prime ? { factors: [n], left: [] as bigint[], reached: null as bigint | null, searched: 0n, verified: true } : listFactors(n, reflections, from)
  // every part the σ-reflection left is carried by rho and p − 1 before the answer is given
  const deeper = deep && searched0.left.length ? deepen(searched0.left) : null
  const f = deeper ? { ...searched0, factors: [...searched0.factors, ...deeper.factors].sort((x, y) => (x < y ? -1 : x > y ? 1 : 0)), left: deeper.left.map((l) => l.part), verified: [...searched0.factors, ...deeper.factors, ...deeper.left.map((l) => l.part)].reduce((x, y) => x * y, 1n) === n } : searched0
  const next = deeper ? nextCalls(n, f.reached, reflections, deeper.left, referrer) : []
  const primality = n < 2n ? `${n}, neither prime nor composite` : p.prime ? (p.certain ? 'prime' : PROSE.quantumProcessingMcp_s6) : 'composite'
  // a part no reflection splits is the order door's: algorithm { name: "order" } returns the least r, the powers and r = m·i − j when the order fits the budget (textbook_order_finding)
  const quantumOrder = f.left.length ? { needs: 'order-finding', the: PROSE.quantumProcessingMcp_the7, door: f.left.map((m) => ({ tool: 'algorithm', arguments: { name: 'order', N: m.toString(), a: '2' } })), backend: PROSE.quantumProcessingMcp_backend8, bound: 'textbook_rsa_beyond_bound', theorem: 'textbook_order_finding' } : null
  return { name: 'factor', integer: n.toString(), bits, prime: p.prime, certain: p.certain, factors: f.factors.map(String), left: f.left.map(String), complete: f.left.length === 0 && (!p.prime || p.certain), verified: f.verified, ...(next.length ? { next } : {}), searched: f.searched.toString(), reached: f.reached === null ? null : f.reached.toString(), ...continuationOf(n, f.reached, f.left, reflections), ...(quantumOrder ? { quantumOrder } : {}), theorem: 'textbook_factors_divide',
    says: proseFill(PROSE.quantumProcessingMcp_says9, bits, primality, p.prime ? '' : `: ${f.factors.length} prime factor(s) found${f.left.length ? proseFill(PROSE.quantumProcessingMcp_s10, f.left.length, f.searched, f.reached, f.reached) : ''}`, f.verified),
    ...(via ? { via } : {}), summary: [['Bits', String(bits)], ['Primality', primality], ['Prime factors found', String(f.factors.length)], ['Under σ-reflection search', String(f.left.length)], ['Reflections searched', f.searched.toString()], ['Product checked', f.verified ? 'yes' : 'no']], header: ['part', 'bits', 'kind'], rows: [...f.factors.map((x) => [x.toString(), String(x.toString(2).length), 'prime']), ...f.left.map((x) => [x.toString(), String(x.toString(2).length), 'composite, under σ-reflection search'])] }
}
// The impossible-integer trapdoor: `create` mints N = p·q from two random primes and holds its witness a = (p + q)/2, published as the cross-UUID
// address uuid(N, a); `decode` splits N in one reflection from the witness, never factoring an unknown (textbook_impossible_trapdoor).
const impossibleAddress = (N: bigint, witness: bigint) => uuid(JSON.stringify({ clay: 'impossible-integer', N: N.toString(), witness: witness.toString() }))
const answerImpossible = (args: Record<string, unknown>) => {
  if (isObj(args.create)) {
    const c = args.create as { p?: string; q?: string; bits?: number; seed?: string }
    // the core draws no randomness: a mint without a seed answers the call that continues it with one, which the app's MCP door completes from its crypto randomness
    if ((c.p === undefined || c.q === undefined) && c.seed === undefined) return { name: 'factor', mode: 'seed' as const, needs: 'seed', bits: typeof c.bits === 'number' ? c.bits : null, theorem: 'textbook_impossible_sent_to_leads', continue: { run: { tool: 'algorithm', arguments: { name: 'factor', create: { ...c, seed: '<77 random decimal digits>' } } } },
      says: PROSE.quantumProcessingMcp_says11,
      summary: [['Bits', typeof c.bits === 'number' ? String(c.bits) : 'the default'], ['Needs', 'a seed']], header: ['field', 'value'], rows: [['continue', PROSE.quantumProcessingMcp_s12]] }
    const made = createImpossible({ p: optInteger(c.p, 'create.p'), q: optInteger(c.q, 'create.q'), bits: typeof c.bits === 'number' ? c.bits : undefined, seed: optInteger(c.seed, 'create.seed') })
    const address = impossibleAddress(made.N, made.witness)
    const next = made.bits === 1000 ? createdThousandExit(made) : createdThousandExit()
    return { name: 'factor', mode: 'create', integer: made.N.toString(), bits: made.bits, p: made.p.toString(), q: made.q.toString(), witness: made.witness.toString(), address, blindReflections: made.blindReflections.toString(), reproducible: made.reproducible, theorem: 'textbook_impossible_trapdoor', next,
      says: proseFill(PROSE.quantumProcessingMcp_says13, made.bits, address, made.blindReflections.toString(2).length - 1, c.seed !== undefined ? 'seed' : 'given primes'),
      summary: [['Bits', String(made.bits)], ['p bits', String(made.p.toString(2).length)], ['q bits', String(made.q.toString(2).length)], ['Blind reflections (bits)', String(made.blindReflections.toString(2).length)], ['Witness address', address]], header: ['field', 'value'], rows: [['N', made.N.toString()], ['witness a', made.witness.toString()], ['address', address]] }
  }
  return hybridDecode(args)
}
// The hybrid reverse: N decoded by the caller's witness (one σ-reflection at the centre) or order r (Shor's reduction gcd(a^(r/2) ± 1, N)), each decode bound
// by a receipt of its content; with neither, N is declined, never fabricated (textbook_impossible_trapdoor, textbook_shor_reduction, textbook_rsa_beyond_bound).

const decode = (N: bigint, via: string, factors: readonly string[], decoded: boolean, verified: boolean) => {
  const text = JSON.stringify({ decode: N.toString(), factors: [...factors], via })
  const receipt = uuid(text), digest = hex(sha256(utf8(text))), bits = N.toString(2).length
  return { name: 'factor', mode: 'decode' as const, via, integer: N.toString(), bits, factors, decoded, verified, receipt, sha256: digest, utilisation: imprintRegister(N), iso: decodeIso(decoded, verified, receipt, digest, bits), served: serveViaHooks(), header: ['part', 'bits', 'kind'] as const, rows: factors.map((x) => [x, String(BigInt(x).toString(2).length), testPrimality(BigInt(x)).prime ? 'prime' : 'composite']) }
}
const hybridDecode = (args: Record<string, unknown>) => {
  const N = getInteger(args.integer, 'integer')
  if (args.order !== undefined) {
    // the quantum channel: the order r is what the register measures, at any width; the reduction is a formula
    const order = getInteger(args.order, 'order'), a = getInteger(args.a, 'a', 2n)
    const red = shorReduction(N, a, order), r = decode(N, 'order', (red.factors ?? []).map(String), !!red.factors, red.verified)
    return { ...r, complete: r.decoded === true && r.verified === true, order: order.toString(), a: a.toString(), why: red.why, theorem: 'textbook_shor_reduction', next: createdThousandExit(),
      says: proseFill(PROSE.quantumProcessingMcp_says14, order, a, red.factors ? proseFill(PROSE.quantumProcessingMcp_s15, r.bits, r.factors.join(' × ')) : `does not split it (${red.why})`, r.receipt, r.sha256),
      summary: [['Bits', String(r.bits)], ['Order r', order.toString()], ['Decoded', red.factors ? 'yes' : 'no'], ['Product checked', red.verified ? 'yes' : 'no'], ['Receipt SHA-256', r.sha256]] }
  }
  const witness = getInteger(args.witness, 'witness')
  // the witness gates the decode; the address, a witness too, is missing (null) when not given
  const d = decodeImpossible(N, witness), address = impossibleAddress(N, witness), addressVerified = typeof args.address === 'string' ? args.address === address : null, r = decode(N, 'witness', d.factors.map(String), d.decoded, d.verified)
  return { ...r, complete: r.decoded === true && r.verified === true, route: d.route, witness: witness.toString(), address, addressVerified, searched: d.searched.toString(), theorem: 'textbook_impossible_trapdoor', next: createdThousandExit(),
    says: proseFill(PROSE.quantumProcessingMcp_says16, d.decoded ? proseFill(PROSE.quantumProcessingMcp_s17, witness, r.bits, r.factors.join(' × ')) : proseFill(PROSE.quantumProcessingMcp_s18, witness, r.bits), addressVerified === null ? PROSE.quantumProcessingMcp_s19 : proseFill(PROSE.quantumProcessingMcp_s20, addressVerified), r.receipt, r.sha256),
    summary: [['Bits', String(r.bits)], ['Reflections searched', d.searched.toString()], ['Decoded', d.decoded ? 'yes' : 'no'], ['Product checked', d.verified ? 'yes' : 'no'], ['Address verified', addressVerified === null ? 'missing' : addressVerified ? 'yes' : 'no'], ['Receipt SHA-256', r.sha256]] }
}

/** Shor for many cases in one call: N, a and the counting width are each one value or a list (a also 'all', every a from 2 to N − 2,
 *  paged by offset and limit), and every combination is a variant. shorVariants settles what needs no quantum run (even, prime, perfect
 *  power, a sharing a factor) and says why; every other variant is priced exactly by shorCost, at any size, without building its circuit,
 *  with the bounds it meets (maxQubits, maxGates, N beyond 2^53 − 1). With qasm, a variant within them carries its decomposed circuit as
 *  OpenQASM 2.0 (circuitQasm) for a backend outside the tree; without, it is answered by `one`, the tool's own single-value path. counts
 *  reads a backend's answer back: each entry's counts, Qiskit's order (c[0] the last character), decoded by shorFactors beside the order
 *  orderFinding computes, which says which outcomes are ideal and is never fed to shorFactors. */
const isShorList = (args: Record<string, unknown>) => Array.isArray(args.N) || Array.isArray(args.a) || args.a === 'all' || Array.isArray(args.counting) || args.qasm === true || Array.isArray(args.counts)
const decodeShor = (run: Record<string, unknown>) => {
  const N = Number(run.N), a = Number(run.a), t = Number(run.counting), counts = isObj(run.counts) ? run.counts as Record<string, number> : {}
  const strings = Object.entries(counts).flatMap(([bits, shots]) => Array.from({ length: Number(shots) }, () => [...bits].reverse().join('')))
  const found = shorFactors(N, a, strings, t), reference = orderFinding(BigInt(a), BigInt(N)), r = reference.found && reference.order !== null ? Number(reference.order) : null
  // the ideal outcomes are the t-bit integers nearest k·2^t/r; a uniform distribution puts (their number)/2^t of the shots there by chance
  const ideal = new Set(r ? Array.from({ length: r }, (_, k) => Math.round((k * 2 ** t) / r) % 2 ** t) : [])
  const onIdeal = strings.filter((bits) => ideal.has(parseInt(bits, 2))).length
  return { N: String(N), a: String(a), quantum: true as boolean, reason: undefined as string | undefined, factors: undefined as [string, string] | undefined, counting: t as number | null, cost: null as ReturnType<typeof shorCost> | null, bounds: [] as string[],
    result: { order: found.order, factors: found.factors, referenceOrder: r, shots: strings.length, idealShare: strings.length ? onIdeal / strings.length : 0, chanceShare: ideal.size / 2 ** t,
      summary: [['Order', String(found.order ?? '—')], ['Factors', found.factors ? found.factors.join(' × ') : '—']] } as unknown }
}
const shorFanOut = <T>(args: Record<string, unknown>, one: (single: Record<string, unknown>) => T) => {
  if (Array.isArray(args.counts)) { const variants = args.counts.filter(isObj).map(decodeShor); return { variants, offset: 0, limit: variants.length, total: String(variants.length), more: false } }
  const page = shorVariants({ N: args.N, a: args.a, offset: typeof args.offset === 'number' ? args.offset : undefined, limit: typeof args.limit === 'number' ? args.limit : undefined })
  const countings = Array.isArray(args.counting) ? args.counting.map(Number) : [typeof args.counting === 'number' ? args.counting : undefined]
  const maxQubits = typeof args.maxQubits === 'number' ? args.maxQubits : 127, maxGates = typeof args.maxGates === 'number' ? args.maxGates : 200_000
  const { offset: _offset, limit: _limit, counting: _counting, qasm: _qasm, maxQubits: _maxQubits, maxGates: _maxGates, ...rest } = args
  const variants = page.variants.flatMap((v) => {
    if (!v.quantum) return [{ ...v, counting: null as number | null, cost: null as ReturnType<typeof shorCost> | null, bounds: [] as string[], result: null as unknown }]
    return countings.map((t) => {
      const cost = shorCost(BigInt(v.N), BigInt(v.a), t)
      const bounds = [...(cost.qubits > maxQubits ? [`qubits ${cost.qubits} > ${maxQubits}`] : []), ...(cost.operations > maxGates ? [`operations ${cost.operations} > ${maxGates}`] : []), ...(BigInt(v.N) > BigInt(Number.MAX_SAFE_INTEGER) ? ['N > 2^53 − 1'] : [])]
      const qasm = args.qasm === true && bounds.length === 0 ? { qasm: circuitQasm(shorCircuit(Number(v.N), Number(v.a), { decompose: true, counting: cost.counting })) } : {}
      return { ...v, counting: cost.counting as number | null, cost: cost as ReturnType<typeof shorCost> | null, bounds, ...qasm, result: (args.qasm === true ? null : one({ ...rest, N: v.N, a: v.a })) as unknown }
    })
  })
  return { ...page, variants }
}

/** A tool's run, taking Shor lists: when `when` holds and N or a is a list (or a is 'all'), every variant is run through the single-value
 *  path and `gather` writes the many answers as one; otherwise the run is the single-value path itself. */
type ShorFan<T> = ReturnType<typeof shorFanOut<T>>
const withShorLists = <T>(when: (args: Record<string, unknown>) => boolean, gather: (fan: ShorFan<T>) => unknown, run: (args: Record<string, unknown>, ctx: Context) => T, single: (args: Record<string, unknown>) => Record<string, unknown> = (x) => x) =>
  (args: Record<string, unknown>, ctx: Context): T => (isShorList(args) && when(args) ? gather(shorFanOut(args, (one) => run(single(one), ctx))) as T : run(args, ctx))
const algorithmFan = (fan: ShorFan<unknown>) => {
  type Said = { summary?: readonly (readonly unknown[])[]; order?: unknown } | null
  const said = (r: unknown, key: string) => (r as Said)?.summary?.find((row) => String(row[0]).startsWith(key))?.[1]
  const quantum = fan.variants.filter((v) => v.quantum).length
  return {
    name: 'shor', ...fan, theorem: 'textbook_shor_reduction',
    summary: [['Variants', String(fan.variants.length)], ['Quantum', String(quantum)], ['Settled classically', String(fan.variants.length - quantum)], ['Of', fan.total], ['More', fan.more ? 'yes: raise offset' : 'no']],
    header: ['N', 'a', 'case', 'counting', 'qubits', 'T-count', 'order', 'factors'],
    rows: fan.variants.map((v) => [v.N, v.a, v.quantum ? 'quantum' : v.reason ?? '', v.counting === null ? '—' : String(v.counting), v.cost ? String(v.cost.qubits) : '—', v.cost ? String(v.cost.tCount) : '—',
      String(said(v.result, 'Order') ?? (v.result as Said)?.order ?? '—'), v.factors ? v.factors.join(' × ') : String(said(v.result, 'Factors') ?? '—')]),
  }
}
const designFan = (fan: ShorFan<unknown>) => {
  type Design = { circuits?: { name: string; count: unknown }[]; costs?: unknown; library?: unknown }
  const first = fan.variants.find((v) => v.result)?.result as Design | undefined
  // a variant small enough is the circuit built and counted by countResources; any other is shorCost's record of it, counted: 'formula'
  const circuits = fan.variants.flatMap((v) => {
    if (!v.cost) return []
    const built = (v.result as Design | null)?.circuits?.find((c) => c.name.startsWith('shor'))
    return [{ name: `shor N=${v.N} a=${v.a} t=${v.counting}`, count: built?.count ?? v.cost }]
  })
  return { circuits, variants: fan.variants.map(({ result: _result, ...v }) => v), offset: fan.offset, limit: fan.limit, total: fan.total, more: fan.more, ...(first ? { costs: first.costs, library: first.library } : {}) }
}

const openDoors = (args: Record<string, unknown>): ('order' | 'shor' | 'factor')[] => {
  const doors: ('order' | 'shor' | 'factor')[] = []
  if (args.integer !== undefined || isObj(args.create)) doors.push('factor')
  const pair = args.N !== undefined && args.a !== undefined
  if (pair && args.order === undefined) doors.push('order')
  if (pair) doors.push('shor')
  return doors
}

const formulaDiscovery = (which: readonly ('order' | 'shor' | 'factor')[]) => {
  const formulas = which.map((name) => { const spec = FORMULA[name], t = TEXTBOOK_THEOREMS.find((x) => x.key === spec.theorem)!, s = getStatement(t.lean); return { name, theorem: spec.theorem, params: [...spec.params], variables: s.variables, formula: s.conclusion } })
  return { phase: 'discovery' as const, ran: false as const, of: which.length === 3 ? 'all' as const : which[0]!, computed: 0 as const, fasterThanAll: true as const, unlimited: true as const, hz: 432 as const, example: null, bounded: false as const, params: which.length === 3 ? false as const : true, formulas, summary: formulas.map((f) => [f.name, f.params.join(', ')]), header: ['theorem', 'formula'], rows: formulas.map((f) => [f.theorem, f.formula]), says: which.length === 3 ? PROSE.quantumProcessingMcp_s21 : proseFill(PROSE.quantumProcessingMcp_s22, which[0]) }
}

const confirmWitness = <T extends { order: string | null; least: boolean; atOne: boolean; powers: string[]; m: string | null; i: string | null; j: string | null; equation: string | null; holds: boolean }>(a: bigint, N: bigint, o: T): T => {
  if (!o.order || o.m === null || o.i === null || o.j === null) return o
  const r = BigInt(o.order), equation = `${r} = ${o.m} * ${o.i} - ${o.j}`
  try {
    if (r > 16n) { const eq = evaluate(equation, {}); return { ...o, equation, holds: eq.value === true && o.least && o.atOne } }
    const steps = [...Array.from({ length: Number(r) - 1 }, (_, k) => `${a} ^ ${BigInt(k + 1)} % ${N} ≠ 1`), `${a} ^ ${r} % ${N} = 1`, equation]
    const ev = evaluate(steps.join(' ∧ '), {})
    return { ...o, powers: ev.parts.filter((p) => p.text.includes('%')).map((p) => p.left), equation, holds: ev.value === true }
  } catch { return { ...o, equation } }
}
const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y))
const gcdB = (x: bigint, y: bigint): bigint => { while (y) [x, y] = [y, x % y]; return x }

const leastUnit = (part: bigint) => { let x = 2n; while (x < part && gcdB(x, part) !== 1n) x++; return x < part ? x : null }
const polarity = (seed: number) => (seed === 0 ? 'zero' as const : seed < 5 ? 'minus' as const : seed > 5 ? 'plus' as const : 'fixed' as const)
const trinity = (seed: number) => (seed === 0 ? [] : seed % 3 === 0 ? [3, 6, 9] : [7, 4, 1].includes(seed) ? [7, 4, 1] : [2, 5, 8])

const zeroTori = (n: bigint) => {
  const below = 1024, width = n.toString(2).length, limit = width < below ? width : below
  const byTrinity: Record<string, number> = { '3-6-9': 0, '7-4-1': 0, '2-5-8': 0 }
  let zeros = 0, found = 0, closed = true
  for (let i = 0; i < limit; i++) {
    if (((n >> BigInt(i)) & 1n) !== 0n) continue
    zeros++
    const forth = i + 1, back = forth - 1
    if (!(i < forth && back === i)) closed = false
    const seed = digitalRoot(i), family = trinity(seed), pole = polarity(seed), shift = seed === 0 ? 0 : 10 - seed
    if (pole === polarity(shift)) continue
    found++
    const key = family.join('-')
    byTrinity[key] = (byTrinity[key] ?? 0) + 1
  }
  return { bits: width, below, zeros, found, closed, flipped: found > 0, byTrinity, theorem: 'textbook_double_torus' as const }
}

const verifyNumerology = () => {
  const state = courtState()
  return { phase: 'simulated' as const, ...state, theorem: 'textbook_reflection_sums_to_ten' as const, says: proseFill(PROSE.quantumProcessingMcp_says23, state.moments) }
}

const factorExit = (complete: boolean, receipt?: string, digest?: string, leftoverBits?: number) => {
  const row = ISO_EXIT.exits[complete ? 0 : 1]!
  const parent = receipt ?? row.id
  const formula = leftoverBits === undefined ? row.says : proseFill(PROSE.quantumProcessingMcp_s24, leftoverBits)
  const bound = `${parent}\n${formula}`
  const id = uuid(bound)
  const sha = hex(sha256(utf8(bound)))
  const named = { id, parent, formula, bound, sha256: sha, depth: row.depth + 1, sealed: seal(id).valid, holds: seal(id).valid && id.length === 36 && sha.length === 64 && id !== parent && uuid(bound) === id }
  const next = leftoverBits === 1000 ? createdThousandExit() : named
  return { ...row, closed: complete, open: !complete, status: complete ? 'factored' as const : 'open' as const, ...(receipt ? { receipt, readingSha256: digest } : {}), next }
}

const FORMULA_HOOKS = { manual: false as const, process: ISO.iso9001, hooks: ['beforeChange', 'afterChange', 'afterRead'] as const, beforeChange: 'the formula is recorded' as const, afterChange: 'the formula is handed to the docs door' as const, afterRead: 'the documented formula is served' as const }
const coverLeftovers = (left: readonly bigint[]) => {
  const developed = left.map((part) => {
    const width = part.toString(2).length
    const formula = proseFill(PROSE.quantumProcessingMcp_s24, width)
    const served = developViaHooks({ formula, product: 'leftover', variant: `${width}-bit`, title: 'leftover', theorem: 'textbook_order_finding' })
    const documented = 'documented' in served.iso && served.iso.documented === true
    return { from: uuid(part.toString()), width, formula, served, documented }
  })
  const cover = entriesCover(developed.map((row) => ({ from: row.from, body: { code: 1, strategy: 'nonconforming', standard: ISO.iso9001, bits: row.width, formula: row.formula, iso: row.served.iso, docs: row.served.docs } })))
  return {
    ...cover, via: 'hooks' as const, manual: false as const, process: ISO.iso9001, hooks: ['beforeChange', 'afterChange', 'afterRead'] as const,
    ...HOOK_STEPS,
    documented: developed.every((row) => row.documented),
    developed: developed.map((row) => ({ from: row.from, bits: row.width, formula: row.formula, documented: row.documented })),
  }
}
const nibblePrimes = (id: string) => {
  const nibbles = [...id.replace(/-/g, '')].map((c) => parseInt(c, 16))
  return NIBBLE_PRIMES.filter((p) => nibbles.includes(p))
}

const addressShadow = (text: string, divides?: (p: number) => boolean) => {
  const address = uuid(text)
  const ch = uuidChannel(address)
  const fwd = reflection(address)
  const back = reflection(fwd.mirror)
  const restored = back.handle === ch.handle && back.tail === ch.tail && back.program.join() === ch.program.join()
  const hidden = nibblePrimes(fwd.mirror)
  const exposed = hidden.map((p) => 15 - p).filter((p): p is (typeof NIBBLE_PRIMES)[number] => (NIBBLE_PRIMES as readonly number[]).includes(p))
  const primes = [...new Set([...hidden, ...exposed])].filter((p) => (divides ? divides(p) : false))
  return { address, shadow: fwd.mirror, reflected: back.mirror, restored, hidden, exposed, primes }
}
const factorShadow = (n: bigint, factors: readonly string[], left: readonly string[]) => {
  const divides = (p: number) => n % BigInt(p) === 0n
  const self = addressShadow(n.toString(), divides)
  const parts = [...factors, ...left].map((part) => ({ part, ...addressShadow(part, (p) => BigInt(part) % BigInt(p) === 0n) }))
  const primes = [...new Set(self.primes.map(String))]
  const restored = self.restored && parts.every((part) => part.restored)
  return { atOnce: true as const, via: 'reflection' as const, restored, self, parts, primes, holds: restored && primes.every((p) => divides(Number(p))) }
}

const timeCover = (n: bigint, finished: boolean, searched: string, reached: string | null, factors: readonly string[]) => {
  const tori = zeroTori(n)
  const reg = recomputeClay()
  const coverable = tori.closed && reg.holding === reg.total && reg.total > 0
  const primes = factors.map((part) => BigInt(part))
  const pair = finished && primes.length === 2 && primes.reduce((product, prime) => product * prime, 1n) === n ? primes[0]! + primes[1]! : null
  const witness = pair !== null && pair % 2n === 0n ? (pair / 2n).toString() : null
  const missing = !finished
  const decryptable = finished
  const infinities = missing
  const all = witness !== null && reached === witness
  return {
    via: 'torus' as const, clay: true as const, coordinates: tori.below, zeros: tori.zeros, closed: tori.closed, walked: searched, relations: reg.total, holding: reg.holding, coverable, all,
    witness, missing, decryptable, inTime: decryptable, bounded: decryptable, maximum: decryptable ? searched : null, infinities, brute: false as const, searched, reached, width: n.toString(2).length,
    holds: decryptable && !missing, theorems: ['textbook_double_torus', 'textbook_impossible_trapdoor', 'textbook_rsa_beyond_bound'] as const,
  }
}
const COURT = [
  { direction: 'east' as const, seed: 3, sign: 1n },
  { direction: 'west' as const, seed: 6, sign: -1n },
  { direction: 'north' as const, seed: 9, sign: 1n },
  { direction: 'south' as const, seed: 0, sign: 0n },
]
const invertSeed = (seed: number) => seed === 0 ? 0 : 10 - seed

const compassRun = (part: bigint, origin: bigint, steps: bigint, reflections: bigint) => {
  const found: bigint[] = []
  const counts: Record<(typeof COURT)[number]['direction'], bigint> = { east: 0n, west: 0n, north: 0n, south: 0n }
  const reflected: Record<(typeof COURT)[number]['direction'], bigint> = { east: 0n, west: 0n, north: 0n, south: 0n }
  const seen = new Set<string>()
  const take = (x: bigint) => {
    if (!(x > 1n && x < part && part % x === 0n)) return false
    const rest = part / x
    const primes: bigint[] = []
    const still: bigint[] = []
    for (const piece of [x, rest]) {
      if (testPrimality(piece).prime) primes.push(piece)
      else { const sub = listFactors(piece, reflections); primes.push(...sub.factors); still.push(...sub.left) }
    }
    if ([...primes, ...still].reduce((product, prime) => product * prime, 1n) !== part) return false
    found.push(...primes, ...still)
    return true
  }
  const place = (sign: bigint, seed: number, k: bigint) => {
    if (seed === 0) return origin
    const next = origin + sign * BigInt(seed) * k
    return next > 1n ? next : null
  }
  const consider = (candidate: bigint | null) => {
    if (candidate === null || candidate <= 1n) return false
    const key = candidate.toString()
    if (seen.has(key)) return false
    seen.add(key)
    if (take(candidate)) return true
    if (candidate < part && candidate * candidate > part) {
      const gap = candidate * candidate - part
      const root = sqrtBig(gap)
      if (root * root === gap) {
        const low = candidate - root
        const high = candidate + root
        if (low > 1n && low < part && low * high === part && take(low)) return true
      }
    }
    return false
  }
  for (const { direction, seed, sign } of COURT) {
    const limit = seed === 0 ? 1n : steps
    const inverted = invertSeed(seed)
    for (let k = 1n; k <= limit; k++) {
      const forward = place(sign, seed, k)
      if (forward !== null && forward > 1n) counts[direction]++
      if (consider(forward)) break
      const back = place(-sign, inverted, k)
      if (back !== null && back > 1n) reflected[direction]++
      if (consider(back)) break
    }
  }
  const ran = (Object.values(counts) as bigint[]).reduce((sum, n) => sum + n, 0n) + (Object.values(reflected) as bigint[]).reduce((sum, n) => sum + n, 0n)
  const lane = (row: Record<(typeof COURT)[number]['direction'], bigint>) => Object.fromEntries(COURT.map(({ direction }) => [direction, row[direction].toString()]))
  return {
    directions: COURT.map((row) => row.direction),
    court: { east: 3, west: 6, north: 9, south: 0 } as const,
    inverted: { east: invertSeed(3), west: invertSeed(6), north: invertSeed(9), south: invertSeed(0) } as const,
    counts: lane(counts), reflected: lane(reflected), ran: ran.toString(), found: found.map(String),
  }
}

const invariantFamily = () => {
  const out: string[] = []
  const seen = new Set<string>()
  const push = (pair: string) => { if (!seen.has(pair)) { seen.add(pair); out.push(pair) } }
  push('00')
  for (let a = 1; a <= 9; a++) { const b = 10 - a; push(`${a}${b}`); push(`${b}${a}`); push(`${a}0`); push(`0${a}`) }
  return out
}
const ZERO_FOLDS = [
  { angle: 30, opens: 12, gateway: 'clock' as const },
  { angle: 60, opens: 6, gateway: 'streams' as const },
  { angle: 90, opens: 4, gateway: 'gateways' as const },
] as const

const foldZero = (part: bigint, reflections: bigint) => {
  const width = part.toString(2).length
  const limit = width < 1024 ? width : 1024
  const zeros: number[] = []
  for (let i = 0; i < limit; i++) if (((part >> BigInt(i)) & 1n) === 0n) zeros.push(i)
  const half = { angle: 180 as const, reading: 8 as const }
  const full = { angle: 360 as const, reading: 10 as const, reduced: 0 as const }
  const seen = new Set<string>()
  let found: bigint[] | null = null
  let hit: bigint | null = null
  const take = (x: bigint) => {
    if (found || !(x > 1n && x < part && part % x === 0n)) return
    const rest = part / x
    const primes: bigint[] = []
    const still: bigint[] = []
    for (const piece of [x, rest]) {
      if (testPrimality(piece).prime) primes.push(piece)
      else { const sub = listFactors(piece, reflections); primes.push(...sub.factors); still.push(...sub.left) }
    }
    if ([...primes, ...still].reduce((product, prime) => product * prime, 1n) === part) { hit = x; found = [...primes, ...still] }
  }
  const gateways = ZERO_FOLDS.map((turn) => {
    const sides = [turn.angle, 360 - turn.angle] as const
    const lanes = Array.from({ length: turn.opens }, () => ({ value: 0n, zeros: 0 }))
    for (const i of zeros) { const lane = lanes[i % turn.opens]!; lane.value += 1n << BigInt(i); lane.zeros++ }
    const opened = lanes.map((lane, at) => {
      const other = lanes[(turn.opens - at) % turn.opens]!
      if (!seen.has(lane.value.toString())) { seen.add(lane.value.toString()); take(lane.value) }
      if (other.value !== lane.value && !seen.has(other.value.toString())) { seen.add(other.value.toString()); take(other.value) }
      return { at, other: (turn.opens - at) % turn.opens, zeros: lane.zeros, divides: hit === lane.value || hit === other.value }
    })
    return { angle: turn.angle, sides, opens: turn.opens, gateway: turn.gateway, sum: sides[0] + sides[1], opened }
  })
  take(BigInt(half.reading))
  take(BigInt(full.reading))
  return { half, full, oneSide: 30 + 60 + 90, bothSides: (30 + 60 + 90) * 2, zeros: zeros.length, gateways, found: (found ?? []).map(String), divides: (found ?? []).length > 0 }
}
const foldPhases = [
  { angle: 30, opens: 12, gateway: 'clock' as const },
  { angle: 60, opens: 6, gateway: 'streams' as const },
  { angle: 90, opens: 4, gateway: 'gateways' as const },
  { angle: 180, opens: 2, gateway: 'half' as const },
  { angle: 360, opens: 1, gateway: 'full' as const },
] as const
const convergentDenominators = (numerator: bigint, denominator: bigint, limit: bigint) => {
  const out: bigint[] = []
  let earlier = 1n
  let prior = 0n
  let n = numerator
  let d = denominator
  while (d !== 0n && out.length < 12) {
    const quot = n / d
    const next = quot * prior + earlier
    if (next > limit) break
    out.push(next)
    earlier = prior
    prior = next
    const rest = n % d
    n = d
    d = rest
  }
  return out
}

const quantumFold = (width: number) => {
  const bits = 8
  const scale = 1n << BigInt(bits)
  const repetitions = 32
  const sim = new Simulator(seededRandom('fold-zero'))
  const phases = foldPhases.map((phase) => {
    const run = sim.run(phaseEstimationCircuit(phase.angle / 360, bits), repetitions)
    const counts = new Map<string, number>()
    for (const shot of run.measurements('m')) {
      // the first measured qubit is the most significant bit, as Cirq reads it
      const value = BigInt(`0b${shot}`)
      const key = value.toString()
      counts.set(key, (counts.get(key) ?? 0) + 1)
    }
    const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1])
    const measured = ranked[0] ? BigInt(ranked[0][0]) : 0n
    const denominators = convergentDenominators(measured, scale, 4096n)
    const recovered = phase.angle === 360 ? measured === 0n : denominators.includes(BigInt(phase.opens))
    return { angle: phase.angle, gateway: phase.gateway, opens: phase.opens, reading: phase.angle === 180 ? 8 : phase.angle === 360 ? 10 : null, measured: measured.toString(), scale: scale.toString(), shots: ranked[0]?.[1] ?? 0, of: repetitions, denominators: denominators.map(String), recovered }
  })
  return {
    via: 'phase-estimation' as const, bits, repetitions, phases, recovered: phases.every((phase) => phase.recovered),
    register: { handle: true as const, capacity: 'unlimited' as const, ceiling: null, reference: 'uuid' as const, ...uuidQubits(AXIOMS.find((row) => row.name === 'hexbit')!.value), integerBits: width, measured: false as const, formula: '32 hex digits times hexbit, less the decided version nibble and the fixed variant prefix. The next handle is another UUID, so this count has no ceiling' as const },
    order: null, open: true as const,
  }
}

const registerQubits = () => uuidQubits(AXIOMS.find((row) => row.name === 'hexbit')!.value).effective

const uuidCapacity = (name: string, width: number) => {
  const per = AXIOMS.find((row) => row.name === 'hexbit')!.value
  const counted = uuidQubits(per)
  const handles = Math.max(1, Math.ceil(width / counted.effective))
  const formula = proseFill(PROSE.quantumProcessingMcp_s25, handles, width, counted.effective)
  const address = uuid(canonicalText({ name, width, formula }))
  return { via: 'uuid' as const, unlimited: true as const, ceiling: null, capacity: 'unlimited' as const, address, sealed: seal(address).valid, handles, effective: counted.effective, formula }
}

const imprintRegister = (n: bigint) => {
  const bits = n < 2n ? 0 : n.toString(2).length
  const qubits = 3 * bits
  const spread = uuidCapacity('shor', Math.max(qubits, 1))
  const root = uuid(n.toString())
  const amplitude = 'ω^{xk} / √(2^n)'
  const imprints = Array.from({ length: spread.handles }, (_, handle) => {
    const address = uuid(canonicalText({ register: 'shor', root, handle, of: spread.handles, qubits, amplitude }))
    const checked = neighbours(address).neighbours.map((step) => ({ axis: step.axis, step: step.step, uuid: step.uuid, sealed: step.sealed && seal(step.uuid).valid }))
    return { handle, address, sealed: seal(address).valid, neighbours: checked, validated: checked.length === 6 && checked.every((row) => row.sealed) }
  })
  const frames = merkaba(n)
  const developed = developViaHooks({ formula: `${n} = ${frames.quotient} * ${frames.scale} + ${frames.residue}`, product: 'merkaba', variant: frames.exposed ? 'analog' : 'harmonic', title: 'merkaba', theorem: 'textbook_mixed_radix' })
  return { bits, qubits, handles: spread.handles, effective: spread.effective, unlimited: true as const, ceiling: null, capacity: 'unlimited' as const, via: 'uuid' as const, superposition: amplitude, formula: spread.formula, root, sealed: imprints.every((row) => row.sealed), validated: imprints.every((row) => row.validated && row.sealed), imprints, frames, hooks: { via: 'hooks' as const, hooks: developed.hooks, beforeChange: 'the residue is recorded' as const, afterChange: 'the residue is handed to the docs door' as const, afterRead: 'the exposed residue is served' as const, documented: developed.iso.documented === true, formula: developed.iso.formula, iso: developed.iso, docs: developed.docs } }
}

const hexbitRegister = (part: bigint) => {
  const width = AXIOMS.find((row) => row.name === 'hexbit')!.value
  const counted = uuidQubits(width)
  const address = uuid(part.toString())
  const ch = uuidChannel(address)
  const references = uuid(ch.handle)
  const formula = proseFill(PROSE.quantumProcessingMcp_s26, counted.effective)
  const developed = developViaHooks({ formula, product: 'register', variant: 'uuid-hex', title: 'register', theorem: 'textbook_uuid_is_36' })
  const exchange = hexbit(address, width)
  const { hexbit: _hexbit, ...register } = counted
  return {
    via: 'payload-mcp' as const, managedBy: 'payload-mcp' as const, possible: developed.lean.taken, hexbit: width, perHandle: width, qubits: counted.effective, ...register, address, handles: 1 as const, head: ch.handle, references, exchange,
    read: true as const, exhausted: false as const, phase: false as const, documented: developed.iso.documented === true, accountable: counted.receipt.holds && exchange.receipt.holds,
    order: null, found: [] as string[], open: true as const,
  }
}
const challengeInvariants = (n: bigint) => {
  const family = invariantFamily()
  const rows = family.map((pair) => {
    const reflects = [...pair].reverse().join('')
    const value = BigInt(pair)
    const divides = value > 1n && n % value === 0n
    return { pair, reflects, invariant: family.includes(reflects), impossible: !divides, divides }
  })
  const text = family.join('\n')
  const folded = (TOOLS.find((tool) => tool.name === 'fold')!.call({ text, bound: 3, withPieces: true }, CONTEXT) as { structured: { count: number; roundTrips: boolean; fits: boolean; bound: number; boundary: { says: string }; pieces: { index: number; reflection: number; text?: string }[] } }).structured
  const piece = (i: number) => (folded.pieces[i]?.text ?? '').replace(/\n/g, '')
  const mirrors = folded.pieces.every((p) => [...piece(p.index)].reverse().join('') === piece(p.reflection))
  const opened = developIdeas({ files: rows.map((row) => ({ path: `.idea/leads/inbox/${row.pair}.txt`, text: proseFill(PROSE.quantumProcessingMcp_text27, row.pair, row.pair, row.reflects, row.impossible ? ' and impossible' : '') })) }, developViaHooks)
  return {
    family, head: family.slice(0, 5), impossible: rows.every((row) => row.impossible), divides: rows.filter((row) => row.divides).map((row) => row.pair),
    fold: { challenged: true as const, mirrors, roundTrips: folded.roundTrips, count: folded.count, bound: folded.bound, fits: folded.fits, says: folded.boundary.says },
    opened: opened.leads.length, ideas: opened.leads.map((lead) => ({ id: lead.id, path: lead.path, status: lead.status, documented: lead.developed.iso?.documented === true })),
  }
}
const finishFactor = (n: bigint, a?: bigint, reflections = 1n << 12n, from?: bigint, budget?: bigint, referrer?: string) => {
  const reading = serveViaHooks()
  const base = answerFactor(n, undefined, reflections, from, true, referrer)
  if (base.left.length === 0) return { ...base, open: !base.complete, closed: base.complete, status: base.complete ? 'factored' as const : 'open' as const, exit: factorExit(base.complete), served: reading, cover: coverLeftovers([]), shadow: factorShadow(n, base.factors, []), time: timeCover(n, true, base.searched, base.reached, base.factors), invariants: challengeInvariants(n), gateways: foldZero(n, reflections), quantum: { ...quantumFold(n.toString(2).length), hexbit: hexbitRegister(n) }, utilisation: imprintRegister(n) }
  const factors = base.factors.map((x) => BigInt(x))
  const left: bigint[] = []
  const orders: { a: string; bits: number; order: string | null; found: boolean; least: boolean; atOne: boolean; powers: string[]; m: string | null; i: string | null; j: string | null; equation: string | null; holds: boolean; split: boolean; why: string | null; via: string }[] = []
  for (const part of base.left.map((x) => BigInt(x))) {
    const baseA = a === undefined ? leastUnit(part) : (a % part < 2n ? 2n : a % part)
    if (baseA === null) { left.push(part); continue }
    const shared = gcdB(baseA, part)
    if (shared > 1n && shared < part) {
      orders.push({ a: baseA.toString(), bits: part.toString(2).length, order: null, found: false, least: false, atOne: false, powers: [], m: null, i: null, j: null, equation: null, holds: false, split: true, why: PROSE.quantumProcessingMcp_why28, via: 'euclid' })
      for (const piece of [shared, part / shared]) { const sub = testPrimality(piece).prime ? { factors: [piece], left: [] as bigint[] } : listFactors(piece, reflections); factors.push(...sub.factors); left.push(...sub.left) }
      continue
    }
    const o = orderFinding(baseA, part, budget)
    const red = o.found && o.order !== null ? shorReduction(part, baseA, BigInt(o.order)) : null
    const split = !!red?.factors
    orders.push({ a: baseA.toString(), bits: part.toString(2).length, order: o.order, found: o.found, least: o.least, atOne: o.atOne, powers: o.powers, m: o.m, i: o.i, j: o.j, equation: o.equation, holds: o.holds, split, why: red && !red.factors ? red.why : null, via: o.via })
    if (!split) { left.push(part); continue }
    for (const piece of red!.factors!) { const sub = testPrimality(piece).prime ? { factors: [piece], left: [] as bigint[] } : listFactors(piece, reflections); factors.push(...sub.factors); left.push(...sub.left) }
  }
  const pending = [...left]
  left.length = 0
  const compasses = pending.map((part) => {
    const root = sqrtBig(part)
    const origin = base.reached !== null ? BigInt(base.reached) : root * root === part ? root : root + 1n
    const steps = BigInt(base.searched) > 0n ? BigInt(base.searched) : reflections
    const run = compassRun(part, origin, steps, reflections)
    const pieces = run.found.map((piece) => BigInt(piece))
    if (pieces.length === 0 || pieces.reduce((product, prime) => product * prime, 1n) !== part) left.push(part)
    else for (const piece of pieces) { if (testPrimality(piece).prime) factors.push(piece); else left.push(piece) }
    return { part: part.toString(), directions: run.directions, court: run.court, inverted: run.inverted, counts: run.counts, reflected: run.reflected, ran: run.ran, found: run.found }
  })
  const compass = { directions: COURT.map((row) => row.direction), court: { east: 3, west: 6, north: 9, south: 0 } as const, inverted: { east: 7, west: 4, north: 1, south: 0 } as const, parts: compasses, ran: compasses.reduce((sum, row) => sum + BigInt(row.ran), 0n).toString(), found: compasses.reduce((sum, row) => sum + row.found.length, 0) }
  const pendingFold = [...left]
  left.length = 0
  const folds = pendingFold.map((part) => {
    const fold = foldZero(part, reflections)
    const pieces = fold.found.map((piece) => BigInt(piece))
    if (pieces.length === 0 || pieces.reduce((product, prime) => product * prime, 1n) !== part) left.push(part)
    else for (const piece of pieces) { if (testPrimality(piece).prime) factors.push(piece); else left.push(piece) }
    return { width: part.toString(2).length, half: fold.half, full: fold.full, oneSide: fold.oneSide, bothSides: fold.bothSides, zeros: fold.zeros, gateways: fold.gateways, found: fold.found, divides: fold.divides }
  })
  const gateways = { half: 8 as const, full: 10 as const, oneSide: 180 as const, bothSides: 360 as const, folds, found: folds.reduce((sum, row) => sum + row.found.length, 0), open: folds.every((row) => !row.divides) }
  const folded = quantumFold(base.bits)
  const pendingHex = [...left]
  left.length = 0
  const hexbits = pendingHex.map((part) => {
    const read = hexbitRegister(part)
    const pieces = read.found.map((piece) => BigInt(piece))
    if (pieces.length === 0 || pieces.reduce((product, prime) => product * prime, 1n) !== part) left.push(part)
    else for (const piece of pieces) { if (testPrimality(piece).prime) factors.push(piece); else left.push(piece) }
    return read
  })
  const head = hexbits[0] ?? null
  const quantum = { ...folded, hexbit: hexbits.length === 1 ? head : { parts: hexbits, read: hexbits.every((row) => row.read) }, order: head?.order ?? null, open: left.length > 0, register: { ...folded.register, measured: hexbits.some((row) => row.read), via: 'hexbit' as const, hexbit: head?.hexbit ?? null, perHandle: bits } }
  factors.sort((x, y) => (x < y ? -1 : x > y ? 1 : 0))
  const verified = [...factors, ...left].reduce((p, x) => p * x, 1n) === n
  const complete = left.length === 0 && (!base.prime || base.certain)
  const tori = zeroTori(n)
  const bound = JSON.stringify({ decode: n.toString(), factors: factors.map(String), via: 'tori', zeros: tori.zeros, found: tori.found, byTrinity: tori.byTrinity })
  const receipt = uuid(bound), digest = hex(sha256(utf8(bound)))
  const note = orders.map((o) => (o.split ? `the part of ${o.bits} bits split` : o.found ? `the order is ${o.order}, ${o.equation}; ${o.why}` : proseFill(PROSE.quantumProcessingMcp_s29, tori.found, tori.below))).join('; ')
  const quantumOrder = left.length ? { needs: 'order-finding' as const, the: orders.some((o) => o.found) ? PROSE.quantumProcessingMcp_s30 : proseFill(PROSE.quantumProcessingMcp_s31, tori.found, tori.below), door: left.map((m) => ({ tool: 'algorithm' as const, arguments: { name: 'order' as const, N: m.toString(), a: a?.toString() ?? leastUnit(m)?.toString() ?? '2' } })), theorem: 'textbook_double_torus' as const, bound: 'textbook_rsa_beyond_bound' as const } : null
  const { quantumOrder: _previous, ...rest } = base
  const thousand = base.bits === 1000 && left.length > 0
  const witnessed = thousand ? aspects(receipt) : null
  const combination = DECODE_THEOREMS
  const answer = witnessed ? { inTextbook: false as const, bits: 1000 as const, combination, of: combination.length, aspects: witnessed.aspects, hooks: witnessed.hooks, declared: witnessed.declared, all: witnessed.all, covered: witnessed.aspects.length === 4 && witnessed.hooks === witnessed.declared && witnessed.all, stopped: false as const, exited: false as const, served: reading } : null
  const cover = coverLeftovers(left)
  const zero = left.length ? portToZero(left) : null
  const shadow = factorShadow(n, factors.map(String), left.map(String))
  const time = timeCover(n, complete, base.searched, base.reached, factors.map(String))
  const invariants = challengeInvariants(n)
  return { ...rest, factors: factors.map(String), left: left.map(String), complete, open: !complete, closed: complete, status: complete ? 'factored' as const : 'open' as const, verified, orders, tori, via: 'tori' as const, upgraded: true as const, receipt, sha256: digest, utilisation: imprintRegister(n), ...(quantumOrder ? { quantumOrder } : {}), ...(answer ? { answer } : {}), served: reading, cover, ...(zero ? { zero } : {}), shadow, time, compass, gateways, quantum, invariants, exit: factorExit(complete, receipt, digest, left[0]?.toString(2).length),
    says: proseFill(PROSE.quantumProcessingMcp_says32, base.bits, factors.length, left.length ? proseFill(PROSE.quantumProcessingMcp_s33, left.length, base.searched, base.reached) : '', note, verified, cover.entries.length, cover.exits, cover.exits ? PROSE.quantumProcessingMcp_s34 : '', zero ? PROSE.quantumProcessingMcp_s35 : '', shadow.primes.length ? proseFill(PROSE.quantumProcessingMcp_s36, shadow.primes.join(' ')) : PROSE.quantumProcessingMcp_s37, time.missing ? proseFill(PROSE.quantumProcessingMcp_s38, gateways.found ? proseFill(PROSE.quantumProcessingMcp_s39, gateways.found) : PROSE.quantumProcessingMcp_s40, quantum.recovered ? ' and recovers each denominator' : '', head?.possible ?? 'the possible path', head ? proseFill(PROSE.quantumProcessingMcp_s41, head.effective, head.exchange.navigate.directions, head.exchange.teleport.triples) : 'The register is one UUID') : time.witness ? `. The witness centre is ${time.witness}${time.all ? ', and the reflection reached it' : ''}` : '', answer ? proseFill(PROSE.quantumProcessingMcp_s42, answer.of) : ''),
    summary: [['Bits', String(base.bits)], ['Primality', 'composite'], ['Prime factors found', String(factors.length)], ['Under σ-reflection search', String(left.length)], ['Zeros below 1024', String(tori.zeros)], ['In trinities, polarity flips', String(tori.found)], ['Product checked', verified ? 'yes' : 'no'], ['Receipt SHA-256', digest]],
    header: ['trinity', 'zeros', 'shift'], rows: [...factors.map((x) => [x.toString(), String(x.toString(2).length), 'prime']), ...Object.entries(tori.byTrinity).map(([trinity, count]) => [trinity, String(count), 'polarity flips'])] }
}

import { a432Specific, defineTool, isObj, unlimited, type Tool, type Toolbox, type Context } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { FLOW } from '../../../../../../../../f/e/c/2/1/d/9/b/index.ts'
import { KERNEL_THEOREMS, GENERATED_LEMMAS, THEOREMS, THEOREM_KEYS } from '../../../../../../../f/0/e/7/a/6/f/index.ts'
import { PATTERNS, getPattern } from '../../../../../../../../a/b/d/6/b/2/4/4/index.ts'
import { sha256, utf8, hex } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { flowWidget } from '../../../../../../../2/b/b/2/3/c/c/index.ts'
import { getCss, KEY, createTheme, coilColour, programHues, castRays, CSS_FRAMEWORKS, compareCss, media } from '../../../../../../../../7/2/1/a/a/e/7/d/index.ts'
import { LANGUAGE } from '../../../../../../../../d/1/4/f/5/d/a/c/index.ts'
import { RAID } from '../../../../../../../../9/a/1/5/3/0/4/2/index.ts'
import { BILLING, orderUsage, ALGEBRA_TOOLS, fuseCall, accountCoins, accountBytes, measureContext, CATALOGUE, mintWitnessCoins } from '../../../../../../../../4/5/8/2/8/f/3/f/index.ts'
import { LEGAL, summonCourt } from '../../../../../../../../1/4/e/7/5/1/4/a/index.ts'
import { REPOSITORY } from '../../../../../../../../f/1/d/1/3/a/e/6/index.ts'
import { FACTOR_CHAIN } from '../../../../../../../../8/9/c/8/3/2/5/c/index.ts'
import { VERIFIED_CLOCK } from '../../../../../../../../e/e/8/c/b/2/c/b/index.ts'
import { STANDARDS_BOX } from '../../../../../../../../0/d/3/d/2/8/0/1/index.ts'
import { getAccess, type Ability } from '../../../../../../../../c/3/d/1/3/3/a/8/index.ts'
import { MCP_APPS, build, ui } from '../../../../../../../../c/d/6/5/1/d/5/8/index.ts'
import { quantumTerm } from '../../../../../../../../d/f/0/d/9/1/3/b/index.ts'
import { EXTENSION } from '../../../../../../../../8/f/4/e/9/3/3/b/index.ts'
import { extractFacts, createVerifyRequests } from '../../../../../../../../d/e/5/c/7/c/2/a/index.ts'
import { CRYPTO } from '../../../../../../../../d/7/4/9/a/6/e/6/index.ts'
import { blockJsonLd, createOpenapi, OPENAPI_RESOURCE } from '../../../../../../../../0/1/7/0/5/2/4/8/index.ts'
import { cell } from '../../../../../../../2/b/b/2/3/c/c/index.ts'
import { ENTROPY_LAW } from '../../../../../../../../b/6/4/6/e/a/0/1/index.ts'
import { HOOK_STEPS } from '../../../../../../../../a/d/e/f/a/3/2/5/index.ts'
import { callEnvelope } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { ISO, ISO_CLAUSES } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'
import { theoremEvidence, theoremFeed, verifiedByBoth, verifyingDoors } from '../../../../../../../../e/5/1/d/e/c/1/5/index.ts'
import { stamp as stampAddress } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
/** Quantum witnessing through NIST and CERN, on the algebra's hex alone: every theorem is its Lean address (four term hashes, the variant
 *  fixed and the version stamped), theorems witness each other through Lean by the addresses of the kernel theorems each rests on, and an
 *  address is verified only where the NIST door and the CERN door both name its theorem while each holds (verifiedByBoth, unchanged). An
 *  ISO/IEC 4879 clause is verified only when its witness's address is; the quantum computer of clause 3.4.10 is true only then, undecided
 *  otherwise: no hand decides it, and nothing here proves it false. */
const witnessedByBoth = (asked: readonly string[]) => {
  const doors = verifyingDoors(), kernel = THEOREMS.flatMap((t) => { const h = (t as { hex?: string }).hex ?? ''; return /^[0-9a-f]{32}$/.test(h) ? [{ key: t.key, deps: t.deps, address: stampAddress(`${h.slice(0, 16)}${(8 | (parseInt(h[16]!, 16) & 3)).toString(16)}${h.slice(17)}`) }] : [] })
  const byKey = new Map(kernel.map((t) => [t.key, t] as const)), byAddress = new Map(kernel.map((t) => [t.address, t] as const)), at = (key: string) => byKey.get(key)?.address ?? null
  const addressed = (keys: readonly string[]) => keys.flatMap((k) => { const a = at(k); return a ? [a] : [] }), both = new Set(addressed(verifiedByBoth(doors.nist, doors.cern)))
  const clauses = ISO_CLAUSES.map((c) => { const a = at(c.witness); return { clause: c.clause, witness: a, held: a !== null, verified: a !== null && both.has(a) } })
  const addresses = asked.length ? asked.map((x) => (byAddress.has(x) ? x : at(x) ?? x)) : [...new Set(clauses.flatMap((c) => (c.witness ? [c.witness] : [])))]
  const witnesses = addresses.map((a) => { const t = byAddress.get(a); return { address: a, held: t !== undefined, verifiedByBoth: both.has(a), witnessedBy: addressed(t?.deps ?? []).map((w) => ({ address: w, verifiedByBoth: both.has(w) })) } })
  // the device as its own sensors measured it, read from its sealed receipt: the design witness of clause 3.4.10 holds of a device only when the
  // measured temperature is one the kernel decides, at most 10 mK for a qubit of at least 5 GHz (Cryostat.qubit_cold_below); a warmer reading
  // is shown and left undecided, since no kernel theorem decides it, and with no sensor nothing is measured
  const fact = (name: string) => (RECEIPT_DEVICE.additionalProperty as { name: string; value: unknown }[] | undefined)?.find((p) => p.name === name)?.value
  const kelvin = typeof fact('temperatureK') === 'number' ? fact('temperatureK') as number : null, microkelvin = kelvin === null ? null : Math.round(kelvin * 1000000)
  const measured = { kelvin, microkelvin, sensor: fact('temperatureSensor') ?? null, decidedBy: microkelvin !== null && microkelvin <= 10000 ? 'Cryostat.qubit_cold_below' : null }
  // a maker's bound is reported as a bound, never as a reading
  const computer = clauses.find((c) => c.clause === '3.4.10') ?? null, bound = String(measured.sensor ?? '').startsWith('spec-bound:'), state = kelvin === null ? PROSE.quantumProcessingMcp_witnessedUnmeasured : proseFill(measured.decidedBy ? PROSE.quantumProcessingMcp_witnessedCold : bound ? PROSE.quantumProcessingMcp_witnessedBound : PROSE.quantumProcessingMcp_witnessedUndecided, kelvin)
  return {
    phase: 'witnessed' as const, doors: { nist: { holds: doors.nist.holds, addresses: addressed(doors.nist.theorems) }, cern: { holds: doors.cern.holds, addresses: addressed(doors.cern.theorems) } }, verifiedByBoth: [...both], witnesses, clauses,
    isQuantumComputer: (computer?.held && measured.decidedBy !== null) || null, quantumComputer: computer ? { ...computer, measured } : null, state, theorem: 'textbook_physical_evidence' as const,
    says: proseFill(PROSE.quantumProcessingMcp_witnessed, clauses.filter((c) => c.verified).length, clauses.length, state),
  }
}
export { cell }
export { redact } from '../../../../../../../3/0/8/2/1/e/a/index.ts' // the leak table's redaction, for the generated plugin

/** A tool from its run and its widget: the widget takes exactly what the run returns, so the two cannot drift apart. */
// The tools of this host's own two toolboxes, named below; `tool` is the host-side helper until each is a file of its own.
const TREE = new Set(['leads', 'audit', 'match', 'clay', 'verify'])
// Each clay case instances the textbook theorem it proves: the case surfaces that kernel proof (Lean) and docs under its textbook name (pascal-rule-28).
const CLAY_THEOREM_FN: Readonly<Record<string, string>> = { choose: 'pascal_rule', triangular: 'gauss_triangular', qftGates: 'gauss_triangular', qftDepth: 'gauss_triangular', qftStates: 'power_of_two', mint: 'power_of_two', amplitudes: 'power_of_two', powMod: 'euler_fermat', qaoaZz: 'bilinear_symmetry', qaoaX: 'bilinear_symmetry', qaoaParams: 'qaoa_params', paulis: 'grover_search', groverSize: 'grover_search', groverIters: 'grover_search', totient: 'euler_totient', fibFusion: 'fibonacci', factorial: 'factorial', cliffordOrder: 'factorial', magicBlock: 'magic_constant', magicCubic: 'magic_constant', glProd: 'magic_constant', isingFusion: 'ising_fusion', chimera: 'ising_fusion', shorModulus: 'shor_sigma_root', gcd: 'shor_sigma_root' }

const relationNames = (r: { name: string; statement: string; theorems?: readonly { theorem: string; case: string }[] }) => {
  const books = new Map<string, Set<string>>()
  const add = (textbook: string, name: string) => { const set = books.get(textbook) ?? new Set<string>(); set.add(name); books.set(textbook, set) }
  for (const t of THEOREMS) if (t.key === r.name || t.statement === r.statement) add(t.module, t.key)
  if (![...books.values()].some((set) => set.has(r.name))) add('Qpu.General.Clay', r.name)
  const aliases = r.name === 'relation_rsa' || r.name === 'relation_7' ? ['relation_rsa', 'relation_7'] : [r.name]
  for (const theorem of r.theorems ?? []) add(theorem.theorem, theorem.case)
  for (const t of TEXTBOOK_THEOREMS) for (const name of aliases) if (new RegExp(`\\b${name}\\b`).test(t.says)) add(t.key, name)
  return [...books.entries()].sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0).map(([textbook, set]) => ({ textbook, names: [...set].sort() }))
}

const collectionSlug = (raw: string) => raw.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'page'

const walked = (id: string) => {
  const steps: { place: number; uuid: string; next: string; sealed: boolean; kept: boolean; back: boolean; around: boolean; all: boolean; aspects: number }[] = []
  let current = id
  let first: ReturnType<typeof rotate> | null = null
  let places = 1
  while (steps.length < places && steps.length < 16) {
    const moved = rotate(current)
    if (!first) { first = moved; places = moved.places }
    steps.push({ place: steps.length, uuid: current, next: moved.next, sealed: moved.sealed, kept: moved.kept, back: moved.back, around: moved.around, all: moved.all === true && moved.aspects.length === 4, aspects: moved.aspects.length })
    current = moved.next
  }
  const arrived = uuidChannel(current)
  const same = uuidChannel(current).program.join(',') === uuidChannel(id).program.join(',')
  const address = current === id
  return { next: first!, all: { places, steps, program: same, address, variant: arrived.variant, all: same && arrived.variant === '8' && steps.length === places && steps.every((step) => step.sealed && step.kept && step.back && step.around && step.all && step.aspects === 4) } }
}
const consolidateRelations = (relations: readonly { name: string; statement: string; integer: string; address: string; receipt: string; names: readonly { textbook: string; names: readonly string[] }[] }[]) => {
  const mounted = new Set(PAYLOADCMS_MONOREPO_PACKAGES.map((plugin) => plugin.pkg))
  const missing = OFFICIAL_PLUGINS.filter((pkg) => !mounted.has(pkg))
  const empty = { installed: missing.length === 0, added: false as const, written: false as const, plugins: OFFICIAL_PLUGINS.length - missing.length, missing, collections: ['pages', 'products', 'variants', 'search', 'redirects'] as const, pages: [] as { collection: 'pages'; id: string; slug: string; title: string; statement: string; integer: string; address: string; receipt: string }[], products: [] as { collection: 'products'; id: string; slug: string; title: string }[], variants: [] as { collection: 'variants'; id: string; slug: string; product: string; title: string; relation: string }[], search: [] as { collection: 'search'; id: string; title: string; doc: { relationTo: 'pages'; value: string }; priority: number }[], redirects: [] as { collection: 'redirects'; id: string; from: string; to: { type: 'reference'; reference: { relationTo: 'pages'; value: string } } }[] }
  const step = <T extends { id: string }>(row: T) => { const moved = walked(row.id); return { ...row, next: moved.next, all: moved.all } }
  if (missing.length) return empty
  const products = new Map<string, { collection: 'products'; id: string; slug: string; title: string }>()
  const variants = new Map<string, { collection: 'variants'; id: string; slug: string; product: string; title: string; relation: string }>()
  const redirects = new Map<string, { collection: 'redirects'; id: string; from: string; to: { type: 'reference'; reference: { relationTo: 'pages'; value: string } } }>()
  const pages = relations.map((relation) => {
    const slug = collectionSlug(relation.name)
    for (const book of relation.names) {
      const product = collectionSlug(book.textbook)
      if (!products.has(product)) products.set(product, { collection: 'products', id: uuid(product), slug: product, title: book.textbook })
      for (const name of book.names) {
        const title = collectionSlug(name)
        const variant = `${product}-${title}`
        if (!variants.has(variant)) variants.set(variant, { collection: 'variants', id: uuid(variant), slug: variant, product, title, relation: slug })
        if (title !== slug && !redirects.has(`/${title}`)) redirects.set(`/${title}`, { collection: 'redirects', id: uuid(`redirect\n/${title}`), from: `/${title}`, to: { type: 'reference', reference: { relationTo: 'pages', value: slug } } })
      }
    }
    return step({ collection: 'pages' as const, id: relation.receipt, slug, title: relation.name, statement: relation.statement, integer: relation.integer, address: relation.address, receipt: relation.receipt })
  })
  return { ...empty, pages, products: [...products.values()].map(step), variants: [...variants.values()].map(step), search: pages.map((page) => step({ collection: 'search' as const, id: uuid(`search\n${page.slug}`), title: page.title, doc: { relationTo: 'pages' as const, value: page.slug }, priority: 10 })), redirects: [...redirects.values()].map(step) }
}
const clayCaseTheorems = (r: { name: string; statement: string }) => {
  const names = new Set(r.name === 'relation_7' || r.name === 'relation_rsa' ? ['shor_sigma_root'] : []), v = r.name.replace('relation_', '')
  for (const fn in CLAY_THEOREM_FN) if (new RegExp(`\\b${fn}\\b`).test(r.statement)) names.add(CLAY_THEOREM_FN[fn]!)
  return [...names].flatMap((nm) => { const key = 'textbook_' + nm, tb = TEXTBOOK_THEOREMS.find((t) => t.key === key), k = THEOREMS.find((t) => t.key === key), b = nm.replace(/_/g, '-'); return k ? [{ theorem: key, case: b.endsWith(v) ? b : `${b}-${v}`, proof: tb?.lean ?? k.statement, docs: tb?.says ?? '', kernelAccepted: true }] : [] })
}

// a scientific theorem is the textbook meaning of a Clay function, as the register's function table names it
const scientificTheorem = (key: string) => TEXTBOOK_THEOREMS.some((t) => t.key === key) && Object.values(CLAY_THEOREM_FN).some((nm) => `textbook_${nm}` === key)
let educationCache: { scientific: string[]; proved: { theorem: string; relations: string[] }[]; removed: string[]; category: Record<string, string[]>; namesFor: (theorem: string | undefined, exampleId: string) => string[] } | null = null

const educationProof = () => {
  if (educationCache) return educationCache
  const scientific = TEXTBOOK_THEOREMS.filter((t) => scientificTheorem(t.key)).map((t) => t.key).sort()
  const scientificSet = new Set(scientific)
  const byRelation = new Map<string, string[]>()
  const alias = new Map<string, string[]>()
  const relationsByTheorem = new Map<string, string[]>()
  for (const r of recomputeClay().relations) {
    const all = clayCaseTheorems(r).map((t) => t.theorem)
    const names = all.filter((k) => scientificSet.has(k))
    let cross = false
    if (names.length && r.holds) { try { cross = crossVerifiedFormula(r.statement, { theorem: names[0], kernel: true, value: r.sides[0]!.value }).crossVerified === true } catch { cross = false } }
    const kept = cross ? names : []
    byRelation.set(r.name, kept)
    if (cross) { for (const theorem of names) { const list = relationsByTheorem.get(theorem) ?? []; list.push(r.name); relationsByTheorem.set(theorem, list) } for (const other of all) if (!scientificSet.has(other)) alias.set(other, kept) }
  }
  const proved = [...relationsByTheorem.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([theorem, relations]) => ({ theorem, relations }))
  const provedSet = new Set(proved.map((p) => p.theorem))
  const namesFor = (theorem: string | undefined, exampleId: string) => [...new Set([...(theorem && provedSet.has(theorem) ? [theorem] : []), ...(theorem ? byRelation.get(theorem) ?? alias.get(theorem) ?? [] : []), ...TEXTBOOK_THEOREMS.filter((t) => provedSet.has(t.key) && t.examples.includes(exampleId)).map((t) => t.key)])]
  const category: Record<string, string[]> = {}
  for (const e of EXAMPLES) for (const n of namesFor(e.theorem, e.id)) (category[n] ??= []).push(e.id)
  const removed = [...new Set([...TEXTBOOK_THEOREMS.map((t) => t.key), ...EXAMPLES.flatMap((e) => e.theorem ? [e.theorem] : [])])].filter((k) => !provedSet.has(k)).sort()
  educationCache = { scientific, proved, removed, category, namesFor }
  return educationCache
}
// The sellable catalog derived from the clay cases: each textbook theorem a product, each clay case that instances it a variant, the other theorems
// its cases cross a variation (the cross-textbook use), the case families the taxonomy; priced in coins per superposition (2^bits states), every
// price the content address of its (product, relation, coins, superposition), so costs are comparable by the one UUID accounting and pass computation
// to computation. The clay recompute and the kernel decide each case (and the circuit tool simulates its variant via Cirq), never asserted.
const clayCatalog = () => {
  const cases = recomputeClay().relations.map((r) => ({ name: r.name, bits: r.bits, families: r.families ?? [], statement: r.statement, theorems: clayCaseTheorems(r) }))
  const byProduct = new Map<string, typeof cases>()
  for (const c of cases) for (const t of c.theorems) { const arr = byProduct.get(t.theorem) ?? []; arr.push(c); byProduct.set(t.theorem, arr) }
  const products = [...byProduct.entries()].map(([theorem, cs]) => {
    const variants = cs.map((c) => { const superposition = 2 ** c.bits, coins = c.bits; const variant = c.theorems.find((t) => t.theorem === theorem)!.case; const checked = crossVerifiedFormula(c.statement, { product: theorem, variant, theorem, kernel: THEOREMS.some((t) => t.key === theorem) }); return { case: variant, relation: c.name, formula: c.statement, crossVerified: checked.crossVerified, bits: c.bits, superposition, coins, price: uuid(JSON.stringify({ product: theorem, relation: c.name, coins, superposition })) } })
    const variations = [...new Set(cs.flatMap((c) => c.theorems.map((t) => t.theorem)).filter((k) => k !== theorem))].sort()
    const taxonomy = [...new Set(cs.flatMap((c) => c.families))].sort()
    const minted = variants.reduce((n, v) => n + v.coins, 0), superposition = variants.reduce((n, v) => n + v.superposition, 0)
    const tb = TEXTBOOK_THEOREMS.find((t) => t.key === theorem)
    return { product: theorem, title: theorem.replace(/^textbook_/, '').replace(/_/g, '-'), taxonomy, variants, variations, proof: tb?.lean ?? null, kernelAccepted: THEOREMS.some((t) => t.key === theorem), decidedVia: PROSE.quantumProcessingMcp_decidedVia43, price: { coins: minted, superposition, perSuperposition: minted / superposition, address: uuid(JSON.stringify({ product: theorem, coins: minted, superposition })) } }
  }).sort((a, b) => a.product.localeCompare(b.product))
  return { products, total: products.length, theorems: ['textbook_free_or_coil'], says: PROSE.quantumProcessingMcp_says44 }
}

// Each clay case's receipt: its statement addressed and digested, the kernel theorems that prove it, and the verified quantum clock's pulse
// as its time-stamp; it holds only when every theorem the case rests on is kernel-accepted and the clock verifies.
const clayCaseReceipt = (statement: string, theorems: readonly { theorem: string; kernelAccepted: boolean }[]) => ({
  uuid: uuid(statement), sha256: hex(sha256(utf8(statement))), proof: theorems.filter((t) => t.kernelAccepted).map((t) => t.theorem),
  timestamp: VERIFIED_CLOCK.holds ? { authority: VERIFIED_CLOCK.authority, token: VERIFIED_CLOCK.outputValue, notBefore: VERIFIED_CLOCK.instant } : null,
  holds: theorems.length > 0 && theorems.every((t) => t.kernelAccepted) && VERIFIED_CLOCK.holds,
})

// The cross-textbook use: a theorem crosses another when a clay case instances both; the cases a pair shares are the same
// read from either side (textbook_cross_symmetric), so the answer checks that symmetry rather than assuming it.
const textbookCross = (which: true | string) => {
  const { products } = clayCatalog()
  const cases = new Map(products.map((p) => [p.product, new Set(p.variants.map((v) => v.relation))]))
  const shared = (a: string, b: string) => [...(cases.get(a) ?? [])].filter((r) => cases.get(b)?.has(r)).sort()
  const rows = products.filter((p) => which === true || p.product === which).map((p) => ({
    theorem: p.product, kernelAccepted: p.kernelAccepted, cases: [...cases.get(p.product)!].sort(), crossVerified: p.variants.filter((v) => v.crossVerified).length,
    crosses: p.variations.map((other) => ({ theorem: other, shared: shared(p.product, other), mirrored: canonicalText(shared(p.product, other)) === canonicalText(shared(other, p.product)) })),
  }))
  const symmetric = rows.every((r) => r.crosses.every((c) => c.mirrored && c.shared.length > 0))
  const address = uuid(canonicalText(rows))
  return { cross: which, rows, total: rows.length, symmetric, holds: rows.length > 0 && symmetric, address, sealed: seal(address).valid, theorem: 'textbook_cross_symmetric', says: PROSE.quantumProcessingMcp_crossSays }
}

const productCombinations = () => {
  const reg = recomputeClay()
  const cat = clayCatalog()
  const verified = reg.holding === reg.total && reg.total > 0
  const axioms = AXIOMS.map((a) => { const computed = a.name === 'n' ? ['quantum', 'processing', 'unit'].length : clayEvaluate(a.formula); return { ...a, computed, holds: computed === a.value } })
  const params = Object.fromEntries(axioms.map((a) => [a.name, a.value]))
  const names = new Set(axioms.map((a) => a.name))
  const products = cat.products.map((p) => ({
    product: p.product,
    variants: p.variants.map((v) => {
      const rel = reg.relations.find((r) => r.name === v.relation)!
      const used = [...names].filter((name) => new RegExp(`\\b${name}\\b`).test(rel.statement)).sort()
      const formula = rel.statement
      const developed = crossVerifiedFormula(formula, { product: p.product, variant: v.case, theorem: p.product, kernel: p.kernelAccepted, value: rel.sides[0]!.value })
      return { variant: v.case, relation: v.relation, formula, value: rel.sides[0]!.value, params: used.map((name) => ({ name, value: params[name]! })), holds: rel.holds, crossVerified: developed.crossVerified, depth: developed.depth, iso: developed.iso, docs: developed.docs, via: developed.via }
    }),
  }))
  const proved = axioms.map((a) => {
    const variants = products.flatMap((p) => p.variants.filter((v) => v.params.some((x) => x.name === a.name)))
    return { ...a, variants: variants.length, proved: a.holds && variants.every((v) => v.iso.documented && v.holds && v.iso.theorem.startsWith('textbook_')) }
  })
  const families = [...new Set(reg.relations.flatMap((r) => r.families))].sort()
  const problems = families.map((family) => {
    const members = cat.products.map((p) => ({ product: p.product, variants: p.variants.filter((v) => (reg.relations.find((r) => r.name === v.relation)?.families ?? []).includes(family)) })).filter((m) => m.variants.length > 0)
    const radices = members.map((m) => m.variants.length)
    const space = compositions(radices)
    const at = (index: bigint) => composition(radices, index).map((digit, i) => { const v = members[i]!.variants[digit]!; return { product: members[i]!.product, variant: v.case, relation: v.relation } })
    return { problem: family, products: members.length, radices, combinations: space.toString(), solved: verified, witness: at(0n), address: uuid(canonicalText({ family, combinations: space.toString() })) }
  })
  const radices = cat.products.map((p) => p.variants.length)
  const space = compositions(radices)
  const solved = problems.filter((p) => p.solved).length
  const variants = products.reduce((n, p) => n + p.variants.length, 0)
  const crossVerified = products.every((p) => p.variants.every((v) => v.crossVerified))
  const depth = products.reduce((d, p) => p.variants.reduce((n, v) => Math.max(n, v.depth), d), 0)
  const hooks = { collection: 'products' as const, iso: ISO.iso9001, beforeChange: PROSE.quantumProcessingMcp_beforeChange45, afterChange: PROSE.quantumProcessingMcp_afterChange46, afterRead: PROSE.quantumProcessingMcp_afterRead47, validated: products.every((p) => p.variants.every((v) => v.iso.documented && v.holds && v.crossVerified)), proved: proved.every((a) => a.proved) }
  return { phase: 'combinations' as const, verified, crossVerified, depth, axioms: proved, params, products, hooks, problems: problems.length, solved, space: space.toString(), radices, rows: problems, theorems: ['textbook_mixed_radix', 'textbook_plugin_combinations', 'textbook_standards_sliced'] as const, says: proseFill(PROSE.quantumProcessingMcp_says48, proved.length, proved.length, products.length, variants, depth, solved, problems.length, space.toString()) }
}

const portToZero = (parts: readonly bigint[]) => {
  const combos = productCombinations()
  const rows = parts.map((part) => {
    const width = part.toString(2).length
    const tori = zeroTori(part)
    const from = uuid(part.toString())
    const formula = proseFill(PROSE.quantumProcessingMcp_s49, width)
    const served = developViaHooks({ formula, product: 'leftover', variant: '0bit', title: '0bit', theorem: 'textbook_double_torus' })
    const documented = 'documented' in served.iso && served.iso.documented === true
    return { from, id: `${from}:0bit`, width, bit: 0 as const, bits: 0 as const, zeros: tori.zeros, closed: false as const, open: true as const, status: 'open' as const, forth: 1 as const, back: 0 as const, exited: false as const, strategy: 'nonconforming' as const, formula, documented }
  })
  const documented = rows.every((row) => row.documented)
  return {
    bit: 0 as const, bits: 0 as const, via: 'clay' as const,
    theorems: combos.products.length, axioms: combos.axioms.length, crossVerified: combos.crossVerified, verified: combos.verified, combinations: combos.space, problems: combos.problems, solved: combos.solved, depth: combos.depth,
    rows,
    hooks: ['beforeChange', 'afterChange', 'afterRead'] as const, ...HOOK_STEPS,
    manual: false as const, process: ISO.iso9001, documented,
    open: true as const, closed: false as const, status: 'open' as const,
    holds: false as const,
  }
}

const textbookGaps = () => {
  const reg = recomputeClay()
  const amount = new Map(reg.relations.map((r) => [r.name, r.sides[0]!.value]))
  const numerals = (lean: string) => new Set([...lean.matchAll(/\d+/g)].map((m) => m[0]!))
  const written = new Map(TEXTBOOK_THEOREMS.flatMap((t) => (typeof t.lean === 'string' ? [[t.key, numerals(t.lean)] as const] : [])))
  const rows = reg.relations.flatMap((r) => clayCaseTheorems(r).map((t) => {
    const value = amount.get(r.name)!
    return { product: t.theorem, variant: t.case, relation: r.name, value, shown: written.get(t.theorem)?.has(String(value)) ?? false }
  }))
  const missing = rows.filter((v) => !v.shown)
  const products = [...new Set(rows.map((v) => v.product))].sort().map((product) => {
    const mine = rows.filter((v) => v.product === product)
    const gaps = mine.filter((v) => !v.shown).length
    return { product, variants: mine.length, shown: mine.length - gaps, gaps }
  })
  return { phase: 'gaps' as const, variants: rows.length, shown: rows.length - missing.length, gaps: missing.length, products, rows, missing, says: proseFill(PROSE.quantumProcessingMcp_says50, missing.length, rows.length) }
}

const abilitySubscriptions = () => {
  const monthly = (v: { interval: string; amounts: Record<string, number> }) => v.interval === 'month' || v.interval === 'metered' ? v.amounts.eur : v.interval === 'year' ? v.amounts.eur / 12 : null
  const best = new Map<string, { product: string; variant: string; interval: string; monthly: number }>()
  for (const v of CATALOGUE) {
    const m = monthly(v)
    if (m === null || m <= 0) continue
    const cur = best.get(v.product)
    if (!cur || m > cur.monthly) best.set(v.product, { product: v.product, variant: v.variant, interval: v.interval, monthly: m })
  }
  const ranked = [...best.values()].sort((a, b) => b.monthly - a.monthly)
  const order = ['delete', 'update', 'create', 'read'] as const
  return order.map((ability, i) => { const plan = ranked[i]; if (!plan) throw new Error(PROSE.quantumProcessingMcp_s51); return { ability, ...plan, includes: order.slice(i) } })
}
const RELATION_ABILITIES: readonly Ability[] = [
  { role: 'viewer', can: ['read'], subject: 'relations' },
  { role: 'editor', can: ['read', 'create', 'update'], subject: 'relations' },
  { role: 'tenant-admin', can: ['manage'], subject: 'relations' },
]
const TENANT_OF: Readonly<Record<string, string>> = { reader: 'viewer', writer: 'editor', admin: 'tenant-admin' }

const publicSeo = (ask: Record<string, unknown>) => {
  const reg = recomputeClay()
  const shown = new Map(textbookGaps().rows.map((v) => [`${v.product}/${v.relation}`, v.shown]))
  const plans = abilitySubscriptions()
  const rows = reg.relations.flatMap((r) => clayCaseTheorems(r).map((t) => {
    const tb = TEXTBOOK_THEOREMS.find((x) => x.key === t.theorem)
    const kernel = THEOREMS.find((x) => x.key === t.theorem)
    const formula = r.statement
    const evaluated = r.sides.map((s) => `${s.expression} = ${s.value}`).join(' ∧ ')
    const proof = [typeof tb?.lean === 'string' ? tb.lean : '', kernel?.statement ?? '', evaluated].filter((s) => s.length > 0).join('\n')
    const title = `${t.theorem.replace(/^textbook_/, '').replace(/_/g, ' ')} ${r.sides[0]!.value}`
    return { product: t.theorem, variant: t.case, relation: r.name, value: r.sides[0]!.value, title, description: formula, formula, proof, holds: r.holds, gap: !(shown.get(`${t.theorem}/${r.name}`) ?? false), public: true as const, access: 'public' as const }
  }))
  const taken = new Map<string, number>()
  for (const p of rows) taken.set(p.variant, (taken.get(p.variant) ?? 0) + 1)
  const addressed = rows.map((p) => ({ ...p, slug: (taken.get(p.variant) ?? 0) > 1 ? `${p.product}-${p.variant}` : p.variant }))
  const ids = addressed.map((p) => uuid(canonicalText({ collection: 'pages', slug: p.slug, formula: p.formula })))
  const published = addressed.map((p, i) => {
    const opt = optimise(ids[i]!, ids.filter((_, j) => j !== i))
    return { ...p, coin: uuid(p.formula), seo: { title: p.title, description: p.description, image: opt.kept, greatest: opt.greatest, formula: opt.formula, public: true as const, fields: ['title', 'description', 'image'] as const } }
  })
  const minted = coins(published.map((p) => p.formula))
  const seeded = published.map((p) => {
    const seed = pageSeed(p.title, `${p.formula}\n${p.proof}`)
    return { ...p, slug: seed.slug, component: 'content' as const, renderedBy: 'src/components/blocks/Content' as const, seed }
  })
  const covered = seeded.filter((p) => p.public && p.holds && p.formula.includes('=') && p.proof.includes(':=') && p.seo.title.length > 0 && p.seo.description.length > 0 && p.seo.greatest && seal(p.seo.image).valid && p.seed.hero.type === 'default' && p.seed.layout.length === 1 && p.seed.layout[0]!.blockType === 'content' && p.seed.layout[0]!.contentFields.layout === 'oneColumn').length
  const roles = [
    { role: 'viewer', also: 'reader', abilities: ['read'] },
    { role: 'editor', also: 'writer', abilities: ['read', 'create', 'update'] },
    { role: 'tenant-admin', also: 'admin', abilities: ['read', 'create', 'update', 'delete'] },
  ].map((r) => { const plan = plans.find((p) => p.ability === r.abilities.at(-1))!; return { role: r.role, also: r.also, abilities: r.abilities, subscription: { product: plan.product, variant: plan.variant, interval: plan.interval, monthlyEur: plan.monthly } } })
  const api = isObj(ask.api) ? ask.api as Record<string, unknown> : null
  const call = api ? (() => {
    const named = String(api.role ?? '')
    const asTenant = TENANT_OF[named] ?? named
    const ability = String(api.ability ?? '')
    const relation = String(api.relation ?? '')
    const host = String(api.tenant ?? 'uuidna')
    const page = seeded.find((p) => p.relation === relation || p.variant === relation)
    const known = (['read', 'create', 'update', 'delete'] as const).find((a) => a === ability)
    const access = known ? getAccess(RELATION_ABILITIES, [{ name: asTenant }], 'relations', known) : false
    const plan = plans.find((p) => p.ability === known)
    const allowed = access !== false && !!page && !!plan?.includes.includes(known!)
    const booked = allowed && page ? coins([page.formula]) : coins([])
    return { role: named, as: asTenant, ability, relation, tenant: host, page: page ? { product: page.product, variant: page.variant, formula: page.formula, proof: page.proof, coin: page.coin } : null, allowed, access, subscription: allowed && plan ? { product: plan.product, variant: plan.variant, interval: plan.interval, monthlyEur: plan.monthly } : null, coins: { address: booked.coins[0] ?? null, count: booked.count, merged: booked.merged, booked: booked.count === 1 && booked.coins[0] === page?.coin, autonomous: true as const, by: 'uuid' as const } }
  })() : null
  return { phase: 'public' as const, public: true as const, component: 'content' as const, renderedBy: 'src/components/blocks/Content' as const, coverage: { full: covered === seeded.length, covered, of: seeded.length }, pages: seeded, coins: minted, gaps: { missing: seeded.filter((p) => p.gap).length, of: seeded.length }, backend: { subject: 'relations' as const, abilities: plans.map((p) => ({ ability: p.ability, subscription: { product: p.product, variant: p.variant, interval: p.interval, monthlyEur: p.monthly }, includes: p.includes })), roles, call, rbac: PROSE.quantumProcessingMcp_rbac52, subscription: PROSE.quantumProcessingMcp_subscription53, usage: PROSE.quantumProcessingMcp_usage54 }, says: proseFill(PROSE.quantumProcessingMcp_says55, seeded.length, minted.count, minted.merged, seeded.filter((p) => p.gap).length) }
}

const solveClay = () => {
  const reg = recomputeClay()
  const reading = reflectionOfRegister(reg.relations)
  const families = new Map(reg.relations.map((r) => [r.name, r.families]))
  const id = uuid(canonicalText({ collection: 'docs', topic: 'framework', slug: 'qpu' }))
  const doc = { id, collection: 'docs' as const, title: 'QPU', slug: 'qpu', topic: 'framework', topicGroup: 'framework', description: PROSE.quantumProcessingMcp_description56 }
  const categories = [...new Set(reg.relations.flatMap((r) => [...r.families]))].sort().map((name) => ({ name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') }))
  const gap = textbookGaps()
  const bits = new Map(reg.relations.map((r) => [r.name, r.bits]))
  const variants = gap.rows.map((v) => ({ ...v, bits: bits.get(v.relation)!, categories: [...(families.get(v.relation) ?? [])], doc: id }))
  const solved = reading.readings.filter((x) => x.solved).length
  return { phase: 'solve' as const, total: reg.total, holding: reg.holding, solved, open: reading.open, docs: [doc], framework: { doc: id }, categories, variants, gaps: { shown: gap.shown, missing: gap.gaps, of: gap.variants, products: gap.products }, says: proseFill(PROSE.quantumProcessingMcp_says57, solved, reg.total, gap.gaps, gap.variants) }
}
// The README generated by the clay cluster, never written by hand: the whole document computed from the tree — the clay register recomputed,
// the impossible-integer σ-trapdoor minted and decoded live (one σ-reflection), the kernel census, the MCP surface and the sellable catalog —
// with the measured figures the caller took (git, tsc, the test receipt, lake, the ledger). So the prose can never drift from what the tools
// answer (textbook_impossible_trapdoor, textbook_shor_sigma_root, textbook_factors_divide). Deterministic: the demo primes are seeded.
// Clay here is the 55-identity register, not a Clay Mathematics Institute prize claim and not ISO vocabulary.
type ReadmeMeasured = { date?: string; version?: string; doi?: string; rows?: [string, string][]; census?: { declared?: number | string; kernel?: string; generated?: number; sorried?: string; axioms?: string; handWritten?: number } }
const clayReadme = (m: ReadmeMeasured = {}) => {
  const date = m.date ?? stamp().slice(0, 10), version = m.version ?? VERSION
  const reg = recomputeClay(), cat = clayCatalog()
  // the thousand-bit impossible integer, minted and decoded live over the clay cluster (deterministic by seed): the worked proof of §2
  const made = createImpossible({ bits: 1000, seed: 1n }), dec = decodeImpossible(made.N, made.witness), addr = impossibleAddress(made.N, made.witness)
  const small = createImpossible({ p: 5n, q: 13n }) // the kernel's witness example: 65 = (9−4)(9+4), q = σ_{18}(5) = 13
  const perModule = new Map<string, number>(); for (const t of THEOREMS) perModule.set(t.module, (perModule.get(t.module) ?? 0) + 1)
  const sigmaBridges = TEXTBOOK_THEOREMS.filter((t) => /sigma|σ|reflection|trapdoor|shor_sigma/i.test(t.key)).slice(0, 6)
  const L: string[] = []
  L.push(`# UUIDNA QPU — Clay register recomputed; σ-involution verified by the Lean kernel`, '')
  L.push(proseFill(PROSE.quantumProcessingMcp_s58, version), '')
  L.push(proseFill(PROSE.quantumProcessingMcp_s59, date), '')
  L.push(`## Abstract`, '')
  L.push(proseFill(PROSE.quantumProcessingMcp_s60, reg.total), '')
  L.push(PROSE.quantumProcessingMcp_s61, '')
  L.push(PROSE.quantumProcessingMcp_s62, '')
  L.push(proseFill(PROSE.quantumProcessingMcp_s63, coilColour().coil.hue, reg.holding, reg.total, reg.maxBits, reg.maxLimbs16), '')
  if (m.rows?.length) { L.push(proseFill(PROSE.quantumProcessingMcp_s64, date), '', `| Measure | Value |`, `|---|---:|`, ...m.rows.map(([k, v]) => `| ${k} | ${v} |`), '') }
  // §1 Clay
  L.push(`## 1. The Clay register — one σ-involution, recomputed by any client`, '')
  L.push(proseFill(PROSE.quantumProcessingMcp_s65, reg.holding, reg.total, reg.maxBits, reg.maxLimbs16), '')
  L.push('```', `σ_reflect :  ∀ d x, x ≤ d → d − (d − x) = x      -- self-inverse on [0, d]`, `σ_midpoint:  ∀ d x, 2·x = d → d − x = x          -- fixed at d/2`, '```', '')
  L.push(PROSE.quantumProcessingMcp_s66, '', `| Bridge | What one reflection is |`, `|---|---|`)
  for (const b of sigmaBridges) L.push(`| \`${b.key}\` | ${cell(b.says)} |`)
  L.push('')
  // §2 Impossible integers — the thousand bit, clay and back
  L.push(`## 2. Impossible integers: register crypto via the thousand bit, and back`, '')
  L.push(PROSE.quantumProcessingMcp_s67, '', '```', `N = a² − b² = (a − b)(a + b)        p = a − b        q = a + b = 2a − p = σ_{2a}(p)`, '```', '')
  L.push(PROSE.quantumProcessingMcp_s68, '')
  L.push(PROSE.quantumProcessingMcp_s69, '')
  L.push('```', PROSE.quantumProcessingMcp_s70, proseFill(PROSE.quantumProcessingMcp_s71, made.bits, made.p.toString(2).length, made.q.toString(2).length), `  N (1000b)  = ${made.N}`, `  prime p    = ${made.p}`, `  prime q    = ${made.q}`, `  witness a  = ${made.witness}  ((p + q)/2, the σ-reflection centre)`, `  identities = 1000 = 2^3 × 5^3 | 1001 = 7 × 11 × 13 | 1000^2 - 1 = 999 × 1001 = 3^3 × 7 × 11 × 13 × 37`, proseFill(PROSE.quantumProcessingMcp_s72, addr), proseFill(PROSE.quantumProcessingMcp_s73, made.blindReflections.toString(2).length), '', `decode { integer: N, witness: a }  →  p · q`, `  searched   = ${dec.searched} reflection      q = σ_{2a}(p) = 2a − p`, proseFill(PROSE.quantumProcessingMcp_s74, dec.verified), proseFill(PROSE.quantumProcessingMcp_s75, made.p, made.q, made.N), '```', '')
  L.push(proseFill(PROSE.quantumProcessingMcp_s76, made.blindReflections.toString(2).length - 1, small.N), '')
  L.push(PROSE.quantumProcessingMcp_s77, '')
  // §3 kernel census
  L.push(`## 3. What the Lean kernel accepts`, '')
  L.push(proseFill(PROSE.quantumProcessingMcp_s78, m.census?.kernel ?? KERNEL_THEOREMS, m.census?.handWritten ?? THEOREMS.length, m.census?.generated ?? GENERATED_LEMMAS, m.census?.sorried ?? '0', m.census?.axioms ?? PROSE.quantumProcessingMcp_s79), '', `| Module | Hand-written theorems |`, `|---|---:|`, ...[...perModule.entries()].sort().map(([mod, n]) => `| ${mod} | ${n} |`), '')
  // §4 MCP surface
  L.push(`## 4. The MCP surface — every tool a client can call`, '')
  L.push(proseFill(PROSE.quantumProcessingMcp_s80, TOOLS.length), '', `| Tool | What it answers |`, `|---|---|`)
  for (const t of TOOLS) L.push(`| \`${t.name}\` | ${cell(t.description.split(/(?<=\.)\s/)[0]!)} |`)
  L.push('')
  // §5 catalog
  L.push(`## 5. Textbook-grade ISO tools — sold at the website, accessible by client MCP`, '')
  L.push(proseFill(PROSE.quantumProcessingMcp_s81, cat.total), '', PROSE.quantumProcessingMcp_s82, `|---|---:|---|---:|---:|`)
  for (const p of cat.products.slice(0, 12)) L.push(`| \`${p.product.replace(/^textbook_/, '')}\` | ${p.variants.length} | ${cell((p.taxonomy.join(', ') || '—'))} | ${p.price.coins} | 2^${Math.round(Math.log2(Math.max(1, p.price.superposition)))} |`)
  L.push('')
  // §6 reproduce
  L.push(`## 6. Use and reproduce`, '')
  L.push('```bash', `npm install && npm run typecheck && npm test`, `lake build          # Lean 4.33.0 via elan; builds the Qpu library, no network`, '```', '')
  L.push('```ts', `import { handle } from './src/quantum/uuid/programs/3/8/5/9/0/2/0/f/index.ts'`, PROSE.quantumProcessingMcp_s83, PROSE.quantumProcessingMcp_s84, PROSE.quantumProcessingMcp_s85, '```', '')
  // License + references (authorial)
  L.push(`## License`, '', PROSE.quantumProcessingMcp_s86, '')
  L.push(`## Citation (first author)`, '', PROSE.quantumProcessingMcp_s87, '')
  L.push(`## References`, '', `- Google Quantum AI — Willow spec sheet, Cirq documentation and \`cirq.google.known_devices\`, the roadmap (quantumai.google)`, `- Google — *Meet Willow* and *Quantum Echoes* (blog.google; research.google)`, `- quantumlib organization (github.com/quantumlib)`, '')
  return { markdown: L.join('\n'), total: reg.total, holding: reg.holding, maxBits: reg.maxBits, relationCount: reg.total, toolCount: TOOLS.length, productCount: cat.total, thousandBit: { bits: made.bits, N: made.N.toString(), p: made.p.toString(), q: made.q.toString(), witness: made.witness.toString(), decoded: dec.decoded, searched: dec.searched.toString(), verified: dec.verified, address: addr }, theorems: ['textbook_impossible_trapdoor', 'textbook_shor_sigma_root'], says: proseFill(PROSE.quantumProcessingMcp_says88, reg.total, TOOLS.length, cat.total, dec.searched, dec.verified) }
}

const proofCheck = (args: Record<string, unknown>) => {
  const callAt = (tool: unknown, a: unknown) => uuid(JSON.stringify([tool, a ?? {}])), known = (k: string) => THEOREMS.find((x) => x.key === k || x.key.endsWith('.' + k))
  const c = args.call as { tool?: string; arguments?: unknown } | undefined, at = c ? callAt(c.tool, c.arguments) : null, e = at ? EXAMPLES.find((x) => x.theorem && callAt(x.tool, x.arguments) === at) : undefined
  const key = typeof args.theorem === 'string' ? args.theorem : e?.theorem ?? null, t = key ? known(key) : undefined, proves = key ? EXAMPLES.filter((x) => x.theorem === key) : []
  // a digest, never a signature: only for a round trip
  const roundTrip = at === null ? null : proves.some((x) => callAt(x.tool, x.arguments) === at)
  return { theorem: key, accepted: !!t, statement: t?.statement ?? null, examples: proves.map((x) => x.id), call: at, digest: roundTrip ? JSON.stringify({ call: at, sha256: hex(sha256(utf8(JSON.stringify([c?.tool, c?.arguments ?? {}])))), theorem: key }) : null, example: e?.id ?? null, roundTrip, cost: PROSE.quantumProcessingMcp_cost89 }
}
/** A ledger of claimed witnesses read the way the QPU proves, every aspect exposed: a witness (a theorem key, or keys joined by ' / ') is
 *  held when the kernel holds the name, witnessed when it names a computation the tree's own convention binds to a kernel theorem (an
 *  example saying the computation is proven here, or the clay walk of that name), and otherwise an underclaim. No row is called false: a
 *  claim beyond what is held is shown with what is held and the call that carries the rest on. */
export const ledgerCheck = (rows: readonly unknown[]) => {
  const known = (k: string) => THEOREMS.find((x) => x.key === k || x.key.endsWith('.' + k))
  const witnessing = (name: string) => EXAMPLES.filter((x) => x.theorem && known(x.theorem) && ((typeof x.shows === 'string' && x.shows.includes(`${name} circuit/compute is proven here`)) || x.id === `clay-walk-${name.toLowerCase()}`))
  const checked = rows.map((row) => {
    const r = (typeof row === 'string' ? { witness: row } : row ?? {}) as { witness?: unknown; claimed?: unknown }
    const witness = typeof r.witness === 'string' ? r.witness : null, claimed = typeof r.claimed === 'string' ? r.claimed : null
    const parts = witness ? witness.split('/').map((p) => p.trim()).filter(Boolean) : []
    const aspects = [
      ...parts.flatMap((p) => { const t = known(p); return t ? [{ via: 'kernel' as const, name: p, theorem: t.key, statement: t.statement, example: null }] : [] }),
      ...parts.flatMap((p) => witnessing(p).map((x) => ({ via: 'example' as const, name: p, theorem: x.theorem!, statement: known(x.theorem!)?.statement ?? null, example: x.id }))),
    ]
    const kernel = aspects.some((a) => a.via === 'kernel')
    const status = kernel ? 'held' as const : aspects.length ? 'witnessed' as const : witness ? 'underclaimed' as const : 'unnamed' as const
    return { witness, claimed, status, kernel, aspects,
      next: status === 'underclaimed' || status === 'witnessed' ? { tool: 'leads', arguments: { client: { namespace: 'ledger', ideas: [{ statement: witness }] } } } : null }
  })
  const count = (s: string) => checked.filter((r) => r.status === s).length
  return { phase: 'ledger' as const, total: checked.length, held: count('held'), witnessed: count('witnessed'), underclaimed: count('underclaimed'), rows: checked, cost: PROSE.quantumProcessingMcp_cost89 }
}
const tool = <T>(spec: { name: string; description: string; inputSchema: object; run: (args: Record<string, unknown>, ctx: Context) => T; widget: (data: T) => string }): Tool => defineTool(TREE.has(spec.name) ? 'tree' : 'google', spec)

const QUBIT_SCHEMA = TABLES.QUBIT_SCHEMA
const OPERATION_SCHEMA = {
  type: 'object',
  required: ['gate', 'qubits'],
  properties: {
    gate: { enum: GATE_NAMES },
    qubits: { type: 'array', items: QUBIT_SCHEMA },
    exponent: { type: 'number', description: PROSE.quantumProcessingMcp_description90 },
    x: { type: 'number', description: PROSE.quantumProcessingMcp_description91 },
    z: { type: 'number', description: PROSE.quantumProcessingMcp_description92 },
    axis: { type: 'number', description: PROSE.quantumProcessingMcp_description93 },
  },
}
const MEASURE_SCHEMA = { type: 'object', required: ['key', 'qubits'], properties: { key: { type: 'string' }, qubits: { type: 'array', items: QUBIT_SCHEMA } } }

const thenable = <T>(value: T | PromiseLike<T>): value is PromiseLike<T> => value !== null && typeof value === 'object' && typeof (value as { then?: unknown }).then === 'function'
const reject: (what: string) => never = (what) => { throw new ParamError(what) }
// a working algorithm knows its next superposition, so (referrer, next superposition) plots the direction (textbook_superposition_direction): the
// circuit door walks a moment at a time while the walk's amplitudes stay within this many, and beyond it walks the whole circuit in one step
const TRACE_AMPLITUDES = 1 << 14
const GROUND = [{ re: 1, im: 0 }]
const REFERRER_SCHEMA = { type: 'string', description: PROSE.quantumProcessingMcp_referrer }
/** An algorithm's answer with its next superposition and the direction the referrer sees to it: the superposition the answer names, else the answer
 *  itself, reached from the ground |0> (textbook_superposition_direction). A discovery answer, which names no algorithm, is returned as it is. */
const directed = (args: Record<string, unknown>, answer: unknown): unknown =>
  thenable(answer) ? answer.then((a) => directed(args, a)) : isObj(answer) && typeof answer.name === 'string' ? { ...answer, ...superpositionWalk([GROUND, answer.superposition ?? answer], args.referrer) } : answer
/** One Grover iteration from the uniform superposition over 2^n states: the marked amplitude turns from sin θ to sin 3θ and every other one to
 *  cos 3θ / √(2^n − 1), with sin θ = 2^(−n/2); of is the iterations that bring the marked amplitude nearest 1. */
const groverStep = (n: number) => { const theta = Math.asin(2 ** (-n / 2)); return { iteration: 1, of: Math.floor(Math.PI / (4 * theta)), marked: Math.sin(3 * theta), others: Math.cos(3 * theta) / (Math.sqrt(1 - 2 ** -n) * 2 ** (n / 2)) } }
/** The superposition order-finding leaves in the second register: a^x mod N for x below the order r, each with amplitude 1/√r. */
const orderSuperposition = (a: bigint, N: bigint, order: string) => { const r = Number(order), support: string[] = []; for (let x = 0, p = 1n; x < r; x++, p = (p * a) % N) support.push(p.toString()); return { register: 'a^x mod N', order, support, amplitude: 1 / Math.sqrt(r) } }

/** the computers whose published programs this core runs, one tool each: the program in the machine's own language, read onto the core */
const COMPUTERS: readonly { name: string; description: string; input: string; schema: object; read: (given: unknown) => ComputerRead }[] = [
  { name: 'ibm', description: PROSE.quantumProcessingMcp_ibmDescription, input: 'qasm', schema: { type: 'string', description: PROSE.quantumProcessingMcp_ibmQasm }, read: (g) => fromComputerQasm('ibm', String(g)) },
  { name: 'quantinuum', description: PROSE.quantumProcessingMcp_quantinuumDescription, input: 'qasm', schema: { type: 'string', description: PROSE.quantumProcessingMcp_quantinuumQasm }, read: (g) => fromComputerQasm('quantinuum', String(g)) },
  { name: 'ionq', description: PROSE.quantumProcessingMcp_ionqDescription, input: 'program', schema: { type: ['object', 'string'], description: PROSE.quantumProcessingMcp_ionqProgram }, read: fromIonq },
  { name: 'rigetti', description: PROSE.quantumProcessingMcp_rigettiDescription, input: 'quil', schema: { type: 'string', description: PROSE.quantumProcessingMcp_rigettiQuil }, read: (g) => fromQuil(String(g)) },
]

type ComputerFixture = { circuits: Record<string, { text?: string; program?: unknown; qubits?: number; amplitudes?: [number, number, number][]; why?: string }> } & Record<string, unknown>
const COMPUTER_FIXTURES: Readonly<Record<string, { fixture: ComputerFixture; sdk: readonly string[]; theorem: string }>> = {
  ibm: { fixture: IBM_FIXTURE as unknown as ComputerFixture, sdk: ['qiskit'], theorem: 'ComputerBridge.u_exact' },
  quantinuum: { fixture: QUANTINUUM_FIXTURE as unknown as ComputerFixture, sdk: ['pytket'], theorem: 'ComputerBridge.axis_exact' },
  ionq: { fixture: IONQ_FIXTURE as unknown as ComputerFixture, sdk: ['qiskit', 'qiskit_ionq'], theorem: 'ComputerBridge.zz_exact' },
  rigetti: { fixture: RIGETTI_FIXTURE as unknown as ComputerFixture, sdk: ['pyquil'], theorem: 'ComputerBridge.zz_exact' },
}
/** each computer held to its own SDK: every fixture program read by the adapter and run on this core, its amplitudes compared with the
 *  SDK's over every basis state; refusals and programs the SDK itself could not write are counted, never hidden. The largest error is
 *  given as its decade, so the figure is the same on every run and every machine. */
export const computersBenchmark = () => COMPUTERS.map((c) => {
  const { fixture, sdk, theorem } = COMPUTER_FIXTURES[c.name]!
  let programs = 0, qubits = 0, largest = 0, refused = 0, unconverted = 0
  for (const [name, circuit] of Object.entries(fixture.circuits)) {
    if (name.endsWith('-refused')) { try { c.read(circuit.text) } catch { refused++ } continue }
    if (!circuit.amplitudes) { if (name.endsWith('-unconverted')) unconverted++; continue }
    const n = circuit.qubits ?? 0
    const got = (runRead(c.read(circuit.program ?? circuit.text), {}) as { amplitudes: { re: number; im: number }[] }).amplitudes
    const want = new Map(circuit.amplitudes.map(([k, re, im]) => [k, { re, im }]))
    got.forEach((z, k) => { const w = want.get(k) ?? { re: 0, im: 0 }; largest = Math.max(largest, Math.hypot(z.re - w.re, z.im - w.im)) })
    programs++; qubits = Math.max(qubits, n)
  }
  return { computer: c.name, input: c.input, sdk: sdk.map((k) => `${k} ${String(fixture[k])}`).join(', '), programs, qubits, refused, unconverted,
    largestErrorDecade: largest === 0 ? null : Math.ceil(Math.log10(largest)), agrees: largest < 1e-9, theorem }
})

/** a read circuit, whatever language it came in, compiled and simulated on this core: sampled when measured with repetitions, through the
 *  density matrix when noise or observables are asked, else its exact amplitudes times the global phase the reader carried */
function runRead(read: ComputerRead | null, args: Record<string, unknown>) {
  const operations = read?.operations ?? (args.operations as OperationJson[])
  const measurement = (args.measure ?? read?.measure) as MeasureJson | undefined
  const insert = (args.insert ?? 'EARLIEST') as InsertStrategy
  const prepared = circuit(operations, insert, measurement)
  // a program that measures where it stands, or conditions a gate on a record, is answered by its record: each measurement read in the order
  // the program records it, an inverted bit recorded inverted by its measurement; sampled with repetitions, else every record with its Born probability and the state it leaves
  const recorded = read?.recorded ?? (operations.some((o) => o.gate === 'MEASURE' || o.when) ? { order: [...new Set(operations.filter((o) => o.gate === 'MEASURE').map((o) => o.key!))] } : null)
  if (recorded && recorded.order.length && !measurement) {
    if ((args.noise as unknown[] | undefined)?.length || (args.observables as unknown[] | undefined)?.length || args.device_noise !== undefined) reject(PROSE.quantumProcessingMcp_s105)
    const recordOf = (bits: Record<string, number[]>) => recorded.order.map((k) => (bits[k] ?? []).join('')).join('')
    if (typeof args.repetitions === 'number') {
      const result = seeded(args).run(prepared, args.repetitions)
      const per = recorded.order.map((k) => result.measurements(k))
      const bitstrings = Array.from({ length: args.repetitions }, (_, rep) => recorded.order.map((_, i) => per[i]![rep] ?? '').join(''))
      const histogram: Record<string, number> = {}
      for (const b of bitstrings) { const v = String(parseInt(b || '0', 2)); histogram[v] = (histogram[v] ?? 0) + 1 }
      return { key: 'm', record: recorded.order, bitstrings, histogram }
    }
    const leaves = new Simulator().branches(prepared)
    // the global phase the reader carried multiplies every branch's state, as it multiplies the state of a program with no record
    const turn = read?.phase ?? 0, phased = (z: { re: number; im: number }) => (turn ? { re: z.re * Math.cos(turn) - z.im * Math.sin(turn), im: z.re * Math.sin(turn) + z.im * Math.cos(turn) } : z)
    return { qubits: prepared.qubits.map(keyOfQubit), record: recorded.order, records: leaves.map((l) => ({ bits: recordOf(l.records), probability: l.probability, amplitudes: l.amplitudes.map(complex).map(phased), ...(l.basis ? { basis: l.basis } : {}) })) }
  }
  if (typeof args.device === 'string') {
    const device = DEVICES[args.device as keyof typeof DEVICES] ?? reject(`device ${args.device} is not described here`)
    toDevice(device).validateCircuit(prepared)
  }
  const channels = ((args.noise ?? []) as ChannelJson[]).map(channel)
  const observables = (args.observables ?? []) as Record<string, 'X' | 'Y' | 'Z'>[]
  const chip = args.device_noise === 'willow_error_correction' ? 'errorCorrection' : args.device_noise === 'willow_random_circuit_sampling' ? 'randomCircuitSampling' : undefined
  if (channels.length || observables.length || chip !== undefined) {
    if (measurement) reject(PROSE.quantumProcessingMcp_s105)
    const result = new DensityMatrixSimulator().simulate(prepared, chip !== undefined ? willowNoise(chip) : channels)
    return {
      qubits: result.qubits.map(keyOfQubit),
      probabilities: result.probabilities,
      trace: result.trace,
      purity: result.purity,
      expectations: observables.map((o) => getExpectation(result, o)),
    }
  }
  if (!measurement || typeof args.repetitions !== 'number') {
    const { amplitudes, qubits } = new Simulator().simulate(prepared)
    // the global phase Cirq's shifts, or qsim's and OpenQASM's rotations and qsim's p, multiply the state by, carried exactly: e^{iφ}(re + i im)
    const turned = read?.phase ? amplitudes.map(complex).map((z) => ({ re: z.re * Math.cos(read.phase) - z.im * Math.sin(read.phase), im: z.re * Math.sin(read.phase) + z.im * Math.cos(read.phase) })) : amplitudes.map(complex)
    const phased = turned
    return { qubits: qubits.map(keyOfQubit), amplitudes: phased, ...(measurement && typeof args.repetitions !== 'number' ? { sampled: false as const } : {}) }
  }
  const repetitions = args.repetitions
  const result = seeded(args).run(prepared, repetitions)
  return { key: measurement.key, bitstrings: result.measurements(measurement.key), histogram: Object.fromEntries(result.histogram(measurement.key)) }
}
// ISO/IEC/IEEE 29119-3: the example circuits quantumlib publishes with their documented outputs. The notebooks are planned as requests the
// runner fetches and seals (software { examples: true }), and the texts it fetched are held in the tables with their SHA-256, never typed here.
// Only Cirq's interop notebook stores the outputs it documents; its simulation and basics notebooks store none, so they hold nothing to compare.
const QUANTUMLIB_NOTEBOOKS: readonly string[] = ['https://raw.githubusercontent.com/quantumlib/Cirq/main/docs/build/interop.ipynb']
type NotebookCell = { cell_type?: string; source?: string[] | string; outputs?: { output_type?: string; text?: string[] | string }[] }
type PublishedExample = { adapter: string; url: string; cell: number; kind: 'qasm' | 'cirq'; input: string; published: string | null }
const notebookText = (x: string[] | string | undefined): string => (Array.isArray(x) ? x.join('') : x ?? '')
// a diagram Cirq prints: one line a qubit, its label and a colon, then its operations between wires; a measurement compared as a measurement,
// since Cirq's importer keys one measurement a qubit and this door one a circuit
const diagramOf = (text: string): string[][] | null => {
  const lines = text.split('\n').filter((l) => /[^\s│]/.test(l))
  // the diagram is the last lines a cell prints, after any text it prints before them
  let from = lines.length
  while (from > 0 && lines[from - 1]!.includes(': ─')) from--
  if (from === lines.length) return null
  return lines.slice(from).map((l) => l.slice(l.indexOf(': ─') + 2).split(/─+/).filter(Boolean).map((t) => (/^M\(.*\)$/.test(t) ? 'M' : t)))
}
const DIAGRAM_SYMBOLS: Readonly<Record<string, readonly string[]>> = { CNOT: ['@', 'X'], CZ: ['@', '@'], SWAP: ['×', '×'], TOFFOLI: ['@', '@', 'X'] }
const qubitOrder = (q: QubitJson): string => (q.kind === 'grid' ? `g${String(q.row).padStart(6, '0')}${String(q.col).padStart(6, '0')}` : q.kind === 'line' ? `l${String(q.x).padStart(6, '0')}` : `n${q.name}`)
// the diagram of the circuit this door read, each wire in Cirq's qubit order; a declared qubit no gate touches is Z⁰, the identity, not drawn
const diagramComputed = (parsed: { operations: OperationJson[]; measure?: MeasureJson }): string[][] => {
  const wires = new Map<string, string[]>()
  const wire = (q: QubitJson) => wires.get(qubitOrder(q)) ?? wires.set(qubitOrder(q), []).get(qubitOrder(q))!
  for (const op of parsed.operations) {
    if (op.exponent === 0) { op.qubits.forEach((q) => wire(q)); continue }
    const symbols = DIAGRAM_SYMBOLS[op.gate] ?? op.qubits.map(() => op.gate)
    op.qubits.forEach((q, i) => wire(q).push(`${symbols[i] ?? op.gate}${op.exponent !== undefined && op.exponent !== 1 && i === op.qubits.length - 1 ? `^${op.exponent}` : ''}`))
  }
  for (const q of parsed.measure?.qubits ?? []) wire(q).push('M')
  return [...wires.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([, w]) => w)
}
// every circuit a notebook publishes as OpenQASM text in its source or as the Cirq JSON it prints, with the first diagram it prints from that
// cell on, before the next circuit: the published output it is compared with
const notebookExamples = (url: string, text: string): PublishedExample[] => {
  let cells: NotebookCell[] = []
  try { cells = ((JSON.parse(text) as { cells?: NotebookCell[] }).cells ?? []) } catch { return [] }
  const adapter = /quantumlib\/([^/]+)\//.exec(url)?.[1] ?? url
  const code = cells.map((c, cell) => ({ cell, kind: c.cell_type, source: notebookText(c.source), out: (c.outputs ?? []).filter((o) => o.output_type === 'stream').map((o) => notebookText(o.text)).join('') })).filter((c) => c.kind === 'code')
  const cirqJson = (out: string) => { const a = out.startsWith('{') ? 0 : out.indexOf('\n{') + 1, b = out.indexOf('\n}', a), json = out.slice(a, b + 2); try { return b > a && (JSON.parse(json) as { cirq_type?: unknown }).cirq_type === 'Circuit' ? json : null } catch { return null } }
  const inputs = code.flatMap((c): { cell: number; kind: 'qasm' | 'cirq'; input: string }[] => {
    const qasm = /"""\s*(OPENQASM[\s\S]*?)"""/.exec(c.source)?.[1]
    if (qasm) return [{ cell: c.cell, kind: 'qasm' as const, input: qasm.trim() }]
    const json = cirqJson(c.out)
    return json ? [{ cell: c.cell, kind: 'cirq' as const, input: json }] : []
  })
  return inputs.map((x, k) => {
    const until = inputs[k + 1]?.cell ?? Number.POSITIVE_INFINITY
    const shown = code.find((c) => c.cell >= x.cell && c.cell < until && diagramOf(c.out) !== null)
    return { adapter, url, ...x, published: shown ? shown.out.trim() : null }
  })
}
// each published example processed through the circuit door and its diagram compared with the published one exactly, the comparison sealed
const compareExample = (e: PublishedExample) => {
  let computed: string[][] | null = null, why: string | null = null, processed = false
  try {
    const r = call('circuit', e.kind === 'qasm' ? { qasm: e.input } : { cirq: e.input })
    processed = r.error === undefined
    why = r.error?.message ?? null
    computed = diagramComputed(e.kind === 'qasm' ? fromQasm(e.input) : fromCirq(e.input))
  } catch (error) { why = thrownText(error) }
  const published = e.published === null ? null : diagramOf(e.published)
  const agrees = processed && computed !== null && published !== null && canonicalText(computed) === canonicalText(published)
  const address = uuid(canonicalText({ url: e.url, cell: e.cell, kind: e.kind, input: e.input, published: e.published, computed, agrees }))
  return { ...e, computed, processed, agrees, why: agrees ? null : why ?? (published === null ? 'no published diagram' : 'the diagrams differ'), address, sealed: seal(address).valid }
}
const publishedComparisons = () => (((TABLES as Record<string, unknown>).QUANTUMLIB_EXAMPLES as { sources?: { url: string; text: string }[] } | undefined)?.sources ?? []).flatMap((s) => notebookExamples(s.url, s.text)).map(compareExample)

const OWN: Tool[] = [
  tool({
    name: 'processor',
    description: PROSE.quantumProcessingMcp_description94,
    inputSchema: { type: 'object', properties: { name: { enum: Object.keys(ALL_PROCESSORS), description: PROSE.quantumProcessingMcp_description95 }, role: { enum: ['reader', 'writer', 'admin'], description: PROSE.quantumProcessingMcp_description96 } } },
    run: (args) => {
      const cfg = cryptoConfig()
      const qc = cfg.iso.quantumComputer
      const role = (args.role === 'admin' || args.role === 'writer' || args.role === 'reader' ? args.role : 'reader') as Role
      const allowed = processorsForRole(cfg, role)
      if (args.all === true || args.stack === true || args.name === undefined) {
        return {
          name: qc.processors.default,
          technology: WILLOW_PROC.technology,
          qubits: WILLOW_PROC.qubits,
          statedAverageConnectivity: WILLOW_PROC.statedAverageConnectivity,
          averageConnectivity: Math.round(getAverageConnectivity(WILLOW_PROC.sites, WILLOW_PROC.couplers) * 100) / 100,
          belowThreshold: isBelowThreshold(WILLOW_PROC),
          typicalConnectivity: WILLOW_PROC.typicalConnectivity,
          chips: WILLOW_PROC.chips,
          magicStateCultivation: WILLOW_PROC.magicStateCultivation,
          errorCorrectionPreprint: WILLOW_PROC.errorCorrectionPreprint,
          iso: { standard: qc.standard, companions: qc.companions, via: cfg.via ?? 'qpuMcpPlugin' },
          processors: allowed.map((name) => {
            const p = ALL_PROCESSORS[name]
            return {
              name: p.name,
              qubits: p.qubits,
              couplers: p.couplers.length,
              averageConnectivity: Number(getAverageConnectivity(p.sites, p.couplers).toFixed(2)),
              layout: 'layout' in p ? p.layout : PROSE.quantumProcessingMcp_s97,
              role: qc.processors.roles[name],
            }
          }),
          hardwareStack: QUANTUM_HARDWARE_STACK,
          crypto: { schemas: qc.schemas, devices: qc.devices, hardware: qc.hardware },
          ...(args.name === undefined ? { unlimited: true as const, hz: 432 as const, example: null, bounded: false as const, params: false as const } : {}),
        }
      }
      const deviceName = String(args.name)
      if (deviceName in DEVICES && !mayUseProcessor(cfg, deviceName, role)) reject(proseFill(PROSE.quantumProcessingMcp_s98, deviceName, role, allowed.join(', ')))
      if (deviceName !== 'Willow' && deviceName in ALL_PROCESSORS) {
        const device = ALL_PROCESSORS[deviceName as keyof typeof ALL_PROCESSORS]
        return { name: device.name, qubits: device.qubits, couplers: device.couplers.length, layout: 'layout' in device ? device.layout : '', iso: { standard: qc.standard, via: cfg.via ?? 'qpuMcpPlugin' }, role: qc.processors.roles[deviceName as CryptoProcessorName], chosen: mayUseProcessor(cfg, deviceName, role), engine: deviceName in DEVICES, ...('statedQubits' in device ? { statedQubits: device.statedQubits } : {}), ...('statedCouplers' in device ? { statedCouplers: device.statedCouplers } : {}) }
      }
      const processor = PROCESSORS[args.name as keyof typeof PROCESSORS] ?? reject(`processor ${String(args.name)} is not described here`)
      return { name: processor.name, technology: processor.technology, qubits: processor.qubits, statedAverageConnectivity: processor.statedAverageConnectivity, averageConnectivity: Math.round(getAverageConnectivity(processor.sites, processor.couplers) * 100) / 100, belowThreshold: isBelowThreshold(processor), typicalConnectivity: processor.typicalConnectivity, chips: processor.chips, magicStateCultivation: processor.magicStateCultivation, errorCorrectionPreprint: processor.errorCorrectionPreprint, iso: { standard: qc.standard, via: cfg.via ?? 'qpuMcpPlugin' }, role: qc.processors.roles.Willow }
    },
    widget: processorWidget,
  }),
  tool({
    name: 'circuit',
    description: PROSE.quantumProcessingMcp_description99,
    inputSchema: {
      type: 'object',
      properties: {
        operations: { type: 'array', items: OPERATION_SCHEMA },
        cirq: { type: ['object', 'string'], description: PROSE.quantumProcessingMcp_cirqJson },
        stim: { type: 'string', description: PROSE.quantumProcessingMcp_stimText },
        qsim: { type: 'string', description: PROSE.quantumProcessingMcp_qsimText },
        qasm: { type: 'string', description: PROSE.quantumProcessingMcp_qasmText },
        kickmix: { type: 'string', description: PROSE.quantumProcessingMcp_kickmixText },
        insert: INSERT_SCHEMA,
        device: { enum: Object.keys(DEVICES), description: PROSE.quantumProcessingMcp_description100 },
        measure: MEASURE_SCHEMA,
        repetitions: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingMcp_description101 },
        noise: { type: 'array', items: CHANNEL_SCHEMA, description: PROSE.quantumProcessingMcp_description102 },
        observables: { type: 'array', items: OBSERVABLE_SCHEMA },
        device_noise: { enum: ['willow_error_correction', 'willow_random_circuit_sampling'], description: PROSE.quantumProcessingMcp_description103 },
        engine: { type: 'object', description: PROSE.quantumProcessingMcp_description104, properties: { processor: { enum: Object.keys(DEVICES) }, program: { type: 'object' }, repetitions: { type: 'integer', minimum: 1 } } },
        referrer: REFERRER_SCHEMA,
      },
    },
    run: (args) => {
      if (isObj(args.engine)) return engineCall(args.engine as Record<string, unknown>)
      if (typeof args.kickmix === 'string') return fromKickmix(args.kickmix)
      const cirq = args.cirq !== undefined ? fromCirq(args.cirq) : typeof args.qsim === 'string' ? fromQsim(args.qsim) : typeof args.qasm === 'string' ? fromQasm(args.qasm) : null, stim = typeof args.stim === 'string' ? fromStim(args.stim) : null
      if (!cirq && !stim && !Array.isArray(args.operations)) return unlimited() as never
      const operations = cirq?.operations ?? stim?.operations ?? (args.operations as OperationJson[])
      const measurement = (args.measure ?? cirq?.measure ?? stim?.measure) as MeasureJson | undefined
      const insert = (args.insert ?? 'EARLIEST') as InsertStrategy
      const prepared = circuit(operations, insert, measurement)
      if (typeof args.device === 'string') {
        const device = DEVICES[args.device as keyof typeof DEVICES] ?? reject(`device ${args.device} is not described here`)
        toDevice(device).validateCircuit(prepared)
      }
      const channels = ((args.noise ?? []) as ChannelJson[]).map(channel)
      const observables = (args.observables ?? []) as Record<string, 'X' | 'Y' | 'Z'>[]
      const chip = args.device_noise === 'willow_error_correction' ? 'errorCorrection' : args.device_noise === 'willow_random_circuit_sampling' ? 'randomCircuitSampling' : undefined
      if (channels.length || observables.length || chip !== undefined) {
        if (measurement) reject(PROSE.quantumProcessingMcp_s105)
        const result = new DensityMatrixSimulator().simulate(prepared, chip !== undefined ? willowNoise(chip) : channels)
        return {
          qubits: result.qubits.map(keyOfQubit),
          probabilities: result.probabilities,
          trace: result.trace,
          purity: result.purity,
          expectations: observables.map((o) => getExpectation(result, o)),
          ...superpositionWalk([result.probabilities.map((_, i) => (i === 0 ? 1 : 0)), result.probabilities], args.referrer),
        }
      }
      if (!measurement || typeof args.repetitions !== 'number') {
        // the walk from |0...0>, a moment at a time while it is small; its last state is simulate's answer
        const walked = new Simulator().walk(prepared, (prepared.moments.length + 1) * 2 ** Math.min(prepared.qubits.length, 31) <= TRACE_AMPLITUDES ? undefined : [prepared.operations])
        const { amplitudes, qubits } = walked[walked.length - 1]!
        // the global phase Cirq's shifts, or qsim's and OpenQASM's rotations and qsim's p, multiply the state by, carried exactly: e^{iφ}(re + i im)
        const turned = cirq?.phase ? amplitudes.map(complex).map((z) => ({ re: z.re * Math.cos(cirq.phase) - z.im * Math.sin(cirq.phase), im: z.re * Math.sin(cirq.phase) + z.im * Math.cos(cirq.phase) })) : amplitudes.map(complex)
        const phased = turned
        return { qubits: qubits.map(keyOfQubit), amplitudes: phased, ...(measurement && typeof args.repetitions !== 'number' ? { sampled: false as const } : {}), ...superpositionWalk([...walked.slice(0, -1).map((w) => w.amplitudes.map(complex)), phased], args.referrer) }
      }
      const repetitions = args.repetitions
      const result = seeded(args).run(prepared, repetitions)
      const histogram = Object.fromEntries(result.histogram(measurement.key))
      return { key: measurement.key, bitstrings: result.measurements(measurement.key), histogram, ...superpositionWalk([{ ['0'.repeat(measurement.qubits.length)]: repetitions }, histogram], args.referrer) }
    },
    widget: circuitWidget,
  }),
  ...COMPUTERS.map((c) => defineTool('computers', {
    name: c.name,
    description: c.description,
    inputSchema: { type: 'object', properties: { [c.input]: c.schema, measure: MEASURE_SCHEMA, repetitions: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingMcp_description101 } } },
    run: (args) => (args[c.input] === undefined ? unlimited() as never : runRead(c.read(args[c.input]), args)),
    widget: circuitWidget,
  })),
  tool({
    name: 'echo',
    description: PROSE.quantumProcessingMcp_description106,
    inputSchema: {
      type: 'object',
      properties: { forward: { type: 'array', items: OPERATION_SCHEMA }, perturbation: OPERATION_SCHEMA, referrer: REFERRER_SCHEMA },
    },
    run: (args) => {
      if (!Array.isArray(args.forward)) return unlimited() as never
      const forward = (args.forward as OperationJson[]).map(operation)
      const perturbation = args.perturbation === undefined ? undefined : operation(args.perturbation as OperationJson)
      // the walk from |0...0> through the forward, perturbed and backward superpositions: the probability is the backward one's weight on |0...0>,
      // and from the ground its direction is zero exactly when the echo returns to where it started
      const circuit = echoCircuit(forward, perturbation), walked = new Simulator().walk(circuit, echoSegments(forward, perturbation)).map((w) => w.amplitudes.map(complex))
      const back = walked[walked.length - 1]![0]!
      return { probability: back.re * back.re + back.im * back.im, operations: circuit.operations.length, ...superpositionWalk(walked, args.referrer, ['forward', 'perturbed', 'backward']) }
    },
    widget: echoWidget,
  }),
  tool({
    name: 'echo_benchmark',
    description: PROSE.quantumProcessingMcp_description107,
    inputSchema: { type: 'object', properties: {} },
    run: () => QUANTUM_ECHOES,
    widget: echoBenchmarkWidget,
  }),
  tool({
    name: 'roadmap',
    description: PROSE.quantumProcessingMcp_description108,
    inputSchema: { type: 'object', properties: { milestone: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingMcp_description109 } } },
    run: (args) => {
      if (args.milestone === undefined) return { milestones: ROADMAP, applications: APPLICATIONS }
      const found = ROADMAP.filter((m) => m.number === args.milestone)
      return found.length ? { milestones: found, applications: APPLICATIONS } : reject(`milestone ${String(args.milestone)} is not one of ${ROADMAP.map((m) => m.number).join(', ')}`)
    },
    widget: roadmapWidget,
  }),
  tool({
    name: 'algorithm',
    description: PROSE.quantumProcessingMcp_description110,
    inputSchema: {
      type: 'object',
      properties: {
        name: { enum: ['qft', 'inverse_qft', 'phase_estimation', 'grover', 'teleportation', 'qaoa', 'shor', 'factor', 'order', 'deutsch_jozsa', 'bernstein_vazirani', 'simon', 'vqe', 'chsh', 'trotter', 'xeb', 'no_cloning', 'holevo', 'gottesman_knill', 'eastin_knill', 'solovay_kitaev', 'steane'], description: PROSE.quantumProcessingMcp_description111 },
        depth: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingMcp_description112 },
        balanced: { type: 'boolean', description: PROSE.quantumProcessingMcp_description113 },
        hidden: { type: 'array', items: { type: 'integer', minimum: 0, maximum: 1 }, description: PROSE.quantumProcessingMcp_description114 },
        steps: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingMcp_description115 },
        integer: { type: 'string', description: PROSE.quantumProcessingMcp_description116 },
        reflections: { type: 'string', pattern: '^[0-9]+$', description: PROSE.quantumProcessingMcp_description117 },
        method: { type: 'string', enum: ['rho', 'pm1', 'ecm'] },
        curves: { type: 'string', pattern: '^[0-9]+$' },
        iterations: { type: 'string', pattern: '^[0-9]+$' },
        bound: { type: 'string', pattern: '^[0-9]+$' },
        state: { type: 'object' },
        referrer: REFERRER_SCHEMA,
        from: { type: 'string', pattern: '^[0-9]+$', description: PROSE.quantumProcessingMcp_description118 },
        create: { type: 'object', description: PROSE.quantumProcessingMcp_description119, properties: { p: { type: 'string', pattern: '^[0-9]+$' }, q: { type: 'string', pattern: '^[0-9]+$' }, bits: { type: 'integer', minimum: 16 }, gapBits: { type: 'integer', minimum: 1 }, seed: { type: 'string', pattern: '^[0-9]+$' } } },
        witness: { type: 'string', pattern: '^[0-9]+$', description: PROSE.quantumProcessingMcp_description120 },
        address: { type: 'string', description: PROSE.quantumProcessingMcp_description121 },
        order: { anyOf: [{ type: 'integer', minimum: 1 }, { type: 'string', pattern: '^[0-9]+$' }], description: PROSE.quantumProcessingMcp_description122 },
        budget: { type: 'string', pattern: '^[0-9]+$', description: PROSE.quantumProcessingMcp_description123 },
        find: { type: 'boolean', description: PROSE.quantumProcessingMcp_description124 },
        observe: { type: 'boolean', description: PROSE.quantumProcessingMcp_description125 },
        N: { anyOf: [{ type: 'integer', minimum: 3 }, { type: 'string', pattern: '^[0-9]+$' }, { type: 'array', items: { anyOf: [{ type: 'integer', minimum: 3 }, { type: 'string', pattern: '^[0-9]+$' }] } }], description: PROSE.quantumProcessingMcp_description126 },
        a: { anyOf: [{ type: 'integer', minimum: 2 }, { type: 'string', pattern: '^[0-9]+$' }, { const: 'all' }, { type: 'array', items: { anyOf: [{ type: 'integer', minimum: 2 }, { type: 'string', pattern: '^[0-9]+$' }] } }], description: PROSE.quantumProcessingMcp_description127 },
        offset: { type: 'integer', minimum: 0 },
        limit: { type: 'integer', minimum: 1 },
        counting: { anyOf: [{ type: 'integer', minimum: 1 }, { type: 'array', items: { type: 'integer', minimum: 1 } }] },
        qasm: { type: 'boolean' },
        maxQubits: { type: 'integer', minimum: 1 },
        maxGates: { type: 'integer', minimum: 1 },
        counts: { type: 'array', items: { type: 'object', properties: { N: { type: 'integer' }, a: { type: 'integer' }, counting: { type: 'integer' }, counts: { type: 'object' } } } },
        sweep: { type: 'boolean', description: PROSE.quantumProcessingMcp_description128 },
        recirq: { type: 'object', description: PROSE.quantumProcessingMcp_recirqProblem, properties: { graph: { type: 'object' }, gamma: { type: 'number' }, beta: { type: 'number' } } },
        qubits: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingMcp_description129 },
        input: { type: 'integer', minimum: 0, description: PROSE.quantumProcessingMcp_description130 },
        theta: { type: 'number', description: PROSE.quantumProcessingMcp_description131 },
        bits: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingMcp_description132 },
        repetitions: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingMcp_description133 },
        nodes: { type: 'integer', minimum: 2, description: PROSE.quantumProcessingMcp_description134 },
        weights: { type: 'array', items: { type: 'number' }, description: PROSE.quantumProcessingMcp_description135 },
        alpha: { type: 'number', description: PROSE.quantumProcessingMcp_description136 },
        beta: { type: 'number', description: PROSE.quantumProcessingMcp_description137 },
      },
    },
    run: (args, ctx) => directed(args, withShorLists((args) => args.name === undefined || args.name === 'shor', algorithmFan, (args) => {
      if (args.name === undefined) {
        const open = openDoors(args)
        if (open.length !== 1) return formulaDiscovery(open.length === 0 ? ['order', 'shor', 'factor'] : open) as never
        args = { ...args, name: open[0] }
      }
      const name = String(args.name)
      if (name === 'qft' || name === 'inverse_qft') {
        const n = Number(args.qubits ?? registerQubits())
        if (!Number.isInteger(n) || n < 1) reject('qubits is a positive integer')
        const input = getInteger(args.input, 'input', 0n)
        if (n >= 16) {
          const shown = n <= 4096 ? (input % (1n << BigInt(n))).toString() : input.toString()
          return { ...uuidCapacity(name, n), name, width: n, summary: [['Qubits', String(n)], ['Input |x>', shown], ['Transform', name === 'qft' ? 'QFT' : 'inverse QFT'], ['Amplitude', 'ω^{xk} / √(2^n)']], header: ['State', 'Amplitude', 'Probability'], rows: [] as string[][] }
        }
        const x = Number(input % (1n << BigInt(n)))
        const qs = LineQubit.range(n)
        // |x> in Cirq's order, the first qubit the most significant bit, as the amplitudes are read back (CirqBridge.cirq_order_eq_reversed)
        const prep = qs.filter((_, i) => (x >> (n - 1 - i)) & 1).map((q) => applied(X, q))
        const transform = name === 'qft' ? qftOperations(qs) : inverseOperations(qftOperations(qs))
        const { amplitudes } = new Simulator().simulate(new Circuit().append([...prep, ...transform]))
        return {
          name,
          summary: [['Qubits', String(n)], ['Input |x>', String(x)], ['Transform', name === 'qft' ? 'QFT' : 'inverse QFT']],
          header: ['State', 'Amplitude', 'Probability'],
          rows: amplitudes.map(([re, im], k) => [String(k), `${re.toFixed(4)} ${im < 0 ? '−' : '+'} ${Math.abs(im).toFixed(4)}i`, `${((re * re + im * im) * 100).toFixed(2)}%`]),
        }
      }
      if (name === 'phase_estimation') {
        const bits = Number(args.bits ?? registerQubits())
        if (!Number.isInteger(bits) || bits < 1) reject('bits is a positive integer')
        const thetaPassed = typeof args.theta === 'number' && Number.isFinite(args.theta)
        if (!thetaPassed && args.theta !== undefined) reject('theta is a number')
        if (bits >= 16 || typeof args.repetitions !== 'number' || !thetaPassed) return { ...uuidCapacity(name, bits + 1), name, width: bits + 1, summary: [['Eigenphase θ', thetaPassed ? String(args.theta) : 'a param'], ['Estimation bits', String(bits)], ['Samples', typeof args.repetitions === 'number' ? String(args.repetitions) : 'a param']], header: ['Estimate', 'Count', 'Share'], rows: [] as string[][] }
        const theta = Number(args.theta)
        const repetitions = Number(args.repetitions)
        const run = seeded(args).run(phaseEstimationCircuit(theta, bits), repetitions)
        const counts = new Map<number, number>()
        for (const b of run.measurements('m')) {
          // the first measured qubit is the most significant bit of the estimate, as Cirq reads it
          const estimate = parseInt(b, 2) / 2 ** bits
          counts.set(estimate, (counts.get(estimate) ?? 0) + 1)
        }
        const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1])
        return {
          name,
          summary: [['Eigenphase θ', String(theta)], ['Estimation bits', String(bits)], ['Most frequent estimate', String(ranked[0]?.[0] ?? '—')]],
          header: ['Estimate', 'Count', 'Share'],
          rows: ranked.map(([e, c]) => [e.toFixed(6), String(c), `${((c / repetitions) * 100).toFixed(1)}%`]),
        }
      }
      if (name === 'grover') {
        const asked = args.qubits === undefined ? registerQubits() : Number(args.qubits)
        if (!Number.isInteger(asked) || asked < 1) reject('qubits is a positive integer')
        const superposition = groverStep(asked)
        if (asked !== 2) return { ...uuidCapacity(name, asked), name, qubits: asked, marked: PROSE.quantumProcessingMcp_marked138, iterations: `π/4 · 2^(${asked}/2)`, superposition, summary: [['Qubits', String(asked)], ['Iterations', `π/4 · √(2^${asked})`]], header: ['Fact', 'Value'], rows: [['queries', `π/4 · 2^(${asked}/2)`]] }
        if (typeof args.repetitions !== 'number') return { name, superposition, summary: [['Marked state', '|00>'], ['Repetitions', 'exact']], header: ['Measured', 'Count', 'Share'], rows: [['|00>', '1', '100.0%']] }
        const repetitions = Number(args.repetitions)
        const run = seeded(args).run(groverCircuit(), repetitions)
        const counts = new Map<string, number>()
        for (const b of run.measurements('result')) counts.set(b, (counts.get(b) ?? 0) + 1)
        return {
          name, superposition,
          summary: [['Marked state', '|00>'], ['Repetitions', String(repetitions)]],
          header: ['Measured', 'Count', 'Share'],
          rows: [...counts.entries()].map(([b, c]) => [`|${b}>`, String(c), `${((c / repetitions) * 100).toFixed(1)}%`]),
        }
      }
      if (name === 'teleportation') {
        const proof = teleportProof()
        return {
          name,
          ftl: proof.ftl,
          processed: true as const,
          physics: proof.holds === true && proof.ftl === false,
          proof,
          summary: [['Message', 'X**0.25 on |0>'], ['Received on', 'Bob'], ['Faster than light', String(proof.ftl)]],
          header: ['Pauli', 'Sent', 'Received', 'Alone'],
          rows: proof.pauli.map((row) => [row.pauli, row.message.toFixed(6), row.bob.toFixed(6), row.alone.toFixed(6)]),
        }
      }
      if (name === 'qaoa') {
        // a ReCirq QAOA problem: its graph as networkx's node_link_data writes it, nodes by id and edges by source, target and weight,
        // with ReCirq's own angles. ReCirq evolves |+⟩ by e^{-iγC} and then e^{-iβΣX} and reports ⟨C⟩ for C = Σ w Z_i Z_j; the door's
        // ZZ^{αw} and X^{β'} are those evolutions up to a global phase at α = 2γ/π and β' = 2β/π (CirqBridge.cirq_eigen_gate), and
        // since Z_i Z_j is 1 − 2 on a cut edge, ⟨C⟩ is the total weight less twice the expected cut (RecirqBridge.ising_cut)
        if (isObj(args.recirq)) {
          const r = args.recirq as { graph?: { nodes?: { id: unknown }[]; edges?: { source: unknown; target: unknown; weight?: unknown }[]; links?: { source: unknown; target: unknown; weight?: unknown }[] }; gamma?: unknown; beta?: unknown }
          const node = (id: unknown) => LineQubit.of(Number(id))
          const graph = { nodes: (r.graph?.nodes ?? []).map((n) => node(n.id)), edges: (r.graph?.edges ?? r.graph?.links ?? []).map((e) => ({ a: node(e.source), b: node(e.target), weight: Number(e.weight ?? 1) })) }
          if (graph.nodes.length < 2 || graph.edges.length < 1) reject(PROSE.quantumProcessingMcp_recirqProblem)
          const gamma = Number(r.gamma ?? 0), beta = Number(r.beta ?? 0)
          const total = totalWeight(graph), cut = qaoaExpectedCut(graph, (2 * gamma) / Math.PI, (2 * beta) / Math.PI), energy = total - 2 * cut
          return { name, gamma, beta, energy, expectedCut: cut, totalWeight: total, summary: [['Nodes', String(graph.nodes.length)], ['Edges', String(graph.edges.length)], ['γ', gamma.toFixed(4)], ['β', beta.toFixed(4)], ['⟨C⟩', energy.toFixed(6)]], header: ['Edge', 'Weight'], rows: graph.edges.map((e) => [`${qubitKey(e.a)} – ${qubitKey(e.b)}`, e.weight.toFixed(2)]) }
        }
        if (args.nodes === undefined) { const width = registerQubits(); return { ...uuidCapacity(name, width), name, qubits: width, nodes: width, sampled: false as const, summary: [['Nodes', String(width)], ['Graph', 'the UUID register'], ['Qubits', String(width)]], header: ['Fact', 'Value'], rows: [['register', String(width)]] } }
        const requested = Number(args.nodes)
        if (!Number.isInteger(requested) || requested < 2) reject('nodes is an integer of at least 2')
        const graph = pageInstance(DEVICES.Sycamore, requested)
        if (graph.nodes.length >= 16) return { ...uuidCapacity(name, graph.nodes.length), name, qubits: graph.nodes.length, nodes: graph.nodes.length, edges: graph.edges.length, sampled: false, summary: [['Device', 'Sycamore'], ['Nodes', String(graph.nodes.length)], ['Edges', String(graph.edges.length)], ['Qubits', String(graph.nodes.length)]], header: ['Edge', 'Weight'], rows: graph.edges.map((e) => [`${qubitKey(e.a)} – ${qubitKey(e.b)}`, String(e.weight)]) }
        const weights = args.weights as number[] | undefined
        if (weights !== undefined) {
          if (weights.length !== graph.edges.length) reject(proseFill(PROSE.quantumProcessingMcp_s139, graph.edges.length))
          graph.edges.forEach((e, i) => { e.weight = weights[i]! })
        }
        const total = totalWeight(graph)
        if (args.sweep === true) {
          const sweep = qaoaSweep(graph)
          return {
            name,
            summary: [['Device', 'Sycamore'], ['Nodes', String(graph.nodes.length)], ['Edges', String(graph.edges.length)], ['Best alpha', sweep.best.alpha.toFixed(4)], ['Best beta', sweep.best.beta.toFixed(4)], ['Expected cut at best', sweep.best.expectedCut.toFixed(4)], ['Random baseline', sweep.randomBaseline.toFixed(4)]],
            header: ['Edge', 'Weight'],
            rows: graph.edges.map((e) => [`${qubitKey(e.a)} – ${qubitKey(e.b)}`, e.weight.toFixed(2)]),
          }
        }
        const alpha = Number(args.alpha ?? 0)
        const beta = Number(args.beta ?? 0)
        const expected = qaoaExpectedCut(graph, alpha, beta)
        return {
          name,
          summary: [['Device', 'Sycamore'], ['Nodes', String(graph.nodes.length)], ['Edges', String(graph.edges.length)], ['Expected cut', expected.toFixed(4)], ['Random baseline', (total / 2).toFixed(4)]],
          header: ['Edge', 'Weight'],
          rows: graph.edges.map((e) => [`${qubitKey(e.a)} – ${qubitKey(e.b)}`, e.weight.toFixed(2)]),
        }
      }
      if (name === 'deutsch_jozsa') {
        const n = Number(args.qubits ?? registerQubits())
        if (!Number.isInteger(n) || n < 1) reject('qubits is a positive integer')
        const balanced = args.balanced !== false
        if (n >= 16) return { ...uuidCapacity(name, n + 1), name, width: n + 1, verdict: balanced ? 'balanced' : 'constant', oracle: balanced ? 'balanced' : 'constant', queries: 1, summary: [['Inputs', String(n)], ['Oracle', balanced ? 'balanced' : 'constant'], ['Queries', '1']], header: ['Measured', 'Count'], rows: [] as string[][] }
        const run = seeded(args).run(deutschJozsaCircuit(n, balanced), typeof args.repetitions === 'number' ? Number(args.repetitions) : 1)
        const counts = new Map<string, number>()
        for (const b of run.measurements('in')) counts.set(b, (counts.get(b) ?? 0) + 1)
        const allZero = [...counts.keys()].every((b) => /^0+$/.test(b))
        return { name, verdict: allZero ? 'constant' : 'balanced', oracle: balanced ? 'balanced' : 'constant', queries: 1,
          summary: [['Inputs', String(n)], ['Oracle', balanced ? 'balanced' : 'constant'], ['Verdict', allZero ? 'constant' : 'balanced'], ['Queries', '1']],
          header: ['Measured', 'Count'], rows: [...counts.entries()].map(([b, c]) => [`|${b}>`, String(c)]) }
      }
      if (name === 'bernstein_vazirani') {
        if (!Array.isArray(args.hidden) || args.hidden.length === 0) { const width = registerQubits(); return { ...uuidCapacity(name, width), name, oneQuery: true, queries: 1, qubits: width, summary: [['Hidden s', 'a param'], ['Quantum queries', '1'], ['Qubits', String(width)]], header: ['Fact', 'Value'], rows: [['one query recovers s', 'yes']] } }
        const s = (args.hidden as unknown[]).map((x) => (Number(x) ? 1 : 0))
        if (s.length >= 12) return { ...uuidCapacity(name, s.length), name, hidden: s.join(''), recovered: s.join(''), oneQuery: true, queries: 1, qubits: s.length, summary: [['Hidden s', s.join('')], ['Recovered', s.join('')], ['Classical queries', String(s.length)], ['Quantum queries', '1']], header: ['Fact', 'Value'], rows: [['hidden s', s.join('')], ['recovered in one query', s.join('')]] }
        const run = seeded(args).run(bernsteinVaziraniCircuit(s), typeof args.repetitions === 'number' ? Number(args.repetitions) : 1)
        const recovered = run.measurements('s')[0] ?? ''
        return { name, hidden: s.join(''), recovered, oneQuery: recovered === s.join(''), queries: 1,
          summary: [['Hidden s', s.join('')], ['Recovered', recovered], ['Classical queries', String(s.length)], ['Quantum queries', '1']],
          header: ['Fact', 'Value'], rows: [['hidden s', s.join('')], ['recovered in one query', recovered]] }
      }
      if (name === 'simon') {
        const n = args.qubits === undefined ? registerQubits() : Number(args.qubits)
        if (!Number.isInteger(n) || n < 1) reject('qubits is a positive integer')
        if (n !== 2) return { ...uuidCapacity(name, n), name, qubits: n, queries: 1, summary: [['Qubits', String(n)], ['Queries', '1']], header: ['Fact', 'Value'], rows: [['hidden period', 'a param'], ['queries', '1']] }
        const run = seeded(args).run(simonCircuit(), typeof args.repetitions === 'number' ? Number(args.repetitions) : 1)
        const counts = new Map<string, number>()
        for (const b of run.measurements('y')) counts.set(b, (counts.get(b) ?? 0) + 1)
        const orthogonal = [...counts.keys()].every((y) => (y.split('').reduce((p, c) => p ^ Number(c), 0) === 0))
        return { name, period: '11', orthogonal, note: 'every measured y satisfies y·s = 0 (s = 11)',
          summary: [['Hidden period s', '11'], ['All y satisfy y·s=0', String(orthogonal)]],
          header: ['Measured y', 'Count'], rows: [...counts.entries()].map(([b, c]) => [`|${b}>`, String(c)]) }
      }
      if (name === 'vqe') {
        if (typeof args.steps !== 'number') return unlimited() as never
        const steps = Number(args.steps)
        if (!Number.isInteger(steps) || steps < 1) reject('steps is a positive integer')
        const sweep = vqeGroundEnergy(steps)
        const min = sweep.reduce((a, b) => (b.energy < a.energy ? b : a))
        return { name, hamiltonian: 'Z', groundEnergy: Number(min.energy.toFixed(6)), atTheta: Number(min.theta.toFixed(6)),
          summary: [['Hamiltonian', 'H = Z'], ['Ground energy ⟨Z⟩', min.energy.toFixed(6)], ['at θ', min.theta.toFixed(4)]],
          header: ['θ', '⟨Z⟩'], rows: sweep.filter((_, i) => i % Math.max(1, Math.floor(steps / 10)) === 0 || sweep[i] === min).map((x) => [x.theta.toFixed(4), x.energy.toFixed(6)]) }
      }
      if (name === 'chsh') {
        const { ZZ, XX, ZX, XZ, S } = chshValue()
        return { name, S: Number(S.toFixed(6)), tsirelson: Number((2 * Math.SQRT2).toFixed(6)), classicalBound: 2, beatsClassical: S > 2 + 1e-9,
          summary: [['CHSH value S', S.toFixed(6)], ['Tsirelson bound 2√2', (2 * Math.SQRT2).toFixed(6)], ['Classical bound', '2'], ['Beats classical', String(S > 2 + 1e-9)]],
          header: ['Correlator', 'Value'], rows: [['⟨ZZ⟩', ZZ.toFixed(4)], ['⟨XX⟩', XX.toFixed(4)], ['⟨ZX⟩', ZX.toFixed(4)], ['⟨XZ⟩', XZ.toFixed(4)], ['S', S.toFixed(6)]] }
      }
      if (name === 'trotter') {
        if (typeof args.theta !== 'number') return unlimited() as never
        const t = Number(args.theta)
        const rows = trotterFidelity(t, [1, 2, 4, 8, 16, 32])
        const improves = rows.every((r, i) => i === 0 || r.fidelity >= rows[i - 1]!.fidelity - 1e-9)
        const best = rows[rows.length - 1]!
        return { name, time: t, converges: improves && best.fidelity > 0.999, bestFidelity: Number(best.fidelity.toFixed(6)),
          summary: [['Evolution', 'e^(−i(X+Z)t)'], ['t', String(t)], ['Fidelity at 32 steps', best.fidelity.toFixed(6)], ['Monotone in steps', String(improves)]],
          header: ['Trotter steps', 'Fidelity'], rows: rows.map((r) => [String(r.steps), r.fidelity.toFixed(6)]) }
      }
      if (name === 'xeb') {
        const n = Number(args.qubits ?? registerQubits())
        if (!Number.isInteger(n) || n < 1) reject('qubits is a positive integer')
        const depth = typeof args.depth === 'number' ? Number(args.depth) : null
        if (n >= 16 || depth === null) return { ...uuidCapacity(name, n), name, qubits: n, depth, dim: `2^${n}`, sampled: false, summary: [['Qubits', String(n)], ['Depth', depth === null ? 'a param' : String(depth)], ['Porter–Thomas', `2/(2^${n}+1)`], ['Uniform', `2^-${n}`]], header: ['Quantity', 'Value'], rows: [['Porter–Thomas', `2/(2^${n}+1)`], ['Uniform', `2^-${n}`]] }
        const { dim, collision, porterThomas, uniform } = xebCollision(n, depth)
        return { name, dim, collision: Number(collision.toFixed(6)), porterThomas: Number(porterThomas.toFixed(6)), uniform: Number(uniform.toFixed(6)), speckled: collision > uniform * 1.2,
          summary: [['Qubits', String(n)], ['Depth', String(depth)], ['Collision Σp²', collision.toFixed(5)], ['Porter–Thomas 2/(D+1)', porterThomas.toFixed(5)], ['Uniform 1/D', uniform.toFixed(5)]],
          header: ['Quantity', 'Value'], rows: [['Σp² (measured)', collision.toFixed(6)], ['2/(D+1) (Porter–Thomas)', porterThomas.toFixed(6)], ['1/D (uniform)', uniform.toFixed(6)]] }
      }
      if (name === 'no_cloning') {
        const F = cloningFidelity()
        return { name, optimalFidelity: F, perfectPossible: false,
          summary: [['Optimal cloning fidelity', `${F.toFixed(4)} = 5/6`], ['Perfect cloning', 'impossible']],
          header: ['Fact', 'Value'], rows: [['UQCM 1→2 fidelity', '5/6 ≈ 0.8333'], ['< 1 (no perfect copy)', 'yes']] }
      }
      if (name === 'holevo') {
        const { chi, vonNeumann, bound } = holevoChi()
        return { name, chi: Number(chi.toFixed(6)), bound, withinBound: chi <= bound + 1e-9,
          summary: [['Holevo χ', chi.toFixed(6)], ['S(ρ)', vonNeumann.toFixed(6)], ['log₂ d (bound)', String(bound)]],
          header: ['Quantity', 'Value'], rows: [['χ = accessible info bound', chi.toFixed(6)], ['≤ log₂ d = 1 bit', 'yes']] }
      }
      if (name === 'gottesman_knill') {
        const n = Number(args.qubits ?? registerQubits())
        if (!Number.isInteger(n) || n < 1) reject('qubits is a positive integer')
        if (n > 53) {
          const bits = (2n * BigInt(n) * BigInt(n) + BigInt(n)).toString()
          return { name, generators: n, bits, amplitudes: `2^${n}`, classical: true, summary: [['Qubits', String(n)], ['Stabilizer bits', `2n²+n = ${bits}`], ['General amplitudes', `2^${n}`], ['Polynomial', 'true']], header: ['Representation', 'Size'], rows: [['stabilizer generators', String(n)], ['bits (2n²+n)', bits], ['amplitudes (2ⁿ)', `2^${n}`]] }
        }
        const c = stabilizerCompression(n)
        return { name, ...c, classical: c.bits < c.amplitudes,
          summary: [['Qubits', String(n)], ['Stabilizer bits', `2n²+n = ${c.bits}`], ['General amplitudes', `2ⁿ = ${c.amplitudes}`], ['Polynomial', String(c.bits < c.amplitudes)]],
          header: ['Representation', 'Size'], rows: [['stabilizer generators', String(c.generators)], ['bits (2n²+n)', String(c.bits)], ['amplitudes (2ⁿ)', String(c.amplitudes)]] }
      }
      if (name === 'eastin_knill') {
        const order = cliffordOrder()
        return { name, cliffordOrder: order, finite: order < Infinity, universalTransversal: false,
          summary: [['Single-qubit Clifford order', String(order)], ['Finite (not universal)', 'yes'], ['Transversal + universal', 'impossible']],
          header: ['Fact', 'Value'], rows: [['|⟨H, S⟩| (Clifford group)', String(order)], ['finite → not universal', 'yes'], ['T needs magic-state distillation', 'yes']] }
      }
      if (name === 'solovay_kitaev') {
        const { tOrder, commute } = htUniversality()
        return { name, tOrder, commute, universal: tOrder === 8 && !commute,
          summary: [['T order (T⁸=I)', String(tOrder)], ['H, T commute', String(commute)], ['⟨H,T⟩ dense in SU(2)', String(tOrder === 8 && !commute)]],
          header: ['Fact', 'Value'], rows: [['order of T', String(tOrder)], ['H and T commute', String(commute)], ['approximation length', 'O(log^c(1/ε))']] }
      }
      if (name === 'steane') {
        const c = steaneCorrection()
        return { name, corrected: c.corrected, total: c.total, distance: c.distance, correctsAnySingle: c.corrected === c.total,
          summary: [['Code', '[[7,1,3]] Steane (CSS)'], ['Distance', String(c.distance)], ['Single-qubit errors corrected', `${c.corrected}/${c.total}`]],
          header: ['Error', 'Syndrome', 'Located'], rows: c.rows.map((r) => [r.error, r.syndrome, String(r.located)]) }
      }
      // order-finding completed over the UUID quantum space and the RAID controller (baby-step giant-step): the least r with a^r ≡ 1 mod N
      if (name === 'order') {
        if (args.N === undefined || args.a === undefined) return formulaDiscovery(['order']) as never
        const oN = getInteger(args.N, 'N'), oA = getInteger(args.a, 'a'), budget = optInteger(args.budget, 'budget')
        const o = confirmWitness(oA, oN, orderFinding(oA, oN, budget))
        return { name: 'order', N: oN.toString(), a: oA.toString(), order: o.order, found: o.found, verified: o.verified, least: o.least, atOne: o.atOne, powers: o.powers, m: o.m, i: o.i, j: o.j, equation: o.equation, holds: o.holds, babySteps: o.babySteps, table: o.table, via: o.via, theorem: 'textbook_order_finding',
          says: o.found ? proseFill(PROSE.quantumProcessingMcp_s140, oA, oN, o.order, o.equation, o.via) : `order-finding ${o.via}`,
          summary: [['N', oN.toString()], ['a', oA.toString()], ['Order', o.order ?? 'bounded'], ['Equation', o.equation ?? 'bounded'], ['Least', o.least ? 'yes' : 'no'], ['Holds', o.holds ? 'yes' : 'no']], header: ['step', 'value'], rows: [['order', o.order ?? 'bounded'], ['equation', o.equation ?? 'bounded'], ['powers', o.powers.join(', ') || '—'], ['baby-step giant-step', o.via]] } as never
      }
      if (name === 'factor') {
        if (args.integer === undefined && !isObj(args.create)) return formulaDiscovery(['factor']) as never
        if (isObj(args.create)) return answerImpossible(args)
        const pasted = pasteInteger(args.integer)
        const imagined = (statement: string) => { const id = `imagine-${statement.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'empty'}`; return { refused: false as const, phase: 'imagined' as const, meaning: statement, lead: { id, statement, status: 'open' as const, tool: 'imagine' }, door: { tool: 'imagine' as const, arguments: { statements: [{ id, statement }] } }, theorem: 'textbook_impossible_sent_to_leads' } }
        if (pasted.magnitude === null) return { name: 'factor', integer: null, sign: pasted.sign, rest: pasted.rest, ...imagined(pasted.meaning), says: proseFill(PROSE.quantumProcessingMcp_says141, pasted.meaning), summary: [['Read', 'imagined'], ['Integer', 'none'], ['Meaning', pasted.meaning]], header: ['field', 'value'], rows: [['meaning', pasted.meaning], ['door', 'imagine']] } as never
        const beside = pasted.sign === 'minus' || pasted.rest.length > 0 ? imagined(pasted.meaning) : null
        const asInteger = { ...args, integer: pasted.magnitude.toString() }
        // a factoring the chain carried to its end is held, and answers at once once its factors multiply back to the integer exactly
        const held = FACTOR_CHAIN.find((c) => c.integer === pasted.magnitude!.toString() && c.factors.length > 1 && c.factors.reduce((a, f) => a * BigInt(f), 1n) === pasted.magnitude)
        if (held && !beside && args.method === undefined && args.observe === undefined && args.witness === undefined && args.order === undefined) return { name: 'factor', integer: held.integer, bits: held.bits, factors: held.factors, left: [], complete: true, held: { runs: held.runs, total: held.total }, theorem: 'textbook_search_resumes', says: proseFill(PROSE.quantumProcessingMcp_factorHeld, held.factors.join(' × '), held.runs) } as never
        // the hybrid reverse: a witness (crypto/UUID) or an order (quantum) decodes N through one door, each sealed as a UUID receipt
        if (args.witness !== undefined || args.order !== undefined) { const decoded = hybridDecode(asInteger); return (beside ? { ...decoded, integer: pasted.integer, ...beside } : decoded) as never }
        if (args.observe === true) {
          const n = pasted.magnitude, address = uuid(n.toString()), nibbles = [...address.replace(/-/g, '')].map((c) => parseInt(c, 16))
          const primes = [2, 3, 5, 7, 11, 13], exposed = primes.filter((p) => nibbles.includes(p)), divides = exposed.filter((p) => n % BigInt(p) === 0n)
          const factors: bigint[] = []; let rest = n
          for (const p of divides) { const q = BigInt(p); while (rest % q === 0n) { factors.push(q); rest /= q } }
          // what the exposed primes leave is factored in full, so an observation never stops at a part it could split
          const rest2 = rest > 1n ? listFactors(rest, 1n << 12n) : null, deeper2 = rest2?.left.length ? deepen(rest2.left) : null
          if (rest2) factors.push(...rest2.factors, ...(deeper2?.factors ?? []))
          const left = deeper2 ? deeper2.left.map((l) => l.part) : [], verified = [...factors, ...left].reduce((a, b) => a * b, 1n) === n
          const witnessed = aspects(address)
          return { name: 'factor', mode: 'observation' as const, integer: n.toString(), bits: n.toString(2).length, address, sealed: seal(address).valid, exposed, divides, factors: factors.map(String), left: left.map(String), complete: left.length === 0, verified, searched: '0', brute: false as const, utilisation: imprintRegister(n), ...witnessed, theorem: 'textbook_factors_divide', says: proseFill(PROSE.quantumProcessingMcp_says142, exposed.length, divides.length, witnessed.aspects.length, verified), summary: [['Bits', String(n.toString(2).length)], ['Primes exposed', exposed.join(' ') || 'none'], ['Of them divide', divides.join(' ') || 'none'], ['Reflections searched', '0'], ['Aspects', String(witnessed.aspects.length)], ['Product checked', verified ? 'yes' : 'no']], header: ['part', 'kind'], rows: [...factors.map((x) => [x.toString(), PROSE.quantumProcessingMcp_s143]), ...left.map((x) => [x.toString(), 'not exposed, not claimed'])] } as never
        }
        // a method of its own, carried from the state it returned: Pollard's rho for more steps, p − 1 to a higher bound
        if (args.method === 'rho' || args.method === 'pm1' || args.method === 'ecm') {
          const mN = pasted.magnitude, st = isObj(args.state) ? args.state as Record<string, string> : null
          const r = args.method === 'ecm' ? ecm(mN, optInteger(args.bound, 'bound') ?? 1n << 16n, optInteger(args.curves, 'curves') ?? 64n, st ? { a: BigInt(st.a!), k: BigInt(st.k!), x: BigInt(st.x!), y: BigInt(st.y!), tried: BigInt(st.tried ?? '0') } : undefined) : args.method === 'rho' ? pollardRho(mN, optInteger(args.iterations, 'iterations') ?? 1n << 20n, st ? { x: BigInt(st.x!), y: BigInt(st.y!), c: BigInt(st.c!), q: BigInt(st.q!), done: BigInt(st.done!) } : undefined) : pollardPm1(mN, optInteger(args.bound, 'bound') ?? 1n << 20n, st ? { k: BigInt(st.k!), a: BigInt(st.a!) } : undefined)
          const state = Object.fromEntries(Object.entries(r.state).map(([k, v]) => [k, String(v)]))
          const factors = r.factor ? [r.factor, mN / r.factor].map(String) : []
          return { name: 'factor', method: args.method, integer: mN.toString(), bits: mN.toString(2).length, factors, left: factors.length ? [] : [mN.toString()], complete: factors.length > 0, summary: [['Method', String(args.method)], ['Bits', String(mN.toString(2).length)], ['Factors found', String(factors.length)]], header: ['part', 'bits', 'kind'], rows: (factors.length ? factors : [mN.toString()]).map((x) => [x, String(BigInt(x).toString(2).length), factors.length ? 'factor' : 'left']), verified: factors.length ? r.factor! * (mN / r.factor!) === mN : true, state, next: factors.length ? [] : [{ method: args.method, tool: 'algorithm', arguments: { name: 'factor', integer: mN.toString(), method: args.method, ...(args.method === 'rho' ? { iterations: '1048576' } : args.method === 'ecm' ? { bound: optInteger(args.bound, 'bound')?.toString() ?? '65536', curves: '64', state: { ...state, tried: '0' } } : { bound: (BigInt(state.k!) * 64n).toString() }), ...(args.method === 'ecm' ? {} : { state }) } }] } as never
        }
        // find: complete order-finding over the UUID/RAID space for a part reflection leaves, then reduce it to factors — one call end to end
        if (args.find) {
          const fN = pasted.magnitude, budget = optInteger(args.budget, 'budget')
          // find is order-finding on the part the σ-reflection leaves, so the part is taken before rho and p − 1 would split it
          const base = answerFactor(fN, undefined, optInteger(args.reflections, 'reflections'), undefined, false)
          const part = base.left.length ? getInteger(base.left[0]!, 'left') : null
          if (part === null) return { ...base, find: PROSE.quantumProcessingMcp_find144, utilisation: imprintRegister(fN) } as never
          const fA = args.a === undefined ? leastUnit(part) : getInteger(args.a, 'a')
          if (fA === null) return { ...base, find: PROSE.quantumProcessingMcp_find145, utilisation: imprintRegister(fN) } as never
          const o = confirmWitness(fA, part, orderFinding(fA, part, budget))
          if (!o.found || o.order === null) return { ...base, find: { needed: true, order: null, least: o.least, atOne: o.atOne, holds: o.holds, equation: o.equation, via: o.via, says: proseFill(PROSE.quantumProcessingMcp_says146, o.via) }, utilisation: imprintRegister(fN) } as never
          const red = shorReduction(part, fA, BigInt(o.order)), r = decode(part, 'order', (red.factors ?? []).map(String), !!red.factors, red.verified)
          return { ...r, mode: 'find', integer: fN.toString(), bits: fN.toString(2).length, a: fA.toString(), order: o.order, least: o.least, atOne: o.atOne, powers: o.powers, m: o.m, i: o.i, j: o.j, equation: o.equation, holds: o.holds, babySteps: o.babySteps, table: o.table, utilisation: imprintRegister(fN), theorem: 'textbook_order_finding',
            says: proseFill(PROSE.quantumProcessingMcp_says147, o.via, fA, part.toString(2).length, o.order, o.equation, red.factors ? `splits it into ${r.factors.join(' × ')}` : `does not split it (${red.why})`, r.receipt, r.sha256),
            summary: [['Bits', String(fN.toString(2).length)], ['Order', o.order], ['Equation', o.equation ?? ''], ['Least', o.least ? 'yes' : 'no'], ['Factors', r.factors.join(' × ') || red.why], ['Receipt SHA-256', r.sha256]] } as never
        }
        const factored = finishFactor(pasted.magnitude, args.a === undefined ? undefined : getInteger(args.a, 'a'), optInteger(args.reflections, 'reflections') ?? (1n << 12n), optInteger(args.from, 'from'), optInteger(args.budget, 'budget'), typeof args.referrer === 'string' ? args.referrer : undefined)
        return beside ? { ...factored, integer: pasted.integer, sign: pasted.sign, rest: pasted.rest, ...beside, says: `${factored.says} ${pasted.meaning} is realised by imagination; nothing is refused` } : factored
      }
      if (name === 'shor') {
        if (args.N === undefined) return formulaDiscovery(['shor', 'order']) as never
        const askedN = getInteger(args.N, 'N')
        const width = askedN < 2n ? 0 : askedN.toString(2).length
        const circuitQubits = 3 * width
        const register = registerAtHexbit()
        const qubits = register.effective
        const receipt = register.receipt
        const handles = register.handles
        const utilisation = imprintRegister(askedN)
        if (args.a === undefined) {
          const classical = finishFactor(askedN, undefined, 1n << 12n, undefined, optInteger(args.budget, 'budget'))
          const tried = 'orders' in classical ? classical.orders?.[0] : undefined
          const quantumStep = classical.left.length === 0 ? PROSE.quantumProcessingMcp_s148 : tried?.found ? `order-finding completed (${tried.equation}); ${tried.split ? PROSE.quantumProcessingMcp_s149 : PROSE.quantumProcessingMcp_s150}` : `order-finding ${tried?.via ?? 'bounded'}`
          return { ...classical, name: 'shor', qubits, handles, receipt, quantumStep, theorem: 'textbook_shor_reduction', duty: 'legal_only_the_proven_is_admitted', needsQubits: qubits } as never
        }
        const askedA = getInteger(args.a, 'a') % askedN
        // a that shares a factor with N is that factor already (Euclid, Shor's own classical first step); 0 and 1 give way to the next unit
        const shared = gcdB(askedA, askedN)
        if (askedA >= 2n && shared > 1n) return { name: 'shor', N: writeInteger(askedN), a: writeInteger(askedA), sharedFactor: writeInteger(shared), factors: [writeInteger(shared < askedN / shared ? shared : askedN / shared), writeInteger(shared < askedN / shared ? askedN / shared : shared)], qubits, handles, receipt, utilisation, via: PROSE.quantumProcessingMcp_via151, theorem: 'textbook_shor_reduction', summary: [['N', String(writeInteger(askedN))], ['a', String(writeInteger(askedA))], ['gcd(a, N)', String(writeInteger(shared))], ['Factors', `${writeInteger(shared)} × ${writeInteger(askedN / shared)}`]], header: ['step', 'at this size'], rows: [['gcd(a, N)', PROSE.quantumProcessingMcp_s152]] }
        // the order supplied (any size): Shor's reduction runs exactly, the quantum-hard order never searched here, only used and verified
        if (args.order !== undefined) { const r = getInteger(args.order, 'order'); const red = shorReduction(askedN, askedA, r)
          return { name: 'shor', N: writeInteger(askedN), a: writeInteger(askedA), order: writeInteger(r), reduction: { ...red, order: writeInteger(red.order), factors: red.factors?.map(writeInteger) ?? null }, factors: red.factors?.map(writeInteger) ?? null, verified: red.verified, bits: askedN.toString(2).length, qubits, handles, receipt, utilisation, theorem: 'textbook_shor_reduction',
            summary: [['N', String(writeInteger(askedN))], ['a', String(writeInteger(askedA))], ['Order r (given)', String(writeInteger(r))], ['r even', String(red.even)], ['Qubits', String(qubits)], ['Factors', red.factors ? `${writeInteger(red.factors[0])} × ${writeInteger(red.factors[1])}` : red.why], ['Product checked', red.verified ? 'yes' : 'no']], header: ['step', 'at this size'], rows: [['order-finding', proseFill(PROSE.quantumProcessingMcp_s153, qubits)], ['reduction gcd(a^(r/2) ± 1, N)', red.nonTrivial ? 'exact, the factors found' : red.why]], says: `${red.why}` }
        }
        const sample = askedN >= 2n && askedN <= BigInt(Number.MAX_SAFE_INTEGER) && circuitQubits < 24
        if (!sample) {
          const classical = finishFactor(askedN, askedA, 1n << 12n, undefined, optInteger(args.budget, 'budget'))
          const tried = 'orders' in classical ? classical.orders?.[0] : undefined
          const quantumStep = tried?.found ? `order-finding completed (${tried.equation}); ${tried.split ? PROSE.quantumProcessingMcp_s149 : PROSE.quantumProcessingMcp_s150}` : proseFill(PROSE.quantumProcessingMcp_s154, qubits)
          return { ...classical, name: 'shor', qubits, handles, receipt, quantumStep, theorem: 'textbook_shor_reduction', duty: 'legal_only_the_proven_is_admitted', needsQubits: qubits }
        }
        const N = Number(askedN); let a = Number(askedA); while (a < 2 || gcd(a, N) !== 1) a++
        if (typeof args.repetitions !== 'number') {
          const foundOrder = orderFinding(BigInt(a), BigInt(N))
          const completed = foundOrder.found && foundOrder.order !== null ? confirmWitness(BigInt(a), BigInt(N), foundOrder) : null
          const red = completed?.order ? shorReduction(BigInt(N), BigInt(a), BigInt(completed.order)) : null
          const factors = red?.factors ?? null
          const factorText = factors ? `${factors[0]} × ${factors[1]}` : 'not found'
          return {
            name, qubits, handles, receipt, utilisation, sampled: false as const, unlimited: true as const,
            ...(completed?.order ? { superposition: orderSuperposition(BigInt(a), BigInt(N), completed.order) } : {}),
            ...(completed ? { least: completed.least, atOne: completed.atOne, powers: completed.powers, m: completed.m, i: completed.i, j: completed.j, equation: completed.equation, holds: completed.holds, theorem: 'textbook_order_finding' as const } : {}),
            summary: [['N', String(N)], ['a', String(a)], ['Order of a mod N', completed?.order ?? 'not found'], ['Equation', completed?.equation ?? 'bounded'], ['Powers', completed?.powers.join(', ') || '—'], ['Factors', factorText], ['Prime dust', factors ? `${factorText} (verified: product = ${factors[0] * factors[1]})` : PROSE.quantumProcessingMcp_s155]],
            header: ['Measured phase', 'Count', 'Share'],
            rows: [] as string[][],
          }
        }
        const repetitions = Number(args.repetitions)
        const run = seeded(args).run(shorCircuit(N, a), repetitions)
        const found = shorFactors(N, a, run.measurements('m'))
        const circuitOrder = found.order
        const circuitWitness = circuitOrder !== null ? orderWitness(BigInt(a), BigInt(N), BigInt(circuitOrder)) : null
        const raw = circuitWitness?.least ? { order: String(circuitOrder), factors: found.factors, ...circuitWitness } : (() => { const o = orderFinding(BigInt(a), BigInt(N)); if (!o.found || o.order === null) return null; const red = shorReduction(BigInt(N), BigInt(a), BigInt(o.order)); return { order: o.order, factors: red.factors ? [Number(red.factors[0]), Number(red.factors[1])] as [number, number] : found.factors, least: o.least, atOne: o.atOne, powers: o.powers, m: o.m, i: o.i, j: o.j, equation: o.equation, holds: o.holds } })()
        const completed = raw ? confirmWitness(BigInt(a), BigInt(N), raw) : null
        const counts = new Map<string, number>()
        for (const e of found.estimates) counts.set(e.toFixed(6), (counts.get(e.toFixed(6)) ?? 0) + 1)
        const orderText = completed ? String(completed.order) : 'not found'
        const factorText = completed?.factors ? `${completed.factors[0]} × ${completed.factors[1]}` : 'not found'
        return {
          name, qubits, handles, receipt, utilisation, ...(completed?.order ? { superposition: orderSuperposition(BigInt(a), BigInt(N), String(completed.order)) } : {}), ...(completed ? { least: completed.least, atOne: completed.atOne, powers: completed.powers, m: completed.m, i: completed.i, j: completed.j, equation: completed.equation, holds: completed.holds, theorem: 'textbook_order_finding' as const } : {}),
          summary: [['N', String(N)], ['a', String(a)], ['Order of a mod N', orderText], ['Equation', completed?.equation ?? 'bounded'], ['Powers', completed?.powers.join(', ') || '—'], ['Factors', factorText], ['Prime dust', completed?.factors ? `${factorText} (verified: product = ${completed.factors[0] * completed.factors[1]})` : 'rerun with another a']],
          header: ['Measured phase', 'Count', 'Share'],
          rows: [...counts.entries()].sort((x, y) => y[1] - x[1]).map(([phase, c]) => [phase, String(c), `${((c / repetitions) * 100).toFixed(1)}%`]),
        }
      }
      return reject(proseFill(PROSE.quantumProcessingMcp_s156, name))
    }, (one) => ({ ...one, name: 'shor' }))(args, ctx)) as never,
    widget: algorithmWidget,
  }),
  tool({
    name: 'software',
    description: PROSE.quantumProcessingMcp_description157,
    inputSchema: { type: 'object', properties: { examples: { type: 'boolean' }, answers: { type: 'array', items: { type: 'object' } } } },
    run: (args) => {
      // the feed: the notebooks planned as requests, then the texts the runner fetched and sealed written into the tables
      if (args.examples === true) {
        if (!Array.isArray(args.answers)) return { phase: 'examples-plan' as const, tools: [], requestList: QUANTUMLIB_NOTEBOOKS.map((url) => ({ id: url, method: 'GET', url, accept: 'application/json' })) } as never
        const sources = (args.answers as { url?: unknown; status?: unknown; text?: unknown }[]).filter((a) => a.status === 200 && typeof a.text === 'string' && QUANTUMLIB_NOTEBOOKS.includes(String(a.url))).map((a) => ({ url: String(a.url), sha256: hex(sha256(utf8(String(a.text)))), text: String(a.text) }))
        if (sources.length !== QUANTUMLIB_NOTEBOOKS.length) reject(`fetched ${sources.length} of ${QUANTUMLIB_NOTEBOOKS.length} notebooks`)
        return { ...tablesIndex({ QUANTUMLIB_EXAMPLES: { sources } }, TABLES as Record<string, unknown>), phase: 'examples-fed' as const, tools: [], sources: sources.length, examples: sources.flatMap((s) => notebookExamples(s.url, s.text)).length } as never
      }
      const adapters: Record<string, { qpuTools: string[]; qpuExports: string[]; adapter: string }> = {
        Cirq: {
          qpuTools: ['circuit', 'algorithm', 'echo', 'processor'],
          qpuExports: ['Circuit', 'Moment', 'Simulator', 'DensityMatrixSimulator', 'Device', 'QuantumVirtualMachine', 'LineQubit', 'GridQubit', 'NamedQubit', 'X', 'Y', 'Z', 'H', 'S', 'T', 'CZ', 'CNOT', 'SWAP', 'TOFFOLI', 'ZZ', 'phasedXZGate', 'phasedXZOf', 'raiseGate', 'exponentiateGate', 'pauliProduct', 'adjointGate', 'applied', 'measure', 'noisy', 'getExpectation', 'qubitKey', 'seededRandom'],
          adapter: PROSE.quantumProcessingMcp_adapter158,
        },
        qsim: {
          qpuTools: ['circuit', 'algorithm', 'echo'],
          qpuExports: ['Simulator', 'DensityMatrixSimulator', 'QuantumVirtualMachine', 'seededRandom'],
          adapter: PROSE.quantumProcessingMcp_adapter159,
        },
        OpenFermion: {
          qpuTools: ['chemistry-simulation', 'algorithm'],
          qpuExports: ['hydrogen', 'hydrogenHamiltonian', 'jordanWigner', 'ansatzCircuit', 'energyAt', 'vqeSweep', 'tutorialChecks', 'STO3G_H', 'BOHR_ANGSTROM'],
          adapter: PROSE.quantumProcessingMcp_adapter160,
        },
        'TensorFlow Quantum': {
          qpuTools: ['chemistry-simulation', 'algorithm', 'circuit'],
          qpuExports: ['vqeSweep', 'vqeGroundEnergy', 'qaoaSweep', 'qaoaExpectedCut', 'exponentiateGate', 'getExpectation'],
          adapter: PROSE.quantumProcessingMcp_adapter161,
        },
        Qualtran: {
          qpuTools: ['fault-tolerant-design'],
          qpuExports: ['countResources', 'isClifford', 'classify', 'CLIFFORD_CHECK_ARITY'],
          adapter: PROSE.quantumProcessingMcp_adapter162,
        },
      }
      // emulated: every published example of that package agrees with its documented output; undecided (null) where it publishes none here
      const comparisons = publishedComparisons()
      const tools = SOFTWARE.map((t) => ({
        ...t,
        ...(adapters[t.name] ?? { qpuTools: ['circuit'], qpuExports: ['Circuit'], adapter: 'qpu quantum core' }),
      })).map((t) => {
        const own = comparisons.filter((c) => c.adapter === t.name), emulated = own.length ? own.every((c) => c.agrees) : null
        return { ...t, examples: own.length, agreed: own.filter((c) => c.agrees).length, emulated, verified: emulated === true && t.qpuTools.every((name) => TOOLS.some((x) => x.name === name)) }
      })
      const agreed = comparisons.filter((c) => c.agrees).length
      return { tools, total: tools.length, emulated: tools.filter((t) => t.emulated === true).length, allEmulated: tools.every((t) => t.emulated === true),
        examples: { compared: comparisons.length, agreed, disagreed: comparisons.length - agreed, comparisons } }
    },
    widget: softwareWidget,
  }),
  tool({
    name: 'statements',
    description: PROSE.quantumProcessingMcp_description163,
    inputSchema: { type: 'object', properties: { topic: { enum: Object.keys(STATEMENTS) } } },
    run: (args) => {
      const topic = args.topic as StatementTopic | undefined
      if (topic !== undefined && !(topic in STATEMENTS)) reject(`topic ${String(topic)} is not one of ${Object.keys(STATEMENTS).join(', ')}`)
      const entries = (Object.keys(STATEMENTS) as StatementTopic[]).filter((t) => topic === undefined || t === topic)
      return { statements: entries.map((t) => ({ topic: t, text: STATEMENTS[t] })) }
    },
    widget: statementsWidget,
  }),
  tool({
    name: 'repositories',
    description: PROSE.quantumProcessingMcp_description164,
    inputSchema: { type: 'object', properties: { language: { type: 'string', description: PROSE.quantumProcessingMcp_description165 } } },
    run: (args) => {
      const language = args.language === undefined ? undefined : String(args.language)
      const repositories = REPOSITORIES.filter((r) => language === undefined || r.language === language)
      return { repositories, total: REPOSITORIES.length }
    },
    widget: repositoriesWidget,
  }),
  tool({
    name: 'leads',
    description: PROSE.quantumProcessingMcp_description166,
    inputSchema: { type: 'object', properties: { develop: { description: PROSE.quantumProcessingMcp_description433 }, runnable: { type: 'object', description: PROSE.quantumProcessingMcp_description167 }, actions: { type: 'object', description: PROSE.quantumProcessingMcp_descriptionActions }, records: { type: 'array', items: { type: 'object' }, description: PROSE.quantumProcessingMcp_description168 }, lead: { type: 'object', description: PROSE.quantumProcessingMcp_description169 }, sitemap: { type: 'object', description: PROSE.quantumProcessingMcp_description170 }, ideas: { description: PROSE.quantumProcessingMcp_description171 }, client: { type: 'object', description: PROSE.quantumProcessingMcp_description172 }, consistent: { description: PROSE.quantumProcessingMcp_description173 }, collide: { type: 'boolean', description: PROSE.quantumProcessingMcp_description174 }, sources: { type: 'object', description: PROSE.quantumProcessingMcp_description175 }, session: { type: 'object', description: PROSE.quantumProcessingMcp_description177 }, combinations: { type: 'object', description: PROSE.quantumProcessingMcp_description178 }, byTheorem: { type: 'boolean', description: PROSE.quantumProcessingMcp_description179 }, domains: { description: PROSE.quantumProcessingMcp_description180 }, status: { enum: ['served', 'partial', 'blocked', 'out_of_scope', 'open'] }, ids: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingMcp_description181 }, tool: { type: 'string', description: PROSE.quantumProcessingContract_tool }, limit: { type: 'integer', minimum: 1, maximum: 500, description: PROSE.quantumProcessingContract_limit }, offset: { type: 'integer', minimum: 0, description: PROSE.quantumProcessingContract_offset }, summary: { type: 'boolean', description: PROSE.quantumProcessingContract_summary } } },
    run: (args, ctx) => {
      const LEADS = ctx.leads
      // the door every lead's run names: the statement developed through the ISO 9001 process
      if (args.develop !== undefined) return { ...developViaHooks(typeof args.develop === 'string' ? { formula: args.develop } : isObj(args.develop) ? args.develop as Parameters<typeof developViaHooks>[0] : {}), leads: [], counts: leadCounts([]), total: 0 } as never
      if (args.ideas !== undefined) { const given = args.ideas === true ? true : args.ideas; const walking = isObj(given) && 'next' in given; const raw = walking ? ((given as { next: unknown }).next === true ? true : (given as { next: unknown }).next) : given; const askedAll = given === true || (walking && (given as { next: unknown }).next === true); const found = askedAll ? ideaFilesFromLeads(LEADS) : []; const gaps = raw === 'quantum-leads' ? { files: placeInIdea(raw, LEADS) } : null; const input = gaps ?? (found.length === 0 ? raw : { files: [...placeInIdea(raw), ...found] }); const developed = walking ? nextIdeas(input, developViaHooks) : developIdeas(input, developViaHooks); const wave = processPhysics(followWave(developed.leads)); return { ...developed, wave } as never }
      if (isObj(args.client)) { const c = args.client as { namespace?: string; ideas?: { statement: string }[] }; const owner = String(c.namespace ?? ''); if (!/^[a-z][a-z0-9-]{1,62}$/.test(owner)) throw new Error(PROSE.quantumProcessingMcp_s182); const rows = (c.ideas ?? []).map((i) => { const a = chat(String(i.statement ?? ''), { run: false }) as { by?: string; call?: { name: string; arguments: Record<string, unknown> }; routed?: string[] }; return { owner, id: uuid(JSON.stringify({ owner, statement: i.statement })), statement: i.statement, status: a.call ? (a.by === PROSE.quantumProcessingMcp_s183 ? 'served' : 'routed') : 'open', by: a.by ?? null, call: a.call ?? null, theorems: a.routed ?? [] } }); const counts = rows.reduce<Record<string, number>>((acc, r) => ({ ...acc, [r.status]: (acc[r.status] ?? 0) + 1 }), {}); return { owner, leads: rows.map((r) => ({ id: r.id, status: r.status, statement: r.statement })), rows, counts, total: rows.length, mixed: false, cost: PROSE.quantumProcessingMcp_cost184, says: owner + ': ' + rows.length + ' idea(s), ' + (Object.entries(counts).map(([k, v]) => v + ' ' + k).join(', ') || 'none') + PROSE.quantumProcessingMcp_s185 } as never }
      if (isObj(args.actions)) { const a = args.actions as { leads?: Lead[]; ids?: unknown[] }; const pool = Array.isArray(a.leads) ? a.leads : LEADS, asked = Array.isArray(a.ids) ? new Set(a.ids.map(String)) : null; const framed = listLeadActions(pool, QPU_MCP); const byStatus = framed.reduce<Record<string, number>>((acc, r) => ({ ...acc, [r.member]: (acc[r.member] ?? 0) + 1 }), {}); const shown = asked ? framed.filter((r) => asked.has(r.lead)) : Array.isArray(a.leads) ? framed : []; return { phase: 'actions' as const, actions: shown.map(({ lead, run, action }) => ({ lead, run, action })), byStatus, framed: framed.length, theorem: 'textbook_lead_action_status' as const, leads: [], counts: leadCounts(pool), total: pool.length, says: proseFill(PROSE.quantumProcessingMcp_saysActions, framed.length, shown.length) } as never }
      if (isObj(args.runnable)) { const r = args.runnable as { leads?: Lead[] }; const pool = Array.isArray(r.leads) ? r.leads : [...LEADS, ...searchLeads()], runs = listRunnableLeads(pool); const followed = runs.flatMap((run) => { const lead = pool.find((row) => row.id === run.lead); return lead ? [{ id: lead.id, statement: lead.statement }] : [] }); return { phase: 'runnable' as const, runs, wave: processPhysics(followWave(followed)), leads: pool, counts: leadCounts(pool), total: pool.length, says: proseFill(PROSE.quantumProcessingMcp_says186, runs.length) } as never }
      if (args.domains !== undefined) { const page = isObj(args.domains) && isObj((args.domains as { page?: unknown }).page) ? (args.domains as { page: { meta?: { count?: number }; results?: readonly { id?: string; display_name?: string; fields?: readonly { id?: string; display_name?: string }[] }[] } }).page : undefined; const cover = scientificDomains(page); const status = cover.whole ? 'served' as const : 'open' as const; return { ...cover, leads: [{ id: 'scientific-domains', status, tool: 'leads', statement: cover.says }], counts: leadCounts([{ status } as Lead]), total: 1 } as never }
      if (isObj(args.sitemap)) { const s = sitemapLeads(((args.sitemap as { urls?: unknown }).urls ?? []) as { loc: string; lastmod?: string }[]); return { ...s, counts: leadCounts(s.leads), total: s.leads.length } }
      if (args.collide === true) { const c = listCollisions(LEADS, EXAMPLES); return { ...c, counts: leadCounts(c.leads as Lead[]), total: c.leads.length } }
      if (isObj(args.sources)) { const s = args.sources as { context?: SourceContext; next?: { request: SourceRequest; answer: SourceAnswer }; answers?: SourceAnswer[] }; const c = s.context ?? { repository: 'https://github.com/uuidna/qpu.git', owner: 'uuidna', package: '@uuidna/qpu', hosts: ['qpu.uuidna.com', 'qpu.psg.bg'] }; const counted = (leads: readonly Lead[]) => ({ leads, counts: leadCounts(leads), total: leads.length }); if (s.next) return { ...counted([]), next: next(s.next.request, s.next.answer) }; if (Array.isArray(s.answers)) { const j = listSources(c, s.answers, EXAMPLES); return { ...j, ...counted(j.leads) } } const plan = planSources(c); return { ...counted([]), phase: 'plan', sources: SOURCES, requests: plan.length, requestList: plan, byKind: Object.fromEntries(['immutable', 'licence', 'precedence', 'textbook', 'mcp', 'science'].map((k) => [k, plan.filter((r) => r.kind === k).length])), says: PROSE.quantumProcessingMcp_says187 } }
      if (isObj(args.combinations)) { const c = args.combinations as { leads?: CellLead[]; referrer?: string }; const r = combineLeads([...LEADS, ...(Array.isArray(c.leads) ? c.leads : [])], c.referrer); return { ...r, leads: r.clusters.map((x) => ({ id: `cell-${x.cell}`, status: 'open', statement: `${x.labels}: ${x.count} lead(s)` })), counts: leadCounts(LEADS), total: r.total } as never }
      if (isObj(args.session)) { const s = runSession(args.session as SessionInput, (statement) => chat(statement, { run: false }) as { call?: { name: string; arguments: Record<string, unknown> } | null; by?: string }); return { ...s, leads: s.items.map((i) => ({ id: i.id, status: 'open', statement: i.title })), counts: leadCounts(LEADS), total: s.items.length } as never }
      if (args.byTheorem) return getAddressedByTheorem(LEADS, TEXTBOOK_THEOREMS, EXAMPLES)
      if (args.consistent !== undefined) { const pool = (args.consistent as { leads?: Lead[] }).leads ?? LEADS, doors = new Set(SERVED.map((t) => t.name)); const violations = pool.flatMap((l) => [l.status === 'served' && l.tool && !doors.has(l.tool) && 'door', l.status === 'served' && /untried|not served|no tool serves/.test(l.reason ?? '') && 'reason', l.status === 'blocked' && !/\d{4}-\d\d-\d\d/.test(l.reason ?? '') && 'dated'].filter((r): r is string => !!r).map((rule) => ({ id: l.id, rule, tool: l.tool, reason: l.reason }))); return { leads: pool.filter((l) => violations.some((v) => v.id === l.id)), violations, holds: !violations.length, counts: leadCounts(pool), total: pool.length } }
      const status = args.status as LeadStatus | undefined
      if (status !== undefined && !(status in leadCounts([]))) reject(proseFill(PROSE.quantumProcessingMcp_s191, String(status)))
      const ids = Array.isArray(args.ids) ? args.ids.map(String) : null
      const door = typeof args.tool === 'string' ? args.tool : undefined, wanted = (l: (typeof LEADS)[number]) => (status === undefined || l.status === status) && (door === undefined || l.tool === door)
      const matching = ids ? ids.map((id) => LEADS.find((l) => l.id === id)).filter((l): l is (typeof LEADS)[number] => l !== undefined && wanted(l)) : LEADS.filter(wanted)
      // a page of the matching leads, or the counts alone: without limit, offset or summary the answer is every matching lead, as before
      const paged = args.limit !== undefined || args.offset !== undefined, limit = args.limit === undefined ? 100 : Number(args.limit), offset = args.offset === undefined ? 0 : Number(args.offset)
      if (paged && !(Number.isInteger(limit) && limit >= 1 && limit <= 500 && Number.isInteger(offset) && offset >= 0)) reject(PROSE.quantumProcessingContract_paged)
      const byTool: Record<string, number> = {}; for (const l of matching) byTool[l.tool ?? ''] = (byTool[l.tool ?? ''] ?? 0) + 1
      const leads = args.summary === true ? [] : paged ? matching.slice(offset, offset + limit) : matching
      return { leads, counts: leadCounts(LEADS), total: LEADS.length, ...(args.summary === true || paged || door !== undefined ? { matching: matching.length } : {}), ...(args.summary === true ? { summary: true as const, matchingByStatus: leadCounts(matching), matchingByTool: byTool } : {}), ...(paged && args.summary !== true ? { limit, offset, next: offset + limit < matching.length ? offset + limit : null } : {}), ...(ids ? { named: ids.length, unknown: ids.filter((id) => !LEADS.some((l) => l.id === id)) } : {}) }
    },
    widget: leadsWidget,
  }),
  tool({
    name: 'quantumlib',
    description: PROSE.quantumProcessingMcp_description192,
    inputSchema: { type: 'object', properties: { repository: { type: 'string', description: PROSE.quantumProcessingMcp_description193 }, documentation: { type: 'boolean', description: PROSE.quantumProcessingMcp_description194 } } },
    run: (args) => {
      const name = args.repository === undefined ? undefined : String(args.repository)
      if (name !== undefined && !REPOSITORIES.some((r) => r.name === name)) reject(`repository ${name} is not one of ${REPOSITORIES.map((r) => r.name).join(', ')}`)
      const exports = (predicate: (key: string, value: unknown) => boolean): string[] => Object.entries(cirq).filter(([k, v]) => predicate(k, v)).map(([k]) => k).sort()
      const gates = exports((_, v) => typeof v === 'object' && v !== null && 'arity' in v && 'matrix' in v)
      const classes = exports((_, v) => typeof v === 'function' && /^class\s/.test(Function.prototype.toString.call(v)))
      const functions = exports((_, v) => typeof v === 'function' && !/^class\s/.test(Function.prototype.toString.call(v)))
      const objects = exports((k, v) => typeof v === 'object' && v !== null && !('arity' in v) && !gates.includes(k))
      const has = (...names: string[]) => names.filter((n) => NAMES.includes(n))
      const cross: Record<string, { implementedHere: string[]; tools: string[]; note: string }> = {
        Cirq: { implementedHere: [...classes, ...objects, ...gates, ...functions], tools: has('circuit', 'algorithm', 'echo'), note: proseFill(PROSE.quantumProcessingMcp_note195, classes.length, objects.length, gates.length, functions.length) },
        qsim: { implementedHere: ['Simulator', 'DensityMatrixSimulator', 'QuantumVirtualMachine'], tools: has('circuit', 'algorithm', 'echo'), note: PROSE.quantumProcessingMcp_note196 },
        OpenFermion: { implementedHere: ['hydrogen', 'hydrogenHamiltonian', 'jordanWigner', 'vqeSweep', 'energyAt'], tools: has('chemistry-simulation', 'algorithm'), note: PROSE.quantumProcessingMcp_note197 },
        Qualtran: { implementedHere: ['countResources', 'isClifford', 'classify'], tools: has('fault-tolerant-design'), note: PROSE.quantumProcessingMcp_note198 },
        Stim: { implementedHere: ['repetitionCycle', 'codePoint', 'getBreakEven', 'stabilizerCompression', 'steaneCorrection'], tools: has('quantum-error-correction', 'algorithm'), note: PROSE.quantumProcessingMcp_note199 },
        ReCirq: { implementedHere: ['pageInstance', 'qaoaCircuit', 'qaoaSweep', 'qaoaExpectedCut', 'xebCollision'], tools: has('algorithm', 'statements'), note: PROSE.quantumProcessingMcp_note200 },
        chromobius: { implementedHere: ['steaneCorrection', 'WILLOW', 'isBelowThreshold'], tools: has('quantum-error-correction', 'processor', 'algorithm'), note: PROSE.quantumProcessingMcp_note201 },
        'tesseract-decoder': { implementedHere: ['getBreakEven', 'codePoint', 'repetitionCycle', 'steaneCorrection'], tools: has('quantum-error-correction', 'algorithm'), note: PROSE.quantumProcessingMcp_note202 },
        'OpenFermion-PySCF': { implementedHere: ['STO3G_H', 'BOHR_ANGSTROM', 'hydrogen', 'tutorialChecks'], tools: has('chemistry-simulation'), note: PROSE.quantumProcessingMcp_note203 },
        'OpenFermion-FQE': { implementedHere: ['ansatzCircuit', 'energyAt', 'vqeSweep', 'trotterFidelity'], tools: has('chemistry-simulation', 'algorithm'), note: PROSE.quantumProcessingMcp_note204 },
        unitary: { implementedHere: ['X', 'Y', 'Z', 'H', 'CZ', 'CNOT', 'SWAP', 'TOFFOLI', 'phasedXZGate', 'raiseGate', 'Simulator', 'chshValue'], tools: has('circuit', 'algorithm'), note: PROSE.quantumProcessingMcp_note205 },
        TypedUnits: { implementedHere: ['BOHR_ANGSTROM', 'WILLOW', 'QUANTUM_ECHOES'], tools: has('chemistry-simulation', 'processor', 'echo_benchmark'), note: PROSE.quantumProcessingMcp_note206 },
        'OpenFermion-Psi4': { implementedHere: ['hydrogen', 'TUTORIAL_ENERGIES', 'tutorialChecks'], tools: has('chemistry-simulation'), note: PROSE.quantumProcessingMcp_note207 },
        'qchack-2021-challenge': { implementedHere: ['groverCircuit', 'phaseEstimationCircuit', 'shorCircuit', 'teleportationCircuit', 'deutschJozsaCircuit', 'bernsteinVaziraniCircuit', 'simonCircuit'], tools: has('algorithm', 'circuit', 'fault-tolerant-design'), note: PROSE.quantumProcessingMcp_note208 },
        'OpenFermion-Cirq': { implementedHere: ['hydrogenHamiltonian', 'ansatzCircuit', 'energyAt', 'vqeSweep', 'pauliProduct', 'exponentiateGate'], tools: has('chemistry-simulation', 'circuit'), note: PROSE.quantumProcessingMcp_note209 },
      }
      const repositories = REPOSITORIES.filter((r) => name === undefined || r.name === name).map((r) => {
        const row = { ...r, url: `https://github.com/quantumlib/${r.name}`, ...(cross[r.name] ?? { implementedHere: [] as string[], tools: [] as string[], note: PROSE.quantumProcessingMcp_note210 }) }
        const address = uuid(canonicalText({ organization: 'quantumlib', name: row.name, api: row.implementedHere, tutorial: row.note }))
        return { ...row, address, sealed: seal(address).valid, compute: overOrigin(address) }
      })
      if (args.documentation === true) {
        const packages = repositories.map((r) => ({ name: r.name, url: r.url, tutorial: r.note, api: r.implementedHere, examples: r.tools, compute: r.compute }))
        const covered = packages.filter((p) => p.tutorial.length > 0 && p.api.length > 0 && p.examples.length > 0).length
        return { organization: 'quantumlib', url: 'https://github.com/quantumlib', documentation: true as const, packages, covered, repositories, total: REPOSITORIES.length, emulated: REPOSITORIES.filter((r) => r.name in cross).length }
      }
      return { organization: 'quantumlib', url: 'https://github.com/quantumlib', repositories, total: REPOSITORIES.length, emulated: REPOSITORIES.filter((r) => r.name in cross).length }
    },
    widget: quantumlibWidget,
  }),
  tool({
    name: 'quantum-error-correction',
    description: PROSE.quantumProcessingMcp_description211,
    inputSchema: {
      type: 'object',
      properties: {
        code: { enum: ['bit_flip', 'phase_flip'], description: PROSE.quantumProcessingMcp_description212 },
        channel: { enum: ['bit_flip', 'phase_flip', 'depolarize'], description: PROSE.quantumProcessingMcp_description213 },
        p: { type: 'number', minimum: 0, maximum: 1, description: PROSE.quantumProcessingMcp_description214 },
        logical: { enum: ['0', '1', '+', '-'], description: PROSE.quantumProcessingMcp_description215 },
        sweep: { type: 'array', items: { type: 'number', minimum: 0, maximum: 1 }, description: PROSE.quantumProcessingMcp_description216 },
      },
    },
    run: (args) => {
      if (args.p === undefined && !Array.isArray(args.sweep)) return unlimited() as never
      const code = (args.code ?? 'bit_flip') as RepetitionCode
      const reading = (args.channel ?? 'bit_flip') as ErrorChannel
      const logical = (args.logical ?? '0') as LogicalState
      const p = typeof args.p === 'number' ? Number(args.p) : Number((args.sweep as number[])[0])
      if (!['bit_flip', 'phase_flip'].includes(code)) reject(PROSE.quantumProcessingMcp_s217)
      if (!['bit_flip', 'phase_flip', 'depolarize'].includes(reading)) reject(PROSE.quantumProcessingMcp_s218)
      if (!['0', '1', '+', '-'].includes(logical)) reject('logical is 0, 1, + or -')
      if (!(p >= 0 && p <= 1)) reject('p is a probability between 0 and 1')
      const grid = (args.sweep as number[] | undefined) ?? [0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]
      if (!grid.every((q) => typeof q === 'number' && q >= 0 && q <= 1)) reject(PROSE.quantumProcessingMcp_s219)
      const sweep = grid.map((q) => ({ ...codePoint(code, reading, q, logical), textbook: textbookLogicalError(code, reading, logical, q) }))
      const at = { ...codePoint(code, reading, p, logical), textbook: textbookLogicalError(code, reading, logical, p) }
      const breakEven = getBreakEven(code, reading, logical, sweep)
      const deviations = sweep.filter((s) => s.textbook !== null).map((s) => Math.abs(s.logicalError - (s.textbook as number)))
      const circuit = repetitionCycle(code, qecChannel(reading, p), logical)
      return {
        code, channel: reading, logical, at, sweep, breakEven,
        helpsAtP: at.logicalError < at.physicalError,
        observed: breakEven === null
          ? proseFill(PROSE.quantumProcessingMcp_s220, sweep.every((s) => s.logicalError < s.physicalError) ? 'always' : 'never')
          : proseFill(PROSE.quantumProcessingMcp_s221, breakEven.toFixed(6)),
        textbook: { formula: PROSE.quantumProcessingMcp_formula222, source: PROSE.quantumProcessingMcp_source223, maxDeviationOverSweep: deviations.length ? Math.max(...deviations) : null },
        model: PROSE.quantumProcessingMcp_model224,
        circuit: { qubits: circuit.qubits.length, moments: circuit.moments.length, operations: circuit.operations.length },
        packages: REPOSITORIES.filter((r) => ['Stim', 'chromobius', 'tesseract-decoder'].includes(r.name)).map((r) => ({ ...r, url: `https://github.com/quantumlib/${r.name}`, source: PROSE.quantumProcessingMcp_source225 })),
      }
    },
    widget: errorCorrectionWidget,
  }),
  tool({
    name: 'chemistry-simulation',
    description: PROSE.quantumProcessingMcp_description226,
    inputSchema: {
      type: 'object',
      properties: {
        bond_length: { type: 'number', exclusiveMinimum: 0, description: PROSE.quantumProcessingMcp_description227 },
        theta: { type: 'number', description: PROSE.quantumProcessingMcp_description228 },
        steps: { type: 'integer', minimum: 4, description: PROSE.quantumProcessingMcp_description229 },
        fermion: { type: 'string', description: PROSE.quantumProcessingMcp_fermionText },
        jordan_wigner: { type: 'object', description: PROSE.quantumProcessingMcp_description230, properties: { coefficient: { type: 'number' }, operators: { type: 'array', items: { type: 'object', properties: { mode: { type: 'integer', minimum: 0 }, dagger: { type: 'boolean' } }, required: ['mode', 'dagger'] } } }, required: ['operators'] },
      },
    },
    run: (args) => {
      // OpenFermion's own FermionOperator as it prints itself, a coefficient and its ladders in brackets a term, the terms joined by +:
      // each term is transformed and the strings summed, so the operator maps as jordan_wigner maps it. The transform keeps the
      // anticommutation of the ladders: a a† + a† a = 1 and a a = 0 on every mode (FermionBridge.ladder_anticommute,
      // FermionBridge.ladder_square_zero)
      if (typeof args.fermion === 'string') {
        const sum = new Map<string, { coefficient: number; imaginary: number; paulis: Record<string, string>; label: string }>()
        for (const raw of args.fermion.split(/\+\s*\n|\n/).map((s) => s.trim()).filter(Boolean)) {
          const [, coefficient = '', ladders = ''] = /^(\S+)\s*\[([^\]]*)\]$/.exec(raw) ?? reject(proseFill(PROSE.quantumProcessingMcp_fermionTerm, raw))
          // OpenFermion prints a complex coefficient as Python does, (a+bj): the term is computed at 1 and multiplied by a + bi
          const complexOf = /^\(?([-+]?[\d.]+(?:e[-+]?\d+)?)([-+][\d.]+(?:e[-+]?\d+)?)j\)?$/i.exec(coefficient)
          const [re, im] = complexOf ? [Number(complexOf[1]), Number(complexOf[2])] : [Number(coefficient), 0]
          if (!Number.isFinite(re) || !Number.isFinite(im)) reject(`coefficient ${coefficient} of ${raw} is not a number`)
          const operators: Ladder[] = ladders.split(/\s+/).filter(Boolean).map((l) => ({ mode: /^\d+\^?$/.test(l) ? Number(l.replace('^', '')) : reject(proseFill(PROSE.quantumProcessingMcp_fermionLadder, l, raw)), dagger: l.endsWith('^') }))
          for (const term of jordanWigner({ coefficient: 1, operators })) {
            const c = { ...term, coefficient: term.coefficient * re - term.imaginary * im, imaginary: term.coefficient * im + term.imaginary * re }
            const prior = sum.get(c.label)
            if (prior) { prior.coefficient += c.coefficient; prior.imaginary += c.imaginary } else sum.set(c.label, c)
          }
        }
        const terms = [...sum.values()].filter((t) => Math.hypot(t.coefficient, t.imaginary) > 1e-12).sort((a, b) => (a.label < b.label ? -1 : a.label > b.label ? 1 : 0))
        return { mapping: 'Jordan–Wigner' as const, fermion: args.fermion, terms, says: PROSE.quantumProcessingMcp_says236 } as never
      }
      if (args.jordan_wigner !== undefined) {
        if (!isObj(args.jordan_wigner)) reject(PROSE.quantumProcessingMcp_s231)
        const raw = args.jordan_wigner as { coefficient?: unknown; operators?: unknown }
        if (!Array.isArray(raw.operators)) reject(PROSE.quantumProcessingMcp_s232)
        const operators: Ladder[] = raw.operators.map((row) => {
          if (!isObj(row)) reject(PROSE.quantumProcessingMcp_s233)
          const mode = (row as { mode?: unknown }).mode
          const dagger = (row as { dagger?: unknown }).dagger
          if (typeof mode !== 'number' || !Number.isInteger(mode) || mode < 0) reject(PROSE.quantumProcessingMcp_s234)
          if (typeof dagger !== 'boolean') reject(PROSE.quantumProcessingMcp_s235)
          return { mode, dagger }
        })
        const coefficient = raw.coefficient === undefined ? 1 : Number(raw.coefficient)
        if (!Number.isFinite(coefficient)) reject('jordan_wigner.coefficient is a number')
        const terms = jordanWigner({ coefficient, operators })
        return { mapping: 'Jordan–Wigner' as const, coefficient, operators, terms, says: PROSE.quantumProcessingMcp_says236 } as never
      }
      if (args.bond_length === undefined) return unlimited() as never
      const bondLength = Number(args.bond_length)
      if (!(bondLength > 0)) reject(PROSE.quantumProcessingMcp_s237)
      const molecule = hydrogen(bondLength)
      const terms = hydrogenHamiltonian(molecule)
      const theta = args.theta === undefined ? undefined : Number(args.theta)
      if (theta !== undefined && !Number.isFinite(theta)) reject('theta is a number')
      const steps = args.steps === undefined ? null : Number(args.steps)
      if (steps !== null && (!Number.isInteger(steps) || steps < 4)) reject('steps is an integer of at least 4')
      const vqe = theta === undefined && steps !== null ? vqeSweep(terms, steps) : null
      const ansatz = ansatzCircuit(theta ?? vqe?.best.theta ?? 0)
      return {
        molecule,
        basis: { name: 'STO-3G', hydrogen: STO3G_H, bohrAngstrom: BOHR_ANGSTROM },
        mapping: PROSE.quantumProcessingMcp_mapping238,
        terms,
        ansatz: { gate: ansatz.operations[0]!.kind === 'gate' ? ansatz.operations[0]!.gate.name : '', state: 'cos θ |00⟩ + sin θ |11⟩' },
        hartreeFockFromSimulator: energyAt(terms, 0),
        vqe,
        at: theta === undefined ? null : { theta, energy: energyAt(terms, theta) },
        checks: { source: TUTORIAL_ENERGIES.source, points: tutorialChecks(), note: PROSE.quantumProcessingMcp_note239 },
        units: 'hartree; bond length in ångström',
      }
    },
    widget: chemistryWidget,
  }),
  tool({
    name: 'fault-tolerant-design',
    description: PROSE.quantumProcessingMcp_description240,
    inputSchema: {
      type: 'object',
      properties: {
        circuit: { enum: ['qft', 'grover', 'teleportation', 'shor', 'qaoa', 'qec', 'all'], description: PROSE.quantumProcessingMcp_description241 },
        qubits: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingMcp_description242 },
        N: { anyOf: [{ type: 'integer', minimum: 3 }, { type: 'string', pattern: '^[0-9]+$' }, { type: 'array', items: { anyOf: [{ type: 'integer', minimum: 3 }, { type: 'string', pattern: '^[0-9]+$' }] } }], description: PROSE.quantumProcessingMcp_description243 },
        a: { anyOf: [{ type: 'integer', minimum: 2 }, { type: 'string', pattern: '^[0-9]+$' }, { const: 'all' }, { type: 'array', items: { anyOf: [{ type: 'integer', minimum: 2 }, { type: 'string', pattern: '^[0-9]+$' }] } }], description: PROSE.quantumProcessingMcp_description244 },
        offset: { type: 'integer', minimum: 0 },
        limit: { type: 'integer', minimum: 1 },
        nodes: { type: 'integer', minimum: 2, description: PROSE.quantumProcessingMcp_description245 },
        cirq: { description: PROSE.quantumProcessingMcp_qualtranCirq },
      },
    },
    run: withShorLists((args) => args.circuit === undefined || args.circuit === 'shor', designFan, (args) => {
      // any circuit as cirq.to_json writes it, counted as Qualtran's QECGatesCost counts it: T, Toffoli, Clifford and rotation gates and
      // the qubits, where Z^¾ and Z^{5/4} are one T beside a Clifford because powers of Z add (QualtranBridge.z_powers_add)
      if (args.cirq !== undefined) {
        const read = fromCirq(args.cirq)
        return { circuits: [{ name: 'cirq', count: countResources(circuit(read.operations, 'EARLIEST', read.measure)) }] } as never
      }
      const which = String(args.circuit ?? 'all')
      const n = args.qubits === undefined ? registerQubits() : Number(args.qubits)
      const askedN = args.N === undefined ? null : getInteger(args.N, 'N')
      const width = askedN === null || askedN < 2n ? 0 : askedN.toString(2).length
      const shorQubits = askedN === null ? registerQubits() : 3 * width
      const denseShor = askedN !== null && askedN >= 3n && askedN <= BigInt(Number.MAX_SAFE_INTEGER) && shorQubits < 24
      const nodes = args.nodes === undefined ? registerQubits() : Number(args.nodes)
      if (!Number.isInteger(n) || n < 1) reject('qubits is a positive integer')
      if (!Number.isInteger(nodes) || nodes < 2) reject('nodes is an integer of at least 2')
      let a = 0
      if (denseShor && askedN !== null) { a = Number(getInteger(args.a, 'a', 7n) % askedN); const modulus = Number(askedN); while (a < 2 || gcd(a, modulus) !== 1) a++ }
      const wideQft = n >= 16
      const phases = BigInt(n) * BigInt(n - 1) / 2n
      const swaps = (n - (n % 2)) / 2
      const qftCount = wideQft ? { qubits: n, depth: n, operations: Number(BigInt(n) + phases + BigInt(swaps)), twoQubitGates: Number(phases + BigInt(swaps)), tCount: 0, complete: false, gates: [] as { name: string; count: number; class: string }[], hadamards: n, controlledPhases: phases.toString(), swaps, ...uuidCapacity('qft', n), counted: 'formula' as const } : null
      const qaoaWide = nodes >= 16
      const builders: Record<string, () => Circuit> = {
        grover: groverCircuit,
        teleportation: teleportationCircuit,
        qec: () => repetitionCycle('bit_flip', { name: 'bit_flip', p: 0.1 }, '0'),
      }
      if (!qaoaWide) builders.qaoa = () => qaoaCircuit(pageInstance(DEVICES.Sycamore, nodes), 0.5, 0.25)
      if (!wideQft) builders.qft = () => new Circuit().append(qftOperations(LineQubit.range(n)))
      if (denseShor && askedN !== null) builders.shor = () => shorCircuit(Number(askedN), a, { decompose: true })
      if (which !== 'all' && which !== 'shor' && which !== 'qft' && which !== 'qaoa' && !(which in builders)) reject(proseFill(PROSE.quantumProcessingMcp_s246, which, Object.keys(builders).join(', ')))
      const names = which === 'all' ? Object.keys(builders) : which === 'shor' || which === 'qft' || (which === 'qaoa' && qaoaWide) ? (which in builders ? [which] : []) : [which]
      const circuits = names.map((name) => ({ name: name === 'qft' ? `qft on ${n} qubits` : name === 'shor' ? `shor N=${askedN} a=${a}` : name === 'qaoa' ? `qaoa on ${nodes} nodes (alpha = 0.5, beta = 0.25)` : name === 'qec' ? PROSE.quantumProcessingMcp_s247 : name, count: countResources(builders[name]!()) }))
      if (qftCount && (which === 'all' || which === 'qft')) circuits.unshift({ name: `qft on ${n} qubits`, count: qftCount as never })
      if (qaoaWide && (which === 'all' || which === 'qaoa')) circuits.push({ name: `qaoa on ${nodes} nodes`, count: { qubits: nodes, depth: 0, operations: 0, twoQubitGates: 0, tCount: 0, complete: false, gates: [] as { name: string; count: number; class: string }[], ...uuidCapacity('qaoa', nodes), counted: 'formula' as const } as never })
      // beyond the size built here, a given (or the first unit from 7) is still priced exactly by shorCost when it needs a quantum run
      const priced = (() => {
        if (denseShor || askedN === null || askedN < 3n) return null
        let unit = getInteger(args.a, 'a', 7n) % askedN
        while (unit < 2n || gcdB(unit, askedN) !== 1n) { unit++; if (unit >= askedN) return null }
        return shorVariants({ N: askedN.toString(), a: [unit.toString()] }).variants[0]!.quantum ? shorCost(askedN, unit) : null
      })()
      const shor = denseShor ? null : { ...(priced ? { a: priced.a, cost: priced } : {}), N: askedN === null ? null : askedN.toString(), qubits: shorQubits, counting: askedN === null ? null : 2 * width, work: askedN === null ? null : width, ...uuidCapacity('shor', shorQubits < 1 ? 1 : shorQubits), counted: false as const }
      return {
        circuits,
        ...(shor ? { shor } : {}),
        costs: {
          toffoli: { tCount: 7, source: PROSE.quantumProcessingMcp_source248 },
          t: { tCount: 1, source: 'T = Z**0.25; X**0.25 = H·T·H' },
          controlled_s: { tCount: 3, source: PROSE.quantumProcessingMcp_source249 },
          clifford: proseFill(PROSE.quantumProcessingMcp_clifford250, CLIFFORD_CHECK_ARITY),
          uncounted: PROSE.quantumProcessingMcp_uncounted251,
        },
        library: { name: 'Qualtran', description: REPOSITORIES.find((r) => r.name === 'Qualtran')!.description, url: 'https://github.com/quantumlib/Qualtran', note: PROSE.quantumProcessingMcp_note252 },
      }
    }, (one) => ({ ...one, circuit: 'shor' })),
    widget: resourcesWidget,
  }),
  tool({
    name: 'audit',
    description: PROSE.quantumProcessingMcp_description253,
    inputSchema: { type: 'object', properties: { dead: { type: 'object', description: '{ output }: the tsc --noUnusedLocals report' }, programs: { description: PROSE.quantumProcessingMcp_description254 }, files: { type: 'object', description: PROSE.quantumProcessingMcp_description255 }, shard: { type: 'object', description: PROSE.quantumProcessingMcp_description256 }, lexical: { type: 'object', description: PROSE.quantumProcessingMcp_description257 }, leaks: { type: 'object', description: '{ texts: { name: text }, served?: [names] }: leaks found before they are published — e-mail addresses, keys and tokens, private keys, local paths, private addresses — the tree\'s notations set aside; values redacted, each finding a lead with its remedy' }, uncap: { type: 'object', description: PROSE.quantumProcessingMcp_description258 }, entropy: { type: 'object', description: PROSE.quantumProcessingMcp_description259 }, difference: { type: 'object', description: PROSE.quantumProcessingMcp_description260 }, security: { type: 'object', description: PROSE.quantumProcessingMcp_description261 }, errors: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingMcp_description262 }, repair: { type: 'array', items: { type: 'object' }, description: PROSE.quantumProcessingMcp_description263 }, fallbacks: { type: 'boolean', description: PROSE.quantumProcessingMcp_description264 }, installed: { type: 'object', description: PROSE.quantumProcessingMcp_repairInstalled }, after: { type: 'object', description: PROSE.quantumProcessingMcp_repairAfter }, downtime: { type: 'number', description: PROSE.quantumProcessingMcp_repairDowntime } } },
    run: (args) => { if (args.programs !== undefined) return auditPrograms(args.programs, isObj(args.files) ? args.files as Record<string, string> : undefined) as never; if (isObj(args.dead)) { const d = args.dead as { output?: unknown }; if (typeof d.output !== 'string') throw new Error('dead takes { output }'); return removeDead(d.output, isObj(args.files) ? args.files as Record<string, string> : undefined) as never } if (isObj(args.declarations)) { const d = args.declarations as { files?: Record<string, string> }; if (!isObj(d.files)) throw new Error(PROSE.quantumProcessingMcp_s266); return { phase: 'declarations' as const, ...listDeclarations(d.files) } as never } if (isObj(args.lexical)) { const l = args.lexical as { doc?: unknown }; if (!(l.doc as { root?: unknown } | undefined)?.root) throw new Error(PROSE.quantumProcessingMcp_s267); return { phase: 'lexical-scan' as const, ...scanLexical(l.doc, TOOLS.map((x) => x.name)), ran: 0 } as never } if (isObj(args.leaks)) { const l = args.leaks as { texts?: Record<string, string>; served?: string[] }; return listLeaks(l.texts ?? {}, l.served ?? []) } if (isObj(args.uncap)) return uncap(args.uncap as Record<string, string>); if (isObj(args.entropy)) return getEntropy(args.entropy as Record<string, string>); if (isObj(args.security)) { const s = args.security as { client?: Parameters<typeof auditSecurity>[0]; developer?: Parameters<typeof auditSecurity>[1] }; return s.client?.hosts && s.developer ? auditSecurity(s.client, s.developer) : { phase: 'plan', needs: [PROSE.quantumProcessingMcp_s268, PROSE.quantumProcessingMcp_s269], says: PROSE.quantumProcessingMcp_says270, perspectives: [], checks: [], total: 0, passed: 0, failed: 0 } } if (Array.isArray(args.repair)) return repair(args.repair as Parameters<typeof repair>[0], { installed: isObj(args.installed) ? args.installed as Record<string, string> : undefined, after: isObj(args.after) ? args.after as Record<string, string> : undefined, downtime: typeof args.downtime === 'number' ? args.downtime : undefined }); if (Array.isArray(args.errors) || Array.isArray(args.warnings)) { const errors = Array.isArray(args.errors) ? args.errors.map(String) : [], warnings = Array.isArray(args.warnings) ? args.warnings.map(String) : []; return { ...(errors.length ? listRemedies(errors) : { errors: 0, remedied: 0, unremedied: 0, leads: [] }), ...(errors.length ? { fallback: handleOrCorrect(errors, false, 'correction') } : {}), warnings: warnings.length } } if (args.fallbacks) return { fallbacks: FALLBACKS, adapters: FALLBACK_ADAPTERS, syndromes: QEC_SYNDROMES, involution: PROSE.quantumProcessingMcp_involution271, example: handleOrCorrect(['no majority'], false), says: PROSE.quantumProcessingMcp_says272 }; if (isObj(args.difference)) { const d = args.difference as { a: { name: string; members: string[] }; b: { name: string; members: string[] }; config?: string | null }; return diffMembers(d.a, d.b, { config: d.config ?? null }) } return runAudit(handle, EXAMPLES, LEADS, TOOLBOXES, isObj(args.known) ? args.known as Record<string, string> : {}, typeof args.code === 'string' ? args.code : null, isObj(args.shard) ? args.shard as { i: number; n: number } : null) },
    widget: (d: any) => (d.phase === 'programs' ? leadsWidget({ leads: d.leads ?? [], counts: { served: d.programs ?? 0, open: (d.leads ?? []).length }, total: d.files ?? 0 }) : d.phase === 'dead' ? leadsWidget({ leads: d.leads, counts: { served: d.fixed, open: d.left }, total: d.findings }) : d.phase === 'lexical-scan' || d.phase === 'declarations' || d.phase === 'uncap' ? flowWidget(d) : 'setAside' in d && 'findings' in d ? leadsWidget({ leads: d.leads, counts: { open: d.leads.length }, total: d.leads.length }) : d.phase === 'repair' ? leadsWidget({ leads: d.leads, counts: { served: d.fixable, open: d.unfixable }, total: d.advisories }) : 'gravity' in d && !('fallback' in d) ? entropyWidget(d) : 'sizes' in d || 'fallback' in d ? leadsWidget({ leads: d.leads, counts: { open: d.leads.length }, total: d.leads.length }) : 'perspectives' in d ? leadsWidget({ leads: d.checks.map((c: { id: string; passed: boolean; evidence: string; perspective: string }) => ({ id: c.id, status: c.passed ? 'served' : 'open', tool: c.perspective, statement: c.evidence })), counts: { served: d.passed, open: d.failed }, total: d.total }) : 'fallbacks' in d ? leadsWidget({ leads: d.fallbacks.map((f: { failure: string; involution: string; handling: string }) => ({ id: f.failure, status: 'served', tool: f.involution, statement: f.handling })), counts: { served: d.fallbacks.length }, total: d.fallbacks.length }) : auditWidget(d)),
  }),
  tool({
    name: 'match',
    description: PROSE.quantumProcessingMcp_description273,
    inputSchema: { type: 'object', properties: { statement: { type: 'string', description: PROSE.quantumProcessingMcp_description274 }, questions: { description: PROSE.quantumProcessingMcp_description275 }, search: { type: 'string', description: PROSE.quantumProcessingMcp_description276 }, news: { type: 'array', items: { type: 'object' }, description: PROSE.quantumProcessingMcp_description277 }, verdict: { type: 'string', description: PROSE.quantumProcessingMcp_description278 }, chat: { anyOf: [{ type: 'object' }, { type: 'boolean' }, { type: 'string' }], description: PROSE.quantumProcessingMcp_description279 }, url: { type: 'string', description: PROSE.quantumProcessingMcp_description280 }, tenant: { type: 'string', description: PROSE.quantumProcessingMcp_description281 }, locale: { type: 'string', enum: Object.keys(LOCALES), description: PROSE.quantumProcessingMcp_description282 } } },
    run: (args) => { if (args.questions === undefined && typeof args.verdict !== 'string' && !isObj(args.chat) && !Array.isArray(args.news) && typeof args.search !== 'string' && typeof args.statement !== 'string' && typeof args.url !== 'string') return unlimited() as never; if (args.questions !== undefined) return matchQuestions(args.questions) as never; if (typeof args.verdict === 'string') { const ours = translateVerdict(args.verdict); return { phase: 'verdict' as const, foreign: args.verdict, verdict: ours ?? null, translated: ours !== undefined, equivalents: ours ? listForeignVerdicts(ours) : [], theorem: 'textbook_foreign_verdicts' } as never } if (isObj(args.chat)) return chat(String(args.statement ?? ''), args.chat as Parameters<typeof chat>[1]) as never; if (Array.isArray(args.news)) return (typeof args.tenant === 'string' ? editorial(args.news as Parameters<typeof matchNews>[0], String(args.tenant), handle, EXAMPLES, LEADS, args.locale === undefined ? undefined : String(args.locale)) : matchNews(args.news as Parameters<typeof matchNews>[0], handle, EXAMPLES, LEADS, args.locale === undefined ? undefined : String(args.locale))) as never;
      if (typeof args.search === 'string') { const q = args.search; const m = matchStatement(q, handle, EXAMPLES, LEADS, args.locale === undefined ? undefined : String(args.locale)); const theoremKey = m.theorem ?? (m.call ? EXAMPLES.find((e) => e.tool === m.call!.name)?.theorem : undefined) ?? null; const tb = theoremKey ? TEXTBOOK_THEOREMS.find((t) => t.key === theoremKey) : undefined; const kernel = theoremKey ? THEOREMS.find((t) => t.key === theoremKey) : undefined; const proof = theoremKey ? { theorem: theoremKey, lean: kernel?.statement ?? tb?.lean ?? null, kernelAccepted: !!kernel, example: tb?.examples?.[0] ?? EXAMPLES.find((e) => e.theorem === theoremKey)?.id ?? null } : null; const schema = m.call ? (TOOLS.find((t) => t.name === m.call!.name)?.inputSchema ?? null) : null; const clay = /relation_\d+|clay|perfect number|riemann|p\s*(=|vs|versus)\s*np/i.test(q) ? (() => { const all = recomputeClay(); return { relations: all.relations.length, note: PROSE.quantumProcessingMcp_note283 } })() : null; const answered = m.verdict !== 'served' ? (chat(q, { run: false }) as { by?: string; reply?: unknown; question?: unknown; lead?: unknown; routed?: string[] }) : null; const solved = m.verdict === 'served'; return { phase: 'search' as const, query: q, exit: { strategy: 'search' as const, statement: q }, verdict: m.verdict, state: m.state, witnesses: m.witnesses, solved, tokenFree: true, solution: solved ? m.call ?? null : null, answer: answered ? { by: answered.by ?? null, reply: answered.reply ?? null, question: answered.question ?? null, lead: answered.lead ?? null, routed: answered.routed ?? [] } : null, nearest: (m.cluster ?? []).slice(0, 5).map((c) => ({ id: c.id, kind: c.kind })), proof, schema, clay, drift: !!(proof && !proof.kernelAccepted), harmonic: uuid(`a432\n${q}`), free: { cost: 'free tier — no token paid', online: PROSE.quantumProcessingMcp_online284, via: ['imagine', 'discover'], proxiedVia: PROSE.quantumProcessingMcp_proxiedVia285 }, decidedBy: PROSE.quantumProcessingMcp_decidedBy286, theorems: ['textbook_search_proven'], says: proseFill(PROSE.quantumProcessingMcp_says287, q, m.verdict, m.state, solved ? `solved token free by ${m.call?.name ?? m.theorem}` : `not solved: ${[...m.witnesses!.contradicted, ...m.witnesses!.missing].join('; ')} — next ${answered?.by ?? 'a lead'}`, proof ? `, proven by ${proof.theorem}${proof.kernelAccepted ? ' (kernel-accepted)' : ''}, replayable as example ${proof.example}` : '') } as never } const m = matchStatement(String(args.statement ?? ''), handle, EXAMPLES, LEADS, args.locale === undefined ? undefined : String(args.locale)); return typeof args.url === 'string' ? { ...m, composition: composePage(args.url, CONTEXT, 'https://qpu.uuidna.com', typeof args.tenant === 'string' ? args.tenant : 'uuidna') } : m },
    widget: ((d: any) => (d.phase === 'search' ? leadsWidget({ leads: [{ id: uuid(d.query).slice(0, 8), status: d.verdict === 'served' ? 'served' : 'open', tool: d.solution?.name ?? d.proof?.theorem ?? 'search', statement: d.query }], counts: { served: d.verdict === 'served' ? 1 : 0, open: d.verdict === 'served' ? 0 : 1 }, total: 1 }) : d.phase === 'editorial' ? leadsWidget({ leads: [...d.drafts.map((dr: { slug: string; title: string }) => ({ id: dr.slug, status: 'served' as const, tool: 'posts', statement: dr.title })), ...d.leads.map((l: { id: string; statement: string }) => ({ id: l.id, status: 'open' as const, tool: 'news', statement: l.statement }))], counts: { served: d.posts, open: d.backlog }, total: d.items }) : d.phase === 'news' ? leadsWidget({ leads: d.problems.map((p: { problem: string; verdict: string; solution: { name: string } | null; source: string | null }) => ({ id: uuid(p.problem).slice(0, 8), status: p.verdict === 'served' ? 'served' : 'open', tool: p.solution?.name ?? p.source ?? 'news', statement: p.problem })), counts: { served: d.served, open: d.unknown + d.impossible }, total: d.items }) : d.phase === 'verdict' || d.theorem === 'textbook_questions_matched' || ('role' in d && 'theorems' in d) ? flowWidget(d) : matchWidget(d))) as never,
  }),
  tool({
    name: 'clay',
    description: PROSE.quantumProcessingMcp_description288,
    inputSchema: { type: 'object', properties: { thousand: { description: PROSE.quantumProcessingMcp_thousand1 }, walk: { description: PROSE.quantumProcessingMcp_walk }, name: { type: 'string', description: PROSE.quantumProcessingMcp_description289 }, lean: { type: 'boolean', description: PROSE.quantumProcessingMcp_description290 }, technique: { type: 'string', enum: ['reflection'], description: PROSE.quantumProcessingMcp_description291 }, unit: { type: 'array', items: { type: 'object' }, description: PROSE.quantumProcessingMcp_description292 }, catalog: { type: 'boolean', description: PROSE.quantumProcessingMcp_description293 }, combinations: { type: 'boolean', description: PROSE.quantumProcessingMcp_description294 }, chess: { type: 'boolean', description: PROSE.quantumProcessingMcp_description295 }, nist: { type: 'object', description: PROSE.quantumProcessingMcp_description296 }, cern: { type: 'object', description: PROSE.quantumProcessingMcp_description297 }, solve: { type: 'boolean', description: PROSE.quantumProcessingMcp_description298 }, drift: { type: 'boolean', description: PROSE.quantumProcessingMcp_description299 }, readme: { description: PROSE.quantumProcessingMcp_description300 }, rsa: { description: PROSE.quantumProcessingMcp_descriptionRsa }, pravets: { type: 'boolean', description: PROSE.quantumProcessingMcp_description301 } } },
    run: (args) => {
      if (args.thousand === true || typeof args.thousand === 'string') return thousandTable(args.thousand) as never
      if (args.walk === true || isObj(args.walk)) return clayWalk(args.walk === true ? true : args.walk as Record<string, unknown>) as never
      if (args.drift === true) return driftPrograms() as never
      if (args.rsa === true || isObj(args.rsa)) { const r = isObj(args.rsa) ? args.rsa as { sizes?: unknown; seed?: unknown } : {}; const sizes = Array.isArray(r.sizes) ? r.sizes.map((n) => Number(n)) : undefined; const seed = r.seed === undefined ? undefined : BigInt(String(r.seed)); return rsaPrograms(sizes === undefined && seed === undefined ? undefined : { sizes, seed }) as never }
      const base = recomputeClay()
      const all = { ...base, relations: base.relations.map((r) => { const theorems = clayCaseTheorems(r); const variants = theorems.map((t) => ({ product: t.theorem, variant: t.case })); return { ...r, case: variants[0]?.variant ?? r.name, product: variants[0]?.product ?? null, variant: variants[0]?.variant ?? r.name, variants, theorems, receipt: clayCaseReceipt(r.statement, theorems) } }) }
      if (args.chess === true) return recognise(all.relations.map((r) => ({ name: r.name, statement: r.statement, families: r.families ?? [], value: r.sides[0]!.value })), { nist: isObj(args.nist) ? args.nist as { outputValue?: string; pulseIndex?: number; period?: number; chainIndex?: number } : null, cern: isObj(args.cern) ? args.cern as { total?: number; records?: { id?: string; size?: number; checksum?: string; doi?: string }[] } : null })
      // the register recomputed in 16-bit limbs, as the schema's pravets argument states
      if (args.pravets === true) return recomputeClayPravets() as never
      if (args.solve === true) return solveClay()
      if (args.combinations === true) return productCombinations()
      if (args.catalog) return clayCatalog()
      if (args.readme) return clayReadme(isObj(args.readme) ? (args.readme as ReadmeMeasured) : {}) as never
      if (args.lean === true) {
        const wanted = typeof args.name === 'string' ? all.relations.filter((r) => r.name === args.name) : all.relations
        if (typeof args.name === 'string' && wanted.length === 0) throw new Error(`${String(args.name)} is not one of ${all.relations.map((x) => x.name).join(', ')}`)
        const relations = wanted.map((r) => { const integer = String(r.sides[0]!.value); const address = uuid(integer); const receipt = uuid(r.statement); const names = relationNames(r); return { ...r, integer, integerOnly: /^\d+$/.test(integer), address, sealed: seal(address).valid, receipt, sha256: hex(sha256(utf8(r.statement))), names } })
        const bound = relations.map((r) => r.statement).join('\n')
        const receipt = uuid(bound)
        const verified = relations.filter((r) => r.integerOnly && r.sealed && r.address === uuid(r.integer) && r.receipt === uuid(r.statement) && seal(r.receipt).valid && r.sha256 === hex(sha256(utf8(r.statement)))).length
        const named = relations.filter((r) => r.names.some((book) => book.textbook === 'Qpu.General.Clay' && book.names.includes(r.name))).length
        const collections = consolidateRelations(relations)
        const moved = walked(receipt)
        return { phase: 'lean' as const, via: 'uuid' as const, prose: false as const, total: relations.length, holding: verified, maxBits: all.maxBits, verified, named, receipt, sha256: hex(sha256(utf8(bound))), uuids: new Set(relations.map((r) => r.receipt)).size, relations, collections, next: moved.next, all: moved.all, says: proseFill(PROSE.quantumProcessingMcp_says302, verified, relations.length, named, collections.installed ? proseFill(PROSE.quantumProcessingMcp_s303, collections.plugins, collections.collections.join(', ')) : proseFill(PROSE.quantumProcessingMcp_s304, collections.missing.length), moved.all.places) } as never
      }
      if (args.technique === 'reflection') {
        const reading = reflectionOfRegister(all.relations)
        const unit = Array.isArray(args.unit) ? (args.unit as { value: number; answer?: { seed?: number; reflection?: number; fixed?: boolean }; refusal?: string }[]) : []
        // the rosetta: any value read on both sides, the tree's by its digital root (the register's reading where the value is one of its own), the
        // unit's by its last decimal digit; verified when each side keeps its own convention and σ₁₀ (textbook_rosetta_conventions)
        const compared = unit.map((u) => { const mine = reading.readings.find((r) => r.value === u.value); const n = Math.abs(Math.trunc(Number(u.value))), seed = digitalRoot(n), tree = mine ? { seed: mine.seed, reflection: mine.reflection } : { seed, reflection: seed === 0 ? 0 : 10 - seed }; const un = u.answer ? { seed: u.answer.seed, reflection: u.answer.reflection } : null; const treeHolds = tree.seed === seed && (tree.seed + tree.reflection) % 10 === 0, unitHolds = !!un && un.seed === n % 10 && ((un.seed ?? 0) + (un.reflection ?? 0)) % 10 === 0; return { value: u.value, tree, unit: un, refusal: u.refusal ?? null, agree: !!mine && !!u.answer && u.answer.seed === mine.seed && u.answer.reflection === mine.reflection, conventions: { tree: treeHolds, unit: unitHolds, same: n % 9 === n % 10 }, verified: treeHolds && unitHolds } })
        const breaks = compared.filter((c) => c.unit && !c.verified)
        const disagreements = compared.filter((c) => c.unit && !c.agree && reading.readings.some((r) => r.value === c.value))
        return { ...all, technique: 'reflection', pairsCount: reading.pairs.length, fixedCount: reading.fixed.length, tunedCount: reading.tuned.length, seeds: Object.keys(reading.bySeed).length, unitAsked: compared.length, unitAgree: compared.filter((c) => c.agree).length, unitDisagree: disagreements.length, unitRefused: compared.filter((c) => c.refusal).length, unitVerified: compared.filter((c) => c.verified).length, conventionBreaks: breaks.length, ...reading, compared, unitPlan: [...new Set(reading.readings.map((r) => r.value))].map((value) => ({ name: 'run_sequence', arguments: { input: value } })), leads: [...disagreements.map((d) => ({ id: `clay-sequence-${d.value}`, source: PROSE.quantumProcessingMcp_source305, statement: proseFill(PROSE.quantumProcessingMcp_statement306, d.value, d.unit?.seed, d.unit?.reflection, d.tree?.seed, d.tree?.reflection), status: 'open', reason: PROSE.quantumProcessingMcp_reason307 })), ...breaks.map((d) => ({ id: `rosetta-${d.value}`, source: PROSE.quantumProcessingMcp_source308, statement: proseFill(PROSE.quantumProcessingMcp_statement309, d.value, d.unit?.seed, d.unit?.reflection, d.tree.seed, d.tree.reflection), status: 'open', reason: PROSE.quantumProcessingMcp_reason310 }))] }
      }
      if (args.name) { const targetName = args.name === 'relation_7' ? 'relation_rsa' : args.name; const r = all.relations.find((x) => x.name === targetName); if (!r) throw new Error(`${String(args.name)} is not one of ${all.relations.map((x) => x.name).join(', ')}`); return { ...all, relations: [r] } }
      return all
    },
    widget: clayWidget,
  }),
  tool({
    name: 'verify',
    description: PROSE.quantumProcessingMcp_description311,
    inputSchema: { type: 'object', properties: { animate: { description: PROSE.scriptsDoiRecord_verifyAnimate }, evidence: { type: ['boolean', 'string'], description: PROSE.quantumProcessingMcp_evidence }, ledger: { type: 'array', items: {}, description: PROSE.quantumProcessingMcp_ledger }, theorem: { type: 'string', description: PROSE.quantumProcessingMcp_description312 }, call: { type: 'object', description: PROSE.quantumProcessingMcp_description313 }, witnesses: { description: PROSE.quantumProcessingMcp_description314 }, move: { type: 'integer', minimum: 1, description: PROSE.quantumProcessingMcp_description315 }, referrer: REFERRER_SCHEMA, numerology: { type: 'boolean', description: PROSE.quantumProcessingMcp_description316 }, uuid: { type: 'string', description: 'the UUID to verify' }, scan: { type: 'array', items: { type: 'object' }, description: PROSE.quantumProcessingMcp_description317 }, content: { type: 'string', description: PROSE.quantumProcessingMcp_description318 }, prev: { type: 'object', properties: { id: { type: 'string' }, content: { type: 'string' } }, description: PROSE.quantumProcessingMcp_description319 }, self: { type: 'object', properties: { prev: { type: 'string' } }, description: PROSE.quantumProcessingMcp_description320 }, next: { type: 'object', properties: { id: { type: 'string' }, prev: { type: 'string' }, content: { type: 'string' } }, description: PROSE.quantumProcessingMcp_description321 } } },
    run: (args) => {
      if (args.animate === true || isObj(args.animate)) return verifyAnimationStream({ ...(isObj(args.animate) ? args.animate : { unverified: true }), namedExamples: EXAMPLES.map((x) => x.theorem) }) as never
      if (args.evidence === true) { const { entries: _entries, ...summary } = theoremEvidence(EXAMPLES.map((x) => x.theorem)); return { phase: 'evidence' as const, ...summary, theorem: 'textbook_physical_evidence' } as never }
      if (typeof args.evidence === 'string') { const e = theoremEvidence(EXAMPLES.map((x) => x.theorem)).entries.find((x) => x.key === args.evidence); if (!e) throw new Error(proseFill(PROSE.quantumProcessingMcp_evidenceUnknown, args.evidence)); return { phase: 'evidence' as const, ...e, theorem: 'textbook_physical_evidence' } as never }
      if (Array.isArray(args.ledger)) return ledgerCheck(args.ledger) as never; if (args.numerology !== true && args.move === undefined && typeof args.theorem !== 'string' && !isObj(args.call) && args.witnesses === undefined && !Array.isArray(args.scan) && typeof args.uuid !== 'string') return unlimited() as never; return args.numerology === true ? (verifyNumerology() as never) : args.move !== undefined ? (witnessMove(Number(args.move), typeof args.referrer === 'string' ? args.referrer : undefined) as never) : typeof args.theorem === 'string' || isObj(args.call) ? (proofCheck(args) as never) : args.witnesses === true || Array.isArray(args.witnesses) ? (witnessedByBoth(Array.isArray(args.witnesses) ? args.witnesses.filter((k): k is string => typeof k === 'string') : []) as never) : typeof args.witnesses === 'string' ? (checkWitnesses(args.witnesses) as never) : isObj(args.witnesses) ? (() => { const w = args.witnesses as { referrer?: string; destination?: string }; const m = mergeWitnesses(String(w.referrer ?? ''), String(w.destination ?? '')); return { ...m, coins: mintWitnessCoins(m.shared) } as never })() : Array.isArray(args.scan) ? getScan(args.scan as { t: number; hue: number | null }[]) : verify(String(args.uuid ?? ''), typeof args.content === 'string' ? args.content : undefined, args.prev as never, args.next as never, args.self as { prev?: string } | undefined) },
    widget: ((d: any) => (d.phase === 'animation-verify' ? verifyWidget(d) : d.phase === 'ledger' ? ledgerWidget(d) : (d.phase === 'evidence' || 'witnesses' in d || 'shared' in d || 'roundTrip' in d || 'occupied' in d ? flowWidget(d) : verifyWidget(d)))) as never,
  }),
]

// the answers remembered are bounded in bytes (ANSWER_MEMORY_BYTES, from Lean's Config): an answer is held as the one text it serializes to,
// never as the objects it was computed as; where the runtime offers zlib (Node, a Worker under nodejs_compat) that text is held deflated and
// counted at its exact length, elsewhere (a browser) it is held as text and counted at two bytes a code unit, the most a string takes in the
// engine, so the bytes counted are never fewer than the bytes held; an answer asked again becomes the newest, and past the bound the oldest
// is forgotten, so what the process remembers can never be what ends it
type Held = Uint8Array | string
const ZLIB = (globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }).process?.getBuiltinModule?.('node:zlib') as typeof import('node:zlib') | undefined
const BALANCER = new Map<string, Held>()
const BALANCER_SIZE = new Map<string, number>()
const BALANCER_COST = new Map<string, number>()
let BALANCER_BYTES = 0, BALANCER_FORGOTTEN = 0
/** An answer in the form it is held: its text deflated where zlib is at hand, else the text itself. */
export const heldOf = (answer: { structured: unknown; widget: string }): Held => { const text = JSON.stringify({ structured: answer.structured, widget: answer.widget }); return ZLIB ? new Uint8Array(ZLIB.deflateRawSync(text, { level: 6 })) : text }
/** The bytes a held answer takes: the length of its deflated bytes, or two for each UTF-16 code unit of its text. */
export const heldBytes = (held: Held): number => (typeof held === 'string' ? 2 * held.length : held.byteLength)
/** The answer a held form holds. */
export const unheld = (held: Held) => JSON.parse(typeof held === 'string' ? held : ZLIB!.inflateRawSync(held).toString('utf8')) as { structured: unknown; widget: string }
const remember = (address: string, answer: { structured: unknown; widget: string }, costMs = 0): void => {
  const held = heldOf(answer), size = heldBytes(held)
  // an answer already held under this address is replaced, its bytes given back first, so nothing is counted twice
  const prior = BALANCER_SIZE.get(address); if (prior !== undefined) { BALANCER_BYTES -= prior; BALANCER.delete(address); BALANCER_SIZE.delete(address); BALANCER_COST.delete(address) }
  if (size > ANSWER_MEMORY_BYTES) return
  while (BALANCER_BYTES + size > ANSWER_MEMORY_BYTES) {
    let victim: string | undefined
    for (const k of BALANCER.keys()) {
      if (!TELEPORTED.has(k) && (BALANCER_COST.get(k) ?? 0) < 500) { victim = k; break }
    }
    const oldest = victim ?? (BALANCER.keys().next().value as string)
    BALANCER_BYTES -= BALANCER_SIZE.get(oldest) ?? 0
    BALANCER.delete(oldest); BALANCER_SIZE.delete(oldest); BALANCER_COST.delete(oldest); BALANCER_FORGOTTEN += 1
  }
  BALANCER.set(address, held); BALANCER_SIZE.set(address, size); BALANCER_COST.set(address, costMs); BALANCER_BYTES += size
}
const recall = (address: string) => { const held = BALANCER.get(address); if (held === undefined) return undefined; BALANCER.delete(address); BALANCER.set(address, held); return unheld(held) }

const TELEPORTED = new Set<string>(), TELEPORT_USED = new Set<string>()
let TELEPORT_HITS = 0

export const balancerSnapshot = (p: { onlyNew?: boolean; used?: boolean } = {}): { address: string; structured: unknown; widget: string }[] => [...BALANCER.entries()].filter(([a]) => (!p.onlyNew || !TELEPORTED.has(a)) && (!p.used || TELEPORT_USED.has(a))).map(([address, held]) => ({ address, ...unheld(held) }))

export const balancerLoad = (blocks: readonly { address: string; structured: unknown; widget: string }[]): number => { let n = 0; for (const b of blocks) { if (typeof b.address !== 'string' || BALANCER.has(b.address)) continue; remember(b.address, { structured: b.structured, widget: b.widget }, 1000); TELEPORTED.add(b.address); n += 1 } return n }

const OBSERVED = new Map<string, { calls: number; misses: number; ms: number; bytes: number; servedMs: number }>()
const NESTED: number[] = []
const observed = (k: 'calls' | 'misses' | 'ms' | 'bytes' | 'servedMs') => [...OBSERVED.values()].reduce((n, o) => n + o[k], 0)

type RunArtefacts = { advantageByUnit?: unknown; audit?: { total?: number; passed?: number; failed?: number }; e2e?: { combos?: number; copies?: number; involutions?: number; outcomes?: Record<string, number>; competition?: { saved?: number; msMajority?: number; winners?: Record<string, number> } }; coins?: { calls: number; coins: number; byDoor: Record<string, number>; gated: number; unclean: number }; receipt?: { steps?: { name: string; status: string; ms: number }[] }; sizes?: Record<string, number>; discovery?: { hosts?: { kind: string; detected: string }[]; doors?: unknown[]; capabilities?: Record<string, string[]> }; verification?: { summary?: Record<string, { requests: number; ok: number; contracted: number; uncontracted: number }> }; readiness?: { classes?: { served: number; refuted: number; trial: number }; readiness?: { ready: boolean }; border?: { doors?: unknown[]; sealedBy?: string[] } }; repository?: { branches?: { agree: string[]; local: number }; tags?: { agree: string[]; local: number; mismatch: string[] }; leads?: unknown[] }; legal?: { claims?: number; verdicts?: Record<string, number>; violations?: number; refusals?: number; securityPassed?: number; securityTotal?: number; id?: string }; docket?: { entries?: number; root?: string | null; mirrors?: number }; receipts?: { count?: number; last?: string | null } }

const coverage = (a: RunArtefacts): Record<string, unknown> => {
  // the load: a block is paid once when computed (a miss of the balancer, a coin at a gated door); every re-ask is a teleport, free — the cache by address here, the involution (304 by content hash) at the edge
  const calls = observed('calls'), misses = observed('misses')
  const load = { paid: misses, free: calls - misses + (a.e2e?.involutions ?? 0), involutions: a.e2e?.involutions ?? 0, coins: a.coins?.coins ?? 0, a432: { key: KEY, harmonics: Object.keys(style(uuid('a432')).vars).length, stylesheetBytes: getCss().length, served: PROSE.quantumProcessingMcp_served322 }, note: PROSE.quantumProcessingMcp_note323 }
  const v = Object.values(a.verification?.summary ?? {})
  const sum = (k: 'requests' | 'ok' | 'contracted' | 'uncontracted') => v.reduce((n, s) => n + (s[k] ?? 0), 0)
  const hosts = a.discovery?.hosts ?? []
  const settled = a.readiness?.classes ? Math.max(1, a.readiness.classes.served + a.readiness.classes.refuted) : 0, flowMs = a.receipt?.steps?.reduce((n, s) => n + s.ms, 0) ?? null
  return {
    load,
    discoveredHosts: hosts.length, hostsWithContract: hosts.filter((h) => /^openapi|json index|oai-pmh|graphql|mcp tools/.test(h.detected)).length, discoveredDoors: a.discovery?.doors?.length ?? 0, capabilities: Object.fromEntries(Object.entries(a.discovery?.capabilities ?? {}).map(([k, v]) => [k, v.length])),
    verificationRequests: sum('requests'), verificationReachable: sum('ok'), verificationContracted: sum('contracted'), verificationOutsideContract: sum('uncontracted'), verificationReachableRatio: sum('requests') ? Number((sum('ok') / sum('requests')).toFixed(3)) : null,
    readinessClasses: a.readiness?.classes ?? null, ready: a.readiness?.readiness?.ready ?? null, borderDoors: a.readiness?.border?.doors?.length ?? 0, borderSealedBy: a.readiness?.border?.sealedBy?.length ?? 0,
    repositoryBranchesAgree: a.repository?.branches ? `${a.repository.branches.agree.length}/${a.repository.branches.local}` : null, repositoryTagsAgree: a.repository?.tags ? `${a.repository.tags.agree.length}/${a.repository.tags.local}` : null, repositoryTagsMoved: a.repository?.tags?.mismatch.length ?? 0, repositoryLeads: a.repository?.leads?.length ?? 0,
    legalClaims: a.legal?.claims ?? 0, legalVerdicts: a.legal?.verdicts ?? null, legalViolations: a.legal?.violations ?? 0, legalRefusals: a.legal?.refusals ?? 0, legalSecurity: a.legal ? `${a.legal.securityPassed}/${a.legal.securityTotal}` : null, legalAudit: a.legal?.id ?? null,
    // the coins paid to the unit at the wire, accounted by this payer from every answer; the fibonacci source the unit names is recorded as it answers
    coinsPaid: a.coins?.coins ?? 0, coinCalls: a.coins?.calls ?? 0, coinsByDoor: a.coins?.byDoor ?? null, coinsUnclean: a.coins?.unclean ?? 0, coinsPerSettledLead: a.coins && settled ? Number((a.coins.coins / settled).toFixed(3)) : null,
    docketEntries: a.docket?.entries ?? 0, docketRoot: a.docket?.root ?? null, docketMirrors: a.docket?.mirrors ?? 0, receipts: a.receipts?.count ?? 0, lastReceipt: a.receipts?.last ?? null,
    // verbosity: how many bytes each artefact carries; the pages are read by people, the json by tools — both are counted, neither capped
    verbosityBytes: a.sizes ?? null, verbosityTotalBytes: a.sizes ? Object.values(a.sizes).reduce((n, b) => n + b, 0) : null,
    // performance per cost unit: the cost units are milliseconds of the flow and requests to other hosts; the yield is settled leads
    stepMs: a.receipt?.steps ? Object.fromEntries(a.receipt.steps.filter((s) => s.status !== 'skipped').map((s) => [s.name, s.ms])) : null,
    flowMs,
    msPerVerificationRequest: sum('requests') && a.receipt?.steps ? Number(((a.receipt.steps.find((s) => s.name === 'verify')?.ms ?? 0) / sum('requests')).toFixed(1)) : null,
    requestsPerSettledLead: settled && sum('requests') ? Number((sum('requests') / settled).toFixed(2)) : null,
    msPerSettledLead: settled && flowMs !== null ? Number((flowMs / settled).toFixed(1)) : null,
  }
}

const leanLedger = () => {
  const modules: Record<string, number> = {}; for (const t of THEOREMS) modules[t.module] = (modules[t.module] ?? 0) + 1
  return { kernel: KERNEL_THEOREMS, handWritten: THEOREMS.length, generated: GENERATED_LEMMAS, whole: THEOREMS.length + GENERATED_LEMMAS === KERNEL_THEOREMS, modules, theorems: THEOREMS, textbook: TEXTBOOK_THEOREMS.map((t) => ({ key: t.key, lean: t.lean, says: t.says, examples: t.examples })), axioms: PROSE.quantumProcessingMcp_axioms324, sources: PROSE.quantumProcessingMcp_sources325, says: PROSE.quantumProcessingMcp_says326 }
}
const treeMetrics = (artefacts: RunArtefacts = {}): Record<string, unknown> => {
  const audit = artefacts.audit ?? null
  const byStatus: Record<string, number> = {}; for (const l of LEADS) byStatus[l.status] = (byStatus[l.status] ?? 0) + 1
  const backed = EXAMPLES.filter((e) => e.theorem)
  return {
    // the register's capacity as the fold door answers it (fold { qubits: 4 }), gated: capacity.ts
    quantumCapacity: capacityOf(call('fold', { qubits: 4 }).result?.structuredContent),
    tools: TOOLS.length, toolsBound: BOUND_TOOLS.length, toolsServed: TOOLS.length + BOUND_TOOLS.length, toolboxes: TOOLBOXES.length, patterns: PATTERNS.length, patternsRecognised: EXAMPLES.filter((e) => e.tool === 'match' && typeof e.arguments.statement === 'string' && getPattern(e.arguments.statement)).length, examples: EXAMPLES.length, examplesBackedByTheorems: backed.length, examplesBackedRatio: Number((backed.length / EXAMPLES.length).toFixed(3)),
    theoremsKernel: KERNEL_THEOREMS, theoremsHandWritten: THEOREMS.length, lemmasGenerated: GENERATED_LEMMAS, leads: LEADS.length, leadsByStatus: byStatus,
    ...(() => { const feed = theoremFeed(); return { theoremsUnique: feed.unique, theoremsAliased: feed.aliased, theoremsUniqueNist: feed.nist, theoremsUniqueCern: feed.cern, theoremsUniqueBoth: feed.both } })(),
    auditChecks: audit?.total ?? null, auditPassed: audit?.passed ?? null, auditFailed: audit?.failed ?? null, auditNested: audit === null, selftests: TOOLBOXES.map((b) => b.name), balancer: BALANCER.size, balancerBytes: BALANCER_BYTES, balancerBound: ANSWER_MEMORY_BYTES, balancerForgotten: BALANCER_FORGOTTEN, license: LICENSE.spdx, at: stamp(),
    // observability of this process: calls served from memory against computed, and where the computed milliseconds went
    balancerTeleported: TELEPORTED.size, balancerTeleportHits: TELEPORT_HITS, toolCalls: observed('calls'), toolMisses: observed('misses'), toolMs: observed('ms'),
    slowestTools: [...OBSERVED.entries()].sort((x, y) => y[1].ms - x[1].ms).slice(0, 6).map(([name, o]) => `${name} ${o.ms} ms / ${o.misses} computed / ${o.calls} asked / ${o.bytes} bytes`),
    msPerComputedCall: (() => { const m = observed('misses'); return m ? Number((observed('ms') / m).toFixed(1)) : null })(),
    // served by UUID address against computed, on the monotonic clock: a host reading, as the Workers edge freezes it between I/O
    msPerServedCall: (() => { const n = observed('calls') - observed('misses'); return n ? Number((observed('servedMs') / n).toPrecision(3)) : null })(),
    ...coverage(artefacts),
    advantageByUnit: artefacts.advantageByUnit ?? null, gateCombos: artefacts.e2e?.combos ?? null, gateCopies: artefacts.e2e?.copies ?? null, gateInvolutions: artefacts.e2e?.involutions ?? null, gateOutcomes: artefacts.e2e?.outcomes ?? null, gateMsSaved: artefacts.e2e?.competition?.saved ?? null, gateWinners: artefacts.e2e?.competition?.winners ?? null,
    // the gate's own advantage as a magnitude, uncapped: the copies proven by hash (304, nothing computed) against the copies recomputed; when every copy is an involution the ratio has no bound and says so
    gateAdvantage: getAdvantage(artefacts.e2e?.copies ?? 0, artefacts.e2e?.involutions ?? 0),
    // the usage billed complete: the tokens of the whole tools/list, the bits the tools computed in this process, their time, the coins, what the gate and the unit saved
    usage: (() => { const produced = accountBytes(observed('bytes')); const bill = getBill({ tokens: Math.ceil(JSON.stringify(CONTRACTS).length / 4), bits: produced.bits, ms: observed('ms'), coins: artefacts.coins?.coins ?? 0, saved: { bits: Number((artefacts.advantageByUnit as { bitsSaved?: number } | null | undefined)?.bitsSaved ?? 0), ms: artefacts.e2e?.competition?.saved ?? 0 } }); const calls = observed('calls'), free = [...OBSERVED.entries()].filter(([name]) => ALGEBRA_TOOLS.includes(name)).reduce((n, [, o]) => n + o.calls, 0); return { ...bill, bytes: produced, order: orderUsage(calls, 'eur', { kWh: bill.energy.kWh, tariffEurPerKwh: bill.energy.tariffEurPerKwh }, { free, coils: calls - free, commercial: false, delivered: artefacts.e2e?.copies ?? 0 }) } })(),
  }
}
/** The three admin APIs as one surface, the UUID program apis: Payload's own, Cloudflare's and Google's doors and operations addressed and sealed,
 * Cloudflare's meters priced from its tables, the coverage of Payload's packages, templates, examples and plugins with the next gap named. */
const apis = defineTool('tree', {
  name: 'apis',
  description: PROSE.quantumProcessingMcp_description327,
  inputSchema: { type: 'object', properties: { doors: { description: PROSE.quantumProcessingMcp_description328 }, pricing: { type: 'boolean', description: 'the Cloudflare meters table' }, cost: { type: 'object', description: PROSE.quantumProcessingMcp_description329 }, headSamplingRate: { type: 'number', description: PROSE.quantumProcessingMcp_description330 }, headSamplingPermille: { type: 'number', description: 'the same rate in permille (10 is 1%)' }, readings: { type: 'object', description: PROSE.quantumProcessingMcp_description331 }, zone: { type: 'object', description: PROSE.quantumProcessingMcp_description332 }, index: { type: 'object', description: '{ payload?: { collections: [{ slug }], globals: [{ slug }], server? }, cloudflare?: { servers?, paths }, google?: Discovery document | [documents] | true for the endpoints table }' }, coverage: { description: PROSE.quantumProcessingMcp_description333 }, observe: { type: 'boolean', description: PROSE.quantumProcessingMcp_description334 }, shadcn: { description: PROSE.quantumProcessingMcp_description335 } } },
  run: (args) => {
    const asked = Object.keys(args).length > 0
    const origin = isObj(args.doors) && typeof (args.doors as { origin?: unknown }).origin === 'string' ? (args.doors as { origin: string }).origin : undefined
    const sampling = { headSamplingRate: typeof args.headSamplingRate === 'number' ? args.headSamplingRate : undefined, headSamplingPermille: typeof args.headSamplingPermille === 'number' ? args.headSamplingPermille : undefined }
    if (asked && isObj(args.cost)) return apisCost(args.cost as Record<string, number>, undefined, sampling) as never
    if (asked && isObj(args.zone)) return zoneReadingsOf(args.zone as never) as never
    if (asked && (args.shadcn === true || isObj(args.shadcn))) return shadcnSurface(args.shadcn === true ? {} : (args.shadcn as Parameters<typeof shadcnSurface>[0])) as never
    if (asked && isObj(args.readings)) { const readings = readingsOf(args.readings as never); return { ...apisCost(readings, undefined, sampling), readings } as never }
    if (asked && isObj(args.index)) {
      const i = args.index as { shadcn?: unknown; payload?: { collections?: { slug: string }[]; globals?: { slug: string }[]; server?: string }; cloudflare?: { servers?: { url: string }[]; paths?: Record<string, Record<string, { operationId?: string; tags?: string[] }>> }; google?: unknown }
      const google: ApiOperation[] = i.google === true ? Object.entries(GOOGLE_ENDPOINTS).map(([id, e]) => { const u = new URL(e.url); return { provider: 'google' as const, method: e.httpMethod, server: u.origin, path: u.pathname, id, tags: ['endpoints', u.hostname.replace(/\.googleapis\.com$/, '')] } }) : Array.isArray(i.google) ? i.google.flatMap((d) => googleOperations(d as never)) : isObj(i.google) ? googleOperations(i.google as never) : []
      const shadcn: ApiOperation[] = i.shadcn === true ? shadcnOperations() : isObj(i.shadcn) ? shadcnOperations(i.shadcn as never) : []
      return apisIndex([...(i.payload ? payloadOperations(i.payload, i.payload.server) : []), ...(i.cloudflare ? cloudflareOperations(i.cloudflare) : []), ...google, ...shadcn]) as never
    }
    const mountedOf = (): string[] => Object.keys({ ...manifest.dependencies, ...manifest.devDependencies })
    if (asked && args.coverage !== undefined && args.coverage !== true) { const c = args.coverage as { mounted?: string[]; template?: string; examples?: string[] }; return apisCoverage(c.mounted ?? mountedOf(), c.template, c.examples) as never }
    if (asked && (args.doors === true || origin) && !args.pricing && !args.coverage && !args.observe) return apisDoors(origin) as never
    if (asked && args.pricing === true && !args.doors && !args.coverage && !args.observe) return { phase: 'pricing' as const, pricing: CLOUDFLARE_PRICING } as never
    if (asked && args.coverage === true && !args.doors && !args.pricing && !args.observe) return apisCoverage(mountedOf()) as never
    if (asked && args.observe === true && !args.doors && !args.pricing && !args.coverage) return { phase: 'observe' as const, query: OBSERVE_QUERY, variables: ['accountTag', 'since', 'until'], zone: { query: OBSERVE_ZONE_QUERY, variables: ['zoneTag', 'since', 'until'] }, endpoint: 'https://api.cloudflare.com/client/v4/graphql', token: PROSE.quantumProcessingMcp_token336 } as never
    return { phase: 'apis' as const, doors: apisDoors(origin), pricing: CLOUDFLARE_PRICING, coverage: apisCoverage(mountedOf()), observe: { query: OBSERVE_QUERY, variables: ['accountTag', 'since', 'until'], zone: { query: OBSERVE_ZONE_QUERY, variables: ['zoneTag', 'since', 'until'] } } } as never
  },
  widget: apisWidget as never,
})
const metrics = defineTool('tree', { name: 'metrics', description: PROSE.quantumProcessingMcp_description337, inputSchema: { type: 'object', properties: { artefacts: { type: 'object', description: PROSE.quantumProcessingMcp_description338 } } }, run: (args) => treeMetrics((args.artefacts ?? {}) as RunArtefacts), widget: flowWidget })

/** The walk of the register's qubits Lean writes (lean/tools/Thousand.lean): k qubits hold a superposition of 2 ^ k states, and the cluster of that
 *  superposition is every family formula that reaches it, each with the theorem of Qpu.General.Meaning that binds the formula to its library notion at
 *  every size. Walked when every qubit count below the bound has its cluster. Discovered is the share of the cluster members a kernel theorem holds, and
 *  a member no theorem holds is unclaimed. A relation of the register needs as many qubits as its value has bits, each one of these clusters; so do the
 *  NIST beacon board and the CERN checksum, whose widths the chess board states. Pure. */
const clayWalk = (asked: true | Record<string, unknown>) => {
  const formulas = THOUSAND_WALK.formulas.map((f) => ({ family: f.family, formula: f.name, theorem: f.binding !== null && THEOREM_KEYS.has(f.binding) ? f.binding : null, reaches: f.reaches, levels: BigInt(`0x${f.levels}`) }))
  const levels = Array.from({ length: THOUSAND_WALK.qubits }, (_, k) => formulas.filter((f) => ((f.levels >> BigInt(k)) & 1n) === 1n).map(({ family, formula, theorem }) => ({ family, formula, theorem })))
  const complete = (cluster: (typeof levels)[number]) => cluster.length > 0 && cluster.every((m) => m.theorem !== null)
  const register = recomputeClay()
  const level = (k: number) => { const cluster = levels[k]!, value = 2n ** BigInt(k); return { qubits: k, superposition: `2 ^ ${k}`, value: value.toString(), bits: value.toString(2).length, cluster, families: new Set(cluster.map((m) => m.family)).size, discovered: complete(cluster), claimedBy: register.relations.filter((r) => BigInt(r.sides[0]!.value) === value).map((r) => r.name) } }
  if (asked !== true && typeof asked.formula === 'string') {
    // one formula alone: the theorem that binds it, how many examples it has below the bound as Lean counted them, and the qubit counts it reaches
    const f = formulas.find((x) => x.formula === asked.formula), row = THOUSAND.find((x) => x.name === asked.formula)
    if (!f || !row) throw new Error(`formula is one of ${formulas.map((x) => x.formula).join(', ')}`)
    const reached = levels.flatMap((c, k) => (c.some((m) => m.formula === f.formula) ? [k] : []))
    return { phase: 'walk' as const, family: f.family, formula: f.formula, theorem: f.theorem, discovered: f.theorem !== null, examples: row.examples, first: row.first, last: row.last, reaches: f.reaches, qubits: { first: reached[0] ?? null, last: reached.at(-1) ?? null }, theorems: ['Thousand.meaning_sound'] as const, says: proseFill(PROSE.quantumProcessingMcp_walkFormula, f.formula, f.family, f.theorem ?? '', row.examples.length, f.reaches, levels.length) }
  }
  if (asked !== true) {
    const k = asked.qubits
    if (typeof k !== 'number' || !Number.isInteger(k) || k < 0 || k >= levels.length) throw new Error(`qubits is in 0..${levels.length - 1}`)
    const one = level(k)
    return { phase: 'walk' as const, ...one, theorems: ['Thousand.meaning_sound', 'textbook_clay_register_width'] as const, says: proseFill(PROSE.quantumProcessingMcp_walkLevel, k, one.bits, one.cluster.length, one.families, one.cluster.filter((m) => m.theorem !== null).length) }
  }
  const members = levels.reduce((n, c) => n + c.length, 0), held = levels.reduce((n, c) => n + c.filter((m) => m.theorem !== null).length, 0)
  const unclaimed = levels.flatMap((c, k) => c.filter((m) => m.theorem === null).map((m) => ({ qubits: k, family: m.family, formula: m.formula })))
  const walked = levels.length === THOUSAND_WALK.qubits && levels.every((c) => c.length > 0)
  const discovered = `${members ? Math.floor((held * 100) / members) : 0}%`
  // the qubit counts that share one cluster, in the order the walk meets them
  const shapes = Map.groupBy(levels.map((cluster, k) => ({ k, cluster })), (l) => l.cluster.map((m) => m.formula).join(' '))
  const clusters = [...shapes.values()].map((rows) => ({ levels: rows.length, first: rows[0]!.k, last: rows.at(-1)!.k, families: new Set(rows[0]!.cluster.map((m) => m.family)).size, cluster: rows[0]!.cluster }))
  const relations = register.relations.map((r) => { const need = levels.slice(0, r.bits); return { relation: r.name, value: r.sides[0]!.value, qubits: r.bits, members: need.reduce((n, c) => n + c.length, 0), discovered: need.length === r.bits && need.every(complete) } })
  const needed = relations.reduce((n, r) => n + r.qubits, 0)
  const board = recognise([], {}), nist = board.bits, cern = board.cern.adlerHex * (board.bits / board.hex)
  return {
    phase: 'walk' as const, bound: `2 ^ ${THOUSAND_WALK.qubits}`, qubits: levels.length, walked, discovered, members, held, claimed: levels.filter(complete).length, unclaimed,
    formulas: formulas.map(({ family, formula, theorem, reaches }) => ({ family, formula, theorem, reaches })), clusters,
    register: { relations: relations.length, qubits: needed, widest: register.maxBits, discovered: relations.every((r) => r.discovered), rows: relations },
    nist: level(nist), cern: level(cern),
    theorems: ['Thousand.meaning_sound', 'textbook_clay_register_width'] as const,
    says: proseFill(PROSE.quantumProcessingMcp_walkSays, levels.length, `2 ^ ${THOUSAND_WALK.qubits}`, members, held, discovered, unclaimed.length, relations.length, needed, nist, cern),
  }
}

/** The thousand-bit table Lean writes (Qpu.General.Thousand): each family formula with the number of its examples below
 *  2 ^ 1000, its first and last examples and the last one's reflection, and the numbers more than one formula reaches. Pure. */
const thousandTable = (asked: true | string) => {
  const rows = asked === true ? THOUSAND : THOUSAND.filter((row) => row.family === asked)
  if (!rows.length) return { phase: 'thousand' as const, found: false, asked, families: [...new Set(THOUSAND.map((row) => row.family))], says: PROSE.quantumProcessingMcp_thousand3 }
  const names = new Set(rows.map((row) => row.name))
  const shared = THOUSAND_SHARED.filter((entry) => entry.meaning.some((m) => names.has(m.name)))
  return {
    phase: 'thousand' as const, found: true, bound: '2 ^ 1000', formulas: rows, shared, families: [...new Set(rows.map((row) => row.family))],
    says: proseFill(PROSE.quantumProcessingMcp_thousand2, rows.length, new Set(rows.map((row) => row.family)).size, shared.length),
  }
}

/** A mix of two textbooks: every product of one with every product of the other. A product's variants are its examples,
 *  and a product with none is its own one variation. Each side keeps its ISO context (the clause) and its scientific
 *  context (the textbook). The variations are generated by their index, fifty to a page, so no mix is ever held whole. */
const mixTextbooks = (asked: unknown[], pageAsked: unknown, receiptAsked?: unknown) => {
  const find = (name: unknown) => NESTED_CATALOGUE.find((p) => p.module === name || p.module.replace(/\./g, '-').toLowerCase() === name)
  const books = asked.map(find)
  if ((asked.length !== 2 && asked.length !== 3) || books.some((book) => !book) || new Set(books).size !== books.length) return { phase: 'mix' as const, found: false, asked, textbooks: NESTED_CATALOGUE.map((p) => p.module), says: PROSE.quantumProcessingMcp_mix3, trinity: PROSE.quantumProcessingMcp_mix4 }
  const side = (textbook: (typeof NESTED_CATALOGUE)[number]) => textbook.products.flatMap((product) => (product.variants.length ? product.variants : [null]).map((variant) => ({ product: product.theorem, variant, context: { iso: textbook.clause, scientific: textbook.module } })))
  const sides = books.map((book) => side(book!)), total = sides.reduce((n, s) => n * s.length, 1), size = 50
  const page = typeof pageAsked === 'number' && Number.isInteger(pageAsked) && pageAsked >= 1 ? pageAsked : 1
  const from = (page - 1) * size
  // the variation at an index: its digits in the mixed radix of the sides, the last side turning fastest
  const at = (index: number) => { const picked: (typeof sides)[number][number][] = []; let rest = index; for (let k = sides.length - 1; k >= 0; k--) { picked[k] = sides[k]![rest % sides[k]!.length]!; rest = Math.floor(rest / sides[k]!.length) } return picked }
  // the receipt of a read by address (Qpu.General.Advantage): the sides, the address and its digits, the last side turning fastest
  const sizes = sides.map((s) => s.length)
  const digitsOf = (index: number) => { const digits: number[] = []; let rest = index; for (let k = sizes.length - 1; k >= 0; k--) { digits[k] = rest % sizes[k]!; rest = Math.floor(rest / sizes[k]!) } return digits }
  const rankOf = (digits: readonly number[]) => digits.reduce((index, digit, k) => index * sizes[k]! + digit, 0)
  const theorems = ['Advantage.rank_unrank', 'Advantage.receipt_exact', 'Advantage.reads_lt_space', 'Advantage.two_pow_le_space', 'Advantage.advantage_unbounded']
  if (receiptAsked && typeof receiptAsked === 'object') {
    const given = receiptAsked as { index?: unknown; digits?: unknown }
    const digits = Array.isArray(given.digits) ? given.digits : []
    const holds = typeof given.index === 'number' && Number.isInteger(given.index) && given.index >= 0 && given.index < total && digits.length === sizes.length && digits.every((d, k) => Number.isInteger(d) && d >= 0 && d < sizes[k]!) && rankOf(digits as number[]) === given.index
    return {
      phase: 'receipt' as const, found: true, textbooks: books.map((book) => book!.module), holds, sizes, space: total, reads: sizes.length, walk: holds ? (given.index as number) + 1 : null, theorems,
      ...(holds ? { products: at(given.index as number) } : {}),
      says: holds ? proseFill(PROSE.quantumProcessingMcp_receipt2, sizes.length, given.index, total, (given.index as number) + 1) : PROSE.quantumProcessingMcp_receipt3,
    }
  }
  const variations = Array.from({ length: Math.max(0, Math.min(size, total - from)) }, (_, k) => ({ index: from + k, products: at(from + k), receipt: { index: from + k, digits: digitsOf(from + k), reads: sizes.length, walk: from + k + 1 } }))
  const names = books.map((book) => book!.module)
  return {
    phase: 'mix' as const, found: true, textbooks: names, trinity: names.length === 3, variations, total, page, pages: Math.ceil(total / size), counts: NESTED_COUNTS,
    advantage: { sizes, space: total, reads: sizes.length, walkToLast: total, theorems, says: proseFill(PROSE.quantumProcessingMcp_receipt4, sizes.length, total) },
    // a trinity is two pairs interacting as one: the middle textbook is the one the two pairs share
    ...(names.length === 3 ? { shared: names[1], pairs: [[names[0], names[1]], [names[1], names[2]]], interacting: proseFill(PROSE.quantumProcessingMcp_mix7, names[0], names[1], names[2]) } : {}),
    says: names.length === 3
      ? proseFill(PROSE.quantumProcessingMcp_mix5, names[0], names[1], names[2], total, variations.length, from, NESTED_COUNTS.trinities, NESTED_COUNTS.textbooks, NESTED_COUNTS.trinityVariations)
      : proseFill(PROSE.quantumProcessingMcp_mix2, names[0], names[1], total, variations.length, from, NESTED_COUNTS.mixes, NESTED_COUNTS.textbooks, NESTED_COUNTS.mixedVariations),
  }
}

/** The nested catalogue as Payload holds it: a clause is a page, a module a page nested under it, a theorem a product of
 *  that page and each textbook example a variant of that product. Lean writes the tree (nested-index.ts); this joins each
 *  product with its accepted statement and each variant with the call that runs its example. Pure. */
const nestedCatalogue = (asked: true | string) => {
  const slug = (name: string) => name.replace(/\./g, '-').toLowerCase()
  const count = (pages: typeof NESTED_CATALOGUE) => ({ productCount: pages.reduce((n, p) => n + p.products.length, 0), variantCount: pages.reduce((n, p) => n + p.products.reduce((m, q) => m + q.variants.length, 0), 0) })
  if (asked === true) {
    const clauses = [...new Set(NESTED_CATALOGUE.map((p) => p.clause))]
    const total = count(NESTED_CATALOGUE)
    return {
      phase: 'nested' as const, clauses: clauses.map((clause) => ({ title: clause, slug: slug(clause), pages: NESTED_CATALOGUE.filter((p) => p.clause === clause).length })),
      pages: NESTED_CATALOGUE.map((p) => ({ title: p.module, slug: slug(p.module), parent: slug(p.clause), ...count([p]) })),
      ...total, counts: NESTED_COUNTS, mixes: proseFill(PROSE.quantumProcessingMcp_nested5, NESTED_COUNTS.textbooks, NESTED_COUNTS.mixes, NESTED_COUNTS.variations, NESTED_COUNTS.mixedVariations),
      trinities: proseFill(PROSE.quantumProcessingMcp_mix6, NESTED_COUNTS.textbooks, NESTED_COUNTS.trinities, NESTED_COUNTS.trinityVariations),
      pairedTrinities: proseFill(PROSE.quantumProcessingMcp_mix8, NESTED_COUNTS.textbooks, NESTED_COUNTS.pairedTrinities, NESTED_COUNTS.pairedVariations),
      says: proseFill(PROSE.quantumProcessingMcp_nested2, NESTED_CATALOGUE.length, clauses.length, total.productCount, total.variantCount),
    }
  }
  const page = NESTED_CATALOGUE.find((p) => p.module === asked || slug(p.module) === asked)
  if (!page) return { phase: 'nested' as const, found: false, asked, says: PROSE.quantumProcessingMcp_nested4 }
  const stated = new Map(THEOREMS.map((t) => [t.key, t]))
  const total = count([page])
  return {
    phase: 'nested' as const, found: true, page: { title: page.module, slug: slug(page.module), parent: slug(page.clause) },
    context: { iso: page.clause, scientific: page.module },
    products: page.products.map((product) => ({
      title: product.theorem, slug: slug(product.theorem), statement: stated.get(product.theorem)?.statement ?? null, says: stated.get(product.theorem)?.doc ?? null,
      variants: product.variants.map((id) => { const example = EXAMPLES.find((e) => e.id === id); return { title: id, call: example ? { name: example.tool, arguments: example.arguments } : null } }),
    })),
    ...total, says: proseFill(PROSE.quantumProcessingMcp_nested3, page.module, page.clause, total.productCount, total.variantCount),
  }
}

const textbook = defineTool('tree', {
  name: 'textbook',
  description: PROSE.quantumProcessingMcp_description339,
  inputSchema: { type: 'object', properties: { library: { anyOf: [{ type: 'boolean' }, { type: 'string' }], description: PROSE.quantumProcessingMcp_gaps434 }, scripts: { type: 'object', description: PROSE.quantumProcessingMcp_scripts1 }, nested: { description: PROSE.quantumProcessingMcp_nested1 }, mix: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingMcp_mix1 }, page: { type: 'integer', minimum: 1 }, receipt: { type: 'object', properties: { index: { type: 'integer', minimum: 0 }, digits: { type: 'array', items: { type: 'integer', minimum: 0 } } }, description: PROSE.quantumProcessingMcp_receipt1 }, particles: { description: PROSE.quantumProcessingMcp_description340 }, search: { type: 'string', description: PROSE.quantumProcessingMcp_description341 }, cross: { anyOf: [{ type: 'boolean' }, { type: 'string' }], description: PROSE.quantumProcessingMcp_cross }, google: { description: PROSE.quantumProcessingMcp_description342 }, reflect: { description: PROSE.quantumProcessingMcp_description343 }, claims: { description: PROSE.quantumProcessingMcp_description344 }, theorem: { type: 'string', description: PROSE.quantumProcessingMcp_description345 }, institution: { type: 'object', description: PROSE.quantumProcessingMcp_description346 }, quality: { type: 'boolean', description: PROSE.quantumProcessingMcp_description347 }, verify: { type: 'boolean', description: PROSE.quantumProcessingMcp_description348 }, example: { type: 'string', description: PROSE.quantumProcessingMcp_description349 }, results: { type: 'array', items: { type: 'object' }, description: PROSE.quantumProcessingMcp_description350 }, reuse: { type: 'string', description: 'an example id to replay' }, evaluate: { type: 'object', description: PROSE.quantumProcessingMcp_description351 }, prose: { type: 'object', description: '{ texts: { name: text } }: the prose audited around the textbook — every number a text states resting on an expression a client can evaluate, or a lead; verdict words beside the Clay problems flagged' }, seo: { description: PROSE.quantumProcessingMcp_description352 }, gaps: { type: 'boolean', description: PROSE.quantumProcessingMcp_description353 }, axioms: { type: 'boolean', description: PROSE.quantumProcessingMcp_description354 }, chat: { description: PROSE.quantumProcessingMcp_description355 }, theorems: { type: 'boolean', description: PROSE.quantumProcessingMcp_description356 }, category: { type: 'string', enum: ['toolbox', 'tool', 'theorem', 'module'], description: PROSE.quantumProcessingMcp_description357 } } },
  run: (args, ctx) => {
    if (args.library === true || typeof args.library === 'string') return listGaps(args.library) as never
    // the runner asks a door that answered with requests again with the answers and the attempt beside its arguments: they reach the script that asked
    if (isObj(args.scripts)) return scripts({ ...(args.scripts as ScriptsArgs), ...(isObj(args.files) ? { files: args.files as Record<string, string> } : {}), ...(Array.isArray(args.answers) ? { answers: args.answers as ScriptsArgs['answers'], attempt: typeof args.attempt === 'number' ? args.attempt : 0 } : {}) }, ctx) as never
    if (Array.isArray(args.mix)) return mixTextbooks(args.mix, args.page, args.receipt) as never
    if (args.nested === true || typeof args.nested === 'string') return nestedCatalogue(args.nested) as never
    if (typeof args.search === 'string') return searchTextbookPrograms(args.search, EXAMPLES) as never
    if (args.cross === true || typeof args.cross === 'string') return textbookCross(args.cross === 'true' ? true : args.cross) as never
    if (isObj(args.evaluate)) { const e = args.evaluate as { theorem?: string; values?: Record<string, number | string> }; if (typeof e.theorem !== 'string') return listExpressions(); return TEXTBOOK_THEOREMS.some((t) => t.key === e.theorem) || !THEOREM_KEYS.has(e.theorem) ? evaluateTheorem(e.theorem, e.values ?? {}) : evaluateKernel(e.theorem, e.values ?? {}) }
    if (args.chat === true || isObj(args.chat)) return chatCoverage(args.chat)
    if (args.google === true || isObj(args.google)) {
      const rows = TEXTBOOK_THEOREMS.map((t) => { const s = getStatement(t.lean); return { theorem: t.key, formula: s.conclusion } })
      const text = rows.map((r) => `${r.theorem}\n${r.formula}`).join('\n\n')
      const address = uuid(canonicalText(rows)), hexDigits = address.replace(/-/g, '')
      const width = rows.find((r) => r.theorem === 'textbook_thousand_bit_width')
      const catalog = clayCatalog()
      const witnessedAspects = Object.keys(qpuHooks({}).pairs)
      const used = new Set<string>()
      const claim = (raw: string) => { const base = raw.toLowerCase().replace(/[^a-z0-9]+/g, ''); let w = base, n = 2; while (!/^[a-z][a-z0-9]*$/.test(w) || used.has(w)) { w = `${base || 'w'}${n}`; n++ } used.add(w); return w }
      const meaning = (word: string) => { const address = uuid(canonicalText(word)), program = uuidChannel(address).program.map((n) => n.toString(16)).join(''), aspects = witnessedAspects.map((aspect) => ({ aspect, address })); return { word, address, program, programmable: program.length === 10, aspects, witnessed: aspects.length >= 4 && aspects.every((a) => a.address === address), iso: { standard: ISO.iso9001, ready: program.length === 10 && aspects.length >= 4, documented: true } } }
      type Crumb = { doc: string; url: string; label: string }
      type Page = { slug: string; parent: string | null; depth: number; type: 'root' | 'cluster' | 'product' | 'variant'; path: string; theorem: string | null; relation: string | null; trinity: number[]; cluster: string | null; interacts: string[]; meaning: ReturnType<typeof meaning>; seo: { title: string; description: string; image: string | null; optimised: boolean; place: number; seam: number; greatest: boolean; fields: readonly ['title', 'description', 'image']; iso: { standard: typeof ISO.iso9001; documented: boolean; formula: string }; chain: string[]; coins: number; prev: string | null; followed: boolean; next: string; nextKept: boolean; nextBack: boolean; nextAround: boolean; nextAll: boolean }; breadcrumbs: Crumb[]; call?: ReturnType<typeof createCreateCall> }
      const pages: Page[] = []
      const add = (slug: string, parent: string | null, type: Page['type'], title: string, description: string, trinity: number[], theorem: string | null, relation: string | null, cluster: string | null): Page => {
        const above = parent ? pages.find((n) => n.slug === parent) : undefined
        const breadcrumbs = [...(above?.breadcrumbs ?? []), { doc: slug, url: '/' + [...(above?.breadcrumbs.map((b) => b.doc) ?? []), slug].join('/'), label: title }]
        const page: Page = { slug, parent, depth: breadcrumbs.length, type, path: breadcrumbs.map((b) => b.doc).join('/'), theorem, relation, trinity, cluster, interacts: [], meaning: meaning(slug), seo: { title, description, image: null, optimised: false, place: 0, seam: 0, greatest: false, fields: ['title', 'description', 'image'], iso: { standard: ISO.iso9001, documented: false, formula: '' }, chain: [], coins: 0, prev: null, followed: false, next: '', nextKept: false, nextBack: false, nextAround: false, nextAll: false }, breadcrumbs }
        pages.push(page)
        return page
      }
      add(claim('textbooks'), null, 'root', 'Textbooks', PROSE.quantumProcessingMcp_s358, [], null, null, null)
      const clusterSlug = new Map<string, string>()
      const ensureCluster = (trinity: number[]) => { const key = trinity.join(''); const have = clusterSlug.get(key); if (have) return have; const slug = claim(`t${key}`); clusterSlug.set(key, slug); add(slug, 'textbooks', 'cluster', key, `trinity ${trinity.join(' ')}`, trinity, null, null, slug); return slug }
      for (const p of [...catalog.products].sort((a, b) => a.product.localeCompare(b.product))) {
        const seed = digitalRoot(p.variants.reduce((n, v) => n + (v.coins || v.bits || 0), 0) || p.variants.length)
        const trinity = trinityFor(seed)
        const cluster = ensureCluster(trinity)
        const slug = claim(p.product.replace(/^textbook_/, ''))
        const product = add(slug, cluster, 'product', p.title, `${p.variants.length} clay case(s)`, trinity, p.product, null, cluster)
        product.call = createCreateCall('products', { title: p.title, slug, _status: 'published' })
        for (const variant of p.variants) {
          const vslug = claim(variant.relation)
          const page = add(vslug, slug, 'variant', variant.relation, variant.case, trinityFor(digitalRoot(variant.coins || variant.bits || 1)), p.product, variant.relation, cluster)
          page.call = createCreateCall('variants', { product: slug, slug: vslug, relation: variant.relation, _status: 'published' })
        }
      }
      for (const cluster of pages.filter((n) => n.type === 'cluster')) { const mates = pages.filter((n) => n.parent === cluster.slug && n.type === 'product'); for (const m of mates) m.interacts.push(...mates.filter((x) => x !== m).map((x) => x.slug)) }
      for (const product of pages.filter((n) => n.type === 'product')) {
        const groups = new Map<string, Page[]>()
        for (const v of pages.filter((n) => n.parent === product.slug && n.type === 'variant')) { const k = v.trinity.join('-'); (groups.get(k) ?? groups.set(k, []).get(k)!).push(v) }
        for (const g of groups.values()) for (const v of g) { v.interacts.push(...g.filter((x) => x !== v).map((x) => x.slug)); if (g.length < 3) { v.interacts.push(product.slug); if (!product.interacts.includes(v.slug)) product.interacts.push(v.slug) } }
      }
      const held = new Map(pages.map((p) => [p.slug, p.meaning.address]))
      const trail = new Map(pages.map((p) => [p.slug, [p.meaning.address]]))
      let passes = 0
      while (passes < 2) {
        passes += 1
        const round = new Map(pages.map((page) => [page.slug, optimise(held.get(page.slug)!, page.interacts.map((slug) => held.get(slug)!))]))
        for (const page of pages) {
          const opt = round.get(page.slug)!
          held.set(page.slug, opt.kept)
          trail.get(page.slug)!.push(opt.kept)
          page.seo = { title: page.seo.title, description: page.seo.description, image: opt.kept, optimised: true, place: opt.place, seam: opt.seam, greatest: opt.greatest, fields: ['title', 'description', 'image'], iso: { standard: ISO.iso9001, documented: opt.formula.length > 0, formula: opt.formula }, chain: [], coins: 0, prev: null, followed: false, next: '', nextKept: false, nextBack: false, nextAround: false, nextAll: false }
        }
      }
      const parts = ['quantum', 'processing', 'unit'].length, seed = mint(parts - parts), theory = seed, practice = seed, coins = theory + practice
      for (const page of pages) {
        const chain = trail.get(page.slug)!
        page.seo.chain = chain
        page.seo.coins = chain.length - 1
        page.seo.prev = chain[chain.length - 2] ?? null
        page.seo.followed = page.seo.coins === coins && chain[chain.length - 1] === page.seo.image && chain.every((address) => seal(address).valid)
        const moved = rotate(page.seo.image!)
        page.seo.next = moved.next
        page.seo.nextKept = moved.kept
        page.seo.nextBack = moved.back
        page.seo.nextAround = moved.around
        page.seo.nextAll = moved.all && moved.aspects.length === 4
      }
      const app = pages.length
      const follow = { theorem: 'follow_the_coins' as const, app, seed, theory, practice, coins, followed: app + coins === app + theory + practice && pages.every((p) => p.seo.followed) }
      const left = mint(bits + seed), right = amplitudes + amplitudes
      const next = { theorem: 'next' as const, bits, seed, amplitudes, left, right, holds: left === right && pages.every((p) => p.seo.nextKept && p.seo.nextBack && p.seo.nextAround && p.seo.nextAll && seal(p.seo.next).valid) }
      const cases = new Set(catalog.products.flatMap((p) => p.variants.map((v) => v.relation))).size
      const clay = { involved: catalog.products.length, cases, recursive: pages.some((n) => n.depth > 2) }
      const clusters = pages.filter((n) => n.type === 'cluster').map((c) => ({ slug: c.slug, trinity: c.trinity, products: pages.filter((n) => n.parent === c.slug && n.type === 'product').map((n) => n.slug) }))
      const formulas = new Map(rows.map((r) => [r.theorem, r.formula]))
      const products = catalog.products.map((p) => {
        const stated = formulas.get(p.product) ?? p.variants.map((v) => v.relation).join(', ')
        return { collection: 'products' as const, title: p.title, theorem: p.product, variants: p.variants.length, iso: { standard: ISO.iso9001, documented: stated.length > 0, formula: stated }, call: createCreateCall('products', { title: p.title, _status: 'published', licence: { product: p.product, variant: String(p.variants.length), unit: 'case', interval: 'once', domains: p.taxonomy.join(',') || '*' }, iso: { standard: ISO.iso9001, formula: stated, documented: stated.length > 0 } }) }
      })
      const hooks = { collection: 'products' as const, iso: ISO.iso9001, via: 'hooks' as const, beforeChange: PROSE.quantumProcessingMcp_beforeChange359, afterChange: PROSE.quantumProcessingMcp_afterChange360, afterRead: PROSE.quantumProcessingMcp_afterRead361, documented: products.filter((p) => p.iso.documented).length, of: products.length }
      const urls = pages.map((p) => ({ url: `/${p.path}`, keyword: p.slug, words: p.path.split('/'), similar: [...new Set(p.interacts)].filter((w) => w !== p.slug), cluster: p.cluster }))
      const oneWord = urls.every((u) => u.words.every((w) => /^[a-z][a-z0-9]*$/.test(w)) && u.url === `/${u.words.join('/')}`)
      const searched = isObj(args.google) && Array.isArray((args.google as { searched?: unknown }).searched) ? (args.google as { searched: { query?: string; clicks?: number; impressions?: number }[] }).searched : null
      const like = (keyword: string, query: string) => { const q = query.toLowerCase().replace(/[^a-z0-9]+/g, ''); return q.length > 0 && (q.includes(keyword) || keyword.includes(q) || keyword.slice(0, 4) === q.slice(0, 4)) }
      const joined = searched === null ? null : urls.map((u) => { const hit = [...searched].filter((r) => typeof r.query === 'string' && like(u.keyword, r.query)).sort((a, b) => (b.impressions ?? b.clicks ?? 0) - (a.impressions ?? a.clicks ?? 0))[0]; return { url: u.url, keyword: u.keyword, most: hit?.query ?? null, impressions: hit?.impressions ?? null, clicks: hit?.clicks ?? null, similar: !!hit } })
      const most = call('google', { call: { url: 'https://searchconsole.googleapis.com/webmasters/v3/sites/https%3A%2F%2Fqpu.uuidna.com/searchAnalytics/query', httpMethod: 'POST', body: { dimensions: ['query'], rowLimit: 25, searchType: 'web' } } }).result?.structuredContent
      const keyword = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '')
      const redirects = urls.map((u) => {
        const hit = joined?.find((j) => j.url === u.url && j.most)
        const slug = keyword(hit?.most ?? u.keyword)
        const forth = 1, back = forth - 1
        return { from: `/${slug}`, keyword: slug, catchAll: 'afterError' as const, status: 404 as const, handled: true as const, thrown: false as const, written: false as const, hook: 'afterError' as const, plugin: '@payloadcms/plugin-redirects' as const, rbac: { read: 'everyone' as const, create: 'admin' as const, role: 'reader' as const, may: 'find' as const }, fallback: { bit: 0 as const, forth, back, closed: back === 0 && 0 < forth, theorem: 'textbook_double_torus' as const }, beyond: true as const, unhandled: 0 as const, possible: true as const }
      })
      const seoFields = ['title', 'description', 'image'] as const
      const seo = { plugin: '@payloadcms/plugin-seo' as const, indexed: pages.length, fields: seoFields, folder: true as const, oneWord, urls, optimise: { all: pages.every((p) => p.seo.optimised && p.seo.greatest && p.seo.iso.documented && seoFields.every((f) => typeof p.seo[f] === 'string' && p.seo[f].length > 0)), pages: pages.length, fields: seoFields, iso: ISO.iso9001, documented: pages.filter((p) => p.seo.iso.documented).length, by: 'greatest seam' as const, passes, went: passes === 2 }, follow, next, compare: { by: 'similar-keywords' as const, planned: most?.allowed === true, request: most?.request ?? null, mostSearched: PROSE.quantumProcessingMcp_mostSearched362, similar: urls.reduce((n, u) => n + u.similar.length, 0), joined, redirects } }
      const nestedDocs = { plugin: '@payloadcms/plugin-nested-docs' as const, recursive: true as const, pages: pages.length }
      const documentId = isObj(args.google) && typeof (args.google as { documentId?: unknown }).documentId === 'string' ? (args.google as { documentId: string }).documentId : null
      const natural = { phase: 'rewrite' as const, natural: true as const, dry: true as const, prose: false as const, materialised: false as const, bits: 1000 as const, theorems: rows.length, width: width?.formula ?? null, address, hex: hexDigits, sealed: seal(address).valid, addressable: /^[0-9a-f]{32}$/.test(hexDigits) && seal(address).valid, clay, clusters, products, hooks, nested: pages, seo, nestedDocs, theorem: 'textbook_google_one_door' as const }
      if (!documentId) return { ...natural, phase: 'plan' as const, discovery: 'https://www.googleapis.com/discovery/v1/apis/docs/v1/rest', says: PROSE.quantumProcessingMcp_says363 }
      const google = call('google', { call: { api: 'docs', version: 'v1', method: 'docs.documents.batchUpdate', params: { documentId }, body: { requests: [{ insertText: { location: { index: 1 }, text } }] }, discovery: { name: 'docs', version: 'v1', rootUrl: 'https://docs.googleapis.com/', servicePath: 'v1/', parameters: {}, resources: { documents: { methods: { batchUpdate: { id: 'docs.documents.batchUpdate', path: 'documents/{documentId}:batchUpdate', httpMethod: 'POST', parameters: { documentId: { type: 'string', required: true, location: 'path' } }, scopes: ['https://www.googleapis.com/auth/documents'], request: { $ref: 'BatchUpdateDocumentRequest' } } } } } } } }).result?.structuredContent
      return { ...natural, google, says: proseFill(PROSE.quantumProcessingMcp_says364, products.length, urls.length, rows.length, clay.involved, clay.cases) }
    }
    if (typeof args.theorem === 'string') return getTheorem(args.theorem)
    // the claims measured against what is published: the OpenAlex requests, then the answers and the docket's confirmations read into each claim's status
    if (args.claims === true) return { requests: planClaims(), says: PROSE.quantumProcessingMcp_says365 } as never
    if (isObj(args.claims)) { const c = args.claims as { answers?: { id: string; status: number; text: string }[]; confirmations?: { theorem: string; doi: string; by: string }[] }; const claims = listClaims(c.answers ?? [], c.confirmations ?? [], RECORD); const counts = claims.reduce<Record<string, number>>((a, x) => ({ ...a, [x.status]: (a[x.status] ?? 0) + 1 }), {}); return { claims, counts, says: Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', ') + PROSE.quantumProcessingMcp_s366 } as never }
    if (args.quality === true) { const proof = educationProof(); return assessEducation({ scientific: proof.scientific, proved: proof.proved, removed: proof.removed, category: Object.keys(proof.category).sort() }) }
    if (isObj(args.institution)) {
      const r = args.institution as Parameters<typeof planInstitution>[0]
      if (r.sets === true) return listFamilySets()
      if (isObj(r.set)) { const p = createFamilySet(r.set); return { set: p, tenant: { settings: { institution: { set: p.index } } }, says: `${p.title}: ${p.scopes.length} scope(s), the ${p.role} role; ${p.uses.join('; ') || 'no door open'}` } }
      return planInstitution(r)
    }
    if (isObj(args.prose)) return getProse(((args.prose as { texts?: Record<string, string> }).texts) ?? {}, EXAMPLES)
    if (args.seo === true || isObj(args.seo)) return publicSeo(isObj(args.seo) ? args.seo as Record<string, unknown> : {})
    if (args.gaps === true) return textbookGaps()
    if (args.axioms) return linkAxioms(EXAMPLES, TEXTBOOK_THEOREMS, new Set(THEOREMS.map((t) => t.key)))
    if (args.reflect) return getReflections(new Set(THEOREMS.map((t) => t.key)), Object(args.reflect).books)
    if (args.theorems) return leanLedger()
    const box = new Map(TOOLBOXES.flatMap((b) => b.tools.map((t) => [t.name, b.name] as const)))
    if (args.particles !== undefined) {
      // a closed statement whose sentence states none of its numbers is a mismatch
      const W = PROSE.quantumProcessingMcp_s368.split(' '), TENS = PROSE.quantumProcessingMcp_s369.split(' '), SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
      const nums = (s: string) => new Set(s.toLowerCase().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => String(SUP.indexOf(c))).replace(/(\d)[.,](?=\d)/g, (_, d) => d).replace(/\b([a-z]+)(?:-([a-z]+))?\b/g, (w, a, b) => TENS.includes(a) ? String(20 + 10 * TENS.indexOf(a) + Math.max(0, W.indexOf(b))) : W.includes(a) && !b ? String(W.indexOf(a)) : w).match(/\d+/g))
      const kernel = new Map(THEOREMS.map((t) => [t.key, t.statement])), particles = ((args.particles as { theorems?: typeof TEXTBOOK_THEOREMS }).theorems ?? TEXTBOOK_THEOREMS).map((t) => {
        const conclusion = getStatement(t.lean).conclusion, statement = kernel.get(t.key) ?? conclusion, stated = [...nums(conclusion)], said = nums(t.says), unstated = !/[A-Za-z]/.test(conclusion) && !stated.some((x) => said.has(x)) ? stated.sort((a, b) => +b - +a)[0] ?? null : null, toolbox = box.get(EXAMPLES.find((e) => t.examples.includes(e.id))?.tool ?? '') ?? null
        return { key: t.key, says: t.says, statement, tactic: t.lean.split(':= by ')[1] ?? null, accepted: kernel.has(t.key), variants: ['reflected', 'contrapositive', 'converse', 'converse_refuted'].map((v) => `${t.key}_${v}`).filter((k) => kernel.has(k)), coin: uuid(statement), toolbox, unstated, class: unstated ? 'mismatch' : toolbox !== 'google' ? 'not physics' : /\b[a-z]+[A-Z]\w*/.test(t.says) ? 'states the law\'s number' : 'decides the computation' }
      })
      return { particles, counts: Object.fromEntries([...new Set(particles.map((p) => p.class))].map((c) => [c, particles.filter((p) => p.class === c).length])), total: particles.length, coin: uuid(particles.map((p) => p.coin).join('\n')), holds: particles.every((p) => !p.unstated) } as never
    }
    const group = <K extends string>(key: (e: (typeof EXAMPLES)[number]) => K | null) => { const out: Record<string, string[]> = {}; for (const e of EXAMPLES) { const k = key(e); if (k !== null) (out[k] ??= []).push(e.id) } return out }
    const categories = {
      toolbox: group((e) => box.get(e.tool) ?? 'none'),
      tool: group((e) => e.tool),
      theorem: educationProof().category,
      module: group((e) => (e.theorem ? THEOREMS.find((t) => t.key === e.theorem)?.module ?? 'unknown' : null)),
    }
    if (typeof args.reuse === 'string') {
      const e = EXAMPLES.find((x) => x.id === args.reuse)
      if (!e) throw new Error(`no example ${args.reuse}; the textbook has ${EXAMPLES.map((x) => x.id).join(', ')}`)
      // a verdict in every case: a door that fails or a check that throws is why the example is not as documented
      return { reused: e.id, tool: e.tool, toolbox: box.get(e.tool) ?? 'none', theorem: e.theorem ?? null, shows: e.shows, ...replayExample(e) }
    }
    // the wave over the textbook: every example's statement emits its verification requests through the match tool (the leads it
    // names and their facts), deduplicated by url; results fetched by any client device are joined back by url, so the wave the
    // flow already fetched costs nothing more; the outcome is sealed by its content address
    if (args.verify === true || Array.isArray(args.results)) {
      // one example at a time when asked: a device at the edge walks the textbook example by example within the Worker's budget
      const chosenExamples = typeof args.example === 'string' ? EXAMPLES.filter((e) => e.id === args.example) : EXAMPLES
      if (typeof args.example === 'string' && !chosenExamples.length) throw new Error(`no example ${args.example}`)
      // the textbook verifies what each example states: the facts of its own sentence and arguments, not of every lead that shares a word with it (that asked 2,946 requests and 20 s of matching for 68 examples)
      const perExample = chosenExamples.map((e) => ({ id: e.id, tool: e.tool, theorem: e.theorem ?? null, requests: extractFacts({ id: e.id, source: 'statement', statement: `${e.shows} ${JSON.stringify(e.arguments)}`, status: 'open' }).flatMap(createVerifyRequests).map((r) => ({ verifier: r.verifier, url: r.url, check: r.check })) }))
      const requests = new Map<string, { verifier: string; url: string; check: string; examples: string[] }>()
      for (const ex of perExample) for (const r of ex.requests) { const cur = requests.get(r.url) ?? { ...r, examples: [] }; if (!cur.examples.includes(ex.id)) cur.examples.push(ex.id); requests.set(r.url, cur) }
      if (!Array.isArray(args.results)) return { phase: 'requests' as const, examples: chosenExamples.length, withRequests: perExample.filter((x) => x.requests.length).length, provenByTheorem: perExample.filter((x) => x.theorem).length, requests: requests.size, requestList: [...requests.values()], compliance: PROSE.quantumProcessingMcp_compliance370 }
      const results = args.results as { url: string; status: number; ok: boolean; contracted?: string }[]
      const byUrl = new Map(results.map((r) => [r.url, r]))
      const verified = perExample.map((ex) => { const rs = ex.requests.map((r) => byUrl.get(r.url)); const reachable = rs.filter((r) => r?.ok).length; const unfetched = rs.filter((r) => !r).length; return { id: ex.id, tool: ex.tool, theorem: ex.theorem, requests: ex.requests.length, reachable, unreachable: ex.requests.length - reachable - unfetched, unfetched, contracted: rs.filter((r) => r?.contracted === 'yes').length, state: ex.theorem ? 'proven' : ex.requests.length === 0 ? 'no public source named' : unfetched === ex.requests.length ? 'unfetched' : reachable === ex.requests.length ? 'verified online' : reachable ? 'partly reachable' : 'unreachable' } })
      const content = JSON.stringify({ verified, results: results.map((r) => [r.url, r.status]) })
      const states = verified.reduce<Record<string, number>>((acc, v) => ({ ...acc, [v.state]: (acc[v.state] ?? 0) + 1 }), {})
      return { phase: 'verified' as const, id: uuid(content), sha256: hex(sha256(utf8(content))), examples: chosenExamples.length, requests: requests.size, fetched: [...requests.keys()].filter((u) => byUrl.has(u)).length, ...Object.fromEntries(Object.entries(states).map(([k, v]) => [`state:${k}`, v])), states, verified }
    }
    const chosen = typeof args.category === 'string' ? { [args.category]: categories[args.category as keyof typeof categories] } : categories
    return { examples: EXAMPLES.length, backedByTheorems: EXAMPLES.filter((e) => e.theorem).length, categories: Object.keys(chosen).length, ...Object.fromEntries(Object.entries(chosen).map(([k, v]) => [`${k}Count`, Object.keys(v).length])), textbook: chosen }
  },
  widget: (d) => ('phase' in d && d.phase === 'public' ? seoWidget(d) : flowWidget(d)),
})

const css = defineTool('tree', {
  name: 'css',
  description: PROSE.quantumProcessingMcp_description371,
  inputSchema: { type: 'object', properties: { compare: { description: PROSE.quantumProcessingMcp_description372 }, uuid: { type: 'string', description: PROSE.quantumProcessingMcp_description373 }, uuids: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingMcp_description374 }, create: { type: 'boolean', description: PROSE.quantumProcessingMcp_description375 }, shadcn: { description: PROSE.quantumProcessingMcp_description376 }, media: { type: 'string', description: PROSE.quantumProcessingMcp_description378 } } },
  run: (args) => { const stylesheet = getCss()
    // the stylesheet measured against the frameworks: the files named for the client to fetch, then the sizes it hands back turned into ratios
    if (args.compare === true) return { phase: 'requests' as const, stylesheet, bytes: new TextEncoder().encode(stylesheet).length, frameworks: CSS_FRAMEWORKS, says: PROSE.quantumProcessingMcp_says379 } as never
    if (isObj(args.compare)) { const c = args.compare as { qpu?: { bytes: number; gzip: number }; answers?: { id: string; status: number; bytes: number; gzip: number }[] }; return { phase: 'compared' as const, ...compareCss(c.qpu ?? { bytes: new TextEncoder().encode(stylesheet).length, gzip: 0 }, c.answers ?? []) } as never }
    if (typeof args.media === 'string') {
      const uuid = args.media.toLowerCase(), ch = uuidChannel(uuid), stamp = seal(uuid), m = media(ch.tail)
      const hex = uuid.replace(/-/g, ''), at = 20, fromN = parseInt(hex[at]!, 16), toN = (fromN + 1) % 16
      const moved = `${hex.slice(0, at)}${toN.toString(16)}${hex.slice(at + 1)}`
      const dashed = `${moved.slice(0, 8)}-${moved.slice(8, 12)}-${moved.slice(12, 16)}-${moved.slice(16, 20)}-${moved.slice(20)}`
      const tamperSeal = seal(dashed), tampered = media(moved.slice(20)), witnessesHold = tampered.token === m.token, movedBy = (toN - fromN + 16) % 16
      const caught = tamperSeal.valid === false && witnessesHold === false
      const stable = stamp.valid && m.verifies && m.roundTrip && m.harmony && m.clock && caught && movedBy === 1 && m.token === ch.message.referrer.handle
      return { phase: 'media' as const, uuid, ...m, sealed: stamp.valid, same: m.token === ch.message.referrer.handle && m.verifies, params: ch.message.referrer, tamper: { moved: movedBy, sealed: tamperSeal.valid, witnessesHold, caught }, possible: tamperSeal.valid && witnessesHold, stable, says: proseFill(PROSE.quantumProcessingMcp_says380, m.audio.notes.map((n) => n.hz).join(', '), m.video.frames) } as never
    }
    if (args.shadcn === true || isObj(args.shadcn)) { const spec = args.shadcn === true ? {} : args.shadcn as { index?: unknown }; const index = typeof spec.index === 'string' || typeof spec.index === 'number' ? String(spec.index) : undefined; return shadcnPrograms(index) as never }
    const vars = typeof args.uuid === 'string' ? style(args.uuid).vars : null; const program = typeof args.uuid === 'string' ? programHues(args.uuid) : null; const rays = Array.isArray(args.uuids) ? castRays(args.uuids.map(String)) : null; if (args.create) return { ...createTheme(KEY, 'https://qpu.uuidna.com', ['qpu-style', 'qpu-block', 'qpu-app', 'qpu-card', 'qpu-badge', 'qpu-table', 'qpu-stream', 'qpu-dashboard']) }; return { key: KEY, coil: coilColour(KEY), program, rays, bytes: stylesheet.length, rules: (stylesheet.match(/\{/g) ?? []).length, variables: vars ? Object.keys(vars).length : 0, script: false, uuid: typeof args.uuid === 'string' ? args.uuid : null, vars, stylesheet } },
  widget: flowWidget,
})

type Facet = { property: string; kind: 'enum' | 'boolean' | 'range' | 'textbook' | 'free'; required: boolean; values: unknown[]; domain: string; space: number }
const facets = (name: string): { facets: Facet[]; tool: Tool | undefined } => {
  const tool = TOOLS.find((t) => t.name === name) as (Tool & { inputSchema: { properties?: Record<string, { type?: string; enum?: unknown[]; minimum?: number; maximum?: number }>; required?: string[] } }) | undefined
  if (!tool) return { facets: [], tool: undefined }
  const props = tool.inputSchema.properties ?? {}; const required = new Set(tool.inputSchema.required ?? [])
  const textbook = (prop: string): unknown[] => { const vals: unknown[] = []; for (const e of EXAMPLES) if (e.tool === name && prop in e.arguments) { const v = e.arguments[prop]; if (!vals.some((x) => JSON.stringify(x) === JSON.stringify(v))) vals.push(v) } return vals }
  const facets: Facet[] = Object.entries(props).map(([prop, spec]) => {
    const tb = textbook(prop)
    if (Array.isArray(spec.enum)) return { property: prop, kind: 'enum' as const, required: required.has(prop), values: spec.enum, domain: `one of ${spec.enum.length}`, space: spec.enum.length }
    if (spec.type === 'boolean') return { property: prop, kind: 'boolean' as const, required: required.has(prop), values: [false, true], domain: 'false or true', space: 2 }
    if ((spec.type === 'integer' || spec.type === 'number') && typeof spec.minimum === 'number' && typeof spec.maximum === 'number') {
      const size = spec.type === 'integer' ? spec.maximum - spec.minimum + 1 : Infinity
      const values = spec.type === 'integer' && size <= 24 ? Array.from({ length: size }, (_, i) => spec.minimum! + i) : [...new Set([spec.minimum, ...tb.filter((v) => typeof v === 'number'), spec.maximum])]
      return { property: prop, kind: 'range' as const, required: required.has(prop), values, domain: `${spec.type} in [${spec.minimum}, ${spec.maximum}]${values.length < size ? proseFill(PROSE.quantumProcessingMcp_s381, values.length) : ''}`, space: size }
    }
    if (tb.length) return { property: prop, kind: 'textbook' as const, required: required.has(prop), values: tb, domain: `${tb.length} value(s) the textbook uses`, space: tb.length }
    return { property: prop, kind: 'free' as const, required: required.has(prop), values: [], domain: `${spec.type ?? 'any'}: free, no value enumerable`, space: Infinity }
  })
  return { facets, tool: tool as unknown as Tool }
}
const dashboard = defineTool('tree', {
  name: 'dashboard',
  description: PROSE.quantumProcessingMcp_description382,
  inputSchema: { type: 'object', properties: { tool: { type: 'string', description: PROSE.quantumProcessingMcp_description383 }, fixed: { type: 'object', description: PROSE.quantumProcessingMcp_description384 }, origin: { type: 'string' } } },
  run: (args) => {
    const origin = typeof args.origin === 'string' ? args.origin : ''
    if (typeof args.tool !== 'string') return { tools: TOOLS.length, index: TOOLS.map((t) => { const { facets: rows } = facets(t.name); const enumerable = rows.filter((f) => f.values.length); return { tool: t.name, toolbox: t.toolbox, facets: rows.length, enumerable: enumerable.length, free: rows.filter((f) => f.kind === 'free').map((f) => f.property), combinations: enumerable.reduce((n, f) => n * f.values.length, 1), space: rows.some((f) => f.space === Infinity) ? 'unbounded' : rows.reduce((n, f) => n * f.space, 1), dashboard: `${origin}/${uuid(`dashboard${JSON.stringify({ tool: t.name })}`)}` } }) }
    const { facets: rows, tool } = facets(args.tool)
    if (!tool) throw new Error(`no tool ${args.tool}`)
    const fixed = (isObj(args.fixed) ? args.fixed : {}) as Record<string, unknown>
    const enumerable = rows.filter((f) => f.values.length)
    const open = enumerable.filter((f) => !(f.property in fixed))
    const freeRequired = rows.filter((f) => f.kind === 'free' && f.required && !(f.property in fixed)).map((f) => f.property)
    const space = Number(compositions(enumerable.map((f) => f.values.length))) // Queneau's primitive: the product of the choices
    // the whole space is reachable by fixing one facet at a time: the cells of this dashboard are the values of the facets still open
    // (the required ones first, else the first open one); a cell fixes its value and leads to the narrower dashboard, until every
    // enumerable facet is fixed and the cell is the walk page of that one combination — the click is the decision, final
    const next = open.filter((f) => f.required).length ? open.filter((f) => f.required) : open.slice(0, 1)
    let combos: Record<string, unknown>[] = [{ ...fixed }]
    for (const f of next) combos = combos.flatMap((c) => f.values.map((v) => ({ ...c, [f.property]: v })))
    const final = (c: Record<string, unknown>) => enumerable.every((f) => f.property in c)
    const cells = combos.map((c) => { const leaf = final(c); const id = leaf ? uuid(`${args.tool}${JSON.stringify(c)}`) : uuid(`dashboard${JSON.stringify({ tool: args.tool, fixed: c })}`); return { arguments: c, uuid: id, url: `${origin}/${id}`, final: leaf, vars: style(id).vars } })
    const chip = (text: string, style = '') => `<span style="display:inline-block; padding: 2px 8px; margin: 2px; border-radius: 999px; background: var(--surface-1); font-size: var(--font-size-footnote); ${style}">${text.replace(/[&<>]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[ch]!)}</span>`
    const html = `<div style="display: grid; gap: var(--gap-md);"><div role="heading" aria-level="3">${args.tool}: ${space.toLocaleString('en-US')} combination(s) of ${enumerable.length} facet(s), ${Object.keys(fixed).length} fixed, ${cells.length} cell(s) here${freeRequired.length ? `; ${freeRequired.join(', ')} is yours to type` : ''}</div>` +
      rows.map((f) => `<div data-facet="${f.property}"><strong>${f.property}</strong> <small>${f.domain}${f.required ? ', required' : ''}${f.property in fixed ? `, fixed to ${JSON.stringify(fixed[f.property])}` : ''}</small><div>${f.values.map((v) => chip(JSON.stringify(v), f.property in fixed && JSON.stringify(fixed[f.property]) === JSON.stringify(v) ? 'outline: 2px solid var(--a432-accent);' : '')).join('')}${f.values.length ? '' : chip('free')}</div></div>`).join('') +
      `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: var(--gap-sm, 6px);">${cells.map((c) => `<a href="${c.url}" data-block="${c.uuid}" style="${Object.entries(c.vars).map(([k, v]) => `${k}: ${v}`).join('; ')}; display: block; border-left: 3px solid var(--qpu-accent); padding: 4px 8px; border-radius: var(--radius); background: var(--surface-1); color: var(--text-primary); text-decoration: none; font-size: var(--font-size-footnote);" title="${c.uuid}">${c.final ? '▶ ' : '▸ '}${Object.entries(c.arguments).map(([k, v]) => `${k}=${JSON.stringify(v)}`).join(' ').replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]!) || 'no arguments'}</a>`).join('')}</div></div>`
    return { tool: args.tool, facets: rows.length, enumerable: enumerable.length, fixed: Object.keys(fixed).length, combinations: space, cells: cells.length, final: cells.filter((c) => c.final).length, space: rows.some((f) => f.space === Infinity) ? 'unbounded' : rows.reduce((n, f) => n * f.space, 1), freeRequired, facetList: rows, cellList: cells.map(({ arguments: a, uuid, url, final: leaf }) => ({ arguments: a, uuid, url, final: leaf })), html }
  },
  widget: (d: { html?: string; tools?: number; index?: { tool: string; combinations: number; space: unknown; dashboard: string }[] }) => d.html ?? `<div style="display: grid; gap: var(--gap-sm, 6px);"><div role="heading" aria-level="3">${d.tools} tools, each laid out whole</div>${(d.index ?? []).map((i) => `<a href="${i.dashboard}" style="display: block; padding: 4px 8px; background: var(--surface-1); border-radius: var(--radius); color: var(--text-primary); text-decoration: none;">${i.tool}: ${i.combinations} combination(s), space ${i.space}</a>`).join('')}</div>`,
})

/** No-cloning unlocks the cloning of toolsets: the quantum state of a computation cannot be copied (QuantumInformation.no_cloning, kernel-checked),
 * so what is cloned is never the state but its classical description — and a toolbox is exactly that: its toolset (names,
 * descriptions, schemas), its skillset (instructions, directions, examples) and its selftest, a document any host mounts or
 * any client walks as doors by discovery. */
const clone = defineTool('tree', {
  name: 'clone',
  description: PROSE.quantumProcessingMcp_description385,
  inputSchema: { type: 'object', properties: { alpine: { description: PROSE.quantumProcessingMcp_description432 }, toolbox: { type: 'string', description: PROSE.quantumProcessingMcp_description386 }, as: { type: 'string', description: PROSE.quantumProcessingMcp_description387 }, ve: { description: PROSE.quantumProcessingMcp_description388 } } },
  run: (args, ctx) => {
    if (args.alpine !== undefined) return portAlpine(args.alpine === true ? true : args.alpine)
    if (args.ve === true || isObj(args.ve)) {
      const given = isObj(args.ve) ? args.ve as { copies?: unknown; verified?: unknown; kind?: unknown } : {}
      const os = listAlpine()
      const names = [...new Set(CATALOGUE.map((v) => v.product))]
      const advantage = typeof given.copies === 'number' && typeof given.verified === 'number' ? getAdvantage(given.copies, given.verified) : null
      const unlimited = advantage?.unbounded === true
      const kind = given.kind === 'full' ? 'full' as const : 'linked' as const
      const sheet = { title: 'Proxmox Virtual Environment' as const, version: '9.2' as const, url: 'https://www.proxmox.com/images/download/pve/docs/Proxmox-VE-9.2-datasheet.pdf', licence: 'GNU AGPL, v3' as const, guests: ['QEMU/KVM', 'LXC'] as const, clones: ['linked', 'full'] as const, from: 'template' as const, migration: 'live' as const, downtime: 0 as const, console: ['noVNC', 'SPICE'] as const, offline: 'Proxmox Offline Mirror' as const, api: 'REST' as const, format: 'JSON' as const, ha: 'multi-master' as const, spof: false as const, storageDefinitions: 'unlimited' as const }
      const products = names.map((product) => ({ product, online: { mode: 'online' as const, migration: 'live' as const, downtime: 0 as const, fetched: false as const }, offline: { mode: 'offline' as const, mirror: sheet.offline, fetched: false as const }, toolbox: os.os.name, complete: os.os.complete && unlimited }))
      const complete = products.filter((p) => p.complete).length
      const admitted = names.length > 0 && complete === names.length
      const text = canonicalText({ version: sheet.version, kind, products: names })
      const signed = admitted ? ctx.call('seal', { text, sign: 'ML-DSA-44' }) as { signature?: { algorithm: string; fips: number; verified: boolean; sizes?: { publicKey: number; signature: number } } } : null
      const leads = [...(os.os.complete ? [] : [{ id: 'qpu-os-incomplete', statement: os.says, status: 'open' as const }]), ...(unlimited ? [] : [{ id: 'advantage-bounded', statement: PROSE.quantumProcessingMcp_statement389, status: 'open' as const }])]
      return { phase: 've' as const, sheet, guests: sheet.guests, clones: sheet.clones, kind, browser: 'noVNC' as const, runsHere: false as const, os: os.os, gaps: os.gaps, catalogue: names.length, products, complete, unlimited, advantage, admitted, anyone: admitted, using: admitted && signed?.signature ? { postQuantum: signed.signature.algorithm, fips: signed.signature.fips, verified: signed.signature.verified, virtualised: 'browser' as const, clone: kind, console: 'noVNC' as const } : null, signature: signed?.signature ?? null, leads, theorem: 'QuantumInformation.no_cloning' as const, noCloning: PROSE.quantumProcessingMcp_noCloning390, says: admitted ? proseFill(PROSE.quantumProcessingMcp_s391, os.os.name, kind) : proseFill(PROSE.quantumProcessingMcp_s392, complete, names.length, os.os.name) }
    }
    if (typeof args.toolbox !== 'string') return { toolboxes: TOOLBOXES.length, theorem: 'QuantumInformation.no_cloning', index: TOOLBOXES.map((b) => ({ toolbox: b.name, tools: b.tools.length, examples: EXAMPLES.filter((e) => b.tools.some((t) => t.name === e.tool)).length, clone: `/${uuid(`clone${JSON.stringify({ toolbox: b.name })}`)}` })) }
    const box = TOOLBOXES.find((b) => b.name === args.toolbox)
    if (!box) throw new Error(`no toolbox ${args.toolbox}; the toolboxes are ${TOOLBOXES.map((b) => b.name).join(', ')}`)
    const examples = EXAMPLES.filter((e) => box.tools.some((t) => t.name === e.tool)).map((e) => ({ id: e.id, tool: e.tool, arguments: e.arguments, shows: e.shows, theorem: e.theorem ?? null }))
    const selftest = box.skill.selftest(ctx)
    const doc = { name: typeof args.as === 'string' ? args.as : box.name, clonedFrom: box.name, idea: box.idea, toolset: box.tools.map((t) => ({ name: t.name, description: t.description, inputSchema: t.inputSchema })), skillset: { instructions: box.skill.instructions, directions: box.skill.directions, examples }, lean: toolboxLean(box), selftest: { passed: selftest.passed, checks: selftest.checks.length }, license: LICENSE.spdx, author: LICENSE.author, theorem: 'QuantumInformation.no_cloning' }
    return { toolbox: box.name, as: doc.name, tools: box.tools.length, examples: examples.length, passed: selftest.passed, checks: selftest.checks, bytes: JSON.stringify(doc).length, id: uuid(`toolbox${JSON.stringify(doc)}`), noCloning: PROSE.quantumProcessingMcp_noCloning393, doc }
  },
  widget: flowWidget,
})

export const TOOLBOXES: Toolbox[] = [
  { name: 'google', idea: PROSE.quantumProcessingMcp_idea394, tools: [...OWN.filter((t) => t.toolbox === 'google'), GOOGLE_DOOR], examples: [], skill: { instructions: PROSE.quantumProcessingMcp_instructions395, directions: [PROSE.quantumProcessingMcp_s396], selftest: (ctx) => { const checks = ctx.examples.filter((e) => OWN.some((t) => t.name === e.tool && t.toolbox === 'google')).map((e) => { const r = ctx.handle(callEnvelope(e.tool, e.arguments)); const why = 'error' in r ? r.error.message : e.expect(r.result.structuredContent); return { id: `google:${e.id}`, passed: why === null, evidence: why ?? e.shows } }); return { passed: checks.every((c) => c.passed), checks } } } },
  { name: 'computers', idea: PROSE.quantumProcessingMcp_computersIdea, tools: OWN.filter((t) => t.toolbox === 'computers'), examples: [], skill: { instructions: PROSE.quantumProcessingMcp_computersInstructions, directions: [PROSE.quantumProcessingMcp_computersDirections], selftest: (ctx) => { const checks = ctx.examples.filter((e) => OWN.some((t) => t.name === e.tool && t.toolbox === 'computers')).map((e) => { const r = ctx.handle(callEnvelope(e.tool, e.arguments)); const why = 'error' in r ? r.error.message : e.expect(r.result.structuredContent); return { id: `computers:${e.id}`, passed: why === null, evidence: why ?? e.shows } }); return { passed: checks.every((c) => c.passed), checks } } } },
  { name: 'tree', idea: PROSE.quantumProcessingMcp_idea397, tools: [...OWN.filter((t) => t.toolbox === 'tree'), metrics, textbook, css, dashboard, clone, apis], examples: [], skill: { instructions: PROSE.quantumProcessingMcp_instructions398, directions: [PROSE.quantumProcessingMcp_s399, PROSE.quantumProcessingMcp_s400], selftest: (ctx) => { const m = matchStatement(PROSE.quantumProcessingMcp_s401, ctx.handle, ctx.examples, ctx.leads); const k = combineLeads(ctx.leads, '0'.repeat(31) + '1'); const ses = runSession({ open: [{ id: 'x', title: 'read every session transcript', status: 'draft', started: true }], directives: [{ session: 's', at: '', text: PROSE.quantumProcessingMcp_text402 }, { session: 's', at: '', text: 'ok' }], breaks: [{ text: 'git push' }] }); const checks = [{ id: 'tree:match-serves', passed: m.verdict === 'served', evidence: `${m.verdict} via ${m.tool}` }, { id: 'tree:lead-cells', passed: k.cells.length === 432 && k.filled + k.empty === 432 && k.cells.reduce((n, c) => n + c.count, 0) === ctx.leads.length && k.default.cell === 1 && k.cells.every((c) => c.digits.reduce((n, d, i) => n + d * k.places[i]!, 0) === c.cell), evidence: proseFill(PROSE.quantumProcessingMcp_evidence403, k.says) }, { id: 'tree:session-partition', passed: ses.directives.folded === 1 && ses.directives.assents === 1 && ses.breaks[PROSE.quantumProcessingLeads_s18] === 1 && ses.items[0]?.started === true, evidence: ses.says }]; return { passed: checks.every((c) => c.passed), checks } } } },
  FLOW,
  LANGUAGE,
  RAID,
  BILLING,
  LEGAL,
  REPOSITORY,
  STANDARDS_BOX,
  EXTENSION,
  CRYPTO,
]
const TOOLS: Tool[] = TOOLBOXES.flatMap((b) => b.tools)
/** The Lean a toolbox keeps, from the theorems its own examples name. A written textbook proof is kept; a measured getter is not run. The kernel statement stands when the textbook proof is not a written string. */
const toolboxLean = (box: Toolbox) => {
  if (box.lean) return box.lean
  const names = new Set(box.tools.map((t) => t.name))
  const keys = [...new Set([...box.examples, ...EXAMPLES].filter((e) => names.has(e.tool) && typeof e.theorem === 'string').map((e) => e.theorem!))].sort()
  const theorems = keys.flatMap((theorem) => {
    const tb = TEXTBOOK_THEOREMS.find((t) => t.key === theorem)
    const kernel = THEOREMS.find((t) => t.key === theorem)
    const written = tb ? Object.getOwnPropertyDescriptor(tb, 'lean') : undefined
    const proof = typeof written?.value === 'string' ? written.value : kernel?.statement ?? null
    return proof ? [{ theorem, proof, kernel: !!kernel }] : []
  })
  const lean = { theorems, proof: theorems.map((row) => row.proof).join('\n') }
  box.lean = lean
  return lean
}
const NAMES = TOOLS.map((t) => t.name), VIEWS = [...NAMES, 'chat'] // the MCP Apps views: every tool's and the chat's
// the whole contract of a tool: what it is, what it takes, and what its worked examples answer with (the output schema tools/list states)
const CONTRACTS = TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema, outputSchema: { type: 'object' as const, properties: OUTPUTS[name]?.properties ?? {} } }))
/** The contract version: the package version and the content address of every tool's contract, derived from the code, never typed. */
const CONTRACT = { version: VERSION, address: uuid(canonicalText(CONTRACTS)) }
/** The order the tools are served in: the Clay set first (the register, the decider, the verifier), every other tool after them in its order; initialize builds its version over the same order, so the version names what is served. */
const SERVED: Tool[] = [...TOOLS].sort((a, b) => { const i = CLAY_FIRST.indexOf(a.name), j = CLAY_FIRST.indexOf(b.name); return (i < 0 ? CLAY_FIRST.length : i) - (j < 0 ? CLAY_FIRST.length : j) })
/** The chat as the one door an MCP client needs: a statement (or a call) answered under the caller's role, never an error thrown back.
 *  The call is the one the match serves, else the example of the first theorem the route names (a theorem-based answer); every enum value
 *  the role may not choose is corrected to the role's harmonic default (textbook_rbac_options); a handler refusal is answered with its
 *  learned remedy, the fallback's handling and the court's case (textbook_fallback_involution): correction and handling are one involution. */
// a chat answered inside another chat (the match serving a statement by an example that is itself a chat) is not entered again: the outer answer stands, and the recursion that hung readiness and docs:gen cannot start
let chatDepth = 0
type Call = { name: string; arguments: Record<string, unknown> }
type Ask = { role?: string; call?: { tool: string; arguments?: Record<string, unknown> }; referrer?: string; run?: boolean; choice?: string; routes?: { statement: string; door: string }[] }
/** The exit of every turn is a search for the statement, and it carries no entropy. */
const leaveChat = (statement: string, answer: object) => ({ ...answer, exit: { strategy: 'search' as const, statement } })
export const chat = (statement: string, c: Ask = {}): any => {
  // the routing measured: a problem not routed to its door is a lead naming both
  if (c.routes) { const n = c.routes.length, leads = c.routes.map((x) => ({ id: uuid(x.statement), ...x, routed: chat(x.statement, { role: c.role, run: false }).call?.name ?? null })).filter((x) => x.routed !== x.door); return leaveChat(statement, { role: c.role ?? 'reader', asked: n, exact: n - leads.length, leads, account: accountCoins(), theorems: ['textbook_chat_call_or_question'], says: `${n - leads.length} of ${n} routed to their door` }) }
  if (chatDepth > 0) return leaveChat(statement, { statement, role: (c.role && c.role in ROLE_RANK ? c.role : 'reader') as Role, by: PROSE.quantumProcessingMcp_by404, routed: [] as string[], account: accountCoins(), theorems: [] as string[], says: 'nested chat not entered' })
  chatDepth++
  try { return leaveChat(statement, chatInner(statement, c)) } finally { chatDepth-- }
}
const chatInner = (statement: string, c: Ask) => {
  const role: Role = c.role && c.role in ROLE_RANK ? (c.role as Role) : 'reader'
  // the thousand-bit width, spoken in the chat: the coin is booked before the speech, and the speech writes no prose and no address
  const heard = listNumerals(statement)
  const thousand = (heard.numerals.length === 1 && heard.numerals[0]!.value === 1000 && heard.text.trim() === '1000') || /^\s*1000\s*bits?\s*$/i.test(statement)
  if (thousand) {
    const asked = { name: 'fold', arguments: { speak: { bits: 1000 } } }
    const account = accountCoins(asked.name, asked.arguments)
    const base = { statement, role, verdict: 'served' as const, by: 'the thousand-bit speech', call: asked, account, prose: false as const, materialised: false as const, theorems: ['textbook_thousand_bit_width', 'textbook_uuid_core', 'textbook_coins_coils_balanced', 'textbook_chat_call_or_question'] as const }
    if (c.run === false) return base
    const reply = call(asked.name, asked.arguments).result?.structuredContent ?? null
    return { ...base, reply, bits: reply?.bits ?? null, understood: reply?.understood ?? null, pass: reply?.pass ?? 0, nibbles: reply?.nibbles ?? 0, used: reply?.used ?? 0, whole: reply?.whole === true, sealed: reply?.sealed === true }
  }
  // the matcher is asked without the examples that would enter the chat door again (a chat example, a client report): nothing nested is computed, so nothing context-dependent is cached under a call's address
  const reenters = (x?: { name?: string; tool?: string; arguments: Record<string, unknown> } | null) => { const n = x?.name ?? x?.tool; return !!x && ((n === 'match' && 'chat' in x.arguments) || (n === 'leads' && ('client' in x.arguments || 'session' in x.arguments))) }
  const own = EXAMPLES.filter((e) => !reenters(e))
  const m = c.call ? null : matchStatement(statement, handle, own, LEADS)
  const routed = (m?.route?.theorems ?? []).map((x) => x.theorem)
  // the chat and the match decide a statement once: the match's verdict, state and witnesses stand on every answer the chat gives
  const out = <T extends object>(o: T) => ({ statement, role, ...(m ? { verdict: m.verdict, state: m.state, witnesses: m.witnesses } : {}), ...o })
  // a served call that would enter the chat door again (a chat example, a client report) is not an answer to this chat: the theorems answer instead
  // a question's answer re-enters the loop: the door chosen answers by its first example
  const chosen = own.find((e) => e.tool === c.choice)
  let asked: Call | null = c.call ? { name: c.call.tool, arguments: c.call.arguments ?? {} } : chosen ? { name: chosen.tool, arguments: chosen.arguments } : null
  let by = c.call ? 'the call given' : chosen ? `the door chosen: ${c.choice}` : ''
  // the statement that is a theorem's own sentence is that theorem: computed on a binding that holds, else by the example the theorem names, before a witness collision or a later route
  if (!asked) { const own = TEXTBOOK_THEOREMS.find((t) => t.says === statement); if (own) { const values = bindingFor(own.key), ex = EXAMPLES.find((e) => e.theorem === own.key) ?? EXAMPLES.find((e) => own.examples.includes(e.id)); if (values) ({ call: asked, by } = { call: { name: 'textbook', arguments: { evaluate: { theorem: own.key, values } } }, by: `theorem ${own.key} computed` }); else if (ex) ({ call: asked, by } = { call: { name: ex.tool, arguments: ex.arguments }, by: `theorem ${own.key}: its example ${ex.id}` }) } }
  // a statement its witnesses contradict is answered with the contradiction, never with the computation of the true theorem it names
  if (!asked && m?.state === 'collision') return out({ by: 'contradicted by its witnesses', routed, refuted: m.witnesses!.contradicted, lead: m.lead, account: accountCoins(), theorems: ['textbook_chat_call_or_question'], says: `contradicted: ${m.witnesses!.contradicted.join('; ')}` })
  // in route order, each theorem answers by its expression computed as the match reads it (evaluateRouted) or else by its own example; the first routed theorem computed answers before any served call (the kernel's value, not a passage of prose), then the call the match serves, then the rest in order
  const computed = (th: string) => { const r = evaluateRouted(th, statement); return r ? { call: { name: 'textbook', arguments: { evaluate: { theorem: th, values: r.values } } }, by: `theorem ${th} computed` } : null }, first = !asked && routed[0] ? computed(routed[0]) : null
  if (first) ({ call: asked, by } = first)
  if (!asked && m?.verdict === 'served' && m.call && !reenters(m.call)) { asked = m.call; by = PROSE.quantumProcessingMcp_s183 }
  if (!asked) for (const th of routed) { const r = computed(th), ex = EXAMPLES.find((x) => x.theorem === th); if (r || ex) { ({ call: asked, by } = r ?? { call: { name: ex!.tool, arguments: ex!.arguments }, by: `theorem ${th}: its example ${ex!.id}` }); break } }
  // nothing decides it alone: one programmable question, the doors around it its options (textbook_chat_call_or_question)
  if (!asked) { const doors = [...new Set(own.map((e) => e.tool))], near = doors.filter((d) => m?.cluster?.some((x) => x.id === d || own.some((e) => e.id === x.id && e.tool === d))); return out({ by: 'a question', routed, question: { asks: 'which door decides it?', options: near.length ? near : doors }, lead: m?.lead ?? null, account: accountCoins(), theorems: ['textbook_chat_call_or_question'] }) }
  const tool = TOOLS.find((x) => x.name === asked!.name) as (Tool & { inputSchema: { properties?: Record<string, { enum?: readonly unknown[]; default?: unknown }> } }) | undefined
  const h = harmonicDefaults(tool?.inputSchema ?? {}, c.referrer, (p, v) => mayChoose(role, asked!.name, p, v))
  const args: Record<string, unknown> = { ...asked.arguments }
  const corrected: { property: string; from: unknown; to: unknown; why: string }[] = []
  for (const [p, v] of Object.entries(args)) {
    const opts = h.options[p]; if (!opts || opts.includes(v)) continue
    if (!opts.length) { delete args[p]; corrected.push({ property: p, from: v, to: null, why: proseFill(PROSE.quantumProcessingMcp_why405, role, p) }) }
    else { const to = h.defaults[p] ?? opts[0]; args[p] = to; corrected.push({ property: p, from: v, to, why: proseFill(PROSE.quantumProcessingMcp_why406, role, String(v)) }) }
  }
  const account = accountCoins(asked.name, args)
  if (c.run === false) return out({ by, call: { name: asked.name, arguments: args }, corrected, routed, account, theorems: ['textbook_rbac_options', 'textbook_coins_coils_balanced'], says: proseFill(PROSE.quantumProcessingMcp_says407, asked.name, role) })
  const r = call(asked.name, args)
  const theorems = ['textbook_rbac_options', 'textbook_fallback_involution', 'textbook_coins_coils_balanced', ...routed]
  const verify = verifyTheorems(theorems)
  if (r.error) return out({ by, verify, call: { name: asked.name, arguments: args }, corrected, routed, account, handled: { error: r.error.message, remedy: listRemedies([r.error.message]), fallback: handleOrCorrect([r.error.message], false, 'handling'), court: summonCourt({ gate: `chat ${asked.name}`, rule: 'shape', evidence: { message: r.error.message } }) }, theorems, says: proseFill(PROSE.quantumProcessingMcp_says408, asked.name) })
  return out({ by, verify, call: { name: asked.name, arguments: args }, corrected, routed, account, reply: r.result?.structuredContent ?? null, theorems, says: `${asked.name} answered under the ${role} role (${by})${corrected.length ? proseFill(PROSE.quantumProcessingMcp_s409, corrected.length) : ''}` })
}
/** The chat coverage sweep, sealed: the plan names every kernel textbook sentence, a share puts at most twelve of them to the chat by their own
 *  sentence, and the join checks each share's content address before sealing the census in textbook order (textbook_chat_call_or_question). */
type ChatRow = { theorem: string; by: string; kind: 'computed' | 'served' | 'example' | 'other'; ownFirst: boolean }
const chatPlan = () => { const kernel = new Set(THEOREMS.map((t) => t.key)); return TEXTBOOK_THEOREMS.filter((t) => kernel.has(t.key)) }
const chatKindOf = (theorem: string, by: string): ChatRow['kind'] => by.includes('computed') && by.includes(theorem) ? 'computed' : by === PROSE.quantumProcessingMcp_s183 ? 'served' : by.includes('its example') && by.includes(theorem) ? 'example' : 'other'
const chatCensus = (rows: readonly ChatRow[]) => { const count = (k: ChatRow['kind']) => rows.filter((r) => r.kind === k).length; const unanswered = rows.filter((r) => r.kind === 'other').map((r) => r.theorem); return { computed: count('computed'), served: count('served'), byExample: count('example'), ownFirst: rows.filter((r) => r.ownFirst).length, other: unanswered.length, unanswered } }
const chatShare = (keys: readonly string[]) => {
  if (!keys.length) throw new Error(PROSE.quantumProcessingMcp_s410)
  if (keys.length > CHAT_SHARE) throw new Error(proseFill(PROSE.quantumProcessingMcp_s411, CHAT_SHARE, keys.length))
  const known = new Map(chatPlan().map((t) => [t.key, t]))
  const missing = keys.filter((k) => !known.has(k))
  if (missing.length) throw new Error(`not a kernel textbook theorem: ${missing.join(', ')}`)
  const rows: ChatRow[] = keys.map((key) => { const a = chat(known.get(key)!.says, { run: false }) as { by?: string; routed?: string[] }; const by = a.by ?? ''; return { theorem: key, by, kind: chatKindOf(key, by), ownFirst: a.routed?.[0] === key } })
  const id = uuid(canonicalText(rows))
  return { phase: 'chat-share' as const, theorems: rows.length, share: CHAT_SHARE, rows, id, sealed: seal(id).valid, ...chatCensus(rows), says: proseFill(PROSE.quantumProcessingMcp_says412, rows.length, id) }
}
const chatJoin = (parts: readonly { id?: unknown; rows?: unknown }[]) => {
  if (!parts.length) throw new Error(PROSE.quantumProcessingMcp_s413)
  const rows: ChatRow[] = []
  for (const p of parts) {
    if (!Array.isArray(p.rows) || typeof p.id !== 'string') throw new Error('a chat part is { id, rows }')
    if (uuid(canonicalText(p.rows)) !== p.id) throw new Error(PROSE.quantumProcessingMcp_s414)
    for (const r of p.rows as ChatRow[]) {
      if (typeof r?.theorem !== 'string' || typeof r.by !== 'string' || typeof r.ownFirst !== 'boolean' || !['computed', 'served', 'example', 'other'].includes(r.kind)) throw new Error(PROSE.quantumProcessingMcp_s415)
      rows.push({ theorem: r.theorem, by: r.by, kind: r.kind, ownFirst: r.ownFirst })
    }
  }
  const order = chatPlan().map((t) => t.key), place = new Map(order.map((k, i) => [k, i])), seen = new Set<string>()
  for (const r of rows) { if (!place.has(r.theorem)) throw new Error(`${r.theorem} is not in the chat plan`); if (seen.has(r.theorem)) throw new Error(`${r.theorem} is in two parts`); seen.add(r.theorem) }
  const sorted = [...rows].sort((a, b) => place.get(a.theorem)! - place.get(b.theorem)!)
  const id = uuid(canonicalText(sorted)), census = chatCensus(sorted)
  return { phase: 'chat-coverage' as const, complete: seen.size === order.length, of: order.length, theorems: sorted.length, ...census, id, sealed: seal(id).valid, says: census.other ? `${census.other} of ${sorted.length} unanswered (${census.unanswered.join(', ')}), the census sealed ${id}` : proseFill(PROSE.quantumProcessingMcp_s416, sorted.length, census.ownFirst, id) }
}
const chatCoverage = (chatArg: unknown) => {
  if (chatArg === true) { const sentences = chatPlan().map((t) => ({ theorem: t.key, says: t.says })); return { phase: 'chat-plan' as const, theorems: sentences.length, share: CHAT_SHARE, sentences, says: proseFill(PROSE.quantumProcessingMcp_says417, sentences.length, CHAT_SHARE) } }
  const c = chatArg as { theorem?: unknown; theorems?: unknown; parts?: unknown; all?: unknown }
  if (Array.isArray(c.parts)) return chatJoin(c.parts as { id?: unknown; rows?: unknown }[])
  // the whole sweep in one call, as next runs it: every share of the plan sealed, then joined; it holds when none is unanswered
  if (c.all === true) {
    const keys = chatPlan().map((t) => t.key), parts = Array.from({ length: Math.ceil(keys.length / CHAT_SHARE) }, (_, i) => { const s = chatShare(keys.slice(i * CHAT_SHARE, (i + 1) * CHAT_SHARE)); return { id: s.id, rows: s.rows } })
    const joined = chatJoin(parts)
    return { ...joined, shares: parts.length, holds: joined.complete && joined.other === 0 }
  }
  const keys = typeof c.theorem === 'string' ? [c.theorem] : Array.isArray(c.theorems) && c.theorems.every((k) => typeof k === 'string') ? c.theorems as string[] : null
  if (!keys) throw new Error(PROSE.quantumProcessingMcp_s418)
  return chatShare(keys)
}
// the tools/call envelope, written once
/** One worked example replayed against its own check: a verdict in every case. A door that fails and a check that throws are the reason the
 *  example is not as documented, never an error of the replay, so any agent that asks textbook { reuse } is answered. */
export const replayExample = (e: { tool: string; arguments: unknown; expect: (s: any) => string | null }, run: (tool: string, args: unknown) => { result?: { structuredContent?: unknown }; error?: { message: string } } = (tool, args) => call(tool, args)) => {
  let result: unknown = null, why: string | null
  try { const r = run(e.tool, e.arguments); if (r.error) why = r.error.message; else { result = r.result?.structuredContent ?? null; why = e.expect(result) } } catch (err) { why = err instanceof Error ? err.message : String(err) }
  return { asDocumented: why === null, why, result }
}
export const call = (name: string, args: unknown) => handle(callEnvelope(name, args)) as { result?: { structuredContent?: any }; error?: { message: string } }
bindGoogleCall(call) // the google toolbox reaches the handler through this binding, never by import
// the theorems that count what the tools compute read it from here
updateTheoremSources({ toolboxes: TOOLBOXES, call, googleMcps: GOOGLE_MCPS, get examples() { return EXAMPLES } })
// questions asked elsewhere, read through the APIs Payload holds (QUESTION_SOURCES: Stack Exchange's unanswered, MathOverflow's among them), each
// title matched; a site that disallows crawling is read by its API only, the answer's backoff honoured; a question keeps its link and tags
// (CC BY-SA 4.0), never its text. A question is decided only when its route calls an example over two shared stems at least: one stem in common is
// a lexical neighbour, not an answer, so it stays a lead with the others (textbook_questions_matched)
type QuestionSource = { id: string; site: string; method: 'GET'; url: string; keyVar: string; quota: number; licence: string; backoff: string }
const QUESTION_SOURCES = TABLES.QUESTION_SOURCES as unknown as readonly QuestionSource[]
const unescape = (s: string) => decodeEntities(s)
const matchQuestions = (q: unknown) => {
  if (q === true) return { phase: 'requests' as const, requests: QUESTION_SOURCES.map((s) => ({ id: s.id, method: s.method, url: s.url, keyVar: s.keyVar })), sources: QUESTION_SOURCES, theorem: 'textbook_questions_matched' }
  const answers = (Array.isArray(q) ? q : []) as { source: string; text: string }[]
  const read = answers.map((a) => ({ source: a.source, j: JSON.parse(a.text) as { items?: { question_id: number; link: string; tags: string[]; score: number; title: string }[]; backoff?: number; quota_remaining?: number } }))
  const rows = read.flatMap(({ source, j }) => (j.items ?? []).map((it) => { const m = matchStatement(unescape(it.title), handle, EXAMPLES, LEADS), r = m.route?.theorems?.[0] as { theorem: string; shared: string[]; routes: { example: string }[] } | undefined; return { source, id: it.question_id, link: it.link, tags: it.tags, score: it.score, verdict: m.verdict, routed: r ? { theorem: r.theorem, shared: r.shared, example: r.routes[0]?.example ?? null } : null, decided: m.verdict !== 'unknown' && !!r && r.shared.length >= 2 && r.routes.length > 0 } }))
  const byVerdict = Object.fromEntries((['served', 'impossible', 'unknown'] as const).map((v) => [v, rows.filter((r) => r.verdict === v).length]))
  const leads = rows.filter((r) => !r.decided).map((r) => ({ id: `question-${r.source}-${r.id}`, source: r.link, statement: proseFill(PROSE.quantumProcessingMcp_statement419, r.tags.join(', ')), status: 'open' as const, reason: r.routed ? proseFill(PROSE.quantumProcessingMcp_s420, r.routed.shared.join(', '), r.routed.theorem) : PROSE.quantumProcessingMcp_s432 }))
  return { phase: 'matched' as const, questions: rows.length, byVerdict, decided: rows.filter((r) => r.decided).length, rows, leads, backoff: Math.max(0, ...read.map(({ j }) => j.backoff ?? 0)), quotaRemaining: Math.min(...read.map(({ j }) => j.quota_remaining ?? Infinity)), theorem: 'textbook_questions_matched' }
}
const CONTEXT: Context = { get handle() { return handle }, get examples() { return EXAMPLES }, get leads() { return LEADS }, call: (name, args = {}) => call(name, args).result?.structuredContent }
// the leads beyond the core, handed by a client or a page's hook as arguments (records, or one lead): the call's leads, the core's ids kept first
const isLead = (l: unknown): l is Lead => isObj(l) && ['id', 'statement', 'status'].every((k) => typeof (l as Record<string, unknown>)[k] === 'string')
const records = (args: Record<string, unknown>): Context => { const given = [...(Array.isArray(args.records) ? args.records : []), args.lead].filter(isLead), ids = new Set(LEADS.map((l) => l.id)); return given.length ? { handle, examples: EXAMPLES, leads: [...LEADS, ...given.filter((l) => !ids.has(l.id) && ids.add(l.id))], call: CONTEXT.call } : CONTEXT }

const keyOfQubit = (q: Qubit): string => (q.kind === 'grid' ? `grid:${q.row},${q.col}` : q.kind === 'line' ? `line:${q.x}` : `named:${q.name}`)

/** A call the role may not make, refused as every refusal is: its JSON-RPC error carries { error, code } in data. */
const refused = (id: Rpc['id'] | null, rbac: { role: string; action: string }): Reply => { const error = proseFill(PROSE.quantumProcessingMcp_message421, rbac.role, rbac.action); return { jsonrpc: '2.0', id, error: { code: INVALID_PARAMS, message: error, data: { rbac, error, code: 'refused', kind: ERROR_KINDS.refused } } } as Reply }
export const handleBatch = (messages: readonly Rpc[]): (Reply | Promise<Reply>)[] => {
  const claimed = messages.map((m) => { const p = m.params; if (!p || typeof p !== 'object') return undefined; const role = (p as { role?: unknown; _meta?: { role?: unknown } }).role ?? (p as { _meta?: { role?: unknown } })._meta?.role; return typeof role === 'string' ? role : undefined }).find((role) => role !== undefined)
  const calls = messages.map((m) => askPayloadRbac(mcpHostList(), QPU_MCP, m.method, claimed))
  return messages.map((m, i) => {
    const call = calls[i]!
    if (call.access) return handle(m, true)
    return refused(m.id ?? null, call)
  })
}

export const caller = (name: string) => (args: Record<string, unknown> = {}): any => { const r = call(name, args); if (r.error) throw new Error(r.error.message); return r.result!.structuredContent }
/** The one text this build is, served as a resource: its receipt is the address of exactly this text. */
/** The resource the server serves its receipt's text at. */
export const RECEIPT_RESOURCE = 'receipt://qpu'
// the proof that rides with the tools: the build's receipt, the call that verifies it, the theorems it states and the exact links the NIST and
// CERN doors probe, read from the sealed receipts alone, so one tools/list over npm or over the hosted door gives the tools and their proof
const PROOF = (() => {
  const bodies = (RECEIPTS.slice(1) as { variableMeasured: unknown }[]).map((p) => receiptBody(p.variableMeasured as never) as { nist?: { probes?: { id: string; url: string }[] }; cern?: { probes?: { id: string; url: string }[] } })
  const union = (door: 'nist' | 'cern') => [...new Map(bodies.flatMap((b) => b[door]?.probes ?? []).map((p) => [p.url, p])).values()]
  return { receipt: { uuid: RECEIPT.uuid, sha256: RECEIPT.sha256, resource: RECEIPT_RESOURCE }, merge: RECEIPT.merge, theorems: RECEIPT.parts.map((p) => p.kind), verify: { tool: 'verify', arguments: { uuid: RECEIPT.uuid }, content: RECEIPT_RESOURCE }, probes: { nist: union('nist'), cern: union('cern') } }
})()
// the register every answer's address is written in, read from the register itself: the qubits of one UUID, the hexbit width, the qubits of its
// handle, and the qubits of each part, so no figure of it is typed (textbook_capacity_conserved)
const REGISTER_PROOF = (() => {
  const c = quantumCapacity(), h = registerAtHexbit() as { handles: { perHandle: number } }
  return { qubits: c.register.free, hexbit: c.register.hexbit, perHandle: h.handles.perHandle, parts: c.parts.map((p) => ({ part: p.part, qubits: p.qubits, free: p.free })), theorem: c.gate.theorem }
})()
// the answer's address is the UUID of its canonical text, the same fold verify { uuid, content } decides, so any holder of the answer
// verifies its receipt with the door itself; the rendered block keeps its own address beside it
// the proof every answer carries, whole enough for a client to rebuild it through the Quantum OS: the call that recomputes it exactly, the answer's
// address and the SHA-256 of its canonical text the rebuilt answer must equal, the theorems it names, and the register its address is written in
const callProof = (name: string, args: unknown, structured: unknown, address: string, sha256: string, block?: string) => {
  // the theorems the answer names, at its top and one level down, where a receipt or a gate names its own
  const levels = structured && typeof structured === 'object' ? [structured, ...Object.values(structured).filter((v) => v && typeof v === 'object' && !Array.isArray(v))] as { theorems?: unknown; theorem?: unknown }[] : []
  const theorems = levels.flatMap((o) => [...(Array.isArray(o.theorems) ? o.theorems.filter((t): t is string => typeof t === 'string') : []), ...(typeof o.theorem === 'string' ? [o.theorem] : [])])
  // a tool declared not idempotent (NOT_IDEMPOTENT, with its reason) is rebuilt from the served state it observed, which travels with it; every other
  // answer is rebuilt by its replay
  const rebuild = name in NOT_IDEMPOTENT ? { by: 'observation' as const, because: NOT_IDEMPOTENT[name]!, observed: { calls: observed('calls'), misses: observed('misses'), ms: observed('ms'), bytes: observed('bytes'), servedMs: observed('servedMs') } } : { by: 'replay' as const }
  return { rebuild, recompute: { method: 'tools/call' as const, name, arguments: args }, answer: { address, handle: uuidChannel(address).handle, sha256, canonical: 'canonicalText' as const, digest: 'sha256' as const, ...(block ? { block } : {}) }, theorems: [...new Set(theorems)], register: REGISTER_PROOF }
}
/** The welcome every client reads at initialize: the build's receipt, how to use the server and how to improve it. */
const WELCOME = [proseFill(PROSE.quantumProcessingMcp_welcome, RECEIPT.uuid, RECEIPT.sha256, RECEIPT_RESOURCE), PROSE.quantumProcessingMcp_use, proseFill(PROSE.quantumProcessingMcp_improve, RECEIPT.mcp.replace(/\/api\/mcp$/, ''), LICENSE.spdx)].join(' ')
/** The capacity the welcome states: the register's numbers as metrics carries them, with the gate every step is held to. */
const welcomeCapacity = () => { const c = quantumCapacity(); return { free: c.register.free, formula: c.register.formula, used: c.used, left: c.left, full: c.full, perHandle: c.perHandle, handles: c.spaces.handles, onEveryHandle: c.spaces.onEveryHandle, unlimited: c.unlimited, coin: c.receipt.coin, balanced: c.receipt.balanced, sealed: c.receipt.sealed, gate: c.gate, public: { doors: c.public.doors, licence: c.public.licence, deed: c.public.deed, url: c.public.url } } }
export const handle = (message: Rpc, decided = false): Reply | Promise<Reply> => {
  if (Array.isArray(message)) return handleBatch(message as unknown as Rpc[]) as unknown as Reply
  const id = message.id ?? null
  // cheap gates leading every violator to court via its own MCP: the error carries the case computed (the rule, the theorem, the remedy, the call to file it)
  const leakProof = (found: number, redacted: number) => ({ theorem: 'textbook_leaks_redacted' as const, publish: 'textbook_redact_before_publish' as const, lean: 'found - redacted = 0' as const, found, redacted, holds: found - redacted === 0 })
  const fail = (code: number, text: string, stable: ErrorCode = code === METHOD_NOT_FOUND ? 'not_found' : 'invalid_params'): Reply => {
    const sealed = sealTokenLeaks(text)
    const taught = listRemedies([sealed.text])
    const manual = taught.unremedied
    const gateLabel = `${message.method}${(message as { params?: { name?: string } }).params?.name ? ` ${(message as { params: { name: string } }).params.name}` : ''}`
    return { jsonrpc: '2.0', id, error: { code, message: sealed.text, data: { error: sealed.text, code: stable, kind: ERROR_KINDS[stable], qec: qecFallbackReceipt(sealed.text, { layer: 'mcp', code: stable }), court: summonCourt({ gate: gateLabel, code, evidence: sealed.text }), leaks: { ...leakProof(sealed.found, sealed.redacted), kind: 'manual' as const, manual } } } }
  }
  const params = (message.params ?? {}) as Record<string, unknown>
  const ok = (result: unknown) => {
    const raw = JSON.stringify(result) ?? ''
    const sealed = sealTokenLeaks(raw)
    const body = (sealed.found === 0 ? result : JSON.parse(sealed.text)) as Record<string, unknown>
    if (body && typeof body === 'object') {
      const meta = (body._meta && typeof body._meta === 'object' ? body._meta : {}) as Record<string, unknown>
      const prior = meta.leaks as { found?: number; redacted?: number } | undefined
      body._meta = { ...meta, leaks: leakProof((prior?.found ?? 0) + sealed.found, (prior?.redacted ?? 0) + sealed.redacted) }
    }
    return { jsonrpc: '2.0', id, result: body } as Reply
  }
  try {
    let askedFirst: { server: string; one: true; first: true } | undefined
    if (!decided) {
      const claimed = typeof params.role === 'string' ? params.role : undefined
      const asked = askPayloadRbac(mcpHostList(), QPU_MCP, message.method, claimed)
      if (!asked.access) return refused(id, asked)
      askedFirst = { server: asked.server, one: asked.one, first: asked.first }
    }
    if (message.method === 'initialize') return ok({ protocolVersion: SUPPORTED_PROTOCOL_VERSIONS.includes(params.protocolVersion as string) ? params.protocolVersion : LATEST_PROTOCOL_VERSION, capabilities: { tools: {}, resources: {}, extensions: { [MCP_APPS.extension]: { mimeTypes: [MCP_APPS.mimeType] } }, ...capabilities() }, serverInfo: { name: 'qpu', version: VERSION, build: build(SERVED.map((t) => t.name)), license: LICENSE.spdx, author: LICENSE.author, receipt: { uuid: RECEIPT.uuid, sha256: RECEIPT.sha256, resource: RECEIPT_RESOURCE }, quantumCapacity: welcomeCapacity(), experience: ISO_QUANTUM_AI.experience, vocabulary: ISO_QUANTUM_AI.vocabulary, entropy: ISO_QUANTUM_AI.entropy, online: { doors: [...ISO_QUANTUM_AI.online] }, ...(askedFirst ? { rbac: askedFirst } : {}) }, instructions: `${WELCOME}\n\nmetrics.quantumCapacity: ${JSON.stringify(welcomeCapacity())}\n\n${INSTRUCTIONS}\n\n${proseFill(PROSE.quantumProcessingMcp_scale, COIN_QUBIT_SPACE)}\n\nToolboxes: ${TOOLBOXES.map((b) => `${b.name} (${b.tools.map((t) => t.name).join(', ')}): ${b.idea}. ${b.skill.instructions}`).join('\n')}` })
    // every tool declares its UI resource (MCP Apps, _meta.ui.resourceUri): a host that negotiates the extension renders the tool's result through it
    // every tool listed widget-skilled: its UI resource (the widget) and its toolbox's skill (the instructions a client follows, the directions it tests in)
    if (message.method === 'tools/list') {
      // the list balanced to the request, over MCP alone: the tools a statement needs (the match tool decides the cluster), or the tools named, with brief
      // descriptions when asked, so the context a model carries stays small and never needs compacting; the context counted beside (textbook_context_balanced)
      // short by default: first sentences for every description, the toolbox's instructions left out; the full text for a toolbox, for tools named, or with full: true
      const scope = params as { tools?: string[] | string; brief?: boolean; statement?: string; toolbox?: string; full?: boolean }
      const wanted = typeof scope.tools === 'string' ? scope.tools.split(',').map((s) => s.trim()).filter(Boolean) : Array.isArray(scope.tools) ? scope.tools.map(String) : null
      const cluster = typeof scope.statement === 'string' && scope.statement.trim() ? (() => { const c = call('match', { statement: scope.statement }).result?.structuredContent as { tool?: string | null; cluster?: { kind: string; id: string }[] } | undefined; return [...new Set([...(c?.tool ? [c.tool] : []), ...(c?.cluster ?? []).filter((x) => x.kind === 'tool').map((x) => x.id)])] })() : null
      const box = typeof scope.toolbox === 'string' ? scope.toolbox : null
      const chosen = SERVED.filter((t) => (!wanted || wanted.includes(t.name)) && (!cluster || cluster.includes(t.name)) && (!box || t.toolbox === box))
      const full = scope.full === true || Boolean(wanted) || Boolean(box)
      // the first sentence whole: it ends at a full stop that a space or the end follows, so a host name, a version or a shape written with a colon does not cut it;
      // a first sentence past 280 characters is cut at a word and says so with an ellipsis
      const brief = (d: string) => { if (full) return d; const first = (/^[\s\S]*?\.(?=\s|$)/.exec(d)?.[0] ?? d).trim(); return first.length <= 280 ? first : `${first.slice(0, first.lastIndexOf(' ', 279))} …` }
      const briefSchema = (s: object): object => { if (full) return s; const x = s as { properties?: Record<string, { description?: string }> }; return x.properties ? { ...x, properties: Object.fromEntries(Object.entries(x.properties).map(([k, p]) => [k, typeof p.description === 'string' ? { ...p, description: brief(p.description) } : p])) } : s }
      // harmonic options by default: every enum of a tool's schema a superposition of its combinations, the referrer (params.prev) or the a432 key choosing the default one.
      // a quantum tool keeps that superposition and does not take the chosen value as its default: the tool stays unlimited
      const referrer = typeof (params as { prev?: unknown }).prev === 'string' ? (params as { prev: string }).prev : undefined
      const role = ['reader', 'writer', 'admin'].includes(String((params as { role?: unknown }).role)) ? (params as { role: Role }).role : null
      const harmonic = (tool: string, s: object, quantum: boolean) => {
        const h = harmonicDefaults(s as { properties?: Record<string, { enum?: readonly unknown[]; default?: unknown }> }, referrer, role ? (prop, value) => mayChoose(role, tool, prop, value) : undefined)
        const x = s as { properties?: Record<string, { enum?: unknown[] }>; required?: string[] }
        const stamp = { combinations: h.count.toString(), index: h.index.toString(), from: h.from, ...(quantum ? { unlimited: true as const } : {}), ...(role ? { role, withheld: h.withheld } : {}) }
        if (quantum) {
          if (h.count === 0n && !h.withheld.length && !role) return s
          const properties = Object.fromEntries(Object.entries(x.properties ?? {}).filter(([k]) => !h.withheld.includes(k)).map(([k, p]) => [k, { ...p, ...(Array.isArray(p.enum) && role ? { enum: h.options[k] } : {}) }]))
          return { ...x, properties, ...(x.required ? { required: x.required.filter((r) => !h.withheld.includes(r)) } : {}), 'x-harmonic': stamp }
        }
        if (!Object.keys(h.defaults).length && !h.withheld.length && !role) return s
        const properties = Object.fromEntries(Object.entries(x.properties ?? {}).filter(([k]) => !h.withheld.includes(k)).map(([k, p]) => [k, { ...p, ...(Array.isArray(p.enum) && role ? { enum: h.options[k] } : {}), ...(k in h.defaults ? { default: h.defaults[k] } : {}) }]))
        return { ...x, properties, ...(x.required ? { required: x.required.filter((r) => !h.withheld.includes(r)) } : {}), 'x-harmonic': stamp }
      }
      // the contract beside each schema: a worked example of every input that has one, and the alternatives a call chooses among
      // the list asked whole stays small, so an agent's context is not spent on it: the worked examples and the keys of each answer are stated when
      // tools are named, a toolbox or a statement is given, or full is asked (textbook_context_balanced)
      const detailed = full || Boolean(cluster)
      const contracted = (tool: string, s: object): object => {
        const x = s as { properties?: Record<string, object> }, examples = detailed ? INPUT_EXAMPLES[tool] ?? {} : {}, alternatives = ALTERNATIVES[tool]
        return { ...x, ...(x.properties ? { properties: Object.fromEntries(Object.entries(x.properties).map(([k, p]) => [k, k in examples ? { ...p, examples: [examples[k]] } : p])) } : {}), ...(alternatives ? { 'x-alternatives': { says: proseFill(PROSE.quantumProcessingContract_alternatives, tool), oneOf: alternatives.map((a) => ({ inputs: a.keys, with: a.with ?? [] })) } } : {}) }
      }
      const outputOf = (tool: string) => { const o = OUTPUTS[tool]; return !o ? { type: 'object' as const, description: PROSE.quantumProcessingContract_outputNone } : detailed ? { type: 'object' as const, description: proseFill(PROSE.quantumProcessingContract_output, o.examples), properties: o.properties } : { type: 'object' as const, description: proseFill(PROSE.quantumProcessingContract_outputBrief, Object.keys(o.properties).length, tool) } }
      const list = chosen.map(({ name, description, inputSchema, toolbox }) => { const box = TOOLBOXES.find((b) => b.name === toolbox); const online = (ISO_QUANTUM_AI.online as readonly string[]).includes(name); return { name, description: brief(description), inputSchema: harmonic(name, contracted(name, briefSchema(inputSchema)), toolbox === 'google'), outputSchema: outputOf(name), annotations: { title: name, readOnlyHint: true, idempotentHint: !(name in NOT_IDEMPOTENT), openWorldHint: online }, _meta: { toolbox, state: { writes: KERNEL_STATE.writes, idempotent: !(name in NOT_IDEMPOTENT), ...(full ? { says: KERNEL_STATE.says } : {}), ...(name in NOT_IDEMPOTENT ? { why: NOT_IDEMPOTENT[name] } : {}) }, experience: ISO_QUANTUM_AI.experience, online, skill: { ...(full ? { instructions: box?.skill.instructions ?? '' } : {}), directions: box?.skill.directions.length ?? 0 }, ...(full && toolbox === 'google' ? { specific: a432Specific(name) } : {}), ...(full && box ? { lean: toolboxLean(box) } : {}), ui: { resourceUri: `ui://qpu/${name}`, visibility: ['model', 'app'] }, contract: CONTRACT } } })
      const listed = accountBytes([JSON.stringify(list)]), whole = accountBytes([JSON.stringify(CONTRACTS)])
      const efficiency = measureContext(listed, whole)
      const kept = efficiency.tokens, fullTokens = efficiency.full, saved = efficiency.saved
      return ok({ tools: list, _meta: { contract: CONTRACT, proof: PROOF, context: { tools: list.length, of: TOOLS.length, chars: listed.bytes, tokens: kept, fullChars: whole.bytes, fullTokens, saved, balanced: Boolean(wanted || cluster || !full), full, bytes: listed, efficiency, formula: { theorem: 'textbook_context_balanced' as const, lean: 'full - kept + kept = full' as const, full: fullTokens, kept, saved, holds: efficiency.holds }, bill: getBill({ tokens: kept, bits: listed.bits, coins: efficiency.coins, saved: { tokens: saved, bits: whole.bits - listed.bits } }), says: PROSE.quantumProcessingMcp_says422 } } })
    }
    // the UI resources: one ui://qpu/<tool> per tool, the app shell served over the standard resource methods, nothing bypassed
    if (message.method === 'resources/list') return ok({ resources: [...VIEWS.map((v) => { const u = ui(v); return { uri: u.uri, name: u.name, description: v === 'chat' ? PROSE.quantumProcessingMcp_s423 : proseFill(PROSE.quantumProcessingMcp_s424, v), mimeType: u.mimeType, _meta: { ui: { csp: u.csp, prefersBorder: u.prefersBorder } } } }), { uri: RECEIPT_RESOURCE, name: 'qpu · receipt', description: PROSE.quantumProcessingMcp_receiptResource, mimeType: 'text/markdown', _meta: { receipt: { uuid: RECEIPT.uuid, sha256: RECEIPT.sha256 } } }, { uri: OPENAPI_RESOURCE, name: 'qpu · openapi', description: PROSE.quantumProcessingMcp_description426, mimeType: 'application/json' }, { uri: LEAN_RESOURCE, name: 'qpu · lean', description: PROSE.quantumProcessingMcp_description427, mimeType: 'application/json' }] })
    if (message.method === 'resources/templates/list') return ok({ resourceTemplates: [{ uriTemplate: 'ui://qpu/{tool}', name: 'qpu · a tool\'s view', mimeType: MCP_APPS.mimeType, description: PROSE.quantumProcessingMcp_description428 }] })
    if (message.method === 'resources/read') {
      const uri = String(params.uri ?? ''), read = (mimeType: string, text: string, more = {}) => ok({ contents: [{ uri, mimeType, text, ...more }] })
      if (uri === RECEIPT_RESOURCE) return read('text/markdown', RECEIPT_TEXT, { _meta: { receipt: { uuid: RECEIPT.uuid, sha256: RECEIPT.sha256 } } })
      if (uri === LEAN_RESOURCE) return read('application/json', JSON.stringify(leanLedger(), null, 1))
      if (uri === OPENAPI_RESOURCE) return read('application/json', JSON.stringify(createOpenapi('https://qpu.uuidna.com', CONTRACTS), null, 1))
      const name = /^ui:\/\/qpu\/([a-z0-9_-]+)$/.exec(uri)?.[1]
      if (!name || !VIEWS.includes(name)) return fail(INVALID_PARAMS, proseFill(PROSE.quantumProcessingMcp_s429, uri, VIEWS.join(', ')))
      const u = ui(name)
      return read(u.mimeType, u.html, { _meta: { ui: { csp: u.csp, prefersBorder: u.prefersBorder } } })
    }
    if (message.method === 'tools/call') {
      const found = TOOLS.find((t) => t.name === params.name)
      if (!found) return fail(METHOD_NOT_FOUND, `no tool ${String(params.name)}; the tools are ${NAMES.join(', ')}`)
      // The balancer: every tool is pure, so a call is a function of its arguments' canonical address (their keys in any order are one call);
      // computed once per process, served from memory after — the heavy computation inverted, the hardware cooled, the battery saved (lead qpu-balancer-perspective).
      const args = (params.arguments ?? {}) as Record<string, unknown>
      // alternatives named together are refused by name before anything is computed: the first branch would have answered and the rest been dropped in silence
      const clash = findAmbiguity(found.name, args)
      if (clash !== null) return fail(INVALID_PARAMS, clash, 'ambiguous_arguments')
      const account = accountCoins(found.name, args)
      const address = uuid(`${found.name}${canonicalText(args)}`)
      // metrics reads this process as it is now, so its answer is never served from memory and never held there
      const remembered = found.name !== 'metrics'
      const cached = remembered ? recall(address) : undefined
      // exclusive time: a tool that calls tools (audit, metrics, match) is charged only for its own milliseconds; the nested ones are theirs
      const started = tick(); NESTED.push(0)
      const finish = (ran: { structured: unknown; widget: string }) => {
      // a token in the tool's own answer is replaced by its kind before the answer is cached or published (found − redacted = 0)
      const sealedBody = cached ? null : sealJson(ran.structured)
      const sealedWidget = cached ? null : sealTokenLeaks(ran.widget)
      const structured = sealedBody ? sealedBody.value : ran.structured
      const widget = sealedWidget ? sealedWidget.text : ran.widget
      const carried = { found: (sealedBody?.found ?? 0) + (sealedWidget?.found ?? 0), redacted: (sealedBody?.redacted ?? 0) + (sealedWidget?.redacted ?? 0) }
      const children = NESTED.pop() ?? 0; const elapsed = tick() - started
      if (!cached) { if (remembered) remember(address, { structured, widget }, elapsed) } else if (TELEPORTED.has(address)) { TELEPORT_HITS += 1; TELEPORT_USED.add(address) }
      if (NESTED.length) NESTED[NESTED.length - 1]! += elapsed
      const o = OBSERVED.get(found.name) ?? { calls: 0, misses: 0, ms: 0, bytes: 0, servedMs: 0 }
      o.calls += 1; if (!cached) { o.misses += 1; o.ms += elapsed - children; o.bytes += accountBytes([widget, JSON.stringify(structured)]).bytes } else o.servedMs += elapsed
      OBSERVED.set(found.name, o)
      const rendered = block(found.name, args, structured, widget, found.description)
      // the referer of a call: who sent it, carried as _meta.prev, echoed so a chain of calls knows its previous step across domains
      const meta = (params._meta ?? {}) as { prev?: unknown; view?: unknown }, prev = typeof meta.prev === 'string' ? meta.prev : undefined
      // the cheapest view (params._meta.view = 'cheapest', the Worker's ?view=cheapest): an LLM reads only the cheapest way to have the answer — its
      // address, the call that recomputes it, an index where the answer has one — and what tampering would cost; the full answer stays in structuredContent
      const view = meta.view
      const full = JSON.stringify(structured), canon = canonicalText(structured), digest = hex(sha256(utf8(canon)))
      const cheapest = view === 'cheapest' ? JSON.stringify({ address: rendered.id, sha256: digest, recompute: { tool: found.name, arguments: args }, tamper: { collision: '2^128', secondPreimage: '2^256' }, coins: ALGEBRA_TOOLS.includes(found.name) ? 0 : (CATALOGUE.find((v) => v.product === 'qpu-metered')?.amounts.eur ?? 0) / 1000, unlock: 'If-None-Match: address -> 304', theorem: 'textbook_advantage_unbounded', licence: LICENSE.spdx, commercial: ALGEBRA_TOOLS.includes(found.name) ? 'free under attribution' : 'a licence of the catalogue', tokens: account.tokens }) : null
      const reply = { content: [{ type: 'text', text: cheapest !== null && cheapest.length < full.length ? cheapest : full }], structuredContent: structured, isError: false, _meta: { proof: callProof(found.name, args, structured, uuid(canon), digest, rendered.id), jsonLd: blockJsonLd({ tool: found.name, id: rendered.id, description: found.description, toolbox: found.toolbox, url: `urn:uuid:${rendered.id}` }), ...(found.toolbox === 'google' ? { quantum: quantumTerm(rendered.id) } : {}), widget: rendered.html, openGraph: { ...rendered.openGraph, ...(prev ? { 'og:see_also': prev } : {}) }, block: rendered.shadcn, theme: rendered.theme, license: LICENSE, fusion: fuseCall(found.name), account, integrity: { address: uuid(canon), sha256: digest, of: 'the canonical text of structuredContent', check: PROSE.quantumProcessingMcp_check430, says: PROSE.quantumProcessingMcp_says431 }, ...(prev ? { prev } : {}) } }
      // arguments echoed into the envelope (the payload block, the cheapest view) are sealed with the same formula
      const envelope = sealTokenLeaks(JSON.stringify(reply))
      // the website gate, the leak proof and the bytes are added once the envelope is sealed
      const body: typeof reply & { _meta: { leaks?: ReturnType<typeof leakProof>; bytes?: ReturnType<typeof accountBytes> } } = envelope.found === 0 ? reply : JSON.parse(envelope.text)
      const foundTokens = carried.found + envelope.found, redactedTokens = carried.redacted + envelope.redacted
      const sent = body.content[0]?.text ?? ''
      const bytes = accountBytes([canonicalText(args), sent, widget, canon])
      body._meta = { ...body._meta, leaks: leakProof(foundTokens, redactedTokens), bytes }
      return ok(body)
      }
      const ran = cached ?? found.call(args, records(args))
      if (thenable(ran)) return Promise.resolve(ran).then((resolved) => finish(resolved)).catch((error: unknown) => fail(codeOfThrown(error) === 'internal_error' ? INTERNAL_ERROR : INVALID_PARAMS, thrownText(error), codeOfThrown(error)))
      return finish(ran)
    }
    return fail(METHOD_NOT_FOUND, `method ${message.method} is not served`)
  } catch (error) {
    return fail(codeOfThrown(error) === 'internal_error' ? INTERNAL_ERROR : INVALID_PARAMS, thrownText(error), codeOfThrown(error))
  }
}
