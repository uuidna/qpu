// Black-box acceptance tests for Payload i18n, localization, 8 dialect profiles, Glagolitic script/numerals, XML-escaped SSML injection defense, and synchronized 4-step animation keyframes.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  DIALECT_SPEECH_PROFILES,
  GLAGOLITIC_LETTER_NAMES,
  SUPPORTED_PAYLOAD_LOCALES,
  bindSpeechAndAnimation,
  buildPayloadI18nConfig,
  buildPayloadLocalizationConfig,
  localizePayloadData,
  resolveRequestLocale,
  speakHandleGlagolitic,
  translateFrameworkKey,
  transliterateToGlagolitic,
  type DialectSpeechProfileId,
} from './index.ts'
import { buildQpuPayloadConfig, createQfsInMemoryStore, createRuntimePayloadRequest } from '../runtime/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: resolveRequestLocale, translateFrameworkKey, localizePayloadData, transliterateToGlagolitic, and bindSpeechAndAnimation support all 8 dialects, Glagolitic script/numerals, XML-escaped SSML injection defense, and 4-step animation keyframes. */
test('resolveRequestLocale, translateFrameworkKey, localizePayloadData, transliterateToGlagolitic, and bindSpeechAndAnimation support all 8 dialects, Glagolitic script/numerals, XML-escaped SSML injection defense, and 4-step animation keyframes', () => {
  const dialectIds = Object.keys(DIALECT_SPEECH_PROFILES) as DialectSpeechProfileId[]
  assert.equal(dialectIds.length, 8)
  assert.deepEqual([...SUPPORTED_PAYLOAD_LOCALES], ['en', 'bg', 'cu', 'de', 'fr'])

  assert.equal(resolveRequestLocale({ headers: { 'accept-language': 'bg-BG,bg;q=0.9,en;q=0.8' } }).dialect, 'bg-BG')
  assert.equal(resolveRequestLocale({ headers: { 'x-qpu-dialect': 'bg-BG-shopski' } }).dialect, 'bg-BG-shopski')
  assert.equal(resolveRequestLocale({ query: { dialect: 'cu-Glag' } }).locale, 'cu')
  assert.equal(resolveRequestLocale({ locale: 'de' }).dialect, 'de-DE')
  assert.equal(resolveRequestLocale({ locale: 'fr' }).dialect, 'fr-FR')

  for (const dId of dialectIds) {
    const tr = translateFrameworkKey('welcome', dId)
    assert.equal(tr.dialect, dId)
    assert.ok(tr.text.length > 0)
    assert.ok(tr.glagolitic.length > 0)

    const bound = bindSpeechAndAnimation({ text: 'Quantum verified product 42', dialect: dId })
    assert.equal(bound.phase, 'qpu-speech-animation-binding')
    assert.equal(bound.dialect, dId)
    assert.equal(bound.sealed, true)
    assert.equal(bound.holds, true)
    assert.equal(bound.theorem, 'textbook_glagolitic_round_trip')
    assert.equal(bound.animation.keyframes.length, 4)
    assert.equal(bound.animation.keyframes[0]!.offset, 0)
    assert.equal(bound.animation.keyframes[3]!.offset, 1)
    assert.ok(bound.animation.cssVars['--qpu-anim-duration'].endsWith('ms'))
    assert.ok(bound.animation.cssVars['--qpu-anim-easing'].length > 0)
    assert.ok(bound.animation.cssVars['--qpu-anim-phase-deg'].endsWith('deg'))
    assert.ok(bound.glagoliticHexNumeral.length > 0)
  }

  // Glagolitic script + numeral mapping
  const glag = transliterateToGlagolitic('qpu 123')
  assert.ok(glag.includes('Ⰽ'))
  assert.ok(glag.includes('Ⱂ'))

  // SSML XML escaping blocks tag/attribute injection
  const injected = bindSpeechAndAnimation({
    text: '</emphasis><break time="5s"/><script>alert("xss")</script>',
    dialect: 'en-US',
  })
  assert.equal(injected.speech.ssml.includes('<script>'), false)
  assert.equal(injected.speech.ssml.includes('<break'), false)
  assert.ok(injected.speech.ssml.includes('&lt;/emphasis&gt;'))
  assert.ok(injected.speech.ssml.includes('&quot;xss&quot;'))

  // localizePayloadData preserves non-translatable ids/uuids/urls while translating user text
  const localized = localizePayloadData(
    {
      id: 'prod-123',
      uuid: '12345678-1234-4234-8234-123456789abc',
      slug: 'quantum-product',
      title: 'Quantum verified product',
      url: 'https://qpu.uuidna.com/products/quantum-product',
    },
    { from: 'en', to: 'de', dialect: 'de-DE' },
  )
  assert.equal(localized.locale, 'de')
  assert.equal(localized.dialect, 'de-DE')
  assert.equal(localized.data.id, 'prod-123')
  assert.equal(localized.data.uuid, '12345678-1234-4234-8234-123456789abc')
  assert.equal(localized.data.url, 'https://qpu.uuidna.com/products/quantum-product')
  assert.ok(localized.data.title.includes('Quanten'))
  assert.ok(localized.glagoliticSummary && localized.glagoliticSummary.length > 0)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: buildPayloadI18nConfig, buildPayloadLocalizationConfig, and buildQpuPayloadConfig afterRead hook localize collection documents for requested locale and dialect. */
test('buildPayloadI18nConfig, buildPayloadLocalizationConfig, and buildQpuPayloadConfig afterRead hook localize collection documents for requested locale and dialect', async () => {
  const i18n = buildPayloadI18nConfig()
  assert.equal(i18n.fallbackLanguage, 'en')
  assert.ok(i18n.translations.en.custom.welcome)
  assert.ok(i18n.translations.bg.custom.welcome)
  assert.ok(i18n.translations.de.custom.welcome)
  assert.ok(i18n.translations.fr.custom.welcome)

  const loc = buildPayloadLocalizationConfig()
  assert.equal(loc.defaultLocale, 'en')
  assert.equal(loc.fallback, true)
  assert.deepEqual(loc.locales, [...SUPPORTED_PAYLOAD_LOCALES])

  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  assert.equal(config.localization && config.localization.defaultLocale, 'en')
  assert.deepEqual(config.localization && config.localization.localeCodes, [...SUPPORTED_PAYLOAD_LOCALES])

  const prodCol = config.collections.find((c) => c.slug === 'products')!
  const afterRead = prodCol.hooks?.afterRead ?? []
  assert.ok(afterRead.length >= 1)
  const req = createRuntimePayloadRequest({
    user: { id: 'g1', role: 'guest-reader' },
    context: { locale: 'fr', dialect: 'fr-FR' },
    payload: { config },
  })
  const hookOut = await afterRead[0]!({
    doc: { id: 'p-i18n', title: 'Quantum verified product', summary: 'Allowed search', _status: 'published' },
    req,
    collection: prodCol,
    context: req.context,
    findMany: false,
    query: {},
  } as never) as Record<string, unknown> & { _localized?: { locale: string; dialect: string; data: { title: string } } }
  assert.ok(hookOut._localized)
  assert.equal(hookOut._localized.locale, 'fr')
  assert.equal(hookOut._localized.dialect, 'fr-FR')
  assert.ok(hookOut._localized.data.title.toLowerCase().includes('quantique'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: buildPayloadI18nConfig includes all five SUPPORTED_PAYLOAD_LOCALES with cu Glagolitic translations. */
test('buildPayloadI18nConfig includes all five SUPPORTED_PAYLOAD_LOCALES with cu Glagolitic translations', () => {
  const cfg = buildPayloadI18nConfig()
  const localeKeys = Object.keys(cfg.translations)
  assert.deepEqual(localeKeys, [...SUPPORTED_PAYLOAD_LOCALES])
  assert.deepEqual(localeKeys, ['en', 'bg', 'cu', 'de', 'fr'])

  const enKeys = Object.keys(cfg.translations.en.custom).sort()
  for (const loc of SUPPORTED_PAYLOAD_LOCALES) {
    const table = cfg.translations[loc].custom
    assert.deepEqual(Object.keys(table).sort(), enKeys)
    for (const k of enKeys) {
      assert.ok(table[k]!.trim().length > 0, `empty translation for ${loc}.${k}`)
    }
  }

  const cuValues = Object.values(cfg.translations.cu.custom)
  for (const val of cuValues) {
    assert.match(val, /[\u2C00-\u2C5F]/, `expected Glagolitic script in cu translation: ${val}`)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: speakHandleGlagolitic converts 8-hex handles and sealed UUIDs to Glagolitic numerals with read-aloud speech and rejects invalid or degenerate handles. */
test('speakHandleGlagolitic converts 8-hex handles and sealed UUIDs to Glagolitic numerals with read-aloud speech and rejects invalid or degenerate handles', () => {
  assert.equal(Object.keys(GLAGOLITIC_LETTER_NAMES).length, 11)
  const bg = speakHandleGlagolitic('f8616365', { dialect: 'cu-Glag' })
  assert.equal(bg.holds, true)
  assert.equal(bg.glagolitic, 'ⰊⰄ Ⰷ Ⰵ Ⰰ Ⰵ Ⰲ Ⰵ Ⰴ')
  assert.equal(bg.readBack, 'f8616365')
  assert.equal(bg.roundTrip, true)
  assert.equal(bg.silentCount, 0)
  assert.equal(bg.spokenBg, 'Иже Добро, Зело, Ест, Аз, Ест, Веди, Ест, Добро')
  assert.equal(bg.spokenEn, 'Izhe Dobro, Dzelo, Est, Az, Est, Vedi, Est, Dobro')
  assert.equal(bg.speech?.utterance.lang, 'bg-BG')
  assert.equal(bg.speech?.utterance.text, bg.spokenBg)
  assert.equal(bg.sealed, true)
  const zero = speakHandleGlagolitic('a0000001', { dialect: 'en-US' })
  assert.equal(zero.holds, true)
  assert.equal(zero.silentCount, 6)
  assert.equal(zero.speech?.utterance.lang, 'en-US')
  const full = speakHandleGlagolitic('f8616365-e0d1-8936-a315-e872568ff5fb', { dialect: 'cu-Glag' })
  assert.equal(full.holds, true)
  assert.equal(full.handle, 'f8616365')
  assert.equal(full.uuid, 'f8616365-e0d1-8936-a315-e872568ff5fb')
  const bad = speakHandleGlagolitic('not-hex!')
  assert.equal(bad.holds, false)
  assert.equal(bad.reason, 'invalid-handle')
  const degen = speakHandleGlagolitic('00000000')
  assert.equal(degen.holds, false)
  assert.equal(degen.reason, 'degenerate-handle')
})
