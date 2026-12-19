// @payloadcms/plugin-seo attached to @payloadcms/plugin-ecommerce (and any target) as MCP: whatever SEO is attached to IS the toolbox.
import { CATALOG_COLLECTIONS, catalogSeeds } from '../3/2/7/5/4/2/0/1/index.ts'
import { canonicalText, openGraphMediaUrl, optimise, registerWorkerCacheReleaser, seal, uuid, handleOf } from '../2/7/1/a/7/6/4/9/index.ts'
import { driveCryptoFromCss, quantumQrHypersphere, witnessRelatedProducts } from '../8/9/f/f/0/b/a/3/index.ts'
import { buildLexicalLinkNode, classifyLink, type LexicalNode } from '../sdk/payload/index.ts'
import { hex, sha256, utf8 } from '../9/e/8/6/7/0/6/8/index.ts'
import { LICENSE } from '../a/f/3/d/e/a/5/f/index.ts'
import { THEOREMS } from '../3/f/0/e/7/a/6/f/index.ts'
import { ISO_CLAUSES, ISO_STANDARDS } from '../b/4/2/5/4/0/d/7/index.ts'
import { SDK_API_PREFIX, SDK_VOCABULARY } from '../sdk/schema/index.ts'
import type { Example } from '../9/d/4/f/e/4/4/2/index.ts'
import { trimTrailingSlashes } from '../sdk/path/index.ts'

export type SeoRelationLink = {
  id: string
  title: string
  href: string
  linkType: 'internal' | 'custom'
  external: boolean
  relationTo?: string
  sharedWitnesses?: number
  geodesicRad?: number
}

export type SeoItem = {
  id: string
  title: string
  description: string
  path: string
  schemaType?: string
  keywords?: readonly string[]
  price?: number
  currency?: string
  witnessPeers?: readonly string[]
  authorities?: readonly string[]
  relatedLinks?: readonly SeoRelationLink[]
}

export type SeoAttachment = {
  target: string
  source: '@payloadcms/plugin-ecommerce' | 'payload' | 'custom'
  items: readonly SeoItem[]
}

export type SeoMeta = {
  title: string
  description: string
  image: string
  imageUrl: string
  canonical: string
  internalPath: string
  keywords: readonly string[]
  robots: string
  og: { title: string; description: string; url: string; type: string; image: string; imageUrl: string; imageType: 'image/svg+xml'; imageWidth: 1200; imageHeight: 630 }
  jsonLd: Record<string, unknown>
  optimised: { kept: string; place: number; seam: number; greatest: boolean; formula: string; theorem: 'textbook_hue_shift' }
  quantumQr: ReturnType<typeof quantumQrHypersphere>
  relatedLinks: readonly SeoRelationLink[]
  lexicalLinks: { root: LexicalNode }
  derivedSkill: {
    name: string
    path: string
    toolbox: string
    summary: string
    internalLinks: readonly SeoRelationLink[]
    externalLinks: readonly SeoRelationLink[]
    cssCryptoReceipt: string
  }
  score: number
  checks: { titleLength: boolean; descriptionLength: boolean; canonical: boolean; imageSealed: boolean; greatestSeam: boolean; jsonLd: boolean }
}

export type SeoMcpTool = {
  name: string
  title: string
  description: string
  toolbox: string
  attachedTo: string
  plugin: '@payloadcms/plugin-seo'
  inputSchema: Record<string, unknown>
  annotations: { title: string; readOnlyHint: true; idempotentHint: true; openWorldHint: false }
  call: { method: 'tools/call'; params: { name: 'imagine'; arguments: { catalog: { seo: { target: string; tool: string } } } } }
  rest: { method: 'GET'; path: string }
}

