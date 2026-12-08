import test from 'node:test'
import assert from 'node:assert/strict'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'

const ask = (name: string, args: Record<string, unknown>) => { const r = call(name, args); if (r.error) throw new Error(r.error.message); return r.result!.structuredContent }
const CLDR = Object.fromEntries(Object.entries(TABLES.CLDR_FIXTURE).map(([k, v]) => [k, JSON.parse(v)]))

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a page on a tenant's own site carries the identity its caller names, never qpu's, and qpu's own pages keep qpu's. */
test('a page on a tenant\'s own site carries the identity its caller names, never qpu\'s, and qpu\'s own pages keep qpu\'s', () => {
  const page = { kind: 'page', url: 'https://law.example/bg/uslugi', title: 'Услуги', description: 'Правна помощ', locale: 'bg-BG' }
  const bare = ask('jsonld', page).jsonLd
  assert.deepEqual(bare.isPartOf, { '@type': 'WebSite', url: 'https://law.example' }, 'the site it lives on, derived from its url')
  assert.ok(!('author' in bare) && !('license' in bare) && !('about' in bare), 'nothing of qpu is published as the tenant\'s')
  assert.deepEqual(Object.keys(bare).filter((k) => ['@context', '@type', '@id', 'url', 'name', 'description', 'inLanguage'].includes(k)).length, 7, 'the fields an integrator reads stay in the default answer')
  assert.equal(bare.inLanguage, 'bg-BG', 'any BCP 47 tag')
  const named = ask('jsonld', { ...page, publisher: 'Law Firm Ltd', author: { '@type': 'Organization', name: 'Law Firm Ltd' }, isPartOf: 'https://law.example/', license: 'https://law.example/terms' }).jsonLd
  assert.deepEqual([named.publisher, named.author.name, named.isPartOf.url, named.license], [{ '@type': 'Organization', name: 'Law Firm Ltd' }, 'Law Firm Ltd', 'https://law.example/', 'https://law.example/terms'])
  const own = ask('jsonld', { kind: 'page', url: 'https://qpu.uuidna.com/x', title: 't', description: 'd' }).jsonLd
  assert.equal(own.isPartOf.url, 'https://qpu.uuidna.com', 'qpu\'s own pages are still qpu\'s')
  assert.equal(own.author['@type'], 'Person')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: any caller's catalogue is answered as schema.org products with their variants, prices and currency, and a malformed price or currency is refused by name. */
test('any caller\'s catalogue is answered as schema.org products with their variants, prices and currency, and a malformed price or currency is refused by name', () => {
  const items = [{ name: 'Consultation', sku: 'C-1', price: '120.00', currency: 'bgn' }, { name: 'Contract review', sku: 'R', variants: [{ name: 'up to 10 pages', price: 200 }, { name: 'over 10 pages', price: '350.50', currency: 'EUR' }] }]
  const cat = ask('jsonld', { kind: 'catalogue', name: 'Services', items, currency: 'BGN', seller: 'Law Firm Ltd' })
  assert.equal(cat.jsonLd['@type'], 'OfferCatalog')
  assert.equal(cat.jsonLd.name, 'Services')
  assert.deepEqual([cat.products, cat.offers], [2, 3])
  const [one, two] = cat.jsonLd.itemListElement
  assert.deepEqual([one['@type'], one.sku, one.offers.price, one.offers.priceCurrency, one.offers.seller.name], ['Product', 'C-1', '120.00', 'BGN', 'Law Firm Ltd'])
  assert.deepEqual(two.offers.map((o: { price: string; priceCurrency: string }) => `${o.price} ${o.priceCurrency}`), ['200 BGN', '350.50 EUR'])
  const offer = ask('jsonld', { kind: 'offer', item: items[0] })
  assert.equal(offer.jsonLd['@context'], 'https://schema.org')
  assert.match(call('jsonld', { kind: 'offer', item: { name: 'X', price: 1, currency: 'leva' } }).error!.message, /X: currency "leva" is not an ISO 4217 code/)
  assert.match(call('jsonld', { kind: 'catalogue', items: [{ name: 'Y', price: 'free', currency: 'EUR' }] }).error!.message, /Y: price "free"/)
  assert.equal(ask('jsonld', { kind: 'catalogue' }).jsonLd.name, 'QPU licences', 'without items, the tree\'s own catalogue as before')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: codes validates the caller's own languages and currencies, names the documents to fetch, and refuses a document of the wrong shape instead of answering unmeasured. */
test('codes validates the caller\'s own languages and currencies, names the documents to fetch, and refuses a document of the wrong shape instead of answering unmeasured', () => {
  const plan = ask('codes', { locales: ['bg-BG', 'de'], currencies: ['BGN', 'CHF'] })
  assert.deepEqual(plan.mine.currencies, ['BGN', 'CHF'])
  assert.deepEqual(plan.requestList.map((r: { id: string; url: string }) => [r.id, r.url]), plan.standards.map((s: { id: string; contract: string }) => [s.id.replace(/^cldr-/, ''), s.contract]))
  const v = ask('codes', { cldr: CLDR, locales: ['bg-BG', 'en', 'zz'], currencies: ['bgn', 'XXQ'] })
  assert.equal(v.measured, true)
  assert.deepEqual([v.languagesValid, v.languagesUnknown], [['bg-BG', 'en'], ['zz']])
  assert.deepEqual([v.currenciesValid, v.currenciesUnknown], [['bgn'], ['XXQ']])
  assert.match(call('codes', { cldr: { languages: { languages: ['bg'] }, currencies: CLDR.currencies } }).error!.message, /languages have the wrong shape/)
  assert.match(call('codes', { cldr: 'https://example.org/languages.json' }).error!.message, /cldr is an object/)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every FIPS 202 sponge is one row: its rate the 1600-bit state less its capacity, its capacity twice its strength, its pad byte its domain suffix then the first bit of pad10*1. */
test('every FIPS 202 sponge is one row: its rate the 1600-bit state less its capacity, its capacity twice its strength, its pad byte its domain suffix then the first bit of pad10*1', () => {
  const s = ask('validate', { sponge: true })
  assert.deepEqual([s.phase, s.theorem, s.holds], ['sponge', 'textbook_sponge_width', true])
  assert.deepEqual(s.rows.map((r: { name: string; rate: number; pad: number }) => [r.name, r.rate, r.pad]), [['SHA3-224', 1152, 6], ['SHA3-256', 1088, 6], ['SHA3-384', 832, 6], ['SHA3-512', 576, 6], ['SHAKE128', 1344, 31], ['SHAKE256', 1088, 31]])
  assert.ok(s.rows.every((r: { rate: number; capacity: number; strength: number }) => r.rate + r.capacity === 1600 && r.capacity === 2 * r.strength))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a DOI name is read as ISO 26324 and the DOI URI scheme state it, and the resolver's answer holds only on responseCode 1. */
test('a DOI name is read as ISO 26324 and the DOI URI scheme state it, and the resolver\'s answer holds only on responseCode 1', () => {
  const d = ask('validate', { doi: '10.1000/a b#c?d%e"f/g' })
  assert.deepEqual([d.phase, d.theorem, d.valid, d.prefix, d.suffix], ['doi', 'textbook_doi_resolution', true, '10.1000', 'a b#c?d%e"f/g'])
  assert.equal(d.display, 'https://doi.org/10.1000/a%20b%23c%3Fd%25e%22f/g', 'only percent, quote, hash, space and question mark are encoded; the slash stays')
  assert.equal(d.handle, 'https://doi.org/api/handles/10.1000/a%20b%23c%3Fd%25e%22f/g')
  assert.equal(d.agency, 'https://doi.org/doiRA/10.1000/a%20b%23c%3Fd%25e%22f/g')
  assert.deepEqual([ask('validate', { doi: 'doi:10.1000/x%3Fy' }).suffix, ask('validate', { doi: 'doi:10.1000/x?y' }).valid, ask('validate', { doi: 'doi:10.1000/x#y' }).valid, ask('validate', { doi: '11.1000/x' }).valid], ['x?y', false, false, false], 'a DOI URI has no query and no fragment, and every DOI prefix starts 10.')
  assert.deepEqual([1, 2, 100, 200].map((code) => ask('validate', { doi: '10.1000/x', handle: { responseCode: code } }).resolved), ['resolved', 'error', 'not-found', 'no-values'])
  assert.equal(ask('validate', { doi: '10.1000/x', handle: { responseCode: 100 } }).holds, false)
})
