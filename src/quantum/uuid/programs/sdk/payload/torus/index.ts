import { stamp } from '../../../clock/index.ts'
import { LEAN_REGISTER, canonicalText, registerWorkerCacheReleaser, uuid } from '../../../2/7/1/a/7/6/4/9/index.ts'
import type {
  DoubleTorusShard,
  TheoremTeamRole,
} from '../../../3/2/7/5/4/2/0/1/index.ts'
import { nextWaves } from '../../../3/3/0/8/2/1/e/a/index.ts'
import { THEOREMS } from '../../../3/f/0/e/7/a/6/f/index.ts'
import {
  type FusedSearchIndex,
  deriveCollabTheoremRoles,
  queryFusedPayloadSearch,
  resolveCollabTheoremRole,
} from '../collab/index.ts'
import {
  DOUBLE_TORUS_SHARDS as DEFAULT_DOUBLE_TORUS_SHARDS,
  assertMonotonicQuantumTick,
  assertValidQuantumTimestamp,
  resolveAuthoritativeClock,
} from '../runtime/index.ts'

export type DoubleTorusOctant = DoubleTorusShard['octant']

export const OCTANT_IDS: readonly DoubleTorusOctant[] = [
  'N0',
  'N1',
  'N2',
  'N3',
  'S0',
  'S1',
  'S2',
  'S3',
] as const

export const TORUS_NORM_TOLERANCE = 1e-12
export const UNIFORM_OCTANT_AMPLITUDE = Math.SQRT1_2 / 2
const MAX_HISTORY_ENTRIES = 16
const MAX_DIRECTION_DEPS = 8

export interface FusedSearchHitSummary {
  readonly id: string
  readonly slug?: string
  readonly score: number
}

export interface OctantAmplitude {
  readonly octant: DoubleTorusOctant
  readonly index: number
  readonly shard: string
  readonly pyramid: 'north' | 'south'
  readonly face: 1 | 2 | 3 | 4
  readonly re: number
  readonly im: number
  readonly magnitude: number
  readonly probability: number
  readonly phaseRad: number
  readonly workflow: string
  readonly lane: string
}

export interface TorusDirectionRank {
  readonly rank: number
  readonly octant: DoubleTorusOctant
  readonly shard: string
  readonly pyramid: 'north' | 'south'
  readonly face: 1 | 2 | 3 | 4
  readonly probability: number
  readonly score: number
  readonly workflow: string
  readonly lane: string
  readonly waveCount: number
  readonly recommendedDeps: readonly string[]
}

export interface TorusStepHistoryEntry {
  readonly step: number
  readonly dominantOctant: DoubleTorusOctant
  readonly dominantShard: string
  readonly normSquared: number
  readonly quantumTickMs: number
  readonly stamp: string
}

export interface AgentSuperpositionState {
  readonly theorem: 'textbook_double_torus'
  readonly agentId: string
  readonly theoremKey: string
  readonly moduleName: string
  readonly teamRole: TheoremTeamRole | null
  readonly deps: readonly string[]
  readonly step: number
  readonly amplitudes: readonly OctantAmplitude[]
  readonly normSquared: number
  readonly normResidual: number
  readonly normalized: boolean
  readonly usedZeroNormFallback: boolean
  readonly dominantOctant: DoubleTorusOctant
  readonly dominantShard: string
  readonly nextDirections: readonly TorusDirectionRank[]
  readonly waveSummary: {
    readonly totalWaves: number
    readonly firstWaveCount: number
    readonly goal: number
  }
  readonly searchMatchedKeys: readonly string[]
  readonly quantumTickMs: number
  readonly quantumSeconds: number
  readonly issuedAtStamp: string
  readonly rejectedClientClockOverrides: readonly string[]
  readonly history: readonly TorusStepHistoryEntry[]
}

export interface CreateAgentSuperpositionInput {
  readonly agentId?: string
  readonly theoremKey?: string
  readonly productId?: string
  readonly moduleName?: string
  readonly roleId?: string
  readonly waveIndex?: number
  readonly weights?:
    | Partial<Record<DoubleTorusOctant, number | { readonly re: number; readonly im?: number }>>
    | readonly (number | { readonly re: number; readonly im?: number })[]
  readonly shard?: string
  readonly query?: string
  readonly searchIndex?: FusedSearchIndex
  readonly searchHits?: readonly FusedSearchHitSummary[]
  readonly trustedNowMs?: number
  readonly clientInput?: Record<string, unknown>
}

export interface StepDoubleTorusInput {
  readonly targetOctant?: DoubleTorusOctant
  readonly shard?: string
  readonly productId?: string
  readonly roleId?: string
  readonly waveIndex?: number
  readonly query?: string
  readonly searchIndex?: FusedSearchIndex
  readonly searchHits?: readonly FusedSearchHitSummary[]
  readonly phaseStepRad?: number
  readonly couplingStrength?: number
  readonly theoremKey?: string
  readonly trustedNowMs?: number
  readonly clientInput?: Record<string, unknown>
}

export interface CollapseAgentSuperpositionInput {
  readonly preferOctant?: DoubleTorusOctant
  readonly shard?: string
  readonly waveIndex?: number
  readonly query?: string
  readonly searchIndex?: FusedSearchIndex
  readonly trustedNowMs?: number
  readonly clientInput?: Record<string, unknown>
}