export type SeoToolbox = {
  phase: 'seo-toolbox'
  plugin: '@payloadcms/plugin-seo'
  source: SeoAttachment['source']
  toolbox: string
  attachedTo: string
  fields: readonly ['title', 'description', 'image']
  tools: readonly SeoMcpTool[]
  records: readonly { id: string; path: string; meta: SeoMeta }[]
  audit: {
    total: number
    optimised: number
    uniqueTitles: number
    uniqueDescriptions: number
    averageScore: number
    fullCoverage: boolean
    gaps: readonly string[]
  }
  jsonLd: { '@context': 'https://schema.org'; '@graph': readonly Record<string, unknown>[] }
  address: string
  handle: string
  sha256: string
  sealed: boolean
  standard: string
  licence: string
}

const clean = (s: string) => s.replace(/\s+/g, ' ').trim()
const clip = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, max - 1).trimEnd()}…`)
const slugOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'seo'

const normaliseTitle = (raw: string, id: string, duplicate: boolean): string => {
  const suffix = duplicate ? ` · ${id.slice(0, 6)}` : ' · QPU'
  let t = clean(raw)
  if (duplicate) {
    t = `${clip(t, 60 - suffix.length)}${suffix}`
    if (t.length < 10) t = `QPU ${t}`
    return t
  }
  if (t.length < 10) t = `${t}${suffix}`
  if (t.length < 10) t = `QPU ${t}`
  return clip(t, 60)
}

const normaliseDescription = (raw: string, schemaType: string, id: string, duplicate: boolean): string => {
  let d = clean(raw)
  const tag = duplicate ? ` [${id.slice(0, 8)}]` : ''
  if (d.length < 50) d = `${d} — ${schemaType} · ${SDK_VOCABULARY} · Lean 4${tag}`
  else if (duplicate) d = `${clip(d, 160 - tag.length)}${tag}`
  if (d.length < 50) d = `${d} · ${LICENSE.spdx} · uuidna.com`
  return clip(d, 160)
}

/** Generate and score ISO 9001 / greatest-seam SEO metadata for one item under an attached target. */
export const seoMetaFor = (
  item: SeoItem,
  peers: readonly string[] = [],
  origin = 'https://qpu.uuidna.com',
  duplicateTitle = false,
  duplicateDescription = false,
): SeoMeta => {
  const root = trimTrailingSlashes(origin)
  const schemaType = item.schemaType ?? 'Product'
  const title = normaliseTitle(item.title, item.id, duplicateTitle)
  const description = normaliseDescription(item.description, schemaType, item.id, duplicateDescription)
  const path = item.path.startsWith('/') ? item.path : `/${item.path}`
  const internalPath = classifyLink(path, root).href
  const canonical = `${root}${internalPath.startsWith('/') ? internalPath : path}`
  const baseUuid = seal(item.id).valid ? item.id : uuid(canonicalText({ seo: item.id, path }))
  const peerList = [...new Set([...(item.witnessPeers ?? []), ...peers].map((p) => String(p).trim()).filter((p) => Boolean(p) && p !== baseUuid))]
  const opt = optimise(baseUuid, peerList)
  const image = opt.kept
  const imageUrl = openGraphMediaUrl(image, root, peerList)
  const quantumQr = quantumQrHypersphere(image, peerList, root)
  const cssCrypto = driveCryptoFromCss({ uuid: image, peers: peerList, origin: root, payload: title, verifyPqc: 'unit' })
  const normalizedLinks: SeoRelationLink[] = (item.relatedLinks ?? []).map((l) => {
    const cls = classifyLink(l.href, root)
    return {
      ...l,
      href: cls.href,
      linkType: cls.linkType,
      external: cls.external,
    }
  })
  const lexicalLinks: { root: LexicalNode } = {
    root: {
      type: 'root',
      children: [
        {
          type: 'paragraph',
          children: [
            buildLexicalLinkNode(title, { relationTo: 'products', value: baseUuid, path: internalPath }, root),
            ...normalizedLinks.map((l) => buildLexicalLinkNode(l.title, l.external ? l.href : { relationTo: l.relationTo ?? 'products', value: l.id, path: l.href }, root)),
          ],
        },
      ],
    },
  }
  const internalLinks = normalizedLinks.filter((l) => !l.external)
  const externalLinks = normalizedLinks.filter((l) => l.external)
  const derivedSkill = {
    name: `seo-${slugOf(item.id)}`,
    path: internalPath,
    toolbox: 'seo',
    summary: description,
    internalLinks,
    externalLinks,
    cssCryptoReceipt: cssCrypto.receipt,
  }
  const keywords = item.keywords?.length ? [...item.keywords, ...(item.authorities ?? [])] : [schemaType, SDK_VOCABULARY, 'Lean 4', ...(item.authorities ?? [])]
  const jsonLd: Record<string, unknown> = {
    '@type': schemaType,
    '@id': canonical,
    name: title,
    description,
    url: canonical,
    image: imageUrl,
    isAccessibleForFree: true,
    license: LICENSE.deed,
    author: { '@type': 'Person', '@id': LICENSE.orcid, name: LICENSE.author },
    ...(schemaType === 'Product' ? {
      sku: item.id,
      offers: {
        '@type': 'Offer',
        price: String(item.price ?? 0),
        priceCurrency: item.currency ?? 'EUR',
        availability: 'https://schema.org/InStock',
        url: canonical,
      },
    } : {}),
  }
  const checks = {
    titleLength: title.length >= 10 && title.length <= 60,
    descriptionLength: description.length >= 50 && description.length <= 160,
    canonical: canonical.startsWith(root),
    imageSealed: seal(image).valid,
    greatestSeam: opt.greatest,
    jsonLd: Boolean(jsonLd['@type'] && jsonLd.url),
  }
  const passed = Object.values(checks).filter(Boolean).length
  const score = Math.round((passed * 100) / Object.keys(checks).length)
  return {
    title,
    description,
    image,
    imageUrl,
    canonical,
    internalPath,
    keywords,
    robots: 'index, follow',
    og: { title, description, url: canonical, type: schemaType === 'Product' ? 'product' : 'website', image, imageUrl, imageType: 'image/svg+xml', imageWidth: 1200, imageHeight: 630 },
    jsonLd,
    optimised: { kept: opt.kept, place: opt.place, seam: opt.seam, greatest: opt.greatest, formula: opt.formula, theorem: opt.theorem },
    quantumQr,
    relatedLinks: normalizedLinks,
    lexicalLinks,
    derivedSkill,
    score,
    checks,
  }
}

/** Derive a Markdown SKILL.md descriptor from any SEO metadata with internal-links-first enforcement. */
export const skillFromSeoMeta = (meta: SeoMeta, opts: { toolbox?: string; skillName?: string } = {}) => {
  const toolbox = opts.toolbox ?? meta.derivedSkill.toolbox
  const name = opts.skillName ?? meta.derivedSkill.name
  const relLines = meta.relatedLinks.map((l) => `- [${l.title}](${l.href})${l.external ? ' (external)' : ` · shared=${l.sharedWitnesses ?? 0}`}`)
  const text = [
    '---',
    `name: ${name}`,
    `description: ${meta.description}`,
    `license: ${LICENSE.spdx}`,
    '---',
    '',
    `# ${meta.title}`,
    '',
    `- Internal route: [${meta.internalPath}](${meta.internalPath})`,
    `- Quantum QR SVG: [${meta.quantumQr.svgPath}](${meta.quantumQr.svgPath})`,
    `- CSS CNSA Receipt: \`${meta.derivedSkill.cssCryptoReceipt}\``,
    '',
    '## Witnessed Relations',
    '',
    ...(relLines.length ? relLines : [`- [${meta.title}](${meta.internalPath})`]),
    '',
  ].join('\n')
  return {
    name,
    toolbox,
    path: `skills/${name}/SKILL.md`,
    internalPath: meta.internalPath,
    quantumQr: meta.quantumQr,
    internalLinksCount: meta.relatedLinks.filter((l) => !l.external).length,
    externalLinksCount: meta.relatedLinks.filter((l) => l.external).length,
    text,
  }
}

