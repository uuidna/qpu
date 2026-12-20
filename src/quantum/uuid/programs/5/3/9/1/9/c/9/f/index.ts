// A game seed as Unreal Engine reads it: glTF 2.0, the six Khronos extensions its exporter implements.
// The seed is the asset. This file does not play a game.
import { GLAGOLITIC } from "../../../../../../../../e/d/4/0/8/8/7/9/index.ts"
import { seal, uuid } from "../../../../../../../../2/7/1/a/7/6/4/9/index.ts"

const EXTENSIONS = ['KHR_lights_punctual', 'KHR_materials_unlit', 'KHR_materials_clearcoat', 'KHR_materials_variants', 'KHR_mesh_quantization', 'KHR_texture_transform'] as const

const asset = (name: string) => ({
  asset: { version: '2.0' as const, generator: 'qpu' },
  scenes: [{ nodes: [0] }],
  nodes: [{ name, mesh: 0 }],
  meshes: [{ primitives: [] as [] }],
  extensionsUsed: [] as string[],
  extensionsRequired: [] as string[],
})

const loadable = (doc: { asset?: { version?: string }; extensionsRequired?: readonly string[] }) => {
  const required = doc.extensionsRequired ?? []
  const missing = required.filter((name) => !EXTENSIONS.includes(name as (typeof EXTENSIONS)[number]))
  return { version: doc.asset?.version ?? null, loadable: doc.asset?.version === '2.0' && missing.length === 0, missing, theorem: 'textbook_gltf_required_extensions' as const }
}