export interface CollapsedSuperpositionResult {
  readonly theorem: 'textbook_double_torus'
  readonly agentId: string
  readonly theoremKey: string
  readonly moduleName: string
  readonly teamRole: TheoremTeamRole | null
  readonly deps: readonly string[]
  readonly step: number
  readonly collapsedOctant: DoubleTorusOctant
  readonly collapsedShard: string
  readonly collapsedPyramid: 'north' | 'south'
  readonly collapsedFace: 1 | 2 | 3 | 4
  readonly collapsedProbability: number
  readonly probabilityMass: number
  readonly normResidual: number
  readonly shannonInformationBits: number
  readonly nextDirections: readonly TorusDirectionRank[]
  readonly waveSummary: AgentSuperpositionState['waveSummary']
  readonly quantumTickMs: number
  readonly quantumSeconds: number
  readonly collapsedAtStamp: string
  readonly rejectedClientClockOverrides: readonly string[]
}

export interface BidirectionalTorusRoute {
  readonly theorem: 'textbook_double_torus'
  readonly theoremKey: string
  readonly productId: string
  readonly moduleName: string
  readonly role: TheoremTeamRole | null
  readonly octant: DoubleTorusOctant
  readonly shard: string
  readonly pyramid: 'north' | 'south'
  readonly face: 1 | 2 | 3 | 4
  readonly workflow: string
  readonly lane: string
  readonly waveIndex: number
  readonly waveTotal: number
  readonly waveTheorems: readonly string[]
  readonly deps: readonly string[]
}

export type TorusRoleProvider = {
  readonly shards?: readonly DoubleTorusShard[]
  readonly deriveRoles: () => readonly TheoremTeamRole[]
  readonly resolveRole: (roleIdOrModule: string) => TheoremTeamRole | null
}

let customTorusRoleProvider: TorusRoleProvider | null = null

export const registerTorusRoleProvider = (provider: TorusRoleProvider): void => {
  customTorusRoleProvider = provider
}

const getTorusShards = (): readonly DoubleTorusShard[] =>
  customTorusRoleProvider?.shards ?? DEFAULT_DOUBLE_TORUS_SHARDS

const getTorusRoles = (): readonly TheoremTeamRole[] =>
  customTorusRoleProvider ? customTorusRoleProvider.deriveRoles() : deriveCollabTheoremRoles()

const resolveTorusRole = (key: string): TheoremTeamRole | null =>
  customTorusRoleProvider ? customTorusRoleProvider.resolveRole(key) : resolveCollabTheoremRole(key)

const SHARD_BY_OCTANT = new Map<DoubleTorusOctant, DoubleTorusShard>(
  DEFAULT_DOUBLE_TORUS_SHARDS.map((shard) => [shard.octant, shard] as const),
)
const SHARD_BY_LABEL = new Map(DEFAULT_DOUBLE_TORUS_SHARDS.map((shard) => [shard.shard, shard] as const))

let theoremIndexMemo: {
  byKey: ReadonlyMap<string, (typeof THEOREMS)[number]>
  byModule: ReadonlyMap<string, (typeof THEOREMS)[number]>
  byProductId: ReadonlyMap<string, (typeof THEOREMS)[number]>
} | null = null
registerWorkerCacheReleaser(() => { theoremIndexMemo = null })

const getTheoremIndex = () => {
  if (theoremIndexMemo) return theoremIndexMemo
  const byKey = new Map<string, (typeof THEOREMS)[number]>()
  const byModule = new Map<string, (typeof THEOREMS)[number]>()
  const byProductId = new Map<string, (typeof THEOREMS)[number]>()
  for (const entry of THEOREMS) {
    byKey.set(entry.key, entry)
    if (!byModule.has(entry.module)) byModule.set(entry.module, entry)
    byProductId.set(uuid(canonicalText({ theorem: entry.key })), entry)
  }
  theoremIndexMemo = { byKey, byModule, byProductId }
  return theoremIndexMemo
}

const applySerpentineShard = <T>(items: readonly T[], k: number, n: number): T[] => {
  const out: T[] = []
  for (let i = 0; i < items.length; i += 1) {
    const band = Math.floor(i / n)
    const rem = i % n
    const slot = band % 2 === 0 ? rem : n - 1 - rem
    if (slot === k - 1) out.push(items[i]!)
  }
  return out
}

/**
 * Worker-safe serpentine double-torus shard selector matching
 * `selectShard` in `d/7/4/9/a/6/e/6/index.vectors.ts`.
 */
export function selectShard<T>(items: readonly T[], rawShard: string): T[] {
  const trimmed = rawShard.trim()
  const byOctant = SHARD_BY_OCTANT.get(trimmed as DoubleTorusOctant)
  const shardText = byOctant ? byOctant.shard : trimmed
  const m = /^(\d+)\/(\d+)$/.exec(shardText)
  if (!m) throw new Error(`invalid_shard:${rawShard}`)
  const idx = Number(m[1])
  const total = Number(m[2])
  if (idx < 1 || total < 1 || idx > total) throw new Error(`invalid_shard_bounds:${rawShard}`)
  return applySerpentineShard(items, idx, total)
}

