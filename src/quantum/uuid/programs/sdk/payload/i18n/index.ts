import {
  GLAGOLITIC,
  LOCALES,
  TABLES,
  listNumerals,
  speakHex,
  toGlagolitic,
  translate,
} from '../../../e/d/4/0/8/8/7/9/index.ts'
import { canonicalText, handleOf, seal, uuid } from '../../../2/7/1/a/7/6/4/9/index.ts'
import { clock, stamp } from '../../../clock/index.ts'

export {
  GLAGOLITIC,
  LOCALES,
  TABLES,
  listNumerals,
  speakHex,
  toGlagolitic,
  translate,
}

export type DialectSpeechProfileId =
  | 'en-US'
  | 'en-GB'
  | 'bg-BG'
  | 'bg-BG-shopski'
  | 'bg-BG-rodopski'
  | 'cu-Glag'
  | 'de-DE'
  | 'fr-FR'

export type DialectSpeechProfile = {
  readonly id: DialectSpeechProfileId
  readonly baseLocale: 'en' | 'bg' | 'cu' | 'de' | 'fr'
  readonly dialectTag: string
  readonly script: 'Latin' | 'Cyrillic' | 'Glagolitic'
  readonly voice: string
  readonly speechRate: number
  readonly pitch: string
  readonly cadence: string
  readonly ipaPrefix: string
  readonly glagoliticAffinity: number
  readonly octantIndex: number
  readonly cssEasing: string
  readonly durationPerSyllableMs: number
  readonly dialectLexicon: Readonly<Record<string, string>>
  readonly ipaVowelMap: Readonly<Record<string, string>>
}

