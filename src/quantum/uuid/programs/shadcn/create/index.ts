// shadcn/ui as qpu reads it: the design system https://ui.shadcn.com/create builds, learnt from shadcn's own answers and held as data, so
// every case (a page, a worked example, a live result) wears the complete create configuration its address picks without asking shadcn
// again. The contract (every field and its values) is what /init states when it refuses a value; the tokens are what /init answers for
// each base colour and theme; the composition of the other fields is checked against /init on a sample that gives every field every one
// of its values, so the tokens a case wears are the ones shadcn would answer for it (verify_beats_recompute_by_magnitudes). The
// components of every base and style are shadcn's registry items, held whole; the site copies the ones a case needs, as the CLI does.
import { PROSE, proseFill } from '../../5/9/e/4/9/1/a/4/index.ts'
import { canonicalText, uuid } from '../../2/7/1/a/7/6/4/9/index.ts'

export const SHADCN_ORIGIN = 'https://ui.shadcn.com'
/** The fields /init reads, in the order its schema checks them: the first refused one is the one it names. */
export const SHADCN_FIELDS = ['base', 'style', 'iconLibrary', 'baseColor', 'theme', 'chartColor', 'font', 'fontHeading', 'menuAccent', 'menuColor', 'radius', 'rtl'] as const
export type ShadcnField = (typeof SHADCN_FIELDS)[number]
/** One create configuration: a value for every field. */
export type ShadcnConfig = Record<Exclude<ShadcnField, 'rtl'>, string> & { rtl: boolean }
type Vars = Record<string, string>
/** What /init answers for one configuration. */
export type ShadcnSystem = { name: string; dependencies: string[]; registryDependencies: string[]; cssVars: { theme?: Vars; light: Vars; dark: Vars }; css: Record<string, unknown>; config: Record<string, unknown> }
/** A registry item as shadcn serves it, its files with their source; every other field its registry-item schema allows (docs, categories,
 *  meta and the rest) is held as served. */
export type ShadcnItem = { name: string; type: string; dependencies?: string[]; registryDependencies?: string[]; files: { path: string; type: string; target?: string; content: string }[] } & { [field: string]: unknown }
/** The design system as learnt: the contract, the tokens of every base colour and theme, and what each other field changes. */
export type ShadcnDesign = {
  origin: string
  /** every field's values, as /init states them when it refuses one */
  values: Record<ShadcnField, string[]>
  /** the themes (and chart colours) each base colour accepts, as /init accepts them */
  themesFor: Record<string, string[]>
  /** the tokens of each base colour and accepted theme, its chart colour the theme and every other field at its first value */
  tokens: Record<string, Record<string, ShadcnSystem['cssVars']>>
  /** the radius each style sets at each radius name */
  radius: Record<string, Record<string, string>>
  /** the heading-font variable each body font sets while the heading inherits */
  heading: Record<string, string | null>
  /** the packages each base and each icon library brings */
  packages: { base: Record<string, string[]>; iconLibrary: Record<string, string[]> }
  /** every configuration checked against /init: its address and whether the composition answered as shadcn did */
  verified: { address: string; holds: boolean }[]
}

