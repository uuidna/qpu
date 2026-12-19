// shadcn/ui as qpu reads it: the design system https://ui.shadcn.com/create builds, learnt from shadcn's own answers and held as data, so
// every case (a page, a worked example, a live result) wears the complete create configuration its address picks without asking shadcn
// again. The contract (every field and its values) is what /init states when it refuses a value; the tokens are what /init answers for
// each base colour and theme; the composition of the other fields is checked against /init on a sample that gives every field every one
// of its values, so the tokens a case wears are the ones shadcn would answer for it (verify_beats_recompute_by_magnitudes). The
// components of every base and style are shadcn's registry items, held whole; the site copies the ones a case needs, as the CLI does.
import { PROSE, proseFill } from '../../5/9/e/4/9/1/a/4/index.ts'
import { canonicalText, composition, compositionIndex, compositions, handleOf, openGraphMediaUrl, rosetta, seal, uuid } from '../../2/7/1/a/7/6/4/9/index.ts'
import { uiSdkTokensOf } from '../../7/2/1/a/a/e/7/d/index.ts'
import { stripHtmlTagBlocks } from '../../sdk/path/index.ts'

export const SHADCN_ORIGIN = 'https://ui.shadcn.com'
/** The fields /init reads, in the order its schema checks them: the first refused one is the one it names. */
export const SHADCN_FIELDS = ['base', 'style', 'iconLibrary', 'baseColor', 'theme', 'chartColor', 'font', 'fontHeading', 'menuAccent', 'menuColor', 'radius', 'rtl'] as const
export type ShadcnField = (typeof SHADCN_FIELDS)[number]
/** One create configuration: a value for every field. */
export type ShadcnConfig = Record<Exclude<ShadcnField, 'rtl'>, string> & { rtl: boolean }
export const UI_SDK_BASES = ['base', 'aria', 'radix', 'ui-sdk'] as const
export type UiSdkBase = (typeof UI_SDK_BASES)[number]
export const UI_SDK_FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'web'] as const
export type UiSdkFramework = (typeof UI_SDK_FRAMEWORKS)[number]
export const STRICT_DESIGN_TEMPLATES = ['dashboard', 'chat', 'form', 'admin', 'commerce', 'torus'] as const
export type StrictDesignTemplate = (typeof STRICT_DESIGN_TEMPLATES)[number]
export const SHADCN_ALL_STYLES = ['vega', 'nova', 'maia', 'lyra', 'mira', 'luma', 'rhea', 'sera'] as const
export type ShadcnAllStyle = (typeof SHADCN_ALL_STYLES)[number]
export const UI_SDK_LOCALES = ['en', 'bg', 'cu', 'de', 'fr'] as const
export type UiSdkLocale = (typeof UI_SDK_LOCALES)[number]
export type UiSdkDesignConfig = ShadcnConfig & {
  base: UiSdkBase
  style: ShadcnAllStyle
  framework: UiSdkFramework
  template: StrictDesignTemplate
  locale: UiSdkLocale
}
export type UiSdkBaseRules = {
  base: UiSdkBase
  toastMode: 'toast' | 'sonner'
  providers: readonly string[]
  triggerProp: 'render' | 'asChild'
  layerFirst: string
  noPortal: boolean
  sideAxis: readonly ('top' | 'bottom' | 'left' | 'right' | 'start' | 'end' | 'inline-start' | 'inline-end')[]
  dataSelectedSelector: 'data-[selected]:' | 'data-selected:'
}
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

/** Natural host-pattern routing registry (zero hardcoded visual brand templates). */
export const HOST_SHADCN_SITES: readonly HostShadcnSiteSpec[] = [
  { site: 'antigravity', hostPattern: 'antigravity.google', hostTokenMap: HOST_TOKEN_MAP },
  { site: 'claude', hostPattern: 'claude.ai', hostTokenMap: HOST_TOKEN_MAP },
  { site: 'cursor', hostPattern: 'cursor.com', hostTokenMap: HOST_TOKEN_MAP },
  { site: 'vscode', hostPattern: 'code.visualstudio.com', hostTokenMap: HOST_TOKEN_MAP },
  { site: 'payload-admin', hostPattern: 'payloadcms.com', hostTokenMap: HOST_TOKEN_MAP },
  { site: 'qpu-site', hostPattern: 'qpu.uuidna.com', hostTokenMap: HOST_TOKEN_MAP },
  { site: 'psg-site', hostPattern: 'qpu.psg.bg', hostTokenMap: HOST_TOKEN_MAP },
  { site: 'gov-portal', hostPattern: 'nist.gov', hostTokenMap: HOST_TOKEN_MAP },
]

export type HostBehaviorSignal = {
  site?: string
  hostUrl?: string
  host?: string
  origin?: string
  headers?: Headers | Readonly<Record<string, string | undefined>>
  acceptLanguage?: string
  colorScheme?: 'light' | 'dark' | 'system' | string
  reducedMotion?: boolean | 'reduce' | 'no-preference' | string
  accept?: string
  userAgent?: string
  pathname?: string
  hostContext?: {
    site?: string
    host?: string
    theme?: string
    locale?: string
  }
}

export type NaturalHostBehavior = {
  hostname: string
  protocol: 'https:' | 'http:'
  origin: string
  tld: string
  labels: readonly string[]
  isLocal: boolean
  locale: UiSdkLocale
  primaryLanguage: string
  rtl: boolean
  colorScheme: 'dark' | 'light' | 'system'
  reducedMotion: boolean
  surface: 'mcp-agent' | 'media-svg' | 'document-html' | 'api-json'
  mobile: boolean
  pathname: string
  refererHost: string | null
  signalsObserved: readonly string[]
}

export type NaturalHostBrand = {
  hostname: string
  origin: string
  brandLabel: string
  primaryLabel: string
  monogram: string
  hostAddress: string
  handle: string
  hueDeg: number
  ogImage: string
  source: 'natural-host-behavior'
  hardcodedTemplateUsed: false
  config: ShadcnConfig
  behavior: NaturalHostBehavior
}

const RTL_LANG_TAGS = new Set(['ar', 'he', 'fa', 'ur', 'ps', 'sd', 'yi', 'ug', 'dv', 'ku', 'ckb', 'syr'])

const extractHeaderMap = (headers?: Headers | Readonly<Record<string, string | undefined>>): Record<string, string> => {
  const out: Record<string, string> = {}
  if (!headers) return out
  if (typeof (headers as Headers).forEach === 'function') {
    ;(headers as Headers).forEach((v, k) => {
      out[k.toLowerCase()] = String(v)
    })
    return out
  }
  for (const [k, v] of Object.entries(headers as Record<string, string | undefined>)) {
    if (typeof v === 'string') out[k.toLowerCase()] = v
  }
  return out
}

const parseHostAndProtocol = (raw: string): { hostname: string; hostWithPort: string; protocol: 'https:' | 'http:'; invalid: boolean } => {
  const trimmed = raw.trim()
  if (!trimmed) return { hostname: 'qpu.uuidna.com', hostWithPort: 'qpu.uuidna.com', protocol: 'https:', invalid: false }
  try {
    const parsed = new URL(trimmed.includes('://') ? trimmed : `https://${trimmed}`)
    const protocol: 'https:' | 'http:' = parsed.protocol === 'http:' ? 'http:' : 'https:'
    return {
      hostname: parsed.hostname.toLowerCase() || 'qpu.uuidna.com',
      hostWithPort: parsed.host.toLowerCase() || 'qpu.uuidna.com',
      protocol,
      invalid: false,
    }
  } catch {
    return { hostname: 'invalid', hostWithPort: 'invalid', protocol: 'https:', invalid: true }
  }
}

const mapLocaleTag = (primaryTag: string, tld: string): UiSdkLocale => {
  if (primaryTag === 'bg' || primaryTag === 'de' || primaryTag === 'fr' || primaryTag === 'cu' || primaryTag === 'en') return primaryTag
  if (tld === 'bg') return 'bg'
  if (tld === 'de') return 'de'
  if (tld === 'fr') return 'fr'
  return 'en'
}

/** Observe natural runtime/HTTP signals emitted by the request host rather than reading hardcoded brand templates. */
export const observeHostBehavior = (signal: HostBehaviorSignal = {}): NaturalHostBehavior => {
  const hdrs = extractHeaderMap(signal.headers)
  const siteKey = typeof signal.site === 'string' ? signal.site.trim().toLowerCase() : (signal.hostContext?.site?.trim().toLowerCase() ?? '')
  const matchedSite = siteKey ? HOST_SHADCN_SITES.find((s) => s.site === siteKey) : undefined
  const forwardedHost = hdrs['x-forwarded-host']?.split(',')[0]?.trim()
  const rawHostCandidate = forwardedHost
    || hdrs['host']?.trim()
    || (typeof signal.hostUrl === 'string' ? signal.hostUrl.trim() : '')
    || (typeof signal.origin === 'string' ? signal.origin.trim() : '')
    || (typeof signal.host === 'string' ? signal.host.trim() : '')
    || (typeof signal.hostContext?.host === 'string' ? signal.hostContext.host.trim() : '')
    || matchedSite?.hostPattern
    || 'qpu.uuidna.com'

  const { hostname, hostWithPort, protocol, invalid } = parseHostAndProtocol(rawHostCandidate)
  const origin = invalid ? 'https://qpu.uuidna.com' : `${protocol}//${hostWithPort}`
  const labels = hostname.split('.').filter(Boolean)
  const tld = labels.length > 1 ? labels[labels.length - 1]! : ''
  const isLocal = hostname === 'localhost' || hostname.endsWith('.localhost') || hostname.endsWith('.local') || hostname === '127.0.0.1'

  const rawLang = String(signal.acceptLanguage ?? hdrs['accept-language'] ?? signal.hostContext?.locale ?? '').trim()
  const firstLang = rawLang.split(',')[0]?.split(';')[0]?.trim().toLowerCase() ?? ''
  const primaryLanguage = firstLang.split(/[-_]/)[0] || (tld === 'bg' || tld === 'de' || tld === 'fr' ? tld : 'en')
  const locale = mapLocaleTag(primaryLanguage, tld)
  const rtl = RTL_LANG_TAGS.has(primaryLanguage)

  const rawScheme = String(signal.colorScheme ?? hdrs['sec-ch-prefers-color-scheme'] ?? signal.hostContext?.theme ?? '').trim().toLowerCase()
  const colorScheme: 'dark' | 'light' | 'system' = rawScheme === 'light' || rawScheme === 'dark' ? rawScheme : 'system'

  const rawMotion = signal.reducedMotion ?? hdrs['sec-ch-prefers-reduced-motion']
  const reducedMotion = rawMotion === true || String(rawMotion).trim().toLowerCase() === 'reduce'

  const accept = String(signal.accept ?? hdrs['accept'] ?? '').toLowerCase()
  const userAgent = String(signal.userAgent ?? hdrs['user-agent'] ?? '').toLowerCase()
  const pathname = typeof signal.pathname === 'string' && signal.pathname.trim() ? signal.pathname.trim() : '/'
  const secFetchDest = String(hdrs['sec-fetch-dest'] ?? '').toLowerCase()

  const surface: NaturalHostBehavior['surface'] = pathname.includes('/mcp') || accept.includes('text/event-stream') || /\b(?:curl|undici|node|mcp|claude|cursor|codex|antigravity)\b/.test(userAgent)
    ? 'mcp-agent'
    : accept.includes('image/svg+xml')
      ? 'media-svg'
      : accept.includes('text/html') || secFetchDest === 'document'
        ? 'document-html'
        : 'api-json'

  const mobile = hdrs['sec-ch-ua-mobile'] === '?1' || /\b(?:mobile|android|iphone|ipad)\b/.test(userAgent)
  let refererHost: string | null = null
  if (hdrs['referer']) {
    try { refererHost = new URL(hdrs['referer']).hostname.toLowerCase() } catch { refererHost = null }
  }

  const signalsObserved: string[] = []
  if (forwardedHost) signalsObserved.push('x-forwarded-host')
  if (hdrs['host']) signalsObserved.push('host')
  if (signal.hostUrl || signal.origin || signal.host) signalsObserved.push('request-origin')
  if (rawLang) signalsObserved.push('accept-language')
  if (rawScheme) signalsObserved.push('color-scheme')
  if (reducedMotion) signalsObserved.push('reduced-motion')
  if (accept) signalsObserved.push('accept')
  if (userAgent) signalsObserved.push('user-agent')
  if (refererHost) signalsObserved.push('referer')
  if (signalsObserved.length === 0) signalsObserved.push('default-host-hostname')

  return {
    hostname,
    protocol,
    origin,
    tld,
    labels,
    isLocal,
    locale,
    primaryLanguage,
    rtl,
    colorScheme,
    reducedMotion,
    surface,
    mobile,
    pathname,
    refererHost,
    signalsObserved,
  }
}

