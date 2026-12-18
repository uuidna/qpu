// The billing toolbox: Stripe per tenant, pure, each op as the stripe tool's description states it. Every scenario between tenants is an entry
// and a rule, never a special case: the same licence at another domain, a refund after a grant, a dispute, a renewal, a replayed event, a wrong
// tenant's signature.
import { UUID_SHAPE } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { defineTool, isObj, createChecks, unlimited, answerText, type Toolbox } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { hmacSha256, utf8, hex, sameHex, sha256 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { digitalRoot, trinityFor } from '../../../../../../../../9/d/1/0/1/4/3/9/index.ts'
import { uuid, uuidParts, canonicalText, aspects, compositions, composition, seal, verify, channel, uuidFromParts } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { LICENSE, PRECEDENCE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { createVerifyRequests, readAnswer } from '../../../../../../../../d/e/5/c/7/c/2/a/index.ts'
import { flowWidget } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'
import { diffMembers, listRemedies, GENERATOR_REMEDIES } from '../../../../../../../../5/b/3/0/7/9/e/2/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { seconds } from '../../../../../../../../clock/index.ts'
import { handleOfBytes } from '../../../../../../../../e/3/3/2/3/2/9/c/index.ts'
import { ISO } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'

type Checkout = { tenant: string; host: string; subject: string; domains: string[]; mode: 'payment' | 'subscription'; price?: string; amount?: number; currency: string; successUrl: string; cancelUrl: string; customerEmail?: string }
type StripeEvent = { id: string; type: string; created?: number; data?: { object?: Record<string, unknown> } }
type Plan = { method: 'POST'; url: string; headers: Record<string, string>; form: Record<string, string>; secret: string }
type LicenceEntry = { id: string; kind: 'licence'; from: string; body: { event: string; type: string; state: 'granted' | 'renewed' | 'changed' | 'revoked' | 'disputed' | 'failed' | 'noted'; subject: string; tenant: string; domains: string[]; product: string | null; variant: string | null; quantity: number | null; customer: string | null; amount: number | null; currency: string | null; at: number; licence: string; terms: string }; links: string[] }

/** The QPU as a product with its variants: what is sold, by what unit, on what interval; a tenant may price each variant in its own
 * currency. The a432 harmonic default stays free under attribution; the author's licence terms ride on every product. */
type Variant = { product: string; variant: string; sku?: string; unit: 'domain' | 'tenant' | 'seat' | 'thousand-calls' | 'million-readings' | 'thousand-copies' | 'platform' | 'none'; interval: 'month' | 'year' | 'once' | 'metered'; amounts: Record<string, number>; domains: '*' | 'named'; description: string }
export const CATALOGUE = TABLES.CATALOGUE as readonly Variant[]
/** The nine capability plugins as three trinities (content, discovery, platform): a 3×3 organisation that refactors the taxonomy into threes. */
const objs = (description: string) => ({ type: 'array' as const, items: { type: 'object' as const }, description })
export const PLUGIN_TRINITIES = { content: ['lexical', 'nested-docs', 'seo'], discovery: ['search', 'redirects', 'form-builder'], platform: ['multi-tenant', 'ecommerce', 'mcp'] } as const
const PLUGIN_CAPABILITIES = [...PLUGIN_TRINITIES.content, ...PLUGIN_TRINITIES.discovery, ...PLUGIN_TRINITIES.platform] as const
/** Each plugin in or out is 2^9 = 512. Plugins that share a trinity collide, so the combinations that remain are one bit per trinity. */
export const PLUGIN_SPACE = 1 << PLUGIN_CAPABILITIES.length
/** Canonical 10-stage Payload plugin automation mesh bit ordering (2^10 = 1024 combinations, bitmask 0..1023). */
export const PLUGIN_MESH_STAGE_ORDER = [
  'nested-docs',
  'redirects',
  'seo',
  'form-builder',
  'import-export',
  'search',
  'sentry',
  'stripe',
  'multi-tenant',
  'richtext-lexical',
] as const
export type PluginMeshStageId = (typeof PLUGIN_MESH_STAGE_ORDER)[number]
export const PLUGIN_MESH_SPACE = 1 << PLUGIN_MESH_STAGE_ORDER.length
export const PLUGIN_MESH_MAX_MASK = PLUGIN_MESH_SPACE - 1
export const PLUGIN_MESH_PACKAGE_MAP: Readonly<Record<PluginMeshStageId, string>> = {
  'nested-docs': '@payloadcms/plugin-nested-docs',
  redirects: '@payloadcms/plugin-redirects',
  seo: '@payloadcms/plugin-seo',
  'form-builder': '@payloadcms/plugin-form-builder',
  'import-export': '@payloadcms/plugin-import-export',
  search: '@payloadcms/plugin-search',
  sentry: '@payloadcms/plugin-sentry',
  stripe: '@payloadcms/plugin-stripe',
  'multi-tenant': '@payloadcms/plugin-multi-tenant',
  'richtext-lexical': '@payloadcms/richtext-lexical',
}
const PACKAGE_TO_STAGE = Object.fromEntries(Object.entries(PLUGIN_MESH_PACKAGE_MAP).map(([id, pkg]) => [pkg, id as PluginMeshStageId])) as Readonly<Record<string, PluginMeshStageId>>
export const encodePluginMask = (selection: readonly string[]): number => {
  let mask = 0
  for (const raw of selection) {
    const key = raw.trim()
    const stageId = (PLUGIN_MESH_STAGE_ORDER as readonly string[]).includes(key) ? (key as PluginMeshStageId) : PACKAGE_TO_STAGE[key]
    if (!stageId) throw new Error(`unknown-plugin-stage:${raw}`)
    const bit = PLUGIN_MESH_STAGE_ORDER.indexOf(stageId)
    mask |= 1 << bit
  }
  return mask
}
export const decodePluginMask = (mask: number): PluginMeshStageId[] => {
  if (!Number.isInteger(mask) || mask < 0 || mask > PLUGIN_MESH_MAX_MASK) {
    throw new Error(`invalid-plugin-mask:${mask}`)
  }
  return PLUGIN_MESH_STAGE_ORDER.filter((_, bit) => (mask & (1 << bit)) !== 0)
}
const trinityNames = () => Object.keys(PLUGIN_TRINITIES) as (keyof typeof PLUGIN_TRINITIES)[]
const mergedOf = (index: number) => {
  const names = trinityNames()
  const bits = composition(names.map(() => 2), BigInt(index))
  const trinities = names.filter((_, k) => bits[k] === 1)
  const on = trinities.flatMap((name) => [...PLUGIN_TRINITIES[name]])
  return { trinities, on }
}
/** The collided combinations. A trinity is on or off together, because the plugins that share it are one subject. The most effective carries every plugin. Nothing is stored. */
export const combinationVariants = (base: Record<string, number> = { eur: 900, usd: 900, bgn: 1800 }): (Variant & { plugins: number; most: boolean })[] => {
  const names = trinityNames()
  const count = Number(compositions(names.map(() => 2)))
  return Array.from({ length: count }, (_, i) => {
    const { trinities, on } = mergedOf(i)
    const sku = channel(uuid(`qpu-combination\n${i}`)).sku
    const most = on.length === PLUGIN_CAPABILITIES.length
    return { product: 'qpu-combination', variant: `c${i}`, sku, unit: 'tenant' as const, interval: 'month' as const, amounts: Object.fromEntries(Object.entries(base).map(([c, a]) => [c, a * on.length])), domains: 'named' as const, plugins: on.length, most, description: `combination ${i} (${sku}): ${on.length ? on.join(' + ') : 'the base app, no plugin'} — ${on.length} of ${PLUGIN_CAPABILITIES.length} across ${trinities.length ? trinities.join('/') : 'no'} trinit${trinities.length === 1 ? 'y' : 'ies'}` }
  })
}
/** The Stripe product and price objects a tenant's catalogue needs, as the forms Stripe takes; the tenant's key sends them. */
const createCatalogue = (tenant: string, currencies: readonly string[] = ['eur']) => {
  // every product ISO-classified, inline and computed: UNSPSC 43230000 (software), ISO/IEC 19770 (software asset management) for the licence,
  // priced in ISO 4217 and dated ISO 8601, and the open standards the service itself implements — so a catalogue item is standardised goods, not just a price
  const sku = (text: string) => channel(uuid(text)).sku
  const products = [...new Set(CATALOGUE.map((v) => v.product))].map((product) => ({ form: { name: `QPU ${product.replace(/^qpu-/, '')}`, 'metadata[product]': product, 'metadata[sku]': sku(product), 'metadata[tenant]': tenant, 'metadata[licence]': LICENSE.address, 'metadata[unspsc]': '43230000', 'metadata[iso]': PROSE.quantumProcessingToolboxesBilling_s4, 'metadata[implements]': PROSE.quantumProcessingToolboxesBilling_s5, description: CATALOGUE.find((v) => v.product === product)!.description } }))
  const prices: { form: Record<string, string> }[] = CATALOGUE.flatMap((v) => currencies.filter((c) => c in v.amounts).map((currency) => ({ form: { product_data: `QPU ${v.product.replace(/^qpu-/, '')}`, currency, unit_amount: String(v.amounts[currency]), 'metadata[product]': v.product, 'metadata[variant]': v.variant, 'metadata[sku]': sku(`${v.product}\n${v.variant}`), 'metadata[unit]': v.unit, 'metadata[tenant]': tenant, 'metadata[domains]': v.domains, ...(v.interval === 'month' || v.interval === 'year' ? { 'recurring[interval]': v.interval } : v.interval === 'metered' ? { 'recurring[interval]': 'month', 'recurring[usage_type]': 'metered' } : {}) } })))
  return { products, prices, secret: SECRET_OF(tenant) }
}
/** Metered usage from the docket: the receipts of a subject in a period, as the usage record Stripe takes (per thousand calls). */
const getUsage = (entries: readonly { kind?: string; from?: string; body?: { subject?: string; calls?: number }; date?: string }[], subject: string, from: number, to: number) => {
  const calls = entries.filter((e) => e.kind === 'usage' && e.body?.subject === subject && e.date && Date.parse(e.date) / 1000 >= from && Date.parse(e.date) / 1000 < to).reduce((n, e) => n + (e.body?.calls ?? 0), 0)
  const thousands = Math.ceil(calls / 1000)
  return { calls, thousands, form: { quantity: String(thousands), timestamp: String(to), action: 'set' } }
}
/** The author's compensation: the net of every balance transaction (Stripe's own fee figures, never assumed) by product and variant. */
const settleTransactions = (transactions: readonly { id: string; net: number; fee: number; amount: number; currency: string; product?: string; variant?: string; tenant?: string }[]) => {
  const sum = (k: 'amount' | 'fee' | 'net') => transactions.reduce<Record<string, number>>((acc, t) => ({ ...acc, [t.currency]: (acc[t.currency] ?? 0) + t[k] }), {})
  const by = (k: 'product' | 'tenant') => transactions.reduce<Record<string, number>>((acc, t) => ({ ...acc, [`${t[k] ?? 'unknown'}:${t.currency}`]: (acc[`${t[k] ?? 'unknown'}:${t.currency}`] ?? 0) + t.net }), {})
  const body = { gross: sum('amount'), fees: sum('fee'), net: sum('net'), byProduct: by('product'), byTenant: by('tenant'), transactions: transactions.map((t) => t.id).sort(), author: LICENSE.author, licence: LICENSE.address }
  return { ...body, transactions: transactions.length, entry: { id: uuid(`settlement${JSON.stringify(body)}`), kind: 'settlement', body } }
}
const SECRET_OF = (tenant: string) => `STRIPE_SECRET_KEY_${tenant.toUpperCase()}`
const arr = (x: unknown): any[] => (Array.isArray(x) ? x : [])
/** The royalty ratio, one table value: 2 coins of every 110 of a fee, a level (royalty). */
const ROYALTY = { num: 2n, den: 110n }

/** The checkout session request, as Stripe's API takes it (form-encoded), with the licence in the metadata so the webhook carries it back. */
const planCheckout = (c: Checkout): Plan => {
  const form: Record<string, string> = {
    mode: c.mode, success_url: c.successUrl, cancel_url: c.cancelUrl,
    'metadata[tenant]': c.tenant, 'metadata[host]': c.host, 'metadata[subject]': c.subject, 'metadata[domains]': c.domains.join(','), 'metadata[licence]': LICENSE.address,
    ...(c.customerEmail ? { customer_email: c.customerEmail } : {}),
    ...(c.price ? { 'line_items[0][price]': c.price } : { 'line_items[0][price_data][currency]': c.currency, 'line_items[0][price_data][unit_amount]': String(c.amount ?? 0), 'line_items[0][price_data][product_data][name]': proseFill(PROSE.quantumProcessingToolboxesBilling_s6, c.subject, c.domains.join(', ')), ...(c.mode === 'subscription' ? { 'line_items[0][price_data][recurring][interval]': 'year' } : {}) }),
    'line_items[0][quantity]': '1',
  }
  return { method: 'POST', url: 'https://api.stripe.com/v1/checkout/sessions', headers: { 'content-type': 'application/x-www-form-urlencoded', 'idempotency-key': uuid(`checkout${JSON.stringify(c)}`) }, form, secret: SECRET_OF(c.tenant) }
}

/** Stripe's signature scheme: `t=<timestamp>,v1=<hmac>`; the signed payload is `<timestamp>.<body>`; the tenant's secret signs. */
const signStripe = (secret: string, timestamp: number, payload: string): string => `t=${timestamp},v1=${hex(hmacSha256(utf8(secret), utf8(`${timestamp}.${payload}`)))}`
const verifySignature = (secret: string, header: string, payload: string, now: number, toleranceSeconds = 300) => {
  const parts = Object.fromEntries(header.split(',').map((p) => p.trim().split('=') as [string, string]))
  const t = Number(parts.t); const v1 = parts.v1
  if (!Number.isFinite(t) || !v1) return { valid: false, why: PROSE.quantumProcessingToolboxesBilling_s143, timestamp: null }
  if (Math.abs(now - t) > toleranceSeconds) return { valid: false, why: proseFill(PROSE.quantumProcessingToolboxesBilling_why7, t, toleranceSeconds, now), timestamp: t }
  const expected = hex(hmacSha256(utf8(secret), utf8(`${t}.${payload}`)))
  return sameHex(expected, v1) ? { valid: true, why: PROSE.quantumProcessingToolboxesBilling_why8, timestamp: t } : { valid: false, why: PROSE.quantumProcessingToolboxesBilling_why9, timestamp: t }
}

/** Every Stripe event this surface understands, read into the state it means for the licence. */
const STATE_OF = TABLES.STATE_OF as unknown as Record<string, LicenceEntry['body']['state']>
/** The first alternative field of the type, else null: never guessed. */
const first = <T>(type: string, ...xs: unknown[]) => (xs.find((x) => typeof x === type) ?? null) as T | null
/** One idempotent entry per event: the same event again gives the same address, and the docket says duplicate. */
const toLicenceEntry = (tenant: string, event: StripeEvent, earlier: readonly LicenceEntry[] = []): LicenceEntry => {
  const previous = earlier.filter((p) => p && p.body) // a row without its body cannot be read; it is skipped, never guessed
  const o = (event.data?.object ?? {}) as Record<string, unknown>
  const meta = (o.metadata ?? {}) as Record<string, string>
  const subject = meta.subject ?? String(o.subscription ?? o.payment_intent ?? o.customer ?? 'unknown')
  const domains = meta.domains ? meta.domains.split(',') : previous.find((p) => p.body.subject === subject)?.body.domains ?? [tenant]
  const state = STATE_OF[event.type] ?? 'noted'
  const grants = previous.filter((p) => p.body.subject === subject && (p.body.state === 'granted' || p.body.state === 'renewed')).map((p) => p.id)
  const item = ((o.items as { data?: Record<string, unknown>[] } | undefined)?.data?.[0] ?? (o.lines as { data?: Record<string, unknown>[] } | undefined)?.data?.[0]) as Record<string, unknown> | undefined
  const price = (item?.price ?? o.price) as { metadata?: Record<string, string> } | undefined
  const pm = price?.metadata ?? {}
  const lastKnown = previous.filter((p) => p.body.subject === subject).at(-1)?.body
  const body: LicenceEntry['body'] = { event: event.id, type: event.type, state, subject, tenant, domains, product: meta.product ?? pm.product ?? lastKnown?.product ?? null, variant: meta.variant ?? pm.variant ?? lastKnown?.variant ?? null, quantity: first<number>('number', item?.quantity, o.quantity), customer: first<string>('string', o.customer, o.customer_email), amount: first<number>('number', o.amount_total, o.amount, o.amount_paid), currency: first<string>('string', o.currency), at: event.created ?? 0, licence: LICENSE.address, terms: LICENSE.terms }
  return { id: uuid(`stripe-event${event.id}`), kind: 'licence', from: `stripe:${tenant}`, body, links: ['revoked', 'disputed', 'renewed', 'changed'].includes(state) ? grants : [] }
}
/** The licence state of a subject at a domain, from its entries in order: the last word wins; a domain outside the licence is unlicensed. */
const licenceState = (entries: readonly LicenceEntry[], subject: string, domain: string, now: number): { state: 'licensed' | 'unlicensed' | 'disputed'; why: string; since: number | null; entries: number; product?: string | null; variant?: string | null; quantity?: number | null } => {
  const mine = entries.filter((e) => e && e.body && e.body.subject === subject).sort((a, b) => a.body.at - b.body.at)
  if (!mine.length) return { state: 'unlicensed', why: proseFill(PROSE.quantumProcessingToolboxesBilling_why10, subject), since: null, entries: 0 }
  const last = mine.at(-1)!
  if (!last.body.domains.includes(domain) && !last.body.domains.includes('*')) return { state: 'unlicensed', why: proseFill(PROSE.quantumProcessingToolboxesBilling_why11, subject, last.body.domains.join(', '), domain), since: null, entries: mine.length }
  if (last.body.state === 'disputed') return { state: 'disputed', why: proseFill(PROSE.quantumProcessingToolboxesBilling_why12, subject, last.body.at), since: last.body.at, entries: mine.length }
  if (last.body.state === 'revoked' || last.body.state === 'failed') return { state: 'unlicensed', why: `${last.body.type} at ${last.body.at}: the licence of ${subject} ended`, since: null, entries: mine.length }
  const granted = mine.find((e) => e.body.state === 'granted')
  return { state: 'licensed', product: last.body.product, variant: last.body.variant, quantity: last.body.quantity, why: `${last.body.type} at ${last.body.at}${now > last.body.at + 366 * 86400 && last.body.type !== 'checkout.session.completed' ? PROSE.quantumProcessingToolboxesBilling_s13 : ''}`, since: granted?.body.at ?? last.body.at, entries: mine.length }
}

const stripe = defineTool('billing', {
  name: 'stripe',
  description: PROSE.quantumProcessingToolboxesBilling_description14,
  inputSchema: { type: 'object', properties: { op: { type: 'string', enum: ['plan', 'webhook', 'state', 'catalogue', 'usage', 'settle', 'usecases', 'fusion', 'ledger'] }, currency: { type: 'string', enum: ['eur', 'usd', 'bgn'], description: PROSE.quantumProcessingToolboxesBilling_description15 }, calls: objs(PROSE.quantumProcessingToolboxesBilling_s16), settled: objs(PROSE.quantumProcessingToolboxesBilling_s17), journal: objs(PROSE.quantumProcessingToolboxesBilling_s18), mint: { type: 'array', description: PROSE.quantumProcessingToolboxesBilling_description19 }, ideas: objs(PROSE.quantumProcessingToolboxesBilling_s20), royalty: { type: 'object', description: proseFill(PROSE.quantumProcessingToolboxesBilling_description21, ROYALTY.num, ROYALTY.den) }, tools: { type: 'array', items: { type: 'string' }, description: PROSE.quantumProcessingToolboxesBilling_description22 }, currencies: { type: 'array', items: { type: 'string' } }, from: { type: 'integer' }, to: { type: 'integer' }, transactions: objs(PROSE.quantumProcessingToolboxesBilling_s23), tenant: { type: 'string' }, host: { type: 'string' }, checkout: { type: 'object', description: PROSE.quantumProcessingToolboxesBilling_description24 }, payload: { type: 'string', description: 'webhook: the raw body' }, signature: { type: 'string', description: PROSE.quantumProcessingToolboxesBilling_description25 }, secret: { type: 'string', description: PROSE.quantumProcessingToolboxesBilling_description26 }, now: { type: 'integer', description: PROSE.quantumProcessingToolboxesBilling_description27 }, entries: objs(PROSE.quantumProcessingToolboxesBilling_s28), subject: { type: 'string' }, domain: { type: 'string' } } },
  run: (args, ctx) => {
    if (args.op === undefined && args.subject === undefined && args.checkout === undefined && args.payload === undefined && args.entries === undefined && args.transactions === undefined && args.calls === undefined && args.tools === undefined && args.paths === undefined && args.journal === undefined && args.mint === undefined && args.ideas === undefined && args.royalty === undefined && args.currencies === undefined && args.costs === undefined) return unlimited() as never
    const op = String(args.op ?? 'state'); const host = String(args.tenant ?? 'local'); const now = seconds(typeof args.now === 'number' ? args.now : undefined)
    const entries = arr(args.entries) as LicenceEntry[]
    if (op === 'plan') {
      const c = (args.checkout ?? {}) as Partial<Checkout>
      if (!c.subject || !c.successUrl || !c.cancelUrl) throw new Error(PROSE.quantumProcessingToolboxesBilling_s29)
      const plan = planCheckout({ tenant: host, host: String(args.host ?? host), subject: c.subject, domains: c.domains?.length ? c.domains : [String(args.host ?? host)], mode: c.mode ?? 'payment', price: c.price, amount: c.amount, currency: c.currency ?? 'eur', successUrl: c.successUrl, cancelUrl: c.cancelUrl, customerEmail: c.customerEmail })
      return { op, tenant: host, secret: plan.secret, url: plan.url, fields: Object.keys(plan.form).length, plan, procedure: proseFill(PROSE.quantumProcessingToolboxesBilling_procedure30, plan.url, plan.secret) }
    }
    if (op === 'webhook') {
      if (typeof args.payload !== 'string' || typeof args.signature !== 'string' || typeof args.secret !== 'string') throw new Error(PROSE.quantumProcessingToolboxesBilling_s31)
      const v = verifySignature(args.secret, args.signature, args.payload, now)
      if (!v.valid) return { op, tenant: host, valid: false, why: v.why, timestamp: v.timestamp, entry: null, lead: { id: `stripe-webhook-refused-${host}`, statement: `a webhook at tenant ${host} was refused: ${v.why}`, status: 'open', reason: PROSE.quantumProcessingToolboxesBilling_reason32 } }
      let event: StripeEvent
      try { event = JSON.parse(args.payload) } catch { return { op, tenant: host, valid: true, why: PROSE.quantumProcessingToolboxesBilling_why33, entry: null } }
      const entry = toLicenceEntry(host, event, entries)
      const duplicate = entries.some((e) => e.id === entry.id)
      return { op, tenant: host, valid: true, why: v.why, event: event.id, type: event.type, state: entry.body.state, duplicate, entry, procedure: duplicate ? PROSE.quantumProcessingToolboxesBilling_s34 : proseFill(PROSE.quantumProcessingToolboxesBilling_s35, host) }
    }
    if (op === 'state') {
      if (typeof args.subject !== 'string') throw new Error('state needs subject')
      const domain = String(args.domain ?? args.host ?? host)
      return { op, tenant: host, subject: args.subject, domain, ...licenceState(entries, args.subject, domain, now) }
    }
    if (op === 'usecases') return listStripeUseCases(arr(args.paths).map(String))
    if (op === 'ledger') return { op: 'ledger' as const, ...createLedger(arr(args.calls), arr(args.settled), (['eur', 'usd', 'bgn'] as const).find((c) => c === args.currency) ?? 'eur'), ...(args.journal ? { journal: arr(args.journal).map(balance) } : {}), ...(args.mint ? { mint: mintWitnessCoins(arr(args.mint)) } : {}), ...(args.ideas ? { ideas: arr(args.ideas).map(contribution) } : {}), ...(isObj(args.royalty) ? { royalty: royalty(args.royalty.fee, arr(args.royalty.chain), undefined, String(args.royalty.trade ?? 'trade')) } : {}) } as never
    if (op === 'fusion') { const tools = arr(args.tools).map(String); const rows = tools.map((t) => fuseCall(t)); return { op: 'fusion', tools: rows, coins: rows.filter((r) => r.side === 'coin').length, coils: rows.filter((r) => r.side === 'coil').length, algebra: ALGEBRA_TOOLS, enforced: PROSE.quantumProcessingToolboxesBilling_enforced36, theorems: ['textbook_free_or_coil', 'textbook_double_torus'] } }
    if (op === 'catalogue') { const c = createCatalogue(host, Array.isArray(args.currencies) ? args.currencies.map(String) : ['eur', 'usd', 'bgn']); const combos = combinationVariants(); const most = combos.find((row) => row.most) ?? combos[combos.length - 1]!; return { op, tenant: host, margins: listMargins(isObj(args.costs) ? args.costs as Record<string, number> : {}), products: c.products.length, prices: c.prices.length, variants: CATALOGUE.length, combinations: { product: 'qpu-combination', space: PLUGIN_SPACE, meshSpace: PLUGIN_MESH_SPACE, meshStages: [...PLUGIN_MESH_STAGE_ORDER], variants: combos.length, trinities: Object.keys(PLUGIN_TRINITIES), sample: most, most, says: proseFill(PROSE.quantumProcessingToolboxesBilling_says37, PLUGIN_SPACE, combos.length) }, secret: c.secret, catalogue: CATALOGUE, forms: c, procedure: proseFill(PROSE.quantumProcessingToolboxesBilling_procedure38, c.secret) } }
    if (op === 'usage') { if (typeof args.subject !== 'string') throw new Error('usage needs subject'); const u = getUsage(entries as never, args.subject, Number(args.from ?? 0), Number(args.to ?? now)); return { op, tenant: host, subject: args.subject, ...u, procedure: PROSE.quantumProcessingToolboxesBilling_procedure39 } }
    if (op === 'settle') { const st = settleTransactions(arr(args.transactions)); return { op, tenant: host, ...st, procedure: PROSE.quantumProcessingToolboxesBilling_procedure40 } }
    throw new Error(proseFill(PROSE.quantumProcessingToolboxesBilling_s41, op))
  },
  widget: flowWidget,
})

const SECRET = 'whsec_test_secret_of_tenant_psg'
const EVENT = (id: string, type: string, created: number, object: Record<string, unknown>) => JSON.stringify({ id, type, created, data: { object } })
const COMPLETED = EVENT('evt_1', 'checkout.session.completed', 1_700_000_000, { customer: 'cus_1', amount_total: 43200, currency: 'eur', metadata: { tenant: 'psg', subject: 'acme', domains: 'qpu.psg.bg,qpu.uuidna.com' } })

/** Every free currency rate API found (2026-10-26), all EUR-based and daily: the day is the real time of a reference rate, an intraday rate a paid
 *  provider's door, a lead. Fetched by the currency step and the wave; parsed here, pure. */
export const RATE_SOURCES = TABLES.RATE_SOURCES as readonly { id: string; name: string; url: string; format: 'xml-ecb' | 'json-frankfurter' | 'xml-bnb' | 'json-er-api' | 'json-fawazahmed'; cadence: string; terms: string }[]
/** Legal conversion rates: a currency replaced by the euro converts at its fixed rate forever (Bulgaria: 1 EUR = 1.95583 BGN, euro adopted 2026-01-01). */
const PEGS: Readonly<Record<string, { perEur: number; since: string; says: string }>> = { BGN: { perEur: 1.95583, since: '2026-01-01', says: PROSE.quantumProcessingToolboxesBilling_says42 } }
/** The currency a domain prices in, by its top-level domain; a tenant prices in its own. */
export const DOMAIN_CURRENCY: Readonly<Record<string, string>> = { bg: 'EUR', eu: 'EUR', de: 'EUR', fr: 'EUR', it: 'EUR', es: 'EUR', nl: 'EUR', at: 'EUR', com: 'USD', us: 'USD', uk: 'GBP', ch: 'CHF', jp: 'JPY', dev: 'USD', workers: 'USD' }
/** The pure algebraic formulas, free under attribution (the a432 harmonic default): the core's algebra over a UUID (fold, presentation, stream), the stylesheet
 *  from the key 432, the seal arithmetic a UUID verifies by, the register's integer identities. Every other call is covered by the licence. */
export const ALGEBRA_TOOLS: readonly string[] = ['css', 'fold', 'verify', 'clay']
/** Cloudflare's free tiers as its pricing pages state them (each with its page, to verify there): what the Payload app over OpenNext and the
 *  Worker may use a day without a bill; beyond any of them the Workers Paid plan, whose base is the minimum bill. */
const CLOUDFLARE_FREE = TABLES.CLOUDFLARE_FREE
const WORKERS_PAID_BASE_USD_CENTS = 500
export type CloudflareUsage = Partial<Record<keyof typeof CLOUDFLARE_FREE, number>>
/** The minimum bill of existing and computing: zero while every measured use stays within its free tier, else the paid plan's base a month;
 *  against it the cheapest licence of the catalogue a month, so the margin of the quantum framework is the licence less the bill. */
export const billCloudflare = (usage: CloudflareUsage, currency = 'eur') => {
  const measured = (Object.keys(CLOUDFLARE_FREE) as (keyof typeof CLOUDFLARE_FREE)[]).filter((k) => typeof usage[k] === 'number')
  const over = measured.filter((k) => usage[k]! > CLOUDFLARE_FREE[k].limit)
  const monthlyCents = over.length ? WORKERS_PAID_BASE_USD_CENTS : 0
  const paid = CATALOGUE.filter((v) => (v.amounts[currency] ?? 0) > 0 && (v.interval === 'month' || v.interval === 'year'))
  const cheapest = paid.map((v) => ({ product: v.product, variant: v.variant, perMonth: Math.round((v.amounts[currency] ?? 0) / (v.interval === 'year' ? 12 : 1)) })).sort((a, b) => a.perMonth - b.perMonth)[0] ?? null
  return { plan: over.length ? 'workers-paid' : 'free', over, measured: measured.length, of: Object.keys(CLOUDFLARE_FREE).length, monthlyCents, currency: over.length ? 'usd' : currency, cheapestLicence: cheapest, marginPerMonth: cheapest ? cheapest.perMonth - monthlyCents : null, covered: cheapest ? cheapest.perMonth >= monthlyCents : false, pages: [...new Set(Object.values(CLOUDFLARE_FREE).map((x) => x.page))], theorem: 'textbook_bill_covered', says: over.length ? proseFill(PROSE.quantumProcessingToolboxesBilling_s43, over.join(', '), monthlyCents / 100) : proseFill(PROSE.quantumProcessingToolboxesBilling_s44, measured.length, Object.keys(CLOUDFLARE_FREE).length) }
}
/** A call is a coin when it stays in the pure algebra (a tool of the algebra, or the textbook asked only for one theorem), else a coil covered by
 *  the licence: licensing by architecture, as the stripe-fusion example shows (textbook_double_torus). */
const isCoinCall = (tool: string, args?: Record<string, unknown>) => ALGEBRA_TOOLS.includes(tool) || (tool === 'textbook' && !!args && Object.keys(args).length > 0 && Object.keys(args).every((k) => k === 'theorem'))
export const fuseCall = (tool: string, args?: Record<string, unknown>) => { const coin = isCoinCall(tool, args); return { tool, side: (coin ? 'coin' : 'coil') as 'coin' | 'coil', crossing: coin ? PROSE.quantumProcessingToolboxesBilling_s45 : PROSE.quantumProcessingToolboxesBilling_s46, licence: coin ? PROSE.quantumProcessingToolboxesBilling_s47 : PROSE.quantumProcessingToolboxesBilling_s48, back: PROSE.quantumProcessingToolboxesBilling_back49, theorem: 'textbook_free_or_coil' } }
/** The coins of a call, booked before it runs. One request coin, and a coil when the call leaves the algebra. Tokens stay 0: no answer exists yet, so none can be read off prose that has not been written (textbook_coins_coils_balanced). A turn with no call books nothing. */
export const accountCoins = (tool?: string, args?: Record<string, unknown>) => {
  if (!tool) return { advance: true as const, before: true as const, tool: null, side: null, coins: 0 as const, coils: 0 as const, tokens: 0 as const, debits: 0, credits: 0, balanced: true as const, hallucination: false as const, theorem: 'textbook_coins_coils_balanced' as const }
  const side = fuseCall(tool, args).side
  const coins = 1, coils = side === 'coil' ? 1 : 0, debits = coins + coils, credits = debits
  return { advance: true as const, before: true as const, tool, side, coins, coils, tokens: 0 as const, debits, credits, balanced: debits === credits, hallucination: false as const, theorem: 'textbook_coins_coils_balanced' as const }
}
const utf8ByteLength = (text: string): number => {
  let n = 0
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i)
    if (c < 0x80) n += 1
    else if (c < 0x800) n += 2
    else if (c >= 0xd800 && c <= 0xdbff && i + 1 < text.length) {
      const next = text.charCodeAt(i + 1)
      if (next >= 0xdc00 && next <= 0xdfff) { n += 4; i += 1 } else n += 3
    } else n += 3
  }
  return n
}
/** Eight bits to a byte is the handle (8 hex, the byte count). The program and the params are the rest of the content's own UUID, stamped into that same address. The version and variant nibbles stay the stamp. */
export const accountBytes = (input: readonly string[] | number) => {
  const texts = typeof input === 'number' ? [String(input)] : input
  const bytes = typeof input === 'number' ? Math.max(0, Math.floor(input)) : texts.reduce((n, text) => n + utf8ByteLength(text), 0)
  const bits = bytes * 8
  const handle = handleOfBytes(bytes)
  const content = channel(uuidParts(texts, '\0'))
  const address = uuidFromParts(handle, content.program, content.tail)
  const reading = channel(address)
  const holds = reading.handle === handle && reading.sku === handle && BigInt(`0x${reading.handle}`) === (BigInt(bytes) & 0xffffffffn) && reading.program.join() === content.program.join() && reading.tail === content.tail && seal(address).valid && bits === bytes * 8
  const line = { debit: 'usage:bytes', credit: 'coins:author', amount: 0, count: bytes }
  return { bytes, bits, handle, sku: handle, program: content.program, params: content.tail, uuid: address, sealed: seal(address).valid, holds, line, balanced: true as const, theorem: 'textbook_chain_bits' as const, says: proseFill(PROSE.quantumProcessingToolboxesBilling_says50, bytes, handle) }
}
/** LLM efficiency of one context: tokens kept over the one coin that addresses it. Four bytes are one token. The byte count is that coin's handle; the program and the params are the rest of the same address. */
export const measureContext = (keptBytes: ReturnType<typeof accountBytes>, wholeBytes: ReturnType<typeof accountBytes>) => {
  const tokens = Math.ceil(keptBytes.bytes / 4)
  const full = Math.ceil(wholeBytes.bytes / 4)
  const saved = full - tokens
  const coins = 1
  const holds = tokens <= full && full - saved === tokens && keptBytes.holds && wholeBytes.holds
  return {
    tokens, coins, saved, full, tokensPerCoin: tokens, coinsPerToken: tokens === 0 ? null : { numerator: 1 as const, denominator: tokens },
    analysis: { handle: keptBytes.handle, program: keptBytes.program.length, params: keptBytes.params.length, coin: keptBytes.uuid },
    holds, theorem: 'textbook_context_balanced' as const,
    says: proseFill(PROSE.quantumProcessingToolboxesBilling_says51, tokens, coins, saved, full),
  }
}
/** Gap kinds: blockers vs listed-only; same shape, one table. */
const GAP_KINDS = { automated: true, refusal: true, step: true, prize: true, 'dirty-code': true, leak: true, unbalanced: true, waiting: false, 'dirty-prose': false, 'gemini-compat': false, idle: false, invisible: false, witness: false } as const
/** Penalties print unless kind is invisible (textbook_penalty_visibility_harmonic). */
const GAP_PRINTED = (kind: GapKind) => kind !== 'invisible'
type GapKind = keyof typeof GAP_KINDS
const classifyGap = (rule: string, kind?: string): GapKind => (kind && kind in GAP_KINDS ? (kind as GapKind) : /automated/.test(rule) ? 'automated' : 'refusal')
/** Wall+CPU over 1s budget prices a wait (textbook_penalty_free_under_budget / textbook_penalty_time_heat_monotone). */
const WAIT_BUDGET_MS = 1000
type Measures = { wallNs: number | string; cpuUs: number; rssKb?: number }
const priceWait = (m: Measures) => {
  // only the overage is priced, so the price has no cliff at the budget: the wall ms beyond it plus the CPU ms beyond it, each rising by at most
  // one per millisecond (textbook_penalty_no_cliff)
  const wallMs = Math.floor(Number(m.wallNs) / 1e6), cpuMs = Math.floor(Math.max(0, Number(m.cpuUs)) / 1000)
  const time = Math.max(0, wallMs - WAIT_BUDGET_MS), cpu = Math.max(0, cpuMs - WAIT_BUDGET_MS), free = time === 0 && cpu === 0
  return { wallMs, cpuMs, rssKb: m.rssKb ?? null, budgetMs: WAIT_BUDGET_MS, free, time, cpu, coins: time + cpu }
}
type Move = { cmd: string; args: string[]; needs: 'auto' | 'confirm' }
/** Gap antimatter: inverse action that clears the obstacle. */
const createAntimatter = (kind: GapKind, rule: string, evidence: Record<string, unknown> = {}) => {
  const of = (says: string, run: Move[], door: { tool: string; arguments: Record<string, unknown> } | null = null) => { const needs = run.some((m) => m.needs === 'confirm') ? 'confirm' as const : 'auto' as const; return { needs, run, door, says, way: getWay(evidence), learn: false, address: uuid(JSON.stringify({ kind, run, door })) } }
  const auto = (cmd: string, args: string[]): Move => ({ cmd, args, needs: 'auto' })
  const violated = (evidence.violated as string[] | undefined) ?? []
  const sole = evidence.sole as { worktrees?: { path: string; dirty: boolean }[]; branches?: { name: string; merged: boolean }[] } | undefined
  if (kind === 'automated') {
    const drifted = (evidence.drifted as string[] | undefined) ?? ((evidence.files as { path: string }[] | undefined) ?? []).map((f) => f.path)
    const gens = [...new Map((drifted.length ? drifted.map((p) => GENERATOR_REMEDIES.find(([re]) => re.test(p))![1]) : [GENERATOR_REMEDIES.at(-1)![1]]).map((g) => [g.args.join(' '), g])).values()]
    return of(`regenerate ${drifted.length ? drifted.join(', ') : 'the generated files'} by ${gens.map((g) => [g.cmd, ...g.args].join(' ')).join(', ')}, then restage them`, [...gens.map((g) => auto(g.cmd, g.args)), ...(drifted.length ? [auto('git', ['add', '--', ...drifted])] : [])])
  }
  if (kind === 'waiting') {
    const price = priceWait((evidence.measures as Measures | undefined) ?? { wallNs: 0, cpuUs: 0 }), n = Math.max(2, Math.ceil(price.wallMs / WAIT_BUDGET_MS))
    if (typeof evidence.cacheKey === 'string') return of(proseFill(PROSE.quantumProcessingToolboxesBilling_s52, String(evidence.step ?? rule), evidence.cacheKey), [], { tool: 'verify', arguments: { uuid: evidence.cacheKey } })
    return of(proseFill(PROSE.quantumProcessingToolboxesBilling_s53, String(evidence.step ?? rule), n, n), [], { tool: 'shard', arguments: { list: (evidence.items as unknown[] | undefined) ?? [String(evidence.step ?? rule)], index: 0, count: n } })
  }
  if (kind === 'dirty-code' || kind === 'dirty-prose') return of(PROSE.quantumProcessingToolboxesBilling_s54, [auto('npm', ['run', '-s', 'purify'])], null)
  if (kind === 'prize' || kind === 'step') {
    const command = evidence.command as { cmd: string; args: string[] } | undefined
    return of(`run the red ${kind === 'prize' ? 'compete rule' : 'step'} ${String(evidence.step ?? evidence.subject ?? rule)} again`, command ? [auto(command.cmd, command.args)] : [], kind === 'prize' ? { tool: 'compete', arguments: { rule: String(evidence.subject ?? rule) } } : null)
  }
  if (violated.includes('sole') && sole) {
    const moves: Move[] = [...(sole.worktrees ?? []).map((w) => (w.dirty ? { cmd: 'git', args: ['worktree', 'remove', '--force', w.path], needs: 'confirm' as const } : auto('git', ['worktree', 'remove', w.path]))), ...(sole.branches ?? []).map((b) => (b.merged ? auto('git', ['branch', '-d', b.name]) : { cmd: 'git', args: ['branch', '-D', b.name], needs: 'confirm' as const }))]
    return of(PROSE.quantumProcessingToolboxesBilling_s55, moves)
  }
  if (kind === 'invisible') return of(proseFill(PROSE.quantumProcessingToolboxesBilling_s56, String(evidence.step ?? evidence.subject ?? rule)), [])
  if (kind === 'idle') {
    const measure = String(evidence.measure ?? 'door'), name = String(evidence.name ?? evidence.subject ?? rule)
    const wire: Record<string, [string, { tool: string; arguments: Record<string, unknown> } | null]> = {
      door: [proseFill(PROSE.quantumProcessingToolboxesBilling_s57, name), { tool: 'e2e', arguments: {} }],
      theorem: [proseFill(PROSE.quantumProcessingToolboxesBilling_s58, name), { tool: 'textbook', arguments: { theorem: name } }],
      gate: [proseFill(PROSE.quantumProcessingToolboxesBilling_s59, name), { tool: 'discover', arguments: {} }],
      cores: [proseFill(PROSE.quantumProcessingToolboxesBilling_s60, name), { tool: 'shard', arguments: { list: [name], index: 0, count: Math.max(2, Number(evidence.cores ?? 2)) } }],
      qubits: [proseFill(PROSE.quantumProcessingToolboxesBilling_s61, name), null],
      shor: [proseFill(PROSE.quantumProcessingToolboxesBilling_s62, name), null],
    }
    const [says, door] = wire[measure] ?? wire.door!
    return { ...of(proseFill(PROSE.quantumProcessingToolboxesBilling_s63, says), [], door), fold: { needs: 'confirm' as const, says: proseFill(PROSE.quantumProcessingToolboxesBilling_says64, name) } }
  }
  if (kind === 'witness' || kind === 'unbalanced') return of(kind === 'witness' ? proseFill(PROSE.quantumProcessingToolboxesBilling_s65, String(evidence.missing), String(evidence.subject)) : proseFill(PROSE.quantumProcessingToolboxesBilling_s66, JSON.stringify(evidence.syndrome), String(evidence.subject)), [], kind === 'witness' ? { tool: 'verify', arguments: { uuid: String(evidence.subject) } } : null)
  if (kind === 'gemini-compat') return of(PROSE.quantumProcessingToolboxesBilling_s67, [], { tool: 'extend', arguments: { gemini: { compat: true } } })
  const row = listRemedies([String(evidence.says ?? rule)]).leads[0]
  if (row?.remedy) return { ...of(row.remedy, []), needs: row.automated ? 'auto' as const : 'confirm' as const }
  if (violated.includes('green')) return of(PROSE.quantumProcessingToolboxesBilling_s68, [], { tool: 'repository', arguments: { workflow: 'pre-commit' } })
  // a refusal no row has learned yet: its antimatter is the lead that teaches the next row, its text the evidence (counted as none until learned)
  return { ...of(proseFill(PROSE.quantumProcessingToolboxesBilling_s69, rule), [], { tool: 'audit', arguments: { errors: [String(evidence.says ?? rule)] } }), learn: true }
}
/** Passable way: antimatter onto a432 default. */
const getWay = (evidence: Record<string, unknown> = {}) => {
  const tool = typeof evidence.tool === 'string' ? evidence.tool : null, args = (evidence.arguments as Record<string, unknown> | undefined) ?? undefined
  const fusion = tool ? fuseCall(tool, args) : null
  const free = fusion?.side === 'coil' ? { tool: 'textbook', arguments: { theorem: typeof evidence.theorem === 'string' ? evidence.theorem : 'textbook_free_or_coil' } } : tool ? { tool, arguments: args ?? {} } : null
  const harmonic = evidence.schema ? { tool: 'crypto', arguments: { harmonic: { schema: evidence.schema, ...(typeof evidence.referrer === 'string' ? { referrer: evidence.referrer } : {}) } } } : null
  return { harmonic: 'a432' as const, side: fusion?.side ?? 'coin', free, correct: harmonic, licence: fusion?.licence ?? PROSE.quantumProcessingToolboxesBilling_s47, theorem: 'textbook_free_or_coil' }
}
/** A penalty is harmonic to its violation: priced in its own unit, the work its antimatter must do to undo it, never a flat fine — a byte-measured
 *  gap its bytes at four a token, a measured one its milliseconds — so annihilation nets to zero (textbook_penalty_harmonic); n occurrences in one
 *  workflow cost n units, never escalated (textbook_penalty_proportional), and gaps sharing a rule are reported as their correlation. */
