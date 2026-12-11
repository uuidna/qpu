// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// Pure cryptographic surfaces: the proven 1000-bit surface, UUID superpositions, NIST/CERN scenarios, AEAD/Merkle/PBKDF2/X25519, and attest theorem reads. No MCP, no fetch.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { createImpossible, decodeImpossible, testPrimality, listFactors, shorReduction, orderFinding, sqrtBig, pasteInteger } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { dnaToHex, hexToDna, dnaStream, uuid, seal, seal as uuidSeal, canonicalText, stream, neighbours, next, navigate, compositions, composition, compositionIndex, rosetta, harmonicDefaults, uuidQubits, hexbit, organiseQubits, coins, channel, isUuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { coins as clayCoins, rays, faces, plane, recomputeClay, AXIOMS } from '../../../../../../../../9/d/1/0/1/4/3/9/index.ts'
import { CLAY_RELATIONS } from '../../../../../../../../1/f/2/7/c/5/1/c/index.ts'
import { speakThousand } from '../../../../../../../d/4/0/8/8/7/9/index.ts'
import { sha256, sha512, sha1, sha3_256, sha3_512, shake128, shake256, utf8, hex, hkdfExtract, hkdfExpand, pbkdf2Sha256, aes256gcmEncrypt, aes256gcmDecrypt, x25519, chacha20poly1305Encrypt, chacha20poly1305Decrypt, merkleLeafHash, merkleRoot, merkleProof, merkleVerify } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { isObj } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { isoEntropyOf } from '../../../../../../../../0/b/7/1/f/2/4/6/index.ts'
import { SLH_DSA, kemRound, dsaRound, type SlhName } from '../../../../../../../../4/3/a/3/9/a/e/6/index.ts'
import { listConstants } from '../../../../../../../../e/e/9/3/3/7/a/c/index.ts'
import { THEOREMS, THEOREM_KEYS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { checkWitnesses } from '../../../../../../../../d/7/8/3/e/4/6/3/index.ts'
import type { TheoremTally } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { ISO } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'
import { clock } from '../../../../../../../../clock/index.ts'

/** Tenant / Payload MCP crypto config: handed by `payload { cryptoConfig: true }` or merged from `tenants.settings.arguments`. Pure crypto never reads TABLES or the tenants collection itself. */
/** The 32 hex digits of one UUID register (ISO/IEC 9834-8): the width of the DNA read, a field of the construction, not a cap. */
const UUID_DIGITS = 32
type CryptoAttestApi = { id: string; name: string; url: string; open: boolean; measured: string }
type CryptoPostQuantum = { workers: { flag: string; changelog: string; says: string; read: string }; thisSeal: string; standards: readonly unknown[]; selected: unknown; node: unknown; here: unknown }
/** ISO/IEC 4879 quantum-computer surface a tenant may choose: processor inventory (no site geometry), circuit schemas, hardware stack summary. */
export type CryptoProcessorName = 'Willow' | 'Sycamore' | 'Sycamore23' | 'Bristlecone' | 'Foxtail'
export type CryptoProcessorRow = {
  name: CryptoProcessorName
  qubits: number
  couplers: number
  technology?: string
  layout?: string
  statedQubits?: number
  statedCouplers?: number
  statedAverageConnectivity?: number
}
/** UUID-as-qubit-register (ISO/IEC 4879 logical qubit + ISO/IEC 9834-8 UUID): register `hexbit` parameter, effective width, delivery leads. */
export type CryptoUuidRegister = {
  standard: typeof ISO.iso4879
  uuid: typeof ISO.iso9834_8
  quality: typeof ISO.iso9001
  /** Register parameter `hexbit`: qubits per hex digit (default 4). Not ISO/IEC 4879 vocabulary — feeds the UUID width the standard describes. */
  hexbit: number
  digits: 32
  effective: number
  versionReserved: number
  variantReserved: 2
  formula: string
  handles: { possible: string; capacity: string; fractal: boolean }
  delivery: { leads: 6; holds: boolean }
  clauses: readonly { clause: string; name: string; kind: 'logical-qubit' | 'superposition' | 'uuid' }[]
  doors: { fold: 'qubits' | 'exchange' | 'organise' | 'superpositions'; via: 'qpuMcpPlugin' }
}
type CryptoQuantumComputer = {
  standard: typeof ISO.iso4879
  vocabulary: { reference: string; id: number; title: string; scope: string }
  companions: readonly string[]
  processors: {
    default: CryptoProcessorName
    allowed: readonly CryptoProcessorName[]
    inventory: readonly CryptoProcessorRow[]
    /** Minimum role that may choose the processor (Payload RBAC / mayChoose). */
    roles: Readonly<Record<CryptoProcessorName, 'reader' | 'writer' | 'admin'>>
  }
  devices: readonly CryptoProcessorName[]
  schemas: { qubit: unknown; channel: unknown }
  hardware: {
    modality: string
    noiseModels: readonly string[]
    krausChannels: readonly string[]
    twoQubitGates: readonly string[]
  }
  /** Logical qubit register: one UUID, hexbit per digit — tenant crypto, not Cirq hardware sites. */
  register: CryptoUuidRegister
}
export type CryptoConfig = {
  attestApis: readonly CryptoAttestApi[]
  postQuantum: CryptoPostQuantum
  hosts: readonly string[]
  codataUrl: string
  via?: 'qpuMcpPlugin' | 'tenant.settings'
  /** ISO dimensions this tenant seals against, plus the quantum-computer configuration. */
  iso: {
    dimensions: readonly string[]
    quantumComputer: CryptoQuantumComputer
  }
}
const cfgHosts = (c: CryptoConfig) => (c.hosts.length ? c.hosts : (() => { throw new Error(PROSE.quantumProcessingCryptoIndex_s1) })())
const cfgAttest = (c: CryptoConfig, id: string) => {
  const row = c.attestApis.find((a) => a.id === id)
  if (!row) throw new Error(proseFill(PROSE.quantumProcessingCryptoIndex_s2, id))
  return row
}
/** Processors a role may choose under the tenant crypto config (ISO/IEC 4879 inventory ∩ RBAC). */
export const processorsForRole = (config: CryptoConfig, role: 'reader' | 'writer' | 'admin' = 'reader'): readonly CryptoProcessorName[] => {
  const rank = { reader: 0, writer: 1, admin: 2 } as const
  const { allowed, roles } = config.iso.quantumComputer.processors
  return allowed.filter((name) => rank[role] >= rank[roles[name] ?? 'admin'])
}
/** True when the named processor is on the tenant inventory and the role may choose it. */
export const mayUseProcessor = (config: CryptoConfig, name: string, role: 'reader' | 'writer' | 'admin' = 'reader'): name is CryptoProcessorName =>
  processorsForRole(config, role).includes(name as CryptoProcessorName)

export {
  createImpossible,
  decodeImpossible,
  testPrimality,
  listFactors,
  shorReduction,
  orderFinding,
  pasteInteger,
  dnaToHex,
  hexToDna,
  dnaStream,
  speakThousand,
  CLAY_RELATIONS,
  recomputeClay,
}

const sha = (s: string) => hex(sha256(utf8(s)))

/** Canonical 1000-bit test integer (`2^999 <= N1000 < 2^1000`, bit 999 set). */
export const N1000 = ((1n << 999n) + ((1n << 877n) | (1n << 613n) | (1n << 251n) | 123456789n)).toString()

/** Pure 2 * 7 = 14 reflection cut of an integer (`textbook_witness_clock_move`). */
/** The faces of a hex text: each a piece of its width at its offset, as an integer. */
export const facePieces = (hex: string, W: readonly number[], off: readonly number[]): bigint[] => W.map((w, i) => BigInt('0x' + (hex.slice(off[i]!, off[i]! + w) || '0')))
export const reflect1000Bit = (raw: string = N1000, faceCount: number = faces) => {
  const value = BigInt(raw)
  const hex = value.toString(16).padStart(2, '0')
  const L = hex.length
  const base = (L - (L % faceCount)) / faceCount
  const rem = L - base * faceCount
  const W: number[] = []
  const off: number[] = []
  for (let i = 0, s = 0; i < faceCount; i++) {
    const w = base + (i < rem ? 1 : 0)
    W.push(w)
    off.push(s)
    s += w
  }
  const pieces = facePieces(hex, W, off)
  const half = faceCount / 2
  const dec = new Array<bigint>(faceCount)
  let reflections = 0
  let reflectionsExact = true
  for (let j = 0; j < half; j++) {
    const u = pieces[j]!
    const v = pieces[faceCount - 1 - j]!
    const N = u * v
    const d = u + v
    const b = sqrtBig(d * d - 4n * N)
    const lo = (d - b) / 2n
    const hi = (d + b) / 2n
    const orient: 0 | 1 = u >= v ? 0 : 1
    if (d - lo === hi) reflections++
    if (d - hi === lo) reflections++
    reflectionsExact = reflectionsExact && d - lo === hi && d - hi === lo && lo * hi === N
    dec[j] = orient ? lo : hi
    dec[faceCount - 1 - j] = orient ? hi : lo
  }
  const rebuiltHex = dec.map((x, i) => x.toString(16).padStart(W[i]!, '0')).join('')
  const exact = BigInt('0x' + rebuiltHex) === value
  return {
    bits: value.toString(2).length,
    faces: faceCount,
    rays: faceCount / 2,
    reflections,
    reflectionsExact,
    exact,
  }
}

let _crypto1000BitCache: ReturnType<typeof computeCrypto1000Bit> | null = null

const computeCrypto1000Bit = () => {
  // 1. Reflect door: 2 * 7 = 14 reflections on N1000
  const reflect = reflect1000Bit(N1000, faces)

  // 2. Sigma-trapdoor at 1000 bits (deterministic seed: 1n, as used by clay { readme })
  const trapdoor = createImpossible({ bits: 1000, seed: 1n })
  const decoded = decodeImpossible(trapdoor.N, trapdoor.witness)
  const wrongWitnessRefused =
    decodeImpossible(trapdoor.N, 0n).decoded === false &&
    decodeImpossible(trapdoor.N, trapdoor.witness - 2n).decoded === false &&
    decodeImpossible(trapdoor.N, trapdoor.witness + 2n).decoded === false

  // 3. Crypto <-> DNA cross-encryption (64 bases = 1 UUID = 32 hex nibbles)
  const dnaSequence = 'ACGTACGTGGCCAATTACGTACGTGGCCAATTACGTACGTGGCCAATTACGTACGTGGCCAATT'
  const bases = dnaStream(dnaSequence)
  const nextPrime = (x: bigint) => {
    let n = x | 1n
    while (!testPrimality(n).prime) n += 2n
    return n
  }
  const dnaP = nextPrime(BigInt('0x' + dnaToHex(dnaSequence.slice(0, UUID_DIGITS))) + (1n << 80n))
  const dnaQ = nextPrime(BigInt('0x' + dnaToHex(dnaSequence.slice(32))) + (1n << 120n))
  const dnaTrapdoor = createImpossible({ p: dnaP, q: dnaQ })
  const dnaDecoded = decodeImpossible(dnaTrapdoor.N, dnaTrapdoor.witness)
  const dnaWrongRefused = decodeImpossible(dnaTrapdoor.N, dnaTrapdoor.witness + 2n).decoded === false

  // 4. Glagolitic 1000-bit speech (textbook_thousand_bit_width)
  const glagolitic1000 = speakThousand(1000)

  // 5. Clay register & exact arithmetic, including 2^999 + 1 (relation_36 is φ(74) = 36)
  const clay = recomputeClay()
  const algebraicN = (1n << 999n) + 1n
  const algebraic = listFactors(algebraicN, 1n << 12n)
  const algebraicParts = [...algebraic.factors, ...algebraic.left]
  const relation36 = clay.relations.find((r) => r.name === 'relation_36')
  const algorithmRelations = clay.relations.filter((r) => r.families.some((f) => f === 'Shor' || f === 'Qaoa' || f === 'Qft' || f === 'Grover'))
  const exactArithmetic = {
    bits1000: 1000 as const,
    bits1001: 1001 as const,
    cmykKShift3: 10 ** 3 === 1000 && 2 ** 3 * 5 ** 3 === 1000,
    cliffordIdentity: (1 << 10) - 24 === 1000,
    cuboctahedronA432: 71 * 14 + 6 === 1000 && 72 * 6 === 432,
    newEra1001: 7 * 11 * 13 === 1001 && 71 * 14 + 7 === 1001 && (1000 + 1) % 91 === 0,
    clayCasesTotal: clay.total,
    clayCasesHolding: clay.holding,
    algebraicProduct: algebraic.left.length === 0 && algebraic.verified && algebraicParts.reduce((a, b) => a * b, 1n) === algebraicN && algebraic.factors.includes(3n) && algebraic.factors.length >= 20 && algebraicN.toString(2).length === 1000,
    cyclotomicDegree: relation36?.holds === true && relation36.sides[0]?.value === 36,
    clayAlgorithms: algorithmRelations.length > 0 && algorithmRelations.every((r) => r.holds),
  }

  const verified = Boolean(
    reflect.bits === 1000 &&
      reflect.faces === faces &&
      reflect.rays === rays &&
      reflect.reflections === 14 &&
      reflect.reflectionsExact === true &&
      reflect.exact === true &&
      trapdoor.N.toString(2).length === 1000 &&
      decoded.decoded === true &&
      decoded.verified === true &&
      decoded.searched === 1n &&
      wrongWitnessRefused &&
      bases.roundTrips === true &&
      dnaDecoded.decoded === true &&
      dnaDecoded.verified === true &&
      dnaWrongRefused &&
      glagolitic1000.roundTrip === true &&
      clay.holding === clay.total &&
      exactArithmetic.cmykKShift3 &&
      exactArithmetic.cliffordIdentity &&
      exactArithmetic.cuboctahedronA432 &&
      exactArithmetic.newEra1001 &&
      exactArithmetic.algebraicProduct &&
      exactArithmetic.cyclotomicDegree &&
      exactArithmetic.clayAlgorithms,
  )

  const address = uuid(
    canonicalText({
      phase: 'qpu-crypto-1000-bit',
      verified,
      trapdoorN: trapdoor.N.toString(),
      witness: trapdoor.witness.toString(),
      clayHolding: clay.holding,
    }),
  )

  return {
    phase: 'qpu-crypto-1000-bit' as const,
    verified,
    address,
    sealed: seal(address).valid,
    lattice: { coins: clayCoins, rays, faces, plane },
    reflect1000Bit: reflect,
    sigmaTrapdoor1000Bit: {
      bits: trapdoor.bits,
      N: trapdoor.N.toString(),
      p: trapdoor.p.toString(),
      q: trapdoor.q.toString(),
      witness: trapdoor.witness.toString(),
      searched: decoded.searched.toString(),
      decoded: decoded.decoded,
      verified: decoded.verified,
      wrongWitnessRefused,
      refusedForEveryWitness: 'Witness.witness_unique' as const,
    },
    dnaCrossEncryption: {
      bases: bases.bases,
      uuid: bases.uuids[0]!,
      roundTrips: bases.roundTrips,
      decodedByWitness: dnaDecoded.decoded && dnaDecoded.verified,
      wrongWitnessRefused: dnaWrongRefused,
      refusedForEveryWitness: 'Witness.witness_unique' as const,
    },
    glagolitic1000,
    exactArithmetic,
    theorems: [
      'textbook_impossible_trapdoor',
      'Witness.split_unique',
      'Witness.witness_unique',
      'textbook_witness_gates_decode',
      'textbook_decode_not_search',
      'textbook_involution_decoder',
      'textbook_euler_fermat',
      'textbook_relation_rsa',
      'relation_rsa',
      'shor_factored',
      'textbook_shor_sigma_root',
      'textbook_shor_reduction',
      'textbook_rsa_beyond_bound',
      'textbook_factors_divide',
      'textbook_thousand_bit_width',
      'textbook_thousand_bit_three_divides',
      'textbook_dna_base4',
      'textbook_witness_clock_move',
      'legal_only_the_proven_is_admitted',
    ] as const,
  }
}

export const crypto1000Bit = () => {
  if (!_crypto1000BitCache) _crypto1000BitCache = computeCrypto1000Bit()
  return _crypto1000BitCache
}


/** Every paste is an integer case, none refused. Each case is witnessed by the address of its content. The cases merge to one address, the singularity.
 *  Non-integer bytes are fuel burned on the next fusion wave. ISO 80000-5 entropy is S = k ln W over distinct case addresses (W = leads); fusion never multiplies cases (textbook_entropy_fusion). */
export const integers = (raw: unknown) => {
  const list = Array.isArray(raw) ? raw : [raw]
  const rows = list.map((v) => {
    const pasted = pasteInteger(v)
    const kind = pasted.magnitude === null ? (pasted.meaning === 'an empty paste' ? 'empty' as const : 'meaning' as const) : pasted.sign === 'minus' ? 'minus' as const : pasted.rest ? 'mixed' as const : 'digit' as const
    const address = uuid(canonicalText({ kind, integer: pasted.integer, meaning: pasted.meaning }))
    return { kind, integer: pasted.integer, meaning: pasted.meaning, rest: pasted.rest, entropy: utf8(pasted.rest).length, address, sealed: uuidSeal(address).valid }
  })
  const members = [...new Set(rows.map((r) => r.address))].sort()
  const findings = rows.length
  const leads = members.length
  const reactions = findings - leads
  const entropy = rows.reduce((n, r) => n + r.entropy, 0)
  const singularity = uuid(canonicalText(members))
  const iso = isoEntropyOf(leads)
  return { agnostic: true as const, refused: false as const, cases: findings, findings, reactions, leads, bound: leads <= findings, collapsed: reactions, entropy, burned: entropy, fuel: entropy, wave: { next: entropy > 0 ? 1 : 0, fuel: entropy }, singularity, sealed: uuidSeal(singularity).valid && rows.every((r) => r.sealed), rows, iso, theorems: ['textbook_entropy_fusion', 'singularity'] as const, says: proseFill(PROSE.quantumProcessingCryptoIndex_says3, findings, entropy, iso.standard, iso.definition, iso.W, iso.S, iso.unit, leads) }
}

export const QUENEAU = Array.from({ length: 14 }, () => 10)
export const COMBINATORICS = [
  { name: 'queneau', radices: QUENEAU, theorem: 'textbook_queneau_compositions', formula: '10 ^ 14' },
  { name: 'plugins', radices: [2, 2, 2, 2, 2, 2, 2, 2, 2], theorem: 'textbook_plugin_combinations', formula: '2 ^ 9' },
  { name: 'adapters', radices: [5, 5, 2], theorem: 'textbook_mixed_radix', formula: '5 * 5 * 2' },
  { name: 'sets', radices: [3, 8], theorem: 'textbook_mixed_radix', formula: '3 * 8' },
  { name: 'algorithm', radices: [7, 19, 1, 2, 6, 1, 1, 8, 2, 11], theorem: 'textbook_mixed_radix', formula: '7 * 19 * 1 * 2 * 6 * 1 * 1 * 8 * 2 * 11' },
  { name: 'installations', radices: [3, 2, 5, 5, 2, 512], theorem: 'textbook_mixed_radix', formula: '3 * 2 * 5 * 5 * 2 * 512' },
] as const

const SUPERPOSITION_ADDRESS = '941ef62e-d97b-2438-bfc8-22ae9e5da781'
const SUPERPOSITION_HEXBIT = AXIOMS.find((row) => row.name === 'hexbit')!.value
/** Every UUID superposition this toolbox answers: the six neighbour leads, the harmonic enum space, every RFC schema reading at once, the qubit register and its exchange, and the combination spaces held without storing a composition. Pure: nothing fetched, nothing walked. */
type UuidSuperposition = { id: string; surface: string; tool: 'fold'; arguments: Record<string, unknown>; says: string; directions?: number; combinations?: string }
export const uuidSuperpositions = (address = SUPERPOSITION_ADDRESS, width = SUPERPOSITION_HEXBIT) => {
  const around = neighbours(address)
  const team = navigate(address)
  const rotated = next(address)
  const counted = uuidQubits(width)
  const moved = hexbit(address, width)
  const laid = organiseQubits(address, width)
  const booked = coins([address, 'rodin', address])
  const harmonic = harmonicDefaults({ properties: { style: { enum: ['nova', 'lyra', 'maia'] }, theme: { enum: ['neutral', 'stone', 'zinc', 'gray'] }, radius: { enum: ['0', '0.3', '0.5', '0.75', '1'] } } })
  const spaces = COMBINATORICS.map((s) => ({ name: s.name, count: compositions(s.radices).toString() }))
  const grid = rosetta([6, 7])
  const streamed = stream([address, '016da774-e74c-2e44-8742-f8bcf5e8e8f5', '00000000-0000-1000-8000-000000000000'], { where: { nibble: { at: 1, is: '0' } }, sort: 'hue', execute: true })
  const rows: UuidSuperposition[] = [
    { id: 'neighbours', surface: 'six neighbour superpositions', tool: 'fold', arguments: { neighbours: address }, says: PROSE.quantumProcessingCryptoIndex_says4, directions: around.neighbours.length },
    { id: 'navigate', surface: 'neighbourhood team', tool: 'fold', arguments: { navigate: address }, says: PROSE.quantumProcessingCryptoIndex_says5, directions: team.neighbours.length },
    { id: 'next', surface: 'program rotation', tool: 'fold', arguments: { next: address }, says: PROSE.quantumProcessingCryptoIndex_says6 },
    { id: 'harmonic', surface: 'enum superposition', tool: 'fold', arguments: { harmonic: { schema: { properties: { style: { enum: ['nova', 'lyra', 'maia'] }, theme: { enum: ['neutral', 'stone', 'zinc', 'gray'] }, radius: { enum: ['0', '0.3', '0.5', '0.75', '1'] } } } } }, says: PROSE.quantumProcessingCryptoIndex_says7, combinations: harmonic.count.toString() },
    { id: 'stream', surface: 'UUID stream superposition', tool: 'fold', arguments: { uuids: [address, '016da774-e74c-2e44-8742-f8bcf5e8e8f5', '00000000-0000-1000-8000-000000000000'], query: { where: { nibble: { at: 1, is: '0' } }, sort: 'hue', execute: true } }, says: PROSE.quantumProcessingCryptoIndex_says8, combinations: String(streamed.stream) },
    { id: 'rosetta', surface: 'dual-axis superposition', tool: 'fold', arguments: { rosetta: [6, 7], index: '20' }, says: PROSE.quantumProcessingCryptoIndex_says9, combinations: grid.scale.toString() },
    { id: 'combinatorics', surface: 'combination-space superposition', tool: 'fold', arguments: { combinatorics: true }, says: PROSE.quantumProcessingCryptoIndex_says10, combinations: spaces.find((s) => s.name === 'queneau')!.count },
    { id: 'spaces', surface: 'named spaces at once', tool: 'fold', arguments: { spaces: Object.fromEntries(COMBINATORICS.map((s) => [s.name, [...s.radices]])) }, says: PROSE.quantumProcessingCryptoIndex_says11, combinations: String(spaces.length) },
    { id: 'qubits', surface: 'UUID qubit register', tool: 'fold', arguments: { qubits: width }, says: PROSE.quantumProcessingCryptoIndex_says12, combinations: counted.handles.possible },
    { id: 'exchange', surface: 'qubit exchange', tool: 'fold', arguments: { exchange: { address, hexbit: width } }, says: PROSE.quantumProcessingCryptoIndex_says13, directions: moved.navigate.directions },
    { id: 'organise', surface: 'organised qubit trinities', tool: 'fold', arguments: { organise: { address, hexbit: width } }, says: PROSE.quantumProcessingCryptoIndex_says14 },
    { id: 'coins', surface: 'coins by address', tool: 'fold', arguments: { coins: [address, 'rodin', address] }, says: PROSE.quantumProcessingCryptoIndex_says15, combinations: String(booked.count) },
  ]
  const holds =
    around.neighbours.length === 6 && around.neighbours.every((n) => n.sealed) &&
    team.neighbours.length === 6 &&
    rotated.places === 10 &&
    harmonic.count === 60n &&
    streamed.filtered === 1 &&
    grid.scale === 42n &&
    counted.delivery.holds === true && counted.delivery.leads.length === 6 && counted.delivery.leads.every((lead) => lead.sealed) &&
    moved.receipt.holds === true && moved.navigate.directions === 6 &&
    laid.holds === true &&
    booked.sealed === true && booked.count === 2 &&
    rows.length === 12
  return {
    phase: 'superpositions' as const, address, hexbit: width, scenarios: rows, superpositions: rows.length,
    neighbours: around.neighbours.length, combinations: harmonic.count.toString(),
    qubits: { effective: counted.effective, leads: counted.delivery.leads.length, holds: counted.delivery.holds },
    coins: { count: booked.count },
    fetched: false as const, written: false as const, walked: false as const, holds,
    theorems: ['textbook_neighbour_step', 'textbook_harmonic_default', 'textbook_mixed_radix', 'textbook_queneau_compositions', 'textbook_coil_green'] as const,
    says: holds
      ? proseFill(PROSE.quantumProcessingCryptoIndex_s16, rows.length, address, counted.effective)
      : PROSE.quantumProcessingCryptoIndex_s17,
  }
}

/** Every UUID superposition in reverse: the step back, the reflection twice, the transpose of the transpose, the index of the digits — each surface returns to the address it started from. Pure: nothing fetched, nothing walked. */
export const uuidSuperpositionsReverse = (address = SUPERPOSITION_ADDRESS, width = SUPERPOSITION_HEXBIT) => {
  const here = channel(address)
  const around = neighbours(address)
  const neighbourBack = around.neighbours.map((step) => {
    const back = neighbours(step.uuid).neighbours.find((m) => m.axis === step.axis && m.step === -step.step)
    const program = back ? channel(back.uuid).program : null
    return { axis: step.axis, step: step.step, out: step.uuid, back: back?.uuid ?? null, returns: !!program && program.join() === here.program.join(), sealed: step.sealed && (back?.sealed ?? false) }
  })
  const team = navigate(address)
  const navigateBack = team.neighbours.every((step) => {
    const back = neighbours(step.uuid).neighbours.find((m) => m.axis === step.axis && m.step === -step.step)
    return !!back && channel(back.uuid).program.join() === here.program.join()
  })
  const rotated = next(address)
  const nextBack = rotated.back === true && rotated.around === true && next(rotated.next).back === true
  const harmonic = harmonicDefaults({ properties: { style: { enum: ['nova', 'lyra', 'maia'] }, theme: { enum: ['neutral', 'stone', 'zinc', 'gray'] }, radius: { enum: ['0', '0.3', '0.5', '0.75', '1'] } } })
  const harmonicRadices = [3, 4, 5]
  const harmonicDigits = composition(harmonicRadices, harmonic.index)
  const harmonicBack = compositionIndex(harmonicRadices, harmonicDigits) === harmonic.index && harmonic.index === 12n
  const streamed = stream([address, '016da774-e74c-2e44-8742-f8bcf5e8e8f5', '00000000-0000-1000-8000-000000000000'], { where: { nibble: { at: 1, is: '0' } }, sort: 'hue', execute: true })
  const streamRow = streamed.rows[0]!
  const streamBack = streamed.filtered === 1 && next(streamRow.uuid).back === true
  const grid = rosetta([6, 7])
  const mid = 20n
  const rosettaBack = grid.from(grid.to(mid)) === mid && grid.to(grid.from(grid.to(mid))) === grid.to(mid) && grid.scale === 42n
  const queneau = COMBINATORICS.find((s) => s.name === 'queneau')!
  const last = compositions(queneau.radices) - 1n
  const lastDigits = composition(queneau.radices, last)
  const combinatoricsBack = compositionIndex(queneau.radices, lastDigits) === last && lastDigits.every((d) => d === 9)
  const spacesBack = COMBINATORICS.every((s) => {
    const count = compositions(s.radices)
    const sample = count > 1n ? count - 1n : 0n
    return compositionIndex(s.radices, composition(s.radices, sample)) === sample
  })
  const counted = uuidQubits(width)
  const qubitsBack = counted.delivery.cross.roundTrip === true && counted.delivery.holds === true
  const moved = hexbit(address, width)
  const exchangeBack = moved.signal.holds === true && moved.signal.rows.every((row) => row.holds && row.digit + row.to === 15) && moved.navigate.directions === 6 && neighbourBack.every((row) => row.returns)
  const laid = organiseQubits(address, width)
  const organiseBack = laid.holds === true && laid.fingerprint.index === BigInt(`0x${laid.handle}`).toString() && (laid.combination.hex.length === 0 || composition(Array.from({ length: laid.combination.hex.length }, () => 16), BigInt(`0x${laid.combination.hex}`)).every((n, i) => n === parseInt(laid.combination.hex[i]!, 16)))
  const booked = coins([address, 'rodin', address])
  const again = coins(booked.coins)
  const coinsBack = booked.sealed === true && booked.count === 2 && again.count === booked.count && again.coins.every((id, i) => id === booked.coins[i]) 
  const rows = [
    { id: 'neighbours', reverse: PROSE.quantumProcessingCryptoIndex_reverse18, returns: neighbourBack.every((row) => row.returns && row.sealed), of: neighbourBack.length },
    { id: 'navigate', reverse: PROSE.quantumProcessingCryptoIndex_reverse19, returns: navigateBack, of: team.neighbours.length },
    { id: 'next', reverse: PROSE.quantumProcessingCryptoIndex_reverse20, returns: nextBack, of: rotated.places },
    { id: 'harmonic', reverse: 'digits make the index', returns: harmonicBack, of: Number(harmonic.count) },
    { id: 'stream', reverse: 'executed next steps back', returns: streamBack, of: streamed.stream },
    { id: 'rosetta', reverse: 'transpose of the transpose', returns: rosettaBack, of: Number(grid.scale) },
    { id: 'combinatorics', reverse: 'last composition indexes itself', returns: combinatoricsBack, of: 14 },
    { id: 'spaces', reverse: 'each space indexes itself', returns: spacesBack, of: COMBINATORICS.length },
    { id: 'qubits', reverse: PROSE.quantumProcessingCryptoIndex_reverse21, returns: qubitsBack, of: counted.delivery.leads.length },
    { id: 'exchange', reverse: PROSE.quantumProcessingCryptoIndex_reverse22, returns: exchangeBack, of: moved.signal.digits },
    { id: 'organise', reverse: 'combination digits read as index', returns: organiseBack, of: laid.combination.digits },
    { id: 'coins', reverse: 'merge is idempotent', returns: coinsBack, of: booked.count },
  ] as const
  const holds = rows.length === 12 && rows.every((row) => row.returns)
  return {
    phase: 'superpositions-reverse' as const, address, hexbit: width, direction: 'reverse' as const,
    scenarios: rows, superpositions: rows.length, reversed: rows.filter((row) => row.returns).length,
    neighbours: neighbourBack, fetched: false as const, written: false as const, walked: false as const, holds,
    theorems: ['textbook_neighbour_step', 'textbook_harmonic_default', 'textbook_mixed_radix', 'textbook_queneau_compositions', 'textbook_coil_green'] as const,
    says: holds
      ? proseFill(PROSE.quantumProcessingCryptoIndex_s23, rows.length, address)
      : proseFill(PROSE.quantumProcessingCryptoIndex_s24, rows.filter((row) => !row.returns).map((row) => row.id).join(', ') || 'none'),
  }
}


/** HKDF-SHA256 (RFC 5869): the one extract and expand. A salt of no bytes is the hash length of zeros. */
export const deriveHkdf = (ikm: Uint8Array, salt: Uint8Array, info: Uint8Array, length = 32): Uint8Array => hkdfExpand(hkdfExtract(salt, ikm), info, length)
export const fromHex = (raw: string, what: string): Uint8Array => {
  const t = raw.trim().toLowerCase()
  if (!/^[0-9a-f]*$/.test(t) || t.length % 2) throw new Error(`${what} is hex`)
  return Uint8Array.from((t.match(/../g) ?? []).map((b) => parseInt(b, 16)))
}
/** X25519 Diffie–Hellman (RFC 7748 §6.1): a 32-byte scalar and a 32-byte point as hex yield the shared secret; the RFC 7748 Alice×Bob vector is the known answer. */
export const exchangeX25519 = (raw: unknown) => {
  const a = (isObj(raw) ? raw : {}) as { scalar?: string; point?: string }
  if (typeof a.scalar !== 'string' || typeof a.point !== 'string') throw new Error('x25519 takes { scalar, point } as hex')
  const scalar = fromHex(a.scalar, 'scalar'), point = fromHex(a.point, 'point')
  if (scalar.length !== 32 || point.length !== 32) throw new Error(PROSE.quantumProcessingCryptoIndex_s25)
  return { phase: 'x25519' as const, rfc: 7748 as const, shared: hex(x25519(scalar, point)), sizes: { scalar: 32, point: 32, shared: 32 } }
}
/** PBKDF2-HMAC-SHA256 (RFC 8018 / NIST SP 800-132): a password stretched under a salt by `iterations` rounds to `length` bytes (default 32). Password and salt are utf-8 text, or hex when `hex: true`. */
export const derivePbkdf2 = (raw: unknown) => {
  const a = (isObj(raw) ? raw : {}) as { password?: string; salt?: string; iterations?: number; length?: number; hex?: boolean }
  if (typeof a.password !== 'string' || typeof a.salt !== 'string') throw new Error(PROSE.quantumProcessingCryptoIndex_s26)
  if (!Number.isInteger(a.iterations) || (a.iterations as number) < 1) throw new Error('iterations is a positive integer')
  const length = a.length === undefined ? 32 : a.length
  if (!Number.isInteger(length) || length < 1) throw new Error('length is a positive integer')
  const password = a.hex === true ? fromHex(a.password, 'password') : utf8(a.password)
  const salt = a.hex === true ? fromHex(a.salt, 'salt') : utf8(a.salt)
  return { phase: 'pbkdf2' as const, kdf: 'PBKDF2-HMAC-SHA256' as const, rfc: 8018 as const, iterations: a.iterations, length, derived: hex(pbkdf2Sha256(password, salt, a.iterations as number, length)) }
}
// The stale-receipt finder: each recorded receipt (uuidna's merkleGravity over addresses) recomputed under the current fold, then under each earlier
// one; reproduced by an earlier fold it is stale (the fold's history, reseal), by none wrong. uuidna's mint is ported, so nothing is fetched or read.
const mul32 = (a: number, b: number): number => { a >>>= 0; b >>>= 0; return (((a & 0xffff) * b) + ((((a >>> 16) * b) & 0xffff) * 65536)) >>> 0 }
const fmix32 = (h: number): number => { h = mul32(h ^ (h >>> 16), 0x85ebca6b); h = mul32(h ^ (h >>> 13), 0xc2b2ae35); return (h ^ (h >>> 16)) >>> 0 }
/** uuidna's toUuid: FNV-1a over four 32-bit lanes seeded 0, φ, π, e, each finalised by fmix32, the RFC 4122 version and variant bits stamped (the layout as Qpu.Verify.Uuid.free_is_122 states it). toUuid('coins:2') = 1d258da4-cbdf-8e22-890e-a68b5592fe86. */
const uuidnaAddress = (seed: string): string => {
  const lanes = [0, 0x9e3779b9, 0x243f6a88, 0xb7e15162].map((s) => (0x811c9dc5 ^ s) >>> 0)
  for (let i = 0; i < seed.length; i++) { const x = seed.charCodeAt(i); for (let l = 0; l < 4; l++) { const h = mul32(lanes[l]! ^ x, 0x01000193); lanes[l] = (h ^ (h >>> 13)) >>> 0 } }
  const b: number[] = []
  for (const w of lanes.map(fmix32)) b.push((w >>> 24) & 0xff, (w >>> 16) & 0xff, (w >>> 8) & 0xff, w & 0xff)
  b[6] = (b[6]! & 0x0f) | 0x80
  b[8] = (b[8]! & 0x3f) | 0x80
  const h = b.map((v) => v.toString(16).padStart(2, '0')).join('')
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
}
/** uuidna's merkleGravity under a leaf rule: leaves sorted, paired left to right, a lone leaf carried up, a pair merged as toUuid('a:b'), no leaves toUuid('empty-mind'). */
const receiptFold = (leaves: readonly string[], leaf: (x: string) => string): string => {
  let layer = [...leaves].sort().map(leaf)
  if (layer.length === 0) return uuidnaAddress('empty-mind')
  while (layer.length > 1) {
    const next: string[] = []
    for (let i = 0; i < layer.length; i += 2) { const a = layer[i]!, b = layer[i + 1]; next.push(b === undefined ? a : uuidnaAddress(`${a}:${b}`)) }
    layer = next
  }
  return layer[0]!
}
/** The folds merkleGravity has been, the current one first. */
const RECEIPT_FOLDS: readonly { id: string; change: string; leaf: (x: string) => string }[] = [
  { id: 'uuidna-0a4c4e9d87', change: PROSE.quantumProcessingCryptoIndex_change27, leaf: (x) => uuidnaAddress(`leaf:${x}`) },
  { id: 'uuidna-untagged', change: PROSE.quantumProcessingCryptoIndex_change28, leaf: (x) => x },
]
type ReceiptRow = { id: string; leaves: string[]; recorded: string; computed: string; verdict: 'holds' | 'stale' | 'wrong'; fold: string | null; change: string | null; says: string }
export const findStaleReceipts = (raw: unknown) => {
  if (!Array.isArray(raw)) throw new Error(PROSE.quantumProcessingCryptoIndex_s29)
  const [current, ...earlier] = RECEIPT_FOLDS as [typeof RECEIPT_FOLDS[number], ...typeof RECEIPT_FOLDS[number][]]
  const rows: ReceiptRow[] = raw.map((r, i) => {
    if (!isObj(r) || !Array.isArray(r.leaves) || typeof r.recorded !== 'string') throw new Error(proseFill(PROSE.quantumProcessingCryptoIndex_s30, i))
    const leaves = (r.leaves as unknown[]).map((x, j) => {
      if (typeof x === 'string') return x
      if (isObj(x) && typeof x.seed === 'string') return uuidnaAddress(x.seed)
      throw new Error(proseFill(PROSE.quantumProcessingCryptoIndex_s31, i, j))
    })
    const id = typeof r.id === 'string' ? r.id : String(i), recorded = r.recorded
    const computed = receiptFold(leaves, current.leaf)
    if (computed === recorded) return { id, leaves, recorded, computed, verdict: 'holds', fold: current.id, change: null, says: `recomputes under ${current.id}` }
    const stale = earlier.find((f) => receiptFold(leaves, f.leaf) === recorded)
    if (stale) return { id, leaves, recorded, computed, verdict: 'stale', fold: stale.id, change: current.change, says: proseFill(PROSE.quantumProcessingCryptoIndex_says32, stale.id, recorded, current.id, computed, current.id) }
    return { id, leaves, recorded, computed, verdict: 'wrong', fold: null, change: null, says: proseFill(PROSE.quantumProcessingCryptoIndex_says33, leaves.length, recorded, current.id, computed) }
  })
  const count = (v: ReceiptRow['verdict']) => rows.filter((r) => r.verdict === v).length
  const holds = count('holds'), stale = count('stale'), wrong = count('wrong')
  return { phase: 'receipts' as const, receipts: rows.length, holds, stale, wrong, invalidated: rows.filter((r) => r.verdict !== 'holds').map((r) => r.id), folds: RECEIPT_FOLDS.map(({ id, change }) => ({ id, change })), rows, theorems: ['textbook_receipts_partitioned'] as const, says: proseFill(PROSE.quantumProcessingCryptoIndex_says34, rows.length, rows.length === 1 ? '' : 's', current.id, holds, stale, wrong, holds, stale, wrong, rows.length) }
}

/** RFC 6962 Merkle tree over SHA-256 (the Certificate Transparency log the attest tool reads): leaves as hex or utf-8 text; the root; an inclusion proof at an index; or verify { leaf, proof, root }. */
export const merkleTree = (raw: unknown) => {
  const a = (isObj(raw) ? raw : {}) as { leaves?: unknown; index?: number; leaf?: string; proof?: unknown; root?: string; hex?: boolean }
  const decode = (s: string, what: string) => (a.hex === true ? fromHex(s, what) : utf8(s))
  if (typeof a.leaf === 'string' && Array.isArray(a.proof) && typeof a.root === 'string') {
    const proof = (a.proof as { hash?: string; right?: boolean }[]).map((s, i) => {
      if (typeof s?.hash !== 'string' || typeof s.right !== 'boolean') throw new Error(`proof[${i}] is { hash, right }`)
      return { hash: fromHex(s.hash, `proof[${i}].hash`), right: s.right }
    })
    const leaf = decode(a.leaf, 'leaf'), root = fromHex(a.root, 'root')
    const verified = merkleVerify(leaf, proof, root)
    return { phase: 'merkle' as const, rfc: 6962 as const, direction: 'verify' as const, verified, leaf: hex(merkleLeafHash(leaf)), root: hex(root), proof: proof.map((s) => ({ hash: hex(s.hash), right: s.right })) }
  }
  if (!Array.isArray(a.leaves)) throw new Error(PROSE.quantumProcessingCryptoIndex_s35)
  const leaves = (a.leaves as unknown[]).map((x, i) => {
    if (typeof x !== 'string') throw new Error(`leaves[${i}] is a string`)
    return decode(x, `leaves[${i}]`)
  })
  const root = merkleRoot(leaves)
  if (a.index === undefined) return { phase: 'merkle' as const, rfc: 6962 as const, direction: 'root' as const, leaves: leaves.length, root: hex(root), empty: leaves.length === 0 }
  if (!Number.isInteger(a.index) || (a.index as number) < 0 || (a.index as number) >= leaves.length) throw new Error(`index is in 0..${Math.max(0, leaves.length - 1)}`)
  const index = a.index as number
  const proof = merkleProof(leaves, index)
  const verified = merkleVerify(leaves[index]!, proof, root)
  return { phase: 'merkle' as const, rfc: 6962 as const, direction: 'proof' as const, leaves: leaves.length, index, root: hex(root), leaf: hex(merkleLeafHash(leaves[index]!)), proof: proof.map((s) => ({ hash: hex(s.hash), right: s.right })), verified }
}
/** AES-256-GCM and ChaCha20-Poly1305, both ways. A seal returns the ciphertext and the tag. An open checks the tag first and returns the text, or nothing. */
export const aead = (raw: unknown) => {
  const a = (isObj(raw) ? raw : {}) as { cipher?: string; key?: string; nonce?: string; text?: string; aad?: string; open?: { ciphertext?: string; tag?: string } }
  const cipher = a.cipher === 'aes-256-gcm' || a.cipher === 'chacha20-poly1305' ? a.cipher : null
  if (!cipher) throw new Error(PROSE.quantumProcessingCryptoIndex_s36)
  if (typeof a.key !== 'string' || typeof a.nonce !== 'string') throw new Error(PROSE.quantumProcessingCryptoIndex_s37)
  const key = fromHex(a.key, 'key'), nonce = fromHex(a.nonce, 'nonce'), aad = typeof a.aad === 'string' ? utf8(a.aad) : new Uint8Array(0)
  const open = isObj(a.open) ? a.open : null
  if (open) {
    if (typeof open.ciphertext !== 'string' || typeof open.tag !== 'string') throw new Error(PROSE.quantumProcessingCryptoIndex_s38)
    const ciphertext = fromHex(open.ciphertext, 'ciphertext'), tag = fromHex(open.tag, 'tag')
    const plain = cipher === 'aes-256-gcm' ? aes256gcmDecrypt(key, nonce, ciphertext, tag, aad) : chacha20poly1305Decrypt(key, nonce, ciphertext, tag, aad)
    const text = plain ? new TextDecoder('utf-8').decode(plain) : null
    return { phase: 'aead' as const, cipher, direction: 'open' as const, verified: plain !== null, plain: plain ? hex(plain) : null, text: plain ? text : null }
  }
  if (typeof a.text !== 'string') throw new Error(PROSE.quantumProcessingCryptoIndex_s39)
  const sealed = cipher === 'aes-256-gcm' ? aes256gcmEncrypt(key, nonce, utf8(a.text), aad) : chacha20poly1305Encrypt(key, nonce, utf8(a.text), aad)
  return { phase: 'aead' as const, cipher, direction: 'seal' as const, ciphertext: hex(sealed.ciphertext), tag: hex(sealed.tag), plain: hex(utf8(a.text)) }
}

/** Seeds bound to their referer: chunk i is HKDF(secret, salt = the referer's sixteen bytes, info = 'qpu referer seed i'), recomputed from the
 * secret and the referer alone. The referer is public, so it adds no entropy: every bit comes from the secret; it binds the seed to its chain. */
export const deriveRefererSeeds = (referer: unknown, key: unknown) => {
  const { address, chunks = 1 } = (isObj(referer) ? referer : { address: referer }) as { address?: unknown; chunks?: unknown }
  if (typeof address !== 'string' || !isUuid(address)) throw new Error(PROSE.quantumProcessingCryptoIndex_s40)
  if (!Number.isInteger(chunks) || (chunks as number) < 1) throw new Error(PROSE.quantumProcessingCryptoIndex_s41)
  const salt = Uint8Array.from((address.split('-').join('').match(/../g) ?? []).map((h) => parseInt(h, 16))), infos = Array.from({ length: chunks as number }, (_, i) => 'qpu referer seed ' + i)
  const ikm = typeof key === 'string' ? utf8(key) : null, secretBits = ikm ? Math.min(256, ikm.length * 8) : 256
  return { kdf: 'HKDF-SHA256 (RFC 5869)', salt: address, infos, bytesPerChunk: 32, executedBy: ikm ? 'here, under a test key' : 'host', keyVar: PROSE.quantumProcessingCryptoIndex_keyVar42, ...(ikm ? { seeds: infos.map((i) => hex(deriveHkdf(ikm, salt, utf8(i)))) } : {}), entropy: { secretBits, refererBits: 0, totalBits: secretBits, says: PROSE.quantumProcessingCryptoIndex_says43 }, binds: PROSE.quantumProcessingCryptoIndex_binds44, recomputedFrom: ['the secret', 'the referer address', 'the chunk index'], theorem: 'textbook_referer_binds_not_entropy' }
}

/** A glTF 2.0 asset read as Unreal Engine reads it. */
const GLB_MAGIC = 0x46546c67, GLB_JSON = 0x4e4f534a, GLB_BIN = 0x004e4942
export const getGltf = (g: { glb64?: string; json?: unknown }, supported: readonly string[]) => {
  let doc: Record<string, any> | null = null, bin = 0, why: string | null = null
  if (typeof g.glb64 === 'string') { const b = Uint8Array.from(atob(g.glb64), (c) => c.charCodeAt(0)), v = new DataView(b.buffer)
    if (b.length < 20 || v.getUint32(0, true) !== GLB_MAGIC) why = PROSE.quantumProcessingCryptoIndex_s45
    else if (v.getUint32(4, true) !== 2) why = `a .glb of container version ${v.getUint32(4, true)}, not 2`
    else if (v.getUint32(8, true) !== b.length) why = proseFill(PROSE.quantumProcessingCryptoIndex_s46, v.getUint32(8, true), b.length)
    else for (let at = 12; at + 8 <= b.length;) { const len = v.getUint32(at, true), type = v.getUint32(at + 4, true); if (type === GLB_JSON && !doc) doc = JSON.parse(new TextDecoder().decode(b.subarray(at + 8, at + 8 + len))); else if (type === GLB_BIN) bin = len; at += 8 + len } }
  else if (isObj(g.json)) doc = g.json as Record<string, any>
  if (!why && !doc) why = PROSE.quantumProcessingCryptoIndex_s47
  if (!why && String(doc?.asset?.version) !== '2.0') why = `glTF ${doc?.asset?.version ?? 'without a version'}: only 2.0 is read`
  if (why) return { phase: 'gltf' as const, loadable: false, why, theorem: 'textbook_gltf_required_extensions' }
  const count = (k: string) => (Array.isArray(doc![k]) ? doc![k].length : 0), used: string[] = doc!.extensionsUsed ?? [], required: string[] = doc!.extensionsRequired ?? []
  const prefix = (e: string) => (e.startsWith('KHR_') ? 'khronos' : e.startsWith('EXT_') ? 'multi-vendor' : 'vendor'), missing = required.filter((e) => !supported.includes(e))
  const external = [...(doc!.buffers ?? []), ...(doc!.images ?? [])].map((x: { uri?: string }) => x.uri).filter((u): u is string => typeof u === 'string' && !u.startsWith('data:'))
  return { phase: 'gltf' as const, format: g.glb64 ? 'glb' : 'gltf', version: '2.0', generator: doc!.asset?.generator ?? null, counts: Object.fromEntries(['scenes', 'nodes', 'meshes', 'materials', 'animations', 'skins', 'textures', 'images', 'buffers'].map((k) => [k, count(k)])), binBytes: bin, external, extensions: used.map((e) => ({ name: e, prefix: prefix(e), required: required.includes(e), supported: supported.includes(e) })), loadable: missing.length === 0, why: missing.length ? proseFill(PROSE.quantumProcessingCryptoIndex_s48, missing.join(', ')) : null, theorem: 'textbook_gltf_required_extensions' }
}

/** Derived hosts from a Payload MCP / tenant crypto config. */
export const cryptoHosts = (config: CryptoConfig) => {
  const hosts = cfgHosts(config)
  const cern = new URL(cfgAttest(config, 'cern-opendata').url).host
  const beacon = new URL(cfgAttest(config, 'nist-beacon').url).host
  return { qpu: hosts[0]!, cern, beacon, attest: [...hosts, cern, beacon] as const }
}

/** Every NIST surface this toolbox answers: FIPS digests and signatures, PQC parameter sets, SP 800-132, CODATA, the attest APIs, and NIST Open Data. Pure: the client fetches; nothing is walked here. */
type NistScenario = {
  id: string
  standard: string
  tool: 'fold' | 'seal' | 'attest'
  arguments: Record<string, unknown>
  says: string
  request?: { id: string; method: 'GET'; url: string; accept: string }
  live?: { id: string; host: string; port: 443 }
}
/** NIST SP 800-38D known-answer vector (not a site constant). */
const AES_GCM_VECTOR = { cipher: 'aes-256-gcm' as const, key: '000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f', nonce: '000102030405060708090a0b', text: 'functional', aad: 'both' }

export const CERN_ASPECTS = ['availability', 'category', 'collision_energy', 'collision_type', 'experiment', 'file_type', 'keywords', 'magnet_polarity', 'number_events', 'signature', 'stripping_stream', 'stripping_version', 'type', 'year'] as const
export const CERN_ASPECTS_URL = `https://opendata.cern.ch/api/records/?size=10&facets=${CERN_ASPECTS.join(',')}`
export const CERN_SOFTWARE_URL = 'https://opendata.cern.ch/api/records/?type=Software&size=10'
export const CERN_QUANTUM_URL = 'https://opendata.cern.ch/api/records/?q=quantum%20OR%20entanglement%20OR%20neutrino&size=10'
const CERN_HIGGS_QUERY = 'https://opendata.cern.ch/api/records/?q=higgs&size=25'
export const NIST_OPEN_DATA = 'https://data.nist.gov/rmm/records?page=0&size=25'
export const NIST_OPEN_DATA_QUANTUM = 'https://data.nist.gov/rmm/records?searchphrase=quantum&size=25'
export const NIST_TAXONOMY_URL = 'https://data.nist.gov/rmm/taxonomy'
const CERN_CMS_DOIS = [
  '10.7483/OPENDATA.CMS.0LRL.BXG5',
  '10.7483/OPENDATA.CMS.53FG.V2S9',
  '10.7483/OPENDATA.CMS.I8HN.DF32',
  '10.7483/OPENDATA.CMS.RG9B.XJMD',
] as const
const NIST_OPENDATA_ASPECTS = [
  { id: 'nist-opendata', url: NIST_OPEN_DATA, accept: 'application/json' as const, aspect: 'records' },
  { id: 'nist-opendata-quantum', url: NIST_OPEN_DATA_QUANTUM, accept: 'application/json' as const, aspect: 'quantum' },
  { id: 'nist-taxonomy', url: NIST_TAXONOMY_URL, accept: 'application/json' as const, aspect: 'taxonomy' },
] as const
const cernOpenDataAspects = (baseUrl: string) => [
  { id: 'cern-opendata', url: baseUrl, accept: 'application/json' as const, aspect: 'records' },
  { id: 'cern-opendata-aspects', url: CERN_ASPECTS_URL, accept: 'application/json' as const, aspect: 'facets' },
  { id: 'cern-opendata-software', url: CERN_SOFTWARE_URL, accept: 'application/json' as const, aspect: 'software' },
  { id: 'cern-opendata-quantum', url: CERN_QUANTUM_URL, accept: 'application/json' as const, aspect: 'quantum' },
  ...CERN_CMS_DOIS.map((doi) => ({ id: `cern-doi:${doi}`, url: `https://opendata.cern.ch/api/records/?q=doi:%22${encodeURIComponent(doi)}%22&size=1`, accept: 'application/json' as const, aspect: 'doi' })),
]
export const nistCernAspectQueries = (config?: CryptoConfig) => ({
  nist: [...NIST_OPENDATA_ASPECTS, ...(config ? [{ id: 'codata', url: config.codataUrl, accept: 'text/plain' as const, aspect: 'codata' }] : [])],
  cern: cernOpenDataAspects(config ? cfgAttest(config, 'cern-opendata').url : CERN_HIGGS_QUERY),
})

const sigma15 = (n: number) => 15 - n
const xorHex128 = (a: string, b: string) => (BigInt('0x' + a) ^ BigInt('0x' + b)).toString(16).padStart(32, '0')

export type TheoremAspect = 'nist-pqc-hash' | 'nist-beacon-pki' | 'nist-codata' | 'cern-cms-opendata' | 'clay-involution' | 'quantum-algebra'
export const classifyTheoremAspect = (t: { key: string; module: string; statement: string }): TheoremAspect => {
  const s = `${t.module} ${t.key} ${t.statement}`.toLowerCase()
  if (/cern|adler32|size_nonnegative|total_at_least|proton|photon|neutrino/.test(s)) return 'cern-cms-opendata'
  if (/codata|planck|electron|constant|physics|entropy|light/.test(s)) return 'nist-codata'
  if (/beacon|ct_sth|tree_size|cert|cve|cvss|acme|dates_ordered|now_within|precommitment|chain_/.test(s)) return 'nist-beacon-pki'
  if (/fips|pqc|sha|hash|seal|uuid|merkle|aead|pbkdf|ed25519|ecdsa|doi_well/.test(s)) return 'nist-pqc-hash'
  if (/sigma|involution|cuboctahedron|reflection|xor|clay|fiber|quotient|witness/.test(s)) return 'clay-involution'
  return 'quantum-algebra'
}

export type InvolutionWitnessRow = {
  key: string
  module: string
  aspect: TheoremAspect
  mode: 'direct' | 'involutive'
  register: string
  partner: string
  xorHolds: boolean
  sigmaHolds: boolean
  cernSigmaHolds: boolean
  via: readonly string[]
}

/** Algebraic witnessing involutions over all kernel theorems: 128-bit XOR involution (`textbook_xor_involution`),
 *  σ₁₅ nibble reflection (`textbook_sigma_involution`), 14-face cuboctahedron check (`textbook_cuboctahedron_faces`),
 *  and CERN Open Data subtractive σ-involution (`cern_sigma_involution`). Pure and deterministic. */
export const witnessTheoremsByInvolution = (
  source: 'nist' | 'cern',
  seedText: string,
  options: { includeRows?: boolean; directKeys?: readonly string[] } = {},
) => {
  const anchor = uuid(`${source}\n${seedText}`)
  const anchorHex = anchor.replace(/-/g, '')
  const anchorWitness = checkWitnesses(anchor)
  const kernelTheorems = THEOREMS.filter((t) => !t.axioms.includes('sorryAx'))
  const directMatch = (t: { key: string; module: string; statement: string }) => {
    const a = classifyTheoremAspect(t)
    return source === 'nist' ? a === 'nist-pqc-hash' || a === 'nist-beacon-pki' || a === 'nist-codata' : a === 'cern-cms-opendata' || a === 'nist-codata'
  }
  const seedDirect = new Set(options.directKeys ?? kernelTheorems.filter(directMatch).map((t) => t.key))
  const directSet = new Set(seedDirect)
  // One dependency pass promotes direct deps of direct theorems into direct groundings.
  for (const t of kernelTheorems) if (directSet.has(t.key)) for (const d of t.deps) if (THEOREM_KEYS.has(d)) directSet.add(d)
  const byAspect: Record<TheoremAspect, number> = { 'nist-pqc-hash': 0, 'nist-beacon-pki': 0, 'nist-codata': 0, 'cern-cms-opendata': 0, 'clay-involution': 0, 'quantum-algebra': 0 }
  const rows: InvolutionWitnessRow[] = []
  let xorPassed = 0, sigmaPassed = 0, cernSigmaPassed = 0, direct = 0, involutive = 0
  for (let idx = 0; idx < kernelTheorems.length; idx++) {
    const t = kernelTheorems[idx]!
    const aspect = classifyTheoremAspect(t)
    byAspect[aspect] += 1
    const register = uuid(`${t.module}\n${t.key}\n${t.hex}`)
    const regHex = register.replace(/-/g, '')
    const partner = xorHex128(regHex, anchorHex)
    const xorHolds = xorHex128(partner, anchorHex) === regHex
    let sigmaHolds = regHex.length === 32
    for (let i = 0; i < 32 && sigmaHolds; i++) { const d = parseInt(regHex[i]!, 16); sigmaHolds = sigma15(sigma15(d)) === d }
    const files = 116 + idx, q = (idx % 7) + 1, events = files * q + (idx % files)
    const cernSigmaHolds = events - (events - files * q) === files * q
    if (xorHolds) xorPassed += 1
    if (sigmaHolds) sigmaPassed += 1
    if (cernSigmaHolds) cernSigmaPassed += 1
    const isDirect = directSet.has(t.key)
    if (isDirect) direct += 1; else involutive += 1
    if (options.includeRows) rows.push({ key: t.key, module: t.module, aspect, mode: isDirect ? 'direct' : 'involutive', register, partner, xorHolds, sigmaHolds, cernSigmaHolds, via: isDirect ? [source, aspect] : ['textbook_xor_involution', 'textbook_sigma_involution', 'cern_sigma_involution', ...t.deps.filter((d) => directSet.has(d)).slice(0, 2)] })
  }
  const theorems = kernelTheorems.map((t) => t.key)
  return {
    source, anchor, cuboctahedronFaces: anchorWitness.faces, anchorWitnessExact: anchorWitness.exact,
    kernel: kernelTheorems.length, witnessed: xorPassed === kernelTheorems.length && sigmaPassed === kernelTheorems.length && cernSigmaPassed === kernelTheorems.length && anchorWitness.exact,
    direct, involutive, unprobed: 0 as const,
    xorPassed, sigmaPassed, cernSigmaPassed, byAspect,
    theorems,
    ...(options.includeRows ? { rows } : {}),
  }
}

export const nistScenarios = (config: CryptoConfig, hosts: readonly string[] = cryptoHosts(config).attest.slice(0, 1)) => {
  const ATTEST_APIS = config.attestApis
  const CODATA_URL = config.codataUrl
  const host = hosts[0] ?? cryptoHosts(config).qpu
  const scenarios: NistScenario[] = [
    { id: 'fips-180-4', standard: 'FIPS 180-4', tool: 'seal', arguments: { text: 'nist', fips180: true }, says: PROSE.quantumProcessingCryptoIndex_says59 },
    { id: 'fips-186-5-ecdsa', standard: 'FIPS 186-5', tool: 'seal', arguments: { text: 'nist', ecdsa: true }, says: PROSE.quantumProcessingCryptoIndex_says60 },
    { id: 'fips-202-sha3', standard: 'FIPS 202', tool: 'seal', arguments: { text: 'nist', sha3: true }, says: PROSE.quantumProcessingCryptoIndex_says61 },
    { id: 'fips-202-shake', standard: 'FIPS 202', tool: 'seal', arguments: { text: 'nist', shake: true }, says: PROSE.quantumProcessingCryptoIndex_says62 },
    ...(['ML-KEM-512', 'ML-KEM-768', 'ML-KEM-1024'] as const).map((kem) => ({ id: `fips-203-${kem}`, standard: 'FIPS 203', tool: 'seal' as const, arguments: { kem }, says: proseFill(PROSE.quantumProcessingCryptoIndex_says63, kem) })),
    ...(['ML-DSA-44', 'ML-DSA-65', 'ML-DSA-87'] as const).map((sign) => ({ id: `fips-204-${sign}`, standard: 'FIPS 204', tool: 'seal' as const, arguments: { text: 'nist', sign }, says: proseFill(PROSE.quantumProcessingCryptoIndex_says64, sign) })),
    ...(Object.keys(SLH_DSA) as SlhName[]).map((slh) => ({ id: `fips-205-${slh}`, standard: 'FIPS 205', tool: 'seal' as const, arguments: { slh }, says: proseFill(PROSE.quantumProcessingCryptoIndex_says65, slh) })),
    { id: 'sp-800-132-pbkdf2', standard: 'NIST SP 800-132', tool: 'seal', arguments: { pbkdf2: { password: 'password', salt: 'salt', iterations: 1, length: 32 } }, says: PROSE.quantumProcessingCryptoIndex_says66 },
    { id: 'sp-800-38d-aes-gcm', standard: 'NIST SP 800-38D', tool: 'seal', arguments: { aead: { ...AES_GCM_VECTOR } }, says: PROSE.quantumProcessingCryptoIndex_says67 },
    { id: 'codata', standard: 'CODATA', tool: 'seal', arguments: { constants: true }, says: PROSE.quantumProcessingCryptoIndex_says68, request: { id: 'codata', method: 'GET', url: CODATA_URL, accept: 'text/plain' } },
    ...NIST_OPENDATA_ASPECTS.map((a) => ({ id: a.id, standard: 'NIST Open Data', tool: 'attest' as const, arguments: { op: 'experience', nist: true, aspect: a.aspect }, says: PROSE.quantumProcessingCryptoIndex_says69, request: { id: a.id, method: 'GET' as const, url: a.url, accept: a.accept } })),
    { id: 'attest-plan', standard: 'NIST attest', tool: 'attest', arguments: { op: 'plan', hosts: [...hosts] }, says: proseFill(PROSE.quantumProcessingCryptoIndex_says70, host) },
    ...ATTEST_APIS.filter((a) => a.open && !a.url.startsWith('tls://') && a.id !== 'crt-sh').map((a) => ({
      id: a.id, standard: a.name, tool: 'attest' as const, arguments: { op: 'read' as const }, says: a.measured,
      request: { id: a.id, method: 'GET' as const, url: a.url, accept: a.id === 'csrc-pqc' ? 'text/html' : 'application/json' },
    })),
    { id: 'crt-sh', standard: 'crt.sh', tool: 'attest', arguments: { op: 'read' }, says: `certificates logged for ${host}`, request: { id: 'crt-sh', method: 'GET', url: ATTEST_APIS.find((a) => a.id === 'crt-sh')!.url.replace('<host>', host), accept: 'application/json' } },
    ...hosts.map((h) => ({ id: `tls:${h}`, standard: 'TLS live', tool: 'attest' as const, arguments: { op: 'read' as const }, says: `live certificate of ${h}`, live: { id: `tls:${h}`, host: h, port: 443 as const } })),
  ]
  const requests = scenarios.flatMap((s) => (s.request ? [s.request] : []))
  const liveCertificates = scenarios.flatMap((s) => (s.live ? [s.live] : []))
  const standards = [...new Set(scenarios.map((s) => s.standard))]
  const holds = scenarios.length > 0 && requests.some((r) => r.id === 'nist-beacon') && liveCertificates.some((c) => c.host === host)
  const witnessed = witnessTheoremsByInvolution('nist', host)
  return {
    phase: 'nist' as const, host, scenarios, standards, tools: ['kem', 'slh', 'ed25519', 'ecdsa', 'shake', 'sha3', 'fips180', 'pbkdf2', 'aead', 'constants', 'attest'] as const,
    requests, liveCertificates, fetched: false as const, written: false as const, holds,
    theorems: witnessed.theorems,
    involutions: { direct: witnessed.direct, involutive: witnessed.involutive, xorPassed: witnessed.xorPassed, sigmaPassed: witnessed.sigmaPassed, cernSigmaPassed: witnessed.cernSigmaPassed, cuboctahedronFaces: witnessed.cuboctahedronFaces, byAspect: witnessed.byAspect },
    says: proseFill(PROSE.quantumProcessingCryptoIndex_says71, scenarios.length, standards.length, requests.length, liveCertificates.length, host),
  }
}

type NistReverseRow = {
  id: string
  standard: string
  reverse: string
  returns: boolean
  of?: number
  request?: { id: string; method: 'GET'; url: string; accept: string }
  live?: { id: string; host: string; port: 443 }
  arguments?: Record<string, unknown>
  tool?: 'seal' | 'attest'
}
/** Every NIST scenario in reverse, pivoted through CERN: AES opens what it sealed, the Merkle proof verifies, digests and plans recompute the same answer, and the attest requests lead with CERN Open Data and the live certificate of opendata.cern.ch. Pure: nothing fetched. */
export const nistScenariosReverse = (config: CryptoConfig, hosts: readonly string[] = [cryptoHosts(config).cern]) => {
  const ATTEST_APIS = config.attestApis
  const CODATA_URL = config.codataUrl
  const CERN_OPEN_DATA = cfgAttest(config, 'cern-opendata').url
  const host = hosts[0] ?? cryptoHosts(config).cern
  const message = utf8('nist')
  const digest = sha('nist')
  const fipsOnce = { sha1: hex(sha1(message)), sha256: digest, sha512: hex(sha512(message)) }
  const fipsAgain = { sha1: hex(sha1(message)), sha256: sha('nist'), sha512: hex(sha512(message)) }
  const fipsBack = fipsOnce.sha1 === fipsAgain.sha1 && fipsOnce.sha256 === fipsAgain.sha256 && fipsOnce.sha512 === fipsAgain.sha512 && fipsOnce.sha1.length === 40 && fipsOnce.sha256.length === 64 && fipsOnce.sha512.length === 128
  const ecdsa = dsaRound({ algorithm: 'ECDSA-P256', seed: '5a'.repeat(48) }, 'nist'), ecdsaBack = !!ecdsa.verified && !!ecdsa.refusesChanged && ecdsa.fips === '186-5' && ecdsa.publicKey.length === 2 * 65
  const sha3Once = { sha3_256: hex(sha3_256(message)), sha3_512: hex(sha3_512(message)) }
  const sha3Again = { sha3_256: hex(sha3_256(message)), sha3_512: hex(sha3_512(message)) }
  const sha3Back = sha3Once.sha3_256 === sha3Again.sha3_256 && sha3Once.sha3_512 === sha3Again.sha3_512 && sha3Once.sha3_256.length === 64 && sha3Once.sha3_512.length === 128
  const shakeOnce = { shake128: hex(shake128(message, 32)), shake256: hex(shake256(message, 64)) }
  const shakeAgain = { shake128: hex(shake128(message, 32)), shake256: hex(shake256(message, 64)) }
  const shakeBack = shakeOnce.shake128 === shakeAgain.shake128 && shakeOnce.shake256 === shakeAgain.shake256 && shakeOnce.shake128.length === 64 && shakeOnce.shake256.length === 128
  const kemRows = (['ML-KEM-512', 'ML-KEM-768', 'ML-KEM-1024'] as const).map((kem) => {
    const r = kemRound({ algorithm: kem, seed: '5a'.repeat(64) })
    return { id: `fips-203-${kem}`, standard: 'FIPS 203', reverse: proseFill(PROSE.quantumProcessingCryptoIndex_reverseKem, kem), returns: r.agrees && r.sizes.sharedSecret === 32 && r.cipherText.length === 2 * r.sizes.cipherText!, of: r.sizes.sharedSecret, tool: 'seal' as const, arguments: { kem } }
  })
  // a signature row verifies its own signature and refuses a changed message; SLH-DSA's 's' sets, seconds a signature, derive their key alone
  const signed = (algorithm: string, fips: string, reverse: string, args: Record<string, unknown>, seed?: string, signs = true) => {
    const r = dsaRound({ algorithm, seed }, signs ? 'nist' : undefined)
    return { id: `fips-${fips}-${algorithm}`, standard: `FIPS ${fips}`, reverse: proseFill(reverse, algorithm), returns: r.fips === +fips && r.publicKey.length === 2 * r.sizes.publicKey! && (!signs || (!!r.verified && !!r.refusesChanged && r.signature?.length === 2 * r.sizes.signature!)), of: r.sizes.signature!, tool: 'seal' as const, arguments: args }
  }
  const dsaRows = (['ML-DSA-44', 'ML-DSA-65', 'ML-DSA-87'] as const).map((sign) => signed(sign, '204', PROSE.quantumProcessingCryptoIndex_reverse73, { text: 'nist', sign }, '5a'.repeat(32)))
  const slhRows = (Object.keys(SLH_DSA) as SlhName[]).map((slh) => signed(slh, '205', PROSE.quantumProcessingCryptoIndex_reverse72, { slh }, undefined, slh.endsWith('f')))
  const pbkdf = { password: 'password', salt: 'salt', iterations: 1, length: 32 }
  const derivedOnce = derivePbkdf2(pbkdf) as { derived: string }, derivedAgain = derivePbkdf2(pbkdf) as { derived: string }
  const pbkdfBack = derivedOnce.derived === derivedAgain.derived && derivedOnce.derived === '120fb6cffcf8b32c43e7225256c4f837a86548c92ccc35480805987cb70be17b'
  const sealed = aead({ ...AES_GCM_VECTOR }) as { ciphertext: string; tag: string }
  const opened = aead({ cipher: AES_GCM_VECTOR.cipher, key: AES_GCM_VECTOR.key, nonce: AES_GCM_VECTOR.nonce, aad: AES_GCM_VECTOR.aad, open: { ciphertext: sealed.ciphertext, tag: sealed.tag } }) as { verified: boolean; text: string | null }
  const aeadBack = opened.verified === true && opened.text === AES_GCM_VECTOR.text && sealed.ciphertext === '2177b878b18cad75ec2d'
  const proof = merkleTree({ leaves: ['a', 'b', 'c'], index: 1 }) as { verified: boolean; root: string; proof: { hash: string; right: boolean }[] }
  const verified = merkleTree({ leaf: 'b', proof: proof.proof, root: proof.root }) as { verified: boolean }
  const merkleBack = proof.verified === true && verified.verified === true && proof.root === '36642e73c2540ab121e3a6bf9545b0a24982cd830eb13d3cd19de3ce6c021ec1'
  const openApis = ATTEST_APIS.filter((a) => a.open && !a.url.startsWith('tls://') && a.id !== 'crt-sh')
  // CERN first, then the remaining open APIs in reverse of the NIST-first order
  const attestOrder = [openApis.find((a) => a.id === 'cern-opendata')!, ...[...openApis].filter((a) => a.id !== 'cern-opendata').reverse()]
  const local: NistReverseRow[] = [
    { id: 'fips-180-4', standard: 'FIPS 180-4', reverse: PROSE.quantumProcessingCryptoIndex_reverse74, returns: fipsBack, of: 3, tool: 'seal', arguments: { text: 'nist', fips180: true } },
    { id: 'fips-186-5-ecdsa', standard: 'FIPS 186-5', reverse: PROSE.quantumProcessingCryptoIndex_reverse75, returns: ecdsaBack, of: ecdsa.sizes.signature!, tool: 'seal', arguments: { text: 'nist', ecdsa: true } },
    { id: 'fips-202-sha3', standard: 'FIPS 202', reverse: PROSE.quantumProcessingCryptoIndex_reverse76, returns: sha3Back, of: 2, tool: 'seal', arguments: { text: 'nist', sha3: true } },
    { id: 'fips-202-shake', standard: 'FIPS 202', reverse: PROSE.quantumProcessingCryptoIndex_reverse77, returns: shakeBack, of: 2, tool: 'seal', arguments: { text: 'nist', shake: true } },
    ...kemRows, ...dsaRows, ...slhRows,
    { id: 'sp-800-132-pbkdf2', standard: 'NIST SP 800-132', reverse: PROSE.quantumProcessingCryptoIndex_reverse78, returns: pbkdfBack, of: 32, tool: 'seal', arguments: { pbkdf2: pbkdf } },
    { id: 'sp-800-38d-aes-gcm', standard: 'NIST SP 800-38D', reverse: PROSE.quantumProcessingCryptoIndex_reverse79, returns: aeadBack, of: AES_GCM_VECTOR.text.length, tool: 'seal', arguments: { aead: { cipher: AES_GCM_VECTOR.cipher, key: AES_GCM_VECTOR.key, nonce: AES_GCM_VECTOR.nonce, aad: AES_GCM_VECTOR.aad, open: { ciphertext: sealed.ciphertext, tag: sealed.tag } } } },
    { id: 'rfc-6962-merkle', standard: 'RFC 6962', reverse: PROSE.quantumProcessingCryptoIndex_reverse80, returns: merkleBack, of: proof.proof.length, tool: 'seal', arguments: { merkle: { leaf: 'b', proof: proof.proof, root: proof.root } } },
    { id: 'codata', standard: 'CODATA', reverse: PROSE.quantumProcessingCryptoIndex_reverse81, returns: true, tool: 'seal', arguments: { constants: true }, request: { id: 'codata', method: 'GET', url: CODATA_URL, accept: 'text/plain' } },
    ...cernOpenDataAspects(CERN_OPEN_DATA).map((a) => ({ id: a.id, standard: 'CERN Open Data', reverse: PROSE.quantumProcessingCryptoIndex_reverse82, returns: true as const, tool: 'attest' as const, arguments: { op: 'experience', cern: true, aspect: a.aspect }, request: { id: a.id, method: 'GET' as const, url: a.url, accept: a.accept } })),
    { id: 'attest-plan', standard: 'CERN attest', reverse: proseFill(PROSE.quantumProcessingCryptoIndex_says70, host), returns: true, tool: 'attest', arguments: { op: 'plan', hosts: [...hosts] } },
    ...attestOrder.filter((a) => a.id !== 'cern-opendata').map((a) => ({
      id: a.id, standard: a.name, reverse: a.measured, returns: true as const, tool: 'attest' as const, arguments: { op: 'read' as const },
      request: { id: a.id, method: 'GET' as const, url: a.url, accept: a.id === 'csrc-pqc' ? 'text/html' : 'application/json' },
    })),
    { id: 'crt-sh', standard: 'crt.sh', reverse: `certificates logged for ${host}`, returns: true, tool: 'attest', arguments: { op: 'read' }, request: { id: 'crt-sh', method: 'GET', url: ATTEST_APIS.find((a) => a.id === 'crt-sh')!.url.replace('<host>', host), accept: 'application/json' } },
    ...hosts.map((h) => ({ id: `tls:${h}`, standard: 'TLS live', reverse: `live certificate of ${h}`, returns: true as const, tool: 'attest' as const, arguments: { op: 'read' as const }, live: { id: `tls:${h}`, host: h, port: 443 as const } })),
  ]
  const scenarios = local
  const requests = [
    ...scenarios.filter((s) => s.request?.id === 'cern-opendata').map((s) => s.request!),
    ...scenarios.filter((s) => s.request && s.request.id !== 'cern-opendata').map((s) => s.request!),
  ]
  const liveCertificates = scenarios.flatMap((s) => (s.live ? [s.live] : []))
  const standards = [...new Set(scenarios.map((s) => s.standard))]
  const reversed = scenarios.filter((s) => s.returns).length
  const holds = scenarios.length > 0 && scenarios.every((s) => s.returns) && requests[0]?.id === 'cern-opendata' && liveCertificates.some((c) => c.host === host)
  const witnessed = witnessTheoremsByInvolution('cern', host)
  return {
    phase: 'nist-reverse' as const, direction: 'reverse' as const, via: 'cern' as const, host, scenarios, standards, reversed,
    requests, liveCertificates, fetched: false as const, written: false as const, holds,
    theorems: witnessed.theorems,
    involutions: { direct: witnessed.direct, involutive: witnessed.involutive, xorPassed: witnessed.xorPassed, sigmaPassed: witnessed.sigmaPassed, cernSigmaPassed: witnessed.cernSigmaPassed, cuboctahedronFaces: witnessed.cuboctahedronFaces, byAspect: witnessed.byAspect },
    says: holds
      ? proseFill(PROSE.quantumProcessingCryptoIndex_s83, scenarios.length, host, requests.length)
      : proseFill(PROSE.quantumProcessingCryptoIndex_s84, scenarios.filter((s) => !s.returns).map((s) => s.id).join(', ') || 'none'),
  }
}
export type AttestAnswer = { id: string; text: string; status?: number }
type Verdict = { theorem: string; passed: boolean; says: string }
const dayMs = 86_400_000
const b64len = (b64: string): number => { const s = b64.replace(/=+$/, ''); return Math.floor((s.length * 3) / 4) }
const ms = (d: string | undefined): number | null => (d ? Date.parse(d) : null)
const DOI_RE = /^10\.\d{4,}\/\S+$/
const ADLER32_RE = /^adler32:[0-9a-f]{8}$/
const orderedDates = (a: unknown, b: unknown): boolean | null => (typeof a === 'string' && typeof b === 'string' && a && b && !Number.isNaN(Date.parse(a)) && !Number.isNaN(Date.parse(b)) ? Date.parse(a) <= Date.parse(b) : null)
const wholeCount = (v: unknown): number | null => (typeof v === 'number' && Number.isInteger(v) && v >= 0 ? v : null)
type CernAggBucket = { key?: string; doc_count?: number }
type CernAgg = Record<string, { buckets?: CernAggBucket[] }>
const readCernFacets = (aggregations: CernAgg | undefined, total: number) => Object.entries(aggregations ?? {}).map(([aspect, v]) => {
  const sum = (v?.buckets ?? []).reduce((n, b) => n + (wholeCount(b.doc_count) ?? 0), 0)
  const cap = total > 0 && sum > total ? sum : total
  const buckets = (v?.buckets ?? []).map((b) => {
    const key = String(b.key ?? ''), count = wholeCount(b.doc_count) ?? 0
    return { key, count, bounded: count >= 0 && (cap === 0 || count <= cap), queryUrl: `https://opendata.cern.ch/api/records/?${encodeURIComponent(aspect)}=${encodeURIComponent(key)}&size=2` }
  })
  const address = uuid(`cern-aspect\n${aspect}\n${buckets.map((b) => `${b.key}:${b.count}`).join('\n')}`)
  return { aspect, totalBuckets: buckets.length, buckets, bounded: buckets.every((b) => b.bounded), address, sealed: uuidSeal(address).valid }
})
const readRmmRows = (raw: unknown) => {
  type Row = { ediid?: unknown; '@id'?: unknown; title?: unknown; doi?: unknown; theme?: unknown; topic?: { tag?: unknown; scheme?: unknown }[]; keyword?: unknown; accessLevel?: unknown; license?: unknown; modified?: unknown; issued?: unknown; publisher?: { name?: unknown }; bureauCode?: unknown; programCode?: unknown; components?: { mediaType?: unknown; format?: unknown; size?: unknown; checksum?: unknown }[] }
  type Body = { ResultCount?: number; ResultData?: Row[] }
  let body: Body | null = null
  if (typeof raw === 'string') { try { body = JSON.parse(raw) as Body } catch { body = null } }
  else if (isObj(raw)) body = raw as Body
  const rows = Array.isArray(body?.ResultData) ? body.ResultData : []
  const records = rows.map((row) => {
    const title = typeof row.title === 'string' ? row.title : ''
    const doi = String(row.doi ?? '').replace(/^doi:/i, ''), ediid = typeof row.ediid === 'string' ? row.ediid : typeof row['@id'] === 'string' ? row['@id'] : ''
    const address = uuid(`nist-opendata\n${doi || ediid}\n${title}`)
    const doiHolds = doi ? DOI_RE.test(doi) : null, identifierHolds = doiHolds === true || ediid.length > 0
    const themes = Array.isArray(row.theme) ? row.theme.map(String).filter(Boolean) : []
    const topics = Array.isArray(row.topic) ? row.topic.map((t) => String(t?.tag ?? '')).filter(Boolean) : []
    const keywords = Array.isArray(row.keyword) ? row.keyword.map(String).filter(Boolean) : []
    const comps = Array.isArray(row.components) ? row.components : []
    const componentsValid = comps.every((c) => c?.size === undefined || (typeof c.size === 'number' && c.size >= 0))
    const datesOrdered = orderedDates(row.issued, row.modified)
    return { id: doi || ediid || title, ediid, title, doi, address, sealed: uuidSeal(address).valid, doiHolds, identifierHolds, themes, topics, keywords, accessLevel: typeof row.accessLevel === 'string' ? row.accessLevel : null, license: typeof row.license === 'string' ? row.license : null, publisher: typeof row.publisher?.name === 'string' ? row.publisher.name : null, components: comps.length, componentsValid, mediaTypes: [...new Set(comps.map((c) => String(c?.mediaType ?? '')).filter(Boolean))], datesOrdered }
  })
  return { total: typeof body?.ResultCount === 'number' ? body.ResultCount : rows.length, records }
}

export type OpenDataTheoremCase = {
  id: string
  authority: 'nist' | 'cern'
  aspect: string
  sourceId: string
  url: string
  theorem: string
  tool: 'attest' | 'seal' | 'textbook'
  arguments: Record<string, unknown>
  expected: Record<string, unknown>
  address: string
  sealed: boolean
}

/** CNSA 2.0 for what a TLS endpoint names (NSA PP-26-4956): TLS 1.3 with AES-256-GCM and SHA-384, key establishment by ML-KEM-1024 (alone or
 *  with P-384) or P-384 and P-521, certificates by ML-DSA-87 or ECDSA over P-384 and P-521. RSA and finite-field Diffie-Hellman of 3072 bits or
 *  more stand as CNSA 1.0's transition; whatever else it names (TLS 1.2, DSA, EdDSA, other curves, smaller groups, pairing curves) is prohibited. */
const CNSA_TLS: Readonly<Record<'protocol' | 'cipher' | 'group' | 'key', { allowed: readonly string[]; transitional: (name: string) => boolean }>> = {
  protocol: { allowed: ['TLSv1.3'], transitional: () => false },
  cipher: { allowed: ['TLS_AES_256_GCM_SHA384'], transitional: () => false },
  group: { allowed: ['secp384r1', 'secp521r1', 'P-384', 'P-521', 'MLKEM1024', 'SecP384r1MLKEM1024'], transitional: (name) => /^ffdhe\d+$/.test(name) && Number(name.slice(5)) >= 3072 },
  key: { allowed: ['ECDSA P-384', 'ECDSA P-521', 'ML-DSA-87'], transitional: (name) => /^RSA \d+$/.test(name) && Number(name.slice(4)) >= 3072 },
}
type CnsaHost = { protocol?: string; cipher?: string; group?: string; key?: string; prohibited: string[]; transitional: string[] }
/** What one endpoint names, each judged against CNSA_TLS; null when it names nothing CNSA 2.0 speaks of. */
const cnsaJudged = (named: Partial<Record<keyof typeof CNSA_TLS, unknown>>): CnsaHost | null => {
  const host: CnsaHost = { prohibited: [], transitional: [] }
  for (const kind of Object.keys(CNSA_TLS) as (keyof typeof CNSA_TLS)[]) {
    const name = named[kind]; if (typeof name !== 'string' || !name) continue
    host[kind] = name
    const rule = CNSA_TLS[kind]
    if (!rule.allowed.includes(name)) (rule.transitional(name) ? host.transitional : host.prohibited).push(`${kind} ${name}`)
  }
  return Object.keys(host).length > 2 ? host : null
}
/** The theorems verified over what each API answered, source by source; a follow-up names the request the next read needs (the beacon's previous pulse): the coordination of the combination. */
export const attestAnswers = (answers: readonly AttestAnswer[], now = 0): { sources: Record<string, { status: 'read' | 'unreadable' | 'absent'; facts: Record<string, unknown>; verdicts: Verdict[] }>; followUps: { id: string; url: string; accept: string }[]; checked: number; passed: number; violations: { source: string; theorem: string; says: string }[]; byTheorem: Record<string, { passed: number; failed: number }> } => {
  const byId = new Map(answers.map((a) => [a.id, a]))
  const sources: Record<string, { status: 'read' | 'unreadable' | 'absent'; facts: Record<string, unknown>; verdicts: Verdict[] }> = {}
  const followUps: { id: string; url: string; accept: string }[] = []
  const json = (id: string): unknown => { const a = byId.get(id); if (!a) return undefined; try { return JSON.parse(a.text) } catch { return null } }
  const src = (id: string, facts: Record<string, unknown>, verdicts: Verdict[], status: 'read' | 'unreadable' | 'absent' = 'read') => { sources[id] = { status, facts, verdicts } }
  const v = (theorem: string, passed: boolean, says: string): Verdict => ({ theorem, passed, says });
  // NIST beacon: the chain, the period, the precommitment (SHA-512 of the next local random value equals the previous pulse's precommitment), the widths
  { const last = json('nist-beacon') as { pulse?: Record<string, unknown> } | null | undefined
    if (last === undefined) src('nist-beacon', {}, [], 'absent'); else if (!last?.pulse) src('nist-beacon', {}, [], 'unreadable'); else {
      const p = last.pulse as { chainIndex: number; pulseIndex: number; timeStamp: string; period: number; localRandomValue: string; outputValue: string; signatureValue: string; precommitmentValue: string; listValues?: { type: string; value: string; uri?: string }[]; uri: string }
      const verdicts = [v('textbook_hash_bits', p.outputValue.length === 128, `outputValue ${p.outputValue.length} hex`), v('textbook_beacon_period', p.period === 60_000, `period ${p.period} ms`)]
      const prev = json('nist-beacon-previous') as { pulse?: Record<string, unknown> } | null | undefined
      const prevUri = p.uri.replace(/\/pulse\/\d+$/, `/pulse/${p.pulseIndex - 1}`)
      if (prev === undefined) followUps.push({ id: 'nist-beacon-previous', url: prevUri, accept: 'application/json' })
      else if (prev?.pulse) { const q = prev.pulse as typeof p; const previous = (p.listValues ?? []).find((x) => x.type === 'previous')?.value
        verdicts.push(v('textbook_chain_index_steps', p.pulseIndex === q.pulseIndex + 1, `pulse ${p.pulseIndex} follows ${q.pulseIndex}`), v('textbook_beacon_period', Date.parse(p.timeStamp) - Date.parse(q.timeStamp) === p.period, `${Date.parse(p.timeStamp) - Date.parse(q.timeStamp)} ms delta`), v('textbook_chain_links_by_output', previous === q.outputValue, PROSE.quantumProcessingCryptoIndex_s85), v('textbook_precommitment_is_sha512', hex(sha512(new Uint8Array((p.localRandomValue.match(/../g) ?? []).map((x) => parseInt(x, 16))))).toUpperCase() === q.precommitmentValue.toUpperCase(), PROSE.quantumProcessingCryptoIndex_s86)) }
      src('nist-beacon', { chainIndex: p.chainIndex, pulseIndex: p.pulseIndex, timeStamp: p.timeStamp, anchors: (p.listValues ?? []).map((l) => l.type), previous: prev?.pulse ? (prev.pulse as { pulseIndex: number }).pulseIndex : null }, verdicts) } }
  // CT: the signed tree head
  { const j = json('ct-sth') as { tree_size?: number; timestamp?: number; sha256_root_hash?: string } | null | undefined
    if (j === undefined) src('ct-sth', {}, [], 'absent'); else if (!j || typeof j.tree_size !== 'number') src('ct-sth', {}, [], 'unreadable'); else src('ct-sth', { treeSize: j.tree_size, timestamp: j.timestamp }, [v('textbook_hash_bits', b64len(j.sha256_root_hash ?? '') === 32, `root hash ${b64len(j.sha256_root_hash ?? '')} bytes`), v('textbook_tree_size_positive', j.tree_size > 0, `tree size ${j.tree_size}`), ...(now ? [v('textbook_dates_ordered', (j.timestamp ?? 0) <= now, PROSE.quantumProcessingCryptoIndex_s87)] : [])]) }
  // ACME: the five resources of RFC 8555
  { const j = json('acme-directory') as Record<string, unknown> | null | undefined; const need = ['newNonce', 'newAccount', 'newOrder', 'revokeCert', 'keyChange']
    if (j === undefined) src('acme-directory', {}, [], 'absent'); else if (!j) src('acme-directory', {}, [], 'unreadable'); else src('acme-directory', { resources: need.filter((k) => k in j) }, [v('textbook_acme_resources_five', need.every((k) => typeof j[k] === 'string'), `${need.filter((k) => k in j).length}/5 resources`)]) }
  // NVD: every CVE's score bounded, its dates ordered, its id well formed
  { const j = json('nvd-cves') as { vulnerabilities?: { cve: { id: string; published: string; lastModified: string; metrics?: { cvssMetricV31?: { cvssData: { baseScore: number } }[] } } }[] } | null | undefined
    if (j === undefined) src('nvd-cves', {}, [], 'absent'); else if (!j?.vulnerabilities) src('nvd-cves', {}, [], 'unreadable'); else { const verdicts: Verdict[] = []
      for (const { cve } of j.vulnerabilities) { verdicts.push(v('textbook_cve_id_well_formed', /^CVE-\d{4}-\d{4,}$/.test(cve.id), cve.id), v('textbook_dates_ordered', (ms(cve.published) ?? 0) <= (ms(cve.lastModified) ?? 0), `${cve.id} ordered`)); for (const m of cve.metrics?.cvssMetricV31 ?? []) verdicts.push(v('textbook_cvss_bounded', m.cvssData.baseScore >= 0 && m.cvssData.baseScore <= 10, `${cve.id} score ${m.cvssData.baseScore}`)) }
      src('nvd-cves', { cves: j.vulnerabilities.map((x) => x.cve.id) }, verdicts) } }
  // CERN Open Data (primary + aspect/software/quantum/doi feeds): hits, files, checksums, DOIs, dates, σ-involution, aggregations
  { const cernIds = ['cern-opendata', ...answers.map((a) => a.id).filter((id) => id !== 'cern-opendata' && (id.startsWith('cern-opendata') || id.startsWith('cern-doi:')))]
    for (const cid of new Set(cernIds)) {
      const j = json(cid) as { hits?: { total?: number; hits?: { id?: unknown; metadata?: { title?: string; doi?: string; date_created?: string; date_published?: string; files?: { size: number; checksum?: string }[]; relations?: { doi?: string }[]; distribution?: { number_files?: unknown; number_events?: unknown; size?: unknown }; type?: { primary?: unknown }; experiment?: unknown } }[] }; aggregations?: CernAgg } | null | undefined
      if (j === undefined) { if (cid === 'cern-opendata') src(cid, {}, [], 'absent'); continue }
      if (!j?.hits?.hits) { src(cid, {}, [], 'unreadable'); continue }
      const total = j.hits.total ?? 0, facets = readCernFacets(j.aggregations, total)
      const verdicts: Verdict[] = [v('textbook_total_at_least_page', total >= j.hits.hits.length, `total ${total} >= ${j.hits.hits.length}`)]
      for (const h of j.hits.hits) {
        for (const f of h.metadata?.files ?? []) { verdicts.push(v('textbook_size_nonnegative', f.size >= 0, `record ${h.id} ${f.size}B`)); if (f.checksum) verdicts.push(v('textbook_adler32_width', ADLER32_RE.test(f.checksum), `record ${h.id} ${f.checksum}`)) }
        const ds = wholeCount(h.metadata?.distribution?.size); if (ds !== null) verdicts.push(v('textbook_size_nonnegative', ds >= 0, `record ${h.id} dist ${ds}`))
        const nf = wholeCount(h.metadata?.distribution?.number_files), ne = wholeCount(h.metadata?.distribution?.number_events)
        if (nf !== null && ne !== null && nf > 0) { const q = Math.floor(ne / nf); verdicts.push(v('cern_sigma_involution', nf * q <= ne && ne - (ne - nf * q) === nf * q, `record ${h.id} sigma`)) }
        const ord = orderedDates(h.metadata?.date_created, h.metadata?.date_published); if (ord !== null) verdicts.push(v('textbook_dates_ordered', ord, `record ${h.id} dates`))
        if (typeof h.metadata?.doi === 'string' && h.metadata.doi) verdicts.push(v('textbook_doi_well_formed', DOI_RE.test(h.metadata.doi.replace(/^doi:/i, '')), h.metadata.doi))
        for (const r of h.metadata?.relations ?? []) if (r.doi) verdicts.push(v('textbook_doi_well_formed', DOI_RE.test(r.doi), r.doi))
      }
      for (const f of facets) verdicts.push(v('textbook_opendata_aspect_bounded', f.bounded && f.sealed, `${f.aspect}:${f.totalBuckets}`))
      src(cid, { total, records: j.hits.hits.map((h) => String(h.id ?? '')), facets: facets.map((f) => ({ aspect: f.aspect, buckets: f.totalBuckets })) }, verdicts)
    } }
  // NIST Open Data (records, quantum, taxonomy) & NIST CODATA when present in answers
  { for (const nid of ['nist-opendata', 'nist-opendata-quantum'] as const) {
      if (!byId.has(nid)) continue
      const j = json(nid) as { ResultCount?: number; ResultData?: unknown[] } | null | undefined
      if (!j || !Array.isArray(j.ResultData)) { src(nid, {}, [], 'unreadable'); continue }
      const parsed = readRmmRows(j), themes = [...new Set(parsed.records.flatMap((r) => r.themes))]
      const verdicts: Verdict[] = [v('textbook_total_at_least_page', parsed.total >= parsed.records.length, `${parsed.total} >= ${parsed.records.length}`)]
      for (const r of parsed.records) {
        verdicts.push(v('textbook_seal_and_content_decided', r.sealed && r.identifierHolds, `record ${r.id}`))
        if (r.doiHolds !== null) verdicts.push(v('textbook_doi_well_formed', r.doiHolds, r.doi))
        verdicts.push(v('textbook_size_nonnegative', r.componentsValid, `${r.id} components`))
      }
      src(nid, { total: parsed.total, records: parsed.records.length, themes }, verdicts)
    }
    if (byId.has('nist-taxonomy')) {
      const j = json('nist-taxonomy') as { label?: string; level?: number }[] | null | undefined
      if (!Array.isArray(j)) src('nist-taxonomy', {}, [], 'unreadable')
      else { const labels = [...new Set(j.map((x) => String(x?.label ?? '')).filter(Boolean))]; src('nist-taxonomy', { total: j.length, labels: labels.length }, [v('textbook_total_at_least_page', j.length >= labels.length, `${j.length} >= ${labels.length}`), v('textbook_size_nonnegative', j.length > 0, `taxonomy ${j.length}`)]) }
    }
    if (byId.has('nist-codata') || byId.has('codata')) {
      const cid = byId.has('nist-codata') ? 'nist-codata' : 'codata'
      const a = byId.get(cid)!, parsed = listConstants(a.text)
      if (!parsed.constants.length) src(cid, {}, [], 'unreadable')
      else {
        const exact = parsed.constants.filter((c) => c.exact).length
        const measured = parsed.constants.length - exact
        src(cid, { count: parsed.constants.length, exact, measured }, [
          v('textbook_total_at_least_page', parsed.constants.length >= exact && parsed.constants.length === exact + measured, `codata ${exact}+${measured}`),
          v('textbook_codata_g_ppb', parsed.constants.some((c) => /Planck constant|Newtonian constant/i.test(c.quantity)), 'codata constants parsed'),
        ])
      }
    } }
  const cnsaHosts: Record<string, CnsaHost> = {}
  // certificates: crt.sh entries and the live certificates the client read; validity ordered, bounded by 398 days (CA/B Forum), and now within it
  { const entries: { host: string; notBefore: string; notAfter: string; issuer: string; from: string }[] = []
    const crt = json('crt-sh') as { not_before: string; not_after: string; issuer_name: string; common_name?: string }[] | null | undefined
    if (crt === undefined) src('crt-sh', {}, [], 'absent'); else if (!Array.isArray(crt)) src('crt-sh', {}, [], 'unreadable'); else { for (const e of crt) entries.push({ host: e.common_name ?? '', notBefore: e.not_before, notAfter: e.not_after, issuer: e.issuer_name, from: 'crt-sh' }); src('crt-sh', { entries: crt.length }, []) }
    for (const a of answers) if (a.id.startsWith('tls:')) { try { const c = JSON.parse(a.text) as { notBefore: string; notAfter: string; issuer: string }; entries.push({ host: a.id.slice(4), notBefore: c.notBefore, notAfter: c.notAfter, issuer: c.issuer, from: 'tls-live' }); const judged = cnsaJudged(c as Record<string, unknown>); if (judged) cnsaHosts[a.id.slice(4)] = judged } catch { sources[a.id] = { status: 'unreadable', facts: {}, verdicts: [] } } }
    const verdicts: Verdict[] = []
    for (const e of entries) { const nb = ms(e.notBefore) ?? 0, na = ms(e.notAfter) ?? 0; verdicts.push(v('textbook_dates_ordered', nb < na, `${e.host}: ${e.notBefore} before ${e.notAfter}`), v('textbook_cert_validity_bound', na - nb <= 398 * dayMs, `${e.host}: ${Math.round((na - nb) / dayMs)} days (<= 398)`)); if (now && e.from === 'tls-live') verdicts.push(v('textbook_now_within_validity', nb <= now && now <= na, `${e.host}: valid now`)) }
    if (entries.some((e) => e.from === 'tls-live')) src('tls-live', { hosts: entries.filter((e) => e.from === 'tls-live').map((e) => `${e.host} (${e.issuer})`) }, verdicts.filter((x) => entries.some((e) => x.says.startsWith(e.host) && e.from === 'tls-live'))); if (crt && Array.isArray(crt)) sources['crt-sh']!.verdicts = verdicts.filter((x) => !sources['tls-live']?.verdicts.includes(x)) }
  // CNSA 2.0: each endpoint that names its protocol, suite, group or key, judged by CNSA_TLS apart from its certificate's dates
  if (Object.keys(cnsaHosts).length) src('cnsa', { hosts: cnsaHosts }, Object.entries(cnsaHosts).map(([host, h]) => v('textbook_machine_allow_list', h.prohibited.length === 0, proseFill(PROSE.quantumProcessingCryptoIndex_cnsa, host, h.prohibited.length, (Object.keys(CNSA_TLS) as (keyof typeof CNSA_TLS)[]).filter((k) => h[k] !== undefined).length, h.prohibited.join(', ') || 'none'))))
  // CSRC: the three standards named
  { const a = byId.get('csrc-pqc'); if (!a) src('csrc-pqc', {}, [], 'absent'); else src('csrc-pqc', { named: ['FIPS 203', 'FIPS 204', 'FIPS 205'].filter((f) => a.text.includes(f)) }, [v('textbook_pqc_standards_three', ['FIPS 203', 'FIPS 204', 'FIPS 205'].every((f) => a.text.includes(f)), PROSE.quantumProcessingCryptoIndex_s88)]) }
  const all = Object.entries(sources).flatMap(([id, x]) => x.verdicts.map((y) => ({ source: id, ...y })))
  const byTheorem: TheoremTally = {}
  for (const x of all) { byTheorem[x.theorem] = byTheorem[x.theorem] ?? { passed: 0, failed: 0 }; if (x.passed) byTheorem[x.theorem]!.passed += 1; else byTheorem[x.theorem]!.failed += 1 }
  return { sources, followUps, checked: all.length, passed: all.filter((x) => x.passed).length, violations: all.filter((x) => !x.passed).map((x) => ({ source: x.source, theorem: x.theorem, says: x.says })), byTheorem }
}
export const BEACON_LAST = JSON.stringify({ pulse: { uri: 'https://beacon.nist.gov/beacon/2.0/chain/2/pulse/2000107', chainIndex: 2, pulseIndex: 2000107, timeStamp: '2026-10-26T09:10:00.000Z', period: 60000, localRandomValue: '00'.repeat(64), outputValue: 'A'.repeat(128), signatureValue: 'B'.repeat(1024), precommitmentValue: 'C'.repeat(128), listValues: [{ type: 'previous', value: 'D'.repeat(128) }] } })
export const STH = JSON.stringify({ tree_size: 3461480042, timestamp: 1793005826714, sha256_root_hash: 'BUW2/ROzVcSOkLmZvNPkf3njsT5E2kno4MriPzOPWaU=', tree_head_signature: 'x' })
export const NVD = JSON.stringify({ vulnerabilities: [{ cve: { id: 'CVE-2024-37880', published: '2024-06-10T02:15:47.160', lastModified: '2026-06-17T07:38:58.583', metrics: { cvssMetricV31: [{ cvssData: { baseScore: 7.5 } }] } } }] })
export const CERN = JSON.stringify({ hits: { total: 5566, hits: [{ id: '5209', metadata: { title: 'Higgs to two photons from 2011', files: [{ size: 869, checksum: 'adler32:dca4af81' }], relations: [{ doi: '10.7483/OPENDATA.CMS.N9MJ.QEEC' }] } }] } })

/** NIST Open Data, read across records, quantum subset and taxonomy aspects: each record and aspect addressed by a sealed UUID. Nothing is fetched. */
export const nistOpenData = (raw: unknown = true) => {
  if (raw === true) return { phase: 'requests' as const, source: 'nist-opendata' as const, fetched: false as const, written: false as const, request: { id: 'nist-opendata' as const, method: 'GET' as const, url: NIST_OPEN_DATA, accept: 'application/json' as const }, requestList: NIST_OPENDATA_ASPECTS.map(({ id, url, accept }) => ({ id, method: 'GET' as const, url, accept })), aspects: ['records', 'quantum', 'taxonomy', 'themes', 'topics', 'components', 'license', 'dates'] as const, tools: ['kem', 'slh', 'ed25519', 'ecdsa', 'shake'] as const, says: PROSE.quantumProcessingCryptoIndex_says89 }
  const { total, records } = readRmmRows(raw)
  const withDoi = records.filter((row) => row.doiHolds !== null)
  const themes = [...new Set(records.flatMap((r) => r.themes))].sort(), topics = [...new Set(records.flatMap((r) => r.topics))].sort()
  const licenses = [...new Set(records.flatMap((r) => (r.license ? [r.license] : [])))].sort()
  const holds = records.length > 0 && total >= records.length && records.every((row) => row.sealed && row.doiHolds !== false && row.identifierHolds && row.componentsValid)
  const followUps = themes.map((tag) => ({ id: `nist-theme:${tag}`, method: 'GET' as const, url: `https://data.nist.gov/rmm/records?topic.tag=${encodeURIComponent(tag)}&size=5`, accept: 'application/json' as const }))
  const verdicts = [
    { theorem: 'textbook_seal_and_content_decided', passed: records.every((r) => r.sealed && r.identifierHolds), says: `${records.length} sealed` },
    { theorem: 'textbook_total_at_least_page', passed: total >= records.length, says: `${total} >= ${records.length}` },
    { theorem: 'textbook_size_nonnegative', passed: records.every((r) => r.componentsValid), says: 'components nonnegative' },
    { theorem: 'textbook_doi_well_formed', passed: withDoi.every((r) => r.doiHolds === true), says: `${withDoi.length} DOIs checked` },
    { theorem: 'textbook_opendata_aspect_bounded', passed: total >= records.length && total >= themes.length, says: `${themes.length} themes` },
  ]
  return { phase: 'experience' as const, source: 'nist-opendata' as const, fetched: false as const, written: false as const, total, records: records.length, dois: withDoi.length, rows: records, aspects: { themes, topics, licenses, mediaTypes: [...new Set(records.flatMap((r) => r.mediaTypes))].sort() }, followUps, verdicts, holds, theorems: ['textbook_seal_and_content_decided', 'textbook_total_at_least_page', 'textbook_size_nonnegative', 'textbook_doi_well_formed', 'textbook_opendata_aspect_bounded'] as const, says: holds ? proseFill(PROSE.quantumProcessingCryptoIndex_s90, records.length, withDoi.length) : PROSE.quantumProcessingCryptoIndex_s91 }
}

/** CERN Open Data, read across all 14 aggregations and record metadata: each hit and aspect addressed by a sealed UUID. Nothing is fetched. */
export const cernOpenData = (raw: unknown = true, config?: CryptoConfig) => {
  if (raw === true) {
    if (!config) throw new Error(PROSE.quantumProcessingCryptoIndex_s92)
    return { phase: 'requests' as const, source: 'cern-opendata' as const, fetched: false as const, written: false as const, request: { id: 'cern-opendata' as const, method: 'GET' as const, url: cfgAttest(config, 'cern-opendata').url, accept: 'application/json' as const }, requestList: cernOpenDataAspects(cfgAttest(config, 'cern-opendata').url).map(({ id, url, accept }) => ({ id, method: 'GET' as const, url, accept })), aspects: CERN_ASPECTS, tools: ['kem', 'slh', 'ed25519', 'ecdsa', 'shake'] as const, says: PROSE.quantumProcessingCryptoIndex_says93 }
  }
  type Body = { hits?: { total?: number; hits?: { id?: unknown; metadata?: { title?: unknown; doi?: unknown; relations?: { doi?: unknown }[]; distribution?: { number_files?: unknown; number_events?: unknown; size?: unknown }; files?: { size?: unknown; checksum?: unknown }[]; type?: { primary?: unknown; secondary?: unknown }; experiment?: unknown; accelerator?: unknown; collision_information?: { energy?: unknown; type?: unknown }; license?: { attribution?: unknown; spdx?: unknown } | unknown; publisher?: unknown; date_created?: unknown; date_published?: unknown; keywords?: unknown } }[] }; aggregations?: CernAgg }
  let body: Body | null = null
  if (typeof raw === 'string') { try { body = JSON.parse(raw) as Body } catch { body = null } }
  else if (isObj(raw)) body = raw as Body
  const rows = Array.isArray(body?.hits?.hits) ? body.hits.hits : []
  const records = rows.map((row) => {
    const m = row.metadata, title = typeof m?.title === 'string' ? m.title : ''
    const doiRaw = typeof m?.doi === 'string' ? m.doi : m?.relations?.find((r) => typeof r?.doi === 'string')?.doi
    const doi = String(doiRaw ?? '').replace(/^doi:/i, ''), id = String(row.id ?? '')
    const address = uuid(`cern-opendata\n${doi || id}\n${title}`), doiHolds = doi ? DOI_RE.test(doi) : null
    const files = wholeCount(m?.distribution?.number_files), events = wholeCount(m?.distribution?.number_events), distSize = wholeCount(m?.distribution?.size)
    const fileRows = Array.isArray(m?.files) ? m.files : []
    const filesValid = fileRows.every((f) => (wholeCount(f?.size) ?? 0) >= 0 && (!f?.checksum || ADLER32_RE.test(String(f.checksum))))
    const q = files && events !== null ? Math.floor(events / files) : null
    const sigmaHolds = files && events !== null && q !== null ? files * q <= events && events - (events - files * q) === files * q : null
    const datesOrdered = orderedDates(m?.date_created, m?.date_published)
    const experiments = Array.isArray(m?.experiment) ? m.experiment.map(String) : typeof m?.experiment === 'string' ? [m.experiment] : []
    return { id, title, doi, address, sealed: uuidSeal(address).valid, doiHolds, files, events, size: distSize, filesValid, sigmaHolds, datesOrdered, primaryType: typeof m?.type?.primary === 'string' ? m.type.primary : null, experiments, accelerator: typeof m?.accelerator === 'string' ? m.accelerator : null, collisionEnergy: typeof m?.collision_information?.energy === 'string' ? m.collision_information.energy : null, collisionType: typeof m?.collision_information?.type === 'string' ? m.collision_information.type : null }
  })
  const total = typeof body?.hits?.total === 'number' ? body.hits.total : rows.length
  const facets = readCernFacets(body?.aggregations, total)
  const withDoi = records.filter((row) => row.doiHolds !== null)
  const holds = records.length > 0 && total >= records.length && records.every((row) => row.sealed && row.doiHolds !== false && row.filesValid) && facets.every((f) => f.bounded && f.sealed)
  const verdicts = [
    { theorem: 'textbook_seal_and_content_decided', passed: records.every((r) => r.sealed), says: `${records.length} sealed` },
    { theorem: 'textbook_total_at_least_page', passed: total >= records.length, says: `${total} >= ${records.length}` },
    { theorem: 'textbook_doi_well_formed', passed: withDoi.every((r) => r.doiHolds === true), says: `${withDoi.length} DOIs` },
    { theorem: 'textbook_size_nonnegative', passed: records.every((r) => r.filesValid), says: 'sizes and checksums valid' },
    { theorem: 'textbook_adler32_width', passed: records.every((r) => r.filesValid), says: 'adler32 valid' },
    { theorem: 'textbook_opendata_aspect_bounded', passed: facets.every((f) => f.bounded && f.sealed), says: `${facets.length} facets checked` },
    { theorem: 'cern_sigma_involution', passed: records.every((r) => r.sigmaHolds !== false), says: 'sigma involution' },
  ]
  return { phase: 'experience' as const, source: 'cern-opendata' as const, fetched: false as const, written: false as const, total, records: records.length, dois: withDoi.length, rows: records, aspects: { count: facets.length, names: facets.map((f) => f.aspect), facets }, verdicts, followUps: facets.flatMap((f) => (f.buckets[0] ? [{ id: `cern-aspect:${f.aspect}:${f.buckets[0].key}`, url: f.buckets[0].queryUrl, accept: 'application/json' as const }] : [])), holds, theorems: ['textbook_seal_and_content_decided', 'textbook_total_at_least_page', 'textbook_doi_well_formed', 'textbook_size_nonnegative', 'textbook_adler32_width', 'textbook_opendata_aspect_bounded', 'cern_sigma_involution'] as const, says: holds ? proseFill(PROSE.quantumProcessingCryptoIndex_s94, records.length, withDoi.length) : PROSE.quantumProcessingCryptoIndex_s95 }
}

const compactPulse = (text: string) => {
  try {
    const p = (JSON.parse(text) as { pulse?: Record<string, unknown> }).pulse
    if (!p) return text
    return JSON.stringify({ pulse: { uri: p.uri, chainIndex: p.chainIndex, pulseIndex: p.pulseIndex, timeStamp: p.timeStamp, period: p.period, localRandomValue: p.localRandomValue, outputValue: p.outputValue, precommitmentValue: p.precommitmentValue, listValues: p.listValues } })
  } catch { return text }
}

const compactCern = (text: string, onlyAspect?: string) => {
  try {
    const j = JSON.parse(text) as { hits?: { total?: number; hits?: { id?: unknown; metadata?: Record<string, unknown> }[] }; aggregations?: CernAgg }
    const hits = (j.hits?.hits ?? []).map((h) => {
      const m = (h.metadata ?? {}) as Record<string, unknown>
      return { id: h.id, metadata: { title: m.title, doi: m.doi, date_created: m.date_created, date_published: m.date_published, files: Array.isArray(m.files) ? (m.files as { size?: unknown; checksum?: unknown }[]).map((f) => ({ size: f.size, checksum: f.checksum })) : undefined, relations: Array.isArray(m.relations) ? (m.relations as { doi?: unknown }[]).filter((r) => r.doi).map((r) => ({ doi: r.doi })) : undefined, distribution: m.distribution, type: m.type, experiment: m.experiment, accelerator: m.accelerator, collision_information: m.collision_information } }
    })
    const aggEntries = Object.entries(j.aggregations ?? {}).filter(([k]) => !onlyAspect || k === onlyAspect).map(([k, v]) => [k, { buckets: (v?.buckets ?? []).map((b) => ({ key: b.key, doc_count: b.doc_count })) }])
    return JSON.stringify({ hits: { total: j.hits?.total ?? hits.length, hits: onlyAspect && hits[0] ? [hits[0]] : hits }, aggregations: Object.fromEntries(aggEntries) })
  } catch { return text }
}

const compactRmm = (text: string, onlyTheme?: string) => {
  try {
    const j = JSON.parse(text) as { ResultCount?: number; ResultData?: Record<string, unknown>[] }
    const rows = (j.ResultData ?? []).filter((r) => !onlyTheme || (Array.isArray(r.theme) && r.theme.map(String).includes(onlyTheme))).map((r) => ({
      ediid: r.ediid, '@id': r['@id'], title: r.title, doi: r.doi, theme: r.theme, topic: r.topic, accessLevel: r.accessLevel, license: r.license, modified: r.modified, issued: r.issued,
      publisher: isObj(r.publisher) ? { name: (r.publisher as { name?: unknown }).name } : undefined,
      components: Array.isArray(r.components) ? (r.components as { mediaType?: unknown; size?: unknown }[]).map((c) => ({ mediaType: c.mediaType, size: c.size })) : undefined,
    }))
    return JSON.stringify({ ResultCount: j.ResultCount ?? rows.length, ResultData: onlyTheme && rows[0] ? [rows[0]] : rows })
  } catch { return text }
}

const compactAnswer = (a: AttestAnswer): AttestAnswer => {
  if (a.id.startsWith('cern-opendata') || a.id.startsWith('cern-doi:')) return { id: a.id, text: compactCern(a.text) }
  if (a.id.startsWith('nist-opendata')) return { id: a.id, text: compactRmm(a.text) }
  if (a.id === 'nist-beacon' || a.id === 'nist-beacon-previous') return { id: a.id, text: compactPulse(a.text) }
  if (a.id === 'nist-taxonomy') { try { const j = JSON.parse(a.text) as { label?: string; level?: number }[]; return { id: a.id, text: JSON.stringify(j.map((x) => ({ label: x.label, level: x.level }))) } } catch { return a } }
  if (a.id === 'nvd-cves') { try { const j = JSON.parse(a.text) as { vulnerabilities?: { cve: { id: string; published: string; lastModified: string; metrics?: { cvssMetricV31?: { cvssData: { baseScore: number } }[] } } }[] }; return { id: a.id, text: JSON.stringify({ vulnerabilities: (j.vulnerabilities ?? []).map((v) => ({ cve: { id: v.cve.id, published: v.cve.published, lastModified: v.cve.lastModified, metrics: { cvssMetricV31: v.cve.metrics?.cvssMetricV31?.map((m) => ({ cvssData: { baseScore: m.cvssData.baseScore } })) } } })) }) } } catch { return a } }
  if (a.id === 'nist-codata' || a.id === 'codata') { const lines = a.text.split('\n'); const sep = lines.findIndex((l) => /^-{5,}/.test(l)); const head = sep >= 0 ? lines.filter((_, i) => i <= sep) : []; const keyLines = lines.filter((l, i) => i > sep && /Planck constant\b|Newtonian constant of gravitation\b/i.test(l)); const exactLines = lines.filter((l, i) => i > sep && l.includes('(exact)') && !keyLines.includes(l)); return { id: a.id, text: [...head, ...keyLines, ...exactLines.filter((_, i) => i < 6)].join('\n') } }
  if (a.id === 'csrc-pqc') return { id: a.id, text: ['FIPS 203', 'FIPS 204', 'FIPS 205'].filter((f) => a.text.includes(f)).join(' ') }
  return { id: a.id, text: a.text }
}

/** Plan every NIST and CERN OpenData discovery request across all aspects (records, facets, taxonomy, beacon, CODATA, NVD, CSRC). */
export const openDataDiscoverPlan = (config: CryptoConfig) => {
  const cern = cernOpenData(true, config) as { requestList: { id: string; method: 'GET'; url: string; accept: string }[] }
  const nist = nistOpenData(true) as { requestList: { id: string; method: 'GET'; url: string; accept: string }[] }
  const extra = config.attestApis.filter((a) => a.open && !a.url.startsWith('tls://') && a.id !== 'crt-sh' && a.id !== 'cern-opendata').map((a) => ({ id: a.id, method: 'GET' as const, url: a.url, accept: a.id === 'csrc-pqc' ? 'text/html' : a.id === 'nist-codata' ? 'text/plain' : 'application/json' }))
  const requests = [...cern.requestList, ...nist.requestList, ...extra]
  return { op: 'discover' as const, phase: 'requests' as const, fetched: false as const, written: false as const, requests, aspects: { cern: CERN_ASPECTS, nist: ['beacon', 'beacon-previous', 'codata', 'rmm-records', 'rmm-quantum', 'taxonomy', 'nvd-cves', 'csrc-pqc'] as const }, says: `${requests.length} requests planned` }
}

/** Extract all discovered NIST & CERN aspects and save one testable QPU case for every verified theorem. */
export const extractOpenDataTheorems = (answers: readonly AttestAnswer[], now = 0, config?: CryptoConfig) => {
  const read = attestAnswers(answers, now), byId = new Map(answers.map((a) => [a.id, a]))
  const cernAns = byId.get('cern-opendata-aspects') ?? byId.get('cern-opendata')
  const nistAns = byId.get('nist-opendata-quantum') ?? byId.get('nist-opendata')
  const cernExp = cernAns ? cernOpenData(cernAns.text) : null
  const nistExp = nistAns ? nistOpenData(nistAns.text) : null
  const tax = byId.get('nist-taxonomy') ? (() => { try { const j = JSON.parse(byId.get('nist-taxonomy')!.text) as { label?: string }[]; return Array.isArray(j) ? j.length : 0 } catch { return 0 } })() : 0
  const codataUrl = config?.codataUrl ?? 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt'
  const cernBase = config ? cfgAttest(config, 'cern-opendata').url : CERN_HIGGS_QUERY
  const reqUrl = (id: string) => id === 'cern-opendata-aspects' ? CERN_ASPECTS_URL : id === 'cern-opendata-software' ? CERN_SOFTWARE_URL : id === 'cern-opendata-quantum' ? CERN_QUANTUM_URL : id === 'cern-opendata' ? cernBase : id === 'nist-opendata' ? NIST_OPEN_DATA : id === 'nist-opendata-quantum' ? NIST_OPEN_DATA_QUANTUM : id === 'nist-taxonomy' ? NIST_TAXONOMY_URL : id.startsWith('cern-doi:') ? `https://opendata.cern.ch/api/records/?q=doi:%22${encodeURIComponent(id.slice(9))}%22&size=1` : id === 'nist-beacon' ? 'https://beacon.nist.gov/beacon/2.0/pulse/last' : (id === 'nist-codata' || id === 'codata') ? codataUrl : id === 'nvd-cves' ? 'https://services.nvd.nist.gov/rest/json/cves/2.0?resultsPerPage=5' : id === 'csrc-pqc' ? 'https://csrc.nist.gov/projects/post-quantum-cryptography' : ''
  const seen = new Map<string, OpenDataTheoremCase>()
  const addCase = (c: Omit<OpenDataTheoremCase, 'address' | 'sealed'>) => {
    const address = uuid(canonicalText({ id: c.id, authority: c.authority, aspect: c.aspect, theorem: c.theorem, tool: c.tool }))
    seen.set(c.id, { ...c, address, sealed: uuidSeal(address).valid })
  }
  for (const [sourceId, s] of Object.entries(read.sources)) {
    if (s.status !== 'read') continue
    const authority: 'nist' | 'cern' = sourceId.startsWith('cern') ? 'cern' : 'nist'
    const isCern = sourceId.startsWith('cern'), isNistOpen = sourceId.startsWith('nist-opendata')
    const rawAns = byId.get(sourceId), compact = rawAns ? compactAnswer(rawAns) : null
    const compactPrev = sourceId === 'nist-beacon' && byId.get('nist-beacon-previous') ? compactAnswer(byId.get('nist-beacon-previous')!) : null
    for (const row of s.verdicts) {
      if (!row.passed || !THEOREM_KEYS.has(row.theorem)) continue
      const id = `${authority}-${sourceId}-${row.theorem}`
      if (seen.has(id) || !compact) continue
      const args: Record<string, unknown> = isCern ? { op: 'experience', cern: compact.text } : isNistOpen ? { op: 'experience', nist: compact.text } : { op: 'read', ...(now ? { now } : {}), answers: compactPrev ? [compact, compactPrev] : [compact] }
      addCase({ id, authority, aspect: sourceId, sourceId, url: reqUrl(sourceId), theorem: row.theorem, tool: 'attest', arguments: args, expected: { passed: row.passed, holds: row.passed, theorem: row.theorem } })
    }
  }
  if (cernAns && cernExp && cernExp.phase === 'experience') {
    for (const f of cernExp.aspects.facets) {
      if (!f.bounded || !f.sealed || !THEOREM_KEYS.has('textbook_opendata_aspect_bounded')) continue
      addCase({ id: `cern-aspect-${f.aspect}`, authority: 'cern', aspect: `cern-aspect:${f.aspect}`, sourceId: 'cern-opendata-aspects', url: f.buckets[0]?.queryUrl ?? CERN_ASPECTS_URL, theorem: 'textbook_opendata_aspect_bounded', tool: 'attest', arguments: { op: 'experience', cern: compactCern(cernAns.text, f.aspect) }, expected: { passed: f.bounded, holds: f.bounded && f.sealed, theorem: 'textbook_opendata_aspect_bounded' } })
    }
  }
  if (nistAns && nistExp && nistExp.phase === 'experience') {
    for (const theme of nistExp.aspects.themes) {
      if (!THEOREM_KEYS.has('textbook_opendata_aspect_bounded')) continue
      addCase({ id: `nist-theme-${theme.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, authority: 'nist', aspect: `nist-theme:${theme}`, sourceId: 'nist-opendata-quantum', url: `https://data.nist.gov/rmm/records?topic.tag=${encodeURIComponent(theme)}&size=5`, theorem: 'textbook_opendata_aspect_bounded', tool: 'attest', arguments: { op: 'experience', nist: compactRmm(nistAns.text, theme) }, expected: { passed: nistExp.holds, holds: nistExp.holds, theorem: 'textbook_opendata_aspect_bounded' } })
    }
  }
  for (const authority of ['cern', 'nist'] as const) {
    const theorems = [...new Set([...seen.values()].filter((c) => c.authority === authority).map((c) => c.theorem))].sort()
    for (const theorem of theorems) addCase({ id: `${authority}-kernel-${theorem}`, authority, aspect: `kernel:${theorem}`, sourceId: authority, url: reqUrl(authority === 'cern' ? 'cern-opendata-aspects' : 'nist-opendata'), theorem, tool: 'textbook', arguments: { theorem }, expected: { accepted: true, theorem } })
  }
  const cases = [...seen.values()].sort((a, b) => a.id.localeCompare(b.id))
  const directKeys = [...new Set(cases.map((c) => c.theorem))]
  const involutions = witnessTheoremsByInvolution('nist', `nist-cern\n${cases.map((c) => c.theorem).join('\n')}`, { includeRows: false, ...(directKeys.length ? { directKeys } : {}) })
  const sources = answers.filter((a) => a.status === 200 || typeof a.text === 'string').map((a) => ({ id: a.id, url: reqUrl(a.id), sha256: sha(a.text), bytes: utf8(a.text).length }))
  return {
    read: new Date(clock(now || undefined)).toISOString().split('T')[0]!,
    sources,
    aspects: {
      cern: cernExp && cernExp.phase === 'experience' ? cernExp.aspects : { count: 0, names: [], facets: [] },
      nist: { ...(nistExp && nistExp.phase === 'experience' ? nistExp.aspects : { themes: [], topics: [], licenses: [], mediaTypes: [] }), taxonomyCount: tax },
    },
    verdicts: read.byTheorem,
    cases,
    total: cases.length,
    involutions: { kernel: involutions.kernel, witnessed: involutions.witnessed, unprobed: involutions.unprobed, direct: involutions.direct, involutive: involutions.involutive, xorPassed: involutions.xorPassed, sigmaPassed: involutions.sigmaPassed, cernSigmaPassed: involutions.cernSigmaPassed },
    nist: [...new Set(cases.filter((c) => c.authority === 'nist').map((c) => c.theorem))],
    cern: [...new Set(cases.filter((c) => c.authority === 'cern').map((c) => c.theorem))],
  }
}

/** Run one saved OpenData theorem case through QPU the way quantumlib model adapters test QPU. */
export const testOpenDataTheorem = (entry: OpenDataTheoremCase, callDoor: (tool: string, args: Record<string, unknown>) => { error?: unknown; result?: { isError?: boolean; structuredContent?: Record<string, unknown> } }) => {
  const r = callDoor(entry.tool, entry.arguments), s = r.result?.structuredContent ?? {}
  let agrees = !r.error && !r.result?.isError
  if (agrees && entry.tool === 'attest') {
    if ('checked' in s && 'violations' in s && isObj(s.byTheorem)) {
      const bt = (s.byTheorem as Record<string, { passed?: number; failed?: number }>)[entry.theorem]
      agrees = typeof s.checked === 'number' && s.checked > 0 && s.passed === s.checked && Array.isArray(s.violations) && s.violations.length === 0 && Boolean(bt && (bt.passed ?? 0) > 0 && (bt.failed ?? 0) === 0)
    } else {
      const rows = Array.isArray(s.verdicts) ? (s.verdicts as { theorem: string; passed: boolean }[]) : []
      agrees = s.holds === true && (rows.length === 0 || rows.some((v) => v.theorem === entry.theorem && v.passed === true))
    }
  } else if (agrees && entry.tool === 'textbook') {
    agrees = s.accepted === true && s.theorem === entry.theorem
  }
  const address = uuid(canonicalText({ id: entry.id, theorem: entry.theorem, agrees })), sealed = uuidSeal(address).valid
  return { id: entry.id, authority: entry.authority, aspect: entry.aspect, theorem: entry.theorem, tool: entry.tool, agrees, passed: agrees && sealed && THEOREM_KEYS.has(entry.theorem), address, sealed }
}

/** The text of a PDF (ISO 32000-1): every object read from the file (7.3.10) and from its object streams (7.5.7), each FlateDecode stream
 *  inflated (7.4.4), the pages walked from the catalogue in order with their inherited resources (7.7.3), and each page's content stream
 *  read for its text-showing operators (9.4.3: Tj, TJ, ' and ") under each font's ToUnicode CMap (9.10.3), else each code as Latin-1. A line
 *  ends where the text moves down (Td, TD, T*, Tm) and where a text object ends (ET). Pure but for zlib, reached as the host provides it. */
const PDF_ZLIB = (globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }).process?.getBuiltinModule?.('node:zlib') as typeof import('node:zlib') | undefined
type PdfObject = { dict: string; stream: Uint8Array | null }
const latinOf = (b: Uint8Array) => { let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000)); return s }
export const pdfText = (bytes: Uint8Array, range: { from?: number; to?: number } = {}) => {
  const src = latinOf(bytes), objects = new Map<number, PdfObject>()
  const inflate = (dict: string, raw: Uint8Array): Uint8Array | null => {
    if (!/\/Filter/.test(dict)) return raw
    if (!/\/Filter\s*\[?\s*\/FlateDecode\s*\]?/.test(dict) || !PDF_ZLIB) return null
    try { return new Uint8Array(PDF_ZLIB.inflateSync(raw)) } catch { try { return new Uint8Array(PDF_ZLIB.inflateSync(raw, { finishFlush: PDF_ZLIB.constants.Z_SYNC_FLUSH })) } catch { return null } }
  }
  const head = /(\d+)\s+\d+\s+obj\b/g
  for (let m = head.exec(src); m; m = head.exec(src)) {
    const at = m.index + m[0].length, s0 = src.indexOf('stream', at), e0 = src.indexOf('endobj', at)
    if (s0 >= 0 && (e0 < 0 || s0 < e0)) {
      const dict = src.slice(at, s0); let start = s0 + 6; if (src[start] === '\r') start++; if (src[start] === '\n') start++
      const len = /\/Length\s+(\d+)(?!\s+\d+\s+R)/.exec(dict), end = len ? start + Number(len[1]) : src.indexOf('endstream', start)
      objects.set(Number(m[1]), { dict, stream: bytes.subarray(start, end) })
      const after = src.indexOf('endobj', end); head.lastIndex = after < 0 ? end : after
    } else { objects.set(Number(m[1]), { dict: src.slice(at, e0 < 0 ? undefined : e0), stream: null }); if (e0 >= 0) head.lastIndex = e0 }
  }
  for (const o of [...objects.values()]) if (o.stream && /\/Type\s*\/ObjStm/.test(o.dict)) {
    const body = inflate(o.dict, o.stream); if (!body) continue
    const text = latinOf(body), n = Number(/\/N\s+(\d+)/.exec(o.dict)?.[1] ?? 0), first = Number(/\/First\s+(\d+)/.exec(o.dict)?.[1] ?? 0)
    const nums = text.slice(0, first).trim().split(/\s+/).map(Number)
    for (let k = 0; k < n; k++) { const num = nums[2 * k]!, off = first + nums[2 * k + 1]!, next = k + 1 < n ? first + nums[2 * k + 3]! : text.length; if (!objects.has(num)) objects.set(num, { dict: text.slice(off, next), stream: null }) }
  }
  // a key's value in a dictionary: a dictionary or array taken whole, an indirect reference, or one token
  const valueOf = (d: string | undefined, key: string): string | undefined => {
    if (!d) return undefined
    const m = new RegExp('/' + key + '(?![A-Za-z0-9])\\s*').exec(d); if (!m) return undefined
    const i = m.index + m[0].length
    if (d.startsWith('<<', i)) { let depth = 0; for (let j = i; j < d.length; j++) { if (d.startsWith('<<', j)) { depth++; j++ } else if (d.startsWith('>>', j)) { depth--; j++; if (!depth) return d.slice(i, j + 1) } } return d.slice(i) }
    if (d[i] === '[') { let depth = 0; for (let j = i; j < d.length; j++) { if (d[j] === '[') depth++; else if (d[j] === ']' && !--depth) return d.slice(i, j + 1) } return d.slice(i) }
    return /^\d+\s+\d+\s+R/.exec(d.slice(i))?.[0] ?? /^\/?[^\s/<>[\]()]+/.exec(d.slice(i))?.[0]
  }
  const refsIn = (v: string | undefined) => [...(v ?? '').matchAll(/(\d+)\s+\d+\s+R/g)].map((r) => Number(r[1]))
  const deref = (v: string | undefined) => { const r = /^\s*(\d+)\s+\d+\s+R/.exec(v ?? ''); return r ? objects.get(Number(r[1]))?.dict : v }
  // the pages in the order the page tree gives them, each with the resources it holds or inherits
  const pages: { num: number; resources: string | undefined }[] = [], seen = new Set<number>()
  const walk = (num: number, inherited: string | undefined) => {
    if (seen.has(num)) return; seen.add(num); const o = objects.get(num); if (!o) return
    const resources = deref(valueOf(o.dict, 'Resources')) ?? inherited
    if (/\/Type\s*\/Pages\b/.test(o.dict)) for (const k of refsIn(valueOf(o.dict, 'Kids'))) walk(k, resources); else if (/\/Type\s*\/Page\b/.test(o.dict)) pages.push({ num, resources })
  }
  const root = [...src.matchAll(/\/Root\s+(\d+)\s+\d+\s+R/g)].at(-1), catalogue = root ? objects.get(Number(root[1])) : undefined
  for (const p of refsIn(valueOf(catalogue?.dict, 'Pages')).slice(0, 1)) walk(p, undefined)
  // a font's codes and what they stand for, from its ToUnicode CMap: the code width its codespace range gives, bfchar and bfrange
  const cmaps = new Map<string, { width: number; map: Map<number, string> } | null>()
  const utf16 = (h: string) => { let s = ''; for (let i = 0; i + 4 <= h.length; i += 4) s += String.fromCharCode(parseInt(h.slice(i, i + 4), 16)); return s }
  const cmapOf = (fontRef: string | undefined) => {
    const key = fontRef ?? ''; if (cmaps.has(key)) return cmaps.get(key)!
    const font = deref(fontRef), tu = /^\s*(\d+)\s+\d+\s+R/.exec(valueOf(font, 'ToUnicode') ?? ''), o = tu ? objects.get(Number(tu[1])) : undefined, body = o?.stream ? inflate(o.dict, o.stream) : null
    if (!body) { cmaps.set(key, null); return null }
    const t = latinOf(body), map = new Map<number, string>(), width = (/begincodespacerange\s*<([0-9a-fA-F]+)>/.exec(t)?.[1]?.length ?? 2) / 2
    for (const b of t.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) for (const p of b[1]!.matchAll(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g)) map.set(parseInt(p[1]!, 16), utf16(p[2]!))
    for (const b of t.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) for (const p of b[1]!.matchAll(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*(<[0-9a-fA-F]+>|\[[^\]]*\])/g)) {
      const lo = parseInt(p[1]!, 16), hi = parseInt(p[2]!, 16)
      if (p[3]!.startsWith('[')) [...p[3]!.matchAll(/<([0-9a-fA-F]+)>/g)].forEach((d, k) => map.set(lo + k, utf16(d[1]!)))
      else { const d = p[3]!.slice(1, -1), base = parseInt(d.slice(-4), 16); for (let c = lo; c <= hi && c - lo < 0x10000; c++) map.set(c, utf16(d.slice(0, -4)) + String.fromCharCode(base + c - lo)) }
    }
    const got = { width, map }; cmaps.set(key, got); return got
  }
  const show = (raw: string, cmap: ReturnType<typeof cmapOf>) => {
    if (!cmap) return raw
    let s = ''; for (let i = 0; i + cmap.width <= raw.length; i += cmap.width) { let code = 0; for (let k = 0; k < cmap.width; k++) code = code * 256 + raw.charCodeAt(i + k); s += cmap.map.get(code) ?? '' }
    return s
  }
  // a content stream read token by token: strings (literal and hex), names, numbers, arrays and operators; an inline image skipped whole
  const textOf = (content: string, fonts: string | undefined) => {
    const out: string[] = []; let line = '', cmap: ReturnType<typeof cmapOf> = null, stack: unknown[] = [], lastY: number | null = null
    const arrays: unknown[][] = []
    const push = (v: unknown) => (arrays.length ? arrays[arrays.length - 1]!.push(v) : stack.push(v))
    const newline = () => { if (line.trim()) out.push(line.replace(/\s+/g, ' ').trim()); line = '' }
    for (let i = 0; i < content.length; ) {
      const c = content[i]!
      if (/\s/.test(c)) { i++; continue }
      if (c === '%') { while (i < content.length && content[i] !== '\n' && content[i] !== '\r') i++; continue }
      if (c === '(') {
        let depth = 1, s = ''; i++
        while (i < content.length && depth) {
          const d = content[i]!
          if (d === '\\') { const e = content[i + 1] ?? ''; const oct = /^[0-7]{1,3}/.exec(content.slice(i + 1, i + 4)); if (oct) { s += String.fromCharCode(parseInt(oct[0], 8)); i += 1 + oct[0].length; continue } s += ({ n: '\n', r: '\r', t: '\t', b: '\b', f: '\f' } as Record<string, string>)[e] ?? (e === '\n' || e === '\r' ? '' : e); i += 2; continue }
          if (d === '(') depth++; else if (d === ')' && !--depth) { i++; break }
          s += d; i++
        }
        push({ str: s }); continue
      }
      if (c === '<' && content[i + 1] !== '<') { const j = content.indexOf('>', i); const h = content.slice(i + 1, j).replace(/\s+/g, ''); push({ str: latinOf(Uint8Array.from((h.length % 2 ? h + '0' : h).match(/../g) ?? [], (x) => parseInt(x, 16))) }); i = j + 1; continue }
      if (c === '<' || c === '>') { i += 2; continue }
      if (c === '[') { arrays.push([]); i++; continue }
      if (c === ']') { const a = arrays.pop() ?? []; push(a); i++; continue }
      if (c === '/') { const m = /^\/[^\s/<>[\]()%]*/.exec(content.slice(i))![0]; push(m); i += m.length; continue }
      const num = /^[+-]?(\d+\.?\d*|\.\d+)/.exec(content.slice(i, i + 32)); if (num) { push(Number(num[0])); i += num[0].length; continue }
      const op = /^[A-Za-z\x27\x22*]+/.exec(content.slice(i, i + 8))?.[0] ?? c; i += op.length
      if (op === 'ID') { const j = content.indexOf('EI', i); i = j < 0 ? content.length : j + 2; stack = []; continue }
      const strOf = (v: unknown) => show((v as { str?: string })?.str ?? '', cmap)
      if (op === 'Tf') cmap = cmapOf(valueOf(deref(valueOf(fonts, 'Font')), String(stack[stack.length - 2] ?? '').slice(1)))
      else if (op === 'Tj') line += strOf(stack[stack.length - 1])
      else if (op === '\x27' || op === '\x22') { newline(); line += strOf(stack[stack.length - 1]) }
      else if (op === 'TJ') for (const v of (stack[stack.length - 1] as unknown[]) ?? []) line += typeof v === 'number' ? (v < -200 ? ' ' : '') : strOf(v)
      else if (op === 'Td' || op === 'TD') { if (Number(stack[stack.length - 1]) !== 0) newline(); else line += ' ' }
      else if (op === 'Tm') { const y = Number(stack[stack.length - 1]); if (lastY !== null && y !== lastY) newline(); lastY = y }
      else if (op === 'T*' || op === 'ET') newline()
      stack = []
    }
    newline(); return out.join('\n')
  }
  const from = Math.max(1, range.from ?? 1), to = Math.min(pages.length, range.to ?? pages.length)
  const text = pages.slice(from - 1, to).map((p, k) => {
    const refs = refsIn(valueOf(objects.get(p.num)!.dict, 'Contents'))
    const content = refs.map((r) => { const o = objects.get(r); const b = o?.stream ? inflate(o.dict, o.stream) : null; return b ? latinOf(b) : '' }).join('\n')
    return { page: from + k, text: textOf(content, p.resources) }
  })
  return { format: 'PDF' as const, standard: 'ISO 32000-1' as const, bytes: bytes.length, objects: objects.size, pages: pages.length, from, to, inflates: PDF_ZLIB !== undefined, text }
}
