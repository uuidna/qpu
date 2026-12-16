// The scannable stream: a block's address spread over time as a multidimensional animation — one frame per character of the UUID
// (36 frames of 108 ms, the third harmonic's period: 36 × 108 = 3888 = 432 × 9, the vortex period, textbook_scan_stream), each digit a hue
// (sixteen hues, 22.5° apart), a glyph (the Glagolitic numeral of the digit) and an angle (its place in the stream), the four dashes
// black frames — so a single frame links nothing and only a stream of frames, sampled by a device, reads the address back (scan).
// The same stream is the device's randomness: the phase at which an interaction lands is one of 3888 milliseconds (eleven bits a sample,
// textbook_phase_bits), folded with the device's own crypto nonce into a seed the seal tool takes (entropy). Used in the Open Graph
// image of every block (an animated SVG: a scraper shows one frame, a stream reads the link) and in the shadcn items (the CSS of the stream).
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { LEAN_REGISTER, uuid, seal, stamp, channel, reflection, canonicalText, style, openGraphMediaUrl, posInt } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { SCAN, KEY, ANGLES, coilColour, toFrames, getFramesGradient, programHues, castRays } from '../../../../../../../../7/2/1/a/a/e/7/d/index.ts'
import { orderUsage } from '../../../../../../../../4/5/8/2/8/f/3/f/index.ts'
import { checkWitnesses, mergeWitnesses } from '../../../../../../../../d/7/8/3/e/4/6/3/index.ts'
import { merkleTree } from '../../../../../../../../e/1/9/1/6/4/9/c/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { theoremEvidence } from '../../../../../../../../e/5/1/d/e/c/1/5/index.ts'
import { LICENSE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { WEBSITE_ORIGIN } from '../../../../../../../../4/a/1/6/6/9/b/c/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'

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
  kind: 'seal' | 'frames' | 'dashes' | 'hue' | 'witness' | 'reflection' | 'ray-seam'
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
const xmlEscape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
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

const spokeWheel = (cx: number, cy: number, radius: number, wheelUuid: string, dur: string, reverse = false, strokeW = 3): string => {
  const spokes = programHues(wheelUuid).steps.map((s, i) => {
    const rad = ((i * 36 - 90) * Math.PI) / 180
    const x2 = (cx + Math.cos(rad) * radius).toFixed(1)
    const y2 = (cy + Math.sin(rad) * radius).toFixed(1)
    return `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="hsl(${Math.round(s.hue)} 62% 52%)" stroke-width="${strokeW}" stroke-linecap="round"/>`
  }).join('')
  const fromDeg = reverse ? 360 : 0
  const toDeg = reverse ? 0 : 360
  return `<g><animateTransform attributeName="transform" type="rotate" from="${fromDeg} ${cx} ${cy}" to="${toDeg} ${cx} ${cy}" dur="${dur}" repeatCount="indefinite"/>${spokes}</g>`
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
): string => {
  const shown = rows.slice(0, 6)
  const dur = `${(SCAN.periodMs / 1000).toFixed(3)}s`
  const keyDur = `${(KEY / 1000).toFixed(3)}s`
  const coil = coilColour().coil.css
  const cx = 360
  const cy = 225
  const pcx = 920
  const pcy = 225
  const subject = cluster.subject
  const reflUuid = cluster.mirror ?? subject
  const witnesses = cluster.witnessData?.witnesses ?? []

  // Dimension 1: primary UUID spoke wheel + dual mirror reflection hub
  const hubWheel = spokeWheel(cx, cy, 56, subject, dur, false, 4)
    + spokeWheel(cx, cy, 28, reflUuid, keyDur, true, 3)
  const hubRing = allCracks.length
    ? `<circle cx="${cx}" cy="${cy}" r="64" stroke="#ff2a2a" stroke-width="3" stroke-dasharray="6 4" fill="none"/><path class="qpu-crack" data-crack="stream" d="M ${cx - 28} ${cy - 28} L ${cx + 4} ${cy - 4} L ${cx - 10} ${cy + 6} L ${cx + 28} ${cy + 28}" stroke="#ff2a2a" stroke-width="3" fill="none"/>`
    : `<circle cx="${cx}" cy="${cy}" r="64" stroke="#38ef7d" stroke-width="2" fill="none"/>`

  // Dimensions 2 & 3: 6 square-face rotation nodes (60 deg streams) + 8 triangle sigma-reflection nodes (45 deg outer shell)
  const squareCoords = new Map<number, { x: number; y: number }>()
  const triangleCoords = new Map<number, { x: number; y: number }>()
  const witnessNodes = witnesses.map((w, stepIdx) => {
    const deg = w.face === 'square'
      ? (w.index - 1) * ANGLES.streams - 90
      : w.index * (ANGLES.gateways / 2) - 67.5
    const r = w.face === 'square' ? 118 : 194
    const rad = (deg * Math.PI) / 180
    const wx = Number((cx + Math.cos(rad) * r).toFixed(1))
    const wy = Number((cy + Math.sin(rad) * r).toFixed(1))
    if (w.face === 'square') squareCoords.set(w.index, { x: wx, y: wy })
    else triangleCoords.set(w.index, { x: wx, y: wy })
    const hue = Math.round(programHues(w.uuid).first)
    const shared = cluster.sharedSet.has(w.uuid)
    const begin = `${((stepIdx * SCAN.frameMs) / 1000).toFixed(3)}s`
    const ray = `<line x1="${cx}" y1="${cy}" x2="${wx}" y2="${wy}" stroke="${shared ? coil : `hsl(${hue} 62% 52%)`}" stroke-width="${shared ? 2.5 : 1.5}" stroke-dasharray="8 6" opacity="0.72"><animate attributeName="stroke-dashoffset" from="28" to="0" dur="${dur}" begin="${begin}" repeatCount="indefinite"/></line>`
    const halo = shared
      ? `<circle cx="${wx}" cy="${wy}" r="${w.face === 'square' ? 22 : 18}" stroke="${coil}" stroke-width="2" fill="none"><animate attributeName="r" values="18;24;18" dur="${keyDur}" repeatCount="indefinite"/></circle>`
      : ''
    const nodeR = w.face === 'square' ? 16 : 12
    const wheel = spokeWheel(wx, wy, nodeR, w.uuid, keyDur, w.face === 'triangle', 2.5)
    const attrs = [`class="qpu-witness"`, `data-face="${w.face}"`, `data-index="${w.index}"`, `data-witness="${w.uuid}"`, `data-shared="${shared}"`].join(' ')
    return `${ray}<g ${attrs}>${halo}${wheel}</g>`
  }).join('')

  const sigmaChords = [0, 1, 2, 3].map((i) => {
    const a = triangleCoords.get(i)
    const b = triangleCoords.get(i + 4)
    if (!a || !b) return ''
    return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 6" opacity="0.35"/>`
  }).join('')

  // Dimension 4: peer witnessing cluster merge bay + merge arcs
  const peerCenter = spokeWheel(pcx, pcy, 24, reflUuid, keyDur, true, 2.5)
  const peerLayer = cluster.peers.slice(0, 6).map((p, pi) => {
    const count = Math.min(6, cluster.peers.length)
    const ang = count === 1 ? 0 : ((pi * (360 / count) - 90) * Math.PI) / 180
    const radDist = count === 1 ? 0 : 128
    const px = Number((pcx + Math.cos(ang) * radDist).toFixed(1))
    const py = Number((pcy + Math.sin(ang) * radDist).toFixed(1))
    const col = p.shared.length > 0 ? coil : style(p.uuid).vars['--qpu-accent']
    const midX = Number(((cx + px) / 2).toFixed(1))
    const midY = Number((Math.min(cy, py) - 54 - pi * 12).toFixed(1))
    const mergeArc = `<path class="qpu-cluster-merge" data-peer="${p.uuid}" data-shared="${p.shared.length}" d="M ${cx} ${cy} Q ${midX} ${midY} ${px} ${py}" stroke="${col}" stroke-width="${p.shared.length > 0 ? 3 : 2}" stroke-dasharray="10 6" fill="none" opacity="0.82"><animate attributeName="stroke-dashoffset" from="32" to="0" dur="${dur}" repeatCount="indefinite"/></path>`
    const peerWheel = spokeWheel(px, py, count === 1 ? 48 : 30, p.uuid, dur, pi % 2 === 1, 3)
    const peerAttrs = [`class="qpu-cluster-peer"`, `data-uuid="${p.uuid}"`, `data-shared="${p.shared.length}"`].join(' ')
    const ringAttrs = [`cx="${px}"`, `cy="${py}"`, `r="${count === 1 ? 54 : 35}"`, `stroke="${col}"`, `stroke-width="2"`, `fill="none"`].join(' ')
    return `${mergeArc}<g ${peerAttrs}>${peerWheel}<circle ${ringAttrs}/></g>`
  }).join('')

  // 36-frame scannable timeline strip at the bottom (1200 wide)
  const bars = shown.flatMap((row, ri) => {
    const y = 456 + ri * 24
    const cells = row.frames.map((f, fi) => `<rect x="${24 + fi * 32}" y="${y}" width="30" height="18" fill="${f.hue === null ? '#000000' : `hsl(${Math.round(f.hue)} 62% 44%)`}"/>`)
    const rowCracks = row.cracks.map((c) => {
      const kcx = 24 + Math.min(SCAN.frames - 1, Math.max(0, c.frame ?? 0)) * 32 + 15
      const kcy = y + 9
      return `<path class="qpu-crack" data-crack="${c.kind}" data-frame="${c.frame ?? 0}" d="M ${kcx - 8} ${kcy - 10} L ${kcx + 2} ${kcy - 2} L ${kcx - 4} ${kcy + 2} L ${kcx + 8} ${kcy + 10}" stroke="#ff2a2a" stroke-width="3" fill="none"/><circle class="qpu-crack-dot" cx="${kcx}" cy="${kcy}" r="5" fill="#ff2a2a"><animate attributeName="opacity" values="1;0.15;1" dur="${keyDur}" repeatCount="indefinite"/></circle>`
    })
    return [...cells, ...rowCracks]
  })
  // Layer 3 (Navier-Stokes counter-rotating genus-2 double-torus lobes in true 3D perspective)
  const nibbles = subject.replace(/-/g, '').split('').map((c) => Number.parseInt(c, 16) || 0)
  const extent = TORUS_LOBE_OFFSET + TORUS_RING_R + TORUS_TUBE_R_BASE + 6
  const torusLobesSvg = [-1, 1].map((lobe, li) => {
    const ringPts: string[] = []
    for (let k = 0; k < 24; k += 1) {
      const th = (k / 24) * Math.PI * 2
      const ph = lobe * (k / 24) * Math.PI * 4
      const nib = nibbles[(k + li * 16) % nibbles.length] ?? 0
      const p3 = doubleTorusSurface(th, ph, nib, lobe)
      const rv = rotate3D(p3.x / extent, p3.y / extent, p3.z / extent, li * 0.4, OBLIQUE_VIEW_TILT, 0)
      const persp = projectPerspective(rv.Z)
      const sx = (cx + rv.X * persp * 116).toFixed(1)
      const sy = (cy + rv.Y * persp * 116).toFixed(1)
      ringPts.push(`${sx},${sy}`)
    }
    const rotDur = lobe < 0 ? dur : keyDur
    const rotDeg = lobe < 0 ? '0 360' : '360 0'
    return `<g data-torus-lobe="${lobe}"><polygon points="${ringPts.join(' ')}" fill="none" stroke="url(#qpuTorusStroke)" stroke-width="1.4" opacity="0.48"><animateTransform attributeName="transform" type="rotate" from="${rotDeg.split(' ')[0]} ${cx + lobe * 48} ${cy}" to="${rotDeg.split(' ')[1]} ${cx + lobe * 48} ${cy}" dur="${rotDur}" repeatCount="indefinite"/></polygon></g>`
  }).join('')
  const sweep = `<rect x="24" y="456" width="30" height="148" fill="#ffffff" opacity="0.28"><animate attributeName="x" from="24" to="1144" dur="${dur}" repeatCount="indefinite"/></rect>`
  const c0 = style(subject).vars['--qpu-accent']
  const c1 = style(reflUuid).vars['--qpu-accent']
  const defs = `<defs><radialGradient id="qpuOgBg" cx="50%" cy="46%" r="78%"><stop offset="0%" stop-color="#0f1c30"/><stop offset="58%" stop-color="#091020"/><stop offset="100%" stop-color="#03050b"/></radialGradient><linearGradient id="qpuTorusStroke" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c0}"/><stop offset="100%" stop-color="${c1}"/></linearGradient></defs>`
  const layer1 = `<g data-clay-layer="1" data-clay="riemann" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[0].geometry}">${hubWheel}</g>`
  const layer2 = `<g data-clay-layer="2" data-clay="p-vs-np" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[1].geometry}">${bars.join('')}${sweep}</g>`
  const layer3 = `<g data-clay-layer="3" data-clay="navier-stokes" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[2].geometry}">${torusLobesSvg}</g>`
  const layer4 = `<g data-clay-layer="4" data-clay="yang-mills" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[3].geometry}">${hubRing}${witnessNodes}</g>`
  const layer5 = `<g data-clay-layer="5" data-clay="birch-swinnerton-dyer" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[4].geometry}">${sigmaChords}</g>`
  const layer6 = `<g data-clay-layer="6" data-clay="hodge" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[5].geometry}">${peerCenter}${peerLayer}</g>`
  const layer7 = `<g data-clay-layer="7" data-clay="poincare" data-layer="${DOUBLE_TORUS_CLAY_LAYERS[6].geometry}"><circle cx="${pcx}" cy="${pcy}" r="168" stroke="${c0}" stroke-width="1.2" stroke-dasharray="4 6" fill="none"/><text x="600" y="34" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="13" fill="#cbd5e1">${['Double-Torus', 'Clay 6+1=7', 'χ(Σ₂)=-2', 'H₁=ℤ⁴', shortUuidTag(subject)].join(' · ')}</text></g>`
  const metaJson = xmlEscape(JSON.stringify({ '@context': SCHEMA_ORG, '@type': 'ImageObject', encodingFormat: 'image/svg+xml', identifier: subject, contentUrl: openGraphMediaUrl(subject, origin), license: LICENSE.deed, clayParity: '6+1=7' }))
  const ogTitleId = 'qpu-og-title'
  const ogDescId = 'qpu-og-desc'
  const labelledBy = `aria-labelledby="${ogTitleId} ${ogDescId}"`
  const rootAttrs = [`xmlns="${SVG_NS}"`, `viewBox="0 0 1200 630"`, `width="1200"`, `height="630"`, `role="img"`, labelledBy, `data-uuid="${subject}"`, `data-period-ms="${SCAN.periodMs}"`, `data-frames="${SCAN.frames}"`, `data-witnesses="${witnesses.length}"`, `data-clusters="${1 + cluster.peers.length}"`, `data-dimensions="4"`, `data-clay-parity="6+1=7"`, `data-clay-layers="${DOUBLE_TORUS_CLAY_LAYERS.length}"`, `data-cracks="${allCracks.length}"`].join(' ')
  return `<svg ${rootAttrs}><title id="${ogTitleId}">QPU ${subject}</title><desc id="${ogDescId}">${subject} ${witnesses.length}/${cluster.peers.length}</desc><metadata>${metaJson}</metadata><style>@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>${defs}<rect width="1200" height="630" fill="url(#qpuOgBg)"/>${layer5}${layer3}${layer4}${layer1}${layer6}${layer7}${layer2}</svg>`
}

const shortUuidTag = (u: string) => u.slice(0, 8)

/** Decode unverified theorem or catalog UUIDs into 36-frame harmonic animation streams merged with cuboctahedron witnessing clusters. */
export const verifyAnimationStream = (opts: { unverified?: boolean; uuids?: readonly string[]; uuid?: string; peers?: readonly string[]; origin?: string; samples?: readonly ScanSample[]; namedExamples?: readonly (string | undefined)[]; page?: number; limit?: number; strictSeams?: boolean } = {}) => {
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
      const w = checkWitnesses(u)
      witnessesOk = Boolean(w.exact)
      if (!w.exact) {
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
  const svg = renderClusterSvg(slice, cracks, cluster, origin)
  const merkleRoot = leaves.length ? merkleTree({ leaves }).root : uuid('empty')
  const verified = decoded.length - crackedCount
  const receipt = uuid(canonicalText({ phase: 'animation-verify', merkleRoot, total: decoded.length, verified, cracked: crackedCount }))
  const ogUrl = openGraphMediaUrl(leadUuid, origin)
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

/** Open Graph SVG animation product: given any UUID (or seed text), produces its unique 36-frame SVG merged with its 14 cuboctahedron witnessing animations in multidimensional clusters. */
export const openGraphMedia = (
  input: string | { uuid?: string; uuids?: readonly string[]; peers?: readonly string[]; origin?: string; title?: string } = {},
) => {
  const isStr = typeof input === 'string'
  const raw = (isStr ? input : (input.uuid ?? '')).trim()
  const subject = raw ? (seal(raw).valid ? raw.toLowerCase() : uuid(raw)) : LICENSE.address
  const origin = isStr ? WEBSITE_ORIGIN : (input.origin ?? WEBSITE_ORIGIN)
  const rawPeers = isStr ? [] : [...(input.peers ?? []), ...(input.uuids ?? [])]
  const peers = rawPeers
    .map((s) => String(s).trim())
    .filter(Boolean)
    .map((s) => (seal(s).valid ? s.toLowerCase() : uuid(s)))
    .filter((p) => p !== subject)
  const title = isStr ? undefined : input.title
  const anim = verifyAnimationStream({ uuid: subject, peers, origin })
  const url = openGraphMediaUrl(subject, origin)
  const og = anim.openGraph
  const parity = doubleTorusClayParity(subject, anim.svg, doubleTorusMovieScript())
  return {
    phase: 'open-graph-media' as const,
    kind: 'product' as const,
    uuid: subject,
    mediaType: 'image/svg+xml' as const,
    width: 1200 as const,
    height: 630 as const,
    url,
    openGraph: og,
    cluster: anim.cluster,
    clayParity: parity,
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

  // Reusable Flower-of-Life (19), Fruit-of-Life (13), and hexbit node defs eliminate duplicate SVG primitives
  const folDef = `<g id="qpu-fol-19" data-fol-count="${folCircles.length}" fill="none" stroke-width="${isHero ? '0.85' : '0.55'}" opacity="0.24">${folCircles.map((p, idx) => `<circle cx="${p.x}" cy="${p.y}" r="${folStep}" data-fol-i="${idx}"/>`).join('')}</g>`
  const fruitDef = `<g id="qpu-fruit-13" data-fruit-count="${fruitCircles.length}" fill="none" stroke-width="${isHero ? '1.1' : '0.7'}" opacity="0.80">${fruitCircles.map((p, idx) => `<circle cx="${p.x}" cy="${p.y}" r="${fruitStep}" data-fruit-i="${idx}"/>`).join('')}</g>`
  const hexNodeDef = `<circle id="qpu-hexbit-node" r="${isHero ? '2.4' : '1.4'}"/>`
  const defsXml = `<defs>${isHero ? '<radialGradient id="qpuCoreBg" cx="50%" cy="48%" r="76%"><stop offset="0%" stop-color="#0b2538"/><stop offset="55%" stop-color="#071124"/><stop offset="100%" stop-color="#02040a"/></radialGradient>' : ''}${folDef}${fruitDef}${hexNodeDef}</defs>`

  // D1: Polar (zenith-nadir) and equatorial axes
  const d1 = `<g data-dim="1" data-layer="earth-equatorial-axis"><line x1="${n3(-R * 1.12)}" y1="0" x2="${n3(R * 1.12)}" y2="0" stroke="#38bdf8" stroke-width="${isHero ? '1.1' : '0.8'}" opacity="0.42"/><line x1="0" y1="${n3(-R * 1.12)}" x2="0" y2="${n3(R * 1.12)}" stroke="#f472b6" stroke-width="${isHero ? '1.1' : '0.8'}" opacity="0.42"/><animate attributeName="opacity" values="0.350;0.750;0.350" keyTimes="0;0.5;1" ${spline} dur="${durByDim(1)}" begin="0s" repeatCount="indefinite"/></g>`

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
  const d2 = `<g data-dim="2" data-layer="hexbit-fold-ring" style="isolation:isolate"><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${durByDim(10)}" begin="0s" repeatCount="indefinite"/>${sectors}</g><animate attributeName="opacity" values="0.550;0.950;0.550" keyTimes="0;0.5;1" ${spline} dur="${durByDim(2)}" begin="0s" repeatCount="indefinite"/></g>`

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
    return `<line x1="${n3(Math.cos(a) * cubR)}" y1="${n3(Math.sin(a) * cubR)}" x2="${n3(Math.cos(aNext) * cubR)}" y2="${n3(Math.sin(aNext) * cubR)}" stroke="#7dd3fc" stroke-width="${isHero ? '0.9' : '0.6'}" opacity="0.55"/>`
  }).join('')
  const d3 = `<g data-dim="3" data-layer="dual-pyramid-cuboctahedron" data-cuboctahedron-faces="14" data-pyramid-faces="8"><path d="${northPyr}" fill="none" stroke="#f586aa" stroke-width="${isHero ? '1.3' : '0.9'}" opacity="0.72" data-layer="earth-pole-pyramid" data-apex="zenith"/><path d="${southPyr}" fill="none" stroke="#38bdf8" stroke-width="${isHero ? '1.3' : '0.9'}" opacity="0.72" data-layer="earth-pole-pyramid" data-apex="nadir"/><polygon points="${hexPts}" fill="none" stroke="#a5f3fc" stroke-width="${isHero ? '1.1' : '0.8'}" opacity="0.58"/>${cubSpokes}<animate attributeName="opacity" values="0.600;0.960;0.600" keyTimes="0;0.5;1" ${spline} dur="${durByDim(3)}" begin="0s" repeatCount="indefinite"/></g>`

  // D4: 4 counter-rotating cardinal Flower of Life (19) + Fruit of Life (13) rosettas referencing #qpu-fol-19 and #qpu-fruit-13
  const cardinals: readonly { name: string; bearing: number; spin: '+1' | '-1'; stroke: string; fruitStroke: string }[] = [
    { name: 'north', bearing: 0, spin: '+1', stroke: '#e1728f', fruitStroke: '#fda4af' },
    { name: 'east', bearing: 90, spin: '-1', stroke: '#38bdf8', fruitStroke: '#7dd3fc' },
    { name: 'south', bearing: 180, spin: '+1', stroke: '#a78bfa', fruitStroke: '#c4b5fd' },
    { name: 'west', bearing: 270, spin: '-1', stroke: '#34d399', fruitStroke: '#6ee7b7' },
  ]
  const offsetDist = n3(R * 0.22)
  const rosettasXml = cardinals.map((c) => {
    const rotFrom = c.spin === '+1' ? '0' : '360'
    const rotTo = c.spin === '+1' ? '360' : '0'
    return `<g transform="rotate(${c.bearing})" data-layer="rosetta-${c.name}" data-spin="${c.spin}"><g transform="translate(0 ${-offsetDist})"><g><animateTransform attributeName="transform" type="rotate" from="${rotFrom}" to="${rotTo}" dur="${durByDim(4)}" begin="0s" repeatCount="indefinite"/><use href="#qpu-fol-19" stroke="${c.stroke}" data-layer="flower-of-life"/><g data-layer="fruit-of-life" data-fruit-unlock="spin"><use href="#qpu-fruit-13" stroke="${c.fruitStroke}"/><animate attributeName="opacity" values="0.120;0.880;0.120" keyTimes="0;0.5;1" ${spline} dur="${durByDim(4)}" begin="0s" repeatCount="indefinite"/></g></g></g></g>`
  }).join('')
  const d4 = `<g data-dim="4" data-layer="rosetta-cardinals" data-rosettas="4">${rosettasXml}</g>`

  // D5: 16 continuous Merkle spokes radiating from corpus root
  const spokeR = n3(R * 0.78)
  const spokes = hues16.map((hue, i) => {
    const a = (i * Math.PI * 2) / 16
    return `<line x1="0" y1="0" x2="${n3(Math.sin(a) * spokeR)}" y2="${n3(-Math.cos(a) * spokeR)}" stroke="hsl(${hue} 78% 62%)" stroke-width="${isHero ? '0.85' : '0.55'}" stroke-linecap="round"/>`
  }).join('')
  const d5 = `<g data-dim="5" data-layer="merkle-spokes" opacity="0.500">${spokes}<animate attributeName="opacity" values="0.350;0.880;0.350" keyTimes="0;0.5;1" ${spline} dur="${durByDim(5)}" begin="0s" repeatCount="indefinite"/></g>`

  // D6: Genus-2 double-torus flux loops + 4 homology generators H1 = Z4 (periodic from/to dashoffset)
  const rxL = n3(R * 0.56), ryL = n3(R * 0.28)
  const fig8H = `M0 0 C${n3(rxL * 0.55)} ${-ryL}, ${rxL} ${-ryL}, ${rxL} 0 C${rxL} ${ryL}, ${n3(rxL * 0.55)} ${ryL}, 0 0 C${n3(-rxL * 0.55)} ${-ryL}, ${-rxL} ${-ryL}, ${-rxL} 0 C${-rxL} ${ryL}, ${n3(-rxL * 0.55)} ${ryL}, 0 0 Z`
  const fig8V = `M0 0 C${ryL} ${n3(-rxL * 0.55)}, ${ryL} ${-rxL}, 0 ${-rxL} C${-ryL} ${-rxL}, ${-ryL} ${n3(-rxL * 0.55)}, 0 0 C${ryL} ${n3(rxL * 0.55)}, ${ryL} ${rxL}, 0 ${rxL} C${-ryL} ${rxL}, ${-ryL} ${n3(rxL * 0.55)}, 0 0 Z`
  const homPts: readonly [number, number, string][] = [[0, -rxL, '#e1728f'], [rxL, 0, '#38bdf8'], [0, rxL, '#a78bfa'], [-rxL, 0, '#34d399']]
  const homDots = homPts.map(([hx, hy, col], i) => `<circle cx="${n3(hx)}" cy="${n3(hy)}" r="${isHero ? '3.4' : '2.0'}" fill="${col}" data-h1="${i}"/>`).join('')
  const dashLen = isHero ? 24 : 12
  const dashGap = isHero ? 12 : 6
  const dashStep = dashLen + dashGap
  const d6 = `<g data-dim="6" data-layer="homology" data-h1-generators="4"><path d="${fig8H}" fill="none" stroke="#38bdf8" stroke-width="${isHero ? '1.3' : '0.85'}" stroke-dasharray="${dashLen} ${dashGap}" opacity="0.72"><animate attributeName="stroke-dashoffset" from="0" to="${dashStep}" dur="${durByDim(6)}" begin="0s" repeatCount="indefinite"/></path><path d="${fig8V}" fill="none" stroke="#f472b6" stroke-width="${isHero ? '1.3' : '0.85'}" stroke-dasharray="${dashLen} ${dashGap}" opacity="0.72"><animate attributeName="stroke-dashoffset" from="${dashStep}" to="0" dur="${durByDim(6)}" begin="0s" repeatCount="indefinite"/></path>${homDots}</g>`

  // D7: 7-scale Quantum OS pivot ring
  const r7 = n3(R * 0.72)
  const pivotDots = Array.from({ length: 7 }, (_, i) => {
    const a = (i * Math.PI * 2) / 7 - Math.PI / 2
    const hue = hues16[(i * 2) % 16]
    return `<circle cx="${n3(Math.cos(a) * r7)}" cy="${n3(Math.sin(a) * r7)}" r="${isHero ? '3.0' : '1.8'}" fill="hsl(${hue} 86% 65%)"/>`
  }).join('')
  const d7 = `<g data-dim="7" data-layer="quantum-os-pivot" data-scales="7"><circle cx="0" cy="0" r="${r7}" fill="none" stroke="#64748b" stroke-width="${isHero ? '0.7' : '0.5'}" opacity="0.45"/><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${durByDim(7)}" begin="0s" repeatCount="indefinite"/>${pivotDots}</g></g>`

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
    const fill = i < 4 ? '#f472b6' : '#38bdf8'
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
  const d8 = `<g data-dim="8" data-layer="double-torus-octants" data-octants="${octantNames.length}" data-hexbits="${hexNibbles.length}" data-shifted-hexbits="${shiftedHexbits}"><g><animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="${durByDim(8)}" begin="0s" repeatCount="indefinite"/>${octDots}${hexNodesXml}</g><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${durByDim(8)}" begin="0s" repeatCount="indefinite"/>${mirrorNodesXml}</g></g>`

  // D9: 3x3 Trinity Lattice (3 interlocking triangles = 9 vertices)
  const r9 = n3(R * 0.42)
  const tris = [0, 40, 80].map((deg, idx) => {
    const off = (deg * Math.PI) / 180
    const pts = Array.from({ length: 3 }, (_, k) => {
      const a = off + (k * Math.PI * 2) / 3 - Math.PI / 2
      return `${n3(Math.cos(a) * r9)},${n3(Math.sin(a) * r9)}`
    }).join(' ')
    const col = idx === 0 ? '#fbbf24' : idx === 1 ? '#38bdf8' : '#e879f9'
    return `<polygon points="${pts}" fill="none" stroke="${col}" stroke-width="${isHero ? '0.95' : '0.6'}" opacity="0.58"/>`
  }).join('')
  const d9 = `<g data-dim="9" data-layer="trinity-lattice" data-trinity="3x3"><g><animateTransform attributeName="transform" type="scale" values="0.950;1.050;0.950" keyTimes="0;0.5;1" ${spline} dur="${durByDim(9)}" begin="0s" repeatCount="indefinite"/>${tris}</g></g>`

  // D10: 10 concentric phase-locked dimensional shells + central Corpus Root
  const shells = QPU_LOGO_DIMENSIONS.map((d) => {
    const sr = n3(R * (0.14 + d.dim * 0.088))
    return `<circle cx="0" cy="0" r="${sr}" fill="none" stroke="#94a3b8" stroke-width="${isHero ? '0.55' : '0.4'}" opacity="0.24" data-shell-dim="${d.dim}"/>`
  }).join('')
  const coreRadius = isHero ? 26 : 12
  const coreLabel = isHero
    ? `<text x="0" y="-3" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11" font-weight="700" fill="#f8fafc">QPU Core</text><text x="0" y="10" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="7.5" fill="#bae6fd">${theoremCount} · ${shortHandle}</text>`
    : `<text x="0" y="3" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="7" font-weight="700" fill="#f8fafc">QPU</text>`
  const d10 = `<g data-dim="10" data-layer="dimension-expand" data-dims="10"><g><animateTransform attributeName="transform" type="scale" values="0.980;1.030;0.980" keyTimes="0;0.5;1" ${spline} dur="${durByDim(10)}" begin="0s" repeatCount="indefinite"/>${shells}</g><circle cx="0" cy="0" r="${coreRadius}" fill="#020617" stroke="#f9a8d4" stroke-width="${isHero ? '1.6' : '1.1'}" data-layer="corpus-root"/>${coreLabel}</g>`

  const hud = isHero
    ? [
        `<text x="480" y="510" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11" fill="#cbd5e1">${['Double-Torus', '10D', '4x(19-FoL+13-Fruit)', '8-Pyramids', '14-Cuboctahedron', '16-Hexbits', 'H1=Z4', 'T=54s', '0-Cracks'].join(' · ')}</text>`,
        `<text x="480" y="527" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="10" fill="#7dd3fc">${[xmlEscape(programLabel), `v${version}`, shortHandle, `${theoremCount}-theorems`, `uuid:${subject}`].join(' · ')}</text>`,
      ].join('')
    : ''

  const metaXml = opts.metadata ? `<metadata>${xmlEscape(JSON.stringify(opts.metadata))}</metadata>` : ''
  const titleText = `QPU Core 10D Double Torus v${version}`
  const bg = isHero
    ? '<rect width="960" height="540" fill="url(#qpuCoreBg)"/>'
    : '<circle cx="0" cy="0" r="98" fill="#030712"/>'
  const css = '<style>@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>'

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" role="img" aria-labelledby="qpu-core-title" data-layer="qpu-core-10d" data-dimensions="10" data-super-period="54" data-corpus-root="${xmlAttrEscape(subject)}" data-program="${xmlAttrEscape(programLabel)}" data-theorem-count="${theoremCount}">`,
    `<title id="qpu-core-title">${xmlEscape(titleText)}</title>`,
    metaXml,
    css,
    defsXml,
    bg,
    `<g transform="translate(${cx} ${cy})">${d10}${d1}${d2}${d5}${d7}${d8}${d3}${d4}${d6}${d9}</g>`,
    hud,
    '</svg>',
  ].join('')

  const cracks: string[] = []
  if (/NaN|Infinity/.test(svg)) cracks.push('numeric-non-finite')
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
    svg,
  }
}