const harmonicUnit = (kind: GapKind, p: { bytes?: number; tokens?: number; measures?: Measures }) => {
  const w = p.measures ? priceWait(p.measures) : null
  if (w && (kind === 'waiting' || kind === 'invisible')) return { per: w.coins, unit: `ms ${kind === 'invisible' ? 'unseen ' : ''}over the budget + CPU ms` }
  if (w && (kind === 'step' || kind === 'prize')) return { per: w.wallMs + w.cpuMs, unit: 'ms measured + CPU ms' }
  if (typeof p.tokens === 'number') return { per: Math.max(0, Math.ceil(p.tokens)), unit: 'tokens measured' }
  return { per: Math.ceil(Math.max(0, p.bytes ?? 0) / 4), unit: 'tokens (bytes / 4)' }
}
/** Penalty or clearing: antimatter + harmonic price (textbook_penalty_*). */
export const pricePenalty = (p: { rule: string; kind?: string; subject?: string; bytes?: number; tokens?: number; occurrences?: number; committer?: string | null; cleared?: boolean; by?: string | null; measures?: Measures; held?: string[]; stood?: Measures; learned?: readonly string[]; evidence?: Record<string, unknown> }) => {
  const kind = classifyGap(p.rule, p.kind), blocks = GAP_KINDS[kind]
  const subject = p.subject ?? String((p.evidence as { key?: unknown } | undefined)?.key ?? p.rule)
  const price = p.measures ? priceWait(p.measures) : null
  const occurrences = Math.max(1, Math.floor(p.occurrences ?? 1)), harmonic = harmonicUnit(kind, p), tokens = occurrences * harmonic.per
  const committer = (p.committer ?? '').trim() || 'unknown'
  const snapshot = { rule: p.rule, kind, subject, ...(p.evidence ?? {}), ...(price ? { measures: { ...p.measures, wallNs: String(p.measures!.wallNs) }, price } : {}), ...(occurrences > 1 ? { occurrences } : {}), key: String((p.evidence as { key?: unknown } | undefined)?.key ?? `${kind}:${subject}`) }
  const text = JSON.stringify(snapshot)
  const seal = { sha256: hex(sha256(utf8(text))), address: uuid(text) }
  const matter = createAntimatter(kind, p.rule, { ...(p.evidence ?? {}), subject, ...(p.measures ? { measures: p.measures } : {}) })
  const antimatter = { ...matter, cost: { amount: tokens, per: harmonic.per, occurrences, unit: harmonic.unit } }
  const violated = ((p.evidence as { violated?: string[] } | undefined)?.violated ?? []).length ? (p.evidence as { violated: string[] }).violated : [kind]
  // learned: a correction that ran by itself and cleared, a plan here; the client applies it and records the prevention only when the rule holds again
  if (!p.cleared && p.learned?.includes(p.rule) && antimatter.needs === 'auto' && !antimatter.learn) return { kind: 'corrected' as const, antimatter, body: { kind, subject, status: 'corrected' as const, blocks: false, rule: p.rule, prevented: true, correction: antimatter, snapshot, seal }, tokens: 0, coin: null, balanced: true, says: proseFill(PROSE.quantumProcessingToolboxesBilling_says70, p.rule, antimatter.needs, antimatter.says), theorem: 'textbook_penalty_learned_prevents' }
  const annihilated = !p.cleared && Array.isArray(p.held) && violated.every((v) => p.held!.includes(v))
  if (p.cleared || annihilated) {
    const stood = p.stood ? priceWait(p.stood) : null, burned = stood?.coins ?? 0
    const reversal = tokens > 0 ? { debit: 'coins:author', credit: `coins:${committer}`, amount: 0, count: tokens } : null
    const burn = burned > 0 ? { debit: `coins:${committer}`, credit: 'burn', amount: 0, count: burned } : null
    return { kind: 'clearing' as const, body: { kind, subject, status: 'cleared' as const, blocks, rule: p.rule, cleared: true, annihilated, by: p.by ?? (annihilated ? `antimatter ${antimatter.address}: ${violated.join(', ')} hold again` : null), antimatter, reversal, coin: burn, burned, history: stood ? { stood } : null, learned: { signature: p.rule, correction: antimatter.says, run: antimatter.run, door: antimatter.door, needs: antimatter.needs }, snapshot, seal }, tokens: burned, coin: burn, reversal, burned, net: reversal ? tokens - reversal.count : 0, standing: { before: 'clear', after: 'clear' }, balanced: (!reversal || lineBalanced(reversal)) && (!burn || lineBalanced(burn)), says: proseFill(PROSE.quantumProcessingToolboxesBilling_says71, p.rule, annihilated ? 'annihilated by its antimatter' : `cleared by ${p.by ?? 'its evidence'}`, tokens, burned ? proseFill(PROSE.quantumProcessingToolboxesBilling_s72, burned, stood!.wallMs) : ''), theorem: annihilated ? 'textbook_penalty_antimatter_annihilates' : 'textbook_penalty_no_punishment' }
  }
  const coin = { debit: `coins:${committer}`, credit: 'coins:author', amount: 0, count: tokens }
  return { kind: 'penalty' as const, antimatter, printed: GAP_PRINTED(kind), body: { kind, subject, status: 'open' as const, blocks, printed: GAP_PRINTED(kind), rule: p.rule, tokens, coin, antimatter, snapshot, seal }, tokens, coin, price, balanced: lineBalanced(coin), says: proseFill(PROSE.quantumProcessingToolboxesBilling_says73, p.rule, tokens, committer, antimatter ? `(${antimatter.needs}) ${antimatter.says}` : 'not learned yet: a lead'), harmonic: { ...harmonic, occurrences, price: tokens, theorems: ['textbook_penalty_harmonic', 'textbook_penalty_proportional'] }, theorem: price && kind === 'waiting' ? 'textbook_penalty_time_heat_monotone' : 'textbook_penalty_harmonic' }
}
type Line = { debit: string; credit: string; amount: number; count?: number }
type GapBody = { prevented?: boolean; rule?: string; kind?: string; subject?: string; tenant?: string; blocks?: boolean; cleared?: boolean; tokens?: number; coin?: Line | null; reversal?: Line | null; coil?: Line | null; antimatter?: ReturnType<typeof createAntimatter>; snapshot?: { key?: string; price?: ReturnType<typeof priceWait> } & Record<string, unknown>; seal?: { address?: string } }
/** Unused quantum capacity: used + idle = capacity. */
type RemainingWork = { category: string; count: number; ms: number | null; how: string }[]
export type CapacityInput = { remaining?: RemainingWork; doors?: { name: string; bytes: number; reached: boolean }[]; theorems?: { key: string; bytes: number; used: boolean }[]; gates?: { name: string; called: boolean }[]; cores?: { step: string; wallMs: number; cpuMs: number; cores: number }[]; qubits?: { bound: number; calls: { door: string; used: number }[] }; shor?: { bound: number; asked: number[] }; clusters?: { named: number; sharded: number } }
/** Idle capacity priced vs remaining work (ms). */
const priceIdle = (idleMs: number, remaining: RemainingWork) => {
  const measured = remaining.filter((r) => r.ms !== null), remainingMs = measured.reduce((n, r) => n + r.ms!, 0)
  const price = Math.min(Math.max(0, idleMs), remainingMs)
  let left = Math.max(0, idleMs); const scheduled: { category: string; ms: number }[] = []
  for (const r of [...measured].sort((a, b) => a.ms! - b.ms!)) { if (left <= 0) break; const take = Math.min(left, r.ms!); scheduled.push({ category: r.category, ms: take }); left -= take }
  const after = Math.max(0, remainingMs - Math.max(0, idleMs))
  return { idleMs, remainingMs, byCategory: remaining, unmeasured: remaining.filter((r) => r.ms === null).map((r) => r.category), price, scheduled, scheduledMs: scheduled.reduce((n, x) => n + x.ms, 0), priceAfterScheduling: Math.min(Math.max(0, idleMs - (remainingMs - after)), after), remainingAfter: after, theorems: ['textbook_idle_priced_by_remaining', 'textbook_idle_scheduled_clears'], says: proseFill(PROSE.quantumProcessingToolboxesBilling_says74, idleMs, remainingMs, price, after) }
}
export const getCapacity = (c: CapacityInput) => {
  const measure = (unit: string, rows: { name: string; capacity: number; used: number }[]) => { const capacity = rows.reduce((n, r) => n + r.capacity, 0), used = rows.reduce((n, r) => n + Math.min(r.used, r.capacity), 0), idle = capacity - used; return { unit, capacity, used, idle, percentIdle: capacity ? Math.floor((idle * 100) / capacity) : 0, idleNames: rows.filter((r) => r.used < r.capacity).map((r) => r.name), conserved: used + idle === capacity } }
  const doors = c.doors ? measure('schema bytes', c.doors.map((d) => ({ name: d.name, capacity: d.bytes, used: d.reached ? d.bytes : 0 }))) : null
  const theorems = c.theorems ? measure('statement bytes', c.theorems.map((t) => ({ name: t.key, capacity: t.bytes, used: t.used ? t.bytes : 0 }))) : null
  const gates = c.gates ? measure('calls', c.gates.map((g) => ({ name: g.name, capacity: 1, used: g.called ? 1 : 0 }))) : null
  const cores = c.cores ? measure('core ms', c.cores.map((x) => ({ name: x.step, capacity: x.wallMs * x.cores, used: x.cpuMs }))) : null
  const qubits = c.qubits ? { ...measure('qubits per call', c.qubits.calls.map((q) => ({ name: q.door, capacity: c.qubits!.bound, used: q.used }))), bound: c.qubits.bound, neverPastTwo: [...new Set(c.qubits.calls.map((q) => q.door))].filter((d) => c.qubits!.calls.filter((q) => q.door === d).every((q) => q.used <= 2)) } : null
  // Shor's N: the odd composites up to the bound (what the algorithm factors), each asked or not
  const shorNs = c.shor ? Array.from({ length: c.shor.bound + 1 }, (_, n) => n).filter((n) => n > 3 && n % 2 === 1 && Array.from({ length: n }, (_, d) => d).some((d) => d > 1 && d < n && n % d === 0)) : []
  const shor = c.shor ? { ...measure('N values', shorNs.map((n) => ({ name: `N=${n}`, capacity: 1, used: c.shor!.asked.includes(n) ? 1 : 0 }))), bound: c.shor.bound, never: shorNs.filter((n) => !c.shor!.asked.includes(n)) } : null
  const measures = { doors, theorems, gates, cores, qubits, shor }
  const gaps = Object.entries(measures).flatMap(([m, r]) => (r ? r.idleNames.map((name) => ({ measure: m, name })) : []))
  const per = (m: string, name: string) => { if (m === 'doors') return Math.ceil((c.doors!.find((d) => d.name === name)?.bytes ?? 0) / 4); if (m === 'theorems') return Math.ceil((c.theorems!.find((t) => t.key === name)?.bytes ?? 0) / 4); if (m === 'cores') { const x = c.cores!.find((y) => y.step === name)!; return x.wallMs * x.cores - Math.min(x.cpuMs, x.wallMs * x.cores) } if (m === 'qubits') return c.qubits!.calls.filter((q) => q.door === name).reduce((n, q) => n + Math.max(0, c.qubits!.bound - q.used), 0); return 1 }
  const priced = gaps.map((g) => ({ ...g, kind: 'idle' as const, blocks: false, tokens: per(g.measure, g.name), unit: measures[g.measure as keyof typeof measures]!.unit, antimatter: createAntimatter('idle', 'idle', { measure: g.measure === 'doors' ? 'door' : g.measure === 'theorems' ? 'theorem' : g.measure === 'gates' ? 'gate' : g.measure, name: g.name }) })).sort((a, b) => b.tokens - a.tokens)
  const idleMs = cores ? cores.idle : 0
  return { ...measures, idlePrice: c.remaining ? priceIdle(idleMs, c.remaining) : null, advantage: { measured: null, says: PROSE.quantumProcessingToolboxesBilling_says75 }, clusters: c.clusters ? { ...c.clusters, unsharded: Math.max(0, c.clusters.named - c.clusters.sharded), priced: false } : null, gaps: priced, top: priced.slice(0, 10), conserved: Object.values(measures).every((r) => !r || r.conserved), theorem: 'textbook_capacity_conserved', says: proseFill(PROSE.quantumProcessingToolboxesBilling_says76, priced.length, Object.values(measures).filter(Boolean).length) }
}
/** A coin or coil line is balanced when it debits one account and credits another of the same value: never a line to itself, never one side. */
const lineBalanced = (l: { debit?: string; credit?: string; amount?: number; count?: number } | null | undefined) => !!l && postings(l as Line).length === 2 && (l.amount ?? 0) >= 0 && (l.count ?? 0) >= 0
/** Coins against coils, the balance named the fusion reactor — only a name for the ledger's balance, no physics claim. Coins are work booked at
 *  zero price (a penalty's count, its reversal at annihilation); coils are paid use, at their price. Every line books one debit and one credit of
 *  the same value, so per tenant and per run the debits equal the credits and the net is zero (textbook_coins_coils_balanced). */