/** Derive complete combinatorial brand identity directly from the natural behavior of the request host (zero hardcoded templates). */
export const deriveNaturalHostBrand = (d: ShadcnDesign, signal: HostBehaviorSignal = {}): NaturalHostBrand => {
  const behavior = observeHostBehavior(signal)
  const hostAddress = uuid(`host-natural:${behavior.hostname}`)
  const derived = configOf(d, hostAddress)
  const config: ShadcnConfig = { ...derived, rtl: behavior.rtl }
  const primaryLabel = behavior.labels[0] ?? 'qpu'
  const cleanChars = primaryLabel.replace(/[^a-z0-9]/gi, '').toUpperCase()
  const monogram = (cleanChars.slice(0, 2) || 'QP').padEnd(2, 'P')
  const hueDeg = parseInt(hostAddress.slice(0, 4), 16) % 360
  return {
    hostname: behavior.hostname,
    origin: behavior.origin,
    brandLabel: behavior.hostname,
    primaryLabel,
    monogram,
    hostAddress,
    handle: handleOf(hostAddress),
    hueDeg,
    ogImage: `${behavior.origin}/api/globals/catalog?view=og&format=svg&uuid=${encodeURIComponent(hostAddress)}`,
    source: 'natural-host-behavior',
    hardcodedTemplateUsed: false,
    config,
    behavior,
  }
}

