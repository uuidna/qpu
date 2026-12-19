// shadcn's design system as qpu holds it: the contract shadcn states, the composition checked against /init, every configuration of the
// space reached by exactly one rank, and every base and style's registry held whole.
import test from 'node:test'
import assert from 'node:assert/strict'
import { SHADCN_DESIGN } from '../../3/3/f/b/b/6/0/1/index.ts'
import {
  SHADCN_ALL_STYLES,
  SHADCN_FIELDS,
  STRICT_DESIGN_TEMPLATES,
  UI_SDK_BASES,
  UI_SDK_FRAMEWORKS,
  UI_SDK_LOCALES,
  auditZeroManualOverrides,
  composeSystem,
  configAddress,
  configOfRank,
  configRank,
  designOf,
  isSafeCssToken,
  parseCreateUrl,
  renderDesignTemplate,
  resolveDesignTemplate,
  resolveHostShadcnCreate,
  rulesForBase,
  sampleConfigs,
  simulateCreateAgent,
  spaceSize,
  statedValues,
  tokensCss,
  uiSdkConfigOf,
  uiSdkConfigOfRank,
  uiSdkConfigRank,
  uiSdkRosetta,
  uiSdkSpaceSize,
} from './index.ts'
import { shadcnRegistryHandle } from '../../2/f/b/0/0/f/c/e/index.ts'
import { uuid } from '../../2/7/1/a/7/6/4/9/index.ts'