const resolveShardSpec = (
  octant?: DoubleTorusOctant,
  shard?: string,
  waveIndex?: number,
): DoubleTorusShard | undefined => {
  if (octant && SHARD_BY_OCTANT.has(octant)) return SHARD_BY_OCTANT.get(octant)
  if (shard) {
    const trimmed = shard.trim()
    return SHARD_BY_LABEL.get(trimmed) ?? SHARD_BY_OCTANT.get(trimmed as DoubleTorusOctant)
  }
  if (typeof waveIndex === 'number' && Number.isFinite(waveIndex) && waveIndex >= 0) {
    const shards = getTorusShards()
    const idx = Math.floor(waveIndex) % shards.length
    return shards[idx]
  }
  return undefined
}

const resolveTheoremEntry = (opts: {
  theoremKey?: string
  productId?: string
  moduleName?: string
  roleId?: string
  shard?: string
  waveIndex?: number
}) => {
  const idx = getTheoremIndex()
  if (opts.theoremKey && idx.byKey.has(opts.theoremKey)) return idx.byKey.get(opts.theoremKey)!
  if (opts.productId && idx.byProductId.has(opts.productId)) return idx.byProductId.get(opts.productId)!
  if (opts.moduleName && idx.byModule.has(opts.moduleName)) return idx.byModule.get(opts.moduleName)!
  if (opts.roleId) {
    const role = resolveTorusRole(opts.roleId)
    if (role && idx.byModule.has(role.module)) return idx.byModule.get(role.module)!
  }
  const shardSpec = resolveShardSpec(undefined, opts.shard, opts.waveIndex)
  if (shardSpec) {
    const slicedTheorems = selectShard(THEOREMS, shardSpec.shard)
    if (slicedTheorems[0]) return slicedTheorems[0]
    const roles = getTorusRoles()
    const role = roles[shardSpec.index - 1]
    if (role && idx.byModule.has(role.module)) return idx.byModule.get(role.module)!
  }
  return idx.byKey.get('Advantage.rank_unrank') ?? THEOREMS[0]!
}

const parseRawAmplitude = (
  val: number | { readonly re: number; readonly im?: number } | undefined,
): { readonly re: number; readonly im: number } => {
  if (typeof val === 'number') {
    return Number.isFinite(val) ? { re: val, im: 0 } : { re: 0, im: 0 }
  }
  if (val && typeof val === 'object') {
    const re = typeof val.re === 'number' && Number.isFinite(val.re) ? val.re : 0
    const im = typeof val.im === 'number' && Number.isFinite(val.im) ? val.im : 0
    return { re, im }
  }
  return { re: 0, im: 0 }
}

const resolveOctantBoosts = (opts: {
  readonly theoremKey: string
  readonly moduleName: string
  readonly deps: readonly string[]
  readonly shard?: string
  readonly query?: string
  readonly searchIndex?: FusedSearchIndex
  readonly searchHits?: readonly FusedSearchHitSummary[]
}): {
  readonly boosts: readonly number[]
  readonly searchMatchedKeys: readonly string[]
  readonly waveSummary: AgentSuperpositionState['waveSummary']
} => {
  const wavesOut = nextWaves()
  const boost = new Array<number>(OCTANT_IDS.length).fill(0)
  const waveSlices = OCTANT_IDS.map((_, idx) => selectShard(wavesOut.steps, `${idx + 1}/8`).length)

  const matchedKeys = new Set<string>()
  let hits: readonly FusedSearchHitSummary[] = opts.searchHits ?? []
  if (!hits.length && opts.query && opts.query.trim()) {
    const searchRes = queryFusedPayloadSearch({
      q: opts.query,
      index: opts.searchIndex,
      limit: 12,
    })
    hits = searchRes.docs.map((doc) => ({
      id: String(doc.id ?? ''),
      slug: typeof doc.slug === 'string' ? doc.slug : undefined,
      score: typeof (doc as { searchScore?: unknown }).searchScore === 'number'
        ? (doc as { searchScore: number }).searchScore
        : typeof doc.priority === 'number'
          ? doc.priority / 10
          : 1,
    }))
  }
  for (const hit of hits) {
    matchedKeys.add(hit.slug || hit.id)
    let hashVal = 7
    for (let j = 0; j < hit.id.length; j += 1) {
      hashVal = (hashVal * 33 + hit.id.charCodeAt(j)) | 0
    }
    const oct = OCTANT_IDS[Math.abs(hashVal) % OCTANT_IDS.length]!
    const shard = SHARD_BY_OCTANT.get(oct)!
    boost[shard.index - 1] += Math.max(0.05, Math.min(2, hit.score))
  }

  for (let i = 0; i < opts.deps.length; i += 1) {
    const dep = opts.deps[i]!
    let hash = 11
    for (let j = 0; j < dep.length; j += 1) {
      hash = (hash * 31 + dep.charCodeAt(j)) >>> 0
    }
    boost[hash % OCTANT_IDS.length] += 0.35 / (1 + i * 0.25)
  }

  const targetShard = resolveShardSpec(undefined, opts.shard)
  if (targetShard) {
    boost[targetShard.index - 1] += 1.25
  }

  const role = resolveTorusRole(opts.moduleName) ?? resolveTorusRole(opts.theoremKey)
  if (role) {
    let roleHash = 3
    for (let j = 0; j < role.roleId.length; j += 1) {
      roleHash = (roleHash * 17 + role.roleId.charCodeAt(j)) >>> 0
    }
    boost[roleHash % OCTANT_IDS.length] += 0.45
  }

  for (let i = 0; i < OCTANT_IDS.length; i += 1) {
    boost[i] += waveSlices[i]! > 0 ? 0.12 : 0.02
  }

  return {
    boosts: boost,
    searchMatchedKeys: Array.from(matchedKeys).slice(0, MAX_DIRECTION_DEPS),
    waveSummary: {
      totalWaves: wavesOut.waves.length,
      firstWaveCount: wavesOut.waves[0] ?? 0,
      goal: wavesOut.steps.length,
    },
  }
}