export const DIALECT_SPEECH_PROFILES: Readonly<Record<DialectSpeechProfileId, DialectSpeechProfile>> = {
  'en-US': {
    id: 'en-US',
    baseLocale: 'en',
    dialectTag: 'general-american',
    script: 'Latin',
    voice: 'en-US-QuantumNeural',
    speechRate: 1.0,
    pitch: '+0st',
    cadence: 'iambic-clear',
    ipaPrefix: 'ˈ',
    glagoliticAffinity: 0.25,
    octantIndex: 0,
    cssEasing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    durationPerSyllableMs: 140,
    dialectLexicon: {},
    ipaVowelMap: { a: 'æ', e: 'ɛ', i: 'ɪ', o: 'ɑ', u: 'ʌ' },
  },
  'en-GB': {
    id: 'en-GB',
    baseLocale: 'en',
    dialectTag: 'received-british',
    script: 'Latin',
    voice: 'en-GB-QuantumNeural',
    speechRate: 0.96,
    pitch: '+1st',
    cadence: 'measured-rp',
    ipaPrefix: 'ˈ',
    glagoliticAffinity: 0.25,
    octantIndex: 1,
    cssEasing: 'cubic-bezier(0.25, 0.8, 0.25, 1)',
    durationPerSyllableMs: 150,
    dialectLexicon: { catalog: 'catalogue', license: 'licence', color: 'colour', optimize: 'optimise' },
    ipaVowelMap: { a: 'ɑː', e: 'e', i: 'ɪ', o: 'ɒ', u: 'ʌ' },
  },
  'bg-BG': {
    id: 'bg-BG',
    baseLocale: 'bg',
    dialectTag: 'standard-bulgarian',
    script: 'Cyrillic',
    voice: 'bg-BG-QuantumNeural',
    speechRate: 0.98,
    pitch: '+0st',
    cadence: 'syllabic-even',
    ipaPrefix: 'ˈ',
    glagoliticAffinity: 0.85,
    octantIndex: 2,
    cssEasing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    durationPerSyllableMs: 155,
    dialectLexicon: {},
    ipaVowelMap: { а: 'a', е: 'ɛ', и: 'i', о: 'ɔ', у: 'u', ъ: 'ɤ', я: 'ja', ю: 'ju' },
  },
  'bg-BG-shopski': {
    id: 'bg-BG-shopski',
    baseLocale: 'bg',
    dialectTag: 'western-shopski',
    script: 'Cyrillic',
    voice: 'bg-BG-ShopskiNeural',
    speechRate: 1.08,
    pitch: '+2st',
    cadence: 'staccato-energetic',
    ipaPrefix: 'ˈ',
    glagoliticAffinity: 0.92,
    octantIndex: 3,
    cssEasing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    durationPerSyllableMs: 125,
    dialectLexicon: { какво: 'кво', добре: 'убаво', къде: 'дека', всички: 'сички', сега: 'сегака', може: 'можеше' },
    ipaVowelMap: { а: 'a', е: 'ɛ', и: 'i', о: 'ɔ', у: 'u', ъ: 'a', я: 'ɛ', ю: 'u' },
  },
  'bg-BG-rodopski': {
    id: 'bg-BG-rodopski',
    baseLocale: 'bg',
    dialectTag: 'rhodope-rup',
    script: 'Cyrillic',
    voice: 'bg-BG-RodopskiNeural',
    speechRate: 0.88,
    pitch: '-2st',
    cadence: 'melodic-legato',
    ipaPrefix: 'ˌ',
    glagoliticAffinity: 0.96,
    octantIndex: 4,
    cssEasing: 'cubic-bezier(0.45, 0.05, 0.55, 0.95)',
    durationPerSyllableMs: 185,
    dialectLexicon: { къде: 'каде', как: 'каквоно', много: 'млогу', време: 'времено', това: 'тована', тук: 'тукака' },
    ipaVowelMap: { а: 'ɔ', е: 'æ', и: 'i', о: 'ɔ', у: 'u', ъ: 'ô', я: 'æ', ю: 'ju' },
  },
  'cu-Glag': {
    id: 'cu-Glag',
    baseLocale: 'cu',
    dialectTag: 'old-church-glagolitic',
    script: 'Glagolitic',
    voice: 'cu-Glag-PreslavNeural',
    speechRate: 0.85,
    pitch: '-1st',
    cadence: 'liturgical-cantillation',
    ipaPrefix: 'ˈ',
    glagoliticAffinity: 1.0,
    octantIndex: 5,
    cssEasing: 'cubic-bezier(0.33, 1, 0.68, 1)',
    durationPerSyllableMs: 195,
    dialectLexicon: {},
    ipaVowelMap: { а: 'ɑ', е: 'ɛ', и: 'i', о: 'ɔ', у: 'u', ъ: 'ʊ', ь: 'ɪ' },
  },
  'de-DE': {
    id: 'de-DE',
    baseLocale: 'de',
    dialectTag: 'hochdeutsch',
    script: 'Latin',
    voice: 'de-DE-QuantumNeural',
    speechRate: 0.95,
    pitch: '-1st',
    cadence: 'trochaic-precise',
    ipaPrefix: 'ˈ',
    glagoliticAffinity: 0.2,
    octantIndex: 6,
    cssEasing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    durationPerSyllableMs: 160,
    dialectLexicon: {},
    ipaVowelMap: { a: 'a', e: 'ɛ', i: 'ɪ', o: 'ɔ', u: 'ʊ', ä: 'ɛ', ö: 'œ', ü: 'ʏ' },
  },
  'fr-FR': {
    id: 'fr-FR',
    baseLocale: 'fr',
    dialectTag: 'standard-french',
    script: 'Latin',
    voice: 'fr-FR-QuantumNeural',
    speechRate: 1.02,
    pitch: '+1st',
    cadence: 'oxytonic-smooth',
    ipaPrefix: 'ˌ',
    glagoliticAffinity: 0.2,
    octantIndex: 7,
    cssEasing: 'cubic-bezier(0.37, 0, 0.63, 1)',
    durationPerSyllableMs: 145,
    dialectLexicon: {},
    ipaVowelMap: { a: 'a', e: 'ə', i: 'i', o: 'ɔ', u: 'y', é: 'e', è: 'ɛ' },
  },
} as const

export const SUPPORTED_PAYLOAD_LOCALES = ['en', 'bg', 'cu', 'de', 'fr'] as const
export type SupportedPayloadLocale = (typeof SUPPORTED_PAYLOAD_LOCALES)[number]

const LATIN_TO_GLAGOLITIC_GLYPHS: Readonly<Record<string, string>> = {
  a: 'Ⰰ', b: 'Ⰱ', c: 'Ⱌ', d: 'Ⰴ', e: 'Ⰵ', f: 'Ⱇ', g: 'Ⰳ', h: 'Ⱈ', i: 'Ⰹ', j: 'Ⰻ',
  k: 'Ⰽ', l: 'Ⰾ', m: 'Ⰿ', n: 'Ⱀ', o: 'Ⱁ', p: 'Ⱂ', q: 'Ⰽ', r: 'Ⱃ', s: 'Ⱄ', t: 'Ⱅ',
  u: 'Ⱆ', v: 'Ⰲ', w: 'Ⰲ', x: 'Ⱒ', y: 'Ⰹ', z: 'Ⰷ',
  а: 'Ⰰ', б: 'Ⰱ', в: 'Ⰲ', г: 'Ⰳ', д: 'Ⰴ', е: 'Ⰵ', ж: 'Ⰶ', з: 'Ⰷ', и: 'Ⰹ', й: 'Ⰻ',
  к: 'Ⰽ', л: 'Ⰾ', м: 'Ⰿ', н: 'Ⱀ', о: 'Ⱁ', п: 'Ⱂ', р: 'Ⱃ', с: 'Ⱄ', т: 'Ⱅ', у: 'Ⱆ',
  ф: 'Ⱇ', х: 'Ⱈ', ц: 'Ⱌ', ч: 'Ⱍ', ш: 'Ⱎ', щ: 'Ⱋ', ъ: 'Ⱏ', ь: 'Ⱐ', ю: 'Ⱓ', я: 'Ⱑ',
} as const

