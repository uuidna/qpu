import assert from 'node:assert/strict'
import test from 'node:test'
import { seal } from '../../../../../../../../1/6/4/f/0/6/2/1/index.ts'
import { seeds } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the seeds come in the order their references need, each found by a natural key no other seed of its collection shares, and every reference names a seed before it. */
test('the seeds come in the order their references need, each found by a natural key no other seed of its collection shares, and every reference names a seed before it', () => {
  const all = seeds(), order = ['tenants', 'categories', 'pages', 'posts', 'variantTypes', 'variantOptions', 'products', 'variants']
  assert.deepEqual([...new Set(all.map((s) => s.collection))], order)
  const keyOf = (s: (typeof all)[number]) => JSON.stringify(s.where)
  for (const c of order) { const ks = all.filter((s) => s.collection === c).map(keyOf); assert.equal(new Set(ks).size, ks.length, c) }
  const field = (c: string, f: string) => new Set(all.filter((s) => s.collection === c).map((s) => String(s.data[f])))
  const pages = field('pages', 'slug'), categories = field('categories', 'slug'), types = field('variantTypes', 'name'), options = field('variantOptions', 'value'), products = field('products', 'slug')
  for (const s of all) {
    const d = s.data as { parent?: string; categories?: string[]; variantType?: string; variantTypes?: string[]; product?: string; options?: string[] }
    if (d.parent) assert.ok(pages.has(d.parent), d.parent)
    for (const c of d.categories ?? []) assert.ok(categories.has(c), c)
    if (d.variantType) assert.ok(types.has(d.variantType), d.variantType)
    for (const t of d.variantTypes ?? []) assert.ok(types.has(t), t)
    if (s.collection === 'variants') { assert.ok(products.has(String(d.product)), String(d.product)); for (const o of d.options ?? []) assert.ok(options.has(o), o) }
  }
  // Payload 4 refuses a Lexical paragraph without textStyle
  const paragraphs = JSON.stringify(all).match(/"type":"paragraph"[^}]*/g) ?? []
  assert.ok(paragraphs.length > 0)
  assert.ok(paragraphs.every((p) => p.includes('"textStyle":""')))
  assert.ok(all.some((s) => s.collection === 'variants' && typeof (s.data as { priceInEUR?: number }).priceInEUR === 'number' && (s.data as { priceInEUR: number }).priceInEUR > 0))
  // every seed carries the licence and its own content address, so the app that writes it keeps the attribution
  assert.ok(all.every((s) => s._meta.license.spdx === 'CC-BY-NC-ND-4.0' && seal(s._meta.license.address).valid))
})
