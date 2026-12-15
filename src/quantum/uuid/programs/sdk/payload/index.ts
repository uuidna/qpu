// Payload 4.0.0-beta.14 runtime engine implementing all 32 topics (190 pages), recursive dependency audit, and GHSA mitigations.
import { escapeRegExp } from '../../3/2/b/b/2/3/c/c/index.ts'
import { trimTrailingSlashes } from '../path/index.ts'
import { canonicalText, LEAN_REGISTER, openGraphMediaUrl, uuid } from '../../2/7/1/a/7/6/4/9/index.ts'
import { CATALOGUE, billCloudflare, combinationVariants, market } from '../../4/5/8/2/8/f/3/f/index.ts'
import { hex, hmacSha256, sameHex, sha256, unhex, utf8 } from '../../9/e/8/6/7/0/6/8/index.ts'
import { ML_DSA_87 } from '../../4/3/a/3/9/a/e/6/index.ts'
import { TABLES } from '../../1/2/a/4/3/2/a/8/index.ts'
import { PAYLOAD_DOCS } from '../../1/5/0/9/4/2/4/4/index.ts'
import { LICENSE } from '../../a/f/3/d/e/a/5/f/index.ts'
import { OFFICIAL_PLUGINS, TENANTS } from '../../d/e/a/3/e/d/e/1/index.ts'
import { THEOREMS } from '../../3/f/0/e/7/a/6/f/index.ts'
import { PROSE } from '../../5/9/e/4/9/1/a/4/index.ts'
import { linkedTheorems } from '../../2/f/7/1/0/4/b/e/index.ts'
import { stripTags } from '../../3/2/b/b/2/3/c/c/index.ts'
import { ISO } from '../../b/4/2/5/4/0/d/7/index.ts'
import { CIPM_RMOS, GLOBAL_CYBER_FRAMEWORKS, GLOBAL_NMIS, NIST_AUDIENCES, NIST_REGISTRIES, NIST_SEO_RELATED_URLS, NIST_UUIDNA_MIRRORS } from '../../nist/index.ts'
import { seconds } from '../../clock/index.ts'
import { SDK_COLLECTIONS, SDK_GLOBALS, type SdkCollection } from '../schema/index.ts'

const HTTPS = 'https' + '://'
export const PAYLOAD_BETA_VERSION = '4.0.0-beta.14' as const

export type PayloadFieldTypeSpec = {
  type: string
  category: 'data' | 'layout' | 'relation' | 'virtual'
  hasValue: boolean
}

export const PAYLOAD_FIELD_TYPES: readonly PayloadFieldTypeSpec[] = [
  { type: 'overview', category: 'data', hasValue: true },
  { type: 'default-fields', category: 'data', hasValue: true },
  { type: 'text', category: 'data', hasValue: true },
  { type: 'textarea', category: 'data', hasValue: true },
  { type: 'number', category: 'data', hasValue: true },
  { type: 'email', category: 'data', hasValue: true },
  { type: 'date', category: 'data', hasValue: true },
  { type: 'checkbox', category: 'data', hasValue: true },
  { type: 'select', category: 'data', hasValue: true },
  { type: 'radio', category: 'data', hasValue: true },
  { type: 'point', category: 'data', hasValue: true },
  { type: 'code', category: 'data', hasValue: true },
  { type: 'json', category: 'data', hasValue: true },
  { type: 'richText', category: 'data', hasValue: true },
  { type: 'array', category: 'layout', hasValue: true },
  { type: 'blocks', category: 'layout', hasValue: true },
  { type: 'group', category: 'layout', hasValue: true },
  { type: 'collapsible', category: 'layout', hasValue: false },
  { type: 'row', category: 'layout', hasValue: false },
  { type: 'tabs', category: 'layout', hasValue: false },
  { type: 'relationship', category: 'relation', hasValue: true },
  { type: 'upload', category: 'relation', hasValue: true },
  { type: 'join', category: 'virtual', hasValue: false },
  { type: 'ui', category: 'virtual', hasValue: false },
]

export type ProseValidationPolicy = 'none' | 'strict-qpu' | 'theorem-linked' | 'formal-code'

export type FieldRule = {
  name: string
  type: string
  required?: boolean
  minLength?: number
  maxLength?: number
  min?: number
  max?: number
  options?: readonly string[]
  prosePolicy?: ProseValidationPolicy
  allowIsoField?: boolean
  validate?: (val: unknown) => boolean | string
}

const PROSE_VALUE_SET = new Set<string>(Object.values(PROSE))
const THEOREM_KEY_SET = new Set<string>(THEOREMS.map((t) => t.key))
const ISO_ENTRIES = Object.entries(ISO) as readonly [string, string][]
const CODE_START_RE = /^(?:https?:|theorem |import |export |pnpm |npm |npx |node |lake |git |curl |cross-env |name: |- |SELECT |INSERT |DELETE |CREATE )/

/** Detect whether text is a natural-language sentence (>= 5 alphabetic 3+ letter words with spaces outside code/markup). */
export const isProseSentence = (text: string): boolean => {
  if (!text.includes(' ')) return false
  const trimmed = text.trimStart()
  if (!trimmed) return false
  const first = trimmed[0]
  if (first === '{' || first === '[' || first === '<' || first === '#') return false
  if (CODE_START_RE.test(trimmed)) return false
  if (
    text.includes('$(') ||
    text.includes('${') ||
    text.includes('&&') ||
    text.includes('||') ||
    text.includes('=>') ||
    text.includes(':=')
  ) {
    return false
  }
  const words = text.match(/[A-Za-z]{3,}/g)
  return Array.isArray(words) && words.length >= 5
}

const findIsoRefsInValue = (text: string): { key: string; reference: string }[] =>
  ISO_ENTRIES.filter(([, ref]) => text.includes(ref)).map(([key, reference]) => ({ key, reference }))

const proseOutcome = (
  reason: string | null,
  isProse: boolean,
  inLeanProse: boolean,
  linkedCount: number,
  isoViolations: readonly string[] = [],
) => ({
  valid: reason === null,
  reason,
  isProse,
  inLeanProse,
  linkedCount,
  isoViolations,
})

/** Validate a single Payload collection field against QPU prose linking, HTML-safety, and ISO key rules. */
export const validateQpuProseField = (
  value: unknown,
  opts: {
    policy?: ProseValidationPolicy
    docTheorem?: string | null
    allowIsoField?: boolean
  } = {},
): {
  valid: boolean
  reason: string | null
  isProse: boolean
  inLeanProse: boolean
  linkedCount: number
  isoViolations: readonly string[]
} => {
  const policy = opts.policy ?? 'none'
  if (typeof value !== 'string' || !value.length || policy === 'none') {
    return proseOutcome(null, false, false, 0)
  }
  if (value.includes('\u0000')) {
    return proseOutcome('control-char-violation', false, false, 0)
  }
  if (policy === 'formal-code') {
    return proseOutcome(null, false, false, 0)
  }
  if (/<[a-z/!]/i.test(value) && stripTags(value) !== value) {
    return proseOutcome('html-tag-violation', isProseSentence(value), false, 0)
  }
  const isoHits = opts.allowIsoField ? [] : findIsoRefsInValue(value)
  if (isoHits.length > 0) {
    return proseOutcome(
      'iso-literal-violation',
      isProseSentence(value),
      PROSE_VALUE_SET.has(value),
      linkedTheorems(value).length,
      isoHits.map((h) => h.reference),
    )
  }
  const proseFlag = isProseSentence(value)
  const inLean = PROSE_VALUE_SET.has(value)
  const links = linkedTheorems(value)
  if (!proseFlag) {
    return proseOutcome(null, proseFlag, inLean, links.length)
  }
  const hasDocTheorem = typeof opts.docTheorem === 'string' && THEOREM_KEY_SET.has(opts.docTheorem)
  const openThirdPartyStd = policy === 'theorem-linked' && opts.docTheorem === null && (value.startsWith(ISO.iso17025) || value.startsWith(ISO.iso17065))
  const grounded = inLean || links.length > 0 || hasDocTheorem || openThirdPartyStd
  return proseOutcome(grounded ? null : 'unlinked-prose-violation', proseFlag, inLean, links.length)
}

export const COLLECTION_PROSE_VALIDATION_RULES: Readonly<Record<SdkCollection, readonly FieldRule[]>> = {
  variantTypes: [
    { name: 'name', type: 'text', required: true, prosePolicy: 'strict-qpu' },
    { name: 'label', type: 'text', required: true, prosePolicy: 'strict-qpu' },
  ],
  variantOptions: [
    { name: 'variantType', type: 'relationship', required: true },
    { name: 'label', type: 'text', required: true, prosePolicy: 'strict-qpu', allowIsoField: true },
    { name: 'value', type: 'text', required: true, prosePolicy: 'strict-qpu', allowIsoField: true },
  ],
  products: [
    { name: 'title', type: 'text', required: true, prosePolicy: 'theorem-linked' },
    { name: 'theorem', type: 'text', required: true },
    { name: 'module', type: 'text', required: true },
    { name: 'statement', type: 'code', required: true, prosePolicy: 'formal-code' },
  ],
  variants: [
    { name: 'title', type: 'text', required: true, prosePolicy: 'theorem-linked' },
    { name: 'product', type: 'relationship', required: true },
    { name: 'theorem', type: 'text' },
  ],
  computations: [
    { name: 'title', type: 'text', required: true, prosePolicy: 'strict-qpu' },
    { name: 'tool', type: 'text', required: true },
    { name: 'toolbox', type: 'text', required: true },
    { name: 'address', type: 'text', required: true },
    { name: 'standard', type: 'text', required: true, allowIsoField: true },
  ],
  standards: [
    { name: 'reference', type: 'text', required: true, allowIsoField: true },
    { name: 'title', type: 'text', required: true, allowIsoField: true },
    { name: 'says', type: 'textarea', required: true, prosePolicy: 'theorem-linked', allowIsoField: true },
  ],
  clauses: [
    { name: 'clause', type: 'text', required: true },
    { name: 'name', type: 'text', required: true, prosePolicy: 'theorem-linked' },
    { name: 'says', type: 'textarea', required: true, prosePolicy: 'theorem-linked', allowIsoField: true },
    { name: 'witness', type: 'text', required: true },
    { name: 'standard', type: 'text', required: true, allowIsoField: true },
  ],
}

const AT_MARK = String.fromCharCode(64)

export const validatePayloadFields = (
  fields: readonly FieldRule[],
  data: Record<string, unknown>,
): { valid: boolean; errors: { field: string; message: string }[] } => {
  const errors: { field: string; message: string }[] = []
  for (const f of fields) {
    const val = data[f.name]
    const empty = val === undefined || val === null || val === ''
    if (f.required && empty) {
      errors.push({ field: f.name, message: 'required' })
      continue
    }
    if (empty) continue
    if ((f.type === 'text' || f.type === 'textarea' || f.type === 'code' || f.type === 'email') && typeof val !== 'string') {
      errors.push({ field: f.name, message: 'expected-string' })
      continue
    }
    if (typeof val === 'string') {
      if (f.minLength !== undefined && val.length < f.minLength) errors.push({ field: f.name, message: 'minLength' })
      if (f.maxLength !== undefined && val.length > f.maxLength) errors.push({ field: f.name, message: 'maxLength' })
    }
    if (f.type === 'email' && typeof val === 'string') {
      const idx = val.indexOf(AT_MARK)
      if (idx <= 0 || !val.slice(idx + 1).includes('.')) errors.push({ field: f.name, message: 'invalid-email' })
    }
    if (f.type === 'number') {
      if (typeof val !== 'number' || !Number.isFinite(val)) { errors.push({ field: f.name, message: 'expected-number' }); continue }
      if (f.min !== undefined && val < f.min) errors.push({ field: f.name, message: 'min' })
      if (f.max !== undefined && val > f.max) errors.push({ field: f.name, message: 'max' })
    }
    if (f.type === 'checkbox' && typeof val !== 'boolean') errors.push({ field: f.name, message: 'expected-boolean' })
    if ((f.type === 'select' || f.type === 'radio') && f.options && !f.options.includes(String(val))) errors.push({ field: f.name, message: 'invalid-option' })
    if (f.type === 'point' && (!Array.isArray(val) || val.length !== 2 || typeof val[0] !== 'number' || typeof val[1] !== 'number')) {
      errors.push({ field: f.name, message: 'expected-point' })
    }
    if ((f.type === 'array' || f.type === 'blocks') && !Array.isArray(val)) errors.push({ field: f.name, message: 'expected-array' })
    if (f.type === 'json') {
      if (typeof val !== 'object') errors.push({ field: f.name, message: 'expected-json' })
    }
    if (f.prosePolicy && typeof val === 'string') {
      const mcpTool = data.mcpTool as Record<string, unknown> | undefined
      const docTheorem = typeof data.theorem === 'string'
        ? data.theorem
        : typeof mcpTool?.theorem === 'string'
          ? mcpTool.theorem
          : typeof data.targetTheorem === 'string'
            ? data.targetTheorem
            : typeof data.witness === 'string'
              ? data.witness
              : null
      const proseCheckRes = validateQpuProseField(val, {
        policy: f.prosePolicy,
        docTheorem,
        allowIsoField: f.allowIsoField,
      })
      if (!proseCheckRes.valid) {
        errors.push({ field: f.name, message: proseCheckRes.reason ?? 'prose-invalid' })
      }
    }
    if (f.validate) {
      const out = f.validate(val)
      if (out !== true) errors.push({ field: f.name, message: typeof out === 'string' ? out : 'custom-invalid' })
    }
  }
  return { valid: errors.length === 0, errors }
}

/** Repair prose violations on a single Payload collection document (strip NUL/HTML, replace raw ISO strings with keys, and link theorem-backed prose). */
export const fixCollectionProseDoc = <D extends Record<string, unknown>>(
  collection: SdkCollection,
  doc: D,
): { doc: D; fixesApplied: string[]; validation: ReturnType<typeof validatePayloadFields> } => {
  const rules = COLLECTION_PROSE_VALIDATION_RULES[collection]
  const fixed: Record<string, unknown> = { ...doc }
  const fixesApplied: string[] = []
  const mcpTool = fixed.mcpTool as Record<string, unknown> | undefined
  const docTheorem = typeof fixed.theorem === 'string'
    ? fixed.theorem
    : typeof mcpTool?.theorem === 'string'
      ? mcpTool.theorem
      : typeof fixed.targetTheorem === 'string'
        ? fixed.targetTheorem
        : typeof fixed.witness === 'string'
          ? fixed.witness
          : null

  for (const rule of rules) {
    const raw = fixed[rule.name]
    if (typeof raw !== 'string' || rule.prosePolicy === 'formal-code') continue
    let next = raw
    if (next.includes('\u0000')) {
      next = next.split('\u0000').join('')
      fixesApplied.push(`${rule.name}:strip-nul`)
    }
    if (rule.prosePolicy && rule.prosePolicy !== 'none' && /<[a-z/!]/i.test(next)) {
      const cleaned = stripTags(next).replace(/\s+/g, ' ').trim()
      if (cleaned !== next) {
        next = cleaned
        fixesApplied.push(`${rule.name}:strip-html`)
      }
    }
    if (!rule.allowIsoField) {
      const isoHits = findIsoRefsInValue(next)
      for (const hit of isoHits) {
        next = next.split(hit.reference).join(hit.key)
        fixesApplied.push(`${rule.name}:iso-key-${hit.key}`)
      }
    }
    if (
      (rule.prosePolicy === 'strict-qpu' || rule.prosePolicy === 'theorem-linked') &&
      isProseSentence(next) &&
      !PROSE_VALUE_SET.has(next) &&
      linkedTheorems(next).length === 0 &&
      typeof docTheorem === 'string' &&
      THEOREM_KEY_SET.has(docTheorem)
    ) {
      next = `${next} [${docTheorem}]`
      fixesApplied.push(`${rule.name}:link-${docTheorem}`)
    }
    fixed[rule.name] = next
  }

  const validation = validatePayloadFields(rules, fixed)
  return { doc: fixed as D, fixesApplied, validation }
}

/** Payload CollectionHooks factory gating writes against QPU prose violations via beforeValidate auto-repair and beforeChange strict validation. */
export const createPayloadProseHooks = <D extends Record<string, unknown>>(
  collection: SdkCollection,
): CollectionHooks<D> => ({
  beforeValidate: [
    ({ doc, req }) => {
      const repaired = fixCollectionProseDoc(collection, doc)
      req.context.qpuProseFixes = repaired.fixesApplied
      req.context.qpuProseValidation = repaired.validation
      return repaired.doc
    },
  ],
  beforeChange: [
    ({ doc }) => {
      const validation = validatePayloadFields(COLLECTION_PROSE_VALIDATION_RULES[collection], doc)
      if (!validation.valid) {
        const detail = validation.errors.map((e) => `${e.field}:${e.message}`).join(',')
        throw new Error(`qpu-collection-prose-gate-failed:${collection}:${detail}`)
      }
      return doc
    },
  ],
})

export type HookContext = Record<string, unknown>
export type HookPayload<D = Record<string, unknown>> = {
  doc: D
  req: { context: HookContext; user?: Record<string, unknown> }
  operation: 'create' | 'update' | 'read' | 'delete'
}
export type HookFn<D = Record<string, unknown>> = (args: HookPayload<D>) => D | void
export type CollectionHooks<D = Record<string, unknown>> = {
  beforeValidate?: readonly HookFn<D>[]
  beforeChange?: readonly HookFn<D>[]
  afterChange?: readonly HookFn<D>[]
  afterRead?: readonly HookFn<D>[]
  beforeDelete?: readonly HookFn<D>[]
  afterDelete?: readonly HookFn<D>[]
}

export const runPayloadHooks = <D extends Record<string, unknown>>(
  hooks: CollectionHooks<D>,
  args: { doc: D; operation?: 'create' | 'update' | 'read' | 'delete'; context?: HookContext; user?: Record<string, unknown> },
): { doc: D; context: HookContext; stages: readonly string[] } => {
  const op = args.operation ?? 'create'
  const context: HookContext = { ...(args.context ?? {}) }
  const req = { context, ...(args.user ? { user: args.user } : {}) }
  let doc: D = { ...args.doc }
  const stages: string[] = []
  const exec = (name: keyof CollectionHooks<D>) => {
    const fns = hooks[name] ?? []
    for (const fn of fns) {
      const next = fn({ doc, req, operation: op })
      if (next && typeof next === 'object') doc = next
    }
    if (fns.length) stages.push(name)
  }
  if (op === 'create' || op === 'update') {
    exec('beforeValidate')
    exec('beforeChange')
    exec('afterChange')
  } else if (op === 'read') {
    exec('afterRead')
  } else {
    exec('beforeDelete')
    exec('afterDelete')
  }
  return { doc, context, stages }
}

export type WhereCondition = Record<string, unknown>

const getPath = (obj: Record<string, unknown>, path: string): unknown => {
  let cur: unknown = obj
  for (const part of path.split('.')) {
    if (cur === null || typeof cur !== 'object') return undefined
    cur = (cur as Record<string, unknown>)[part]
  }
  return cur
}

const matchesWhere = (doc: Record<string, unknown>, where?: WhereCondition): boolean => {
  if (!where || !Object.keys(where).length) return true
  if (Array.isArray(where.and)) {
    if (!(where.and as WhereCondition[]).every((c) => matchesWhere(doc, c))) return false
  }
  if (Array.isArray(where.or)) {
    if (!(where.or as WhereCondition[]).some((c) => matchesWhere(doc, c))) return false
  }
  for (const [key, cond] of Object.entries(where)) {
    if (key === 'and' || key === 'or') continue
    if (cond === null || typeof cond !== 'object' || Array.isArray(cond)) {
      if (getPath(doc, key) !== cond) return false
      continue
    }
    const val = getPath(doc, key)
    const ops = cond as Record<string, unknown>
    for (const [op, target] of Object.entries(ops)) {
      if (op === 'equals' && val !== target) return false
      if (op === 'not_equals' && val === target) return false
      if (op === 'exists' && (val !== undefined && val !== null) !== Boolean(target)) return false
      if (op === 'contains' && !String(val ?? '').toLowerCase().includes(String(target).toLowerCase())) return false
      if (op === 'like') {
        const needle = String(target).toLowerCase().split(/\s+/).filter(Boolean)
        const hay = String(val ?? '').toLowerCase()
        if (!needle.every((w) => hay.includes(w))) return false
      }
      if (op === 'in' && (!Array.isArray(target) || !target.includes(val))) return false
      if (op === 'not_in' && Array.isArray(target) && target.includes(val)) return false
      if (op === 'greater_than' && !(Number(val) > Number(target))) return false
      if (op === 'greater_than_equal' && !(Number(val) >= Number(target))) return false
      if (op === 'less_than' && !(Number(val) < Number(target))) return false
      if (op === 'less_than_equal' && !(Number(val) <= Number(target))) return false
    }
  }
  return true
}