const makeTool = (target: string, op: 'optimise' | 'meta' | 'audit' | 'jsonld'): SeoMcpTool => {
  const s = slugOf(target)
  const name = `seo_${s}_${op}`
  return {
    name,
    title: `${target} · ${op}`,
    description: `@payloadcms/plugin-seo ${op} (${target})`,
    toolbox: target,
    attachedTo: target,
    plugin: '@payloadcms/plugin-seo',
    inputSchema: op === 'meta'
      ? { type: 'object', properties: { id: { type: 'string', description: 'record id' } } }
      : { type: 'object', properties: { limit: { type: 'integer', description: 'max records' } } },
    annotations: { title: `${target}:${op}`, readOnlyHint: true, idempotentHint: true, openWorldHint: false },
    call: { method: 'tools/call', params: { name: 'imagine', arguments: { catalog: { seo: { target, tool: name } } } } },
    rest: { method: 'GET', path: `${SDK_API_PREFIX}/globals/catalog?view=seo&target=${encodeURIComponent(target)}&tool=${encodeURIComponent(name)}` },
  }
}

/** Attach @payloadcms/plugin-seo to any collection/domain target so that target becomes its MCP toolbox. */
export const attachSeoToolbox = (attachment: SeoAttachment, origin = 'https://qpu.uuidna.com'): SeoToolbox => {
  const root = trimTrailingSlashes(origin)
  const target = attachment.target
  const titleCounts = new Map<string, number>()
  const descCounts = new Map<string, number>()
  for (const item of attachment.items) {
    const t = clean(item.title), d = clean(item.description)
    titleCounts.set(t, (titleCounts.get(t) ?? 0) + 1)
    descCounts.set(d, (descCounts.get(d) ?? 0) + 1)
  }
  const peerIds = attachment.items.map((item) => {
    const path = item.path.startsWith('/') ? item.path : `/${item.path}`
    return seal(item.id).valid ? item.id : uuid(canonicalText({ seo: item.id, path }))
  })
  const seenTitles = new Map<string, number>()
  const seenDescs = new Map<string, number>()
  const records = attachment.items.map((item) => {
    const baseMeta = seoMetaFor(
      item,
      peerIds,
      root,
      (titleCounts.get(clean(item.title)) ?? 0) > 1,
      (descCounts.get(clean(item.description)) ?? 0) > 1,
    )
    const tCount = (seenTitles.get(baseMeta.title) ?? 0) + 1
    seenTitles.set(baseMeta.title, tCount)
    const dCount = (seenDescs.get(baseMeta.description) ?? 0) + 1
    seenDescs.set(baseMeta.description, dCount)
    const meta = tCount > 1 || dCount > 1
      ? seoMetaFor(item, peerIds, root, true, true)
      : baseMeta
    return { id: item.id, path: item.path, meta }
  })
  const total = records.length
  const optimised = records.filter((r) => r.meta.checks.greatestSeam && r.meta.checks.imageSealed).length
  const uniqueTitles = new Set(records.map((r) => r.meta.title)).size
  const uniqueDescriptions = new Set(records.map((r) => r.meta.description)).size
  const averageScore = total ? Math.round(records.reduce((s, r) => s + r.meta.score, 0) / total) : 100
  const gaps: string[] = []
  if (optimised < total) gaps.push('unoptimised-records')
  if (uniqueTitles < total) gaps.push('duplicate-titles')
  if (uniqueDescriptions < total) gaps.push('duplicate-descriptions')
  const tools = (['optimise', 'meta', 'audit', 'jsonld'] as const).map((op) => makeTool(target, op))
  const jsonLd = { '@context': 'https://schema.org' as const, '@graph': records.map((r) => r.meta.jsonLd) }
  const audit = { total, optimised, uniqueTitles, uniqueDescriptions, averageScore, fullCoverage: gaps.length === 0 && averageScore === 100, gaps }
  const body = { plugin: '@payloadcms/plugin-seo', source: attachment.source, toolbox: target, attachedTo: target, audit, tools: tools.map((t) => t.name) }
  const canonical = canonicalText(body)
  const address = uuid(canonical)
  return {
    phase: 'seo-toolbox',
    plugin: '@payloadcms/plugin-seo',
    source: attachment.source,
    toolbox: target,
    attachedTo: target,
    fields: ['title', 'description', 'image'],
    tools,
    records,
    audit,
    jsonLd,
    address,
    handle: handleOf(address),
    sha256: hex(sha256(utf8(canonical))),
    sealed: seal(address).valid,
    standard: SDK_VOCABULARY,
    licence: LICENSE.spdx,
  }
}