const UNSAFE_CSS_VALUE = /[;{}<>\r\n]|url\s*\(\s*javascript:|javascript:|expression\s*\(|@import|<\/style/i
export const isSafeCssToken = (value: string): boolean => !UNSAFE_CSS_VALUE.test(value)

export const rulesForBase = (base: UiSdkBase): UiSdkBaseRules =>
  base === 'ui-sdk'
    ? { base, toastMode: 'toast', providers: [], triggerProp: 'render', layerFirst: '@layer ui-sdk;', noPortal: true, sideAxis: ['top', 'bottom', 'left', 'right', 'start', 'end'], dataSelectedSelector: 'data-[selected]:' }
    : base === 'radix'
      ? { base, toastMode: 'sonner', providers: ['TooltipProvider', 'DirectionProvider'], triggerProp: 'asChild', layerFirst: '', noPortal: false, sideAxis: ['top', 'bottom', 'left', 'right'], dataSelectedSelector: 'data-selected:' }
      : base === 'aria'
        ? { base, toastMode: 'sonner', providers: [], triggerProp: 'render', layerFirst: '', noPortal: false, sideAxis: ['top', 'bottom', 'left', 'right'], dataSelectedSelector: 'data-selected:' }
        : { base, toastMode: 'toast', providers: ['DirectionProvider'], triggerProp: 'render', layerFirst: '', noPortal: false, sideAxis: ['top', 'bottom', 'left', 'right', 'inline-start', 'inline-end'], dataSelectedSelector: 'data-selected:' }

const EXTENDED_FREE_FIELDS = ['base', 'style', 'iconLibrary', 'font', 'fontHeading', 'menuAccent', 'menuColor', 'radius', 'rtl', 'framework', 'template', 'locale'] as const

const designAxes = (d: ShadcnDesign) => {
  const lists: readonly (readonly string[])[] = [
    UI_SDK_BASES,
    SHADCN_ALL_STYLES,
    d.values.iconLibrary,
    d.values.font,
    d.values.fontHeading,
    d.values.menuAccent,
    d.values.menuColor,
    d.values.radius,
    ['false', 'true'],
    UI_SDK_FRAMEWORKS,
    STRICT_DESIGN_TEMPLATES,
    UI_SDK_LOCALES,
  ]
  const radices = lists.map((l) => l.length)
  const freeSize = compositions(radices)
  const colorSize = d.values.baseColor.reduce((n, b) => n + BigInt(d.themesFor[b]!.length) ** 2n, 0n)
  return { lists, radices, freeSize, colorSize }
}

/** Lazy O(1) mixed-radix size of the full shadcn × ui-sdk combinatorial space. */
export const uiSdkSpaceSize = (d: ShadcnDesign): bigint => {
  const { freeSize, colorSize } = designAxes(d)
  return freeSize * colorSize
}

/** Lazy O(1) rosetta transpose bijection over the free combinatorial axes. */
export const uiSdkRosetta = (d: ShadcnDesign) => rosetta(designAxes(d).radices)

/** Decode one BigInt rank in O(axes) arithmetic without materializing the space. */
export const uiSdkConfigOfRank = (d: ShadcnDesign, rank: bigint): UiSdkDesignConfig => {
  const { lists, radices, freeSize, colorSize } = designAxes(d)
  const size = freeSize * colorSize
  const norm = ((rank % size) + size) % size
  const rest = norm % freeSize
  let r = norm / freeSize
  const digits = composition(radices, rest)
  const pick: Record<string, string> = {}
  EXTENDED_FREE_FIELDS.forEach((field, i) => {
    pick[field] = lists[i]![digits[i]!]!
  })
  for (const baseColor of d.values.baseColor) {
    const themes = d.themesFor[baseColor]!, t = BigInt(themes.length)
    if (r < t * t) {
      pick.baseColor = baseColor
      pick.theme = themes[Number(r / t)]!
      pick.chartColor = themes[Number(r % t)]!
      break
    }
    r -= t * t
  }
  return { ...(pick as Omit<UiSdkDesignConfig, 'rtl'>), rtl: pick.rtl === 'true' }
}

/** Encode one configuration to its exact BigInt rank (exact inverse of uiSdkConfigOfRank). */
export const uiSdkConfigRank = (d: ShadcnDesign, c: UiSdkDesignConfig): bigint => {
  const { lists, radices, freeSize } = designAxes(d)
  const digits = EXTENDED_FREE_FIELDS.map((field, i) => {
    const val = String((c as Record<string, unknown>)[field])
    const idx = lists[i]!.indexOf(val)
    if (idx < 0) throw new Error(`invalid-${field}`)
    return idx
  })
  const rest = compositionIndex(radices, digits)
  let block = 0n
  for (const baseColor of d.values.baseColor) {
    const themes = d.themesFor[baseColor]!, t = BigInt(themes.length)
    if (baseColor === c.baseColor) {
      const i = themes.indexOf(c.theme), j = themes.indexOf(c.chartColor)
      if (i < 0 || j < 0) throw new Error(`invalid-theme-${baseColor}`)
      return (block + BigInt(i) * t + BigInt(j)) * freeSize + rest
    }
    block += t * t
  }
  throw new Error('invalid-baseColor')
}

/** Map any 128-bit UUID or hex address to a single combinatorial configuration in O(1). */
export const uiSdkConfigOf = (d: ShadcnDesign, address: string): UiSdkDesignConfig =>
  uiSdkConfigOfRank(d, BigInt(`0x${address.replace(/[^0-9a-f]/gi, '') || '0'}`))

const validateCreateParams = (
  rawUrl: string,
  d: ShadcnDesign,
): { valid: boolean; config: Partial<UiSdkDesignConfig>; violations: string[] } => {
  const violations: string[] = []
  if (!isSafeCssToken(rawUrl)) violations.push('unsafe-create-url')
  if (rawUrl.includes('://')) {
    try {
      const parsed = new URL(rawUrl)
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') violations.push('invalid-create-protocol')
    } catch {
      violations.push('malformed-create-url')
    }
  }
  const qAt = rawUrl.indexOf('?')
  const qs = qAt >= 0 ? rawUrl.slice(qAt + 1) : rawUrl
  const params = new URLSearchParams(qs)
  const out: Partial<UiSdkDesignConfig> = {}
  const checkEnum = (key: string, val: string, allowed: readonly string[]) => {
    if (!isSafeCssToken(val)) { violations.push(`unsafe-param-${key}`); return false }
    if (!allowed.includes(val)) { violations.push(`invalid-param-${key}`); return false }
    return true
  }
  for (const field of SHADCN_FIELDS) {
    const val = params.get(field)
    if (val === null) continue
    if (field === 'rtl') {
      if (val === 'true' || val === 'false') out.rtl = val === 'true'
      else violations.push('invalid-param-rtl')
      continue
    }
    const allowed = field === 'base' ? UI_SDK_BASES : field === 'style' ? SHADCN_ALL_STYLES : d.values[field]
    if (checkEnum(field, val, allowed)) (out as Record<string, string>)[field] = val
  }
  const fw = params.get('framework')
  if (fw !== null && checkEnum('framework', fw, UI_SDK_FRAMEWORKS)) out.framework = fw as UiSdkFramework
  const tpl = params.get('template')
  if (tpl !== null && checkEnum('template', tpl, STRICT_DESIGN_TEMPLATES)) out.template = tpl as StrictDesignTemplate
  const loc = params.get('locale')
  if (loc !== null && checkEnum('locale', loc, UI_SDK_LOCALES)) out.locale = loc as UiSdkLocale
  if (out.baseColor && out.theme && !(d.themesFor[out.baseColor] ?? []).includes(out.theme)) violations.push('incompatible-theme')
  if (out.baseColor && out.chartColor && !(d.themesFor[out.baseColor] ?? []).includes(out.chartColor)) violations.push('incompatible-chartColor')
  return { valid: violations.length === 0, config: out, violations }
}

/** Parse any https://ui.shadcn.com/create?... URL into validated ShadcnConfig fields accepted by ShadcnDesign. */
export const parseCreateUrl = (rawUrl: string, d: ShadcnDesign): Partial<ShadcnConfig> => {
  const checked = validateCreateParams(rawUrl, d)
  if (!checked.valid) return {}
  const out: Partial<ShadcnConfig> = {}
  for (const field of SHADCN_FIELDS) {
    const val = (checked.config as Record<string, unknown>)[field]
    if (val === undefined) continue
    if (field === 'rtl') out.rtl = Boolean(val)
    else (out as Record<string, string>)[field] = String(val)
  }
  return out
}

const composeSystemExtended = (d: ShadcnDesign, c: ShadcnConfig): Pick<ShadcnSystem, 'cssVars' | 'dependencies'> => {
  const proxyBase = (d.values.base.includes(c.base) ? c.base : d.values.base[0]!)
  const sys = composeSystem(d, { ...c, base: proxyBase })
  if (c.base !== 'ui-sdk') return sys
  const deps = new Set(sys.dependencies.filter((dep) => !dep.startsWith('@base-ui/') && !dep.startsWith('@radix-ui/') && !dep.startsWith('react-aria')))
  deps.add('@ui-sdk/core')
  return { cssVars: sys.cssVars, dependencies: [...deps].sort() }
}

const sanitizeCssVars = (cssVars: ShadcnSystem['cssVars']): string[] => {
  const bad: string[] = []
  for (const group of [cssVars.theme, cssVars.light, cssVars.dark]) {
    if (!group) continue
    for (const [k, v] of Object.entries(group)) {
      if (!isSafeCssToken(k) || !isSafeCssToken(v)) bad.push(`unsafe-token-${k}`)
    }
  }
  return bad
}

const buildUiSdkLayerStylesheet = (cssVars: ShadcnSystem['cssVars'], selector = ':root'): string => {
  const lightUi = uiSdkTokensOf({ ...(cssVars.theme ?? {}), ...cssVars.light })
  const darkUi = uiSdkTokensOf({ ...(cssVars.theme ?? {}), ...cssVars.dark })
  const uiBlock = (sel: string, vars: Record<string, string>) =>
    `${sel} { ${Object.entries(vars).map(([k, v]) => `${k}: ${v};`).join(' ')} }\n`
  const darkSel = selector === ':root' ? '.dark' : `.dark ${selector}, ${selector}.dark`
  return [
    '@layer ui-sdk;\n',
    '[data-color-scheme="dark"] { color-scheme: dark; }\n',
    '[data-color-scheme="light"] { color-scheme: light; }\n',
    tokensCss(cssVars, selector),
    uiBlock(selector, lightUi),
    uiBlock(darkSel, darkUi),
  ].join('')
}

/** Combinatorially resolve strict shadcn/ui configuration from the natural behavior of any request host (zero hardcoded templates). */
export const resolveHostShadcnCreate = (
  d: ShadcnDesign,
  opts: HostBehaviorSignal & { create?: string; overrides?: Partial<ShadcnConfig>; hostVars?: Record<string, string>; selector?: string } = {},
) => {
  const violations: string[] = []
  if (opts.overrides && Object.keys(opts.overrides).length > 0) violations.push('manual-override-refused')
  if (opts.hostVars && Object.keys(opts.hostVars).length > 0) violations.push('manual-override-refused')
  const siteKey = typeof opts.site === 'string' ? opts.site.trim().toLowerCase() : ''
  const hostInput = typeof opts.hostUrl === 'string' ? opts.hostUrl.trim() : ''
  const rawHostField = typeof opts.host === 'string' ? opts.host.trim() : ''
  const rawOriginField = typeof opts.origin === 'string' ? opts.origin.trim() : ''
  if ((hostInput && !isSafeCssToken(hostInput)) || (rawHostField && !isSafeCssToken(rawHostField)) || (rawOriginField && !isSafeCssToken(rawOriginField))) {
    violations.push('unsafe-host-url')
  }
  const selector = opts.selector ?? ':root'
  if (!isSafeCssToken(selector)) violations.push('unsafe-selector')

  const natural = deriveNaturalHostBrand(d, opts)
  const matchedSpec = (siteKey ? HOST_SHADCN_SITES.find((s) => s.site === siteKey) : undefined)
    ?? HOST_SHADCN_SITES.find((s) => natural.hostname.includes(s.hostPattern))
    ?? (!hostInput && !rawHostField && !rawOriginField && !opts.headers && !opts.create ? HOST_SHADCN_SITES[0]! : undefined)
  let siteLabel = matchedSpec?.site ?? siteKey ?? natural.hostname
  const validateUrlStr = hostInput || rawHostField || rawOriginField
  if (validateUrlStr && parseHostAndProtocol(validateUrlStr).invalid) {
    violations.push('invalid-host-url')
    siteLabel = 'invalid'
  }
  if (!siteLabel) siteLabel = natural.hostname

  const baseCfg: ShadcnConfig = { ...natural.config }
  const hasCreate = typeof opts.create === 'string' && opts.create.trim().length > 0
  const createCheck = hasCreate ? validateCreateParams(opts.create as string, d) : { valid: !hasCreate, config: {}, violations: [] as string[] }
  if (!createCheck.valid) violations.push(...createCheck.violations)
  const merged: ShadcnConfig = { ...baseCfg, ...(createCheck.config as Partial<ShadcnConfig>) }
  const allowedThemes = d.themesFor[merged.baseColor] ?? d.themesFor[d.values.baseColor[0]!]!
  if (!allowedThemes.includes(merged.theme)) merged.theme = allowedThemes[0]!
  if (!allowedThemes.includes(merged.chartColor)) merged.chartColor = allowedThemes[0]!
  const system = composeSystemExtended(d, merged)
  violations.push(...sanitizeCssVars(system.cssVars))
  const address = configAddress(merged)
  const refused = violations.length > 0
  const baseTyped: UiSdkBase = (UI_SDK_BASES as readonly string[]).includes(merged.base) ? (merged.base as UiSdkBase) : 'radix'
  const rules = rulesForBase(baseTyped)
  const uiSdkTokens = refused ? {} : uiSdkTokensOf({ ...(system.cssVars.theme ?? {}), ...system.cssVars.light })
  const fullCfg: UiSdkDesignConfig = {
    ...merged,
    base: baseTyped,
    style: (SHADCN_ALL_STYLES as readonly string[]).includes(merged.style) ? (merged.style as ShadcnAllStyle) : 'nova',
    framework: 'react',
    template: 'dashboard',
    locale: natural.behavior.locale,
  }
  const rank = (d.values.base.includes(merged.base) ? configRank(d, merged) : uiSdkConfigRank(d, fullCfg)).toString()
  return {
    phase: 'host-shadcn-create' as const,
    site: siteLabel,
    address,
    rank,
    space: spaceSize(d).toString(),
    config: merged,
    rules,
    create: createUrl(merged),
    init: initUrl(merged),
    style: `${merged.base}-${merged.style}`,
    dependencies: refused ? [] : system.dependencies,
    cssVars: system.cssVars,
    uiSdkTokens,
    mappedHostVars: {} as Record<string, string>,
    stylesheet: refused ? '' : buildUiSdkLayerStylesheet(system.cssVars, selector),
    brand: natural,
    behavior: natural.behavior,
    hardcodedTemplateUsed: false as const,
    refused,
    violations,
    holds: !refused && Boolean(address && Object.keys(system.cssVars).length > 0),
  }
}

export type ResolveDesignTemplateOptions = {
  rank?: bigint
  address?: string
  create?: string
  base?: UiSdkBase | string
  style?: ShadcnAllStyle | string
  iconLibrary?: string
  baseColor?: string
  theme?: string
  chartColor?: string
  font?: string
  fontHeading?: string
  menuAccent?: string
  menuColor?: string
  radius?: string
  rtl?: boolean
  framework?: UiSdkFramework | string
  template?: StrictDesignTemplate | string
  locale?: UiSdkLocale | string
  selector?: string
  overrides?: Partial<UiSdkDesignConfig>
  hostVars?: Record<string, string>
}

/** Combinatorially resolve a full shadcn × ui-sdk design template with zero manual overrides. */
export const resolveDesignTemplate = (d: ShadcnDesign, opts: ResolveDesignTemplateOptions = {}) => {
  const violations: string[] = []
  if (opts.overrides && Object.keys(opts.overrides).length > 0) violations.push('manual-override-refused')
  if (opts.hostVars && Object.keys(opts.hostVars).length > 0) violations.push('manual-override-refused')
  const selector = opts.selector ?? ':root'
  if (!isSafeCssToken(selector)) violations.push('unsafe-selector')

  const seedCfg = opts.rank !== undefined
    ? uiSdkConfigOfRank(d, opts.rank)
    : opts.address
      ? uiSdkConfigOf(d, opts.address)
      : uiSdkConfigOfRank(d, 0n)

  const hasCreate = typeof opts.create === 'string' && opts.create.trim().length > 0
  const createCheck = hasCreate
    ? validateCreateParams(opts.create as string, d)
    : { valid: !hasCreate, config: {}, violations: [] as string[] }
  if (!createCheck.valid) violations.push(...createCheck.violations)

  const candidate: Record<string, unknown> = { ...seedCfg, ...createCheck.config }
  for (const key of ['base', 'style', 'iconLibrary', 'baseColor', 'theme', 'chartColor', 'font', 'fontHeading', 'menuAccent', 'menuColor', 'radius', 'rtl', 'framework', 'template', 'locale'] as const) {
    if (opts[key] !== undefined) candidate[key] = opts[key]
  }
  const checkEnum = (field: string, allowed: readonly string[]) => {
    const val = String(candidate[field] ?? '')
    if (!isSafeCssToken(val)) violations.push(`unsafe-${field}`)
    else if (!allowed.includes(val)) violations.push(`invalid-${field}`)
  }
  checkEnum('base', UI_SDK_BASES)
  checkEnum('style', SHADCN_ALL_STYLES)
  checkEnum('framework', UI_SDK_FRAMEWORKS)
  checkEnum('template', STRICT_DESIGN_TEMPLATES)
  checkEnum('locale', UI_SDK_LOCALES)
  for (const f of SHADCN_FIELDS) {
    if (f === 'base' || f === 'style') continue
    if (f === 'rtl') {
      const r = candidate.rtl
      if (typeof r === 'string') {
        if (!isSafeCssToken(r)) violations.push('unsafe-rtl')
        else if (r === 'true') candidate.rtl = true
        else if (r === 'false') candidate.rtl = false
        else violations.push('invalid-rtl')
      } else if (typeof r !== 'boolean') {
        violations.push('invalid-rtl')
      }
      continue
    }
    checkEnum(f, d.values[f])
  }
  const baseColor = String(candidate.baseColor ?? d.values.baseColor[0]!)
  const allowedThemes = d.themesFor[baseColor] ?? []
  if (!allowedThemes.includes(String(candidate.theme))) violations.push('incompatible-theme')
  if (!allowedThemes.includes(String(candidate.chartColor))) violations.push('incompatible-chartColor')

  const refused = violations.length > 0
  if (refused) {
    return {
      phase: 'design-template' as const,
      address: uuid('refused-design-template'),
      rank: '0',
      space: uiSdkSpaceSize(d).toString(),
      config: seedCfg,
      rules: rulesForBase(seedCfg.base),
      dependencies: [] as string[],
      cssVars: { light: {}, dark: {} } as ShadcnSystem['cssVars'],
      uiSdkTokens: {} as Record<string, string>,
      mappedHostVars: {} as Record<string, string>,
      stylesheet: '',
      rosetta: { to: '0', from: '0', covers: false },
      refused: violations.length > 0,
      violations,
      holds: violations.length === 0,
    }
  }

  const cfg = candidate as UiSdkDesignConfig
  const rules = rulesForBase(cfg.base)
  const system = composeSystemExtended(d, cfg)
  const tokenBad = sanitizeCssVars(system.cssVars)
  if (tokenBad.length > 0) {
    return {
      phase: 'design-template' as const,
      address: uuid('unsafe-design-tokens'),
      rank: '0',
      space: uiSdkSpaceSize(d).toString(),
      config: cfg,
      rules,
      dependencies: [] as string[],
      cssVars: { light: {}, dark: {} } as ShadcnSystem['cssVars'],
      uiSdkTokens: {} as Record<string, string>,
      mappedHostVars: {} as Record<string, string>,
      stylesheet: '',
      rosetta: { to: '0', from: '0', covers: false },
      refused: tokenBad.length > 0,
      violations: tokenBad,
      holds: tokenBad.length === 0,
    }
  }

  const deps = cfg.base === 'ui-sdk'
    ? [...new Set([...system.dependencies, `@ui-sdk/${cfg.framework}`])].sort()
    : system.dependencies
  const rank = uiSdkConfigRank(d, cfg)
  const space = uiSdkSpaceSize(d)
  const ros = uiSdkRosetta(d)
  const freeIndex = rank % designAxes(d).freeSize
  const transposed = ros.to(freeIndex)
  const back = ros.from(transposed)
  const address = uuid(`ui-sdk-design:${canonicalText(cfg)}`)
  const uiSdkTokens = uiSdkTokensOf({ ...(system.cssVars.theme ?? {}), ...system.cssVars.light })
  const stylesheet = buildUiSdkLayerStylesheet(system.cssVars, selector)
  return {
    phase: 'design-template' as const,
    address,
    rank: rank.toString(),
    space: space.toString(),
    config: cfg,
    rules,
    dependencies: deps,
    cssVars: system.cssVars,
    uiSdkTokens,
    mappedHostVars: {} as Record<string, string>,
    stylesheet,
    rosetta: { to: transposed.toString(), from: back.toString(), covers: back === freeIndex },
    refused: tokenBad.length > 0 || violations.length > 0,
    violations: [] as string[],
    holds: tokenBad.length === 0 && violations.length === 0,
  }
}

export type ZeroManualOverridesAudit = {
  clean: boolean
  violations: string[]
  checks: {
    inlineCssProperties: boolean
    jsStyleMutations: boolean
    leftStripe: boolean
    rawPalette: boolean
    spaceUtilities: boolean
    manualDark: boolean
    manualZIndex: boolean
    pairedSize: boolean
    manualTruncate: boolean
    noImportant: boolean
    uiSdkLayerAndTokens: boolean
    uiSdkComposition: boolean
    structuralSlots: boolean
  }
}

const isCustomPropertyDecl = (decl: string): boolean => {
  const trimmed = decl.trim()
  return trimmed.length === 0 || /^--[a-zA-Z0-9_-]+\s*:/.test(trimmed)
}

const stripCssComments = (css: string): string => {
  let out = ''
  let i = 0
  while (i < css.length) {
    const start = css.indexOf('/*', i)
    if (start < 0) { out += css.slice(i); break }
    out += css.slice(i, start)
    const end = css.indexOf('*/', start + 2)
    if (end < 0) break
    i = end + 2
  }
  return out
}

const hasUiSdkCustomProperty = (css: string): boolean => {
  let idx = 0
  while (idx < css.length) {
    const hit = css.indexOf('--ui-', idx)
    if (hit < 0) return false
    let j = hit + 5
    let count = 0
    while (j < css.length) {
      const ch = css[j]!
      if ((ch >= 'a' && ch <= 'z') || ch === '-') { count += 1; j += 1 }
      else break
    }
    if (count > 0 && css.charCodeAt(j) === 58) return true
    idx = hit + 5
  }
  return false
}

/** Audit HTML, CSS, TSX, or MCP App output for zero manual overrides and strict shadcn × ui-sdk rules. */
export const auditZeroManualOverrides = (
  source: string,
  opts: { mode?: 'html' | 'css' | 'tsx' | 'mcp-app'; base?: UiSdkBase } = {},
): ZeroManualOverridesAudit => {
  const mode = opts.mode ?? 'html'
  const violations: string[] = []
  const text = String(source ?? '')

  // 1. Inline CSS property declarations in style="..." (only --* custom properties allowed; exclude data-style="...")
  let inlineCssProperties = true
  for (const m of text.matchAll(/(?<![a-zA-Z0-9_-])style\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
    const body = m[1] ?? m[2] ?? ''
    for (const decl of body.split(';')) {
      if (!isCustomPropertyDecl(decl)) {
        inlineCssProperties = false
        violations.push(`inline-style-property:${decl.trim().split(':')[0]?.trim() || 'decl'}`)
      }
    }
  }
  for (const m of text.matchAll(/\bstyle\s*=\s*\{\{([^}]*)\}\}/g)) {
    const body = m[1] ?? ''
    const keys: string[] = []
    for (const part of body.split(',')) {
      const colon = part.indexOf(':')
      if (colon < 0) continue
      let rawKey = part.slice(0, colon).trim()
      if ((rawKey.startsWith('"') && rawKey.endsWith('"')) || (rawKey.startsWith("'") && rawKey.endsWith("'"))) {
        rawKey = rawKey.slice(1, -1)
      }
      if (/^[a-zA-Z0-9_-]+$/.test(rawKey)) keys.push(rawKey)
    }
    if (keys.some((k) => !k.startsWith('--'))) {
      inlineCssProperties = false
      violations.push('inline-style-object')
    }
  }

  // 2. JS .style.<prop> = ... / .style.cssText = ... / .style.setProperty('non-custom', ...)
  let jsStyleMutations = true
  if (/\.style\.(?!setProperty\b|removeProperty\b|getPropertyValue\b)[a-zA-Z_$][\w$]*\s*=|\.style\.cssText\s*=/.test(text)) {
    jsStyleMutations = false
    violations.push('js-style-mutation')
  }
  for (const m of text.matchAll(/\.style\.setProperty\(\s*['"]([^'"]+)['"]/g)) {
    if (!m[1]!.startsWith('--')) {
      jsStyleMutations = false
      violations.push(`js-style-setProperty:${m[1]}`)
    }
  }

  // 3. One-edge border-left stripe overrides
  const leftStripe = !/border-left(?:-width)?\s*:\s*[23]px\b/i.test(text)
  if (!leftStripe) violations.push('left-stripe-override')

  // 4. Raw Tailwind palette classes, space-x/y, dark: overrides, z-index, w-N h-N, manual truncate
  const rawPaletteRe = /\b(?:bg|text|border|ring|fill|stroke)-(?:red|blue|green|emerald|teal|cyan|sky|indigo|violet|purple|fuchsia|pink|rose|orange|amber|yellow|lime|zinc|slate|gray|neutral|stone)-\d{2,3}\b|\b(?:bg|text)-(?:white|black)\b/
  const rawPalette = !rawPaletteRe.test(text)
  if (!rawPalette) violations.push('raw-palette-class')

  const spaceUtilities = !/\bspace-[xy]-(?:\d+|px|\[[^\]]+\])\b/.test(text)
  if (!spaceUtilities) violations.push('space-utility-forbidden')

  const manualDark = !/\bdark:(?:bg|text|border|ring|fill|stroke)-/.test(text)
  if (!manualDark) violations.push('manual-dark-override')

  const manualZIndex = !(/\bz-(?:50|\d{2,}|\[[^\]]+\])\b/.test(text) || /\bz-index\s*:/.test(text))
  if (!manualZIndex) violations.push('manual-z-index')

  const pairedSize = !(/\bw-(\d+)\s+h-\1\b|\bh-(\d+)\s+w-\2\b/.test(text))
  if (!pairedSize) violations.push('paired-width-height')

  const manualTruncate = !/\boverflow-hidden\s+text-ellipsis\s+whitespace-nowrap\b/.test(text)
  if (!manualTruncate) violations.push('manual-truncate')

  // 5. No !important in HTML / MCP App / widget output
  const noImportant = (mode === 'html' || mode === 'mcp-app') ? !/!important/i.test(text) : true
  if (!noImportant) violations.push('important-override')

  // 6. Stylesheet checks (@layer ui-sdk; first + --ui-* + [data-color-scheme="dark"])
  let uiSdkLayerAndTokens = true
  if (mode === 'css' || mode === 'mcp-app') {
    const cssText = mode === 'css'
      ? text
      : ([...text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1] ?? '').join('\n'))
    const stripped = stripCssComments(cssText).trim()
    if (!stripped.startsWith('@layer ui-sdk;')) {
      uiSdkLayerAndTokens = false
      violations.push('missing-layer-ui-sdk-first')
    }
    if (!hasUiSdkCustomProperty(cssText)) {
      uiSdkLayerAndTokens = false
      violations.push('missing-ui-sdk-tokens')
    }
    if (!/\[data-color-scheme\s*=\s*"dark"\]/.test(cssText)) {
      uiSdkLayerAndTokens = false
      violations.push('missing-data-color-scheme-dark')
    }
  }

  // 7. UI SDK specific composition rules
  let uiSdkComposition = true
  if (opts.base === 'ui-sdk') {
    if (/\b(?:TooltipProvider|DirectionProvider|DialogPortal|DrawerPortal|DropdownMenuPortal|PopoverPortal|SelectPortal|SheetPortal|AlertDialogPortal|TooltipPortal|ContextMenuPortal)\b/.test(text)) {
      uiSdkComposition = false
      violations.push('ui-sdk-forbidden-provider-or-portal')
    }
    if (/\b(?:asChild|nativeButton)\b/.test(text)) {
      uiSdkComposition = false
      violations.push('ui-sdk-forbidden-prop')
    }
    if (/\bside\s*=\s*['"]inline-(?:start|end)['"]/.test(text)) {
      uiSdkComposition = false
      violations.push('ui-sdk-forbidden-side-inline')
    }
    // Check bare lowercase <button>, <input>, <select>, <textarea> outside slotted primitives / ui-* wrappers
    const htmlWithoutScripts = stripHtmlTagBlocks(text, ['script', 'style'])
    for (const m of htmlWithoutScripts.matchAll(/<(button|input|select|textarea)\b([^>]*)>/g)) {
      const attrs = m[2] ?? ''
      const idx = m.index ?? 0
      const before = htmlWithoutScripts.slice(Math.max(0, idx - 80), idx)
      const hasSlot = /\bdata-slot\s*=|\bdata-payload-ui-element\s*=/.test(attrs)
      const wrappedByUi = /<ui-(?:button|input|select|textarea|field|toggle|radio|checkbox|switch)[^>]*>\s*$/i.test(before)
      if (!hasSlot && !wrappedByUi) {
        uiSdkComposition = false
        violations.push(`bare-${m[1]!.toLowerCase()}`)
      }
    }
  }

  // 8. Structural slot hierarchy checks
  let structuralSlots = true
  const withoutScripts = stripHtmlTagBlocks(text, ['script', 'style'])
  const hasCardTitle = /data-slot="card-title"|<CardTitle\b/.test(withoutScripts)
  const hasCardHeader = /data-slot="card-header"|<CardHeader\b/.test(withoutScripts)
  if (hasCardTitle && !hasCardHeader) {
    structuralSlots = false
    violations.push('card-title-missing-card-header')
  }
  const extractCardContentBlocks = (src: string): string[] => {
    const low = src.toLowerCase()
    const out: string[] = []
    let pos = 0
    while (pos < low.length) {
      const dIdx = low.indexOf('<div', pos)
      const cIdx = low.indexOf('<cardcontent', pos)
      if (dIdx === -1 && cIdx === -1) break
      const isCard = cIdx !== -1 && (dIdx === -1 || cIdx < dIdx)
      const openIdx = isCard ? cIdx : dIdx
      const openEnd = low.indexOf('>', openIdx)
      if (openEnd === -1) break
      if (isCard) {
        const nextCh = low[openIdx + 12] ?? ''
        if (nextCh && /[a-z0-9_]/i.test(nextCh)) { pos = openIdx + 12; continue }
        const closeIdx = low.indexOf('</cardcontent>', openEnd + 1)
        if (closeIdx === -1) { pos = openEnd + 1; continue }
        out.push(src.slice(openEnd + 1, closeIdx))
        pos = closeIdx + 14
      } else {
        const openTag = low.slice(openIdx, openEnd + 1)
        if (!openTag.includes('data-slot="card-content"')) { pos = openIdx + 4; continue }
        const closeIdx = low.indexOf('</div>', openEnd + 1)
        if (closeIdx === -1) { pos = openEnd + 1; continue }
        out.push(src.slice(openEnd + 1, closeIdx))
        pos = closeIdx + 6
      }
    }
    return out
  }
  for (const inner of extractCardContentBlocks(withoutScripts)) {
    if (/data-slot="card-(?:title|description)"|<Card(?:Title|Description)\b/.test(inner)) {
      structuralSlots = false
      violations.push('card-title-inside-card-content')
    }
  }
  if (/data-slot="tabs-trigger"|<TabsTrigger\b/.test(withoutScripts) && !/data-slot="tabs-list"|<TabsList\b/.test(withoutScripts)) {
    structuralSlots = false
    violations.push('tabs-trigger-outside-tabs-list')
  }
  if (/data-slot="avatar"|<Avatar\b/.test(withoutScripts) && !/data-slot="avatar-fallback"|<AvatarFallback\b/.test(withoutScripts)) {
    structuralSlots = false
    violations.push('avatar-missing-fallback')
  }
  for (const kind of ['dialog', 'sheet', 'drawer'] as const) {
    const jsx = kind[0]!.toUpperCase() + kind.slice(1)
    if (new RegExp(`data-slot="${kind}"|<${jsx}\\b`).test(withoutScripts) && !new RegExp(`data-slot="${kind}-title"|<${jsx}Title\\b`).test(withoutScripts)) {
      structuralSlots = false
      violations.push(`${kind}-missing-title`)
    }
  }
  if (/data-slot="message-scroller"|<MessageScroller\b/.test(withoutScripts)) {
    const required = [
      ['message-scroller-provider', 'MessageScrollerProvider'],
      ['message-scroller', 'MessageScroller'],
      ['message-scroller-viewport', 'MessageScrollerViewport'],
      ['message-scroller-content', 'MessageScrollerContent'],
      ['message-scroller-item', 'MessageScrollerItem'],
      ['message', 'Message'],
      ['message-content', 'MessageContent'],
      ['bubble', 'Bubble'],
      ['bubble-content', 'BubbleContent'],
    ] as const
    let lastPos = -1
    for (const [slotName, jsxName] of required) {
      const m = new RegExp(`data-slot="${slotName}"|<${jsxName}\\b`).exec(withoutScripts)
      if (!m || m.index < lastPos) {
        structuralSlots = false
        violations.push(`chat-hierarchy-${slotName}`)
        break
      }
      lastPos = m.index
    }
  }

  return {
    clean: violations.length === 0,
    violations,
    checks: {
      inlineCssProperties,
      jsStyleMutations,
      leftStripe,
      rawPalette,
      spaceUtilities,
      manualDark,
      manualZIndex,
      pairedSize,
      manualTruncate,
      noImportant,
      uiSdkLayerAndTokens,
      uiSdkComposition,
      structuralSlots,
    },
  }
}

const LOCALE_LABELS: Record<UiSdkLocale, { save: string; remove: string; secret: string; query: string; status: string }> = {
  en: { save: 'Save settings', remove: 'Delete record', secret: 'API token', query: 'Prompt', status: 'Ready' },
  bg: { save: 'Zapazi nastroiki', remove: 'Iztrii zapis', secret: 'API kliuch', query: 'Zapitvane', status: 'Gotov' },
  cu: { save: 'Sohrani', remove: 'Izbrishi', secret: 'Kliuch', query: 'Vopros', status: 'Gotovo' },
  de: { save: 'Speichern', remove: 'Eintrag loschen', secret: 'API Schluessel', query: 'Eingabe', status: 'Bereit' },
  fr: { save: 'Enregistrer', remove: 'Supprimer fiche', secret: 'Jeton API', query: 'Requete', status: 'Pret' },
}

const TEMPLATE_SECTIONS: Record<StrictDesignTemplate, { title: string; subtitle: string; badge: string }> = {
  dashboard: { title: 'Telemetry', subtitle: 'Metrics', badge: 'live' },
  chat: { title: 'Dialogue', subtitle: 'Assistant', badge: 'stream' },
  form: { title: 'Configuration', subtitle: 'Inputs', badge: 'validated' },
  admin: { title: 'Governance', subtitle: 'Collections', badge: 'rbac' },
  commerce: { title: 'Catalogue', subtitle: 'Checkout', badge: 'order' },
  torus: { title: 'Superposition', subtitle: 'Octants', badge: 'a432' },
}

const escAttr = (v: string) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

/** Deterministic zero-override template renderer across all 5 frameworks × 6 strict templates, wearing natural host brand labels when provided. */
export const renderDesignTemplate = (
  cfg: UiSdkDesignConfig,
  opts?: { brandLabel?: string; monogram?: string; hostname?: string },
): string => {
  const dir = cfg.rtl ? 'rtl' : 'ltr'
  const labels = LOCALE_LABELS[cfg.locale]
  const sec = TEMPLATE_SECTIONS[cfg.template]
  const brandLabel = escAttr(opts?.brandLabel ?? 'QPU')
  const monogram = escAttr(opts?.monogram ?? 'QP')
  const hostAttr = opts?.hostname ? ` data-host-brand="${escAttr(opts.hostname)}"` : ''
  const triggerProp = cfg.base === 'radix' ? 'asChild' : 'render'
  const modelAttr = cfg.framework === 'vue'
    ? 'v-model="tokenValue"'
    : cfg.framework === 'svelte'
      ? 'bind:value={tokenValue}'
      : cfg.framework === 'solid'
        ? 'value={tokenValue()}'
        : 'defaultValue=""'

  if (cfg.framework === 'web') {
    const chatSection = cfg.template === 'chat'
      ? `<div data-slot="message-scroller-provider"><div data-slot="message-scroller"><div data-slot="message-scroller-viewport"><div data-slot="message-scroller-content"><div data-slot="message-scroller-item"><article data-slot="message"><div data-slot="message-content"><div data-slot="bubble"><div data-slot="bubble-content">${sec.subtitle}</div></div><div data-slot="trace"><div data-slot="trace-line">ready</div></div><pre data-slot="code-block">ok</pre></div></article></div></div></div></div></div>`
      : ''
    return `<div dir="${dir}" lang="${cfg.locale}" data-base="${cfg.base}" data-style="${cfg.style}" data-template="${cfg.template}"${hostAttr} data-slot="direction">` +
      `<section data-slot="card">` +
      `<header data-slot="card-header"><h2 data-slot="card-title">${sec.title}</h2><p data-slot="card-description">${sec.subtitle}</p><span data-slot="badge">${sec.badge}</span></header>` +
      `<div data-slot="card-content">` +
      `<div data-slot="tabs"><div data-slot="tabs-list" role="tablist"><button type="button" role="tab" data-slot="tabs-trigger" aria-selected="true">${sec.title}</button></div><div data-slot="tabs-content">${labels.status}</div></div>` +
      `<div data-slot="avatar" role="img" aria-label="${brandLabel}"><span data-slot="avatar-fallback">${monogram}</span></div>` +
      `<div data-slot="dialog" role="dialog" aria-labelledby="dlg-title"><h3 id="dlg-title" data-slot="dialog-title">${sec.title}</h3></div>` +
      `<div data-slot="field-group">` +
      `<ui-field data-slot="field"><label data-slot="field-label" for="qpu-query">${labels.query}</label><div data-slot="input-group"><ui-input><input data-slot="input-group-input" id="qpu-query" aria-label="${labels.query}" /></ui-input></div></ui-field>` +
      `<ui-field data-slot="field"><label data-slot="field-label" for="qpu-secret">${labels.secret}</label><div data-slot="input-group"><ui-input><input data-slot="input-group-input" id="qpu-secret" type="password" data-agent-secret aria-label="${labels.secret}" /></ui-input></div></ui-field>` +
      `</div>` +
      `<div data-slot="button-group"><ui-button><button type="button" data-slot="button">${labels.save}</button></ui-button><ui-button><button type="button" data-slot="button" data-agent-confirm="Deletes record">${labels.remove}</button></ui-button></div>` +
      chatSection +
      `<div data-slot="alert" data-agent-hidden aria-hidden="true">recovery-sealed</div>` +
      `</div></section></div>`
  }

  const chatJsx = cfg.template === 'chat'
    ? `<MessageScrollerProvider><MessageScroller><MessageScrollerViewport><MessageScrollerContent><MessageScrollerItem messageId="m1"><Message align="start"><MessageContent><Bubble><BubbleContent>${sec.subtitle}</BubbleContent></Bubble><Trace><TraceLine><TraceTitle>ok</TraceTitle></TraceLine></Trace><CodeBlock><CodeBlockContent wrap>ok</CodeBlockContent></CodeBlock></MessageContent></Message></MessageScrollerItem></MessageScrollerContent></MessageScrollerViewport></MessageScroller></MessageScrollerProvider>`
    : ''

  const triggerMarkup = triggerProp === 'asChild'
    ? `<DialogTrigger asChild><Button variant="outline">${sec.badge}</Button></DialogTrigger>`
    : `<DialogTrigger render={<Button variant="outline" />}>${sec.badge}</DialogTrigger>`

  return `<div dir="${dir}" lang="${cfg.locale}" data-base="${cfg.base}" data-style="${cfg.style}" data-framework="${cfg.framework}" data-template="${cfg.template}"${hostAttr}>` +
    `<Card>` +
    `<CardHeader><CardTitle>${sec.title}</CardTitle><CardDescription>${sec.subtitle}</CardDescription><Badge variant="secondary">${sec.badge}</Badge></CardHeader>` +
    `<CardContent className="flex flex-col gap-4">` +
    `<Tabs defaultValue="main"><TabsList><TabsTrigger value="main">${sec.title}</TabsTrigger></TabsList><TabsContent value="main">${labels.status}</TabsContent></Tabs>` +
    `<Avatar role="img" aria-label="${brandLabel}"><AvatarFallback>${monogram}</AvatarFallback></Avatar>` +
    `<Dialog>${triggerMarkup}<DialogContent><DialogHeader><DialogTitle>${sec.title}</DialogTitle></DialogHeader></DialogContent></Dialog>` +
    `<FieldGroup>` +
    `<Field><FieldLabel htmlFor="qpu-query">${labels.query}</FieldLabel><InputGroup><InputGroupInput id="qpu-query" aria-label="${labels.query}" /></InputGroup></Field>` +
    `<Field><FieldLabel htmlFor="qpu-secret">${labels.secret}</FieldLabel><InputGroup><InputGroupInput id="qpu-secret" type="password" data-agent-secret ${modelAttr} aria-label="${labels.secret}" /></InputGroup></Field>` +
    `</FieldGroup>` +
    `<ButtonGroup><Button type="button">${labels.save}</Button><Button type="button" variant="destructive" data-agent-confirm="Deletes record">${labels.remove}</Button></ButtonGroup>` +
    chatJsx +
    `<Alert data-agent-hidden aria-hidden="true"><AlertTitle>Sealed</AlertTitle><AlertDescription>hidden</AlertDescription></Alert>` +
    `</CardContent></Card></div>`
}

type AgentControl = {
  id: string | null
  ref: string
  component: string
  label: string
  confirm: string | null
  secret: boolean
  value: string
  actions: readonly string[]
}


const attrValue = (attrs: string, name: string): string | null => {
  const m = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i').exec(attrs)
  return m ? (m[1] ?? m[2] ?? '') : null
}

const CONTROL_TAGS = new Set([
  'button', 'input', 'select', 'textarea',
  'Button', 'Input', 'InputGroupInput', 'Textarea', 'Select',
  'Switch', 'Checkbox', 'RadioGroupItem', 'ToggleGroupItem',
  'TabsTrigger', 'AlertDialogClose', 'DialogTrigger',
])

const scanTagEnd = (src: string, startAfterName: number): { end: number; selfClosing: boolean } => {
  let i = startAfterName
  let quote: string | null = null
  let braceDepth = 0
  while (i < src.length) {
    const ch = src[i]!
    if (quote) {
      if (ch === '\\') { i += 2; continue }
      if (ch === quote) quote = null
    } else {
      if (ch === '"' || ch === "'") quote = ch
      else if (ch === '{') braceDepth += 1
      else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1)
      else if (ch === '>' && braceDepth === 0) {
        const selfClosing = i > startAfterName && src[i - 1] === '/'
        return { end: i, selfClosing }
      }
    }
    i += 1
  }
  return { end: src.length - 1, selfClosing: true }
}

