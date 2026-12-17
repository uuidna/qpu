// The key is 432: the stylesheet derives from it, and each block's accent derives from the middle part of its own
// content-addressed UUID read as CMYK. Deterministic and dependency-free: equal content gives equal colour on any host.
// The a432 harmonic default is the program side of the unit, offered for anyone's free benefit under attribution; the QPU
// framework, over UUID or by any other means, is the other side, licensed for commercial use by the author on request (see README, License).

import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { GLAGOLITIC } from '../../../../../../../../e/d/4/0/8/8/7/9/index.ts'
/** the Glagolitic numeral of a seed (1..9) and of its reflection (10 − seed, 10 among them): the rosetta of the rays, one signal in two scripts */
export const GLAGOLITIC_OF: Readonly<Record<number, string>> = Object.fromEntries(Object.entries(GLAGOLITIC).filter(([, v]) => v <= 10).map(([k, v]) => [v, k]))
export const KEY = 432
/** The scannable stream, a frame per character of a UUID, as the kernel states it, found by its form: frames × a frame's ms = key × vortex.
 *  A digit is a hue, a dash a black frame; one frame links nothing, a stream reads the address. */
const [frames, frameMs, vortex] = THEOREMS.map((t) => new RegExp(`^(\\d+) \\* (\\d+) = ${KEY} \\* (\\d+)$`).exec(t.statement)).find(Boolean)!.slice(1).map(Number) as [number, number, number]
export const SCAN = { frameMs, frames, periodMs: frames * frameMs, vortex, statement: `${frames} * ${frameMs} = ${KEY} * ${vortex}`, hueStep: 360 / 16, theorem: 'textbook_scan_stream' } as const
export const toFrames = (uuid: string) => [...uuid.toLowerCase()].map((char, i) => { const dash = char === '-'; const d = dash ? -1 : parseInt(char, 16); return { i, char, kind: (dash ? 'dash' : 'digit') as 'dash' | 'digit', hue: dash ? null : d * SCAN.hueStep, glyph: dash ? '·' : (GLAGOLITIC_OF[d] ?? char), angle: i * (360 / SCAN.frames), start: i * SCAN.frameMs } })
export const getFramesGradient = (uuid: string): string => `linear-gradient(90deg, ${toFrames(uuid).map((f, i) => `${f.hue === null ? 'hsl(0 0% 0%)' : `hsl(${f.hue} 62% 44%)`} ${((i / SCAN.frames) * 100).toFixed(3)}% ${(((i + 1) / SCAN.frames) * 100).toFixed(3)}%`).join(', ')})`
/** The harmonic series of the key downward by halving, each read as a hue in degrees. */
export const HARMONICS = [432, 216, 108, 54, 27] as const
export const hue = (hz: number): number => hz % 360

type Cmyk = { c: number; m: number; y: number; k: number }
type Rgb = [number, number, number]
/** The UUID's middle part (time_mid, time_hi_and_version, clock_seq) as four CMYK channels from three hex digits each. */
export const cmykOfUuid = (uuid: string): Cmyk => {
  const middle = uuid.replace(/-/g, '').slice(8, 20)
  const ch = (i: number) => parseInt(middle.slice(i * 3, i * 3 + 3), 16) / 0xfff
  return { c: ch(0), m: ch(1), y: ch(2), k: ch(3) }
}
/** When coins fuse to coils the colour is green, the heart chakra's (the fourth of seven): the coin's a432 hue (432 mod 360 = 72) advanced by a
 *  ninth of the key (432 / 9 = 48) is 120, green (textbook_coil_green); its CMYK is cyan and yellow full, no magenta, no black — the CSS variables
 *  --qpu-coin and --qpu-coil carry both hues, the block rule turns green under data-coil. */
const cmykOfRgb = ([r, g, b]: Rgb): Cmyk => { const k = 1 - Math.max(r, g, b) / 255; const f = (v: number) => (k === 1 ? 0 : Math.round(((1 - v / 255 - k) / (1 - k)) * 100) / 100); return { c: f(r), m: f(g), y: f(b), k: Math.round(k * 100) / 100 } }
export const rgbOfHsl = (h: number, s: number, l: number): Rgb => { const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2; const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]; return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)] }
export const coilColour = (key: number = KEY) => {
  const coin = hue(key), coil = coin + key / 9
  const rgb = rgbOfHsl(coil, 1, 0.5), cmyk = cmykOfRgb(rgb)
  return { coin: { hue: coin, css: `hsl(${coin} 62% 44%)`, says: PROSE.quantumProcessingUnitTheme_says3 }, coil: { hue: coil, css: `hsl(${coil} 62% 44%)`, rgb, cmyk, cmykCss: `device-cmyk(${cmyk.c} ${cmyk.m} ${cmyk.y} ${cmyk.k})`, chakra: { index: 4, of: 7, name: 'heart' }, says: PROSE.quantumProcessingUnitTheme_says4 }, theorem: 'textbook_coil_green', relation: `${key} % 360 + ${key} / 9 = ${coil}` }
}
const rgbOfCmyk = ({ c, m, y, k }: Cmyk): Rgb => [Math.round(255 * (1 - c) * (1 - k)), Math.round(255 * (1 - m) * (1 - k)), Math.round(255 * (1 - y) * (1 - k))]
export const accentOfUuid = (uuid: string): string => { const [r, g, b] = rgbOfCmyk(cmykOfUuid(uuid)); return `rgb(${r} ${g} ${b})` }

/** The program of a UUID presented by hue, moved by the params in the tail of the same UUID: the ten program digits (the channel's reading of
 *  the middle) each a hue (sixteen, 22.5° apart: sixteen times forty-five is two turns, textbook_hue_steps), rotated by the tail's angle (its 48-bit
 *  reading on the circle) — the params of a call are folded into its address, so the tail carries them and nothing outside the UUID moves the ring.
 *  Every step keeps its distance to every other (h + s − (g + s) = h − g, textbook_hue_shift): the same program is the same ring at another angle. */
