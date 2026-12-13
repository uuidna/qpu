// shadcn's design system as qpu holds it: the contract shadcn states, the composition checked against /init, every configuration of the
// space reached by exactly one rank, and every base and style's registry held whole.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SHADCN_DESIGN } from '../../3/3/f/b/b/6/0/1/index.ts'
import { SHADCN_FIELDS, SHADCN_ORIGIN, composeSystem, configAddress, configOfRank, configRank, designOf, sampleConfigs, sealedCopy, spaceSize, statedValues, tokensCss } from './index.ts'
import { shadcnRegistryHandle } from '../../2/f/b/0/0/f/c/e/index.ts'
import { canonicalText, seal, uuid } from '../../2/7/1/a/7/6/4/9/index.ts'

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

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every held registry item carries its source: the URL it was read from, the address and SHA-256 of shadcn's answer there, and the address of the item as held. */
test("every held registry item carries its source: the URL it was read from, the address and SHA-256 of shadcn's answer there, and the address of the item as held", async () => {
  for (const base of d.values.base) for (const style of d.values.style) {
    const at = `${base}-${style}`, h = shadcnRegistryHandle(at)
    const t = await import(`../../${[...h].join('/')}/index.ts`) as { SHADCN_REGISTRY: { name: string }[]; SHADCN_SOURCES?: { name: string; url: string; address: string; sha256: string; held: string }[] }
    const sources = t.SHADCN_SOURCES ?? []
    assert.deepEqual(sources.map((s) => s.name), t.SHADCN_REGISTRY.map((i) => i.name), at)
    sources.forEach((s, k) => {
      assert.equal(s.url, `${SHADCN_ORIGIN}/r/styles/${at}/${s.name}.json`)
      assert.ok(seal(s.address).valid, s.url)
      assert.match(s.sha256, /^[0-9a-f]{64}$/, s.url)
      assert.equal(s.held, uuid(canonicalText(t.SHADCN_REGISTRY[k])), s.url)
    })
    assert.ok(sealedCopy(readFileSync(new URL(`../../${[...h].join('/')}/index.ts`, import.meta.url), 'utf8')), at)
  }
  assert.ok(!sealedCopy('export const SHADCN_REGISTRY: X = [{"name":"a"}]\nexport const SHADCN_SOURCES: Y = [{"held":"0"}]'))
})