const normalizeAmplitudes = (
  rawComplex: readonly { readonly re: number; readonly im: number }[],
): {
  readonly amplitudes: readonly OctantAmplitude[]
  readonly normSquared: number
  readonly normResidual: number
  readonly usedZeroNormFallback: boolean
} => {
  let maxAbs = 0
  const finiteComplex: { re: number; im: number }[] = []
  for (let i = 0; i < OCTANT_IDS.length; i += 1) {
    const c = rawComplex[i] ?? { re: 0, im: 0 }
    const re = Number.isFinite(c.re) ? c.re : 0
    const im = Number.isFinite(c.im) ? c.im : 0
    finiteComplex.push({ re, im })
    const aRe = Math.abs(re)
    const aIm = Math.abs(im)
    if (aRe > maxAbs) maxAbs = aRe
    if (aIm > maxAbs) maxAbs = aIm
  }

  let scaledNormSq = 0
  if (maxAbs > 0) {
    for (let i = 0; i < OCTANT_IDS.length; i += 1) {
      const sr = finiteComplex[i]!.re / maxAbs
      const si = finiteComplex[i]!.im / maxAbs
      scaledNormSq += sr * sr + si * si
    }
  }
  const scaledNorm = Math.sqrt(scaledNormSq)
  const normBelowTol = maxAbs <= 1 && maxAbs * maxAbs * scaledNormSq <= TORUS_NORM_TOLERANCE
  const usedZeroNormFallback =
    maxAbs === 0 || !Number.isFinite(scaledNorm) || scaledNorm === 0 || normBelowTol

  const built: OctantAmplitude[] = []
  let sumSq = 0
  for (let i = 0; i < OCTANT_IDS.length; i += 1) {
    const octant = OCTANT_IDS[i]!
    const shard = SHARD_BY_OCTANT.get(octant)!
    const raw = finiteComplex[i]!
    const re = usedZeroNormFallback ? UNIFORM_OCTANT_AMPLITUDE : (raw.re / maxAbs) / scaledNorm
    const im = usedZeroNormFallback ? 0 : (raw.im / maxAbs) / scaledNorm
    const probability = re * re + im * im
    sumSq += probability
    built.push({
      octant,
      index: shard.index,
      shard: shard.shard,
      pyramid: shard.pyramid,
      face: shard.face,
      re,
      im,
      magnitude: Math.sqrt(probability),
      probability,
      phaseRad: Math.atan2(im, re),
      workflow: shard.workflow,
      lane: shard.lane,
    })
  }

  return {
    amplitudes: built,
    normSquared: sumSq,
    normResidual: Math.abs(sumSq - 1),
    usedZeroNormFallback,
  }
}

const buildNextDirections = (
  amplitudes: readonly OctantAmplitude[],
  boosts: readonly number[],
  deps: readonly string[],
  wavesOrderedCount: number,
): readonly TorusDirectionRank[] => {
  const scored = amplitudes.map((amp, i) => {
    const waveCount = Math.max(
      0,
      Math.floor(wavesOrderedCount / OCTANT_IDS.length) +
        (i < wavesOrderedCount % OCTANT_IDS.length ? 1 : 0),
    )
    const depSlice = deps
      .filter((_, depIdx) => depIdx % OCTANT_IDS.length === i)
      .slice(0, MAX_DIRECTION_DEPS)
    const score = amp.probability * 0.7 + Math.min(1, boosts[i] ?? 0) * 0.3
    return { amp, score, waveCount, depSlice }
  })

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    if (b.amp.probability !== a.amp.probability) return b.amp.probability - a.amp.probability
    return a.amp.index - b.amp.index
  })

  return scored.map((entry, idx) => ({
    rank: idx + 1,
    octant: entry.amp.octant,
    shard: entry.amp.shard,
    pyramid: entry.amp.pyramid,
    face: entry.amp.face,
    probability: entry.amp.probability,
    score: entry.score,
    workflow: entry.amp.workflow,
    lane: entry.amp.lane,
    waveCount: entry.waveCount,
    recommendedDeps: entry.depSlice,
  }))
}