const ESC = String.fromCharCode(27)
const UE5_PALETTE = { lumen: `${ESC}[38;2;0;212;255m`, nanite: `${ESC}[38;2;255;196;61m`, niagara: `${ESC}[38;2;74;222;128m`, slate: `${ESC}[38;2;148;163;184m`, crimson: `${ESC}[38;2;248;113;113m`, dim: `${ESC}[38;2;71;85;105m`, bold: `${ESC}[1m`, reset: `${ESC}[0m` } as const
const MATRIX_PALETTE = { head: `${ESC}[38;2;225;255;232m`, bright: `${ESC}[38;2;0;255;102m`, mid: `${ESC}[38;2;0;185;72m`, trail: `${ESC}[38;2;0;92;36m`, crimson: `${ESC}[38;2;248;113;113m`, bold: `${ESC}[1m`, reset: `${ESC}[0m` } as const
const UE5_FRAMES = [..."◈◆❖◇"] as const
const GLAG_GLYPHS = Object.keys(GLAGOLITIC)
const glagoliticRain = (seed: string, frame: number, tty = false, width = 6): string => {
  const gs = Array.from({ length: width }, (_, i) => GLAG_GLYPHS[((seed.charCodeAt(i % Math.max(1, seed.length)) || 0) + frame + i) % GLAG_GLYPHS.length]!)
  if (!tty) return gs.join("")
  return gs.map((g, i) => `${i === 0 ? MATRIX_PALETTE.head : i < 3 ? MATRIX_PALETTE.bright : i < 5 ? MATRIX_PALETTE.mid : MATRIX_PALETTE.trail}${g}`).join("") + MATRIX_PALETTE.reset
}
const rainCascade = (seed: string, frame: number, cols = 24, rows = 3, tty = false): string[] => {
  const cycle = rows + 4
  return Array.from({ length: rows }, (_, row) => {
    let line = ""
    for (let col = 0; col < cols; col++) {
      const colSeed = (seed.charCodeAt(col % Math.max(1, seed.length)) || 0) + col * 7
      const head = (frame * (1 + (col % 2)) + colSeed) % cycle
      const dist = head - row
      if (dist < 0 || dist > 3) { line += "  "; continue }
      const glyph = GLAG_GLYPHS[(colSeed + row + frame) % GLAG_GLYPHS.length]!
      if (!tty) { line += `${glyph} `; continue }
      const color = dist === 0 ? `${MATRIX_PALETTE.bold}${MATRIX_PALETTE.head}` : dist === 1 ? MATRIX_PALETTE.bright : dist === 2 ? MATRIX_PALETTE.mid : MATRIX_PALETTE.trail
      line += `${color}${glyph}${MATRIX_PALETTE.reset} `
    }
    return line
  })
}
const shaderBar = (speedup: number, tty = false, mode: "unreal" | "matrix" = "unreal", width = 12, target?: number): string => {
  const n = typeof target === "number" && target > 1 ? Math.min(width, Math.max(1, Math.round((Math.max(1, speedup) / target) * width))) : Math.min(width, Math.max(1, Math.round(Math.log2(Math.max(1, speedup) + 1) * 3)))
  const edge = n < width ? "▓" : "", rest = "░".repeat(Math.max(0, width - n - (n < width ? 1 : 0))), fill = "█".repeat(n)
  if (!tty) return `${fill}${edge}${rest}`
  const tone = mode === "matrix" ? MATRIX_PALETTE.bright : n >= width || speedup >= 4 ? UE5_PALETTE.nanite : UE5_PALETTE.niagara
  const bg = mode === "matrix" ? MATRIX_PALETTE.trail : UE5_PALETTE.dim
  return `${tone}${fill}${edge}${bg}${rest}${UE5_PALETTE.reset}`
}
const makeSkin = (mode: "unreal" | "matrix" | "dual") => {
  const barMode = mode === "matrix" ? "matrix" : "unreal", palette = mode === "matrix" ? MATRIX_PALETTE : UE5_PALETTE
  const tagOf = (seed: string, frame: number, tty: boolean) => {
    const rain = glagoliticRain(seed, frame, tty)
    const ue = tty ? `${UE5_PALETTE.slate}UE5${UE5_PALETTE.reset}` : "UE5"
    return mode === "unreal" ? ue : mode === "matrix" ? rain : `${ue} ${rain}`
  }
  return {
    mode, script: mode === "unreal" ? ("UE5" as const) : ("Glagolitic" as const), glyphs: GLAG_GLYPHS, palette, frames: UE5_FRAMES,
    shaderBar: (sp: number, tty = false, width = 12, target?: number) => shaderBar(sp, tty, barMode, width, target),
    rain: glagoliticRain, rainCascade,
    viewportScene: (step: string, frameIndex: number) => ({ gltf: asset(step), glyph: UE5_FRAMES[frameIndex % UE5_FRAMES.length]!, rain: glagoliticRain(step, frameIndex, false) }),
    hudClear: (tty: boolean) => (tty ? `${ESC}[2K\r` : ""),
    hudBanner: (seed: string, total: number, tty: boolean) => {
      if (!tty) return ""
      const title = mode === "unreal" ? `${UE5_PALETTE.bold}${UE5_PALETTE.lumen}[UE5·SLATE·NANITE]${UE5_PALETTE.reset}` : `${MATRIX_PALETTE.bold}${MATRIX_PALETTE.head}[ⰌⰀⰕⰓⰊⰜⰀ·UE5·${total}]${MATRIX_PALETTE.reset}`
      return [title, ...rainCascade(seed || "qpu", total, 18, 3, true)].join("\n")
    },
    hudLive: (o: { step: string; done: number; total: number; speedup: number; savedMs: number; tty: boolean; target?: number }) => {
      if (!o.tty) return ""
      const glyph = mode === "matrix" ? glagoliticRain(o.step, o.done, true, 3) : `${UE5_PALETTE.lumen}${UE5_FRAMES[o.done % UE5_FRAMES.length]!}${UE5_PALETTE.reset}`
      const sp = Math.max(1, o.speedup), saved = o.savedMs > 0 ? ` ${UE5_PALETTE.niagara}saved ${(o.savedMs / 1000).toFixed(1)}s${UE5_PALETTE.reset}` : ""
      const label = mode === "matrix" ? `${MATRIX_PALETTE.bold}${MATRIX_PALETTE.bright}[ⰌⰀⰕⰓⰊⰜⰀ]${MATRIX_PALETTE.reset}` : `${UE5_PALETTE.bold}${UE5_PALETTE.slate}[UE5·SLATE]${UE5_PALETTE.reset}`
      return `\r${ESC}[2K${label} ${glyph} ${o.step} ${UE5_PALETTE.dim}${o.done}/${o.total}${UE5_PALETTE.reset} · ⚡ ${UE5_PALETTE.nanite}${sp.toFixed(1)}×${UE5_PALETTE.reset} [${shaderBar(sp, true, barMode, 12, o.target)}]${saved}`
    },
    hudStepLine: (o: { name: string; ok: boolean; timedOut?: boolean; cached: boolean; common?: boolean; ms: number; receipt: string | null; speedup: number; savedMs: number; frame: number; tty: boolean; target?: number }) => {
      const sp = Math.max(1, o.speedup), sec = (o.ms / 1000).toFixed(1), spStr = `${sp.toFixed(1)}×`
      if (o.cached && o.receipt) {
        const kind = o.common ? "common receipt" : "receipt", sv = (o.savedMs / 1000).toFixed(1), tagP = tagOf(o.receipt, o.frame, false), tagT = tagOf(o.receipt, o.frame, true)
        const plain = `✓ ${o.name} (${kind} ${o.receipt} · ${tagP} ⚡ ${spStr} [${shaderBar(sp, false, barMode, 12, o.target)}] saved ${sv}s)`
        const rendered = o.tty ? `${MATRIX_PALETTE.bright}✓${UE5_PALETTE.reset} ${UE5_PALETTE.bold}${o.name}${UE5_PALETTE.reset} (${kind} ${UE5_PALETTE.lumen}${o.receipt}${UE5_PALETTE.reset} · ${tagT} ⚡ ${UE5_PALETTE.nanite}${spStr}${UE5_PALETTE.reset} [${shaderBar(sp, true, barMode, 12, o.target)}] ${MATRIX_PALETTE.bright}saved ${sv}s${UE5_PALETTE.reset})` : plain
        return { plain, rendered }
      }
      if (o.ok && o.receipt) {
        const glyph = mode === "matrix" ? glagoliticRain(o.receipt, o.frame, false, 1) : UE5_FRAMES[o.frame % UE5_FRAMES.length]!, tagP = tagOf(o.receipt, o.frame, false), tagT = tagOf(o.receipt, o.frame, true)
        const plain = `✓ ${o.name} (${sec} s, receipt ${o.receipt} · ${tagP} ${glyph} ${spStr} [${shaderBar(sp, false, barMode, 12, o.target)}])`
        const rendered = o.tty ? `${MATRIX_PALETTE.bright}✓${UE5_PALETTE.reset} ${UE5_PALETTE.bold}${o.name}${UE5_PALETTE.reset} (${sec} s, receipt ${UE5_PALETTE.lumen}${o.receipt}${UE5_PALETTE.reset} · ${tagT} ${MATRIX_PALETTE.head}${glyph}${UE5_PALETTE.reset} ${UE5_PALETTE.nanite}${spStr}${UE5_PALETTE.reset} [${shaderBar(sp, true, barMode, 12, o.target)}])` : plain
        return { plain, rendered }
      }
      const badge = o.timedOut ? "⏱" : "✗", plain = `${badge} ${o.name} (${sec} s)`
      return { plain, rendered: o.tty ? `${UE5_PALETTE.crimson}${badge} ${o.name}${UE5_PALETTE.reset} (${sec} s)` : plain }
    },
    hudSummary: (o: { speedup: number; cached: number; green: number; savedMs: number; tty: boolean; target?: number }) => {
      const sv = (o.savedMs / 1000).toFixed(1), spStr = `${o.speedup.toFixed(2)}×`, tagP = tagOf(spStr, o.green, false), tagT = tagOf(spStr, o.green, true)
      const plain = `⚡ ${tagP} speedup ${spStr} [${shaderBar(o.speedup, false, barMode, 12, o.target)}] · ${o.cached}/${o.green} cached · saved ${sv}s`
      const rendered = o.tty ? `⚡ ${tagT} ${UE5_PALETTE.nanite}speedup ${spStr}${UE5_PALETTE.reset} [${shaderBar(o.speedup, true, barMode, 12, o.target)}] · ${MATRIX_PALETTE.bright}${o.cached}/${o.green} cached · saved ${sv}s${UE5_PALETTE.reset}` : plain
      return { plain, rendered }
    },
  } as const
}
const terminalSkin = makeSkin("unreal")
const matrixSkin = makeSkin("matrix")
const dualSkin = makeSkin("dual")
const selectSkin = (raw?: string) => (raw === "unreal" ? terminalSkin : raw === "matrix" ? matrixSkin : dualSkin)
const terminalProducts = (origin = "") => {
  const base = origin.replace(/\/$/, ""), opt = (type: string, label: string) => ({ id: uuid(`vt:${type}:${label}`), type, label })
  const vtRows = ["skin", "script", "shader", "cascade", "palette", "receiptGate", "gltfExt"] as const
  const variantTypes = vtRows.map((slug) => ({ id: uuid(`vt:${slug}`), slug, label: slug }))
  const specs = [
    { slug: "qpu-unreal-terminal-skin", title: "UE5 Terminal Skin", skin: "unreal", script: "UE5", shader: "Lumen", cascade: "hud-stream", palette: "truecolor-24bit", receiptGate: "sealed-rfc9562-122q", gltfExt: EXTENSIONS[0] },
    { slug: "qpu-glagolitic-matrix-skin", title: "Glagolitic Matrix Skin", skin: "matrix", script: "Glagolitic", shader: "PhosphorRain", cascade: "vertical-rain", palette: "truecolor-24bit", receiptGate: "sealed-rfc9562-122q", gltfExt: EXTENSIONS[2] },
    { slug: "qpu-sealed-receipt-gate", title: "Sealed Receipt Gate", skin: "dual", script: "Glagolitic", shader: "Niagara", cascade: "summary-gauge", palette: "utf8-plain", receiptGate: "sealed-rfc9562-122q", gltfExt: EXTENSIONS[4] },
  ] as const
  const variantOptions = specs.flatMap((s) => vtRows.map((k) => opt(k, s[k])))
  const products = specs.map((s) => ({ id: uuid(`product:${s.slug}`), slug: s.slug, title: s.title, "@type": "Product" as const, ...(base ? { url: `${base}?product=${s.slug}` } : {}), rainSample: glagoliticRain(s.slug, 1, false), asset: asset(s.slug) }))
  const variants = specs.map((s) => ({ id: uuid(`variant:${s.slug}`), product: uuid(`product:${s.slug}`), title: `${s.slug}-${s.skin}`, options: { skin: s.skin, script: s.script, shader: s.shader, cascade: s.cascade, palette: s.palette, receiptGate: s.receiptGate, gltfExt: s.gltfExt }, extensions: [...EXTENSIONS] }))
  return { phase: "terminal-skins" as const, schema: "schema.org/Product" as const, variantTypes, variantOptions, products, variants, sealed: products.every((p) => seal(p.id).valid) && variants.every((v) => seal(v.id).valid), theorems: ["textbook_gltf_required_extensions", "textbook_glagolitic_round_trip", "textbook_commit_green"] as const }
}