const runReactor = (bodies: readonly GapBody[]) => {
  const tenants = new Map<string, { coins: number; coils: number; debits: number; credits: number }>()
  const book = (tenant: string, l: Line, side: 'coins' | 'coils') => { const v = side === 'coins' ? (l.count ?? 0) : l.amount, t = tenants.get(tenant) ?? { coins: 0, coils: 0, debits: 0, credits: 0 }, ok = postings(l).length === 2; tenants.set(tenant, { coins: t.coins + (side === 'coins' ? v : 0), coils: t.coils + (side === 'coils' ? v : 0), debits: t.debits + (l.debit ? v : 0), credits: t.credits + (ok ? v : 0) }) }
  for (const b of bodies) { const host = b.tenant ?? 'qpu'; if (b.coin) book(host, b.coin, 'coins'); if (b.reversal) book(host, b.reversal, 'coins'); if (b.coil) book(host, b.coil, 'coils') }
  const neither = bodies.filter((b) => !b.coin && !b.reversal && !b.coil).length
  const byTenant = [...tenants].map(([tenant, t]) => ({ tenant, ...t, net: t.debits - t.credits }))
  const sum = (k: 'coins' | 'coils' | 'debits' | 'credits') => byTenant.reduce((n, t) => n + t[k], 0)
  const net = sum('debits') - sum('credits')
  const burnedByTenant = Object.fromEntries([...new Set(bodies.map((b) => b.tenant ?? 'qpu'))].map((t) => [t, bodies.filter((b) => (b.tenant ?? 'qpu') === t && b.coin?.credit === 'burn').reduce((n, b) => n + (b.coin!.count ?? 0), 0)]))
  const burned = Object.values(burnedByTenant).reduce((n, x) => n + x, 0)
  return { burned, burnedByTenant, coins: sum('coins'), coils: sum('coils'), neither, debits: sum('debits'), credits: sum('credits'), net, byTenant, balanced: net === 0 && neither === 0 && byTenant.every((t) => t.net === 0), name: 'fusion reactor', says: proseFill(PROSE.quantumProcessingToolboxesBilling_says77, sum('coins'), sum('coils'), net), theorem: 'textbook_coins_coils_balanced' }
}
/** A leaked UUID, wherever the text sits, is a coin credited to the burn account, and the bytes that are not that UUID are the coils of the same burn.
 *  Coins and coils cluster by the trinity of their digital root and are booked together in the fusion reactor. “Quantum knowledge plasma” names that
 *  burn only. The literature (OpenAlex) and the scientific table (NIST CODATA) are asked online; nothing here fetches, and the tree makes no physics claim. */