const EXTRA_VOCABULARY_TABLES: Readonly<Record<'de' | 'fr' | 'cu', Readonly<Record<string, string>>>> = {
  de: {
    quantum: 'Quanten',
    verified: 'geprüft',
    allowed: 'erlaubt',
    denied: 'verweigert',
    product: 'Produkt',
    products: 'Produkte',
    wallet: 'Geldbörse',
    wallets: 'Geldbörsen',
    search: 'Suche',
    grants: 'Zuschüsse',
    template: 'Vorlage',
    security: 'Sicherheit',
    save: 'Speichern',
    publish: 'Veröffentlichen',
    draft: 'Entwurf',
    unauthorized: 'Unbefugt',
  },
  fr: {
    quantum: 'quantique',
    verified: 'vérifié',
    allowed: 'autorisé',
    denied: 'refusé',
    product: 'produit',
    products: 'produits',
    wallet: 'portefeuille',
    wallets: 'portefeuilles',
    search: 'recherche',
    grants: 'subventions',
    template: 'modèle',
    security: 'sécurité',
    save: 'Enregistrer',
    publish: 'Publier',
    draft: 'Brouillon',
    unauthorized: 'Non autorisé',
  },
  cu: {
    quantum: 'ⰍⰂⰀⰐⰕⰑⰂⰟ',
    verified: 'ⰉⰔⰕⰉⰐⰟ',
    allowed: 'ⰒⰑⰂⰅⰎⰅⰐⰑ',
    denied: 'ⰑⰕⰂⰓⰟⰆⰅⰐⰑ',
    product: 'ⰕⰂⰑⰓⰟ',
    wallet: 'ⰘⰓⰀⰐⰉⰎⰉⰛⰅ',
    search: 'ⰉⰔⰍⰀⰐⰉⰅ',
    grants: 'ⰄⰀⰓⰟ',
    security: 'ⰔⰕⰓⰀⰆⰀ',
  },
} as const

export const FRAMEWORK_UI_TRANSLATIONS: Readonly<Record<SupportedPayloadLocale, Readonly<Record<string, string>>>> = {
  en: {
    welcome: 'Welcome',
    save: 'Save',
    publish: 'Publish',
    draft: 'Draft',
    unauthorized: 'Unauthorized',
    forbidden: 'Forbidden',
    search: 'Search',
    collections: 'Collections',
    globals: 'Globals',
    wallets: 'Wallets',
    templates: 'Templates',
    grants: 'Grants',
    login: 'Login',
    logout: 'Logout',
    verified: 'Verified',
  },
  bg: {
    welcome: 'Добре дошли',
    save: 'Запази',
    publish: 'Публикувай',
    draft: 'Чернова',
    unauthorized: 'Неоторизиран',
    forbidden: 'Забранено',
    search: 'Търсене',
    collections: 'Колекции',
    globals: 'Глобални',
    wallets: 'Портфейли',
    templates: 'Шаблони',
    grants: 'Грантове',
    login: 'Вход',
    logout: 'Изход',
    verified: 'Потвърдено',
  },
  cu: {
    welcome: 'ⰁⰎⰀⰃⰑⰔⰎⰑⰂⰅⰐⰟ',
    save: 'ⰔⰟⰘⰓⰀⰐⰉ',
    publish: 'ⰑⰁⰟⰤⰂⰉ',
    draft: 'ⰐⰀⰝⰅⰓⰕⰀⰐⰉⰅ',
    unauthorized: 'ⰁⰅⰇⰟⰒⰓⰀⰂⰀ',
    forbidden: 'ⰇⰀⰒⰓⰅⰛⰅⰐⰑ',
    search: 'ⰉⰔⰍⰀⰐⰉⰅ',
    collections: 'ⰔⰟⰁⰑⰓⰉ',
    globals: 'ⰂⰔⰅⰏⰉⰓⰟ',
    wallets: 'ⰘⰓⰀⰐⰉⰎⰉⰛⰀ',
    templates: 'ⰑⰁⰓⰀⰇⰟⰜⰉ',
    grants: 'ⰄⰀⰓⰟ',
    login: 'ⰂⰟⰘⰑⰄⰟ',
    logout: 'ⰉⰔⰘⰑⰄⰟ',
    verified: 'ⰉⰔⰕⰉⰐⰟ',
  },
  de: {
    welcome: 'Willkommen',
    save: 'Speichern',
    publish: 'Veröffentlichen',
    draft: 'Entwurf',
    unauthorized: 'Unbefugt',
    forbidden: 'Verboten',
    search: 'Suche',
    collections: 'Sammlungen',
    globals: 'Globale',
    wallets: 'Geldbörsen',
    templates: 'Vorlagen',
    grants: 'Zuschüsse',
    login: 'Anmelden',
    logout: 'Abmelden',
    verified: 'Geprüft',
  },
  fr: {
    welcome: 'Bienvenue',
    save: 'Enregistrer',
    publish: 'Publier',
    draft: 'Brouillon',
    unauthorized: 'Non autorisé',
    forbidden: 'Interdit',
    search: 'Recherche',
    collections: 'Collections',
    globals: 'Globaux',
    wallets: 'Portefeuilles',
    templates: 'Modèles',
    grants: 'Subventions',
    login: 'Connexion',
    logout: 'Déconnexion',
    verified: 'Vérifié',
  },
} as const