export const programHues = (uuid: string) => {
  const hex = uuid.replace(/-/g, '').toLowerCase()
  const digits = [hex[12]!, ...hex.slice(13, 16), hex[16]!, ...hex.slice(17, 20), ...hex.slice(8, 10)].map((c) => parseInt(c, 16))
  const shift = parseInt(hex.slice(20), 16) % 360
  const steps = digits.map((digit, step) => ({ step, digit, hue: (digit * 22.5 + shift) % 360 }))
  return { shift, steps, first: steps[0]!.hue, last: steps[steps.length - 1]!.hue, ring: `conic-gradient(${steps.map((s, i) => `hsl(${s.hue} 62% 44%) ${i * 36}deg ${(i + 1) * 36}deg`).join(', ')})`, theorem: 'textbook_hue_shift' }
}
/** The rays of a sequence of UUIDs set next to each other at full speed: each ring rotated by its own tail, the seam between neighbours the distance
 *  between the last hue of one and the first of the next; a seam of zero, or two identical rings, is a collision — entropy, exposed as a lead to
 *  harmonise (the rosetta: the Glagolitic signal of each seed beside its reflection), never silently drawn over. */
export const castRays = (uuids: readonly string[]) => {
  const rings = uuids.map((u) => ({ uuid: u, ...programHues(u), signal: GLAGOLITIC_OF[(parseInt(u.replace(/-/g, '').slice(20), 16) || 0) % 9 + 1] ?? '' }))
  const seams = rings.slice(1).map((r, i) => { const prev = rings[i]!; const d = Math.abs(r.first - prev.last); const seam = Math.min(d, 360 - d); return { from: prev.uuid, to: r.uuid, seam, fits: seam > 0 } })
  const identical = rings.flatMap((r, i) => rings.slice(i + 1).filter((o) => o.ring === r.ring).map((o) => ({ a: r.uuid, b: o.uuid })))
  // every collision is a lead an MCP client works through: discover (the neighbours' rays), develop (the next step of the program, whose address has a new tail), optimise (the step with the greatest seam), all with the findings
  const via = (a: string, b: string) => ({ discover: { tool: 'css', arguments: { uuids: [a, b] } }, develop: { tool: 'wave', arguments: { statement: `next step of ${b}`, uuid: b }, says: PROSE.quantumProcessingUnitTheme_says5 }, optimise: { tool: 'css', arguments: { uuids: [a, b] }, says: PROSE.quantumProcessingUnitTheme_says6 }, workflow: ['discover', 'develop', 'optimise'] })
  const leads = [
    ...seams.filter((s) => !s.fits).map((s) => ({ id: `ray-seam-${s.from.slice(0, 8)}-${s.to.slice(0, 8)}`, statement: proseFill(PROSE.quantumProcessingUnitTheme_statement7, s.from, s.to), status: 'open' as const, reason: PROSE.quantumProcessingUnitTheme_reason8, via: via(s.from, s.to) })),
    ...identical.map((p) => ({ id: `ray-identical-${p.a.slice(0, 8)}-${p.b.slice(0, 8)}`, statement: proseFill(PROSE.quantumProcessingUnitTheme_statement9, p.a, p.b), status: 'open' as const, reason: PROSE.quantumProcessingUnitTheme_reason10, via: via(p.a, p.b) })),
  ]
  return { blocks: rings.length, seams, collisions: leads.length, fits: leads.length === 0, rings: rings.map(({ ring: _r, ...rest }) => { void _r; return rest }), leads, theorems: ['textbook_hue_shift', 'textbook_hue_steps'], says: leads.length ? `${leads.length} collision(s): entropy exposed as leads` : proseFill(PROSE.quantumProcessingUnitTheme_s11, rings.length) }
}
/** The stylesheet from the key: custom properties the widgets may use beside the host's own tokens, and the rules that draw
 * every block from its own custom properties — no script, motion only where the device allows it, off-screen blocks at no
 * cost (content-visibility), dark and light from the device's preference. */
/** The angles: from the 60-degree angle six streams meet at a point and none collides, while the four 90-degree gateways stay covered; the two
 *  poles as pyramids base to base are the octahedron, whose eight 60-degree faces and four equatorial gateways Euler closes (6 − 12 + 8 = 2). */
export const ANGLES = TABLES.ANGLES