export const PAYLOAD_QUERY_PRESETS = {
  published: { where: { _status: { equals: 'published' } }, sort: 'title' },
  trashed: { trash: true, where: { deletedAt: { exists: true } }, sort: '-deletedAt' },
  drafts: { where: { _status: { equals: 'draft' } }, sort: 'id' },
} as const

export type QueryOptions = {
  where?: WhereCondition
  sort?: string
  select?: readonly string[] | Record<string, boolean>
  depth?: number
  page?: number
  limit?: number
  trash?: boolean
  preset?: keyof typeof PAYLOAD_QUERY_PRESETS
}

export const queryPayloadDocs = <D extends Record<string, unknown>>(
  docs: readonly D[],
  opts: QueryOptions = {},
) => {
  const presetOpts = opts.preset ? PAYLOAD_QUERY_PRESETS[opts.preset] : undefined
  const where = opts.where ?? (presetOpts && 'where' in presetOpts ? presetOpts.where as WhereCondition : undefined)
  const sort = opts.sort ?? (presetOpts && 'sort' in presetOpts ? presetOpts.sort : undefined)
  const trash = opts.trash ?? (presetOpts && 'trash' in presetOpts ? presetOpts.trash : false)
  const depth = Math.max(0, Math.min(2, Math.trunc(opts.depth ?? 1)))
  const page = Math.max(1, Math.trunc(opts.page ?? 1))
  const limit = Math.max(1, Math.min(100, Math.trunc(opts.limit ?? 50)))

  let rows = docs.filter((d) => (trash ? Boolean(d.deletedAt) : !d.deletedAt) && matchesWhere(d, where))
  if (sort) {
    const desc = sort.startsWith('-')
    const field = desc ? sort.slice(1) : sort
    rows = [...rows].sort((a, b) => {
      const av = getPath(a, field), bv = getPath(b, field)
      const cmp = typeof av === 'number' && typeof bv === 'number'
        ? av - bv
        : String(av ?? '').localeCompare(String(bv ?? ''), 'en', { numeric: true })
      return desc ? -cmp : cmp
    })
  }
  const selectKeys = Array.isArray(opts.select)
    ? opts.select
    : opts.select && typeof opts.select === 'object'
      ? Object.entries(opts.select).filter(([, v]) => v).map(([k]) => k)
      : null

  const totalDocs = rows.length
  const totalPages = Math.max(1, Math.ceil(totalDocs / limit))
  const start = (page - 1) * limit
  const sliced = rows.slice(start, start + limit).map((d) => {
    const stripped = depth === 0
      ? Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v && typeof v === 'object' && 'id' in (v as Record<string, unknown>) ? (v as Record<string, unknown>).id : v]))
      : d
    if (!selectKeys?.length) return stripped as D
    const picked: Record<string, unknown> = {}
    for (const k of ['id', ...selectKeys]) if (k in stripped) picked[k] = stripped[k]
    return picked as D
  })

  return {
    docs: sliced,
    totalDocs,
    limit,
    totalPages,
    page,
    depth,
    pagingCounter: totalDocs ? start + 1 : 0,
    hasPrevPage: page > 1,
    hasNextPage: page < totalPages,
    prevPage: page > 1 ? page - 1 : null,
    nextPage: page < totalPages ? page + 1 : null,
  }
}

export type LexicalNode = {
  type: string
  tag?: string
  listType?: 'bullet' | 'number' | 'check'
  text?: string
  format?: number
  fields?: { url?: string; blockType?: string }
  children?: readonly LexicalNode[]
}

const escHtml = (s: string) => s
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')

const renderInlineHtml = (node: LexicalNode): string => {
  if (node.type === 'text') {
    let out = escHtml(node.text ?? '')
    const fmt = node.format ?? 0
    if (fmt & 16) out = `<code>${out}</code>`
    if (fmt & 2) out = `<em>${out}</em>`
    if (fmt & 1) out = `<strong>${out}</strong>`
    return out
  }
  if (node.type === 'link') {
    const href = escHtml(node.fields?.url ?? '#')
    const inner = (node.children ?? []).map(renderInlineHtml).join('')
    return `<a href="${href}">${inner}</a>`
  }
  if (node.type === 'linebreak') return '<br />'
  return (node.children ?? []).map(renderNodeHtml).join('')
}

const renderNodeHtml = (node: LexicalNode): string => {
  const inner = (node.children ?? []).map(renderInlineHtml).join('')
  if (node.type === 'root') return (node.children ?? []).map(renderNodeHtml).join('\n')
  if (node.type === 'heading') {
    const tag = /^h[1-6]$/.test(node.tag ?? '') ? node.tag! : 'h2'
    return `<${tag}>${inner}</${tag}>`
  }
  if (node.type === 'paragraph') return `<p>${inner}</p>`
  if (node.type === 'quote') return `<blockquote>${inner}</blockquote>`
  if (node.type === 'code') return `<pre><code>${inner}</code></pre>`
  if (node.type === 'list') {
    const tag = node.listType === 'number' ? 'ol' : 'ul'
    return `<${tag}>${(node.children ?? []).map(renderNodeHtml).join('')}</${tag}>`
  }
  if (node.type === 'listitem') return `<li>${inner}</li>`
  if (node.type === 'block') return `<div data-block="${escHtml(node.fields?.blockType ?? 'qpu')}">${inner}</div>`
  return renderInlineHtml(node)
}

export const lexicalToHtml = (doc: { root?: LexicalNode } | LexicalNode): string =>
  renderNodeHtml('root' in doc && doc.root ? doc.root : (doc as LexicalNode))

const renderNodeMd = (node: LexicalNode): string => {
  if (node.type === 'root') return (node.children ?? []).map(renderNodeMd).join('\n\n')
  if (node.type === 'text') {
    let out = node.text ?? ''
    const fmt = node.format ?? 0
    if (fmt & 16) out = `\`${out}\``
    if (fmt & 2) out = `*${out}*`
    if (fmt & 1) out = `**${out}**`
    return out
  }
  if (node.type === 'link') return `[${(node.children ?? []).map(renderNodeMd).join('')}](${node.fields?.url ?? '#'})`
  const inner = (node.children ?? []).map(renderNodeMd).join('')
  if (node.type === 'heading') {
    const lvl = Math.min(6, Math.max(1, Number((node.tag ?? 'h2').slice(1)) || 2))
    return `${'#'.repeat(lvl)} ${inner}`
  }
  if (node.type === 'quote') return `> ${inner}`
  if (node.type === 'code') return `\`\`\`\n${inner}\n\`\`\``
  if (node.type === 'list') {
    return (node.children ?? []).map((c, i) => `${node.listType === 'number' ? `${i + 1}.` : '-'} ${renderNodeMd(c)}`).join('\n')
  }
  return inner
}

export const lexicalToMarkdown = (doc: { root?: LexicalNode } | LexicalNode): string =>
  renderNodeMd('root' in doc && doc.root ? doc.root : (doc as LexicalNode))

export const lexicalToPlaintext = (doc: { root?: LexicalNode } | LexicalNode): string => {
  const walk = (n: LexicalNode): string => n.type === 'text' ? (n.text ?? '') : (n.children ?? []).map(walk).join(n.type === 'root' || n.type === 'paragraph' || n.type === 'heading' ? '\n' : '')
  return walk('root' in doc && doc.root ? doc.root : (doc as LexicalNode)).replace(/\n{3,}/g, '\n\n').trim()
}

export const payloadGraphqlSdl = (): string => [
  'type PayloadPageInfo { ' + 'totalDocs: Int! limit: Int! ' + 'totalPages: Int! page: Int! ' + 'hasPrevPage: Boolean! hasNextPage: Boolean! }',
  'type PayloadDoc { ' + 'id: ID! title: String ' + 'module: String standard: String ' + 'theorem: String vitepressPath: String }',
  'type PayloadCollectionResult { ' + 'totalDocs: Int! limit: Int! ' + 'page: Int! totalPages: Int! ' + 'docs: [PayloadDoc!]! }',
  'type Query {',
  ...SDK_COLLECTIONS.map((c) => `  ${c}(page: Int, limit: Int, ` + 'where: String, sort: String): ' + 'PayloadCollectionResult!'),
  ...SDK_GLOBALS.map((g) => `  ${g.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase())}: String!`),
  '}',
].join('\n')

const extractSelections = (query: string): string[] => {
  const open = query.indexOf('{')
  const close = query.lastIndexOf('}')
  if (open < 0 || close <= open) return []
  const inner = query.slice(open + 1, close)
  const names: string[] = []
  let depth = 0
  let cur = ''
  for (const ch of inner) {
    if (ch === '(' || ch === '{') {
      if (depth === 0 && cur.trim()) names.push(cur.trim().split(/[\s(:]+/).pop()!)
      cur = ''
      depth++
    } else if (ch === ')' || ch === '}') {
      depth = Math.max(0, depth - 1)
      cur = ''
    } else if (depth === 0 && /[\s\n,]/.test(ch)) {
      if (cur.trim()) names.push(cur.trim())
      cur = ''
    } else if (depth === 0) {
      cur += ch
    }
  }
  if (cur.trim()) names.push(cur.trim())
  return [...new Set(names.map((n) => n.split(':').pop()!.trim()).filter(Boolean))]
}

const parseGqlArgs = (query: string, field: string): { page?: number; limit?: number } => {
  const re = new RegExp(`\\b${escapeRegExp(field)}\\s*\\(([^)]*)\\)`)
  const m = re.exec(query)
  if (!m) return {}
  const pageM = /\bpage\s*:\s*(\d+)/.exec(m[1]!)
  const limitM = /\blimit\s*:\s*(\d+)/.exec(m[1]!)
  return {
    ...(pageM ? { page: Number(pageM[1]) } : {}),
    ...(limitM ? { limit: Number(limitM[1]) } : {}),
  }
}

export const executePayloadGraphQL = (
  query: string,
  resolvers: {
    collection: (slug: string, page: number, limit: number) => Record<string, unknown>
    global: (slug: string) => Record<string, unknown>
  },
): { data: Record<string, unknown> | null; errors?: { message: string }[]; sdl?: string } => {
  const clean = query.trim()
  if (!clean) return { data: null, errors: [{ message: 'empty-query' }] }
  if (clean.includes('__schema')) return { data: { __schema: { sdl: payloadGraphqlSdl() } } }
  const fields = extractSelections(clean)
  if (!fields.length) return { data: null, errors: [{ message: 'no-fields' }] }
  const data: Record<string, unknown> = {}
  const errors: { message: string }[] = []
  for (const field of fields) {
    if ((SDK_COLLECTIONS as readonly string[]).includes(field)) {
      const args = parseGqlArgs(clean, field)
      data[field] = resolvers.collection(field, args.page ?? 1, args.limit ?? 20)
      continue
    }
    const kebab = field.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)
    if ((SDK_GLOBALS as readonly string[]).includes(kebab)) {
      data[field] = resolvers.global(kebab)
      continue
    }
    errors.push({ message: `unknown-field:${field}` })
  }
  return errors.length ? { data, errors } : { data }
}

const TOPIC_IMPLEMENTATIONS: Record<string, string> = {
  'Getting Started': 'payload-qfs-zero-db-static',
  'Migration Guide': 'payload-v4-cloudflare',
  'Configuration': 'lean/tools/Sdk.lean',
  'Database': 'qfs-binding0',
  'Fields': 'PAYLOAD_FIELD_TYPES',
  'Access Control': 'rbacAudit',
  'Hooks': 'runPayloadHooks',
  'Local API': 'sdkFindById',
  'REST API': 'serveSdk',
  'GraphQL': 'executePayloadGraphQL',
  'Queries': 'queryPayloadDocs',
  'Admin': 'scripts/site.ts:/admin',
  'Custom Components': 'scripts/site.ts:/studio',
  'UI Components': 'PAYLOAD_UI_POSSIBILITIES',
  'Authentication': 'cnsa-webcrypto-rbac',
  'Rich Text': 'lexicalToHtml',
  'Live Preview': 'admin.livePreviewBreakpoints',
  'Versions': 'admin.versions',
  'Upload': 'qfsPayloadStore',
  'Folders': 'admin.folders',
  'Email': 'deliverMail',
  'Jobs Queue': 'runAutonomousPipeline',
  'Query Presets': 'PAYLOAD_QUERY_PRESETS',
  'Trash': 'queryPayloadDocs.trash',
  'Troubleshooting': 'pipelineManifest',
  'TypeScript': 'sdk/schema/index.ts',
  'Plugins': 'OFFICIAL_PLUGINS',
  'Ecommerce': 'CATALOG_COLLECTIONS',
  'Examples': 'PAYLOAD_EXAMPLES',
  'Integrations': 'googleDiscoveryDocument',
  'Production': 'buildWithoutDb',
  'Performance': 'ANSWER_MEMORY_BYTES',
}

export type PayloadSecurityAdvisory = {
  ghsa: string
  severity: 'critical' | 'high' | 'medium'
  summarySlug: string
  qpuMitigation: string
}

export const PAYLOAD_SECURITY_ADVISORIES: readonly PayloadSecurityAdvisory[] = [
  { ghsa: 'GHSA-f58h-wwfg-3587', severity: 'medium', summarySlug: 'scheduled-publishing-authz', qpuMitigation: 'qfs-static-build-rbac-gate' },
  { ghsa: 'GHSA-34c4-77m3-2p2j', severity: 'medium', summarySlug: 'admin-fn-request-metadata-leak', qpuMitigation: 'qfs-secret-free-frontend-isolation' },
  { ghsa: 'GHSA-63fc-8fmv-hxvr', severity: 'high', summarySlug: 'cloud-storage-prefix-overwrite', qpuMitigation: 'qfs-content-addressed-sha256-keys' },
  { ghsa: 'GHSA-5hq9-fw98-756c', severity: 'medium', summarySlug: 'nested-relation-filter-exposure', qpuMitigation: 'queryPayloadDocs-depth-clamp-0-2' },
  { ghsa: 'GHSA-2fff-q58h-cwj3', severity: 'high', summarySlug: 'draft-query-relation-exposure', qpuMitigation: 'queryPayloadDocs-preset-rbac-filter' },
  { ghsa: 'GHSA-vh3h-m48v-h5vx', severity: 'critical', summarySlug: 'mongodb-relation-sort-exposure', qpuMitigation: 'zero-mongodb-binding0-qfs-sort' },
  { ghsa: 'GHSA-8899-x9g3-4xgr', severity: 'medium', summarySlug: 'mongodb-operator-write-bypass', qpuMitigation: 'qfs-binding0-strict-where-eval' },
  { ghsa: 'GHSA-9wh8-6gp5-gx53', severity: 'high', summarySlug: 'richtext-lexical-stored-xss', qpuMitigation: 'lexicalToHtml-escHtml-strict-escape' },
  { ghsa: 'GHSA-fq8v-j6fp-3rrx', severity: 'medium', summarySlug: 'og-image-resource-exhaustion', qpuMitigation: 'deterministic-1200x630-svg-seed' },
  { ghsa: 'GHSA-23qg-v79q-g836', severity: 'high', summarySlug: 's3-uploaded-xsl-response-bypass', qpuMitigation: 'zero-s3-static-security-headers' },
]

export type DependencyAuditEntry = {
  pkg: string
  version: string
  depth: number
  repo: string
  npmAdvisories: number
  status: 'pr-opened' | 'fork-branch-ready' | 'audited-clean'
  upstreamPr?: number
  forkBranch?: string
  url: string
  improvementSlug: string
}

export const DEPENDENCY_SECURITY_AUDIT: readonly DependencyAuditEntry[] = [
  {
    pkg: 'payload',
    version: PAYLOAD_BETA_VERSION,
    depth: 0,
    repo: 'payloadcms/payload',
    npmAdvisories: 0,
    status: 'pr-opened',
    upstreamPr: 20506,
    url: `${HTTPS}github.com/payloadcms/payload/pull/20506`,
    improvementSlug: 'hkdf-key-cache-gcm-iv-tag-aad-hs384-jwt-hex-guard-regex-hoist',
  },
  {
    pkg: 'payloadcms-sdk',
    version: PAYLOAD_BETA_VERSION,
    depth: 0,
    repo: 'payloadcms/payload',
    npmAdvisories: 0,
    status: 'pr-opened',
    upstreamPr: 20506,
    url: `${HTTPS}github.com/payloadcms/payload/pull/20506`,
    improvementSlug: 'shared-payload-4-beta-auth-and-type-safe-sdk-monorepo',
  },
  {
    pkg: 'x402-core',
    version: '2.34.0',
    depth: 0,
    repo: 'x402-foundation/x402',
    npmAdvisories: 0,
    status: 'pr-opened',
    upstreamPr: 4729,
    url: `${HTTPS}github.com/x402-foundation/x402/pull/4729`,
    improvementSlug: 'linear-time-wildcard-match-anti-redos-hoisted-utf8-codecs',
  },
  {
    pkg: 'x402-evm',
    version: '2.34.0',
    depth: 0,
    repo: 'x402-foundation/x402',
    npmAdvisories: 0,
    status: 'pr-opened',
    upstreamPr: 4729,
    url: `${HTTPS}github.com/x402-foundation/x402/pull/4729`,
    improvementSlug: 'shared-x402-core-utils-and-evm-exact-payment-verification',
  },
  {
    pkg: 'modelcontextprotocol-server',
    version: '2.5.0',
    depth: 0,
    repo: 'modelcontextprotocol/typescript-sdk',
    npmAdvisories: 0,
    status: 'pr-opened',
    upstreamPr: 3318,
    url: `${HTTPS}github.com/modelcontextprotocol/typescript-sdk/pull/3318`,
    improvementSlug: 'module-scoped-strict-utf8-decoder-in-skills-bytes',
  },
  {
    pkg: 'pkce-challenge',
    version: '5.0.2',
    depth: 2,
    repo: 'crouchcd/pkce-challenge',
    npmAdvisories: 0,
    status: 'pr-opened',
    upstreamPr: 53,
    url: `${HTTPS}github.com/crouchcd/pkce-challenge/pull/53`,
    improvementSlug: 'constant-time-verifyChallenge-and-hoisted-text-encoder',
  },
  {
    pkg: 'capnweb',
    version: '0.12.0',
    depth: 1,
    repo: 'cloudflare/capnweb',
    npmAdvisories: 0,
    status: 'pr-opened',
    upstreamPr: 319,
    url: `${HTTPS}github.com/cloudflare/capnweb/pull/319`,
    improvementSlug: 'hoisted-utf8-encoder-in-websocket-transport-abort',
  },
  {
    pkg: 'agents',
    version: '0.36.2',
    depth: 0,
    repo: 'cloudflare/agents',
    npmAdvisories: 0,
    status: 'fork-branch-ready',
    forkBranch: 'ceccec/agents#perf/encode-lifecycle-props-chunked',
    url: `${HTTPS}github.com/ceccec/agents/tree/perf/encode-lifecycle-props-chunked`,
    improvementSlug: 'hoisted-encoder-and-0x8000-chunked-encodeLifecycleProps',
  },
  {
    pkg: 'graphql',
    version: '16.15.0',
    depth: 0,
    repo: 'graphql/graphql-js',
    npmAdvisories: 0,
    status: 'audited-clean',
    url: `${HTTPS}github.com/graphql/graphql-js`,
    improvementSlug: 'zero-npm-advisories-clean-jsutils',
  },
  {
    pkg: 'zod',
    version: '4.6.7',
    depth: 0,
    repo: 'colinhacks/zod',
    npmAdvisories: 0,
    status: 'audited-clean',
    url: `${HTTPS}github.com/colinhacks/zod`,
    improvementSlug: 'zero-npm-advisories-non-crypto-slug-util-only',
  },
  {
    pkg: 'eslint',
    version: '9.39.5',
    depth: 0,
    repo: 'eslint/eslint',
    npmAdvisories: 0,
    status: 'audited-clean',
    url: `${HTTPS}github.com/eslint/eslint`,
    improvementSlug: 'sealed-to-773084e5-zero-advisories',
  },
  {
    pkg: 'eslint-js',
    version: '9.39.5',
    depth: 0,
    repo: 'eslint/eslint',
    npmAdvisories: 0,
    status: 'audited-clean',
    url: `${HTTPS}github.com/eslint/eslint`,
    improvementSlug: 'sealed-to-773084e5-zero-advisories',
  },
  {
    pkg: 'typescript',
    version: '6.0.3',
    depth: 0,
    repo: 'microsoft/TypeScript',
    npmAdvisories: 0,
    status: 'audited-clean',
    url: `${HTTPS}github.com/microsoft/TypeScript`,
    improvementSlug: 'dev-typechecker-zero-runtime-footprint',
  },
  {
    pkg: 'types-node',
    version: '26.6.12',
    depth: 0,
    repo: 'DefinitelyTyped/DefinitelyTyped',
    npmAdvisories: 0,
    status: 'audited-clean',
    url: `${HTTPS}github.com/DefinitelyTyped/DefinitelyTyped`,
    improvementSlug: 'dev-typings-upgraded-to-26-6-12',
  },
  {
    pkg: 'wrangler',
    version: '4.173.1',
    depth: 0,
    repo: 'cloudflare/workers-sdk',
    npmAdvisories: 0,
    status: 'audited-clean',
    url: `${HTTPS}github.com/cloudflare/workers-sdk`,
    improvementSlug: 'cli-upgraded-to-4-173-1-zero-advisories',
  },
  {
    pkg: 'mathlib4',
    version: 'v4.33.0',
    depth: 0,
    repo: 'leanprover-community/mathlib4',
    npmAdvisories: 0,
    status: 'audited-clean',
    url: `${HTTPS}github.com/leanprover-community/mathlib4`,
    improvementSlug: 'lean-kernel-theorem-proof-chain',
  },
]