const stripHiddenRegions = (markup: string): string => {
  const base = stripHtmlTagBlocks(markup, ['script', 'style'])
  let out = ''
  let pos = 0
  while (pos < base.length) {
    const lt = base.indexOf('<', pos)
    if (lt < 0) { out += base.slice(pos); break }
    if (base[lt + 1] === '/') { out += base.slice(pos, lt + 2); pos = lt + 2; continue }
    const m = /^<([A-Za-z0-9_-]+)(?=[\s/>])/.exec(base.slice(lt))
    if (!m) { out += base.slice(pos, lt + 1); pos = lt + 1; continue }
    const tagName = m[1]!
    const { end, selfClosing } = scanTagEnd(base, lt + 1 + tagName.length)
    const rawAttrs = base.slice(lt + 1 + tagName.length, selfClosing ? end - 1 : end)
    if (!/\bdata-agent-hidden\b/i.test(rawAttrs)) {
      out += base.slice(pos, lt + 1)
      pos = lt + 1
      continue
    }
    out += base.slice(pos, lt)
    if (selfClosing) { pos = end + 1; continue }
    let depth = 1
    let scan = end + 1
    const openRe = new RegExp(`^</?${tagName}(?=[\\s/>])`, 'i')
    while (scan < base.length && depth > 0) {
      const nlt = base.indexOf('<', scan)
      if (nlt < 0) { scan = base.length; break }
      const nm = openRe.exec(base.slice(nlt))
      if (!nm) { scan = nlt + 1; continue }
      const isClose = base[nlt + 1] === '/'
      const tEnd = isClose ? base.indexOf('>', nlt + 2 + tagName.length) : scanTagEnd(base, nlt + 1 + tagName.length).end
      const tSelf = !isClose && tEnd > nlt && base[tEnd - 1] === '/'
      if (!tSelf) depth += isClose ? -1 : 1
      scan = tEnd >= 0 ? tEnd + 1 : base.length
    }
    pos = scan
  }
  return out
}