const PLASMA_UUID = new RegExp(UUID_SHAPE, 'gi')
const PLASMA_LITERARY = `https://api.openalex.org/works?search=${encodeURIComponent('quantum knowledge plasma')}&filter=has_doi:true&per-page=5`
const PLASMA_SCIENTIFIC = 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt'
export const plasma = (texts: Readonly<Record<string, string>>, answers?: readonly { url?: string; status?: number; ok?: boolean }[]) => {
  const leaks: { where: string; uuid: string }[] = []
  let coils = 0
  for (const [where, text] of Object.entries(texts)) {
    const re = new RegExp(PLASMA_UUID.source, 'gi')
    for (const uuid of text.match(re) ?? []) leaks.push({ where, uuid: uuid.toLowerCase() })
    coils += utf8(text.replace(new RegExp(PLASMA_UUID.source, 'gi'), '')).length
  }
  const clusters = new Map<string, { trinity: number[]; coins: number; coils: number }>()
  const add = (seed: number, coins: number, coil: number) => { const trinity = trinityFor(seed), key = trinity.join('-') || '0', c = clusters.get(key) ?? { trinity, coins: 0, coils: 0 }; clusters.set(key, { trinity, coins: c.coins + coins, coils: c.coils + coil }) }
  for (const leak of leaks) add(digitalRoot(parseInt(leak.uuid.slice(0, 2), 16)), 1, 0)
  if (coils) add(digitalRoot(coils), 0, coils)
  const bodies = [...leaks.map(() => ({ tenant: 'qpu', coin: { debit: 'coins:leak', credit: 'burn', amount: 0, count: 1 } })), ...(coils ? [{ tenant: 'qpu', coil: { debit: 'receivable:entropy', credit: 'burn', amount: coils } }] : [])]
  const reactor = runReactor(bodies)
  const hit = (url: string) => answers?.find((a) => a.url === url)
  const literary = { source: 'OpenAlex' as const, request: { method: 'GET' as const, url: PLASMA_LITERARY }, reached: hit(PLASMA_LITERARY)?.ok === true && hit(PLASMA_LITERARY)?.status === 200 }
  const scientific = { source: 'NIST CODATA' as const, request: { method: 'GET' as const, url: PLASMA_SCIENTIFIC }, reached: hit(PLASMA_SCIENTIFIC)?.ok === true && hit(PLASMA_SCIENTIFIC)?.status === 200 }
  const verified = literary.reached && scientific.reached
  const grouped = [...clusters.values()]
  const bytes = accountBytes(Object.values(texts))
  const address = uuid(canonicalText({ leaks: leaks.map((l) => l.uuid).sort(), coils }))
  const witnessed = aspects(address)
  return { name: 'quantum knowledge plasma' as const, physics: false as const, where: Object.keys(texts), leaks: leaks.length, coins: leaks.length, coils, bytes, clusters: grouped, together: grouped.reduce((n, c) => n + c.coins, 0) === leaks.length && grouped.reduce((n, c) => n + c.coils, 0) === coils && bytes.holds && bytes.bytes >= coils, reactor, burned: { coins: reactor.burned, coils, account: 'burn' as const }, literary, scientific, verified, online: verified ? 'verified' as const : 'planned' as const, address, ...witnessed, theorem: 'textbook_coins_coils_balanced' as const, says: proseFill(PROSE.quantumProcessingToolboxesBilling_says78, leaks.length, coils, witnessed.aspects.length, witnessed.hooks, verified ? 'reached' : 'asked') }
}