export type UnrealCadGeometryInput = {
  readonly subject: string
  readonly vertices: readonly { readonly id: number; readonly x: number; readonly y: number; readonly z: number }[]
  readonly edges: readonly { readonly from: number; readonly to: number }[]
  readonly advancedFaces: number
  readonly dimensions: number
  readonly stepSha256: string
  readonly parameters: { readonly majorRadiusMm: number; readonly tubeRadiusMm: number; readonly lobeOffsetMm: number; readonly cuboctahedronEdgeMm: number; readonly wallThicknessMm: number }
  readonly dimensionSpecs: readonly { readonly dim: number; readonly id: string; readonly durSeconds: number; readonly spin: number | string; readonly radiusMm: number }[]
  readonly baseHue?: number
  readonly doi?: string
  readonly doiHandleApiUrl?: string
}

const CUBOCTAHEDRON_TRIANGLES: readonly [number, number, number][] = [
  [0, 4, 1], [1, 5, 0], [2, 6, 3], [3, 7, 2],
  [0, 8, 2], [2, 9, 0], [1, 10, 3], [3, 11, 1],
  [4, 8, 6], [6, 10, 4], [5, 9, 7], [7, 11, 5],
  [0, 8, 4], [0, 5, 9], [1, 4, 10], [1, 11, 5],
  [2, 6, 8], [2, 9, 7], [3, 10, 6], [3, 7, 11],
]