const UNSAFE_CSS_TOKEN = /[;{}<>\r\n]|javascript:|expression\s*\(|@import|<\/style/i
const cleanCssVal = (v: string): string => {
  const s = String(v).trim()
  if (UNSAFE_CSS_TOKEN.test(s)) throw new Error('unsafe-css-token')
  return s
}

const MONO_FONT = 'ui-monospace, SFMono-Regular, Menlo, monospace' as const

/** Project shadcn CSS variables into UI SDK `--ui-*` tokens. */
export const uiSdkTokensOf = (vars: Readonly<Record<string, string>>): Record<string, string> => {
  const get = (name: string, fallback: string): string => {
    const raw = vars[`--${name}`] ?? vars[name] ?? vars[`--ui-${name}`] ?? fallback
    return cleanCssVal(raw)
  }
  const ring = get('ring', 'oklch(0.708 0 0)')
  return {
    '--ui-background': get('background', 'oklch(1 0 0)'),
    '--ui-foreground': get('foreground', 'oklch(0.145 0 0)'),
    '--ui-muted': get('muted', 'oklch(0.97 0 0)'),
    '--ui-muted-foreground': get('muted-foreground', 'oklch(0.495 0 0)'),
    '--ui-border': get('border', 'oklch(0.922 0 0)'),
    '--ui-input': get('input', 'oklch(0.922 0 0)'),
    '--ui-primary': get('primary', 'oklch(0.205 0 0)'),
    '--ui-primary-foreground': get('primary-foreground', 'oklch(0.985 0 0)'),
    '--ui-destructive': get('destructive', 'oklch(0.577 0.245 27.325)'),
    '--ui-ring': ring,
    '--ui-ring-border': get('ring-border', ring),
    '--ui-radius': get('radius', '0.432rem'),
    '--ui-spacing': cleanCssVal(vars['--ui-spacing'] ?? '0.25rem'),
    '--ui-font-sans': get('font-sans', PROSE.quantumProcessingUnitTheme_s38),
    '--ui-font-mono': get('font-mono', MONO_FONT),
  }
}

const UI_SDK_ROOT_TOKENS = [
  '--ui-background: var(--background, oklch(1 0 0));',
  '--ui-foreground: var(--foreground, oklch(0.145 0 0));',
  '--ui-muted: var(--muted, oklch(0.97 0 0));',
  '--ui-muted-foreground: var(--muted-foreground, oklch(0.495 0 0));',
  '--ui-border: var(--border, oklch(0.922 0 0));',
  '--ui-input: var(--input, oklch(0.922 0 0));',
  '--ui-primary: var(--primary, var(--a432-accent));',
  '--ui-primary-foreground: var(--primary-foreground, oklch(0.985 0 0));',
  '--ui-destructive: var(--destructive, oklch(0.577 0.245 27.325));',
  '--ui-ring: var(--ring, var(--a432-accent));',
  '--ui-ring-border: var(--ring, var(--a432-accent));',
  '--ui-radius: var(--radius, 0.432rem);',
  '--ui-spacing: 0.25rem;',
  `--ui-font-sans: var(--font-sans, ${PROSE.quantumProcessingUnitTheme_s38});`,
  `--ui-font-mono: var(--font-mono, ${MONO_FONT});`,
] as const

const cssRule = (sel: string, body: string): string => `${sel} { ${body} }`

const SHARED_SLOT_RULES = [
  '[data-color-scheme="dark"] { color-scheme: dark; }',
  '[data-color-scheme="light"] { color-scheme: light; }',
  '[dir="rtl"] { direction: rtl; }',
  cssRule('.qpu-block', 'border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); padding: 8px 10px; display: flex; flex-direction: column; gap: 6px; min-width: 0; overflow: hidden; background: var(--card, var(--ui-background)); color: var(--card-foreground, var(--ui-foreground)); content-visibility: auto; contain-intrinsic-size: auto 240px;'),
  cssRule('.qpu-block [data-status]', '--qpu-status: var(--a432-3); border: 1px solid var(--qpu-status); border-radius: var(--radius, var(--ui-radius)); padding: 2px 6px; font-weight: 500;'),
  cssRule('.qpu-block [data-status="pass"]' as const, '--qpu-status: var(--a432-1);'),
  cssRule('.qpu-block [data-status="pending"]' as const, '--qpu-status: var(--a432-2);'),
  cssRule('.qpu-block [data-status="fail"]' as const, '--qpu-status: var(--a432-5);'),
  cssRule('.qpu-hero', 'display: flex; gap: 2px; height: 2px; border-radius: var(--radius, var(--ui-radius)); overflow: hidden; opacity: 0.35;'),
  cssRule('.qpu-amp', 'flex: 1 1 0; background: var(--muted-foreground, var(--ui-muted-foreground));'),
  '[data-span="full"] { grid-column: 1 / -1; }',
  '[data-density="wide"] { font-size: 12px; font-weight: 500; line-height: 1.35; overflow-wrap: anywhere; word-break: break-word; font-variant-numeric: tabular-nums; color: var(--card-foreground, var(--ui-foreground)); }',
  '[data-density="kpi"] { font-size: 14px; font-weight: 600; letter-spacing: -0.015em; line-height: 1.2; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; word-break: break-word; color: var(--card-foreground, var(--ui-foreground)); }',
  '[data-slot="card-group"] { display: grid; grid-template-columns: repeat(auto-fit, minmax(108px, 1fr)); gap: 6px; min-width: 0; }',
  '[data-slot="card"] { background: var(--card, var(--ui-background)); color: var(--card-foreground, var(--ui-foreground)); border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); padding: 6px 8px; display: flex; flex-direction: column; gap: 2px; min-width: 0; overflow: hidden; }',
  '[data-slot="card-header"] { display: flex; flex-direction: column; gap: 2px; min-width: 0; }',
  '[data-slot="card-title"] { font-size: 13px; font-weight: 600; letter-spacing: -0.01em; line-height: 1.25; color: var(--card-foreground, var(--ui-foreground)); margin: 0; min-width: 0; overflow-wrap: anywhere; word-break: break-word; }',
  '[data-slot="card-description"] { font-size: 11px; line-height: 1.3; color: var(--muted-foreground, var(--ui-muted-foreground)); margin: 0; min-width: 0; overflow-wrap: anywhere; word-break: break-word; }',
  '[data-slot="card-content"] { display: flex; flex-direction: column; gap: 6px; min-width: 0; }',
  '[data-slot="card-footer"] { display: flex; align-items: center; gap: 6px; min-width: 0; }',
  '[data-slot="card-footer"][data-license] { font-size: 10px; color: var(--muted-foreground, var(--ui-muted-foreground)); border-top: 1px solid var(--border, var(--ui-border)); padding-top: 4px; margin: 0; line-height: 1.25; }',
  '[data-slot="card-footer"][data-license] a { color: inherit; text-decoration: none; }',
  '[data-slot="table-container"] { max-height: 180px; overflow: auto; width: 100%; border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); background: var(--card, var(--ui-background)); }',
  '[data-slot="table"] { width: 100%; border-collapse: collapse; font-size: 11px; line-height: 1.3; }',
  '[data-slot="table-header"] { position: sticky; top: 0; background: var(--muted, var(--ui-muted)); }',
  '[data-slot="table-head"] { text-align: left; color: var(--muted-foreground, var(--ui-muted-foreground)); font-size: 10px; font-weight: 500; padding: 4px 8px; border-bottom: 1px solid var(--border, var(--ui-border)); line-height: 1.3; }',
  '[data-slot="table-cell"] { color: var(--foreground, var(--ui-foreground)); font-size: 11px; padding: 4px 8px; border-bottom: 1px solid var(--border, var(--ui-border)); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; line-height: 1.3; }',
  '[data-slot="table-row"]:hover { background: var(--muted, var(--ui-muted)); }',
  '[data-slot="collapsible"] { background: var(--muted, var(--ui-muted)); color: var(--foreground, var(--ui-foreground)); border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); padding: 4px 8px; min-width: 0; margin: 0; }',
  '[data-slot="collapsible-trigger"] { cursor: pointer; list-style: none; user-select: none; display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 500; color: var(--muted-foreground, var(--ui-muted-foreground)); }',
  '[data-slot="collapsible-content"] { margin-top: 4px; display: grid; gap: 4px; }',
  '[data-slot="badge"] { display: inline-flex; align-items: center; border-radius: 9999px; border: 1px solid var(--border, var(--ui-border)); background: var(--secondary, var(--ui-muted)); color: var(--secondary-foreground, var(--ui-foreground)); padding: 0 6px; font-size: 10px; line-height: 1.4; font-weight: 500; text-decoration: none; white-space: nowrap; }',
  '[data-slot="badge"][data-variant="outline"] { background: transparent; color: var(--muted-foreground, var(--ui-muted-foreground)); }',
  '[data-slot="button"] { cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-height: 24px; border: 1px solid var(--primary, var(--ui-primary)); border-radius: var(--radius, var(--ui-radius)); background: var(--primary, var(--ui-primary)); color: var(--primary-foreground, var(--ui-primary-foreground)); padding: 2px 8px; font: inherit; font-size: 11px; font-weight: 500; }',
  '[data-slot="button"][data-variant="outline"] { background: var(--secondary, var(--ui-muted)); color: var(--secondary-foreground, var(--ui-foreground)); border-color: var(--border, var(--ui-border)); }',
  '[data-slot="button-group"] { display: inline-flex; align-items: center; gap: 4px; }',
  '[data-slot="alert"] { background: var(--card, var(--ui-background)); color: var(--card-foreground, var(--ui-foreground)); border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); display: flex; flex-direction: row; flex-wrap: wrap; align-items: center; gap: 6px; padding: 4px 8px; font-size: 11px; line-height: 1.3; }',
  '[data-slot="alert-dialog"], [data-slot="dialog"], [data-slot="sheet"], [data-slot="drawer"], [data-slot="calendar"], [data-slot="command"], [data-slot="questionnaire"], [data-slot="sidebar"] { background: var(--muted, var(--ui-muted)); color: var(--foreground, var(--ui-foreground)); border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); padding: 4px 8px; min-width: 0; font-size: 11px; line-height: 1.3; }',
  '[data-slot="dialog-title"], [data-slot="sheet-title"], [data-slot="drawer-title"], [data-slot="alert-dialog-title"] { font-size: 12px; font-weight: 600; margin: 0; color: var(--foreground, var(--ui-foreground)); }',
  '[data-slot="empty"] { background: var(--muted, var(--ui-muted)); color: var(--muted-foreground, var(--ui-muted-foreground)); border-radius: var(--radius, var(--ui-radius)); padding: 6px; text-align: center; font-size: 11px; border: 1px dashed var(--border, var(--ui-border)); }',
  '[data-slot="separator"] { border: 0; border-top: 1px solid var(--border, var(--ui-border)); margin: 0; }',
  '[data-slot="skeleton"] { height: 3px; width: 100%; border-radius: var(--radius, var(--ui-radius)); background: var(--muted, var(--ui-muted)); }',
  '[data-slot="spinner"] { display: inline-block; width: 7px; height: 7px; border-radius: 9999px; border: 1.5px solid var(--border, var(--ui-border)); border-top-color: var(--primary, var(--ui-primary)); }',
  '[data-slot="progress"] { height: 4px; background: var(--muted, var(--ui-muted)); border-radius: var(--radius, var(--ui-radius)); overflow: hidden; }',
  '[data-slot="progress-indicator"] { width: var(--qpu-progress, 0%); height: 100%; background: var(--primary, var(--ui-primary)); }',
  '[data-slot="avatar"] { display: inline-flex; align-items: center; justify-content: center; width: 18px; height: 18px; border-radius: 9999px; background: var(--accent, var(--ui-muted)); color: var(--accent-foreground, var(--ui-foreground)); font-size: 10px; font-weight: 600; overflow: hidden; }',
  '[data-slot="avatar-fallback"] { display: inline-flex; align-items: center; justify-content: center; width: 100%; height: 100%; }',
  '[data-slot="tabs"] { display: flex; flex-direction: column; gap: 4px; font-size: 11px; }',
  '[data-slot="tabs-list"] { display: inline-flex; flex-wrap: wrap; gap: 4px; border-bottom: 1px solid var(--border, var(--ui-border)); padding-bottom: 3px; }',
  '[data-slot="tabs-trigger"] { cursor: pointer; padding: 2px 6px; border-radius: var(--radius, var(--ui-radius)); border: 1px solid transparent; background: transparent; color: var(--muted-foreground, var(--ui-muted-foreground)); font: inherit; font-size: 11px; }',
  '[data-slot="tabs-trigger"][data-selected], [data-slot="tabs-trigger"][aria-selected="true"] { border-color: var(--border, var(--ui-border)); background: var(--background, var(--ui-background)); color: var(--foreground, var(--ui-foreground)); font-weight: 600; }',
  '[data-slot="field-group"] { display: flex; flex-direction: column; gap: 6px; min-width: 0; }',
  '[data-slot="field"] { display: flex; flex: 1; flex-wrap: wrap; align-items: center; gap: 4px; min-width: 0; }',
  '[data-slot="field-label"], [data-slot="label"] { font-size: 10px; line-height: 1.2; color: var(--muted-foreground, var(--ui-muted-foreground)); font-weight: 500; }',
  '[data-slot="input-group"] { display: flex; flex: 1; align-items: center; gap: 4px; min-width: 0; }',
  '[data-slot="input"], [data-slot="input-group-input"], [data-slot="native-select"] { flex: 1; min-width: 0; border: 1px solid var(--input, var(--ui-input)); border-radius: var(--radius, var(--ui-radius)); background: var(--background, var(--ui-background)); color: var(--foreground, var(--ui-foreground)); padding: 2px 6px; font: inherit; font-size: 11px; }',
  '[data-slot="textarea"] { background: var(--muted, var(--ui-muted)); color: var(--foreground, var(--ui-foreground)); border: 1px solid var(--input, var(--ui-input)); border-radius: var(--radius, var(--ui-radius)); padding: 4px 6px; font-size: 11px; line-height: 1.3; white-space: pre-wrap; word-break: break-word; }',
  '[data-slot="menubar"] { background: var(--muted, var(--ui-muted)); color: var(--foreground, var(--ui-foreground)); border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); padding: 4px 8px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; font-size: 11px; line-height: 1.3; }',
  '[data-slot="navigation-menu"], [data-slot="dropdown-menu"], [data-slot="breadcrumb"] { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; font-size: 11px; line-height: 1.3; }',
  '[data-slot="pagination"] { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: var(--muted-foreground, var(--ui-muted-foreground)); }',
  '[data-slot="scroll-area"] { overflow-x: auto; width: 100%; min-width: 0; }',
  '[data-slot="accordion"], [data-slot="resizable"], [data-slot="chart"], [data-slot="item"] { display: grid; gap: 4px; min-width: 0; font-size: 11px; line-height: 1.3; }',
  '[data-slot="carousel"] { display: flex; gap: 4px; overflow-x: auto; padding-bottom: 2px; }',
  '[data-slot="form"] { margin: 0; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }',
  '[data-slot="direction"] { font-family: var(--font-sans, var(--ui-font-sans)); color: var(--foreground, var(--ui-foreground)); display: grid; gap: 6px; min-width: 0; }',
  '[data-slot="aspect-ratio"] { position: relative; width: 100%; overflow: hidden; border-radius: var(--radius, var(--ui-radius)); border: 1px solid var(--border, var(--ui-border)); }',
  '[data-slot="input-otp"] { display: inline-flex; gap: 2px; font-family: var(--font-mono, var(--ui-font-mono)); font-size: 11px; }',
  '[data-slot="kbd"] { border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); background: var(--muted, var(--ui-muted)); padding: 0 4px; font-family: var(--font-mono, var(--ui-font-mono)); font-size: 10px; }',
  '[data-slot="checkbox"], [data-slot="combobox"], [data-slot="popover"], [data-slot="select"], [data-slot="switch"], [data-slot="toast"], [data-slot="toggle"], [data-slot="attachment"], [data-slot="radio-group-item"] { display: inline-flex; align-items: center; gap: 3px; border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); background: var(--secondary, var(--ui-muted)); color: var(--secondary-foreground, var(--ui-foreground)); padding: 1px 6px; font-size: 11px; line-height: 1.3; }',
  '[data-slot="radio-group"], [data-slot="toggle-group"] { display: inline-flex; flex-wrap: wrap; gap: 4px; font-size: 11px; }',
  '[data-slot="hover-card"] { background: var(--card, var(--ui-background)); color: var(--card-foreground, var(--ui-foreground)); border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); padding: 4px 6px; font-size: 11px; line-height: 1.3; }',
  '[data-slot="context-menu"], [data-slot="sonner"], [data-slot="tooltip"] { font-size: 11px; line-height: 1.3; color: var(--muted-foreground, var(--ui-muted-foreground)); }',
  '[data-slot="slider"] { display: flex; align-items: center; gap: 4px; font-size: 11px; }',
  '[data-slot="marker"] { display: inline-flex; align-items: center; gap: 6px; font-size: 10px; color: var(--muted-foreground, var(--ui-muted-foreground)); }',
  '[data-slot="message-scroller-provider"] { display: flex; flex-direction: column; min-width: 0; }',
  '[data-slot="message-scroller"] { display: flex; flex-direction: column; gap: 4px; min-width: 0; }',
  '[data-slot="message-scroller-viewport"] { max-height: 200px; overflow-y: auto; min-width: 0; }',
  '[data-slot="message-scroller-content"] { display: flex; flex-direction: column; gap: 6px; min-width: 0; }',
  '[data-slot="message-scroller-item"] { display: block; min-width: 0; }',
  '[data-slot="message"] { display: grid; gap: 2px; min-width: 0; }',
  '[data-slot="message-content"] { display: flex; flex-direction: column; gap: 4px; min-width: 0; }',
  '[data-slot="bubble"] { background: var(--card, var(--ui-background)); color: var(--card-foreground, var(--ui-foreground)); border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); padding: 4px 6px; font-size: 11px; line-height: 1.3; }',
  '[data-slot="bubble-content"] { min-width: 0; overflow-wrap: anywhere; word-break: break-word; }',
  '[data-slot="trace"], [data-slot="trace-collapsible"] { display: grid; gap: 2px; background: var(--muted, var(--ui-muted)); color: var(--muted-foreground, var(--ui-muted-foreground)); border-radius: var(--radius, var(--ui-radius)); padding: 4px 6px; font-family: var(--font-mono, var(--ui-font-mono)); font-size: 11px; line-height: 1.3; }',
  '[data-slot="trace-line"] { display: flex; align-items: center; gap: 4px; }',
  '[data-slot="code-block"] { background: var(--muted, var(--ui-muted)); color: var(--foreground, var(--ui-foreground)); border: 1px solid var(--border, var(--ui-border)); border-radius: var(--radius, var(--ui-radius)); padding: 4px 6px; font-family: var(--font-mono, var(--ui-font-mono)); font-size: 11px; line-height: 1.3; margin: 0; overflow: auto; max-height: 140px; }',
] as const

export const getCss = (key: number = KEY): string => {
  const accent = PROSE.quantumProcessingUnitTheme_s12, period = `var(--qpu-period, ${key * SCAN.vortex}ms)`
  const lines = [
    '@layer ui-sdk;',
    `:root {`,
    `  --a432-key: ${key};`,
    `  --a432-hue: ${hue(key)};`,
    ...HARMONICS.map((h, i) => `  --a432-${i + 1}: hsl(${hue(h)} 62% ${44 + i * 8}%);`),
    `  --a432-accent: hsl(${hue(key)} 62% 44%);`,
    `  --qpu-coin: hsl(${hue(key)} 62% 44%);`,
    `  --qpu-coil: hsl(${hue(key) + key / 9} 62% 44%);`,
    `  --qpu-coil-cmyk: ${(() => { const c = coilColour(key).coil.cmyk; return `${c.c} ${c.m} ${c.y} ${c.k}` })()};`,
    ...UI_SDK_ROOT_TOKENS.map((t) => `  ${t}`),
    `}`,
    ...SHARED_SLOT_RULES,
    proseFill(PROSE.quantumProcessingUnitTheme_s14, accent, accent),
    cssRule('@media (prefers-reduced-motion: no-preference)' as const, [
      cssRule('.qpu-block::before', `animation: qpu-vortex ${period} linear infinite;`),
      cssRule('@keyframes qpu-vortex', cssRule('to', 'filter: hue-rotate(360deg);')),
      cssRule('.qpu-block :is([data-status="pending"], [data-status="fail"])' as const, `animation: qpu-status ${period} ease-in-out infinite alternate;`),
      cssRule('.qpu-block [data-status="fail"]' as const, `animation-duration: calc(${period} / 2);`),
      cssRule('@keyframes qpu-status', cssRule('to', `border-color: ${accent}; outline-color: ${accent};`)),
    ].join(' ')),
    proseFill(PROSE.quantumProcessingUnitTheme_s17, accent),
    PROSE.quantumProcessingUnitTheme_s18,
    PROSE.quantumProcessingUnitTheme_s19,
    PROSE.quantumProcessingUnitTheme_s20,
    PROSE.quantumProcessingUnitTheme_s21,
    proseFill(PROSE.quantumProcessingUnitTheme_s22, SCAN.frames * 100, period, SCAN.frames),
    proseFill(PROSE.quantumProcessingUnitTheme_s23, key * SCAN.vortex),
    PROSE.quantumProcessingUnitTheme_s24,
    PROSE.quantumProcessingUnitTheme_s25, // important: the block's own accent is inline, and only an important rule outranks it
    // the CSS streams resulting as rays: six rays at the 60-degree angle (collision free) and four gateways at 90 degrees, every one from the block's own hue and angle
    proseFill(PROSE.quantumProcessingUnitTheme_s26, Array.from({ length: 360 / ANGLES.streams }, (_, i) => proseFill(PROSE.quantumProcessingUnitTheme_s27, accent, i * ANGLES.streams, i * ANGLES.streams + 6, i * ANGLES.streams + 6, (i + 1) * ANGLES.streams)).join(', ')),
    PROSE.quantumProcessingUnitTheme_s28,
    proseFill(PROSE.quantumProcessingUnitTheme_s29, Array.from({ length: 360 / ANGLES.gateways }, (_, i) => proseFill(PROSE.quantumProcessingUnitTheme_s30, i * ANGLES.gateways, i * ANGLES.gateways + 3, i * ANGLES.gateways + 3, (i + 1) * ANGLES.gateways)).join(', '))]
  return lines.join('\n') + '\n'
}

const wcagLuminance = ([r, g, b]: Rgb): number => {
  const linear = (ch: number) => {
    const c = ch / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
}
const wcagContrastRatio = (fgHsl: readonly [number, number, number], bgHsl: readonly [number, number, number]): number => {
  const l1 = wcagLuminance(rgbOfHsl(fgHsl[0], fgHsl[1] / 100, fgHsl[2] / 100))
  const l2 = wcagLuminance(rgbOfHsl(bgHsl[0], bgHsl[1] / 100, bgHsl[2] / 100))
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

const oklchLuminance = (spec: string): number | null => {
  const m = /oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(spec)
  if (!m) return null
  const L = Number(m[1]), C = Number(m[2]), H = (Number(m[3]) * Math.PI) / 180
  const a = C * Math.cos(H), b = C * Math.sin(H)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m_ = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
  const clip = (v: number) => Math.max(0, Math.min(1, v))
  const r = clip(+4.0767416621 * l - 3.3077115913 * m_ + 0.2309699292 * s)
  const g = clip(-1.2684380046 * l + 2.6097574011 * m_ - 0.3413193965 * s)
  const bl = clip(-0.0041960863 * l - 0.7034186147 * m_ + 1.7076147010 * s)
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl
}
const cssColorLuminance = (spec: string): number => {
  const ok = oklchLuminance(spec)
  if (ok !== null) return ok
  const hsl = /hsl\(\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\s*\)/.exec(spec)
  if (!hsl) return 0
  return wcagLuminance(rgbOfHsl(Number(hsl[1]), Number(hsl[2]) / 100, Number(hsl[3]) / 100))
}
const cssContrast = (fgSpec: string, bgSpec: string): number => {
  const l1 = cssColorLuminance(fgSpec), l2 = cssColorLuminance(bgSpec)
  return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2))
}

/** shadcn's create (ui.shadcn.com/create) decided by the a432 settings: the ten choices of the page (style, base colour, theme, chart colours,
 *  heading, font, icon library, radius, menu, menu accent) derived from the key — the theme the a432 hue (432 mod 360 = 72, textbook_create_hue),
 *  the five chart colours the five harmonics' hues, the radius the key in rem over a thousand — and the project it initialises as one registry
 *  item (registry:item, as shadcn's own init answers): app/globals.css with the shadcn variables in light and dark plus the a432 stylesheet,
 *  components.json naming this registry, the QPU items as registry dependencies. npx shadcn init <this item's url> is the create command. */
export type CreateThemeOptions = { base?: string; style?: string; framework?: string; rtl?: boolean }

export const createTheme = (key: number = KEY, origin = 'https://qpu.uuidna.com', registryItems: readonly string[] = [], opts: CreateThemeOptions = {}) => {
  const angle = hue(key), hues = HARMONICS.map(hue)
  const radius = `${(key / 1000).toFixed(3)}rem`
  const base = opts.base ?? 'ui-sdk'
  const styleName = opts.style ?? 'nova'
  const framework = opts.framework ?? 'react'
  const rtl = opts.rtl === true
  const lightPrimaryL = 28, lightFgL = 98
  const primaryVsForeground = Number(wcagContrastRatio([angle, 62, lightPrimaryL], [angle, 62, lightFgL]).toFixed(2))
  const ringVsBackground = Number(wcagContrastRatio([angle, 62, lightPrimaryL], [0, 0, 100]).toFixed(2))
  const settings = {
    style: styleName, baseColor: 'neutral', theme: `a432: hsl(${angle} 62% ${lightPrimaryL}%)`, chartColor: `the harmonics: hsl(${hues.join(' | ')} 62% 50%)`, heading: 'Inter', font: 'Inter', iconLibrary: 'lucide', radius, menu: 'default', menuAccent: 'subtle',
  }
  const light: Record<string, string> = {
    background: 'oklch(1 0 0)', foreground: 'oklch(0.145 0 0)', card: 'oklch(1 0 0)', 'card-foreground': 'oklch(0.145 0 0)', popover: 'oklch(1 0 0)', 'popover-foreground': 'oklch(0.145 0 0)',
    primary: `hsl(${angle} 62% ${lightPrimaryL}%)`, 'primary-foreground': `hsl(${angle} 62% ${lightFgL}%)`, secondary: `hsl(${angle} 30% 96%)`, 'secondary-foreground': `hsl(${angle} 62% 20%)`, muted: 'oklch(0.97 0 0)', 'muted-foreground': 'oklch(0.495 0 0)',
    accent: `hsl(${angle} 40% 94%)`, 'accent-foreground': `hsl(${angle} 62% 20%)`, destructive: 'oklch(0.577 0.245 27.325)', 'destructive-foreground': 'oklch(0.985 0 0)', border: 'oklch(0.922 0 0)', input: 'oklch(0.922 0 0)', ring: `hsl(${angle} 62% ${lightPrimaryL}%)`,
    ...Object.fromEntries(hues.map((h, i) => [`chart-${i + 1}`, `hsl(${h} 62% 50%)`])),
  }
  // the sidebar wears the page's own tokens (its foreground, primary, accent, border, ring), only its background its own: derived, never written twice
  const sidebar = (v: Record<string, string>, sidebar: string) => ({ ...v, sidebar, ...Object.fromEntries(['foreground', 'primary', 'primary-foreground', 'accent', 'accent-foreground', 'border', 'ring'].map((k) => [`sidebar-${k}`, v[k]!])) })
  Object.assign(light, sidebar(light, 'oklch(0.985 0 0)'), { radius })
  const dark: Record<string, string> = sidebar({
    background: 'oklch(0.145 0 0)', foreground: 'oklch(0.985 0 0)', card: 'oklch(0.205 0 0)', 'card-foreground': 'oklch(0.985 0 0)', popover: 'oklch(0.205 0 0)', 'popover-foreground': 'oklch(0.985 0 0)',
    primary: `hsl(${angle} 62% 56%)`, 'primary-foreground': `hsl(${angle} 62% 10%)`, secondary: `hsl(${angle} 20% 18%)`, 'secondary-foreground': `hsl(${angle} 40% 92%)`, muted: 'oklch(0.269 0 0)', 'muted-foreground': 'oklch(0.708 0 0)',
    accent: `hsl(${angle} 30% 22%)`, 'accent-foreground': `hsl(${angle} 40% 92%)`, destructive: 'oklch(0.514 0.222 25.331)', 'destructive-foreground': 'oklch(0.985 0 0)', border: 'oklch(1 0 0 / 10%)', input: 'oklch(1 0 0 / 15%)', ring: `hsl(${angle} 62% 56%)`,
    ...Object.fromEntries(hues.map((h, i) => [`chart-${i + 1}`, `hsl(${h} 62% 60%)`])),
  }, 'oklch(0.205 0 0)')
  const pairNames = ['background', 'card', 'popover', 'primary', 'secondary', 'muted', 'accent', 'destructive', 'sidebar'] as const
  const fgKeyOf = (k: (typeof pairNames)[number]) => (k === 'background' ? 'foreground' : `${k}-foreground`)
  const pairRatios = (modeName: 'light' | 'dark', vars: Record<string, string>) =>
    Object.fromEntries(pairNames.map((k) => [`${modeName}.${k}`, cssContrast(vars[fgKeyOf(k)]!, vars[k]!)]))
  const pairs = { ...pairRatios('light', light), ...pairRatios('dark', dark) }
  const pairValues = Object.values(pairs)
  const minPairContrast = Math.min(...pairValues)
  const wcag = {
    primaryVsForeground,
    ringVsBackground,
    lightMutedContrast: pairs['light.muted']!,
    darkDestructiveContrast: pairs['dark.destructive']!,
    minPairContrast,
    passesAaText: primaryVsForeground >= 4.5 && pairs['light.muted']! >= 4.5 && pairs['dark.destructive']! >= 4.5,
    passesNonText: ringVsBackground >= 3,
    allPairsPassAa: minPairContrast >= 4.5,
    pairs,
  }
  const block = (sel: string, vars: Record<string, string>) => {
    const uiVars = uiSdkTokensOf(vars)
    const lines = [
      ...Object.entries(vars).map(([k, v]) => `  --${k}: ${v};`),
      ...Object.entries(uiVars).map(([k, v]) => `  ${k}: ${v};`),
    ]
    return `${sel} {\n${lines.join('\n')}\n}`
  }
  const themeInline = [PROSE.quantumProcessingUnitTheme_s31, PROSE.quantumProcessingUnitTheme_s32, PROSE.quantumProcessingUnitTheme_s33, ...Object.keys(light).filter((k) => k !== 'radius').map((k) => `--color-${k}: var(--${k})`), '--radius-sm: calc(var(--radius) * 0.6)', '--radius-md: calc(var(--radius) * 0.8)', '--radius-lg: var(--radius)', '--radius-xl: calc(var(--radius) * 1.4)', '--radius-2xl: calc(var(--radius) * 1.8)']
  const globalsCss = [
    `@layer ui-sdk;`,
    `@import "tailwindcss";`,
    `@import "tw-animate-css";`,
    `@import "shadcn/tailwind.css";`,
    ``,
    `@custom-variant dark (&:is(.dark *));`,
    ``,
    `@theme inline {\n${themeInline.map((l) => `  ${l};`).join('\n')}\n}`,
    ``,
    proseFill(PROSE.quantumProcessingUnitTheme_s34, angle, key, HARMONICS.join(', '), radius, key),
    block(':root', light),
    ``,
    block('.dark', dark),
    ``,
    `[data-color-scheme="dark"] { color-scheme: dark; }`,
    `[dir="rtl"] { direction: rtl; }`,
    `[data-slot="field"] { @apply *:not-[:where([popover])]:w-full; }`,
    ``,
    PROSE.quantumProcessingUnitTheme_s35,
    ``,
    PROSE.quantumProcessingUnitTheme_s36,
    getCss(key),
  ].join('\n')
  const componentsJson = { $schema: 'https://ui.shadcn.com/schema.json', style: `${base}-${styleName}`, rsc: true, tsx: true, tailwind: { config: '', css: 'app/globals.css', baseColor: 'neutral', cssVariables: true, prefix: '' }, iconLibrary: 'lucide', aliases: { components: '@/components', utils: '@/lib/utils', ui: '@/components/ui', lib: '@/lib', hooks: '@/hooks' }, registries: { '@qpu': `${origin}/r/{name}.json` } }
  const item = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json', name: 'qpu-create', type: 'registry:item', title: 'QPU create (a432)', description: proseFill(PROSE.quantumProcessingUnitTheme_description37, angle, radius),
    dependencies: ['lucide-react', 'next-themes', 'class-variance-authority', 'tw-animate-css'],
    registryDependencies: registryItems.map((n) => `${origin}/r/${n}.json`),
    cssVars: { theme: { 'font-sans': PROSE.quantumProcessingUnitTheme_s38, radius }, light, dark },
    files: [{ path: 'app/globals.css', type: 'registry:file', target: 'app/globals.css', content: globalsCss }, { path: 'components.json', type: 'registry:file', target: 'components.json', content: JSON.stringify(componentsJson, null, 2) }],
    meta: { create: settings, wcag, key, hue: angle, harmonics: HARMONICS, theorem: 'textbook_create_hue', uiSdk: { base, style: styleName, framework, rtl } },
  }
  return {
    settings, wcag, key, hue: angle, chartHues: hues, radius, theorem: 'textbook_create_hue', item,
    url: 'https://ui.shadcn.com/create' as const,
    commands: { init: `npx shadcn@latest init ${origin}/r/qpu-create.json`, add: `npx shadcn@latest add ${origin}/r/qpu-create.json`, v0: `https://v0.dev/chat/api/open?url=${encodeURIComponent(`${origin}/r/qpu-create.json`)}`, page: 'https://ui.shadcn.com/create' as const },
    says: proseFill(PROSE.quantumProcessingUnitTheme_says39, key, angle, hues.join('/'), radius),
  }
}