const UUID_PROGRAM_PATH = /^src\/quantum\/uuid\/programs\/(?:(?:[0-9a-f]\/){1,8}index\.ts|(?:[0-9a-f]\/){8}index\.(?:test|vectors|slh|ldt)\.ts)$/
const REPEATED_STEM_ALIAS = /^([a-z0-9]+)[_-]\1(?:[_-].*)?$/i
const DEFAULT_FUSION_LAWS = [
  'sigma-involution',
  'conservation-of-balance',
  'cuboctahedron-superposition',
  'superposition-direction',
  'information-register-bound',
  'physical-evidence-nature',
] as const

export const fuse = (params: {
  streams?: Readonly<Record<string, string>>
  aliases?: readonly { name: string; target: string; params?: Record<string, unknown> }[]
  paths?: readonly string[]
  laws?: readonly string[]
  exposures?: readonly string[]
} = {}) => {
  const byTarget = new Map<string, { name: string; target: string; params?: Record<string, unknown> }[]>()
  for (const raw of params.aliases ?? []) {
    const key = String(raw.target ?? '').trim().toLowerCase()
    if (!key) continue
    const list = byTarget.get(key) ?? []
    list.push(raw)
    byTarget.set(key, list)
  }
  const canonical: { canonical: string; target: string; params: Record<string, Record<string, unknown>> }[] = []
  const collisions: { canonical: string; collapsed: string[]; target: string; params: Record<string, Record<string, unknown>> }[] = []
  for (const [target, group] of byTarget) {
    const sorted = [...group].sort((a, b) => a.name.length - b.name.length || a.name.localeCompare(b.name))
    const shortest = sorted[0]!.name
    const stemMatch = REPEATED_STEM_ALIAS.exec(shortest)
    const canonName = stemMatch ? stemMatch[1]!.toLowerCase() : shortest
    const foldedParams = Object.fromEntries(sorted.map((item) => [item.name, item.params ?? {}]))
    canonical.push({ canonical: canonName, target, params: foldedParams })
    const collapsed = sorted.map((x) => x.name).filter((n) => n !== canonName)
    if (sorted.length > 1 || stemMatch) {
      collisions.push({ canonical: canonName, collapsed: collapsed.length ? collapsed : [shortest], target, params: foldedParams })
    }
  }
  const offendingFilenames: { path: string; suggested: string }[] = []
  for (const p of params.paths ?? []) {
    if (p.startsWith('src/quantum/uuid/programs/') && /\.(?:ts|mts|cts|js|mjs|cjs)$/.test(p) && !UUID_PROGRAM_PATH.test(p)) {
      offendingFilenames.push({
        path: p,
        suggested: `src/quantum/uuid/programs/${uuid(p).slice(0, 8).split('').join('/')}/index.ts`,
      })
    }
  }
  const laws = params.laws && params.laws.length > 0 ? [...params.laws] : [...DEFAULT_FUSION_LAWS]
  const texts: Record<string, string> = { ...(params.streams ?? {}) }
  for (const c of canonical) texts[`canonical:${c.canonical}`] = canonicalText(c)
  for (const col of collisions) texts[`collision:${col.canonical}`] = canonicalText(col)
  if (Object.keys(texts).length === 0) texts.singularity = canonicalText({ canonical, laws })
  const stream = plasma(texts)
  const address = uuid(canonicalText({ canonical, collisions, offendingFilenames, plasma: stream.address, laws }))
  const exposures = [...(params.exposures ?? []), ...collisions.map((c) => `collision:${c.collapsed.join(',')}`)]
  const hacked = Boolean(!seal(address).valid || !stream.reactor.balanced || stream.reactor.neither > 0 || offendingFilenames.length > 0)
  const mayBeHacked = Boolean(exposures.length > 0)
  const holds = Boolean(seal(address).valid && stream.reactor.balanced && stream.reactor.neither === 0 && offendingFilenames.length === 0)
  return {
    phase: 'plasma-fusion' as const,
    canonical,
    collisions,
    offendingFilenames,
    plasma: stream,
    params,
    laws,
    onDemand: {
      hacked,
      mayBeHacked,
      exposures,
      claimsAbsoluteUnhacked: Boolean(0),
    },
    address,
    sealed: seal(address).valid,
    holds,
    theorem: 'textbook_coins_coils_balanced' as const,
  }
}
/** What the penalties taught, in the docket's order: every cleared gap's signature (its rule) is a learned correction; a gap raised again with a
 *  signature already learned is a recurrence (the target is zero); a body marked prevented is a violation the learned correction annihilated
 *  before it was decided, no penalty raised (textbook_penalty_learned_prevents). */
const getLearning = (bodies: readonly GapBody[]) => {
  const learned = new Set<string>(); let recurrences = 0, prevented = 0
  for (const b of bodies) { const sig = b.rule ?? ''; if (b.prevented) { prevented++; continue } if (b.cleared) { const l = (b as { learned?: { needs?: string }; antimatter?: { learn?: boolean } }); if (l.learned?.needs === 'auto' && !l.antimatter?.learn) learned.add(sig); continue } if (learned.has(sig)) recurrences++ }
  return { learned: [...learned], remedies: learned.size, prevented, recurrences, target: 0, says: proseFill(PROSE.quantumProcessingToolboxesBilling_says79, learned.size, prevented, recurrences), theorem: 'textbook_penalty_learned_prevents' }
}
/** The penalties counted from their entries: each gap keyed by its evidence's key (else its sealed address), a clearing closing the penalty of the
 *  same key; what is open is what was opened and not cleared (textbook_penalty_conserved). First, the antimatter of every open gap (its own, or
 *  generated from its evidence), with how many gaps have one, annihilated by themselves, wait on a confirmation, or have none yet (each a lead);
 *  then the time and CPU coins per step, the slowest first. */
export const countPenalties = (entries: readonly { body?: GapBody }[]) => {
  const key = (b: GapBody) => b.snapshot?.key ?? b.seal?.address ?? ''
  const opened = new Set<string>(), cleared = new Set<string>(), body = new Map<string, GapBody>()
  const steps = new Map<string, { step: string; runs: number; wallMs: number; cpuMs: number; coins: number }>()
  for (const e of entries) {
    const b = e.body; if (!b || b.prevented) continue // a prevented violation was corrected before it was decided: never a gap
    ;(b.cleared ? cleared : opened).add(key(b)); if (!b.cleared) body.set(key(b), b)
    const pr = b.snapshot?.price; if (!b.cleared && pr) { const s = String(b.subject ?? key(b)), t = steps.get(s) ?? { step: s, runs: 0, wallMs: 0, cpuMs: 0, coins: 0 }; steps.set(s, { step: s, runs: t.runs + 1, wallMs: t.wallMs + pr.wallMs, cpuMs: t.cpuMs + pr.cpuMs, coins: t.coins + pr.coins }) }
  }
  const kind = (k: string) => classifyGap(body.get(k)?.rule ?? '', body.get(k)?.kind)
  const antimatterAt = (k: string) => { const b = body.get(k); return b?.antimatter !== undefined ? b.antimatter : createAntimatter(kind(k), b?.rule ?? '', { ...(b?.snapshot ?? {}) }) }
  const closed = [...cleared].filter((k) => opened.has(k))
  const open = [...opened].filter((k) => !cleared.has(k))
  // lex mitior: a gap blocks only when it blocked when raised and its kind blocks now, so lightening a kind applies at once and making it heavier never reaches back
  const blocking = open.filter((k) => GAP_KINDS[kind(k)] && body.get(k)?.blocks !== false)
  const byKind = open.reduce<Record<string, number>>((a, k) => ({ ...a, [kind(k)]: (a[kind(k)] ?? 0) + 1 }), {})
  const antimatter = open.map((k) => ({ key: k, kind: kind(k), antimatter: antimatterAt(k) }))
  const none = antimatter.filter((a) => !a.antimatter || a.antimatter.learn).map((a) => a.key)
  return {
    antimatter, antimatterCounts: { generated: antimatter.length - none.length, autoAnnihilated: closed.filter((k) => antimatterAt(k)?.needs === 'auto').length, confirm: antimatter.filter((a) => a.antimatter?.needs === 'confirm').length, none: none.length, noneKeys: none },
    opened: opened.size, cleared: closed.length, open: open.length, openKeys: open, blocking: blocking.length, blockingKeys: blocking, byKind,
    learning: getLearning(entries.map((e) => e.body).filter((b): b is GapBody => !!b)),
    correlation: open.reduce<Record<string, number>>((a, k) => { const r = body.get(k)?.rule ?? ''; return { ...a, [r]: (a[r] ?? 0) + 1 } }, {}),
    steps: [...steps.values()].sort((a, b) => b.coins - a.coins), reactor: runReactor(entries.map((e) => e.body).filter((b): b is GapBody => !!b)), conserved: closed.length + open.length === opened.size, theorem: 'textbook_penalty_conserved',
  }
}
/** A posting is one side of a journal entry, signed (a debit +, a credit −), in its amount (thousandths of a cent) and its count (coins): whole
 *  numbers, exact in BigInt, a decimal string past 2^53. A line to itself or to no account posts one side only, so its entry cannot balance. */
type Posting = { account: string; amount?: number | string; count?: number | string }
const postings = (l: Line): Posting[] => [...(l.debit ? [{ account: l.debit, amount: l.amount, count: l.count ?? 0 }] : []), ...(l.credit && l.credit !== l.debit ? [{ account: l.credit, amount: -l.amount, count: -(l.count ?? 0) }] : [])]
const big = (x: unknown) => (typeof x === 'bigint' ? x : x === undefined ? 0n : (typeof x === 'number' && Number.isInteger(x)) || (typeof x === 'string' && /^-?\d+$/.test(x)) ? BigInt(x) : null), num = (b: bigint) => (Number.isSafeInteger(Number(b)) ? Number(b) : String(b))
/** A gap in the one shape of every gap (pricePenalty's body), its evidence beside it: a syndrome, the witnesses missing or contradicted. */
const gap = (kind: GapKind, subject: string, evidence: Record<string, unknown>) => ({ ...pricePenalty({ rule: `ledger:${kind}`, kind, subject, evidence: { key: `${kind}:${subject}`, ...evidence } }).body, ...evidence })
const gaps = (...xs: readonly { gap: unknown }[]) => xs.flatMap((x) => (x.gap ? [x.gap] : []))
/** A journal entry measured like a stabilizer: Σ amount and Σ count recomputed from its stored postings, the debits and the credits each from its
 *  own side. Both zero is balanced (true, parity: textbook_postings_parity); else the syndrome { amount, count, entry }, an 'unbalanced' gap that
 *  blocks, the postings untouched (false); a value not whole, or a posting with no account, a 'witness' gap naming it (null). */
export const balance = (e: { id: string; postings: readonly Posting[] }) => {
  const s = { amount: 0n, count: 0n, debits: 0n, credits: 0n }, missing: string[] = Array.isArray(e?.postings) ? [] : ['postings'], entry = String(e?.id ?? '')
  arr(e?.postings).forEach((p: Posting, i) => { if (!p?.account) missing.push(`postings[${i}].account`); for (const k of ['amount', 'count'] as const) { const v = big(p?.[k]); if (v === null) missing.push(`postings[${i}].${k}`); else { s[k] += v; if (k === 'amount') s[v < 0n ? 'credits' : 'debits'] += v < 0n ? -v : v } } })
  const balanced = missing.length ? null : !s.amount && !s.count, syndrome = { amount: num(s.amount), count: num(s.count), entry }
  return { entry, debits: num(s.debits), credits: num(s.credits), balanced, syndrome, gap: balanced === null ? gap('witness', entry, { missing }) : balanced ? null : gap('unbalanced', entry, { syndrome }) }
}
const journal = (name: string, lines: readonly Line[]) => balance({ id: uuid(`${name}${JSON.stringify(lines)}`), postings: lines.flatMap(postings) })
/** What a coin rests on, decided by verify: the seal, and the content and neighbours an item names. A named witness absent or misshapen is
 *  missing (null: a 'witness' gap, listed), one that disagrees contradicted (false: a refusal); only every one passing (true) books the coin. */