const seedItemsForEcommerce = (examples: readonly Example[], col: typeof CATALOG_COLLECTIONS[number], limit: number): SeoItem[] => {
  const page = catalogSeeds(examples, col, 1, limit)
  const candidates = page.docs.map((doc) => {
    const d = doc as Record<string, unknown>
    const id = String(d.id)
    const slug = col === 'products' ? id : id
    const title = col === 'products'
      ? String(d.theorem ?? d.title ?? id)
      : col === 'variants'
        ? String(d.title ?? id)
        : String(d.label ?? d.name ?? d.value ?? id)
    return { id, title, slug, path: col === 'products' ? `/catalog/${id}` : `/api/${col}/${id}` }
  })
  return page.docs.map((doc) => {
    const d = doc as Record<string, unknown>
    const id = String(d.id)
    const witnessed = witnessRelatedProducts(id, candidates, 4)
    const relatedLinks: SeoRelationLink[] = witnessed.map((w) => ({
      id: w.id,
      title: w.title,
      href: col === 'products' ? w.link.path : `/api/${col}/${encodeURIComponent(w.id)}`,
      linkType: 'internal',
      external: false,
      relationTo: col,
      sharedWitnesses: w.sharedWitnesses,
      geodesicRad: w.geodesicRad,
    }))
    const witnessPeers = witnessed.map((w) => w.id)
    if (col === 'products') {
      const key = String(d.theorem ?? d.title ?? id)
      return {
        id,
        title: key,
        description: `${String(d.statement ?? key)} (${String(d.module ?? 'Qpu')})`,
        path: `/catalog/${id}`,
        schemaType: 'Product',
        keywords: [key, String(d.module ?? 'Qpu'), SDK_VOCABULARY],
        price: 0,
        currency: 'EUR',
        witnessPeers,
        relatedLinks,
      }
    }
    if (col === 'variants') {
      const title = String(d.title ?? id)
      return {
        id,
        title,
        description: `${String(d.kind ?? 'variant')} variant (${title}) in ${SDK_VOCABULARY}`,
        path: `/api/variants/${id}`,
        schemaType: 'Product',
        keywords: [String(d.kind ?? 'variant'), String(d.tool ?? 'qpu'), SDK_VOCABULARY],
        price: 0,
        currency: 'EUR',
        witnessPeers,
        relatedLinks,
      }
    }
    if (col === 'variantTypes') {
      const label = String(d.label ?? d.name ?? id)
      return {
        id,
        title: `variantType: ${label}`,
        description: `variantType: ${label} · ${SDK_VOCABULARY} · @payloadcms/plugin-ecommerce`,
        path: `/api/variantTypes/${id}`,
        schemaType: 'DefinedTerm',
        witnessPeers,
        relatedLinks,
      }
    }
    const label = String(d.label ?? d.value ?? id)
    return {
      id,
      title: `option: ${label}`,
      description: `variantOption: ${label} · ${SDK_VOCABULARY} · @payloadcms/plugin-ecommerce`,
      path: `/api/variantOptions/${id}`,
      schemaType: 'DefinedTerm',
      witnessPeers,
      relatedLinks,
    }
  })
}