export const xmlEscape = (raw: string): string =>
  String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

export const transliterateToGlagolitic = (text: string): string => {
  let out = ''
  for (const ch of String(text ?? '')) {
    if (/[0-9]/.test(ch)) {
      const n = Number(ch)
      out += n === 0 ? '·' : (toGlagolitic(n) ?? ch)
      continue
    }
    const lower = ch.toLowerCase()
    out += LATIN_TO_GLAGOLITIC_GLYPHS[lower] ?? ch
  }
  return out
}

const resolveProfile = (localeOrDialect?: string | null): DialectSpeechProfile => {
  const raw = String(localeOrDialect ?? '').trim()
  if (raw && Object.prototype.hasOwnProperty.call(DIALECT_SPEECH_PROFILES, raw)) {
    return DIALECT_SPEECH_PROFILES[raw as DialectSpeechProfileId]
  }
  const lower = raw.toLowerCase()
  const byTag = Object.values(DIALECT_SPEECH_PROFILES).find(
    (p) => p.id.toLowerCase() === lower || p.dialectTag === lower || p.baseLocale === lower,
  )
  if (byTag) return byTag
  if (lower.startsWith('bg')) return DIALECT_SPEECH_PROFILES['bg-BG']
  if (lower.startsWith('cu') || lower.includes('glag')) return DIALECT_SPEECH_PROFILES['cu-Glag']
  if (lower.startsWith('de')) return DIALECT_SPEECH_PROFILES['de-DE']
  if (lower.startsWith('fr')) return DIALECT_SPEECH_PROFILES['fr-FR']
  if (lower === 'en-gb') return DIALECT_SPEECH_PROFILES['en-GB']
  return DIALECT_SPEECH_PROFILES['en-US']
}

export const resolveRequestLocale = (opts: {
  readonly locale?: string
  readonly dialect?: string
  readonly headers?: Headers | Record<string, string | undefined>
  readonly query?: Record<string, unknown>
} = {}) => {
  let hdrLocale: string | undefined
  let hdrDialect: string | undefined
  if (opts.headers) {
    if (opts.headers instanceof Headers) {
      hdrLocale = opts.headers.get('x-qpu-locale') ?? opts.headers.get('x-psg-locale') ?? opts.headers.get('accept-language') ?? undefined
      hdrDialect = opts.headers.get('x-qpu-dialect') ?? undefined
    } else {
      hdrLocale = opts.headers['x-qpu-locale'] ?? opts.headers['x-psg-locale'] ?? opts.headers['accept-language']
      hdrDialect = opts.headers['x-qpu-dialect']
    }
  }
  const acceptFirst = hdrLocale?.split(',')[0]?.split(';')[0]?.trim()
  const qLocale = typeof opts.query?.locale === 'string' ? opts.query.locale : undefined
  const qDialect = typeof opts.query?.dialect === 'string' ? opts.query.dialect : undefined
  const candidate = opts.dialect ?? qDialect ?? hdrDialect ?? opts.locale ?? qLocale ?? acceptFirst ?? 'en-US'
  const profile = resolveProfile(candidate)
  return {
    locale: profile.baseLocale,
    dialect: profile.id,
    profile,
  }
}