const witness = (w: unknown) => {
  const o: Record<string, unknown> = typeof w === 'string' ? { uuid: w } : isObj(w) ? w : {}, address = typeof o.uuid === 'string' ? o.uuid : '', has = (x: unknown, k: string) => (isObj(x) && typeof x[k] === 'string' ? (x as never) : undefined)
  // a string not of a UUID's shape contradicts its own seal; no UUID at all is the first missing witness
  const checks: { check: string; passed: boolean | null }[] = !address ? [] : seal(address).shape ? verify(address, typeof o.content === 'string' ? o.content : undefined, has(o.prev, 'id'), has(o.next, 'prev'), has(o.self, 'prev')).checks : [{ check: 'seal', passed: false }]
  const missing = address ? checks.filter((c) => c.passed === null && (c.check in o || (c.check === 'prev' && 'self' in o))).map((c) => (c.check === 'prev' && has(o.prev, 'id') ? 'self' : c.check)) : ['uuid'], contradicted = checks.filter((c) => c.passed === false).map((c) => c.check)
  const state = contradicted.length ? 'contradicted' as const : missing.length ? 'missing' as const : 'passed' as const
  return { uuid: address, state, missing, contradicted, gap: state === 'passed' ? null : gap(state === 'missing' ? 'witness' : 'refusal', address || 'uuid', { missing, contradicted }) }
}
/** Coins/coils double-entry in milli-cents. */
export const createLedger = (calls: readonly { tool: string; tenant: string; arguments?: Record<string, unknown>; tokens?: number }[], settled: readonly { tenant?: string; amount: number; fee: number; net: number; currency: string }[] = [], currency: 'eur' | 'usd' | 'bgn' = 'eur') => {
  const metered = CATALOGUE.find((v) => v.product === 'qpu-metered')!
  const price = (metered.amounts as Record<string, number>)[currency] ?? 0 // cents per thousand calls = thousandths of a cent per call
  const lines: (Line & { why: string })[] = []
  let coins = 0, coils = 0
  for (const c of calls) { const n = 1 + Math.max(0, Math.floor(Number(c.tokens) || 0)); coins += n; lines.push({ debit: `usage:${c.tenant}`, credit: 'coins:author', amount: 0, count: n, why: `${c.tool}: the request's coin, ${n - 1} computed` }); if (fuseCall(c.tool, c.arguments).side !== 'coin') { coils++; lines.push({ debit: `receivable:${c.tenant}`, credit: 'revenue:author', amount: price, why: `${c.tool}: a coil at the metered price` }) } }
  for (const s of settled.filter((x) => x.currency === currency)) { const t = s.tenant ?? 'unknown'; lines.push({ debit: 'cash:stripe', credit: `receivable:${t}`, amount: s.net * 1000, why: 'settled by Stripe, net' }); lines.push({ debit: 'fees:stripe', credit: `receivable:${t}`, amount: s.fee * 1000, why: "Stripe's fee" }) }
  const { debits, credits, balanced, syndrome, gap } = journal('ledger', lines)
  const balances: Record<string, number> = {}; for (const l of lines) { balances[l.debit] = (balances[l.debit] ?? 0) + l.amount; balances[l.credit] = (balances[l.credit] ?? 0) - l.amount }
  const outstanding = Object.entries(balances).filter(([k, v]) => k.startsWith('receivable:') && v > 0).map(([k, v]) => ({ tenant: k.slice('receivable:'.length), millicents: v }))
  return { currency, unit: 'thousandths of a cent', price, coins, coils, lines, debits, credits, balanced, syndrome, gaps: gap ? [gap] : [], balances, outstanding, reconciled: outstanding.length === 0, says: proseFill(PROSE.quantumProcessingToolboxesBilling_says80, coins, coils, price, debits, balanced ? '=' : '≠', credits, outstanding.length ? `outstanding: ${outstanding.map((o) => `${o.tenant} ${o.millicents}`).join(', ')}` : 'every coil settled by Stripe'), theorem: 'textbook_double_entry' }
}
/** Work deduplicated as coins: every witness two UUIDs share is work that exists once, booked at zero price as a coin credited to the author —
 *  a count of free work, never money: money moves only when Stripe settles a coil. Each coin IS a UUID, minted only when witness passes it
 *  (textbook_uuid_core); a missing or contradicted witness books nothing, its gap named (textbook_witness_books_nothing). */
export const mintWitnessCoins = (shared: readonly unknown[]) => {
  const decided = shared.map(witness), of = (state: string) => decided.filter((w) => w.state === state)
  const lines = of('passed').map((w) => ({ debit: 'work:deduplicated', credit: 'coins:author', amount: 0, count: 1, why: proseFill(PROSE.quantumProcessingToolboxesBilling_why81, w.uuid) }))
  const j = journal('mint', lines), invalid = of('contradicted').map((w) => w.uuid), missing = of('missing').map((w) => ({ uuid: w.uuid, missing: w.missing }))
  return { lines, coins: lines.length, invalid, missing, ...j, gaps: gaps(...decided, j), says: proseFill(PROSE.quantumProcessingToolboxesBilling_says82, lines.length, invalid.length, missing.length), theorem: 'textbook_witness_books_nothing' }
}
/** The contributor of an idea. The default is the author, recorded by the super admin. RBAC names another user only when a role the caller holds may contribute on ideas and that user is a slug. */
const contributorOf = (idea: unknown) => {
  const author = { user: 'author' as const, name: LICENSE.author, orcid: LICENSE.orcid, via: 'super admin' as const, role: 'admin' as const }
  if (!isObj(idea) || !isObj(idea.rbac)) return author
  const rbac = idea.rbac as { user?: unknown; roles?: unknown; abilities?: unknown }
  const user = typeof rbac.user === 'string' && /^[a-z][a-z0-9-]{0,62}$/.test(rbac.user) ? rbac.user : ''
  if (!user || user === 'author') return author
  const roles = arr(rbac.roles).flatMap((role) => (isObj(role) && typeof role.name === 'string' ? [role.name] : []))
  const granted = arr(rbac.abilities).some((ability) => {
    if (!isObj(ability) || ability.cannot === true) return false
    if (ability.subject !== 'ideas' && ability.subject !== 'contribution') return false
    const can = arr(ability.can).map(String)
    if (!can.includes('contribute') && !can.includes('manage')) return false
    if (typeof ability.role !== 'string' || !roles.includes(ability.role)) return false
    return !(isObj(ability.where) && typeof ability.where.user === 'string' && ability.where.user !== user)
  })
  return granted ? { user, name: null, orcid: null, via: roles[0] ?? 'rbac', role: roles[0] ?? 'rbac' } : author
}
/** An author claim names one of the author's DOIs. It is verified when every request for that DOI is answered and each answer that must name the author does. The handler does not fetch. */
const authorClaim = (idea: unknown) => {
  const named = isObj(idea) && typeof idea.doi === 'string' ? idea.doi.replace(new RegExp('^https?:\\/\\/(?:dx\\.)?doi\\.org\\/'), '') : ''
  const doi = /^10\.\d{4,9}\/\S+$/.test(named) ? named : ''
  const own = doi !== '' && PRECEDENCE.some((record) => record.doi === doi)
  const verify = own ? createVerifyRequests({ kind: 'doi', value: doi }) : []
  const answers = isObj(idea) && isObj(idea.answers) ? idea.answers : {}
  const text = answerText(answers)
  const verified = own && verify.length > 0 && verify.every((request) => readAnswer(request, text(request.url)).holds)
  return { user: 'author' as const, doi: doi || null, own, verified, verify }
}
/** Idea royalty via linked UUIDs to the contributor. */
const contribution = (idea: unknown) => {
  const links = (['certificate', 'idea', 'product', 'sale'] as const).reduce<(ReturnType<typeof witness> & { link: string; content?: string })[]>((a, link, i) => { const l = arr(isObj(idea) ? idea.links : [])[i], o = typeof l === 'string' ? { uuid: l } : isObj(l) ? l : {}; return [...a, { link, content: o.content as string | undefined, ...witness(i ? { ...o, prev: a[i - 1]!.uuid ? { id: a[i - 1]!.uuid, content: a[i - 1]!.content } : null } : o) }] }, [])
  const held = links.find((l) => l.state === 'missing'), refused = links.some((l) => l.state === 'contradicted'), contributor = links[0]!.uuid
  const who = contributorOf(idea)
  const lines: { debit: string; credit: string; amount: number; count: number }[] = refused ? [] : [{ debit: `work:${links[1]!.uuid || 'idea'}`, credit: held ? `escrow:${held.uuid || held.link}` : `coins:${contributor}`, amount: 0, count: 1 }]
  const booked = !held && !refused
  const claim = who.user === 'author' && booked ? authorClaim(idea) : null
  const added = booked && (claim === null || claim.verified)
  if (booked) lines.push({ debit: `coins:${contributor}`, credit: added ? `wallet:${who.user}` : 'escrow:doi', amount: 0, count: 1 })
  const j = journal('idea', lines)
  const wallet = { user: who.user, name: who.name, orcid: who.orcid, account: `wallet:${who.user}`, via: who.via, role: who.role, coins: added ? 1 : 0, added }
  return { contributor: contributor || null, links: links.map(({ gap: _, ...l }) => l), coins: booked ? 1 : 0, escrow: held && lines[0] ? lines[0].credit : null, claim, wallet, lines, ...j, gaps: gaps(...links, j), theorem: 'textbook_witness_books_nothing' }
}
/** A trade's royalty, fractal along its chain as it stands at that trade, at the one ratio r: share₀ = ⌊fee·r⌋ to chain[0], shareⱼ = ⌊shareⱼ₋₁·r⌋
 *  to chain[j] until 0, the remainder to revenue:author, exact in BigInt (textbook_royalty_fractal, textbook_royalty_conserved). A link witness
 *  does not pass is paid nothing: its share held in escrow:<link>. The fee is coins, never money: money moves only when Stripe settles a coil. */