const d = SHADCN_DESIGN
const TOKENS = ['background', 'foreground', 'card', 'card-foreground', 'popover', 'popover-foreground', 'primary', 'primary-foreground', 'secondary', 'secondary-foreground', 'muted', 'muted-foreground', 'accent', 'accent-foreground', 'destructive', 'border', 'input', 'ring', 'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'sidebar', 'sidebar-foreground', 'sidebar-primary', 'sidebar-primary-foreground', 'sidebar-accent', 'sidebar-accent-foreground', 'sidebar-border', 'sidebar-ring']

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the contract is what shadcn states: every field has its values, a refusal names its field and values, and every base colour accepts themes among them. */
test('the contract is what shadcn states: every field has its values, a refusal names its field and values, and every base colour accepts themes among them', () => {
  for (const f of SHADCN_FIELDS) assert.ok(d.values[f].length > 0 && new Set(d.values[f]).size === d.values[f].length, f)
  assert.deepEqual(d.values.chartColor, d.values.theme)
  for (const b of d.values.baseColor) assert.ok(d.themesFor[b]!.length > 0 && d.themesFor[b]!.every((t) => d.values.theme.includes(t)), b)
  assert.deepEqual(statedValues("Invalid enum value. Expected 'subtle' | 'bold', received 'zz-menuAccent'"), { field: 'menuAccent', values: ['subtle', 'bold'] })
  assert.deepEqual(statedValues("Expected 'a' | 'b', received null"), { field: null, values: ['a', 'b'] })
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the composition answered as shadcn's /init did on a sample that gives every field every one of its values. */
test("the composition answered as shadcn's /init did on a sample that gives every field every one of its values", () => {
  const sample = sampleConfigs(d)
  assert.ok(d.verified.length === sample.length && d.verified.every((v) => v.holds))
  assert.deepEqual(d.verified.map((v) => v.address), sample.map(configAddress))
  for (const f of SHADCN_FIELDS) assert.deepEqual(new Set(sample.map((c) => String(c[f]))), new Set(d.values[f]), f)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every rank of the space names one configuration and back, each composing the whole token set in light and dark. */
test('every rank of the space names one configuration and back, each composing the whole token set in light and dark', () => {
  const size = spaceSize(d)
  assert.ok(size > 1n)
  for (const rank of [0n, size - 1n, ...Array.from({ length: 256 }, (_, k) => BigInt(`0x${uuid(`rank ${k}`).replace(/-/g, '')}`) % size)]) {
    const c = configOfRank(d, rank)
    assert.equal(configRank(d, c), rank)
    assert.ok(d.themesFor[c.baseColor]!.includes(c.theme) && d.themesFor[c.baseColor]!.includes(c.chartColor))
    const { cssVars } = composeSystem(d, c)
    for (const m of ['light', 'dark'] as const) for (const t of TOKENS) assert.ok(typeof cssVars[m][t] === 'string', `${m}.${t}`)
  }
  assert.deepEqual(Object.fromEntries(SHADCN_FIELDS.filter((f) => f !== 'rtl').map((f) => [f, configOfRank(d, 0n)[f]])), Object.fromEntries(SHADCN_FIELDS.filter((f) => f !== 'rtl').map((f) => [f, f === 'chartColor' || f === 'theme' ? d.themesFor[d.values.baseColor[0]!]![0]! : d.values[f][0]!])))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a live result's address picks its configuration, and its tokens are written as shadcn writes them, light on the block and dark under .dark. */
test("a live result's address picks its configuration, and its tokens are written as shadcn writes them", () => {
  const address = uuid('a live result')
  const x = designOf(d, address)
  assert.equal(x.style, `${x.config.base}-${x.config.style}`)
  assert.equal(configRank(d, x.config).toString(), x.rank)
  assert.ok(x.create.startsWith('https://ui.shadcn.com/create?') && x.init.startsWith('https://ui.shadcn.com/init?'))
  const css = tokensCss(x.cssVars, '[data-case]')
  for (const t of TOKENS) assert.ok(css.includes(`--${t}:`), t)
  assert.ok(css.includes('.dark [data-case]'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every base and style's registry is held whole: the styles of a base hold the same items, every base its own, every component with its source. */
test("every base and style's registry is held whole: the styles of a base hold the same items, every base its own, every component with its source", async () => {
  const names = new Map<string, string[][]>()
  for (const base of d.values.base) for (const style of d.values.style) {
    const at = `${base}-${style}`, h = shadcnRegistryHandle(at)
    const t = await import(`../../${[...h].join('/')}/index.ts`) as { SHADCN_STYLE: string; SHADCN_REGISTRY: { name: string; type: string; files: { content: string }[] }[] }
    assert.equal(t.SHADCN_STYLE, at)
    for (const item of t.SHADCN_REGISTRY.filter((i) => i.type === 'registry:ui' && i.files.length)) assert.ok(item.files.every((f) => f.content.length > 0), `${at}/${item.name}`)
    names.set(base, [...(names.get(base) ?? []), t.SHADCN_REGISTRY.map((i) => `${i.type}:${i.name}`).sort()])
  }
  assert.deepEqual([...names.keys()], d.values.base)
  for (const [base, lists] of names) { assert.equal(lists.length, d.values.style.length, base); for (const n of lists) assert.deepEqual(n, lists[0], base) }
  // the hooks, the lib and the fonts every base shares; its components are its own
  const shared = (kind: string) => [...names.values()].map((lists) => lists[0]!.filter((n) => n.startsWith(kind)))
  for (const kind of ['registry:hook:', 'registry:lib:', 'registry:font:']) for (const n of shared(kind)) assert.deepEqual(n, shared(kind)[0], kind)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: uiSdkSpaceSize, uiSdkConfigOfRank, and uiSdkConfigRank form a lazy O(1) bijection across all bases, styles, frameworks, templates, and locales. */
test('uiSdkSpaceSize, uiSdkConfigOfRank, and uiSdkConfigRank form a lazy O(1) bijection across all bases, styles, frameworks, templates, and locales', () => {
  assert.deepEqual(UI_SDK_BASES, ['base', 'aria', 'radix', 'ui-sdk'])
  assert.deepEqual(SHADCN_ALL_STYLES, ['vega', 'nova', 'maia', 'lyra', 'mira', 'luma', 'rhea', 'sera'])
  assert.deepEqual(UI_SDK_FRAMEWORKS, ['react', 'vue', 'svelte', 'solid', 'web'])
  assert.deepEqual(STRICT_DESIGN_TEMPLATES, ['dashboard', 'chat', 'form', 'admin', 'commerce', 'torus'])
  assert.deepEqual(UI_SDK_LOCALES, ['en', 'bg', 'cu', 'de', 'fr'])

  const size = uiSdkSpaceSize(d)
  assert.ok(size > spaceSize(d))
  const ros = uiSdkRosetta(d)
  assert.equal(ros.from(ros.to(0n)), 0n)
  assert.equal(ros.from(ros.to(ros.scale - 1n)), ros.scale - 1n)

  const ranks = [
    0n,
    1n,
    size / 2n,
    size - 1n,
    ...Array.from({ length: 64 }, (_, k) => BigInt(`0x${uuid(`ui-sdk-rank-${k}`).replace(/-/g, '')}`) % size),
  ]
  for (const rank of ranks) {
    const cfg = uiSdkConfigOfRank(d, rank)
    assert.equal(uiSdkConfigRank(d, cfg), rank)
    assert.ok(UI_SDK_BASES.includes(cfg.base))
    assert.ok(SHADCN_ALL_STYLES.includes(cfg.style))
    assert.ok(UI_SDK_FRAMEWORKS.includes(cfg.framework))
    assert.ok(STRICT_DESIGN_TEMPLATES.includes(cfg.template))
    assert.ok(UI_SDK_LOCALES.includes(cfg.locale))
    assert.ok(d.themesFor[cfg.baseColor]!.includes(cfg.theme) && d.themesFor[cfg.baseColor]!.includes(cfg.chartColor))
  }

  const baseCfg = uiSdkConfigOf(d, uuid('ui-sdk-cover'))
  for (const base of UI_SDK_BASES) {
    const c = { ...baseCfg, base }
    assert.deepEqual(uiSdkConfigOfRank(d, uiSdkConfigRank(d, c)), c)
  }
  for (const style of SHADCN_ALL_STYLES) {
    const c = { ...baseCfg, style }
    assert.deepEqual(uiSdkConfigOfRank(d, uiSdkConfigRank(d, c)), c)
  }
  for (const framework of UI_SDK_FRAMEWORKS) {
    const c = { ...baseCfg, framework }
    assert.deepEqual(uiSdkConfigOfRank(d, uiSdkConfigRank(d, c)), c)
  }
  for (const template of STRICT_DESIGN_TEMPLATES) {
    const c = { ...baseCfg, template }
    assert.deepEqual(uiSdkConfigOfRank(d, uiSdkConfigRank(d, c)), c)
  }
  for (const locale of UI_SDK_LOCALES) {
    const c = { ...baseCfg, locale }
    assert.deepEqual(uiSdkConfigOfRank(d, uiSdkConfigRank(d, c)), c)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: base ui-sdk enforces toast mode, zero providers, render trigger prop, and @layer ui-sdk stylesheet tokens. */
test('base ui-sdk enforces toast mode, zero providers, render trigger prop, and @layer ui-sdk stylesheet tokens', () => {
  const uiSdkRules = rulesForBase('ui-sdk')
  assert.deepEqual(uiSdkRules, {
    base: 'ui-sdk',
    toastMode: 'toast',
    providers: [],
    triggerProp: 'render',
    layerFirst: '@layer ui-sdk;',
    noPortal: true,
    sideAxis: ['top', 'bottom', 'left', 'right', 'start', 'end'],
    dataSelectedSelector: 'data-[selected]:',
  })
  assert.equal(rulesForBase('radix').triggerProp, 'asChild')
  assert.equal(rulesForBase('radix').toastMode, 'sonner')
  assert.deepEqual(rulesForBase('radix').providers, ['TooltipProvider', 'DirectionProvider'])

  const resolved = resolveDesignTemplate(d, {
    base: 'ui-sdk',
    style: 'luma',
    framework: 'react',
    template: 'dashboard',
    locale: 'en',
  })
  assert.equal(resolved.holds, true)
  assert.equal(resolved.refused, false)
  assert.equal(resolved.rules.toastMode, 'toast')
  assert.deepEqual(resolved.rules.providers, [])
  assert.equal(resolved.rules.triggerProp, 'render')
  assert.equal(resolved.rules.layerFirst, '@layer ui-sdk;')
  assert.equal(resolved.rosetta.covers, true)
  assert.ok(resolved.stylesheet.startsWith('@layer ui-sdk;'))
  assert.ok(resolved.stylesheet.includes('[data-color-scheme="dark"] { color-scheme: dark; }'))
  assert.ok(resolved.dependencies.includes('@ui-sdk/core'))
  assert.ok(resolved.dependencies.includes('@ui-sdk/react'))
  assert.equal(resolved.dependencies.some((dep) => dep.startsWith('@radix-ui/')), false)
  assert.equal(resolved.uiSdkTokens['--ui-spacing'], '0.25rem')
  assert.equal(auditZeroManualOverrides(resolved.stylesheet, { mode: 'css', base: 'ui-sdk' }).clean, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: resolveHostShadcnCreate and resolveDesignTemplate fail closed on overrides, hostVars, malformed URLs, invalid enums, and CSS injection payloads. */
test('resolveHostShadcnCreate and resolveDesignTemplate fail closed on overrides, hostVars, malformed URLs, invalid enums, and CSS injection payloads', () => {
  const hostWithOverrides = resolveHostShadcnCreate(d, { site: 'antigravity', overrides: { style: 'nova' } })
  assert.deepEqual({ holds: hostWithOverrides.holds, refused: hostWithOverrides.refused }, { holds: false, refused: true })
  assert.deepEqual(hostWithOverrides.mappedHostVars, {})
  assert.equal(hostWithOverrides.stylesheet, '')

  const hostWithVars = resolveHostShadcnCreate(d, { site: 'antigravity', hostVars: { '--color-background-primary': '#0b0f19' } })
  assert.deepEqual({ holds: hostWithVars.holds, refused: hostWithVars.refused }, { holds: false, refused: true })
  assert.deepEqual(hostWithVars.mappedHostVars, {})

  const tplWithOverrides = resolveDesignTemplate(d, { base: 'ui-sdk', overrides: { radius: 'large' } })
  assert.deepEqual({ holds: tplWithOverrides.holds, refused: tplWithOverrides.refused }, { holds: false, refused: true })

  const tplWithVars = resolveDesignTemplate(d, { base: 'ui-sdk', hostVars: { '--background': '#000000' } })
  assert.deepEqual({ holds: tplWithVars.holds, refused: tplWithVars.refused }, { holds: false, refused: true })

  for (const badUrl of ['http://[::1', 'ftp://ui.shadcn.com/create?base=ui-sdk', 'javascript:alert(1)', 'https://ui.shadcn.com/create?base=invalid-base']) {
    const rHost = resolveHostShadcnCreate(d, { create: badUrl })
    assert.deepEqual({ holds: rHost.holds, refused: rHost.refused }, { holds: false, refused: true }, badUrl)
    const rTpl = resolveDesignTemplate(d, { create: badUrl })
    assert.deepEqual({ holds: rTpl.holds, refused: rTpl.refused }, { holds: false, refused: true }, badUrl)
    assert.deepEqual(parseCreateUrl(badUrl, d), {}, badUrl)
  }

  for (const badOpts of [
    { base: 'bogus' },
    { style: 'bogus' },
    { framework: 'angular' },
    { template: 'kanban' },
    { locale: 'xx' },
    { baseColor: 'neutral', theme: 'bogus' },
  ]) {
    const r = resolveDesignTemplate(d, badOpts)
    assert.deepEqual({ holds: r.holds, refused: r.refused }, { holds: false, refused: true }, JSON.stringify(badOpts))
  }

  for (const payload of ['url(javascript:alert(1))', 'a;b', 'a{b}', 'x}y', '<script>alert(1)</script>']) {
    assert.equal(isSafeCssToken(payload), false, payload)
    const rSel = resolveDesignTemplate(d, { selector: payload })
    assert.deepEqual({ holds: rSel.holds, refused: rSel.refused }, { holds: false, refused: true }, payload)
    const rTheme = resolveDesignTemplate(d, { theme: payload })
    assert.deepEqual({ holds: rTheme.holds, refused: rTheme.refused }, { holds: false, refused: true }, payload)
    const rHost = resolveHostShadcnCreate(d, { hostUrl: `https://evil.test/${payload}` })
    assert.deepEqual({ holds: rHost.holds, refused: rHost.refused }, { holds: false, refused: true }, payload)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: renderDesignTemplate passes auditZeroManualOverrides and simulateCreateAgent across all 5 frameworks and 6 strict templates. */
test('renderDesignTemplate passes auditZeroManualOverrides and simulateCreateAgent across all 5 frameworks and 6 strict templates', async () => {
  const seed = uiSdkConfigOfRank(d, 0n)
  for (const framework of UI_SDK_FRAMEWORKS) {
    for (const template of STRICT_DESIGN_TEMPLATES) {
      const cfg = { ...seed, base: 'ui-sdk' as const, style: 'sera' as const, framework, template, locale: 'en' as const }
      const markup = renderDesignTemplate(cfg)
      const mode = framework === 'web' ? 'html' : 'tsx'
      const audit = auditZeroManualOverrides(markup, { mode, base: 'ui-sdk' })
      assert.equal(audit.clean, true, `${framework}/${template}: ${audit.violations.join(',')}`)
      assert.deepEqual(audit.violations, [])

      const sim = await simulateCreateAgent(markup)
      assert.equal(sim.unnamedCount, 0, `${framework}/${template} unnamed controls`)
      assert.equal(sim.confirmGated, true, `${framework}/${template} confirm gating`)
      assert.equal(sim.secretRedacted, true, `${framework}/${template} secret redaction`)
      assert.equal(sim.holds, true, `${framework}/${template} simulate holds`)
      assert.equal(sim.snapshot.some((c) => c.label.includes('Sealed') || c.label.includes('recovery-sealed')), false)

      const confirmCtrl = sim.snapshot.find((c) => c.confirm !== null)!
      const denied = await simulateCreateAgent(markup, {
        allow: () => false,
        steps: [{ ref: confirmCtrl.ref, action: 'press' }],
      })
      assert.equal(denied.ok, false)
      const allowed = await simulateCreateAgent(markup, {
        allow: () => true,
        steps: [{ ref: confirmCtrl.ref, action: 'press' }],
      })
      assert.equal(allowed.ok, true)
    }
  }

  const hiddenControlMarkup = `<div data-slot="card"><div data-slot="card-header"><h2 data-slot="card-title">H</h2></div><div data-slot="card-content"><div data-agent-hidden aria-hidden="true"><button type="button" data-slot="button">SecretAction</button></div><button type="button" data-slot="button">VisibleAction</button></div></div>`
  const hiddenSim = await simulateCreateAgent(hiddenControlMarkup)
  assert.deepEqual(hiddenSim.snapshot.map((s) => s.label), ['VisibleAction'])

  assert.equal(auditZeroManualOverrides('<div style="color:red"></div>').checks.inlineCssProperties, false)
  assert.equal(auditZeroManualOverrides('<script>el.style.color = "red"</script>').checks.jsStyleMutations, false)
  assert.equal(auditZeroManualOverrides('<div class="bg-blue-500 space-y-2 dark:text-white z-50 w-4 h-4"></div>').clean, false)
  assert.equal(auditZeroManualOverrides('<TooltipProvider><button>Bare</button></TooltipProvider>', { mode: 'tsx', base: 'ui-sdk' }).checks.uiSdkComposition, false)
  assert.equal(auditZeroManualOverrides('<div data-slot="card"><div data-slot="card-content"><h2 data-slot="card-title">Bad</h2></div></div>').checks.structuralSlots, false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: simulateCreateAgent handles void input tags, nested JSX render expressions, unparsed secret/confirm fail-closed checks, and invalid rtl rejection. */
test('simulateCreateAgent handles void input tags, nested JSX render expressions, unparsed secret/confirm fail-closed checks, and invalid rtl rejection', async () => {
  const voidHtml =
    '<div data-slot="field">' +
    '<input data-slot="input" id="void-in" data-agent-secret aria-label="Void secret">' +
    '<button type="button" data-slot="button">Submit</button>' +
    '</div>'
  const voidSim = await simulateCreateAgent(voidHtml)
  assert.equal(voidSim.holds, true)
  assert.equal(voidSim.secretRedacted, true)
  assert.equal(voidSim.unnamedCount, 0)
  assert.deepEqual(voidSim.snapshot.map((c) => [c.id, c.label, c.secret]), [
    ['void-in', 'Void secret', true],
    [null, 'Submit', false],
  ])

  const jsxNested =
    '<Dialog><DialogTrigger render={<Button variant="outline" />}>Open dialog</DialogTrigger>' +
    '<Button type="button">Save</Button></Dialog>'
  const jsxSim = await simulateCreateAgent(jsxNested)
  assert.equal(jsxSim.holds, true)
  assert.equal(jsxSim.unnamedCount, 0)
  assert.deepEqual(jsxSim.snapshot.map((c) => c.label), ['Open dialog', 'Save'])
  assert.equal(jsxSim.snapshot.some((c) => c.label.includes('variant=') || c.label.includes('">')), false)

  const unparsedSecret = await simulateCreateAgent('<div data-agent-secret>raw</div><button type="button" data-slot="button">Ok</button>')
  assert.equal(unparsedSecret.secretRedacted, false)
  assert.equal(unparsedSecret.holds, false)

  const unparsedConfirm = await simulateCreateAgent('<span data-agent-confirm="Approve">x</span><button type="button" data-slot="button">Ok</button>')
  assert.equal(unparsedConfirm.confirmGated, false)
  assert.equal(unparsedConfirm.holds, false)

  const badRtl = resolveDesignTemplate(d, { rtl: 'bad-rtl-value' as unknown as boolean })
  assert.equal(badRtl.refused, true)
  assert.equal(badRtl.holds, false)
  assert.deepEqual(badRtl.violations, ['invalid-rtl'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: natural host-behavior brand identity derives from request host and signals without hardcoded templates. */
test('natural host-behavior brand identity derives from request host and signals without hardcoded templates', async () => {
  const { HOST_SHADCN_SITES, deriveNaturalHostBrand, observeHostBehavior } = await import('./index.ts')
  for (const s of HOST_SHADCN_SITES) {
    assert.equal('config' in s, false, `unexpected hardcoded config on ${s.site}`)
  }

  const rtlLight = deriveNaturalHostBrand(d, {
    headers: {
      'x-forwarded-host': 'ar.uuidna.com',
      'accept-language': 'ar-SA,ar;q=0.9',
      'sec-ch-prefers-color-scheme': 'light',
      'sec-ch-prefers-reduced-motion': 'reduce',
    },
  })
  const ltrDark = deriveNaturalHostBrand(d, {
    headers: {
      host: 'qpu.psg.bg',
      'accept-language': 'bg-BG,bg;q=0.9',
      'sec-ch-prefers-color-scheme': 'dark',
    },
  })
  assert.equal(rtlLight.hardcodedTemplateUsed, false)
  assert.equal(rtlLight.source, 'natural-host-behavior')
  assert.equal(rtlLight.behavior.hostname, 'ar.uuidna.com')
  assert.equal(rtlLight.behavior.rtl, true)
  assert.equal(rtlLight.config.rtl, true)
  assert.equal(rtlLight.behavior.colorScheme, 'light')
  assert.equal(rtlLight.behavior.reducedMotion, true)
  assert.equal(ltrDark.behavior.hostname, 'qpu.psg.bg')
  assert.equal(ltrDark.config.rtl, false)
  assert.notEqual(rtlLight.hostAddress, ltrDark.hostAddress)
  assert.notEqual(rtlLight.handle, ltrDark.handle)

  const obs = observeHostBehavior({ hostUrl: 'https://antigravity.google/app?lang=en' })
  assert.equal(obs.hostname, 'antigravity.google')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: linear card-content block extraction flags nested card-title without backtracking */
test('linear card-content block extraction flags nested card-title without backtracking', async () => {
  const { auditZeroManualOverrides } = await import('./index.ts')
  const repeated = '<div data-slot="card-content">'.repeat(400) + '<span data-slot="card-title">Title</span></div>'
  const t0 = Date.now()
  const audit = auditZeroManualOverrides(repeated)
  assert.ok(Date.now() - t0 < 2000)
  assert.equal(audit.violations.includes('card-title-inside-card-content'), true)
  const clean = auditZeroManualOverrides('<div data-slot="card-header"><span data-slot="card-title">T</span></div><div data-slot="card-content">Body</div>')
  assert.equal(clean.violations.includes('card-title-inside-card-content'), false)
})