const prepareTorusContext = (opts: {
  readonly state?: AgentSuperpositionState
  readonly theoremKey?: string
  readonly productId?: string
  readonly moduleName?: string
  readonly roleId?: string
  readonly shard?: string
  readonly waveIndex?: number
  readonly query?: string
  readonly searchIndex?: FusedSearchIndex
  readonly searchHits?: readonly FusedSearchHitSummary[]
  readonly trustedNowMs?: number
  readonly clientInput?: Record<string, unknown>
}) => {
  if (opts.state) {
    const prevTickMs = assertValidQuantumTimestamp(opts.state.quantumTickMs, 'state-quantum-clock')
    const authClock = resolveAuthoritativeClock({
      trustedNowMs: opts.trustedNowMs,
      clientInput: opts.clientInput,
    })
    assertMonotonicQuantumTick(prevTickMs, authClock.nowMs)
    const theorem = opts.theoremKey || opts.productId || opts.roleId
      ? resolveTheoremEntry({
          theoremKey: opts.theoremKey ?? opts.state.theoremKey,
          productId: opts.productId,
          moduleName: opts.state.moduleName,
          roleId: opts.roleId,
          shard: opts.shard,
          waveIndex: opts.waveIndex,
        })
      : resolveTheoremEntry({ theoremKey: opts.state.theoremKey, moduleName: opts.state.moduleName })
    const teamRole = resolveTorusRole(theorem.module) ?? opts.state.teamRole
    const deps = theorem.deps.length ? theorem.deps.slice(0, MAX_DIRECTION_DEPS) : opts.state.deps
    const boostState = resolveOctantBoosts({
      theoremKey: theorem.key,
      moduleName: theorem.module,
      deps,
      shard: opts.shard,
      query: opts.query,
      searchIndex: opts.searchIndex,
      searchHits: opts.searchHits,
    })
    return { theorem, teamRole, deps, authClock, boostState }
  }

  const theorem = resolveTheoremEntry({
    theoremKey: opts.theoremKey,
    productId: opts.productId,
    moduleName: opts.moduleName,
    roleId: opts.roleId,
    shard: opts.shard,
    waveIndex: opts.waveIndex,
  })
  const teamRole = resolveTorusRole(theorem.module) ?? resolveTorusRole(theorem.key)
  const deps = theorem.deps.slice(0, MAX_DIRECTION_DEPS)
  const authClock = resolveAuthoritativeClock({
    trustedNowMs: opts.trustedNowMs,
    clientInput: opts.clientInput,
  })
  const boostState = resolveOctantBoosts({
    theoremKey: theorem.key,
    moduleName: theorem.module,
    deps,
    shard: opts.shard,
    query: opts.query,
    searchIndex: opts.searchIndex,
    searchHits: opts.searchHits,
  })
  return { theorem, teamRole, deps, authClock, boostState }
}

export function createAgentSuperposition(
  input: CreateAgentSuperpositionInput = {},
): AgentSuperpositionState {
  const { theorem, teamRole, deps, authClock, boostState } = prepareTorusContext({
    theoremKey: input.theoremKey,
    productId: input.productId,
    moduleName: input.moduleName,
    roleId: input.roleId,
    shard: input.shard,
    waveIndex: input.waveIndex,
    query: input.query,
    searchIndex: input.searchIndex,
    searchHits: input.searchHits,
    trustedNowMs: input.trustedNowMs,
    clientInput: input.clientInput,
  })

  const rawComplex: { re: number; im: number }[] = []
  let hasExplicitNonZeroWeight = false
  for (let i = 0; i < OCTANT_IDS.length; i += 1) {
    const octant = OCTANT_IDS[i]!
    const explicit = Array.isArray(input.weights)
      ? parseRawAmplitude(input.weights[i])
      : input.weights && !Array.isArray(input.weights)
        ? parseRawAmplitude(
            (input.weights as Partial<Record<DoubleTorusOctant, number | { re: number; im?: number }>>)[
              octant
            ],
          )
        : { re: 0, im: 0 }
    if (explicit.re * explicit.re + explicit.im * explicit.im > 0) {
      hasExplicitNonZeroWeight = true
    }
    rawComplex.push(explicit)
  }

  if (!hasExplicitNonZeroWeight && input.weights === undefined) {
    for (let i = 0; i < OCTANT_IDS.length; i += 1) {
      const b = boostState.boosts[i] ?? 0
      rawComplex[i] = { re: Math.max(0.25, b), im: 0 }
    }
  }

  const normalized = normalizeAmplitudes(rawComplex)
  const nextDirections = buildNextDirections(
    normalized.amplitudes,
    boostState.boosts,
    deps,
    boostState.waveSummary.goal,
  )
  const dominant = nextDirections[0]!
  const issuedStamp = stamp(authClock.nowMs)

  return {
    theorem: 'textbook_double_torus',
    agentId: input.agentId?.trim() || 'torus-agent',
    theoremKey: theorem.key,
    moduleName: theorem.module,
    teamRole,
    deps,
    step: 0,
    amplitudes: normalized.amplitudes,
    normSquared: normalized.normSquared,
    normResidual: normalized.normResidual,
    normalized: normalized.normResidual <= TORUS_NORM_TOLERANCE,
    usedZeroNormFallback: normalized.usedZeroNormFallback,
    dominantOctant: dominant.octant,
    dominantShard: dominant.shard,
    nextDirections,
    waveSummary: boostState.waveSummary,
    searchMatchedKeys: boostState.searchMatchedKeys,
    quantumTickMs: authClock.nowMs,
    quantumSeconds: authClock.nowSeconds,
    issuedAtStamp: issuedStamp,
    rejectedClientClockOverrides: authClock.rejectedClientClockOverrides,
    history: [
      {
        step: 0,
        dominantOctant: dominant.octant,
        dominantShard: dominant.shard,
        normSquared: normalized.normSquared,
        quantumTickMs: authClock.nowMs,
        stamp: issuedStamp,
      },
    ],
  }
}