type Answer = { url: string; status?: number; text?: string }
type Asked = { url: string; method: 'GET'; accept: string }
const ask = (url: string): Asked => ({ url, method: 'GET', accept: 'application/json' })
const marker = (field: ShadcnField) => `zz-${field}`
/** The /init address of a configuration: every field named, an unknown one by its marker. */
export const initUrl = (config: Partial<Record<ShadcnField, string | boolean>>) => `${SHADCN_ORIGIN}/init?${SHADCN_FIELDS.map((f) => `${f}=${encodeURIComponent(String(config[f] ?? marker(f)))}`).join('&')}`
/** The create page of a configuration, where shadcn shows it. */
export const createUrl = (config: ShadcnConfig) => `${SHADCN_ORIGIN}/create?${SHADCN_FIELDS.map((f) => `${f}=${encodeURIComponent(String(config[f]))}`).join('&')}`
const json = (a: Answer | undefined): unknown => { if (!a || typeof a.text !== 'string') return undefined; try { return JSON.parse(a.text) } catch { return undefined } }
const refusal = (a: Answer | undefined) => { const e = (json(a) as { error?: unknown } | undefined)?.error; return typeof e === 'string' ? e : null }
/** The values a refusal states and the field it refused: "Expected 'a' | 'b', received 'zz-field'". */
export const statedValues = (error: string): { field: ShadcnField | null; values: string[] } => {
  const received = /received '([^']*)'/.exec(error)?.[1] ?? ''
  const field = (SHADCN_FIELDS as readonly string[]).find((f) => received === marker(f as ShadcnField)) as ShadcnField | undefined
  if (/Expected boolean/.test(error)) return { field: field ?? null, values: ['false', 'true'] }
  const list = /Expected ((?:'[^']*'(?: \| )?)+)/.exec(error)?.[1]
  return { field: field ?? null, values: list ? [...list.matchAll(/'([^']*)'/g)].map((m) => m[1]!) : [] }
}
/** The pause before asking again what shadcn's host throttled. */
export const SHADCN_PAUSE_MS = 30_000
/** The item types held: what a page's components need (ui, hooks, the lib) and the fonts. */
export const HELD_TYPES = ['registry:ui', 'registry:hook', 'registry:lib', 'registry:font']

/** The learning, stage by stage, each stage's requests from the answers of the stages before it: the contract one field a stage (the first
 *  refused field is the one /init names), then the tokens, the laws and the registries, then the sample and every item. */
export const shadcnStage = (answers: readonly Answer[]) => {
  // an answer is one /init gave or refused (200, 400); any other (throttled, failed) is asked again after a pause, the rest kept
  const kept = answers.filter((a) => a.status === 200 || a.status === 400), throttled = answers.length - kept.length
  const by = new Map(kept.map((a) => [a.url, a]))
  const next = <S extends string>(stage: S, urls: readonly string[]) => ({ stage, requestList: urls.map(ask), retry: [{ says: proseFill(PROSE.quantumProcessingScriptDoors_shadcnStage, stage, urls.length, throttled) }], kept, waitMs: throttled ? SHADCN_PAUSE_MS : 0 })
  const values: Partial<Record<ShadcnField, string[]>> = {}
  // the contract: replay the refusals in order, each naming the next field; a field /init reads but never refuses (a boolean) takes the two
  // values its answer's type holds, the one it answered first
  let accepted: ShadcnSystem | undefined
  for (;;) {
    const known = Object.fromEntries(Object.entries(values).map(([f, v]) => [f, v![0]!])) as Partial<Record<ShadcnField, string>>
    const url = initUrl(known), a = by.get(url)
    if (!a) return next('contract', [url])
    const error = refusal(a)
    if (error === null) { accepted = json(a) as ShadcnSystem; break }
    const stated = statedValues(error)
    if (!stated.field || !stated.values.length || values[stated.field]) throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_shadcnUnstated, url, error))
    values[stated.field] = stated.values
  }
  for (const f of SHADCN_FIELDS) if (!values[f] && typeof accepted?.config?.[f] === 'boolean') values[f] = [String(accepted.config[f]), String(!accepted.config[f])]
  const missing = SHADCN_FIELDS.filter((f) => !values[f])
  if (missing.length) throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_shadcnUnstated, initUrl({}), missing.join(', ')))
  const v = values as Record<ShadcnField, string[]>
  const first = Object.fromEntries(SHADCN_FIELDS.map((f) => [f, v[f][0]!])) as Record<ShadcnField, string>
  const at = (over: Partial<Record<ShadcnField, string>>) => initUrl({ ...first, ...over })
  const pairs = v.baseColor.flatMap((baseColor) => v.theme.map((theme) => at({ baseColor, theme, chartColor: theme })))
  const laws = [...v.style.flatMap((style) => v.radius.map((radius) => at({ style, radius }))), ...v.font.map((font) => at({ font })), ...v.base.map((base) => at({ base })), ...v.iconLibrary.map((iconLibrary) => at({ iconLibrary })), ...v.rtl.map((rtl) => at({ rtl }))]
  const registries = v.base.flatMap((base) => v.style.map((style) => `${SHADCN_ORIGIN}/r/styles/${base}-${style}/registry.json`))
  const owedTokens = [...pairs, ...laws, ...registries].filter((u) => !by.has(u))
  if (owedTokens.length) return next('tokens', owedTokens)
  const system = (url: string) => { const s = json(by.get(url)) as ShadcnSystem | undefined; if (!s?.cssVars?.light) throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_shadcnUnread, url, String(by.get(url)?.status))); return s }
  // a boolean field is the one /init reflects: each of its values answered back as itself
  for (const rtl of v.rtl) if (String(system(at({ rtl })).config.rtl) !== rtl) throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_shadcnUnstated, at({ rtl }), 'rtl'))
  const themesFor = Object.fromEntries(v.baseColor.map((baseColor) => [baseColor, v.theme.filter((theme) => refusal(by.get(at({ baseColor, theme, chartColor: theme }))) === null)]))
  const design: ShadcnDesign = {
    origin: SHADCN_ORIGIN, values: v, themesFor,
    tokens: Object.fromEntries(v.baseColor.map((baseColor) => [baseColor, Object.fromEntries(themesFor[baseColor]!.map((theme) => [theme, system(at({ baseColor, theme, chartColor: theme })).cssVars]))])),
    radius: Object.fromEntries(v.style.map((style) => [style, Object.fromEntries(v.radius.map((r) => [r, system(at({ style, radius: r })).cssVars.light.radius ?? '']))])),
    heading: Object.fromEntries(v.font.map((font) => [font, system(at({ font })).cssVars.theme?.['--font-heading'] ?? null])),
    packages: { base: Object.fromEntries(v.base.map((base) => [base, system(at({ base })).dependencies])), iconLibrary: Object.fromEntries(v.iconLibrary.map((iconLibrary) => [iconLibrary, system(at({ iconLibrary })).dependencies])) },
    verified: [],
  }
  const sample = sampleConfigs(design), sampleUrls = sample.map((c) => initUrl(c))
  const items = registries.flatMap((u) => { const r = json(by.get(u)) as { items?: { name: string; type: string }[] } | undefined; if (!r?.items) throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_shadcnUnread, u, String(by.get(u)?.status))); const style = u.split('/').at(-2)!; return r.items.filter((i) => HELD_TYPES.includes(i.type)).map((i) => `${SHADCN_ORIGIN}/r/styles/${style}/${i.name}.json`) })
  const owedItems = [...sampleUrls, ...items].filter((u) => !by.has(u))
  if (owedItems.length) return next('registry', owedItems)
  const same = (a: unknown, b: unknown) => canonicalText(a) === canonicalText(b)
  design.verified = sample.map((config, k) => { const answered = system(sampleUrls[k]!), composed = composeSystem(design, config); return { address: configAddress(config), holds: same(composed.cssVars, answered.cssVars) && same(composed.dependencies, [...answered.dependencies].sort()) } })
  const wrong = design.verified.findIndex((x) => !x.holds)
  if (wrong >= 0) throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_shadcnComposition, design.verified.filter((x) => !x.holds).length, design.verified.length, sampleUrls[wrong]!))
  const registry: Record<string, ShadcnItem[]> = {}
  for (const u of items) { const style = u.split('/').at(-2)!, item = json(by.get(u)) as ShadcnItem | undefined; if (!item?.name) throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_shadcnUnread, u, String(by.get(u)?.status))); (registry[style] ??= []).push({ ...item, files: Array.isArray(item.files) ? item.files : [] }) }
  return { stage: 'done' as const, design, registry }
}