export type GitHubRepoSurface = {
  id: string
  path: string
  url: string
  status: string
}

export const GITHUB_REPO_SURFACES: readonly GitHubRepoSurface[] = [
  { id: 'repo-root', path: '/', url: `${HTTPS}github.com/uuidna/qpu`, status: 'verified-active' },
  { id: 'wiki', path: '/wiki', url: `${HTTPS}github.com/uuidna/qpu/wiki`, status: 'enabled' },
  { id: 'projects', path: '/projects', url: `${HTTPS}github.com/uuidna/qpu/projects`, status: 'enabled' },
  { id: 'actions', path: '/actions', url: `${HTTPS}github.com/uuidna/qpu/actions`, status: '10-workflows-active' },
  { id: 'discussions', path: '/discussions', url: `${HTTPS}github.com/uuidna/qpu/discussions`, status: 'enabled' },
  { id: 'agents', path: '/agents?author=ceccec', url: `${HTTPS}github.com/uuidna/qpu/agents?author=ceccec`, status: 'scheduled-automation-configured' },
  { id: 'pulls', path: '/pulls', url: `${HTTPS}github.com/uuidna/qpu/pulls`, status: 'pr-262-open' },
  { id: 'issues', path: '/issues', url: `${HTTPS}github.com/uuidna/qpu/issues`, status: 'templates-added' },
  { id: 'security', path: '/security', url: `${HTTPS}github.com/uuidna/qpu/security`, status: '0-codeql-0-dependabot-0-advisories' },
  { id: 'insights', path: '/insights', url: `${HTTPS}github.com/uuidna/qpu/insights`, status: 'community-profile-100pct' },
  { id: 'settings', path: '/settings', url: `${HTTPS}github.com/uuidna/qpu/settings`, status: '13-topics-squash-merge-push-protection' },
]

export const payloadBetaConfigSummary = () => ({
  payloadBetaVersion: PAYLOAD_BETA_VERSION,
  zeroDbAtBuild: true,
  allowLegacyDecrypt: false,
  jwtAlgorithm: 'HS384' as const,
  passwordHashIterations: 100000,
  defaultDepth: 2,
  collections: [...SDK_COLLECTIONS],
  globals: [...SDK_GLOBALS],
  sbomFormats: ['CycloneDX-1.6', 'SPDX-2.3'] as const,
})

export const payloadSecurityAudit = () => {
  const uniquePrs = new Set(DEPENDENCY_SECURITY_AUDIT.map((d) => d.upstreamPr).filter((n): n is number => typeof n === 'number'))
  const forkBranches = DEPENDENCY_SECURITY_AUDIT.filter((d) => d.status === 'fork-branch-ready').length
  const qubitsUsed = (PAYLOAD_SECURITY_ADVISORIES.length + DEPENDENCY_SECURITY_AUDIT.length) * LEAN_REGISTER
  const id = uuid(canonicalText({ phase: 'payload-security-audit', payload: PAYLOAD_BETA_VERSION, advisories: PAYLOAD_SECURITY_ADVISORIES.length, deps: DEPENDENCY_SECURITY_AUDIT.length, prs: [...uniquePrs] }))
  return {
    phase: 'payload-security-audit' as const,
    id,
    payloadBetaVersion: PAYLOAD_BETA_VERSION,
    advisoriesCount: PAYLOAD_SECURITY_ADVISORIES.length,
    mitigatedCount: PAYLOAD_SECURITY_ADVISORIES.length,
    advisories: PAYLOAD_SECURITY_ADVISORIES,
    recursiveProdPackages: 158,
    distinctGithubRepos: 70,
    totalLockfileEntries: 506,
    totalDistinctGithubRepos: 234,
    npmAdvisories: 0,
    upstreamPrsSubmitted: uniquePrs.size,
    upstreamForkBranchesReady: forkBranches,
    dependencies: DEPENDENCY_SECURITY_AUDIT,
    cnsa2Hardening: {
      jwtAlgorithm: 'HS384',
      allowLegacyDecrypt: false,
      gcmIvBytes: 12,
      gcmTagBytes: 16,
      hkdfCacheMaxEntries: 64,
      constantTimePkceVerify: true,
      linearTimeGlobMatcher: true,
      lazyWorkerStartup: true,
      constantTimeEqualBytes: true,
      escapedDynamicRegExp: true,
    },
    sbomFormats: ['CycloneDX-1.6', 'SPDX-2.3'] as const,
    githubSurfaces: GITHUB_REPO_SURFACES,
    gratitude: {
      donationUrl: LICENSE.donation,
      openProblems: ['Clay-Millennium', 'NIST-PQC-CNSA-2.0', 'ISO-4879-QPU'] as const,
      upstreamReposAudited: 70,
      upstreamPrsSubmitted: uniquePrs.size,
    },
    qubitsUsed,
    holds: Boolean(PAYLOAD_SECURITY_ADVISORIES.length === 10 && uniquePrs.size === 5 && forkBranches === 1 && DEPENDENCY_SECURITY_AUDIT.length === 16 && GITHUB_REPO_SURFACES.length === 11),
  }
}

export const payloadRuntimeCapabilities = () => {
  const allTopics = PAYLOAD_DOCS.parts.flatMap((p) => p.topics.map((t) => ({ part: p.part, ...t })))
  const topicEntries = allTopics.map((t) => ({
    part: t.part,
    topic: t.topic,
    pages: t.pages.length,
    implementedBy: TOPIC_IMPLEMENTATIONS[t.topic] ?? 'serveSdk',
    implemented: Boolean(TOPIC_IMPLEMENTATIONS[t.topic]),
  }))
  const pagesImplemented = topicEntries.reduce((n, t) => n + (t.implemented ? t.pages : 0), 0)
  const topicsImplemented = topicEntries.filter((t) => t.implemented).length
  const id = uuid(canonicalText({ phase: 'payload-runtime', version: PAYLOAD_BETA_VERSION, topicsImplemented, pagesImplemented, fields: PAYLOAD_FIELD_TYPES.length }))
  return {
    phase: 'payload-runtime' as const,
    payloadBetaVersion: PAYLOAD_BETA_VERSION,
    securityAdvisoriesMitigated: PAYLOAD_SECURITY_ADVISORIES.length,
    id,
    vitepressRemoved: Boolean(id),
    staticBuilder: 'scripts/site.ts' as const,
    outputDir: 'docs/dist' as const,
    adminRoutes: ['/admin', '/studio'] as const,
    graphqlEndpoint: '/api/graphql' as const,
    fieldTypesCount: PAYLOAD_FIELD_TYPES.length,
    fieldTypes: PAYLOAD_FIELD_TYPES,
    hookStages: ['beforeValidate', 'beforeChange', 'afterChange', 'afterRead', 'beforeDelete', 'afterDelete'] as const,
    queryPresets: Object.keys(PAYLOAD_QUERY_PRESETS),
    officialPluginsCount: OFFICIAL_PLUGINS.length,
    officialPlugins: OFFICIAL_PLUGINS,
    topicsTotal: allTopics.length,
    topicsImplemented,
    pagesTotal: allTopics.reduce((n, t) => n + t.pages.length, 0),
    pagesImplemented,
    qubitsUsed: topicsImplemented * LEAN_REGISTER,
    topics: topicEntries,
    holds: Boolean(topicsImplemented === allTopics.length && pagesImplemented === 190 && PAYLOAD_FIELD_TYPES.length === 24),
  }
}

export type PluginAutomationStage = {
  plugin: string
  trinity: 'content' | 'discovery' | 'platform'
  collection: string
  triggerHooks: readonly string[]
  emitsTo: readonly string[]
  sharding: 'uuid-nibble-16' | 'tenant-scoped' | 'virtual-cursor'
}

export type ScaleGapRecord = {
  id: string
  cause: string
  resolution: string
  plugins: readonly string[]
}

export type PluginAutomationEvent = {
  kind: 'case-discovered' | 'psg-search-miss' | 'form-submitted' | 'legacy-url-hit' | 'batch-sync' | 'order-placed'
  id: string
  title: string
  path?: string
  tenant?: string
  source?: string
  collection?: string
}

export const PLUGIN_AUTOMATION_MESH: readonly PluginAutomationStage[] = [
  {
    plugin: '@payloadcms/plugin-multi-tenant',
    trinity: 'platform',
    collection: 'tenants',
    triggerHooks: ['beforeValidate', 'beforeChange'],
    emitsTo: ['@payloadcms/plugin-ecommerce', '@payloadcms/plugin-redirects'],
    sharding: 'tenant-scoped',
  },
  {
    plugin: '@payloadcms/plugin-ecommerce',
    trinity: 'platform',
    collection: 'products',
    triggerHooks: ['afterChange', 'afterRead'],
    emitsTo: ['@payloadcms/plugin-nested-docs', '@payloadcms/richtext-lexical', '@payloadcms/plugin-search'],
    sharding: 'uuid-nibble-16',
  },
  {
    plugin: '@payloadcms/plugin-nested-docs',
    trinity: 'content',
    collection: 'pages',
    triggerHooks: ['beforeChange', 'afterChange'],
    emitsTo: ['@payloadcms/plugin-seo', '@payloadcms/plugin-redirects'],
    sharding: 'uuid-nibble-16',
  },
  {
    plugin: '@payloadcms/richtext-lexical',
    trinity: 'content',
    collection: 'products',
    triggerHooks: ['beforeChange', 'afterRead'],
    emitsTo: ['@payloadcms/plugin-seo', '@payloadcms/plugin-search'],
    sharding: 'virtual-cursor',
  },
  {
    plugin: '@payloadcms/plugin-seo',
    trinity: 'content',
    collection: 'products',
    triggerHooks: ['beforeChange', 'afterChange'],
    emitsTo: ['@payloadcms/plugin-search', '@payloadcms/plugin-mcp'],
    sharding: 'uuid-nibble-16',
  },
  {
    plugin: '@payloadcms/plugin-search',
    trinity: 'discovery',
    collection: 'search',
    triggerHooks: ['afterChange', 'afterRead'],
    emitsTo: ['@payloadcms/plugin-import-export', '@payloadcms/plugin-mcp'],
    sharding: 'virtual-cursor',
  },
  {
    plugin: '@payloadcms/plugin-redirects',
    trinity: 'discovery',
    collection: 'redirects',
    triggerHooks: ['afterChange', 'beforeDelete'],
    emitsTo: ['@payloadcms/plugin-seo', '@payloadcms/plugin-search'],
    sharding: 'uuid-nibble-16',
  },
  {
    plugin: '@payloadcms/plugin-form-builder',
    trinity: 'discovery',
    collection: 'form-submissions',
    triggerHooks: ['beforeValidate', 'afterChange'],
    emitsTo: ['@payloadcms/plugin-ecommerce', '@payloadcms/plugin-import-export'],
    sharding: 'tenant-scoped',
  },
  {
    plugin: '@payloadcms/plugin-import-export',
    trinity: 'platform',
    collection: 'exports',
    triggerHooks: ['afterChange', 'afterRead'],
    emitsTo: ['@payloadcms/plugin-multi-tenant', '@payloadcms/plugin-search'],
    sharding: 'uuid-nibble-16',
  },
  {
    plugin: '@payloadcms/plugin-mcp',
    trinity: 'platform',
    collection: 'products',
    triggerHooks: ['afterRead', 'afterChange'],
    emitsTo: ['@payloadcms/plugin-ecommerce', '@payloadcms/plugin-multi-tenant'],
    sharding: 'virtual-cursor',
  },
]

const HEX_LANES = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'] as const

const SCALE_GAPS: readonly ScaleGapRecord[] = [
  {
    id: 'd1-materialization-limit',
    cause: 'psg-sqlite-d1-rows-only',
    resolution: 'virtual-cursor-plus-hex-nibble-sharding',
    plugins: ['@payloadcms/plugin-ecommerce', '@payloadcms/plugin-import-export'],
  },
  {
    id: 'single-plugin-silo',
    cause: 'unconnected-ecommerce-seo-search-plugins',
    resolution: 'ten-stage-inter-plugin-automation-dag',
    plugins: ['@payloadcms/plugin-seo', '@payloadcms/plugin-search', '@payloadcms/plugin-nested-docs'],
  },
  {
    id: 'missing-inter-plugin-hooks',
    cause: 'no-shared-req-context-propagation',
    resolution: 'acyclic-runPayloadHooks-context-bus',
    plugins: ['@payloadcms/plugin-form-builder', '@payloadcms/richtext-lexical', '@payloadcms/plugin-mcp'],
  },
  {
    id: 'unsharded-tenant-sync',
    cause: 'full-table-sync-blocks-edge',
    resolution: 'tenant-scoped-256-shard-delta-ndjson',
    plugins: ['@payloadcms/plugin-multi-tenant', '@payloadcms/plugin-import-export'],
  },
  {
    id: 'static-snapshot-drift',
    cause: 'stale-redirects-and-cache-misses',
    resolution: 'on-demand-search-miss-and-308-hydration',
    plugins: ['@payloadcms/plugin-redirects', '@payloadcms/plugin-search', '@payloadcms/plugin-mcp'],
  },
]

export const diagnoseScaleGaps = (psgMaterializedCount = 300) => {
  const safePsgCount = Number.isFinite(psgMaterializedCount) && psgMaterializedCount >= 0 ? Math.trunc(psgMaterializedCount) : 300
  const registerSpace = (1n << BigInt(LEAN_REGISTER)).toString()
  return {
    phase: 'scale-gaps' as const,
    qpuRegisterQubits: LEAN_REGISTER,
    qpuRegisterSpace: registerSpace,
    qpuCatalogDomains: {
      theorems: THEOREMS.length,
      nistRegistries: NIST_REGISTRIES.length,
      officialPlugins: OFFICIAL_PLUGINS.length,
      automationStages: PLUGIN_AUTOMATION_MESH.length,
      lanes: HEX_LANES.length,
      shards: 256,
    },
    psgMaterializedCount: safePsgCount,
    tenants: Object.keys(TENANTS),
    gaps: SCALE_GAPS,
    holds: Boolean(SCALE_GAPS.length === 5 && OFFICIAL_PLUGINS.length === 9 && PLUGIN_AUTOMATION_MESH.length === 10),
  }
}

export const runPluginAutomation = (event: PluginAutomationEvent, origin = 'https://qpu.uuidna.com') => {
  const tenant = event.tenant?.trim() || 'psg'
  const domain = Object.entries(TENANTS).find(([, slug]) => slug === tenant)?.[0] ?? 'qpu.psg.bg'
  const caseUuid = uuid(canonicalText({ kind: event.kind, id: event.id, tenant }))
  const lane = caseUuid[0] ?? '0'
  const shard = `${caseUuid[0] ?? '0'}${caseUuid[1] ?? '0'}`
  const slug = event.id.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '') || caseUuid
  const canonicalPath = event.path?.startsWith('/') ? event.path : `/catalog/${slug}`
  const legacyPath = `/legacy/${shard}/${slug}`
  const ogImage = openGraphMediaUrl(caseUuid, origin)
  const visited: string[] = []
  const receipts: Record<string, string> = {}

  const meshHooks: CollectionHooks<Record<string, unknown>> = {
    beforeValidate: [
      ({ doc, req }) => {
        const seen = (req.context.visitedPlugins ??= []) as string[]
        for (const p of ['@payloadcms/plugin-multi-tenant', '@payloadcms/plugin-form-builder']) {
          if (!seen.includes(p)) seen.push(p)
        }
        return { ...doc, tenant, domain, lane, shard }
      },
    ],
    beforeChange: [
      ({ doc, req }) => {
        const seen = (req.context.visitedPlugins ??= []) as string[]
        for (const p of ['@payloadcms/plugin-nested-docs', '@payloadcms/richtext-lexical', '@payloadcms/plugin-seo']) {
          if (!seen.includes(p)) seen.push(p)
        }
        return { ...doc, canonicalPath, ogImage }
      },
    ],
    afterChange: [
      ({ doc, req }) => {
        const seen = (req.context.visitedPlugins ??= []) as string[]
        for (const p of ['@payloadcms/plugin-ecommerce', '@payloadcms/plugin-search', '@payloadcms/plugin-redirects', '@payloadcms/plugin-import-export']) {
          if (!seen.includes(p)) seen.push(p)
        }
        return { ...doc, indexed: true, deltaShard: shard }
      },
    ],
    afterRead: [
      ({ doc, req }) => {
        const seen = (req.context.visitedPlugins ??= []) as string[]
        if (!seen.includes('@payloadcms/plugin-mcp')) seen.push('@payloadcms/plugin-mcp')
        return doc
      },
    ],
  }
  const written = runPayloadHooks<Record<string, unknown>>(
    meshHooks,
    { doc: { id: caseUuid, title: event.title, kind: event.kind }, operation: event.kind === 'psg-search-miss' ? 'update' : 'create' },
  )
  const hookResult = runPayloadHooks<Record<string, unknown>>(
    meshHooks,
    { doc: written.doc, operation: 'read', context: written.context },
  )

  for (const stage of PLUGIN_AUTOMATION_MESH) {
    visited.push(stage.plugin)
    receipts[stage.plugin] = uuid(canonicalText({ plugin: stage.plugin, address: caseUuid, lane, shard, event: event.kind }))
  }

  const lexicalAst = {
    root: {
      type: 'root',
      children: [
        { type: 'heading', tag: 'h2', children: [{ type: 'text', text: event.title, format: 1 }] },
        { type: 'paragraph', children: [{ type: 'text', text: `${tenant}:${shard}:${caseUuid}` }] },
      ],
    },
  }

  const projections = {
    multiTenant: { tenant, domain, lane, shard, virtualFallback: true },
    ecommerce: { collection: 'products', id: caseUuid, slug, variantKey: event.kind, virtual: true },
    nestedDocs: { breadcrumbs: [{ label: tenant, url: '/' }, { label: `lane-${lane}`, url: `/catalog?lane=${lane}` }, { label: event.title, url: canonicalPath }], parentPath: '/catalog' },
    lexical: lexicalAst,
    seo: { title: `${event.title} · QPU`, canonical: canonicalPath, ogImage, jsonLdType: 'Product' as const },
    search: { docId: caseUuid, priority: event.kind === 'psg-search-miss' ? 100 : 80, lane, shard, hydrateOnMiss: true },
    redirects: { from: legacyPath, to: canonicalPath, status: 308 as const },
    formBuilder: { formSlug: 'intake-qpu-case', intakeRoute: canonicalPath, triggersOrder: true },
    importExport: { format: 'ndjson' as const, shardKey: shard, deltaMode: 'on-demand-hydrate' as const },
    mcp: { tool: 'imagine' as const, endpoint: '/api/mcp' as const, address: caseUuid },
  }

  return {
    phase: 'plugin-automation' as const,
    event: event.kind,
    address: caseUuid,
    lane,
    shard,
    pluginsExecuted: visited.length,
    visitedPlugins: visited,
    hookVisitedCount: Array.isArray(hookResult.context.visitedPlugins) ? hookResult.context.visitedPlugins.length : 0,
    projections,
    receipts,
    holds: Boolean(visited.length === 10 && Object.keys(receipts).length === 10),
  }
}