export function stepDoubleTorusNavigation(
  state: AgentSuperpositionState,
  input: StepDoubleTorusInput = {},
): AgentSuperpositionState {
  const { theorem, teamRole, deps, authClock, boostState } = prepareTorusContext({
    state,
    theoremKey: input.theoremKey,
    productId: input.productId,
    roleId: input.roleId,
    shard: input.shard,
    waveIndex: input.waveIndex,
    query: input.query,
    searchIndex: input.searchIndex,
    searchHits: input.searchHits,
    trustedNowMs: input.trustedNowMs,
    clientInput: input.clientInput,
  })

  const phaseStep =
    typeof input.phaseStepRad === 'number' && Number.isFinite(input.phaseStepRad)
      ? input.phaseStepRad
      : Math.PI / 8
  const coupling =
    typeof input.couplingStrength === 'number' && Number.isFinite(input.couplingStrength)
      ? Math.max(0, Math.min(0.45, input.couplingStrength))
      : 0.22

  const targetShard = resolveShardSpec(input.targetOctant, input.shard, input.waveIndex)
  const targetIdx = targetShard ? targetShard.index - 1 : -1

  // Double-torus unitary-like neighbor coupling (4-cycle per pyramid + polar bridge N_k <-> S_k)
  const evolved: { re: number; im: number }[] = []
  for (let i = 0; i < OCTANT_IDS.length; i += 1) {
    const self = state.amplitudes[i] ?? { re: UNIFORM_OCTANT_AMPLITUDE, im: 0 }
    const pyramidOffset = i < 4 ? 0 : 4
    const localIdx = i % 4
    const prevIdx = pyramidOffset + ((localIdx + 3) % 4)
    const nextIdx = pyramidOffset + ((localIdx + 1) % 4)
    const polarIdx = i < 4 ? i + 4 : i - 4

    const prevAmp = state.amplitudes[prevIdx]!
    const nextAmp = state.amplitudes[nextIdx]!
    const polarAmp = state.amplitudes[polarIdx]!

    const neighborRe = (prevAmp.re + nextAmp.re + polarAmp.re * 0.5) / 2.5
    const neighborIm = (prevAmp.im + nextAmp.im + polarAmp.im * 0.5) / 2.5

    const targetGain =
      i === targetIdx ? 1.45 : 1 + Math.min(0.6, (boostState.boosts[i] ?? 0) * 0.25)
    const mixedRe = ((1 - coupling) * self.re + coupling * neighborRe) * targetGain
    const mixedIm = ((1 - coupling) * self.im + coupling * neighborIm) * targetGain

    const theta = phaseStep * ((i % 4) + 1) * 0.25
    const cosT = Math.cos(theta)
    const sinT = Math.sin(theta)
    evolved.push({
      re: mixedRe * cosT - mixedIm * sinT,
      im: mixedRe * sinT + mixedIm * cosT,
    })
  }

  const normalized = normalizeAmplitudes(evolved)
  const nextDirections = buildNextDirections(
    normalized.amplitudes,
    boostState.boosts,
    deps,
    boostState.waveSummary.goal,
  )
  const dominant = nextDirections[0]!
  const nextStep = state.step + 1
  const nextStamp = stamp(authClock.nowMs)

  const nextHistory = [
    ...state.history.slice(-(MAX_HISTORY_ENTRIES - 1)),
    {
      step: nextStep,
      dominantOctant: dominant.octant,
      dominantShard: dominant.shard,
      normSquared: normalized.normSquared,
      quantumTickMs: authClock.nowMs,
      stamp: nextStamp,
    },
  ]

  return {
    theorem: 'textbook_double_torus',
    agentId: state.agentId,
    theoremKey: theorem.key,
    moduleName: theorem.module,
    teamRole,
    deps,
    step: nextStep,
    amplitudes: normalized.amplitudes,
    normSquared: normalized.normSquared,
    normResidual: normalized.normResidual,
    normalized: normalized.normResidual <= TORUS_NORM_TOLERANCE,
    usedZeroNormFallback: normalized.usedZeroNormFallback,
    dominantOctant: dominant.octant,
    dominantShard: dominant.shard,
    nextDirections,
    waveSummary: boostState.waveSummary,
    searchMatchedKeys: boostState.searchMatchedKeys,
    quantumTickMs: authClock.nowMs,
    quantumSeconds: authClock.nowSeconds,
    issuedAtStamp: nextStamp,
    rejectedClientClockOverrides: Array.from(
      new Set([...state.rejectedClientClockOverrides, ...authClock.rejectedClientClockOverrides]),
    ),
    history: nextHistory,
  }
}