/** A configuration as one text, and its address. */
export const configText = (c: ShadcnConfig) => canonicalText(Object.fromEntries(SHADCN_FIELDS.map((f) => [f, String(c[f])])))
export const configAddress = (c: ShadcnConfig) => uuid(`shadcn-create:${configText(c)}`)
const FREE = SHADCN_FIELDS.filter((f) => f !== 'baseColor' && f !== 'theme' && f !== 'chartColor')
/** How many configurations the design space holds: every free field's values, times each base colour's accepted themes squared (theme and chart colour). */
export const spaceSize = (d: ShadcnDesign): bigint => FREE.reduce((n, f) => n * BigInt(d.values[f].length), 1n) * d.values.baseColor.reduce((n, b) => n + BigInt(d.themesFor[b]!.length) ** 2n, 0n)
/** The configuration of a rank: the free fields in mixed radix, then the base colour's block of theme × chart colour; every rank below the
 *  space's size names exactly one configuration (a larger one its residue), and configRank inverts it. */
export const configOfRank = (d: ShadcnDesign, rank: bigint): ShadcnConfig => {
  const size = spaceSize(d), freeSize = FREE.reduce((n, f) => n * BigInt(d.values[f].length), 1n)
  let r = ((rank % size) + size) % size, rest = r % freeSize
  r /= freeSize
  const pick: Partial<Record<ShadcnField, string>> = {}
  for (const f of FREE) { const n = BigInt(d.values[f].length); pick[f] = d.values[f][Number(rest % n)]!; rest /= n }
  for (const baseColor of d.values.baseColor) {
    const themes = d.themesFor[baseColor]!, t = BigInt(themes.length)
    if (r < t * t) { pick.baseColor = baseColor; pick.theme = themes[Number(r / t)]!; pick.chartColor = themes[Number(r % t)]!; break }
    r -= t * t
  }
  return { ...(pick as Record<Exclude<ShadcnField, 'rtl'>, string>), rtl: pick.rtl === 'true' }
}
/** The rank of a configuration: configOfRank inverted. */
export const configRank = (d: ShadcnDesign, c: ShadcnConfig): bigint => {
  let rest = 0n, scale = 1n
  for (const f of FREE) { const i = d.values[f].indexOf(String(c[f])); if (i < 0) throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_shadcnUnaccepted, String(c[f]), f, 'its values')); rest += BigInt(i) * scale; scale *= BigInt(d.values[f].length) }
  let block = 0n
  for (const baseColor of d.values.baseColor) {
    const themes = d.themesFor[baseColor]!, t = BigInt(themes.length)
    if (baseColor === c.baseColor) { const i = themes.indexOf(c.theme), j = themes.indexOf(c.chartColor); if (i < 0 || j < 0) throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_shadcnUnaccepted, `${c.theme}/${c.chartColor}`, 'theme', baseColor)); return (block + BigInt(i) * t + BigInt(j)) * scale + rest }
    block += t * t
  }
  throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_shadcnUnaccepted, c.baseColor, 'baseColor', 'its values'))
}
/** The configuration an address picks: the address read as a number, taken as a rank of the space. */
export const configOf = (d: ShadcnDesign, address: string): ShadcnConfig => configOfRank(d, BigInt(`0x${address.replace(/[^0-9a-f]/gi, '') || '0'}`))

