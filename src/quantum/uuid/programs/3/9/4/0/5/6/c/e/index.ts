// The documents this package seeds into a Payload app that mounts it, in the schemas the default Payload plugins and the website template
// define: tenants, pages nested by the nested-docs plugin, posts, categories, and the ecommerce plugin's variant types, options, products and
// variants. Every reference names its target by a natural key (slug, name, value), never an id, so the mounting app resolves it and every
// seed is the same wherever it is written. The slug rule is the website's formatSlug: spaces become hyphens, other marks drop, then lowercase.
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { NOVELTIES, THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { WEBSITE_ORIGIN } from '../../../../../../../../4/a/1/6/6/9/b/c/index.ts'
import { NESTED } from '../../../../../../../../1/8/a/3/8/3/8/c/index.ts'
import { ISO_CLAUSES, ISO_GROUPS } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'
import { canonicalText, channel, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'

export const formatSlug = (val: string) => val.replace(/ /g, '-').replace(/[^\w-]+/g, '').toLowerCase()
/** The nested-docs plugin: each ancestor's slug, joined from the root. */
export const nestedUrl = (docs: readonly { slug: string }[]) => docs.reduce((url, doc) => `${url}/${doc.slug}`, '')
const lexicalParagraph = (t: string) => ({ type: 'paragraph' as const, version: 1, format: '' as const, indent: 0, direction: 'ltr' as const, textFormat: 0, textStyle: '', children: [{ type: 'text' as const, version: 1, text: t, format: 0, mode: 'normal' as const, style: '', detail: 0 }] })
/** Rich text as the Lexical editor stores it, one paragraph a line. */
const richText = (text: string) => { const lines = text.split(/\r?\n/).filter((l) => l.length > 0); return { root: { type: 'root' as const, version: 1, direction: 'ltr' as const, format: '' as const, indent: 0, children: (lines.length ? lines : [text]).map(lexicalParagraph) } } }

/** A seed starts as a draft; a seed set may publish it. */
export type PageStatus = 'draft' | 'published'

export const pageSeed = (title: string, text: string, id = uuid(canonicalText({ title, text }))) => {
  const name = title.trim() || 'idea'
  const slug = (formatSlug(name) || 'idea')
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0)
  const columnOne = { root: { type: 'root' as const, version: 1, direction: 'ltr' as const, format: '' as const, indent: 0, children: (lines.length ? lines : [text]).map(lexicalParagraph) } }
  const description = lines[0] ?? name
  return {
    id,
    sku: channel(id).sku,
    title: name,
    slug,
    _status: 'draft' as PageStatus,
    hero: { type: 'default' as const },
    layout: [{ blockType: 'content' as const, contentFields: { useLeadingHeader: false, layout: 'oneColumn' as const, columnOne } }],
    meta: { title: name, description },
    breadcrumbs: [{ doc: id, url: `/${slug}`, label: name }],
  }
}

/** A pages document in the Payload 4 website template, as the seeds write it: a low-impact hero, one full-width content column, SEO meta,
 *  and the parent the nested-docs plugin nests it under, named by that parent's slug. */
const templatePage = (title: string, text: string, parent: string | null = null) => { const name = title.trim() || 'idea', slug = formatSlug(name) || 'idea'; return { title: name, slug, ...(parent ? { parent } : {}), hero: { type: 'lowImpact' as const, richText: richText(name) }, layout: [{ blockType: 'content' as const, columns: [{ size: 'full' as const, richText: richText(text) }] }], meta: { title: name, description: text.split(/\r?\n/).find((l) => l.length > 0) ?? name }, _status: 'published' as PageStatus } }

/** One document to write: its collection, the natural key the app finds it by to update it in place, and its fields. */
/** One document to write, carrying this package's licence (CC-BY-NC-ND-4.0) and its own content address, so an app that builds a record
 *  from it keeps the attribution: the app refuses a seed without it. */
export type Seed = { collection: string; where: Record<string, { equals: string }>; data: Record<string, unknown>; _meta: { license: { spdx: string; url: string; copyright: string; address: string } } }
type Row = Omit<Seed, '_meta'>
const by = (field: string, value: string) => ({ [field]: { equals: value } })
const keySlug = (key: string) => formatSlug(key.replace(/\./g, '-'))
const areaOf = (module: string) => module.split('.')[1] ?? module

/** Every document this package seeds, in the order their references need: the tenant, the categories, the ISO/IEC 4879 sections and their
 *  clauses and every Lean module as nested pages, the novelties as posts, then the variant types, their options, the products (every kernel
 *  theorem, and every row of the price catalogue) and their variants (every worked example, and every catalogue plan at its price in cents). */
export const seeds = (): Seed[] => {
  const page = (p: ReturnType<typeof templatePage>): Row => ({ collection: 'pages', where: by('slug', p.slug), data: p })
  const modules = [...new Set(THEOREMS.map((t) => t.module))].sort()
  const areas = [...new Set(modules.map(areaOf))].sort()
  const catalogue = TABLES.CATALOGUE as readonly { product: string; variant: string; amounts: Record<string, number> }[]
  // the worked examples each kernel theorem has, as the nested catalogue lists them (theorem → variant ids), each example once
  const keys = new Set(THEOREMS.map((t) => t.key)), examples = [...new Map(NESTED.flatMap((m) => m.products.filter((p) => keys.has(p.theorem)).flatMap((p) => p.variants.map((id) => [id, { id, theorem: p.theorem }] as const)))).values()]
  const sections = ISO_GROUPS.map((g) => templatePage(`${g.group} ${g.title}`, ISO_CLAUSES.filter((c) => c.clause.startsWith(`${g.group}.`)).map((c) => `${c.clause} ${c.name}`).join('\n')))
  const clauses = ISO_CLAUSES.map((c) => templatePage(`${c.clause} ${c.name}`, `${c.says}\n${c.witness}: ${c.statement}`, sections.find((s) => s.title.startsWith(`${c.clause.split('.').slice(0, 2).join('.')} `))?.slug ?? null))
  const lean = templatePage('Lean', modules.join('\n'))
  const leanModules = modules.map((m) => templatePage(m, THEOREMS.filter((t) => t.module === m).map((t) => t.key).join('\n'), lean.slug))
  const license = TABLES.LICENSE as { spdx: string; url: string; copyright: string }
  const list: Omit<Seed, '_meta'>[] = [
    { collection: 'tenants', where: by('slug', 'qpu'), data: { name: 'qpu', domain: new URL(WEBSITE_ORIGIN).host, slug: 'qpu' } },
    ...[...areas, 'catalogue'].map((a): Row => ({ collection: 'categories', where: by('slug', formatSlug(a)), data: { title: a, slug: formatSlug(a) } })),
    ...[...sections, ...clauses, lean, ...leanModules].map(page),
    ...NOVELTIES.map((n): Row => ({ collection: 'posts', where: by('slug', keySlug(n.key)), data: { title: n.key, slug: keySlug(n.key), content: richText(n.doc), meta: { title: n.key, description: n.doc.split('\n')[0] ?? n.key }, _status: 'published' } })),
    ...['example', 'interval'].map((name): Row => ({ collection: 'variantTypes', where: by('name', name), data: { name, label: name } })),
    ...examples.map((e): Row => ({ collection: 'variantOptions', where: by('value', e.id), data: { variantType: 'example', label: e.id, value: e.id } })),
    ...catalogue.map((r): Row => ({ collection: 'variantOptions', where: by('value', `${r.product}-${r.variant}`), data: { variantType: 'interval', label: r.variant, value: `${r.product}-${r.variant}` } })),
    ...THEOREMS.map((t): Row => { const has = examples.some((e) => e.theorem === t.key); return { collection: 'products', where: by('slug', keySlug(t.key)), data: { title: t.key, slug: keySlug(t.key), description: richText(t.statement), enableVariants: has, variantTypes: has ? ['example'] : [], categories: [formatSlug(areaOf(t.module))], meta: { title: t.key, description: t.statement.split('\n')[0] ?? t.key }, _status: 'published' } } }),
    ...[...new Set(catalogue.map((r) => r.product))].map((p): Row => ({ collection: 'products', where: by('slug', formatSlug(p)), data: { title: p, slug: formatSlug(p), enableVariants: true, variantTypes: ['interval'], categories: ['catalogue'], meta: { title: p, description: p }, _status: 'published' } })),
    ...examples.map((e): Row => ({ collection: 'variants', where: by('title', e.id), data: { product: keySlug(e.theorem!), options: [e.id], title: e.id, _status: 'published' } })),
    ...catalogue.map((r): Row => ({ collection: 'variants', where: by('title', `${r.product}-${r.variant}`), data: { product: formatSlug(r.product), options: [`${r.product}-${r.variant}`], title: `${r.product}-${r.variant}`, priceInEUR: r.amounts.eur ?? 0, priceInEUREnabled: true, _status: 'published' } })),
  ]
  return list.map((s) => ({ ...s, _meta: { license: { spdx: license.spdx, url: license.url, copyright: license.copyright, address: uuid(canonicalText({ collection: s.collection, where: s.where, data: s.data })) } } }))
}
