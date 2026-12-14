// The scannable stream: a block's address spread over time as a multidimensional animation — one frame per character of the UUID
// (36 frames of 108 ms, the third harmonic's period: 36 × 108 = 3888 = 432 × 9, the vortex period, textbook_scan_stream), each digit a hue
// (sixteen hues, 22.5° apart), a glyph (the Glagolitic numeral of the digit) and an angle (its place in the stream), the four dashes
// black frames — so a single frame links nothing and only a stream of frames, sampled by a device, reads the address back (scan).
// The same stream is the device's randomness: the phase at which an interaction lands is one of 3888 milliseconds (eleven bits a sample,
// textbook_phase_bits), folded with the device's own crypto nonce into a seed the seal tool takes (entropy). Used in the Open Graph
// image of every block (an animated SVG: a scraper shows one frame, a stream reads the link) and in the shadcn items (the CSS of the stream).
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { uuid, seal, stamp, channel, reflection, canonicalText, style, openGraphMediaUrl, posInt } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { SCAN, KEY, ANGLES, coilColour, toFrames, getFramesGradient, programHues, castRays } from '../../../../../../../../7/2/1/a/a/e/7/d/index.ts'
import { orderUsage } from '../../../../../../../../4/5/8/2/8/f/3/f/index.ts'
import { checkWitnesses, mergeWitnesses } from '../../../../../../../../d/7/8/3/e/4/6/3/index.ts'
import { merkleTree } from '../../../../../../../../e/1/9/1/6/4/9/c/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { theoremEvidence } from '../../../../../../../../e/5/1/d/e/c/1/5/index.ts'
import { LICENSE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { WEBSITE_ORIGIN } from '../../../../../../../../4/a/1/6/6/9/b/c/index.ts'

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
  const sweep = `<rect x="24" y="456" width="30" height="148" fill="#ffffff" opacity="0.28"><animate attributeName="x" from="24" to="1144" dur="${dur}" repeatCount="indefinite"/></rect>`
  const metaJson = xmlEscape(JSON.stringify({ '@context': SCHEMA_ORG, '@type': 'ImageObject', encodingFormat: 'image/svg+xml', identifier: subject, contentUrl: openGraphMediaUrl(subject, origin), license: LICENSE.deed }))
  const ogTitleId = 'qpu-og-title'
  const ogDescId = 'qpu-og-desc'
  const labelledBy = `aria-labelledby="${ogTitleId} ${ogDescId}"`
  const rootAttrs = [`xmlns="${SVG_NS}"`, `viewBox="0 0 1200 630"`, `width="1200"`, `height="630"`, `role="img"`, labelledBy, `data-uuid="${subject}"`, `data-period-ms="${SCAN.periodMs}"`, `data-frames="${SCAN.frames}"`, `data-witnesses="${witnesses.length}"`, `data-clusters="${1 + cluster.peers.length}"`, `data-dimensions="4"`, `data-cracks="${allCracks.length}"`].join(' ')
  return `<svg ${rootAttrs}><title id="${ogTitleId}">QPU ${subject}</title><desc id="${ogDescId}">${subject} ${witnesses.length}/${cluster.peers.length}</desc><metadata>${metaJson}</metadata><style>@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style><rect width="1200" height="630" fill="#0b0d12"/>${sigmaChords}${witnessNodes}${hubWheel}${hubRing}<circle cx="${pcx}" cy="${pcy}" r="168" stroke="#334155" stroke-width="1" stroke-dasharray="4 6" fill="none"/>${peerCenter}${peerLayer}${bars.join('')}${sweep}</svg>`
}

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
          return ev.entries.filter((e) => e.status !== 'verified').map((e) => {
            const h = hexByKey.get(e.key) ?? ''
            return { label: e.key, status: e.status, uuid: /^[0-9a-f]{32}$/.test(h) ? addressOfHex(h) : uuid(e.key) }
          })
        })()

  const mode = typeof opts.uuid === 'string' && opts.uuid.trim() ? 'single' as const : Array.isArray(opts.uuids) && opts.uuids.length > 0 ? 'uuids' as const : 'unverified' as const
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
    holds: Boolean(decoded.length > 0 && crackedCount === 0 && cracks.length === 0),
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
  return {
    phase: 'open-graph-media' as const,
    kind: 'product' as const,
    uuid: subject,
    mediaType: 'image/svg+xml' as const,
    width: 1200 as const,
    height: 630 as const,
    url,
    openGraph: anim.openGraph,
    cluster: anim.cluster,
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