/** What /init would answer for a configuration, composed from what it answered: the base colour and theme's tokens, the chart colour's
 *  charts, a bold accent the theme's primary, the style's radius, the body font's heading variable, the base's and icon library's packages. */
export const composeSystem = (d: ShadcnDesign, c: ShadcnConfig): Pick<ShadcnSystem, 'cssVars' | 'dependencies'> => {
  const t = d.tokens[c.baseColor]?.[c.theme], chart = d.tokens[c.baseColor]?.[c.chartColor]
  if (!t || !chart) throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_shadcnUnaccepted, `${c.theme}/${c.chartColor}`, 'theme', c.baseColor))
  const mode = (m: 'light' | 'dark') => {
    const out: Vars = { ...t[m] }
    for (const k of Object.keys(out)) if (/^chart-\d+$/.test(k)) out[k] = chart[m][k]!
    if (c.menuAccent === 'bold') { out.accent = t[m].primary!; out['accent-foreground'] = t[m]['primary-foreground']! }
    if ('radius' in out) out.radius = d.radius[c.style]![c.radius]!
    return out
  }
  const theme: Vars = { ...(t.theme ?? {}) }
  delete theme['--font-heading']
  const heading = c.fontHeading === d.values.fontHeading[0] ? d.heading[c.font] : null
  if (heading) theme['--font-heading'] = heading
  // the packages: this base's (as answered beside the first icon library) less that library's own, and this icon library's (as answered beside
  // the first base) less that base's own; a library's or a base's own packages are those not every one of its kind brings
  const own = (by: Record<string, string[]>, key: string) => by[key]!.filter((x) => !Object.values(by).every((list) => list.includes(x)))
  const bases = d.packages.base, icons = d.packages.iconLibrary
  const dependencies = [...new Set([...bases[c.base]!.filter((x) => !own(icons, d.values.iconLibrary[0]!).includes(x)), ...icons[c.iconLibrary]!.filter((x) => !own(bases, d.values.base[0]!).includes(x))])]
  return { cssVars: { ...(Object.keys(theme).length ? { theme } : {}), light: mode('light'), dark: mode('dark') }, dependencies: dependencies.sort() }
}