export function collapseAgentSuperposition(
  state: AgentSuperpositionState,
  input: CollapseAgentSuperpositionInput = {},
): CollapsedSuperpositionResult {
  const { authClock, boostState } = prepareTorusContext({
    state,
    shard: input.shard,
    waveIndex: input.waveIndex,
    query: input.query,
    searchIndex: input.searchIndex,
    trustedNowMs: input.trustedNowMs,
    clientInput: input.clientInput,
  })

  const normalized = normalizeAmplitudes(state.amplitudes)
  const ranked = buildNextDirections(
    normalized.amplitudes,
    boostState.boosts,
    state.deps,
    boostState.waveSummary.goal,
  )

  const preferredShard = resolveShardSpec(input.preferOctant, input.shard, input.waveIndex)
  const chosen = preferredShard
    ? ranked.find((entry) => entry.octant === preferredShard.octant) ?? ranked[0]!
    : ranked[0]!

  let probabilityMass = 0
  let shannonBits = 0
  for (const amp of normalized.amplitudes) {
    const p = amp.probability
    probabilityMass += p
    if (p > 0) shannonBits -= p * Math.log2(p)
  }

  return {
    theorem: 'textbook_double_torus',
    agentId: state.agentId,
    theoremKey: state.theoremKey,
    moduleName: state.moduleName,
    teamRole: state.teamRole,
    deps: state.deps,
    step: state.step,
    collapsedOctant: chosen.octant,
    collapsedShard: chosen.shard,
    collapsedPyramid: chosen.pyramid,
    collapsedFace: chosen.face,
    collapsedProbability: chosen.probability,
    probabilityMass,
    normResidual: Math.abs(probabilityMass - 1),
    shannonInformationBits: Math.max(0, shannonBits),
    nextDirections: ranked,
    waveSummary: boostState.waveSummary,
    quantumTickMs: authClock.nowMs,
    quantumSeconds: authClock.nowSeconds,
    collapsedAtStamp: stamp(authClock.nowMs),
    rejectedClientClockOverrides: Array.from(
      new Set([...state.rejectedClientClockOverrides, ...authClock.rejectedClientClockOverrides]),
    ),
  }
}

export function navigateDoubleTorusBidirectional(input: {
  readonly theoremKey?: string
  readonly productId?: string
  readonly roleId?: string
  readonly moduleName?: string
  readonly octant?: DoubleTorusOctant
  readonly shard?: string
  readonly waveIndex?: number
} = {}): BidirectionalTorusRoute {
  const theorem = resolveTheoremEntry({
    theoremKey: input.theoremKey,
    productId: input.productId,
    moduleName: input.moduleName,
    roleId: input.roleId,
    shard: input.shard ?? input.octant,
    waveIndex: input.waveIndex,
  })
  const productId = uuid(canonicalText({ theorem: theorem.key }))
  const role = resolveTorusRole(theorem.key) ?? resolveTorusRole(theorem.module)
  const wavesOut = nextWaves()
  let shardSpec = resolveShardSpec(input.octant, input.shard, input.waveIndex)
  if (!shardSpec) {
    const shards = getTorusShards()
    const thmPos = THEOREMS.findIndex((t) => t.key === theorem.key)
    const octIdx = thmPos >= 0
      ? thmPos % shards.length
      : productId.charCodeAt(0) % shards.length
    shardSpec = shards[octIdx]!
  }
  const waveIndex = typeof input.waveIndex === 'number' && Number.isFinite(input.waveIndex) && input.waveIndex >= 0
    ? Math.floor(input.waveIndex) % Math.max(1, wavesOut.waves.length)
    : (shardSpec.index - 1) % Math.max(1, wavesOut.waves.length)
  const waveTheorems = selectShard(THEOREMS, shardSpec.shard).map((t) => t.key).slice(0, MAX_DIRECTION_DEPS)

  return {
    theorem: 'textbook_double_torus',
    theoremKey: theorem.key,
    productId,
    moduleName: theorem.module,
    role,
    octant: shardSpec.octant,
    shard: shardSpec.shard,
    pyramid: shardSpec.pyramid,
    face: shardSpec.face,
    workflow: shardSpec.workflow,
    lane: shardSpec.lane,
    waveIndex,
    waveTotal: wavesOut.waves.length,
    waveTheorems,
    deps: theorem.deps.slice(0, MAX_DIRECTION_DEPS),
  }
}