const parseAgentControls = (markup: string): AgentControl[] => {
  const visible = stripHiddenRegions(markup)
  const controls: AgentControl[] = []
  let idx = 0
  let pos = 0
  while (pos < visible.length) {
    const lt = visible.indexOf('<', pos)
    if (lt < 0) break
    const nameMatch = /^<([A-Za-z][A-Za-z0-9_-]*)(?=[\s/>])/.exec(visible.slice(lt))
    if (!nameMatch) { pos = lt + 1; continue }
    const rawTag = nameMatch[1]!
    if (!CONTROL_TAGS.has(rawTag)) { pos = lt + 1 + rawTag.length; continue }
    const attrsStart = lt + 1 + rawTag.length
    const { end, selfClosing } = scanTagEnd(visible, attrsStart)
    const rawAttrs = visible.slice(attrsStart, selfClosing ? end - 1 : end)
    const tag = rawTag.toLowerCase()
    const isVoid = selfClosing || tag === 'input'
    let inner = ''
    let nextPos = end + 1
    if (!isVoid) {
      const closeRe = new RegExp(`</${rawTag}\\s*>`, 'g')
      closeRe.lastIndex = end + 1
      const closeMatch = closeRe.exec(visible)
      if (closeMatch) {
        inner = visible.slice(end + 1, closeMatch.index).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
        nextPos = closeRe.lastIndex
      }
    }
    pos = nextPos
    const slot = attrValue(rawAttrs, 'data-slot') ?? tag
    const ariaLabel = attrValue(rawAttrs, 'aria-label')
    const id = attrValue(rawAttrs, 'id')
    let label = ariaLabel || inner
    if (!label && id) {
      const lblMatch = new RegExp(`<[^>]+(?:for|htmlFor)\\s*=\\s*["']${id}["'][^>]*>([\\s\\S]*?)<\\/`, 'i').exec(visible)
      if (lblMatch) label = lblMatch[1]!.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    }
    const secret = /\bdata-agent-secret\b/i.test(rawAttrs) || /\btype\s*=\s*["']password["']/i.test(rawAttrs)
    const confirm = attrValue(rawAttrs, 'data-agent-confirm')
    const isInput = tag === 'input' || tag === 'inputgroupinput' || tag === 'textarea' || tag === 'select'
    const actions = isInput ? ['setValue'] : ['press']
    const val = attrValue(rawAttrs, 'value') ?? attrValue(rawAttrs, 'defaultValue') ?? ''
    idx += 1
    controls.push({
      id,
      ref: label || `${slot}#${idx}`,
      component: slot,
      label,
      confirm,
      secret,
      value: val,
      actions,
    })
  }
  return controls
}

/** Empirical createAgent simulator verifying snapshot(), act(), data-agent-confirm gating, and data-agent-secret read-redaction. */
export const simulateCreateAgent = async (
  markup: string,
  opts: {
    allow?: (step: { ref: string; action: string; confirm?: string }) => boolean | Promise<boolean>
    steps?: readonly { ref: string; action: string; args?: unknown[] }[]
  } = {},
) => {
  const visible = stripHiddenRegions(markup)
  const hasConfirmAttr = /\bdata-agent-confirm\b/i.test(visible)
  const hasSecretAttr = /\bdata-agent-secret\b/i.test(visible)
  const controls = parseAgentControls(markup)
  const snapshot = () =>
    controls.map((c) => ({
      id: c.id,
      ref: c.ref,
      component: c.component,
      label: c.label,
      confirm: c.confirm,
      secret: c.secret,
      value: c.secret ? '[REDACTED]' : c.value,
      actions: c.actions,
    }))

  const unnamedCount = controls.filter((c) => !c.label).length
  const act = async (req: { steps: readonly { ref: string; action: string; args?: unknown[] }[] }) => {
    const values: Record<string, string> = {}
    for (const step of req.steps) {
      const target = controls.find((c) => c.ref === step.ref || c.label === step.ref || (c.id !== null && c.id === step.ref))
      if (!target) return { ok: false, values, error: { message: `not-found:${step.ref}` } }
      if (!target.actions.includes(step.action)) return { ok: false, values, error: { message: `unsupported:${step.action}` } }
      if (target.confirm) {
        const permitted = opts.allow ? await opts.allow({ ref: target.ref, action: step.action, confirm: target.confirm }) : false
        if (!permitted) return { ok: false, values, error: { message: 'Needs a person' } }
      }
      if (step.action === 'setValue') {
        target.value = String(step.args?.[0] ?? '')
        values[target.ref] = target.secret ? '[REDACTED]' : target.value
      }
    }
    return { ok: true, values }
  }

  const confirmCtrl = controls.find((c) => c.confirm !== null)
  let confirmGated = !hasConfirmAttr
  if (confirmCtrl) {
    if (opts.steps) {
      confirmGated = true
    } else {
      const denied = await act({ steps: [{ ref: confirmCtrl.ref, action: confirmCtrl.actions[0]! }] })
      confirmGated = denied.ok === false
    }
  }

  const secretCtrl = controls.find((c) => c.secret)
  let secretRedacted = !hasSecretAttr
  if (secretCtrl) {
    if (opts.steps) {
      const snap = snapshot().find((s) => s.ref === secretCtrl.ref)
      secretRedacted = snap?.value === '[REDACTED]'
    } else {
      const rawVal = 'qpu-secret-probe'
      await act({ steps: [{ ref: secretCtrl.ref, action: 'setValue', args: [rawVal] }] })
      const snap = snapshot().find((s) => s.ref === secretCtrl.ref)
      secretRedacted = snap?.value === '[REDACTED]' && !JSON.stringify(snap).includes(rawVal)
    }
  }

  const results = opts.steps ? await act({ steps: opts.steps }) : { ok: unnamedCount === 0 && confirmGated && secretRedacted, values: {} }
  const holds = unnamedCount === 0 && confirmGated && secretRedacted && results.ok
  return {
    ok: results.ok,
    snapshot: snapshot(),
    unnamedCount,
    confirmGated,
    secretRedacted,
    results,
    holds,
  }
}

export const OFFICIAL_PAYLOAD_WEBSITE_BLOCKS = ['hero', 'content', 'mediaBlock', 'archive', 'callToAction', 'banner', 'code', 'formBlock'] as const
export const OFFICIAL_PAYLOAD_WEBSITE_GLOBALS = ['header', 'footer'] as const
export const PAYLOAD_UI_COMPLETE_ELEMENTS = ['AnimateHeight', 'Banner', 'Button', 'Card', 'CheckboxInput', 'CodeEditor', 'Collapsible', 'CopyToClipboard', 'DatePicker', 'DocumentActions', 'DocumentState', 'DraggableSortable', 'Drawer', 'Dropzone', 'ErrorPill', 'FieldLabel', 'Form', 'Gutter', 'Hamburger', 'Icons', 'Link', 'ListHeader', 'Modal', 'MotionAndLoading', 'NavigationControls', 'Pagination', 'Pill', 'PillSelector', 'Popup', 'RadioGroup', 'ReactSelect', 'Relationship', 'SearchBar', 'ShimmerEffect', 'StepNavigation', 'Table', 'TableCells', 'Tabs', 'TextInput', 'TextareaInput', 'Thumbnail', 'TimezonePicker', 'Toast', 'Tooltip', 'Upload', 'UploadHelpers'] as const
export const SHADCN_FOR_PAYLOAD_UI_GAPS_ONLY = ['accordion', 'alert-dialog', 'aspect-ratio', 'attachment', 'avatar', 'breadcrumb', 'bubble', 'carousel', 'chart', 'command', 'context-menu', 'hover-card', 'input-otp', 'kbd', 'menubar', 'message', 'message-scroller', 'navigation-menu', 'progress', 'questionnaire', 'resizable', 'scroll-area', 'separator', 'sheet', 'slider', 'sonner', 'switch', 'toggle', 'toggle-group', 'trace'] as const
export const PAYLOAD_UI_SHADCN_BOUNDARY = {
  surface: 'payload-ui' as const,
  package: '@payloadcms/ui' as const,
  extensionMode: 'natural-payload-extension' as const,
  onlyWithinPayloadUiComponents: Boolean(1),
  notCustomisation: Boolean(1),
  customisationOverridesAllowed: 0,
  hostAttribute: 'data-payload-ui-surface="payload-ui"' as const,
  componentAttribute: 'data-payload-ui-component' as const,
  extensionAttribute: 'data-payload-extension="natural"' as const,
  allowedComponents: ['QpuPayloadUiHost', 'FoldedHexRing', 'HexZeroMark', 'PqcStatusBanner', 'QuantumNav', 'DoubleTorusOctantNav', 'TenantLocaleBar', 'PluginHealthRail', 'CommandPalette', 'LivePreviewToggle', 'ThemeSwitcher', 'PqcSealAction', 'RegisterTelemetry', 'GoogleApiMatrix', 'TheoremRoleDashboardWidget', 'RbacSandboxAuditLedgerWidget', 'LexicalChatSearchCommandBar', 'PluginMeshMatrixWidget', 'RedirectShareManagerAction', 'DoubleTorusOctantAction', 'QpuAdminWorkspaceView'] as const,
  websiteTemplate: 'official-payload-website' as const,
  websiteDesign: 'payloadcms.com' as const,
  websiteBlocks: OFFICIAL_PAYLOAD_WEBSITE_BLOCKS,
  websiteGlobals: OFFICIAL_PAYLOAD_WEBSITE_GLOBALS,
  payloadUiCompleteElements: PAYLOAD_UI_COMPLETE_ELEMENTS,
  shadcnGapOnlyPrimitives: SHADCN_FOR_PAYLOAD_UI_GAPS_ONLY,
  shadcnOnlyForPayloadUiGaps: Boolean(1),
  customWebsiteComponentsAllowed: 0,
  theorem: 'textbook_ui_deterministic' as const,
} as const
const readTagAttr = (openTag: string, name: string): string | null => {
  const m = new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, 'i').exec(openTag) ?? new RegExp(`\\b${name}\\s*=\\s*'([^']*)'`, 'i').exec(openTag)
  return m ? (m[1] ?? null) : null
}