/** The stylesheets the QPU's is measured against, pinned so every run fetches the same bytes (jsDelivr, read 2026-10-26); Tailwind ships no
 *  fixed stylesheet (each project generates its own), so it has no row. */
export const CSS_FRAMEWORKS = TABLES.CSS_FRAMEWORKS as unknown as readonly { id: string; name: string; url: string }[]
/** The rows a client measured, a ratio each: one reader for every comparison by size (the stylesheet, the tools/list). */
export const keepMeasured = <R extends object>(rows: readonly R[]) => rows.filter((r): r is Extract<R, { ratio: number | null }> => 'ratio' in r)
/** The comparison by size, as the client measured it: each framework's bytes raw and gzipped over the QPU stylesheet's, a ratio above one
 *  meaning the framework is that many times larger; a file not fetched is named, never estimated. Size only: render time is not measured here. */
/** Four 8-bit notes, A B C D, witnessed as hex in the tail and sounded as the a432 harmonics. The stylesheet is the codec:
 *  audio is the four frequencies, video is those four frames against the thirty-six of the scan, vibration is the four amplitudes in
 *  milliseconds, and the eight hex digits are the compression. Decoding the stylesheet returns the notes; reversing the hex shows their
 *  shadow, and reversing that returns the notes, so the shadow verifies them without a second address (textbook_scan_stream). */