const translateBetween = (text: string, fromLocale: string, toLocale: string) => {
  const fromBase = resolveProfile(fromLocale).baseLocale
  const toProf = resolveProfile(toLocale)
  const toBase = toProf.baseLocale
  if (fromBase === toBase) {
    let out = text
    for (const [k, v] of Object.entries(toProf.dialectLexicon)) {
      const re = new RegExp(`(?<![\\p{L}])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'giu')
      out = out.replace(re, v)
    }
    return { text: out, untranslated: [] as string[], via: `dialect:${toProf.id}` }
  }
  if ((fromBase === 'en' && toBase === 'bg') || (fromBase === 'bg' && toBase === 'en')) {
    const tr = translate(text, fromBase, toBase)
    let out = tr.text
    for (const [k, v] of Object.entries(toProf.dialectLexicon)) {
      const re = new RegExp(`(?<![\\p{L}])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'giu')
      out = out.replace(re, v)
    }
    return { text: out, untranslated: tr.untranslated, via: `${tr.via}+${toProf.id}` }
  }
  const bridgeEn = fromBase === 'en' ? text : fromBase === 'bg' ? translate(text, 'bg', 'en').text : text
  const table = toBase === 'bg' ? TABLES.bg : (toBase === 'de' || toBase === 'fr' || toBase === 'cu' ? EXTRA_VOCABULARY_TABLES[toBase] : undefined)
  if (!table) {
    return { text: bridgeEn, untranslated: [], via: `bridge:${fromBase}->en` }
  }
  let out = bridgeEn
  let hits = 0
  const keys = Object.keys(table).sort((a, b) => b.length - a.length)
  for (const ph of keys) {
    const escapedPhrase = ph.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const re = new RegExp(`(?<![\\p{L}])${escapedPhrase}(?![\\p{L}])`, 'giu')
    out = out.replace(re, (m) => {
      hits += 1
      const val = table[ph]!
      return m[0] === m[0]!.toUpperCase() && val ? val[0]!.toUpperCase() + val.slice(1) : val
    })
  }
  for (const [k, v] of Object.entries(toProf.dialectLexicon)) {
    const re = new RegExp(`(?<![\\p{L}])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'giu')
    out = out.replace(re, v)
  }
  return { text: out, untranslated: [] as string[], via: `vocabulary:${fromBase}->${toProf.id}:${hits}` }
}

export const translateFrameworkKey = (key: string, localeOrDialect?: string) => {
  const profile = resolveProfile(localeOrDialect)
  const cleanKey = String(key ?? '').trim()
  const direct = FRAMEWORK_UI_TRANSLATIONS[profile.baseLocale]?.[cleanKey]
  if (direct) {
    const lexOut = translateBetween(direct, profile.baseLocale, profile.id)
    return {
      key: cleanKey,
      locale: profile.baseLocale,
      dialect: profile.id,
      text: lexOut.text,
      glagolitic: transliterateToGlagolitic(lexOut.text),
      via: `framework:${profile.id}`,
    }
  }
  const translated = translateBetween(cleanKey, 'en', profile.id)
  return {
    key: cleanKey,
    locale: profile.baseLocale,
    dialect: profile.id,
    text: translated.text,
    glagolitic: transliterateToGlagolitic(translated.text),
    via: translated.via,
  }
}

const NON_TRANSLATABLE_KEYS = new Set(['id', 'uuid', 'slug', 'module', 'theorem', 'theoremKey', 'productId', 'hash', 'prevHash', 'headHash', 'merkleRoot', 'receipt', 'url', 'href'])

export const localizePayloadData = <T>(
  data: T,
  opts: {
    readonly from?: string
    readonly to?: string
    readonly dialect?: string
    readonly includeGlagolitic?: boolean
  } = {},
): {
  readonly data: T
  readonly locale: SupportedPayloadLocale
  readonly dialect: DialectSpeechProfileId
  readonly untranslated: readonly string[]
  readonly glagoliticSummary: string | null
  readonly receipt: string
} => {
  const profile = resolveProfile(opts.dialect ?? opts.to ?? 'en-US')
  const from = opts.from ?? 'en'
  const untranslatedSet = new Set<string>()

  const visit = (val: unknown, keyName?: string, depth = 0): unknown => {
    if (depth > 8 || val === null || val === undefined) return val
    if (typeof val === 'string') {
      if (keyName && NON_TRANSLATABLE_KEYS.has(keyName)) return val
      if (/^(https?:\/\/|\/|[0-9a-f]{8}-[0-9a-f]{4}-)/i.test(val)) return val
      const tr = translateBetween(val, from, profile.id)
      for (const u of tr.untranslated) untranslatedSet.add(u)
      return tr.text
    }
    if (Array.isArray(val)) return val.map((item) => visit(item, keyName, depth + 1))
    if (typeof val === 'object') {
      return Object.fromEntries(
        Object.entries(val as Record<string, unknown>).map(([k, v]) => [k, visit(v, k, depth + 1)]),
      )
    }
    return val
  }

  const localized = visit(data) as T
  const previewStr = typeof localized === 'string'
    ? localized
    : typeof (localized as { title?: unknown })?.title === 'string'
      ? String((localized as { title: string }).title)
      : canonicalText(localized)
  const glagoliticSummary = opts.includeGlagolitic !== false ? transliterateToGlagolitic(previewStr) : null
  const receipt = uuid(canonicalText({ phase: 'localize-payload-data', dialect: profile.id, from, previewStr }))
  return {
    data: localized,
    locale: profile.baseLocale,
    dialect: profile.id,
    untranslated: [...untranslatedSet],
    glagoliticSummary,
    receipt,
  }
}

const buildIpaAndPhonemes = (text: string, profile: DialectSpeechProfile) => {
  const words = String(text ?? '').trim().split(/\s+/).filter(Boolean)
  const phonemes = words.map((w) => {
    let ipa = ''
    for (const ch of w.toLowerCase()) {
      ipa += profile.ipaVowelMap[ch] ?? ch
    }
    return `${profile.ipaPrefix}${ipa}`
  })
  return {
    ipa: `/${phonemes.join(' ')}/`,
    phonemes,
    syllableCount: Math.max(1, words.reduce((sum, w) => sum + Math.max(1, (w.match(/[aeiouyаеиоуъюя]/giu) ?? []).length), 0)),
  }
}

export const bindSpeechAndAnimation = (input: {
  readonly text: string
  readonly from?: string
  readonly to?: string
  readonly dialect?: string
  readonly octant?: string
  readonly speedFactor?: number
  readonly cssStyle?: string
}) => {
  const profile = resolveProfile(input.dialect ?? input.to ?? 'en-US')
  const rawText = String(input.text ?? 'QPU')
  const tr = translateBetween(rawText, input.from ?? 'en', profile.id)
  const translatedText = tr.text
  const glagolitic = transliterateToGlagolitic(translatedText)
  const hexSample = uuid(canonicalText({ text: translatedText, dialect: profile.id })).replace(/-/g, '')
  const hexGlag = speakHex(hexSample.slice(0, 8))
  const { ipa, phonemes, syllableCount } = buildIpaAndPhonemes(translatedText, profile)
  const rateScale = typeof input.speedFactor === 'number' && Number.isFinite(input.speedFactor) && input.speedFactor > 0
    ? Math.min(2.5, Math.max(0.4, input.speedFactor))
    : 1
  const rate = Number((profile.speechRate * rateScale).toFixed(2))
  const escaped = xmlEscape(translatedText)
  const ssml = `<speak xml:lang="${xmlEscape(profile.id)}"><prosody rate="${rate}" pitch="${xmlEscape(profile.pitch)}"><emphasis level="moderate">${escaped}</emphasis></prosody></speak>`
  const durationMs = Math.max(240, Math.round((syllableCount * profile.durationPerSyllableMs) / rate))
  const octantAngleDeg = profile.octantIndex * 45
  const keyframes = [
    { offset: 0, scale: 1, rotateDeg: octantAngleDeg, opacity: 0.72, glyphCount: 0 },
    { offset: 0.33, scale: 1.04, rotateDeg: octantAngleDeg + 120, opacity: 1, glyphCount: Math.ceil(glagolitic.length / 3) },
    { offset: 0.67, scale: 0.98, rotateDeg: octantAngleDeg + 240, opacity: 0.94, glyphCount: Math.ceil((2 * glagolitic.length) / 3) },
    { offset: 1, scale: 1, rotateDeg: octantAngleDeg + 360, opacity: 1, glyphCount: glagolitic.length },
  ] as const
  const cssVars = {
    '--qpu-anim-duration': `${durationMs}ms`,
    '--qpu-anim-easing': profile.cssEasing,
    '--qpu-anim-phase-deg': `${octantAngleDeg}deg`,
    '--qpu-speech-rate': String(rate),
    '--qpu-glagolitic-glyphs': String(glagolitic.length),
  } as const
  const nowMs = clock()
  const receipt = uuid(canonicalText({ phase: 'speech-animation', dialect: profile.id, translatedText, glagolitic, ssml }))
  return {
    phase: 'qpu-speech-animation-binding' as const,
    text: rawText,
    translatedText,
    glagolitic,
    glagoliticHexNumeral: hexGlag.spoken,
    locale: profile.baseLocale,
    dialect: profile.id,
    dialectTag: profile.dialectTag,
    script: profile.script,
    untranslated: tr.untranslated,
    speech: {
      voice: profile.voice,
      lang: profile.id,
      rate,
      pitch: profile.pitch,
      cadence: profile.cadence,
      ipa,
      phonemes,
      syllableCount,
      ssml,
    },
    animation: {
      octant: input.octant ?? `N${profile.octantIndex % 4}`,
      octantAngleDeg,
      durationMs,
      easing: profile.cssEasing,
      phase: 'synchronized',
      keyframes,
      cssVars,
      ...(input.cssStyle ? { cssStyle: input.cssStyle } : {}),
    },
    quantumStamp: stamp(nowMs),
    receipt,
    sealed: seal(receipt).valid,
    theorem: 'textbook_glagolitic_round_trip' as const,
    holds: seal(receipt).valid && hexGlag.roundTrip,
  }
}

export const buildPayloadI18nConfig = () => ({
  fallbackLanguage: 'en' as const,
  translations: {
    en: { custom: FRAMEWORK_UI_TRANSLATIONS.en },
    bg: { custom: FRAMEWORK_UI_TRANSLATIONS.bg },
    cu: { custom: FRAMEWORK_UI_TRANSLATIONS.cu },
    de: { custom: FRAMEWORK_UI_TRANSLATIONS.de },
    fr: { custom: FRAMEWORK_UI_TRANSLATIONS.fr },
  },
})

export const buildPayloadLocalizationConfig = () => ({
  locales: [...SUPPORTED_PAYLOAD_LOCALES],
  defaultLocale: 'en',
  fallback: true,
})

export const GLAGOLITIC_LETTER_NAMES: Readonly<Record<string, { readonly value: number; readonly nameEn: string; readonly nameBg: string; readonly ipa: string }>> = {
  'Ⰰ': { value: 1, nameEn: 'Az', nameBg: 'Аз', ipa: 'az' },
  'Ⰱ': { value: 2, nameEn: 'Buki', nameBg: 'Буки', ipa: 'ˈbuki' },
  'Ⰲ': { value: 3, nameEn: 'Vedi', nameBg: 'Веди', ipa: 'ˈvɛdi' },
  'Ⰳ': { value: 4, nameEn: 'Glagoli', nameBg: 'Глаголи', ipa: 'ɡlaˈɡoli' },
  'Ⰴ': { value: 5, nameEn: 'Dobro', nameBg: 'Добро', ipa: 'dɔˈbrɔ' },
  'Ⰵ': { value: 6, nameEn: 'Est', nameBg: 'Ест', ipa: 'ɛst' },
  'Ⰶ': { value: 7, nameEn: 'Zhivete', nameBg: 'Живете', ipa: 'ʒiˈvɛtɛ' },
  'Ⰷ': { value: 8, nameEn: 'Dzelo', nameBg: 'Зело', ipa: 'ˈdzɛlɔ' },
  'Ⰸ': { value: 9, nameEn: 'Zemlya', nameBg: 'Земля', ipa: 'ˈzɛmlja' },
  'Ⰺ': { value: 10, nameEn: 'Izhe', nameBg: 'Иже', ipa: 'ˈiʒɛ' },
  '·': { value: 0, nameEn: 'Pause', nameBg: 'Тишина', ipa: '‖' },
} as const

export type GlagoliticHandleNibble = {
  readonly at: number
  readonly digit: string
  readonly value: number
  readonly glagolitic: string
  readonly glyphs: readonly string[]
  readonly spokenEn: string
  readonly spokenBg: string
  readonly ipa: string
}

export type GlagoliticHandleSpeech = {
  readonly phase: 'handle-glagolitic-speech'
  readonly holds: boolean
  readonly reason: 'ok' | 'invalid-handle' | 'degenerate-handle'
  readonly handle: string | null
  readonly uuid: string | null
  readonly glagolitic: string | null
  readonly compactGlagolitic: string | null
  readonly readBack: string | null
  readonly roundTrip: boolean
  readonly silentCount: number
  readonly nibbles: readonly GlagoliticHandleNibble[]
  readonly spokenEn: string | null
  readonly spokenBg: string | null
  readonly spokenText: string | null
  readonly ipa: string | null
  readonly locale: SupportedPayloadLocale | null
  readonly dialect: DialectSpeechProfileId | null
  readonly speech: (ReturnType<typeof bindSpeechAndAnimation>['speech'] & { readonly utterance: { readonly text: string; readonly lang: string; readonly rate: number; readonly pitch: string; readonly voice: string } }) | null
  readonly animation: ReturnType<typeof bindSpeechAndAnimation>['animation'] | null
  readonly receipt: string | null
  readonly sealed: boolean
  readonly theorem: 'textbook_glagolitic_round_trip'
}

export const speakHandleGlagolitic = (
  handleOrUuid: string,
  opts: { readonly dialect?: string; readonly locale?: string; readonly octant?: string; readonly speedFactor?: number } = {},
): GlagoliticHandleSpeech => {
  const raw = String(handleOrUuid ?? '').trim().replace(/^(?:#|qpu-)+/i, '')
  const sealedInput = seal(raw).valid
  const handle = sealedInput ? handleOf(raw.toLowerCase()) : /^[0-9a-f]{8}$/i.test(raw) ? raw.toLowerCase() : null
  if (!handle) {
    return {
      phase: 'handle-glagolitic-speech', holds: Boolean(0), reason: 'invalid-handle',
      handle: null, uuid: null, glagolitic: null, compactGlagolitic: null, readBack: null,
      roundTrip: Boolean(0), silentCount: 0, nibbles: [], spokenEn: null, spokenBg: null,
      spokenText: null, ipa: null, locale: null, dialect: null, speech: null, animation: null,
      receipt: null, sealed: Boolean(0), theorem: 'textbook_glagolitic_round_trip',
    }
  }
  if (handle === '00000000' || handle === 'ffffffff') {
    return {
      phase: 'handle-glagolitic-speech', holds: Boolean(0), reason: 'degenerate-handle',
      handle, uuid: sealedInput ? raw.toLowerCase() : null, glagolitic: null, compactGlagolitic: null,
      readBack: null, roundTrip: Boolean(0), silentCount: 0, nibbles: [], spokenEn: null,
      spokenBg: null, spokenText: null, ipa: null, locale: null, dialect: null, speech: null,
      animation: null, receipt: null, sealed: Boolean(0), theorem: 'textbook_glagolitic_round_trip',
    }
  }
  const hexGlag = speakHex(handle)
  const nibbles: GlagoliticHandleNibble[] = hexGlag.letters.map((l) => {
    const glyphs = l.spoken ? [...l.spoken] : ['·']
    const entries = glyphs.map((g) => GLAGOLITIC_LETTER_NAMES[g] ?? GLAGOLITIC_LETTER_NAMES['·']!)
    return {
      at: l.at,
      digit: l.digit,
      value: l.value,
      glagolitic: l.spoken || '·',
      glyphs,
      spokenEn: entries.map((e) => e.nameEn).join(' '),
      spokenBg: entries.map((e) => e.nameBg).join(' '),
      ipa: entries.map((e) => e.ipa).join(' '),
    }
  })
  const spokenEn = nibbles.map((n) => n.spokenEn).join(', ')
  const spokenBg = nibbles.map((n) => n.spokenBg).join(', ')
  const ipa = '/' + nibbles.map((n) => n.ipa).join(' | ') + '/'
  const profile = resolveProfile(opts.dialect ?? opts.locale ?? 'cu-Glag')
  const isSlavic = profile.baseLocale === 'bg' || profile.baseLocale === 'cu'
  const spokenText = isSlavic ? spokenBg : spokenEn
  const speechLang = isSlavic ? 'bg-BG' : profile.id
  const anim = bindSpeechAndAnimation({ text: spokenText, from: isSlavic ? 'bg' : 'en', dialect: profile.id, octant: opts.octant, speedFactor: opts.speedFactor })
  return {
    phase: 'handle-glagolitic-speech',
    holds: Boolean(hexGlag.roundTrip && anim.holds),
    reason: 'ok',
    handle,
    uuid: sealedInput ? raw.toLowerCase() : null,
    glagolitic: hexGlag.spoken,
    compactGlagolitic: hexGlag.letters.map((l) => l.spoken || '·').join(''),
    readBack: hexGlag.read,
    roundTrip: Boolean(hexGlag.roundTrip),
    silentCount: hexGlag.silent,
    nibbles,
    spokenEn,
    spokenBg,
    spokenText,
    ipa,
    locale: profile.baseLocale,
    dialect: profile.id,
    speech: {
      ...anim.speech,
      lang: speechLang,
      utterance: {
        text: spokenText,
        lang: speechLang,
        rate: anim.speech.rate,
        pitch: anim.speech.pitch,
        voice: anim.speech.voice,
      },
    },
    animation: anim.animation,
    receipt: anim.receipt,
    sealed: Boolean(anim.sealed),
    theorem: 'textbook_glagolitic_round_trip',
  }
}