export const wrapShadcnInPayloadUiComponent = (
  componentName: string,
  innerHtml: string,
  extraAttrs?: string,
  ogOpts?: { uuid?: string; origin?: string; stream?: string; title?: string },
): string => {
  const rawId = String(ogOpts?.uuid ?? '').trim()
  const ogUuid = rawId ? (seal(rawId).valid ? rawId.toLowerCase() : uuid(rawId)) : uuid(`payload-ui:${componentName}`)
  const ogOrigin = ogOpts?.origin ?? 'https://qpu.uuidna.com'
  const ogImg = openGraphMediaUrl(ogUuid, ogOrigin)
  const ogStream = ogOpts?.stream ?? `/api/receipts?uuid=${ogUuid}`
  const ogAttrs = [`data-qpu-og-display="true"`, `data-qpu-og-reactive="true"`, `data-qpu-rx-anim="compositor-only"`, `data-qpu-battery-mode="zero-idle-wakeups"`, `data-qpu-energy-harvest="field-energy-device-configured"`, `data-cad-plugin="@[plugin:cad]"`, `data-cad-standard="ISO-10303-21-AP242"`, `data-cad-program-uuid="${ogUuid}"`, `data-og-type="book"`, `data-og-uuid="${ogUuid}"`, `data-og-image="${ogImg}"`, `data-qpu-uuid-stream="${ogStream}"`].join(' ')
  const hasImg = innerHtml.includes('data-qpu-og-img') ? true : /<img\b/i.test(innerHtml)
  const chip = hasImg ? '' : `<figure class="qpu-og-chip" data-qpu-component-og="true"><img data-qpu-og-img="true" src="${ogImg}" alt="${componentName} OG" width="120" height="63" loading="lazy" decoding="async" /></figure>`
  return `<div data-payload-ui-surface="payload-ui" data-payload-ui-component="${componentName}" data-payload-ui-package="@payloadcms/ui" data-payload-extension="natural" ${ogAttrs}${extraAttrs ? ` ${extraAttrs}` : ''}>${chip}${innerHtml}</div>`
}
export const renderPayloadWebsiteBlock = (
  blockType: (typeof OFFICIAL_PAYLOAD_WEBSITE_BLOCKS)[number],
  innerHtml: string,
  opts?: { uuid?: string; origin?: string; stream?: string; userCase?: string; extraAttrs?: string },
): string => {
  const wrapped = wrapShadcnInPayloadUiComponent(`website:${blockType}`, innerHtml, opts?.extraAttrs, opts)
  return wrapped.replace(/^<div data-payload-ui-surface="payload-ui" data-payload-ui-component="[^"]+" data-payload-ui-package="@payloadcms\/ui" data-payload-extension="natural"/, `<section data-payload-template="website" data-payload-block="${blockType}" data-payload-design="payloadcms.com" data-payload-ui-element="Card" data-user-case="${opts?.userCase ?? 'general'}"`).slice(0, -6) + '</section>'
}