const decodeMedia = (css: string) => {
  const token = css.match(/--qpu-media:\s*([0-9a-f]{8})/)?.[1]
  if (!token) throw new Error(PROSE.quantumProcessingUnitTheme_s40)
  const hz = (css.match(/--qpu-audio:\s*([^;]+)/)?.[1] ?? '').match(/(\d+)Hz/g)?.map((s) => parseInt(s, 10)) ?? []
  const notes = (['a', 'b', 'c', 'd'] as const).map((name, i) => {
    const bits = parseInt(css.match(new RegExp(`--qpu-note-${name}:\\s*(\\d+)`))?.[1] ?? '', 10)
    const hex = token.slice(i * 2, i * 2 + 2)
    return { name: name.toUpperCase(), hex, bits, width: 8 as const, hz: hz[i] ?? null, agrees: parseInt(hex, 16) === bits }
  })
  const vibrate = (css.match(/--qpu-vibrate:\s*([^;]+)/)?.[1] ?? '').match(/(\d+)ms/g)?.map((s) => parseInt(s, 10)) ?? []
  return { token, notes, vibrate, agrees: notes.every((n, i) => n.agrees && n.hz === HARMONICS[i]) && vibrate.length === notes.length && vibrate.every((ms, i) => ms === notes[i]!.bits) }
}
export const media = (tail: string) => {
  if (!/^[0-9a-f]{12}$/.test(tail)) throw new Error(PROSE.quantumProcessingUnitTheme_s41)
  const token = tail.slice(0, 8), flags = parseInt(tail.slice(8), 16)
  const witnesses = (['A', 'B', 'C', 'D'] as const).map((name, i) => {
    const hex = token.slice(i * 2, i * 2 + 2), bits = parseInt(hex, 16)
    return { name, hex, bits, width: 8 as const, hz: HARMONICS[i]! }
  })
  const reverse = (hex: string) => [...hex].reverse().join('')
  const shadow = reverse(token), back = reverse(shadow)
  const shadowNotes = (['A', 'B', 'C', 'D'] as const).map((name, i) => { const hex = shadow.slice(i * 2, i * 2 + 2); return { name, hex, bits: parseInt(hex, 16), width: 8 as const } })
  const verifies = back === token && witnesses.every((w, i) => back.slice(i * 2, i * 2 + 2) === w.hex)
  const video = { frames: witnesses.length, full: SCAN.frames, ratio: SCAN.frames / witnesses.length, clock: SCAN.frameMs, period: SCAN.periodMs, hues: witnesses.map((w) => (w.bits % 16) * SCAN.hueStep) }
  const vibration = witnesses.map((w) => w.bits)
  const harmony = witnesses.every((w, i) => i === 0 || witnesses[i - 1]!.hz === w.hz * 2) && witnesses[0]!.hz === KEY
  const css = [`.qpu-media {`, `  --qpu-media: ${token};`, ...witnesses.map((w) => `  --qpu-note-${w.name.toLowerCase()}: ${w.bits};`), `  --qpu-audio: ${witnesses.map((w) => `${w.hz}Hz`).join(' ')};`, `  --qpu-video: ${video.hues.map((hue) => `hsl(${hue} 62% 44%)`).join(', ')};`, `  --qpu-vibrate: ${vibration.map((ms) => `${ms}ms`).join(' ')};`, `  animation: qpu-video ${video.period}ms steps(${video.full}, end) infinite, qpu-vibrate ${vibration.reduce((n, ms) => n + ms, 0)}ms steps(${vibration.length}, end) infinite;`, `}`].join('\n')
  const decoded = decodeMedia(css)
  const roundTrip = decoded.token === token && decoded.agrees && decoded.notes.every((n, i) => n.bits === witnesses[i]!.bits && n.hz === witnesses[i]!.hz)
  return { token, flags, witnesses, shadow, shadowNotes, back, verifies, audio: { root: KEY, notes: witnesses.map((w) => ({ name: w.name, hz: w.hz, amp: w.bits })) }, video, vibration, css, compressed: token.length, expanded: css.length, ratio: Math.round((css.length / token.length) * 100) / 100, roundTrip, harmony, clock: video.period === KEY * (SCAN.frames / witnesses.length) && SCAN.frames * SCAN.frameMs === KEY * 9, theorem: 'textbook_scan_stream' as const }
}

export const compareCss = (qpu: { bytes: number; gzip: number }, answers: readonly { id: string; status: number; bytes: number; gzip: number }[]) => {
  const ratio = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) / 100 : null)
  const rows = CSS_FRAMEWORKS.map((f) => { const a = answers.find((x) => x.id === f.id); return a && a.status === 200 && a.bytes > 0 ? { id: f.id, name: f.name, url: f.url, bytes: a.bytes, gzip: a.gzip, ratio: ratio(a.bytes, qpu.bytes), ratioGzip: ratio(a.gzip, qpu.gzip) } : { id: f.id, name: f.name, url: f.url, missing: a ? `HTTP ${a.status}` : 'not fetched' } })
  const measured = keepMeasured(rows)
  return { qpu, rows, measured: measured.length, says: measured.length ? proseFill(PROSE.quantumProcessingUnitTheme_s42, qpu.bytes, qpu.gzip, measured.map((r) => `${r.name} ${r.ratio}× raw, ${r.ratioGzip}× gzipped`).join('; ')) : 'no framework fetched' }
}