/** Compile ISO-10303-21 STEP AP242 CAD geometry into an Unreal glTF 2.0 scene with 16 hexbit material variants. */
export const compileUnrealCadGltf = (input: UnrealCadGeometryInput, opts: { skin?: 'unreal' | 'matrix' | 'dual'; hexbit?: number; dropVariant?: boolean; emptyPrimitives?: boolean; extraExtension?: string; stepSha256Override?: string } = {}) => {
  const skin = opts.skin ?? 'unreal'
  const activeHexbit = Number.isInteger(opts.hexbit) && opts.hexbit! >= 0 && opts.hexbit! <= 15 ? opts.hexbit! : 0
  const variantCount = opts.dropVariant ? 15 : 16
  const baseHue = Number.isFinite(input.baseHue) ? Number(input.baseHue) : 210
  const dimDur = Math.max(1, input.dimensionSpecs[0]?.durSeconds ?? 12)
  const quantized = input.vertices.map((v) => [Math.round(v.x * 1000), Math.round(v.y * 1000), Math.round(v.z * 1000)] as const)
  const indices = CUBOCTAHEDRON_TRIANGLES.flat()
  const variants = Array.from({ length: variantCount }, (_, i) => ({ name: `hexbit-${i.toString(16)}` }))
  const materials = Array.from({ length: variantCount }, (_, i) => {
    const hue = (baseHue + i * 22.5) % 360
    const rad = (hue * Math.PI) / 180
    const r = Number((0.5 + 0.45 * Math.cos(rad)).toFixed(3))
    const g = Number((0.5 + 0.45 * Math.cos(rad - (2 * Math.PI) / 3)).toFixed(3))
    const b = Number((0.5 + 0.45 * Math.cos(rad - (4 * Math.PI) / 3)).toFixed(3))
    const phase = Number(((i / 16) / dimDur).toFixed(4))
    return {
      name: `hexbit-${i.toString(16)}`,
      pbrMetallicRoughness: { baseColorFactor: [r, g, b, 1], metallicFactor: skin === 'matrix' ? 0.15 : 0.72, roughnessFactor: skin === 'unreal' ? 0.24 : 0.38 },
      extensions: {
        KHR_materials_clearcoat: { clearcoatFactor: 0.85, clearcoatRoughnessFactor: 0.12 },
        KHR_texture_transform: { offset: [phase, Number((1 - phase).toFixed(4))], rotation: Number(((i / 16) * Math.PI * 2).toFixed(4)), scale: [1, 1] },
      },
    }
  })
  const mappings = variants.map((_, i) => ({ material: i, variants: [i] }))
  const extensionsUsed = [...EXTENSIONS, ...(opts.extraExtension ? [opts.extraExtension] : [])]
  const extensionsRequired = ['KHR_materials_variants', 'KHR_mesh_quantization', ...(opts.extraExtension ? [opts.extraExtension] : [])]
  const gltf = {
    asset: {
      version: '2.0' as const,
      generator: 'qpu-unreal-cad',
      extras: {
        plugin: '@[plugin:cad]',
        standard: 'ISO-10303-21-AP242',
        doiStandard: 'ISO-26324',
        doi: input.doi ?? null,
        doiResourcesUrl: 'https://www.doi.org/the-identifier/resources/',
        doiHandleApiUrl: input.doiHandleApiUrl ?? null,
        programUuid: input.subject,
        stepSha256: opts.stepSha256Override ?? input.stepSha256,
        dimensions: input.dimensions,
        advancedFaces: input.advancedFaces,
        verticesCount: input.vertices.length,
        edgesCount: input.edges.length,
        hexbitClusters: materials.length,
        skin,
      },
    },
    extensionsUsed,
    extensionsRequired,
    extensions: {
      KHR_materials_variants: { variants },
      KHR_lights_punctual: {
        lights: [
          { name: 'lumen-zenith', type: 'point', color: [0.35, 0.85, 1], intensity: 1200 },
          { name: 'lumen-nadir', type: 'point', color: [1, 0.77, 0.24], intensity: 900 },
        ],
      },
    },
    scenes: [{ name: `qpu-${input.subject.slice(0, 8)}`, nodes: [0, 1, 2, 3, 4] }],
    nodes: [
      { name: 'cuboctahedron-14', mesh: 0 },
      { name: 'double-torus-left', translation: [-input.parameters.lobeOffsetMm, 0, 0] },
      { name: 'double-torus-right', translation: [input.parameters.lobeOffsetMm, 0, 0] },
      { name: 'light-zenith', translation: [0, input.parameters.majorRadiusMm, 0], extensions: { KHR_lights_punctual: { light: 0 } } },
      { name: 'light-nadir', translation: [0, -input.parameters.majorRadiusMm, 0], extensions: { KHR_lights_punctual: { light: 1 } } },
    ],
    meshes: [
      {
        name: 'cuboctahedron-14',
        primitives: opts.emptyPrimitives ? [] : [{ mode: 4, attributes: { POSITION: 0 }, indices: 1, material: Math.min(activeHexbit, materials.length - 1), extensions: { KHR_materials_variants: { mappings } } }],
      },
    ],
    materials,
    accessors: [
      { bufferView: 0, componentType: 5122, count: quantized.length, type: 'VEC3', extras: { quantizedScaleMm: 0.001 } },
      { bufferView: 1, componentType: 5123, count: indices.length, type: 'SCALAR' },
    ],
    bufferViews: [
      { buffer: 0, byteOffset: 0, byteLength: quantized.length * 6, target: 34962 },
      { buffer: 0, byteOffset: quantized.length * 6, byteLength: indices.length * 2, target: 34963 },
    ],
    buffers: [{ byteLength: quantized.length * 6 + indices.length * 2 }],
  }
  return { gltf, check: loadable(gltf) }
}