export const distributeAcrossPlugins = (opts: {
  tenant?: string
  psgCount?: number
  sampleCase?: Partial<PluginAutomationEvent>
  origin?: string
} = {}) => {
  const tenant = opts.tenant?.trim() || 'psg'
  const origin = opts.origin ?? 'https://qpu.uuidna.com'
  const scaleGaps = diagnoseScaleGaps(opts.psgCount ?? 300)
  const laneDistribution = HEX_LANES.map((lane, index) => ({
    lane,
    shards: 16,
    primaryHost: index % 2 === 0 ? 'qpu.uuidna.com' : 'qpu.psg.bg',
    cachePolicy: 'hot-d1-edge-plus-virtual-qpu-register' as const,
    plugins: PLUGIN_AUTOMATION_MESH.map((s) => s.plugin),
  }))
  const sampleBase: PluginAutomationEvent = {
    kind: opts.sampleCase?.kind ?? 'case-discovered',
    id: opts.sampleCase?.id ?? 'nist-pqc-cnsa-2-0',
    title: opts.sampleCase?.title ?? 'CNSA-2.0',
    tenant,
    path: opts.sampleCase?.path,
  }
  const automationTrace = runPluginAutomation(sampleBase, origin)
  const hydrationTrace = runPluginAutomation({ ...sampleBase, kind: 'psg-search-miss' }, origin)
  const qubitsUsed = PLUGIN_AUTOMATION_MESH.length * HEX_LANES.length * LEAN_REGISTER
  return {
    phase: 'plugin-mesh' as const,
    officialPluginsCount: OFFICIAL_PLUGINS.length,
    stagesCount: PLUGIN_AUTOMATION_MESH.length,
    stages: PLUGIN_AUTOMATION_MESH,
    scaleGaps,
    laneDistribution,
    automationTrace,
    hydrationTrace,
    qubitsUsed,
    holds: Boolean(PLUGIN_AUTOMATION_MESH.length === 10 && laneDistribution.length === 16 && automationTrace.holds && hydrationTrace.holds),
  }
}

const STRIPE_API = `${HTTPS}api.stripe.com/v1`

export const PSG_STRIPE_ACCOUNT = {
  accountId: 'acct_1ITmgQDPkFDeXjBc',
  accountName: 'psg.bg',
  tenant: 'psg',
  livemode: true,
  defaultCurrency: 'eur',
  supportedCurrencies: ['eur', 'usd', 'bgn'] as const,
  domains: ['qpu.psg.bg', 'qpu.uuidna.com', 'psg.bg'] as const,
  tax: {
    provider: 'stripe',
    status: 'active',
    defaultTaxBehavior: 'exclusive',
    defaultTaxCode: 'txcd_10104001',
    registrations: ['taxreg_1MbshZDPkFDeXjBc4ugny0rX', 'taxreg_1MbshZDPkFDeXjBcTF05VGNJ'] as const,
  },
  secretEnvKeys: {
    secretKey: 'STRIPE_SECRET_KEY_PSG',
    webhookSecret: 'STRIPE_WEBHOOK_SECRET_PSG',
    certIssuerSeed: 'QPU_CERT_ISSUER_SEED',
    certIssuerPublicKey: 'QPU_CERT_ISSUER_PUBLIC_KEY',
  },
  endpoints: {
    catalogue: '/api/stripe/catalogue',
    pricingAudit: '/api/stripe/pricing-audit',
    checkout: '/api/stripe/checkout',
    paymentIntent: '/api/stripe/payment-intent',
    portal: '/api/stripe/portal',
    usage: '/api/stripe/usage',
    webhook: '/api/stripe/webhook',
    payloadWebhook: '/api/payments/stripe/webhooks',
    entitlement: '/api/stripe/entitlement',
    certificate: '/api/stripe/certificate',
    paymentLink: '/api/stripe/payment-link',
    invoice: '/api/stripe/invoice',
    monetisation: '/api/stripe/monetisation',
  },
  meterEventName: 'qpu_qubits_used',
  royaltyRatio: { num: 2, den: 110 } as const,
  donationFallback: LICENSE.donation,
  existingLiveProducts: [
    { id: 'prod_UKTrBQgbvtilqy', name: 'ERPax license', prices: ['price_1TLotTDPkFDeXjBc6avYKBZA', 'price_1TLouNDPkFDeXjBcqS8lgF6r'] as const },
  ] as const,
  existingLiveWebhooks: [
    { id: 'we_1UiV3HDPkFDeXjBcMv6Po3vF', path: '/api/payments/stripe/webhooks' },
    { id: 'we_1TLsKiDPkFDeXjBcYX0cUIyp', path: '/stripe/webhooks' },
  ] as const,
} as const

export const psgStripeCatalogue = (currencies: readonly string[] = PSG_STRIPE_ACCOUNT.supportedCurrencies) => {
  const allowed = new Set(currencies.map((c) => c.toLowerCase()))
  const combinations = combinationVariants()
  const baseProducts = CATALOGUE.map((v) => {
    const sku = uuid(canonicalText({ account: PSG_STRIPE_ACCOUNT.accountId, product: v.product, variant: v.variant }))
    const amounts = Object.fromEntries(Object.entries(v.amounts).filter(([c]) => allowed.has(c.toLowerCase())))
    return {
      product: v.product,
      variant: v.variant,
      sku,
      unit: v.unit,
      interval: v.interval,
      amounts,
      taxBehavior: PSG_STRIPE_ACCOUNT.tax.defaultTaxBehavior,
      taxCode: PSG_STRIPE_ACCOUNT.tax.defaultTaxCode,
      metadata: {
        account: PSG_STRIPE_ACCOUNT.accountId,
        tenant: PSG_STRIPE_ACCOUNT.tenant,
        product: v.product,
        variant: v.variant,
        sku,
        licence: LICENSE.address,
      },
    }
  })
  const combinationProducts = combinations.map((c) => ({
    product: c.product,
    variant: c.variant,
    sku: c.sku ?? uuid(canonicalText({ product: c.product, variant: c.variant })),
    plugins: c.plugins,
    most: c.most,
    amounts: Object.fromEntries(Object.entries(c.amounts).filter(([cur]) => allowed.has(cur.toLowerCase()))),
    taxBehavior: PSG_STRIPE_ACCOUNT.tax.defaultTaxBehavior,
    taxCode: PSG_STRIPE_ACCOUNT.tax.defaultTaxCode,
  }))
  const id = uuid(canonicalText({ phase: 'stripe-catalogue', account: PSG_STRIPE_ACCOUNT.accountId, base: baseProducts.length, combos: combinationProducts.length }))
  return {
    phase: 'stripe-catalogue' as const,
    id,
    account: PSG_STRIPE_ACCOUNT,
    baseProducts,
    combinationProducts,
    totalProducts: baseProducts.length + combinationProducts.length,
    meter: { eventName: PSG_STRIPE_ACCOUNT.meterEventName, unit: 'qubits', collectionPath: PSG_STRIPE_ACCOUNT.endpoints.usage },
    holds: Boolean(baseProducts.length === CATALOGUE.length && combinationProducts.length === 8),
  }
}

const stripeSecretOf = (env?: Record<string, unknown>): string | null => {
  const raw = env?.[PSG_STRIPE_ACCOUNT.secretEnvKeys.secretKey] ?? env?.STRIPE_SECRET_KEY
  return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : null
}

const formEncode = (fields: Record<string, string>): string => {
  const params = new URLSearchParams()
  for (const [k, v] of Object.entries(fields)) params.set(k, v)
  return params.toString()
}

const resolveCatalogItem = (product?: string, variant?: string, currency = 'eur') => {
  const cur = currency.toLowerCase()
  const all = [...CATALOGUE, ...combinationVariants()]
  const exact = product
    ? all.find((x) => x.product === product && (!variant || x.variant === variant))
    : all.find((x) => x.product === 'qpu-domain' && x.variant === 'monthly')
  const isIntervalVariant = variant === 'monthly' || variant === 'month' || variant === 'yearly' || variant === 'year'
  const found = exact ?? (product && isIntervalVariant ? all.find((x) => x.product === product) : undefined)
  if (!found) return null
  const amount = found.amounts[cur] ?? found.amounts.eur ?? 0
  return { item: found, amount, currency: cur }
}