/** Configurations that together give every field every one of its values: every theme twice, each time with a base colour that accepts it (in
 *  turn), its chart colour first the theme itself and then the next theme that base colour accepts, and every other field its k-th value,
 *  wrapping; so every base colour (each accepts a theme no other does), every theme and every chart colour is answered, the chart colour
 *  both equal to the theme and not. */
export const sampleConfigs = (d: ShadcnDesign): ShadcnConfig[] => {
  const themes = d.values.theme, n = Math.max(2 * themes.length, ...SHADCN_FIELDS.map((f) => d.values[f].length))
  return Array.from({ length: n }, (_, k) => {
    const round = Math.floor(k / themes.length), theme = themes[k % themes.length]!
    const accepting = d.values.baseColor.filter((b) => d.themesFor[b]!.includes(theme)), baseColor = accepting[round % accepting.length]!
    const own = d.themesFor[baseColor]!, chartColor = round % 2 === 0 ? theme : own[(own.indexOf(theme) + 1) % own.length]!
    const pick = Object.fromEntries(SHADCN_FIELDS.map((f) => [f, d.values[f][k % d.values[f].length]!])) as Record<ShadcnField, string>
    return { ...pick, baseColor, theme, chartColor, rtl: pick.rtl === 'true' }
  })
}

/** A case's design system: the configuration its address picks, its rank among all, the tokens composed for it, where shadcn shows and asks it. */
export const designOf = (d: ShadcnDesign, address: string) => {
  const config = configOf(d, address), system = composeSystem(d, config)
  return { address, config, rank: configRank(d, config).toString(), space: spaceSize(d).toString(), style: `${config.base}-${config.style}`, ...system, create: createUrl(config), init: initUrl(config) }
}
/** Tokens as CSS, as shadcn writes them: the theme and light variables on the selector, the dark ones under .dark. */
export const tokensCss = (vars: ShadcnSystem['cssVars'], selector = ':root') => {
  const block = (sel: string, v: Vars | undefined) => v && Object.keys(v).length ? `${sel} { ${Object.entries(v).map(([k, x]) => `${k.startsWith('--') ? k : `--${k}`}: ${x};`).join(' ')} }\n` : ''
  return block(selector, { ...(vars.theme ?? {}), ...vars.light }) + block(selector === ':root' ? '.dark' : `.dark ${selector}, ${selector}.dark`, vars.dark)
}

export type HostShadcnSiteSpec = {
  site: string
  hostPattern: string
  config: ShadcnConfig
  hostTokenMap: Readonly<Record<string, string>>
}