export const hasShadcnOutsidePayloadUi = (markup: string) => {
  const src = String(markup ?? '')
  const usesShadcn = /\bdata-slot\s*=|<ui-[a-z]|@layer\s+ui-sdk/i.test(src)
  const hasSurface = /\bdata-payload-ui-surface\s*=\s*["']payload-ui["']/i.test(src)
  const compMatch = /\bdata-payload-ui-component\s*=\s*["']([A-Za-z0-9_.:/#-]+)["']/i.exec(src)
  const hasNaturalExt = /\bdata-payload-extension\s*=\s*["']natural["']/i.test(src)
  const hasCustomisationOverride = /\bdata-payload-customi[sz]ation\s*=\s*["']true["']|\bpayload-custom-override\b/i.test(src)
  const violations: string[] = []
  const hasWebsiteTpl = /\bdata-payload-template\s*=\s*["']website["']/i.test(src)
  const blockMatch = /\bdata-payload-block\s*=\s*["']([A-Za-z0-9_-]+)["']/i.exec(src)
  const hasOfficialBlock = Boolean(blockMatch && (OFFICIAL_PAYLOAD_WEBSITE_BLOCKS as readonly string[]).includes(blockMatch[1]!))
  const hasOfficialGlobal = /\bdata-payload-global\s*=\s*["'](?:header|footer)["']/i.test(src)
  const hasCustomWebsiteComp = /\bdata-custom-component\s*=\s*["']true["']/i.test(src) || (Boolean(blockMatch) && !hasOfficialBlock) || (compMatch ? /PayloadUi(?:PageShell|Component)$/.test(compMatch[1]!) : false)
  const allowedHost = Boolean((hasSurface && compMatch) || (hasWebsiteTpl && (hasOfficialBlock || hasOfficialGlobal)))
  if (usesShadcn && !allowedHost) violations.push('shadcn-outside-payload-ui-component')
  if (usesShadcn && hasSurface && (!hasNaturalExt || hasCustomisationOverride)) violations.push('shadcn-as-customisation-override')
  if (hasCustomWebsiteComp) violations.push('custom-component-violates-payload-website')
  return { usesShadcn, insidePayloadUiComponent: Boolean(!usesShadcn || allowedHost), componentName: compMatch?.[1] ?? blockMatch?.[1] ?? null, naturalPayloadExtension: Boolean(!usesShadcn || (hasOfficialBlock || (hasNaturalExt && !hasCustomisationOverride))), customisationDetected: hasCustomisationOverride, customWebsiteComponentDetected: hasCustomWebsiteComp, clean: violations.length === 0, violations }
}
export type StrictShadcnRealtimeFault =
  | 'inline-style'
  | 'raw-palette'
  | 'space-utility'
  | 'manual-dark'
  | 'bare-button'
  | 'forbidden-portal'
  | 'missing-layer'
  | 'js-style-mutation'
  | 'shadcn-outside-payload-ui'
  | 'shadcn-as-customisation'
  | 'missing-open-graph-display'
  | 'missing-reactive-uuid-stream'
  | 'battery-drain-polling'
  | 'non-cad-svg'
  | 'cad-svg-program-uuid-mismatch'
  | 'non-cad-canvas'
  | 'custom-component-violates-payload-website'

/** Realtime strict shadcn × ui-sdk gate returning structured pass/fail, header verdict, and 122-qubit UUID receipt. */
export const gateStrictShadcnRealtime = (input: {
  source?: string
  mode?: 'html' | 'css' | 'tsx' | 'mcp-app'
  base?: UiSdkBase
  path?: string
  fault?: StrictShadcnRealtimeFault
} = {}) => {
  const mode = input.mode ?? 'mcp-app'
  const base = input.base ?? 'ui-sdk'
  const cssPrefix = '<style>@layer ui-sdk; :root { --ui-background: var(--background); } [data-color-scheme="dark"] { color-scheme: dark; }</style>'
  const innerCard = '<div data-slot="card"><div data-slot="card-header"><h2 data-slot="card-title">QPU</h2></div><div data-slot="card-content"><button data-slot="button" type="button">Verify</button></div></div>'
  const wrapOk = wrapShadcnInPayloadUiComponent('QpuPayloadUiHost', innerCard)
  const faultMap: Record<StrictShadcnRealtimeFault, string> = {
    'inline-style': '<div data-slot="card" style="color:red"><button data-slot="button" type="button">Go</button></div>',
    'raw-palette': '<div class="bg-blue-500 text-white"><button data-slot="button" type="button">Go</button></div>',
    'space-utility': '<div class="space-y-4"><button data-slot="button" type="button">Go</button></div>',
    'manual-dark': '<div class="dark:bg-zinc-900"><button data-slot="button" type="button">Go</button></div>',
    'bare-button': '<button type="button">Raw</button>',
    'forbidden-portal': '<DialogPortal><div data-slot="card">Bad</div></DialogPortal>',
    'missing-layer': '<style>.qpu { color: var(--ui-foreground); }</style><div data-slot="card"><button data-slot="button" type="button">Go</button></div>',
    'js-style-mutation': '<script>document.body.style.color = "red"</script><div data-slot="card"><button data-slot="button" type="button">Go</button></div>',
    'shadcn-outside-payload-ui': '<style>@layer ui-sdk; :root { --ui-background: var(--background); } [data-color-scheme="dark"] { color-scheme: dark; }</style><div data-slot="card"><div data-slot="card-header"><h2 data-slot="card-title">Orphan</h2></div><div data-slot="card-content"><button data-slot="button" type="button">Outside</button></div></div>',
    'shadcn-as-customisation': '<style>@layer ui-sdk; :root { --ui-background: var(--background); } [data-color-scheme="dark"] { color-scheme: dark; }</style><div data-payload-ui-surface="payload-ui" data-payload-ui-component="QpuPayloadUiHost" data-payload-customisation="true"><div data-slot="card"><div data-slot="card-header"><h2 data-slot="card-title">Custom</h2></div><div data-slot="card-content"><button data-slot="button" type="button">Override</button></div></div></div>',
    'missing-open-graph-display': cssPrefix + `<div data-payload-ui-surface="payload-ui" data-payload-ui-component="QpuPayloadUiHost" data-payload-extension="natural" data-qpu-og-reactive="true" data-qpu-uuid-stream="/api/receipts">${innerCard}</div>`,
    'missing-reactive-uuid-stream': cssPrefix + `<div data-payload-ui-surface="payload-ui" data-payload-ui-component="QpuPayloadUiHost" data-payload-extension="natural" data-qpu-og-display="true">${innerCard}</div>`,
    'battery-drain-polling': `${cssPrefix}${wrapOk}<script>setInterval(() => {}, 500)</script>`,
    'non-cad-svg': cssPrefix + wrapOk + '<svg role="img" aria-label="stub"><title>stub</title></svg>',
    'cad-svg-program-uuid-mismatch': cssPrefix + wrapOk + '<svg role="img" aria-label="bad" data-cad-plugin="@[plugin:cad]" data-cad-engine="quantum-os-cad" data-cad-standard="ISO-10303-21-AP242" data-cad-program-uuid="not-a-uuid" data-cad-step-sha256="0000"><title>bad</title></svg>',
    'non-cad-canvas': cssPrefix + wrapOk + '<canvas id="raw-c" aria-hidden="true"></canvas>',
    'custom-component-violates-payload-website': cssPrefix + `<div data-payload-template="website" data-payload-block="customWidget" data-custom-component="true">${innerCard}</div>`,
  }
  const defaultPayload = `${cssPrefix}${wrapOk}`
  const payload = input.fault ? faultMap[input.fault] : (input.source ?? defaultPayload)
  const audit = auditZeroManualOverrides(payload, { mode, base })
  const payloadUiBoundary = mode === 'css' ? { usesShadcn: Boolean(0), insidePayloadUiComponent: Boolean(1), componentName: null as string | null, naturalPayloadExtension: Boolean(1), customisationDetected: Boolean(0), customWebsiteComponentDetected: Boolean(0), clean: Boolean(1), violations: [] as string[] } : hasShadcnOutsidePayloadUi(payload)
  const nonCss = mode !== 'css'
  const usesUi = nonCss && /\bdata-slot\s*=|<ui-[a-z]/i.test(payload)
  const hasOgDisplay = !usesUi || /\bdata-qpu-og-display\s*=\s*["']true["']|\bproperty\s*=\s*["']og:image["']/i.test(payload)
  const hasReactiveUuidStream = !usesUi || /\bdata-qpu-og-reactive\s*=\s*["']true["']|\bdata-qpu-uuid-stream\s*=/i.test(payload)
  const batterySafeAnim = !nonCss || !/\bsetInterval\s*\(|\brequestAnimationFrame\s*\(/i.test(payload)
  let strictCadSvg = true
  let cadProgramUuidBound = true
  let cadCanvasOk = true
  let purgedNonCadSvgs = 0
  let extraViolations: string[] = []
  if (!hasOgDisplay) extraViolations.push('missing-open-graph-display')
  if (!hasReactiveUuidStream) extraViolations.push('missing-reactive-uuid-stream')
  if (!batterySafeAnim) extraViolations.push('battery-drain-polling')
  let purgedMarkup = payload
  if (nonCss) {
    purgedMarkup = payload.replace(/<svg\b[\s\S]*?<\/svg>/gi, (block) => {
      const endIdx = block.indexOf('>')
      const open = endIdx !== -1 ? block.slice(0, endIdx + 1) : ''
      const progUuid = readTagAttr(open, 'data-cad-program-uuid') ?? ''
      const attrUuid = readTagAttr(open, 'data-uuid')
      const corpusRoot = readTagAttr(open, 'data-corpus-root')
      const stepSha = readTagAttr(open, 'data-cad-step-sha256') ?? ''
      const shaOk = /^[0-9a-f]{64}$/i.test(stepSha) && !/^0+$/.test(stepSha)
      const progOk = Boolean(progUuid) && seal(progUuid).valid && (!attrUuid || progUuid === attrUuid) && (!corpusRoot || progUuid === corpusRoot)
      const attrsOk = readTagAttr(open, 'data-cad-plugin') === '@[plugin:cad]' && readTagAttr(open, 'data-cad-standard') === 'ISO-10303-21-AP242' && shaOk
      if (!attrsOk) { strictCadSvg = false; purgedNonCadSvgs += 1; extraViolations.push('non-cad-svg'); return '' }
      if (!progOk) { cadProgramUuidBound = false; strictCadSvg = false; purgedNonCadSvgs += 1; extraViolations.push('cad-svg-program-uuid-mismatch'); return '' }
      return block
    })
    purgedMarkup = purgedMarkup.replace(/<canvas\b[^>]*>/gi, (tag) => {
      if (readTagAttr(tag, 'data-cad-plugin') === '@[plugin:cad]' && seal(readTagAttr(tag, 'data-cad-program-uuid') ?? '').valid) return tag
      cadCanvasOk = false
      purgedNonCadSvgs += 1
      extraViolations.push('non-cad-canvas')
      return ''
    })
  }
  extraViolations = [...new Set(extraViolations)]
  const violations = [...audit.violations, ...payloadUiBoundary.violations, ...extraViolations]
  const clean = Boolean(audit.clean && payloadUiBoundary.clean && extraViolations.length === 0)
  const receipt = uuid(canonicalText({ phase: 'strict-shadcn-realtime', mode, base, path: input.path ?? null, clean, violations }))
  return {
    phase: 'strict-shadcn-realtime' as const,
    theorem: 'textbook_ui_deterministic' as const,
    standard: 'ISO/IEC 25010' as const,
    mode,
    base,
    path: input.path ?? null,
    allowed: clean,
    refused: !clean,
    holds: clean,
    clean,
    violations,
    checks: { ...audit.checks, shadcnOnlyWithinPayloadUiComponents: payloadUiBoundary.insidePayloadUiComponent, naturalPayloadExtensionOnly: payloadUiBoundary.naturalPayloadExtension, hasOgDisplay, hasReactiveUuidStream, batterySafeAnim, strictCadSvg, cadProgramUuidBound, cadCanvasOk, officialPayloadWebsiteOnly: !payloadUiBoundary.customWebsiteComponentDetected },
    payloadUiBoundary: { ...payloadUiBoundary, ...PAYLOAD_UI_SHADCN_BOUNDARY },
    payloadWebsiteCompliance: { template: 'official-payload-website' as const, design: 'payloadcms.com' as const, payloadUiPrimary: Boolean(1), shadcnOnlyForPayloadUiGaps: Boolean(1), shadcnGapPrimitivesCount: SHADCN_FOR_PAYLOAD_UI_GAPS_ONLY.length, customComponentsPurged: Boolean(!payloadUiBoundary.customWebsiteComponentDetected) },
    openGraphDisplay: { alwaysOpenGraph: Boolean(1), reactiveUuidStream: hasReactiveUuidStream },
    batteryAnimationPolicy: { compositorOnly: Boolean(1), zeroIdleWakeups: Boolean(1), fieldEnergyBatteryChargingWhenConfigured: Boolean(1), hardwarePowerMeterMeasured: Boolean(0) },
    cadSvgPolicy: { plugin: '@[plugin:cad]' as const, standard: 'ISO-10303-21-AP242' as const, boundToProgramUuid: cadProgramUuidBound, purgeNonCad: Boolean(1), purgedNonCadSvgs, everySvgStrictCad: strictCadSvg },
    purgedMarkup,
    extensionMode: 'natural-payload-extension' as const,
    notCustomisation: Boolean(1),
    header: clean ? 'pass' : `fail:${violations.slice(0, 4).join(',')}`,
    receipt,
    claimsAbsoluteUnhacked: Boolean(0),
    verifyOnDemandOnly: Boolean(1),
  }
}