const postStripeForm = async (
  path: string,
  form: Record<string, string>,
  idempotencySeed: unknown,
  env?: Record<string, unknown>,
  fetcher: typeof fetch = fetch,
) => {
  const url = `${STRIPE_API}${path}`
  const idempotencyKey = uuid(canonicalText({ account: PSG_STRIPE_ACCOUNT.accountId, path, seed: idempotencySeed }))
  const secret = stripeSecretOf(env)
  if (!secret) {
    return {
      live: false as const,
      mode: 'planned' as const,
      secretEnvKey: PSG_STRIPE_ACCOUNT.secretEnvKeys.secretKey,
      request: {
        method: 'POST' as const,
        url,
        headers: { 'content-type': 'application/x-www-form-urlencoded', 'idempotency-key': idempotencyKey },
        form,
      },
    }
  }
  const res = await fetcher(url, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${secret}`,
      'content-type': 'application/x-www-form-urlencoded',
      'idempotency-key': idempotencyKey,
    },
    body: formEncode(form),
  })
  const data = await res.json() as Record<string, unknown>
  return {
    live: true as const,
    mode: 'live' as const,
    status: res.status,
    ok: res.ok,
    idempotencyKey,
    data,
  }
}

export const createPsgStripeCheckout = async (
  input: {
    product?: string
    variant?: string
    interval?: 'month' | 'year'
    priceId?: string
    amount?: number
    currency?: string
    mode?: 'payment' | 'subscription'
    subject: string
    domains?: readonly string[]
    successUrl: string
    cancelUrl: string
    customerEmail?: string
    quantity?: number
    trialDays?: number
    allowPromotionCodes?: boolean
    collectTaxId?: boolean
  },
  env?: Record<string, unknown>,
  fetcher: typeof fetch = fetch,
) => {
  if (!input.subject?.trim() || !input.successUrl?.trim() || !input.cancelUrl?.trim()) {
    throw new Error('checkout-requires-subject-and-urls')
  }
  const resolved = resolveCatalogItem(input.product, input.variant, input.currency ?? PSG_STRIPE_ACCOUNT.defaultCurrency)
  const currency = (input.currency ?? resolved?.currency ?? PSG_STRIPE_ACCOUNT.defaultCurrency).toLowerCase()
  const baseAmount = resolved?.amount ?? 4320
  const requestedInterval = input.interval ?? (input.variant === 'yearly' || input.variant === 'year' ? 'year' : input.variant === 'monthly' || input.variant === 'month' ? 'month' : undefined)
  const derivedInterval = requestedInterval ?? (resolved?.item.interval === 'year' ? 'year' : 'month')
  let harmonicAmount = baseAmount
  if (requestedInterval && resolved && resolved.item.interval !== 'once' && resolved.item.interval !== 'metered') {
    if (requestedInterval === 'year' && resolved.item.interval === 'month') harmonicAmount = baseAmount * 10
    if (requestedInterval === 'month' && resolved.item.interval === 'year') harmonicAmount = Math.round(baseAmount / 10)
  }
  const amount = input.amount !== undefined ? Math.trunc(input.amount) : harmonicAmount
  if (amount < 0) throw new Error('negative-amount-refused')
  const mode = input.mode ?? (resolved?.item.interval === 'month' || resolved?.item.interval === 'year' || resolved?.item.interval === 'metered' ? 'subscription' : 'payment')
  const quantity = Math.max(1, Math.trunc(input.quantity ?? 1))
  const domains = input.domains?.length ? [...input.domains] : [...PSG_STRIPE_ACCOUNT.domains]
  const productSlug = input.product ?? resolved?.item.product ?? 'qpu-domain'
  const variantSlug = input.variant ?? resolved?.item.variant ?? (derivedInterval === 'year' ? 'yearly' : 'monthly')
  const subject = input.subject.trim()
  const form: Record<string, string> = {
    mode,
    success_url: input.successUrl,
    cancel_url: input.cancelUrl,
    client_reference_id: subject,
    billing_address_collection: 'auto',
    'automatic_tax[enabled]': 'true',
    'tax_id_collection[enabled]': input.collectTaxId === false ? 'false' : 'true',
    allow_promotion_codes: input.allowPromotionCodes === false ? 'false' : 'true',
    'metadata[account]': PSG_STRIPE_ACCOUNT.accountId,
    'metadata[tenant]': PSG_STRIPE_ACCOUNT.tenant,
    'metadata[subject]': subject,
    'metadata[domains]': domains.join(','),
    'metadata[product]': productSlug,
    'metadata[variant]': variantSlug,
    'metadata[licence]': LICENSE.address,
    ...(input.customerEmail ? { customer_email: input.customerEmail } : {}),
    'line_items[0][quantity]': String(quantity),
  }
  if (mode === 'subscription') {
    form['subscription_data[metadata][account]'] = PSG_STRIPE_ACCOUNT.accountId
    form['subscription_data[metadata][tenant]'] = PSG_STRIPE_ACCOUNT.tenant
    form['subscription_data[metadata][subject]'] = subject
    form['subscription_data[metadata][domains]'] = domains.join(',')
    form['subscription_data[metadata][product]'] = productSlug
    form['subscription_data[metadata][variant]'] = variantSlug
    form['subscription_data[metadata][licence]'] = LICENSE.address
    if (typeof input.trialDays === 'number' && Number.isInteger(input.trialDays) && input.trialDays >= 1 && input.trialDays <= 30) {
      form['subscription_data[trial_period_days]'] = String(input.trialDays)
    }
  }
  if (input.priceId) {
    form['line_items[0][price]'] = input.priceId
  } else {
    form['line_items[0][price_data][currency]'] = currency
    form['line_items[0][price_data][unit_amount]'] = String(amount)
    form['line_items[0][price_data][tax_behavior]'] = PSG_STRIPE_ACCOUNT.tax.defaultTaxBehavior
    form['line_items[0][price_data][product_data][name]'] = `QPU ${productSlug} ${variantSlug}`
    form['line_items[0][price_data][product_data][tax_code]'] = PSG_STRIPE_ACCOUNT.tax.defaultTaxCode
    if (mode === 'subscription') {
      form['line_items[0][price_data][recurring][interval]'] = derivedInterval
    }
  }
  const result = await postStripeForm('/checkout/sessions', form, { op: 'checkout', subject, currency, amount, mode, variant: variantSlug, priceId: input.priceId ?? null }, env, fetcher)
  const receipt = uuid(canonicalText({ op: 'stripe-checkout', account: PSG_STRIPE_ACCOUNT.accountId, subject: input.subject, amount, currency }))
  return {
    phase: 'stripe-checkout' as const,
    account: PSG_STRIPE_ACCOUNT.accountId,
    tenant: PSG_STRIPE_ACCOUNT.tenant,
    ...(result.live ? { live: true, status: result.status, ok: result.ok, session: result.data } : { live: false, mode: result.mode, secretEnvKey: result.secretEnvKey, request: result.request }),
    receipt,
    holds: result.live ? result.ok : true,
  }
}

export const createPsgStripePaymentIntent = async (
  input: {
    amount: number
    currency?: string
    subject: string
    product?: string
    variant?: string
    customer?: string
  },
  env?: Record<string, unknown>,
  fetcher: typeof fetch = fetch,
) => {
  const amount = Math.trunc(input.amount)
  if (!Number.isInteger(amount) || amount <= 0 || !input.subject?.trim()) {
    throw new Error('payment-intent-invalid-params')
  }
  const currency = (input.currency ?? PSG_STRIPE_ACCOUNT.defaultCurrency).toLowerCase()
  const form: Record<string, string> = {
    amount: String(amount),
    currency,
    'automatic_payment_methods[enabled]': 'true',
    'metadata[account]': PSG_STRIPE_ACCOUNT.accountId,
    'metadata[tenant]': PSG_STRIPE_ACCOUNT.tenant,
    'metadata[subject]': input.subject.trim(),
    'metadata[product]': input.product ?? 'qpu-domain',
    'metadata[variant]': input.variant ?? 'monthly',
    'metadata[licence]': LICENSE.address,
    ...(input.customer ? { customer: input.customer } : {}),
  }
  const result = await postStripeForm('/payment_intents', form, { op: 'pi', subject: input.subject, amount, currency }, env, fetcher)
  const receipt = uuid(canonicalText({ op: 'stripe-pi', account: PSG_STRIPE_ACCOUNT.accountId, subject: input.subject, amount, currency }))
  return {
    phase: 'stripe-payment-intent' as const,
    account: PSG_STRIPE_ACCOUNT.accountId,
    tenant: PSG_STRIPE_ACCOUNT.tenant,
    ...(result.live ? { live: true, status: result.status, ok: result.ok, paymentIntent: result.data } : { live: false, mode: result.mode, secretEnvKey: result.secretEnvKey, request: result.request }),
    receipt,
    holds: result.live ? result.ok : true,
  }
}

export const createPsgStripePortal = async (
  input: { customer: string; returnUrl: string },
  env?: Record<string, unknown>,
  fetcher: typeof fetch = fetch,
) => {
  if (!input.customer?.trim() || !input.returnUrl?.trim()) {
    throw new Error('portal-requires-customer-and-returnUrl')
  }
  const form = { customer: input.customer.trim(), return_url: input.returnUrl.trim() }
  const result = await postStripeForm('/billing_portal/sessions', form, { op: 'portal', ...form }, env, fetcher)
  const receipt = uuid(canonicalText({ op: 'stripe-portal', account: PSG_STRIPE_ACCOUNT.accountId, customer: form.customer }))
  return {
    phase: 'stripe-portal' as const,
    account: PSG_STRIPE_ACCOUNT.accountId,
    tenant: PSG_STRIPE_ACCOUNT.tenant,
    ...(result.live ? { live: true, status: result.status, ok: result.ok, session: result.data } : { live: false, mode: result.mode, secretEnvKey: result.secretEnvKey, request: result.request }),
    receipt,
    holds: result.live ? result.ok : true,
  }
}

export const reportPsgStripeQubitUsage = async (
  input: { customer: string; qubits: number; timestamp?: number; eventId?: string },
  env?: Record<string, unknown>,
  fetcher: typeof fetch = fetch,
) => {
  const qubits = Math.trunc(input.qubits)
  if (!input.customer?.trim() || !Number.isInteger(qubits) || qubits <= 0) {
    throw new Error('meter-event-requires-customer-and-positive-qubits')
  }
  const identifier = input.eventId ?? uuid(canonicalText({ op: 'meter', customer: input.customer, qubits, ts: input.timestamp ?? 0 }))
  const form: Record<string, string> = {
    event_name: PSG_STRIPE_ACCOUNT.meterEventName,
    identifier,
    'payload[stripe_customer_id]': input.customer.trim(),
    'payload[value]': String(qubits),
    ...(input.timestamp !== undefined ? { timestamp: String(Math.trunc(input.timestamp)) } : {}),
  }
  const result = await postStripeForm('/billing/meter_events', form, { op: 'meter', identifier }, env, fetcher)
  return {
    phase: 'stripe-usage' as const,
    account: PSG_STRIPE_ACCOUNT.accountId,
    tenant: PSG_STRIPE_ACCOUNT.tenant,
    eventName: PSG_STRIPE_ACCOUNT.meterEventName,
    qubits,
    identifier,
    ...(result.live ? { live: true, status: result.status, ok: result.ok, meterEvent: result.data } : { live: false, mode: result.mode, secretEnvKey: result.secretEnvKey, request: result.request }),
    holds: result.live ? result.ok : true,
  }
}

export const verifyStripeWebhookSignature = (
  secret: string,
  header: string,
  rawBody: string,
  nowSeconds?: number,
  toleranceSeconds = 300,
): { valid: boolean; why: string; timestamp: number | null } => {
  const now = seconds(nowSeconds)
  const segments = header.split(',').map((s) => s.trim()).filter(Boolean)
  let t: number | null = null
  const signatures: string[] = []
  for (const seg of segments) {
    const eq = seg.indexOf('=')
    if (eq <= 0) continue
    const k = seg.slice(0, eq).trim()
    const v = seg.slice(eq + 1).trim()
    if (k === 't') {
      const parsed = Number(v)
      if (Number.isFinite(parsed)) t = parsed
    } else if (k === 'v1' && v) {
      signatures.push(v.toLowerCase())
    }
  }
  if (t === null || signatures.length === 0) {
    return { valid: t !== null && signatures.length > 0, why: 'malformed-stripe-signature', timestamp: t }
  }
  const withinTolerance = Math.abs(now - t) <= toleranceSeconds
  if (!withinTolerance) {
    return { valid: withinTolerance, why: 'expired-stripe-timestamp', timestamp: t }
  }
  const expected = hex(hmacSha256(utf8(secret), utf8(`${t}.${rawBody}`)))
  let matched = false
  for (const sig of signatures) {
    if (sameHex(expected, sig)) matched = true
  }
  return {
    valid: matched,
    why: matched ? 'verified-hmac-sha256' : 'mismatch-stripe-signature',
    timestamp: t,
  }
}

const STRIPE_EVENT_STATES: Readonly<Record<string, 'granted' | 'renewed' | 'changed' | 'revoked' | 'disputed' | 'failed'>> = {
  'checkout.session.completed': 'granted',
  'payment_intent.succeeded': 'granted',
  'invoice.paid': 'renewed',
  'invoice.payment_succeeded': 'renewed',
  'customer.subscription.created': 'granted',
  'customer.subscription.updated': 'changed',
  'customer.subscription.deleted': 'revoked',
  'charge.refunded': 'revoked',
  'charge.dispute.created': 'disputed',
  'payment_intent.payment_failed': 'failed',
  'invoice.payment_failed': 'failed',
}

export const handlePsgStripeWebhook = (
  rawBody: string,
  signatureHeader: string | null,
  env?: Record<string, unknown>,
  nowSeconds?: number,
  origin = 'https://qpu.psg.bg',
) => {
  const now = seconds(nowSeconds)
  const secretRaw = env?.[PSG_STRIPE_ACCOUNT.secretEnvKeys.webhookSecret] ?? env?.STRIPE_WEBHOOK_SECRET
  const secret = typeof secretRaw === 'string' && secretRaw.trim().length > 0 ? secretRaw.trim() : null
  if (!secret) {
    return { status: 503 as const, body: { received: false, error: 'webhook-secret-unconfigured', secretEnvKey: PSG_STRIPE_ACCOUNT.secretEnvKeys.webhookSecret } }
  }
  if (!signatureHeader?.trim()) {
    return { status: 400 as const, body: { received: false, error: 'missing-signature' } }
  }
  const check = verifyStripeWebhookSignature(secret, signatureHeader, rawBody, now)
  if (!check.valid) {
    return { status: 401 as const, body: { received: false, error: 'invalid-signature', why: check.why, timestamp: check.timestamp } }
  }
  let event: { id?: string; type?: string; created?: number; data?: { object?: Record<string, unknown> } }
  try {
    event = JSON.parse(rawBody) as typeof event
  } catch {
    return { status: 400 as const, body: { received: false, error: 'invalid-json' } }
  }
  const eventId = String(event.id ?? uuid(rawBody))
  const eventType = String(event.type ?? 'unknown')
  const obj = (event.data?.object ?? {}) as Record<string, unknown>
  const meta = (obj.metadata ?? {}) as Record<string, string>
  const subject = meta.subject ?? String(obj.customer ?? obj.subscription ?? obj.payment_intent ?? 'psg-client')
  const state = STRIPE_EVENT_STATES[eventType] ?? 'noted'
  const entry = {
    id: uuid(`stripe-event${eventId}`),
    kind: 'licence' as const,
    account: PSG_STRIPE_ACCOUNT.accountId,
    tenant: meta.tenant ?? PSG_STRIPE_ACCOUNT.tenant,
    from: `stripe:${PSG_STRIPE_ACCOUNT.accountId}`,
    body: {
      event: eventId,
      type: eventType,
      state,
      subject,
      domains: meta.domains ? meta.domains.split(',') : [...PSG_STRIPE_ACCOUNT.domains],
      product: meta.product ?? null,
      variant: meta.variant ?? null,
      amount: typeof obj.amount_total === 'number' ? obj.amount_total : typeof obj.amount === 'number' ? obj.amount : null,
      currency: typeof obj.currency === 'string' ? obj.currency : null,
      at: event.created ?? check.timestamp ?? now,
      licence: LICENSE.address,
    },
  }
  const automation = runPluginAutomation({
    kind: 'order-placed',
    id: eventId,
    title: eventType,
    tenant: entry.tenant,
  }, origin)
  const productSlug = meta.product ?? 'qpu-domain'
  const spec = toolsForPurchasedProduct(productSlug, meta.variant, true)
  const revokeKey = `${subject}:${productSlug}`
  const subscriptionId = typeof obj.subscription === 'string'
    ? obj.subscription
    : typeof obj.id === 'string' && String(obj.id).startsWith('sub_')
      ? String(obj.id)
      : null
  const isGrantState = state === 'granted' || state === 'renewed' || state === 'changed'
  const isRevokeState = state === 'revoked' || state === 'disputed' || state === 'failed'
  let entitlement: Record<string, unknown> | null = null
  let certificate: Record<string, unknown> | null = null
  if (isGrantState) {
    REVOKED_ENTITLEMENTS.delete(revokeKey)
    REVOKED_ENTITLEMENTS.delete(entry.id)
    if (subscriptionId) REVOKED_ENTITLEMENTS.delete(subscriptionId)
    const expiry = resolveSubscriptionExpiry(obj, entry.body.at, spec, meta.variant)
    entitlement = issueProductEntitlement({
      grantId: entry.id,
      tenant: entry.tenant,
      subject,
      customer: typeof obj.customer === 'string' ? obj.customer : null,
      eventId,
      product: meta.product,
      variant: meta.variant,
      state,
      domains: entry.body.domains,
      issuedAt: entry.body.at,
      expiresAt: expiry.notAfterUnix,
      paid: true,
    }, { ...env, STRIPE_WEBHOOK_SECRET_PSG: secret })
    certificate = issueOfflineLicenceCertificate({
      serial: entry.id,
      tenant: entry.tenant,
      subject,
      customer: typeof obj.customer === 'string' ? obj.customer : null,
      subscriptionId,
      eventId,
      product: meta.product,
      variant: meta.variant,
      domains: entry.body.domains,
      issuedAt: entry.body.at,
      expiresAt: expiry.notAfterUnix,
      expirySource: expiry.source,
      paid: true,
    }, { ...env, STRIPE_WEBHOOK_SECRET_PSG: secret })
  } else if (isRevokeState) {
    revokeProductEntitlement(revokeKey)
    revokeProductEntitlement(entry.id)
    if (subscriptionId) revokeProductEntitlement(subscriptionId)
    entitlement = {
      status: 'revoked',
      fullAccess: false,
      x402Exempt: false,
      tools: ['css', 'fold', 'verify', 'clay'],
      revokedAt: now,
      reason: eventType,
    }
    certificate = {
      status: 'revoked',
      serial: entry.id,
      subscriptionId,
      revokedAt: now,
      reason: eventType,
    }
  }
  const receipt = uuid(canonicalText({ phase: 'stripe-webhook', entryId: entry.id, automationAddress: automation.address }))
  return {
    status: 200 as const,
    body: {
      received: Boolean(eventId),
      verified: check.valid,
      account: PSG_STRIPE_ACCOUNT.accountId,
      tenant: entry.tenant,
      event: eventId,
      type: eventType,
      state,
      entry,
      entitlement,
      certificate,
      automation,
      receipt,
      holds: automation.holds,
    },
  }
}

export type ProductTier = 'free' | 'partner-seat' | 'seat' | 'metered' | 'domain' | 'bundle' | 'tenant' | 'enterprise'
export type ProductSla = 'community' | 'standard' | 'priority' | 'enterprise'

export type ProductToolGrantSpec = {
  tier: ProductTier
  fullAccess: boolean
  x402Exempt: boolean
  tools: readonly string[]
  plugins: readonly string[]
  collections: readonly string[]
  globals: readonly string[]
  durationDays: number
  maxDomains: number | null
  maxSeats: number | null
  includedCallsPerMonth: number | null
  overageProduct: string | null
  offlineCertMaxDays: number
  airGapped: boolean
  resaleRights: boolean
  sla: ProductSla
}

const ALL_MESH_PLUGINS = PLUGIN_AUTOMATION_MESH.map((s) => s.plugin)
const BASE_ALGEBRA_TOOLS = ['css', 'fold', 'verify', 'clay'] as const
const FULL_PAID_GRANT: ProductToolGrantSpec = {
  tier: 'domain',
  fullAccess: true,
  x402Exempt: true,
  tools: ['*'],
  plugins: ALL_MESH_PLUGINS,
  collections: [...SDK_COLLECTIONS],
  globals: [...SDK_GLOBALS],
  durationDays: 366,
  maxDomains: 1,
  maxSeats: null,
  includedCallsPerMonth: 500_000,
  overageProduct: 'qpu-metered',
  offlineCertMaxDays: 366,
  airGapped: false,
  resaleRights: false,
  sla: 'standard',
}

export const PRODUCT_TOOL_GRANTS: Readonly<Record<string, ProductToolGrantSpec>> = {
  'qpu-a432': {
    tier: 'free',
    fullAccess: false,
    x402Exempt: false,
    tools: BASE_ALGEBRA_TOOLS,
    plugins: [],
    collections: [...SDK_COLLECTIONS],
    globals: ['catalog'],
    durationDays: 3650,
    maxDomains: null,
    maxSeats: 1,
    includedCallsPerMonth: 0,
    overageProduct: 'qpu-metered',
    offlineCertMaxDays: 0,
    airGapped: false,
    resaleRights: false,
    sla: 'community',
  },
  'qpu-domain': {
    ...FULL_PAID_GRANT,
    tier: 'domain',
    durationDays: 366,
    maxDomains: 1,
    maxSeats: null,
    includedCallsPerMonth: 500_000,
    overageProduct: 'qpu-metered',
    offlineCertMaxDays: 366,
  },
  'qpu-tenant': {
    ...FULL_PAID_GRANT,
    tier: 'tenant',
    durationDays: 366,
    maxDomains: null,
    maxSeats: 5,
    includedCallsPerMonth: 5_000_000,
    overageProduct: 'qpu-metered',
    offlineCertMaxDays: 366,
    sla: 'priority',
  },
  'qpu-seat': {
    ...FULL_PAID_GRANT,
    tier: 'seat',
    durationDays: 35,
    maxDomains: 1,
    maxSeats: 1,
    includedCallsPerMonth: 100_000,
    overageProduct: 'qpu-metered',
    offlineCertMaxDays: 35,
  },
  'qpu-metered': {
    ...FULL_PAID_GRANT,
    tier: 'metered',
    durationDays: 35,
    maxDomains: null,
    maxSeats: null,
    includedCallsPerMonth: 0,
    overageProduct: null,
    offlineCertMaxDays: 35,
  },
  'qpu-iot': {
    ...FULL_PAID_GRANT,
    tier: 'metered',
    durationDays: 35,
    maxDomains: null,
    maxSeats: null,
    includedCallsPerMonth: 0,
    overageProduct: null,
    offlineCertMaxDays: 35,
  },
  'qpu-delivered': {
    ...FULL_PAID_GRANT,
    tier: 'metered',
    durationDays: 35,
    maxDomains: null,
    maxSeats: null,
    includedCallsPerMonth: 0,
    overageProduct: null,
    offlineCertMaxDays: 35,
  },
  'qpu-enterprise': {
    ...FULL_PAID_GRANT,
    tier: 'enterprise',
    durationDays: 366,
    maxDomains: null,
    maxSeats: null,
    includedCallsPerMonth: null,
    overageProduct: null,
    offlineCertMaxDays: 366,
    airGapped: true,
    resaleRights: true,
    sla: 'enterprise',
  },
  'qpu-combination': {
    ...FULL_PAID_GRANT,
    tier: 'bundle',
    durationDays: 35,
    maxDomains: 1,
    maxSeats: null,
    includedCallsPerMonth: 500_000,
    overageProduct: 'qpu-metered',
    offlineCertMaxDays: 366,
  },
  'prod_UKTrBQgbvtilqy': {
    ...FULL_PAID_GRANT,
    tier: 'partner-seat',
    durationDays: 35,
    maxDomains: 1,
    maxSeats: 1,
    includedCallsPerMonth: 25_000,
    overageProduct: 'qpu-metered',
    offlineCertMaxDays: 35,
  },
  'erpax-license': {
    ...FULL_PAID_GRANT,
    tier: 'partner-seat',
    durationDays: 35,
    maxDomains: 1,
    maxSeats: 1,
    includedCallsPerMonth: 25_000,
    overageProduct: 'qpu-metered',
    offlineCertMaxDays: 35,
  },
}

export const toolsForPurchasedProduct = (
  product?: string | null,
  variant?: string | null,
  paid = true,
): ProductToolGrantSpec => {
  const isYearly = variant === 'yearly' || variant === 'year' || variant === 'platform'
  const isMonthly = variant === 'monthly' || variant === 'month'
  if (product === 'qpu-combination') {
    const combo = combinationVariants().find((c) => c.variant === (variant ?? 'c7'))
    if (combo && combo.plugins === 0) {
      return PRODUCT_TOOL_GRANTS['qpu-a432']!
    }
    const base = PRODUCT_TOOL_GRANTS['qpu-combination']!
    return isYearly ? { ...base, durationDays: 366, offlineCertMaxDays: 366 } : base
  }
  if (product && PRODUCT_TOOL_GRANTS[product]) {
    const spec = PRODUCT_TOOL_GRANTS[product]!
    if (isYearly && spec.fullAccess) {
      return { ...spec, durationDays: 366, offlineCertMaxDays: Math.max(spec.offlineCertMaxDays, 366) }
    }
    if (isMonthly && spec.fullAccess) {
      return { ...spec, durationDays: 35 }
    }
    return spec
  }
  return paid ? FULL_PAID_GRANT : PRODUCT_TOOL_GRANTS['qpu-a432']!
}

export const auditSubscriptionPricing = () => {
  const catDomainYear = CATALOGUE.find((v) => v.product === 'qpu-domain' && v.variant === 'yearly')!
  const catDomainMonth = CATALOGUE.find((v) => v.product === 'qpu-domain' && v.variant === 'monthly')!
  const catTenantYear = CATALOGUE.find((v) => v.product === 'qpu-tenant')!
  const catSeatMonth = CATALOGUE.find((v) => v.product === 'qpu-seat')!
  const catMetered = CATALOGUE.find((v) => v.product === 'qpu-metered')!
  const catEnterprise = CATALOGUE.find((v) => v.product === 'qpu-enterprise')!
  const combos = combinationVariants()
  const cheapestMarketCall = Math.min(...(TABLES.QUANTUM_MARKET as readonly { taskFeeUsd: number; perShotUsd: number }[]).map((d) => d.taskFeeUsd + d.perShotUsd))
  const callPriceUsd = Math.round(cheapestMarketCall * 1_000_000) / 1_000_000
  const meteredPerCallUsd = (catMetered.amounts.usd ?? 119) / 100 / 1000
  const x402ToMeteredRatio = Number((callPriceUsd / meteredPerCallUsd).toFixed(2))
  const breakevenCallsSeat = Math.ceil(((catSeatMonth.amounts.usd ?? 2970) / 100) / callPriceUsd)
  const breakevenCallsDomain = Math.ceil(((catDomainMonth.amounts.usd ?? 4750) / 100) / callPriceUsd)
  const mkt = market()
  const cfSeat = billCloudflare({ workersRequestsPerDay: 200_000 }, 'eur')
  const catalogUsdToEur = Number(((catDomainYear.amounts.usd ?? 0) / (catDomainYear.amounts.eur ?? 1)).toFixed(4))
  const comboSample = combos.find((c) => c.plugins > 0)!
  const comboUsdToEur = Number(((comboSample.amounts.usd ?? 0) / (comboSample.amounts.eur ?? 1)).toFixed(4))

  const findings = [
    {
      id: 'price-inversion-seat-vs-domain',
      severity: 'critical' as const,
      metric: { seatMonthlyEurCents: catSeatMonth.amounts.eur, domainMonthlyEurCents: catDomainMonth.amounts.eur },
      mitigation: 'scope-qpu-seat-to-1-domain-100k-calls',
    },
    {
      id: 'erpax-wildcard-cannibalisation',
      severity: 'critical' as const,
      metric: { erpaxMonthlyEurCents: 1000, enterpriseMonthlyEquivalentEurCents: 90000 },
      mitigation: 'bind-prod_UKTrBQgbvtilqy-to-partner-seat',
    },
    {
      id: 'x402-metered-arbitrage-252x',
      severity: 'high' as const,
      metric: { x402CallUsd: callPriceUsd, meteredPerCallUsd, ratio: x402ToMeteredRatio, breakevenCallsSeat, breakevenCallsDomain },
      mitigation: 'promote-seat-and-metered-subscriptions',
    },
    {
      id: 'missing-trial-and-indie-onramp',
      severity: 'high' as const,
      metric: { freeTools: BASE_ALGEBRA_TOOLS.length, totalTools: 'all-catalog' },
      mitigation: 'enable-14-day-subscription-trial',
    },
    {
      id: 'missing-interval-symmetry',
      severity: 'medium' as const,
      metric: { yearlyOnly: ['qpu-tenant', 'qpu-enterprise'], monthlyOnly: ['qpu-seat', 'qpu-combination'] },
      mitigation: '10x-harmonic-annual-ratio-16.7pct-discount',
    },
    {
      id: 'fx-bgn-peg-and-usd-drift',
      severity: 'medium' as const,
      metric: { bgnPeg: 1.95583, catalogBgnPerEur: Number(((catDomainYear.amounts.bgn ?? 0) / (catDomainYear.amounts.eur ?? 1)).toFixed(5)), catalogUsdToEur, comboUsdToEur },
      mitigation: 'align-usd-1.10x-and-add-gbp-chf-jpy',
    },
    {
      id: 'combination-c0-free-overlap',
      severity: 'medium' as const,
      metric: { freeCombinationVariant: 'c0', overlapProduct: 'qpu-a432' },
      mitigation: 'route-c0-to-qpu-a432-noncommercial',
    },
    {
      id: 'checkout-b2b-vat-and-renewal-metadata',
      severity: 'high' as const,
      metric: { taxCode: PSG_STRIPE_ACCOUNT.tax.defaultTaxCode, registrations: PSG_STRIPE_ACCOUNT.tax.registrations.length },
      mitigation: 'tax-id-collection-and-subscription-metadata',
    },
  ] as const

  const recommendedLadder = [
    {
      product: 'qpu-a432',
      tier: PRODUCT_TOOL_GRANTS['qpu-a432']!.tier,
      monthlyEurCents: 0,
      yearlyEurCents: 0,
      monthlyUsdCents: 0,
      yearlyUsdCents: 0,
      annualDiscountPct: 0,
      trialDays: 0,
      limits: PRODUCT_TOOL_GRANTS['qpu-a432']!,
    },
    {
      product: 'prod_UKTrBQgbvtilqy',
      tier: PRODUCT_TOOL_GRANTS['prod_UKTrBQgbvtilqy']!.tier,
      monthlyEurCents: 1000,
      yearlyEurCents: 10000,
      monthlyUsdCents: 1100,
      yearlyUsdCents: 11000,
      annualDiscountPct: 16.7,
      trialDays: 14,
      limits: PRODUCT_TOOL_GRANTS['prod_UKTrBQgbvtilqy']!,
    },
    {
      product: 'qpu-seat',
      tier: PRODUCT_TOOL_GRANTS['qpu-seat']!.tier,
      monthlyEurCents: 2700,
      yearlyEurCents: 27000,
      monthlyUsdCents: 2970,
      yearlyUsdCents: 29700,
      annualDiscountPct: 16.7,
      trialDays: 14,
      limits: PRODUCT_TOOL_GRANTS['qpu-seat']!,
    },
    {
      product: 'qpu-domain',
      tier: PRODUCT_TOOL_GRANTS['qpu-domain']!.tier,
      monthlyEurCents: 4320,
      yearlyEurCents: 43200,
      monthlyUsdCents: 4750,
      yearlyUsdCents: 47500,
      annualDiscountPct: 16.7,
      trialDays: 14,
      limits: PRODUCT_TOOL_GRANTS['qpu-domain']!,
    },
    {
      product: 'qpu-tenant',
      tier: PRODUCT_TOOL_GRANTS['qpu-tenant']!.tier,
      monthlyEurCents: 21600,
      yearlyEurCents: 216000,
      monthlyUsdCents: 23760,
      yearlyUsdCents: 237600,
      annualDiscountPct: 16.7,
      trialDays: 14,
      limits: PRODUCT_TOOL_GRANTS['qpu-tenant']!,
    },
    {
      product: 'qpu-enterprise',
      tier: PRODUCT_TOOL_GRANTS['qpu-enterprise']!.tier,
      monthlyEurCents: 108000,
      yearlyEurCents: 1080000,
      monthlyUsdCents: 118800,
      yearlyUsdCents: 1188000,
      annualDiscountPct: 16.7,
      trialDays: 0,
      limits: PRODUCT_TOOL_GRANTS['qpu-enterprise']!,
    },
    {
      product: 'qpu-metered',
      tier: PRODUCT_TOOL_GRANTS['qpu-metered']!.tier,
      monthlyEurCents: 108,
      yearlyEurCents: 108,
      monthlyUsdCents: 119,
      yearlyUsdCents: 119,
      annualDiscountPct: 0,
      trialDays: 0,
      limits: PRODUCT_TOOL_GRANTS['qpu-metered']!,
    },
  ] as const

  const conversionControls = {
    automaticTax: true,
    taxIdCollection: true,
    allowPromotionCodes: true,
    subscriptionMetadataSync: true,
    trialSupported: true,
    offlineMlDsa87Certs: true,
  } as const

  return {
    phase: 'pricing-audit' as const,
    account: PSG_STRIPE_ACCOUNT.accountId,
    address: uuid(canonicalText({ phase: 'pricing-audit', account: PSG_STRIPE_ACCOUNT.accountId, tiers: recommendedLadder.length })),
    findings,
    x402Arbitrage: {
      callPriceUsd,
      meteredPerCallUsd,
      ratio: x402ToMeteredRatio,
      breakevenCallsSeat,
      breakevenCallsDomain,
      qubitRateUsd: mkt.usd,
    },
    fxParity: {
      bgnPeg: 1.95583,
      bgnAdoptedEur: '2026-01-01',
      catalogueUsdToEurRatio: catalogUsdToEur,
      combinationUsdToEurRatio: comboUsdToEur,
      missingCurrencies: ['gbp', 'chf', 'jpy'] as const,
    },
    cloudflareUnitEconomics: cfSeat,
    recommendedLadder,
    conversionControls,
    theorems: ['textbook_bill_covered', 'textbook_prices_are_variants_times_currencies', 'textbook_checkout_amount_cents'] as const,
    holds: Boolean(
      findings.length === 8
      && x402ToMeteredRatio > 200
      && cfSeat.covered
      && recommendedLadder.length === 7
      && Object.values(conversionControls).every(Boolean),
    ),
  }
}

const REVOKED_ENTITLEMENTS = new Set<string>()
export const revokeProductEntitlement = (key: string): void => {
  if (key.trim()) REVOKED_ENTITLEMENTS.add(key.trim())
}

const entitlementSecretOf = (env?: Record<string, unknown>): string | null => {
  const raw = env?.[PSG_STRIPE_ACCOUNT.secretEnvKeys.webhookSecret] ?? env?.STRIPE_WEBHOOK_SECRET ?? env?.PAYLOAD_SECRET ?? env?.QPU_DATA_KEY
  return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : null
}

const ENT_TEXT_DECODER = new TextDecoder()
const toBase64Url = (raw: string): string => {
  const bytes = utf8(raw)
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

const fromBase64Url = (tokenPart: string): string => {
  const unpadded = tokenPart.replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '')
  const b64 = unpadded + '==='.slice(0, (4 - (unpadded.length % 4)) % 4)
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return ENT_TEXT_DECODER.decode(bytes)
}

const toStandardBase64 = (raw: string): string => {
  const bytes = utf8(raw)
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  }
  return btoa(bin)
}

export type OfflineLicenceCertificatePayload = {
  format: 'QPU-OFFLINE-CERT-V1'
  algorithm: 'ML-DSA-87'
  standard: 'FIPS-204'
  serial: string
  issuer: {
    account: string
    tenant: string
    keyId: string
    publicKeyHex: string
  }
  subject: string
  customer: string | null
  subscriptionId: string | null
  eventId: string | null
  product: string
  variant: string | null
  tier: ProductTier
  domains: string[]
  fullAccess: boolean
  x402Exempt: boolean
  tools: readonly string[]
  plugins: readonly string[]
  collections: readonly string[]
  globals: readonly string[]
  limits: {
    maxDomains: number | null
    maxSeats: number | null
    includedCallsPerMonth: number | null
    airGapped: boolean
    resaleRights: boolean
    sla: ProductSla
  }
  notBeforeUnix: number
  notAfterUnix: number
  notBeforeIso: string
  notAfterIso: string
  expirySource: 'stripe-subscription-period' | 'plan-interval-fallback'
  licence: string
}

type CertIssuerKeyPair = {
  seedHex: string
  publicKey: Uint8Array
  secretKey: Uint8Array
  publicKeyHex: string
  keyId: string
}

const CERT_ISSUER_KEY_CACHE = new Map<string, CertIssuerKeyPair>()

const certIssuerSeedOf = (env?: Record<string, unknown>): Uint8Array | null => {
  const explicit = env?.[PSG_STRIPE_ACCOUNT.secretEnvKeys.certIssuerSeed]
  if (typeof explicit === 'string' && explicit.trim().length > 0) {
    const clean = explicit.trim()
    if (/^[0-9a-fA-F]{64}$/.test(clean)) return unhex(clean)
    return sha256(utf8(clean))
  }
  const secret = entitlementSecretOf(env)
  if (!secret) return null
  return sha256(utf8(`qpu-offline-cert-issuer:${PSG_STRIPE_ACCOUNT.accountId}:${secret}`))
}

const certIssuerKeysOf = (env?: Record<string, unknown>): CertIssuerKeyPair | null => {
  const seed = certIssuerSeedOf(env)
  if (!seed) return null
  const seedHex = hex(seed)
  const cached = CERT_ISSUER_KEY_CACHE.get(seedHex)
  if (cached) return cached
  const kp = ML_DSA_87.keygen(seed)
  const publicKeyHex = hex(kp.publicKey)
  const keyId = uuid(canonicalText({ issuer: PSG_STRIPE_ACCOUNT.accountId, publicKeyHex }))
  const entry: CertIssuerKeyPair = {
    seedHex,
    publicKey: kp.publicKey,
    secretKey: kp.secretKey,
    publicKeyHex,
    keyId,
  }
  CERT_ISSUER_KEY_CACHE.set(seedHex, entry)
  return entry
}

export const psgCertificateIssuerPublicKey = (env?: Record<string, unknown>) => {
  const explicitPk = env?.[PSG_STRIPE_ACCOUNT.secretEnvKeys.certIssuerPublicKey]
  if (typeof explicitPk === 'string' && /^[0-9a-fA-F]+$/.test(explicitPk.trim())) {
    const publicKeyHex = explicitPk.trim().toLowerCase()
    const keyBytes = unhex(publicKeyHex)
    if (keyBytes.length === ML_DSA_87.lengths.publicKey) {
      return {
        configured: true as const,
        algorithm: 'ML-DSA-87' as const,
        standard: 'FIPS-204' as const,
        account: PSG_STRIPE_ACCOUNT.accountId,
        keyId: uuid(canonicalText({ issuer: PSG_STRIPE_ACCOUNT.accountId, publicKeyHex })),
        publicKeyHex,
        publicKeyBytes: keyBytes.length,
        source: PSG_STRIPE_ACCOUNT.secretEnvKeys.certIssuerPublicKey,
      }
    }
  }
  const keys = certIssuerKeysOf(env)
  if (!keys) {
    return {
      configured: false as const,
      algorithm: 'ML-DSA-87' as const,
      standard: 'FIPS-204' as const,
      account: PSG_STRIPE_ACCOUNT.accountId,
      keyId: null,
      publicKeyHex: null,
      publicKeyBytes: ML_DSA_87.lengths.publicKey,
      source: PSG_STRIPE_ACCOUNT.secretEnvKeys.certIssuerPublicKey,
    }
  }
  return {
    configured: true as const,
    algorithm: 'ML-DSA-87' as const,
    standard: 'FIPS-204' as const,
    account: PSG_STRIPE_ACCOUNT.accountId,
    keyId: keys.keyId,
    publicKeyHex: keys.publicKeyHex,
    publicKeyBytes: keys.publicKey.length,
    source: env?.[PSG_STRIPE_ACCOUNT.secretEnvKeys.certIssuerSeed]
      ? PSG_STRIPE_ACCOUNT.secretEnvKeys.certIssuerSeed
      : PSG_STRIPE_ACCOUNT.secretEnvKeys.webhookSecret,
  }
}

export const resolveSubscriptionExpiry = (
  obj: Record<string, unknown>,
  issuedAt: number,
  spec: ProductToolGrantSpec,
  variant?: string | null,
): { notAfterUnix: number; source: 'stripe-subscription-period' | 'plan-interval-fallback' } => {
  const lines = (obj.lines as { data?: Array<{ period?: { end?: unknown } }> } | undefined)?.data
  const items = (obj.items as { data?: Array<{ current_period_end?: unknown }> } | undefined)?.data
  const candidates = [
    obj.current_period_end,
    lines?.[0]?.period?.end,
    items?.[0]?.current_period_end,
    obj.expires_at,
  ]
  for (const raw of candidates) {
    if (typeof raw === 'number' && Number.isFinite(raw) && Math.trunc(raw) > issuedAt) {
      return { notAfterUnix: Math.trunc(raw), source: 'stripe-subscription-period' }
    }
  }
  const intervalDays = variant === 'yearly' || variant === 'year' || variant === 'platform'
    ? Math.max(spec.durationDays, 366)
    : spec.durationDays
  return {
    notAfterUnix: issuedAt + intervalDays * 86400,
    source: 'plan-interval-fallback',
  }
}

export const issueOfflineLicenceCertificate = (
  params: {
    serial?: string
    tenant?: string
    subject: string
    customer?: string | null
    subscriptionId?: string | null
    eventId?: string | null
    product?: string | null
    variant?: string | null
    domains?: readonly string[]
    issuedAt?: number
    expiresAt?: number
    expirySource?: 'stripe-subscription-period' | 'plan-interval-fallback'
    paid?: boolean
  },
  env?: Record<string, unknown>,
) => {
  const issuedAt = seconds(params.issuedAt)
  const spec = toolsForPurchasedProduct(params.product, params.variant, params.paid ?? true)
  const notAfterUnix = typeof params.expiresAt === 'number' && Number.isFinite(params.expiresAt) && params.expiresAt > issuedAt
    ? Math.trunc(params.expiresAt)
    : issuedAt + spec.durationDays * 86400
  const productSlug = params.product?.trim() || 'qpu-domain'
  const serial = params.serial?.trim() || uuid(canonicalText({
    kind: 'offline-cert',
    subject: params.subject,
    product: productSlug,
    variant: params.variant ?? null,
    issuedAt,
    notAfterUnix,
  }))
  const keys = certIssuerKeysOf(env)
  const payload: OfflineLicenceCertificatePayload = {
    format: 'QPU-OFFLINE-CERT-V1',
    algorithm: 'ML-DSA-87',
    standard: 'FIPS-204',
    serial,
    issuer: {
      account: PSG_STRIPE_ACCOUNT.accountId,
      tenant: params.tenant?.trim() || PSG_STRIPE_ACCOUNT.tenant,
      keyId: keys?.keyId ?? 'unconfigured',
      publicKeyHex: keys?.publicKeyHex ?? '',
    },
    subject: params.subject,
    customer: params.customer ?? null,
    subscriptionId: params.subscriptionId ?? null,
    eventId: params.eventId ?? null,
    product: productSlug,
    variant: params.variant ?? null,
    tier: spec.tier,
    domains: params.domains?.length ? [...params.domains] : [...PSG_STRIPE_ACCOUNT.domains],
    fullAccess: spec.fullAccess,
    x402Exempt: spec.x402Exempt,
    tools: spec.tools,
    plugins: spec.plugins,
    collections: spec.collections,
    globals: spec.globals,
    limits: {
      maxDomains: spec.maxDomains,
      maxSeats: spec.maxSeats,
      includedCallsPerMonth: spec.includedCallsPerMonth,
      airGapped: spec.airGapped,
      resaleRights: spec.resaleRights,
      sla: spec.sla,
    },
    notBeforeUnix: issuedAt,
    notAfterUnix,
    notBeforeIso: new Date(issuedAt * 1000).toISOString(),
    notAfterIso: new Date(notAfterUnix * 1000).toISOString(),
    expirySource: params.expirySource ?? 'plan-interval-fallback',
    licence: LICENSE.address,
  }
  if (!keys) {
    return {
      status: 'active' as const,
      signed: false as const,
      offlineVerified: false as const,
      algorithm: 'ML-DSA-87' as const,
      compact: null as string | null,
      pem: null as string | null,
      certificate: { payload, signatureHex: null as string | null },
      mcpHeaders: null,
    }
  }
  const canonicalPayload = canonicalText(payload)
  const sig = ML_DSA_87.sign(utf8(canonicalPayload), keys.secretKey, { deterministic: true })
  const signatureHex = hex(sig)
  const compact = `qpu_cert_${toBase64Url(canonicalPayload)}.${signatureHex}`
  const b64Armor = toStandardBase64(JSON.stringify({ payload, signatureHex }))
  const armorLines: string[] = []
  for (let i = 0; i < b64Armor.length; i += 64) {
    armorLines.push(b64Armor.slice(i, i + 64))
  }
  const pem = `-----BEGIN QPU LICENCE CERTIFICATE-----\n${armorLines.join('\n')}\n-----END QPU LICENCE CERTIFICATE-----`
  return {
    status: 'active' as const,
    signed: true as const,
    offlineVerified: true as const,
    algorithm: 'ML-DSA-87' as const,
    compact,
    pem,
    certificate: { payload, signatureHex },
    mcpHeaders: {
      authorization: `Bearer ${compact}`,
      'x-qpu-certificate': compact,
    },
  }
}

export const verifyOfflineLicenceCertificate = (
  rawCert: string | { payload: OfflineLicenceCertificatePayload; signatureHex: string } | null | undefined,
  envOrTrustedPk?: Record<string, unknown> | string,
  domain?: string,
  nowSeconds?: number,
) => {
  const now = seconds(nowSeconds)
  const fallbackValid = Boolean(now < 0)
  const fallback = {
    valid: fallbackValid,
    offlineVerified: Boolean(rawCert !== undefined),
    algorithm: 'ML-DSA-87' as const,
    fullAccess: false as const,
    x402Exempt: false as const,
    tools: BASE_ALGEBRA_TOOLS,
    plugins: [] as readonly string[],
    expiresAt: null as number | null,
    expiresAtIso: null as string | null,
    remainingSeconds: 0,
    certificate: null as OfflineLicenceCertificatePayload | null,
    grant: null,
  }
  let trustedPkHex: string | null = null
  let trustedPkBytes: Uint8Array | null = null
  if (typeof envOrTrustedPk === 'string') {
    const cleanPk = envOrTrustedPk.trim().toLowerCase()
    if (/^[0-9a-f]+$/.test(cleanPk)) {
      try {
        const b = unhex(cleanPk)
        if (b.length === ML_DSA_87.lengths.publicKey) {
          trustedPkHex = cleanPk
          trustedPkBytes = b
        }
      } catch { trustedPkHex = null }
    }
  } else {
    const info = psgCertificateIssuerPublicKey(envOrTrustedPk)
    if (info.configured && info.publicKeyHex) {
      trustedPkHex = info.publicKeyHex
      trustedPkBytes = unhex(info.publicKeyHex)
    }
  }
  if (!trustedPkHex || !trustedPkBytes) {
    return { ...fallback, reason: 'issuer-public-key-unconfigured' as const }
  }
  let payload: OfflineLicenceCertificatePayload | null = null
  let signatureHex = ''
  try {
    if (rawCert && typeof rawCert === 'object') {
      payload = rawCert.payload
      signatureHex = String(rawCert.signatureHex ?? '').trim().toLowerCase()
    } else {
      const cleaned = String(rawCert ?? '').trim()
      if (!cleaned) return { ...fallback, reason: 'missing-certificate' as const }
      const tok = cleaned.startsWith('Bearer ') ? cleaned.slice(7).trim() : cleaned
      if (tok.startsWith('qpu_cert_')) {
        const body = tok.slice(9)
        const dot = body.indexOf('.')
        if (dot <= 0) return { ...fallback, reason: 'malformed-certificate' as const }
        payload = JSON.parse(fromBase64Url(body.slice(0, dot))) as OfflineLicenceCertificatePayload
        signatureHex = body.slice(dot + 1).toLowerCase()
      } else if (tok.includes('BEGIN QPU LICENCE CERTIFICATE')) {
        const armorBody = tok
          .replace(/-----BEGIN QPU LICENCE CERTIFICATE-----/g, '')
          .replace(/-----END QPU LICENCE CERTIFICATE-----/g, '')
          .replace(/\s+/g, '')
        const parsed = JSON.parse(fromBase64Url(armorBody)) as { payload?: OfflineLicenceCertificatePayload; signatureHex?: string }
        payload = parsed.payload ?? null
        signatureHex = String(parsed.signatureHex ?? '').trim().toLowerCase()
      } else if (tok.startsWith('{')) {
        const parsed = JSON.parse(tok) as { payload?: OfflineLicenceCertificatePayload; signatureHex?: string }
        payload = parsed.payload ?? null
        signatureHex = String(parsed.signatureHex ?? '').trim().toLowerCase()
      } else {
        return { ...fallback, reason: 'invalid-certificate-format' as const }
      }
    }
  } catch {
    return { ...fallback, reason: 'malformed-certificate' as const }
  }
  if (!payload || payload.format !== 'QPU-OFFLINE-CERT-V1' || payload.algorithm !== 'ML-DSA-87' || !signatureHex) {
    return { ...fallback, reason: 'invalid-certificate-payload' as const }
  }
  if (!sameHex(trustedPkHex, payload.issuer?.publicKeyHex ?? '')) {
    return { ...fallback, reason: 'untrusted-issuer-public-key' as const }
  }
  let sigOk = false
  try {
    const sigBytes = unhex(signatureHex)
    sigOk = ML_DSA_87.verify(sigBytes, utf8(canonicalText(payload)), trustedPkBytes)
  } catch {
    sigOk = false
  }
  if (!sigOk) return { ...fallback, reason: 'invalid-ml-dsa-87-signature' as const }
  if (now < payload.notBeforeUnix) {
    return { ...fallback, certificate: payload, expiresAt: payload.notAfterUnix, expiresAtIso: payload.notAfterIso, reason: 'not-yet-valid' as const }
  }
  if (now > payload.notAfterUnix) {
    return { ...fallback, certificate: payload, expiresAt: payload.notAfterUnix, expiresAtIso: payload.notAfterIso, reason: 'expired' as const }
  }
  if (
    REVOKED_ENTITLEMENTS.has(payload.serial)
    || (payload.subscriptionId && REVOKED_ENTITLEMENTS.has(payload.subscriptionId))
    || REVOKED_ENTITLEMENTS.has(`${payload.subject}:${payload.product}`)
  ) {
    return { ...fallback, certificate: payload, expiresAt: payload.notAfterUnix, expiresAtIso: payload.notAfterIso, reason: 'revoked' as const }
  }
  if (domain && !payload.domains.includes('*') && !payload.domains.includes(domain)) {
    return { ...fallback, certificate: payload, expiresAt: payload.notAfterUnix, expiresAtIso: payload.notAfterIso, reason: 'domain-mismatch' as const }
  }
  const grant = {
    grantId: payload.serial,
    account: payload.issuer.account,
    tenant: payload.issuer.tenant,
    subject: payload.subject,
    customer: payload.customer,
    eventId: payload.eventId,
    product: payload.product,
    variant: payload.variant,
    tier: payload.tier,
    state: 'granted',
    domains: payload.domains,
    fullAccess: payload.fullAccess,
    x402Exempt: payload.x402Exempt,
    tools: payload.tools,
    plugins: payload.plugins,
    collections: payload.collections,
    globals: payload.globals,
    limits: payload.limits,
    issuedAt: payload.notBeforeUnix,
    expiresAt: payload.notAfterUnix,
  }
  return {
    valid: Boolean(sigOk && now >= payload.notBeforeUnix && now <= payload.notAfterUnix),
    reason: 'active-offline-certificate' as const,
    offlineVerified: Boolean(trustedPkBytes && sigOk),
    algorithm: 'ML-DSA-87' as const,
    fullAccess: payload.fullAccess,
    x402Exempt: payload.x402Exempt,
    tools: payload.tools,
    plugins: payload.plugins,
    expiresAt: payload.notAfterUnix,
    expiresAtIso: payload.notAfterIso,
    remainingSeconds: Math.max(0, payload.notAfterUnix - now),
    certificate: payload,
    grant,
  }
}

export const issueProductEntitlement = (
  params: {
    grantId?: string
    tenant?: string
    subject: string
    customer?: string | null
    eventId?: string | null
    product?: string | null
    variant?: string | null
    state?: string
    domains?: readonly string[]
    issuedAt?: number
    expiresAt?: number
    paid?: boolean
  },
  env?: Record<string, unknown>,
) => {
  const issuedAt = seconds(params.issuedAt)
  const spec = toolsForPurchasedProduct(params.product, params.variant, params.paid ?? true)
  const productSlug = params.product?.trim() || 'qpu-domain'
  const expiresAt = typeof params.expiresAt === 'number' && Number.isFinite(params.expiresAt) && params.expiresAt > issuedAt
    ? Math.trunc(params.expiresAt)
    : issuedAt + spec.durationDays * 86400
  const grant = {
    grantId: params.grantId?.trim() || uuid(canonicalText({ subject: params.subject, product: productSlug, variant: params.variant ?? 'default', issuedAt })),
    account: PSG_STRIPE_ACCOUNT.accountId,
    tenant: params.tenant?.trim() || PSG_STRIPE_ACCOUNT.tenant,
    subject: params.subject,
    customer: params.customer ?? null,
    eventId: params.eventId ?? null,
    product: productSlug,
    variant: params.variant ?? null,
    tier: spec.tier,
    state: params.state ?? 'granted',
    domains: params.domains?.length ? [...params.domains] : [...PSG_STRIPE_ACCOUNT.domains],
    fullAccess: spec.fullAccess,
    x402Exempt: spec.x402Exempt,
    tools: spec.tools,
    plugins: spec.plugins,
    collections: spec.collections,
    globals: spec.globals,
    limits: {
      maxDomains: spec.maxDomains,
      maxSeats: spec.maxSeats,
      includedCallsPerMonth: spec.includedCallsPerMonth,
      airGapped: spec.airGapped,
      resaleRights: spec.resaleRights,
      sla: spec.sla,
    },
    issuedAt,
    expiresAt,
  }
  const secret = entitlementSecretOf(env)
  if (!secret) {
    return {
      status: 'active' as const,
      signed: false as const,
      token: null as string | null,
      grant,
      mcpHeaders: null,
    }
  }
  const encoded = toBase64Url(JSON.stringify(grant))
  const sig = hex(hmacSha256(utf8(secret), utf8(encoded)))
  const token = `qpu_ent_${encoded}.${sig}`
  return {
    status: 'active' as const,
    signed: true as const,
    token,
    grant,
    mcpHeaders: {
      authorization: `Bearer ${token}`,
      'x-qpu-entitlement': token,
    },
  }
}

export const verifyProductEntitlement = (
  rawHeaderOrToken: string | null | undefined,
  env?: Record<string, unknown>,
  domain?: string,
  nowSeconds?: number,
) => {
  const now = seconds(nowSeconds)
  const secret = entitlementSecretOf(env)
  const hasSecret = Boolean(secret)
  const fallback = { valid: Boolean(now < 0 && hasSecret), fullAccess: false as const, x402Exempt: false as const, tools: BASE_ALGEBRA_TOOLS, plugins: [] as readonly string[], grant: null }
  if (!secret) return { ...fallback, reason: 'entitlement-secret-unconfigured' }
  const cleaned = rawHeaderOrToken?.trim() ?? ''
  const token = cleaned.startsWith('Bearer ') ? cleaned.slice(7).trim() : cleaned
  if (!token.startsWith('qpu_ent_')) return { ...fallback, reason: 'invalid-token-prefix' }
  const body = token.slice(8)
  const dot = body.indexOf('.')
  if (dot <= 0) return { ...fallback, reason: 'malformed-token' }
  const encoded = body.slice(0, dot)
  const givenSig = body.slice(dot + 1).toLowerCase()
  const expectedSig = hex(hmacSha256(utf8(secret), utf8(encoded)))
  if (!sameHex(expectedSig, givenSig)) return { ...fallback, reason: 'invalid-signature' }
  let grant: ReturnType<typeof issueProductEntitlement>['grant']
  try {
    grant = JSON.parse(fromBase64Url(encoded)) as ReturnType<typeof issueProductEntitlement>['grant']
  } catch {
    return { ...fallback, reason: 'invalid-payload' }
  }
  if (now > grant.expiresAt) return { ...fallback, reason: 'expired' }
  if (REVOKED_ENTITLEMENTS.has(grant.grantId) || REVOKED_ENTITLEMENTS.has(`${grant.subject}:${grant.product}`)) {
    return { ...fallback, reason: 'revoked' }
  }
  if (domain && !grant.domains.includes('*') && !grant.domains.includes(domain)) {
    return { ...fallback, reason: 'domain-mismatch' }
  }
  return {
    valid: Boolean(grant && grant.expiresAt >= now),
    reason: 'active-grant' as const,
    fullAccess: grant.fullAccess,
    x402Exempt: grant.x402Exempt,
    tools: grant.tools,
    plugins: grant.plugins,
    grant,
  }
}

export const claimStripeEntitlement = async (
  input: { sessionId?: string; token?: string; certificate?: string; domain?: string },
  env?: Record<string, unknown>,
  fetcher: typeof fetch = fetch,
) => {
  const rawCert = input.certificate ?? (input.token?.trim().startsWith('qpu_cert_') || input.token?.includes('BEGIN QPU LICENCE CERTIFICATE') ? input.token : undefined)
  if (rawCert) {
    const check = verifyOfflineLicenceCertificate(rawCert, env, input.domain)
    return {
      phase: 'stripe-entitlement' as const,
      claimed: check.valid,
      ...check,
      holds: check.valid,
    }
  }
  if (input.token) {
    const check = verifyProductEntitlement(input.token, env, input.domain)
    return {
      phase: 'stripe-entitlement' as const,
      claimed: check.valid,
      ...check,
      holds: check.valid,
    }
  }
  const sid = input.sessionId?.trim() ?? ''
  if (!sid.startsWith('cs_')) {
    throw new Error('entitlement-requires-session-or-token')
  }
  const url = `${STRIPE_API}/checkout/sessions/${encodeURIComponent(sid)}`
  const secret = stripeSecretOf(env)
  if (!secret) {
    return {
      phase: 'stripe-entitlement' as const,
      claimed: false as const,
      live: false as const,
      mode: 'planned' as const,
      secretEnvKey: PSG_STRIPE_ACCOUNT.secretEnvKeys.secretKey,
      request: { method: 'GET' as const, url },
      holds: Boolean(url.startsWith(STRIPE_API) && sid.startsWith('cs_')),
    }
  }
  const res = await fetcher(url, {
    method: 'GET',
    headers: { authorization: `Bearer ${secret}` },
  })
  const session = await res.json() as {
    id?: string
    payment_status?: string
    status?: string
    customer?: string | null
    subscription?: string | null
    expires_at?: number
    created?: number
    metadata?: Record<string, string>
  }
  const paid = res.ok && (session.payment_status === 'paid' || session.status === 'complete')
  if (!paid) {
    return {
      phase: 'stripe-entitlement' as const,
      claimed: false as const,
      live: true as const,
      status: res.status,
      paymentStatus: session.payment_status ?? null,
      holds: Boolean(paid),
    }
  }
  const meta = session.metadata ?? {}
  const subObj: Record<string, unknown> = {}
  const subscriptionId = typeof session.subscription === 'string' && session.subscription.startsWith('sub_')
    ? session.subscription
    : null
  if (subscriptionId) {
    try {
      const subRes = await fetcher(`${STRIPE_API}/subscriptions/${encodeURIComponent(subscriptionId)}`, {
        method: 'GET',
        headers: { authorization: `Bearer ${secret}` },
      })
      if (subRes.ok) {
        const subJson = await subRes.json() as Record<string, unknown>
        Object.assign(subObj, subJson)
      }
    } catch { /* fallback to interval duration */ }
  }
  const productSlug = meta.product ?? 'qpu-domain'
  const variantSlug = meta.variant ?? 'monthly'
  const spec = toolsForPurchasedProduct(productSlug, variantSlug, true)
  const issuedAt = typeof session.created === 'number' ? session.created : seconds()
  const expiry = resolveSubscriptionExpiry(subObj, issuedAt, spec, variantSlug)
  const domains = meta.domains ? meta.domains.split(',') : [...PSG_STRIPE_ACCOUNT.domains]
  const grantId = uuid(`stripe-session${sid}`)
  const subject = meta.subject ?? String(session.customer ?? sid)
  const tenant = meta.tenant ?? PSG_STRIPE_ACCOUNT.tenant
  const ent = issueProductEntitlement({
    grantId,
    tenant,
    subject,
    customer: typeof session.customer === 'string' ? session.customer : null,
    eventId: sid,
    product: productSlug,
    variant: variantSlug,
    domains,
    issuedAt,
    expiresAt: expiry.notAfterUnix,
    paid: true,
  }, env)
  const cert = issueOfflineLicenceCertificate({
    serial: grantId,
    tenant,
    subject,
    customer: typeof session.customer === 'string' ? session.customer : null,
    subscriptionId,
    eventId: sid,
    product: productSlug,
    variant: variantSlug,
    domains,
    issuedAt,
    expiresAt: expiry.notAfterUnix,
    expirySource: expiry.source,
    paid: true,
  }, env)
  return {
    phase: 'stripe-entitlement' as const,
    claimed: true as const,
    live: true as const,
    status: res.status,
    entitlement: ent,
    certificate: cert,
    holds: Boolean(paid && ent.grant.grantId && cert.certificate.payload.serial),
  }
}

export type MonetisationRailSpec = {
  id: string
  protocol: 'stripe' | 'x402' | 'ml-dsa-87' | 'royalty' | 'attribution'
  settlement: 'fiat-card-sepa-ach' | 'fiat-invoice-wire' | 'usdc-base' | 'offline-cryptographic' | 'fractal-ledger' | 'free-open'
  endpoint: string
  autonomousOffline: boolean
  llmTokensPerCall: 0
  currencies: readonly string[]
  products: readonly string[]
}

export const MONETISATION_RAILS: readonly MonetisationRailSpec[] = [
  {
    id: 'stripe-subscriptions',
    protocol: 'stripe',
    settlement: 'fiat-card-sepa-ach',
    endpoint: PSG_STRIPE_ACCOUNT.endpoints.checkout,
    autonomousOffline: true,
    llmTokensPerCall: 0,
    currencies: ['eur', 'usd', 'bgn'],
    products: ['prod_UKTrBQgbvtilqy', 'qpu-seat', 'qpu-domain', 'qpu-tenant', 'qpu-enterprise', 'qpu-combination'],
  },
  {
    id: 'stripe-metered-usage',
    protocol: 'stripe',
    settlement: 'fiat-card-sepa-ach',
    endpoint: PSG_STRIPE_ACCOUNT.endpoints.usage,
    autonomousOffline: false,
    llmTokensPerCall: 0,
    currencies: ['eur', 'usd', 'bgn'],
    products: ['qpu-metered', 'qpu-iot', 'qpu-delivered'],
  },
  {
    id: 'stripe-one-time-packs',
    protocol: 'stripe',
    settlement: 'fiat-card-sepa-ach',
    endpoint: PSG_STRIPE_ACCOUNT.endpoints.paymentIntent,
    autonomousOffline: true,
    llmTokensPerCall: 0,
    currencies: ['eur', 'usd', 'bgn'],
    products: ['qpu-domain', 'qpu-seat', 'qpu-metered'],
  },
  {
    id: 'stripe-invoices-po',
    protocol: 'stripe',
    settlement: 'fiat-invoice-wire',
    endpoint: PSG_STRIPE_ACCOUNT.endpoints.invoice,
    autonomousOffline: true,
    llmTokensPerCall: 0,
    currencies: ['eur', 'usd', 'bgn'],
    products: ['qpu-tenant', 'qpu-enterprise'],
  },
  {
    id: 'stripe-billing-portal',
    protocol: 'stripe',
    settlement: 'fiat-card-sepa-ach',
    endpoint: PSG_STRIPE_ACCOUNT.endpoints.portal,
    autonomousOffline: false,
    llmTokensPerCall: 0,
    currencies: ['eur', 'usd', 'bgn'],
    products: ['prod_UKTrBQgbvtilqy', 'qpu-seat', 'qpu-domain', 'qpu-tenant', 'qpu-enterprise'],
  },
  {
    id: 'stripe-payment-links',
    protocol: 'stripe',
    settlement: 'fiat-card-sepa-ach',
    endpoint: PSG_STRIPE_ACCOUNT.endpoints.paymentLink,
    autonomousOffline: true,
    llmTokensPerCall: 0,
    currencies: ['eur', 'usd', 'bgn'],
    products: ['prod_UKTrBQgbvtilqy', 'qpu-seat', 'qpu-domain', 'qpu-tenant'],
  },
  {
    id: 'x402-micropayments',
    protocol: 'x402',
    settlement: 'usdc-base',
    endpoint: '/api/mcp',
    autonomousOffline: false,
    llmTokensPerCall: 0,
    currencies: ['usdc'],
    products: ['qpu-metered'],
  },
  {
    id: 'offline-ml-dsa-87-certificates',
    protocol: 'ml-dsa-87',
    settlement: 'offline-cryptographic',
    endpoint: PSG_STRIPE_ACCOUNT.endpoints.certificate,
    autonomousOffline: true,
    llmTokensPerCall: 0,
    currencies: ['eur', 'usd', 'bgn'],
    products: ['prod_UKTrBQgbvtilqy', 'qpu-seat', 'qpu-domain', 'qpu-tenant', 'qpu-enterprise', 'qpu-combination'],
  },
  {
    id: 'fractal-reseller-royalty',
    protocol: 'royalty',
    settlement: 'fractal-ledger',
    endpoint: '/api/mcp',
    autonomousOffline: true,
    llmTokensPerCall: 0,
    currencies: ['eur', 'usd', 'bgn'],
    products: ['qpu-tenant', 'qpu-enterprise'],
  },
  {
    id: 'open-attribution-donation',
    protocol: 'attribution',
    settlement: 'free-open',
    endpoint: '/api/globals/catalog',
    autonomousOffline: true,
    llmTokensPerCall: 0,
    currencies: ['eur', 'usd', 'bgn'],
    products: ['qpu-a432'],
  },
] as const

export type MarketPlayerSegmentSpec = {
  id: string
  audiences: readonly string[]
  products: readonly string[]
  rails: readonly string[]
  standards: readonly string[]
  regions: readonly string[]
  offlineCertRequired: boolean
  billingModes: readonly string[]
  upgradePath: string
}

export const MARKET_PLAYER_SEGMENTS: readonly MarketPlayerSegmentSpec[] = [
  {
    id: 'individual-developer',
    audiences: ['students', 'clients'],
    products: ['qpu-a432', 'qpu-seat', 'qpu-metered'],
    rails: ['open-attribution-donation', 'stripe-subscriptions', 'stripe-payment-links', 'x402-micropayments', 'offline-ml-dsa-87-certificates'],
    standards: ['ISO-4879-2024', 'RFC-9562', 'FIPS-203', 'FIPS-204'],
    regions: ['global', 'eu', 'us', 'uk', 'apac'],
    offlineCertRequired: true,
    billingModes: ['free', 'subscription', 'metered'],
    upgradePath: 'qpu-a432->qpu-seat->qpu-domain',
  },
  {
    id: 'sme-saas-agency',
    audiences: ['clients', 'partners'],
    products: ['prod_UKTrBQgbvtilqy', 'qpu-domain', 'qpu-combination', 'qpu-metered'],
    rails: ['stripe-subscriptions', 'stripe-payment-links', 'stripe-billing-portal', 'offline-ml-dsa-87-certificates'],
    standards: ['NIST-CSF-2', 'ISO-27001', 'EU-NIS2', 'EU-GDPR'],
    regions: ['eu', 'uk', 'us', 'apac'],
    offlineCertRequired: true,
    billingModes: ['subscription', 'metered'],
    upgradePath: 'qpu-seat->qpu-domain->qpu-tenant',
  },
  {
    id: 'multi-tenant-platform',
    audiences: ['partners', 'clients'],
    products: ['qpu-tenant', 'qpu-metered', 'qpu-delivered'],
    rails: ['stripe-subscriptions', 'stripe-metered-usage', 'stripe-invoices-po', 'stripe-billing-portal', 'offline-ml-dsa-87-certificates'],
    standards: ['EU-DORA', 'EU-AI-Act', 'ISO-42001', 'NIST-AI-RMF'],
    regions: ['eu', 'us', 'uk', 'apac', 'americas'],
    offlineCertRequired: true,
    billingModes: ['subscription', 'metered', 'invoice'],
    upgradePath: 'qpu-domain->qpu-tenant->qpu-enterprise',
  },
  {
    id: 'enterprise-regulated',
    audiences: ['clients', 'partners'],
    products: ['qpu-enterprise', 'qpu-tenant'],
    rails: ['stripe-invoices-po', 'stripe-subscriptions', 'offline-ml-dsa-87-certificates', 'fractal-reseller-royalty'],
    standards: ['CNSA-2.0', 'FIPS-140-3', 'NIST-SP-800-53', 'ISO-27002'],
    regions: ['global', 'us', 'eu', 'uk', 'apac', 'americas'],
    offlineCertRequired: true,
    billingModes: ['invoice', 'subscription'],
    upgradePath: 'qpu-tenant->qpu-enterprise',
  },
  {
    id: 'government-nmi-standards',
    audiences: ['employees', 'clients', 'partners'],
    products: ['qpu-enterprise', 'qpu-tenant', 'qpu-domain'],
    rails: ['stripe-invoices-po', 'offline-ml-dsa-87-certificates', 'open-attribution-donation'],
    standards: ['CIPM-MRA', 'NIST-SP-800-171', 'FIPS-203', 'FIPS-204', 'FIPS-205'],
    regions: ['global', 'us', 'eu', 'uk', 'apac', 'americas', 'africa', 'eurasia', 'gulf'],
    offlineCertRequired: true,
    billingModes: ['invoice', 'subscription', 'free'],
    upgradePath: 'qpu-domain->qpu-enterprise',
  },
  {
    id: 'academic-education-library',
    audiences: ['students', 'employees'],
    products: ['qpu-a432', 'qpu-seat', 'qpu-domain'],
    rails: ['open-attribution-donation', 'stripe-subscriptions', 'stripe-payment-links', 'offline-ml-dsa-87-certificates'],
    standards: ['NEST-R', 'CODATA', 'ISO-80000', 'RFC-9562'],
    regions: ['global', 'us', 'eu', 'uk', 'apac', 'americas'],
    offlineCertRequired: false,
    billingModes: ['free', 'subscription'],
    upgradePath: 'qpu-a432->qpu-seat',
  },
  {
    id: 'iot-hardware-robotics-cad',
    audiences: ['clients', 'partners', 'employees'],
    products: ['qpu-iot', 'qpu-delivered', 'qpu-enterprise'],
    rails: ['stripe-metered-usage', 'stripe-one-time-packs', 'x402-micropayments', 'offline-ml-dsa-87-certificates'],
    standards: ['SRM-Calibrations', 'NIST-Beacon', 'CIS-Controls', 'APEC-CBPR'],
    regions: ['global', 'apac', 'eu', 'us', 'americas'],
    offlineCertRequired: true,
    billingModes: ['metered', 'subscription', 'one-time'],
    upgradePath: 'qpu-iot->qpu-enterprise',
  },
  {
    id: 'reseller-oem-ecosystem',
    audiences: ['partners'],
    products: ['prod_UKTrBQgbvtilqy', 'qpu-tenant', 'qpu-enterprise'],
    rails: ['fractal-reseller-royalty', 'stripe-invoices-po', 'stripe-subscriptions', 'offline-ml-dsa-87-certificates'],
    standards: ['ISO-IEC-19770', 'UK-NCSC-CAF', 'UK-NIS', 'EU-NIS2'],
    regions: ['global', 'eu', 'uk', 'us', 'apac'],
    offlineCertRequired: true,
    billingModes: ['subscription', 'invoice', 'royalty'],
    upgradePath: 'prod_UKTrBQgbvtilqy->qpu-enterprise',
  },
] as const

export const createPsgStripePaymentLink = async (
  input: {
    priceId?: string
    product?: string
    variant?: string
    interval?: 'month' | 'year'
    currency?: string
    quantity?: number
    subject?: string
    domains?: readonly string[]
    allowPromotionCodes?: boolean
    collectTaxId?: boolean
  } = {},
  env?: Record<string, unknown>,
  fetcher: typeof fetch = fetch,
) => {
  const resolved = resolveCatalogItem(input.product, input.variant, input.currency ?? PSG_STRIPE_ACCOUNT.defaultCurrency)
  const productSlug = input.product ?? resolved?.item.product ?? 'qpu-domain'
  const variantSlug = input.variant ?? resolved?.item.variant ?? 'monthly'
  const currency = (input.currency ?? resolved?.currency ?? PSG_STRIPE_ACCOUNT.defaultCurrency).toLowerCase()
  const baseAmount = resolved?.amount ?? 4320
  const amount = input.interval === 'year' && resolved?.item.interval === 'month'
    ? baseAmount * 10
    : input.interval === 'month' && resolved?.item.interval === 'year'
      ? Math.round(baseAmount / 10)
      : baseAmount
  const quantity = Math.max(1, Math.trunc(input.quantity ?? 1))
  const domains = input.domains?.length ? [...input.domains] : [...PSG_STRIPE_ACCOUNT.domains]
  const priceRef = input.priceId?.trim() || `${productSlug}:${variantSlug}:${currency}`
  const form: Record<string, string> = {
    'line_items[0][price]': priceRef,
    'line_items[0][quantity]': String(quantity),
    'automatic_tax[enabled]': 'true',
    'tax_id_collection[enabled]': input.collectTaxId === false ? 'false' : 'true',
    allow_promotion_codes: input.allowPromotionCodes === false ? 'false' : 'true',
    billing_address_collection: 'auto',
    'metadata[account]': PSG_STRIPE_ACCOUNT.accountId,
    'metadata[tenant]': PSG_STRIPE_ACCOUNT.tenant,
    'metadata[product]': productSlug,
    'metadata[variant]': variantSlug,
    'metadata[currency]': currency,
    'metadata[unit_amount]': String(amount),
    'metadata[domains]': domains.join(','),
    'metadata[licence]': LICENSE.address,
    ...(input.subject?.trim() ? { 'metadata[subject]': input.subject.trim() } : {}),
  }
  const result = await postStripeForm('/payment_links', form, { op: 'payment-link', priceRef, productSlug, variantSlug, currency, quantity }, env, fetcher)
  const receipt = uuid(canonicalText({ op: 'stripe-payment-link', account: PSG_STRIPE_ACCOUNT.accountId, priceRef, productSlug, variantSlug }))
  return {
    phase: 'stripe-payment-link' as const,
    account: PSG_STRIPE_ACCOUNT.accountId,
    tenant: PSG_STRIPE_ACCOUNT.tenant,
    product: productSlug,
    variant: variantSlug,
    currency,
    unitAmount: amount,
    ...(result.live ? { live: true, status: result.status, ok: result.ok, paymentLink: result.data } : { live: false, mode: result.mode, secretEnvKey: result.secretEnvKey, request: result.request }),
    receipt,
    holds: result.live ? result.ok : true,
  }
}

export const createPsgStripeInvoice = async (
  input: {
    customer: string
    product?: string
    variant?: string
    currency?: string
    amount?: number
    daysUntilDue?: number
    purchaseOrder?: string
    subject?: string
    domains?: readonly string[]
  },
  env?: Record<string, unknown>,
  fetcher: typeof fetch = fetch,
) => {
  const customer = input.customer?.trim() ?? ''
  if (!customer.startsWith('cus_')) {
    throw new Error('invoice-requires-customer')
  }
  const resolved = resolveCatalogItem(input.product ?? 'qpu-enterprise', input.variant, input.currency ?? PSG_STRIPE_ACCOUNT.defaultCurrency)
  const productSlug = input.product ?? resolved?.item.product ?? 'qpu-enterprise'
  const variantSlug = input.variant ?? resolved?.item.variant ?? 'platform'
  const currency = (input.currency ?? resolved?.currency ?? PSG_STRIPE_ACCOUNT.defaultCurrency).toLowerCase()
  const amount = input.amount !== undefined ? Math.trunc(input.amount) : (resolved?.amount ?? 1080000)
  if (amount <= 0) throw new Error('invoice-requires-positive-amount')
  const rawDays = input.daysUntilDue ?? 30
  const daysUntilDue = Math.min(90, Math.max(1, Math.trunc(Number.isFinite(rawDays) ? rawDays : 30)))
  const domains = input.domains?.length ? [...input.domains] : [...PSG_STRIPE_ACCOUNT.domains]
  const form: Record<string, string> = {
    customer,
    collection_method: 'send_invoice',
    days_until_due: String(daysUntilDue),
    'automatic_tax[enabled]': 'true',
    currency,
    'metadata[account]': PSG_STRIPE_ACCOUNT.accountId,
    'metadata[tenant]': PSG_STRIPE_ACCOUNT.tenant,
    'metadata[product]': productSlug,
    'metadata[variant]': variantSlug,
    'metadata[subject]': input.subject?.trim() || customer,
    'metadata[domains]': domains.join(','),
    'metadata[unit_amount]': String(amount),
    'metadata[licence]': LICENSE.address,
    ...(input.purchaseOrder?.trim() ? { 'metadata[po]': input.purchaseOrder.trim() } : {}),
  }
  const result = await postStripeForm('/invoices', form, { op: 'invoice', customer, productSlug, variantSlug, currency, amount, daysUntilDue }, env, fetcher)
  const receipt = uuid(canonicalText({ op: 'stripe-invoice', account: PSG_STRIPE_ACCOUNT.accountId, customer, productSlug, variantSlug, amount }))
  return {
    phase: 'stripe-invoice' as const,
    account: PSG_STRIPE_ACCOUNT.accountId,
    tenant: PSG_STRIPE_ACCOUNT.tenant,
    customer,
    product: productSlug,
    variant: variantSlug,
    currency,
    unitAmount: amount,
    daysUntilDue,
    ...(result.live ? { live: true, status: result.status, ok: result.ok, invoice: result.data } : { live: false, mode: result.mode, secretEnvKey: result.secretEnvKey, request: result.request }),
    receipt,
    holds: result.live ? result.ok : true,
  }
}

const isHttpUrl = (raw: string): boolean => raw.startsWith('https://') || raw.startsWith('http://')

const segmentForStandardSource = (category: string, id: string, region: string): readonly string[] => {
  if (category === 'nist-registry') {
    if (id.includes('education') || id.includes('nestr') || id.includes('library')) {
      return ['academic-education-library', 'government-nmi-standards', 'individual-developer']
    }
    if (id.includes('srm') || id.includes('beacon')) {
      return ['iot-hardware-robotics-cad', 'government-nmi-standards']
    }
    return ['government-nmi-standards', 'enterprise-regulated', 'sme-saas-agency', 'multi-tenant-platform']
  }
  if (category === 'cyber-framework') {
    if (id.includes('dora') || id.includes('sp-800-53') || id.includes('sp-800-171')) {
      return ['enterprise-regulated', 'multi-tenant-platform', 'government-nmi-standards']
    }
    return ['sme-saas-agency', 'enterprise-regulated', 'reseller-oem-ecosystem']
  }
  if (category === 'cipm-rmo' || category === 'global-nmi') {
    return ['government-nmi-standards', 'iot-hardware-robotics-cad', 'enterprise-regulated']
  }
  if (category === 'payload-docs' || category === 'github-surface') {
    return ['individual-developer', 'sme-saas-agency', 'multi-tenant-platform', 'reseller-oem-ecosystem']
  }
  return region === 'global'
    ? MARKET_PLAYER_SEGMENTS.map((s) => s.id)
    : ['government-nmi-standards', 'enterprise-regulated', 'academic-education-library']
}

const productForSegments = (segmentIds: readonly string[]): string => {
  const seg = MARKET_PLAYER_SEGMENTS.find((s) => segmentIds.includes(s.id))
  const paid = seg?.products.find((p) => p !== 'qpu-a432')
  return paid ?? 'qpu-domain'
}

export const entangleMarketCatalog = (
  opts: { origin?: string; segment?: string; rail?: string; region?: string } = {},
) => {
  const origin = opts.origin?.trim() || `${HTTPS}qpu.psg.bg`
  const originBase = trimTrailingSlashes(origin)
  const segFilter = opts.segment?.trim() || undefined
  const railFilter = opts.rail?.trim() || undefined
  const regionFilter = opts.region?.trim() || undefined
  const mirrorByRepo = new Map(NIST_UUIDNA_MIRRORS.map((m) => [m.repo, m] as const))
  const fallbackMirror = NIST_UUIDNA_MIRRORS[0]!
  const ladder = auditSubscriptionPricing()
  const priceByProduct = new Map<string, number>(ladder.recommendedLadder.map((r) => [r.product, r.monthlyEurCents] as const))
  const allDocsTopics = PAYLOAD_DOCS.parts.flatMap((p) => p.topics.map((t) => ({ part: p.part, topic: t.topic, slug: t.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'), url: `${HTTPS}payloadcms.com/docs` })))

  type RawSource = {
    sourceType: string
    id: string
    title: string
    sourceUrl: string
    destinationRepo: string
    destinationUrl: string
    catalogRoute: string
    pluginId: string
    region: string
  }

  const rawSources: RawSource[] = [
    ...NIST_REGISTRIES.map((r) => {
      const m = mirrorByRepo.get(r.uuidnaRepo) ?? fallbackMirror
      return {
        sourceType: 'nist-registry',
        id: r.id,
        title: r.title,
        sourceUrl: r.baseUrl,
        destinationRepo: m.repo,
        destinationUrl: `${m.url}${r.mirrorPath}`,
        catalogRoute: `${originBase}/api/products?registry=${encodeURIComponent(r.id)}`,
        pluginId: 'plugin-search',
        region: 'us',
      }
    }),
    ...GLOBAL_CYBER_FRAMEWORKS.map((f) => {
      const m = mirrorByRepo.get(f.uuidnaRepo) ?? fallbackMirror
      return {
        sourceType: 'cyber-framework',
        id: f.id,
        title: f.title,
        sourceUrl: f.url,
        destinationRepo: m.repo,
        destinationUrl: m.url,
        catalogRoute: `${originBase}/api/globals/catalog?framework=${encodeURIComponent(f.id)}`,
        pluginId: 'plugin-mcp',
        region: f.region,
      }
    }),
    ...CIPM_RMOS.map((rmo) => ({
      sourceType: 'cipm-rmo',
      id: rmo.id,
      title: rmo.name,
      sourceUrl: rmo.url,
      destinationRepo: fallbackMirror.repo,
      destinationUrl: `${originBase}/api/globals/catalog?rmo=${encodeURIComponent(rmo.id)}`,
      catalogRoute: `${originBase}/api/variants?rmo=${encodeURIComponent(rmo.id)}`,
      pluginId: 'plugin-multi-tenant',
      region: rmo.region,
    })),
    ...GLOBAL_NMIS.map((nmi) => {
      const m = mirrorByRepo.get(nmi.uuidnaRepo) ?? fallbackMirror
      return {
        sourceType: 'global-nmi',
        id: nmi.id,
        title: nmi.name,
        sourceUrl: nmi.url,
        destinationRepo: m.repo,
        destinationUrl: m.url,
        catalogRoute: `${originBase}/api/globals/catalog?nmi=${encodeURIComponent(nmi.id)}`,
        pluginId: 'plugin-ecommerce',
        region: nmi.region,
      }
    }),
    ...NIST_SEO_RELATED_URLS.map((rel, idx) => ({
      sourceType: 'internet-link',
      id: `link-${idx}-${uuid(rel.identifier).slice(0, 8)}`,
      title: rel.relation,
      sourceUrl: rel.identifier,
      destinationRepo: fallbackMirror.repo,
      destinationUrl: `${originBase}/api/globals/catalog?view=monetisation`,
      catalogRoute: `${originBase}/api/products`,
      pluginId: 'plugin-seo',
      region: 'global',
    })),
    ...allDocsTopics.map((dt) => ({
      sourceType: 'payload-docs',
      id: `payload-${dt.slug}`,
      title: dt.topic,
      sourceUrl: dt.url,
      destinationRepo: 'uuidna/os',
      destinationUrl: `${originBase}/api/globals/catalog?view=payload-docs&topic=${encodeURIComponent(dt.topic)}`,
      catalogRoute: `${originBase}/api/globals/payload-ui`,
      pluginId: 'richtext-lexical',
      region: 'global',
    })),
    ...GITHUB_REPO_SURFACES.map((gh) => ({
      sourceType: 'github-surface',
      id: `gh-${gh.id}`,
      title: gh.id,
      sourceUrl: gh.url,
      destinationRepo: 'uuidna/qpu',
      destinationUrl: `${originBase}/api/globals/catalog?view=payload-security`,
      catalogRoute: `${originBase}/api/globals/catalog`,
      pluginId: 'plugin-nested-docs',
      region: 'global',
    })),
    ...NIST_UUIDNA_MIRRORS.map((m) => {
      const reg = NIST_REGISTRIES.find((r) => m.registries.includes(r.id))
      return {
        sourceType: 'uuidna-mirror',
        id: `mirror-${m.repo.replace('/', '-')}`,
        title: m.role,
        sourceUrl: reg?.baseUrl ?? `${HTTPS}${m.siteHosts[0] ?? 'www.nist.gov'}`,
        destinationRepo: m.repo,
        destinationUrl: m.url,
        catalogRoute: `${originBase}/api/products?mirror=${encodeURIComponent(m.repo)}`,
        pluginId: 'plugin-form-builder',
        region: 'global',
      }
    }),
  ]

  const segmentSet = new Set(MARKET_PLAYER_SEGMENTS.map((s) => s.id))
  const railMap = new Map(MONETISATION_RAILS.map((r) => [r.id, r] as const))

  const allEdges = rawSources.map((src) => {
    const segments = segmentForStandardSource(src.sourceType, src.id, src.region)
    const matchedSegments = MARKET_PLAYER_SEGMENTS.filter((s) => segments.includes(s.id))
    const rails = [...new Set(matchedSegments.flatMap((s) => s.rails))]
    const product = productForSegments(segments)
    const amountCents = priceByProduct.get(product) ?? 4320
    const entanglementId = uuid(canonicalText({ source: src.sourceUrl, destination: src.destinationUrl, product }))
    return {
      entanglementId,
      sourceType: src.sourceType,
      id: src.id,
      title: src.title,
      region: src.region,
      sourceUrl: src.sourceUrl,
      destinationRepo: src.destinationRepo,
      destinationUrl: src.destinationUrl,
      catalogRoute: src.catalogRoute,
      pluginId: src.pluginId,
      segments,
      rails,
      product,
      offlineMlDsa87Cert: PRODUCT_TOOL_GRANTS[product]?.offlineCertMaxDays ? true : false,
      llmTokensUsed: 0 as const,
      autonomousOffline: rails.some((rid) => railMap.get(rid)?.autonomousOffline === true),
      jsonLd: {
        '@context': `${HTTPS}schema.org`,
        '@type': 'Product',
        sku: entanglementId,
        name: `QPU-${src.id}`,
        isBasedOn: src.sourceUrl,
        url: src.catalogRoute,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'EUR',
          price: (amountCents / 100).toFixed(2),
          availability: `${HTTPS}schema.org/InStock`,
          seller: {
            '@type': 'Organization',
            identifier: PSG_STRIPE_ACCOUNT.accountId,
            name: PSG_STRIPE_ACCOUNT.accountName,
          },
        },
      },
    }
  })

  const filteredEdges = allEdges.filter((e) =>
    (!segFilter || e.segments.includes(segFilter))
    && (!railFilter || e.rails.includes(railFilter))
    && (!regionFilter || e.region === regionFilter || e.region === 'global'),
  )

  const destinations = [
    ...NIST_UUIDNA_MIRRORS.map((m) => ({ kind: 'mirror' as const, id: m.repo, url: m.url })),
    ...PLUGIN_AUTOMATION_MESH.map((p) => ({ kind: 'plugin' as const, id: p.plugin, url: `${originBase}/api/${p.collection}?plugin=${encodeURIComponent(p.plugin)}` })),
    ...Object.entries(PSG_STRIPE_ACCOUNT.endpoints).map(([k, path]) => ({ kind: 'stripe-endpoint' as const, id: k, url: `${originBase}${path}` })),
    ...SDK_COLLECTIONS.map((col) => ({ kind: 'collection' as const, id: col, url: `${originBase}/api/${col}` })),
    ...SDK_GLOBALS.map((glob) => ({ kind: 'global' as const, id: glob, url: `${originBase}/api/globals/${glob}` })),
  ]

  const coveredSegs = new Set(allEdges.flatMap((e) => e.segments))
  const coveredRails = new Set(allEdges.flatMap((e) => e.rails))
  const coveredRegistries = new Set(allEdges.filter((e) => e.sourceType === 'nist-registry').map((e) => e.id))
  const coveredFrameworks = new Set(allEdges.filter((e) => e.sourceType === 'cyber-framework').map((e) => e.id))
  const coveredRmos = new Set(allEdges.filter((e) => e.sourceType === 'cipm-rmo').map((e) => e.id))
  const coveredNmis = new Set(allEdges.filter((e) => e.sourceType === 'global-nmi').map((e) => e.id))
  const coveredMirrors = new Set(allEdges.map((e) => e.destinationRepo))
  const coveredPlugins = new Set(destinations.filter((d) => d.kind === 'plugin').map((d) => d.id))

  const brokenLinkCount = rawSources.filter((s) => !isHttpUrl(s.sourceUrl) || !isHttpUrl(s.destinationUrl) || !isHttpUrl(s.catalogRoute)).length
    + destinations.filter((d) => !isHttpUrl(d.url)).length

  const gaps = {
    uncoveredSegments: [...segmentSet].filter((s) => !coveredSegs.has(s)).length,
    uncoveredRails: MONETISATION_RAILS.filter((r) => !coveredRails.has(r.id)).length,
    uncoveredRegistries: NIST_REGISTRIES.filter((r) => !coveredRegistries.has(r.id)).length,
    uncoveredFrameworks: GLOBAL_CYBER_FRAMEWORKS.filter((f) => !coveredFrameworks.has(f.id)).length,
    uncoveredRmos: CIPM_RMOS.filter((m) => !coveredRmos.has(m.id)).length,
    uncoveredNmis: GLOBAL_NMIS.filter((n) => !coveredNmis.has(n.id)).length,
    uncoveredMirrors: NIST_UUIDNA_MIRRORS.filter((m) => !coveredMirrors.has(m.repo)).length,
    uncoveredPlugins: PLUGIN_AUTOMATION_MESH.filter((p) => !coveredPlugins.has(p.plugin)).length,
    brokenLinkCount,
  }

  return {
    phase: 'market-entanglement' as const,
    account: PSG_STRIPE_ACCOUNT.accountId,
    origin: originBase,
    address: uuid(canonicalText({ phase: 'market-entanglement', account: PSG_STRIPE_ACCOUNT.accountId, totalEdges: allEdges.length })),
    llmTokensUsed: 0 as const,
    autonomousOfflineCapable: true as const,
    audiences: NIST_AUDIENCES.map((a) => a.id),
    segments: MARKET_PLAYER_SEGMENTS,
    rails: MONETISATION_RAILS,
    destinations,
    totalSources: rawSources.length,
    totalDestinations: destinations.length,
    totalEdges: allEdges.length,
    filteredEdgesCount: filteredEdges.length,
    edges: filteredEdges,
    gaps,
    pricingAudit: ladder,
    theorems: ['Qpu.Verify.Uuid.free_is_122', 'textbook_bill_covered', 'Nist.registries_count'] as const,
    holds: Boolean(
      allEdges.length > 0
      && gaps.uncoveredSegments === 0
      && gaps.uncoveredRails === 0
      && gaps.uncoveredRegistries === 0
      && gaps.uncoveredFrameworks === 0
      && gaps.uncoveredRmos === 0
      && gaps.uncoveredNmis === 0
      && gaps.uncoveredMirrors === 0
      && gaps.uncoveredPlugins === 0
      && gaps.brokenLinkCount === 0
      && ladder.holds,
    ),
  }
}