const HOST_TOKEN_MAP: Readonly<Record<string, string>> = {
  '--color-background-primary': '--background',
  '--color-background-secondary': '--secondary',
  '--color-background-tertiary': '--muted',
  '--color-border-primary': '--border',
  '--color-text-primary': '--foreground',
  '--color-text-secondary': '--muted-foreground',
  '--border-radius-md': '--radius',
  '--font-sans': '--font-sans',
  '--font-mono': '--font-mono',
}

export const HOST_SHADCN_SITES: readonly HostShadcnSiteSpec[] = [
  {
    site: 'antigravity',
    hostPattern: 'antigravity.google',
    config: { base: 'radix', style: 'vega', iconLibrary: 'lucide', baseColor: 'zinc', theme: 'indigo', chartColor: 'cyan', font: 'inter', fontHeading: 'inherit', menuAccent: 'subtle', menuColor: 'default-translucent', radius: 'medium', rtl: false },
    hostTokenMap: HOST_TOKEN_MAP,
  },
  {
    site: 'claude',
    hostPattern: 'claude.ai',
    config: { base: 'radix', style: 'sera', iconLibrary: 'lucide', baseColor: 'stone', theme: 'orange', chartColor: 'amber', font: 'inter', fontHeading: 'inherit', menuAccent: 'subtle', menuColor: 'default', radius: 'medium', rtl: false },
    hostTokenMap: HOST_TOKEN_MAP,
  },
  {
    site: 'cursor',
    hostPattern: 'cursor.com',
    config: { base: 'radix', style: 'nova', iconLibrary: 'lucide', baseColor: 'neutral', theme: 'blue', chartColor: 'sky', font: 'geist', fontHeading: 'inherit', menuAccent: 'subtle', menuColor: 'default', radius: 'small', rtl: false },
    hostTokenMap: HOST_TOKEN_MAP,
  },
  {
    site: 'vscode',
    hostPattern: 'code.visualstudio.com',
    config: { base: 'radix', style: 'lyra', iconLibrary: 'lucide', baseColor: 'zinc', theme: 'blue', chartColor: 'cyan', font: 'jetbrains-mono', fontHeading: 'inherit', menuAccent: 'bold', menuColor: 'inverted', radius: 'small', rtl: false },
    hostTokenMap: HOST_TOKEN_MAP,
  },
  {
    site: 'payload-admin',
    hostPattern: 'payloadcms.com',
    config: { base: 'radix', style: 'mira', iconLibrary: 'lucide', baseColor: 'neutral', theme: 'neutral', chartColor: 'emerald', font: 'inter', fontHeading: 'inherit', menuAccent: 'subtle', menuColor: 'default', radius: 'small', rtl: false },
    hostTokenMap: HOST_TOKEN_MAP,
  },
  {
    site: 'qpu-site',
    hostPattern: 'qpu.uuidna.com',
    config: { base: 'radix', style: 'nova', iconLibrary: 'lucide', baseColor: 'neutral', theme: 'cyan', chartColor: 'teal', font: 'inter', fontHeading: 'inherit', menuAccent: 'subtle', menuColor: 'default', radius: 'medium', rtl: false },
    hostTokenMap: HOST_TOKEN_MAP,
  },
  {
    site: 'psg-site',
    hostPattern: 'qpu.psg.bg',
    config: { base: 'radix', style: 'maia', iconLibrary: 'lucide', baseColor: 'slate' === 'slate' ? 'mauve' : 'neutral', theme: 'amber', chartColor: 'orange', font: 'inter', fontHeading: 'inherit', menuAccent: 'bold', menuColor: 'default', radius: 'medium', rtl: false },
    hostTokenMap: HOST_TOKEN_MAP,
  },
  {
    site: 'gov-portal',
    hostPattern: 'nist.gov',
    config: { base: 'radix', style: 'vega', iconLibrary: 'lucide', baseColor: 'neutral', theme: 'blue', chartColor: 'indigo', font: 'public-sans', fontHeading: 'inherit', menuAccent: 'subtle', menuColor: 'default', radius: 'small', rtl: false },
    hostTokenMap: HOST_TOKEN_MAP,
  },
]