export const royalty = (fee: unknown, chain: readonly unknown[], ratio = ROYALTY, trade = 'trade') => {
  const F = fee === undefined ? null : big(fee)
  if (F === null || F < 0n) throw new Error(PROSE.quantumProcessingToolboxesBilling_s83)
  const shares: { level: number; uuid: string; share: bigint; account: string; w: ReturnType<typeof witness> }[] = []
  for (let j = 0, s = (F * ratio.num) / ratio.den; j < chain.length && s > 0n; j++, s = (s * ratio.num) / ratio.den) { const w = witness(chain[j]); shares.push({ level: j, uuid: w.uuid, share: s, account: `${w.state === 'passed' ? 'coins' : 'escrow'}:${w.uuid || `level-${j}`}`, w }) }
  const paid = shares.reduce((n, x) => n + x.share, 0n), remainder = F - paid
  const postings = [{ account: `fees:${trade}`, amount: 0, count: num(F) }, ...shares.map((x) => ({ account: x.account, amount: 0, count: num(-x.share) })), { account: 'revenue:author', amount: 0, count: num(-remainder) }]
  const j = balance({ id: uuid(`royalty${JSON.stringify(postings)}`), postings })
  return { fee: num(F), ratio: { num: num(ratio.num), den: num(ratio.den) }, shares: shares.map(({ w, share, ...x }) => ({ ...x, share: num(share), state: w.state })), paid: num(paid), remainder: num(remainder), bounded: paid <= F, postings, ...j, gaps: gaps(...shares.map((x) => x.w), j), says: proseFill(PROSE.quantumProcessingToolboxesBilling_says84, num(paid), num(F), shares.length, num(remainder)), theorem: 'textbook_royalty_conserved' }
}
/** Recursive licensing along the party chain. */
export const chainLicence = (parties: readonly string[]) => {
  const levels = parties.map((party, level) => ({
    level, party,
    holds: level === 0 ? PROSE.quantumProcessingToolboxesBilling_s85 : proseFill(PROSE.quantumProcessingToolboxesBilling_s86, parties[level - 1]),
    sells: level === parties.length - 1 ? null : proseFill(PROSE.quantumProcessingToolboxesBilling_s87, parties[level + 1]),
    stripe: level === parties.length - 1 ? null : { keys: ['SECRET_KEY', 'WEBHOOK_SECRET'].map((k) => `STRIPE_${k}_${party.toUpperCase().replace(/[^A-Z0-9]+/g, '_')}`), hook: PROSE.quantumProcessingToolboxesBilling_hook88, gdprKyc: 'Stripe\'s responsibility at every level' },
    keeps: level === 0 ? PROSE.quantumProcessingToolboxesBilling_s89 : level === parties.length - 1 ? 'the use' : PROSE.quantumProcessingToolboxesBilling_s90,
  }))
  return { parties: parties.length, links: parties.length - 1, theorem: 'textbook_licence_chain', levels, verify: PROSE.quantumProcessingToolboxesBilling_verify91, says: proseFill(PROSE.quantumProcessingToolboxesBilling_says92, parties.length - 1, parties.length - 1) }
}
/** Stripe resources the MCP combinations already cover. */
const MCP_STRIPE_RESOURCES = TABLES.MCP_STRIPE_RESOURCES as unknown as Readonly<Record<string, readonly string[]>>
/** Stripe OpenAPI paths vs MCP combinations → leads (textbook_difference_leads). */
const listStripeUseCases = (paths: readonly string[]) => {
  const resource = (p: string) => p.replace(/^\/v1\//, '').split('/')[0] ?? ''
  const byResource: Record<string, string[]> = {}
  for (const p of paths) { const r = resource(p); if (r) (byResource[r] ??= []).push(p) }
  const resources = Object.keys(byResource).sort()
  const diff = diffMembers({ name: 'stripe-api-use-cases', members: resources }, { name: 'mcp-stripe-combinations', members: Object.keys(MCP_STRIPE_RESOURCES) }, { config: 'ecommerce' })
  const covered = resources.filter((r) => r in MCP_STRIPE_RESOURCES)
  return { op: 'usecases' as const, paths: paths.length, resources: resources.length, byResource: Object.fromEntries(resources.map((r) => [r, byResource[r]!.length])), covered: covered.map((r) => ({ resource: r, by: MCP_STRIPE_RESOURCES[r] })), uncovered: resources.filter((r) => !(r in MCP_STRIPE_RESOURCES)), beyond: Object.keys(MCP_STRIPE_RESOURCES).filter((r) => !resources.includes(r)), difference: diff, leads: diff.leads, says: proseFill(PROSE.quantumProcessingToolboxesBilling_says93, resources.length, covered.length, resources.length - covered.length) }
}
/** Catalogue margins vs provider cost; missing cost → lead (textbook_margin_makes_price). */
const amountIn = (v: Variant, currency: string) => v.amounts[currency.toLowerCase()] ?? v.amounts.eur ?? 0
const listMargins = (costs: Readonly<Record<string, number>> = {}, currency = 'eur') => Object.fromEntries(CATALOGUE.map((v) => { const price = amountIn(v, currency); const cost = costs[v.product] ?? costs[`${v.product}/${v.variant}`] ?? null; return [`${v.product}/${v.variant}`, { price, unit: v.unit, cost, margin: cost == null ? null : price > 0 ? Number(((price - cost) / price).toFixed(3)) : null, basis: cost == null ? (price === 0 ? PROSE.quantumProcessingToolboxesBilling_s94 : PROSE.quantumProcessingToolboxesBilling_s95) : PROSE.quantumProcessingToolboxesBilling_s96 }] }))

/** market median qubit-shot USD/EUR (ISO 4217); forged QPU refused; Lean SKUs via catalog REGISTER=122. */
const QUBIT_SHOTS = [{ id: 'iqm', perQubitShotUSD: 7.25e-5 }, { id: 'quera', perQubitShotUSD: 3.90625e-5 }, { id: 'rigetti', perQubitShotUSD: 3.935185185185185e-6 }] as const
export const market = (rows = QUBIT_SHOTS, rate = { source: 'ECB', date: '2026-11-09', usdPerEur: 1.1193 } as const) => {
  const used = [...rows].sort((a, b) => a.perQubitShotUSD - b.perQubitShotUSD)
  const mid = used.length % 2 ? used[(used.length - 1) / 2]!.perQubitShotUSD : (used[used.length / 2 - 1]!.perQubitShotUSD + used[used.length / 2]!.perQubitShotUSD) / 2
  return { unit: 'per qubit per shot' as const, currencies: ['USD', 'EUR'] as const, standard: ISO.iso4217, usd: mid, eur: mid / rate.usdPerEur, rate, from: used, forged: { code: 'QPU' as const, iso4217: false as const, refused: true as const, reason: 'not ISO 4217' } }
}
/** The usage bill as the ecommerce plugin's own order, strictly the upstream shape (textbook_billing_complete). Pure. */
export const orderUsage = (calls: number, currency = 'eur', energy?: { kWh: number; tariffEurPerKwh: number | null }, split?: { free: number; coils: number; commercial?: boolean; delivered?: number; readings?: number }) => {
  const v = CATALOGUE.find((c) => c.product === 'qpu-metered' && c.variant === 'per-thousand-calls')!
  const a432 = CATALOGUE.find((c) => c.product === 'qpu-a432')!
  const free = split?.free ?? 0, coils = split?.coils ?? Math.max(0, calls), commercial = split?.commercial === true
  const quantity = Math.ceil(Math.max(0, coils) / 1000)
  const item = (x: Variant, quantity: number, basis: string, unitAmount = commercial ? amountIn(x, currency) : 0, unit: string = x.unit) => ({ product: x.product, variant: x.variant, sku: channel(uuid(`${x.product}\n${x.variant}`)).sku, quantity, unitAmount, amount: quantity * unitAmount, unit, interval: x.interval, basis })
  const items = [item(a432, free, 'free: a432 algebra under attribution', 0, 'call'), item(v, quantity, commercial ? 'coils: licensed commercial calls' : PROSE.quantumProcessingToolboxesBilling_s97)], unitAmount = items[1]!.unitAmount
  const delivered = CATALOGUE.find((c) => c.product === 'qpu-delivered')!, iot = CATALOGUE.find((c) => c.product === 'qpu-iot')!
  if (split?.delivered) items.push(item(delivered, Math.ceil(split.delivered / 1000), 'delivered copies'))
  if (split?.readings) items.push(item(iot, Math.ceil(split.readings / 1_000_000), 'IoT readings / million'))
  const total = items.reduce((n, i) => n + i.amount, 0)
  return { collection: 'orders', items, currency: currency.toUpperCase(), amount: total, minorUnits: true, status: 'pending', licence: { perspective: 'CC BY-NC-ND 4.0; commercial by licence (coins)', free, coils, commercial, decides: PROSE.quantumProcessingToolboxesBilling_decides98, algebra: ALGEBRA_TOOLS, compliance: { licensing: 'licence order = ecommerce coins', gdpr: PROSE.quantumProcessingToolboxesBilling_gdpr99, kyc: 'Stripe identity only' } }, energyLine: energy ? { kWh: energy.kWh, tariffEurPerKwh: energy.tariffEurPerKwh, costEur: energy.tariffEurPerKwh != null ? energy.kWh * energy.tariffEurPerKwh : null, says: PROSE.quantumProcessingToolboxesBilling_says100 } : null, transactions: 'ecommerce transactions ledger', checkout: '/checkout', says: `${calls} calls = ${quantity} × ${v.product}/${v.variant} at ${unitAmount} ${currency.toUpperCase()} minor` }
}
export const TENANT_CURRENCY: Readonly<Record<string, string>> = { uuidna: 'EUR', psg: 'EUR', ceci: 'EUR', local: 'EUR' }
/** The related MCPs the registry names for currency (2026-10-26, remotes marked by the discover step; proposed, never called from here). */
export const CURRENCY_MCPS = TABLES.CURRENCY_MCPS
type RateTable = { source: string; date: string | null; base: 'EUR'; rates: Record<string, number> }
/** A source's text read into a rate table: XML of the ECB or the BNB, JSON of the others; what cannot be read is said. */
const listRates = (source: string, text: string): RateTable | { source: string; error: string } => {
  const src = RATE_SOURCES.find((r) => r.id === source)
  if (!src) return { source, error: proseFill(PROSE.quantumProcessingToolboxesBilling_error101, source, RATE_SOURCES.map((r) => r.id).join(', ')) }
  try {
    const xml = (re: RegExp) => { const rates: Record<string, number> = {}; for (const m of text.matchAll(re)) rates[m[1]!] = Number(m[2]); if (!Object.keys(rates).length) throw new Error(`no rates in the ${source.toUpperCase()} XML`); return rates }
    if (src.format === 'xml-ecb') return { source, date: /time='(\d{4}-\d{2}-\d{2})'/.exec(text)?.[1] ?? null, base: 'EUR', rates: xml(/currency='([A-Z]{3})'\s+rate='([\d.]+)'/g) }
    if (src.format === 'xml-bnb') { const date = /<CURR_DATE>(\d{2})\.(\d{2})\.(\d{4})<\/CURR_DATE>/.exec(text); return { source, date: date ? `${date[3]}-${date[2]}-${date[1]}` : null, base: 'EUR', rates: xml(/<CODE>([A-Z]{3})<\/CODE>[\s\S]*?<RATE>([\d.]+)<\/RATE>/g) } }
    const j = JSON.parse(text) as Record<string, unknown>, upper = (o: unknown, own = /./) => Object.fromEntries(Object.entries((o ?? {}) as Record<string, number>).filter(([k]) => own.test(k)).map(([k, v]) => [k.toUpperCase(), Number(v)]))
    if (src.format === 'json-frankfurter' || src.format === 'json-er-api') return { source, date: String(j.date ?? (j.time_last_update_utc ? new Date(String(j.time_last_update_utc)).toISOString().slice(0, 10) : '')) || null, base: 'EUR', rates: upper(j.rates) }
    return { source, date: String(j.date ?? '') || null, base: 'EUR', rates: upper(j.eur, /^[a-z]{3}$/) }
  } catch (e) { return { source, error: (e as Error).message } }
}
const median = (xs: number[]): number => { const s = [...xs].sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2 }
/** The harmonised rate per currency: the median of every source that names it (a repetition code: agree within 0.5 %, else the sources that differ are named), pegs fixed by law, each rate with its sources and spread. */
const harmoniseRates = (tables: readonly RateTable[], symbols: readonly string[]) => {
  const out: Record<string, { rate: number; sources: string[]; spread: number; outcome: 'agree' | 'drift' | 'peg' | 'erased'; drifting: string[]; dates: string[] }> = {}
  for (const sym of symbols.map((x) => x.toUpperCase())) {
    if (sym === 'EUR') { out[sym] = { rate: 1, sources: ['base'], spread: 0, outcome: 'agree', drifting: [], dates: [] }; continue }
    const peg = PEGS[sym], off = (t: RateTable, r: number) => Math.abs(t.rates[sym]! - r) / r
    if (peg) { out[sym] = { rate: peg.perEur, sources: ['law'], spread: 0, outcome: 'peg', drifting: tables.filter((t) => t.rates[sym] !== undefined && off(t, peg.perEur) > 0.0001).map((t) => t.source), dates: [peg.since] }; continue }
    const named = tables.filter((t) => typeof t.rates[sym] === 'number' && t.rates[sym]! > 0)
    if (!named.length) { out[sym] = { rate: 0, sources: [], spread: 0, outcome: 'erased', drifting: [], dates: [] }; continue }
    const rate = median(named.map((t) => t.rates[sym]!))
    const spread = Math.max(...named.map((t) => off(t, rate)))
    out[sym] = { rate, sources: named.map((t) => t.source), spread, outcome: spread <= 0.005 ? 'agree' : 'drift', drifting: named.filter((t) => off(t, rate) > 0.005).map((t) => t.source), dates: [...new Set(named.map((t) => t.date).filter(Boolean))] as string[] }
  }
  return out
}
/** Harmonise minor-unit amounts into each rate (tenant/domain currency). */
export const convertAmounts = (amount: number, rates: Record<string, { rate: number }>, decimals = 2): Record<string, number> => Object.fromEntries(Object.entries(rates).filter(([, r]) => r.rate > 0).map(([sym, r]) => [sym.toLowerCase(), Math.round(amount * r.rate * 10 ** decimals) / 10 ** decimals]))

const currency = defineTool('billing', {
  name: 'currency',
  description: PROSE.quantumProcessingToolboxesBilling_description102,
  inputSchema: { type: 'object', properties: { op: { type: 'string', enum: ['plan', 'harmonise', 'market'] }, answers: { type: 'array', items: { type: 'object', properties: { source: { type: 'string' }, text: { type: 'string' } } }, description: PROSE.quantumProcessingToolboxesBilling_description103 }, symbols: { type: 'array', items: { type: 'string' } }, amounts: { type: 'object', description: PROSE.quantumProcessingToolboxesBilling_description104 }, tenant: { type: 'string' }, domain: { type: 'string' } } },
  run: (args, ctx) => {
    const op = String(args.op ?? 'plan')
    if (op === 'plan') return { op, sources: RATE_SOURCES, requests: RATE_SOURCES.map((r) => ({ id: `currency:${r.id}`, source: r.id, method: 'GET' as const, url: r.url, accept: r.format.startsWith('xml') ? '*/*' : 'application/json' })) /* the BNB's gateway refuses an accept of text/xml (measured 2026-10-26): any accept, the XML comes */, pegs: PEGS, relatedMcps: CURRENCY_MCPS, realtime: PROSE.quantumProcessingToolboxesBilling_realtime105 , forged: market().forged }
    if (op === 'market') return { op, ...market(), says: PROSE.quantumProcessingToolboxesBilling_says106 }
    if (op !== 'harmonise') throw new Error(`op ${op} is not plan, harmonise or market`)
    const answers = arr(args.answers)
    const read = answers.map((a) => listRates(String(a.source), String(a.text ?? '')))
    const tables = read.filter((r): r is RateTable => 'rates' in r)
    const errors = read.filter((r): r is { source: string; error: string } => 'error' in r)
    const symbols = (Array.isArray(args.symbols) && args.symbols.length ? args.symbols.map(String) : ['EUR', 'USD', 'BGN', 'GBP', 'CHF'])
    const forged = symbols.filter((s) => s.toUpperCase() === 'QPU').map(() => ({ code: 'QPU' as const, iso4217: false as const, lead: { id: 'code-currency-QPU', statement: PROSE.quantumProcessingToolboxesBilling_statement107, status: 'open' as const, reason: 'not ISO 4217' } }))
    const rates = harmoniseRates(tables, symbols.filter((s) => s.toUpperCase() !== 'QPU'))
    const host = String(args.tenant ?? 'local'); const domain = typeof args.domain === 'string' ? args.domain : null
    const tld = domain ? domain.split('.').pop()!.toLowerCase() : null
    const amounts = isObj(args.amounts) ? Object.fromEntries(Object.entries(args.amounts as Record<string, number>).map(([k, v]) => [k, convertAmounts(Number(v), rates)])) : {}
    const outcomes = Object.values(rates).reduce<Record<string, number>>((acc, r) => ({ ...acc, [r.outcome]: (acc[r.outcome] ?? 0) + 1 }), {})
    return { op, base: 'EUR', sources: tables.map((t) => ({ source: t.source, date: t.date, currencies: Object.keys(t.rates).length })), errors, rates, outcomes, forged, leads: forged.map((f) => f.lead), tenant: { tenant: host, currency: TENANT_CURRENCY[host] ?? 'EUR' }, domain: domain ? { domain, tld, currency: (tld && DOMAIN_CURRENCY[tld]) ?? 'EUR' } : null, amounts, says: `${tables.length} source(s) read${errors.length ? `, ${errors.length} unreadable` : ''}; ${Object.entries(outcomes).map(([k, v]) => `${v} ${k}`).join(', ')} of ${symbols.length - forged.length} currencies${forged.length ? `; ${forged.length} forged refused` : ''}` }
  },
  widget: flowWidget,
})
const ECB_FIXTURE = `<?xml version="1.0" encoding="UTF-8"?><gesmes:Envelope><Cube><Cube time='2026-10-23'><Cube currency='USD' rate='1.1193'/><Cube currency='GBP' rate='0.83728'/><Cube currency='CHF' rate='0.9227'/></Cube></Cube></gesmes:Envelope>`
const ERAPI_FIXTURE = JSON.stringify({ result: 'success', time_last_update_utc: 'Sun, 25 Oct 2026 00:02:31 +0000', base_code: 'EUR', rates: { USD: 1.120288, BGN: 1.95583, GBP: 0.8381, CHF: 0.9231 } })
const FRANKFURTER_FIXTURE = JSON.stringify({ amount: 1, base: 'EUR', date: '2026-10-23', rates: { GBP: 0.83728, USD: 1.1193 } })

export const BILLING: Toolbox = {
  name: 'billing',
  idea: PROSE.quantumProcessingToolboxesBilling_idea108,
  tools: [stripe, currency],
  examples: [
    { id: 'currency-plan', tool: 'currency', theorem: 'textbook_peg_is_fixed', arguments: { op: 'plan' }, shows: PROSE.quantumProcessingToolboxesBilling_shows109, expect: (s) => (s.requests.length === 5 && s.pegs.BGN.perEur === 1.95583 && s.relatedMcps.length === 9 && s.forged.refused === true && s.forged.code === 'QPU' ? null : JSON.stringify(s.requests)) },
    { id: 'currency-market', tool: 'currency', theorem: 'textbook_market_iso_4217', arguments: { op: 'market' }, shows: PROSE.quantumProcessingToolboxesBilling_shows110, expect: (s) => (s.op === 'market' && s.standard === ISO.iso4217 && s.usd > 0 && s.eur === s.usd / s.rate.usdPerEur && s.forged.refused ? null : JSON.stringify(s)) },
    { id: 'currency-refuse-qpu', tool: 'currency', theorem: 'textbook_peg_is_fixed', arguments: { op: 'harmonise', answers: [{ source: 'ecb', text: ECB_FIXTURE }], symbols: ['EUR', 'QPU', 'USD'] }, shows: PROSE.quantumProcessingToolboxesBilling_shows111, expect: (s) => (s.forged?.[0]?.code === 'QPU' && !s.rates.QPU ? null : JSON.stringify(s.forged)) },
    { id: 'currency-harmonise', tool: 'currency', theorem: 'textbook_peg_is_fixed', arguments: { op: 'harmonise', answers: [{ source: 'ecb', text: ECB_FIXTURE }, { source: 'er-api', text: ERAPI_FIXTURE }, { source: 'frankfurter', text: FRANKFURTER_FIXTURE }], symbols: ['EUR', 'USD', 'BGN', 'GBP'], amounts: { 'qpu-domain-yearly': 43200 }, tenant: 'psg', domain: 'qpu.psg.bg' }, shows: PROSE.quantumProcessingToolboxesBilling_shows112, expect: (s) => (s.rates.USD.outcome === 'agree' && s.rates.USD.rate === 1.1193 && s.rates.BGN.outcome === 'peg' && s.amounts['qpu-domain-yearly'].bgn === 84491.86 && s.domain.currency === 'EUR' ? null : JSON.stringify(s.rates)) },
    { id: 'stripe-fusion', tool: 'stripe', theorem: 'textbook_double_torus', arguments: { op: 'fusion', tools: ['css', 'fold', 'verify', 'clay', 'processor', 'payload', 'seal', 'currency'] }, shows: PROSE.quantumProcessingToolboxesBilling_shows113, expect: (s) => (s.coins === 4 && s.coils === 4 && s.tools.every((r: { side: string; tool: string }) => (r.side === 'coin') === ['css', 'fold', 'verify', 'clay'].includes(r.tool)) && s.theorems.includes('textbook_double_torus') ? null : JSON.stringify(s.tools.map((r: { tool: string; side: string }) => r.tool + ':' + r.side))) },
    { id: 'stripe-plan', tool: 'stripe', theorem: 'textbook_checkout_amount_cents', arguments: { op: 'plan', tenant: 'psg', host: 'qpu.psg.bg', checkout: { subject: 'acme', domains: ['qpu.psg.bg', 'qpu.uuidna.com'], mode: 'subscription', amount: 43200, currency: 'eur', successUrl: 'https://qpu.psg.bg/licence?ok', cancelUrl: 'https://qpu.psg.bg/licence?cancel' } }, shows: PROSE.quantumProcessingToolboxesBilling_shows114, expect: (s) => (s.secret === 'STRIPE_SECRET_KEY_PSG' && s.plan.form['metadata[domains]'] === 'qpu.psg.bg,qpu.uuidna.com' && s.plan.form['line_items[0][price_data][recurring][interval]'] === 'year' ? null : JSON.stringify(s.plan?.form)) },
    { id: 'stripe-margins', tool: 'stripe', theorem: 'textbook_margin_makes_price', arguments: { op: 'catalogue', costs: { 'qpu-iot': 92, 'qpu-metered': 10, 'qpu-delivered': 30 } }, shows: PROSE.quantumProcessingToolboxesBilling_shows115, expect: (s) => (s.margins['qpu-iot/per-million-readings'].margin > 0.9 && s.margins['qpu-metered/per-thousand-calls'].margin > 0.9 && s.margins['qpu-delivered/per-thousand-copies'].margin > 0.9 && s.margins['qpu-domain/yearly'].margin === null && s.margins['qpu-a432/harmonic-default'].cost === null ? null : JSON.stringify(s.margins['qpu-iot/per-million-readings'])) },
    { id: 'stripe-usecases', tool: 'stripe', theorem: 'textbook_difference_leads', arguments: { op: 'usecases', paths: ['/v1/customers', '/v1/customers/{customer}', '/v1/checkout/sessions', '/v1/products', '/v1/prices', '/v1/billing/meters', '/v1/identity/verification_sessions', '/v1/tax/calculations', '/v1/terminal/readers'] }, shows: PROSE.quantumProcessingToolboxesBilling_shows116, expect: (s) => (s.resources === 8 && s.covered.length === 5 && s.uncovered.length === 3 && s.uncovered.includes('identity') && s.leads.length === s.uncovered.length + s.beyond.length && s.leads.every((l: { config?: string | null }) => l.config === 'ecommerce') ? null : JSON.stringify({ resources: s.resources, covered: s.covered.length, uncovered: s.uncovered, leads: s.leads.length })) },
    { id: 'stripe-catalogue', tool: 'stripe', theorem: 'textbook_prices_are_variants_times_currencies', arguments: { op: 'catalogue', tenant: 'uuidna', currencies: ['eur', 'usd'] }, shows: PROSE.quantumProcessingToolboxesBilling_shows117, expect: (s) => (s.variants === CATALOGUE.length && s.products === new Set(CATALOGUE.map((v) => v.product)).size && s.prices === s.variants * 2 && s.catalogue[0].amounts.eur === 0 ? null : `${s.products} products, ${s.prices} prices, ${s.variants} variants`) },
    { id: 'stripe-combinations', tool: 'stripe', theorem: 'textbook_plugin_combinations', arguments: { op: 'catalogue', tenant: 'uuidna' }, shows: PROSE.quantumProcessingToolboxesBilling_shows118, expect: (s) => (s.combinations.space === 512 && s.combinations.variants === 8 && s.combinations.product === 'qpu-combination' && s.combinations.trinities.length === 3 && s.combinations.most.plugins === 9 && /9 of 9 across content\/discovery\/platform/.test(s.combinations.most.description) && s.combinations.most.amounts.eur === 900 * 9 ? null : JSON.stringify(s.combinations?.most ?? s.combinations)) },
    { id: 'stripe-webhook', tool: 'stripe', theorem: 'textbook_webhook_tolerance', arguments: { op: 'webhook', tenant: 'psg', payload: COMPLETED, signature: signStripe(SECRET, 1_700_000_000, COMPLETED), secret: SECRET, now: 1_700_000_100 }, shows: PROSE.quantumProcessingToolboxesBilling_shows119, expect: (s) => (s.valid === true && s.state === 'granted' && s.duplicate === false && s.entry.body.domains.length === 2 ? null : `${s.valid} ${s.why} ${s.state}`) },
  ],
  skill: {
    instructions: PROSE.quantumProcessingToolboxesBilling_instructions120,
    directions: [PROSE.quantumProcessingToolboxesBilling_s121, PROSE.quantumProcessingToolboxesBilling_s122, PROSE.quantumProcessingToolboxesBilling_s123],
    selftest: () => {
      const { check, done } = createChecks()
      check('billing:sha256-vector', hex(hmacSha256(utf8('key'), utf8(PROSE.quantumProcessingToolboxesBilling_s124))) === 'f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8', PROSE.quantumProcessingToolboxesBilling_s125)
      const sig = signStripe(SECRET, 1_700_000_000, COMPLETED)
      check('billing:signature-valid', verifySignature(SECRET, sig, COMPLETED, 1_700_000_010).valid, PROSE.quantumProcessingToolboxesBilling_s126)
      check('billing:signature-other-tenant', !verifySignature('whsec_of_tenant_uuidna', sig, COMPLETED, 1_700_000_010).valid, PROSE.quantumProcessingToolboxesBilling_s127)
      check('billing:signature-replay', !verifySignature(SECRET, sig, COMPLETED, 1_700_000_000 + 3600).valid && !verifySignature(SECRET, sig, COMPLETED.replace('43200', '1'), 1_700_000_010).valid, PROSE.quantumProcessingToolboxesBilling_s128)
      const e1 = toLicenceEntry('psg', JSON.parse(COMPLETED))
      const e1again = toLicenceEntry('psg', JSON.parse(COMPLETED))
      check('billing:idempotent', e1.id === e1again.id && e1.body.state === 'granted' && e1.links.length === 0, PROSE.quantumProcessingToolboxesBilling_s129)
      const renewed = toLicenceEntry('psg', JSON.parse(EVENT('evt_2', 'invoice.paid', 1_731_000_000, { customer: 'cus_1', amount_paid: 43200, currency: 'eur', metadata: { subject: 'acme' } })), [e1])
      const refunded = toLicenceEntry('uuidna', JSON.parse(EVENT('evt_3', 'charge.refunded', 1_732_000_000, { customer: 'cus_1', amount: 43200, currency: 'eur', metadata: { subject: 'acme' } })), [e1, renewed])
      const disputed = toLicenceEntry('psg', JSON.parse(EVENT('evt_4', 'charge.dispute.created', 1_731_500_000, { customer: 'cus_1', metadata: { subject: 'acme' } })), [e1, renewed])
      check('billing:links', renewed.links[0] === e1.id && refunded.links.length === 2 && refunded.body.domains.join() === 'qpu.psg.bg,qpu.uuidna.com', PROSE.quantumProcessingToolboxesBilling_s130)
      const now = 1_733_000_000
      const at = (entries: LicenceEntry[], domain: string) => licenceState(entries, 'acme', domain, now).state
      check('billing:state-across-domains', at([e1], 'qpu.psg.bg') === 'licensed' && at([e1], 'qpu.uuidna.com') === 'licensed' && at([e1], 'qpu.ceci.workers.dev') === 'unlicensed', PROSE.quantumProcessingToolboxesBilling_s131)
      check('billing:state-scenarios', at([e1, renewed], 'qpu.psg.bg') === 'licensed' && at([e1, renewed, refunded], 'qpu.uuidna.com') === 'unlicensed' && at([e1, renewed, disputed], 'qpu.psg.bg') === 'disputed' && at([], 'qpu.psg.bg') === 'unlicensed', PROSE.quantumProcessingToolboxesBilling_s132)
      const plan = planCheckout({ tenant: 'uuidna', host: 'qpu.uuidna.com', subject: 'acme', domains: ['*'], mode: 'payment', amount: 43200, currency: 'eur', successUrl: 'https://qpu.uuidna.com/ok', cancelUrl: 'https://qpu.uuidna.com/no' })
      const changed = toLicenceEntry('psg', JSON.parse(EVENT('evt_5', 'customer.subscription.updated', 1_731_600_000, { customer: 'cus_1', items: { data: [{ quantity: 3, price: { metadata: { product: 'qpu-seat', variant: 'monthly' } } }] }, metadata: { subject: 'acme' } })), [e1, renewed])
      check('billing:variants', changed.body.state === 'changed' && changed.body.product === 'qpu-seat' && changed.body.quantity === 3 && changed.links.length === 2 && licenceState([e1, renewed, changed], 'acme', 'qpu.psg.bg', now).variant === 'monthly', PROSE.quantumProcessingToolboxesBilling_s133)
      const cat = createCatalogue('psg', ['eur', 'bgn'])
      check('billing:catalogue', cat.prices.length === 18 && cat.prices.every((p) => p.form['metadata[tenant]'] === 'psg') && cat.prices.some((p) => p.form['recurring[usage_type]'] === 'metered') && CATALOGUE.every((v) => Object.values(v.amounts).every((a) => Number.isInteger(a) && a >= 0)), PROSE.quantumProcessingToolboxesBilling_s134)
      const usage = getUsage([{ kind: 'usage', date: '2026-10-10T00:00:00Z', body: { subject: 'acme', calls: 1500 } }, { kind: 'usage', date: '2026-10-20T00:00:00Z', body: { subject: 'acme', calls: 600 } }, { kind: 'usage', date: '2026-11-02T00:00:00Z', body: { subject: 'acme', calls: 999 } }], 'acme', Date.parse('2026-10-01T00:00:00Z') / 1000, Date.parse('2026-11-01T00:00:00Z') / 1000)
      check('billing:usage', usage.calls === 2100 && usage.thousands === 3 && usage.form.quantity === '3', PROSE.quantumProcessingToolboxesBilling_s135)
      const settle = settleTransactions([{ id: 'txn_1', amount: 43200, fee: 1278, net: 41922, currency: 'eur', product: 'qpu-domain', tenant: 'psg' }, { id: 'txn_2', amount: 2700, fee: 103, net: 2597, currency: 'eur', product: 'qpu-seat', tenant: 'uuidna' }, { id: 'txn_3', amount: 47500, fee: 1400, net: 46100, currency: 'usd', product: 'qpu-domain', tenant: 'psg' }])
      check('billing:settlement', settle.net.eur === 44519 && settle.net.usd === 46100 && settle.byProduct['qpu-domain:eur'] === 41922 && settle.byTenant['uuidna:eur'] === 2597 && settle.entry.id.length === 36 && settleTransactions([]).transactions === 0, PROSE.quantumProcessingToolboxesBilling_s136)
      check('billing:plan', plan.secret === 'STRIPE_SECRET_KEY_UUIDNA' && plan.form['metadata[domains]'] === '*' && plan.headers['idempotency-key']!.length === 36 && plan.form['line_items[0][price_data][unit_amount]'] === '43200', PROSE.quantumProcessingToolboxesBilling_s137)
      const ecb = listRates('ecb', ECB_FIXTURE) as RateTable; const er = listRates('er-api', ERAPI_FIXTURE) as RateTable; const fr = listRates('frankfurter', FRANKFURTER_FIXTURE) as RateTable
      const h = harmoniseRates([ecb, er, fr], ['EUR', 'USD', 'BGN', 'GBP', 'JPY'])
      check('billing:rates-read-from-every-format', ecb.rates.USD === 1.1193 && ecb.date === '2026-10-23' && er.rates.BGN === 1.95583 && fr.rates.GBP === 0.83728 && 'error' in listRates('ecb', 'not xml') && 'error' in listRates('nowhere', ''), PROSE.quantumProcessingToolboxesBilling_s138)
      check('billing:rates-harmonised-by-median', h.USD!.rate === 1.1193 && h.USD!.outcome === 'agree' && h.USD!.sources.length === 3 && h.BGN!.outcome === 'peg' && h.BGN!.rate === 1.95583 && h.JPY!.outcome === 'erased' && h.EUR!.rate === 1, proseFill(PROSE.quantumProcessingToolboxesBilling_s139, h.USD!.rate, (h.USD!.spread * 100).toFixed(2)))
      const drift = harmoniseRates([ecb, { source: 'x', date: null, base: 'EUR', rates: { USD: 1.2 } }], ['USD'])
      check('billing:drift-named', drift.USD!.outcome === 'drift' && drift.USD!.drifting.includes('x'), PROSE.quantumProcessingToolboxesBilling_s140)
      check('billing:amounts-in-every-currency', convertAmounts(43200, h).usd === 48353.76 && convertAmounts(43200, h).bgn === 84491.86 && convertAmounts(43200, h).eur === 43200, PROSE.quantumProcessingToolboxesBilling_s141)
      check('billing:tenant-and-domain-currency', TENANT_CURRENCY.psg === 'EUR' && DOMAIN_CURRENCY.bg === 'EUR' && DOMAIN_CURRENCY.com === 'USD', PROSE.quantumProcessingToolboxesBilling_s142)
      const m = market()
      check('billing:market-iso-4217', m.usd > 0 && m.eur === m.usd / m.rate.usdPerEur && m.standard === ISO.iso4217 && m.forged.refused && m.from.length === 3 && !CATALOGUE.some((v) => 'qpu' in v.amounts), 'market ISO 4217; QPU refused')
      return done()
    },
  },
}