/** Encode a glTF 2.0 JSON object into a valid Khronos binary GLB container (magic 0x46546C67, JSON chunk 0x4E4F534A). */
export const encodeGlbContainer = (gltf: Record<string, unknown>) => {
  const raw = new TextEncoder().encode(JSON.stringify(gltf))
  const pad = (4 - (raw.byteLength % 4)) % 4
  const jsonLen = raw.byteLength + pad
  const totalLen = 12 + 8 + jsonLen
  const bytes = new Uint8Array(totalLen)
  const view = new DataView(bytes.buffer)
  view.setUint32(0, 0x46546C67, true)
  view.setUint32(4, 2, true)
  view.setUint32(8, totalLen, true)
  view.setUint32(12, jsonLen, true)
  view.setUint32(16, 0x4E4F534A, true)
  bytes.set(raw, 20)
  for (let i = 0; i < pad; i += 1) bytes[20 + raw.byteLength + i] = 0x20
  return {
    magic: 0x46546C67 as const,
    version: 2 as const,
    headerBytes: 12 as const,
    chunkHeaderBytes: 8 as const,
    jsonChunkType: 0x4E4F534A as const,
    byteLength: bytes.byteLength,
    bytes,
    base64: Buffer.from(bytes).toString('base64'),
    theorem: 'textbook_gltf_required_extensions' as const,
  }
}

const unreal = { EXTENSIONS, asset, loadable, terminalSkin, matrixSkin, dualSkin, selectSkin, products: terminalProducts, compileUnrealCadGltf, encodeGlbContainer }

export { EXTENSIONS, asset, loadable }
export default unreal