/** Parse any https://ui.shadcn.com/create?... URL into validated ShadcnConfig fields accepted by ShadcnDesign. */
export const parseCreateUrl = (rawUrl: string, d: ShadcnDesign): Partial<ShadcnConfig> => {
  const out: Partial<ShadcnConfig> = {}
  const qAt = rawUrl.indexOf('?')
  const qs = qAt >= 0 ? rawUrl.slice(qAt + 1) : rawUrl
  const params = new URLSearchParams(qs)
  for (const field of SHADCN_FIELDS) {
    const val = params.get(field)
    if (!val) continue
    if (field === 'rtl') {
      if (val === 'true' || val === 'false') out.rtl = val === 'true'
      continue
    }
    if (d.values[field].includes(val)) (out as Record<string, string>)[field] = val
  }
  return out
}

/** Combinatorially resolve strict shadcn/ui configuration for any host site (Antigravity, Claude, IDE, Portal, or arbitrary hostUrl/createUrl). */
export const resolveHostShadcnCreate = (
  d: ShadcnDesign,
  opts: { site?: string; hostUrl?: string; create?: string; overrides?: Partial<ShadcnConfig>; hostVars?: Record<string, string>; selector?: string } = {},
) => {
  const siteKey = typeof opts.site === 'string' ? opts.site.trim().toLowerCase() : ''
  const hostInput = typeof opts.hostUrl === 'string' ? opts.hostUrl.trim() : ''
  const matchedSpec = (siteKey ? HOST_SHADCN_SITES.find((s) => s.site === siteKey) : undefined)
    ?? (hostInput ? HOST_SHADCN_SITES.find((s) => hostInput.toLowerCase().includes(s.hostPattern)) : undefined)
    ?? (!hostInput && !opts.create ? HOST_SHADCN_SITES[0]! : undefined)
  const siteAddress = uuid(`host-site:${siteKey || hostInput || matchedSpec?.site || 'antigravity'}`)
  const baseCfg: ShadcnConfig = matchedSpec ? { ...matchedSpec.config } : configOf(d, siteAddress)
  const fromCreate = typeof opts.create === 'string' && opts.create.trim() ? parseCreateUrl(opts.create, d) : {}
  const merged: ShadcnConfig = { ...baseCfg, ...fromCreate, ...(opts.overrides ?? {}) }
  const allowedThemes = d.themesFor[merged.baseColor] ?? d.themesFor[d.values.baseColor[0]!]!
  if (!allowedThemes.includes(merged.theme)) merged.theme = allowedThemes[0]!
  if (!allowedThemes.includes(merged.chartColor)) merged.chartColor = allowedThemes[0]!
  const system = composeSystem(d, merged)
  const mappedHostVars: Record<string, string> = {}
  if (opts.hostVars) {
    for (const [k, v] of Object.entries(opts.hostVars)) {
      const target = HOST_TOKEN_MAP[k] ?? k
      mappedHostVars[target] = String(v)
      if (target === '--background') mappedHostVars['--card'] = String(v)
      if (target === '--foreground') mappedHostVars['--card-foreground'] = String(v)
    }
  }
  const selector = opts.selector ?? ':root'
  const hostCss = Object.keys(mappedHostVars).length
    ? `${selector} { ${Object.entries(mappedHostVars).map(([k, v]) => `${k}: ${v};`).join(' ')} }\n`
    : ''
  const address = configAddress(merged)
  return {
    phase: 'host-shadcn-create' as const,
    site: matchedSpec?.site ?? (siteKey || (hostInput ? new URL(hostInput.includes('://') ? hostInput : `https://${hostInput}`).host : 'antigravity')),
    address,
    rank: configRank(d, merged).toString(),
    space: spaceSize(d).toString(),
    config: merged,
    create: createUrl(merged),
    init: initUrl(merged),
    style: `${merged.base}-${merged.style}`,
    dependencies: system.dependencies,
    cssVars: system.cssVars,
    mappedHostVars,
    stylesheet: tokensCss(system.cssVars, selector) + hostCss,
    holds: Boolean(address && Object.keys(system.cssVars).length > 0),
  }
}
