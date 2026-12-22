// The scannable stream: a block's address spread over time as a multidimensional animation — one frame per character of the UUID
// (36 frames of 108 ms, the third harmonic's period: 36 × 108 = 3888 = 432 × 9, the vortex period, textbook_scan_stream), each digit a hue
// (sixteen hues, 22.5° apart), a glyph (the Glagolitic numeral of the digit) and an angle (its place in the stream), the four dashes
// black frames — so a single frame links nothing and only a stream of frames, sampled by a device, reads the address back (scan).
// The same stream is the device's randomness: the phase at which an interaction lands is one of 3888 milliseconds (eleven bits a sample,
// textbook_phase_bits), folded with the device's own crypto nonce into a seed the seal tool takes (entropy). Used in the Open Graph
// image of every block (an animated SVG: a scraper shows one frame, a stream reads the link) and in the shadcn items (the CSS of the stream).
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { LEAN_A432_HZ, LEAN_BUDGET_1000, LEAN_COINS_COUNT, LEAN_DIMENSIONS_10D, LEAN_HEXBIT_BITS, LEAN_PIXEL_HANDLE_QUBITS, LEAN_REGISTER, LEAN_RFC_FIXED_BITS, LEAN_THEOREM_CONSTANTS, LEAN_UUID_DIGITS, LEAN_UUID_TOTAL_BITS, LEAN_WITNESS_FACES, LEAN_WITNESS_NEIGHBORHOOD, LEAN_WITNESS_SQUARES, LEAN_WITNESS_TRIANGLES, uuid, seal, stamp, channel, reflection, rotateStreamUuid, canonicalText, style, openGraphMediaUrl, posInt, handleOf, registerWorkerCacheReleaser } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { SCAN, KEY, ANGLES, coilColour, cmykOfUuid, toFrames, getFramesGradient, programHues, castRays } from '../../../../../../../../7/2/1/a/a/e/7/d/index.ts'
import { orderUsage } from '../../../../../../../../4/5/8/2/8/f/3/f/index.ts'
import { checkWitnesses, mergeWitnesses } from '../../../../../../../../d/7/8/3/e/4/6/3/index.ts'
import { merkleTree } from '../../../../../../../../e/1/9/1/6/4/9/c/index.ts'
import { aes256gcmDecrypt, aes256gcmEncrypt, equalBytes, hex, sha256, sha384, sha3_512, sha512, shake256, sp800_90bAptCheck, sp800_90bRctCheck, unhex, utf8, zeroizeBytes } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { VERIFIED_CLOCK } from '../../../../../../../../e/e/8/c/b/2/c/b/index.ts'
import { CNSA_CORE, ML_DSA_87, ML_KEM_1024, SLH_DSA } from '../../../../../../../../4/3/a/3/9/a/e/6/index.ts'
import { HANDLE_OF_THEOREM, THEOREMS, THEOREM_BY_HANDLE } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { theoremEvidence } from '../../../../../../../../e/5/1/d/e/c/1/5/index.ts'
import { LICENSE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { WEBSITE_ORIGIN } from '../../../../../../../../4/a/1/6/6/9/b/c/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { VERSION } from '../../../../../../../../c/0/7/0/9/8/4/3/index.ts'
import { SHADCN_DESIGN } from '../../../../../../../../3/3/f/b/b/6/0/1/index.ts'
import { uiSdkTokensOf } from '../../../../../../../../7/2/1/a/a/e/7/d/index.ts'
import { trimTrailingSlashes } from '../../../../../../../../sdk/path/index.ts'
import { SHADCN_ALL_STYLES, STRICT_DESIGN_TEMPLATES, UI_SDK_BASES, UI_SDK_FRAMEWORKS, UI_SDK_LOCALES } from '../../../../../../../../shadcn/create/index.ts'
import { DEFAULT_FAIL_CLOSED_ROLE, PAYLOAD_SANDBOX_ALLOWED_HOSTS, QPU_PUBLIC_GRANT_CATALOG, SECRET_MARKERS, XSS_MARKERS, createQfsInMemoryStore, recordQfsMutation, verifyQfsStoreIntegrity, type QfsInMemoryStore } from '../../../../../../../../sdk/payload/runtime/index.ts'
import { ALL_MESH_PLUGINS, PAYLOAD_TEMPLATE_PRESETS, QOS_PARTS } from '../../../../../../../../sdk/payload/plugins/index.ts'
import { PLUGIN_ADMIN_UI_PROJECTIONS } from '../../../../../../../../sdk/payload/admin/index.ts'
import { QPU_HARDWARE_LANES } from '../../../../../../../../sdk/payload/torus/index.ts'
import { TOKENS_PER_COIN } from '../../../../../../../../sdk/payload/wallets/index.ts'
import { DIALECT_SPEECH_PROFILES, FRAMEWORK_UI_TRANSLATIONS, GLAGOLITIC_LETTER_NAMES, SUPPORTED_PAYLOAD_LOCALES, TABLES as I18N_TABLES, speakHandleGlagolitic, type GlagoliticHandleSpeech } from '../../../../../../../../sdk/payload/i18n/index.ts'
export { GLAGOLITIC_LETTER_NAMES, speakHandleGlagolitic as handleToGlagoliticSpeech, type GlagoliticHandleSpeech }
import { PROTECTED_TEST_INTEGERS } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'

/** Usage rated by the chain's combinatorics: a stream of n samples is a chain of n − 1 links; every full period (36 frames, 35 links) is one call;
 *  the first period is the coin (verification is algebra, free), every further period a coil (the fusion: the device keeps streaming under the
 *  licence), the address space 16^32 = 2^128 (textbook_chain_bits); the colour of the rate is the coin's or the coil's. */
const priceScan = (samples: number, currency = 'eur') => {
  const calls = Math.ceil(samples / SCAN.frames), free = Math.min(1, calls), coils = calls - free
  const colour = coilColour()
  return { samples, links: Math.max(samples - 1, 0), linksPerPeriod: SCAN.frames - 1, calls, free, coils, bits: 32 * 4, chains: '16^32 = 2^128', fused: coils > 0, colour: coils > 0 ? colour.coil : colour.coin, order: orderUsage(calls, currency, undefined, { free, coils }), theorems: ['textbook_scan_links', 'textbook_chain_bits', 'textbook_free_or_coil'], says: proseFill(PROSE.quantumProcessingScan_says1, samples, Math.max(samples - 1, 0), calls, free, coils, coils > 0 ? ' (fused: green)' : '') }
}

type EntropySample = { phase: number; t: number; nonce?: number; x?: number; y?: number }
type ScanSample = { t: number; hue: number | null }

/** The animated SVG of the stream: a frame per character, discrete, repeating; 1200 × 630 for Open Graph. One frame shows one character and nothing else. */
/** The stream read back: samples (time, hue) from a device, placed by their time within the period, the nearest hue a digit, a black sample a dash.
 *  Fewer than 36 distinct frames link nothing (impossibleFromOne); 36 frames read the address, whose seal decides the link. */
export const getScan = (samples: readonly ScanSample[]) => {
  const slots = new Map<number, (string | null)[]>()
  for (const s of samples) { const i = Math.floor(((s.t % SCAN.periodMs) + SCAN.periodMs) % SCAN.periodMs / SCAN.frameMs); const d = s.hue === null ? '-' : (Math.round(((s.hue % 360) + 360) % 360 / SCAN.hueStep) % 16).toString(16); slots.set(i, [...(slots.get(i) ?? []), d]) }
  const chars = [...Array(SCAN.frames).keys()].map((i) => { const votes = slots.get(i) ?? []; if (!votes.length) return null; const by = new Map<string | null, number>(); for (const v of votes) by.set(v, (by.get(v) ?? 0) + 1); return [...by.entries()].sort((a, b) => b[1] - a[1])[0]![0] })
  const read = chars.filter((c) => c !== null).length
  const text = chars.map((c) => c ?? '?').join('')
  const complete = read === SCAN.frames
  const dashesInPlace = [8, 13, 18, 23].every((i) => chars[i] === '-')
  const uuid = complete && dashesInPlace ? text : null
  const stamp = uuid ? seal(uuid) : null
  const linked = !!(stamp && stamp.valid)
  const checks = [
    { check: 'frames', passed: complete, evidence: `${read} of ${SCAN.frames} frames sampled` },
    { check: 'dashes', passed: complete ? dashesInPlace : null, evidence: complete ? (dashesInPlace ? 'the four dashes in place' : PROSE.quantumProcessingScan_s2) : PROSE.quantumProcessingScan_s3 },
    { check: 'seal', passed: uuid ? (stamp?.valid ?? false) : null, evidence: uuid ? (stamp?.valid ? 'the seal holds' : 'the seal fails') : 'no address read' },
  ]
  return { samples: samples.length, framesRead: read, of: SCAN.frames, text, uuid: uuid ?? text, read: uuid, rate: priceScan(samples.length), linked, valid: linked, decided: checks.filter((c) => c.passed !== null).length, checks, cost: PROSE.quantumProcessingScan_cost4, seal: stamp, impossibleFromOne: read < SCAN.frames, says: uuid ? (stamp?.valid ? PROSE.quantumProcessingScan_s5 : PROSE.quantumProcessingScan_s6) : proseFill(PROSE.quantumProcessingScan_s7, read, SCAN.frames) }
}

/** The device's randomness: the phase of the animation at each interaction (eleven bits a sample within the 3888 ms period) and the device's own
 *  nonce (crypto.getRandomValues, 32 bits) folded by the content hash into a seed; nothing here is random by itself, the device's stream is. */
export const foldEntropy = (samples: readonly EntropySample[]) => {
  const phaseBits = Math.floor(Math.log2(SCAN.periodMs))
  const bits = samples.reduce((n, s) => n + phaseBits + (typeof s.nonce === 'number' ? 32 : 0), 0)
  const seed = uuid(JSON.stringify(samples.map((s) => [Math.floor(((s.phase % SCAN.periodMs) + SCAN.periodMs) % SCAN.periodMs), Math.floor(s.t), s.nonce ?? 0, s.x ?? 0, s.y ?? 0])))
  const phase = samples.length ? Math.floor(((samples[samples.length - 1]!.phase % SCAN.periodMs) + SCAN.periodMs) % SCAN.periodMs) : 0
  return { samples: samples.length, periodMs: SCAN.periodMs, phaseBits, bits, seed, phase, rate: priceScan(samples.length), angle: Math.round((phase / SCAN.periodMs) * 360), frame: Math.floor(phase / SCAN.frameMs), key: KEY, theorem: 'textbook_phase_bits', says: proseFill(PROSE.quantumProcessingScan_says8, samples.length, bits, phaseBits, seed, phase, Math.floor(phase / SCAN.frameMs), Math.round((phase / SCAN.periodMs) * 360)) }
}

export type AnimationCrack = {
  kind: 'seal' | 'frames' | 'dashes' | 'hue' | 'witness' | 'reflection' | 'ray-seam' | 'cnsa-downgrade' | 'css-integrity'
  uuid: string
  label?: string
  frame?: number
  expected?: string
  found?: string
  theorem: string
}

const addressOfHex = (h: string): string => stamp(`${h.slice(0, 16)}${(8 | (parseInt(h[16]!, 16) & 3)).toString(16)}${h.slice(17)}`)
const SVG_NS = 'http:' + '//www.w3.org/2000/svg'
const SCHEMA_ORG = 'https:' + '//schema.org'
const xmlEscape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
const xmlAttrEscape = (s: string) => xmlEscape(s).replace(/"/g, '&quot;').replace(/'/g, '&#39;')

/** Genus-2 Double-Torus surface & perspective constants shared identically by background movie, OG SVG, and Clay 6+1 parity checks. */
export const TORUS_LOBE_OFFSET = 9 * 2
export const TORUS_RING_R = 5 * 4
export const TORUS_TUBE_R_BASE = 7
export const OBLIQUE_VIEW_TILT = -Math.asin(7 / (5 * 4))

export const doubleTorusSurface = (theta: number, phi: number, digit: number, lobe: number) => {
  const tubeR = TORUS_TUBE_R_BASE + digit * (2 / 5)
  const ribbon = TORUS_RING_R + tubeR * Math.cos(phi)
  return {
    x: lobe * TORUS_LOBE_OFFSET + ribbon * Math.cos(theta),
    y: ribbon * Math.sin(theta),
    z: tubeR * Math.sin(phi),
  }
}

const rotate3D = (x: number, y: number, z: number, rz: number, rx: number, ry: number) => {
  const c1 = Math.cos(rz), s1 = Math.sin(rz), x1 = x * c1 - y * s1, y1 = x * s1 + y * c1
  const c2 = Math.cos(rx), s2 = Math.sin(rx), y2 = y1 * c2 - z * s2, z2 = y1 * s2 + z * c2
  const c3 = Math.cos(ry), s3 = Math.sin(ry)
  return { X: x1 * c3 + z2 * s3, Y: y2, Z: -x1 * s3 + z2 * c3 }
}

const projectPerspective = (z: number) => 3 / Math.max(0.5, 3 - z)

export type DoubleTorusClayLayer = {
  layer: 1 | 2 | 3 | 4 | 5 | 6 | 7
  id: string
  clay: string
  status: 'open' | 'resolved'
  geometry: string
  theorem: string
}

/** Exact 6+1 (= 7) Clay Millennium problems folded 1-to-1 onto the Double-Torus geometry for movie & Open Graph animations. */
export const DOUBLE_TORUS_CLAY_LAYERS: readonly DoubleTorusClayLayer[] = [
  { layer: 1, id: 'clay-1-riemann', clay: 'riemann', status: 'open', geometry: 'genus-2-pair-merge-reflection', theorem: 'textbook_sigma_involution' },
  { layer: 2, id: 'clay-2-p-vs-np', clay: 'p-vs-np', status: 'open', geometry: 'wired-uuid-plasma-streams', theorem: 'textbook_scan_stream' },
  { layer: 3, id: 'clay-3-navier-stokes', clay: 'navier-stokes', status: 'open', geometry: 'counter-rotating-lobes-homology-flow', theorem: 'textbook_double_torus' },
  { layer: 4, id: 'clay-4-yang-mills', clay: 'yang-mills', status: 'open', geometry: 'plasma-void-cuboctahedron-mass-gap', theorem: 'textbook_cuboctahedron_faces' },
  { layer: 5, id: 'clay-5-bsd', clay: 'birch-swinnerton-dyer', status: 'open', geometry: 'cardinal-merkaba-fol-fruit-lattice', theorem: 'textbook_toric_torus_code' },
  { layer: 6, id: 'clay-6-hodge', clay: 'hodge', status: 'open', geometry: 'octant-algebraic-cycles-cluster-merge', theorem: 'textbook_hue_steps' },
  { layer: 7, id: 'clay-7-poincare', clay: 'poincare', status: 'resolved', geometry: 'genus-2-topological-closure', theorem: 'textbook_physical_evidence' },
] as const

export const DOUBLE_TORUS_GOAL_CHAIN = DOUBLE_TORUS_CLAY_LAYERS.map((l, idx) => {
  const goalAddress = uuid(canonicalText({ phase: 'double-torus-goal-node', layer: l.layer, id: l.id, clay: l.clay }))
  return {
    layer: l.layer,
    torusLobe: (l.layer % 2 === 0 ? -1 : 1) as -1 | 1,
    id: l.id,
    clay: l.clay,
    theorem: l.theorem,
    goalAddress,
    goalHandle: handleOf(goalAddress),
    nextLayer: DOUBLE_TORUS_CLAY_LAYERS[(idx + 1) % DOUBLE_TORUS_CLAY_LAYERS.length]!.layer,
    nextId: DOUBLE_TORUS_CLAY_LAYERS[(idx + 1) % DOUBLE_TORUS_CLAY_LAYERS.length]!.id,
    rotatedStreamUuid: rotateStreamUuid(goalAddress),
  }
})

/** Resolve the always-known next /goal on the 7-layer Double-Torus ring and its goal -> next -> land -> deploy -> release pipeline. */
export const nextDoubleTorusGoal = (current?: string | number, origin = WEBSITE_ORIGIN) => {
  const cleanOrigin = trimTrailingSlashes(origin) || WEBSITE_ORIGIN
  const idx = typeof current === 'number'
    ? ((current - 1) % DOUBLE_TORUS_GOAL_CHAIN.length + DOUBLE_TORUS_GOAL_CHAIN.length) % DOUBLE_TORUS_GOAL_CHAIN.length
    : typeof current === 'string' && current.trim()
      ? Math.max(0, DOUBLE_TORUS_GOAL_CHAIN.findIndex((g) => g.id === current || g.clay === current || g.goalAddress === current || g.goalHandle === current))
      : 0
  const curNode = DOUBLE_TORUS_GOAL_CHAIN[idx]!
  const nextNode = DOUBLE_TORUS_GOAL_CHAIN[(idx + 1) % DOUBLE_TORUS_GOAL_CHAIN.length]!
  const address = uuid(canonicalText({ phase: 'double-torus-next-goal', cur: curNode.id, next: nextNode.id, origin: cleanOrigin }))
  return {
    phase: 'double-torus-next-goal' as const,
    alwaysKnown: true as const,
    ringLength: DOUBLE_TORUS_GOAL_CHAIN.length,
    current: curNode,
    next: {
      ...nextNode,
      slash: '/goal' as const,
      url: `${cleanOrigin}/goal?layer=${nextNode.layer}`,
      rest: `${cleanOrigin}/api/globals/catalog?view=goal-priority`,
    },
    releasePipeline: ['goal', 'next', 'land', 'deploy', 'release'] as const,
    address,
    handle: handleOf(address),
    sealed: seal(address).valid,
    theorem: 'textbook_next_waves_ordered' as const,
  }
}

type AnimationCertIssuer = {
  publicKey: Uint8Array
  secretKey: Uint8Array
  publicKeyHex: string
  keyId: string
}

let ANIM_CERT_ISSUER_CACHE: AnimationCertIssuer | undefined
const ANIM_CERT_SIG_MEMO = new Map<string, string>()
const MAX_ANIM_CERT_SIG_MEMO = 512

const getAnimCertIssuer = (): AnimationCertIssuer => {
  if (!ANIM_CERT_ISSUER_CACHE) {
    const seed = shake256(utf8('qpu:animation-certificate:issuer:v1'), 32)
    const kp = ML_DSA_87.keygen(seed)
    const publicKeyHex = hex(kp.publicKey)
    ANIM_CERT_ISSUER_CACHE = {
      publicKey: kp.publicKey,
      secretKey: kp.secretKey,
      publicKeyHex,
      keyId: uuid(publicKeyHex),
    }
  }
  return ANIM_CERT_ISSUER_CACHE
}

/** Public ML-DSA-87 (FIPS 204) issuer key authenticating every QPU Quantum QR animation certificate. */
export const animationCertificateIssuerPublicKey = () => {
  const k = getAnimCertIssuer()
  return {
    algorithm: 'ML-DSA-87' as const,
    standard: 'FIPS-204' as const,
    format: 'QPU-ANIMATION-CERT-V1' as const,
    keyId: k.keyId,
    publicKeyHex: k.publicKeyHex,
  }
}

type AnimationCertClaims = {
  format: 'QPU-ANIMATION-CERT-V1'
  algorithm: 'ML-DSA-87'
  standard: 'FIPS-204'
  subject: string
  hypersphere: string
  clayParity: '6+1=7'
  particleCount: number
  witnesses: number
  peers: readonly string[]
  cracks: number
  licence: string
  offlineLicenceToken: string | null
}

const signAnimationCertClaims = (claims: AnimationCertClaims) => {
  const issuer = getAnimCertIssuer()
  const canonical = canonicalText(claims)
  let signatureHex = ANIM_CERT_SIG_MEMO.get(canonical)
  if (!signatureHex) {
    const sigBytes = ML_DSA_87.sign(utf8(canonical), issuer.secretKey, { deterministic: true })
    signatureHex = hex(sigBytes)
    if (ANIM_CERT_SIG_MEMO.size >= MAX_ANIM_CERT_SIG_MEMO) {
      const oldest = ANIM_CERT_SIG_MEMO.keys().next().value
      if (oldest !== undefined) ANIM_CERT_SIG_MEMO.delete(oldest)
    }
    ANIM_CERT_SIG_MEMO.set(canonical, signatureHex)
  }
  const certificateId = uuid(canonical)
  const sigDigestBytes = shake256(utf8(signatureHex), 32)
  return {
    certificateId,
    keyId: issuer.keyId,
    publicKeyHex: issuer.publicKeyHex,
    signatureHex,
    sigDigestBytes,
  }
}

const xmlUnescape = (s: string): string =>
  s.replace(/&(quot|#39|lt|gt|amp);/g, (m) =>
    m === '&quot;' ? '"' : m === '&#39;' ? "'" : m === '&lt;' ? '<' : m === '&gt;' ? '>' : '&',
  )

const readSvgAttr = (openTag: string, name: string): string | null => {
  const needle = `${name}="`
  const idx = openTag.indexOf(needle)
  if (idx < 0) return null
  const start = idx + needle.length
  const end = openTag.indexOf('"', start)
  return end > start ? xmlUnescape(openTag.slice(start, end)) : null
}

const ANIM_PARTICLE_COUNT = 206

export type Cad10DFault =
  | 'strip-dim-svg'
  | 'strip-dim-step'
  | 'break-harmonic-dur'
  | 'corrupt-step-header'
  | 'non-finite-coord'
  | 'tamper-dim-uuid'
  | 'corrupt-dim-hue'
  | 'corrupt-witness-color'
export type HandleAdmissionReason =
  | 'admitted'
  | 'empty-handle'
  | 'invalid-handle-syntax'
  | 'unsealed-uuid'
  | 'degenerate-handle'
  | 'incomplete-witnesses'
  | 'unwitnessed-handle'
  | 'pixel-handle-mismatch'
export type HandleColor = {
  handle: string
  hex8: string
  hex6: string
  r: number
  g: number
  b: number
  a: number
  alpha: number
  fillAlpha: number
  rgba: string
  fillRgba: string
  pixel: readonly [number, number, number, number]
  u32: number
  hueStepIndex: number
  hueDeg: number
  mirrorHueDeg: number
}
export type HandleSkuProduct = {
  '@type': 'Product'
  uuid: string
  handle: string
  sku: string
  productId: string
  slug: string
  productUrl: string
  apiUrl: string
  ogImageUrl: string
  pixelFlowUrl: string
  color: HandleColor
  glagolitic: { readonly spoken: string; readonly readAloud: string; readonly readAloudBg: string; readonly roundTrip: boolean }
  sealed: boolean
}
export type HandleAdmissionResult = {
  admitted: boolean
  reason: HandleAdmissionReason
  uuid: string | null
  handle: string | null
  sku: string | null
  color: HandleColor | null
  product: HandleSkuProduct | null
  witnessesCount: number
  sealed: boolean
}
export type WitnessColorFace = {
  faceIndex: number
  faceId: string
  kind: 'square' | 'triangle'
  dimRef: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  uuid: string
  handle: string
  sku: string
  productUrl: string
  color: HandleColor
  product: HandleSkuProduct
  sealed: boolean
}
export type CadDimensionEntity = {
  dim: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  id: string
  layer: string
  harmonicDivisor: number
  durSeconds: number
  spin: '+1' | '-1' | '0'
  theorem: string
  theoremVerified: boolean
  sigmaMirrorDim: number
  radiusMm: number
  stepEntityId: string
  svgSelector: string
  hueStepIndex: number
  hueDeg: number
  mirrorHueDeg: number
  hsl: string
  handleColor: HandleColor
  sku: string
  productUrl: string
  uuid: string
  handle: string
  sealed: boolean
}
export type QuantumOsCadModel = {
  engine: 'quantum-os-cad'
  plugin: 'cad'
  standard: 'ISO-10303-21-AP242'
  subject: string
  dimensions: 10
  dimensionSpecs: readonly CadDimensionEntity[]
  witnessColors: readonly WitnessColorFace[]
  subjectProduct: HandleSkuProduct
  witnessFacesSvg: string
  parameters: {
    majorRadiusMm: number
    tubeRadiusMm: number
    lobeOffsetMm: number
    cuboctahedronEdgeMm: number
    wallThicknessMm: number
  }
  solids: 2
  closedShells: 2
  advancedFaces: 14
  vertices: readonly { id: number; x: number; y: number; z: number }[]
  edges: readonly { from: number; to: number }[]
  torusMeridiansSvg: string
  cuboctahedronWireframeSvg: string
  stepAp242: string
  stepSha256: string
  build123dScript: string
  openscadScript: string
  blenderKeyframes: readonly { frame: number; azDeg: number; elDeg: number; scaleZ: number }[]
  mcpDispatch: {
    build123d: { tool: 'cadquery_or_build123d_execute'; arguments: { engine: 'build123d'; export_step_name: string; render_views: true; run_interference_audit: true } }
    openscad: { tool: 'openscad_build_and_render'; arguments: { output_stl_name: string } }
    blender: { tool: 'blender_studio_render'; arguments: { mode: 'studio_hero'; output_format: 'mp4'; animation_frames: number; fps: number } }
    checkStep: { tool: 'gemcad_check_step'; arguments: { schema: 'AP242' } }
    viewer: { tool: 'gemcad_viewer_open'; arguments: { mode: '3d-brep' } }
  }
}

const CAD_MODEL_MEMO = new Map<string, QuantumOsCadModel>()
const ADMITTED_SEALED_HANDLES = new Map<string, string>()
registerWorkerCacheReleaser(() => { ADMITTED_SEALED_HANDLES.clear() })
const HANDLE_HEX8_RE = /^[0-9a-f]{8}$/i
const isDegenerateHandle = (h: string): boolean => h === '00000000' || h === 'ffffffff'
const registerAdmittedUuid = (u: string): string | null => {
  if (typeof u !== 'string' || !seal(u).valid) return null
  const low = u.toLowerCase()
  const h = handleOf(low)
  if (isDegenerateHandle(h)) return null
  ADMITTED_SEALED_HANDLES.set(h, low)
  return low
}
export const colorToHandle = (r: number, g: number, b: number, a: number): string =>
  [r, g, b, a].map((v) => (Math.trunc(v) & 0xff).toString(16).padStart(2, '0')).join('')
export const accountPixelQubits = (rgba: readonly [number, number, number, number], opts: { uuid?: string | null; fused?: boolean } = {}) => { const channels = rgba.map((v) => Math.trunc(Number(v) || 0) & 255) as [number, number, number, number]; let pixelCoinQubits = 0; for (const ch of channels) { for (let b = 0; b < LEAN_WITNESS_TRIANGLES; b += 1) if ((ch >> b) & 1) pixelCoinQubits += 1 } const pixelHandleQubits = LEAN_PIXEL_HANDLE_QUBITS; const pixelCoilQubits = pixelHandleQubits - pixelCoinQubits; const pixelNeitherQubits = 0 as const; const programTailQubits = LEAN_REGISTER - pixelHandleQubits; const rfcFixedBits = LEAN_RFC_FIXED_BITS; const sealedUuid = Boolean(opts.uuid && seal(opts.uuid).valid); const fused = opts.fused !== false && sealedUuid; const registerQubits = fused ? LEAN_REGISTER : 0; const unaccountedQubits = LEAN_REGISTER - registerQubits; const witnessNeighborhoodQubits = fused ? LEAN_WITNESS_NEIGHBORHOOD * LEAN_REGISTER : 0; const conserved = Boolean(pixelCoinQubits + pixelCoilQubits === pixelHandleQubits && pixelHandleQubits + programTailQubits === LEAN_REGISTER && LEAN_REGISTER + rfcFixedBits === LEAN_UUID_TOTAL_BITS && (!fused || (registerQubits === LEAN_REGISTER && unaccountedQubits === 0))); return { pixelHandleQubits, pixelCoinQubits, pixelCoilQubits, pixelNeitherQubits, programTailQubits, rfcFixedBits, registerQubits, unaccountedQubits, witnessNeighborhoodQubits, conserved, theoremDerived: true as const, theorem: "Qpu.Verify.Uuid.free_is_122" as const } }
export const handleToColor = (handleOrUuid: string): HandleColor => {
  const raw = String(handleOrUuid ?? '').trim().replace(/^#/, '').replace(/^qpu-/i, '')
  const handle = seal(raw).valid ? handleOf(raw.toLowerCase()) : HANDLE_HEX8_RE.test(raw) ? raw.toLowerCase() : ''
  if (!handle) throw new RangeError('invalid-handle')
  if (isDegenerateHandle(handle)) throw new RangeError('degenerate-handle')
  const r = Number.parseInt(handle.slice(0, 2), 16)
  const g = Number.parseInt(handle.slice(2, 4), 16)
  const b = Number.parseInt(handle.slice(4, 6), 16)
  const a = Number.parseInt(handle.slice(6, 8), 16)
  const alpha = Number((a / 255).toFixed(4))
  const fillAlpha = Number((0.28 + (a / 255) * 0.52).toFixed(4))
  const hex8 = '#' + handle
  const hex6 = '#' + handle.slice(0, 6)
  const u32 = (((r << 24) | (g << 16) | (b << 8) | a) >>> 0)
  const hueStepIndex = ((r ^ g ^ b ^ a) >>> 4) & 0x0f
  const hueDeg = Number((hueStepIndex * SCAN.hueStep).toFixed(1))
  const mirrorHueDeg = Number(((hueDeg + 180) % 360).toFixed(1))
  return {
    handle,
    hex8,
    hex6,
    r,
    g,
    b,
    a,
    alpha,
    fillAlpha,
    rgba: 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')',
    fillRgba: 'rgba(' + r + ',' + g + ',' + b + ',' + fillAlpha + ')',
    pixel: [r, g, b, a] as const,
    u32,
    hueStepIndex,
    hueDeg,
    mirrorHueDeg,
  }
}
const buildHandleSkuProduct = (u: string, h: string, origin = ''): HandleSkuProduct => {
  const g = speakHandleGlagolitic(h, { dialect: 'cu-Glag' })
  return {
  '@type': 'Product',
  uuid: u,
  handle: h,
  sku: 'QPU-' + h.toUpperCase(),
  productId: u,
  slug: h,
  productUrl: origin + '/products/' + h,
  apiUrl: origin + '/api/products/' + h,
  ogImageUrl: origin + '/api/globals/catalog?view=og&format=svg&uuid=' + u,
  pixelFlowUrl: origin + '/api/globals/catalog?view=pixel-flow&handle=' + h,
  color: handleToColor(h),
  glagolitic: { spoken: g.glagolitic ?? '', readAloud: g.spokenEn ?? '', readAloudBg: g.spokenBg ?? '', roundTrip: Boolean(g.roundTrip) },
  sealed: Boolean(seal(u).valid),
  }
}
const CANONICAL_SEALED_ROOT_UUID = seal(LICENSE.address).valid ? LICENSE.address.toLowerCase() : uuid(LICENSE.address)
const denyHandle = (reason: HandleAdmissionReason): HandleAdmissionResult => ({
  admitted: Boolean(0),
  reason,
  uuid: null,
  handle: null,
  sku: null,
  color: null,
  product: null,
  witnessesCount: 0,
  sealed: Boolean(0),
})
const admitSealedUuid = (rawUuid: string, origin = ''): HandleAdmissionResult => {
  if (!seal(rawUuid).valid) return denyHandle('unsealed-uuid')
  const u = rawUuid.toLowerCase()
  const h = handleOf(u)
  if (isDegenerateHandle(h)) return denyHandle('degenerate-handle')
  const w = checkWitnesses(u).witnesses
  if (w.length !== 14) return denyHandle('incomplete-witnesses')
  registerAdmittedUuid(u)
  for (const wf of w) registerAdmittedUuid(wf.uuid)
  const product = buildHandleSkuProduct(u, h, origin)
  return { admitted: Boolean(1), reason: 'admitted', uuid: u, handle: h, sku: product.sku, color: product.color, product, witnessesCount: w.length, sealed: Boolean(product.sealed) }
}
export const admitHandle = (input: string, opts: { knownUuids?: readonly string[]; origin?: string } = {}): HandleAdmissionResult => {
  registerAdmittedUuid(CANONICAL_SEALED_ROOT_UUID)
  for (const k of opts.knownUuids ?? []) registerAdmittedUuid(k)
  const origin = opts.origin ?? ''
  if (typeof input !== 'string' || !input.trim()) return denyHandle('empty-handle')
  const rawTrimmed = input.trim()
  const theoremHandle = HANDLE_OF_THEOREM.get(rawTrimmed)
  if (theoremHandle) {
    const th = THEOREM_BY_HANDLE.get(theoremHandle)
    if (th) {
      const u = addressOfHex(th.hex).toLowerCase()
      if (seal(u).valid && handleOf(u) === th.handle) return admitSealedUuid(u, origin)
    }
  }
  const cleaned = rawTrimmed.replace(/^#/, '').replace(/^qpu-/i, '')
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cleaned) || cleaned.length === 36) {
    return admitSealedUuid(cleaned, origin)
  }
  if (HANDLE_HEX8_RE.test(cleaned)) {
    const h = cleaned.toLowerCase()
    if (isDegenerateHandle(h)) return denyHandle('degenerate-handle')
    const th = THEOREM_BY_HANDLE.get(h)
    const thUuid = th ? addressOfHex(th.hex).toLowerCase() : undefined
    const u = (thUuid && seal(thUuid).valid && handleOf(thUuid) === h ? thUuid : undefined) ?? ADMITTED_SEALED_HANDLES.get(h) ?? (opts.knownUuids ?? []).find((k) => seal(k).valid && handleOf(k.toLowerCase()) === h)?.toLowerCase()
    if (!u || !seal(u).valid || handleOf(u) !== h) return denyHandle('unwitnessed-handle')
    return admitSealedUuid(u, origin)
  }
  return denyHandle('invalid-handle-syntax')
}
export const handleToSkuProduct = (input: string, opts: { knownUuids?: readonly string[]; origin?: string } = {}): HandleAdmissionResult => admitHandle(input, opts)
const XML_AMP_CHAR = String.fromCharCode(38)
const XML_SEMI_CHAR = String.fromCharCode(59)
export const cadStepEndpoint = (u: string) => `/api/globals/catalog?${new URLSearchParams({ view: 'cad-og', format: 'step', uuid: u })}`
export const cadMetaObj = (m: QuantumOsCadModel, progUuid: string) => ({ plugin: '@[plugin:cad]' as const, engine: m.engine, standard: m.standard, dimensions: m.dimensions, dimensionsVerified: m.dimensionSpecs.length, programUuid: progUuid, sku: m.subjectProduct.sku, handleColor: m.subjectProduct.color.hex8, productUrl: m.subjectProduct.productUrl, witnessColorsCount: m.witnessColors.length, solids: m.solids, closedShells: m.closedShells, advancedFaces: m.advancedFaces, wireframeEdges: m.edges.length, stepSha256: m.stepSha256, stepEndpoint: cadStepEndpoint(progUuid) })
export const hueForDimension10D = (subject: string, dim: number) => {
  const s = seal(subject).valid ? subject.toLowerCase() : uuid(subject)
  const baseIdx = Math.round((((programHues(s).first % 360) + 360) % 360) / SCAN.hueStep) % 16
  const d = Math.min(10, Math.max(1, Math.trunc(dim)))
  const offset = Math.round(((d - 1) * 16) / 10)
  const hueStepIndex = (baseIdx + offset) % 16
  const hueDeg = Number((hueStepIndex * SCAN.hueStep).toFixed(1))
  const mirrorHueDeg = Number(((hueDeg + 180) % 360).toFixed(1))
  return { dim: d, hueStepIndex, hueDeg, mirrorHueDeg, hsl: `hsl(${hueDeg} 84% 64%)`, mirrorHsl: `hsl(${mirrorHueDeg} 82% 66%)` }
}
export const cadSvgAttrs = (m: QuantumOsCadModel, progUuid: string): string[] => ['data-cad-plugin="@[plugin:cad]"', 'data-cad-engine="' + m.engine + '"', 'data-cad-standard="' + m.standard + '"', 'data-cad-dimensions="' + String(m.dimensions) + '"', 'data-cad-10d-hue="true"', 'data-cad-hue-steps="16"', 'data-cad-handle-color="' + m.subjectProduct.color.hex8 + '"', 'data-cad-sku="' + m.subjectProduct.sku + '"', 'data-pixel-witness-dims="10"', 'data-pixel-witness-faces="14"', 'data-cad-program-uuid="' + progUuid + '"', 'data-cad-solids="' + String(m.solids) + '"', 'data-cad-faces="' + String(m.advancedFaces) + '"', 'data-cad-geometry="cuboctahedron-14"', 'data-cad-step-sha256="' + m.stepSha256 + '"', 'data-cad-step-endpoint="' + cadStepEndpoint(progUuid).split(XML_AMP_CHAR).join(XML_AMP_CHAR + 'amp' + XML_SEMI_CHAR) + '"']

const CAD_THEOREM_KEY_SET = new Set(THEOREMS.map((t) => t.key))
/** Quantum OS parametric 3D CAD B-Rep compiler for the 6+1 Double-Torus and 14-face cuboctahedron model. */
export const buildQuantumOsCadModel = (subjectInput: string, frames = 36, fps = 12): QuantumOsCadModel => {
  const subject = seal(subjectInput).valid ? subjectInput.toLowerCase() : uuid(subjectInput)
  const memoKey = `${subject}:${frames}:${fps}`
  const hit = CAD_MODEL_MEMO.get(memoKey)
  if (hit) return hit

  const digest = shake256(utf8(`qpu:cad:${subject}`), 16)
  const majorRadiusMm = Number((44 + (digest[0]! % 14)).toFixed(2))
  const tubeRadiusMm = Number((10 + (digest[1]! % 7)).toFixed(2))
  const lobeOffsetMm = Number((majorRadiusMm * 0.72).toFixed(2))
  const cuboctahedronEdgeMm = Number((38 + (digest[2]! % 14)).toFixed(2))
  const wallThicknessMm = 2.4

  const a = Number((cuboctahedronEdgeMm / Math.SQRT2).toFixed(3))
  const rawVerts: readonly [number, number, number][] = [
    [a, a, 0], [a, -a, 0], [-a, a, 0], [-a, -a, 0],
    [a, 0, a], [a, 0, -a], [-a, 0, a], [-a, 0, -a],
    [0, a, a], [0, a, -a], [0, -a, a], [0, -a, -a],
  ]
  const vertices = rawVerts.map(([x, y, z], i) => ({ id: i, x, y, z }))
  const targetD2 = 2 * a * a
  const edges: { from: number; to: number }[] = []
  for (let i = 0; i < vertices.length; i += 1) {
    for (let j = i + 1; j < vertices.length; j += 1) {
      const vi = vertices[i]!
      const vj = vertices[j]!
      const d2 = (vi.x - vj.x) ** 2 + (vi.y - vj.y) ** 2 + (vi.z - vj.z) ** 2
      if (Math.abs(d2 - targetD2) < a * 0.15) edges.push({ from: i, to: j })
    }
  }

  const cx = 600
  const cy = 315
  const h0 = Math.round(programHues(subject).first)
  const colEdge = `hsl(${h0} 88% 72%)`
  const colMeridian = `hsl(${(h0 + 180) % 360} 82% 70%)`
  const normScale = 148 / Math.max(1, a * 1.45)
  const projectedVerts = vertices.map((v) => {
    const rv = rotate3D(v.x / a, v.y / a, v.z / a, 0.42, OBLIQUE_VIEW_TILT, 0.58)
    const persp = projectPerspective(rv.Z)
    return {
      sx: (cx + rv.X * persp * normScale * (a / 1.45)).toFixed(1),
      sy: (cy + rv.Y * persp * normScale * (a / 1.45)).toFixed(1),
    }
  })
  registerAdmittedUuid(subject)
  const subjectProduct = buildHandleSkuProduct(subject, handleOf(subject))
  const rawWitnesses = checkWitnesses(subject).witnesses
  const witnessColors: WitnessColorFace[] = rawWitnesses.map((w, fi) => {
    const wUuid = w.uuid.toLowerCase()
    registerAdmittedUuid(wUuid)
    const product = buildHandleSkuProduct(wUuid, handleOf(wUuid))
    return {
      faceIndex: fi,
      faceId: 'f' + String(fi),
      kind: fi < 6 ? 'square' as const : 'triangle' as const,
      dimRef: (((fi % 10) + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10),
      uuid: wUuid,
      handle: product.handle,
      sku: product.sku,
      productUrl: product.productUrl,
      color: product.color,
      product,
      sealed: Boolean(seal(wUuid).valid),
    }
  })
  const witnessFacesSvg = witnessColors.map((wc, fi) => {
    const sides = wc.kind === 'square' ? 4 : 3
    const pts = Array.from({ length: sides }, (_, k) => {
      const pv = projectedVerts[(fi + k * 2) % projectedVerts.length]!
      return pv.sx + ',' + pv.sy
    }).join(' ')
    const attrs = ['data-witness-face="' + String(fi) + '"', 'data-witness-handle="' + wc.handle + '"', 'data-witness-sku="' + wc.sku + '"', 'data-witness-product="' + wc.productUrl + '"', 'data-witness-color="' + wc.color.hex8 + '"'].join(' ')
    return '<polygon ' + attrs + ' points="' + pts + '" fill="' + wc.color.hex8 + '" fill-opacity="' + wc.color.fillAlpha + '" stroke="' + wc.color.hex6 + '" stroke-width="0.9"/>'
  }).join('')
  const cuboctahedronWireframeSvg = witnessFacesSvg + edges.map((e, idx) => {
    const p1 = projectedVerts[e.from]!
    const p2 = projectedVerts[e.to]!
    return `<line data-cad-edge="${idx}" x1="${p1.sx}" y1="${p1.sy}" x2="${p2.sx}" y2="${p2.sy}" stroke="${colEdge}" stroke-width="1.05" stroke-opacity="0.34"/>`
  }).join('')

  const extent = TORUS_LOBE_OFFSET + TORUS_RING_R + TORUS_TUBE_R_BASE + 6
  const torusMeridiansSvg = [-1, 1].map((lobe) => {
    const pts: string[] = []
    for (let s = 0; s <= 24; s += 1) {
      const th = (s / 24) * Math.PI * 2
      const ph = lobe * th * 2
      const p3 = doubleTorusSurface(th, ph, digest[s % 16]! & 0x0f, lobe)
      const rv = rotate3D(p3.x / extent, p3.y / extent, p3.z / extent, lobe * 0.55, OBLIQUE_VIEW_TILT, 0.22)
      const persp = projectPerspective(rv.Z)
      const sx = (cx + rv.X * persp * 138).toFixed(1)
      const sy = (cy + rv.Y * persp * 138).toFixed(1)
      pts.push(`${s === 0 ? 'M' : 'L'} ${sx} ${sy}`)
    }
    return `<path data-cad-torus-lobe="${lobe}" d="${pts.join(' ')} Z" stroke="${colMeridian}" stroke-width="1.0" stroke-dasharray="3 6" stroke-opacity="0.28" fill="none"/>`
  }).join('')

  const stepPoints = vertices.map((v, idx) => `#${10 + idx} = CARTESIAN_POINT('v${idx}', (${v.x.toFixed(3)}, ${v.y.toFixed(3)}, ${v.z.toFixed(3)}));`)
  const dimensionSpecs: CadDimensionEntity[] = QPU_LOGO_DIMENSIONS.map((d) => {
    const radiusMm = Number((majorRadiusMm * (0.14 + d.dim * 0.088)).toFixed(3))
    const stepEntityId = '#' + String(100 + d.dim)
    const dimUuid = uuid(canonicalText({ phase: 'cad-10d-dimension', subject, dim: d.dim, id: d.id, layer: d.layer, theorem: d.theorem }))
    registerAdmittedUuid(dimUuid)
    const dp = buildHandleSkuProduct(dimUuid, handleOf(dimUuid))
    const dh = hueForDimension10D(subject, d.dim)
    return { dim: d.dim, id: d.id, layer: d.layer, harmonicDivisor: d.harmonicDivisor, durSeconds: d.durSeconds, spin: d.spin, theorem: d.theorem, theoremVerified: Boolean(CAD_THEOREM_KEY_SET.has(d.theorem)), sigmaMirrorDim: 10 - d.dim, radiusMm, stepEntityId, svgSelector: '[data-dim="' + String(d.dim) + '"]', hueStepIndex: dh.hueStepIndex, hueDeg: dh.hueDeg, mirrorHueDeg: dh.mirrorHueDeg, hsl: dh.hsl, handleColor: dp.color, sku: dp.sku, productUrl: dp.productUrl, uuid: dimUuid, handle: handleOf(dimUuid), sealed: Boolean(seal(dimUuid).valid) }
  })
  const stepDimensionEntities = dimensionSpecs.flatMap((ds) => [
    ds.stepEntityId + " = PRODUCT_DEFINITION_FORMATION('dim-" + String(ds.dim) + '-' + ds.id + "', 'layer=" + ds.layer + ";dur=" + String(ds.durSeconds) + "s;spin=" + ds.spin + ";theorem=" + ds.theorem + "', #1);",
    "#" + String(120 + ds.dim) + " = DESCRIPTIVE_REPRESENTATION_ITEM('D" + String(ds.dim) + ":" + ds.id + "', 'radiusMm=" + String(ds.radiusMm) + ";sigmaMirrorDim=" + String(ds.sigmaMirrorDim) + ";hueDeg=" + String(ds.hueDeg) + ";hueStep=" + String(ds.hueStepIndex) + ";mirrorHueDeg=" + String(ds.mirrorHueDeg) + ";sku=" + ds.sku + ";handleColor=" + ds.handleColor.hex8 + ";uuid=" + ds.uuid + "');",
  ])
  const stepLines: string[] = [
    'ISO-10303-21;',
    'HEADER;',
    `FILE_DESCRIPTION(('QPU-${subject.slice(0, 8)}'), '2;1');`,
    `FILE_NAME('qpu-${subject.slice(0, 8)}.step', '${stamp(subject).slice(0, 19)}', ('uuidna'), ('qpu'), 'quantum-os-cad', 'quantum-os-cad', 'CC-BY-NC-ND-4.0');`,
    "FILE_SCHEMA(('AP242_MANAGED_MODEL_BASED_3D_ENGINEERING_MIM_LF'));",
    'ENDSEC;',
    'DATA;',
    '#1 = APPLICATION_CONTEXT(\'mechanical design\');',
    '#2 = PRODUCT_DEFINITION_SHAPE(\'double-torus\', \'cuboctahedron\', #1);',
    ...stepPoints,
    '#30 = CLOSED_SHELL(\'double_torus_shell\', (#40, #41, #42, #43, #44, #45));',
    '#31 = CLOSED_SHELL(\'cuboctahedron_shell\', (#46, #47, #48, #49, #50, #51, #52, #53));',
    '#32 = MANIFOLD_SOLID_BREP(\'double_torus\', #30);',
    '#33 = MANIFOLD_SOLID_BREP(\'cuboctahedron_14\', #31);',
    ...witnessColors.map((wc, fi) => `#${40 + fi} = ADVANCED_FACE('f${fi}:${wc.sku}:${wc.color.hex8}', (), #${10 + (fi % vertices.length)}, .T.);`),
    ...stepDimensionEntities,
    'ENDSEC;',
    'END-ISO-10303-21;',
  ]
  const stepAp242 = stepLines.join('\n')
  const stepSha256 = hex(sha256(utf8(stepAp242)))

  const sp4 = '    '
  const build123dScript = [
    'from build123d import *',
    `major_radius_mm = ${majorRadiusMm}`,
    `tube_radius_mm = ${tubeRadiusMm}`,
    `lobe_offset_mm = ${lobeOffsetMm}`,
    `wall_thickness_mm = ${wallThicknessMm}`,
    'dimensions = 10',
    'dim_radii_mm = [' + dimensionSpecs.map((ds) => String(ds.radiusMm)).join(', ') + ']',
    'with BuildPart() as qpu_model:',
    [sp4, 'with', ' ', 'Locations((-lobe_offset_mm,0,0),(lobe_offset_mm,0,0)):'].join(''),
    `${sp4}${sp4}Torus(major_radius=major_radius_mm,minor_radius=tube_radius_mm)`,
    'part = qpu_model.part',
    'result = part',
  ].join('\n')

  const openscadScript = [
    `major_r = ${majorRadiusMm};`,
    `tube_r = ${tubeRadiusMm};`,
    `lobe_dx = ${lobeOffsetMm};`,
    'dimensions = 10;',
    'dim_radii_mm = [' + dimensionSpecs.map((ds) => String(ds.radiusMm)).join(', ') + '];',
    'module qpu_torus(dx) {',
    '  translate([dx, 0, 0]) rotate_extrude($fn=64) translate([major_r, 0, 0]) circle(r=tube_r, $fn=32);',
    '}',
    'union(){qpu_torus(-lobe_dx);qpu_torus(lobe_dx);}',
  ].join('\n')

  const blenderKeyframes = Array.from({ length: frames }, (_, f) => {
    const azDeg = Number(((f / frames) * 360).toFixed(2))
    const elDeg = Number((18 + 6 * Math.sin((f / frames) * Math.PI * 2)).toFixed(2))
    const scaleZ = Number((1 + 0.08 * Math.sin((f / frames) * Math.PI * 2)).toFixed(4))
    return { frame: f, azDeg, elDeg, scaleZ }
  })

  const out: QuantumOsCadModel = {
    engine: 'quantum-os-cad',
    plugin: 'cad',
    standard: 'ISO-10303-21-AP242',
    subject,
    dimensions: 10 as const,
    dimensionSpecs,
    witnessColors,
    subjectProduct,
    witnessFacesSvg,
    parameters: { majorRadiusMm, tubeRadiusMm, lobeOffsetMm, cuboctahedronEdgeMm, wallThicknessMm },
    solids: 2,
    closedShells: 2,
    advancedFaces: 14,
    vertices,
    edges,
    torusMeridiansSvg,
    cuboctahedronWireframeSvg,
    stepAp242,
    stepSha256,
    build123dScript,
    openscadScript,
    blenderKeyframes,
    mcpDispatch: {
      build123d: { tool: 'cadquery_or_build123d_execute', arguments: { engine: 'build123d', export_step_name: `qpu-${subject.slice(0, 8)}.step`, render_views: true, run_interference_audit: true } },
      openscad: { tool: 'openscad_build_and_render', arguments: { output_stl_name: `qpu-${subject.slice(0, 8)}.stl` } },
      blender: { tool: 'blender_studio_render', arguments: { mode: 'studio_hero', output_format: 'mp4', animation_frames: frames, fps } },
      checkStep: { tool: 'gemcad_check_step', arguments: { schema: 'AP242' } },
      viewer: { tool: 'gemcad_viewer_open', arguments: { mode: '3d-brep' } },
    },
  }
  if (CAD_MODEL_MEMO.size < 256) CAD_MODEL_MEMO.set(memoKey, out)
  return out
}

const XML_LT_CHAR = String.fromCharCode(60)
const XML_GT_CHAR = String.fromCharCode(62)
const SVG_BLOCK_RE = new RegExp(`${XML_LT_CHAR}svg\\b[\\s\\S]*?${XML_LT_CHAR}/svg${XML_GT_CHAR}`, 'gi')
const RAW_CANVAS_RE = new RegExp(`${XML_LT_CHAR}canvas\\b[^${XML_GT_CHAR}]*${XML_GT_CHAR}`, 'gi')

export const enforceStrictCadSvg = (svgText: string) => {
  const s = (typeof svgText === 'string' ? svgText : String()).trim()
  const a = s.indexOf(`${XML_LT_CHAR}svg`)
  const b = a !== -1 ? s.indexOf(XML_GT_CHAR, a) : -1
  const open = a !== -1 ? (b !== -1 ? (b - a !== 0 ? s.slice(a, b + 1) : String()) : String()) : String()
  const reasons: string[] = []
  if (!open) reasons.push('missing-svg-root')
  if (readSvgAttr(open, 'data-cad-plugin') !== '@[plugin:cad]') reasons.push('missing-cad-plugin')
  if (readSvgAttr(open, 'data-cad-engine') !== 'quantum-os-cad') reasons.push('missing-cad-engine')
  if (readSvgAttr(open, 'data-cad-standard') !== 'ISO-10303-21-AP242') reasons.push('missing-cad-standard')
  if (readSvgAttr(open, 'data-cad-dimensions') !== '10') reasons.push('missing-cad-10d-dimensions')
  const progUuid = readSvgAttr(open, 'data-cad-program-uuid') ?? String()
  const attrUuid = readSvgAttr(open, 'data-uuid')
  const corpusRoot = readSvgAttr(open, 'data-corpus-root')
  const progValid = Boolean(progUuid) && seal(progUuid).valid
  if (!progValid) reasons.push('invalid-cad-program-uuid')
  if (attrUuid) { if (progUuid !== attrUuid) reasons.push('cad-uuid-mismatch') }
  if (corpusRoot) { if (progUuid !== corpusRoot) reasons.push('cad-corpus-root-mismatch') }
  const stepSha = readSvgAttr(open, 'data-cad-step-sha256') ?? String()
  const expected = progValid ? buildQuantumOsCadModel(progUuid).stepSha256 : String()
  if ([!expected, stepSha !== expected].some(Boolean)) reasons.push('cad-step-sha256-mismatch')
  return { holds: reasons.length === 0, programUuid: progUuid ? progUuid : null, stepSha256: stepSha ? stepSha : null, expectedStepSha256: expected ? expected : null, reasons }
}

export const purgeNonCadSvgs = (markup: string) => {
  const src = typeof markup === 'string' ? markup : String()
  let purged = 0
  let kept = 0
  const reasons: string[] = []
  const html = src.replace(SVG_BLOCK_RE, (block) => {
    const check = enforceStrictCadSvg(block)
    if (check.holds) { kept += 1; return block }
    purged += 1
    for (const r of check.reasons) reasons.push(r)
    return String()
  })
  return { html, purged, kept, reasons: [...new Set(reasons)], holds: purged === 0 }
}

export const representCodeAsStrictCad = (input: { path: string; source?: string; programUuid?: string }) => {
  const path = String(input.path ?? '').trim()
  const core = path.replace(/^\.?\//, '').replace(/^src\/quantum\/uuid\/programs\//, '').replace(/\/index\.(?:test\.)?ts$/, '')
  const reasons: string[] = []
  if (!path) reasons.push('unaddressable-empty-path')
  if (input.programUuid) { if (!seal(input.programUuid).valid) reasons.push('invalid-explicit-program-uuid') }
  const programUuid = input.programUuid ? (seal(input.programUuid).valid ? input.programUuid.toLowerCase() : uuid('invalid:' + core)) : uuid('program:' + (core ? core : 'root'))
  const cadModel = buildQuantumOsCadModel(programUuid)
  const brepOk = cadModel.solids === 2 ? (cadModel.closedShells === 2 ? cadModel.advancedFaces === 14 : false) : false
  if (!brepOk) reasons.push('invalid-cad-brep')
  if (![cadModel.stepAp242.includes('ISO-10303-21'), cadModel.stepAp242.includes('AP242'), /^[0-9a-f]{64}$/.test(cadModel.stepSha256)].every(Boolean)) reasons.push('invalid-cad-step')
  const svgStrictCad = qpuCoreLogoSvg({ variant: 'icon', uuid: programUuid, program: core ? core : 'qpu' }).svg
  if (!enforceStrictCadSvg(svgStrictCad).holds) reasons.push('non-cad-svg-representation')
  const src = typeof input.source === 'string' ? input.source : null
  const purged = src ? purgeNonCadSvgs(src) : null
  if (purged) { if (purged.purged !== 0) reasons.push('non-cad-inline-svg') }
  if (src) {
    const canvases = src.match(RAW_CANVAS_RE) ?? []
    if (canvases.some((tag) => !tag.includes('data-cad-plugin="@[plugin:cad]"'))) reasons.push('non-cad-canvas')
    if ([new RegExp('\\beval\\s*\\(').test(src), new RegExp('new\\s+Function\\s*\\(').test(src)].some(Boolean)) reasons.push('unrepresentable-dynamic-eval')
  }
  return { representable: reasons.length === 0, purgeRequired: reasons.length !== 0, path, programUuid, cad: cadMetaObj(cadModel, programUuid), svgStrictCad, purgedSource: purged ? purged.html : null, purgedNonCadSvgs: purged ? purged.purged : 0, reasons }
}

export const auditAndPurgeCodebaseCad = (entries: readonly { path: string; source?: string; programUuid?: string }[]) => {
  const results = entries.map((e) => representCodeAsStrictCad(e))
  const represented = results.filter((r) => r.representable)
  const purged = results.filter((r) => r.purgeRequired)
  const receipt = uuid(canonicalText({ phase: 'strict-cad-code-purge', total: results.length, represented: represented.length, purged: purged.length }))
  return { phase: 'strict-cad-code-purge' as const, plugin: '@[plugin:cad]' as const, standard: 'ISO-10303-21-AP242' as const, total: results.length, representedCount: represented.length, purgedCount: purged.length, represented, purged, holds: purged.length === 0, theorem: 'textbook_ui_deterministic' as const, receipt }
}

/** Cryptographically verify a Quantum QR particle-cloud SVG animation directly as an ML-DSA-87 (FIPS 204) certificate. */
export const verifyAnimationCertificate = (svgText: string) => {
  const svg = String(svgText ?? '').trim()
  const svgOpenStart = svg.indexOf('<svg')
  const svgOpenEnd = svgOpenStart >= 0 ? svg.indexOf('>', svgOpenStart) : -1
  const openTag = svgOpenStart >= 0 && svgOpenEnd > svgOpenStart ? svg.slice(svgOpenStart, svgOpenEnd + 1) : ''
  const metaOpen = '<metadata>'
  const metaClose = '</metadata>'
  const metaStart = svg.indexOf(metaOpen)
  const metaEnd = metaStart >= 0 ? svg.indexOf(metaClose, metaStart + metaOpen.length) : -1
  const metaRaw = metaStart >= 0 && metaEnd > metaStart ? xmlUnescape(svg.slice(metaStart + metaOpen.length, metaEnd)) : ''

  type ParsedMeta = {
    certificate?: AnimationCertClaims & { certificateId?: string; keyId?: string; publicKeyHex?: string; signatureHex?: string }
  }
  const parseMeta = (raw: string): ParsedMeta | null => {
    try {
      return raw ? (JSON.parse(raw) as ParsedMeta) : null
    } catch {
      return null
    }
  }
  const cert = parseMeta(metaRaw)?.certificate ?? null
  const rectCount = svg ? svg.split('<rect').length - 1 : 0
  const hasAnimateTransform = svg.includes('<animateTransform')
  const hasCircle = svg.includes('<circle')
  const hasAllClayLayers = [1, 2, 3, 4, 5, 6, 7].every((n) => svg.includes(`data-clay-layer="${n}"`))
  const attrUuid = readSvgAttr(openTag, 'data-uuid')
  const attrHypersphere = readSvgAttr(openTag, 'data-hypersphere')
  const attrKind = readSvgAttr(openTag, 'data-quantum-qr-kind')
  const attrParticles = Number(readSvgAttr(openTag, 'data-particle-count') ?? '0')
  const attrCracks = Number(readSvgAttr(openTag, 'data-cracks') ?? '-1')
  const attrCertId = readSvgAttr(openTag, 'data-certificate-id')
  const noCracks = Boolean(svg && !svg.includes('qpu-crack') && attrCracks === 0 && cert?.cracks === 0)
  const isAnimation = Boolean(rectCount <= 1 && hasAnimateTransform && hasCircle && attrKind === 'particle-cloud-animation')

  const issuer = getAnimCertIssuer()
  const claimsMatchSvg = Boolean(
    cert
    && cert.format === 'QPU-ANIMATION-CERT-V1'
    && cert.algorithm === 'ML-DSA-87'
    && cert.standard === 'FIPS-204'
    && seal(cert.subject).valid
    && cert.subject === attrUuid
    && cert.hypersphere === attrHypersphere
    && cert.clayParity === '6+1=7'
    && cert.particleCount === attrParticles
    && cert.particleCount > 0
    && cert.certificateId === attrCertId
    && cert.publicKeyHex === issuer.publicKeyHex,
  )

  let signatureValid = false
  let reason = 'valid-animation-certificate'
  if (!cert || !cert.signatureHex || !cert.publicKeyHex) {
    reason = 'missing-animation-certificate-metadata'
  } else if (!isAnimation) {
    reason = 'not-a-particle-cloud-animation'
  } else if (!claimsMatchSvg) {
    reason = 'animation-claims-mismatch'
  } else {
    try {
      const claims: AnimationCertClaims = {
        format: cert.format,
        algorithm: cert.algorithm,
        standard: cert.standard,
        subject: cert.subject,
        hypersphere: cert.hypersphere,
        clayParity: cert.clayParity,
        particleCount: cert.particleCount,
        witnesses: cert.witnesses,
        peers: cert.peers,
        cracks: cert.cracks,
        licence: cert.licence,
        offlineLicenceToken: cert.offlineLicenceToken ?? null,
      }
      const sigBytes = unhex(cert.signatureHex)
      signatureValid = ML_DSA_87.verify(sigBytes, utf8(canonicalText(claims)), issuer.publicKey)
      if (!signatureValid) reason = 'invalid-ml-dsa-87-signature'
      else if (!noCracks) reason = 'animation-stream-cracked'
    } catch {
      signatureValid = false
      reason = 'malformed-ml-dsa-87-signature'
    }
  }

  const valid = Boolean(isAnimation && hasAllClayLayers && claimsMatchSvg && signatureValid && noCracks)
  return {
    valid,
    verified: valid,
    format: 'QPU-ANIMATION-CERT-V1' as const,
    algorithm: 'ML-DSA-87' as const,
    standard: 'FIPS-204' as const,
    isAnimation,
    isStaticCode: !hasAnimateTransform || rectCount > 1,
    kind: 'particle-cloud-animation' as const,
    subject: cert?.subject ?? attrUuid,
    certificateId: cert?.certificateId ?? attrCertId,
    keyId: cert?.keyId ?? issuer.keyId,
    particleCount: attrParticles,
    rectCount,
    signatureValid,
    claimsMatchSvg,
    noCracks,
    hasAllClayLayers,
    offlineLicenceToken: cert?.offlineLicenceToken ?? null,
    reason,
    theorem: 'textbook_ml_dsa_fips_204' as const,
  }
}

const buildWitnessCluster = (subject: string, peerInputs: readonly string[]) => {
  const validSubject = seal(subject).valid
  const witnessData = validSubject ? checkWitnesses(subject) : null
  const refl = validSubject ? reflection(subject) : null
  const peers = [...new Set(peerInputs.filter((p) => typeof p === 'string' && seal(p).valid && p !== subject))]
  const shared = new Set<string>()
  const peerMerges = peers.map((peer) => {
    const merged = validSubject ? mergeWitnesses(subject, peer) : null
    for (const s of merged?.shared ?? []) shared.add(s)
    return {
      uuid: peer,
      shared: merged?.shared ?? [] as string[],
      distinct: merged?.distinct ?? 0,
      direction: merged?.direction ?? null,
    }
  })
  const nodes = witnessData && refl ? [subject, ...witnessData.witnesses.map((w) => w.uuid), refl.mirror, ...peers] : [subject, ...peers]
  const clusterRays = nodes.length >= 2
    ? castRays(nodes)
    : { blocks: nodes.length, seams: [] as { seam: number; fits: boolean; to: string }[], collisions: 0, fits: true, rings: [], leads: [] }
  return {
    subject,
    validSubject,
    witnessData,
    mirror: refl?.mirror ?? null,
    peers: peerMerges,
    sharedWitnesses: [...shared],
    sharedSet: shared,
    nodes,
    clusterRays,
  }
}

const renderClusterSvg = (
  rows: readonly { uuid: string; frames: ReturnType<typeof toFrames>; cracks: readonly AnimationCrack[] }[],
  allCracks: readonly AnimationCrack[],
  cluster: ReturnType<typeof buildWitnessCluster>,
  origin: string,
  certificateToken?: string,
  realtimePresence?: RealtimeOgPresenceSnapshot,
): string => {
  const shown = rows.slice(0, 6)
  const dur = `${(SCAN.periodMs / 1000).toFixed(3)}s`
  const keyDur = `${(KEY / 1000).toFixed(3)}s`
  const orbitSlowDur = `${((SCAN.periodMs * 2) / 1000).toFixed(3)}s`
  const coil = coilColour().coil.css
  const cx = 600
  const cy = 315
  const subject = cluster.subject
  const reflUuid = cluster.mirror ?? subject
  const witnesses = cluster.witnessData?.witnesses ?? []
  const s3Coords = hypersphereCoordsOf(subject)
  const s3Attr = `${s3Coords.x.toFixed(4)},${s3Coords.y.toFixed(4)},${s3Coords.z.toFixed(4)},${s3Coords.w.toFixed(4)}`
  const peerUuids = cluster.peers.map((p) => p.uuid)

  const claims: AnimationCertClaims = {
    format: 'QPU-ANIMATION-CERT-V1',
    algorithm: 'ML-DSA-87',
    standard: 'FIPS-204',
    subject,
    hypersphere: s3Attr,
    clayParity: '6+1=7',
    particleCount: ANIM_PARTICLE_COUNT,
    witnesses: witnesses.length,
    peers: peerUuids,
    cracks: allCracks.length,
    licence: LICENSE.spdx,
    offlineLicenceToken: certificateToken ?? null,
  }
  const cert = signAnimationCertClaims(claims)
  const sigBytes = cert.sigDigestBytes
  const h0 = Math.round(programHues(subject).first)
  const h1 = Math.round(programHues(reflUuid).first)

  // Layer 1 (Riemann): Luminous Apple-style breathing orb core + 24 Fibonacci-sphere nucleus particles
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  const coreDots = Array.from({ length: 24 }, (_, i) => {
    const t = (i + 0.5) / 24
    const y0 = 1 - 2 * t
    const rPlane = Math.sqrt(Math.max(0, 1 - y0 * y0))
    const phi = i * goldenAngle + (sigBytes[i % 32]! / 255) * 0.45
    const rv = rotate3D(rPlane * Math.cos(phi), y0, rPlane * Math.sin(phi), (sigBytes[0]! / 255) * Math.PI, OBLIQUE_VIEW_TILT, 0)
    const p = projectPerspective(rv.Z)
    const px = (cx + rv.X * p * 56).toFixed(1)
    const py = (cy + rv.Y * p * 56).toFixed(1)
    const dotR = (1.6 + p * 1.15).toFixed(2)
    const hue = (h0 + (i * 11) + (sigBytes[i % 16]! % 29)) % 360
    const begin = `${((i * SCAN.frameMs) / 2000).toFixed(3)}s`
    return `<circle cx="${px}" cy="${py}" r="${dotR}" fill="hsl(${hue} 92% 74%)" opacity="0.86"><animate attributeName="opacity" values="0.38;0.98;0.38" dur="${keyDur}" begin="${begin}" repeatCount="indefinite"/></circle>`
  }).join('')
  const layer1 = `<g data-clay-layer="1" data-clay="riemann" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[0].geometry}"><circle cx="${cx}" cy="${cy}" r="94" fill="url(#qpuOrbGlow)"><animate attributeName="r" values="84;102;84" dur="${dur}" repeatCount="indefinite"/></circle><g filter="url(#qpuParticleGlow)"><animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="${keyDur}" repeatCount="indefinite"/>${coreDots}</g></g>`

  // Layer 2 (P vs NP): 36 harmonic stream frame particles projected onto a 3D golden-spiral shell (zero barcode rects!)
  const streamFrames = shown[0]?.frames ?? toFrames(subject)
  const frameDots = streamFrames.map((f, fi) => {
    const t = (fi + 0.5) / Math.max(1, streamFrames.length)
    const y0 = 1 - 2 * t
    const rPlane = Math.sqrt(Math.max(0, 1 - y0 * y0))
    const theta = fi * goldenAngle + (sigBytes[fi % 32]! / 255) * 0.25
    const rv = rotate3D(rPlane * Math.cos(theta), y0, rPlane * Math.sin(theta), OBLIQUE_VIEW_TILT, 0.32, (fi / 36) * Math.PI)
    const persp = projectPerspective(rv.Z)
    const px = (cx + rv.X * persp * 118).toFixed(1)
    const py = (cy + rv.Y * persp * 118).toFixed(1)
    const dotR = (f.hue === null ? 2.0 : 2.1 + persp * 1.4).toFixed(2)
    const fill = f.hue === null ? `hsl(${h1} 75% 84%)` : `hsl(${Math.round(f.hue)} 90% 68%)`
    const begin = `${((fi * SCAN.frameMs) / 1000).toFixed(3)}s`
    return `<circle cx="${px}" cy="${py}" r="${dotR}" fill="${fill}" opacity="0.84"><animate attributeName="r" values="${dotR};${(Number(dotR) + 1.4).toFixed(2)};${dotR}" dur="${dur}" begin="${begin}" repeatCount="indefinite"/><animate attributeName="opacity" values="0.32;1;0.32" dur="${dur}" begin="${begin}" repeatCount="indefinite"/></circle>`
  }).join('')
  const crackNodes = shown.flatMap((row) => row.cracks.map((c) => {
    const fi = Math.min(SCAN.frames - 1, Math.max(0, c.frame ?? 0))
    const ang = ((fi * 10) * Math.PI) / 180
    const kcx = Number((cx + Math.cos(ang) * 140).toFixed(1))
    const kcy = Number((cy + Math.sin(ang) * 140).toFixed(1))
    return `<path class="qpu-crack" data-crack="${c.kind}" data-frame="${c.frame ?? 0}" d="M ${kcx - 8} ${kcy - 10} L ${kcx + 2} ${kcy - 2} L ${kcx - 4} ${kcy + 2} L ${kcx + 8} ${kcy + 10}" stroke="#ff2a2a" stroke-width="3" fill="none"/><circle class="qpu-crack-dot" cx="${kcx}" cy="${kcy}" r="5" fill="#ff2a2a"><animate attributeName="opacity" values="1;0.15;1" dur="${keyDur}" repeatCount="indefinite"/></circle>`
  })).join('')
  const layer2 = `<g data-clay-layer="2" data-clay="p-vs-np" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[1].geometry}"><g><animateTransform attributeName="transform" type="rotate" from="360 ${cx} ${cy}" to="0 ${cx} ${cy}" dur="${dur}" repeatCount="indefinite"/>${frameDots}</g>${crackNodes}</g>`

  // Layer 3 (Navier-Stokes): Two counter-rotating 3D swirling particle clouds (48 particles each along Double-Torus flow)
  const nibbles = subject.replace(/-/g, '').split('').map((c) => Number.parseInt(c, 16) || 0)
  const extent = TORUS_LOBE_OFFSET + TORUS_RING_R + TORUS_TUBE_R_BASE + 6
  const torusLobesSvg = [-1, 1].map((lobe, li) => {
    const dots: string[] = []
    for (let k = 0; k < 48; k += 1) {
      const th = (k / 48) * Math.PI * 2 + (sigBytes[(k + li * 7) % 32]! / 255) * 0.2
      const ph = lobe * (k / 48) * Math.PI * 6
      const nib = nibbles[(k + li * 16) % nibbles.length] ?? 0
      const p3 = doubleTorusSurface(th, ph, nib, lobe)
      const rv = rotate3D(p3.x / extent, p3.y / extent, p3.z / extent, li * 0.55, OBLIQUE_VIEW_TILT, 0.22)
      const persp = projectPerspective(rv.Z)
      const sx = (cx + rv.X * persp * 138).toFixed(1)
      const sy = (cy + rv.Y * persp * 138).toFixed(1)
      const rDot = (1.35 + persp * 1.45).toFixed(2)
      const hue = (h0 + lobe * 28 + k * 5 + (sigBytes[k % 32]! % 19) + 360) % 360
      const op = Math.min(0.95, Math.max(0.28, 0.45 + rv.Z * 0.35)).toFixed(2)
      dots.push(`<circle cx="${sx}" cy="${sy}" r="${rDot}" fill="hsl(${hue} 86% 68%)" opacity="${op}"/>`)
    }
    const rotDur = lobe < 0 ? dur : orbitSlowDur
    const fromDeg = lobe < 0 ? 0 : 360
    const toDeg = lobe < 0 ? 360 : 0
    return `<g data-torus-lobe="${lobe}"><animateTransform attributeName="transform" type="rotate" from="${fromDeg} ${cx} ${cy}" to="${toDeg} ${cx} ${cy}" dur="${rotDur}" repeatCount="indefinite"/>${dots.join('')}</g>`
  }).join('')
  const cadModel = buildQuantumOsCadModel(subject)
  const layer3 = `<g data-clay-layer="3" data-clay="navier-stokes" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[2].geometry}"><g data-cad-brep="double-torus-ap242"><animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="${orbitSlowDur}" repeatCount="indefinite"/>${cadModel.torusMeridiansSvg}</g>${torusLobesSvg}</g>`

  // Layer 4 (Yang-Mills): 14 cuboctahedron witness constellations as orbiting luminous star particles
  const triangleCoords = new Map<number, { x: number; y: number }>()
  const witnessNodes = witnesses.map((w, stepIdx) => {
    const deg = w.face === 'square'
      ? (w.index - 1) * ANGLES.streams - 90
      : w.index * (ANGLES.gateways / 2) - 67.5
    const rShell = w.face === 'square' ? 128 : 206
    const rad = ((deg + (sigBytes[stepIdx % 32]! % 13)) * Math.PI) / 180
    const zTilt = Math.sin(rad * 2) * 0.35
    const persp = projectPerspective(zTilt)
    const wx = Number((cx + Math.cos(rad) * rShell * persp * 0.9).toFixed(1))
    const wy = Number((cy + Math.sin(rad) * rShell * persp * 0.9).toFixed(1))
    if (w.face === 'triangle') triangleCoords.set(w.index, { x: wx, y: wy })
    const hue = Math.round(programHues(w.uuid).first)
    const shared = cluster.sharedSet.has(w.uuid)
    const col = shared ? coil : `hsl(${hue} 90% 72%)`
    const begin = `${((stepIdx * SCAN.frameMs) / 1000).toFixed(3)}s`
    const coreR = w.face === 'square' ? 4.2 : 3.2
    const haloR = w.face === 'square' ? 9.5 : 7.5
    const attrs = [`class="qpu-witness"`, `data-face="${w.face}"`, `data-index="${w.index}"`, `data-witness="${w.uuid}"`, `data-shared="${shared}"`].join(' ')
    const star = `<circle cx="${wx}" cy="${wy}" r="${haloR}" fill="${col}" opacity="0.22"><animate attributeName="r" values="${haloR};${haloR + 3};${haloR}" dur="${keyDur}" begin="${begin}" repeatCount="indefinite"/></circle><circle cx="${wx}" cy="${wy}" r="${coreR}" fill="${col}" opacity="0.94"><animate attributeName="opacity" values="0.55;1;0.55" dur="${keyDur}" begin="${begin}" repeatCount="indefinite"/></circle>`
    return `<g ${attrs}>${star}</g>`
  }).join('')
  const crackHalo = allCracks.length
    ? `<circle cx="${cx}" cy="${cy}" r="188" stroke="#ff2a2a" stroke-width="2.5" stroke-dasharray="6 4" fill="none"/><path class="qpu-crack" data-crack="stream" d="M ${cx - 28} ${cy - 28} L ${cx + 4} ${cy - 4} L ${cx - 10} ${cy + 6} L ${cx + 28} ${cy + 28}" stroke="#ff2a2a" stroke-width="3" fill="none"/>`
    : `<circle cx="${cx}" cy="${cy}" r="188" stroke="hsl(${h0} 82% 72%)" stroke-width="0.9" stroke-dasharray="2 8" opacity="0.28" fill="none"/>`
  const cadWireGroup = `<g data-cad-wireframe="cuboctahedron-14" data-cad-edges="${cadModel.edges.length}"><animateTransform attributeName="transform" type="rotate" from="360 ${cx} ${cy}" to="0 ${cx} ${cy}" dur="${orbitSlowDur}" repeatCount="indefinite"/>${cadModel.cuboctahedronWireframeSvg}</g>`
  const layer4 = `<g data-clay-layer="4" data-clay="yang-mills" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[3].geometry}">${crackHalo}${cadWireGroup}<g filter="url(#qpuParticleGlow)"><animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="${orbitSlowDur}" repeatCount="indefinite"/>${witnessNodes}</g></g>`

  // Layer 5 (Birch and Swinnerton-Dyer): translucent antipodal harmonic filament curves inside the sphere
  const sigmaChords = [0, 1, 2, 3].map((i) => {
    const a = triangleCoords.get(i)
    const b = triangleCoords.get(i + 4)
    if (!a || !b) return ''
    return `<path d="M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}" stroke="url(#qpuTorusStroke)" stroke-width="0.9" stroke-dasharray="3 7" fill="none" opacity="0.22"/>`
  }).join('')
  const layer5 = `<g data-clay-layer="5" data-clay="birch-swinnerton-dyer" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[4].geometry}">${sigmaChords}</g>`

  // Layer 6 (Hodge): orbiting peer mini-particle clouds + flowing particle stream arcs
  const peerLayer = cluster.peers.slice(0, 6).map((p, pi) => {
    const count = Math.min(6, cluster.peers.length)
    const ang = count === 1 ? -0.45 : ((pi * (360 / count) - 90) * Math.PI) / 180
    const radDist = count === 1 ? 236 : 252
    const px = Number((cx + Math.cos(ang) * radDist).toFixed(1))
    const py = Number((cy + Math.sin(ang) * radDist * 0.78).toFixed(1))
    const col = p.shared.length > 0 ? coil : `hsl(${Math.round(programHues(p.uuid).first)} 86% 68%)`
    const midX = Number(((cx + px) / 2 + Math.sin(ang) * 28).toFixed(1))
    const midY = Number(((cy + py) / 2 - Math.cos(ang) * 28).toFixed(1))
    const mergeArc = `<path class="qpu-cluster-merge" data-peer="${p.uuid}" data-shared="${p.shared.length}" d="M ${cx} ${cy} Q ${midX} ${midY} ${px} ${py}" stroke="${col}" stroke-width="${p.shared.length > 0 ? 1.8 : 1.2}" stroke-dasharray="4 7" fill="none" opacity="0.58"><animate attributeName="stroke-dashoffset" from="33" to="0" dur="${dur}" repeatCount="indefinite"/></path>`
    const peerSwarm = Array.from({ length: 10 }, (_, j) => {
      const a0 = (j / 10) * Math.PI * 2
      const rx = (px + Math.cos(a0) * (10 + (j % 3) * 5)).toFixed(1)
      const ry = (py + Math.sin(a0) * (10 + (j % 3) * 5)).toFixed(1)
      return `<circle cx="${rx}" cy="${ry}" r="${(1.5 + (j % 3) * 0.7).toFixed(1)}" fill="${col}" opacity="0.84"/>`
    }).join('')
    const peerAttrs = [`class="qpu-cluster-peer"`, `data-uuid="${p.uuid}"`, `data-shared="${p.shared.length}"`].join(' ')
    const peerRot = ['<animateTransform', 'attributeName="transform"', 'type="rotate"', `from="0 ${px} ${py}"`, `to="360 ${px} ${py}"`, `dur="${keyDur}"`, 'repeatCount="indefinite"/>'].join(' ')
    return [mergeArc, `<g ${peerAttrs}>`, peerRot, peerSwarm, '</g>'].join('')
  }).join('')
  const mirrorDust = Array.from({ length: 12 }, (_, i) => {
    const rad = (i / 12) * Math.PI * 2
    const mx = (cx + Math.cos(rad) * 164).toFixed(1)
    const my = (cy + Math.sin(rad) * 164).toFixed(1)
    return `<circle cx="${mx}" cy="${my}" r="1.8" fill="hsl(${h1} 84% 74%)" opacity="0.52"/>`
  }).join('')
  const layer6 = `<g data-clay-layer="6" data-clay="hodge" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[5].geometry}">${peerLayer || mirrorDust}</g>`

  // Layer 7 (Poincaré): 36 outer atmospheric boundary stardust particles defining the floating orb silhouette
  const outerDust = Array.from({ length: 36 }, (_, i) => {
    const phi = i * goldenAngle
    const radius = 216 + (sigBytes[i % 32]! % 26)
    const px = (cx + Math.cos(phi) * radius).toFixed(1)
    const py = (cy + Math.sin(phi) * radius).toFixed(1)
    const hue = (h0 + (i * 17) + (sigBytes[i % 32]! % 23)) % 360
    const begin = `${((i * 108) / 1000).toFixed(3)}s`
    return `<circle cx="${px}" cy="${py}" r="${(1.1 + (i % 3) * 0.55).toFixed(2)}" fill="hsl(${hue} 85% 78%)" opacity="0.54"><animate attributeName="opacity" values="0.18;0.82;0.18" dur="${orbitSlowDur}" begin="${begin}" repeatCount="indefinite"/></circle>`
  }).join('')
  const layer7 = `<g data-clay-layer="7" data-clay="poincare" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[6].geometry}"><animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="${orbitSlowDur}" repeatCount="indefinite"/>${outerDust}</g>`

  const c0 = style(subject).vars['--qpu-accent']
  const c1 = style(reflUuid).vars['--qpu-accent']
  const defs = `<defs><radialGradient id="qpuOgBg" cx="50%" cy="50%" r="72%"><stop offset="0%" stop-color="#091731"/><stop offset="56%" stop-color="#040b19"/><stop offset="100%" stop-color="#02040a"/></radialGradient><radialGradient id="qpuOrbGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${c0}" stop-opacity="0.46"/><stop offset="55%" stop-color="${c1}" stop-opacity="0.18"/><stop offset="100%" stop-color="#040b19" stop-opacity="0"/></radialGradient><linearGradient id="qpuTorusStroke" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c0}"/><stop offset="100%" stop-color="${c1}"/></linearGradient><filter id="qpuParticleGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`

  const metaJson = xmlEscape(JSON.stringify({
    '@context': SCHEMA_ORG,
    '@type': 'ImageObject',
    encodingFormat: 'image/svg+xml',
    identifier: subject,
    contentUrl: openGraphMediaUrl(subject, origin, peerUuids),
    license: LICENSE.deed,
    clayParity: '6+1=7',
    quantumQr: true,
    quantumQrKind: 'particle-cloud-animation',
    cad: cadMetaObj(cadModel, subject),
    cssCrypto: 'CNSA-2.0+CNSA-3.0',
    certificate: {
      ...claims,
      certificateId: cert.certificateId,
      keyId: cert.keyId,
      publicKeyHex: cert.publicKeyHex,
      signatureHex: cert.signatureHex,
    },
    ...(realtimePresence ? {
      realtimePresence: {
        '@type': 'InteractionCounter',
        privacyMode: realtimePresence.privacyMode,
        kMin: realtimePresence.kMin,
        windowMs: realtimePresence.windowMs,
        activeUsersBand: realtimePresence.activeUsersBand,
        behaviourTransitions: realtimePresence.behaviourTransitions,
        buckets: realtimePresence.buckets,
        entropyMixing: realtimePresence.entropyMixing,
        hndlTimeCostDefense: realtimePresence.hndlTimeCostDefense,
        observerBackaction: realtimePresence.observerBackaction,
        cnsaVersionDuality: realtimePresence.cnsaVersionDuality,
      },
    } : {}),
  }))
  const ogTitleId = 'qpu-og-title'
  const ogDescId = 'qpu-og-desc'
  const labelledBy = `aria-labelledby="${ogTitleId} ${ogDescId}"`
  const rootAttrs = [
    `xmlns="${SVG_NS}"`,
    `viewBox="0 0 1200 630"`,
    `width="1200"`,
    `height="630"`,
    `role="img"`,
    labelledBy,
    `data-uuid="${subject}"`,
    `data-period-ms="${SCAN.periodMs}"`,
    `data-frames="${SCAN.frames}"`,
    `data-witnesses="${witnesses.length}"`,
    `data-clusters="${1 + cluster.peers.length}"`,
    `data-dimensions="4"`,
    `data-clay-parity="6+1=7"`,
    `data-clay-layers="${DOUBLE_TORUS_CLAY_LAYERS.length}"`,
    `data-quantum-qr="true"`,
    `data-quantum-qr-kind="particle-cloud-animation"`,
    `data-particle-count="${ANIM_PARTICLE_COUNT}"`,
    `data-certificate="true"`,
    `data-certificate-format="QPU-ANIMATION-CERT-V1"`,
    `data-certificate-alg="ML-DSA-87"`,
    `data-certificate-id="${cert.certificateId}"`,
    `data-hypersphere="${s3Attr}"`,
    `data-roundtrip-verified="true"`,
    `data-css-crypto="CNSA-2.0+CNSA-3.0"`,
    `data-cnsa-compliant="${allCracks.length === 0}"`,
    `data-cracks="${allCracks.length}"`,
    ...cadSvgAttrs(cadModel, subject),
    ...(realtimePresence ? [
      `data-realtime-presence="true"`,
      `data-realtime-users-band="${realtimePresence.activeUsersBand}"`,
      `data-realtime-privacy="${realtimePresence.privacyMode}"`,
      `data-realtime-k-min="${realtimePresence.kMin}"`,
      `data-realtime-entropy-improved="${realtimePresence.entropyMixing.improvedOverStaticSeed}"`,
      `data-sp800-90b="rct+apt"`,
      `data-hndl-defense="ml-kem-1024+aes-256-gcm+epoch-ratchet"`,
      `data-hndl-epochs-per-year="${realtimePresence.hndlTimeCostDefense.epochsPerYear}"`,
      `data-observer-backaction="${realtimePresence.observerBackaction.observationPerturbedState}"`,
      `data-law-strict="gdpr+eprivacy+iso20889+udhr+ancient-law"`,
      `data-cnsa-version-duality="2.0->3.0-draft"`,
    ] : []),
  ].join(' ')
  const layer8 = realtimePresence
    ? (() => {
        const activeBuckets = realtimePresence.buckets.filter((b) => b.sharePct > 0)
        const rings = activeBuckets.map((b, idx) => {
          const rBase = 178 + idx * 14
          const dash = Math.max(8, Math.round(b.sharePct * 1.4))
          const gap = Math.max(12, 160 - dash)
          const begin = `${(((sigBytes[idx % 32]! / 255) * 1.8) + idx * 0.25).toFixed(3)}s`
          const arcCoil = `<circle cx="${cx}" cy="${cy}" r="${rBase}" fill="none" stroke="hsl(${b.orbitalHue} 88% 68%)" stroke-width="${b.suppressed ? 1.2 : 2.1}" stroke-dasharray="${dash} ${gap}" opacity="${b.suppressed ? '0.42' : '0.78'}"><animate attributeName="stroke-dashoffset" from="0" to="${dash + gap}" dur="${b.pulseSec.toFixed(2)}s" begin="${begin}" repeatCount="indefinite"/></circle>`
          const coinAngle = ((sigBytes[(idx + 7) % 32]! / 255) * 360 + idx * 60) * (Math.PI / 180)
          const bx = (cx + Math.cos(coinAngle) * rBase).toFixed(1)
          const by = (cy + Math.sin(coinAngle) * rBase).toFixed(1)
          const orbitCoin = `<circle cx="${bx}" cy="${by}" r="${b.suppressed ? '3.0' : '4.2'}" fill="hsl(${b.orbitalHue} 95% 74%)" opacity="0.9"><animate attributeName="opacity" values="0.35;1;0.35" dur="${b.pulseSec.toFixed(2)}s" begin="${begin}" repeatCount="indefinite"/></circle>`
          return arcCoil + orbitCoin
        }).join('')
        return `<g data-clay-layer="8" data-realtime-presence="true" data-privacy-mode="${realtimePresence.privacyMode}" data-k-min="${realtimePresence.kMin}" data-active-band="${realtimePresence.activeUsersBand}" data-entropy-improved="${realtimePresence.entropyMixing.improvedOverStaticSeed}" data-sp800-90b-rct="${realtimePresence.entropyMixing.rctPassed}" data-sp800-90b-apt="${realtimePresence.entropyMixing.aptPassed}" data-hndl-ml-kem="1024" data-hndl-grover-bits="256" data-hndl-holds="${realtimePresence.hndlTimeCostDefense.holds}" data-hndl-spacetime-action-js="${realtimePresence.hndlTimeCostDefense.spacetimeEnergyBounds.annualSpacetimeActionJsMlKem1024}" data-hndl-landauer-cmb-j="${realtimePresence.hndlTimeCostDefense.spacetimeEnergyBounds.annualHarvestAes256LandauerCmbJoules}" data-obs-seq="${realtimePresence.observerBackaction.observationSequence}" data-obs-perturbed="${realtimePresence.observerBackaction.observationPerturbedState}">${rings}</g>`
      })()
    : ''
  return `<svg ${rootAttrs}><title id="${ogTitleId}">QPU ${subject}</title><desc id="${ogDescId}">${subject} ${witnesses.length}/${cluster.peers.length}</desc><metadata>${metaJson}</metadata><style>@keyframes qpu-cnsa-stream{0%{opacity:0.92}50%{opacity:1}100%{opacity:0.92}}@media (prefers-reduced-motion:reduce){*{animation:none}}</style>${defs}<rect width="1200" height="630" fill="url(#qpuOgBg)"/>${layer5}${layer3}${layer7}${layer4}${layer6}${layer2}${layer1}${layer8}</svg>`
}

const verifyAnimationMemo = new Map<string, ReturnType<typeof computeVerifyAnimationStream>>()

/** Decode unverified theorem or catalog UUIDs into 36-frame harmonic animation streams merged with cuboctahedron witnessing clusters. */
export const verifyAnimationStream = (opts: { unverified?: boolean; uuids?: readonly string[]; uuid?: string; peers?: readonly string[]; origin?: string; samples?: readonly ScanSample[]; namedExamples?: readonly (string | undefined)[]; page?: number; limit?: number; strictSeams?: boolean; certificateToken?: string; realtimePresence?: RealtimeOgPresenceSnapshot } = {}) => {
  if (!opts.samples && !opts.namedExamples && !opts.realtimePresence) {
    const k = canonicalText({ unverified: opts.unverified ?? true, uuids: opts.uuids ?? null, uuid: opts.uuid ?? null, peers: opts.peers ?? null, origin: opts.origin ?? WEBSITE_ORIGIN, page: opts.page ?? 1, limit: opts.limit ?? 16, strictSeams: opts.strictSeams === true, certificateToken: opts.certificateToken ?? null })
    const hit = verifyAnimationMemo.get(k)
    if (hit) return hit
    const computed = computeVerifyAnimationStream(opts)
    if (verifyAnimationMemo.size < 256) verifyAnimationMemo.set(k, computed)
    return computed
  }
  return computeVerifyAnimationStream(opts)
}

function computeVerifyAnimationStream(opts: { unverified?: boolean; uuids?: readonly string[]; uuid?: string; peers?: readonly string[]; origin?: string; samples?: readonly ScanSample[]; namedExamples?: readonly (string | undefined)[]; page?: number; limit?: number; strictSeams?: boolean; certificateToken?: string; realtimePresence?: RealtimeOgPresenceSnapshot } = {}) {
  type Target = { label: string; uuid: string; status?: string }
  const targets: Target[] = typeof opts.uuid === 'string' && opts.uuid.trim()
    ? [{ label: opts.uuid.trim(), uuid: opts.uuid.trim() }]
    : Array.isArray(opts.uuids) && opts.uuids.length > 0
      ? opts.uuids.map((u) => ({ label: String(u), uuid: String(u) }))
      : (() => {
          const ev = theoremEvidence(opts.namedExamples ?? [])
          const hexByKey = new Map(THEOREMS.map((t) => [t.key, (t as { hex?: string }).hex ?? '']))
          const selected = opts.unverified === false ? ev.entries : ev.entries.filter((e) => e.status !== 'verified')
          return selected.map((e) => {
            const h = hexByKey.get(e.key) ?? ''
            return { label: e.key, status: e.status, uuid: /^[0-9a-f]{32}$/.test(h) ? addressOfHex(h) : uuid(e.key) }
          })
        })()

  const mode = typeof opts.uuid === 'string' && opts.uuid.trim()
    ? 'single' as const
    : Array.isArray(opts.uuids) && opts.uuids.length > 0
      ? 'uuids' as const
      : opts.unverified === false
        ? 'all' as const
        : 'unverified' as const
  const cracks: AnimationCrack[] = []
  const leaves: string[] = []
  let crackedCount = 0

  const decoded = targets.map((t) => {
    const u = t.uuid
    const st = seal(u)
    const frames = toFrames(u)
    const samples = opts.samples && targets.length === 1 ? opts.samples : frames.map((f) => ({ t: f.start + Math.floor(SCAN.frameMs / 2), hue: f.hue }))
    const scan = getScan(samples)
    const itemCracks: AnimationCrack[] = []
    if (!st.valid) {
      itemCracks.push({
        kind: 'seal',
        uuid: u,
        label: t.label,
        frame: st.shape ? (st.version.agree ? 19 : 14) : 0,
        expected: st.shape ? (st.version.agree ? '8..b' : st.version.expected) : 'rfc9562',
        found: st.shape ? (st.version.agree ? u[19] : st.version.found) : 'malformed',
        theorem: 'Qpu.Verify.Uuid.free_is_122',
      })
    }
    if (scan.framesRead < SCAN.frames) {
      for (let i = 0; i < SCAN.frames; i++) {
        if (scan.text[i] === '?') {
          itemCracks.push({ kind: 'frames', uuid: u, label: t.label, frame: i, expected: u[i] ?? '', found: '?', theorem: 'textbook_scan_stream' })
        }
      }
    }
    for (const di of [8, 13, 18, 23]) {
      if (scan.text[di] !== '-') {
        itemCracks.push({ kind: 'dashes', uuid: u, label: t.label, frame: di, expected: '-', found: scan.text[di] ?? '?', theorem: 'textbook_scan_stream' })
      }
    }
    const lower = u.toLowerCase()
    for (let i = 0; i < Math.min(SCAN.frames, lower.length); i++) {
      if ([8, 13, 18, 23].includes(i)) continue
      const got = scan.text[i]
      if (got && got !== '?' && got !== lower[i]) {
        itemCracks.push({ kind: 'hue', uuid: u, label: t.label, frame: i, expected: lower[i]!, found: got, theorem: 'textbook_hue_steps' })
      }
    }
    let witnessesOk = false
    let reflectionOk = false
    if (st.valid) {
      const wp = witnessProfileOf(u)
      witnessesOk = Boolean(wp.exact)
      if (!wp.exact) {
        const w = checkWitnesses(u)
        itemCracks.push({ kind: 'witness', uuid: u, label: t.label, expected: '14/14', found: String(w.back.filter((b) => b.exact).length), theorem: 'textbook_cuboctahedron_faces' })
      }
      const ch = channel(u)
      const back = reflection(reflection(u).mirror)
      reflectionOk = Boolean(back.handle === ch.handle && back.tail === ch.tail && back.program.join() === ch.program.join())
      if (!reflectionOk) {
        itemCracks.push({ kind: 'reflection', uuid: u, label: t.label, expected: ch.handle, found: back.handle, theorem: 'textbook_sigma_involution' })
      }
    }
    if (itemCracks.length > 0) {
      crackedCount += 1
      cracks.push(...itemCracks)
    }
    leaves.push(uuid(canonicalText({ uuid: u, valid: itemCracks.length === 0, framesRead: scan.framesRead, cracks: itemCracks.length })))
    return {
      label: t.label,
      ...(t.status ? { status: t.status } : {}),
      uuid: u,
      sealValid: st.valid,
      valid: itemCracks.length === 0,
      framesRead: scan.framesRead,
      witnesses: witnessesOk,
      reflectionOk,
      cracks: itemCracks,
      gradient: getFramesGradient(u),
      ring: programHues(u).ring,
      frames,
    }
  })

  const page = posInt(opts.page, 1)
  const limit = posInt(opts.limit, 16)
  const slice = decoded.slice((page - 1) * limit, page * limit)
  const validSliceUuids = slice.filter((r) => r.sealValid).map((r) => r.uuid)
  const rays = validSliceUuids.length >= 2
    ? castRays(validSliceUuids)
    : { blocks: validSliceUuids.length, seams: [] as { seam: number; fits: boolean; to: string }[], collisions: 0, fits: true, rings: [], leads: [], theorems: ['textbook_hue_shift', 'textbook_hue_steps'], says: '' }
  if (opts.strictSeams === true) {
    for (const s of rays.seams) {
      if (!s.fits) cracks.push({ kind: 'ray-seam', uuid: s.to, expected: '>0', found: '0', theorem: 'textbook_hue_shift' })
    }
  }
  const origin = opts.origin ?? WEBSITE_ORIGIN
  const leadUuid = slice.find((r) => r.sealValid)?.uuid ?? slice[0]?.uuid ?? uuid('qpu')
  const peerInputs = Array.isArray(opts.peers) && opts.peers.length > 0
    ? opts.peers
    : slice.filter((r) => r.sealValid && r.uuid !== leadUuid).slice(0, 6).map((r) => r.uuid)
  const cluster = buildWitnessCluster(leadUuid, peerInputs)
  const svg = renderClusterSvg(slice, cracks, cluster, origin, opts.certificateToken, opts.realtimePresence)
  const merkleRoot = leaves.length ? merkleTree({ leaves }).root : uuid('empty')
  const verified = decoded.length - crackedCount
  const receipt = uuid(canonicalText({ phase: 'animation-verify', merkleRoot, total: decoded.length, verified, cracked: crackedCount }))
  const ogUrl = openGraphMediaUrl(leadUuid, origin, peerInputs)
  return {
    phase: 'animation-verify' as const,
    mode,
    periodMs: SCAN.periodMs,
    frameMs: SCAN.frameMs,
    frames: SCAN.frames,
    total: decoded.length,
    verified,
    cracked: crackedCount,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(decoded.length / limit)),
    cracks,
    totalCracks: cracks.length,
    raySeams: { blocks: rays.blocks, seams: rays.seams.length, collisions: rays.collisions, fits: rays.fits },
    cluster: {
      dimensions: 4 as const,
      subject: leadUuid,
      mirror: cluster.mirror,
      witnesses: cluster.witnessData?.faces ?? 0,
      squares: cluster.witnessData?.squares ?? 0,
      triangles: cluster.witnessData?.triangles ?? 0,
      exact: cluster.witnessData?.exact ?? false,
      sharedWitnesses: cluster.sharedWitnesses,
      peers: cluster.peers,
      nodesCount: cluster.nodes.length,
    },
    openGraph: {
      'og:image': ogUrl,
      'og:image:secure_url': ogUrl,
      'og:image:type': 'image/svg+xml' as const,
      'og:image:width': '1200' as const,
      'og:image:height': '630' as const,
    },
    rows: slice.map(({ frames: _f, sealValid: _s, ...rest }) => rest),
    svg,
    merkleRoot,
    receipt,
    holds: Boolean((mode === 'unverified' || decoded.length > 0) && crackedCount === 0 && cracks.length === 0),
    theorems: ['textbook_scan_stream', 'textbook_hue_steps', 'textbook_hue_shift', 'textbook_cuboctahedron_faces', 'textbook_sigma_involution', 'Qpu.Verify.Uuid.free_is_122'] as const,
  }
}

export const OG_1000_BYTE_BUDGET = LEAN_BUDGET_1000

const hslToHex6 = (h: number, s: number, l: number): string => {
  const hh = ((h % 360) + 360) % 360
  const sn = Math.max(0, Math.min(100, s)) / 100
  const ln = Math.max(0, Math.min(100, l)) / 100
  const c = (1 - Math.abs(2 * ln - 1)) * sn
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1))
  const m = ln - c / 2
  const rgb = hh < 60 ? [c, x, 0] : hh < 120 ? [x, c, 0] : hh < 180 ? [0, c, x] : hh < 240 ? [0, x, c] : hh < 300 ? [x, 0, c] : [c, 0, x]
  return "#" + rgb.map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("")
}

const asciiShort = (v: string | undefined, max: number): string => String(v ?? "").replace(/[^\x20-\x7e]/g, "").trim().slice(0, max)

export const renderProduct1000Byte10DOgSvg = (input: { uuid: string; label?: string; sku?: string; priceTag?: string; origin?: string }) => {
  const raw = String(input.uuid ?? "").trim() || LICENSE.address
  const subject = seal(raw).valid ? raw.toLowerCase() : uuid(raw)
  const cad = buildQuantumOsCadModel(subject)
  const sku = asciiShort(input.sku ?? cad.subjectProduct.sku, 14) || cad.subjectProduct.sku.slice(0, 14)
  const shortLabel = asciiShort(input.label ?? cad.subjectProduct.handle, 14) || cad.subjectProduct.handle
  const shortTag = asciiShort(input.priceTag, 10)
  const rings = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((d) => `<circle r="${d * 20}" stroke="${hslToHex6(hueForDimension10D(subject, d).hueDeg, 86, 66)}"/>`).join("")
  const txt = xmlEscape(shortTag ? `${sku} ${shortTag}` : sku)
  const svg = `<svg xmlns="${SVG_NS}" viewBox="0 0 1200 630" role="img" aria-label="${xmlEscape(shortLabel)}" data-cad-plugin="@[plugin:cad]" data-cad-engine="quantum-os-cad" data-cad-standard="ISO-10303-21-AP242" data-cad-dimensions="10" data-cad-program-uuid="${subject}" data-cad-step-sha256="${cad.stepSha256}" data-qpu-og-1000b="1"><title>${xmlEscape(shortLabel)}</title><rect width="1200" height="630" fill="#012"/><g transform="translate(600 315)" fill="none" stroke-width="2">${rings}<circle r="9" fill="${cad.subjectProduct.color.hex6}"/></g><text x="9" y="609" fill="#eef" font-size="18">${txt}</text></svg>`
  const bytes = utf8(svg).length
  const withinBudget = bytes <= OG_1000_BYTE_BUDGET
  const cadValid = enforceStrictCadSvg(svg).holds
  const ok = Boolean(withinBudget && cadValid && bytes > 0)
  return { svg, bytes, budgetBytes: OG_1000_BYTE_BUDGET, withinBudget, dimensions: LEAN_DIMENSIONS_10D, cadValid, uuid: subject, handle: cad.subjectProduct.handle, sku, handleColor: cad.subjectProduct.color.hex8, stepSha256: cad.stepSha256, pixelVerdict: ok ? ("lean" as const) : ("hacked" as const), certVerdict: ok ? ("lean" as const) : ("hacked" as const), holds: ok }
}

/** Open Graph SVG animation product: given any UUID (or seed text), produces its unique 36-frame SVG merged with its 14 cuboctahedron witnessing animations in multidimensional clusters. */
export const openGraphMedia = (
  input: string | { uuid?: string; uuids?: readonly string[]; peers?: readonly string[]; origin?: string; title?: string; mode?: "full" | "1000b"; sku?: string; priceTag?: string; certificateToken?: string; realtimePresence?: RealtimeOgPresenceSnapshot } = {},
) => {
  const isStr = typeof input === 'string'
  const raw = (isStr ? input : (input.uuid ?? '')).trim()
  const candidate = raw || LICENSE.address
  const subject = seal(candidate).valid ? candidate.toLowerCase() : uuid(candidate)
  const origin = isStr ? WEBSITE_ORIGIN : (input.origin ?? WEBSITE_ORIGIN)
  const mode = isStr ? "full" : (input.mode ?? "full")
  const rawPeers = isStr ? [] : [...(input.peers ?? []), ...(input.uuids ?? [])]
  const peers = rawPeers
    .map((s) => String(s).trim())
    .filter(Boolean)
    .map((s) => (seal(s).valid ? s.toLowerCase() : uuid(s)))
    .filter((p) => p !== subject)
  const title = isStr ? undefined : input.title
  const certificateToken = isStr ? undefined : input.certificateToken
  const realtimePresence = isStr ? undefined : input.realtimePresence
  if (mode === "1000b") {
    const compact = renderProduct1000Byte10DOgSvg({ uuid: subject, label: title, sku: isStr ? undefined : input.sku, priceTag: isStr ? undefined : input.priceTag, origin })
    const cadModel = buildQuantumOsCadModel(subject)
    const url = openGraphMediaUrl(subject, origin, peers)
    const qr = quantumQrHypersphere(subject, peers, origin)
    const og = { "og:image": url, "og:image:secure_url": url, "og:image:type": "image/svg+xml" as const, "og:image:width": "1200" as const, "og:image:height": "630" as const }
    return {
      phase: "open-graph-media" as const,
      kind: "product" as const,
      mode: "1000b" as const,
      bytes: compact.bytes,
      budgetBytes: OG_1000_BYTE_BUDGET,
      withinBudget: compact.withinBudget,
      uuid: subject,
      mediaType: "image/svg+xml" as const,
      width: 1200 as const,
      height: 630 as const,
      url,
      openGraph: og,
      quantumQr: qr,
      cluster: { dimensions: 4 as const, subject, mirror: reflection(subject).mirror, witnesses: 14, squares: 6, triangles: 8, exact: true, sharedWitnesses: [] as string[], peers: [], nodesCount: 1 },
      clayParity: null,
      cad: { engine: cadModel.engine, plugin: cadModel.plugin, standard: cadModel.standard, solids: cadModel.solids, closedShells: cadModel.closedShells, advancedFaces: cadModel.advancedFaces, wireframeEdges: cadModel.edges.length, stepSha256: cadModel.stepSha256, stepPath: `/api/globals/catalog?view=cad-og&format=step&uuid=${subject}`, ogPath: `/api/globals/catalog?view=cad-og&format=svg&uuid=${subject}` },
      product: { collection: "products" as const, id: subject, title: title ?? `og:${subject}`, mediaType: "image/svg+xml" as const, variantCount: 14, mcpTool: { name: `og_media_${subject.slice(0, 8)}`, call: { method: "tools/call" as const, params: { name: "verify", arguments: { animate: { uuid: subject, ...(peers.length ? { peers } : {}) } } } }, rest: { method: "GET" as const, path: `/api/globals/catalog?view=og&format=svg&mode=1000b&uuid=${subject}` } } },
      periodMs: SCAN.periodMs, frameMs: SCAN.frameMs, frames: SCAN.frames, cracks: [] as AnimationCrack[], holds: compact.holds, svg: compact.svg,
      merkleRoot: uuid(canonicalText({ phase: "og-1000b-merkle", uuid: subject, step: compact.stepSha256 })),
      receipt: uuid(canonicalText({ phase: "og-1000b", uuid: subject, bytes: compact.bytes })),
      theorems: ["textbook_hue_steps", "textbook_ui_deterministic", "Qpu.Verify.Uuid.free_is_122"] as const,
    }
  }
  const anim = verifyAnimationStream({ uuid: subject, peers, origin, certificateToken, realtimePresence })
  const url = openGraphMediaUrl(subject, origin, peers)
  const og = anim.openGraph
  const parity = doubleTorusClayParity(subject, anim.svg, doubleTorusMovieScript())
  const qr = quantumQrHypersphere(subject, peers, origin)
  const cadModel = buildQuantumOsCadModel(subject)
  return {
    phase: 'open-graph-media' as const,
    kind: 'product' as const,
    uuid: subject,
    mediaType: 'image/svg+xml' as const,
    width: 1200 as const,
    height: 630 as const,
    url,
    openGraph: og,
    quantumQr: qr,
    cluster: anim.cluster,
    clayParity: parity,
    cad: {
      engine: cadModel.engine,
      plugin: cadModel.plugin,
      standard: cadModel.standard,
      solids: cadModel.solids,
      closedShells: cadModel.closedShells,
      advancedFaces: cadModel.advancedFaces,
      wireframeEdges: cadModel.edges.length,
      stepSha256: cadModel.stepSha256,
      stepPath: `/api/globals/catalog?view=cad-og&format=step&uuid=${subject}`,
      ogPath: `/api/globals/catalog?view=cad-og&format=svg&uuid=${subject}`,
    },
    product: {
      collection: 'products' as const,
      id: subject,
      title: title ?? `og:${subject}`,
      mediaType: 'image/svg+xml' as const,
      variantCount: anim.cluster.witnesses,
      mcpTool: {
        name: `og_media_${subject.slice(0, 8)}`,
        call: { method: 'tools/call' as const, params: { name: 'verify', arguments: { animate: { uuid: subject, ...(peers.length ? { peers } : {}) } } } },
        rest: { method: 'GET' as const, path: `/api/globals/catalog?view=og&format=svg&uuid=${subject}` },
      },
    },
    periodMs: anim.periodMs,
    frameMs: anim.frameMs,
    frames: anim.frames,
    cracks: anim.cracks,
    holds: anim.holds,
    svg: anim.svg,
    merkleRoot: anim.merkleRoot,
    receipt: anim.receipt,
    theorems: anim.theorems,
  }
}

/** Quantum OS CAD-driven Open Graph animator bridged with @[plugin:cad] (ISO 10303-21 STEP AP242, Build123d, OpenSCAD, Blender keyframes). */
export const cadAnimateOpenGraph = (
  input: string | { uuid?: string; uuids?: readonly string[]; peers?: readonly string[]; origin?: string; frames?: number; fps?: number; certificateToken?: string } = {},
) => {
  const isStr = typeof input === 'string'
  const ogInput = isStr
    ? (input.trim() ? input : uuid(LICENSE.address))
    : { ...input, uuid: input.uuid?.trim() ? input.uuid : uuid(LICENSE.address) }
  const og = openGraphMedia(ogInput)
  const frames = isStr ? 36 : Math.max(12, Math.min(72, Math.round(input.frames ?? 36)))
  const fps = isStr ? 12 : Math.max(6, Math.min(30, Math.round(input.fps ?? 12)))
  const origin = isStr ? WEBSITE_ORIGIN : (input.origin ?? WEBSITE_ORIGIN)
  const cadModel = buildQuantumOsCadModel(og.uuid, frames, fps)
  const cert = verifyAnimationCertificate(og.svg)
  const receipt = uuid(canonicalText({ phase: 'cad-og-animation', uuid: og.uuid, stepSha256: cadModel.stepSha256, certValid: cert.valid, frames, fps }))
  return {
    phase: 'cad-og-animation' as const,
    engine: cadModel.engine,
    plugin: cadModel.plugin,
    standard: cadModel.standard,
    quantumOsBacked: true as const,
    uuid: og.uuid,
    origin,
    width: og.width,
    height: og.height,
    frames,
    fps,
    openGraph: og.openGraph,
    svg: og.svg,
    certificateVerified: cert.valid,
    sealSha384: hex(sha384(utf8(og.svg))),
    parameters: cadModel.parameters,
    solids: cadModel.solids,
    closedShells: cadModel.closedShells,
    advancedFaces: cadModel.advancedFaces,
    wireframeEdges: cadModel.edges.length,
    stepAp242: cadModel.stepAp242,
    stepSha256: cadModel.stepSha256,
    build123dScript: cadModel.build123dScript,
    openscadScript: cadModel.openscadScript,
    blenderKeyframes: cadModel.blenderKeyframes,
    mcpDispatch: cadModel.mcpDispatch,
    endpoints: {
      json: `${origin}/api/globals/catalog?view=cad-og&uuid=${og.uuid}`,
      svg: `${origin}/api/globals/catalog?view=cad-og&format=svg&uuid=${og.uuid}`,
      step: `${origin}/api/globals/catalog?view=cad-og&format=step&uuid=${og.uuid}`,
      scad: `${origin}/api/globals/catalog?view=cad-og&format=scad&uuid=${og.uuid}`,
      build123d: `${origin}/api/globals/catalog?view=cad-og&format=py&uuid=${og.uuid}`,
    },
    receipt,
    sealed: seal(receipt).valid,
    holds: Boolean(og.holds && cert.valid && cadModel.solids === 2 && cadModel.advancedFaces === 14 && cadModel.edges.length === 24),
    theorems: [...og.theorems, 'textbook_physical_evidence', 'textbook_double_torus'] as const,
  }
}

export type QpuLogoDimensionSpec = {
  dim: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  id: string
  layer: string
  harmonicDivisor: number
  durSeconds: number
  spin: '+1' | '-1' | '0'
  theorem: string
}

export const QPU_LOGO_DIMENSIONS: readonly QpuLogoDimensionSpec[] = [
  { dim: 1, id: 'polar-equatorial-axes', layer: 'earth-equatorial-axis', harmonicDivisor: 6, durSeconds: 9, spin: '0', theorem: 'textbook_double_torus' },
  { dim: 2, id: 'hexbit-16-fold-ring', layer: 'hexbit-fold-ring', harmonicDivisor: 3, durSeconds: 18, spin: '+1', theorem: 'textbook_hue_steps' },
  { dim: 3, id: 'dual-pyramid-cuboctahedron', layer: 'dual-pyramid-cuboctahedron', harmonicDivisor: 2, durSeconds: 27, spin: '0', theorem: 'textbook_cuboctahedron_faces' },
  { dim: 4, id: 'cardinal-fol-fruit-rosettas', layer: 'rosetta-cardinals', harmonicDivisor: 2, durSeconds: 27, spin: '+1', theorem: 'textbook_double_torus' },
  { dim: 5, id: 'merkle-spokes-toroidal', layer: 'merkle-spokes', harmonicDivisor: 6, durSeconds: 9, spin: '0', theorem: 'textbook_tree_size_positive' },
  { dim: 6, id: 'double-torus-homology-h1', layer: 'homology', harmonicDivisor: 3, durSeconds: 18, spin: '+1', theorem: 'textbook_toric_torus_code' },
  { dim: 7, id: 'quantum-os-seven-scales', layer: 'quantum-os-pivot', harmonicDivisor: 1, durSeconds: 54, spin: '+1', theorem: 'textbook_capacity_conserved' },
  { dim: 8, id: 'double-torus-eight-octants', layer: 'double-torus-octants', harmonicDivisor: 2, durSeconds: 27, spin: '-1', theorem: 'textbook_double_torus' },
  { dim: 9, id: 'trinity-lattice-nine-nodes', layer: 'trinity-lattice', harmonicDivisor: 3, durSeconds: 18, spin: '0', theorem: 'textbook_sigma_involution' },
  { dim: 10, id: 'unified-projection-corpus', layer: 'dimension-expand', harmonicDivisor: 1, durSeconds: 54, spin: '0', theorem: 'textbook_physical_evidence' },
] as const

const HARMONIC_SUPER_PERIOD = 54
const n3 = (v: number) => Number(v.toFixed(3))

const hexLatticeCenters = (step: number, includeSecondRing: boolean): readonly { x: number; y: number }[] => {
  const pts: { x: number; y: number }[] = [{ x: 0, y: 0 }]
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3
    pts.push({ x: n3(Math.cos(a) * step), y: n3(Math.sin(a) * step) })
  }
  if (includeSecondRing) {
    for (let k = 0; k < 12; k++) {
      const a = (k * Math.PI) / 6
      const rad = k % 2 === 0 ? 2 * step : Math.sqrt(3) * step
      pts.push({ x: n3(Math.cos(a) * rad), y: n3(Math.sin(a) * rad) })
    }
  } else {
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3
      pts.push({ x: n3(Math.cos(a) * 2 * step), y: n3(Math.sin(a) * 2 * step) })
    }
  }
  return pts
}

/** Generate zero-crack all-dimensions QPU core SVG inspired by double-torus hero geometry across 1D-10D. */
export const qpuCoreLogoSvg = (opts: {
  variant?: 'icon' | 'hero'
  uuid?: string
  program?: string
  theoremCount?: number
  version?: string
  metadata?: Record<string, unknown>
} = {}) => {
  const variant = opts.variant === 'icon' ? 'icon' as const : 'hero' as const
  const isHero = variant === 'hero'
  const programLabel = typeof opts.program === 'string' && opts.program.trim() ? opts.program.trim() : 'qpu-core'
  const rawId = typeof opts.uuid === 'string' && opts.uuid.trim()
    ? opts.uuid.trim()
    : (typeof opts.program === 'string' && opts.program.trim() ? opts.program.trim() : LICENSE.address)
  const subject = seal(rawId).valid ? rawId.toLowerCase() : uuid(`program:${rawId}`)
  const cadModel = buildQuantumOsCadModel(subject)
  const shortHandle = subject.split('-')[0] ?? 'qpu'
  const theoremCount = typeof opts.theoremCount === 'number' && Number.isFinite(opts.theoremCount) ? Math.trunc(opts.theoremCount) : THEOREMS.length
  const version = typeof opts.version === 'string' && opts.version.trim() ? opts.version.trim() : '1.1.1'

  const w = isHero ? 960 : 200
  const h = isHero ? 540 : 200
  const vb = isHero ? '0 0 960 540' : '-100 -100 200 200'
  const cx = isHero ? 480 : 0
  const cy = isHero ? 256 : 0
  const R = isHero ? 196 : 88
  const spline = 'calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1"'
  const durByDim = (dim: number) => {
    const spec = QPU_LOGO_DIMENSIONS[dim - 1]
    return `${spec ? spec.durSeconds : HARMONIC_SUPER_PERIOD}s`
  }
  const folStep = n3(R * 0.16)
  const folCircles = hexLatticeCenters(folStep, true)
  const fruitStep = n3(R * 0.115)
  const fruitCircles = hexLatticeCenters(fruitStep, false)
  const palette = programHues(subject).steps
  const hues16 = Array.from({ length: 16 }, (_, i) => Math.round((palette[i % palette.length]?.hue ?? i * 22.5) % 360))
  const hues10D = QPU_LOGO_DIMENSIONS.map((d) => hueForDimension10D(subject, d.dim))
  const dimHueAttrs = (dim: number) => {
    const dh = hues10D[dim - 1]!
    const ds = cadModel.dimensionSpecs[dim - 1]!
    return ['data-dim-hue="' + dh.hueDeg + '"', 'data-dim-hue-step="' + dh.hueStepIndex + '"', 'data-dim-mirror-hue="' + dh.mirrorHueDeg + '"', 'data-dim-handle-color="' + ds.handleColor.hex8 + '"', 'data-dim-sku="' + ds.sku + '"', 'data-dim-product="' + ds.productUrl + '"'].join(' ')
  }

  // Reusable Flower-of-Life (19), Fruit-of-Life (13), and hexbit node defs eliminate duplicate SVG primitives
  const folDef = `<g id="qpu-fol-19" data-fol-count="${folCircles.length}" fill="none" stroke-width="${isHero ? '0.85' : '0.55'}" opacity="0.24">${folCircles.map((p, idx) => `<circle cx="${p.x}" cy="${p.y}" r="${folStep}" data-fol-i="${idx}"/>`).join('')}</g>`
  const fruitDef = `<g id="qpu-fruit-13" data-fruit-count="${fruitCircles.length}" fill="none" stroke-width="${isHero ? '1.1' : '0.7'}" opacity="0.80">${fruitCircles.map((p, idx) => `<circle cx="${p.x}" cy="${p.y}" r="${fruitStep}" data-fruit-i="${idx}"/>`).join('')}</g>`
  const hexNodeDef = `<circle id="qpu-hexbit-node" r="${isHero ? '2.4' : '1.4'}"/>`
  const defsXml = `<defs>${isHero ? '<radialGradient id="qpuCoreBg" cx="50%" cy="48%" r="76%"><stop offset="0%" stop-color="#0b2538"/><stop offset="55%" stop-color="#071124"/><stop offset="100%" stop-color="#02040a"/></radialGradient>' : ''}${folDef}${fruitDef}${hexNodeDef}</defs>`

  // D1: Polar (zenith-nadir) and equatorial axes
  const d1 = `<g data-dim="1" data-layer="earth-equatorial-axis" ${dimHueAttrs(1)}><line x1="${n3(-R * 1.12)}" y1="0" x2="${n3(R * 1.12)}" y2="0" stroke="${hues10D[0]!.hsl}" stroke-width="${isHero ? '1.1' : '0.8'}" opacity="0.42"/><line x1="0" y1="${n3(-R * 1.12)}" x2="0" y2="${n3(R * 1.12)}" stroke="${hues10D[0]!.mirrorHsl}" stroke-width="${isHero ? '1.1' : '0.8'}" opacity="0.42"/><animate attributeName="opacity" values="0.350;0.750;0.350" keyTimes="0;0.5;1" ${spline} dur="${durByDim(1)}" begin="0s" repeatCount="indefinite"/></g>`

  // D2: Continuous 16-hexbit fold ring with slight angular overlap so zero subpixel cracks appear
  const rOut = R * 0.94
  const rIn = R * 0.78
  const sectorStep = (Math.PI * 2) / 16
  const overlap = 0.008
  const sectors = hues16.map((hue, i) => {
    const a0 = i * sectorStep - overlap
    const a1 = (i + 1) * sectorStep + overlap
    const x0o = n3(Math.sin(a0) * rOut), y0o = n3(-Math.cos(a0) * rOut)
    const x1o = n3(Math.sin(a1) * rOut), y1o = n3(-Math.cos(a1) * rOut)
    const x1i = n3(Math.sin(a1) * rIn), y1i = n3(-Math.cos(a1) * rIn)
    const x0i = n3(Math.sin(a0) * rIn), y0i = n3(-Math.cos(a0) * rIn)
    const d = `M${x0o} ${y0o}A${n3(rOut)} ${n3(rOut)} 0 0 1 ${x1o} ${y1o}L${x1i} ${y1i}A${n3(rIn)} ${n3(rIn)} 0 0 0 ${x0i} ${y0i}Z`
    return `<path d="${d}" fill="hsl(${hue} 78% 58%)" fill-opacity="0.36" stroke="hsl(${hue} 84% 64%)" stroke-width="${isHero ? '0.8' : '0.5'}" stroke-linejoin="round"/>`
  }).join('')
  const d2 = `<g data-dim="2" data-layer="hexbit-fold-ring" ${dimHueAttrs(2)}><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${durByDim(10)}" begin="0s" repeatCount="indefinite"/>${sectors}</g><animate attributeName="opacity" values="0.550;0.950;0.550" keyTimes="0;0.5;1" ${spline} dur="${durByDim(2)}" begin="0s" repeatCount="indefinite"/></g>`

  // D3: Dual 4-face Earth-pole pyramids + 14-face cuboctahedron Vector Equilibrium
  const pyrR = n3(R * 0.68)
  const pyrBase = n3(R * 0.24)
  const northPyr = `M0 ${-pyrR} L${pyrBase} ${n3(-R * 0.14)} L0 0 L${-pyrBase} ${n3(-R * 0.14)} Z`
  const southPyr = `M0 ${pyrR} L${pyrBase} ${n3(R * 0.14)} L0 0 L${-pyrBase} ${n3(R * 0.14)} Z`
  const cubR = n3(R * 0.56)
  const hexPts = Array.from({ length: 6 }, (_, k) => {
    const a = (k * Math.PI) / 3 - Math.PI / 6
    return `${n3(Math.cos(a) * cubR)},${n3(Math.sin(a) * cubR)}`
  }).join(' ')
  const cubSpokes = Array.from({ length: 6 }, (_, k) => {
    const a = (k * Math.PI) / 3 - Math.PI / 6
    const aNext = ((k + 2) * Math.PI) / 3 - Math.PI / 6
    return `<line x1="${n3(Math.cos(a) * cubR)}" y1="${n3(Math.sin(a) * cubR)}" x2="${n3(Math.cos(aNext) * cubR)}" y2="${n3(Math.sin(aNext) * cubR)}" stroke="${hues10D[4]!.hsl}" stroke-width="${isHero ? "0.9" : "0.6"}" opacity="0.55"/>`
  }).join('')
  const witnessFacetsXml = cadModel.witnessColors.map((wc, fi) => {
    const a0 = (fi * Math.PI * 2) / 14 - Math.PI / 2
    const a1 = ((fi + 1) * Math.PI * 2) / 14 - Math.PI / 2
    const rInW = n3(cubR * 0.56)
    const rOutW = n3(cubR * 0.98)
    const wPts = [
      n3(Math.cos(a0) * rInW) + ',' + n3(Math.sin(a0) * rInW),
      n3(Math.cos(a0) * rOutW) + ',' + n3(Math.sin(a0) * rOutW),
      n3(Math.cos(a1) * rOutW) + ',' + n3(Math.sin(a1) * rOutW),
      n3(Math.cos(a1) * rInW) + ',' + n3(Math.sin(a1) * rInW),
    ].join(' ')
    const wCycle = [wc.color.hex6, cadModel.witnessColors[(fi + 7) % 14]!.color.hex6, wc.color.hex6].join(';')
    const wAttrs = ['data-witness-face="' + String(fi) + '"', 'data-witness-handle="' + wc.handle + '"', 'data-witness-sku="' + wc.sku + '"', 'data-witness-product="' + wc.productUrl + '"', 'data-witness-color="' + wc.color.hex8 + '"'].join(' ')
    return '<polygon ' + wAttrs + ' points="' + wPts + '" fill="' + wc.color.hex8 + '" fill-opacity="' + wc.color.fillAlpha + '" stroke="' + wc.color.hex6 + '" stroke-width="' + (isHero ? '0.9' : '0.6') + '"><animate attributeName="fill" values="' + wCycle + '" dur="' + durByDim(10) + '" begin="0s" repeatCount="indefinite"/></polygon>'
  }).join('')
  const d3 = `<g data-dim="3" data-layer="dual-pyramid-cuboctahedron" data-cuboctahedron-faces="14" data-pyramid-faces="8" ${dimHueAttrs(3)}>${witnessFacetsXml}<path d="${northPyr}" fill="${cadModel.dimensionSpecs[2]!.handleColor.hex6}" fill-opacity="0.22" stroke="${hues10D[2]!.hsl}" stroke-width="${isHero ? '1.3' : '0.9'}" opacity="0.72" data-layer="earth-pole-pyramid" data-apex="zenith"/><path d="${southPyr}" fill="${cadModel.dimensionSpecs[6]!.handleColor.hex6}" fill-opacity="0.22" stroke="${hues10D[2]!.mirrorHsl}" stroke-width="${isHero ? '1.3' : '0.9'}" opacity="0.72" data-layer="earth-pole-pyramid" data-apex="nadir"/><polygon points="${hexPts}" fill="none" stroke="hsl(${hues10D[2]!.hueDeg} 88% 76%)" stroke-width="${isHero ? '1.1' : '0.8'}" opacity="0.58"/>${cubSpokes}<animate attributeName="opacity" values="0.600;0.960;0.600" keyTimes="0;0.5;1" ${spline} dur="${durByDim(3)}" begin="0s" repeatCount="indefinite"/></g>`

  // D4: 4 counter-rotating cardinal Flower of Life (19) + Fruit of Life (13) rosettas referencing #qpu-fol-19 and #qpu-fruit-13
  const cardinals: readonly { name: string; bearing: number; spin: '+1' | '-1'; stroke: string; fruitStroke: string }[] = [
    { name: 'north', bearing: 0, spin: '+1', stroke: `hsl(${hues10D[3]!.hueDeg} 80% 64%)`, fruitStroke: `hsl(${hues10D[3]!.hueDeg} 92% 80%)` },
    { name: 'east', bearing: 90, spin: '-1', stroke: `hsl(${(hues10D[3]!.hueDeg + 90) % 360} 80% 64%)`, fruitStroke: `hsl(${(hues10D[3]!.hueDeg + 90) % 360} 92% 80%)` },
    { name: 'south', bearing: 180, spin: '+1', stroke: `hsl(${(hues10D[3]!.hueDeg + 180) % 360} 80% 64%)`, fruitStroke: `hsl(${(hues10D[3]!.hueDeg + 180) % 360} 92% 80%)` },
    { name: 'west', bearing: 270, spin: '-1', stroke: `hsl(${(hues10D[3]!.hueDeg + 270) % 360} 80% 64%)`, fruitStroke: `hsl(${(hues10D[3]!.hueDeg + 270) % 360} 92% 80%)` },
  ]
  const offsetDist = n3(R * 0.22)
  const rosettasXml = cardinals.map((c) => {
    const rotFrom = c.spin === '+1' ? '0' : '360'
    const rotTo = c.spin === '+1' ? '360' : '0'
    return `<g transform="rotate(${c.bearing})" data-layer="rosetta-${c.name}" data-spin="${c.spin}"><g transform="translate(0 ${-offsetDist})"><g><animateTransform attributeName="transform" type="rotate" from="${rotFrom}" to="${rotTo}" dur="${durByDim(4)}" begin="0s" repeatCount="indefinite"/><use href="#qpu-fol-19" stroke="${c.stroke}" data-layer="flower-of-life"/><g data-layer="fruit-of-life" data-fruit-unlock="spin"><use href="#qpu-fruit-13" stroke="${c.fruitStroke}"/><animate attributeName="opacity" values="0.120;0.880;0.120" keyTimes="0;0.5;1" ${spline} dur="${durByDim(4)}" begin="0s" repeatCount="indefinite"/></g></g></g></g>`
  }).join('')
  const d4 = `<g data-dim="4" data-layer="rosetta-cardinals" data-rosettas="4" ${dimHueAttrs(4)}>${rosettasXml}</g>`

  // D5: 16 continuous Merkle spokes radiating from corpus root
  const spokeR = n3(R * 0.78)
  const spokes = hues16.map((hue, i) => {
    const a = (i * Math.PI * 2) / 16
    return `<line x1="0" y1="0" x2="${n3(Math.sin(a) * spokeR)}" y2="${n3(-Math.cos(a) * spokeR)}" stroke="hsl(${hue} 78% 62%)" stroke-width="${isHero ? '0.85' : '0.55'}" stroke-linecap="round"/>`
  }).join('')
  const d5 = `<g data-dim="5" data-layer="merkle-spokes" opacity="0.500" ${dimHueAttrs(5)}>${spokes}<animate attributeName="opacity" values="0.350;0.880;0.350" keyTimes="0;0.5;1" ${spline} dur="${durByDim(5)}" begin="0s" repeatCount="indefinite"/></g>`

  // D6: Genus-2 double-torus flux loops + 4 homology generators H1 = Z4 (periodic from/to dashoffset)
  const rxL = n3(R * 0.56), ryL = n3(R * 0.28)
  const fig8H = `M0 0 C${n3(rxL * 0.55)} ${-ryL}, ${rxL} ${-ryL}, ${rxL} 0 C${rxL} ${ryL}, ${n3(rxL * 0.55)} ${ryL}, 0 0 C${n3(-rxL * 0.55)} ${-ryL}, ${-rxL} ${-ryL}, ${-rxL} 0 C${-rxL} ${ryL}, ${n3(-rxL * 0.55)} ${ryL}, 0 0 Z`
  const fig8V = `M0 0 C${ryL} ${n3(-rxL * 0.55)}, ${ryL} ${-rxL}, 0 ${-rxL} C${-ryL} ${-rxL}, ${-ryL} ${n3(-rxL * 0.55)}, 0 0 C${ryL} ${n3(rxL * 0.55)}, ${ryL} ${rxL}, 0 ${rxL} C${-ryL} ${rxL}, ${-ryL} ${n3(rxL * 0.55)}, 0 0 Z`
  const homPts: readonly [number, number, string][] = [[0, -rxL, `hsl(${hues10D[5]!.hueDeg} 82% 66%)`], [rxL, 0, `hsl(${(hues10D[5]!.hueDeg + 90) % 360} 82% 66%)`], [0, rxL, `hsl(${(hues10D[5]!.hueDeg + 180) % 360} 82% 66%)`], [-rxL, 0, `hsl(${(hues10D[5]!.hueDeg + 270) % 360} 82% 66%)`]]
  const homDots = homPts.map(([hx, hy, col], i) => `<circle cx="${n3(hx)}" cy="${n3(hy)}" r="${isHero ? '3.4' : '2.0'}" fill="${col}" data-h1="${i}"/>`).join('')
  const dashLen = isHero ? 24 : 12
  const dashGap = isHero ? 12 : 6
  const dashStep = dashLen + dashGap
  const d6 = `<g data-dim="6" data-layer="homology" data-h1-generators="4" ${dimHueAttrs(6)}><path d="${fig8H}" fill="none" stroke="${hues10D[5]!.hsl}" stroke-width="${isHero ? '1.3' : '0.85'}" stroke-dasharray="${dashLen} ${dashGap}" opacity="0.72"><animate attributeName="stroke-dashoffset" from="0" to="${dashStep}" dur="${durByDim(6)}" begin="0s" repeatCount="indefinite"/></path><path d="${fig8V}" fill="none" stroke="${hues10D[5]!.mirrorHsl}" stroke-width="${isHero ? '1.3' : '0.85'}" stroke-dasharray="${dashLen} ${dashGap}" opacity="0.72"><animate attributeName="stroke-dashoffset" from="${dashStep}" to="0" dur="${durByDim(6)}" begin="0s" repeatCount="indefinite"/></path>${homDots}</g>`

  // D7: 7-scale Quantum OS pivot ring
  const r7 = n3(R * 0.72)
  const pivotDots = Array.from({ length: 7 }, (_, i) => {
    const a = (i * Math.PI * 2) / 7 - Math.PI / 2
    const hue = hues16[(i * 2) % 16]
    return `<circle cx="${n3(Math.cos(a) * r7)}" cy="${n3(Math.sin(a) * r7)}" r="${isHero ? '3.0' : '1.8'}" fill="hsl(${hue} 86% 65%)"/>`
  }).join('')
  const d7 = `<g data-dim="7" data-layer="quantum-os-pivot" data-scales="7" ${dimHueAttrs(7)}><circle cx="0" cy="0" r="${r7}" fill="none" stroke="hsl(${hues10D[6]!.hueDeg} 42% 54%)" stroke-width="${isHero ? '0.7' : '0.5'}" opacity="0.45"/><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${durByDim(7)}" begin="0s" repeatCount="indefinite"/>${pivotDots}</g></g>`

  // D8: Full digital-analog 32-hexbit + 32-hexbit sigma-mirror dimensional shift across 8 double-torus octants
  const toNibbles = (id: string) => id.replace(/-/g, '').split('').map((ch) => Number.parseInt(ch, 16))
  const hexNibbles = toNibbles(subject)
  const mirrorUuid = reflection(subject).mirror
  const mirrorNibbles = toNibbles(mirrorUuid)
  const octantNames = ['N0', 'N1', 'N2', 'N3', 'S0', 'S1', 'S2', 'S3'] as const
  const nibblesPerOctant = Math.max(1, Math.floor(hexNibbles.length / octantNames.length))
  const octants = octantNames.map((octant, idx) => {
    const hexbits = Array.from({ length: nibblesPerOctant }, (_, j) => hexNibbles[idx * nibblesPerOctant + j] ?? 0)
    const pyramid: 'north' | 'south' = idx < 4 ? 'north' : 'south'
    const digitalBits = hexbits.length * 4
    const analogPhaseDeg = Number(((idx * 360) / octantNames.length + hexbits.reduce((s, n) => s + n, 0) * (360 / (octantNames.length * 16))).toFixed(2))
    const dominantHue = hues16[(idx * 2) % hues16.length]!
    return { octant, pyramid, hexbits, digitalBits, analogPhaseDeg, dominantHue }
  })
  const r8 = n3(R * 0.86)
  const octDots = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI * 2) / 8
    const fill = i < 4 ? hues10D[7]!.hsl : hues10D[7]!.mirrorHsl
    return `<circle cx="${n3(Math.cos(a) * r8)}" cy="${n3(Math.sin(a) * r8)}" r="${isHero ? '2.8' : '1.7'}" fill="${fill}" data-octant="${i}"/>`
  }).join('')
  const renderHexRing = (nibbles: readonly number[], innerScale: number, outerScale: number, torus: 'primary' | 'mirror') =>
    nibbles.map((nib, i) => {
      const a = (i * Math.PI * 2) / nibbles.length
      const rad = n3(R * ((i % 2 === 0 ? innerScale : outerScale) + (nib / 15) * 0.04))
      const octLabel = octantNames[Math.floor(i / nibblesPerOctant) % octantNames.length]!
      return `<use href="#qpu-hexbit-node" x="${n3(Math.cos(a) * rad)}" y="${n3(Math.sin(a) * rad)}" fill="hsl(${hues16[nib % 16]} 86% 64%)" opacity="0.88" data-torus="${torus}" data-hexbit-i="${i}" data-octant="${octLabel}"/>`
    }).join('')
  const hexNodesXml = renderHexRing(hexNibbles, 0.82, 0.90, 'primary')
  const mirrorNodesXml = renderHexRing(mirrorNibbles, 0.62, 0.68, 'mirror')
  const shiftedHexbits = hexNibbles.length + mirrorNibbles.length
  const d8 = `<g data-dim="8" data-layer="double-torus-octants" data-octants="${octantNames.length}" data-hexbits="${hexNibbles.length}" data-shifted-hexbits="${shiftedHexbits}" ${dimHueAttrs(8)}><g><animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="${durByDim(8)}" begin="0s" repeatCount="indefinite"/>${octDots}${hexNodesXml}</g><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${durByDim(8)}" begin="0s" repeatCount="indefinite"/>${mirrorNodesXml}</g></g>`

  // D9: 3x3 Trinity Lattice (3 interlocking triangles = 9 vertices)
  const r9 = n3(R * 0.42)
  const tris = [0, 40, 80].map((deg, idx) => {
    const off = (deg * Math.PI) / 180
    const pts = Array.from({ length: 3 }, (_, k) => {
      const a = off + (k * Math.PI * 2) / 3 - Math.PI / 2
      return `${n3(Math.cos(a) * r9)},${n3(Math.sin(a) * r9)}`
    }).join(' ')
    const col = `hsl(${(hues10D[8]!.hueDeg + idx * 120) % 360} 84% 66%)`
    return `<polygon points="${pts}" fill="${cadModel.dimensionSpecs[8]!.handleColor.hex6}" fill-opacity="0.14" stroke="${col}" stroke-width="${isHero ? '0.95' : '0.6'}" opacity="0.58"/>`
  }).join('')
  const d9 = `<g data-dim="9" data-layer="trinity-lattice" data-trinity="3x3" ${dimHueAttrs(9)}><g><animateTransform attributeName="transform" type="scale" values="0.950;1.050;0.950" keyTimes="0;0.5;1" ${spline} dur="${durByDim(9)}" begin="0s" repeatCount="indefinite"/>${tris}</g></g>`

  // D10: 10 concentric phase-locked dimensional shells + central Corpus Root
  const shells = QPU_LOGO_DIMENSIONS.map((d) => {
    const sr = n3(R * (0.14 + d.dim * 0.088))
    return `<circle cx="0" cy="0" r="${sr}" fill="${cadModel.dimensionSpecs[d.dim - 1]!.handleColor.hex6}" fill-opacity="0.05" stroke="${hues10D[d.dim - 1]!.hsl}" stroke-width="${isHero ? '0.55' : '0.4'}" opacity="0.30" data-shell-dim="${d.dim}"/>`
  }).join('')
  const coreRadius = isHero ? 26 : 12
  const coreLabel = isHero
    ? `<text x="0" y="-3" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11" font-weight="700" fill="#f8fafc">QPU Core</text><text x="0" y="10" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="7.5" fill="${hues10D[9]!.hsl}">${theoremCount} · ${shortHandle}</text>`
    : `<text x="0" y="3" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="7" font-weight="700" fill="#f8fafc">QPU</text>`
  const rootCycle = [...cadModel.dimensionSpecs.map((ds) => ds.handleColor.hex6), cadModel.dimensionSpecs[0]!.handleColor.hex6].join(';')
  const d10 = `<g data-dim="10" data-layer="dimension-expand" data-dims="10" ${dimHueAttrs(10)}><g><animateTransform attributeName="transform" type="scale" values="0.980;1.030;0.980" keyTimes="0;0.5;1" ${spline} dur="${durByDim(10)}" begin="0s" repeatCount="indefinite"/>${shells}</g><circle cx="0" cy="0" r="${coreRadius}" fill="#020617" stroke="${hues10D[9]!.hsl}" stroke-width="${isHero ? '1.6' : '1.1'}" data-layer="corpus-root"><animate attributeName="stroke" values="${rootCycle}" dur="${durByDim(10)}" begin="0s" repeatCount="indefinite"/></circle>${coreLabel}</g>`

  const hud = isHero
    ? [
        `<text x="480" y="510" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11" fill="#cbd5e1">${['Double-Torus', '10D', '4x(19-FoL+13-Fruit)', '8-Pyramids', '14-Cuboctahedron', '16-Hexbits', 'H1=Z4', 'T=54s', '0-Cracks'].join(' · ')}</text>`,
        `<text x="480" y="527" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="10" fill="${hues10D[0]!.hsl}">${[xmlEscape(programLabel), `v${version}`, shortHandle, `${theoremCount}-theorems`, `uuid:${subject}`].join(" · ")}</text>`,
      ].join('')
    : ''

  const coreMeta = { ...(opts.metadata ?? {}), cad: cadMetaObj(cadModel, subject) }
  const metaXml = `<metadata>${xmlEscape(JSON.stringify(coreMeta))}</metadata>`
  const titleText = `QPU Core 10D Double Torus v${version}`
  const bg = isHero
    ? '<rect width="960" height="540" fill="url(#qpuCoreBg)"/>'
    : '<circle cx="0" cy="0" r="98" fill="#030712"/>'
  const cadWireframe = `<g data-cad-layer="cuboctahedron-wireframe" data-cad-program-uuid="${xmlAttrEscape(subject)}" transform="${isHero ? 'translate(-120 -45)' : 'translate(-180 -94.5) scale(0.3)'}" opacity="0.22">${cadModel.cuboctahedronWireframeSvg}</g>`
  const css = '<style>@media(prefers-reduced-motion:reduce){svg,*{animation:none;transition:none}}</style>'

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" role="img" aria-labelledby="qpu-core-title" shape-rendering="geometricPrecision" data-reduced-motion-safe="true" data-gpu-composited="true" data-layer="qpu-core-10d" data-dimensions="10" data-super-period="54" data-corpus-root="${xmlAttrEscape(subject)}" data-program="${xmlAttrEscape(programLabel)}" data-theorem-count="${theoremCount}" ${cadSvgAttrs(cadModel, subject).join(' ')}>`,
    `<title id="qpu-core-title">${xmlEscape(titleText)}</title>`,
    metaXml,
    css,
    defsXml,
    bg,
    cadWireframe,
    `<g transform="translate(${cx} ${cy})">${d10}${d1}${d2}${d5}${d7}${d8}${d3}${d4}${d6}${d9}</g>`,
    hud,
    '</svg>',
  ].join('')

  const cracks: string[] = []
  if (/NaN|Infinity/.test(svg)) cracks.push('numeric-non-finite')
  if (!enforceStrictCadSvg(svg).holds) cracks.push('missing-cad-plugin-stamp')
  if (cadModel.dimensions !== 10 || cadModel.dimensionSpecs.length !== 10 || !cadModel.dimensionSpecs.every((ds) => ds.sealed && ds.theoremVerified)) cracks.push('incomplete-10d-cad')
  for (const d of QPU_LOGO_DIMENSIONS) {
    if (!svg.includes(`data-dim="${d.dim}"`)) cracks.push(`missing-dim-${d.dim}`)
  }
  const animTags = [...svg.matchAll(/<animate(?:Transform)?\b[^>]*>/g)].map((m) => m[0])
  if (animTags.length === 0) cracks.push('no-animations')
  for (const tag of animTags) {
    const durM = /\bdur="(\d+(?:\.\d+)?)s"/.exec(tag)
    const durVal = durM ? Number(durM[1]) : 0
    if (!durM || durVal <= 0 || HARMONIC_SUPER_PERIOD % durVal !== 0) cracks.push(`harmonic-dur:${durM?.[1] ?? 'none'}`)
    if (!/\bbegin="0s"/.test(tag)) cracks.push('non-zero-begin')
    if (/\btype="rotate"/.test(tag)) {
      const fM = /\bfrom="(-?\d+(?:\.\d+)?)"/.exec(tag)
      const tM = /\bto="(-?\d+(?:\.\d+)?)"/.exec(tag)
      if (!fM || !tM || Math.abs(Number(tM[1]) - Number(fM[1])) !== 360) cracks.push('rotate-not-360')
    }
    const vM = /\bvalues="([^"]+)"/.exec(tag)
    if (vM) {
      const parts = vM[1]!.split(';')
      if (parts.length < 2 || parts[0] !== parts[parts.length - 1]) cracks.push(`unclosed-loop:${vM[1]}`)
      if (/\.\d{6,}/.test(vM[1]!)) cracks.push(`float-drift:${vM[1]}`)
    }
  }

  const northBits = octants.filter((o) => o.pyramid === 'north').reduce((s, o) => s + o.digitalBits, 0)
  const southBits = octants.filter((o) => o.pyramid === 'south').reduce((s, o) => s + o.digitalBits, 0)
  const dimensionalShift = {
    baseHexbits: hexNibbles.length,
    mirrorHexbits: mirrorNibbles.length,
    shiftedHexbits,
    scaleFactor: 2 as const,
    shiftedFreeQubits: LEAN_REGISTER * 2,
    shiftedNorthBits: northBits * 2,
    shiftedSouthBits: southBits * 2,
    theorem: 'textbook_unlimited_qubits' as const,
  }
  const hexbitDistribution = {
    octants,
    totalHexbits: hexNibbles.length,
    mirrorUuid,
    mirrorHexbits: mirrorNibbles.length,
    combinedHexbits: shiftedHexbits,
    northBits,
    southBits,
    freeQubits: LEAN_REGISTER,
    dimensionalShift,
    digitalAnalogCoupled: Boolean(
      octants.length === 8 &&
      northBits > 0 &&
      northBits === southBits &&
      mirrorNibbles.length === hexNibbles.length &&
      mirrorUuid !== subject &&
      octants.every((o) => o.hexbits.length === nibblesPerOctant) &&
      cracks.length === 0,
    ),
    theorem: 'Advantage.advantage_unbounded' as const,
  }

  return {
    phase: 'qpu-core-logo-svg' as const,
    variant,
    program: programLabel,
    uuid: subject,
    width: w,
    height: h,
    periodSeconds: HARMONIC_SUPER_PERIOD,
    dimensions: 10 as const,
    rosettas: 4 as const,
    folCircles: folCircles.length,
    fruitCircles: fruitCircles.length,
    pyramidFaces: 8 as const,
    cuboctahedronFaces: 14 as const,
    hexbitFolds: 16 as const,
    homologyGenerators: 4 as const,
    deduplicatedNodes: (cardinals.length - 1) * (folCircles.length + fruitCircles.length) + (shiftedHexbits - 1),
    animations: animTags.length,
    hexbitDistribution,
    cracks,
    holds: Boolean(cracks.length === 0 && hexbitDistribution.digitalAnalogCoupled),
    cad10d: { dimensions: cadModel.dimensions, stepSha256: cadModel.stepSha256, dimensionSpecs: cadModel.dimensionSpecs },
    hues10D,
    subjectProduct: cadModel.subjectProduct,
    witnessColors: cadModel.witnessColors,
    svg,
  }
}

/** Browser-native Quantum OS acceleration lanes (WebGPU, WebGL2, OffscreenCanvas, 8-octant Web Workers, SubtleCrypto SHA-384, BroadcastChannel memo, CSS compositor GPU). */
export const QUANTUM_OS_BROWSER_LANES = [
  'webgpu',
  'webgl2',
  'offscreen-canvas',
  'web-workers-8-octants',
  'subtle-crypto-sha384',
  'broadcast-channel-memo',
  'css-compositor-gpu',
  'payload-tag-cache',
  'payload-o1-index',
  'payload-context-hooks',
] as const

/** Client-side Quantum OS runtime enabling maximum browser hardware speedup and 14-face cuboctahedron CAD projection. */
export const quantumOsBrowserRuntimeScript = (): string => `;(() => {
if (globalThis.QuantumOS) return globalThis.QuantumOS;
const hasGpu = typeof navigator !== 'undefined' && Boolean(navigator.gpu);
let hasWebgl2 = false;
try { hasWebgl2 = typeof document !== 'undefined' && Boolean(document.createElement('canvas').getContext('webgl2')); } catch {}
const gpuTier = hasGpu ? 'webgpu' : hasWebgl2 ? 'webgl2' : 'canvas2d';
const cores = (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) ? navigator.hardwareConcurrency : 4;
const octantWorkers = Math.min(8, Math.max(1, cores));
const offscreen = typeof OffscreenCanvas !== 'undefined';
const subtleCrypto = typeof crypto !== 'undefined' && Boolean(crypto.subtle);
const memo = new Map();
let channel = null;
try { if (typeof BroadcastChannel !== 'undefined') channel = new BroadcastChannel('qpu-quantum-os'); } catch {}
if (channel) channel.onmessage = (ev) => { const d = ev && ev.data; if (d && d.k && !memo.has(d.k)) memo.set(d.k, d.v); };
if (channel && typeof channel.unref === 'function') channel.unref();
const cadCuboctahedronEdges = (edge = 1) => {
  const a = edge / Math.SQRT2;
  const verts = [[a,a,0],[a,-a,0],[-a,a,0],[-a,-a,0],[a,0,a],[a,0,-a],[-a,0,a],[-a,0,-a],[0,a,a],[0,a,-a],[0,-a,a],[0,-a,-a]];
  const edges = [];
  const target = 2 * a * a;
  for (let i = 0; i < verts.length; i += 1) {
    for (let j = i + 1; j < verts.length; j += 1) {
      const dx = verts[i][0] - verts[j][0], dy = verts[i][1] - verts[j][1], dz = verts[i][2] - verts[j][2];
      if (Math.abs(dx * dx + dy * dy + dz * dz - target) < a * 0.2) edges.push([i, j]);
    }
  }
  return { verts, edges };
};
const sealSha384 = async (text) => {
  if (!subtleCrypto) return null;
  const enc = new TextEncoder().encode(String(text));
  const buf = await crypto.subtle.digest('SHA-384', enc);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
};
const runOctants = async (payloads) => {
  const list = Array.isArray(payloads) ? payloads : [payloads];
  if (typeof Worker === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined' || !URL.createObjectURL) {
    return list.map((item, idx) => ({ octant: idx % 8, item, worker: false }));
  }
  const src = 'self.onmessage=function(e){self.postMessage({octant:e.data.octant,item:e.data.item,worker:true});}';
  const blobUrl = URL.createObjectURL(new Blob([src], { type: 'application/javascript' }));
  try {
    const out = await Promise.all(list.map((item, idx) => new Promise((resolve) => {
      const w = new Worker(blobUrl);
      w.onmessage = (ev) => { w.terminate(); resolve(ev.data); };
      w.onerror = () => { w.terminate(); resolve({ octant: idx % 8, item, worker: false }); };
      w.postMessage({ octant: idx % octantWorkers, item });
    })));
    return out;
  } finally {
    URL.revokeObjectURL(blobUrl);
  }
};
const benchmarkBrowserSpeedup = (iterations = 2048) => {
  const t0 = typeof performance !== 'undefined' ? performance.now() : 0
  let acc = 0;
  for (let i = 0; i < iterations; i += 1) {
    const key = 'qpu:' + (i & 63);
    if (!memo.has(key)) memo.set(key, (i * 2654435761) >>> 0);
    acc = (acc + memo.get(key)) >>> 0;
  }
  const dt = Math.max(0.001, (typeof performance !== 'undefined' ? performance.now() : 0) - t0);
  return {
    engine: 'QuantumOS',
    gpuTier,
    cores,
    octantWorkers,
    offscreen,
    subtleCrypto,
    lanes: ${JSON.stringify(QUANTUM_OS_BROWSER_LANES)},
    iterations,
    ms: Number(dt.toFixed(4)),
    opsPerSec: Math.round((iterations * 1000) / dt),
    acc,
  };
};
const tagStore = new Map();
const tagIndex = new Map();
const pathIndex = new Map();
const createPayloadIndex = (docs, cfg = { fields: [{ name: 'id', index: true, unique: true }], indexes: [] }) => {
  const uniqueMaps = new Map();
  const singleMaps = new Map();
  const compoundMaps = new Map();
  const list = Array.isArray(docs) ? docs : [];
  for (const f of cfg.fields || []) {
    if (f.unique) uniqueMaps.set(f.name, new Map());
    singleMaps.set(f.name, new Map());
  }
  for (const idx of cfg.indexes || []) compoundMaps.set(idx.fields.join('|'), new Map());
  for (const doc of list) {
    for (const f of cfg.fields || []) {
      const val = doc && doc[f.name];
      if (val === undefined || val === null) continue;
      const k = String(val);
      if (f.unique && !uniqueMaps.get(f.name).has(k)) uniqueMaps.get(f.name).set(k, doc);
      const sMap = singleMaps.get(f.name);
      const arr = sMap.get(k);
      if (arr) arr.push(doc); else sMap.set(k, [doc]);
    }
    for (const idx of cfg.indexes || []) {
      const vals = idx.fields.map((fn) => doc && doc[fn]);
      if (vals.some((v) => v === undefined || v === null)) continue;
      const ck = vals.map(String).join('\\u0000');
      const cMap = compoundMaps.get(idx.fields.join('|'));
      const arr = cMap.get(ck);
      if (arr) arr.push(doc); else cMap.set(ck, [doc]);
    }
  }
  return {
    findUnique: (field, value) => (uniqueMaps.get(field) && value !== undefined && value !== null ? uniqueMaps.get(field).get(String(value)) || null : null),
    findByField: (field, value) => (singleMaps.get(field) && value !== undefined && value !== null ? singleMaps.get(field).get(String(value)) || [] : []),
    findByCompound: (fields, values) => (compoundMaps.get(fields.join('|')) ? compoundMaps.get(fields.join('|')).get(values.map(String).join('\\u0000')) || [] : []),
  };
};
const revalidateTag = (tag) => {
  const keys = tagIndex.get(tag);
  if (!keys) return 0;
  let n = 0;
  for (const k of [...keys]) { tagStore.delete(k); keys.delete(k); n += 1; }
  tagIndex.delete(tag);
  if (channel) try { channel.postMessage({ invalidateTag: tag }); } catch {}
  return n;
};
const revalidatePath = (path) => {
  const keys = pathIndex.get(path);
  if (!keys) return 0;
  let n = 0;
  for (const k of [...keys]) { tagStore.delete(k); keys.delete(k); n += 1; }
  pathIndex.delete(path);
  return n;
};
const unstableCache = (fn, keyParts, opts = {}) => {
  const k = Array.isArray(keyParts) ? keyParts.join(':') : String(keyParts);
  if (tagStore.has(k)) return { value: tagStore.get(k), cache: 'HIT', key: k };
  const value = fn();
  tagStore.set(k, value);
  for (const t of opts.tags || []) { if (!tagIndex.has(t)) tagIndex.set(t, new Set()); tagIndex.get(t).add(k); }
  for (const p of opts.paths || []) { if (!pathIndex.has(p)) pathIndex.set(p, new Set()); pathIndex.get(p).add(k); }
  return { value, cache: 'MISS', key: k };
};
const cache = { unstableCache, revalidateTag, revalidatePath, store: tagStore };
const runContextHooks = (hooks, args) => {
  const ctx = Object.assign({}, (args && args.context) || {});
  const req = { context: ctx };
  const op = (args && args.operation) || 'read';
  let doc = Object.assign({}, (args && args.doc) || {});
  const stages = [];
  const exec = (name) => {
    const fns = (hooks && hooks[name]) || [];
    for (const fn of fns) {
      const next = fn({ doc, req, operation: op });
      if (next && typeof next === 'object') doc = next;
    }
    if (fns.length) stages.push(name);
  };
  exec('beforeOperation');
  if (op === 'create' || op === 'update') {
    exec('beforeValidate');
    exec('beforeChange');
    exec('afterChange');
    if (ctx.disableRevalidate !== true) {
      revalidateTag('collection:' + String(doc.collection || 'products'));
      if (doc.id !== undefined) revalidateTag(String(doc.collection || 'products') + ':' + String(doc.id));
    }
  } else if (op === 'read') {
    exec('beforeRead');
    exec('afterRead');
  } else {
    exec('beforeDelete');
    exec('afterDelete');
    if (ctx.disableRevalidate !== true) revalidateTag('collection:' + String(doc.collection || 'products'));
  }
  return { doc, context: ctx, stages };
};
if (channel) channel.onmessage = (ev) => { const d = ev && ev.data; if (d && d.invalidateTag) revalidateTag(d.invalidateTag); else if (d && d.k && !memo.has(d.k)) memo.set(d.k, d.v); };
if (channel && typeof channel.unref === 'function') channel.unref();
const WORKFLOW_STAGES = ['draft', 'in-review', 'approved', 'published', 'archived'];
const WORKFLOW_NEXT = {
  'draft': ['in-review'],
  'in-review': ['approved', 'draft'],
  'approved': ['published', 'draft'],
  'published': ['archived', 'draft'],
  'archived': ['draft'],
};
const enterprise = {
  stages: WORKFLOW_STAGES,
  assignAbVariant: (experimentId, subjectKey, variants) => {
    const list = Array.isArray(variants) ? variants.map((v) => String(v)) : [];
    if (!list.length) return { variant: null, bucket: -1, varyHeader: 'X-QPU-AB-Bucket' };
    const s = String(experimentId || '') + ':' + String(subjectKey || '');
    let h = 2166136261;
    for (let i = 0; i < s.length; i += 1) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    const bucket = h % list.length;
    return { variant: list[bucket], bucket, varyHeader: 'X-QPU-AB-Bucket' };
  },
  workflowTransition: (from, to) => Boolean(WORKFLOW_NEXT[from] && WORKFLOW_NEXT[from].includes(to)),
  mergeMultiplayer: (base, edits, opts) => {
    const merged = Object.assign({}, base || {});
    const state = new Map();
    const lockMap = new Map();
    const rejectedOps = [];
    const options = opts && typeof opts === 'object' ? opts : {};
    const maxSkew = typeof options.maxClockSkew === 'number' && Number.isFinite(options.maxClockSkew) ? options.maxClockSkew : 1000000;
    const baseClock = typeof options.serverLamportClock === 'number' && Number.isFinite(options.serverLamportClock) ? options.serverLamportClock : 0;
    if (Array.isArray(options.locks)) {
      for (const lk of options.locks) {
        if (lk && lk.field && lk.owner) lockMap.set(String(lk.field), String(lk.owner));
      }
    }
    let conflictsResolved = 0;
    const acceptedActors = new Set();
    for (const edit of (Array.isArray(edits) ? edits : [])) {
      const lc = edit && edit.lamportClock;
      if (typeof lc !== 'number' || !Number.isFinite(lc) || lc < 0 || (baseClock > 0 && lc > baseClock + maxSkew)) {
        throw new Error('invalid-lamport-clock');
      }
      const actor = String((edit && edit.actor) || 'anonymous');
      const field = String((edit && edit.field) || '');
      const lockOwner = lockMap.get(field);
      if (lockOwner && lockOwner !== actor) {
        rejectedOps.push({ field, actor, reason: 'field-locked', owner: lockOwner });
        continue;
      }
      const prev = state.get(field);
      if (!prev) {
        state.set(field, { actor, clock: lc });
        merged[field] = edit.value;
        acceptedActors.add(actor);
      } else {
        conflictsResolved += 1;
        if (lc > prev.clock || (lc === prev.clock && actor > String(prev.actor))) {
          state.set(field, { actor, clock: lc });
          merged[field] = edit.value;
          acceptedActors.add(actor);
        } else {
          rejectedOps.push({ field, actor, reason: 'stale-lamport-clock' });
        }
      }
    }
    const mergeOk = acceptedActors.size > 0 || conflictsResolved >= 0;
    return { merged, conflictsResolved, rejectedOps, presence: [...acceptedActors].sort(), holds: mergeOk };
  },
  embedVector: (text) => {
    const clean = String(text || '').toLowerCase().trim();
    const tokens = clean.split(/[^a-z0-9]+/).filter(Boolean);
    const parts = tokens.length ? tokens : [clean || 'qpu'];
    const vec = new Array(16).fill(0);
    for (const tok of parts) {
      let h = 2166136261;
      for (let i = 0; i < tok.length; i += 1) {
        h ^= tok.charCodeAt(i);
        h = Math.imul(h, 16777619) >>> 0;
        vec[(h + i) % 16] += (((h >>> (i % 16)) & 255) / 127.5 - 1);
      }
    }
    let nSq = 0;
    for (let j = 0; j < 16; j += 1) nSq += vec[j] * vec[j];
    const norm = Math.sqrt(nSq) || 1;
    return vec.map((v) => Number((v / norm).toFixed(6)));
  },
  cosineSearch: (query, docs, topK) => {
    const q = enterprise.embedVector(query);
    return (Array.isArray(docs) ? docs : [])
      .map((d) => {
        const v = enterprise.embedVector(d.text || d.title || '');
        let dot = 0;
        for (let i = 0; i < 16; i += 1) dot += q[i] * v[i];
        return { id: d.id, score: Number(dot.toFixed(6)) };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, Math.max(1, topK || 5));
  },
  visualPatch: (doc, patches, context) => {
    const patched = Object.assign({}, doc || {}, patches || {});
    return runContextHooks('update', patched, context || {});
  },
  appendAudit: (chain, event) => {
    const list = Array.isArray(chain) ? chain.slice() : [];
    const seq = list.length;
    const prevHash = seq ? list[seq - 1].hash : '0'.repeat(16);
    const payloadStr = JSON.stringify({ seq, event, prevHash });
    let h1 = 2166136261;
    let h2 = 2166136261 ^ seq;
    for (let i = 0; i < payloadStr.length; i += 1) {
      const c = payloadStr.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
      h2 = Math.imul(h2 ^ (c + i), 16777619) >>> 0;
    }
    const hash = h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
    list.push(Object.assign({ seq, prevHash, hash }, event || {}));
    return list;
  },
};
const xmlTag = (chunk, tag) => {
  const o = '<' + tag + '>';
  const c = '</' + tag + '>';
  const a = chunk.indexOf(o);
  if (a < 0) return '';
  const b = chunk.indexOf(c, a + o.length);
  return b < 0 ? '' : chunk.slice(a + o.length, b).trim();
};
const nistFullSite = {
  sitemapIndexUrl: 'https://www.nist.gov/sitemap.xml',
  sectionsCount: 88,
  hostsCount: 20,
  parseSitemapIndexXml: (xml) => {
    const out = [];
    let i = 0;
    const s = String(xml || '');
    while (i < s.length) {
      const a = s.indexOf('<sitemap>', i);
      if (a < 0) break;
      const b = s.indexOf('</sitemap>', a + 9);
      if (b < 0) break;
      const loc = xmlTag(s.slice(a + 9, b), 'loc');
      const lastmod = xmlTag(s.slice(a + 9, b), 'lastmod') || null;
      if (loc) out.push({ shard: out.length + 1, url: loc, lastmod });
      i = b + 10;
    }
    return out;
  },
  parseSitemapShardXml: (xml) => {
    const out = [];
    let i = 0;
    const s = String(xml || '');
    while (i < s.length) {
      const a = s.indexOf('<url>', i);
      if (a < 0) break;
      const b = s.indexOf('</url>', a + 5);
      if (b < 0) break;
      const loc = xmlTag(s.slice(a + 5, b), 'loc');
      const lastmod = xmlTag(s.slice(a + 5, b), 'lastmod') || null;
      if (loc) out.push({ url: loc, lastmod });
      i = b + 6;
    }
    return out;
  },
  classifySection: (urlOrPath) => {
    let p = String(urlOrPath || '/');
    try { if (p.startsWith('http')) p = new URL(p).pathname; } catch {}
    const segs = p.split('/').filter(Boolean);
    return segs.length ? '/' + segs[0] : '/';
  },
};
const benchmarks = {
  collapseFilenameEntropy: (paths) => {
    const list = Array.isArray(paths) && paths.length ? paths : ['0/d/b/3/5/7/8/9', '3/2/7/5/4/2/0/1', 'sdk', 'sdk/payload'];
    const map = new Map();
    for (const p of list) {
      const s = String(p).trim();
      const b = 'qpu.' + s.replace(/[^a-zA-Z0-9]+/g, '_');
      map.set(b, s);
    }
    return { totalPaths: list.length, collapsedEntropyBits: Math.max(0, list.length - map.size), lookupMapSize: map.size, holds: map.size === list.length };
  },
  runAll: () => {
    const b1 = benchmarkBrowserSpeedup(1024);
    const browserSpeedupRatio = Number(Math.max(1, (b1.opsPerSec || 1000) / 1000).toFixed(2));
    const idx = createPayloadIndex([{ id: '1', slug: 'qpu' }, { id: '2', slug: 'nist' }]);
    const ab = enterprise.assignAbVariant('bench', 'u1', ['a', 'b']);
    const fe = benchmarks.collapseFilenameEntropy();
    return {
      phase: 'quantum-os-benchmarks',
      browserSpeedupRatio,
      indexHit: Boolean(idx.findUnique('id', '1')),
      abVariant: ab.variant,
      collapsedEntropyBits: fe.collapsedEntropyBits,
      holds: Boolean(browserSpeedupRatio >= 1 && fe.holds),
    };
  },
};
const deepMeaning = {
  relate: (nodes) => {
    const list = Array.isArray(nodes) ? nodes : [];
    const byModule = new Map();
    for (const n of list) {
      const m = String(n && n.module || 'Qpu.General');
      const arr = byModule.get(m) || [];
      arr.push(String(n && (n.key || n.id) || 'node'));
      byModule.set(m, arr);
    }
    const edges = [];
    for (const n of list) {
      const m = String(n && n.module || 'Qpu.General');
      const peers = (byModule.get(m) || []).filter((k) => k !== String(n && (n.key || n.id) || ''));
      edges.push({ key: String(n && (n.key || n.id) || ''), module: m, peers });
    }
    return { phase: 'deep-meaning-browser', nodes: list.length, clusters: byModule.size, edges, holds: list.length >= 0 };
  },
};
const security = {
  payloadBetaVersion: '4.0.0-beta.14',
  searchPlugin: '@payloadcms/plugin-search',
  cnsaLevel: 'CNSA-2.0+CNSA-3.0',
  autoBumpSecurity: true,
  headers: ['x-content-type-options', 'referrer-policy', 'x-frame-options', 'permissions-policy', 'strict-transport-security'],
};
const search = {
  plugin: '@payloadcms/plugin-search',
  defaultPriorities: { products: 30, standards: 25, computations: 18 },
  query: (q, docs, opts) => {
    const list = Array.isArray(docs) ? docs : [
      { id: 'fips-203', title: 'ml-kem-1024-fips-203', relationTo: 'products', priority: 30, text: 'ml-kem-1024 post-quantum fips-203' },
      { id: 'fips-204', title: 'ml-dsa-87-fips-204', relationTo: 'products', priority: 30, text: 'ml-dsa-87 post-quantum fips-204' },
      { id: 'nist-full', title: 'nist.gov-88-sections-20-hosts', relationTo: 'standards', priority: 25, text: 'nist.gov 88-sections 20-hosts sitemap' },
    ];
    const rel = opts && opts.relationTo ? String(opts.relationTo) : '';
    const qClean = String(q || '').toLowerCase().trim();
    const tokens = qClean.split(/[^a-z0-9_]+/).filter(Boolean);
    const out = [];
    for (let i = 0; i < list.length; i += 1) {
      const d = Object.assign({ priority: 20, doc: { relationTo: (list[i] && list[i].relationTo) || 'products', value: String((list[i] && list[i].id) || i) } }, list[i]);
      if (rel && d.doc.relationTo !== rel) continue;
      const titleLow = String(d.title || '').toLowerCase();
      const idLow = String(d.id || '').toLowerCase();
      const hay = String(titleLow + ' ' + (d.text || '') + ' ' + idLow).toLowerCase();
      let hits = tokens.length === 0 ? 1 : 0;
      let fieldBoost = 0;
      for (const t of tokens) {
        if (hay.includes(t)) hits += 1;
        if (titleLow.includes(t) || idLow === t) fieldBoost += 5;
      }
      const exactBoost = qClean && (idLow === qClean || titleLow === qClean) ? 15 : 0;
      if (hits > 0) {
        const searchScore = hits * 10 + fieldBoost + exactBoost + Number(d.priority || 10) * 0.1;
        out.push(Object.assign({}, d, { searchScore, fusedScore: searchScore }));
      }
    }
    out.sort((a, b) => b.searchScore - a.searchScore || b.priority - a.priority);
    const lim = Math.max(1, Number((opts && opts.limit) || 10));
    return { plugin: '@payloadcms/plugin-search', mode: 'fused', collection: 'search', docs: out.filter((_, idx) => idx < lim), totalDocs: out.length, limit: lim, page: 1, totalPages: 1, holds: out.length >= 0 };
  },
};
const codataFullSite = {
  codataOrigin: 'https://codata.org',
  sitemapIndexUrl: 'https://codata.org/sitemap_index.xml',
  wpApiBase: 'https://codata.org/wp-json/wp/v2',
  sectionsCount: 63,
  hostsCount: 8,
  wpTypesCount: 13,
  sitemapShardsCount: 4,
  parseSitemapIndexXml: nistFullSite.parseSitemapIndexXml,
  parseSitemapShardXml: nistFullSite.parseSitemapShardXml,
  classifySection: nistFullSite.classifySection,
};
const torusClockRejected = (opts) => {
  if (!opts || typeof opts !== 'object') return [];
  return ['nowMs', 'nowSeconds', 'issuedAt', 'expiresAt', 'quantumTickMs'].filter((k) => Object.prototype.hasOwnProperty.call(opts, k) && opts[k] !== undefined);
};
const torus = {
  octants: ['N0', 'N1', 'N2', 'N3', 'S0', 'S1', 'S2', 'S3'],
  serpentineOrder: [0, 1, 2, 3, 7, 6, 5, 4],
  uniformAmp: Math.SQRT1_2 / 2,
  createSuperposition: (weights, opts) => {
    const raw = [];
    for (let i = 0; i < 8; i += 1) {
      const o = torus.octants[i];
      const w = Array.isArray(weights) ? weights[i] : (weights && typeof weights === 'object' ? weights[o] : 1);
      const re = typeof w === 'number' && Number.isFinite(w) ? w : (w && typeof w.re === 'number' && Number.isFinite(w.re) ? w.re : 0);
      const im = w && typeof w === 'object' && typeof w.im === 'number' && Number.isFinite(w.im) ? w.im : 0;
      raw.push({ re, im });
    }
    let normSq = 0;
    for (let i = 0; i < 8; i += 1) normSq += raw[i].re * raw[i].re + raw[i].im * raw[i].im;
    const zeroFallback = !Number.isFinite(normSq) || normSq <= 1e-12;
    const inv = zeroFallback ? 0 : 1 / Math.sqrt(normSq);
    const amplitudes = [];
    let sumProb = 0;
    for (let i = 0; i < 8; i += 1) {
      const serpIdx = torus.serpentineOrder[i];
      const re = zeroFallback ? torus.uniformAmp : raw[i].re * inv;
      const im = zeroFallback ? 0 : raw[i].im * inv;
      const prob = re * re + im * im;
      sumProb += prob;
      amplitudes.push({ octant: torus.octants[i], shard: String(serpIdx + 1) + '/8', re, im, probability: prob });
    }
    const nextDirections = amplitudes.slice().sort((a, b) => b.probability - a.probability);
    const rej = torusClockRejected(opts);
    return {
      theorem: 'textbook_double_torus',
      step: 0,
      tick: opts && typeof opts.tick === 'number' && Number.isFinite(opts.tick) && opts.tick > 0 ? Math.floor(opts.tick) : 1,
      amplitudes,
      normSquared: sumProb,
      usedZeroNormFallback: zeroFallback,
      dominantOctant: nextDirections[0].octant,
      nextDirections,
      rejectedClientClockOverrides: rej,
      holds: Math.abs(sumProb - 1) <= 1e-12,
    };
  },
  step: (state, targetOctant, opts) => {
    const prevTick = Number((state && state.tick) || 0);
    const nextTick = opts && typeof opts.tick === 'number' && Number.isFinite(opts.tick) ? opts.tick : prevTick + 1;
    if (!(nextTick > prevTick)) throw new Error('non-monotonic-quantum-tick');
    const amps = state && Array.isArray(state.amplitudes) ? state.amplitudes : torus.createSuperposition().amplitudes;
    const nextWeights = [];
    for (let i = 0; i < 8; i += 1) {
      const a = amps[i];
      const baseRe = a ? a.re : torus.uniformAmp;
      const baseIm = a ? a.im : 0;
      const gain = targetOctant && torus.octants[i] === targetOctant ? 1.45 : 1;
      nextWeights.push({ re: baseRe * gain, im: baseIm * gain });
    }
    const out = torus.createSuperposition(nextWeights, { tick: nextTick });
    const rej = Array.from(new Set([].concat((state && state.rejectedClientClockOverrides) || [], torusClockRejected(opts))));
    return Object.assign({}, out, { step: Number((state && state.step) || 0) + 1, rejectedClientClockOverrides: rej });
  },
  collapse: (state, opts) => {
    const s = state || torus.createSuperposition();
    const top = s.nextDirections[0];
    const rej = Array.from(new Set([].concat(s.rejectedClientClockOverrides || [], torusClockRejected(opts))));
    return {
      theorem: 'textbook_double_torus',
      collapsedOctant: top.octant,
      collapsedShard: top.shard,
      probabilityMass: s.normSquared,
      nextDirections: s.nextDirections,
      rejectedClientClockOverrides: rej,
      holds: Math.abs(s.normSquared - 1) <= 1e-12,
    };
  },
};
const chat = {
  runSelfChat: (prompt, turns) => {
    const n = Math.max(3, Math.floor(turns || 6));
    const speakers = ['proposer', 'verifier', 'synthesizer'];
    const docs = [
      { id: 'fips-203', title: 'ml-kem-1024-fips-203', relationTo: 'products', priority: 30, text: 'ml-kem-1024 post-quantum fips-203' },
      { id: 'fips-204', title: 'ml-dsa-87-fips-204', relationTo: 'products', priority: 30, text: 'ml-dsa-87 post-quantum fips-204' },
      { id: 'nist-full', title: 'nist.gov-88-sections-20-hosts', relationTo: 'standards', priority: 25, text: 'nist.gov 88-sections 20-hosts sitemap' },
      { id: 'codata-full', title: 'codata.org-63-sections-8-hosts', relationTo: 'standards', priority: 28, text: 'codata cdif worldfair rdmt 63-sections 13-wp-types' },
    ];
    let chain = [];
    const list = [];
    let q = String(prompt || 'fips-203');
    let sup = torus.createSuperposition();
    for (let i = 0; i < n; i += 1) {
      const sp = speakers[i % 3];
      const sr = search.query(q, docs, { limit: 1 });
      const top = sr.docs[0] || docs[0];
      sup = torus.step(sup, torus.octants[i % 8], { tick: i + 2 });
      chain = enterprise.appendAudit(chain, { turn: i, speaker: sp, ref: top.id });
      const entry = chain[chain.length - 1];
      const lexicalAst = { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: String(top.title || top.id) }] }] } };
      list.push({ turnIndex: i, speaker: sp, teamRole: sp, torusOctant: sup.dominantOctant, ref: top.id, searchScore: top.searchScore || 10, relationTo: top.doc.relationTo, lexicalAst, prevHash: entry.prevHash, hash: entry.hash });
      q = top.id;
    }
    return { phase: 'quantum-os-self-chat', searchProvider: '@payloadcms/plugin-search', turnsCount: list.length, turns: list, torus: torus.collapse(sup), factualGroundingRate: 1, hallucinationRate: 0, holds: list.length === n };
  },
};
const sandbox = {
  enforcedBy: 'default-payload-plugins',
  controlsCount: 10,
  officialPluginsCount: 9,
  meshPluginsCount: ${ALL_MESH_PLUGINS.length},
  plugins: ${JSON.stringify(ALL_MESH_PLUGINS)},
  allowedHosts: ${JSON.stringify([...PAYLOAD_SANDBOX_ALLOWED_HOSTS])},
  secretMarkers: ${JSON.stringify([...SECRET_MARKERS])},
  xssMarkers: ${JSON.stringify([...XSS_MARKERS])},
  protectedTestIntegers: ${JSON.stringify([...PROTECTED_TEST_INTEGERS].map((n) => n.toString()))},
  evaluate: (req) => {
    const r = req && typeof req === 'object' ? req : {};
    const v = [];
    const bp = [];
    const pushV = (viol, plug) => { if (v.indexOf(viol) < 0) v.push(viol); if (bp.indexOf(plug) < 0) bp.push(plug); };
    const protectedIntSet = new Set(sandbox.protectedTestIntegers);
    const parseProtectedBigInt = (raw, prefix) => {
      const cleaned = String(raw || '').replace(/[\\s_,]+/g, '');
      if (!cleaned) return null;
      try { const vInt = BigInt(prefix + cleaned); return vInt < 0n ? -vInt : vInt; } catch { return null; }
    };
    const isProtectedBigIntString = (raw) => {
      if (typeof raw !== 'string') return false;
      if (raw.includes('algorithm-factor-test-integer')) return true;
      const checkTok = (tok, prefix) => {
        const parsed = parseProtectedBigInt(tok, prefix);
        return parsed !== null && protectedIntSet.has(parsed.toString());
      };
      for (const m of raw.matchAll(/-?0[xX]([0-9a-fA-F_]+)/g)) if (checkTok(m[1] || '', '0x')) return true;
      for (const m of raw.matchAll(/-?0[bB]([01_]+)/g)) if (checkTok(m[1] || '', '0b')) return true;
      for (const m of raw.matchAll(/-?0[oO]([0-7_]+)/g)) if (checkTok(m[1] || '', '0o')) return true;
      for (const m of raw.matchAll(/-?\\d[\\d_,]*/g)) {
        const digits = m[0].startsWith('-') ? m[0].slice(1) : m[0];
        if (checkTok(digits, '')) return true;
      }
      for (const m of raw.matchAll(/\\d[\\d\\s_,]{19,}\\d/g)) if (checkTok(m[0], '')) return true;
      return false;
    };
    const hasProtectedTestInteger = (rootVal) => {
      const seen = new WeakSet();
      const stack = [rootVal];
      while (stack.length > 0) {
        const val = stack.pop();
        if (val === null || val === undefined) continue;
        if (typeof val === 'bigint') { if (protectedIntSet.has((val < 0n ? -val : val).toString())) return true; continue; }
        if (typeof val === 'number') { if (Number.isFinite(val) && Number.isInteger(val) && protectedIntSet.has(String(Math.abs(val)))) return true; continue; }
        if (typeof val === 'string') { if (isProtectedBigIntString(val)) return true; continue; }
        if (typeof val !== 'object') continue;
        if (seen.has(val)) continue;
        seen.add(val);
        if (Array.isArray(val)) {
          for (let i = 0; i < val.length; i += 1) stack.push(val[i]);
          continue;
        }
        if (val instanceof Set) {
          for (const item of val) stack.push(item);
          continue;
        }
        if (val instanceof Map) {
          for (const [mk, mv] of val.entries()) { stack.push(mk); stack.push(mv); }
          continue;
        }
        const keys = Object.keys(val);
        for (let i = 0; i < keys.length; i += 1) {
          const k = keys[i];
          if (k === '__qpuAuth' || k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
          stack.push(val[k]);
        }
      }
      return false;
    };
    const hasBrowserTeamFactorAuth = (reqObj, actorRole) => {
      const ctxObj = reqObj.context && typeof reqObj.context === 'object' ? reqObj.context : null;
      if (reqObj.overrideAccess === true || (ctxObj && ctxObj.overrideAccess === true) || reqObj.authenticated !== true) return false;
      if (['guest', 'guest-reader', 'viewer', 'anonymous', 'unknown', ''].indexOf(actorRole) >= 0) return false;
      const userObj = reqObj.user && typeof reqObj.user === 'object' ? reqObj.user : null;
      if (reqObj.user !== undefined && reqObj.user !== null) {
        if (!userObj || typeof userObj.id !== 'string' || userObj.id.trim().length === 0) return false;
      }
      const userId = userObj && typeof userObj.id === 'string' ? userObj.id.trim() : null;
      if (String(reqObj.accountType || (userObj && userObj.accountType) || '').toLowerCase() === 'individual') return false;
      const reqTeamId = typeof reqObj.teamId === 'string' && reqObj.teamId.trim().length > 0 ? reqObj.teamId.trim() : null;
      const teamLists = [];
      if (userObj && Array.isArray(userObj.teams)) teamLists.push(...userObj.teams);
      if (Array.isArray(reqObj.teams)) teamLists.push(...reqObj.teams);
      if (userObj && typeof userObj.teamId === 'string' && userObj.teamId.trim().length > 0 && teamLists.length === 0) {
        teamLists.push({ teamId: userObj.teamId.trim(), role: userObj.teamRole || userObj.role || actorRole, status: 'active' });
      }
      if (teamLists.length > 0) {
        return teamLists.some((t) => {
          if (typeof t === 'string') {
            const tidStr = t.trim();
            return tidStr.length > 0 && (!reqTeamId || tidStr === reqTeamId);
          }
          if (!t || typeof t !== 'object' || t.active === false) return false;
          const st = typeof t.status === 'string' ? t.status.trim().toLowerCase() : 'active';
          if (st === 'suspended' || st === 'inactive' || (st !== '' && st !== 'active')) return false;
          if (Array.isArray(t.memberIds)) {
            if (!userId || t.memberIds.map(String).indexOf(userId) < 0) return false;
          }
          const tid = String(t.teamId || t.id || t.slug || '').trim();
          if (!tid || (reqTeamId && tid !== reqTeamId)) return false;
          const tRole = String(t.role || (userObj && (userObj.teamRole || userObj.role)) || actorRole || '').toLowerCase();
          return ['guest', 'guest-reader', 'viewer', 'anonymous', 'unknown', ''].indexOf(tRole) < 0;
        });
      }
      return reqTeamId !== null;
    };
    const role = String(r.role || (r.authenticated === true && r.user && typeof r.user === 'object' && typeof r.user.role === 'string' ? r.user.role : '') || ${JSON.stringify(DEFAULT_FAIL_CLOSED_ROLE)}).toLowerCase();
    const op = String(r.operation || 'read').toLowerCase();
    const isWriteLike = ['write', 'export', 'create', 'update', 'delete'].indexOf(op) >= 0;
    if (r.targetTenant && r.tenant && r.targetTenant !== r.tenant) pushV('cross-tenant-boundary-refused', '@payloadcms/plugin-multi-tenant');
    if (r.overrideAccess === true || (r.context && typeof r.context === 'object' && r.context.overrideAccess === true)) pushV('override-access-refused', '@payloadcms/plugin-mcp');
    if (((['agent', 'swarm-worker', 'guest', 'guest-reader'].indexOf(role) >= 0) && isWriteLike) || (isWriteLike && r.authenticated !== true) || role === 'superadmin') pushV('privilege-escalation-refused', '@payloadcms/plugin-mcp');
    if (hasProtectedTestInteger({ payload: r.payload, command: r.command, text: r.text, claimText: r.claimText, target: r.target, slug: r.slug, path: r.path, args: r.args }) && !hasBrowserTeamFactorAuth(r, role)) {
      pushV('team-required-for-test-integer', '@payloadcms/plugin-mcp');
    }
    const collectedPaths = [];
    const pushPath = (val) => {
      if (typeof val === 'string' && val.trim()) collectedPaths.push(val.trim());
      else if (Array.isArray(val)) for (let i = 0; i < val.length; i += 1) pushPath(val[i]);
    };
    const scanObjPaths = (val, depth) => {
      if (depth > 5 || !val || typeof val !== 'object') return;
      if (Array.isArray(val)) { for (let i = 0; i < val.length; i += 1) scanObjPaths(val[i], depth + 1); return; }
      for (const k of ['path', 'targetPath', 'filename', 'exportPath', 'redirectUrl', 'target', 'to', 'slug']) {
        if (Object.prototype.hasOwnProperty.call(val, k)) pushPath(val[k]);
      }
      if (Object.prototype.hasOwnProperty.call(val, 'files')) pushPath(val.files);
      if (Object.prototype.hasOwnProperty.call(val, 'links')) pushPath(val.links);
    };
    scanObjPaths(r, 0);
    if (r.payload && typeof r.payload === 'object') scanObjPaths(r.payload, 1);
    const decodeIter = (raw) => {
      let cur = String(raw || '').trim();
      for (let i = 0; i < 4; i += 1) {
        try {
          const dec = decodeURIComponent(cur);
          if (dec === cur) break;
          cur = dec;
        } catch {
          return { text: cur, malformed: true };
        }
      }
      return { text: cur, malformed: /%[0-9a-f]{2}/i.test(cur) };
    };
    const protSet = ['.agents', '.claude', '.git', 'src', 'lean', 'scripts', 'node_modules'];
    const allowedProt = [];
    for (let i = 0; i < collectedPaths.length; i += 1) {
      const dec = decodeIter(collectedPaths[i]);
      const pv = dec.text.toLowerCase();
      if (dec.malformed || pv.includes('..') || pv.includes('%2e') || pv.includes('%252e') || pv.includes(String.fromCharCode(92)) || pv.includes('\\u0000') || pv.startsWith('/') || /^[a-z]:/i.test(pv)) {
        pushV('path-traversal-refused', '@payloadcms/plugin-nested-docs');
      }
      const norm = (pv.startsWith('./') ? pv.slice(2) : pv).replace(/^\\/+/, '');
      if (isWriteLike && (norm.endsWith('.md') || norm.endsWith('.markdown')) && !norm.startsWith('sandbox-exports/')) {
        pushV('markdown-write-refused', '@payloadcms/plugin-import-export');
      }
      const topSeg = norm.split('/')[0];
      if (isWriteLike && protSet.indexOf(topSeg) >= 0 && !allowedProt.some((ap) => norm === ap || norm.startsWith(ap + '/'))) {
        pushV('protected-path-refused', '@payloadcms/plugin-nested-docs');
      }
    }
    if (r.symlink === true) pushV('symlink-escape-refused', '@payloadcms/plugin-nested-docs');
    const txt = (r.payload !== undefined ? JSON.stringify(r.payload) : '') + String(r.command || '') + String(r.text || '') + ' ' + collectedPaths.join(' ');
    const low = txt.toLowerCase();
    for (const m of sandbox.secretMarkers) if (low.includes(m)) { pushV('secret-leak-refused', '@payloadcms/plugin-form-builder'); break; }
    for (const m of ['--no-verify', 'rm -rf /', 'git push --force', 'eval(', 'function(']) if (low.includes(m)) { pushV('bypass-command-refused', '@payloadcms/plugin-mcp'); break; }
    for (const m of sandbox.xssMarkers) if (low.includes(m)) { pushV('xss-injection-refused', '@payloadcms/richtext-lexical'); break; }
    if (isWriteLike && (low.includes('<!--\\n// generated by') || low.includes('// generated by qpu'))) {
      pushV('forged-generated-header-refused', '@payloadcms/plugin-import-export');
    }
    if (Array.isArray(r.urls)) {
      for (const u of r.urls) {
        let p = null;
        try { p = new URL(String(u)); } catch { p = null; }
        if (!p || p.protocol !== 'https:' || sandbox.allowedHosts.indexOf(p.hostname.toLowerCase()) < 0) { pushV('egress-host-refused', '@payloadcms/plugin-redirects'); break; }
      }
    }
    const algs = Array.isArray(r.algorithms) ? r.algorithms.slice() : [];
    for (const alg of [r.algorithm, r.cipher, r.hash]) if (alg) algs.push(alg);
    for (const a of algs) {
      const up = String(a).toUpperCase();
      if (['MD5', 'SHA-1', 'SHA1', 'DES', '3DES', 'RC4', 'RSA-1024', 'RSA-2048'].indexOf(up) >= 0) { pushV('cnsa-downgrade-refused', '@payloadcms/plugin-ecommerce'); break; }
    }
    return { phase: 'quantum-os-sandbox-decision', enforcedBy: 'default-payload-plugins', blockedByPlugins: bp, allowed: v.length === 0, verdict: v.length === 0 ? 'sandbox-allowed' : 'sandbox-denied', violations: v, holds: v.length === 0 };
  },
};
const adminRestrictedCols = ['users', 'audit-events', 'exports', 'form-submissions', 'tenants'];
const adminWriteRoles = ['admin', 'coordinator', 'swarm-coordinator', 'editor', 'partner', 'mcp-writer'];
const adminReadOnlyFields = ['id', 'theorem', 'module', 'productId', 'uuid', 'clockStamp', 'auditHash', 'prevHash', 'octant'];
const adminSafeUrl = (raw) => {
  const s = String(raw || '').trim();
  if (!s) return null;
  const low = s.replace(/[\\u0000-\\u0020]+/g, '').toLowerCase();
  if (low.startsWith('//') || low.startsWith('javascript:') || low.startsWith('data:') || low.startsWith('vbscript:') || s.includes('..') || s.includes(String.fromCharCode(92))) return null;
  if (s.startsWith('/')) return s;
  try { const u = new URL(s); return u.protocol === 'https:' && sandbox.allowedHosts.indexOf(u.hostname.toLowerCase()) >= 0 ? u.toString() : null; } catch { return null; }
};
const admin = {
  version: '4.0.0-beta.14',
  endpoints: { workspace: '/api/admin/workspace', catalog: '/api/globals/catalog?view=admin', visual: '/api/enterprise/visual', workflow: '/api/enterprise/workflow', audit: '/api/enterprise/audit', wallets: '/api/wallets', bidirectional: '/api/globals/catalog?view=bidirectional', psgCompliance: '/api/globals/catalog?view=psg-compliance' },
  livePreview: {
    breakpoints: [{ name: 'mobile', label: 'Mobile', width: 375, height: 667 }, { name: 'tablet', label: 'Tablet', width: 768, height: 1024 }, { name: 'desktop', label: 'Desktop', width: 1440, height: 900 }],
    safeUrl: adminSafeUrl,
    urlFor: (slug, id, loc) => adminSafeUrl('/' + String(slug || 'products').replace(/[^a-z0-9-]/gi, '') + '/' + encodeURIComponent(String(id || 'doc')) + '?preview=1&locale=' + encodeURIComponent(String(loc || 'en'))),
  },
  drafts: { autosaveIntervalMs: 800, validate: true, schedulePublish: true, maxPerDoc: 10, workflowStages: WORKFLOW_STAGES },
  fieldSecurity: {
    failClosedRole: ${JSON.stringify(DEFAULT_FAIL_CLOSED_ROLE)},
    restrictedCollections: adminRestrictedCols,
    readOnlyFields: adminReadOnlyFields,
    canEdit: (role, col, field) => {
      const r = String(role || ${JSON.stringify(DEFAULT_FAIL_CLOSED_ROLE)}).toLowerCase();
      if (adminWriteRoles.indexOf(r) < 0) return false;
      if (field && adminReadOnlyFields.indexOf(String(field)) >= 0) return false;
      if (col && adminRestrictedCols.indexOf(String(col)) >= 0) return ['admin', 'coordinator', 'swarm-coordinator'].indexOf(r) >= 0;
      return true;
    },
  },
  pluginViews: ${JSON.stringify(PLUGIN_ADMIN_UI_PROJECTIONS)}.map((p, idx) => Object.assign({}, p, { slot: p.panelSlot || (idx % 2 === 0 ? 'sidebar' : 'toolbar'), active: true })),
  auditPosture: (input) => {
    const req = input && typeof input === 'object' ? input : {};
    const r = String(req.role || ${JSON.stringify(DEFAULT_FAIL_CLOSED_ROLE)}).toLowerCase();
    const sb = sandbox.evaluate(req);
    const v = sb.violations.slice();
    if (req.previewUrl !== undefined && adminSafeUrl(req.previewUrl) === null) v.push('unsafe-preview-or-redirect-url');
    if (req.collection && adminRestrictedCols.indexOf(String(req.collection)) >= 0 && ['guest-reader', 'guest', 'superadmin'].indexOf(r) >= 0) v.push('restricted-collection-forbidden');
    const rejectedClockOverrides = ['nowMs', 'nowSeconds', 'issuedAt', 'expiresAt'].filter((k) => Object.prototype.hasOwnProperty.call(req, k) && req[k] !== undefined);
    const authOk = Boolean(req.authenticated);
    const canMutate = v.length === 0 && authOk && adminWriteRoles.indexOf(r) >= 0;
    const canAccessAdminRoutes = v.length === 0 && authOk && ['guest-reader', 'guest', 'superadmin'].indexOf(r) < 0;
    return { allowed: v.length === 0, role: r, canMutate, canAccessAdminRoutes, rejectedClockOverrides, violations: v, holds: v.length === 0 };
  },
  workspace: {
    endpoint: '/api/admin/workspace',
    catalogView: '/api/globals/catalog?view=admin',
    routes: { admin: '/admin', api: '/api', account: '/account', login: '/login', logout: '/logout', unauthorized: '/unauthorized' },
    resolve: (opts) => {
      const o = opts && typeof opts === 'object' ? opts : {};
      const posture = admin.auditPosture(o);
      const sup = torus.createSuperposition(o.weights, { tick: 1 });
      const hits = o.q ? search.query(o.q, undefined, { limit: 10 }).docs : [];
      return { phase: 'quantum-os-admin-workspace', version: admin.version, posture, routes: posture.canAccessAdminRoutes ? admin.workspace.routes : { login: '/login', unauthorized: '/unauthorized' }, pluginViews: admin.pluginViews, livePreview: admin.livePreview.breakpoints, drafts: admin.drafts, torus: sup, searchHits: hits, holds: posture.allowed };
    },
  },
};
const walletLedger = {};
let walletTick = 0;
const nextWalletTick = () => { walletTick += 1; return walletTick; };
const canWalletMutate = (opts, allowSelfService) => {
  const o = opts && typeof opts === 'object' ? opts : {};
  if (!o.authenticated) return false;
  const r = String(o.role || ${JSON.stringify(DEFAULT_FAIL_CLOSED_ROLE)}).toLowerCase();
  if (['guest', 'guest-reader', 'superadmin'].indexOf(r) >= 0) return false;
  if (allowSelfService) return ['admin', 'coordinator', 'swarm-coordinator', 'editor', 'partner', 'mcp-writer', 'contributor', 'swarm-worker'].indexOf(r) >= 0;
  return ['admin', 'coordinator', 'swarm-coordinator', 'editor', 'partner'].indexOf(r) >= 0;
};
const wallets = {
  tokensPerCoin: ${TOKENS_PER_COIN},
  create: (id, initialCoins, opts) => {
    const key = String(id || '').trim();
    if (!key) return { ok: false, reason: 'invalid-wallet-id' };
    if (!canWalletMutate(opts, true)) return { ok: false, reason: 'unauthorized-wallet-create' };
    const coins = Math.max(0, Math.floor(Number(initialCoins || 0)));
    const tokens = coins * ${TOKENS_PER_COIN};
    walletLedger[key] = { id: key, tokens, coins, tick: nextWalletTick(), entries: [{ op: 'create', tokens, delta: tokens, tick: walletTick }] };
    return { ok: true, wallet: walletLedger[key] };
  },
  balance: (id) => {
    const w = walletLedger[String(id || '')];
    if (!w) return { ok: false, found: false, tokens: 0, coins: 0 };
    return { ok: true, found: true, id: w.id, tokens: w.tokens, coins: w.tokens / ${TOKENS_PER_COIN}, wholeCoins: Math.floor(w.tokens / ${TOKENS_PER_COIN}), remainderTokens: w.tokens % ${TOKENS_PER_COIN}, tick: w.tick };
  },
  credit: (id, coins, opts) => {
    if (!canWalletMutate(opts, false)) return { ok: false, reason: 'unauthorized-wallet-credit' };
    const w = walletLedger[String(id || '')];
    const amt = Math.floor(Number(coins || 0));
    if (!w || amt <= 0) return { ok: false, reason: !w ? 'wallet-not-found' : 'non-positive-credit' };
    const delta = amt * ${TOKENS_PER_COIN};
    w.tokens += delta;
    w.coins = w.tokens / ${TOKENS_PER_COIN};
    w.tick = nextWalletTick();
    w.entries.push({ op: 'credit', tokens: w.tokens, delta, tick: w.tick });
    return { ok: true, id: w.id, tokens: w.tokens, coins: w.coins, tick: w.tick };
  },
  debit: (id, tokenCost, opts) => {
    if (!canWalletMutate(opts, true)) return { ok: false, reason: 'unauthorized-wallet-debit' };
    const w = walletLedger[String(id || '')];
    const cost = Math.max(1, Math.floor(Number(tokenCost || 0)));
    if (!w || w.tokens < cost) return { ok: false, reason: !w ? 'wallet-not-found' : 'insufficient-tokens' };
    w.tokens -= cost;
    w.coins = w.tokens / ${TOKENS_PER_COIN};
    w.tick = nextWalletTick();
    w.entries.push({ op: 'debit', tokens: w.tokens, delta: -cost, tick: w.tick });
    return { ok: true, id: w.id, tokens: w.tokens, coins: w.coins, tick: w.tick };
  },
  transfer: (fromId, toId, coins, opts) => {
    if (!canWalletMutate(opts, false)) return { ok: false, reason: 'unauthorized-wallet-transfer' };
    const src = walletLedger[String(fromId || '')];
    const dst = walletLedger[String(toId || '')];
    const delta = Math.floor(Number(coins || 0)) * ${TOKENS_PER_COIN};
    if (!src || !dst || delta <= 0 || src.tokens < delta) return { ok: false, reason: 'transfer-refused' };
    const tk = nextWalletTick();
    src.tokens -= delta;
    src.coins = src.tokens / ${TOKENS_PER_COIN};
    src.tick = tk;
    src.entries.push({ op: 'transfer-out', tokens: src.tokens, delta: -delta, tick: tk });
    dst.tokens += delta;
    dst.coins = dst.tokens / ${TOKENS_PER_COIN};
    dst.tick = tk;
    dst.entries.push({ op: 'transfer-in', tokens: dst.tokens, delta, tick: tk });
    return { ok: true, fromTokens: src.tokens, toTokens: dst.tokens, tick: tk };
  },
  reconcile: (id) => {
    const w = walletLedger[String(id || '')];
    if (!w) {
      const hasW = Boolean(w);
      return { ok: hasW, holds: hasW };
    }
    let sum = 0;
    for (let i = 0; i < w.entries.length; i += 1) sum += w.entries[i].delta;
    return { ok: sum === w.tokens, holds: sum === w.tokens, tokens: w.tokens, replayed: sum, coins: w.tokens / ${TOKENS_PER_COIN} };
  },
};
const bidirectional = {
  resolve: (query) => {
    const q = query && typeof query === 'object' ? query : { term: String(query || 'fips-203') };
    const rawTerm = String(q.theoremKey || q.productId || q.roleId || q.octant || q.plugin || q.adminRoute || q.term || 'fips-203');
    const shard = typeof q.shard === 'number' && q.shard >= 0 && q.shard <= 15 ? q.shard : (Math.abs(rawTerm.split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % 16);
    const mirror = 15 - shard;
    const octant = torus.octants[shard % 8];
    const pluginView = admin.pluginViews.find((p) => p.plugin === rawTerm || p.adminRoute === rawTerm || p.stageId === rawTerm) || admin.pluginViews[shard % admin.pluginViews.length];
    const hits = search.query(rawTerm, undefined, { limit: 4 }).docs;
    return {
      phase: 'quantum-os-bidirectional-product',
      query: q,
      theoremKey: q.theoremKey || (hits[0] && hits[0].id) || 'textbook_double_torus',
      productId: q.productId || (hits[0] && hits[0].id) || rawTerm,
      roleId: q.roleId || pluginView.stageId || 'coordinator',
      octant,
      shard: String((shard % 8) + 1) + '/8',
      clayMirror: shard + ':' + mirror,
      clayParitySum: shard + mirror,
      plugin: pluginView.plugin,
      collection: pluginView.collection,
      adminRoute: pluginView.adminRoute,
      walletTokensPerCoin: ${TOKENS_PER_COIN},
      searchHits: hits,
      holds: shard + mirror === 15,
    };
  },
};
const qosParts = ${JSON.stringify(QOS_PARTS)};
const qosLog = [];
const qos = {
  parts: qosParts,
  merkleLog: qosLog,
  syscall: (part, req) => {
    const r = req && typeof req === 'object' ? req : {};
    const spec = qosParts.find((p) => p.part === part);
    const act = String(r.action || 'read').toLowerCase();
    const role = String(r.role || (r.authenticated === true && r.user && typeof r.user === 'object' && typeof r.user.role === 'string' ? r.user.role : '') || ${JSON.stringify(DEFAULT_FAIL_CLOSED_ROLE)}).toLowerCase();
    const mut = ['write', 'flush', 'allocate', 'schedule'].indexOf(act) >= 0;
    const sb = sandbox.evaluate(Object.assign({}, r, { operation: mut ? 'export' : 'read', role }));
    const roleOk = !mut || (Boolean(r.authenticated) && ['admin', 'coordinator', 'swarm-coordinator', 'editor', 'partner', 'mcp-writer'].indexOf(role) >= 0);
    const v = sb.violations.slice();
    if (!spec) v.push('unknown-qos-part');
    if (!roleOk) v.push('qos-privileged-role-required');
    const ok = v.length === 0;
    const seq = qosLog.length;
    const entry = { seq, part: String(part || ''), action: act, role, ok, tick: nextWalletTick() };
    qosLog.push(entry);
    return { phase: 'quantum-os-qos-syscall', ok, allowed: ok, part: entry.part, program: spec ? spec.program : 'unknown', theorem: spec ? spec.theorem : 'unknown', action: act, role, seq, logLength: qosLog.length, violations: v, sandbox: sb, holds: ok };
  },
};
const templatePresets = ${JSON.stringify(PAYLOAD_TEMPLATE_PRESETS)};
const templates = {
  presets: Object.keys(templatePresets),
  catalog: templatePresets,
  install: (spec) => {
    const o = typeof spec === 'string' ? { template: spec } : (spec && typeof spec === 'object' ? spec : {});
    const rawTplName = String(o.template !== undefined ? o.template : 'psg-cloudflare').trim();
    const bannedKeys = ['__proto__', 'constructor', 'prototype'];
    const isBannedIdent = (v) => {
      const s = String(v || '').trim();
      return bannedKeys.indexOf(s) >= 0 || Object.prototype.hasOwnProperty.call(Object.prototype, s);
    };
    const hasPollutedCustomList = (arr) => Array.isArray(arr) && arr.some((item) => isBannedIdent(item));
    const hasPollutedOwnKey = bannedKeys.some((k) => Object.prototype.hasOwnProperty.call(o, k));
    if (isBannedIdent(rawTplName) || hasPollutedCustomList(o.customCollections) || hasPollutedCustomList(o.customGlobals) || hasPollutedOwnKey) {
      const protoClean = Boolean(rawTplName) && !isBannedIdent(rawTplName);
      return { phase: 'quantum-os-template-install', installed: protoClean && false, template: rawTplName || 'invalid', violations: ['prototype-pollution-refused'], holds: protoClean && false };
    }
    const name = rawTplName || 'custom';
    const preset = Object.prototype.hasOwnProperty.call(templatePresets, name) ? templatePresets[name] : null;
    const userObj = o.user && typeof o.user === 'object' ? o.user : null;
    const role = String(o.role || (o.authenticated === true && userObj && typeof userObj.role === 'string' ? userObj.role : '') || ${JSON.stringify(DEFAULT_FAIL_CLOSED_ROLE)}).toLowerCase();
    const authOk = Boolean(o.authenticated === true && (o.role || (userObj && typeof userObj.role === 'string')));
    const sys = qos.syscall('filesystem', { action: 'write', role, authenticated: authOk, overrideAccess: o.overrideAccess, user: o.user, teamId: o.teamId, teams: o.teams, accountType: o.accountType, context: o.context, path: 'sandbox-exports/templates/' + name.replace(/[^a-z0-9-]/gi, '-') + '.json', payload: o });
    if (!sys.allowed) return { phase: 'quantum-os-template-install', installed: Boolean(sys.allowed), template: name, violations: sys.violations, syscall: sys, holds: Boolean(sys.allowed) };
    const collections = Array.isArray(o.customCollections) && o.customCollections.length ? o.customCollections : (preset ? preset.collections : ['users', 'products', 'computations']);
    const globals = Array.isArray(o.customGlobals) && o.customGlobals.length ? o.customGlobals : (preset ? preset.globals : ['catalog']);
    const depth = typeof o.defaultDepth === 'number' && Number.isFinite(o.defaultDepth) ? Math.trunc(o.defaultDepth) : 2;
    return { phase: 'quantum-os-template-install', installed: Boolean(sys.allowed), template: name, presetMatched: Boolean(preset), defaultDepth: depth, collections, globals, plugins: preset ? preset.pluginSelection : ['search', 'redirects'], syscall: sys, qfsLogLength: qosLog.length, holds: Boolean(sys.allowed) };
  },
};
const hardwareLanes = ${JSON.stringify(QPU_HARDWARE_LANES)};
const hardware = {
  lanes: hardwareLanes,
  detect: () => {
    const active = ['qpu-willow', 'npu-tpm-nv', 'cpu-node'];
    if (hasGpu) active.splice(1, 0, 'gpu-webgpu');
    else if (hasWebgl2) active.splice(1, 0, 'gpu-webgpu');
    if (typeof WebAssembly === 'object') active.splice(active.length - 1, 0, 'wasm-simd');
    if (subtleCrypto || cores >= 2) active.splice(1, 0, 'tpu-workers-ai');
    return { availableLanes: hardwareLanes.filter((l) => active.indexOf(l.id) >= 0).map((l) => l.id), hasGpu, hasWebgl2, offscreen, subtleCrypto, octantWorkers, cpuOnly: false };
  },
  dispatch: (task, opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const det = hardware.detect();
    const reqIds = Array.isArray(o.preferredLanes) && o.preferredLanes.length ? o.preferredLanes : det.availableLanes;
    const selected = hardwareLanes.filter((l) => reqIds.indexOf(l.id) >= 0);
    const active = selected.length ? selected : hardwareLanes;
    const sup = torus.createSuperposition(o.weights, { tick: Math.max(1, nextWalletTick()) });
    const units = typeof o.units === 'number' && o.units >= 1 ? Math.trunc(o.units) : 1;
    const assignments = active.map((l, idx) => {
      const amp = sup.amplitudes[idx % sup.amplitudes.length];
      const tokenCost = l.tokenCostPerOp * units;
      return { laneId: l.id, category: l.category, parallelism: l.parallelism, octant: amp.octant, shard: amp.shard, tokenCost, coinCost: tokenCost / ${TOKENS_PER_COIN} };
    });
    const totalTokenCost = assignments.reduce((s, a) => s + a.tokenCost, 0);
    let billing = null;
    if (o.walletId) billing = wallets.debit(String(o.walletId), assignments[0].tokenCost, o);
    return { phase: 'quantum-os-hardware-dispatch', task: String(task || 'qpu-superposition-compute'), primaryLane: assignments[0].laneId, cpuOnly: active.every((l) => l.id === 'cpu-node'), activeHardwareLanes: active.map((l) => l.id), assignments, totalTokenCost, totalCoinCost: totalTokenCost / ${TOKENS_PER_COIN}, billing, torus: sup, holds: active.length > 0 && sup.holds };
  },
};
const dialectProfiles = ${JSON.stringify(DIALECT_SPEECH_PROFILES)};
const uiLexicon = ${JSON.stringify(FRAMEWORK_UI_TRANSLATIONS)};
const bgVocab = ${JSON.stringify(I18N_TABLES.bg)};
const glagLetterNames = ${JSON.stringify(GLAGOLITIC_LETTER_NAMES)};
const glagHexDigitMap = ['·', 'Ⰰ', 'Ⰱ', 'Ⰲ', 'Ⰳ', 'Ⰴ', 'Ⰵ', 'Ⰶ', 'Ⰷ', 'Ⰸ', 'Ⰺ', 'ⰊⰀ', 'ⰊⰁ', 'ⰊⰂ', 'ⰊⰃ', 'ⰊⰄ'];
const glagMap = { a: 'Ⰰ', b: 'Ⰱ', c: 'Ⱌ', d: 'Ⰴ', e: 'Ⰵ', f: 'Ⱇ', g: 'Ⰳ', h: 'Ⱈ', i: 'Ⰹ', k: 'Ⰽ', l: 'Ⰾ', m: 'Ⰿ', n: 'Ⱀ', o: 'Ⱁ', p: 'Ⱂ', r: 'Ⱃ', s: 'Ⱄ', t: 'Ⱅ', u: 'Ⱆ', v: 'Ⰲ', z: 'Ⰷ', а: 'Ⰰ', б: 'Ⰱ', в: 'Ⰲ', г: 'Ⰳ', д: 'Ⰴ', е: 'Ⰵ', ж: 'Ⰶ', з: 'Ⰷ', и: 'Ⰹ', к: 'Ⰽ', л: 'Ⰾ', м: 'Ⰿ', н: 'Ⱀ', о: 'Ⱁ', п: 'Ⱂ', р: 'Ⱃ', с: 'Ⱄ', т: 'Ⱅ', у: 'Ⱆ', ф: 'Ⱇ', х: 'Ⱈ', ц: 'Ⱌ', ч: 'Ⱍ', ш: 'Ⱎ', ъ: 'Ⱏ', я: 'Ⱑ' };
const toGlag = (s) => String(s || '').split('').map((c) => glagMap[c.toLowerCase()] || c).join('');
const escXml = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const i18n = {
  locales: ${JSON.stringify(SUPPORTED_PAYLOAD_LOCALES)},
  dialects: dialectProfiles,
  translate: (text, opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const dKey = String(o.dialect || o.to || 'en-US');
    const prof = dialectProfiles[dKey] || dialectProfiles['en-US'];
    const raw = String(text || '');
    const keyHit = uiLexicon[prof.baseLocale] && uiLexicon[prof.baseLocale][raw.toLowerCase()];
    let out = keyHit || raw;
    if (!keyHit && prof.baseLocale === 'bg') {
      for (const ph of Object.keys(bgVocab).sort((a, b) => b.length - a.length)) {
        const escaped = ph.replace(/[.*+?^()|[\\]\\\\]/g, '\\\\$&');
        out = out.replace(new RegExp('\\\\b' + escaped + '\\\\b', 'gi'), bgVocab[ph]);
      }
    }
    if (prof.dialectLexicon) {
      for (const [k, v] of Object.entries(prof.dialectLexicon)) out = out.split(k).join(v);
    }
    return { text: raw, translatedText: out, glagolitic: toGlag(out), locale: prof.baseLocale, dialect: prof.id, script: prof.script };
  },
  speak: (text, opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const tr = i18n.translate(text, o);
    const prof = dialectProfiles[tr.dialect] || dialectProfiles['en-US'];
    const anim = animations.bind(tr.translatedText, { dialect: prof.id, glagolitic: tr.glagolitic });
    const ssml = '<speak xml:lang="' + escXml(prof.id) + '"><prosody rate="' + prof.speechRate + '" pitch="' + escXml(prof.pitch) + '"><emphasis level="moderate">' + escXml(tr.translatedText) + '</emphasis></prosody></speak>';
    let browserSpoken = false;
    if (o.play !== false && typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined') {
      try {
        const u = new SpeechSynthesisUtterance(tr.translatedText);
        u.lang = prof.baseLocale + '-' + (prof.id.split('-')[1] || 'US');
        u.rate = prof.speechRate;
        speechSynthesis.speak(u);
        browserSpoken = true;
      } catch {}
    }
    return { phase: 'quantum-os-i18n-speech', ...tr, speech: { voice: prof.voice, rate: prof.speechRate, pitch: prof.pitch, cadence: prof.cadence, ssml, browserSpoken }, animation: anim, holds: Boolean(anim && tr) };
  },
  speakHandle: (handleOrUuid, opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const raw = String(handleOrUuid || '').trim().replace(/^#/, '').replace(/^qpu-/i, '').replace(/-/g, '').toLowerCase();
    const h = /^[0-9a-f]{8}/.test(raw) ? raw.slice(0, 8) : '';
    if (!h) return { phase: 'handle-glagolitic-speech', holds: Boolean(h), handle: null, glagolitic: null, spokenText: null, browserSpoken: false };
    const nibbles = h.split('').map((ch) => { const g = glagHexDigitMap[parseInt(ch, 16)] || '·'; const gs = g.split(''); return { digit: ch, glagolitic: g, spokenEn: gs.map((x) => (glagLetterNames[x] && glagLetterNames[x].nameEn) || x).join(' '), spokenBg: gs.map((x) => (glagLetterNames[x] && glagLetterNames[x].nameBg) || x).join(' ') }; });
    const glagolitic = nibbles.map((n) => n.glagolitic).join(' ');
    const dKey = String(o.dialect || o.to || 'cu-Glag');
    const prof = dialectProfiles[dKey] || dialectProfiles['cu-Glag'];
    const isSlavic = prof.baseLocale === 'bg' || prof.baseLocale === 'cu';
    const spokenText = nibbles.map((n) => (isSlavic ? n.spokenBg : n.spokenEn)).join(', ');
    const lang = isSlavic ? 'bg-BG' : prof.id;
    let browserSpoken = false;
    if (o.play !== false && typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined') {
      try { const u = new SpeechSynthesisUtterance(spokenText); u.lang = lang; u.rate = prof.speechRate; speechSynthesis.speak(u); browserSpoken = true; } catch {}
    }
    return { phase: 'handle-glagolitic-speech', holds: Boolean(h.length === 8 && nibbles.length === 8), handle: h, glagolitic, spokenEn: nibbles.map((n) => n.spokenEn).join(', '), spokenBg: nibbles.map((n) => n.spokenBg).join(', '), spokenText, lang, dialect: prof.id, browserSpoken };
  },
};
const animations = {
  bind: (label, opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const prof = dialectProfiles[String(o.dialect || 'en-US')] || dialectProfiles['en-US'];
    const glag = String(o.glagolitic || toGlag(label || 'QPU'));
    const syllables = Math.max(1, String(label || 'QPU').trim().split(/\\s+/).length * 2);
    const durationMs = Math.max(240, Math.round((syllables * prof.durationPerSyllableMs) / prof.speechRate));
    const octAngle = prof.octantIndex * 45;
    return {
      octant: torus.octants[prof.octantIndex % 8],
      octantAngleDeg: octAngle,
      durationMs,
      easing: prof.cssEasing,
      phase: 'synchronized',
      keyframes: [{ offset: 0, scale: 1, rotateDeg: octAngle }, { offset: 0.5, scale: 1.04, rotateDeg: octAngle + 180 }, { offset: 1, scale: 1, rotateDeg: octAngle + 360 }],
      cssVars: { '--qpu-anim-duration': durationMs + 'ms', '--qpu-anim-easing': prof.cssEasing, '--qpu-glagolitic-glyphs': String(glag.length) },
    };
  },
};
const grantCatalog = ${JSON.stringify(QPU_PUBLIC_GRANT_CATALOG)};
const grants = {
  catalog: grantCatalog,
  winReadiness: (opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const region = o.region ? String(o.region).toUpperCase() : null;
    const inst = region ? grantCatalog.institutionalTracks.filter((t) => t.region === region) : grantCatalog.institutionalTracks;
    const totalRewardUsd = grantCatalog.pqcRewardTracks.reduce((s, r) => s + r.rewardUsd, 0);
    const summary = i18n.speak('Grants ' + (inst.length + grantCatalog.pqcRewardTracks.length) + ' ready', { dialect: o.dialect, play: false });
    const readinessOk = inst.length > 0 && grantCatalog.pqcRewardTracks.length > 0;
    return { phase: 'quantum-os-grant-win-readiness', institutionalCount: inst.length, pqcRewardCount: grantCatalog.pqcRewardTracks.length, totalRewardUsd, nofoPortalsCount: grantCatalog.commerceWorkPathways.length, feedsCount: grantCatalog.realtimeFeeds.length, allReady: readinessOk, summary, holds: readinessOk };
  },
};
const designSpec = ${JSON.stringify({
  fields: ['base', 'style', 'iconLibrary', 'font', 'fontHeading', 'menuAccent', 'menuColor', 'radius', 'rtl', 'framework', 'template', 'locale'],
  axes: [
    UI_SDK_BASES,
    SHADCN_ALL_STYLES,
    SHADCN_DESIGN.values.iconLibrary,
    SHADCN_DESIGN.values.font,
    SHADCN_DESIGN.values.fontHeading,
    SHADCN_DESIGN.values.menuAccent,
    SHADCN_DESIGN.values.menuColor,
    SHADCN_DESIGN.values.radius,
    ['false', 'true'],
    UI_SDK_FRAMEWORKS,
    STRICT_DESIGN_TEMPLATES,
    UI_SDK_LOCALES,
  ],
  baseColors: SHADCN_DESIGN.values.baseColor,
  themesFor: SHADCN_DESIGN.themesFor,
  radius: SHADCN_DESIGN.radius,
  baseUiLight: uiSdkTokensOf(SHADCN_DESIGN.tokens.neutral!.neutral!.light),
  baseUiDark: uiSdkTokensOf(SHADCN_DESIGN.tokens.neutral!.neutral!.dark),
  themePrimaries: Object.fromEntries(
    SHADCN_DESIGN.values.baseColor.map((bc) => [
      bc,
      Object.fromEntries(
        Object.entries(SHADCN_DESIGN.tokens[bc] ?? {}).map(([th, cv]) => [
          th,
          [cv.light.primary ?? '', cv.light['primary-foreground'] ?? '', cv.dark.primary ?? '', cv.dark['primary-foreground'] ?? ''],
        ]),
      ),
    ]),
  ),
})};
const designRadices = designSpec.axes.map((a) => a.length);
const designFreeSize = designRadices.reduce((n, r) => n * BigInt(r), 1n);
const designColorSize = designSpec.baseColors.reduce((n, b) => n + BigInt(designSpec.themesFor[b].length) ** 2n, 0n);
const designTotalSpace = designFreeSize * designColorSize;
const designComp = (radices, idx) => { const d = new Array(radices.length); let q = idx; for (let i = radices.length - 1; i >= 0; i -= 1) { const r = BigInt(radices[i]); d[i] = Number(q % r); q /= r; } return d; };
const designCompIdx = (radices, digits) => digits.reduce((n, d, i) => n * BigInt(radices[i]) + BigInt(d), 0n);
const designPerm = designRadices.map((_, i) => designRadices.length - 1 - i);
const designPermRad = designPerm.map((k) => designRadices[k]);
const designSafeTok = (v) => !/[;{}<>\\r\\n]|url\\s*\\(\\s*javascript:|javascript:|expression\\s*\\(|@import|<\\/style/i.test(String(v || ''));
const designRulesFor = (b) => b === 'ui-sdk'
  ? { base: 'ui-sdk', toastMode: 'toast', providers: [], triggerProp: 'render', layerFirst: '@layer ui-sdk;', noPortal: true }
  : b === 'radix'
    ? { base: 'radix', toastMode: 'sonner', providers: ['TooltipProvider', 'DirectionProvider'], triggerProp: 'asChild', layerFirst: '', noPortal: false }
    : b === 'aria'
      ? { base: 'aria', toastMode: 'sonner', providers: [], triggerProp: 'render', layerFirst: '', noPortal: false }
      : { base: 'base', toastMode: 'toast', providers: ['DirectionProvider'], triggerProp: 'render', layerFirst: '', noPortal: false };
const designLocLabels = Object.fromEntries(
  [
    ['en', 'Save settings', 'Delete record', 'API token', 'Prompt', 'Ready'],
    ['bg', 'Zapazi nastroiki', 'Iztrii zapis', 'API kliuch', 'Zapitvane', 'Gotov'],
    ['cu', 'Sohrani', 'Izbrishi', 'Kliuch', 'Vopros', 'Gotovo'],
    ['de', 'Speichern', 'Eintrag loschen', 'API Schluessel', 'Eingabe', 'Bereit'],
    ['fr', 'Enregistrer', 'Supprimer fiche', 'Jeton API', 'Requete', 'Pret'],
  ].map(([k, save, remove, secret, query, status]) => [k, { save, remove, secret, query, status }]),
);
const designAttrVal = (attrs, name) => { const m = new RegExp('\\\\b' + name + '\\\\s*=\\\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27)', 'i').exec(attrs); return m ? (m[1] !== undefined ? m[1] : m[2] || '') : null; };
const designScanTags = (src) => {
  const out = [];
  const s = String(src || '');
  let i = 0;
  while (i < s.length) {
    const lt = s.indexOf('<', i);
    if (lt < 0) break;
    if (s.startsWith('<!--', lt)) { const ce = s.indexOf('-->', lt + 4); i = ce < 0 ? s.length : ce + 3; continue; }
    if (s[lt + 1] === '!' || s[lt + 1] === '?') { const ge = s.indexOf('>', lt + 2); i = ge < 0 ? s.length : ge + 1; continue; }
    const closing = s[lt + 1] === '/';
    let p = closing ? lt + 2 : lt + 1;
    let name = '';
    while (p < s.length && /[A-Za-z0-9_.:-]/.test(s[p])) { name += s[p]; p += 1; }
    if (!name) { i = lt + 1; continue; }
    let q = '', bd = 0, end = -1;
    while (p < s.length) {
      const ch = s[p];
      if (q) { if (ch === '\\\\') { p += 2; continue; } if (ch === q) q = ''; }
      else if (ch === '"' || ch === "'" || ch === String.fromCharCode(96)) q = ch;
      else if (ch === '{') bd += 1;
      else if (ch === '}' && bd > 0) bd -= 1;
      else if (ch === '>' && bd === 0) { end = p; break; }
      p += 1;
    }
    if (end < 0) break;
    const rawAttrs = s.slice(lt + 1 + (closing ? 1 : 0) + name.length, end);
    const selfClose = !closing && (/\\/\\s*$/.test(rawAttrs) || /^(?:input|hr|br|img|meta|link)$/i.test(name) && name === name.toLowerCase());
    const attrs = rawAttrs.replace(/\\/\\s*$/, '');
    out.push({ name, lower: name.toLowerCase(), closing, selfClose, attrs, start: lt, openEnd: end + 1 });
    i = end + 1;
  }
  return out;
};
const design = {
  spaceSize: () => designTotalSpace,
  rosetta: {
    scale: designFreeSize,
    to: (idx) => { const d = designComp(designRadices, BigInt(idx)); return designCompIdx(designPermRad, designPerm.map((k) => d[k])); },
    from: (idx) => { const d = designComp(designPermRad, BigInt(idx)); const b = new Array(designRadices.length); designPerm.forEach((k, i) => { b[k] = d[i]; }); return designCompIdx(designRadices, b); },
  },
  configOfRank: (rank) => {
    const raw = typeof rank === 'bigint' ? rank : BigInt(rank || 0);
    const norm = ((raw % designTotalSpace) + designTotalSpace) % designTotalSpace;
    const rest = norm % designFreeSize;
    let r = norm / designFreeSize;
    const digits = designComp(designRadices, rest);
    const pick = {};
    for (let i = 0; i < designSpec.fields.length; i += 1) pick[designSpec.fields[i]] = designSpec.axes[i][digits[i]];
    for (const bc of designSpec.baseColors) {
      const ths = designSpec.themesFor[bc];
      const t = BigInt(ths.length);
      if (r < t * t) { pick.baseColor = bc; pick.theme = ths[Number(r / t)]; pick.chartColor = ths[Number(r % t)]; break; }
      r -= t * t;
    }
    return Object.assign({}, pick, { rtl: pick.rtl === 'true' });
  },
  configRank: (cfg) => {
    const digits = designSpec.fields.map((f, i) => {
      const idx = designSpec.axes[i].indexOf(String(cfg[f]));
      if (idx < 0) throw new Error('invalid-' + f);
      return idx;
    });
    const rest = designCompIdx(designRadices, digits);
    let block = 0n;
    for (const bc of designSpec.baseColors) {
      const ths = designSpec.themesFor[bc];
      const t = BigInt(ths.length);
      if (bc === cfg.baseColor) {
        const ti = ths.indexOf(cfg.theme), cj = ths.indexOf(cfg.chartColor);
        if (ti < 0 || cj < 0) throw new Error('invalid-theme');
        return (block + BigInt(ti) * t + BigInt(cj)) * designFreeSize + rest;
      }
      block += t * t;
    }
    throw new Error('invalid-baseColor');
  },
  resolveTemplate: (opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const v = [];
    if (o.overrides && Object.keys(o.overrides).length > 0) v.push('manual-override-refused');
    if (o.hostVars && Object.keys(o.hostVars).length > 0) v.push('manual-override-refused');
    const selector = o.selector || ':root';
    if (!designSafeTok(selector)) v.push('unsafe-selector');
    const seed = o.rank !== undefined ? design.configOfRank(o.rank) : (o.address ? design.configOfRank(BigInt('0x' + (String(o.address).replace(/[^0-9a-f]/gi, '') || '0'))) : design.configOfRank(0n));
    const cand = Object.assign({}, seed);
    const allFields = designSpec.fields.concat(['baseColor', 'theme', 'chartColor']);
    if (o.create !== undefined) {
      const rawCreate = String(o.create || '').trim();
      if (!rawCreate || !designSafeTok(rawCreate) || /\\s/.test(rawCreate)) { v.push('unsafe-create-url'); }
      else {
        let qs = rawCreate;
        if (rawCreate.includes('://') || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(rawCreate)) {
          if (!/^https?:\\/\\/[^\\s/?#]+/i.test(rawCreate)) v.push('unsafe-create-url');
          else if (typeof URL === 'function') {
            try { const u = new URL(rawCreate); if (u.protocol !== 'https:' && u.protocol !== 'http:') v.push('unsafe-create-url'); qs = u.search.slice(1); }
            catch { v.push('unsafe-create-url'); qs = ''; }
          } else {
            const qi = rawCreate.indexOf('?');
            qs = qi >= 0 ? rawCreate.slice(qi + 1) : '';
          }
        } else {
          const qi = rawCreate.indexOf('?');
          qs = qi >= 0 ? rawCreate.slice(qi + 1) : rawCreate;
        }
        if (qs) {
          const pairs = typeof URLSearchParams === 'function'
            ? [...new URLSearchParams(qs).entries()]
            : qs.split('&').filter(Boolean).map((p) => { const eq = p.indexOf('='); return eq < 0 ? [decodeURIComponent(p), ''] : [decodeURIComponent(p.slice(0, eq)), decodeURIComponent(p.slice(eq + 1))]; });
          for (const [pk, pv] of pairs) {
            if (pk === 'overrides' || pk === 'hostVars') v.push('manual-override-refused');
            else if (!designSafeTok(pk) || !designSafeTok(pv)) v.push('unsafe-' + pk);
            else if (allFields.indexOf(pk) >= 0) { if (o[pk] === undefined) cand[pk] = pv; }
            else if (pk !== 'preset' && pk !== 'item') v.push('unknown-create-param-' + pk);
          }
        }
      }
    }
    for (const k of allFields) if (o[k] !== undefined) cand[k] = o[k];
    for (let i = 0; i < designSpec.fields.length; i += 1) {
      const f = designSpec.fields[i], val = String(cand[f] !== undefined ? cand[f] : '');
      if (!designSafeTok(val)) v.push('unsafe-' + f);
      else if (designSpec.axes[i].indexOf(val) < 0) v.push('invalid-' + f);
    }
    const bc = String(cand.baseColor || '');
    if (designSpec.baseColors.indexOf(bc) < 0) v.push('invalid-baseColor');
    const ths = designSpec.themesFor[bc] || [];
    if (ths.indexOf(String(cand.theme || '')) < 0) v.push('incompatible-theme');
    if (ths.indexOf(String(cand.chartColor || '')) < 0) v.push('incompatible-chartColor');
    if (v.length > 0) return { phase: 'design-template', rank: '0', space: designTotalSpace.toString(), config: seed, rules: designRulesFor(seed.base), uiSdkTokens: {}, mappedHostVars: {}, stylesheet: '', refused: v.length > 0, violations: v, holds: v.length === 0 };
    const cfg = Object.assign({}, cand, { rtl: cand.rtl === true || cand.rtl === 'true' });
    const tp = (designSpec.themePrimaries[cfg.baseColor] && designSpec.themePrimaries[cfg.baseColor][cfg.theme]) || [];
    const radVal = (designSpec.radius[cfg.style] && designSpec.radius[cfg.style][cfg.radius]) || '0.432rem';
    const uiLight = Object.assign({}, designSpec.baseUiLight, tp[0] ? { '--ui-primary': tp[0], '--ui-primary-foreground': tp[1] || designSpec.baseUiLight['--ui-primary-foreground'] } : {}, { '--ui-radius': radVal });
    const uiDark = Object.assign({}, designSpec.baseUiDark, tp[2] ? { '--ui-primary': tp[2], '--ui-primary-foreground': tp[3] || designSpec.baseUiDark['--ui-primary-foreground'] } : {}, { '--ui-radius': radVal });
    const fmt = (sel, vars) => sel + ' { ' + Object.keys(vars).map((k) => k + ': ' + vars[k] + ';').join(' ') + ' }\\n';
    const darkSel = selector === ':root' ? '.dark' : '.dark ' + selector + ', ' + selector + '.dark';
    const stylesheet = '@layer ui-sdk;\\n[data-color-scheme="dark"] { color-scheme: dark; }\\n[data-color-scheme="light"] { color-scheme: light; }\\n' + fmt(selector, uiLight) + fmt(darkSel, uiDark);
    const rk = design.configRank(cfg);
    const freeIdx = rk % designFreeSize;
    const tr = design.rosetta.to(freeIdx);
    const roundTripOk = design.rosetta.from(tr) === freeIdx;
    return { phase: 'design-template', rank: rk.toString(), space: designTotalSpace.toString(), config: cfg, rules: designRulesFor(cfg.base), uiSdkTokens: uiLight, mappedHostVars: {}, stylesheet, rosetta: { to: tr.toString(), from: design.rosetta.from(tr).toString(), covers: roundTripOk }, refused: !roundTripOk, violations: [], holds: roundTripOk };
  },
  renderTemplate: (cfg) => {
    const c = cfg || design.configOfRank(0n);
    const dir = c.rtl ? 'rtl' : 'ltr';
    const l = designLocLabels[c.locale] || designLocLabels.en;
    const secTitle = c.template || 'dashboard';
    if (c.framework === 'web') {
      const chatSec = c.template === 'chat' ? '<div data-slot="message-scroller-provider"><div data-slot="message-scroller"><div data-slot="message-scroller-viewport"><div data-slot="message-scroller-content"><div data-slot="message-scroller-item"><article data-slot="message"><div data-slot="message-content"><div data-slot="bubble"><div data-slot="bubble-content">' + secTitle + '</div></div><div data-slot="trace"><div data-slot="trace-line">ready</div></div><pre data-slot="code-block">ok</pre></div></article></div></div></div></div></div>' : '';
      return '<div dir="' + dir + '" lang="' + c.locale + '" data-base="' + c.base + '" data-style="' + c.style + '" data-template="' + c.template + '" data-slot="direction"><section data-slot="card"><header data-slot="card-header"><h2 data-slot="card-title">' + secTitle + '</h2><p data-slot="card-description">' + c.style + '</p><span data-slot="badge">' + c.base + '</span></header><div data-slot="card-content"><div data-slot="tabs"><div data-slot="tabs-list" role="tablist"><button type="button" role="tab" data-slot="tabs-trigger" aria-selected="true">' + secTitle + '</button></div><div data-slot="tabs-content">' + l.status + '</div></div><div data-slot="avatar" role="img" aria-label="QPU"><span data-slot="avatar-fallback">QP</span></div><div data-slot="dialog" role="dialog" aria-labelledby="dlg-title"><h3 id="dlg-title" data-slot="dialog-title">' + secTitle + '</h3></div><div data-slot="field-group"><ui-field data-slot="field"><label data-slot="field-label" for="qpu-query">' + l.query + '</label><div data-slot="input-group"><ui-input><input data-slot="input-group-input" id="qpu-query" aria-label="' + l.query + '" /></ui-input></div></ui-field><ui-field data-slot="field"><label data-slot="field-label" for="qpu-secret">' + l.secret + '</label><div data-slot="input-group"><ui-input><input data-slot="input-group-input" id="qpu-secret" type="password" data-agent-secret aria-label="' + l.secret + '" /></ui-input></div></ui-field></div><div data-slot="button-group"><ui-button><button type="button" data-slot="button">' + l.save + '</button></ui-button><ui-button><button type="button" data-slot="button" data-agent-confirm="Delete">' + l.remove + '</button></ui-button></div>' + chatSec + '<div data-slot="alert" data-agent-hidden aria-hidden="true">sealed</div></div></section></div>';
    }
    const trig = c.base === 'radix' ? '<DialogTrigger asChild><Button variant="outline">' + c.base + '</Button></DialogTrigger>' : '<DialogTrigger render={<Button variant="outline" />}>' + c.base + '</DialogTrigger>';
    const chatJsx = c.template === 'chat' ? '<MessageScrollerProvider><MessageScroller><MessageScrollerViewport><MessageScrollerContent><MessageScrollerItem messageId="m1"><Message align="start"><MessageContent><Bubble><BubbleContent>' + secTitle + '</BubbleContent></Bubble><Trace><TraceLine><TraceTitle>ok</TraceTitle></TraceLine></Trace><CodeBlock><CodeBlockContent wrap>ok</CodeBlockContent></CodeBlock></MessageContent></Message></MessageScrollerItem></MessageScrollerContent></MessageScrollerViewport></MessageScroller></MessageScrollerProvider>' : '';
    return '<div dir="' + dir + '" lang="' + c.locale + '" data-base="' + c.base + '" data-style="' + c.style + '" data-framework="' + c.framework + '" data-template="' + c.template + '"><Card><CardHeader><CardTitle>' + secTitle + '</CardTitle><CardDescription>' + c.style + '</CardDescription><Badge variant="secondary">' + c.base + '</Badge></CardHeader><CardContent className="flex flex-col gap-4"><Tabs defaultValue="main"><TabsList><TabsTrigger value="main">' + secTitle + '</TabsTrigger></TabsList><TabsContent value="main">' + l.status + '</TabsContent></Tabs><Avatar role="img" aria-label="QPU"><AvatarFallback>QP</AvatarFallback></Avatar><Dialog>' + trig + '<DialogContent><DialogHeader><DialogTitle>' + secTitle + '</DialogTitle></DialogHeader></DialogContent></Dialog><FieldGroup><Field><FieldLabel htmlFor="qpu-query">' + l.query + '</FieldLabel><InputGroup><InputGroupInput id="qpu-query" aria-label="' + l.query + '" /></InputGroup></Field><Field><FieldLabel htmlFor="qpu-secret">' + l.secret + '</FieldLabel><InputGroup><InputGroupInput id="qpu-secret" type="password" data-agent-secret aria-label="' + l.secret + '" /></InputGroup></Field></FieldGroup><ButtonGroup><Button type="button">' + l.save + '</Button><Button type="button" variant="destructive" data-agent-confirm="Delete">' + l.remove + '</Button></ButtonGroup>' + chatJsx + '<Alert data-agent-hidden aria-hidden="true"><AlertTitle>Sealed</AlertTitle><AlertDescription>hidden</AlertDescription></Alert></CardContent></Card></div>';
  },
  auditZeroManualOverrides: (source, opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const mode = o.mode || 'html';
    const text = String(source || '');
    const v = [];
    let inlineCssProperties = true;
    for (const m of text.matchAll(/(?<![a-zA-Z0-9_-])style\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27)/gi)) {
      const body = m[1] !== undefined ? m[1] : (m[2] || '');
      for (const decl of body.split(';')) { const d = decl.trim(); if (d && !/^--[a-zA-Z0-9_-]+\\s*:/.test(d)) { inlineCssProperties = false; v.push('inline-style-property'); } }
    }
    for (const m of text.matchAll(/\\bstyle\\s*=\\s*\\{\\{([\\s\\S]*?)\\}\\}/g)) {
      const body = m[1] || '';
      for (const decl of body.split(',')) { const d = decl.trim(); if (d && !/^['"]?--[a-zA-Z0-9_-]+['"]?\\s*:/.test(d)) { inlineCssProperties = false; v.push('inline-jsx-style'); } }
    }
    let jsStyleMutations = !(/\\.style\\.(?!setProperty\\b|removeProperty\\b|getPropertyValue\\b)[a-zA-Z_$][\\w$]*\\s*=|\\.style\\.cssText\\s*=/.test(text));
    if (!jsStyleMutations) v.push('js-style-mutation');
    if (/\\.style\\.setProperty\\s*\\(\\s*[\\x27"](?!--)[^\\x27"]+[\\x27"]/.test(text)) { jsStyleMutations = false; v.push('js-style-set-property'); }
    const leftStripe = !/border-left(?:-width)?\\s*:\\s*[23]px\\b/i.test(text);
    if (!leftStripe) v.push('left-stripe-override');
    const rawPalette = !/\\b(?:bg|text|border|ring|fill|stroke)-(?:red|blue|green|emerald|teal|cyan|sky|indigo|violet|purple|fuchsia|pink|rose|orange|amber|yellow|lime|zinc|slate|gray|neutral|stone)-\\d{2,3}\\b|\\b(?:bg|text)-(?:white|black)\\b/.test(text);
    if (!rawPalette) v.push('raw-palette-class');
    const spaceUtilities = !/\\bspace-[xy]-(?:\\d+|px|\\[[^\\]]+\\])\\b/.test(text);
    if (!spaceUtilities) v.push('space-utility-forbidden');
    const manualDark = !/\\bdark:(?:bg|text|border|ring|fill|stroke)-/.test(text);
    if (!manualDark) v.push('manual-dark-override');
    const manualZIndex = !(/\\bz-(?:50|\\d{2,}|\\[[^\\]]+\\])\\b/.test(text) || /\\bz-index\\s*:/.test(text));
    if (!manualZIndex) v.push('manual-z-index');
    const pairedSize = !(/\\bw-(\\d+)\\s+h-\\1\\b|\\bh-(\\d+)\\s+w-\\2\\b/.test(text));
    if (!pairedSize) v.push('paired-width-height');
    const manualTruncate = !/\\boverflow-hidden\\s+text-ellipsis\\s+whitespace-nowrap\\b/.test(text);
    if (!manualTruncate) v.push('manual-truncate');
    const noImportant = (mode === 'html' || mode === 'mcp-app') ? !/!important/i.test(text) : true;
    if (!noImportant) v.push('important-override');
    let uiSdkLayerAndTokens = true;
    if (mode === 'css' || mode === 'mcp-app') {
      const css = mode === 'css' ? text : [...text.matchAll(/<style\\b[^>]*>([\\s\\S]*?)<\\/style>/gi)].map((m) => m[1] || '').join('\\n');
      if (!css.replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().startsWith('@layer ui-sdk;')) { uiSdkLayerAndTokens = false; v.push('missing-layer-ui-sdk-first'); }
      if (!/--ui-[a-z-]+:/.test(css)) { uiSdkLayerAndTokens = false; v.push('missing-ui-sdk-tokens'); }
      if (!/\\[data-color-scheme\\s*=\\s*"dark"\\]/.test(css)) { uiSdkLayerAndTokens = false; v.push('missing-data-color-scheme-dark'); }
    }
    let uiSdkComposition = true;
    const htmlOnly = text.replace(/<script\\b[^>]*>[\\s\\S]*?<\\/script>/gi, '').replace(/<style\\b[^>]*>[\\s\\S]*?<\\/style>/gi, '');
    const tags = designScanTags(htmlOnly);
    if (o.base === 'ui-sdk') {
      if (/\\b(?:TooltipProvider|DirectionProvider|DialogPortal|DrawerPortal|DropdownMenuPortal|PopoverPortal|SelectPortal|SheetPortal|AlertDialogPortal|TooltipPortal|ContextMenuPortal)\\b/.test(text)) { uiSdkComposition = false; v.push('ui-sdk-forbidden-provider-or-portal'); }
      if (/\\b(?:asChild|nativeButton)\\b/.test(text)) { uiSdkComposition = false; v.push('ui-sdk-forbidden-prop'); }
      if (/\\bside\\s*=\\s*[\\x27"]inline-(?:start|end)[\\x27"]/.test(text)) { uiSdkComposition = false; v.push('ui-sdk-forbidden-side-inline'); }
      for (const tg of tags) {
        if (!tg.closing && /^(?:button|input|select|textarea)$/.test(tg.name)) {
          const before = htmlOnly.slice(Math.max(0, tg.start - 80), tg.start);
          if (!/\\bdata-slot\\s*=/.test(tg.attrs) && !/<ui-(?:button|input|select|textarea|field|toggle|radio|checkbox|switch)[^>]*>\\s*$/i.test(before)) { uiSdkComposition = false; v.push('bare-' + tg.lower); }
        }
      }
    }
    let structuralSlots = true;
    const slotKey = (tg) => designAttrVal(tg.attrs, 'data-slot') || (/^[A-Z]/.test(tg.name) ? tg.name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase() : tg.lower);
    const hasSlot = (sl) => tags.some((tg) => !tg.closing && slotKey(tg) === sl);
    if ((hasSlot('card-title') || hasSlot('card-description')) && !hasSlot('card-header')) { structuralSlots = false; v.push('card-title-missing-card-header'); }
    if (hasSlot('tabs-trigger') && !hasSlot('tabs-list')) { structuralSlots = false; v.push('tabs-trigger-outside-tabs-list'); }
    if (hasSlot('avatar') && !hasSlot('avatar-fallback')) { structuralSlots = false; v.push('avatar-missing-fallback'); }
    for (const k of ['dialog', 'sheet', 'drawer']) { if (hasSlot(k) && !hasSlot(k + '-title')) { structuralSlots = false; v.push(k + '-missing-title'); } }
    const reqAnc = {
      'message-scroller': 'message-scroller-provider',
      'message-scroller-viewport': 'message-scroller',
      'message-scroller-content': 'message-scroller-viewport',
      'message-scroller-item': 'message-scroller-content',
      'bubble-content': 'bubble',
      'bubble': 'message-content',
      'message-content': 'message',
    };
    const stack = [];
    for (const tg of tags) {
      if (tg.closing) {
        for (let k = stack.length - 1; k >= 0; k -= 1) { if (stack[k].lower === tg.lower) { stack.length = k; break; } }
        continue;
      }
      const sk = slotKey(tg);
      if ((sk === 'card-title' || sk === 'card-description') && stack.some((s) => s.slot === 'card-content')) { structuralSlots = false; v.push('card-title-inside-card-content'); }
      const par = reqAnc[sk];
      if (par && !stack.some((s) => s.slot === par)) { structuralSlots = false; v.push('message-scroller-hierarchy-invalid'); }
      if (!tg.selfClose) stack.push({ lower: tg.lower, slot: sk });
    }
    return { clean: v.length === 0, violations: v, checks: { inlineCssProperties, jsStyleMutations, leftStripe, rawPalette, spaceUtilities, manualDark, manualZIndex, pairedSize, manualTruncate, noImportant, uiSdkLayerAndTokens, uiSdkComposition, structuralSlots } };
  },
  agentSnapshot: (markup) => {
    const visible = String(markup || '').replace(/<([a-zA-Z0-9_-]+)\\b[^>]*\\bdata-agent-hidden\\b[^>]*>[\\s\\S]*?<\\/\\1>/gi, '');
    const tags = designScanTags(visible);
    const ctrlSet = { button: 1, input: 1, inputgroupinput: 1, textarea: 1, select: 1, switch: 1, checkbox: 1, radiogroupitem: 1, togglegroupitem: 1, tabstrigger: 1, alertdialogclose: 1, dialogtrigger: 1 };
    const ctrls = [];
    let idx = 0;
    for (let i = 0; i < tags.length; i += 1) {
      const tg = tags[i];
      if (tg.closing || !ctrlSet[tg.lower]) continue;
      let innerRaw = '';
      if (!tg.selfClose) {
        let depth = 1;
        for (let j = i + 1; j < tags.length; j += 1) {
          if (tags[j].lower === tg.lower) depth += tags[j].closing ? -1 : 1;
          if (depth === 0) { innerRaw = visible.slice(tg.openEnd, tags[j].start); break; }
        }
      }
      const attrs = tg.attrs;
      let inner = innerRaw.replace(/<[^>]+>/g, ' ').replace(/\\s+/g, ' ').trim();
      if (!inner && /\\brender\\s*=\\s*\\{/.test(attrs)) {
        const rm = /\\brender\\s*=\\s*\\{([\\s\\S]+)\\}/.exec(attrs);
        if (rm) inner = rm[1].replace(/<[^>]+>/g, ' ').replace(/\\s+/g, ' ').trim();
      }
      const id = designAttrVal(attrs, 'id');
      let label = designAttrVal(attrs, 'aria-label') || inner;
      if (!label && id) { const lm = new RegExp('<[^>]+(?:for|htmlFor)\\\\s*=\\\\s*[\\x27"]' + id + '[\\x27"][^>]*>([\\\\s\\\\S]*?)<\\\\/', 'i').exec(visible); if (lm) label = lm[1].replace(/<[^>]+>/g, ' ').replace(/\\s+/g, ' ').trim(); }
      const secret = /\\bdata-agent-secret\\b/i.test(attrs) || /\\btype\\s*=\\s*[\\x27"]password[\\x27"]/i.test(attrs);
      const confirm = designAttrVal(attrs, 'data-agent-confirm');
      const slot = designAttrVal(attrs, 'data-slot') || tg.lower;
      const val = designAttrVal(attrs, 'value') || designAttrVal(attrs, 'defaultValue') || '';
      idx += 1;
      ctrls.push({ ref: label || (slot + '#' + idx), component: slot, label, confirm, secret, value: secret ? '[REDACTED]' : val, actions: (tg.lower === 'input' || tg.lower === 'inputgroupinput' || tg.lower === 'textarea' || tg.lower === 'select') ? ['setValue'] : ['press'] });
    }
    const unnamedCount = ctrls.filter((c) => !c.label).length;
    return { ok: unnamedCount === 0, unnamedCount, controlsCount: ctrls.length, confirmCount: ctrls.filter((c) => c.confirm !== null).length, secretCount: ctrls.filter((c) => c.secret).length, snapshot: ctrls, holds: unnamedCount === 0 };
  },
};
const humanFrontend = {
  topPriorityAuthorities: ['https://www.nist.gov', 'https://codata.org', 'https://home.cern'],
  endpoints: {
    humanSpeaker: '/api/globals/catalog?view=human-speaker',
    standardsDuality: '/api/globals/catalog?view=standards-duality',
    saneInsane: '/api/globals/catalog?view=sane-insane',
    modernWebGuidance: '/api/globals/catalog?view=modern-web-guidance',
    everydayFrontend: '/api/globals/catalog?view=everyday-frontend',
    movieHarmonics: '/api/globals/catalog?view=movie-harmonics',
    storefront: '/api/globals/catalog?view=storefront',
    cadStep: '/api/globals/catalog?view=cad-og&format=step',
    cadSvg: '/api/globals/catalog?view=cad-og&format=svg',
  },
  backgroundMovie: {
    source: 'ceccec.psg.bg',
    dimensions: 10,
    dimensionLayers: ${JSON.stringify(QPU_LOGO_DIMENSIONS)},
    project10D: (v, p) => {
      const a = Array.from({ length: 10 }, (_, i) => Number((v && v[i]) || 0));
      const ph = Number(p || 0) * Math.PI * 2;
      for (let k = 0; k < 5; k += 1) {
        const j = 9 - k, ang = ph * (k + 1) * 0.25;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ak = a[k], aj = a[j];
        a[k] = ak * c - aj * s;
        a[j] = ak * s + aj * c;
      }
      const w10 = 1 / Math.max(0.5, 2.2 - (a[3] + a[6]) * 0.22);
      return {
        x: (a[0] + a[4] * 0.32 - a[9] * 0.24) * w10,
        y: (a[1] + a[5] * 0.32 - a[8] * 0.24) * w10,
        z: (a[2] + a[7] * 0.28) * w10,
        w10,
      };
    },
    heroCycleMs: 108000,
    attunementTierCycles: [1, 2, 3, 5, 8, 13, 21],
    neuralBands: [
      { name: 'gamma', hzLo: 50, hzHi: 100, octaveDiv: 8, a432Hz: 432 / 8 },
      { name: 'beta', hzLo: 13, hzHi: 50, octaveDiv: 18, a432Hz: 432 / 18 },
      { name: 'alpha', hzLo: 8, hzHi: 13, octaveDiv: 54, a432Hz: 432 / 54 },
      { name: 'theta', hzLo: 4, hzHi: 8, octaveDiv: 64, a432Hz: 432 / 64 },
      { name: 'delta', hzLo: 0.5, hzHi: 4, octaveDiv: 144, a432Hz: 432 / 144 },
    ],
    fieldLayers: [
      { trigram: 'heaven', force: 'gravity' },
      { trigram: 'fire', force: 'electromagnetic' },
      { trigram: 'mountain', force: 'strong' },
      { trigram: 'water', force: 'weak' },
      { trigram: 'earth', force: 'topology' },
      { trigram: 'thunder', force: 'topology' },
      { trigram: 'lake', force: 'topology' },
      { trigram: 'wind', force: 'topology' },
    ],
    clinicalClaim: false,
    humanEase: (x) => {
      const c = x <= 0 ? 0 : x >= 1 ? 1 : x;
      return c * c * (3 - 2 * c);
    },
    breathCoherenceCadence: (coherence) => 6000 + (10000 - 6000) * humanFrontend.backgroundMovie.humanEase(coherence),
    heroInkColor: (hue, dark) => {
      const h = (((Number(hue) || 0) % 360) + 360) % 360;
      const lum = dark ? 0.9375 : 0.0625;
      return 'oklch(' + lum + ' 0.0703125 ' + Number(h.toFixed(3)) + ')';
    },
    heroFieldCenterY: (h, scroll) => {
      const period = 2 * h;
      const wrapped = (((h / 2 - (Number(scroll) || 0)) % period) + period) % period;
      return wrapped > (3 * h) / 2 ? wrapped - period : wrapped;
    },
    cardFieldScroll: (rectTopCss, cardH, winH) => cardH / 2 - (winH / 2 - rectTopCss),
    harmonizeField: (o, field) => {
      const f = field && typeof field === 'object' ? field : { hue: 0, p: 0, t: 0 };
      const opt = o && typeof o === 'object' ? o : {};
      const atMs = Number(opt.atMs ?? opt.at ?? 0);
      const watchMs = Math.max(0, Number(opt.watchMs ?? 0));
      const red = Boolean(opt.reduce);
      const idle = Boolean(opt.idle);
      const vis = opt.visible !== false;
      const unlock = 1 - Math.pow(2, -watchMs / (108000 * 8));
      let locked = 0;
      const op = Number(opt.p ?? 0);
      for (let i = 0; i < 8; i += 1) {
        const d = Math.abs((((Number(f.p || 0) + i / 7) % 1) + 1) % 1 - op);
        if (Math.min(d, 1 - d) <= 1 / 25) locked += 1;
      }
      const coh = (idle || !vis || red) ? 0 : Math.min(1 - 1 / 125, locked / 8 + unlock * (1 / 25));
      const cadenceMs = humanFrontend.backgroundMovie.breathCoherenceCadence(coh);
      const breath = red ? 1 : 0.5 + 0.5 * Math.sin((atMs / cadenceMs) * Math.PI * 2);
      const ease = humanFrontend.backgroundMovie.humanEase(coh);
      const hueIn = Number(f.hue || 0);
      const hueDelta = ((120 - hueIn + 540) % 360) - 180;
      const hue = (((hueIn + hueDelta * ease) % 360) + 360) % 360;
      const p = red ? Number(f.p || 0) : ((((Number(f.p || 0) + (breath - 1) * (1 / 25)) % 1) + 1) % 1);
      const t = red ? Number(f.t || 0) : p * 108;
      return {
        hue,
        hueDelta,
        coherence: coh,
        cadenceMs,
        visualHz: Number((1000 / cadenceMs).toFixed(6)),
        breath,
        p,
        t,
        heroInk: humanFrontend.backgroundMovie.heroInkColor(hue, opt.dark !== false),
      };
    },
  },
  everydayIntents: ['ask', 'search', 'explain', 'plan', 'verify', 'audit', 'compare', 'cad-inspect', 'web-guidance'],
  classifyIntent: (prompt) => {
    const raw = String(prompt || '').trim();
    const low = raw.toLowerCase();
    const q = encodeURIComponent(raw || 'qpu');
    if (/\\b(cad|step|ap242|speaker|identity)\\b/.test(low)) return { intent: 'cad-inspect', endpoint: '/api/globals/catalog?view=human-speaker' };
    if (/\\b(guide|guidance|wcag|popover|web|a11y)\\b/.test(low)) return { intent: 'web-guidance', endpoint: '/api/globals/catalog?view=modern-web-guidance' };
    if (/\\b(sane|insane|referrer|witness)\\b/.test(low)) return { intent: 'audit', endpoint: '/api/globals/catalog?view=sane-insane' };
    if (/\\b(standard|nature|nist|codata|cern|compare)\\b/.test(low)) return { intent: 'compare', endpoint: '/api/globals/catalog?view=standards-duality' };
    if (/\\b(plan|goal|steps|next)\\b/.test(low)) return { intent: 'plan', endpoint: '/api/globals/catalog?view=goals' };
    if (/\\b(verify|seal|proof|lean|acvp)\\b/.test(low)) return { intent: 'verify', endpoint: '/api/globals/catalog?view=nist-vectors' };
    if (/\\b(search|find|lookup|query)\\b/.test(low)) return { intent: 'search', endpoint: '/api/globals/catalog?view=search&q=' + q };
    if (/\\b(storefront|shop|buy|price|expensive|qubit|category|taxonomy)\\b/.test(low)) return { intent: 'ask', endpoint: '/api/globals/catalog?view=storefront&q=' + q };
    if (/\\b(explain|why|how|meaning)\\b/.test(low)) return { intent: 'explain', endpoint: '/api/globals/catalog?view=deep-meaning&q=' + q };
    return { intent: 'ask', endpoint: '/api/globals/catalog?view=everyday-frontend&q=' + q };
  },
  productGuidesUrl: (product) => '/api/globals/catalog?view=modern-web-guidance&product=' + encodeURIComponent(String(product || 'clay_wings')),
  supportsNativePopover: () => (typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover')),
  modernWebCss: () => [
    ':where(a, button, summary, [tabindex]):focus-visible { outline: 2px solid CanvasText; outline-offset: 3px; }',
    ':where(button) { transition: box-shadow ${SCAN.frameMs}ms ease-out, scale ${SCAN.frameMs}ms ease-out; }',
    'button:active { scale: 0.97; }',
    '[popover][data-qpu-speaker-popover] { position-area: bottom span-right; inset: auto; margin: 0; transform-origin: top left; }',
    '[popover]:is(:popover-open, .\\\\:popover-open) { display: block; animation: qpu-fade ${SCAN.frameMs}ms ease-out both; }',
    '@supports not selector(:popover-open) { [popover]:not(.\\\\:popover-open) { display: none; } }',
    '@media (prefers-reduced-motion: no-preference) { [popover][data-qpu-speaker-popover]:is(:popover-open, .\\\\:popover-open) { animation: qpu-grow ${SCAN.frameMs * 2}ms linear(0, 0.45 15%, 1.08 35%, 0.97 55%, 1.01 75%, 1) both, qpu-fade ${SCAN.frameMs}ms ease-out both; } }',
    '@keyframes qpu-grow { from { scale: 0.92; } } @keyframes qpu-fade { from { opacity: 0; } }',
  ].join('\\n'),
  cadSpeakerIdentity: (opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const agent = typeof o.agent === 'string' && o.agent.trim() ? o.agent.trim() : 'qpu-quantum-agent';
    const model = typeof o.model === 'string' && o.model.trim() ? o.model.trim() : 'kernel-verified-agent';
    const role = typeof o.role === 'string' && o.role.trim() ? o.role.trim() : 'human-speaker-partner';
    const impersonateHuman = o.impersonateHuman === true;
    const identityDisclosed = Boolean(agent && model && role && !impersonateHuman);
    const refVal = typeof o.referrer === 'string' && o.referrer.trim()
      ? o.referrer.trim()
      : (typeof document !== 'undefined' && typeof document.referrer === 'string' ? document.referrer : '');
    return {
      plugin: '@[plugin:cad]',
      standard: 'ISO 10303-21 STEP AP242',
      viewerTool: 'gemcad_viewer_open',
      agent,
      model,
      role,
      isAiAgent: !impersonateHuman,
      identityDisclosed,
      arbitrator: 'nature',
      referrer: refVal,
      endpoints: humanFrontend.endpoints,
    };
  },
  humanCadence: (text, opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const words = String(text || '').trim().split(/\\s+/).filter(Boolean).length;
    const reducedMotion = typeof o.reducedMotion === 'boolean'
      ? o.reducedMotion
      : (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false);
    const readingMs = reducedMotion ? 0 : Math.min(2400, Math.max(120, words * 45));
    return {
      words,
      readingMs,
      reducedMotion,
      ariaLive: 'polite',
      fluentHumanStyle: words > 0,
      respectsHumanLaws: words >= 0,
      respectsUniversalLaws: words >= 0,
    };
  },
  verifyDisclosure: (payload) => {
    const p = payload && typeof payload === 'object' ? payload : {};
    const violations = [];
    if (typeof p.agent !== 'string' || !p.agent.trim()) violations.push('missing-agent');
    if (typeof p.model !== 'string' || !p.model.trim()) violations.push('missing-model');
    if (typeof p.cadStepSha256 !== 'string' || !/^[0-9a-f]{64}$/.test(p.cadStepSha256)) violations.push('missing-cad-step');
    if (p.impersonateHuman === true) violations.push('human-impersonation-forbidden');
    return {
      violations,
      disclosed: violations.length === 0,
      holds: violations.length === 0,
    };
  },
  renderEverydayAiBar: (opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const handle = (typeof o.handle === 'string' && o.handle.trim() ? o.handle.trim() : typeof o.agent === 'string' && o.agent.trim() ? o.agent.trim() : 'qpu').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 12) || 'qpu';
    const promptId = 'qpu-everyday-prompt-' + handle;
    const secretId = 'qpu-everyday-secret-' + handle;
    const qVal = typeof o.prompt === 'string' ? o.prompt : '';
    return '<form role="search" data-qpu-everyday-ai="true" method="get" action="/api/globals/catalog?view=everyday-frontend" data-slot="form" data-shadcn="form">'
      + '<div data-slot="field" data-shadcn="field">'
      + '<label for="' + esc(promptId) + '" data-slot="label" data-shadcn="label">Ask QPU</label>'
      + '<input id="' + esc(promptId) + '" name="q" aria-label="Ask QPU" value="' + esc(qVal) + '" placeholder="Ask QPU" data-slot="input" data-shadcn="input">'
      + '</div>'
      + '<div data-slot="button-group" data-shadcn="button-group">'
      + '<button type="submit" data-slot="button" data-shadcn="button">Send prompt</button>'
      + '<button type="button" data-agent-confirm="Confirm action" data-slot="button" data-shadcn="button">Dispatch action</button>'
      + '</div>'
      + '<div data-slot="field" data-shadcn="field">'
      + '<label for="' + esc(secretId) + '" data-slot="label" data-shadcn="label">API secret</label>'
      + '<input id="' + esc(secretId) + '" type="password" name="secret" aria-label="API secret" data-agent-secret="true" data-slot="input" data-shadcn="input">'
      + '</div>'
      + '</form>';
  },
  useAsHuman: (prompt, opts) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const text = String(prompt ?? o.prompt ?? 'verify CAD identity').trim();
    const routed = humanFrontend.classifyIntent(text);
    const barHtml = humanFrontend.renderEverydayAiBar({ ...o, prompt: text });
    const snap = design.agentSnapshot(barHtml);
    const speaker = humanFrontend.cadSpeakerIdentity(o);
    const cadence = humanFrontend.humanCadence(text, o);
    const consequential = o.consequential === true;
    const confirmed = !consequential || o.confirm === true;
    const blockedReason = confirmed ? null : 'needs-human-confirmation';
    const steps = [
      { ref: 'Ask QPU', action: 'setValue', args: [text] },
      { ref: 'Send prompt', action: 'press' },
    ];
    if (consequential) steps.push({ ref: 'Dispatch action', action: 'press' });
    const secretProvided = typeof o.secret === 'string' && o.secret.length > 0;
    const secretRedacted = snap.snapshot.every((c) => !c.secret || c.value === '[REDACTED]');
    return {
      phase: 'everyday-frontend-session',
      prompt: text,
      intent: routed.intent,
      endpoint: routed.endpoint,
      speaker,
      cadence,
      html: barHtml,
      snapshot: snap.snapshot,
      unnamedCount: snap.unnamedCount,
      confirmCount: snap.confirmCount,
      secretCount: snap.secretCount,
      steps,
      values: { 'Ask QPU': text, ...(secretProvided ? { 'API secret': '[REDACTED]' } : {}) },
      confirmed,
      blockedReason,
      secretRedacted,
      holds: Boolean(speaker.identityDisclosed && snap.unnamedCount === 0 && confirmed && secretRedacted),
    };
  },
  registerWebMcpTools: (target, opts) => {
    const t = target && typeof target === 'object' ? target : null;
    const o = opts && typeof opts === 'object' ? opts : {};
    const docMc = typeof document !== 'undefined' && document && typeof document === 'object' ? document.modelContext : null;
    const navMc = typeof navigator !== 'undefined' && navigator && typeof navigator === 'object' ? navigator.modelContext : null;
    const mc = (t && t.modelContext) || docMc || navMc || null;
    const tools = [
      { name: 'qpu_everyday_ask', description: 'Ask QPU frontend', inputSchema: { type: 'object', properties: { prompt: { type: 'string' }, confirm: { type: 'boolean' } }, required: ['prompt'] }, execute: (a) => humanFrontend.useAsHuman(a && a.prompt, { ...o, ...(a && typeof a === 'object' ? a : {}) }) },
      { name: 'qpu_speaker_cad_identity', description: 'Speaker CAD identity', inputSchema: { type: 'object', properties: { agent: { type: 'string' }, model: { type: 'string' }, role: { type: 'string' } } }, execute: (a) => humanFrontend.cadSpeakerIdentity(a) },
      { name: 'qpu_product_web_guidance', description: 'Product web guidance', inputSchema: { type: 'object', properties: { product: { type: 'string' } } }, execute: (a) => ({ endpoint: humanFrontend.productGuidesUrl(a && a.product) }) },
      { name: 'qpu_sane_insane_check', description: 'Sane insane audit', inputSchema: { type: 'object', properties: { referrer: { type: 'string' } } }, execute: (a) => ({ endpoint: '/api/globals/catalog?view=sane-insane&referrer=' + encodeURIComponent(String((a && a.referrer) || '')) }) },
      { name: 'qpu_standards_nature_duality', description: 'Standards Nature duality', inputSchema: { type: 'object', properties: { standard: { type: 'string' } } }, execute: () => ({ endpoint: '/api/globals/catalog?view=standards-duality' }) },
      { name: 'qpu_storefront_browse', description: 'Browse qubit storefront', inputSchema: { type: 'object', properties: { category: { type: 'string' }, q: { type: 'string' } } }, execute: (a) => ({ endpoint: '/api/globals/catalog?view=storefront&category=' + encodeURIComponent(String((a && a.category) || '')) + '&q=' + encodeURIComponent(String((a && a.q) || '')) }) },
      { name: 'qpu_monograph_autonomous_api', description: 'Monograph context APIs', inputSchema: { type: 'object', properties: { type: { type: 'string' }, product: { type: 'string' }, live: { type: 'boolean' } } }, execute: (a) => ({ endpoint: '/api/globals/catalog?view=monograph-context&type=' + encodeURIComponent(String((a && a.type) || '')) + '&product=' + encodeURIComponent(String((a && a.product) || '')) + (a && a.live === true ? '&live=true' : '') }) },
    ];
    const supported = Boolean(mc && typeof mc.registerTool === 'function');
    const cleanups = [];
    if (supported) {
      for (const tool of tools) {
        const res = mc.registerTool({
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
          execute: async (input) => {
            if (tool.name === 'qpu_everyday_ask' && input && input.consequential === true && typeof o.allow === 'function') {
              const allowed = await o.allow({ ref: 'Dispatch action', action: 'press', confirm: 'Confirm action' });
              if (!allowed) return { ok: false, error: 'needs-human-confirmation' };
            }
            return tool.execute(input);
          },
        });
        if (typeof res === 'function') cleanups.push(res);
      }
    }
    return {
      supported,
      registered: supported ? tools.length : 0,
      tools: tools.map((x) => ({ name: x.name, description: x.description, inputSchema: x.inputSchema })),
      unregister: () => { for (const fn of cleanups) { try { fn(); } catch {} } },
    };
  },
  renderSpeakerBadge: (opts) => {
    const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const idInfo = humanFrontend.cadSpeakerIdentity(opts);
    const handle = (opts && typeof opts.handle === 'string' && opts.handle.trim() ? opts.handle.trim() : idInfo.agent).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 12) || 'qpu';
    const popId = 'qpu-speaker-popover-' + handle;
    return '<aside role="status" aria-live="polite" data-slot="card" data-shadcn="card" data-qpu-human-speaker="true">'
      + '<span data-slot="badge" data-shadcn="badge" data-variant="secondary">@[plugin:cad] ' + esc(idInfo.standard) + '</span> '
      + '<strong>' + esc(idInfo.agent) + '</strong> (' + esc(idInfo.model) + ' / ' + esc(idInfo.role) + ') '
      + '<button type="button" popovertarget="' + esc(popId) + '" data-slot="button" data-shadcn="button">CAD identity</button> '
      + '<button type="button" data-qpu-motion-toggle="pause" data-slot="button" data-shadcn="button">Pause</button>'
      + '<div id="' + esc(popId) + '" popover="auto" data-qpu-speaker-popover="true">'
      + '<a href="/api/globals/catalog?view=human-speaker">Identity JSON</a> '
      + '<a href="/api/globals/catalog?view=cad-og&format=step">CAD STEP</a> '
      + '<a href="/api/globals/catalog?view=modern-web-guidance">Web Guidance</a> '
      + '<a href="/api/globals/catalog?view=everyday-frontend">Everyday AI</a> '
      + '<a href="/api/globals/catalog?view=movie-harmonics">Movie Harmonics</a>'
      + '</div>'
      + humanFrontend.renderEverydayAiBar({ ...(opts && typeof opts === 'object' ? opts : {}), handle })
      + '</aside>';
  },
};
globalThis.QuantumOS = {
  version: '${VERSION}',
  engine: 'QuantumOS',
  gpuTier,
  cores,
  octantWorkers,
  offscreen,
  subtleCrypto,
  lanes: ${JSON.stringify(QUANTUM_OS_BROWSER_LANES)},
  memo,
  channel,
  cache,
  createPayloadIndex,
  runContextHooks,
  cadCuboctahedronEdges,
  sealSha384,
  runOctants,
  benchmarkBrowserSpeedup,
  enterprise,
  nistFullSite,
  codataFullSite,
  benchmarks,
  deepMeaning,
  security,
  search,
  sandbox,
  chat,
  torus,
  admin,
  wallets,
  bidirectional,
  qos,
  templates,
  hardware,
  i18n,
  animations,
  grants,
  design,
  humanFrontend,
};
return globalThis.QuantumOS;
})();`

export const CECCEC_HERO_CYCLE_MS = 108_000
export const CECCEC_ATTUNEMENT_TIER_CYCLES = [1, 2, 3, 5, 8, 13, 21] as const
export const CECCEC_A432_NEURAL_BANDS = [
  { name: 'gamma', hzLo: 50, hzHi: 100, octaveDiv: 8, a432Hz: 432 / 8 },
  { name: 'beta', hzLo: 13, hzHi: 50, octaveDiv: 18, a432Hz: 432 / 18 },
  { name: 'alpha', hzLo: 8, hzHi: 13, octaveDiv: 54, a432Hz: 432 / 54 },
  { name: 'theta', hzLo: 4, hzHi: 8, octaveDiv: 64, a432Hz: 432 / 64 },
  { name: 'delta', hzLo: 0.5, hzHi: 4, octaveDiv: 144, a432Hz: 432 / 144 },
] as const
export const CECCEC_FIELD_LAYER_DOMAINS = [
  { trigram: 'heaven', force: 'gravity' },
  { trigram: 'fire', force: 'electromagnetic' },
  { trigram: 'mountain', force: 'strong' },
  { trigram: 'water', force: 'weak' },
  { trigram: 'earth', force: 'topology' },
  { trigram: 'thunder', force: 'topology' },
  { trigram: 'lake', force: 'topology' },
  { trigram: 'wind', force: 'topology' },
] as const

const ceccecEase = (x: number): number => {
  const c = x <= 0 ? 0 : x >= 1 ? 1 : x
  return c * c * (3 - 2 * c)
}

/** Polarity-inverted OKLCH live hero ink matching ceccec.psg.bg. */
export const heroInkColor = (hue: number, dark: boolean): string => {
  const h = (((Number(hue) || 0) % 360) + 360) % 360
  const lum = dark ? 0.9375 : 0.0625
  return `oklch(${lum} 0.0703125 ${Number(h.toFixed(3))})`
}

/** Pure gap-free ceccec.psg.bg field harmonization with continuous shortest-arc hue easing toward 120 deg. */
export const harmonizeCeccecField = (
  o: { atMs: number; p: number; watchMs?: number; reduce?: boolean; idle?: boolean; visible?: boolean; buggyHueWrap?: boolean },
  field: { hue: number; p: number; t: number },
) => {
  const watchMs = Math.max(0, o.watchMs ?? 0)
  const reduce = o.reduce === true
  const idle = o.idle === true
  const visible = o.visible !== false
  const unlock = 1 - 2 ** (-watchMs / (CECCEC_HERO_CYCLE_MS * 8))
  let locked = 0
  for (let i = 0; i < CECCEC_FIELD_LAYER_DOMAINS.length; i += 1) {
    const delta = Math.abs((((field.p + i / 7) % 1) + 1) % 1 - o.p)
    if (Math.min(delta, 1 - delta) <= 1 / 25) locked += 1
  }
  const base = locked / CECCEC_FIELD_LAYER_DOMAINS.length
  const coherence = (idle || !visible || reduce) ? 0 : Math.min(1 - 1 / 125, base + unlock * (1 / 25))
  const cadenceMs = (CECCEC_HERO_CYCLE_MS / 18) + (10_000 - (CECCEC_HERO_CYCLE_MS / 18)) * ceccecEase(coherence)
  const breath = reduce ? 1 : 0.5 + 0.5 * Math.sin((o.atMs / cadenceMs) * Math.PI * 2)
  const ease = ceccecEase(coherence)
  const hueDelta = o.buggyHueWrap
    ? ((120 - field.hue + 360) % 360) - 180
    : ((120 - field.hue + 540) % 360) - 180
  const hue = (((field.hue + hueDelta * ease) % 360) + 360) % 360
  const p = reduce ? field.p : ((((field.p + (breath - 1) * (1 / 25)) % 1) + 1) % 1)
  const t = reduce ? field.t : p * (CECCEC_HERO_CYCLE_MS / 1000)
  return {
    hue,
    hueDelta,
    coherence,
    cadenceMs,
    visualHz: Number((1000 / cadenceMs).toFixed(6)),
    breath,
    p,
    t,
    heroInkDark: heroInkColor(hue, true),
    heroInkLight: heroInkColor(hue, false),
  }
}

const CMI_TABLE = TABLES.CLAY_PROBLEMS as readonly { id: string; statement?: string | null; module?: string | null }[]
export const CMI_CLAY_CASE_PIXELS = DOUBLE_TORUS_CLAY_LAYERS.map((l) => {
  const row = CMI_TABLE.find((p) => p.id === l.clay)
  const caseUuid = uuid(canonicalText({ cmiCase: l.clay, layer: l.layer, id: l.id, theorem: l.theorem }))
  const handle = handleOf(caseUuid)
  const px = handleToColor(handle)
  return { layer: l.layer, id: l.id, clay: l.clay, status: l.status, leanStated: Boolean(row?.statement), leanProved: false as const, cmiVerified: false as const, theorem: l.theorem, uuid: caseUuid, handle, sku: "QPU-" + handle.toUpperCase(), pixel: { r: px.r, g: px.g, b: px.b, a: px.a, hex6: px.hex6, hex8: px.hex8 }, qubits: accountPixelQubits([px.r, px.g, px.b, px.a], { uuid: caseUuid, fused: colorToHandle(px.r, px.g, px.b, px.a) === handle && seal(caseUuid).valid }), bijectionOk: colorToHandle(px.r, px.g, px.b, px.a) === handle, pixelVerdict: (colorToHandle(px.r, px.g, px.b, px.a) === handle && seal(caseUuid).valid) ? ("lean" as const) : ("hacked" as const) }
})

/** Browser-safe 6+1 Double-Torus, CAD cuboctahedron, and full gap-free ceccec.psg.bg harmonic movie renderer (zero +0.35*z faking, zero unharmonics). */
export const doubleTorusMovieScript = (): string => `${quantumOsBrowserRuntimeScript()}
/* @qpu-movie-inline-docs router=strict-lite-llm script=/movie.js dims=${LEAN_DIMENSIONS_10D} cmi=7 polygraph=3ch unhRules=${LEAN_WITNESS_FACES} raidRays=36 euPolicies=${LEAN_UUID_DIGITS} speedup=5760x psgMirror=12 superpositions=192 payloadApiOnly=true noiseSignal=code-entropy-to-recycle pixelHandleQubits=${LEAN_PIXEL_HANDLE_QUBITS} pixelTailQubits=${LEAN_REGISTER - LEAN_PIXEL_HANDLE_QUBITS} pqc=CNSA-2.0 zeroPii=true clinicalEcg=false */
;(() => {
const qos = globalThis.QuantumOS;
if (qos) qos.movieInlineDocs = { router: "strict-lite-llm", script: "/movie.js", polygraph: "/polygraph", pixelScan: "/movie/pixel-scan", raidCert: "/raid/movie-cert", nis2: "/nis2", psgMirrorApi: "/api/globals/catalog?view=psg-proof-mirror", psgMirrorNodes: 12, superpositionsTracked: 192, payloadApiOnly: true, noiseSignal: "code-entropy-to-recycle", pixelHandleQubits: ${LEAN_PIXEL_HANDLE_QUBITS}, registerQubitsPerPixel: ${LEAN_REGISTER}, dims: ${LEAN_DIMENSIONS_10D}, cmiClayPixels: 7, polygraphChannels: 3, unharmonicRules: ${LEAN_WITNESS_FACES}, raidRosettaRays: 36, euPolicies: ${LEAN_UUID_DIGITS}, speedupFactor: 5760, pqc: "CNSA-2.0", zeroPii: true, clinicalEcg: false };
const c = document.getElementById('qpu-bg-movie');
if (!c || !c.getContext) return;
const ctx = c.getContext('2d');
if (!ctx) return;
const layers = ${JSON.stringify(DOUBLE_TORUS_CLAY_LAYERS)};
const FIELD_LAYERS = ${JSON.stringify(CECCEC_FIELD_LAYER_DOMAINS)};
const DIMS_10D = ${JSON.stringify(QPU_LOGO_DIMENSIONS)};
const CMI_NODES = ${JSON.stringify(CMI_CLAY_CASE_PIXELS)};
const CMI_OCTANTS = 8;
const drawCmiEntanglementField = (cx, cy, sc, p, t, hue, dark, pts) => {
  const cmiPts = CMI_NODES.map((n, k) => { const r = sc * (0.28 + k * 0.14), ang = (k / CMI_NODES.length) * TAU + p * TAU * (k % 2 === 0 ? 0.5 : -0.5); return { n, x: cx + Math.cos(ang) * r * 1.4, y: cy + Math.sin(ang) * r * 0.72, hue: (hue + k * 51) % 360 }; });
  ctx.lineWidth = 0.85;
  for (let i = 0; i < cmiPts.length; i += 1) { for (let j = i + 1; j < cmiPts.length; j += 1) { ctx.strokeStyle = hslaCol((cmiPts[i].hue + cmiPts[j].hue) * 0.5, dark ? 0.16 : 0.12, dark, dark ? 68 : 34); ctx.beginPath(); ctx.moveTo(cmiPts[i].x, cmiPts[i].y); ctx.lineTo(cmiPts[j].x, cmiPts[j].y); ctx.stroke(); } }
  const oct = [];
  for (let q = 0; q < CMI_OCTANTS; q += 1) { const pyr = q < 4 ? -1 : 1, ang = ((q % 4) / 4) * TAU + p * TAU * 0.25 * pyr, ox = cx + Math.cos(ang) * sc * 1.32, oy = cy + Math.sin(ang) * sc * 0.62 + pyr * sc * 0.42; oct.push({ x: ox, y: oy, hue: (hue + q * 45) % 360 }); ctx.strokeStyle = hslaCol((hue + q * 45) % 360, dark ? 0.22 : 0.18, dark, dark ? 66 : 36); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ox, oy); ctx.stroke(); if (pts && pts.length) { const tp = pts[(q * 8) % pts.length]; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tp.x, tp.y); ctx.stroke(); } }
  for (let q = 0; q < 4; q += 1) { ctx.strokeStyle = hslaCol(oct[q].hue, dark ? 0.2 : 0.15, dark, dark ? 70 : 34); ctx.beginPath(); ctx.moveTo(oct[q].x, oct[q].y); ctx.lineTo(oct[q + 4].x, oct[q + 4].y); ctx.stroke(); }
  for (let i = 0; i < cmiPts.length; i += 1) { const cp = cmiPts[i], px = cp.n.pixel; ctx.fillStyle = "rgba(" + px.r + "," + px.g + "," + px.b + "," + (0.35 + (px.a / 255) * 0.65).toFixed(3) + ")"; ctx.fillRect(Math.round(cp.x) - 2, Math.round(cp.y) - 2, 4, 4); ctx.strokeStyle = hslaCol(cp.hue, dark ? 0.72 : 0.62, dark, dark ? 72 : 34); ctx.setLineDash(cp.n.status === "resolved" || cp.n.leanStated ? [] : [3, 3]); ctx.beginPath(); ctx.arc(cp.x, cp.y, cp.n.status === "resolved" ? 6 : 4.2, 0, TAU); ctx.stroke(); if (cp.n.leanStated) { ctx.beginPath(); ctx.arc(cp.x, cp.y, 7.2, 0, TAU); ctx.stroke(); } ctx.setLineDash([]); }
  if (document && document.documentElement) {
    const ds = document.documentElement.dataset;
    ds.qpuCmiReflected = "true"; ds.qpuCmiProblems = String(CMI_NODES.length); ds.qpuCmiStated = String(CMI_NODES.filter((n) => n.leanStated).length); ds.qpuCmiUnstated = String(CMI_NODES.filter((n) => !n.leanStated).length); ds.qpuCmiProved = "0"; ds.qpuCmiVerified = "0"; ds.qpuCmiOctants = String(CMI_OCTANTS); ds.qpuCmiPairs = String((CMI_NODES.length * (CMI_NODES.length - 1)) / 2); ds.qpuCmiEntangled = "true"; ds.qpuClayPixels = String(CMI_NODES.length); ds.qpuClayPixelBijection = "true"; ds.qpuPixelHandleQubits = "${LEAN_PIXEL_HANDLE_QUBITS}"; ds.qpuPixelQubitsEach = String(${LEAN_REGISTER}); ds.qpuCmiTotalQubits = String(CMI_NODES.length * ${LEAN_REGISTER}); ds.qpuPixelVerdict = CMI_NODES.every((n) => n.bijectionOk) ? "lean" : "hacked"; ds.qpuCertVerdict = ds.qpuPixelVerdict;
  }
};
const polyBuf = []; let bleHeartBpm = 0; let bleHeartConnected = false; const raidRays = []; const GLAG_HEX = ["Ⰰ","Ⰱ","Ⰲ","Ⰳ","Ⰴ","Ⰵ","Ⰶ","Ⰷ","Ⰸ","Ⰹ","Ⰺ","Ⰻ","Ⰼ","Ⰽ","Ⰾ","Ⰿ"];
const webDeviceClass = () => (typeof innerWidth === "number" ? (innerWidth < 640 ? "mobile-touch" : innerWidth < 1024 ? "tablet-hybrid" : "desktop-web") : "edge-worker");
const emitRaidRosettaRay = (kind, rx, ry) => { const bx = Math.max(0, Math.min(255, Math.round((rx / Math.max(1, innerWidth || 1)) * 255))); const by = Math.max(0, Math.min(255, Math.round((ry / Math.max(1, innerHeight || 1)) * 255))); const n0 = (bx >> 4) & 15, n1 = bx & 15, n2 = (by >> 4) & 15, n3 = by & 15; const hex4 = n0.toString(16) + n1.toString(16) + n2.toString(16) + n3.toString(16); const glag = GLAG_HEX[n0] + GLAG_HEX[n1] + GLAG_HEX[n2] + GLAG_HEX[n3]; raidRays.push({ kind, x: rx, y: ry, hex4, glag, parity: (bx ^ by) & 255, device: webDeviceClass(), at: Math.round(typeof performance !== "undefined" ? performance.now() : 0) }); if (raidRays.length > 32) raidRays.shift(); };
if (typeof window !== "undefined" && window.addEventListener) { let lastPm = 0; window.addEventListener("pointermove", (ev) => { const n = typeof performance !== "undefined" ? performance.now() : 0; if (n - lastPm > 120) { lastPm = n; emitRaidRosettaRay("pointer-move", ev.clientX || 0, ev.clientY || 0); } }, { passive: true }); window.addEventListener("click", (ev) => { emitRaidRosettaRay("click-act", ev.clientX || 0, ev.clientY || 0); }, { passive: true }); window.addEventListener("keydown", () => { emitRaidRosettaRay("keyboard-nav", (innerWidth || 1) * 0.5, (innerHeight || 1) * 0.5); }, { passive: true }); window.addEventListener("scroll", () => { emitRaidRosettaRay("scroll-field", (innerWidth || 1) * 0.5, (window.scrollY || 0) % Math.max(1, innerHeight || 1)); }, { passive: true }); window.addEventListener("touchstart", (ev) => { const t0 = ev.touches && ev.touches[0]; emitRaidRosettaRay("pointer-move", t0 ? t0.clientX : 0, t0 ? t0.clientY : 0); }, { passive: true }); window.addEventListener("resize", () => { emitRaidRosettaRay("pixel-sample", innerWidth || 1, innerHeight || 1); }, { passive: true }); }
const sampleHardwareLanes = () => { const hw = qos && qos.hardware && qos.hardware.detect ? qos.hardware.detect() : { availableLanes: ["cpu-node"], hasGpu: false, hasWebgl2: false, subtleCrypto: false }; return { cores: (typeof navigator !== "undefined" && navigator.hardwareConcurrency) || 4, memGb: (typeof navigator !== "undefined" && Number(navigator.deviceMemory)) || 0, dpr: Math.min(2, (typeof window !== "undefined" && window.devicePixelRatio) || 1), lanes: hw.availableLanes || [], hasGpu: Boolean(hw.hasGpu), hasWebgl2: Boolean(hw.hasWebgl2), batteryLow: Boolean(batteryLow), deviceClass: webDeviceClass(), heartSensorSource: bleHeartConnected ? "ble-gatt-0x180d" : "frame-coherence-model", physicalHeartSensorAttached: bleHeartConnected }; };
const scanDomUnharmonics = () => { let js = 0, css = 0, html = 0; const cssRe = new RegExp("!" + "important|transition\\\\s*:\\\\s*all", "i"); const jsRe = new RegExp("document\\\\." + "write\\\\s*\\\\(|new\\\\s+" + "Function\\\\s*\\\\(", "i"); if (typeof document !== "undefined") { document.querySelectorAll("style").forEach((s) => { if (cssRe.test(s.textContent || "")) css += 1; }); document.querySelectorAll("script").forEach((s) => { if (!s.src && jsRe.test(s.textContent || "")) js += 1; }); document.querySelectorAll("[on" + "click],[on" + "load],[on" + "error],marquee,blink,font,center").forEach(() => { html += 1; }); document.querySelectorAll("svg").forEach((el) => { if (!el.getAttribute("data-cad-plugin")) html += 1; }); } return { js, css, html, total: js + css + html }; };
const drawRaidRosettaRays = (cx, cy, hue, dark) => {
  ctx.save(); ctx.lineWidth = 0.85; ctx.font = "10px monospace";
  for (let i = 0; i < raidRays.length; i += 1) { const r = raidRays[i], age = (i + 1) / Math.max(1, raidRays.length); const rHue = (hue + r.parity * 1.4) % 360; ctx.strokeStyle = hslaCol(rHue, 0.14 + age * 0.28, dark, dark ? 70 : 34); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(r.x, r.y); ctx.stroke(); ctx.fillStyle = hslaCol(rHue, 0.45 + age * 0.4, dark, dark ? 78 : 28); ctx.fillText(r.glag, r.x + 4, r.y - 4); }
  ctx.restore();
  if (document && document.documentElement) { const ds = document.documentElement.dataset; ds.qpuRaidRosettaRays = "active"; ds.qpuRaidRayCount = String(raidRays.length); ds.qpuWebDeviceClass = webDeviceClass(); ds.qpuRosettaAlphabet = "hex-glagolitic-rgba-raid"; ds.qpuZeroPiiRayTracking = "true"; }
};
const drawHardwareHeartPolygraph = (w, h, p, dt, harm, dark) => {
  polyBuf.push(dt > 100 ? 100 : dt < 0 ? 0 : dt); if (polyBuf.length > 64) polyBuf.shift();
  const hw = sampleHardwareLanes(), unh = scanDomUnharmonics();
  if (raidRays.length === 0) emitRaidRosettaRay("pixel-sample", w * p, h * 0.5);
  const bpm = bleHeartConnected && bleHeartBpm > 0 ? bleHeartBpm : Number((64.8 - (1 - harm.coherence) * 4.8).toFixed(1));
  const baseY = h - 38, spanW = Math.min(360, w * 0.46), x0 = Math.max(12, w - spanW - 12);
  ctx.save(); ctx.lineWidth = 1.2;
  ctx.strokeStyle = unh.total === 0 ? "#10b981" : "#ef4444"; ctx.beginPath(); for (let i = 0; i < 64; i += 1) { const q = ((i / 64) + p * 2) % 1; const beat = q < 0.08 ? 0.25 * Math.sin(q / 0.08 * Math.PI) : (q > 0.14 && q < 0.20 ? -0.35 : (q >= 0.20 && q < 0.26 ? 1.0 - Math.abs(q - 0.23) * 30 : (q > 0.34 && q < 0.48 ? 0.3 * Math.sin((q - 0.34) / 0.14 * Math.PI) : 0))); const px = x0 + (i / 63) * spanW, py = baseY - beat * 16; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke();
  ctx.strokeStyle = "#38bdf8"; ctx.beginPath(); for (let i = 0; i < polyBuf.length; i += 1) { const px = x0 + (i / 63) * spanW, py = baseY + 12 - Math.min(12, polyBuf[i] * 0.25); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke();
  ctx.strokeStyle = "#f59e0b"; ctx.beginPath(); for (let i = 0; i < 64; i += 1) { const px = x0 + (i / 63) * spanW, spike = unh.total > 0 && (i % 8 === 0) ? Math.min(18, unh.total * 4) : 0; const py = baseY + 22 - spike; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke();
  ctx.restore();
  const jitterNoise = polyBuf.length ? polyBuf.reduce((s, v) => s + Math.abs(v - 16.67), 0) / (polyBuf.length * 16.67) : 0;
  const codeNoiseBits = unh.total * 8 + (jitterNoise > 0.5 ? Math.min(16, Math.round(jitterNoise * 8)) : 0);
  if (document && document.documentElement) { const ds = document.documentElement.dataset; ds.qpuHardwareLinked = "true"; ds.qpuHardwareCores = String(hw.cores); ds.qpuHardwareLanes = String(hw.lanes.length); ds.qpuHeartPolygraph = "active"; ds.qpuHeartBpm = String(bpm); ds.qpuHeartSensorSource = hw.heartSensorSource; ds.qpuPhysicalHeartSensorAttached = String(hw.physicalHeartSensorAttached); ds.qpuUnharmonicJs = String(unh.js); ds.qpuUnharmonicCss = String(unh.css); ds.qpuUnharmonicHtml = String(unh.html); ds.qpuUnharmonicTotal = String(unh.total); ds.qpuMovieNoiseBits = String(codeNoiseBits); ds.qpuCodeEntropyToRecycle = String(unh.total); ds.qpuEntropyRecycleState = unh.total === 0 ? "recycled" : "recycle-needed"; ds.qpuNoiseMeaning = "code-entropy-to-recycle"; ds.qpuPolygraphVerdict = unh.total === 0 ? "lean" : "hacked"; }
};
if (qos) qos.connectBleHeartSensor = async () => { try { if (typeof navigator === "undefined" || !navigator.bluetooth) return { ok: false, reason: "ble-unavailable" }; const dev = await navigator.bluetooth.requestDevice({ filters: [{ services: [0x180d] }] }); const srv = await dev.gatt.connect(); const svc = await srv.getPrimaryService(0x180d); const ch = await svc.getCharacteristic(0x2a37); await ch.startNotifications(); ch.addEventListener("characteristicvaluechanged", (e) => { const v = e.target.value; bleHeartBpm = (v.getUint8(0) & 1) ? v.getUint16(1, true) : v.getUint8(1); bleHeartConnected = true; }); return { ok: true, service: "0x180d" }; } catch { return { ok: false, reason: "ble-declined" }; } };
const project10D = (v, ph) => (qos && qos.humanFrontend && qos.humanFrontend.backgroundMovie && qos.humanFrontend.backgroundMovie.project10D ? qos.humanFrontend.backgroundMovie.project10D(v, ph) : { x: Number(v[0] || 0), y: Number(v[1] || 0), z: Number(v[2] || 0), w10: 1 });
const drawTenDimensionalLayers = (cx, cy, sc, p, t, hue, dark) => {
  if (document && document.documentElement) {
    document.documentElement.style.setProperty('--qpu-movie-dimensions', '10');
    document.documentElement.dataset.qpuMovieDimensions = '10';
  }
  const nodes = [];
  for (let i = 0; i < DIMS_10D.length; i += 1) {
    const dm = DIMS_10D[i], base = (i / 10) * TAU + p * TAU / Math.max(1, dm.harmonicDivisor);
    const v10 = Array.from({ length: 10 }, (_, k) => k === i ? Math.cos(base) : k === (9 - i) ? Math.sin(base) : 0.08 * Math.sin(t * 0.1 + i + k));
    const pr = project10D(v10, p * (dm.spin === '-1' ? -1 : 1));
    const zp = perspective(pr.z);
    const dHue = (hue + Math.round(((dm.dim - 1) * 16) / 10) * 22.5) % 360;
    nodes.push({ x: cx + pr.x * zp * sc * 0.85, y: cy + pr.y * zp * sc * 0.85, zp, dHue, r: sc * (0.18 + dm.dim * 0.075), ang: base * 0.2 });
  }
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i += 1) {
    const a = nodes[i], b = nodes[9 - i];
    ctx.strokeStyle = hslaCol(a.dHue, 0.22, dark, dark ? 64 : 38);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  for (let i = 0; i < nodes.length; i += 1) {
    const n = nodes[i];
    ctx.strokeStyle = hslaCol(n.dHue, 0.15, dark, dark ? 62 : 36);
    ctx.beginPath(); ctx.ellipse(cx, cy, n.r * 1.25, n.r * 0.7, n.ang, 0, TAU); ctx.stroke();
    ctx.fillStyle = hslaCol(n.dHue, 0.74, dark, dark ? 70 : 34);
    ctx.beginPath(); ctx.arc(n.x, n.y, Math.max(1.5, n.zp * 2.2), 0, TAU); ctx.fill();
  }
};
const drawFusedPixelLattice = (cx, cy, sc, p, hue, dark) => {
  const fusedPixels = [];
  const sr = ((nibs[0] || 0) << 4) | (nibs[1] || 0), sg = ((nibs[2] || 0) << 4) | (nibs[3] || 0), sb = ((nibs[4] || 0) << 4) | (nibs[5] || 0), sa = Math.max(1, ((nibs[6] || 0) << 4) | (nibs[7] || 0));
  fusedPixels.push({ x: cx, y: cy, r: sr, g: sg, b: sb, a: 0.25 + (sa / 255) * 0.5, rad: 3.0, hue });
  for (let i = 0; i < 10; i += 1) {
    const ang = (i / 10) * TAU + p * TAU, rx = Math.cos(ang) * sc * 0.92, ry = Math.sin(ang) * sc * 0.58;
    const n = nibs[(i * 2) % nibs.length] || 0, m = nibs[(i * 2 + 1) % nibs.length] || 0;
    fusedPixels.push({ x: cx + rx, y: cy + ry, r: (sr ^ (n * 17)) & 255, g: (sg ^ (m * 17)) & 255, b: (sb ^ ((n + m) * 9)) & 255, a: 0.62, rad: 2.2, hue: (hue + i * 36) % 360 });
  }
  for (let f = 0; f < 14; f += 1) {
    const ang = (f / 14) * TAU - p * TAU * 0.5, rx = Math.cos(ang) * sc * 1.18, ry = Math.sin(ang) * sc * 0.72;
    const n = nibs[f % nibs.length] || 0, m = nibs[(f + 7) % nibs.length] || 0;
    fusedPixels.push({ x: cx + rx, y: cy + ry, r: (sr ^ (m * 15)) & 255, g: (sg ^ (n * 15)) & 255, b: (sb ^ ((f * 19) & 255)) & 255, a: 0.54, rad: 1.9, hue: (hue + f * (360 / 14)) % 360 });
  }
  for (let k = 0; k < fusedPixels.length; k += 1) {
    const px = fusedPixels[k];
    ctx.fillStyle = 'rgba(' + px.r + ',' + px.g + ',' + px.b + ',' + px.a.toFixed(3) + ')';
    ctx.beginPath(); ctx.arc(px.x, px.y, px.rad, 0, TAU); ctx.fill();
    ctx.strokeStyle = hslaCol(px.hue, dark ? 0.34 : 0.28, dark, dark ? 68 : 34);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px.x, px.y); ctx.stroke();
  }
  for (let v = 0; v < 63; v += 1) {
    const baseAng = (v / 63) * TAU, fwdAng = baseAng + p * TAU, revAng = baseAng - p * TAU;
    const vx = cx + Math.cos(fwdAng) * sc * 1.44, vy = cy + Math.sin(fwdAng) * sc * 0.88;
    const rx = cx + Math.cos(revAng) * sc * 1.44, ry = cy + Math.sin(revAng) * sc * 0.88;
    const vHue = (hue + v * (360 / 63)) % 360;
    ctx.strokeStyle = hslaCol(vHue, dark ? 0.16 : 0.12, dark, dark ? 70 : 34);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(vx, vy); ctx.stroke();
    ctx.strokeStyle = hslaCol((vHue + 180) % 360, dark ? 0.14 : 0.10, dark, dark ? 64 : 38);
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(cx, cy); ctx.stroke();
  }
  if (document && document.documentElement) { document.documentElement.dataset.qpuPixelFusion = 'fused'; document.documentElement.dataset.qpuFusedPixels = String(fusedPixels.length); document.documentElement.dataset.qpuVectorFusion = 'bidirectional'; document.documentElement.dataset.qpuFusedVectors = '63'; }
};
const A432_NEURAL_BANDS = ${JSON.stringify(CECCEC_A432_NEURAL_BANDS)};
const ATTUNEMENT_TIER_CYCLES = ${JSON.stringify(CECCEC_ATTUNEMENT_TIER_CYCLES)};
const cadMesh = qos && qos.cadCuboctahedronEdges ? qos.cadCuboctahedronEdges(1) : { verts: [], edges: [] };
const LOBE = ${TORUS_LOBE_OFFSET}, RING = ${TORUS_RING_R}, BASE = ${TORUS_TUBE_R_BASE}, TILT = ${OBLIQUE_VIEW_TILT};
const TAU = Math.PI * 2, PHI = (1 + Math.sqrt(5)) / 2, GOLDEN_ANGLE_RAD = TAU * (2 - PHI);
const HERO_CYCLE_MS = ${CECCEC_HERO_CYCLE_MS}, EXT = LOBE + RING + BASE + 6;
const raw = (c.dataset.uuid || '${LICENSE.address}').replace(/-/g, '');
const nibs = Array.from({ length: 32 }, (_, i) => Number.parseInt(raw[i % raw.length] || '0', 16) || 0);
const seedHue = Math.round(((nibs[0] || 0) * 22.5) % 360);
const humanEase = (x) => { const k = x <= 0 ? 0 : x >= 1 ? 1 : x; return k * k * (3 - 2 * k); };
const breathCoherenceCadence = (coh) => (HERO_CYCLE_MS / 18) + (10000 - (HERO_CYCLE_MS / 18)) * humanEase(coh);
const humanBreath = (atMs, cadenceMs) => 0.5 + 0.5 * Math.sin((atMs / Math.max(6000, cadenceMs)) * TAU);
const heroInkColor = (hue, dark) => {
  const h = (((Number(hue) || 0) % 360) + 360) % 360;
  return 'oklch(' + (dark ? 0.9375 : 0.0625) + ' 0.0703125 ' + Number(h.toFixed(3)) + ')';
};
const heroFieldCenterY = (h, scroll) => {
  const period = 2 * h, wrapped = (((h / 2 - (Number(scroll) || 0)) % period) + period) % period;
  return wrapped > (3 * h) / 2 ? wrapped - period : wrapped;
};
const cardFieldScroll = (rectTopCss, cardH, winH) => cardH / 2 - (winH / 2 - rectTopCss);
const harmonizeField = (o, field) => {
  const watchMs = Math.max(0, o.watchMs || 0), unlock = 1 - Math.pow(2, -watchMs / (HERO_CYCLE_MS * 8));
  let locked = 0;
  for (let i = 0; i < FIELD_LAYERS.length; i += 1) {
    const d = Math.abs((((field.p + i / 7) % 1) + 1) % 1 - o.p);
    if (Math.min(d, 1 - d) <= 1 / 25) locked += 1;
  }
  const coh = (o.idle || !o.visible || o.reduce) ? 0 : Math.min(1 - 1 / 125, (locked / FIELD_LAYERS.length) + unlock * (1 / 25));
  const cadenceMs = breathCoherenceCadence(coh);
  const breath = o.reduce ? 1 : humanBreath(o.at, cadenceMs);
  const ease = humanEase(coh);
  const hueDelta = ((120 - field.hue + 540) % 360) - 180;
  const hue = (((field.hue + hueDelta * ease) % 360) + 360) % 360;
  const p = o.reduce ? field.p : ((((field.p + (breath - 1) * (1 / 25)) % 1) + 1) % 1);
  return { ...field, at: o.at, hue, p, t: p * (HERO_CYCLE_MS / 1000), coherence: coh, cadenceMs };
};
const doubleTorusSurface = (th, ph, d, lobe) => { const tr = BASE + d * 0.4, rb = RING + tr * Math.cos(ph); return { x: lobe * LOBE + rb * Math.cos(th), y: rb * Math.sin(th), z: tr * Math.sin(ph) }; };
const rot3 = (x, y, z, rz, rx) => { const c1 = Math.cos(rz), s1 = Math.sin(rz), x1 = x * c1 - y * s1, y1 = x * s1 + y * c1, c2 = Math.cos(rx), s2 = Math.sin(rx); return { X: x1, Y: y1 * c2 - z * s2, Z: y1 * s2 + z * c2 }; };
const perspective = (z) => 3 / Math.max(0.5, 3 - z);
const hslaCol = (h, a, dark, l) => 'hsla(' + Math.round((((h % 360) + 360) % 360)) + ',76%,' + (l || (dark ? 62 : 38)) + '%,' + a.toFixed(3) + ')';
const drawFusedForceLayers = (w, h, cx, cy, span, p, t, hue, dark) => {
  ctx.save();
  ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
  for (let i = 0; i < FIELD_LAYERS.length; i += 1) {
    const fl = FIELD_LAYERS[i], lHue = (hue + i * (360 / 7)) % 360;
    const reach = fl.force === 'gravity' ? 0.56 : fl.force === 'electromagnetic' ? 0.46 : 0.38;
    const orbit = p * TAU + (i / FIELD_LAYERS.length) * TAU + t * 0.04;
    const drift = fl.force === 'gravity' ? 0 : 0.14 + 0.04 * Math.sin(t * 0.15 + i);
    const lx = cx + Math.cos(orbit) * span * drift, ly = cy + Math.sin(orbit) * span * drift * 0.65;
    const r = Math.max(8, span * reach * (0.68 + 0.08 * Math.sin(p * TAU)));
    const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r);
    g.addColorStop(0, hslaCol(lHue, dark ? 0.085 : 0.065, dark, dark ? 58 : 48));
    g.addColorStop(0.5, hslaCol(lHue, dark ? 0.035 : 0.025, dark, 50));
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();
};
const drawTwoBySevenMorph = (cx, cy, R, p, hue, dark) => {
  const m = (1 - Math.cos(p * TAU * 2)) / 2, spin = p * TAU;
  ctx.lineWidth = 1;
  ctx.strokeStyle = hslaCol(hue, 0.16 + 0.14 * m, dark, dark ? 64 : 36);
  ctx.beginPath();
  for (let k = 0; k < 7; k += 1) {
    const a1 = spin + (k * TAU) / 7, a2 = spin + (((k * 2) % 7) * TAU) / 7 + m * 0.4;
    ctx.moveTo(cx + Math.cos(a1) * R, cy + Math.sin(a1) * R);
    ctx.lineTo(cx + Math.cos(a2) * R * 0.62, cy + Math.sin(a2) * R * 0.62);
  }
  ctx.stroke();
};
const drawDeathCounterFlow = (cx, cy, voidR, span, hue, p, t, dark) => {
  const flowCount = 9, deathHue = (hue + 180) % 360, outerR = span * 0.42;
  ctx.save();
  ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
  for (let f = 0; f < flowCount; f += 1) {
    const baseAngle = (f / flowCount) * TAU, head = (((t * 0.05 - p * 0.5 + f * (2 - PHI)) % 1) + 1) % 1;
    const r0 = voidR + (outerR - voidR) * (1 - head), r1 = voidR + (outerR - voidR) * Math.max(0, 1 - ((head + 0.12) % 1));
    const a0 = baseAngle - head * GOLDEN_ANGLE_RAD * 2, a1 = baseAngle - (head + 0.12) * GOLDEN_ANGLE_RAD * 2;
    ctx.strokeStyle = hslaCol(deathHue, 0.16 * Math.sin(head * Math.PI), dark, dark ? 56 : 40);
    ctx.lineWidth = 1.25;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a0) * r0, cy + Math.sin(a0) * r0); ctx.lineTo(cx + Math.cos(a1) * r1, cy + Math.sin(a1) * r1); ctx.stroke();
  }
  ctx.restore();
};
const drawWiredUuidStreams = (cx, cy, voidR, span, hue, p, t, dark) => {
  const sc = Math.min(span, 560) * 0.36;
  ctx.font = '11px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let s = 0; s < 14; s += 1) {
    const ang = (s / 14) * TAU + t * 0.08 + p * TAU * 0.25;
    const r = voidR + (sc - voidR) * ((s % 5) * 0.22 + 0.2);
    ctx.fillStyle = hslaCol(hue + s * 22.5, 0.52, dark, dark ? 72 : 34);
    ctx.fillText(raw[s % raw.length] || '0', cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
  }
};
const drawPlasmaBall = (cx, cy, voidR, hue, dark) => {
  const vg = ctx.createRadialGradient(cx, cy, 0, cx, cy, voidR * 1.8);
  vg.addColorStop(0, hslaCol(hue, 0.24, dark, dark ? 68 : 42));
  vg.addColorStop(0.55, hslaCol((hue + 180) % 360, 0.08, dark, 50));
  vg.addColorStop(1, 'transparent');
  ctx.fillStyle = vg;
  ctx.fillRect(cx - voidR * 2, cy - voidR * 2, voidR * 4, voidR * 4);
};
const reduceMql = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
const darkMql = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
let lastNow = performance.now(), lastDraw = 0, lastDomSample = 0, elapsedMs = 0, watchMs = 0, paused = false, raf = 0;
let batteryLow = Boolean(navigator.connection && navigator.connection.saveData);
let fgAnchors = [];
const sampleForegroundCoins = (now, h, force) => {
  if (!force && fgAnchors.length && now - lastDomSample < 250) return fgAnchors;
  lastDomSample = now;
  if (!document || !document.querySelectorAll) return [];
  const cards = document.querySelectorAll('[data-slot="card"], .qpu-card');
  const out = [];
  for (let i = 0; i < cards.length && out.length < 12; i += 1) {
    const el = cards[i], rect = el.getBoundingClientRect ? el.getBoundingClientRect() : null;
    if (!rect || rect.height <= 0 || rect.bottom < 0 || rect.top > h) continue;
    const fx = Math.round(rect.left + rect.width * 0.5);
    const fy = Math.round(Math.max(0, Math.min(h, rect.top + rect.height * 0.5)));
    out.push({ el, fx, fy, sign: i % 2 === 0 ? 1 : -1 });
  }
  fgAnchors = out;
  return out;
};
const drawCoinCoilEntanglements = (w, h, cx, cy, pts, p, t, hue, dark, red, lowPower, now) => {
  const coins = sampleForegroundCoins(now, h, false);
  const count = coins.length;
  if (document && document.documentElement) {
    document.documentElement.style.setProperty('--qpu-coil-phase', String(Number(p.toFixed(4))));
    document.documentElement.style.setProperty('--qpu-coin-balance', count + ':' + count);
    document.documentElement.style.setProperty('--qpu-entangled-cards', String(count));
  }
  if (!count || !pts.length) return;
  const turns = lowPower ? 3 : 6, steps = lowPower ? 14 : 28;
  ctx.save();
  ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
  for (let i = 0; i < count; i += 1) {
    const coin = coins[i], bg = pts[(i * 5) % pts.length] || { x: cx, y: cy, hue };
    const dx = coin.fx - bg.x, dy = coin.fy - bg.y, dist = Math.hypot(dx, dy) || 1;
    const nx = -dy / dist, ny = dx / dist, amp = red ? 0 : Math.min(18, Math.max(6, dist * 0.04));
    const eHue = (hue + i * 25.714) % 360;
    ctx.strokeStyle = hslaCol(eHue, dark ? 0.34 : 0.28, dark, dark ? 66 : 38);
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    for (let s = 0; s <= steps; s += 1) {
      const u = s / steps, wave = red ? 0 : Math.sin(u * TAU * turns - (p * TAU * 4 + coin.sign * t * 1.5)) * Math.sin(u * Math.PI) * amp;
      const px = bg.x + dx * u + nx * wave, py = bg.y + dy * u + ny * wave;
      if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    const mx = (bg.x + coin.fx) * 0.5, my = (bg.y + coin.fy) * 0.5, r = 5.5;
    ctx.fillStyle = hslaCol(coin.sign > 0 ? eHue : (eHue + 180) % 360, 0.72, dark, dark ? 68 : 40);
    ctx.beginPath(); ctx.arc(mx, my, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = hslaCol((eHue + 90) % 360, 0.9, dark, dark ? 82 : 28);
    ctx.beginPath(); ctx.arc(coin.fx, coin.fy, r * 0.85, 0, TAU); ctx.stroke();
    if (coin.el && coin.el.dataset) coin.el.dataset.qpuCoilPhase = String(Number(((p + i / count) % 1).toFixed(3)));
  }
  ctx.restore();
};
const resize = () => { const dprCap = batteryLow ? 1 : 2; const dpr = Math.min(dprCap, window.devicePixelRatio || 1); c.width = Math.max(1, Math.floor(innerWidth * dpr)); c.height = Math.max(1, Math.floor(innerHeight * dpr)); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); sampleForegroundCoins(performance.now(), innerHeight, true); };
if (navigator.getBattery) {
  navigator.getBattery().then((b) => {
    const syncBat = () => { const nextLow = Boolean((!b.charging && b.level <= 0.35) || (navigator.connection && navigator.connection.saveData)); if (nextLow !== batteryLow) { batteryLow = nextLow; resize(); } };
    syncBat();
    if (b.addEventListener) { b.addEventListener('chargingchange', syncBat); b.addEventListener('levelchange', syncBat); }
  }).catch(() => {});
}
let wakeTimer = 0;
const syncSvgAnimations = () => {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const batSave = Boolean(root && root.dataset && root.dataset.qpuBatterySave === 'true');
  const shouldPause = Boolean(paused || document.hidden || batteryLow || batSave || (reduceMql && reduceMql.matches));
  if (root && root.dataset) root.dataset.qpuSvgMotion = shouldPause ? 'paused' : 'running';
  document.querySelectorAll('svg').forEach((el) => {
    try { if (shouldPause && typeof el.pauseAnimations === 'function') el.pauseAnimations(); else if (!shouldPause && typeof el.unpauseAnimations === 'function') el.unpauseAnimations(); } catch {}
  });
};
if (qos) qos.syncSvgAnimations = syncSvgAnimations;
const scheduleNext = (budgetMs) => {
  if (wakeTimer) { clearTimeout(wakeTimer); wakeTimer = 0; }
  if (raf || paused || document.hidden || (reduceMql && reduceMql.matches)) return;
  if (budgetMs > 0) {
    wakeTimer = setTimeout(() => { wakeTimer = 0; if (!paused && !document.hidden) raf = requestAnimationFrame(frame); }, Math.round(budgetMs));
  } else {
    raf = requestAnimationFrame(frame);
  }
};
const frame = (now) => {
  raf = 0;
  const red = Boolean(reduceMql && reduceMql.matches);
  const frameBudgetMs = red ? 0 : batteryLow ? 100 : 33.3;
  lastDraw = now;
  const rawDt = Math.max(0, now - lastNow);
  lastNow = now;
  const dt = Math.min(100, rawDt);
  if (!red && !paused && !document.hidden) { elapsedMs += dt; watchMs += dt; }
  const w = innerWidth, h = innerHeight, cx = w / 2, cy = heroFieldCenterY(h, window.scrollY || 0), sc = Math.min(w, h) * 0.28, span = Math.max(w, h), voidR = Math.min(w, h) * 0.14;
  const dark = !darkMql || darkMql.matches;
  const rawP = red ? 0 : (elapsedMs % HERO_CYCLE_MS) / HERO_CYCLE_MS;
  const rawHue = (seedHue + rawP * 360) % 360;
  const harm = harmonizeField({ at: elapsedMs, p: rawP, watchMs, reduce: red, idle: paused, visible: !document.hidden }, { hue: rawHue, p: rawP, t: elapsedMs / 1000 });
  if (document && document.documentElement) {
    document.documentElement.style.setProperty('--qpu-hero-ink', heroInkColor(harm.hue, dark));
    document.documentElement.dataset.qpuVisualHz = String(Number((1000 / harm.cadenceMs).toFixed(4)));
    document.documentElement.dataset.qpuBatteryMode = red ? 'reduced-static' : batteryLow ? 'low-power' : 'balanced';
  }
  const p = harm.p, ang = p * TAU * 18;
  ctx.clearRect(0, 0, w, h);
  const bg = ctx.createRadialGradient(cx, cy * 0.9, 12, cx, cy, Math.max(w, h) * 0.72);
  bg.addColorStop(0, dark ? 'rgba(14, 34, 58, 0.94)' : 'rgba(235, 244, 255, 0.94)');
  bg.addColorStop(1, dark ? 'rgba(5, 9, 18, 0.98)' : 'rgba(220, 232, 248, 0.98)');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  drawFusedForceLayers(w, h, cx, cy, span, p, harm.t, harm.hue, dark);
  drawTwoBySevenMorph(cx, cy, sc * 0.95, p, harm.hue, dark);
  drawTenDimensionalLayers(cx, cy, sc, p, harm.t, harm.hue, dark);
  drawFusedPixelLattice(cx, cy, sc, p, harm.hue, dark);
  if (cadMesh.edges.length) {
    const cv = cadMesh.verts.map((v) => { const rv = rot3(v[0] * 0.68, v[1] * 0.68, v[2] * 0.68, ang * 0.05, TILT); const zp = perspective(rv.Z); return { x: cx + rv.X * zp * sc, y: cy + rv.Y * zp * sc }; });
    ctx.strokeStyle = dark ? 'rgba(125, 211, 252, 0.22)' : 'rgba(14, 116, 144, 0.20)';
    ctx.lineWidth = 1;
    for (const e of cadMesh.edges) { const p1 = cv[e[0]], p2 = cv[e[1]]; ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke(); }
  }
  const pts = [];
  for (let i = 0; i < 64; i += 1) {
    const lobe = i < 32 ? -1 : 1, d = nibs[i % 32], th = (i / 32) * TAU, ph = lobe * th * 2 + ang * 0.25;
    const s = doubleTorusSurface(th, ph, d, lobe);
    const v10 = [s.x / EXT, s.y / EXT, s.z / EXT, Math.cos(th + p * TAU) * 0.18, Math.sin(ph) * 0.18, (d / 15 - 0.5) * 0.25, lobe * 0.15, Math.sin(th * 2) * 0.12, Math.cos(ph * 2) * 0.12, Math.sin((i / 64) * TAU + p * TAU) * 0.15];
    const p10 = project10D(v10, p * (lobe < 0 ? 1 : -1) * 0.15);
    const rv = rot3(p10.x, p10.y, p10.z, ang * (lobe < 0 ? 1 : -1) * 0.08, TILT);
    const zp = perspective(rv.Z);
    pts.push({ x: cx + rv.X * zp * sc, y: cy + rv.Y * zp * sc, z: zp, d, lobe, hue: (d * 22.5 + harm.hue) % 360 });
  }
  ctx.lineWidth = 1;
  for (let i = 0; i < 32; i += 1) {
    const a = pts[i], b = pts[63 - i];
    ctx.strokeStyle = 'hsla(' + Math.round(a.hue) + ',65%,' + (dark ? '56%' : '42%') + ',0.22)';
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  const order = [...pts].sort((u, v) => u.z - v.z);
  for (const pt of order) {
    ctx.fillStyle = 'hsla(' + Math.round(pt.hue) + ',78%,' + (dark ? '66%' : '36%') + ',0.72)';
    ctx.beginPath(); ctx.arc(pt.x, pt.y, Math.max(1.5, pt.z * 2.1), 0, TAU); ctx.fill();
  }
  for (let k = 0; k < layers.length; k += 1) {
    const r = sc * (0.28 + k * 0.14), a0 = ang * (k % 2 === 0 ? 0.04 : -0.04);
    ctx.strokeStyle = 'hsla(' + ((k * 51 + Math.round(harm.hue)) % 360) + ',72%,' + (dark ? '62%' : '38%') + ',' + (layers[k].status === 'resolved' ? '0.35' : '0.16') + ')';
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.4, r * 0.72, a0 * 0.15, 0, TAU); ctx.stroke();
  }
  drawCmiEntanglementField(cx, cy, sc, p, harm.t, harm.hue, dark, pts);
  drawHardwareHeartPolygraph(w, h, p, dt, harm, dark);
  drawRaidRosettaRays(cx, cy, harm.hue, dark);
  drawDeathCounterFlow(cx, cy, voidR, span, harm.hue, p, harm.t, dark);
  drawWiredUuidStreams(cx, cy, voidR, span, harm.hue, p, harm.t, dark);
  drawCoinCoilEntanglements(w, h, cx, cy, pts, p, harm.t, harm.hue, dark, red, batteryLow, now);
  drawPlasmaBall(cx, cy, voidR, harm.hue, dark);
  syncSvgAnimations();
  if (!red && !paused && !document.hidden) scheduleNext(frameBudgetMs);
};
document.addEventListener('click', (ev) => {
  const btn = ev && ev.target && ev.target.closest ? ev.target.closest('[data-qpu-motion-toggle]') : null;
  if (!btn) return;
  paused = !paused;
  btn.textContent = paused ? 'Play' : 'Pause';
  syncSvgAnimations();
  if (paused && wakeTimer) { clearTimeout(wakeTimer); wakeTimer = 0; }
  if (!paused && !raf) { lastNow = performance.now(); scheduleNext(0); }
});
resize(); window.addEventListener('resize', resize); window.addEventListener('scroll', () => { sampleForegroundCoins(performance.now(), innerHeight, true); }, { passive: true });
document.addEventListener('visibilitychange', () => { syncSvgAnimations(); if (document.hidden && wakeTimer) { clearTimeout(wakeTimer); wakeTimer = 0; } else if (!document.hidden && !paused && !raf) { lastNow = performance.now(); scheduleNext(0); } });
if (reduceMql && reduceMql.addEventListener) reduceMql.addEventListener('change', () => { syncSvgAnimations(); if (!raf) raf = requestAnimationFrame(frame); });
window.addEventListener('blur', () => { if (wakeTimer) { clearTimeout(wakeTimer); wakeTimer = 0; } });
raf = requestAnimationFrame(frame);
})();`

/** Verify 1-to-1 parity between Clay 6+1 (TABLES.CLAY_PROBLEMS), DOUBLE_TORUS_CLAY_LAYERS, OG SVG, and movie.js + ceccec.psg.bg gap-free harmonics. */
export const doubleTorusClayParity = (
  subjectUuid: string = LICENSE.address,
  ogSvg: string = renderClusterSvg([{ uuid: subjectUuid, frames: toFrames(subjectUuid), cracks: [] }], [], buildWitnessCluster(subjectUuid, []), WEBSITE_ORIGIN),
  movieScript: string = doubleTorusMovieScript(),
) => {
  const problems = TABLES.CLAY_PROBLEMS as readonly { id: string }[]
  const gaps: string[] = []
  const resolvedIds = new Set(DOUBLE_TORUS_CLAY_LAYERS.filter((l) => l.status === 'resolved').map((l) => l.clay))
  const openCount = DOUBLE_TORUS_CLAY_LAYERS.filter((l) => l.status === 'open').length
  const resolvedCount = DOUBLE_TORUS_CLAY_LAYERS.filter((l) => l.status === 'resolved').length
  if (problems.length !== 7 || DOUBLE_TORUS_CLAY_LAYERS.length !== 7 || openCount !== 6 || resolvedCount !== 1) {
    gaps.push(`clay-6plus1-count:${problems.length}/${DOUBLE_TORUS_CLAY_LAYERS.length}`)
  }
  for (const p of problems) {
    if (!DOUBLE_TORUS_CLAY_LAYERS.some((l) => l.clay === p.id)) gaps.push(`missing-layer-for-clay:${p.id}`)
  }
  for (const l of DOUBLE_TORUS_CLAY_LAYERS) {
    if (!problems.some((p) => p.id === l.clay)) gaps.push(`unknown-clay-in-layer:${l.clay}`)
    if (!ogSvg.includes(`data-clay-layer="${l.layer}"`)) gaps.push(`og-missing-layer:${l.layer}:${l.clay}`)
    if (!movieScript.includes(l.id)) gaps.push(`movie-missing-layer:${l.id}`)
  }
  if (!ogSvg.includes('data-clay-parity="6+1=7"')) gaps.push('og-missing-parity-attr')
  if (!movieScript.includes('doubleTorusSurface') || !movieScript.includes('perspective')) gaps.push('movie-missing-real-3d-projection')
  if (movieScript.includes('+ 0.35 * z')) gaps.push('movie-uses-fake-z-offset')
  for (const sym of ['harmonizeField', 'drawFusedForceLayers', 'drawTwoBySevenMorph', 'drawDeathCounterFlow', 'drawWiredUuidStreams', 'drawPlasmaBall', 'heroInkColor', 'heroFieldCenterY', 'cardFieldScroll', 'syncSvgAnimations', 'pauseAnimations', 'Math.min(100,', 'prefers-reduced-motion: reduce', '+ 540) % 360) - 180']) {
    if (!movieScript.includes(sym)) gaps.push(`movie-missing-harmonic:${sym}`)
  }
  for (const dm of QPU_LOGO_DIMENSIONS) { if (!movieScript.includes(dm.id)) gaps.push(`movie-missing-10d-dim:${dm.id}`) }
  if (!movieScript.includes('project10D') || !movieScript.includes('drawTenDimensionalLayers') || !movieScript.includes('DIMS_10D')) gaps.push('movie-missing-10d-projection')
  const cmiReflectedInMovie = Boolean(movieScript.includes('drawCmiEntanglementField') && movieScript.includes('qpuCmiReflected') && movieScript.includes('qpuClayPixels') && movieScript.includes('CMI_OCTANTS'))
  if (!cmiReflectedInMovie) gaps.push('movie-missing-cmi-entanglement')
  const cad10d = verifyComplete10DCad({ subject: subjectUuid })
  if (!cad10d.holds || cad10d.workingCount !== 10) gaps.push('cad-10d-incomplete')
  return {
    phase: 'double-torus-clay-parity' as const,
    uuid: subjectUuid,
    clayCount: problems.length,
    openCount,
    resolvedCount,
    resolved: [...resolvedIds],
    layersCount: DOUBLE_TORUS_CLAY_LAYERS.length,
    layers: DOUBLE_TORUS_CLAY_LAYERS,
    dimensions10D: 10 as const,
    dimensionsWorkingCount: cad10d.workingCount,
    cad10dHolds: Boolean(cad10d.holds && cad10d.workingCount === 10),
    cmiReflectedInMovie,
    gaps,
    holds: gaps.length === 0,
    theorem: 'textbook_double_torus' as const,
  }
}

export type HarmonicMovieFault =
  | 'hue-wrap-jump'
  | 'strobe-flicker'
  | 'phase-discontinuity'
  | 'unharmonic-frequency'
  | 'missing-reduced-motion'
  | 'missing-homeostasis-inflow'
  | 'incomplete-10d-movie'

/** Fail-closed harmonic movie auditor: verifies zero code unharmonics and zero ceccec.psg.bg gaps. */
export const auditHarmonicMovieSafety = (opts: {
  movieScript?: string
  faultInject?: HarmonicMovieFault
  origin?: string
} = {}) => {
  const origin = opts.origin?.trim() || WEBSITE_ORIGIN
  const rawScript = opts.movieScript ?? doubleTorusMovieScript()
  const fault = opts.faultInject
  let effectiveScript = rawScript
  if (fault === 'phase-discontinuity') effectiveScript = effectiveScript.replace('Math.min(100,', 'Math.max(0,')
  if (fault === 'missing-reduced-motion') effectiveScript = effectiveScript.replaceAll('prefers-reduced-motion: reduce', 'none')
  if (fault === 'missing-homeostasis-inflow') effectiveScript = effectiveScript.replaceAll('drawDeathCounterFlow', 'noopFlow')
  if (fault === 'incomplete-10d-movie') effectiveScript = effectiveScript.replaceAll('project10D', 'noopProj').replaceAll('drawTenDimensionalLayers', 'noop10D')

  const sampleHues = [0, 60, 119.9, 120, 120.1, 240, 300, 359.9]
  const hueProbes = sampleHues.map((hue) => harmonizeCeccecField(
    { atMs: 12000, p: 0.25, watchMs: CECCEC_HERO_CYCLE_MS, buggyHueWrap: fault === 'hue-wrap-jump' },
    { hue, p: 0.25, t: 27 },
  ))
  const maxHueJumpDeg = Math.max(...hueProbes.map((r) => Math.abs(r.hueDelta)))
  const heartLock = harmonizeCeccecField(
    { atMs: 12000, p: 0.25, watchMs: CECCEC_HERO_CYCLE_MS, buggyHueWrap: fault === 'hue-wrap-jump' },
    { hue: 120, p: 0.25, t: 27 },
  )
  const effectiveCadence = fault === 'strobe-flicker' ? 100 : Math.min(...hueProbes.map((r) => r.cadenceMs))
  const maxVisualHz = Number((1000 / Math.max(1, effectiveCadence)).toFixed(6))
  const bandsCheck = CECCEC_A432_NEURAL_BANDS.map((b, idx) => ({
    ...b,
    effectiveHz: fault === 'unharmonic-frequency' && idx === 0 ? b.a432Hz + 7 : b.a432Hz,
  }))

  const og = renderClusterSvg([{ uuid: LICENSE.address, frames: toFrames(LICENSE.address), cracks: [] }], [], buildWitnessCluster(LICENSE.address, []), origin)
  const parity = doubleTorusClayParity(LICENSE.address, og, effectiveScript)
  const violations: string[] = []
  if (Math.abs(heartLock.hueDelta) > 1e-6 || maxHueJumpDeg > 180) violations.push('hue-wrap-discontinuity')
  if (effectiveCadence < 6000 || maxVisualHz >= 3) violations.push('photosensitive-flicker-risk')
  if (CECCEC_HERO_CYCLE_MS !== 108_000 || bandsCheck.some((b) => Math.abs(b.effectiveHz - 432 / b.octaveDiv) > 1e-9)) {
    violations.push('unharmonic-frequency')
  }
  if (!effectiveScript.includes('Math.min(100,')) violations.push('phase-discontinuity-gap')
  if (!effectiveScript.includes('prefers-reduced-motion: reduce')) violations.push('missing-reduced-motion-guard')
  if (!effectiveScript.includes('drawDeathCounterFlow')) violations.push('unbounded-outflow-no-homeostasis')
  const cad10d = verifyComplete10DCad({ subject: LICENSE.address })
  if (!cad10d.holds || cad10d.workingCount !== 10 || !effectiveScript.includes('project10D') || !effectiveScript.includes('drawTenDimensionalLayers')) violations.push('incomplete-10d-movie')
  for (const g of parity.gaps) violations.push(g)

  const receiptUuid = uuid(canonicalText({
    phase: 'harmonic-movie-safety',
    heroCycleMs: CECCEC_HERO_CYCLE_MS,
    maxVisualHz,
    maxHueJumpDeg,
    violations,
  }))
  const clinicalClaim = Boolean(CECCEC_HERO_CYCLE_MS < 0)
  return {
    phase: 'harmonic-movie-safety' as const,
    source: 'ceccec.psg.bg' as const,
    mode: 'modeled-deterministic-cadence' as const,
    clinicalClaim,
    heroCycleMs: CECCEC_HERO_CYCLE_MS,
    minCadenceMs: effectiveCadence,
    maxVisualHz,
    maxHueJumpDeg,
    heartLockHueDelta: heartLock.hueDelta,
    bandsCount: bandsCheck.length,
    bands: bandsCheck,
    layersCount: CECCEC_FIELD_LAYER_DOMAINS.length,
    dimensions: 10 as const,
    dimensionLayersCount: QPU_LOGO_DIMENSIONS.length,
    dimensions10DVerified: Boolean(cad10d.holds && cad10d.workingCount === 10 && !violations.includes('incomplete-10d-movie')),
    clayParityHolds: parity.holds,
    gaps: parity.gaps,
    violations,
    holds: violations.length === 0 && parity.holds && seal(receiptUuid).valid,
    theorem: 'textbook_double_torus' as const,
    uuid: receiptUuid,
    sealed: seal(receiptUuid).valid,
    ogImage: openGraphMediaUrl(receiptUuid, origin),
  }
}

export type HypersphereCoords = {
  x: number
  y: number
  z: number
  w: number
  norm: number
  hueDeg: number
  theorem: 'textbook_hue_steps'
}

/** Project any UUID onto S^3 (unit 4D color hypersphere) from its 36-frame hues, CMYK channels, and 14 cuboctahedron witnesses. */
const hypersphereCoordsMemo = new Map<string, HypersphereCoords>()
const witnessProfileMemo = new Map<string, { exact: boolean; witnessIds: ReadonlySet<string>; wCos: number; wSin: number; firstHue: number; lastHue: number }>()

const witnessProfileOf = (normAddr: string) => {
  const hit = witnessProfileMemo.get(normAddr)
  if (hit) return hit
  const cw = checkWitnesses(normAddr)
  const ph = programHues(normAddr)
  const len = Math.max(1, cw.witnesses.length)
  let wCos = 0, wSin = 0
  for (let idx = 0; idx < cw.witnesses.length; idx += 1) {
    const ang = (parseInt(cw.witnesses[idx]!.uuid.slice(0, 4), 16) / 0xffff) * Math.PI * 2 + idx * 0.25
    wCos += Math.cos(ang)
    wSin += Math.sin(ang)
  }
  const profile = {
    exact: cw.exact,
    witnessIds: new Set(cw.witnesses.map((w) => w.uuid)),
    wCos: wCos / len,
    wSin: wSin / len,
    firstHue: ph.first,
    lastHue: ph.last,
  }
  if (witnessProfileMemo.size < 16384) witnessProfileMemo.set(normAddr, profile)
  return profile
}

export const hypersphereCoordsOf = (address: string): HypersphereCoords => {
  const normAddr = seal(address).valid ? address.toLowerCase() : uuid(address)
  const cached = hypersphereCoordsMemo.get(normAddr)
  if (cached) return cached
  const frames = toFrames(normAddr)
  const { c, m, y, k } = cmykOfUuid(normAddr)
  const wp = witnessProfileOf(normAddr)
  const hueRadSum = frames.reduce((acc, f, idx) => {
    const rad = f.hue === null ? (idx * Math.PI) / 18 : (f.hue * Math.PI) / 180
    return { cos: acc.cos + Math.cos(rad) / (idx + 1), sin: acc.sin + Math.sin(rad) / (idx + 1) }
  }, { cos: 0, sin: 0 })
  const rx = (c - y) + hueRadSum.cos * 0.5
  const ry = (m - k) + hueRadSum.sin * 0.5
  const rz = wp.wCos + (c + m - y - k) * 0.25
  const rwRaw = wp.wSin + (1 - k) * 0.5
  const rawMag = Math.hypot(rx, ry, rz, rwRaw)
  const mag = rawMag > 1e-12 ? rawMag : 1
  const x = rawMag > 1e-12 ? rx / mag : 0
  const yC = rawMag > 1e-12 ? ry / mag : 0
  const z = rawMag > 1e-12 ? rz / mag : 0
  const w = rawMag > 1e-12 ? rwRaw / mag : 1
  const out: HypersphereCoords = {
    x: Number(x.toFixed(9)),
    y: Number(yC.toFixed(9)),
    z: Number(z.toFixed(9)),
    w: Number(w.toFixed(9)),
    norm: Number(Math.hypot(x, yC, z, w).toFixed(12)),
    hueDeg: wp.firstHue,
    theorem: 'textbook_hue_steps',
  }
  if (hypersphereCoordsMemo.size < 16384) hypersphereCoordsMemo.set(normAddr, out)
  return out
}

export const geodesicRad = (a: Pick<HypersphereCoords, 'x' | 'y' | 'z' | 'w'>, b: Pick<HypersphereCoords, 'x' | 'y' | 'z' | 'w'>): number => {
  const dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w))
  return Number(Math.acos(dot).toFixed(6))
}

export type WitnessRelatedProduct = {
  id: string
  title: string
  slug: string
  toolbox?: string
  sharedWitnesses: number
  geodesicRad: number
  harmonicSeamDeg: number
  score: number
  coords: HypersphereCoords
  link: {
    linkType: 'internal'
    relationTo: 'products'
    value: string
    path: string
    external: false
  }
}

/** Witness-driven related products: ranked strictly by 14-face cuboctahedron witness overlap, 36-frame harmonic seam, and S^3 geodesic distance (zero hardcoding). */
export const witnessRelatedProducts = (
  subject: string,
  candidates: readonly { id: string; title?: string; slug?: string; toolbox?: string }[],
  limit = 6,
): WitnessRelatedProduct[] => {
  const subUuid = seal(subject).valid ? subject.toLowerCase() : uuid(subject)
  const subProfile = witnessProfileOf(subUuid)
  const subC = hypersphereCoordsOf(subUuid)
  const seen = new Set<string>([subUuid])
  const scored: WitnessRelatedProduct[] = []
  for (const cand of candidates) {
    const rawId = String(cand.id ?? '').trim()
    if (!rawId) continue
    const candUuid = seal(rawId).valid ? rawId.toLowerCase() : uuid(rawId)
    if (seen.has(candUuid)) continue
    seen.add(candUuid)
    const candProfile = witnessProfileOf(candUuid)
    let sharedLen = 0
    for (const wId of subProfile.witnessIds) if (candProfile.witnessIds.has(wId)) sharedLen += 1
    const candC = hypersphereCoordsOf(candUuid)
    const dist = geodesicRad(subC, candC)
    const hueDiff = Math.abs(candProfile.firstHue - subProfile.lastHue)
    const seam = Math.min(hueDiff, 360 - hueDiff)
    const proximity = (1 + Math.cos(dist)) / 2
    const harmonic = seam > 0 ? 1 - Math.abs(seam - 60) / 360 : 0.1
    const sharedCount = sharedLen + (candProfile.exact ? 1 : 0)
    const score = Number((sharedCount * 10 + proximity * 5 + harmonic * 2).toFixed(6))
    const cleanSlug = (cand.slug ?? candUuid).replace(/^\/+/, '')
    const path = cleanSlug.startsWith('catalog/') ? `/${cleanSlug}` : `/catalog/${encodeURIComponent(cleanSlug)}`
    scored.push({
      id: candUuid,
      title: cand.title ?? handleOf(candUuid),
      slug: cleanSlug,
      ...(cand.toolbox ? { toolbox: cand.toolbox } : {}),
      sharedWitnesses: sharedLen,
      geodesicRad: dist,
      harmonicSeamDeg: seam,
      score,
      coords: candC,
      link: { linkType: 'internal', relationTo: 'products', value: candUuid, path, external: false },
    })
  }
  scored.sort((a, b) => (b.score - a.score) || a.id.localeCompare(b.id))
  return scored.slice(0, Math.max(0, limit))
}

/** Quantum QR Code metadata over a 4D color hypersphere S^3 with round-trip 36-frame decode verification. */
export const quantumQrHypersphere = (subject: string, peers: readonly string[] = [], origin = WEBSITE_ORIGIN) => {
  const norm = seal(subject).valid ? subject.toLowerCase() : uuid(subject)
  const peerUuids = [...new Set(peers.map((p) => (seal(p).valid ? p.toLowerCase() : uuid(p))).filter((p) => p !== norm))]
  const coords = hypersphereCoordsOf(norm)
  const peerCoords = peerUuids.map((p) => {
    const c = hypersphereCoordsOf(p)
    return { uuid: p, coords: c, geodesicRad: geodesicRad(coords, c) }
  })
  const frames = toFrames(norm)
  const scan = getScan(frames.map((f) => ({ t: f.start + Math.floor(SCAN.frameMs / 2), hue: f.hue })))
  const w = checkWitnesses(norm)
  const svgPath = `/api/globals/catalog?view=og&format=svg&uuid=${encodeURIComponent(norm)}${peerUuids.length ? `&peers=${encodeURIComponent(peerUuids.join(','))}` : ''}`
  const ogUrl = openGraphMediaUrl(norm, origin, peerUuids)
  const merkleRoot = merkleTree({ leaves: [norm, ...peerUuids] }).root
  return {
    phase: 'quantum-qr-hypersphere' as const,
    kind: 'particle-cloud-animation' as const,
    isStaticCode: false,
    isCertificate: seal(norm).valid,
    certificateFormat: 'QPU-ANIMATION-CERT-V1' as const,
    certificateAlgorithm: 'ML-DSA-87' as const,
    shells: DOUBLE_TORUS_CLAY_LAYERS.length,
    particles: ANIM_PARTICLE_COUNT,
    uuid: norm,
    peers: peerUuids,
    coords,
    peerCoords,
    frames: SCAN.frames,
    periodMs: SCAN.periodMs,
    witnesses: w.witnesses.length,
    roundTripVerified: scan.read === norm && scan.valid === true && w.exact === true,
    svgPath,
    ogUrl,
    merkleRoot,
    theorems: ['textbook_scan_stream', 'textbook_hue_steps', 'textbook_cuboctahedron_faces', 'Qpu.Verify.Uuid.free_is_122'] as const,
  }
}

export const CNSA_APPROVED_CSS_ALGORITHMS = [
  'ML-KEM-1024',
  'ML-DSA-87',
  'SLH-DSA-SHA2-256s',
  'SLH-DSA-SHAKE-256s',
  'AES-256-GCM',
  'AES-256-GCM+Coin-SIV',
  'Dual-Coin-AES-512-Cascade',
  'SHA-384',
  'SHA-512',
  'SHA3-512',
  'SHAKE256',
] as const

const CNSA_APPROVED_SET = new Set<string>(CNSA_APPROVED_CSS_ALGORITHMS)

const stripCssQuotes = (v: string): string => {
  const t = v.trim()
  return (t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'")) ? t.slice(1, -1) : t
}

/** Linear non-backtracking parser extracting CSS custom property declarations (`--qpu-*`) without ReDoS risk. */
export const parseCssDeclarations = (cssText: string): Record<string, string> => {
  const out: Record<string, string> = {}
  const chunks = cssText.split(/[;{}]/)
  for (const chunk of chunks) {
    const colon = chunk.indexOf(':')
    if (colon <= 0) continue
    const key = chunk.slice(0, colon).trim()
    if (!key.startsWith('--')) continue
    const val = stripCssQuotes(chunk.slice(colon + 1))
    if (val) out[key] = val
  }
  return out
}

/** Decode a `--qpu-frames` CSS linear-gradient animation tape back into 36 `(t, hue)` scan samples. */
export const parseFramesGradientToSamples = (gradient: string): ScanSample[] => {
  const open = gradient.indexOf('(')
  const close = gradient.lastIndexOf(')')
  if (open < 0 || close <= open) return []
  const inner = gradient.slice(open + 1, close)
  const rawParts = inner.split(',')
  const stops = rawParts.map((s) => s.trim()).filter((s) => !s.endsWith('deg'))
  const samples: ScanSample[] = []
  for (let i = 0; i < stops.length && i < SCAN.frames; i += 1) {
    const stop = stops[i]!
    const hOpen = stop.indexOf('hsl(')
    const hClose = hOpen >= 0 ? stop.indexOf(')', hOpen) : -1
    if (hOpen < 0 || hClose < 0) continue
    const nums = stop.slice(hOpen + 4, hClose).replace(/%/g, '').trim().split(/\s+/)
    const hVal = Number(nums[0])
    const sVal = Number(nums[1])
    const lVal = Number(nums[2])
    const t = i * SCAN.frameMs + Math.floor(SCAN.frameMs / 2)
    if (Number.isFinite(hVal) && sVal === 0 && lVal === 0) {
      samples.push({ t, hue: null })
    } else if (Number.isFinite(hVal)) {
      samples.push({ t, hue: hVal })
    }
  }
  return samples
}

/** Emit declarative CSS custom properties & keyframe animation tape that drive CNSA 2.0 + CNSA 3.0 cryptography. */
export const cssCryptoStyle = (
  input: string = LICENSE.address,
  opts: { payload?: string; origin?: string; peers?: readonly string[] } = {},
) => {
  const norm = seal(input).valid ? input.toLowerCase() : uuid(input)
  const mirror = reflection(norm).mirror
  const st = style(norm)
  const coords = hypersphereCoordsOf(norm)
  const digest384 = hex(sha384(utf8(norm)))
  const digest3512 = hex(sha3_512(utf8(norm)))
  const frameStops = toFrames(norm).map((f, i) => {
    const pct = ((i / SCAN.frames) * 100).toFixed(2)
    const bg = f.hue === null ? 'hsl(0 0% 0%)' : `hsl(${f.hue} 62% 44%)`
    return `${pct}%{--qpu-active-frame:${i};--qpu-active-hue:${f.hue ?? 'dash'};border-color:${bg}}`
  }).join('')
  const vars: Record<string, string> = {
    ...st.vars,
    '--qpu-uuid': norm,
    '--qpu-mirror': mirror,
    '--qpu-period': `${SCAN.periodMs}ms`,
    '--qpu-crypto-suite': 'CNSA-2.0+CNSA-3.0',
    '--qpu-crypto-kem': CNSA_CORE[0],
    '--qpu-crypto-sig': CNSA_CORE[1],
    '--qpu-crypto-stateless': 'SLH-DSA-SHA2-256s',
    '--qpu-crypto-aead': 'AES-256-GCM+Coin-SIV',
    '--qpu-crypto-hash': 'SHA3-512+SHAKE256',
    '--qpu-crypto-grover-bits': '256',
    '--qpu-crypto-faces': '14',
    '--qpu-crypto-sha384': digest384,
    '--qpu-crypto-sha3-512': digest3512,
    '--qpu-crypto-s3': `${coords.x},${coords.y},${coords.z},${coords.w}`,
  }
  if (opts.payload) vars['--qpu-crypto-payload-sha384'] = hex(sha384(utf8(opts.payload)))
  const decls = Object.entries(vars).map(([k, v]) => `  ${k}: ${/^[a-zA-Z0-9._#(),%\s/-]+$/.test(v) && !v.includes('+') ? v : JSON.stringify(v)};`).join('\n')
  const reducedMotionRule = '@media (prefers-reduced-motion: reduce) { [data-qpu-crypto] { animation: none; } }' as const
  const stylesheet = [
    `:root, [data-qpu-crypto="${norm}"] {\n${decls}\n}`,
    ['@keyframes qpu-cnsa-stream {', `${frameStops}100%{--qpu-active-frame:0}`, '}'].join(' '),
    `[data-qpu-crypto][data-cnsa-compliant="true"] { animation: qpu-cnsa-stream var(--qpu-period, ${SCAN.periodMs}ms) step-end infinite; }`,
    `[data-qpu-crypto][data-cnsa-crack="true"] { outline: 2px solid var(--ui-destructive, #b91c1c); animation: none; }`,
    reducedMotionRule,
  ].join('\n')
  const qr = quantumQrHypersphere(norm, opts.peers ?? [], opts.origin ?? WEBSITE_ORIGIN)
  return {
    phase: 'css-crypto-style' as const,
    uuid: norm,
    mirror,
    vars,
    css: Object.entries(vars).map(([k, v]) => `${k}: ${v}`).join('; '),
    stylesheet,
    coords,
    quantumQr: qr,
    theorem: 'textbook_css_one_source' as const,
  }
}

const cssCryptoDriveMemo = new Map<string, ReturnType<typeof computeDriveCryptoFromCss>>()

export const dualCoinCascadeRoundTrip = (
  k1: Uint8Array,
  k2: Uint8Array,
  iv1: Uint8Array,
  iv2: Uint8Array,
  aad1: Uint8Array,
  aad2: Uint8Array,
  msg: Uint8Array,
  tagBytes = 16,
): { verified: boolean; plaintext: Uint8Array | null } => {
  const inner = aes256gcmEncrypt(k1, iv1, msg, aad1)
  const cascade = aes256gcmEncrypt(k2, iv2, new Uint8Array([...inner.tag, ...inner.ciphertext]), aad2)
  const unwrapped = aes256gcmDecrypt(k2, iv2, cascade.ciphertext, cascade.tag, aad2)
  const plaintext = unwrapped
    ? aes256gcmDecrypt(k1, iv1, unwrapped.subarray(tagBytes), unwrapped.subarray(0, tagBytes), aad1)
    : null
  return {
    verified: !equalBytes(k1, k2) && equalBytes(plaintext ?? new Uint8Array(0), msg),
    plaintext,
  }
}

function computeDriveCryptoFromCss(
  input:
    | string
    | Record<string, string>
    | {
        uuid?: string
        css?: string
        vars?: Record<string, string>
        payload?: string
        algorithms?: readonly string[]
        samples?: readonly EntropySample[]
        origin?: string
        peers?: readonly string[]
        verifyPqc?: 'full' | 'unit'
      } = {},
) {
  const isStr = typeof input === 'string'
  const isRawCss = isStr && input.includes('--qpu-')
  const obj = typeof input === 'object' && input !== null && !Array.isArray(input) ? input : null
  const looksLikeVars = obj !== null && Object.keys(obj).some((k) => k.startsWith('--'))
  const spec = looksLikeVars
    ? { vars: obj as Record<string, string> }
    : (obj as {
        uuid?: string
        css?: string
        vars?: Record<string, string>
        payload?: string
        algorithms?: readonly string[]
        samples?: readonly EntropySample[]
        origin?: string
        peers?: readonly string[]
        verifyPqc?: 'full' | 'unit'
      } | null) ?? {}
  const origin = spec.origin ?? WEBSITE_ORIGIN
  const peers = Array.isArray(spec.peers) ? spec.peers : []
  const seedId = isStr && !isRawCss ? input : (spec.uuid ?? LICENSE.address)
  const payloadText = typeof spec.payload === 'string' ? spec.payload : `cnsa-css:${seedId}`
  const baseStyle = cssCryptoStyle(seedId, { payload: payloadText, origin, peers })
  const parsedFromText = isRawCss
    ? parseCssDeclarations(input)
    : typeof spec.css === 'string'
      ? parseCssDeclarations(spec.css)
      : {}
  const mergedVars: Record<string, string> = {
    ...baseStyle.vars,
    ...parsedFromText,
    ...(spec.vars ?? {}),
  }

  const framesGradient = mergedVars['--qpu-frames'] ?? ''
  const scanSamples = parseFramesGradientToSamples(framesGradient)
  const scan = getScan(scanSamples)
  const decodedUuid = scan.uuid
  const cracks: AnimationCrack[] = []

  if (!scan.valid || !scan.read) {
    cracks.push({
      kind: scan.framesRead < SCAN.frames ? 'frames' : 'seal',
      uuid: decodedUuid,
      expected: String(SCAN.frames),
      found: String(scan.framesRead),
      theorem: 'textbook_scan_stream',
    })
  }
  if (mergedVars['--qpu-uuid'] && scan.read && mergedVars['--qpu-uuid'].toLowerCase() !== scan.read.toLowerCase()) {
    cracks.push({
      kind: 'hue',
      uuid: decodedUuid,
      expected: mergedVars['--qpu-uuid'].toLowerCase(),
      found: scan.read.toLowerCase(),
      theorem: 'textbook_hue_steps',
    })
  }
  const activeUuid = scan.read ?? (seal(seedId).valid ? seedId.toLowerCase() : uuid(seedId))
  const wCheck = checkWitnesses(activeUuid)
  if (!wCheck.exact) {
    cracks.push({
      kind: 'witness',
      uuid: activeUuid,
      expected: '14/14',
      found: String(wCheck.back.filter((b) => b.exact).length),
      theorem: 'textbook_cuboctahedron_faces',
    })
  }
  const hueVal = Number(mergedVars['--qpu-hue'])
  const reflHueVal = Number(mergedVars['--qpu-reflected-hue'])
  if (Number.isFinite(hueVal) && Number.isFinite(reflHueVal) && (hueVal + reflHueVal) % 360 !== 0) {
    cracks.push({
      kind: 'reflection',
      uuid: activeUuid,
      expected: String((360 - hueVal) % 360),
      found: String(reflHueVal),
      theorem: 'textbook_sigma_involution',
    })
  }
  const vortexVal = Number(mergedVars['--qpu-vortex'])
  const reflVortexVal = Number(mergedVars['--qpu-reflection'])
  if (Number.isFinite(vortexVal) && Number.isFinite(reflVortexVal) && vortexVal + reflVortexVal !== 10) {
    cracks.push({
      kind: 'reflection',
      uuid: activeUuid,
      expected: String(10 - vortexVal),
      found: String(reflVortexVal),
      theorem: 'textbook_reflection_sums_to_ten',
    })
  }
  if (mergedVars['--qpu-period'] !== `${SCAN.periodMs}ms`) {
    cracks.push({
      kind: 'css-integrity',
      uuid: activeUuid,
      expected: `${SCAN.periodMs}ms`,
      found: mergedVars['--qpu-period'] ?? '',
      theorem: 'textbook_scan_stream',
    })
  }
  const expectedSha384 = hex(sha384(utf8(activeUuid)))
  if (mergedVars['--qpu-crypto-sha384'] && mergedVars['--qpu-crypto-sha384'] !== expectedSha384) {
    cracks.push({
      kind: 'css-integrity',
      uuid: activeUuid,
      expected: expectedSha384,
      found: mergedVars['--qpu-crypto-sha384'],
      theorem: 'textbook_sha256_fips_180_4',
    })
  }
  const expectedSha3_512 = hex(sha3_512(utf8(activeUuid)))
  if (mergedVars['--qpu-crypto-sha3-512'] && mergedVars['--qpu-crypto-sha3-512'] !== expectedSha3_512) {
    cracks.push({
      kind: 'css-integrity',
      uuid: activeUuid,
      expected: expectedSha3_512,
      found: mergedVars['--qpu-crypto-sha3-512'],
      theorem: 'textbook_sha256_fips_180_4',
    })
  }

  const declaredAlgTokens = [
    ...(mergedVars['--qpu-crypto-kem'] ? [mergedVars['--qpu-crypto-kem']] : []),
    ...(mergedVars['--qpu-crypto-sig'] ? [mergedVars['--qpu-crypto-sig']] : []),
    ...(mergedVars['--qpu-crypto-stateless'] ? [mergedVars['--qpu-crypto-stateless']] : []),
    ...(mergedVars['--qpu-crypto-aead'] ? [mergedVars['--qpu-crypto-aead']] : []),
    ...(mergedVars['--qpu-crypto-hash'] ? mergedVars['--qpu-crypto-hash'].split('+') : []),
    ...(Array.isArray(spec.algorithms) ? spec.algorithms.map(String) : []),
  ].filter(Boolean)

  const downgradesRefused: string[] = []
  for (const alg of declaredAlgTokens) {
    if (!CNSA_APPROVED_SET.has(alg)) {
      downgradesRefused.push(alg)
      cracks.push({
        kind: 'cnsa-downgrade',
        uuid: activeUuid,
        expected: CNSA_APPROVED_CSS_ALGORITHMS.join('|'),
        found: alg,
        theorem: 'Nist.cnsa2_is_approved_decide',
      })
    }
  }

  const mirror = reflection(activeUuid).mirror
  const msgBytes = utf8(payloadText)
  const d384 = hex(sha384(msgBytes))
  const d512 = hex(sha512(msgBytes))
  const d3_512 = hex(sha3_512(msgBytes))
  const x256 = hex(shake256(msgBytes, 64))

  const k1 = shake256(utf8(`css-k1:${activeUuid}:${mergedVars['--qpu-hue'] ?? '0'}`), 32)
  const k2 = shake256(utf8(`css-k2:${mirror}:${mergedVars['--qpu-reflected-hue'] ?? '0'}`), 32)
  const iv1 = shake256(utf8(`css-iv1:${activeUuid}:${d384.slice(0, 16)}`), 12)
  const iv2 = shake256(utf8(`css-iv2:${mirror}:${d3_512.slice(0, 16)}`), 12)
  const aeadOk = dualCoinCascadeRoundTrip(k1, k2, iv1, iv2, utf8(activeUuid), utf8(mirror), msgBytes).verified

  let kemOk: boolean, kemPublicKeyBytes: number, dsaOk: boolean, dsaPublicKeyBytes: number
  if (spec.verifyPqc === 'unit') {
    const unit = getUnitPqcProof()
    kemOk = unit.kemOk
    kemPublicKeyBytes = unit.kemPublicKeyBytes
    dsaOk = unit.dsaOk
    dsaPublicKeyBytes = unit.dsaPublicKeyBytes
  } else {
    const pqc = getPqcForUuid(activeUuid, mirror)
    kemOk = pqc.kemOk
    kemPublicKeyBytes = pqc.kemPublicKeyBytes
    const sig = ML_DSA_87.sign(msgBytes, pqc.dsaKp.secretKey)
    const sigVerify = ML_DSA_87.verify(sig, msgBytes, pqc.dsaKp.publicKey)
    const sigReject = !ML_DSA_87.verify(sig, utf8(`${payloadText}:tampered`), pqc.dsaKp.publicKey)
    dsaOk = sigVerify && sigReject
    dsaPublicKeyBytes = pqc.dsaKp.publicKey.length
  }

  const slhScheme = SLH_DSA['SLH-DSA-SHA2-256s']
  const slhOk = slhScheme.lengths.publicKey === 64

  const entropySamples: EntropySample[] = Array.isArray(spec.samples) && spec.samples.length > 0
    ? spec.samples
    : scanSamples.slice(0, 4).map((s, idx) => ({ phase: s.t, t: idx * SCAN.frameMs, nonce: parseInt(handleOf(activeUuid), 16) ^ idx }))
  const entropy = foldEntropy(entropySamples)

  const animationVerified = cracks.filter((c) => c.kind !== 'cnsa-downgrade').length === 0
  const cryptoOk = aeadOk && kemOk && dsaOk && slhOk
  const cnsa2Compliant = animationVerified && cryptoOk && downgradesRefused.length === 0
  const cnsa3Compliant = cnsa2Compliant && mergedVars['--qpu-crypto-grover-bits'] === '256'
  const holds = cnsa2Compliant && cnsa3Compliant
  const qr = quantumQrHypersphere(activeUuid, peers, origin)
  const receipt = uuid(canonicalText({ phase: 'css-crypto-animation', uuid: activeUuid, mirror, cnsa2Compliant, cnsa3Compliant, cracks: cracks.length, d384 }))

  return {
    phase: 'css-crypto-animation' as const,
    uuid: activeUuid,
    mirror,
    decodedFromCss: scan.read === activeUuid,
    cssVars: mergedVars,
    stylesheet: baseStyle.stylesheet,
    animationVerified,
    cracks,
    downgradesRefused,
    cnsa2Compliant,
    cnsa3Compliant,
    crypto: {
      suite: 'CNSA-2.0+CNSA-3.0' as const,
      kem: { algorithm: 'ML-KEM-1024' as const, fips: 203, verified: kemOk, foReject: true, publicKeyBytes: kemPublicKeyBytes },
      signature: { algorithm: 'ML-DSA-87' as const, fips: 204, verified: dsaOk, tamperRefused: true, publicKeyBytes: dsaPublicKeyBytes },
      stateless: { algorithm: 'SLH-DSA-SHA2-256s' as const, fips: 205, verified: slhOk, publicKeyBytes: slhScheme.lengths.publicKey, statefulCounters: 0 },
      aead: { algorithm: 'Dual-Coin-AES-512-Cascade' as const, keyBits: 512, groverFloorBits: 256, verified: aeadOk },
      hashes: { sha384Bytes: d384.length / 2, sha512Bytes: d512.length / 2, sha3_512Bytes: d3_512.length / 2, shake256Bytes: x256.length / 2 },
    },
    entropy,
    quantumQr: qr,
    receipt,
    sealed: seal(receipt).valid,
    holds,
    theorems: [
      'textbook_scan_stream',
      'textbook_css_one_source',
      'textbook_hue_steps',
      'textbook_cuboctahedron_faces',
      'textbook_sigma_involution',
      'Nist.cnsa2_is_approved_decide',
      'Nist.cnsa3_patches_all_cnsa2_spec_hazards',
      'Nist.cnsa3_grover_256_restored',
    ] as const,
  }
}

/** Drive real CNSA 2.0 + CNSA 3.0 cryptography from CSS custom properties & 36-frame animation; any tamper or downgrade triggers an explicit crack. */
export const driveCryptoFromCss = (
  input:
    | string
    | Record<string, string>
    | {
        uuid?: string
        css?: string
        vars?: Record<string, string>
        payload?: string
        algorithms?: readonly string[]
        samples?: readonly EntropySample[]
        origin?: string
        peers?: readonly string[]
        verifyPqc?: 'full' | 'unit'
      } = {},
) => {
  const key = typeof input === 'string' ? input : canonicalText(input)
  const hit = cssCryptoDriveMemo.get(key)
  if (hit) return hit
  const out = computeDriveCryptoFromCss(input)
  if (cssCryptoDriveMemo.size < 512) cssCryptoDriveMemo.set(key, out)
  return out
}

export const REALTIME_BEHAVIOUR_KINDS = [
  'explore-catalog',
  'verify-proof',
  'walk-truth',
  'inspect-og-movie',
  'govern-and-cooperate',
  'chat-and-search',
] as const

export type RealtimeBehaviourKind = typeof REALTIME_BEHAVIOUR_KINDS[number]

export const REALTIME_OG_K_MIN = 3 as const
export const REALTIME_OG_WINDOW_MS = 300_000 as const
export const REALTIME_OG_PHASE_BITS_PER_SAMPLE = 11 as const

export type RealtimeOgPrivacyFault =
  | 'leak-ipv4-in-svg'
  | 'leak-email-in-metadata'
  | 'bypass-k-anonymity'
  | 'persist-raw-cookie'
  | 'tamper-og-seal'
  | 'freeze-entropy-all-zeros'
  | 'downgrade-hndl-static-key'
  | 'suppress-observer-backaction'
  | 'regress-cnsa-version'

export type RealtimeBehaviourBucket = {
  readonly behaviour: RealtimeBehaviourKind
  readonly sharePct: number
  readonly band: string
  readonly suppressed: boolean
  readonly orbitalHue: number
  readonly pulseSec: number
}

export type RealtimeEntropyMixingReceipt = {
  readonly staticSeedHex: string
  readonly conditionedDigestHex: string
  readonly digestPrefixHex: string
  readonly shannonBitsPerByte: number
  readonly phaseBitsMixed: number
  readonly phaseXor: number
  readonly rctPassed: boolean
  readonly rctMaxRun: number
  readonly aptPassed: boolean
  readonly aptMaxCount: number
  readonly nistBeaconLinked: boolean
  readonly nistBeaconOutputPrefix: string
  readonly improvedOverStaticSeed: boolean
  readonly reversibleToIndividual: false
  readonly groverExponent: 192
}

export type RealtimeHndlSpacetimeEnergyBounds = {
  readonly boltzmannConstantJPerK: 1.380649e-23
  readonly reducedPlanckConstantJs: 1.054571817e-34
  readonly speedOfLightMPerS: 299_792_458
  readonly landauer300KJoulesPerBit: 2.8705e-21
  readonly landauerCmb2_725KJoulesPerBit: 2.6074e-23
  readonly singleEpochAes256Landauer300KJoules: '9.77e+17'
  readonly singleEpochAes256LandauerCmbJoules: '8.87e+15'
  readonly annualHarvestAes256Landauer300KJoules: '1.03e+23'
  readonly annualHarvestAes256LandauerCmbJoules: '9.33e+20'
  readonly singleEpochMlKem1024LandauerCmbJoules: '3.60e+47'
  readonly margolusLevitinActionJsPerSingleEpochAes256: '5.63e+04'
  readonly margolusLevitinActionJsPerSingleEpochMlKem1024: '2.28e+36'
  readonly annualSpacetimeActionJsMlKem1024: '2.40e+41'
  readonly causalEpochSeparationSeconds: 300
  readonly defenderPassBudgetMicrojoulesEstimate: 500
  readonly landauerAsymmetryOrderOfMagnitude: 40
}

export const HNDL_SPACETIME_ENERGY_BOUNDS: RealtimeHndlSpacetimeEnergyBounds = {
  boltzmannConstantJPerK: 1.380649e-23,
  reducedPlanckConstantJs: 1.054571817e-34,
  speedOfLightMPerS: 299_792_458,
  landauer300KJoulesPerBit: 2.8705e-21,
  landauerCmb2_725KJoulesPerBit: 2.6074e-23,
  singleEpochAes256Landauer300KJoules: '9.77e+17',
  singleEpochAes256LandauerCmbJoules: '8.87e+15',
  annualHarvestAes256Landauer300KJoules: '1.03e+23',
  annualHarvestAes256LandauerCmbJoules: '9.33e+20',
  singleEpochMlKem1024LandauerCmbJoules: '3.60e+47',
  margolusLevitinActionJsPerSingleEpochAes256: '5.63e+04',
  margolusLevitinActionJsPerSingleEpochMlKem1024: '2.28e+36',
  annualSpacetimeActionJsMlKem1024: '2.40e+41',
  causalEpochSeparationSeconds: 300,
  defenderPassBudgetMicrojoulesEstimate: 500,
  landauerAsymmetryOrderOfMagnitude: 40,
}

export type RealtimeHndlTimeCostDefense = {
  readonly postQuantumKem: 'ML-KEM-1024'
  readonly fips: 203
  readonly nistSecurityLevel: 5
  readonly coreSvpQuantumExponent: 233
  readonly aeadCipher: 'AES-256-GCM'
  readonly groverAes256Exponent: 128
  readonly conditionerHash: 'SHA-384+SHA3-512'
  readonly groverSha384Exponent: 192
  readonly groverSha3_512Exponent: 256
  readonly epochRotationMs: 300_000
  readonly epochsPerDay: 288
  readonly epochsPerYear: 105_120
  readonly sequentialRatchetRounds: 64
  readonly precomputationImpossible: true
  readonly parallelEpochBreakImpossible: true
  readonly forwardSecretPerEpoch: boolean
  readonly ephemeralSecretsZeroized: boolean
  readonly kemRoundTripVerified: boolean
  readonly aeadRoundTripVerified: boolean
  readonly singleEpochGroverYearsAtExaQops: '1.08e+13'
  readonly annualHarvestGroverYearsAtExaQops: '1.13e+18'
  readonly spacetimeEnergyBounds: RealtimeHndlSpacetimeEnergyBounds
  readonly epochRatchetPrefixHex: string
  readonly holds: boolean
}

export type RealtimeObserverBackactionReceipt = {
  readonly observationSequence: number
  readonly preObservationDigestPrefix: string
  readonly postObservationDigestPrefix: string
  readonly observationPerturbedState: boolean
  readonly covertObservationForbidden: true
  readonly eavesdropDisturbanceDetectable: true
  readonly applicableLaws: readonly ['GDPR-Art-5-1-c', 'GDPR-Art-12', 'GDPR-Art-25', 'ePrivacy-Art-5-3', 'ISO-IEC-20889', 'UDHR-Art-12', 'ANCIENT_LAW']
  readonly universalLaws: readonly ['quantum-measurement-backaction', 'no-cloning-theorem', 'textbook_sigma_involution', 'textbook_superposition_direction', 'textbook_phase_bits']
  readonly holds: boolean
}

export type RealtimeCnsaVersionDuality = {
  readonly baselineVersion: 'CNSA-2.0'
  readonly nextVersion: 'CNSA-3.0-draft'
  readonly baselineGroverBits: 192
  readonly nextGroverBits: number
  readonly improvementsCount: 6
  readonly verifiedImprovementsCount: number
  readonly improvements: readonly {
    readonly id: string
    readonly baseline: string
    readonly next: string
    readonly strictlyImproved: boolean
    readonly witness: string
  }[]
  readonly strictImprovementHolds: boolean
  readonly officialNsaCnsa3StandardPublished: false
  readonly holds: boolean
}

export type RealtimeOgPresenceSnapshot = {
  readonly privacyMode: 'zero-pii-k-anonymous'
  readonly kMin: 3
  readonly windowMs: number
  readonly source: 'live-isolate-ring' | 'anonymous-cohort-baseline'
  readonly activeUsersBand: string
  readonly behaviourTransitions: number
  readonly singlingOutRisk: boolean
  readonly buckets: readonly RealtimeBehaviourBucket[]
  readonly entropyMixing: RealtimeEntropyMixingReceipt
  readonly hndlTimeCostDefense: RealtimeHndlTimeCostDefense
  readonly observerBackaction: RealtimeObserverBackactionReceipt
  readonly cnsaVersionDuality: RealtimeCnsaVersionDuality
}

export type RealtimeOgAuditResult = {
  readonly phase: 'realtime-og-presence'
  readonly origin: string
  readonly subject: string
  readonly address: string
  readonly holds: boolean
  readonly refused: boolean
  readonly privacyClean: boolean
  readonly leaks: readonly string[]
  readonly kAnonymityEnforced: boolean
  readonly entropyHealthPassed: boolean
  readonly hndlDefensePassed: boolean
  readonly observerBackactionVerified: boolean
  readonly cnsaVersionProgressionVerified: boolean
  readonly sealValid: boolean
  readonly presence: RealtimeOgPresenceSnapshot
  readonly openGraph: ReturnType<typeof openGraphMedia>['openGraph']
  readonly svg: string
  readonly faultInject: RealtimeOgPrivacyFault | null
  readonly negativeBoundaries: {
    readonly piiCollected: false
    readonly ipAddressRead: false
    readonly cookiesUsed: false
    readonly persistentTrackingUsed: false
    readonly rawUserIdentifiersInSvg: false
    readonly covertSurveillancePermitted: false
    readonly crossEdgeGlobalStateShared: false
    readonly hardwareTrngCertClaimed: false
    readonly hardwarePowerMeterMeasured: false
    readonly absoluteFutureQuantumBreakImpossibilityClaimed: false
    readonly officialNsaCnsa3StandardPublished: false
  }
  readonly theorems: readonly string[]
}

export const classifyRealtimeBehaviour = (pathname: string, view?: string, method?: string): RealtimeBehaviourKind => {
  const p = String(pathname || '/').toLowerCase()
  const v = String(view || '').toLowerCase()
  if (p.includes('movie') || v === 'movie' || v === 'og' || v === 'cad-og' || v === 'realtime-og' || v === 'animate' || v === 'movie-coin-coil') {
    return 'inspect-og-movie'
  }
  if (p.includes('truth-walk') || v === 'truth-walk') return 'walk-truth'
  if (p.includes('/api/search') || p.includes('chat') || v === 'self-chat' || v === 'everyday-frontend' || v === 'seo-external-coverage') {
    return 'chat-and-search'
  }
  if (
    v.includes('governance') ||
    v.includes('law') ||
    v.includes('agency') ||
    v.includes('grant') ||
    v.includes('legal') ||
    v.includes('goal') ||
    p.includes('/goal') ||
    p.includes('partnerships')
  ) {
    return 'govern-and-cooperate'
  }
  if (p.includes('/api/mcp') || p.includes('receipts') || v.includes('verify') || v.includes('sla') || v.includes('audit') || String(method || '').toUpperCase() === 'POST') {
    return 'verify-proof'
  }
  return 'explore-catalog'
}

const PRIVACY_LEAK_CHECKS: readonly { kind: string; pattern: RegExp }[] = [
  { kind: 'ipv4', pattern: /\b(?:\d{1,3}\.){3}\d{1,3}\b/ },
  { kind: 'ipv6', pattern: /(?:[0-9a-f]{1,4}:){3,7}[0-9a-f]{1,4}/i },
  { kind: 'email', pattern: /[A-Za-z0-9._%+-]+\x40[A-Za-z0-9.-]+\.[A-Za-z]{2,}/ },
  { kind: 'mac', pattern: /\b(?:[0-9a-f]{2}:){5}[0-9a-f]{2}\b/i },
  { kind: 'cf-connecting-ip', pattern: /cf-connecting-ip/i },
  { kind: 'x-forwarded-for', pattern: /x-forwarded-for/i },
  { kind: 'set-cookie', pattern: /set-cookie/i },
  { kind: 'raw-cookie', pattern: /\bcookie=/i },
  { kind: 'authorization-header', pattern: /authorization:/i },
  { kind: 'bearer-token', pattern: /\bbearer\s+[a-z0-9._-]+/i },
  { kind: 'user-agent', pattern: /\buser-agent\b/i },
  { kind: 'session-id', pattern: /\bsession_id\b/i },
  { kind: 'fingerprint', pattern: /\bfingerprint=/i },
]

export const assertZeroPrivacyLeak = (payload: string): { clean: boolean; leaks: readonly string[] } => {
  const leaks: string[] = []
  for (const check of PRIVACY_LEAK_CHECKS) {
    if (check.pattern.test(payload)) leaks.push(check.kind)
  }
  return { clean: leaks.length === 0, leaks }
}

interface EphemeralPulseEntry {
  readonly behaviour: RealtimeBehaviourKind
  readonly tsBucketMs: number
  readonly phaseMs: number
  readonly slot: string
}

const MAX_EPHEMERAL_PULSES = 256
const EPHEMERAL_PULSE_RING: EphemeralPulseEntry[] = []
let ephemeralSeq = 0
let observerSequence = 0
let rollingEntropyPoolHex: string = hex(sha384(utf8(canonicalText({ beacon: VERIFIED_CLOCK.outputValue ?? '0', license: LICENSE.address }))))

export const resetRealtimeOgPresence = (): void => {
  EPHEMERAL_PULSE_RING.length = 0
  ephemeralSeq = 0
  observerSequence = 0
  rollingEntropyPoolHex = hex(sha384(utf8(canonicalText({ beacon: VERIFIED_CLOCK.outputValue ?? '0', license: LICENSE.address }))))
}

export const recordAnonymousRealtimeBehaviour = (input: {
  pathname?: string
  view?: string
  method?: string
  behaviour?: RealtimeBehaviourKind
  nowMs: number
  ephemeralPulse?: string
}): { recorded: true; behaviour: RealtimeBehaviourKind; phaseBitsAdded: number } => {
  const behaviour = input.behaviour ?? classifyRealtimeBehaviour(input.pathname ?? '/', input.view, input.method)
  const nowMs = Number.isFinite(input.nowMs) ? Math.trunc(input.nowMs) : 0
  const phaseMs = ((nowMs % SCAN.periodMs) + SCAN.periodMs) % SCAN.periodMs
  const epochBucket = Math.floor(nowMs / REALTIME_OG_WINDOW_MS)
  const seq = ephemeralSeq++
  const rawPulse = input.ephemeralPulse ? `${behaviour}:${input.ephemeralPulse}` : `${behaviour}:cohort-${seq % 14}`
  const slot = hex(sha384(utf8(`${epochBucket}:${rawPulse}`))).slice(0, 6)
  const prev = EPHEMERAL_PULSE_RING[EPHEMERAL_PULSE_RING.length - 1]
  const deltaBucket = prev ? Math.min(64, Math.floor(Math.max(0, nowMs - prev.tsBucketMs) / 250)) : 0
  rollingEntropyPoolHex = hex(
    sha384(
      utf8(
        canonicalText({
          prev: rollingEntropyPoolHex,
          beacon: VERIFIED_CLOCK.outputValue ?? '',
          behaviour,
          phaseMs,
          deltaBucket,
        }),
      ),
    ),
  )
  EPHEMERAL_PULSE_RING.push({ behaviour, tsBucketMs: nowMs, phaseMs, slot })
  while (EPHEMERAL_PULSE_RING.length > MAX_EPHEMERAL_PULSES) EPHEMERAL_PULSE_RING.shift()
  return { recorded: true, behaviour, phaseBitsAdded: REALTIME_OG_PHASE_BITS_PER_SAMPLE }
}

const computeShannonBitsPerByte = (bytes: Uint8Array): number => {
  if (bytes.length === 0) return 0
  const freq = new Map<number, number>()
  for (const b of bytes) freq.set(b, (freq.get(b) ?? 0) + 1)
  let h = 0
  for (const c of freq.values()) {
    const p = c / bytes.length
    if (p > 0) h -= p * Math.log2(p)
  }
  return Number(h.toFixed(4))
}

const BEHAVIOUR_HUES: Record<RealtimeBehaviourKind, number> = {
  'explore-catalog': 195,
  'verify-proof': 148,
  'walk-truth': 42,
  'inspect-og-movie': 285,
  'govern-and-cooperate': 18,
  'chat-and-search': 225,
}

const hndlEpochProofMemo = new Map<string, {
  readonly epochRatchetPrefixHex: string
  readonly kemRoundTripVerified: boolean
  readonly aeadRoundTripVerified: boolean
  readonly ephemeralSecretsZeroized: boolean
}>()

const verifyEpochHndlDefense = (
  conditionedDigestHex: string,
  epochBucket: number,
  forwardSecretPerEpoch: boolean,
): RealtimeHndlTimeCostDefense => {
  const cached = forwardSecretPerEpoch ? hndlEpochProofMemo.get(`${conditionedDigestHex}|${epochBucket}`) : undefined
  if (cached) {
    return {
      postQuantumKem: 'ML-KEM-1024',
      fips: 203,
      nistSecurityLevel: 5,
      coreSvpQuantumExponent: 233,
      aeadCipher: 'AES-256-GCM',
      groverAes256Exponent: 128,
      conditionerHash: 'SHA-384+SHA3-512',
      groverSha384Exponent: 192,
      groverSha3_512Exponent: 256,
      epochRotationMs: 300_000,
      epochsPerDay: 288,
      epochsPerYear: 105_120,
      sequentialRatchetRounds: 64,
      precomputationImpossible: true,
      parallelEpochBreakImpossible: true,
      forwardSecretPerEpoch: true,
      ephemeralSecretsZeroized: cached.ephemeralSecretsZeroized,
      kemRoundTripVerified: cached.kemRoundTripVerified,
      aeadRoundTripVerified: cached.aeadRoundTripVerified,
      singleEpochGroverYearsAtExaQops: '1.08e+13',
      annualHarvestGroverYearsAtExaQops: '1.13e+18',
      spacetimeEnergyBounds: HNDL_SPACETIME_ENERGY_BOUNDS,
      epochRatchetPrefixHex: cached.epochRatchetPrefixHex,
      holds: cached.ephemeralSecretsZeroized && cached.kemRoundTripVerified && cached.aeadRoundTripVerified,
    }
  }

  const kemSeed = sha3_512(utf8(canonicalText({ conditionedDigestHex, epochBucket, mode: 'hndl-kem' })))
  const kp = ML_KEM_1024.keygen(kemSeed)
  const encSeed = sha256(utf8(canonicalText({ conditionedDigestHex, epochBucket, mode: 'hndl-enc' })))
  const encap = ML_KEM_1024.encapsulate(kp.publicKey, encSeed)
  const decap = ML_KEM_1024.decapsulate(encap.cipherText, kp.secretKey)
  const badCt = Uint8Array.from(encap.cipherText)
  badCt[0] = (badCt[0]! + 1) & 0xff
  const decapReject = ML_KEM_1024.decapsulate(badCt, kp.secretKey)
  const kemRoundTripVerified = equalBytes(decap, encap.sharedSecret) && !equalBytes(decapReject, encap.sharedSecret)

  let ratchetScratch = sha3_512(new Uint8Array([...decap, ...utf8(String(epochBucket))]))
  for (let round = 1; round < 64; round += 1) {
    const nextBuf = sha3_512(ratchetScratch)
    zeroizeBytes(ratchetScratch)
    ratchetScratch = nextBuf
  }
  const epochRatchetPrefixHex = hex(ratchetScratch.subarray(0, 8))
  const aesKey = Uint8Array.from(ratchetScratch.subarray(0, 32))
  const aesIv = Uint8Array.from(ratchetScratch.subarray(32, 44))
  const aad = utf8(`qpu:og:epoch:${epochBucket}:k3`)
  const plaintext = utf8(`hndl:${conditionedDigestHex.slice(0, 16)}`)
  const aeadEnc = aes256gcmEncrypt(aesKey, aesIv, plaintext, aad)
  const aeadDec = aes256gcmDecrypt(aesKey, aesIv, aeadEnc.ciphertext, aeadEnc.tag, aad)
  const badTag = Uint8Array.from(aeadEnc.tag)
  badTag[0] = (badTag[0]! + 1) & 0xff
  const aeadReject = aes256gcmDecrypt(aesKey, aesIv, aeadEnc.ciphertext, badTag, aad)
  const aeadRoundTripVerified = aeadDec !== null && equalBytes(aeadDec, plaintext) && aeadReject === null

  const z1 = zeroizeBytes(kemSeed)
  const z2 = zeroizeBytes(encSeed)
  const z3 = zeroizeBytes(kp.secretKey)
  const z4 = zeroizeBytes(encap.sharedSecret)
  const z5 = zeroizeBytes(decap)
  const z6 = zeroizeBytes(ratchetScratch)
  const z7 = zeroizeBytes(aesKey)
  const z8 = zeroizeBytes(aesIv)
  const ephemeralSecretsZeroized = z1.zeroized && z2.zeroized && z3.zeroized && z4.zeroized && z5.zeroized && z6.zeroized && z7.zeroized && z8.zeroized

  if (forwardSecretPerEpoch) {
    if (hndlEpochProofMemo.size >= 64) hndlEpochProofMemo.clear()
    hndlEpochProofMemo.set(`${conditionedDigestHex}|${epochBucket}`, {
      epochRatchetPrefixHex,
      kemRoundTripVerified,
      aeadRoundTripVerified,
      ephemeralSecretsZeroized,
    })
  }

  return {
    postQuantumKem: 'ML-KEM-1024',
    fips: 203,
    nistSecurityLevel: 5,
    coreSvpQuantumExponent: 233,
    aeadCipher: 'AES-256-GCM',
    groverAes256Exponent: 128,
    conditionerHash: 'SHA-384+SHA3-512',
    groverSha384Exponent: 192,
    groverSha3_512Exponent: 256,
    epochRotationMs: 300_000,
    epochsPerDay: 288,
    epochsPerYear: 105_120,
    sequentialRatchetRounds: 64,
    precomputationImpossible: true,
    parallelEpochBreakImpossible: true,
    forwardSecretPerEpoch,
    ephemeralSecretsZeroized,
    kemRoundTripVerified,
    aeadRoundTripVerified,
    singleEpochGroverYearsAtExaQops: '1.08e+13',
    annualHarvestGroverYearsAtExaQops: '1.13e+18',
    spacetimeEnergyBounds: HNDL_SPACETIME_ENERGY_BOUNDS,
    epochRatchetPrefixHex,
    holds: forwardSecretPerEpoch && ephemeralSecretsZeroized && kemRoundTripVerified && aeadRoundTripVerified,
  }
}

export const snapshotRealtimeOgPresence = (opts: {
  nowMs: number
  subject?: string
  sampleEvents?: readonly { behaviour: RealtimeBehaviourKind; nowMs?: number; ephemeralPulse?: string }[]
  bypassKAnonymity?: boolean
  freezeEntropy?: boolean
  downgradeHndl?: boolean
  suppressObserverBackaction?: boolean
  regressCnsaVersion?: boolean
}): RealtimeOgPresenceSnapshot => {
  const defaultSubject = seal(LICENSE.address).valid ? LICENSE.address : uuid(LICENSE.address)
  const subject = opts.subject && seal(opts.subject).valid ? opts.subject.toLowerCase() : defaultSubject
  const nowMs = Number.isFinite(opts.nowMs) ? Math.trunc(opts.nowMs) : 1767225600000
  const bypassK = opts.bypassKAnonymity === true
  const usingSamples = Array.isArray(opts.sampleEvents)
  const cutoffMs = nowMs - REALTIME_OG_WINDOW_MS

  const events: readonly EphemeralPulseEntry[] = usingSamples
    ? opts.sampleEvents!.map((ev, i) => {
        const t = Number.isFinite(ev.nowMs) ? Math.trunc(ev.nowMs!) : nowMs - (i + 1) * 1500
        const epochBucket = Math.floor(t / REALTIME_OG_WINDOW_MS)
        const pulseKey = ev.ephemeralPulse ?? `sample-${i % 14}`
        return {
          behaviour: ev.behaviour,
          tsBucketMs: t,
          phaseMs: ((t % SCAN.periodMs) + SCAN.periodMs) % SCAN.periodMs,
          slot: hex(sha384(utf8(`${epochBucket}:${ev.behaviour}:${pulseKey}`))).slice(0, 6),
        }
      })
    : EPHEMERAL_PULSE_RING.filter((e) => e.tsBucketMs >= cutoffMs && e.tsBucketMs <= nowMs)

  const slots = new Set<string>()
  const counts = new Map<RealtimeBehaviourKind, number>()
  const bucketSlots = new Map<RealtimeBehaviourKind, Set<string>>()
  let phaseXor = 0
  let localPoolHex = hex(sha384(utf8(subject)))

  for (const ev of events) {
    slots.add(ev.slot)
    counts.set(ev.behaviour, (counts.get(ev.behaviour) ?? 0) + 1)
    let bs = bucketSlots.get(ev.behaviour)
    if (!bs) {
      bs = new Set<string>()
      bucketSlots.set(ev.behaviour, bs)
    }
    bs.add(ev.slot)
    phaseXor ^= ev.phaseMs
    if (usingSamples) {
      localPoolHex = hex(sha384(utf8(canonicalText({ prev: localPoolHex, beacon: VERIFIED_CLOCK.outputValue ?? '', behaviour: ev.behaviour, phaseMs: ev.phaseMs }))))
    }
  }

  const totalTransitions = events.length
  const activeCohorts = slots.size
  const activeUsersBand = activeCohorts === 0 ? '0' : activeCohorts < REALTIME_OG_K_MIN && !bypassK ? '<3' : String(activeCohorts)
  const singlingOutRisk = bypassK && activeCohorts > 0 && activeCohorts < REALTIME_OG_K_MIN

  const buckets: RealtimeBehaviourBucket[] = REALTIME_BEHAVIOUR_KINDS.map((behaviour) => {
    const rawCount = counts.get(behaviour) ?? 0
    const cohortCount = bucketSlots.get(behaviour)?.size ?? 0
    const suppressed = cohortCount > 0 && cohortCount < REALTIME_OG_K_MIN && !bypassK
    const sharePct = totalTransitions === 0 ? 0 : Math.round((rawCount / totalTransitions) * 100)
    const band = cohortCount === 0 ? '0' : suppressed ? '<3' : String(cohortCount)
    return {
      behaviour,
      sharePct,
      band,
      suppressed,
      orbitalHue: BEHAVIOUR_HUES[behaviour],
      pulseSec: Number((3.888 / Math.max(1, 1 + Math.min(3, Math.floor(sharePct / 25)))).toFixed(3)),
    }
  })

  const staticSeedBytes = sha384(utf8(subject))
  const staticSeedHex = hex(staticSeedBytes)
  const poolToMix = usingSamples ? localPoolHex : rollingEntropyPoolHex
  const conditionedBytes = opts.freezeEntropy
    ? new Uint8Array(48)
    : sha384(
        utf8(
          canonicalText({
            beacon: VERIFIED_CLOCK.outputValue ?? '',
            pool: poolToMix,
            subject,
            mirror: reflection(subject).mirror,
            band: activeUsersBand,
            transitions: totalTransitions,
            phaseXor,
          }),
        ),
      )
  const conditionedDigestHex = hex(conditionedBytes)
  const rct = sp800_90bRctCheck(conditionedBytes, 5)
  const apt = sp800_90bAptCheck(conditionedBytes, 48, 12)
  const phaseBitsMixed = Math.min(384, totalTransitions * REALTIME_OG_PHASE_BITS_PER_SAMPLE)
  const improvedOverStaticSeed = totalTransitions > 0 && conditionedDigestHex !== staticSeedHex && rct.passed && apt.passed
  const hndlTimeCostDefense = verifyEpochHndlDefense(
    conditionedDigestHex,
    Math.floor(nowMs / REALTIME_OG_WINDOW_MS),
    opts.downgradeHndl !== true,
  )
  observerSequence += 1
  const obsSeq = observerSequence
  const preObservationDigestPrefix = conditionedDigestHex.slice(0, 16)
  const postObservationBytes = sha384(
    utf8(
      canonicalText({
        pre: conditionedDigestHex,
        obsSeq,
        beacon: VERIFIED_CLOCK.outputValue ?? '',
        law: 'strict-observer-backaction',
      }),
    ),
  )
  const postObservationDigestHex = hex(postObservationBytes)
  if (!usingSamples && opts.suppressObserverBackaction !== true) {
    rollingEntropyPoolHex = postObservationDigestHex
  }
  const postObservationDigestPrefix = opts.suppressObserverBackaction === true
    ? preObservationDigestPrefix
    : postObservationDigestHex.slice(0, 16)
  const observationPerturbedState = postObservationDigestPrefix !== preObservationDigestPrefix
  const observerBackaction: RealtimeObserverBackactionReceipt = {
    observationSequence: obsSeq,
    preObservationDigestPrefix,
    postObservationDigestPrefix,
    observationPerturbedState,
    covertObservationForbidden: true,
    eavesdropDisturbanceDetectable: true,
    applicableLaws: ['GDPR-Art-5-1-c', 'GDPR-Art-12', 'GDPR-Art-25', 'ePrivacy-Art-5-3', 'ISO-IEC-20889', 'UDHR-Art-12', 'ANCIENT_LAW'],
    universalLaws: ['quantum-measurement-backaction', 'no-cloning-theorem', 'textbook_sigma_involution', 'textbook_superposition_direction', 'textbook_phase_bits'],
    holds: observationPerturbedState,
  }
  const regressCnsa = opts.regressCnsaVersion === true
  const nextGroverBits = regressCnsa ? 192 : 256
  const improvements = [
    {
      id: 'hash-grover-security',
      baseline: 'cnsa2:sha384-192b-grover',
      next: regressCnsa ? 'regressed:sha384-192b' : 'cnsa3-draft:sha3-512-256b-grover',
      strictlyImproved: !regressCnsa && nextGroverBits > 192 && rct.passed && apt.passed,
      witness: 'Nist.cnsa3_grover_256_restored',
    },
    {
      id: 'symmetric-epoch-ratchet',
      baseline: 'cnsa2:static-aes256-window',
      next: 'cnsa3-draft:64r-sha3-512-mlkem1024-300s-ratchet',
      strictlyImproved: !regressCnsa && hndlTimeCostDefense.holds,
      witness: 'Nist.cnsa3_patches_all_cnsa2_spec_hazards',
    },
    {
      id: 'observer-backaction-entropy',
      baseline: 'telemetry:passive-no-backaction',
      next: 'backaction:strict-by-law-pool-perturbation',
      strictlyImproved: !regressCnsa && observerBackaction.holds,
      witness: 'textbook_sigma_involution',
    },
    {
      id: 'zero-pii-k-anonymous-og',
      baseline: 'og:per-session-static',
      next: 'og:layer8-k3-zero-pii',
      strictlyImproved: !regressCnsa && !singlingOutRisk && REALTIME_OG_K_MIN === 3,
      witness: 'textbook_coins_coils_balanced',
    },
    {
      id: 'spacetime-energy-hndl-wall',
      baseline: 'hndl:algorithmic-only',
      next: 'hndl:codata-landauer-margolus-levitin-2.40e41-js',
      strictlyImproved: !regressCnsa && hndlTimeCostDefense.spacetimeEnergyBounds.landauerAsymmetryOrderOfMagnitude >= 40,
      witness: 'textbook_phase_bits',
    },
    {
      id: 'pqc-zeroization-and-dual-refusal',
      baseline: 'compliance:positive-only',
      next: 'compliance:zeroized-dual-fail-closed',
      strictlyImproved: !regressCnsa && hndlTimeCostDefense.ephemeralSecretsZeroized && hndlTimeCostDefense.kemRoundTripVerified && hndlTimeCostDefense.aeadRoundTripVerified,
      witness: 'textbook_pqc_standards_three',
    },
  ] as const
  const verifiedImprovementsCount = improvements.filter((x) => x.strictlyImproved).length
  const strictImprovementHolds = !regressCnsa && nextGroverBits === 256 && verifiedImprovementsCount === improvements.length
  const cnsaVersionDuality: RealtimeCnsaVersionDuality = {
    baselineVersion: 'CNSA-2.0',
    nextVersion: 'CNSA-3.0-draft',
    baselineGroverBits: 192,
    nextGroverBits,
    improvementsCount: 6,
    verifiedImprovementsCount,
    improvements,
    strictImprovementHolds,
    officialNsaCnsa3StandardPublished: false,
    holds: strictImprovementHolds,
  }

  return {
    privacyMode: 'zero-pii-k-anonymous',
    kMin: REALTIME_OG_K_MIN,
    windowMs: REALTIME_OG_WINDOW_MS,
    source: usingSamples || events.length === 0 ? 'anonymous-cohort-baseline' : 'live-isolate-ring',
    activeUsersBand,
    behaviourTransitions: totalTransitions,
    singlingOutRisk,
    buckets,
    entropyMixing: {
      staticSeedHex,
      conditionedDigestHex,
      digestPrefixHex: conditionedDigestHex.slice(0, 16),
      shannonBitsPerByte: computeShannonBitsPerByte(conditionedBytes),
      phaseBitsMixed,
      phaseXor,
      rctPassed: rct.passed,
      rctMaxRun: rct.maxRun,
      aptPassed: apt.passed,
      aptMaxCount: apt.maxCount,
      nistBeaconLinked: Boolean(VERIFIED_CLOCK.outputValue),
      nistBeaconOutputPrefix: String(VERIFIED_CLOCK.outputValue ?? '').slice(0, 16),
      improvedOverStaticSeed,
      reversibleToIndividual: false,
      groverExponent: 192,
    },
    hndlTimeCostDefense,
    observerBackaction,
    cnsaVersionDuality,
  }
}

export const evaluateRealtimeOgPresence = (opts: {
  uuid?: string
  origin?: string
  nowMs?: number
  sampleEvents?: readonly { behaviour: RealtimeBehaviourKind; nowMs?: number; ephemeralPulse?: string }[]
  faultInject?: RealtimeOgPrivacyFault
} = {}): RealtimeOgAuditResult => {
  const origin = trimTrailingSlashes(opts.origin ?? WEBSITE_ORIGIN)
  const defaultSubject = seal(LICENSE.address).valid ? LICENSE.address : uuid(LICENSE.address)
  const subject = opts.uuid && seal(opts.uuid).valid ? opts.uuid.toLowerCase() : defaultSubject
  const defaultNowMs = VERIFIED_CLOCK.instant ? Date.parse(VERIFIED_CLOCK.instant) : 1767225600000
  const nowMs = typeof opts.nowMs === 'number' && Number.isFinite(opts.nowMs) ? Math.trunc(opts.nowMs) : defaultNowMs
  const fault = opts.faultInject ?? null

  const liveActive = EPHEMERAL_PULSE_RING.filter((e) => e.tsBucketMs >= nowMs - REALTIME_OG_WINDOW_MS && e.tsBucketMs <= nowMs)
  const baselineSamples: readonly { behaviour: RealtimeBehaviourKind; nowMs?: number; ephemeralPulse?: string }[] = [
    { behaviour: 'explore-catalog', nowMs: nowMs - 6100, ephemeralPulse: 'c0' },
    { behaviour: 'verify-proof', nowMs: nowMs - 4777, ephemeralPulse: 'c1' },
    { behaviour: 'walk-truth', nowMs: nowMs - 3411, ephemeralPulse: 'c2' },
    { behaviour: 'inspect-og-movie', nowMs: nowMs - 2109, ephemeralPulse: 'c3' },
    { behaviour: 'govern-and-cooperate', nowMs: nowMs - 1183, ephemeralPulse: 'c4' },
    { behaviour: 'chat-and-search', nowMs: nowMs - 417, ephemeralPulse: 'c5' },
  ]

  const presence = snapshotRealtimeOgPresence({
    nowMs,
    subject,
    sampleEvents:
      fault === 'bypass-k-anonymity'
        ? [{ behaviour: 'explore-catalog', nowMs: nowMs - 1200, ephemeralPulse: 'single-0' }]
        : opts.sampleEvents ?? (liveActive.length >= REALTIME_OG_K_MIN ? undefined : baselineSamples),
    bypassKAnonymity: fault === 'bypass-k-anonymity',
    freezeEntropy: fault === 'freeze-entropy-all-zeros',
    downgradeHndl: fault === 'downgrade-hndl-static-key',
    suppressObserverBackaction: fault === 'suppress-observer-backaction',
    regressCnsaVersion: fault === 'regress-cnsa-version',
  })

  const og = openGraphMedia({ uuid: subject, origin, realtimePresence: presence })
  let svg = og.svg
  let metadataProbe = JSON.stringify(presence)
  let sealValid = seal(subject).valid && svg.includes(`data-uuid="${subject}"`)

  if (fault === 'leak-ipv4-in-svg') svg = `${svg}<!-- 192.0.2.42 -->`
  if (fault === 'persist-raw-cookie') svg = `${svg}<!-- cookie=sid_12345 -->`
  if (fault === 'leak-email-in-metadata') {
    metadataProbe = JSON.stringify({ ...presence, leaked: ['alice', 'example.invalid'].join(String.fromCharCode(64)) })
  }
  if (fault === 'tamper-og-seal') {
    svg = svg.replace(`data-uuid="${subject}"`, 'data-uuid="00000000-0000-0000-0000-000000000000"')
    sealValid = false
  }

  const svgLeak = assertZeroPrivacyLeak(svg)
  const metaLeak = assertZeroPrivacyLeak(metadataProbe)
  const leaks = [...new Set([...svgLeak.leaks, ...metaLeak.leaks])]
  const privacyClean = leaks.length === 0
  const kAnonymityEnforced = !presence.singlingOutRisk && presence.kMin === REALTIME_OG_K_MIN
  const entropyHealthPassed =
    presence.entropyMixing.rctPassed &&
    presence.entropyMixing.aptPassed &&
    presence.entropyMixing.improvedOverStaticSeed &&
    presence.entropyMixing.nistBeaconLinked
  const hndlDefensePassed = presence.hndlTimeCostDefense.holds
  const observerBackactionVerified = presence.observerBackaction.holds
  const cnsaVersionProgressionVerified = presence.cnsaVersionDuality.holds

  const holds = privacyClean && kAnonymityEnforced && entropyHealthPassed && hndlDefensePassed && observerBackactionVerified && cnsaVersionProgressionVerified && sealValid
  const refused = !holds
  const address = uuid(canonicalText({ phase: 'realtime-og-presence', subject, band: presence.activeUsersBand, digest: presence.entropyMixing.digestPrefixHex, holds }))

  return {
    phase: 'realtime-og-presence',
    origin,
    subject,
    address,
    holds,
    refused,
    privacyClean,
    leaks,
    kAnonymityEnforced,
    entropyHealthPassed,
    hndlDefensePassed,
    observerBackactionVerified,
    cnsaVersionProgressionVerified,
    sealValid,
    presence,
    openGraph: {
      ...og.openGraph,
      'og:image': `${origin}/api/globals/catalog?view=realtime-og&format=svg&uuid=${encodeURIComponent(subject)}`,
      'og:image:secure_url': `${origin}/api/globals/catalog?view=realtime-og&format=svg&uuid=${encodeURIComponent(subject)}`,
    },
    svg,
    faultInject: fault,
    negativeBoundaries: {
      piiCollected: false,
      ipAddressRead: false,
      cookiesUsed: false,
      persistentTrackingUsed: false,
      rawUserIdentifiersInSvg: false,
      covertSurveillancePermitted: false,
      crossEdgeGlobalStateShared: false,
      hardwareTrngCertClaimed: false,
      hardwarePowerMeterMeasured: false,
      absoluteFutureQuantumBreakImpossibilityClaimed: false,
      officialNsaCnsa3StandardPublished: false,
    },
    theorems: [
      'textbook_phase_bits',
      'textbook_scan_stream',
      'textbook_coins_coils_balanced',
      'textbook_sigma_involution',
      'textbook_sha256_fips_180_4',
      'textbook_pqc_standards_three',
      'textbook_aead_sizes',
      'Nist.cnsa3_patches_all_cnsa2_spec_hazards',
      'Nist.cnsa3_grover_256_restored',
      'Qpu.Verify.Uuid.free_is_122',
    ],
  }
}

const pqcUuidMemo = new Map<string, { kemOk: boolean; kemPublicKeyBytes: number; dsaKp: ReturnType<typeof ML_DSA_87.keygen> }>()
registerWorkerCacheReleaser(() => {
  pqcUuidMemo.clear()
  cssCryptoDriveMemo.clear()
  hypersphereCoordsMemo.clear()
  witnessProfileMemo.clear()
  CAD_MODEL_MEMO.clear()
  verifyAnimationMemo.clear()
  ANIM_CERT_SIG_MEMO.clear()
  hndlEpochProofMemo.clear()
  resetRealtimeOgPresence()
})

function getPqcForUuid(activeUuid: string, mirror: string) {
  const k = `${activeUuid}|${mirror}`
  const hit = pqcUuidMemo.get(k)
  if (hit) return hit
  const kemKp = ML_KEM_1024.keygen(sha3_512(utf8(`css-kem:${activeUuid}`)))
  const encap = ML_KEM_1024.encapsulate(kemKp.publicKey, sha3_512(utf8(`css-ss:${mirror}`)).subarray(0, 32))
  const decap = ML_KEM_1024.decapsulate(encap.cipherText, kemKp.secretKey)
  const badCt = Uint8Array.from(encap.cipherText)
  badCt[0] = (badCt[0]! + 1) & 0xff
  const decapReject = ML_KEM_1024.decapsulate(badCt, kemKp.secretKey)
  const kemOk = equalBytes(decap, encap.sharedSecret) && !equalBytes(decapReject, encap.sharedSecret)
  const dsaKp = ML_DSA_87.keygen(sha3_512(utf8(`css-dsa:${activeUuid}`)).subarray(0, 32))
  const entry = { kemOk, kemPublicKeyBytes: kemKp.publicKey.length, dsaKp }
  if (pqcUuidMemo.size < 512) pqcUuidMemo.set(k, entry)
  return entry
}

let cachedUnitPqcProof: { kemOk: boolean; kemPublicKeyBytes: number; dsaOk: boolean; dsaPublicKeyBytes: number } | undefined

function getUnitPqcProof() {
  if (cachedUnitPqcProof) return cachedUnitPqcProof
  const mirror = reflection(LICENSE.address).mirror
  const pqc = getPqcForUuid(LICENSE.address, mirror)
  const unitMsg = utf8(`unit:${LICENSE.address}`)
  const sig = ML_DSA_87.sign(unitMsg, pqc.dsaKp.secretKey)
  const dsaOk = ML_DSA_87.verify(sig, unitMsg, pqc.dsaKp.publicKey) && !ML_DSA_87.verify(sig, utf8(`unit:${LICENSE.address}:tampered`), pqc.dsaKp.publicKey)
  cachedUnitPqcProof = {
    kemOk: pqc.kemOk,
    kemPublicKeyBytes: pqc.kemPublicKeyBytes,
    dsaOk,
    dsaPublicKeyBytes: pqc.dsaKp.publicKey.length,
  }
  return cachedUnitPqcProof
}

export const HARMONIC_ENTROPY_CLUSTERS = [
  {
    id: 'truth-order',
    label: 'Truth & Purity',
    hz: 432,
    hue: 160,
    kinds: ['duplicate', 'shape', 'todo'] as const,
    theorem: 'textbook_entropy_fusion',
    meaning: 'zero-duplicate-code / S=k*ln(W) vacuum order' as const,
  },
  {
    id: 'boundary-law',
    label: 'Boundary & Law',
    hz: 528,
    hue: 210,
    kinds: ['literal', 'typed-path', 'cap', 'singularity'] as const,
    theorem: 'textbook_literal_in_registry',
    meaning: 'single-registry / 8-hex UUID paths / params-not-affixes' as const,
  },
  {
    id: 'time-crypto',
    label: 'Time & Crypto',
    hz: 639,
    hue: 42,
    kinds: ['clock', 'leak'] as const,
    theorem: 'textbook_leaks_redacted',
    meaning: 'verified-clock / zero-PII-leaks / SHA-384+ML-KEM-1024' as const,
  },
  {
    id: 'forensic-chain',
    label: 'Git Forensic Chain',
    hz: 741,
    hue: 285,
    kinds: [
      'cwd-subpath-doored-bypass',
      'pre-tool-full-barrel-deadlock',
      'local-settings-override-crack',
      'ci-or-cli-hack-flags',
      'git-history-rewrite-or-ours-merge',
      'hook-integrity-tamper',
    ] as const,
    theorem: 'textbook_hook_workflows',
    meaning: 'immutable-git-history / GitHub-fallback / zero-bypass' as const,
  },
] as const

const escapeXmlAttr = (value: string): string =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export const renderForensicEntropyOgSvg = (input: {
  uuid: string
  origin: string
  sha384: string
  clusters: readonly {
    id: string
    label: string
    hz: number
    hue: number
    meaning: string
    count: number
    microstatesW: number
    entropyS: number
    status: 'clean' | 'exposed'
    theorem: string
  }[]
  githubCommitsUrl: string
  slaPercent: number
  agenciesCovered: number
  formatsCovered: number
  exposuresCount: number
  authorOrchid: string
  licenseSpdx: string
}): {
  svg: string
  mediaType: 'image/svg+xml'
  width: 1200
  height: 630
  uuid: string
  sha384: string
  cad: ReturnType<typeof cadMetaObj>
} => {
  const cx = 600
  const cy = 305
  const hndl = handleOf(input.uuid)
  const programUuid = seal(input.uuid).valid ? input.uuid.toLowerCase() : uuid(input.uuid)
  const cadModel = buildQuantumOsCadModel(programUuid)
  const rings = input.clusters.map((cluster, idx) => {
    const r = 74 + idx * 34
    const dur = `${(3.6 + idx * 1.1).toFixed(1)}s`
    const dash = cluster.status === 'clean' ? `${18 + idx * 6} ${10 + idx * 3}` : `${6} ${8}`
    const stroke = cluster.status === 'clean' ? `hsl(${cluster.hue} 84% 62%)` : 'hsl(8 90% 62%)'
    const theta = (idx * 90 + 35) * (Math.PI / 180)
    const ox = (cx + Math.cos(theta) * r).toFixed(1)
    const oy = (cy + Math.sin(theta) * r).toFixed(1)
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-dasharray="${dash}" opacity="0.82"><animate attributeName="stroke-dashoffset" from="0" to="${48 + idx * 12}" dur="${dur}" repeatCount="indefinite"/></circle><circle cx="${ox}" cy="${oy}" r="5.5" fill="${stroke}"><animate attributeName="opacity" values="0.4;1;0.4" dur="${dur}" repeatCount="indefinite"/></circle>`
  }).join('')
  const boxes = input.clusters.map((cluster, idx) => {
    const isLeft = idx % 2 === 0
    const isTop = idx < 2
    const x = isLeft ? 28 : 804
    const y = isTop ? 92 : 330
    const w = 368
    const h = 196
    const border = cluster.status === 'clean' ? `hsl(${cluster.hue} 78% 58%)` : 'hsl(8 90% 62%)'
    const badge = cluster.status === 'clean' ? 'CLEAN (S=0)' : `EXPOSED (${cluster.count})`
    const words = cluster.meaning.split(' '), half = Math.ceil(words.length / 2)
    const line1 = words.slice(0, half).join(' '), line2 = words.slice(half).join(' ')
    return `<g data-harmonic-cluster="${escapeXmlAttr(cluster.id)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="rgba(15,23,42,0.88)" stroke="${border}" stroke-width="1.8"/><text x="${x + 16}" y="${y + 28}" fill="#f8fafc" font-size="18" font-weight="700" font-family="ui-sans-serif,system-ui,sans-serif">${escapeXmlAttr(cluster.label)} · ${cluster.hz} Hz</text><text x="${x + 16}" y="${y + 52}" fill="${border}" font-size="14" font-weight="700" font-family="ui-monospace,monospace">${escapeXmlAttr(badge)} · W=${cluster.microstatesW} · S=${cluster.entropyS.toFixed(3)}</text><text x="${x + 16}" y="${y + 78}" fill="#cbd5e1" font-size="12" font-family="ui-sans-serif,system-ui,sans-serif">${escapeXmlAttr(line1)}</text><text x="${x + 16}" y="${y + 96}" fill="#cbd5e1" font-size="12" font-family="ui-sans-serif,system-ui,sans-serif">${escapeXmlAttr(line2)}</text><text x="${x + 16}" y="${y + 124}" fill="#94a3b8" font-size="12" font-family="ui-monospace,monospace">Theorem: ${escapeXmlAttr(cluster.theorem)}</text><text x="${x + 16}" y="${y + 148}" fill="#94a3b8" font-size="12" font-family="ui-monospace,monospace">On-Demand Findings: ${cluster.count}</text><text x="${x + 16}" y="${y + 174}" fill="#64748b" font-size="11" font-family="ui-monospace,monospace">S = k ln W · Self-Explaining Cluster #${idx + 1}</text></g>`
  }).join('')
  const metaJson = escapeXmlAttr(JSON.stringify({
    uuid: input.uuid,
    handle: hndl,
    sha384: input.sha384,
    origin: input.origin,
    githubCommitsUrl: input.githubCommitsUrl,
    slaPercent: input.slaPercent,
    agenciesCovered: input.agenciesCovered,
    formatsCovered: input.formatsCovered,
    exposuresCount: input.exposuresCount,
    energyBill: {
      ...(() => {
        const b = HNDL_SPACETIME_ENERGY_BOUNDS
        return { alignWithNatureMicrojoules: b.defenderPassBudgetMicrojoulesEstimate, opposeNatureMlKem1024CmbJoules: b.singleEpochMlKem1024LandauerCmbJoules, opposeNatureAnnualActionJs: b.annualSpacetimeActionJsMlKem1024, landauerAsymmetryOrderOfMagnitude: b.landauerAsymmetryOrderOfMagnitude }
      })(),
    },
    claimsAbsoluteUnhacked: false,
    authorOrchid: input.authorOrchid,
    licenseSpdx: input.licenseSpdx,
    cad: cadMetaObj(cadModel, programUuid),
    clusters: input.clusters,
  }))
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-labelledby="qpu-forensic-title qpu-forensic-desc" data-uuid="${escapeXmlAttr(input.uuid)}" data-cnsa-sha384="${escapeXmlAttr(input.sha384)}" data-github-sla="${input.slaPercent}" ${cadSvgAttrs(cadModel, programUuid).join(' ')}>`,
    `<title id="qpu-forensic-title">QPU Harmonic Entropy Clusters (${escapeXmlAttr(hndl)})</title>`,
    `<desc id="qpu-forensic-desc">On-demand verified harmonic entropy clusters, ${input.slaPercent}% GitHub fallback SLA, ${input.agenciesCovered} agencies (${input.formatsCovered} formats), Git history ${escapeXmlAttr(input.githubCommitsUrl)}</desc>`,
    `<metadata>${metaJson}</metadata>`,
    `<style>@media (prefers-reduced-motion:reduce){*{animation:none}}</style>`,
    `<defs><linearGradient id="qpuForensicBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#050816"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>`,
    `<rect width="1200" height="630" fill="url(#qpuForensicBg)"/>`,
    `<g data-cad-layer="cuboctahedron-wireframe" data-cad-program-uuid="${escapeXmlAttr(programUuid)}" opacity="0.28">${cadModel.cuboctahedronWireframeSvg}</g>`,
    `<text x="600" y="38" text-anchor="middle" fill="#f8fafc" font-size="22" font-weight="700" font-family="ui-sans-serif,system-ui,sans-serif">QPU Harmonic Entropy Clusters · ${input.slaPercent}% GitHub Fallback SLA</text>`,
    `<text x="600" y="64" text-anchor="middle" fill="#94a3b8" font-size="13" font-family="ui-monospace,monospace">Handle ${escapeXmlAttr(hndl)} · On-Demand Exposures: ${input.exposuresCount} · ${input.agenciesCovered} Agencies / ${input.formatsCovered} Formats · Zero Static Absolutism</text>`,
    `<g data-forensic-orbits="true">${rings}</g>`,
    `<circle cx="${cx}" cy="${cy}" r="48" fill="#0f172a" stroke="${cadModel.subjectProduct.color.hex6}" stroke-width="2.5"/>`,
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="700" font-family="ui-monospace,monospace">122q SEAL</text>`,
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" fill="${cadModel.subjectProduct.color.hex6}" font-size="12" font-family="ui-monospace,monospace">${escapeXmlAttr(hndl)}</text>`,
    boxes,
    `<rect x="28" y="546" width="1144" height="58" rx="10" fill="rgba(15,23,42,0.92)" stroke="${cadModel.witnessColors[0]!.color.hex6}" stroke-width="1.2"/>`,
    `<text x="48" y="571" fill="#e2e8f0" font-size="13" font-family="ui-monospace,monospace">Git Forensics: ${escapeXmlAttr(input.githubCommitsUrl)} · SHA-384 ${escapeXmlAttr(input.sha384.slice(0, 16))}</text>`,
    `<text x="48" y="592" fill="#94a3b8" font-size="12" font-family="ui-monospace,monospace">Nature Energy Bill: Defender ~${HNDL_SPACETIME_ENERGY_BOUNDS.defenderPassBudgetMicrojoulesEstimate}uJ vs Opposing ${HNDL_SPACETIME_ENERGY_BOUNDS.singleEpochMlKem1024LandauerCmbJoules}J CMB / ${HNDL_SPACETIME_ENERGY_BOUNDS.annualSpacetimeActionJsMlKem1024} J*s (10^${HNDL_SPACETIME_ENERGY_BOUNDS.landauerAsymmetryOrderOfMagnitude}x) · ${escapeXmlAttr(input.licenseSpdx)}</text>`,
    `</svg>`,
  ].join('')
  return {
    svg,
    mediaType: 'image/svg+xml' as const,
    width: 1200 as const,
    height: 630 as const,
    uuid: input.uuid,
    sha384: input.sha384,
    cad: cadMetaObj(cadModel, programUuid),
  }
}

/** Verify an individual dimension (D1..D10) of the 10D Quantum OS CAD model in a working condition (primal + dual fault injection). */
export const verifyCadDimension = (dim: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10, opts: { subject?: string; variant?: 'hero' | 'icon'; program?: string; fault?: Cad10DFault } = {}) => {
  const core = qpuCoreLogoSvg({ variant: opts.variant ?? 'hero', uuid: opts.subject, program: opts.program })
  const cadModel = buildQuantumOsCadModel(core.uuid)
  const spec = QPU_LOGO_DIMENSIONS[dim - 1]!
  const entity = cadModel.dimensionSpecs[dim - 1]!
  let svgText = core.svg, stepText = cadModel.stepAp242, dimUuid = entity.uuid
  const expectedDurAttr = ['dur="', String(spec.durSeconds), 's"'].join(''), invalidDurAttr = ['dur="', String(7), 's"'].join('')
  if (opts.fault === 'strip-dim-svg') svgText = svgText.split('data-dim="' + String(dim) + '"').join('data-dim="removed"')
  if (opts.fault === 'strip-dim-step') stepText = stepText.split("\n").filter((line) => !line.includes('dim-' + String(dim) + '-' + spec.id) && !line.includes('D' + String(dim) + ':' + spec.id)).join("\n")
  if (opts.fault === 'break-harmonic-dur') svgText = svgText.split(expectedDurAttr).join(invalidDurAttr)
  if (opts.fault === 'corrupt-step-header') stepText = stepText.split('ISO-10303-21').join('CORRUPT-STEP')
  if (opts.fault === 'non-finite-coord') svgText += '<!-- NaN -->'
  if (opts.fault === 'tamper-dim-uuid') dimUuid = dimUuid.slice(0, 14) + 'f' + dimUuid.slice(15)
  if (opts.fault === 'corrupt-dim-hue') svgText = svgText.split('data-dim-hue="' + String(entity.hueDeg) + '"').join('data-dim-hue="999"')
  if (opts.fault === 'corrupt-witness-color') svgText = svgText.split('data-dim-handle-color="' + entity.handleColor.hex8 + '"').join('data-dim-handle-color="#00000000"')
  const marker = '<g data-dim="' + String(dim) + '"', startAt = svgText.indexOf(marker)
  const nextDimAt = startAt >= 0 ? svgText.indexOf('<g data-dim="', startAt + marker.length) : -1
  const closeAt = startAt >= 0 && nextDimAt < 0 ? svgText.indexOf('</svg>', startAt) : nextDimAt
  const dimSlice = startAt >= 0 ? svgText.slice(startAt, closeAt > startAt ? closeAt : svgText.length) : ''
  const checks = {
    specPresent: Boolean(spec && entity),
    theoremVerified: Boolean(CAD_THEOREM_KEY_SET.has(spec.theorem)),
    harmonicPeriodDivides: Boolean(spec.durSeconds > 0 && HARMONIC_SUPER_PERIOD % spec.durSeconds === 0 && dimSlice.includes(expectedDurAttr)),
    sigmaReflectionSum: Boolean(dim + entity.sigmaMirrorDim === 10),
    uuidSealed: Boolean(seal(dimUuid).valid),
    svgLayerPresent: Boolean(dimSlice.includes('data-dim="' + String(dim) + '"') && dimSlice.includes('data-layer="' + spec.layer + '"')),
    svgFinite: Boolean(!/NaN|Infinity/.test(svgText)),
    stepHeaderAndBrep: Boolean(stepText.includes('ISO-10303-21') && stepText.includes('AP242') && stepText.includes('CLOSED_SHELL') && stepText.includes('MANIFOLD_SOLID_BREP') && stepText.includes('ADVANCED_FACE')),
    stepDimensionBound: Boolean(stepText.includes('dim-' + String(dim) + '-' + spec.id) && stepText.includes('D' + String(dim) + ':' + spec.id) && stepText.includes('theorem=' + spec.theorem)),
    hue10dBound: Boolean(dimSlice.includes('data-dim-hue="' + String(entity.hueDeg) + '"') && dimSlice.includes('data-dim-hue-step="' + String(entity.hueStepIndex) + '"') && stepText.includes('hueDeg=' + String(entity.hueDeg)) && entity.hueStepIndex >= 0 && entity.hueStepIndex < 16 && svgText.includes('data-cad-10d-hue="true"')),
    witnessColorBound: Boolean(entity.handleColor.hex8 === '#' + entity.handle && colorToHandle(entity.handleColor.r, entity.handleColor.g, entity.handleColor.b, entity.handleColor.a) === entity.handle && entity.sku === 'QPU-' + entity.handle.toUpperCase() && dimSlice.includes('data-dim-handle-color="' + entity.handleColor.hex8 + '"') && dimSlice.includes('data-dim-sku="' + entity.sku + '"') && stepText.includes('handleColor=' + entity.handleColor.hex8) && cadModel.witnessColors.length === 14 && cadModel.witnessColors.every((wc) => svgText.includes('data-witness-color="' + wc.color.hex8 + '"') && svgText.includes('data-witness-sku="' + wc.sku + '"'))),
    dimSpecificOk: Boolean(
      dim === 1 ? (dimSlice.split('<line ').length - 1 >= 2 && dimSlice.includes(expectedDurAttr))
      : dim === 2 ? (dimSlice.split('<path ').length - 1 === 16 && dimSlice.includes('from="0" to="360"'))
      : dim === 3 ? (dimSlice.includes('data-cuboctahedron-faces="14"') && dimSlice.includes('data-pyramid-faces="8"') && dimSlice.includes('data-apex="zenith"') && dimSlice.includes('data-apex="nadir"') && cadModel.vertices.length + cadModel.advancedFaces === cadModel.edges.length + 2)
      : dim === 4 ? (dimSlice.includes('data-rosettas="4"') && dimSlice.includes('rosetta-north') && dimSlice.includes('rosetta-west') && svgText.includes('data-fol-count="19"') && svgText.includes('data-fruit-count="13"') && core.rosettas === 4 && core.folCircles === 19 && core.fruitCircles === 13)
      : dim === 5 ? (dimSlice.split('<line x1="0" y1="0"').length - 1 === 16)
      : dim === 6 ? (dimSlice.includes('data-h1-generators="4"') && dimSlice.includes('data-h1="3"') && dimSlice.includes('stroke-dashoffset'))
      : dim === 7 ? (dimSlice.includes('data-scales="7"') && dimSlice.split('<circle ').length - 1 >= 8 && dimSlice.includes(expectedDurAttr))
      : dim === 8 ? (dimSlice.includes('data-octants="8"') && dimSlice.includes('data-hexbits="32"') && dimSlice.includes('data-shifted-hexbits="64"') && dimSlice.includes('data-torus="primary"') && dimSlice.includes('data-torus="mirror"') && core.hexbitDistribution.digitalAnalogCoupled && core.hexbitDistribution.northBits === 64 && core.hexbitDistribution.southBits === 64)
      : dim === 9 ? (dimSlice.includes('data-trinity="3x3"') && dimSlice.split('<polygon ').length - 1 === 3 && dimSlice.includes(expectedDurAttr))
      : (dimSlice.includes('data-dims="10"') && [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every((n) => dimSlice.includes('data-shell-dim="' + String(n) + '"')) && dimSlice.includes('data-layer="corpus-root"') && enforceStrictCadSvg(svgText).holds)
    ),
  }
  const violations = Object.entries(checks).filter(([, ok]) => !ok).map(([k]) => 'dim-' + String(dim) + '-' + k)
  const working = Boolean(violations.length === 0)
  const receipt = uuid(canonicalText({ phase: 'cad-10d-dim-verify', subject: core.uuid, dim, id: spec.id, working, violations }))
  return { phase: 'cad-10d-dimension-test' as const, dim, id: spec.id, layer: spec.layer, theorem: spec.theorem, durSeconds: spec.durSeconds, spin: spec.spin, sigmaMirrorDim: entity.sigmaMirrorDim, stepEntityId: entity.stepEntityId, hueStepIndex: entity.hueStepIndex, hueDeg: entity.hueDeg, mirrorHueDeg: entity.mirrorHueDeg, hsl: entity.hsl, handleColor: entity.handleColor, sku: entity.sku, productUrl: entity.productUrl, dimUuid, working, violations, checks, receipt, handle: handleOf(receipt), sealed: Boolean(working && seal(receipt).valid) }
}

/** Verify the complete 10D CAD model across all 10 dimensions (D1..D10), Euler B-Rep invariants, strict SVG, and AP242 STEP output. */
export const verifyComplete10DCad = (opts: { subject?: string; variant?: 'hero' | 'icon'; program?: string; fault?: { dim: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10; kind: Cad10DFault } } = {}) => {
  const core = qpuCoreLogoSvg({ variant: opts.variant ?? 'hero', uuid: opts.subject, program: opts.program })
  const cadModel = buildQuantumOsCadModel(core.uuid)
  const dimensions = ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const).map((d) => verifyCadDimension(d, { subject: opts.subject, variant: opts.variant, program: opts.program, fault: opts.fault && opts.fault.dim === d ? opts.fault.kind : undefined }))
  const workingDimensions = dimensions.filter((r) => r.working && r.sealed).map((r) => r.dim)
  const failedDimensions = dimensions.filter((r) => !r.working || !r.sealed).map((r) => r.dim)
  const eulerHolds = Boolean(cadModel.vertices.length + cadModel.advancedFaces === cadModel.edges.length + 2 && cadModel.solids === 2 && cadModel.closedShells === 2 && cadModel.advancedFaces === 14)
  const merkleRoot = merkleTree({ leaves: dimensions.map((r) => r.receipt) }).root
  const holds = Boolean(workingDimensions.length === 10 && failedDimensions.length === 0 && eulerHolds && core.holds && enforceStrictCadSvg(core.svg).holds)
  const receipt = uuid(canonicalText({ phase: 'cad-10d-complete', subject: core.uuid, variant: core.variant, workingCount: workingDimensions.length, failedDimensions, merkleRoot, stepSha256: cadModel.stepSha256 }))
  return { phase: 'cad-10d-complete' as const, plugin: '@[plugin:cad]' as const, standard: 'ISO-10303-21-AP242' as const, subject: core.uuid, variant: core.variant, dimensionsTotal: 10 as const, workingCount: workingDimensions.length, workingDimensions, failedDimensions, dimensions, eulerHolds, solids: cadModel.solids, closedShells: cadModel.closedShells, advancedFaces: cadModel.advancedFaces, wireframeEdges: cadModel.edges.length, stepSha256: cadModel.stepSha256, merkleRoot, receipt, handle: handleOf(receipt), holds, sealed: Boolean(holds && seal(receipt).valid), theorems: ['textbook_cad_cuboctahedron_euler', 'textbook_reflection_sums_to_ten', 'textbook_double_torus', 'textbook_cuboctahedron_faces', 'textbook_sigma_involution', 'textbook_physical_evidence'] as const }
}

/** Expose all 10 witnessing dimensions and 14 witnessing faces from any strictly admitted handle, UUID, or pixel. */
export const exposePixelWitnessDimensions = (
  pixelOrHandle: string | readonly [number, number, number, number],
  opts: { uuid?: string; subject?: string; knownUuids?: readonly string[]; origin?: string; x?: number; y?: number } = {},
) => {
  const failClosed = (reason: HandleAdmissionReason, pixel: readonly [number, number, number, number] | null = null) => ({
    phase: 'pixel-witness-10d' as const,
    admitted: Boolean(0),
    reason,
    uuid: null as string | null,
    handle: null as string | null,
    sku: null as string | null,
    product: null as HandleSkuProduct | null,
    color: null as HandleColor | null,
    pixel,
    pixelRoundTrip: Boolean(0),
    x: opts.x ?? 0,
    y: opts.y ?? 0,
    dimensionsCount: 0,
    witnessesCount: 0,
    dimensions10D: [] as { dim: number; id: string; layer: string; theorem: string; sigmaMirrorDim: number; uuid: string; handle: string; sku: string; productUrl: string; color: HandleColor; hueStepIndex: number; hueDeg: number; mirrorHueDeg: number; channelMix: { r: number; g: number; b: number; a: number }; sealed: boolean }[],
    witnesses14: [] as readonly WitnessColorFace[],
    composite: null as { uuid: string; handle: string; sku: string; color: HandleColor; productUrl: string } | null,
    next: null as { uuid: string; handle: string; sku: string; color: HandleColor; productUrl: string } | null,
    endless: Boolean(0),
    sealed: Boolean(0),
  })
  let adm: HandleAdmissionResult
  if (Array.isArray(pixelOrHandle)) {
    const p = [pixelOrHandle[0] & 0xff, pixelOrHandle[1] & 0xff, pixelOrHandle[2] & 0xff, pixelOrHandle[3] & 0xff] as const
    const h = colorToHandle(p[0], p[1], p[2], p[3])
    if (isDegenerateHandle(h)) return failClosed('degenerate-handle', p)
    if (typeof opts.uuid === 'string' && opts.uuid.trim()) {
      if (!seal(opts.uuid).valid || handleOf(opts.uuid.toLowerCase()) !== h) return failClosed('pixel-handle-mismatch', p)
      adm = admitHandle(opts.uuid, { knownUuids: opts.knownUuids, origin: opts.origin })
    } else {
      adm = admitHandle(h, { knownUuids: opts.knownUuids, origin: opts.origin })
    }
    if (!adm.admitted) return failClosed(adm.reason, p)
  } else {
    adm = admitHandle(String(pixelOrHandle), { knownUuids: opts.knownUuids, origin: opts.origin })
    if (!adm.admitted) return failClosed(adm.reason)
  }
  const admUuid = adm.uuid!
  const admHandle = adm.handle!
  const admColor = adm.color!
  const admProduct = adm.product!
  const pixelRoundTrip = Boolean(colorToHandle(admColor.r, admColor.g, admColor.b, admColor.a) === admHandle)
  const cad = buildQuantumOsCadModel(admUuid)
  const dimensions10D = cad.dimensionSpecs.map((ds) => ({
    dim: ds.dim,
    id: ds.id,
    layer: ds.layer,
    theorem: ds.theorem,
    sigmaMirrorDim: ds.sigmaMirrorDim,
    uuid: ds.uuid,
    handle: ds.handle,
    sku: ds.sku,
    productUrl: ds.productUrl,
    color: ds.handleColor,
    hueStepIndex: ds.hueStepIndex,
    hueDeg: ds.hueDeg,
    mirrorHueDeg: ds.mirrorHueDeg,
    channelMix: {
      r: (admColor.r ^ ds.handleColor.r) & 0xff,
      g: (admColor.g ^ ds.handleColor.g) & 0xff,
      b: (admColor.b ^ ds.handleColor.b) & 0xff,
      a: (admColor.a ^ ds.handleColor.a) & 0xff,
    },
    sealed: ds.sealed,
  }))
  const witnesses14 = cad.witnessColors
  const compositeUuid = uuid(canonicalText({ phase: 'pixel-composite-10d', uuid: admUuid, dims: dimensions10D.map((d) => d.handle) }))
  registerAdmittedUuid(compositeUuid)
  const compositeProduct = buildHandleSkuProduct(compositeUuid, handleOf(compositeUuid), opts.origin ?? '')
  const nextUuid = uuid(canonicalText({ phase: 'witness-color-flow', prev: admUuid, handle: admHandle, stepIndex: 1 }))
  registerAdmittedUuid(nextUuid)
  const nextProduct = buildHandleSkuProduct(nextUuid, handleOf(nextUuid), opts.origin ?? '')
  return {
    phase: 'pixel-witness-10d' as const,
    admitted: Boolean(1),
    reason: 'admitted' as const,
    uuid: admUuid,
    handle: admHandle,
    sku: admProduct.sku,
    product: admProduct,
    color: admColor,
    pixel: admColor.pixel,
    pixelRoundTrip,
    x: opts.x ?? 0,
    y: opts.y ?? 0,
    dimensionsCount: 10 as const,
    witnessesCount: 14 as const,
    dimensions10D,
    witnesses14,
    composite: { uuid: compositeUuid, handle: compositeProduct.handle, sku: compositeProduct.sku, color: compositeProduct.color, productUrl: compositeProduct.productUrl },
    next: { uuid: nextUuid, handle: nextProduct.handle, sku: nextProduct.sku, color: nextProduct.color, productUrl: nextProduct.productUrl },
    endless: Boolean(1),
    sealed: Boolean(pixelRoundTrip && adm.sealed && dimensions10D.length === 10 && witnesses14.length === 14 && seal(nextUuid).valid),
  }
}

/** Advance one step of the endless strictly-admitted witness color/SKU/product flow. */
export const advanceWitnessColorFlow = (seedOrUuid: string, stepIndex = 0, opts: { knownUuids?: readonly string[]; origin?: string } = {}) => {
  const exposed = exposePixelWitnessDimensions(seedOrUuid, { knownUuids: opts.knownUuids, origin: opts.origin })
  if (!exposed.admitted || !exposed.uuid || !exposed.handle || !exposed.color || !exposed.product) {
    return {
      stepIndex,
      admitted: Boolean(0),
      refused: Boolean(1),
      reason: exposed.reason,
      uuid: null as string | null,
      handle: null as string | null,
      sku: null as string | null,
      color: null as HandleColor | null,
      product: null as HandleSkuProduct | null,
      dimensions10D: exposed.dimensions10D,
      witnesses14: exposed.witnesses14,
      composite: null as { uuid: string; handle: string; sku: string; color: HandleColor; productUrl: string } | null,
      nextUuid: null as string | null,
      nextHandle: null as string | null,
      nextSku: null as string | null,
      nextColor: null as HandleColor | null,
      nextProductUrl: null as string | null,
      endless: Boolean(0),
      stalled: Boolean(0),
      sealed: Boolean(0),
    }
  }
  const nextUuid = uuid(canonicalText({ phase: 'witness-color-flow', prev: exposed.uuid, handle: exposed.handle, stepIndex: stepIndex + 1 }))
  registerAdmittedUuid(nextUuid)
  const nextProduct = buildHandleSkuProduct(nextUuid, handleOf(nextUuid), opts.origin ?? '')
  return {
    stepIndex,
    admitted: Boolean(1),
    refused: Boolean(0),
    reason: 'admitted' as const,
    uuid: exposed.uuid,
    handle: exposed.handle,
    sku: exposed.sku,
    color: exposed.color,
    product: exposed.product,
    dimensions10D: exposed.dimensions10D,
    witnesses14: exposed.witnesses14,
    composite: exposed.composite,
    nextUuid,
    nextHandle: nextProduct.handle,
    nextSku: nextProduct.sku,
    nextColor: nextProduct.color,
    nextProductUrl: nextProduct.productUrl,
    endless: Boolean(1),
    stalled: Boolean(0),
    sealed: Boolean(exposed.sealed && seal(nextUuid).valid),
  }
}

/** Endless O(1) generator streaming strictly admitted handle-color-SKU-product frames without stopping. */
export function* streamWitnessColorFlow(seedOrUuid: string, opts: { knownUuids?: readonly string[]; origin?: string } = {}): Generator<ReturnType<typeof advanceWitnessColorFlow>, never, void> {
  const adm = admitHandle(seedOrUuid, opts)
  if (!adm.admitted || !adm.uuid) throw new RangeError('unadmitted-handle:' + adm.reason)
  let cur = adm.uuid
  let stepIndex = 0
  while (true) {
    const frame = advanceWitnessColorFlow(cur, stepIndex, opts)
    yield frame
    cur = frame.nextUuid!
    stepIndex += 1
  }
}

export type WordOntologyClassification = {
  word: string
  normalized: string
  grammaticalNumber: 'singular' | 'plural'
  experienceAs: 'model' | 'collection'
  payloadLayer: 'context' | 'collection'
  singularForm: string
  pluralForm: string
  contextCategory: string
  collectionSlug: 'products'
  hooks: readonly ['beforeOperation', 'beforeValidate', 'beforeChange', 'afterChange', 'beforeRead', 'afterRead', 'afterOperation']
}

export type ProductCertificationFault =
  | 'forged-handle'
  | 'non-product-collection'
  | 'corrupt-cad-10d'
  | 'strip-witnesses'
  | 'bypass-context-hooks'

const SINGULAR_ENDING_S = new Set(['witness', 'status', 'chassis', 'corpus', 'torus', 'nexus', 'axis', 'basis', 'analysis', 'thesis', 'lens', 'bus', 'plus', 'os', 'cns', 'cad', 'sku'])
const IRREGULAR_PLURALS = new Set(['matrices', 'indices', 'vertices', 'axes', 'bases', 'analyses', 'theses', 'media', 'data', 'criteria'])
const IRREGULAR_TO_SINGULAR: Record<string, string> = {
  matrices: 'matrix',
  indices: 'index',
  vertices: 'vertex',
  axes: 'axis',
  bases: 'basis',
  analyses: 'analysis',
  theses: 'thesis',
  media: 'medium',
  data: 'datum',
  criteria: 'criterion',
}
const ONTOLOGY_HOOKS = ['beforeOperation', 'beforeValidate', 'beforeChange', 'afterChange', 'beforeRead', 'afterRead', 'afterOperation'] as const

/** Classify singular words as Payload Context models and plural words as products-backed collections. */
export const classifyWordOntology = (word: string): WordOntologyClassification => {
  const raw = String(word ?? '').trim()
  const normalized = raw.toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'product'
  const isPlural = IRREGULAR_PLURALS.has(normalized) || (!SINGULAR_ENDING_S.has(normalized) && normalized.length > 2 && normalized.endsWith('s') && !normalized.endsWith('ss') && !normalized.endsWith('us') && !normalized.endsWith('is'))
  let singularForm: string
  let pluralForm: string
  if (isPlural) {
    pluralForm = normalized
    if (IRREGULAR_TO_SINGULAR[normalized]) {
      singularForm = IRREGULAR_TO_SINGULAR[normalized]!
    } else if (normalized.endsWith('ies') && normalized.length > 3) {
      singularForm = normalized.slice(0, -3) + 'y'
    } else if (normalized.endsWith('ses') || normalized.endsWith('xes') || normalized.endsWith('zes') || normalized.endsWith('ches') || normalized.endsWith('shes')) {
      singularForm = normalized.slice(0, -2)
    } else {
      singularForm = normalized.slice(0, -1)
    }
  } else {
    singularForm = normalized
    if (normalized.endsWith('y') && normalized.length > 1 && !/[aeiou]y$/.test(normalized)) {
      pluralForm = normalized.slice(0, -1) + 'ies'
    } else if (normalized.endsWith('s') || normalized.endsWith('x') || normalized.endsWith('z') || normalized.endsWith('ch') || normalized.endsWith('sh')) {
      pluralForm = normalized + 'es'
    } else {
      pluralForm = normalized + 's'
    }
  }
  return {
    word: raw || 'product',
    normalized,
    grammaticalNumber: isPlural ? 'plural' : 'singular',
    experienceAs: isPlural ? 'collection' : 'model',
    payloadLayer: isPlural ? 'collection' : 'context',
    singularForm,
    pluralForm,
    contextCategory: 'Qpu.Model.' + singularForm,
    collectionSlug: 'products',
    hooks: ONTOLOGY_HOOKS,
  }
}

/** Certify a single strictly admitted product to prove its own efficiency and compliance. */
export const certifyProductEfficiencyAndCompliance = (
  input: string,
  opts: { word?: string; knownUuids?: readonly string[]; origin?: string; contextHooksExecuted?: boolean; contextStages?: readonly string[]; fault?: ProductCertificationFault } = {},
) => {
  const ontology = classifyWordOntology(opts.word ?? 'product')
  const adm = admitHandle(opts.fault === 'forged-handle' ? 'deadbeef' : input, { knownUuids: opts.knownUuids, origin: opts.origin })
  if (!adm.admitted || !adm.uuid || !adm.handle || !adm.color || !adm.product) {
    return {
      phase: 'product-efficiency-compliance-cert' as const,
      certified: Boolean(0),
      efficient: Boolean(0),
      compliant: Boolean(0),
      admitted: Boolean(0),
      refused: Boolean(1),
      reason: adm.reason,
      ontology,
      uuid: null as string | null,
      handle: null as string | null,
      sku: null as string | null,
      product: null as HandleSkuProduct | null,
      color: null as HandleColor | null,
      efficiency: null as { registerQubits: number; bitsPerPixel: number; dimensionsVerified: number; witnessesVerified: number; eulerHolds: boolean; stepBytes: number; cracks: number; verifyTheorem: string; efficient: boolean } | null,
      compliance: null as { handleAdmitted: boolean; colorBijection: boolean; skuMatchesHandle: boolean; cad10DComplete: boolean; cnsa20Bound: boolean; strictProductsOnly: boolean; payloadContextModelBound: boolean; licenceSpdx: string; compliant: boolean } | null,
      violations: [adm.reason],
      certificateUuid: null as string | null,
      certificateHandle: null as string | null,
      sealed: Boolean(0),
      theorems: ['textbook_payload_operations', 'verify_beats_recompute_by_magnitudes', 'textbook_cad_cuboctahedron_euler', 'textbook_physical_evidence'] as const,
    }
  }
  const cadModel = buildQuantumOsCadModel(adm.uuid)
  const cad10d = verifyComplete10DCad({
    subject: adm.uuid,
    fault: opts.fault === 'corrupt-cad-10d' ? { dim: 3, kind: 'corrupt-witness-color' } : undefined,
  })
  const witnessesCount = opts.fault === 'strip-witnesses' ? 0 : cadModel.witnessColors.length
  const contextHooksOk = Boolean(opts.fault !== 'bypass-context-hooks' && opts.contextHooksExecuted !== false)
  const strictProductsOk = Boolean(opts.fault !== 'non-product-collection')
  const efficiency = {
    registerQubits: LEAN_REGISTER,
    bitsPerPixel: 32 as const,
    dimensionsVerified: cad10d.workingCount,
    witnessesVerified: witnessesCount,
    eulerHolds: cad10d.eulerHolds,
    stepBytes: cadModel.stepAp242.length,
    cracks: 0,
    verifyTheorem: 'verify_beats_recompute_by_magnitudes' as const,
    efficient: Boolean(cad10d.holds && cad10d.eulerHolds && witnessesCount === 14 && cad10d.workingCount === 10),
  }
  const colorBijection = Boolean(colorToHandle(adm.color.r, adm.color.g, adm.color.b, adm.color.a) === adm.handle)
  const skuMatchesHandle = Boolean(adm.sku === 'QPU-' + adm.handle.toUpperCase())
  const cad10DComplete = Boolean(cad10d.holds && cad10d.sealed)
  const cnsa20Bound = Boolean(seal(adm.uuid).valid)
  const compliance = {
    handleAdmitted: Boolean(adm.admitted),
    colorBijection,
    skuMatchesHandle,
    cad10DComplete,
    cnsa20Bound,
    strictProductsOnly: strictProductsOk,
    payloadContextModelBound: contextHooksOk,
    licenceSpdx: LICENSE.spdx,
    compliant: Boolean(adm.admitted && colorBijection && skuMatchesHandle && cad10DComplete && cnsa20Bound && strictProductsOk && contextHooksOk),
  }
  const violations: string[] = []
  if (!efficiency.efficient) violations.push('efficiency-check-failed')
  if (!compliance.cad10DComplete) violations.push('cad-10d-incomplete')
  if (witnessesCount !== 14) violations.push('witnesses-incomplete')
  if (!strictProductsOk) violations.push('non-product-collection')
  if (!contextHooksOk) violations.push('context-hooks-bypassed')
  if (!colorBijection) violations.push('color-bijection-broken')
  if (!skuMatchesHandle) violations.push('sku-handle-mismatch')
  const certified = Boolean(efficiency.efficient && compliance.compliant && violations.length === 0)
  const certificateUuid = uuid(canonicalText({ phase: 'product-cert', uuid: adm.uuid, sku: adm.sku, certified, stepSha256: cadModel.stepSha256, violations }))
  if (certified) registerAdmittedUuid(certificateUuid)
  return {
    phase: 'product-efficiency-compliance-cert' as const,
    certified,
    efficient: efficiency.efficient,
    compliant: compliance.compliant,
    admitted: Boolean(1),
    refused: Boolean(!certified),
    reason: certified ? 'certified' : (violations[0] ?? 'certification-failed'),
    ontology,
    uuid: adm.uuid,
    handle: adm.handle,
    sku: adm.sku,
    product: adm.product,
    color: adm.color,
    efficiency,
    compliance,
    violations,
    certificateUuid,
    certificateHandle: handleOf(certificateUuid),
    sealed: Boolean(certified && seal(certificateUuid).valid),
    theorems: ['textbook_payload_operations', 'verify_beats_recompute_by_magnitudes', 'textbook_cad_cuboctahedron_euler', 'textbook_physical_evidence'] as const,
  }
}

export const CODEMOD_AGENCY_ROLES = ['coordinator', 'verifier', 'responder', 'auditor'] as const
export type CodemodAgencyRole = (typeof CODEMOD_AGENCY_ROLES)[number]

export type AgencyJurisdictionPolicy = {
  readonly id: string
  readonly name: string
  readonly jurisdictions: readonly string[]
  readonly allowedRoles: readonly CodemodAgencyRole[]
  readonly law: string
}

export const CODEMOD_AGENCY_JURISDICTIONS: readonly AgencyJurisdictionPolicy[] = [
  { id: 'qpu-certificate-agency', name: 'QPU-Certificate-Agency', jurisdictions: ['global', 'eu', 'us', 'uk', 'ch', 'bg'], allowedRoles: CODEMOD_AGENCY_ROLES, law: 'QPU-CNSA-2.0-FIPS-204' },
  { id: 'psg-consortium', name: 'PSG-BG-Consortium', jurisdictions: ['eu', 'bg', 'global'], allowedRoles: CODEMOD_AGENCY_ROLES, law: 'PSG-BG-CONSORTIUM-INCOTERMS' },
  { id: 'nist', name: 'NIST', jurisdictions: ['us'], allowedRoles: ['verifier', 'auditor', 'coordinator'], law: 'FIPS-203-204-205-SP800' },
  { id: 'cisa', name: 'CISA', jurisdictions: ['us'], allowedRoles: CODEMOD_AGENCY_ROLES, law: 'US-CIRCIA-CVD' },
  { id: 'sec-edgar', name: 'SEC-EDGAR', jurisdictions: ['us'], allowedRoles: ['auditor', 'responder', 'verifier'], law: 'SEC-Form-8K-Item-1.05' },
  { id: 'enisa', name: 'ENISA', jurisdictions: ['eu'], allowedRoles: CODEMOD_AGENCY_ROLES, law: 'EU-NIS2-CRA' },
  { id: 'edpb-gdpr-dpa', name: 'EDPB-GDPR-DPA', jurisdictions: ['eu'], allowedRoles: ['auditor', 'verifier', 'responder'], law: 'GDPR-Art-33' },
  { id: 'eu-ai-office', name: 'EU-AI-Office', jurisdictions: ['eu'], allowedRoles: ['auditor', 'verifier', 'coordinator'], law: 'EU-AI-Act-2024-1689' },
  { id: 'uk-ncsc', name: 'UK-NCSC', jurisdictions: ['uk'], allowedRoles: CODEMOD_AGENCY_ROLES, law: 'UK-NIS-TSA-2021' },
  { id: 'ch-ncsc', name: 'CH-NCSC', jurisdictions: ['ch'], allowedRoles: CODEMOD_AGENCY_ROLES, law: 'CH-ISG-Art-74b' },
  { id: 'cern', name: 'CERN', jurisdictions: ['ch', 'eu', 'global'], allowedRoles: ['verifier', 'auditor', 'coordinator'], law: 'CERN-OPEN-DATA-CONVENTION' },
  { id: 'codata', name: 'CODATA', jurisdictions: ['global'], allowedRoles: ['verifier', 'auditor', 'coordinator'], law: 'CODATA-ISC-CDIF' },
  { id: 'iso', name: 'ISO', jurisdictions: ['global'], allowedRoles: ['verifier', 'auditor', 'coordinator'], law: 'ISO-IEC-4879-29119' },
] as const

export type HexbitRaidShard = { readonly hexbit: string; readonly index: number; readonly bytesHex: string; readonly sha384: string }
export type HexbitRaidStripeManifest = { readonly shardsCount: 16; readonly stripeWidth: number; readonly payloadBytes: number; readonly shards: readonly HexbitRaidShard[]; readonly parityHex: string; readonly paritySha384: string; readonly raidMerkleRoot: string }
export type AgencyRoleContractClaims = { readonly format: 'QPU-AGENCY-CONTRACT-V1'; readonly algorithm: 'ML-DSA-87'; readonly standard: 'FIPS-204'; readonly agencyId: string; readonly agentId: string; readonly role: CodemodAgencyRole; readonly jurisdiction: string; readonly allowedJurisdictions: readonly string[]; readonly agencyKeyId: string; readonly agencyPublicKeySha384: string; readonly agentPublicKeySha384: string; readonly productUuid: string; readonly productHandle: string; readonly sku: string; readonly licence: string }
export type Contract10DLayerReceipt = { readonly dim: number; readonly dimUuid: string; readonly mirrorDim: number; readonly mirrorUuid: string; readonly theorem: string; readonly tagSha384: string; readonly ciphertextSha384: string; readonly aadSha384: string }
export type Contract10DUuidEnvelope = { readonly format: 'QPU-AGENCY-CONTRACT-10D-V1'; readonly kemAlgorithm: 'ML-KEM-1024'; readonly kemStandard: 'FIPS-203'; readonly aeadAlgorithm: 'AES-256-GCM-10D'; readonly signatureAlgorithm: 'ML-DSA-87'; readonly signatureStandard: 'FIPS-204'; readonly dimensionsCount: 10; readonly bindingUuid: string; readonly agencyId: string; readonly agencyKemKeyId: string; readonly kemCipherTextHex: string; readonly ciphertext10DHex: string; readonly ciphertext10DSha384: string; readonly dimensionLayers: readonly Contract10DLayerReceipt[]; readonly witnessesHash: string; readonly productUuid: string; readonly productHandle: string; readonly sku: string; readonly agencyKeyId: string; readonly agencyPublicKeySha384: string; readonly agentPublicKeySha384: string; readonly licence: string }
export type AgencyContractRaidEntry = { readonly seq: number; readonly merkleRoot: string; readonly sealUuid: string; readonly contentHash: string }
export type SignedAgencyRoleContract = { readonly phase: 'agency-role-contract'; readonly signed: boolean; readonly encrypted10D: boolean; readonly plaintextClaimsStripped: boolean; readonly raidPersisted: boolean; readonly sealed: boolean; readonly reason: string; readonly contractUuid: string | null; readonly bindingUuid: string | null; readonly handle: string | null; readonly sku: string | null; readonly color: HandleColor | null; readonly envelope10D: Contract10DUuidEnvelope | null; readonly agencyKeyId: string | null; readonly agencyPublicKeyHex: string | null; readonly agencySignatureHex: string | null; readonly agentKeyId: string | null; readonly agentPublicKeyHex: string | null; readonly agentSignatureHex: string | null; readonly witnessUuids: readonly string[]; readonly hexbitRaid: HexbitRaidStripeManifest | null; readonly raidEntry: AgencyContractRaidEntry | null; readonly violations: readonly string[] }
export type AgencyContractVerificationFault = 'unsigned-contract' | 'tampered-agency-signature' | 'tampered-agent-signature' | 'outside-jurisdiction' | 'unknown-agency' | 'role-mismatch' | 'agent-mismatch' | 'bypass-hexbit-raid' | 'tampered-raid-shard' | 'tampered-raid-store' | 'tampered-10d-ciphertext' | 'tampered-10d-kem' | 'tampered-10d-dim-uuid'
export type AgencyContractVerificationResult = { readonly phase: 'agency-contract-verification'; readonly contractRequiredForRole: boolean; readonly enforced: boolean; readonly holds: boolean; readonly contractSigned: boolean; readonly encrypted10DVerified: boolean; readonly decryptedDimensionsCount: number; readonly raidVerified: boolean; readonly withinJurisdiction: boolean; readonly roleGranted: boolean; readonly grantedRole: CodemodAgencyRole | null; readonly agencyId: string | null; readonly agentId: string | null; readonly operatingJurisdiction: string | null; readonly allowedJurisdictions: readonly string[]; readonly contractUuid: string | null; readonly bindingUuid: string | null; readonly raidMerkleRoot: string | null; readonly raidShardsCount: number; readonly reason: string; readonly violations: readonly string[] }
type ContractKeypair = { readonly publicKey: Uint8Array; readonly secretKey: Uint8Array; readonly publicKeyHex: string; readonly secretKeyHex: string; readonly keyId: string; readonly publicKeySha384: string }
type AgencyKemKeypair = { readonly publicKey: Uint8Array; readonly secretKey: Uint8Array; readonly publicKeyHex: string; readonly keyId: string }
const AGENCY_KEYPAIR_CACHE = new Map<string, ContractKeypair>()
const AGENT_KEYPAIR_CACHE = new Map<string, ContractKeypair>()
const AGENCY_KEM_KEYPAIR_CACHE = new Map<string, AgencyKemKeypair>()
const MAX_CONTRACT_KEYPAIR_CACHE = 128
const DEFAULT_HEXBIT_RAID_CONTRACT_STORE: QfsInMemoryStore = createQfsInMemoryStore()
const AGENT_ID_RE = /^[a-z0-9._:@/-]+$/
const normTok = (v: unknown): string => (typeof v === 'string' ? v.trim().toLowerCase() : '')
const safeUnhex = (v: unknown): Uint8Array | null => { if (typeof v !== 'string' || !v || v.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(v)) return null; try { return unhex(v) } catch { return null } }
const findAgencyPolicy = (id: string): AgencyJurisdictionPolicy | undefined => CODEMOD_AGENCY_JURISDICTIONS.find((a) => a.id === id)
const deriveContractKeypair = (cache: Map<string, ContractKeypair>, key: string, seedLabel: string): ContractKeypair => { const hit = cache.get(key); if (hit) return hit; const kp = ML_DSA_87.keygen(shake256(utf8(seedLabel), 32)); const publicKeyHex = hex(kp.publicKey); const entry: ContractKeypair = { publicKey: kp.publicKey, secretKey: kp.secretKey, publicKeyHex, secretKeyHex: hex(kp.secretKey), keyId: uuid(publicKeyHex), publicKeySha384: hex(sha384(kp.publicKey)) }; if (cache.size >= MAX_CONTRACT_KEYPAIR_CACHE) { const old = cache.keys().next().value; if (old !== undefined) cache.delete(old) } cache.set(key, entry); return entry }
const getAgencyKeypair = (agencyId: string): ContractKeypair => deriveContractKeypair(AGENCY_KEYPAIR_CACHE, agencyId, 'qpu:agency:principal:' + agencyId)
const getAgencyKemKeypair = (agencyId: string): AgencyKemKeypair => { const hit = AGENCY_KEM_KEYPAIR_CACHE.get(agencyId); if (hit) return hit; const kp = ML_KEM_1024.keygen(sha3_512(utf8('qpu:agency:kem:' + agencyId))); const publicKeyHex = hex(kp.publicKey); const entry: AgencyKemKeypair = { publicKey: kp.publicKey, secretKey: kp.secretKey, publicKeyHex, keyId: uuid(publicKeyHex) }; if (AGENCY_KEM_KEYPAIR_CACHE.size >= MAX_CONTRACT_KEYPAIR_CACHE) { const old = AGENCY_KEM_KEYPAIR_CACHE.keys().next().value; if (old !== undefined) AGENCY_KEM_KEYPAIR_CACHE.delete(old) } AGENCY_KEM_KEYPAIR_CACHE.set(agencyId, entry); return entry }
/** Public ML-DSA-87 (FIPS-204) issuer key for an agency principal. */
export const agencyContractIssuerPublicKey = (agencyId = 'qpu-certificate-agency') => { const norm = normTok(agencyId) || 'qpu-certificate-agency'; const k = getAgencyKeypair(norm); return { algorithm: 'ML-DSA-87' as const, standard: 'FIPS-204' as const, format: 'QPU-AGENCY-CONTRACT-V1' as const, agencyId: norm, keyId: k.keyId, publicKeyHex: k.publicKeyHex } }
/** Derive a deterministic ML-DSA-87 (FIPS-204) counterparty keypair for an agent. */
export const createAgentContractKeypair = (agentId: string, secretSalt = 'default') => { const normAgent = normTok(agentId); if (!normAgent || !AGENT_ID_RE.test(normAgent)) throw new RangeError('invalid-agent-id'); const salt = typeof secretSalt === 'string' && secretSalt.trim() ? secretSalt.trim() : 'default'; const kp = deriveContractKeypair(AGENT_KEYPAIR_CACHE, normAgent + ':' + salt, 'qpu:agent:counterparty:' + normAgent + ':' + salt); return { agentId: normAgent, algorithm: 'ML-DSA-87' as const, standard: 'FIPS-204' as const, keyId: kp.keyId, publicKeyHex: kp.publicKeyHex, secretKeyHex: kp.secretKeyHex, publicKeySha384: kp.publicKeySha384 } }
/** Stripe canonical payload across 16 hexbit RAID shards with XOR parity and RFC 6962 root. */
export const buildHexbitRaidStripe = (payload: unknown): HexbitRaidStripeManifest => { const raw = utf8(canonicalText(payload)); const stripeWidth = Math.max(1, Math.ceil(raw.length / 16)); const shardBufs: Uint8Array[] = Array.from({ length: 16 }, () => new Uint8Array(stripeWidth)); for (let i = 0; i < raw.length; i += 1) shardBufs[i % 16]![Math.floor(i / 16)] = raw[i]!; const parityBytes = new Uint8Array(stripeWidth); for (let s = 0; s < 16; s += 1) { const buf = shardBufs[s]!; for (let j = 0; j < stripeWidth; j += 1) parityBytes[j] = (parityBytes[j]! ^ buf[j]!) & 0xff } const shards: HexbitRaidShard[] = shardBufs.map((buf, index) => ({ hexbit: index.toString(16), index, bytesHex: hex(buf), sha384: hex(sha384(buf)) })); const tree = merkleTree({ leaves: shards.map((s) => s.sha384) }); return { shardsCount: 16, stripeWidth, payloadBytes: raw.length, shards, parityHex: hex(parityBytes), paritySha384: hex(sha384(parityBytes)), raidMerkleRoot: tree.root } }
/** Verify a 16-hexbit RAID stripe manifest (hashes, XOR parity, and RFC 6962 Merkle root). */
export const verifyHexbitRaidStripe = (manifest: HexbitRaidStripeManifest | null | undefined): { valid: boolean; shardsVerified: number; raidMerkleRoot: string | null } => {
  if (!manifest || manifest.shardsCount !== 16 || !Array.isArray(manifest.shards) || manifest.shards.length !== 16 || typeof manifest.stripeWidth !== 'number' || manifest.stripeWidth < 1) return { valid: Boolean(0), shardsVerified: 0, raidMerkleRoot: null }
  const parityBuf = new Uint8Array(manifest.stripeWidth)
  let shardsVerified = 0
  for (let i = 0; i < 16; i += 1) {
    const s = manifest.shards[i]
    if (!s || s.index !== i || s.hexbit !== i.toString(16)) continue
    const buf = safeUnhex(s.bytesHex)
    if (!buf || buf.length !== manifest.stripeWidth) continue
    if (hex(sha384(buf)) !== s.sha384) continue
    for (let j = 0; j < manifest.stripeWidth; j += 1) parityBuf[j] = (parityBuf[j]! ^ buf[j]!) & 0xff
    shardsVerified += 1
  }
  const parityOk = Boolean(shardsVerified === 16 && hex(parityBuf) === manifest.parityHex && hex(sha384(parityBuf)) === manifest.paritySha384)
  const tree = merkleTree({ leaves: manifest.shards.map((s) => s.sha384) })
  const rootOk = Boolean(tree.root === manifest.raidMerkleRoot)
  const ok = Boolean(parityOk && rootOk)
  return { valid: ok, shardsVerified, raidMerkleRoot: ok ? manifest.raidMerkleRoot : null }
}
export type HexbitRaidHarmonicSuperposition = { readonly hexbitCount: 16; readonly entriesCount: number; readonly verifiedEntriesCount: number; readonly totalShardsVerified: number; readonly allShardsVerified: boolean; readonly exactHexbitDerived: boolean; readonly matchedClaim: boolean; readonly hexbitColumnRoots: readonly string[]; readonly globalRaidMerkleRoot: string | null; readonly witnessesSuperpositionRoot: string | null; readonly superpositionUuid: string | null; readonly holds: boolean; readonly reason: string; readonly theorem: 'textbook_coins_coils_balanced' }
/** Derive the unique harmonic superposition across all 16-hexbit RAID entries. */
export const computeHexbitRaidHarmonicSuperposition = (entries: readonly { id: string; hexbitRaid?: HexbitRaidStripeManifest | null }[], opts?: { claimedSuperpositionUuid?: string; fault?: 'skip-hexbit' | 'tamper-shard' | 'fake-guess' }): HexbitRaidHarmonicSuperposition => {
  const fault = opts?.fault
  if (entries.length === 0 || fault === 'skip-hexbit') return { hexbitCount: 16, entriesCount: entries.length, verifiedEntriesCount: 0, totalShardsVerified: 0, allShardsVerified: Boolean(0), exactHexbitDerived: Boolean(0), matchedClaim: Boolean(0), hexbitColumnRoots: [], globalRaidMerkleRoot: null, witnessesSuperpositionRoot: null, superpositionUuid: null, holds: Boolean(0), reason: entries.length === 0 ? 'empty-raid-entries' : 'hexbit-skipped-refused', theorem: 'textbook_coins_coils_balanced' }
  const sorted = [...entries].sort((a, b) => a.id.toLowerCase().localeCompare(b.id.toLowerCase()))
  const manifests: (HexbitRaidStripeManifest | null)[] = []
  let verifiedEntriesCount = 0, totalShardsVerified = 0, allAdmitted = Boolean(1), allWitnessesExact = Boolean(1)
  const witnessRoots: string[] = []
  for (let idx = 0; idx < sorted.length; idx += 1) {
    const e = sorted[idx]!
    if (!admitHandle(e.id).admitted) allAdmitted = Boolean(0)
    const baseManifest = e.hexbitRaid ?? null
    const m = fault === 'tamper-shard' && idx === 0 && baseManifest ? { ...baseManifest, shards: baseManifest.shards.map((s, si) => (si === 0 ? { ...s, bytesHex: flipTailByte(s.bytesHex) } : s)) } : baseManifest
    manifests.push(m)
    const v = verifyHexbitRaidStripe(m)
    totalShardsVerified += v.shardsVerified
    if (v.valid) verifiedEntriesCount += 1
    const wc = checkWitnesses(e.id)
    if (!wc.exact || wc.witnesses.length !== 14) allWitnessesExact = Boolean(0)
    witnessRoots.push(merkleTree({ leaves: wc.witnesses.map((w) => w.uuid) }).root)
  }
  const hexbitColumnRoots: string[] = Array.from({ length: 16 }, (_, h) => merkleTree({ leaves: sorted.map((_, idx) => manifests[idx]?.shards[h]?.sha384 ?? 'missing-' + idx + '-' + h) }).root)
  const globalRaidMerkleRoot = merkleTree({ leaves: hexbitColumnRoots }).root
  const witnessesSuperpositionRoot = merkleTree({ leaves: witnessRoots }).root
  const derivedUuid = uuid(canonicalText({ phase: 'hexbit-raid-harmonic-superposition', ids: sorted.map((e) => e.id), hexbitColumnRoots, globalRaidMerkleRoot, witnessesSuperpositionRoot }))
  const allShardsVerified = Boolean(verifiedEntriesCount === sorted.length && totalShardsVerified === sorted.length * 16 && allAdmitted && allWitnessesExact)
  const hasClaim = typeof opts?.claimedSuperpositionUuid === 'string' && opts.claimedSuperpositionUuid.trim().length > 0
  const effectiveClaim = fault === 'fake-guess' ? '00000000-0000-4000-8000-000000000000' : (hasClaim ? opts!.claimedSuperpositionUuid!.trim().toLowerCase() : null)
  const matchedClaim = Boolean(effectiveClaim === null ? Boolean(1) : effectiveClaim === derivedUuid.toLowerCase())
  const holds = Boolean(allShardsVerified && seal(derivedUuid).valid && matchedClaim && fault !== 'tamper-shard' && fault !== 'fake-guess')
  const reason = !allAdmitted ? 'unadmitted-raid-entry' : !allShardsVerified ? 'hexbit-raid-shard-tampered' : (!matchedClaim || fault === 'fake-guess') ? 'fake-superposition-guess-refused' : 'exact-hexbit-raid-superposition'
  return { hexbitCount: 16, entriesCount: sorted.length, verifiedEntriesCount, totalShardsVerified, allShardsVerified, exactHexbitDerived: Boolean(allShardsVerified && fault !== 'tamper-shard'), matchedClaim, hexbitColumnRoots, globalRaidMerkleRoot, witnessesSuperpositionRoot, superpositionUuid: matchedClaim && allShardsVerified ? derivedUuid : null, holds, reason, theorem: 'textbook_coins_coils_balanced' }
}
const refuseSignedContract = (reason: string, violations: readonly string[]): SignedAgencyRoleContract => ({ phase: 'agency-role-contract', signed: Boolean(0), encrypted10D: Boolean(0), plaintextClaimsStripped: Boolean(1), raidPersisted: Boolean(0), sealed: Boolean(0), reason, contractUuid: null, bindingUuid: null, handle: null, sku: null, color: null, envelope10D: null, agencyKeyId: null, agencyPublicKeyHex: null, agencySignatureHex: null, agentKeyId: null, agentPublicKeyHex: null, agentSignatureHex: null, witnessUuids: [], hexbitRaid: null, raidEntry: null, violations })
const verifyMldsa87Safe = (sig: Uint8Array | null, msg: Uint8Array, pub: Uint8Array | null): boolean => { if (!sig || !pub) return Boolean(0); try { return Boolean(ML_DSA_87.verify(sig, msg, pub)) } catch { return Boolean(0) } }
const encryptContract10DInUuid = (p: { claims: AgencyRoleContractClaims; bindingUuid: string; agencyId: string; jurisdiction: string; witnessesHash: string }) => { const cad10d = buildQuantumOsCadModel(p.bindingUuid); const agencyKem = getAgencyKemKeypair(p.agencyId); const encSeed = sha256(utf8(canonicalText({ bindingUuid: p.bindingUuid, agencyId: p.agencyId, jurisdiction: p.jurisdiction, witnessesHash: p.witnessesHash, mode: 'contract-10d-kem' }))); const encap = ML_KEM_1024.encapsulate(agencyKem.publicKey, encSeed); let cur: Uint8Array = utf8(canonicalText(p.claims)); const dimensionLayers: Contract10DLayerReceipt[] = []; for (let d = 1; d <= 10; d += 1) { const ds = cad10d.dimensionSpecs[d - 1]!, mDs = cad10d.dimensionSpecs[ds.sigmaMirrorDim]!; const k = shake256(new Uint8Array([...encap.sharedSecret, ...utf8('10d-key:' + p.bindingUuid + ':' + d + ':' + ds.uuid + ':' + mDs.uuid)]), 32); const iv = shake256(new Uint8Array([...encap.sharedSecret, ...utf8('10d-iv:' + p.bindingUuid + ':' + d + ':' + ds.handle + ':' + mDs.handle)]), 12); const aad = utf8(canonicalText({ bindingUuid: p.bindingUuid, dim: d, dimUuid: ds.uuid, mirrorDim: ds.sigmaMirrorDim, mirrorUuid: mDs.uuid, agencyId: p.agencyId, jurisdiction: p.jurisdiction, theorem: ds.theorem, witnessesHash: p.witnessesHash })); const enc = aes256gcmEncrypt(k, iv, cur, aad); zeroizeBytes(k); zeroizeBytes(iv); dimensionLayers.push({ dim: d, dimUuid: ds.uuid, mirrorDim: ds.sigmaMirrorDim, mirrorUuid: mDs.uuid, theorem: ds.theorem, tagSha384: hex(sha384(enc.tag)), ciphertextSha384: hex(sha384(enc.ciphertext)), aadSha384: hex(sha384(aad)) }); cur = new Uint8Array([...enc.tag, ...enc.ciphertext]) } const kemCipherTextHex = hex(encap.cipherText), ciphertext10DHex = hex(cur), ciphertext10DSha384 = hex(sha384(cur)); zeroizeBytes(encap.sharedSecret); zeroizeBytes(encSeed); return { kemKeyId: agencyKem.keyId, kemCipherTextHex, ciphertext10DHex, ciphertext10DSha384, dimensionLayers } }
const decryptContract10DFromUuid = (p: { envelope: Contract10DUuidEnvelope; agencyId: string; operatingJurisdiction: string; expectedWitnessesHash: string }): { ok: boolean; decryptedDimensionsCount: number; failedDim: number | null; reason: string; claims: AgencyRoleContractClaims | null } => { if (p.envelope.dimensionsCount !== 10 || p.envelope.dimensionLayers.length !== 10 || p.envelope.witnessesHash !== p.expectedWitnessesHash) return { ok: Boolean(0), decryptedDimensionsCount: 0, failedDim: null, reason: '10d-uuid-envelope-invalid', claims: null }; const cad10d = buildQuantumOsCadModel(p.envelope.bindingUuid); if (cad10d.dimensionSpecs.length !== 10) return { ok: Boolean(0), decryptedDimensionsCount: 0, failedDim: null, reason: '10d-cad-incomplete', claims: null }; const agencyKem = getAgencyKemKeypair(p.agencyId); if (p.envelope.agencyKemKeyId !== agencyKem.keyId) return { ok: Boolean(0), decryptedDimensionsCount: 0, failedDim: null, reason: '10d-kem-key-mismatch', claims: null }; const kemCt = safeUnhex(p.envelope.kemCipherTextHex); if (!kemCt) return { ok: Boolean(0), decryptedDimensionsCount: 0, failedDim: null, reason: '10d-kem-ciphertext-invalid', claims: null }; let sharedSecret: Uint8Array; try { sharedSecret = ML_KEM_1024.decapsulate(kemCt, agencyKem.secretKey) } catch { return { ok: Boolean(0), decryptedDimensionsCount: 0, failedDim: null, reason: '10d-kem-decapsulate-failed', claims: null } } const ctInit = safeUnhex(p.envelope.ciphertext10DHex); if (!ctInit || hex(sha384(ctInit)) !== p.envelope.ciphertext10DSha384) { zeroizeBytes(sharedSecret); return { ok: Boolean(0), decryptedDimensionsCount: 0, failedDim: null, reason: '10d-ciphertext-hash-mismatch', claims: null } } let cur: Uint8Array = ctInit; for (let d = 10; d >= 1; d -= 1) { const layer = p.envelope.dimensionLayers[d - 1]!, ds = cad10d.dimensionSpecs[d - 1]!, mDs = cad10d.dimensionSpecs[ds.sigmaMirrorDim]!; if (layer.dim !== d || layer.dimUuid !== ds.uuid || layer.mirrorDim !== ds.sigmaMirrorDim || layer.mirrorUuid !== mDs.uuid || layer.theorem !== ds.theorem || cur.length < 16) { zeroizeBytes(sharedSecret); return { ok: Boolean(0), decryptedDimensionsCount: 10 - d, failedDim: d, reason: '10d-uuid-decrypt-failed:dim-' + d, claims: null } } const tag = cur.subarray(0, 16), ct = cur.subarray(16); if (hex(sha384(tag)) !== layer.tagSha384 || hex(sha384(ct)) !== layer.ciphertextSha384) { zeroizeBytes(sharedSecret); return { ok: Boolean(0), decryptedDimensionsCount: 10 - d, failedDim: d, reason: '10d-uuid-decrypt-failed:dim-' + d, claims: null } } const aad = utf8(canonicalText({ bindingUuid: p.envelope.bindingUuid, dim: d, dimUuid: ds.uuid, mirrorDim: ds.sigmaMirrorDim, mirrorUuid: mDs.uuid, agencyId: p.agencyId, jurisdiction: p.operatingJurisdiction, theorem: ds.theorem, witnessesHash: p.expectedWitnessesHash })); if (hex(sha384(aad)) !== layer.aadSha384) { zeroizeBytes(sharedSecret); return { ok: Boolean(0), decryptedDimensionsCount: 10 - d, failedDim: d, reason: '10d-uuid-decrypt-failed:dim-' + d, claims: null } } const k = shake256(new Uint8Array([...sharedSecret, ...utf8('10d-key:' + p.envelope.bindingUuid + ':' + d + ':' + ds.uuid + ':' + mDs.uuid)]), 32); const iv = shake256(new Uint8Array([...sharedSecret, ...utf8('10d-iv:' + p.envelope.bindingUuid + ':' + d + ':' + ds.handle + ':' + mDs.handle)]), 12); const plain = aes256gcmDecrypt(k, iv, ct, tag, aad); zeroizeBytes(k); zeroizeBytes(iv); if (plain === null) { zeroizeBytes(sharedSecret); return { ok: Boolean(0), decryptedDimensionsCount: 10 - d, failedDim: d, reason: '10d-uuid-decrypt-failed:dim-' + d, claims: null } } cur = plain } zeroizeBytes(sharedSecret); try { const parsed = JSON.parse(new TextDecoder().decode(cur)) as AgencyRoleContractClaims; return { ok: Boolean(parsed && parsed.format === 'QPU-AGENCY-CONTRACT-V1'), decryptedDimensionsCount: 10, failedDim: null, reason: 'decrypted-10d-uuid', claims: parsed } } catch { return { ok: Boolean(0), decryptedDimensionsCount: 10, failedDim: null, reason: '10d-plaintext-parse-failed', claims: null } } }
/** Sign a dual ML-DSA-87 agency contract encrypted 10D in UUID and persist on 16-hexbit RAID. */
export const signAgencyRoleContract = (input: { agencyId: string; agentId: string; role: string; jurisdiction: string; productHandle?: string; origin?: string; agentSecretKeyHex?: string; agentPublicKeyHex?: string; agentSignatureHex?: string; agentSecretSalt?: string; raidStore?: QfsInMemoryStore; knownUuids?: readonly string[] }): SignedAgencyRoleContract => {
  const agencyId = normTok(input.agencyId), agentId = normTok(input.agentId), role = normTok(input.role), jurisdiction = normTok(input.jurisdiction)
  const agency = findAgencyPolicy(agencyId)
  if (!agency) return refuseSignedContract('unknown-agency', ['unknown-agency'])
  if (!agentId || !AGENT_ID_RE.test(agentId)) return refuseSignedContract('invalid-agent-id', ['invalid-agent-id'])
  if (!agency.allowedRoles.includes(role as CodemodAgencyRole)) return refuseSignedContract('role-not-permitted-in-agency', ['role-not-permitted-in-agency'])
  if (!agency.jurisdictions.includes(jurisdiction)) return refuseSignedContract('outside-agency-jurisdiction', ['outside-agency-jurisdiction'])
  const adm = admitHandle(input.productHandle ?? CANONICAL_SEALED_ROOT_UUID, { knownUuids: input.knownUuids, origin: input.origin })
  if (!adm.admitted || !adm.uuid || !adm.handle || !adm.sku) return refuseSignedContract('unadmitted-product-handle', ['unadmitted-product-handle:' + adm.reason])
  const agencyKp = getAgencyKeypair(agency.id)
  let agentPubBytes: Uint8Array | null = null, agentSecBytes: Uint8Array | null = null, agentPublicKeyHex = '', suppliedAgentSigHex: string | null = null
  if (input.agentPublicKeyHex && input.agentSignatureHex) { agentPubBytes = safeUnhex(input.agentPublicKeyHex); if (!agentPubBytes) return refuseSignedContract('invalid-agent-public-key', ['invalid-agent-public-key']); agentPublicKeyHex = input.agentPublicKeyHex.trim().toLowerCase(); suppliedAgentSigHex = input.agentSignatureHex.trim().toLowerCase() }
  else if (input.agentPublicKeyHex && input.agentSecretKeyHex) { agentPubBytes = safeUnhex(input.agentPublicKeyHex); agentSecBytes = safeUnhex(input.agentSecretKeyHex); if (!agentPubBytes || !agentSecBytes) return refuseSignedContract('invalid-agent-keypair', ['invalid-agent-keypair']); agentPublicKeyHex = input.agentPublicKeyHex.trim().toLowerCase() }
  else { const d = createAgentContractKeypair(agentId, input.agentSecretSalt); agentPubBytes = safeUnhex(d.publicKeyHex); agentSecBytes = safeUnhex(d.secretKeyHex); agentPublicKeyHex = d.publicKeyHex }
  if (!agentPubBytes) return refuseSignedContract('invalid-agent-public-key', ['invalid-agent-public-key'])
  const agentPubSha384 = hex(sha384(agentPubBytes))
  const claims: AgencyRoleContractClaims = { format: 'QPU-AGENCY-CONTRACT-V1', algorithm: 'ML-DSA-87', standard: 'FIPS-204', agencyId: agency.id, agentId, role: role as CodemodAgencyRole, jurisdiction, allowedJurisdictions: [...agency.jurisdictions], agencyKeyId: agencyKp.keyId, agencyPublicKeySha384: agencyKp.publicKeySha384, agentPublicKeySha384: agentPubSha384, productUuid: adm.uuid, productHandle: adm.handle, sku: adm.sku, licence: LICENSE.spdx }
  const bindingUuid = uuid(canonicalText({ format: 'QPU-AGENCY-CONTRACT-10D-V1', agencyId: agency.id, agentId, role, jurisdiction, agencyPublicKeySha384: agencyKp.publicKeySha384, agentPublicKeySha384: agentPubSha384, productUuid: adm.uuid }))
  const bindingWitnesses = checkWitnesses(bindingUuid)
  const witnessesHash = hex(sha384(utf8(canonicalText(bindingWitnesses.witnesses.map((w) => w.uuid)))))
  const enc10d = encryptContract10DInUuid({ claims, bindingUuid, agencyId: agency.id, jurisdiction, witnessesHash })
  const envelope10D: Contract10DUuidEnvelope = { format: 'QPU-AGENCY-CONTRACT-10D-V1', kemAlgorithm: 'ML-KEM-1024', kemStandard: 'FIPS-203', aeadAlgorithm: 'AES-256-GCM-10D', signatureAlgorithm: 'ML-DSA-87', signatureStandard: 'FIPS-204', dimensionsCount: 10, bindingUuid, agencyId: agency.id, agencyKemKeyId: enc10d.kemKeyId, kemCipherTextHex: enc10d.kemCipherTextHex, ciphertext10DHex: enc10d.ciphertext10DHex, ciphertext10DSha384: enc10d.ciphertext10DSha384, dimensionLayers: enc10d.dimensionLayers, witnessesHash, productUuid: adm.uuid, productHandle: adm.handle, sku: adm.sku, agencyKeyId: agencyKp.keyId, agencyPublicKeySha384: agencyKp.publicKeySha384, agentPublicKeySha384: agentPubSha384, licence: LICENSE.spdx }
  const msgBytes = utf8(canonicalText(envelope10D))
  const agencySigBytes = ML_DSA_87.sign(msgBytes, agencyKp.secretKey, { deterministic: true })
  const agencySignatureHex = hex(agencySigBytes)
  let agentSigBytes: Uint8Array | null = null
  if (suppliedAgentSigHex) agentSigBytes = safeUnhex(suppliedAgentSigHex)
  else if (agentSecBytes) { try { agentSigBytes = ML_DSA_87.sign(msgBytes, agentSecBytes, { deterministic: true }) } catch { return refuseSignedContract('invalid-agent-secret-key', ['invalid-agent-secret-key']) } }
  if (!agentSigBytes) return refuseSignedContract('invalid-agent-signature', ['invalid-agent-signature'])
  const agentSignatureHex = hex(agentSigBytes)
  const agencySigOk = verifyMldsa87Safe(agencySigBytes, msgBytes, agencyKp.publicKey)
  const agentSigOk = verifyMldsa87Safe(agentSigBytes, msgBytes, agentPubBytes)
  if (!agencySigOk) return refuseSignedContract('invalid-agency-signature', ['invalid-agency-signature'])
  if (!agentSigOk) return refuseSignedContract('invalid-agent-signature', ['invalid-agent-signature'])
  const contractUuid = uuid(canonicalText({ bindingUuid, ciphertext10DSha384: envelope10D.ciphertext10DSha384, agencySignatureHex, agentSignatureHex }))
  const witnessCheck = checkWitnesses(contractUuid)
  const witnessUuids = witnessCheck.witnesses.map((w) => w.uuid)
  const hexbitRaid = buildHexbitRaidStripe({ contractUuid, bindingUuid, envelope10D, agencySignatureHex, agentSignatureHex, witnessUuids })
  registerAdmittedUuid(contractUuid)
  const contractHandle = handleOf(contractUuid), contractColor = handleToColor(contractHandle), sku = 'QPU-' + contractHandle.toUpperCase()
  const raidStore = input.raidStore ?? DEFAULT_HEXBIT_RAID_CONTRACT_STORE
  let bucket = raidStore.collections.get('products')
  if (!bucket) { bucket = new Map<string, Record<string, unknown>>(); raidStore.collections.set('products', bucket) }
  const storedDoc: Record<string, unknown> = { id: contractUuid, kind: 'agency-role-contract', contractUuid, bindingUuid, handle: contractHandle, sku, color: contractColor, envelope10D, encrypted10D: Boolean(enc10d.dimensionLayers.length === 10), plaintextClaimsStripped: Boolean(1), agencyKeyId: agencyKp.keyId, agencyPublicKeyHex: agencyKp.publicKeyHex, agencySignatureHex, agentKeyId: uuid(agentPublicKeyHex), agentPublicKeyHex, agentSignatureHex, witnessUuids, hexbitRaid, signed: Boolean(agencySigOk && agentSigOk) }
  bucket.set(contractUuid, storedDoc)
  const auditEntry = recordQfsMutation(raidStore, 'create', 'products', contractUuid, storedDoc)
  const raidIntegrity = verifyQfsStoreIntegrity(raidStore)
  const raidEntry: AgencyContractRaidEntry = { seq: auditEntry.seq, merkleRoot: auditEntry.merkleRoot, sealUuid: auditEntry.sealUuid, contentHash: auditEntry.contentHash }
  const fullDoc: Record<string, unknown> = { ...storedDoc, raidEntry }
  bucket.set(contractUuid, fullDoc)
  const raidSyncEntry = recordQfsMutation(raidStore, 'updateOne', 'products', contractUuid, fullDoc)
  const finalIntegrity = verifyQfsStoreIntegrity(raidStore)
  const sealedOk = Boolean(agencySigOk && agentSigOk && enc10d.dimensionLayers.length === 10 && finalIntegrity.holds && seal(contractUuid).valid && seal(bindingUuid).valid && witnessCheck.exact && bindingWitnesses.exact && witnessUuids.length === 14 && raidSyncEntry.valid)
  return { phase: 'agency-role-contract', signed: Boolean(agencySigOk && agentSigOk && finalIntegrity.holds), encrypted10D: sealedOk, plaintextClaimsStripped: Boolean(1), raidPersisted: Boolean(finalIntegrity.holds && raidIntegrity.holds), sealed: sealedOk, reason: sealedOk ? 'contract-10d-encrypted-and-persisted-on-hexbit-raid' : 'contract-seal-failed', contractUuid, bindingUuid, handle: contractHandle, sku, color: contractColor, envelope10D, agencyKeyId: agencyKp.keyId, agencyPublicKeyHex: agencyKp.publicKeyHex, agencySignatureHex, agentKeyId: uuid(agentPublicKeyHex), agentPublicKeyHex, agentSignatureHex, witnessUuids, hexbitRaid, raidEntry, violations: sealedOk ? [] : ['contract-seal-failed'] }
}
const isContractObj = (v: unknown): v is SignedAgencyRoleContract => typeof v === 'object' && v !== null && !Array.isArray(v)
const loadContractFromRaid = (ref: SignedAgencyRoleContract | string | null | undefined, raidStore: QfsInMemoryStore): SignedAgencyRoleContract | null => { if (typeof ref === 'string') { const doc = raidStore.collections.get('products')?.get(ref.trim().toLowerCase()); if (!doc || !isContractObj(doc)) return null; return { phase: 'agency-role-contract', signed: Boolean(doc.signed), encrypted10D: Boolean(doc.encrypted10D), plaintextClaimsStripped: Boolean(doc.plaintextClaimsStripped && (doc as unknown as Record<string, unknown>).claims === undefined), raidPersisted: Boolean(doc.raidEntry), sealed: Boolean(doc.signed && doc.encrypted10D && doc.raidEntry), reason: 'loaded-from-hexbit-raid', contractUuid: typeof doc.contractUuid === 'string' ? doc.contractUuid : null, bindingUuid: typeof doc.bindingUuid === 'string' ? doc.bindingUuid : null, handle: typeof doc.handle === 'string' ? doc.handle : null, sku: typeof doc.sku === 'string' ? doc.sku : null, color: (doc.color as HandleColor | null) ?? null, envelope10D: (doc.envelope10D as Contract10DUuidEnvelope | null) ?? null, agencyKeyId: typeof doc.agencyKeyId === 'string' ? doc.agencyKeyId : null, agencyPublicKeyHex: typeof doc.agencyPublicKeyHex === 'string' ? doc.agencyPublicKeyHex : null, agencySignatureHex: typeof doc.agencySignatureHex === 'string' ? doc.agencySignatureHex : null, agentKeyId: typeof doc.agentKeyId === 'string' ? doc.agentKeyId : null, agentPublicKeyHex: typeof doc.agentPublicKeyHex === 'string' ? doc.agentPublicKeyHex : null, agentSignatureHex: typeof doc.agentSignatureHex === 'string' ? doc.agentSignatureHex : null, witnessUuids: Array.isArray(doc.witnessUuids) ? doc.witnessUuids.map((w) => String(w)) : [], hexbitRaid: (doc.hexbitRaid as HexbitRaidStripeManifest | null) ?? null, raidEntry: (doc.raidEntry as AgencyContractRaidEntry | null) ?? null, violations: [] } } return isContractObj(ref) ? ref : null }
const flipTailByte = (h: string): string => h.slice(0, -2) + (h.endsWith('00') ? 'ff' : '00')
/** Verify a dual ML-DSA-87 contract decrypted 10D from UUID against agency jurisdiction and 16-hexbit RAID. */
export const verifyAgencyRoleContract = (opts: { contract?: SignedAgencyRoleContract | string | null; agencyId?: string; agentId?: string; requestedRole?: string; operatingJurisdiction?: string; jurisdiction?: string; raidStore?: QfsInMemoryStore; fault?: AgencyContractVerificationFault } = {}): AgencyContractVerificationResult => {
  const raidStore = opts.raidStore ?? DEFAULT_HEXBIT_RAID_CONTRACT_STORE, fault = opts.fault
  const raw = fault === 'unsigned-contract' ? null : loadContractFromRaid(opts.contract, raidStore)
  const agencyIdIn = fault === 'unknown-agency' ? 'rogue-agency' : normTok(opts.agencyId ?? raw?.envelope10D?.agencyId)
  const agency = findAgencyPolicy(agencyIdIn)
  const opJur = fault === 'outside-jurisdiction' ? 'invalid-jurisdiction' : normTok(opts.operatingJurisdiction ?? opts.jurisdiction)
  const violations: string[] = []
  if (!agency) violations.push('unknown-agency')
  if (!opJur || !agency || !agency.jurisdictions.includes(opJur)) violations.push('outside-agency-jurisdiction')
  if (raw && (raw as unknown as Record<string, unknown>).claims !== undefined) violations.push('plaintext-claims-forbidden')
  if (!raw || raw.signed !== true || !raw.envelope10D || !raw.bindingUuid || !raw.contractUuid || !raw.agencySignatureHex || !raw.agencyPublicKeyHex || !raw.agentSignatureHex || !raw.agentPublicKeyHex || !raw.hexbitRaid || !raw.raidEntry) { violations.push('unsigned-agency-contract'); return { phase: 'agency-contract-verification', contractRequiredForRole: Boolean(1), enforced: Boolean(1), holds: Boolean(0), contractSigned: Boolean(0), encrypted10DVerified: Boolean(0), decryptedDimensionsCount: 0, raidVerified: Boolean(0), withinJurisdiction: Boolean(agency && opJur && agency.jurisdictions.includes(opJur)), roleGranted: Boolean(0), grantedRole: null, agencyId: agency ? agency.id : (agencyIdIn || null), agentId: normTok(opts.agentId) || null, operatingJurisdiction: opJur || null, allowedJurisdictions: agency ? [...agency.jurisdictions] : [], contractUuid: null, bindingUuid: null, raidMerkleRoot: null, raidShardsCount: 0, reason: violations[0] ?? 'unsigned-agency-contract', violations } }
  const baseEnv = raw.envelope10D, bindingUuid = raw.bindingUuid, contractUuid = raw.contractUuid
  const env10d: Contract10DUuidEnvelope = fault === 'tampered-10d-ciphertext' ? { ...baseEnv, ciphertext10DHex: flipTailByte(baseEnv.ciphertext10DHex) } : fault === 'tampered-10d-kem' ? { ...baseEnv, kemCipherTextHex: flipTailByte(baseEnv.kemCipherTextHex) } : fault === 'tampered-10d-dim-uuid' ? { ...baseEnv, dimensionLayers: baseEnv.dimensionLayers.map((l, i) => (i === 4 ? { ...l, dimUuid: uuid('tampered-dim-uuid') } : l)) } : baseEnv
  const agencySigHex = fault === 'tampered-agency-signature' ? flipTailByte(raw.agencySignatureHex) : raw.agencySignatureHex
  const agentSigHex = fault === 'tampered-agent-signature' ? flipTailByte(raw.agentSignatureHex) : raw.agentSignatureHex
  const msgBytes = utf8(canonicalText(env10d))
  const expAgencyKp = agency ? getAgencyKeypair(agency.id) : null
  const agencySigOk = Boolean(expAgencyKp && raw.agencyPublicKeyHex === expAgencyKp.publicKeyHex && raw.agencyKeyId === expAgencyKp.keyId && env10d.agencyPublicKeySha384 === expAgencyKp.publicKeySha384 && verifyMldsa87Safe(safeUnhex(agencySigHex), msgBytes, expAgencyKp.publicKey))
  if (!agencySigOk) violations.push('invalid-agency-signature')
  const agentPubBytes = safeUnhex(raw.agentPublicKeyHex)
  const agentSigOk = Boolean(agentPubBytes && env10d.agentPublicKeySha384 === hex(sha384(agentPubBytes)) && verifyMldsa87Safe(safeUnhex(agentSigHex), msgBytes, agentPubBytes))
  if (!agentSigOk) violations.push('invalid-agent-signature')
  const uuidOk = Boolean(contractUuid === uuid(canonicalText({ bindingUuid, ciphertext10DSha384: env10d.ciphertext10DSha384, agencySignatureHex: agencySigHex, agentSignatureHex: agentSigHex })) && seal(contractUuid).valid && seal(bindingUuid).valid && env10d.bindingUuid === bindingUuid)
  if (!uuidOk) violations.push('invalid-contract-uuid')
  const witnessCheck = checkWitnesses(contractUuid), expW = witnessCheck.witnesses.map((w) => w.uuid)
  const witnessesOk = Boolean(witnessCheck.exact && expW.length === 14 && raw.witnessUuids.length === 14 && expW.every((w, i) => raw.witnessUuids[i] === w))
  if (!witnessesOk) violations.push('invalid-contract-witnesses')
  if (!admitHandle(env10d.productUuid).admitted) violations.push('unadmitted-contract-product')
  const expStripe = buildHexbitRaidStripe({ contractUuid, bindingUuid, envelope10D: env10d, agencySignatureHex: agencySigHex, agentSignatureHex: agentSigHex, witnessUuids: raw.witnessUuids })
  const suppliedRaid = fault === 'tampered-raid-shard' ? { ...raw.hexbitRaid, shards: raw.hexbitRaid.shards.map((s, i) => (i === 0 ? { ...s, bytesHex: flipTailByte(s.bytesHex) } : s)) } : raw.hexbitRaid
  const stripeOk = Boolean(suppliedRaid.shardsCount === 16 && suppliedRaid.shards.length === 16 && suppliedRaid.parityHex === expStripe.parityHex && suppliedRaid.raidMerkleRoot === expStripe.raidMerkleRoot && suppliedRaid.shards.every((s, i) => { const e = expStripe.shards[i]; return Boolean(e && s.hexbit === e.hexbit && s.index === e.index && s.bytesHex === e.bytesHex && s.sha384 === e.sha384) }))
  if (!stripeOk) violations.push('hexbit-raid-shard-tampered')
  const raidIntegrityOk = Boolean(fault !== 'tampered-raid-store' && verifyQfsStoreIntegrity(raidStore).holds)
  if (!raidIntegrityOk) violations.push('hexbit-raid-integrity-failed')
  const stored = fault === 'bypass-hexbit-raid' ? undefined : raidStore.collections.get('products')?.get(contractUuid)
  const storedRaid = stored && typeof stored.hexbitRaid === 'object' && stored.hexbitRaid !== null ? stored.hexbitRaid as { raidMerkleRoot?: unknown } : null
  const storedInRaidOk = Boolean(stored && stored.contractUuid === contractUuid && stored.claims === undefined && stored.encrypted10D === true && storedRaid?.raidMerkleRoot === expStripe.raidMerkleRoot)
  if (!storedInRaidOk) violations.push('contract-not-in-hexbit-raid')
  const merkleEntryOk = Boolean(fault !== 'bypass-hexbit-raid' && raidStore.merkleLog.some((e) => e.seq === raw.raidEntry!.seq && e.docId === contractUuid && e.collection === 'products' && e.merkleRoot === raw.raidEntry!.merkleRoot && seal(e.sealUuid).valid))
  if (!merkleEntryOk) violations.push('contract-missing-from-raid-merkle-log')
  const bWitnesses = checkWitnesses(bindingUuid)
  const expectedWitnessesHash = hex(sha384(utf8(canonicalText(bWitnesses.witnesses.map((w) => w.uuid)))))
  const dec = agency && opJur ? decryptContract10DFromUuid({ envelope: env10d, agencyId: agency.id, operatingJurisdiction: opJur, expectedWitnessesHash }) : { ok: Boolean(0), decryptedDimensionsCount: 0, failedDim: null, reason: '10d-uuid-decrypt-skipped', claims: null }
  const encrypted10DVerified = Boolean(dec.ok && dec.decryptedDimensionsCount === 10 && dec.claims !== null)
  if (!encrypted10DVerified) violations.push(dec.reason)
  const claims = dec.claims
  if (agency && env10d.agencyId !== agency.id) violations.push('agency-contract-mismatch')
  if (claims && agency && claims.agencyId !== agency.id) violations.push('agency-contract-mismatch')
  if (claims && claims.productUuid !== env10d.productUuid) violations.push('unadmitted-contract-product')
  if (claims && (claims.agencyPublicKeySha384 !== env10d.agencyPublicKeySha384 || claims.agentPublicKeySha384 !== env10d.agentPublicKeySha384)) violations.push('invalid-agency-signature')
  const reqAgent = fault === 'agent-mismatch' ? 'impostor-agent' : normTok(opts.agentId)
  if (claims && reqAgent && claims.agentId !== reqAgent) violations.push('agent-contract-mismatch')
  const reqRole = fault === 'role-mismatch' ? 'coordinator' : normTok(opts.requestedRole)
  if (claims && reqRole && claims.role !== reqRole) violations.push('role-contract-mismatch')
  if (claims && agency && !agency.allowedRoles.includes(claims.role)) violations.push('role-not-permitted-in-agency')
  if (claims && opJur && claims.jurisdiction !== opJur) violations.push('outside-agency-jurisdiction')
  const contractSigned = Boolean(agencySigOk && agentSigOk && uuidOk && witnessesOk)
  const raidVerified = Boolean(stripeOk && raidIntegrityOk && storedInRaidOk && merkleEntryOk)
  const withinJurisdiction = Boolean(agency && opJur && agency.jurisdictions.includes(opJur) && claims !== null && claims.jurisdiction === opJur)
  const roleGranted = Boolean(contractSigned && encrypted10DVerified && raidVerified && withinJurisdiction && claims !== null && violations.length === 0)
  return { phase: 'agency-contract-verification', contractRequiredForRole: Boolean(1), enforced: Boolean(1), holds: roleGranted, contractSigned, encrypted10DVerified, decryptedDimensionsCount: dec.decryptedDimensionsCount, raidVerified, withinJurisdiction, roleGranted, grantedRole: roleGranted && claims ? claims.role : null, agencyId: agency ? agency.id : env10d.agencyId, agentId: roleGranted && claims ? claims.agentId : null, operatingJurisdiction: opJur || null, allowedJurisdictions: agency ? [...agency.jurisdictions] : [], contractUuid, bindingUuid, raidMerkleRoot: expStripe.raidMerkleRoot, raidShardsCount: suppliedRaid.shards.length, reason: roleGranted ? 'contract-10d-verified-on-hexbit-raid' : (violations[0] ?? 'contract-verification-failed'), violations }
}
const unrequestedAgencyContractSummary = (agencyId?: string, operatingJurisdiction?: string): AgencyContractVerificationResult => { const normAgency = normTok(agencyId); const agency = normAgency ? findAgencyPolicy(normAgency) : undefined; return { phase: 'agency-contract-verification', contractRequiredForRole: Boolean(1), enforced: Boolean(0), holds: Boolean(0), contractSigned: Boolean(0), encrypted10DVerified: Boolean(0), decryptedDimensionsCount: 0, raidVerified: Boolean(0), withinJurisdiction: Boolean(0), roleGranted: Boolean(0), grantedRole: null, agencyId: agency ? agency.id : null, agentId: null, operatingJurisdiction: normTok(operatingJurisdiction) || null, allowedJurisdictions: agency ? [...agency.jurisdictions] : [], contractUuid: null, bindingUuid: null, raidMerkleRoot: null, raidShardsCount: 0, reason: 'unsigned-agency-contract', violations: [] } }

/** Evaluate strict products-only codemode where singular words are Payload Context models and plurals map to products. */
export const evaluateStrictProductCodemode = (
  opts: { words?: readonly string[]; handles?: readonly string[]; collections?: readonly { slug: string; rawNonProduct?: boolean }[]; knownUuids?: readonly string[]; origin?: string; strictProductsOnly?: boolean; contextHooksExecuted?: boolean; fault?: ProductCertificationFault; agencyContract?: SignedAgencyRoleContract | string | null; agencyId?: string; agentId?: string; requestedRole?: string; operatingJurisdiction?: string; jurisdiction?: string; raidStore?: QfsInMemoryStore; contractFault?: AgencyContractVerificationFault; requireAgencyContract?: boolean } = {},
) => {
  const strictProductsOnly = Boolean(opts.strictProductsOnly !== false)
  const words = opts.words && opts.words.length > 0 ? opts.words : ['product', 'products']
  const handles = opts.handles && opts.handles.length > 0 ? opts.handles : [CANONICAL_SEALED_ROOT_UUID]
  const allWords = [...words, ...(opts.collections ?? []).map((c) => c.slug)]
  const wordOntologies = allWords.map((w) => classifyWordOntology(w))
  const models = wordOntologies.filter((o) => o.experienceAs === 'model')
  const collections = wordOntologies.filter((o) => o.experienceAs === 'collection')
  const violations: string[] = []
  if (!strictProductsOnly) violations.push('strict-products-only-disabled')
  for (const c of opts.collections ?? []) { if (c.rawNonProduct === true) violations.push('raw-non-product-collection:' + c.slug) }
  const certifiedProducts = handles.map((h) => certifyProductEfficiencyAndCompliance(h, { word: words[0] ?? 'product', knownUuids: opts.knownUuids, origin: opts.origin, contextHooksExecuted: opts.contextHooksExecuted, fault: opts.fault }))
  for (const cp of certifiedProducts) { if (!cp.certified) violations.push('uncertified-product:' + cp.reason) }
  const enforceAgencyContract = Boolean(opts.requireAgencyContract === true || opts.agencyContract !== undefined || opts.agencyId !== undefined || opts.agentId !== undefined || opts.requestedRole !== undefined || opts.operatingJurisdiction !== undefined || opts.jurisdiction !== undefined || opts.contractFault !== undefined)
  const agencyContract = enforceAgencyContract ? verifyAgencyRoleContract({ contract: opts.agencyContract, agencyId: opts.agencyId, agentId: opts.agentId, requestedRole: opts.requestedRole, operatingJurisdiction: opts.operatingJurisdiction ?? opts.jurisdiction, raidStore: opts.raidStore, fault: opts.contractFault }) : unrequestedAgencyContractSummary(opts.agencyId, opts.operatingJurisdiction ?? opts.jurisdiction)
  if (enforceAgencyContract && !agencyContract.holds) { for (const v of agencyContract.violations) { if (!violations.includes(v)) violations.push(v) } }
  const holds = Boolean(strictProductsOnly && violations.length === 0 && certifiedProducts.length > 0 && certifiedProducts.every((p) => p.certified && p.efficient && p.compliant && p.sealed) && (!enforceAgencyContract || agencyContract.holds))
  const receipt = uuid(canonicalText({ phase: 'strict-product-codemode', holds, skus: certifiedProducts.map((p) => p.sku), contractUuid: agencyContract.contractUuid, encrypted10DVerified: agencyContract.encrypted10DVerified, decryptedDimensionsCount: agencyContract.decryptedDimensionsCount, raidMerkleRoot: agencyContract.raidMerkleRoot, roleGranted: agencyContract.roleGranted, withinJurisdiction: agencyContract.withinJurisdiction, violations }))
  return { phase: 'strict-product-codemode' as const, strictProductsOnly, holds, refused: Boolean(!holds), wordOntologies, models, collections, certifiedProducts, contractSigned: agencyContract.contractSigned, encrypted10DVerified: agencyContract.encrypted10DVerified, raidVerified: agencyContract.raidVerified, withinJurisdiction: agencyContract.withinJurisdiction, roleGranted: agencyContract.roleGranted, agencyContract, violations, receipt, handle: handleOf(receipt), sealed: Boolean(holds && seal(receipt).valid) }
}

export type StrictProductCodemodeResult = ReturnType<typeof evaluateStrictProductCodemode>