/** Attach @payloadcms/plugin-seo across every @payloadcms/plugin-ecommerce & QPU collection so each attached target is an MCP toolbox. */
let ecommerceSeoMemo = new WeakMap<readonly Example[], Map<string, ReturnType<typeof computeEcommerceSeoToolboxes>>>()
registerWorkerCacheReleaser(() => { ecommerceSeoMemo = new WeakMap() })

export const ecommerceSeoToolboxes = (examples: readonly Example[], origin = 'https://qpu.uuidna.com', limit = 12) => {
  const root = trimTrailingSlashes(origin)
  const cap = Math.max(1, Math.min(50, Math.floor(limit)))
  let byKey = ecommerceSeoMemo.get(examples)
  if (!byKey) { byKey = new Map(); ecommerceSeoMemo.set(examples, byKey) }
  const k = `${root}|${cap}`
  const hit = byKey.get(k)
  if (hit) return hit
  const res = computeEcommerceSeoToolboxes(examples, root, cap)
  byKey.set(k, res)
  return res
}

function computeEcommerceSeoToolboxes(examples: readonly Example[], root: string, cap: number) {
  const ecommerceAttachments: SeoAttachment[] = CATALOG_COLLECTIONS.map((col) => ({
    target: col,
    source: '@payloadcms/plugin-ecommerce',
    items: seedItemsForEcommerce(examples, col, cap),
  }))
  const sdkAttachments: SeoAttachment[] = [
    {
      target: 'standards',
      source: 'payload',
      items: ISO_STANDARDS.slice(0, cap).map((s) => ({
        id: uuid(`standards;${s.reference}`),
        title: s.reference,
        description: `${s.reference}: ${s.says} (${s.witness ?? 'Lean 4'})`,
        path: '/standards/',
        schemaType: 'DefinedTerm',
      })),
    },
    {
      target: 'clauses',
      source: 'payload',
      items: ISO_CLAUSES.slice(0, cap).map((c) => ({
        id: uuid(`clauses;${c.clause}`),
        title: `${c.clause} · ${c.name}`,
        description: `${SDK_VOCABULARY} ${c.clause}: ${c.says}`,
        path: '/vocabulary/',
        schemaType: 'DefinedTerm',
      })),
    },
    {
      target: 'computations',
      source: 'payload',
      items: examples.slice(0, cap).map((ex) => ({
        id: uuid(`${ex.tool}${canonicalText(ex.arguments)}`),
        title: `${ex.tool}:${ex.id}`,
        description: `${ex.tool} · ${ex.theorem ?? THEOREMS[0]!.key} (${ex.id})`,
        path: '/mcp/',
        schemaType: 'SoftwareApplication',
      })),
    },
    {
      target: 'skills',
      source: 'payload',
      items: ['qpu', 'qpu-crypto', 'qpu-standards', 'qpu-tree', 'payload'].map((name) => {
        const sId = uuid(`seo-skill:${name}`)
        return {
          id: sId,
          title: `skill: ${name}`,
          description: `seo-skill:${name}:${SDK_VOCABULARY}`,
          path: `/api/globals/catalog?view=seo-skills&skill=${encodeURIComponent(name)}`,
          schemaType: 'DefinedTerm',
        }
      }),
    },
    {
      target: 'government',
      source: 'payload',
      items: ['nist-cnsa-2', 'eu-nis2-eidas2', 'uk-ncsc', 'nato-pqc'].map((gov) => ({
        id: uuid(`seo-gov:${gov}`),
        title: `gov: ${gov}`,
        description: `gov-profile:${gov}:${SDK_VOCABULARY}:FIPS-203/204/205`,
        path: `/api/globals/catalog?view=gov-institutional&profile=${encodeURIComponent(gov)}`,
        schemaType: 'GovernmentService',
        authorities: [gov],
      })),
    },
  ]

  const toolboxes = [...ecommerceAttachments, ...sdkAttachments].map((a) => attachSeoToolbox(a, root))
  const tools = toolboxes.flatMap((tb) => tb.tools)
  const averageScore = Math.round(toolboxes.reduce((s, tb) => s + tb.audit.averageScore, 0) / toolboxes.length)
  const fullCoverage = toolboxes.every((tb) => tb.audit.fullCoverage && tb.sealed)
  const canonical = canonicalText({
    phase: 'ecommerce-seo-mcp',
    plugin: '@payloadcms/plugin-seo',
    ecommerce: '@payloadcms/plugin-ecommerce',
    toolboxes: toolboxes.map((t) => ({ toolbox: t.toolbox, address: t.address })),
  })
  const address = uuid(canonical)
  return {
    phase: 'ecommerce-seo-mcp' as const,
    plugin: '@payloadcms/plugin-seo' as const,
    ecommerce: '@payloadcms/plugin-ecommerce' as const,
    attachedEqualsToolbox: true as const,
    origin: root,
    count: toolboxes.length,
    toolboxNames: toolboxes.map((t) => t.toolbox),
    totalTools: tools.length,
    averageScore,
    fullCoverage,
    toolboxes,
    tools,
    address,
    handle: handleOf(address),
    sha256: hex(sha256(utf8(canonical))),
    sealed: seal(address).valid,
    standard: SDK_VOCABULARY,
    licence: LICENSE.spdx,
  }
}