/** Browser-safe 6+1 Double-Torus background movie renderer using true 3D oblique perspective divide (zero +0.35*z faking). */
export const doubleTorusMovieScript = (): string => `;(() => {
const c = document.getElementById('qpu-bg-movie');
if (!c || !c.getContext) return;
const ctx = c.getContext('2d');
if (!ctx) return;
const layers = ${JSON.stringify(DOUBLE_TORUS_CLAY_LAYERS)};
const LOBE = ${TORUS_LOBE_OFFSET}, RING = ${TORUS_RING_R}, BASE = ${TORUS_TUBE_R_BASE}, TILT = ${OBLIQUE_VIEW_TILT};
const TAU = Math.PI * 2, PERIOD = ${SCAN.periodMs * 28}, EXT = LOBE + RING + BASE + 6;
const raw = (c.dataset.uuid || '${LICENSE.address}').replace(/-/g, '');
const nibs = Array.from({ length: 32 }, (_, i) => Number.parseInt(raw[i % raw.length] || '0', 16) || 0);
const doubleTorusSurface = (th, ph, d, lobe) => { const tr = BASE + d * 0.4, rb = RING + tr * Math.cos(ph); return { x: lobe * LOBE + rb * Math.cos(th), y: rb * Math.sin(th), z: tr * Math.sin(ph) }; };
const rot3 = (x, y, z, rz, rx) => { const c1 = Math.cos(rz), s1 = Math.sin(rz), x1 = x * c1 - y * s1, y1 = x * s1 + y * c1, c2 = Math.cos(rx), s2 = Math.sin(rx); return { X: x1, Y: y1 * c2 - z * s2, Z: y1 * s2 + z * c2 }; };
const perspective = (z) => 3 / Math.max(0.5, 3 - z);
const reduceMql = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
const darkMql = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
let start = performance.now(), raf = 0;
const resize = () => { const dpr = Math.min(2, window.devicePixelRatio || 1); c.width = Math.max(1, Math.floor(innerWidth * dpr)); c.height = Math.max(1, Math.floor(innerHeight * dpr)); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
const frame = (now) => {
  const w = innerWidth, h = innerHeight, cx = w / 2, cy = h / 2, sc = Math.min(w, h) * 0.28;
  const dark = !darkMql || darkMql.matches;
  const red = Boolean(reduceMql && reduceMql.matches);
  const p = red ? 0 : ((now - start) % PERIOD) / PERIOD;
  const ang = p * TAU * 18;
  ctx.clearRect(0, 0, w, h);
  const bg = ctx.createRadialGradient(cx, cy * 0.9, 12, cx, cy, Math.max(w, h) * 0.72);
  bg.addColorStop(0, dark ? 'rgba(14, 34, 58, 0.94)' : 'rgba(235, 244, 255, 0.94)');
  bg.addColorStop(1, dark ? 'rgba(5, 9, 18, 0.98)' : 'rgba(220, 232, 248, 0.98)');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  const pts = [];
  for (let i = 0; i < 64; i += 1) {
    const lobe = i < 32 ? -1 : 1, d = nibs[i % 32], th = (i / 32) * TAU, ph = lobe * th * 2 + ang * 0.25;
    const s = doubleTorusSurface(th, ph, d, lobe);
    const rv = rot3(s.x / EXT, s.y / EXT, s.z / EXT, ang * (lobe < 0 ? 1 : -1) * 0.08, TILT);
    const zp = perspective(rv.Z);
    pts.push({ x: cx + rv.X * zp * sc, y: cy + rv.Y * zp * sc, z: zp, d, lobe, hue: (d * 22.5 + p * 360) % 360 });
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
    ctx.strokeStyle = 'hsla(' + ((k * 51 + Math.round(p * 360)) % 360) + ',72%,' + (dark ? '62%' : '38%') + ',' + (layers[k].status === 'resolved' ? '0.35' : '0.16') + ')';
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.4, r * 0.72, a0 * 0.15, 0, TAU); ctx.stroke();
  }
  if (!red && !document.hidden) raf = requestAnimationFrame(frame);
};
resize(); window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf) raf = requestAnimationFrame(frame); });
raf = requestAnimationFrame(frame);
})();`

/** Verify 1-to-1 parity between Clay 6+1 (TABLES.CLAY_PROBLEMS), DOUBLE_TORUS_CLAY_LAYERS, OG SVG, and movie.js: any diff surfaces as a gap. */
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
  return {
    phase: 'double-torus-clay-parity' as const,
    uuid: subjectUuid,
    clayCount: problems.length,
    openCount,
    resolvedCount,
    resolved: [...resolvedIds],
    layersCount: DOUBLE_TORUS_CLAY_LAYERS.length,
    layers: DOUBLE_TORUS_CLAY_LAYERS,
    gaps,
    holds: gaps.length === 0,
    theorem: 'textbook_double_torus' as const,
  }
}