export const QPU_HARDWARE_LANES = [
  {
    id: 'qpu-willow',
    category: 'quantum-processor',
    parallelism: 105,
    unit: 'qubits',
    tokenCostPerOp: LEAN_REGISTER,
    theorem: 'textbook_double_torus',
    cnsaProfile: 'CNSA-2.0',
    browserSupported: true,
    workerSupported: true,
    nodeSupported: true,
  },
  {
    id: 'gpu-webgpu',
    category: 'gpu-shader',
    parallelism: 256,
    unit: 'workgroups',
    tokenCostPerOp: 4,
    theorem: 'textbook_double_torus',
    cnsaProfile: 'CNSA-2.0',
    browserSupported: true,
    workerSupported: true,
    nodeSupported: false,
  },
  {
    id: 'tpu-workers-ai',
    category: 'tpu-matrix',
    parallelism: 128,
    unit: 'tensor-cores',
    tokenCostPerOp: 8,
    theorem: 'textbook_google_one_door',
    cnsaProfile: 'CNSA-2.0',
    browserSupported: false,
    workerSupported: true,
    nodeSupported: true,
  },
  {
    id: 'npu-tpm-nv',
    category: 'neural-security-enclave',
    parallelism: 64,
    unit: 'lanes',
    tokenCostPerOp: 6,
    theorem: 'textbook_qfs_payload_bytes',
    cnsaProfile: 'CNSA-2.0',
    browserSupported: true,
    workerSupported: true,
    nodeSupported: true,
  },
  {
    id: 'wasm-simd',
    category: 'vector-simd',
    parallelism: 16,
    unit: 'f32x4',
    tokenCostPerOp: 2,
    theorem: 'textbook_capacity_conserved',
    cnsaProfile: 'CNSA-2.0',
    browserSupported: true,
    workerSupported: true,
    nodeSupported: true,
  },
  {
    id: 'cpu-node',
    category: 'scalar-fallback',
    parallelism: 8,
    unit: 'octant-workers',
    tokenCostPerOp: 1,
    theorem: 'textbook_commit_green',
    cnsaProfile: 'CNSA-2.0',
    browserSupported: true,
    workerSupported: true,
    nodeSupported: true,
  },
] as const

export type QpuHardwareLaneId = (typeof QPU_HARDWARE_LANES)[number]['id']

export function dispatchHardwareCompute(input: {
  readonly task?: string
  readonly preferredLanes?: readonly QpuHardwareLaneId[]
  readonly availableCapabilities?: readonly QpuHardwareLaneId[]
  readonly theoremKey?: string
  readonly octant?: DoubleTorusOctant
  readonly shard?: string
  readonly state?: AgentSuperpositionState
  readonly units?: number
  readonly trustedNowMs?: number
  readonly clientInput?: Record<string, unknown>
} = {}) {
  const authClock = resolveAuthoritativeClock({
    trustedNowMs: input.trustedNowMs,
    clientInput: input.clientInput,
  })
  const units = typeof input.units === 'number' && Number.isFinite(input.units) && input.units >= 1
    ? Math.trunc(input.units)
    : 1
  const allowedSet = new Set(QPU_HARDWARE_LANES.map((l) => l.id))
  const requestedIds = (input.preferredLanes?.length
    ? input.preferredLanes
    : input.availableCapabilities?.length
      ? input.availableCapabilities
      : QPU_HARDWARE_LANES.map((l) => l.id)
  ).filter((id): id is QpuHardwareLaneId => allowedSet.has(id))
  const selectedLanes = requestedIds.length
    ? QPU_HARDWARE_LANES.filter((l) => requestedIds.includes(l.id))
    : [...QPU_HARDWARE_LANES]
  const nonCpuLanes = selectedLanes.filter((l) => l.id !== 'cpu-node')
  const primaryLane = nonCpuLanes[0] ?? selectedLanes[0]!
  const route = navigateDoubleTorusBidirectional({
    theoremKey: input.theoremKey,
    octant: input.octant,
    shard: input.shard,
  })
  const superposition = input.state ?? createAgentSuperposition({
    theoremKey: route.theoremKey,
    shard: route.shard,
    query: input.task,
    trustedNowMs: authClock.nowMs,
    clientInput: input.clientInput,
  })
  const assignments = selectedLanes.map((lane, index) => {
    const amp = superposition.amplitudes[index % superposition.amplitudes.length]!
    const tokenCost = lane.tokenCostPerOp * units
    return {
      laneId: lane.id,
      category: lane.category,
      parallelism: lane.parallelism,
      unit: lane.unit,
      octant: amp.octant,
      shard: amp.shard,
      theorem: lane.theorem,
      tokenCost,
      coinCost: tokenCost / LEAN_REGISTER,
    }
  })
  const totalTokenCost = assignments.reduce((sum, a) => sum + a.tokenCost, 0)
  return {
    phase: 'qpu-hardware-dispatch' as const,
    task: input.task?.trim() || 'qpu-superposition-compute',
    theoremKey: route.theoremKey,
    primaryLane: primaryLane.id,
    cpuOnly: selectedLanes.every((l) => l.id === 'cpu-node'),
    activeLanesCount: selectedLanes.length,
    acceleratorCount: nonCpuLanes.length,
    activeHardwareLanes: selectedLanes.map((l) => l.id),
    assignments,
    totalTokenCost,
    totalCoinCost: totalTokenCost / LEAN_REGISTER,
    superposition,
    quantumClock: authClock,
    receipt: uuid(canonicalText({
      phase: 'qpu-hardware-dispatch',
      task: input.task ?? 'default',
      lanes: selectedLanes.map((l) => l.id),
      tick: authClock.monotonicTick,
    })),
    holds: selectedLanes.length > 0 && Math.abs(superposition.normSquared - 1) <= TORUS_NORM_TOLERANCE,
  }
}