/** Dispatch SEO-as-MCP queries: inspect attached ecommerce toolboxes, run a toolbox MCP tool, or attach SEO to any custom target. */
export const ecommerceSeoMcp = (ask: unknown, examples: readonly Example[], origin = 'https://qpu.uuidna.com') => {
  const root = trimTrailingSlashes(origin)
  if (ask && typeof ask === 'object' && 'attach' in ask) {
    const a = (ask as { attach: { target?: unknown; source?: SeoAttachment['source']; items?: readonly SeoItem[] } }).attach
    const target = typeof a?.target === 'string' && a.target.trim() ? a.target.trim() : 'custom'
    const items = Array.isArray(a?.items) ? a.items : []
    return attachSeoToolbox({ target, source: a?.source ?? 'custom', items }, root)
  }
  const obj = ask && typeof ask === 'object' ? (ask as { target?: unknown; tool?: unknown; id?: unknown; limit?: unknown; toolsOnly?: unknown }) : {}
  const limit = typeof obj.limit === 'number' && Number.isFinite(obj.limit) ? obj.limit : 12
  const all = ecommerceSeoToolboxes(examples, root, limit)
  if (obj.toolsOnly === true) {
    return {
      phase: 'seo-mcp-tools' as const,
      plugin: '@payloadcms/plugin-seo' as const,
      attachedEqualsToolbox: true as const,
      totalDocs: all.tools.length,
      docs: obj.target ? all.tools.filter((t) => t.toolbox === obj.target) : all.tools,
    }
  }
  const target = typeof ask === 'string' ? ask : typeof obj.target === 'string' ? obj.target : undefined
  if (!target) return all
  const tb = all.toolboxes.find((t) => t.toolbox === target)
  if (!tb) throw new Error(`seo target: ${all.toolboxNames.join(', ')}`)
  if (typeof obj.tool === 'string') {
    const op = obj.tool.split('_').at(-1)
    if (op === 'audit') return { phase: 'seo-audit' as const, toolbox: tb.toolbox, attachedTo: tb.attachedTo, audit: tb.audit, address: tb.address, sealed: tb.sealed }
    if (op === 'jsonld') return { phase: 'seo-jsonld' as const, toolbox: tb.toolbox, attachedTo: tb.attachedTo, jsonLd: tb.jsonLd, address: tb.address, sealed: tb.sealed }
    if (op === 'meta') {
      const rec = typeof obj.id === 'string' ? tb.records.find((r) => r.id === obj.id) : tb.records[0]
      if (!rec) throw new Error(`seo record: ${String(obj.id)}`)
      return { phase: 'seo-meta' as const, toolbox: tb.toolbox, attachedTo: tb.attachedTo, record: rec, address: tb.address, sealed: tb.sealed }
    }
    return { phase: 'seo-optimise' as const, toolbox: tb.toolbox, attachedTo: tb.attachedTo, optimised: tb.audit.optimised, records: tb.records, address: tb.address, sealed: tb.sealed }
  }
  return tb
}

/** Summarise combinatorial Monograph OG and Relations OG blocks, 14-witness tracking, and CNSA 2.0 compliance for any SEO record. */
export const organicOgBlocksSummaryFor = (
  rec: { id: string; path: string; meta: SeoMeta },
  origin = 'https://qpu.uuidna.com',
) => ({
  id: rec.id,
  handle: handleOf(rec.id),
  path: rec.path,
  canonical: rec.meta.canonical,
  ogType: rec.meta.og.type,
  blockTypes: ['monograph-og', 'relations-og'] as const,
  witnessFaces: 14 as const,
  cnsaStandard: 'NSA-CNSA-2.0' as const,
  surfaces: ['lexical', 'frontend', 'search', 'search-connected-chat'] as const,
  relatedCount: rec.meta.relatedLinks.length,
  origin: trimTrailingSlashes(origin),
})

export type ExternalUxAnchorSpec = {
  url: string
  coversInternalPaths: readonly string[]
  witnessFace?: number
  authority?: string
}

const normalizeInternalRoute = (p: string): string => {
  const trimmed = p.trim()
  const prefixed = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  const clean = trimTrailingSlashes(prefixed)
  return clean || '/'
}

/** Verify whether external UX anchor links completely cover all canonical internal routes, measuring exponential 2^k * m * 14 SEO surface growth. */
export const assessExternalLinkCompleteness = (
  internalPaths: readonly string[],
  externalAnchors: readonly ExternalUxAnchorSpec[],
) => {
  const normalizedInternal = [...new Set(internalPaths.map(normalizeInternalRoute))]
  const internalSet = new Set(normalizedInternal)
  const coveredSet = new Set<string>()
  const validExternalUrls: string[] = []
  const invalidExternalUrls: string[] = []
  const orphanExternalUrls: string[] = []

  for (const anchor of externalAnchors) {
    let parsed: URL | null = null
    try {
      parsed = new URL(anchor.url)
    } catch {
      parsed = null
    }
    if (!parsed || parsed.protocol !== 'https:') {
      invalidExternalUrls.push(String(anchor.url))
      continue
    }
    const normCovers = [...new Set(anchor.coversInternalPaths.map(normalizeInternalRoute))].filter((p) => internalSet.has(p))
    if (normCovers.length === 0) {
      orphanExternalUrls.push(anchor.url)
      continue
    }
    validExternalUrls.push(anchor.url)
    for (const p of normCovers) coveredSet.add(p)
  }

  const coveredInternalPaths = normalizedInternal.filter((p) => coveredSet.has(p))
  const uncoveredInternalPaths = normalizedInternal.filter((p) => !coveredSet.has(p))
  const internalRouteCount = normalizedInternal.length
  const externalAnchorCount = validExternalUrls.length
  const witnessFaces = 14
  const internalCoverageRatio = internalRouteCount === 0 ? 1 : Number((coveredInternalPaths.length / internalRouteCount).toFixed(4))
  const externalLinksComplete = Boolean(
    externalAnchorCount > 0
    && uncoveredInternalPaths.length === 0
    && orphanExternalUrls.length === 0
    && invalidExternalUrls.length === 0
    && internalCoverageRatio === 1,
  )
  const subsetCount = BigInt(1) << BigInt(Math.min(64, externalAnchorCount))
  const exactCombinatorialExperienceStates = subsetCount * BigInt(Math.max(1, internalRouteCount)) * BigInt(witnessFaces)
  const linearBaseline = BigInt(externalAnchorCount * Math.max(1, internalRouteCount))
  const exponentialGrowthOverLinear = externalAnchorCount >= 2 && exactCombinatorialExperienceStates > linearBaseline

  return {
    internalRouteCount,
    externalAnchorCount,
    coveredInternalCount: coveredInternalPaths.length,
    uncoveredInternalCount: uncoveredInternalPaths.length,
    coveredInternalPaths,
    uncoveredInternalPaths,
    orphanExternalUrls,
    invalidExternalUrls,
    validExternalUrls,
    internalCoverageRatio,
    externalLinksComplete,
    witnessFaces,
    combinatorialSubsetExponent: externalAnchorCount,
    exponentialSurfaceFormula: '2^k * m * 14',
    exactCombinatorialExperienceStatesStr: exactCombinatorialExperienceStates.toString(),
    linearBaselineStr: linearBaseline.toString(),
    exponentialGrowthOverLinear,
    theorem: 'textbook_cuboctahedron_faces' as const,
  }
}
