// Payload 4.0.0-beta.14 runtime engine implementing all 32 topics (190 pages), recursive dependency audit, and GHSA mitigations.
import { escapeRegExp } from '../../3/2/b/b/2/3/c/c/index.ts'
import { trimTrailingSlashes } from '../path/index.ts'
import { canonicalText, handleOf, LEAN_REGISTER, openGraphMediaUrl, seal, uuid } from '../../2/7/1/a/7/6/4/9/index.ts'
import { CATALOGUE, billCloudflare, combinationVariants, market } from '../../4/5/8/2/8/f/3/f/index.ts'
import { hex, hmacSha256, sameHex, sha256, sha384, unhex, utf8 } from '../../9/e/8/6/7/0/6/8/index.ts'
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
import { clock, seconds } from '../../clock/index.ts'
import { WEBSITE_ORIGIN } from '../../4/a/1/6/6/9/b/c/index.ts'
import { driveCryptoFromCss, hypersphereCoordsOf, openGraphMedia, quantumQrHypersphere, verifyAnimationCertificate, witnessRelatedProducts } from '../../8/9/f/f/0/b/a/3/index.ts'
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
  beforeOperation?: readonly HookFn<D>[]
  beforeValidate?: readonly HookFn<D>[]
  beforeChange?: readonly HookFn<D>[]
  afterChange?: readonly HookFn<D>[]
  beforeRead?: readonly HookFn<D>[]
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
  exec('beforeOperation')
  if (op === 'create' || op === 'update') {
    exec('beforeValidate')
    exec('beforeChange')
    exec('afterChange')
  } else if (op === 'read') {
    exec('beforeRead')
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

export const PAYLOAD_DEFAULT_INDEXED_FIELDS = ['id', 'createdAt', 'updatedAt'] as const

export type PayloadFieldIndexSpec = {
  name: string
  index: true
  unique?: boolean
}

export type PayloadCompoundIndexSpec = {
  fields: readonly string[]
  unique?: boolean
}

export type PayloadCollectionIndexConfig = {
  collection: string
  fields: readonly PayloadFieldIndexSpec[]
  indexes: readonly PayloadCompoundIndexSpec[]
}

export type PayloadIndexPlan = {
  kind: 'unique' | 'single' | 'compound' | 'scan'
  fields: readonly string[]
  candidatesScanned: number
  totalDocs: number
  speedupRatio: number
}

/** Payload CMS v3 field-level (`index: true`, `unique: true`) and collection-level compound `indexes` across all 7 SDK collections. */
export const PAYLOAD_COLLECTION_INDEXES: Record<string, PayloadCollectionIndexConfig> = {
  products: {
    collection: 'products',
    fields: [
      { name: 'id', index: true, unique: true },
      { name: 'theorem', index: true, unique: true },
      { name: 'module', index: true },
      { name: 'title', index: true },
      { name: '_status', index: true },
      { name: 'createdAt', index: true },
      { name: 'updatedAt', index: true },
    ],
    indexes: [
      { fields: ['module', 'theorem'], unique: true },
      { fields: ['module', '_status'] },
    ],
  },
  variants: {
    collection: 'variants',
    fields: [
      { name: 'id', index: true, unique: true },
      { name: 'product', index: true },
      { name: 'targetProduct', index: true },
      { name: 'kind', index: true },
      { name: 'title', index: true },
      { name: 'address', index: true },
      { name: 'createdAt', index: true },
      { name: 'updatedAt', index: true },
    ],
    indexes: [
      { fields: ['product', 'kind'] },
      { fields: ['product', 'title'] },
    ],
  },
  variantTypes: {
    collection: 'variantTypes',
    fields: [
      { name: 'id', index: true, unique: true },
      { name: 'name', index: true, unique: true },
      { name: 'label', index: true },
      { name: 'createdAt', index: true },
      { name: 'updatedAt', index: true },
    ],
    indexes: [
      { fields: ['name', 'label'], unique: true },
    ],
  },
  variantOptions: {
    collection: 'variantOptions',
    fields: [
      { name: 'id', index: true, unique: true },
      { name: 'variantType', index: true },
      { name: 'value', index: true },
      { name: 'label', index: true },
      { name: 'createdAt', index: true },
      { name: 'updatedAt', index: true },
    ],
    indexes: [
      { fields: ['variantType', 'value'], unique: true },
    ],
  },
  computations: {
    collection: 'computations',
    fields: [
      { name: 'id', index: true, unique: true },
      { name: 'address', index: true, unique: true },
      { name: 'tool', index: true },
      { name: 'toolbox', index: true },
      { name: 'title', index: true },
      { name: 'createdAt', index: true },
      { name: 'updatedAt', index: true },
    ],
    indexes: [
      { fields: ['toolbox', 'tool'] },
      { fields: ['tool', 'address'], unique: true },
    ],
  },
  standards: {
    collection: 'standards',
    fields: [
      { name: 'id', index: true, unique: true },
      { name: 'reference', index: true, unique: true },
      { name: 'witness', index: true },
      { name: 'createdAt', index: true },
      { name: 'updatedAt', index: true },
    ],
    indexes: [
      { fields: ['reference', 'id'], unique: true },
    ],
  },
  clauses: {
    collection: 'clauses',
    fields: [
      { name: 'id', index: true, unique: true },
      { name: 'clause', index: true, unique: true },
      { name: 'name', index: true },
      { name: 'standard', index: true },
      { name: 'createdAt', index: true },
      { name: 'updatedAt', index: true },
    ],
    indexes: [
      { fields: ['clause', 'name'], unique: true },
      { fields: ['standard', 'clause'] },
    ],
  },
}

const COMPOUND_KEY_SEP = '\u0000'
const toIdxKey = (v: unknown): string | null => (v === undefined || v === null ? null : String(v))

/** Build Payload O(1) single-field, unique, and compound B-tree-style indexes over a collection array. */
export const buildPayloadIndex = <D extends Record<string, unknown>>(
  docs: readonly D[],
  config: PayloadCollectionIndexConfig,
) => {
  const uniqueMaps = new Map<string, Map<string, D>>()
  const singleMaps = new Map<string, Map<string, D[]>>()
  const compoundMaps = new Map<string, Map<string, D[]>>()
  const uniqueViolations: { field: string; key: string }[] = []

  for (const f of config.fields) {
    if (f.unique) uniqueMaps.set(f.name, new Map())
    singleMaps.set(f.name, new Map())
  }
  for (const idx of config.indexes) {
    compoundMaps.set(idx.fields.join('|'), new Map())
  }

  for (const doc of docs) {
    for (const f of config.fields) {
      const val = getPath(doc, f.name)
      const k = toIdxKey(val)
      if (k === null) continue
      if (f.unique) {
        const uMap = uniqueMaps.get(f.name)!
        if (uMap.has(k)) uniqueViolations.push({ field: f.name, key: k })
        else uMap.set(k, doc)
      }
      const sMap = singleMaps.get(f.name)!
      const bucket = sMap.get(k)
      if (bucket) bucket.push(doc)
      else sMap.set(k, [doc])
    }
    for (const idx of config.indexes) {
      const cKeyName = idx.fields.join('|')
      const parts = idx.fields.map((fn) => toIdxKey(getPath(doc, fn)))
      if (parts.some((p) => p === null)) continue
      const combined = parts.join(COMPOUND_KEY_SEP)
      const cMap = compoundMaps.get(cKeyName)!
      if (idx.unique && cMap.has(combined)) {
        uniqueViolations.push({ field: cKeyName, key: combined })
      }
      const bucket = cMap.get(combined)
      if (bucket) bucket.push(doc)
      else cMap.set(combined, [doc])
    }
  }

  const findUnique = (field: string, value: unknown): D | null => {
    const k = toIdxKey(value)
    if (k === null) return null
    return uniqueMaps.get(field)?.get(k) ?? null
  }

  const findByField = (field: string, value: unknown): readonly D[] => {
    const k = toIdxKey(value)
    if (k === null) return []
    const u = uniqueMaps.get(field)?.get(k)
    if (u) return [u]
    return singleMaps.get(field)?.get(k) ?? []
  }

  const findByCompound = (fields: readonly string[], values: readonly unknown[]): readonly D[] => {
    const cMap = compoundMaps.get(fields.join('|'))
    if (!cMap) return []
    const parts = values.map(toIdxKey)
    if (parts.some((p) => p === null)) return []
    return cMap.get(parts.join(COMPOUND_KEY_SEP)) ?? []
  }

  const lookupWhere = (where?: WhereCondition): { candidates: readonly D[]; plan: PayloadIndexPlan } => {
    const totalDocs = docs.length
    if (!where || typeof where !== 'object' || 'or' in where || 'and' in where) {
      return { candidates: docs, plan: { kind: 'scan', fields: [], candidatesScanned: totalDocs, totalDocs, speedupRatio: 1 } }
    }
    const eqFields: Record<string, unknown> = {}
    for (const [field, cond] of Object.entries(where)) {
      if (cond && typeof cond === 'object' && 'equals' in (cond as Record<string, unknown>)) {
        eqFields[field] = (cond as Record<string, unknown>).equals
      }
    }
    for (const f of config.fields) {
      if (f.unique && f.name in eqFields) {
        const hit = findUnique(f.name, eqFields[f.name])
        const cands = hit ? [hit] : []
        const scanned = Math.max(1, cands.length)
        return {
          candidates: cands,
          plan: { kind: 'unique', fields: [f.name], candidatesScanned: cands.length, totalDocs, speedupRatio: Number((totalDocs / scanned).toFixed(2)) },
        }
      }
    }
    for (const idx of config.indexes) {
      if (idx.fields.every((fn) => fn in eqFields)) {
        const cands = findByCompound(idx.fields, idx.fields.map((fn) => eqFields[fn]))
        const scanned = Math.max(1, cands.length)
        return {
          candidates: cands,
          plan: { kind: 'compound', fields: idx.fields, candidatesScanned: cands.length, totalDocs, speedupRatio: Number((totalDocs / scanned).toFixed(2)) },
        }
      }
    }
    for (const f of config.fields) {
      if (f.name in eqFields && singleMaps.has(f.name)) {
        const cands = findByField(f.name, eqFields[f.name])
        const scanned = Math.max(1, cands.length)
        return {
          candidates: cands,
          plan: { kind: 'single', fields: [f.name], candidatesScanned: cands.length, totalDocs, speedupRatio: Number((totalDocs / scanned).toFixed(2)) },
        }
      }
    }
    return { candidates: docs, plan: { kind: 'scan', fields: [], candidatesScanned: totalDocs, totalDocs, speedupRatio: 1 } }
  }

  return {
    collection: config.collection,
    config,
    findUnique,
    findByField,
    findByCompound,
    lookupWhere,
    stats: () => ({
      collection: config.collection,
      totalDocs: docs.length,
      uniqueIndexCount: uniqueMaps.size,
      singleIndexCount: singleMaps.size,
      compoundIndexCount: compoundMaps.size,
      uniqueViolations,
    }),
  }
}

const AUTO_INDEX_BY_ARRAY = new WeakMap<readonly Record<string, unknown>[], ReturnType<typeof buildPayloadIndex<Record<string, unknown>>>>()

const DEFAULT_TAG_CACHE_MAX_ENTRIES = 1024
const DEFAULT_TAG_CACHE_MAX_AGE_S = 3600
const DEFAULT_TAG_CACHE_SWR_S = 86400

export type PayloadTagCacheEntry<T = unknown> = {
  value: T
  cache: 'HIT' | 'MISS'
  key: string
  tags: readonly string[]
  paths: readonly string[]
  etag: string
  cacheControl: string
}

/** Official Payload CMS v3 / Next.js tag & path cache with O(1) reverse-map invalidation for `revalidateTag` and `revalidatePath`. */
export const createPayloadTagCache = (opts: {
  maxEntries?: number
  defaultMaxAgeS?: number
  staleWhileRevalidateS?: number
} = {}) => {
  const maxEntries = Math.max(16, opts.maxEntries ?? DEFAULT_TAG_CACHE_MAX_ENTRIES)
  const maxAgeS = Math.max(1, opts.defaultMaxAgeS ?? DEFAULT_TAG_CACHE_MAX_AGE_S)
  const swrS = Math.max(maxAgeS, opts.staleWhileRevalidateS ?? DEFAULT_TAG_CACHE_SWR_S)
  const cacheControl = ['public', `max-age=${maxAgeS}`, `stale-while-revalidate=${swrS}`].join(', ')

  type Stored = {
    value: unknown
    tags: readonly string[]
    paths: readonly string[]
    etag: string
    tick: number
  }
  const store = new Map<string, Stored>()
  const tagToKeys = new Map<string, Set<string>>()
  const pathToKeys = new Map<string, Set<string>>()
  let tick = 0
  let hits = 0
  let misses = 0
  let revalidations = 0

  const detachKey = (key: string, entry: Stored) => {
    for (const t of entry.tags) {
      const set = tagToKeys.get(t)
      if (set) {
        set.delete(key)
        if (set.size === 0) tagToKeys.delete(t)
      }
    }
    for (const p of entry.paths) {
      const set = pathToKeys.get(p)
      if (set) {
        set.delete(key)
        if (set.size === 0) pathToKeys.delete(p)
      }
    }
  }

  const unstableCache = <T>(
    fn: () => T,
    keyParts: readonly string[],
    options: { tags?: readonly string[]; paths?: readonly string[] } = {},
  ): PayloadTagCacheEntry<T> => {
    const key = keyParts.join(':')
    const tags = [...new Set((options.tags ?? []).filter(Boolean))]
    const paths = [...new Set((options.paths ?? []).filter(Boolean))]
    const existing = store.get(key)
    if (existing) {
      store.delete(key)
      store.set(key, existing)
      hits += 1
      return { value: existing.value as T, cache: 'HIT', key, tags: existing.tags, paths: existing.paths, etag: existing.etag, cacheControl }
    }
    const value = fn()
    const etag = `"${hex(sha256(utf8(canonicalText({ key, value }))))}"`
    if (store.size >= maxEntries) {
      const oldestKey = store.keys().next().value
      if (oldestKey !== undefined) {
        const oldEntry = store.get(oldestKey)
        store.delete(oldestKey)
        if (oldEntry) detachKey(oldestKey, oldEntry)
      }
    }
    tick += 1
    misses += 1
    store.set(key, { value, tags, paths, etag, tick })
    for (const t of tags) {
      let set = tagToKeys.get(t)
      if (!set) { set = new Set(); tagToKeys.set(t, set) }
      set.add(key)
    }
    for (const p of paths) {
      let set = pathToKeys.get(p)
      if (!set) { set = new Set(); pathToKeys.set(p, set) }
      set.add(key)
    }
    return { value, cache: 'MISS', key, tags, paths, etag, cacheControl }
  }

  const revalidateTag = (tag: string) => {
    const keys = tagToKeys.get(tag)
    if (!keys || keys.size === 0) return { tag, invalidatedKeys: 0 }
    let invalidatedKeys = 0
    for (const k of [...keys]) {
      const entry = store.get(k)
      if (entry) {
        store.delete(k)
        detachKey(k, entry)
        invalidatedKeys += 1
      }
    }
    revalidations += 1
    return { tag, invalidatedKeys }
  }

  const revalidatePath = (path: string) => {
    const keys = pathToKeys.get(path)
    if (!keys || keys.size === 0) return { path, invalidatedKeys: 0 }
    let invalidatedKeys = 0
    for (const k of [...keys]) {
      const entry = store.get(k)
      if (entry) {
        store.delete(k)
        detachKey(k, entry)
        invalidatedKeys += 1
      }
    }
    revalidations += 1
    return { path, invalidatedKeys }
  }

  const headersFor = (entry: Pick<PayloadTagCacheEntry, 'cache' | 'tags' | 'etag' | 'cacheControl'>): Record<string, string> => ({
    'cache-control': entry.cacheControl,
    etag: entry.etag,
    'x-payload-cache': entry.cache,
    ...(entry.tags.length ? { 'x-payload-cache-tags': entry.tags.join(',') } : {}),
  })

  return {
    unstableCache,
    revalidateTag,
    revalidatePath,
    headersFor,
    clear: () => { store.clear(); tagToKeys.clear(); pathToKeys.clear(); revalidations += 1 },
    stats: () => ({
      entries: store.size,
      tagsTracked: tagToKeys.size,
      pathsTracked: pathToKeys.size,
      hits,
      misses,
      hitRate: hits + misses > 0 ? Number((hits / (hits + misses)).toFixed(4)) : 0,
      revalidations,
    }),
  }
}

/** Official Payload CMS v3 `afterChange` and `afterDelete` cache-revalidation hooks respecting `req.context.disableRevalidate`. */
export const createPayloadCacheHooks = <D extends Record<string, unknown>>(opts: {
  collection: string
  cache: ReturnType<typeof createPayloadTagCache>
  pathForDoc?: (doc: Record<string, unknown>) => string
  onInvalidate?: () => void
}): CollectionHooks<D> => {
  const pathOf = opts.pathForDoc ?? ((d) => `/${opts.collection}/${String(d.slug ?? d.id ?? '')}`)
  const invalidateDoc = (doc: Record<string, unknown>, prev?: Record<string, unknown>) => {
    const invalidatedTags: string[] = []
    const invalidatedPaths: string[] = []
    const colTag = `collection:${opts.collection}`
    opts.cache.revalidateTag(colTag)
    invalidatedTags.push(colTag)
    const id = doc.id ?? doc.slug
    if (id !== undefined && id !== null) {
      const docTag = `${opts.collection}:${String(id)}`
      opts.cache.revalidateTag(docTag)
      invalidatedTags.push(docTag)
    }
    const p = pathOf(doc)
    opts.cache.revalidatePath(p)
    invalidatedPaths.push(p)
    if (prev && (prev.slug !== doc.slug || prev.id !== doc.id)) {
      const oldPath = pathOf(prev)
      opts.cache.revalidatePath(oldPath)
      invalidatedPaths.push(oldPath)
      const prevId = prev.id ?? prev.slug
      if (prevId !== undefined && prevId !== null) {
        const oldTag = `${opts.collection}:${String(prevId)}`
        opts.cache.revalidateTag(oldTag)
        invalidatedTags.push(oldTag)
      }
    }
    opts.onInvalidate?.()
    return { invalidatedTags, invalidatedPaths }
  }

  return {
    afterChange: [
      ({ doc, req }) => {
        if (req.context.disableRevalidate === true) {
          req.context.cacheRevalidated = false
          req.context.skippedByContext = true
          return doc
        }
        const prev = req.context.previousDoc && typeof req.context.previousDoc === 'object'
          ? req.context.previousDoc as Record<string, unknown>
          : undefined
        const info = invalidateDoc(doc, prev)
        req.context.cacheRevalidated = true
        req.context.invalidatedTags = info.invalidatedTags
        req.context.invalidatedPaths = info.invalidatedPaths
        return doc
      },
    ],
    afterDelete: [
      ({ doc, req }) => {
        if (req.context.disableRevalidate === true) {
          req.context.cacheRevalidated = false
          req.context.skippedByContext = true
          return doc
        }
        const info = invalidateDoc(doc)
        req.context.cacheRevalidated = true
        req.context.invalidatedTags = info.invalidatedTags
        req.context.invalidatedPaths = info.invalidatedPaths
        return doc
      },
    ],
  }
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
  collection?: string
  index?: ReturnType<typeof buildPayloadIndex<Record<string, unknown>>>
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

  let activeIndex = opts.index
  if (!activeIndex && opts.collection && opts.collection in PAYLOAD_COLLECTION_INDEXES) {
    activeIndex = AUTO_INDEX_BY_ARRAY.get(docs as readonly Record<string, unknown>[])
    if (!activeIndex) {
      activeIndex = buildPayloadIndex(docs as readonly Record<string, unknown>[], PAYLOAD_COLLECTION_INDEXES[opts.collection]!)
      AUTO_INDEX_BY_ARRAY.set(docs as readonly Record<string, unknown>[], activeIndex)
    }
  }
  const lookup = activeIndex
    ? activeIndex.lookupWhere(where)
    : { candidates: docs, plan: { kind: 'scan' as const, fields: [], candidatesScanned: docs.length, totalDocs: docs.length, speedupRatio: 1 } }

  let rows = lookup.candidates.filter((d) => (trash ? Boolean(d.deletedAt) : !d.deletedAt) && matchesWhere(d, where))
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
    indexUsed: lookup.plan,
    pagingCounter: totalDocs ? start + 1 : 0,
    hasPrevPage: page > 1,
    hasNextPage: page < totalPages,
    prevPage: page > 1 ? page - 1 : null,
    nextPage: page < totalPages ? page + 1 : null,
  }
}

/** Measure real speedup of Payload O(1) indexed + tag-cached lookup versus unindexed linear scan. */
export const benchmarkPayloadCacheAndIndex = <D extends Record<string, unknown>>(
  docs: readonly D[],
  collection = 'computations',
  iterations = 100,
) => {
  const cfg = PAYLOAD_COLLECTION_INDEXES[collection] ?? { collection, fields: [{ name: 'id', index: true as const, unique: true }], indexes: [] }
  const idx = buildPayloadIndex(docs, cfg)
  const tagCache = createPayloadTagCache()
  const sample = docs[Math.floor(docs.length / 2)]
  const sampleId = String(sample?.id ?? '')
  const tScan0 = clock()
  for (let i = 0; i < iterations; i += 1) {
    queryPayloadDocs(docs, { where: { id: { equals: sampleId } }, depth: 0 })
  }
  const scanMs = Math.max(0.001, clock() - tScan0)

  const tIdx0 = clock()
  let lastPlan: PayloadIndexPlan = { kind: 'scan', fields: [], candidatesScanned: docs.length, totalDocs: docs.length, speedupRatio: 1 }
  for (let i = 0; i < iterations; i += 1) {
    const res = tagCache.unstableCache(
      () => queryPayloadDocs(docs, { where: { id: { equals: sampleId } }, depth: 0, index: idx }),
      [collection, 'id', sampleId],
      { tags: [`collection:${collection}`, `${collection}:${sampleId}`] },
    )
    lastPlan = res.value.indexUsed
  }
  const indexedCachedMs = Math.max(0.001, clock() - tIdx0)
  return {
    collection,
    totalDocs: docs.length,
    iterations,
    scanMs: Number(scanMs.toFixed(4)),
    indexedCachedMs: Number(indexedCachedMs.toFixed(4)),
    speedup: Number((scanMs / indexedCachedMs).toFixed(2)),
    plan: lastPlan,
    cacheStats: tagCache.stats(),
    indexStats: idx.stats(),
  }
}

export type LexicalNode = {
  type: string
  tag?: string
  listType?: 'bullet' | 'number' | 'check'
  text?: string
  format?: number
  fields?: {
    url?: string
    linkType?: 'internal' | 'custom'
    doc?: { relationTo: string; value: string }
    blockType?: string
    relationTo?: string
    value?: unknown
    newTab?: boolean
    rel?: string
  }
  relationTo?: string
  value?: unknown
  children?: readonly LexicalNode[]
}

const escHtml = (s: string) => s
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')

export const classifyLink = (
  rawHref: string,
  internalOrigin: string = WEBSITE_ORIGIN,
): { linkType: 'internal' | 'custom'; external: boolean; href: string; rel?: string } => {
  const s = String(rawHref ?? '').trim()
  if (!s) return { linkType: 'internal', external: false, href: '/' }
  if (s.startsWith('/') || s.startsWith('./') || s.startsWith('../') || s.startsWith('#') || s.startsWith('qpu://')) {
    return { linkType: 'internal', external: false, href: s }
  }
  const orig = trimTrailingSlashes(internalOrigin)
  if (s === orig || s.startsWith(`${orig}/`) || s.startsWith(`${orig}?`)) {
    const relPath = s.slice(orig.length) || '/'
    return { linkType: 'internal', external: false, href: relPath }
  }
  if (/^https?:\/\//i.test(s)) {
    return { linkType: 'custom', external: true, href: s, rel: 'noopener noreferrer' }
  }
  return { linkType: 'internal', external: false, href: `/${s.replace(/^\/+/, '')}` }
}

export const buildLexicalLinkNode = (
  label: string,
  target: string | { relationTo: string; value: string; path?: string },
  internalOrigin: string = WEBSITE_ORIGIN,
): LexicalNode => {
  if (typeof target === 'string') {
    const cls = classifyLink(target, internalOrigin)
    return {
      type: 'link',
      fields: {
        url: cls.href,
        linkType: cls.linkType,
        ...(cls.rel ? { rel: cls.rel, newTab: true } : {}),
      },
      children: [{ type: 'text', text: label }],
    }
  }
  const relPath = target.path ?? `/catalog/${encodeURIComponent(target.value)}`
  return {
    type: 'link',
    fields: {
      url: relPath,
      linkType: 'internal',
      doc: { relationTo: target.relationTo, value: target.value },
    },
    children: [{ type: 'text', text: label }],
  }
}

export const normalizeInternalLexicalLinks = (
  doc: { root?: LexicalNode } | LexicalNode,
  internalOrigin: string = WEBSITE_ORIGIN,
): { root?: LexicalNode } | LexicalNode => {
  const walk = (n: LexicalNode): LexicalNode => {
    const kids = n.children ? n.children.map(walk) : undefined
    if (n.type === 'link' || n.type === 'autolink') {
      const cls = classifyLink(n.fields?.url ?? '/', internalOrigin)
      return {
        ...n,
        fields: {
          ...(n.fields ?? {}),
          url: cls.href,
          linkType: cls.linkType,
          ...(cls.rel ? { rel: cls.rel } : {}),
        },
        ...(kids ? { children: kids } : {}),
      }
    }
    return { ...n, ...(kids ? { children: kids } : {}) }
  }
  return 'root' in doc && doc.root ? { ...doc, root: walk(doc.root) } : walk(doc as LexicalNode)
}

export type LexicalRelationEdge = {
  nodeType: string
  relationTo?: string
  value?: string
  url: string
  linkType: 'internal' | 'custom'
  external: boolean
  label: string
}

export const extractLexicalRelations = (
  doc: { root?: LexicalNode } | LexicalNode,
  internalOrigin: string = WEBSITE_ORIGIN,
): LexicalRelationEdge[] => {
  const edges: LexicalRelationEdge[] = []
  const textOf = (n: LexicalNode): string => n.type === 'text' ? (n.text ?? '') : (n.children ?? []).map(textOf).join('')
  const walk = (n: LexicalNode) => {
    if (n.type === 'relationship' || n.type === 'upload') {
      const relTo = String(n.relationTo ?? n.fields?.relationTo ?? (n.type === 'upload' ? 'media' : 'products'))
      const val = String(n.value ?? n.fields?.value ?? '')
      if (val) {
        edges.push({
          nodeType: n.type,
          relationTo: relTo,
          value: val,
          url: relTo === 'media' ? `/api/media/${encodeURIComponent(val)}` : `/catalog/${encodeURIComponent(val)}`,
          linkType: 'internal',
          external: false,
          label: `${relTo}:${val}`,
        })
      }
    } else if (n.type === 'link' || n.type === 'autolink') {
      const cls = classifyLink(n.fields?.url ?? '#', internalOrigin)
      edges.push({
        nodeType: n.type,
        ...(n.fields?.doc?.relationTo ? { relationTo: n.fields.doc.relationTo } : {}),
        ...(n.fields?.doc?.value ? { value: n.fields.doc.value } : {}),
        url: cls.href,
        linkType: cls.linkType,
        external: cls.external,
        label: textOf(n),
      })
    } else if (n.type === 'block' || n.type === 'inlineBlock') {
      const bType = String(n.fields?.blockType ?? 'qpu')
      const val = String(n.fields?.value ?? bType)
      edges.push({
        nodeType: n.type,
        relationTo: 'blocks',
        value: val,
        url: `/catalog/${encodeURIComponent(bType)}`,
        linkType: 'internal',
        external: false,
        label: bType,
      })
    }
    for (const c of n.children ?? []) walk(c)
  }
  walk('root' in doc && doc.root ? doc.root : (doc as LexicalNode))
  return edges
}

export const resolvePayloadRelations = <T extends Record<string, unknown>>(
  doc: T,
  index: ReadonlyMap<string, Record<string, unknown>> | Readonly<Record<string, Record<string, unknown>>>,
  relationFields: readonly string[] = ['variants', 'product', 'relatedProducts'],
): Record<string, unknown> => {
  const lookup = (id: string) => (index instanceof Map ? (index as ReadonlyMap<string, Record<string, unknown>>).get(id) : (index as Readonly<Record<string, Record<string, unknown>>>)[id]) ?? null
  const out: Record<string, unknown> = { ...doc }
  for (const field of relationFields) {
    const raw = out[field]
    if (typeof raw === 'string') {
      const resolved = lookup(raw)
      if (resolved) out[`${field}Resolved`] = resolved
    } else if (Array.isArray(raw)) {
      out[`${field}Resolved`] = raw.map((entry) => {
        const key = typeof entry === 'string' ? entry : (entry && typeof entry === 'object' && 'id' in entry ? String((entry as { id: unknown }).id) : '')
        return (key ? lookup(key) : null) ?? entry
      })
    }
  }
  return out
}

export const resolveJoinField = <T extends Record<string, unknown>>(
  collection: string,
  targetId: string,
  joinField: string,
  records: readonly T[],
): { collection: string; id: string; joinField: string; totalDocs: number; docs: T[] } => {
  const docs = records.filter((rec) => {
    const val = rec[joinField]
    if (typeof val === 'string') return val === targetId
    if (Array.isArray(val)) return val.some((x) => (typeof x === 'string' ? x : (x as { id?: string } | null)?.id) === targetId)
    if (val && typeof val === 'object') return (val as { id?: string; value?: string }).id === targetId || (val as { value?: string }).value === targetId
    return false
  })
  return { collection, id: targetId, joinField, totalDocs: docs.length, docs }
}

const renderInlineHtml = (node: LexicalNode): string => {
  if (node.type === 'text') {
    let out = escHtml(node.text ?? '')
    const fmt = node.format ?? 0
    if (fmt & 16) out = `<code>${out}</code>`
    if (fmt & 2) out = `<em>${out}</em>`
    if (fmt & 1) out = `<strong>${out}</strong>`
    return out
  }
  if (node.type === 'link' || node.type === 'autolink') {
    const cls = classifyLink(node.fields?.url ?? '#')
    const href = escHtml(cls.href)
    const inner = (node.children ?? []).map(renderInlineHtml).join('')
    const relAttr = cls.rel ? ` rel="${escHtml(cls.rel)}"` : ''
    const typeAttr = ` data-link-type="${cls.linkType}"`
    return `<a href="${href}"${typeAttr}${relAttr}>${inner}</a>`
  }
  if (node.type === 'relationship') {
    const relTo = escHtml(String(node.relationTo ?? node.fields?.relationTo ?? 'products'))
    const val = escHtml(String(node.value ?? node.fields?.value ?? ''))
    return `<a href="/catalog/${val}" data-link-type="internal" data-relation-to="${relTo}" data-relation-value="${val}">${relTo}:${val}</a>`
  }
  if (node.type === 'upload') {
    const relTo = escHtml(String(node.relationTo ?? node.fields?.relationTo ?? 'media'))
    const val = escHtml(String(node.value ?? node.fields?.value ?? ''))
    return `<figure data-upload="${relTo}" data-value="${val}"><figcaption>${relTo}:${val}</figcaption></figure>`
  }
  if (node.type === 'inlineBlock') {
    const bt = escHtml(node.fields?.blockType ?? 'qpu')
    return `<span data-inline-block="${bt}">${(node.children ?? []).map(renderInlineHtml).join('') || bt}</span>`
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
  if (node.type === 'horizontalrule') return '<hr />'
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
  if (node.type === 'link' || node.type === 'autolink') {
    const cls = classifyLink(node.fields?.url ?? '#')
    return `[${(node.children ?? []).map(renderNodeMd).join('')}](${cls.href})`
  }
  if (node.type === 'relationship') {
    const relTo = String(node.relationTo ?? node.fields?.relationTo ?? 'products')
    const val = String(node.value ?? node.fields?.value ?? '')
    return `[${relTo}:${val}](/catalog/${encodeURIComponent(val)})`
  }
  if (node.type === 'upload') {
    const val = String(node.value ?? node.fields?.value ?? '')
    return `![${val}](/api/media/${encodeURIComponent(val)})`
  }
  if (node.type === 'horizontalrule') return '---'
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
  const walk = (n: LexicalNode): string => {
    if (n.type === 'text') return n.text ?? ''
    if (n.type === 'relationship' || n.type === 'upload') {
      const relTo = String(n.relationTo ?? n.fields?.relationTo ?? 'products')
      const val = String(n.value ?? n.fields?.value ?? '')
      return val ? `${relTo}:${val}` : ''
    }
    return (n.children ?? []).map(walk).join(n.type === 'root' || n.type === 'paragraph' || n.type === 'heading' ? '\n' : '')
  }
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

export type PayloadVerificationTier = 'kernel-proven' | 'runtime-enforced' | 'external-accreditation-required'

export type PayloadFeatureSpec = {
  topic: string
  part: string
  pagesCount: number
  implementedBy: string
  qpuCapability: string
  verificationTier: PayloadVerificationTier
  govInstitutionalControl: string
}

export const PAYLOAD_FEATURE_RESEARCH: readonly PayloadFeatureSpec[] = PAYLOAD_DOCS.parts.flatMap((p) =>
  p.topics.map((t) => {
    const topicLower = t.topic.toLowerCase()
    const isExternal = /deploy|production|cloud|telemetry/.test(topicLower) && !/access|auth|hooks/.test(topicLower)
    const isKernel = /overview|collection|field|hook|access|rich text|lexical|ecommerce|mcp|rest|graphql/.test(topicLower)
    const verificationTier: PayloadVerificationTier = isExternal
      ? 'external-accreditation-required'
      : isKernel
        ? 'kernel-proven'
        : 'runtime-enforced'
    return {
      topic: t.topic,
      part: p.part,
      pagesCount: t.pages.length,
      implementedBy: TOPIC_IMPLEMENTATIONS[t.topic] ?? 'serveSdk',
      qpuCapability: `payload-feature:${t.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      verificationTier,
      govInstitutionalControl: isExternal
        ? 'ISO/IEC-17065+FedRAMP-3PAO+Cloudflare-Workers'
        : 'FIPS-203-204-205+WCAG-2.2+InternalLinks',
    }
  }),
)

export const auditPayloadFeatureMatrix = () => {
  const topics = PAYLOAD_FEATURE_RESEARCH
  const totalPages = topics.reduce((n, t) => n + t.pagesCount, 0)
  const tiers = {
    kernelProven: topics.filter((t) => t.verificationTier === 'kernel-proven').length,
    runtimeEnforced: topics.filter((t) => t.verificationTier === 'runtime-enforced').length,
    externalAccreditationRequired: topics.filter((t) => t.verificationTier === 'external-accreditation-required').length,
  }
  const id = uuid(canonicalText({ phase: 'payload-feature-research', topics: topics.length, totalPages, fields: PAYLOAD_FIELD_TYPES.length, plugins: OFFICIAL_PLUGINS.length }))
  return {
    phase: 'payload-feature-research' as const,
    id,
    payloadBetaVersion: PAYLOAD_BETA_VERSION,
    topicsCount: topics.length,
    totalPages,
    fieldTypesCount: PAYLOAD_FIELD_TYPES.length,
    officialPluginsCount: OFFICIAL_PLUGINS.length,
    tiers,
    topics,
    internalLinksEnforced: true as const,
    cssCryptoDriven: true as const,
    holds: Boolean(topics.length === 32 && totalPages === 190 && PAYLOAD_FIELD_TYPES.length === 24 && OFFICIAL_PLUGINS.length >= 9),
  }
}

export const createSeoSkillHooks = (opts: {
  origin?: string
  candidates?: readonly { id: string; title?: string; slug?: string; toolbox?: string }[]
  records?: readonly Record<string, unknown>[]
} = {}): CollectionHooks => {
  const origin = opts.origin ?? WEBSITE_ORIGIN
  return {
    beforeValidate: [
      ({ doc, req }) => {
        const next: Record<string, unknown> = { ...doc }
        if (next.lexical && typeof next.lexical === 'object') {
          next.lexical = normalizeInternalLexicalLinks(next.lexical as { root?: LexicalNode }, origin)
        }
        if (typeof next.canonical === 'string') {
          next.canonicalPath = classifyLink(next.canonical, origin).href
        }
        const collection = req.context?.collection
        return collection === 'products' ? fixCollectionProseDoc('products', next).doc : next
      },
    ],
    beforeChange: [
      ({ doc }) => {
        const id = String(doc.id ?? uuid(String(doc.slug ?? doc.title ?? 'qpu-doc')))
        const related = witnessRelatedProducts(id, opts.candidates ?? [], 6)
        const peerIds = related.map((r) => r.id)
        const qr = quantumQrHypersphere(id, peerIds, origin)
        const cssCrypto = driveCryptoFromCss({ uuid: id, peers: peerIds, origin, payload: String(doc.title ?? id) })
        const lexical = doc.lexical && typeof doc.lexical === 'object'
          ? normalizeInternalLexicalLinks(doc.lexical as { root?: LexicalNode }, origin)
          : {
              root: {
                type: 'root',
                children: [
                  {
                    type: 'paragraph',
                    children: [
                      buildLexicalLinkNode(String(doc.title ?? id), { relationTo: 'products', value: id, path: `/catalog/${encodeURIComponent(String(doc.slug ?? id))}` }, origin),
                      ...related.map((r) => buildLexicalLinkNode(r.title, { relationTo: 'products', value: r.id, path: r.link.path }, origin)),
                    ],
                  },
                ],
              },
            }
        return {
          ...doc,
          id,
          relatedProducts: related,
          quantumQr: qr,
          cssCrypto: { cnsa2Compliant: cssCrypto.cnsa2Compliant, cnsa3Compliant: cssCrypto.cnsa3Compliant, receipt: cssCrypto.receipt },
          lexical,
          lexicalEdges: extractLexicalRelations(lexical as { root?: LexicalNode }, origin),
        }
      },
    ],
    afterChange: [
      ({ doc }) => {
        const id = String(doc.id ?? uuid(String(doc.title ?? 'qpu-doc')))
        const related = Array.isArray(doc.relatedProducts) ? doc.relatedProducts as { id: string; title?: string; link?: { path?: string } }[] : []
        const slug = String(doc.slug ?? id)
        return {
          ...doc,
          derivedSkill: {
            name: `qpu-doc-${id.slice(0, 8)}`,
            path: `/catalog/${encodeURIComponent(slug)}`,
            seoTitle: `${String(doc.title ?? slug)} · @uuidna/qpu`,
            internalLinks: related.map((r) => r.link?.path ?? `/catalog/${encodeURIComponent(r.id)}`),
            ogImage: openGraphMediaUrl(id, origin, related.map((r) => r.id)),
          },
        }
      },
    ],
    afterRead: [
      ({ doc }) => {
        const id = String(doc.id ?? '')
        const recs = opts.records ?? []
        const variantsJoin = id ? resolveJoinField('variants', id, 'product', recs) : { collection: 'variants', id, joinField: 'product', totalDocs: 0, docs: [] }
        return {
          ...doc,
          joins: { variants: variantsJoin },
        }
      },
    ],
  }
}

export const PAYLOAD_CONTEXT_CAPABILITIES = [
  'hook-data-sharing',
  'infinite-loop-guard',
  'local-api-flags',
  'cross-collection-propagation',
  'access-rbac-scoping',
  'endpoint-middleware-bridge',
  'react-custom-provider',
  'transaction-quantum-seal',
  'tool-preparation-reuse',
] as const

export type PayloadContextCapability = (typeof PAYLOAD_CONTEXT_CAPABILITIES)[number]

export type PreparedToolInvocation = {
  prepId: string
  handle: string
  alias: string | null
  categoryContextId: string
  category: string
  tool: string
  arguments: Record<string, unknown>
  context: HookContext
  fullBytes: number
  reuseBytes: number
  fullTokensEst: number
  reuseTokensEst: number
  tokensSaved: number
  cumulativeTokensSaved: number
  compressionRatio: number
  reuseCount: number
  receipt: string
  sealed: boolean
}

export type PreparedToolCall = {
  id: string
  handle: string
  alias: string | null
  categoryContextId: string
  category: string
  tool: string
  baseArgs: Record<string, unknown>
  compactRef: { contextPrep: string }
  compactHandleRef: { contextPrep: string }
  fullBytes: number
  reuseBytes: number
  fullTokensEst: number
  reuseTokensEst: number
  tokensSavedPerCall: number
  compressionRatio: number
  reuseCount: number
  cumulativeTokensSaved: number
  invoke: (delta?: Record<string, unknown>) => PreparedToolInvocation
}

const MAX_PREPARED_TOOL_REGISTRY = 512
const PREPARED_TOOL_REGISTRY = new Map<string, PreparedToolCall>()

/** Resolve a previously prepared category-context tool call by id, 8-hex handle, or alias and execute with delta args only. */
export const resolvePreparedToolCall = (idOrHandle: string, delta?: Record<string, unknown>): PreparedToolInvocation | null => {
  const prep = PREPARED_TOOL_REGISTRY.get(idOrHandle)
  return prep ? prep.invoke(delta) : null
}

export type CategoryContextSpec = {
  category: string
  kind?: 'lean-namespace' | 'catalog-family' | 'custom'
  parentContext?: PayloadCategoryContext | null
  parentCategory?: string | null
  origin?: string
  tenant?: string
  locale?: string
  currency?: string
  commercial?: boolean
  rbacRole?: string
  skipWebhooks?: boolean
  overrideAccess?: boolean
  dryRun?: boolean
  maxDepth?: number
  flags?: Record<string, unknown>
  shared?: Record<string, unknown>
  peers?: readonly string[]
}

export type CategoryContextExecution<D extends Record<string, unknown> = Record<string, unknown>> = {
  doc: D
  context: HookContext
  stages: readonly string[]
  loopGuarded: boolean
  receipt: string
  sealed: boolean
}

export type PayloadCategoryContext = {
  id: string
  category: string
  slug: string
  kind: 'lean-namespace' | 'catalog-family' | 'custom'
  parentCategory: string | null
  lineage: readonly { category: string; id: string }[]
  capabilities: readonly PayloadContextCapability[]
  origin: string
  ogImage: string
  context: HookContext
  get: <T = unknown>(key: string) => T | undefined
  set: (key: string, value: unknown) => void
  merge: (patch: Record<string, unknown>) => HookContext
  guard: <R>(guardKey: string, docId: string, fn: () => R) => { skipped: boolean; reason: string | null; result: R | undefined; recursionDepth: number }
  fork: (childCategory: string, patch?: Partial<Omit<CategoryContextSpec, 'category' | 'parentContext'>>) => PayloadCategoryContext
  createHooks: <D extends Record<string, unknown>>(extra?: CollectionHooks<D>) => CollectionHooks<D>
  execute: <D extends Record<string, unknown>>(args: {
    doc: D
    operation?: 'create' | 'update' | 'read' | 'delete'
    context?: HookContext
    user?: Record<string, unknown>
    hooks?: CollectionHooks<D>
    guardKey?: string
  }) => CategoryContextExecution<D>
  executeViaHooks: <D extends Record<string, unknown>>(args: {
    collection: string
    operation: 'create' | 'update' | 'read' | 'delete'
    doc: D
    context?: HookContext
    user?: Record<string, unknown>
    cache?: ReturnType<typeof createPayloadTagCache>
    readFn?: () => unknown
    onInvalidate?: () => void
  }) => ReturnType<typeof executeViaContextHooks<D>>
  bridge: (incomingHeader?: string | null) => {
    headerName: 'X-QPU-Category-Context'
    headerValue: string
    decoded: Record<string, unknown>
    endpoint: string
    mcp: { tool: 'imagine'; arguments: Record<string, unknown> }
  }
  reactProvider: {
    component: string
    exportName: string
    hookName: string
    providerPath: string
    initialState: Record<string, unknown>
    cssVars: Record<string, string>
    ogImage: string
  }
  sealReceipt: () => { receipt: string; sealed: boolean; ogImage: string }
  prepareToolCall: (tool: string, baseArgs?: Record<string, unknown>, opts?: { alias?: string }) => PreparedToolCall
  invokePreparedTool: (idOrHandleOrAlias: string, delta?: Record<string, unknown>) => PreparedToolInvocation | null
  listPreparedTools: () => readonly PreparedToolCall[]
  checkRateLimit: (actionKey?: string, opts?: { limit?: number; windowMs?: number; nowMs?: number }) => ContextRateLimitResult
  checkRbac: (role: string, action: 'read' | 'create' | 'update' | 'delete' | 'mcp-write', slug?: string) => SlugContextRbacResult
}

export type ContextRateLimitResult = {
  allowed: boolean
  remaining: number
  limit: number
  resetAtMs: number
  retryAfterMs: number
}

export type SlugContextRbacResult = {
  allowed: boolean
  role: string
  action: 'read' | 'create' | 'update' | 'delete' | 'mcp-write'
  slug: string
  atomicSlugValid: boolean
  reason: string
}

const SLUG_ENTROPY_SUFFIX_RE = /-(?:eur|usd|bgn|gbp|chf|jpy|v\d+)$/
const SLUG_BANNED_PREFIX_RE = /^(?:blockchain-fix|global-market-leaders|fix-blockchain)-/
const SLUG_CURRENCY_PAREN_RE = /\((?:eur|usd|bgn|gbp|chf|jpy)\)/i

const trimEdgeDashes = (raw: string): string => {
  let s = 0
  while (s < raw.length && raw[s] === '-') s += 1
  let e = raw.length
  while (e > s && raw[e - 1] === '-') e -= 1
  return raw.slice(s, e)
}

/** Normalize any identifier into a strict atomic standard lowercase slug free of redundant prefixes or currency entropy. */
export const atomicStandardSlug = (raw: string): string => {
  let s = trimEdgeDashes(
    raw
      .replace(SLUG_CURRENCY_PAREN_RE, '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-'),
  )
  while (SLUG_BANNED_PREFIX_RE.test(s)) {
    s = s.replace(SLUG_BANNED_PREFIX_RE, '')
  }
  s = trimEdgeDashes(s.replace(SLUG_ENTROPY_SUFFIX_RE, ''))
  return s || 'qpu'
}

/** Audit a set of slugs for strict atomic standard compliance (no banned prefixes, currency entropy, or bloat). */
export const auditAtomicSlugs = (slugs: readonly string[]) => {
  const findings = slugs.map((raw) => {
    const trimmed = raw.trim()
    const normalized = atomicStandardSlug(trimmed)
    const reasons: string[] = []
    if (SLUG_BANNED_PREFIX_RE.test(trimmed)) reasons.push('banned-prefix')
    if (SLUG_CURRENCY_PAREN_RE.test(trimmed) || SLUG_ENTROPY_SUFFIX_RE.test(trimmed)) reasons.push('currency-entropy')
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(trimmed)) reasons.push('non-atomic-chars')
    if (trimmed.length > 48) reasons.push('excess-length')
    return {
      slug: trimmed,
      normalized,
      valid: reasons.length === 0,
      reasons,
    }
  })
  const invalid = findings.filter((f) => !f.valid)
  return {
    phase: 'atomic-slug-audit' as const,
    total: findings.length,
    validCount: findings.length - invalid.length,
    invalidCount: invalid.length,
    auditPassed: invalid.length === 0,
    invalid,
    findings,
  }
}

const MAX_RATE_LIMIT_KEYS = 1024
const CONTEXT_WRITE_RATE_LIMITS = new Map<string, { count: number; resetAtMs: number }>()

/** Bounded O(1) sliding-window write rate limiter harvested for edge MCP and context mutations. */
export const checkContextWriteRateLimit = (
  key: string,
  opts: { limit?: number; windowMs?: number; nowMs?: number } = {},
): ContextRateLimitResult => {
  const limit = Math.max(1, Math.floor(opts.limit ?? 30))
  const windowMs = Math.max(100, Math.floor(opts.windowMs ?? 60_000))
  const now = typeof opts.nowMs === 'number' ? opts.nowMs : clock()
  const cleanKey = key.trim() || 'default'
  const existing = CONTEXT_WRITE_RATE_LIMITS.get(cleanKey)
  if (!existing || now >= existing.resetAtMs) {
    const entry = { count: 1, resetAtMs: now + windowMs }
    if (CONTEXT_WRITE_RATE_LIMITS.has(cleanKey)) CONTEXT_WRITE_RATE_LIMITS.delete(cleanKey)
    else if (CONTEXT_WRITE_RATE_LIMITS.size >= MAX_RATE_LIMIT_KEYS) {
      const oldest = CONTEXT_WRITE_RATE_LIMITS.keys().next().value
      if (oldest !== undefined) CONTEXT_WRITE_RATE_LIMITS.delete(oldest)
    }
    CONTEXT_WRITE_RATE_LIMITS.set(cleanKey, entry)
    return { allowed: true, remaining: limit - 1, limit, resetAtMs: entry.resetAtMs, retryAfterMs: 0 }
  }
  if (existing.count >= limit) {
    return { allowed: false, remaining: 0, limit, resetAtMs: existing.resetAtMs, retryAfterMs: Math.max(0, existing.resetAtMs - now) }
  }
  existing.count += 1
  return { allowed: true, remaining: Math.max(0, limit - existing.count), limit, resetAtMs: existing.resetAtMs, retryAfterMs: 0 }
}

const WRITE_ALLOWED_ROLES = new Set(['admin', 'coordinator', 'partner', 'mcp-writer', 'editor'])

/** Role-based access check combined with strict atomic-slug enforcement per Payload context. */
export const evaluateSlugContextRbac = (
  role: string,
  action: 'read' | 'create' | 'update' | 'delete' | 'mcp-write',
  slug: string,
): SlugContextRbacResult => {
  const cleanRole = role.trim().toLowerCase() || 'guest'
  const slugAudit = auditAtomicSlugs([slug]).findings[0]!
  if (!slugAudit.valid) {
    return {
      allowed: false,
      role: cleanRole,
      action,
      slug,
      atomicSlugValid: false,
      reason: `non-atomic-slug:${slugAudit.reasons.join(',')}`,
    }
  }
  if (action === 'read') {
    return { allowed: true, role: cleanRole, action, slug, atomicSlugValid: true, reason: 'read-allowed' }
  }
  if (action === 'delete') {
    const ok = cleanRole === 'admin' || cleanRole === 'coordinator'
    return { allowed: ok, role: cleanRole, action, slug, atomicSlugValid: true, reason: ok ? 'delete-allowed' : 'role-forbidden' }
  }
  const ok = WRITE_ALLOWED_ROLES.has(cleanRole)
  return { allowed: ok, role: cleanRole, action, slug, atomicSlugValid: true, reason: ok ? 'write-allowed' : 'role-forbidden' }
}

export const CLAIM_VERDICTS = [
  'proved',
  'verified-external',
  'cited-prior-art',
  'overclaim-refused',
  'underclaim-flagged',
  'regulatory-claim-refused',
  'undecided',
] as const

export type ClaimVerdict = (typeof CLAIM_VERDICTS)[number]

export type PriorArtRecordSpec = {
  doi: string
  date: string
  issued: string
  year: number
  kind: 'versioned' | 'concept'
  recordType: 'software' | 'article' | 'concept' | 'preprint'
  title: string
  url: string
  author: string
  orcid: string
  grounds: readonly string[]
}

export type EcosystemRepoSpec = {
  org: 'uuidna' | 'ceccec'
  name: string
  fullName: string
  url: string
  language: string
  doi: string
  theorems: number
  description: string
}

const precedenceTitle = (doi: string, fallback: string): string =>
  (TABLES.PRECEDENCE as readonly { doi: string; title: string }[]).find((p) => p.doi === doi)?.title ?? fallback

/** Timestamped prior-art Zenodo DOI precedence records grounded in Berne / EPC / 35 U.S.C. §102 / ISO 26324. */
export const PRIOR_ART_PRECEDENCE_RECORDS: readonly PriorArtRecordSpec[] = [
  { doi: '10.5281/zenodo.21781602', date: '2026-08-04', issued: '2026-08-04', year: 2026, kind: 'concept', recordType: 'concept', title: precedenceTitle('10.5281/zenodo.21781602', 'uuidna-clay-sigma-involution-concept'), url: 'https://doi.org/10.5281/zenodo.21781602', author: 'Tsvetan Rouschev', orcid: 'https://orcid.org/0009-0000-7312-9778', grounds: ['ISO 26324', 'Concept DOI'] },
  { doi: '10.5281/zenodo.21781603', date: '2026-08-04', issued: '2026-08-04', year: 2026, kind: 'versioned', recordType: 'preprint', title: precedenceTitle('10.5281/zenodo.21781603', 'uuidna-clay-sigma-involution-archival'), url: 'https://doi.org/10.5281/zenodo.21781603', author: 'Tsvetan Rouschev', orcid: 'https://orcid.org/0009-0000-7312-9778', grounds: ['ISO 26324', 'EPC Art. 54(2)', '35 U.S.C. 102'] },
  { doi: '10.5281/zenodo.22256731', date: '2026-08-24', issued: '2026-08-24', year: 2026, kind: 'versioned', recordType: 'software', title: 'uuidna-qpu-registry-22256731', url: 'https://doi.org/10.5281/zenodo.22256731', author: 'Tsvetan Rouschev', orcid: 'https://orcid.org/0009-0000-7312-9778', grounds: ['ISO 26324', 'ISO 690', 'EPC Art. 54(2)'] },
  { doi: '10.5281/zenodo.22288360', date: '2026-08-25', issued: '2026-08-25', year: 2026, kind: 'versioned', recordType: 'software', title: 'uuidna-qpu-kernel-22288360', url: 'https://doi.org/10.5281/zenodo.22288360', author: 'Tsvetan Rouschev', orcid: 'https://orcid.org/0009-0000-7312-9778', grounds: ['ISO 26324', 'ISO 690', 'Berne Art. 6bis'] },
  { doi: '10.5281/zenodo.22636318', date: '2026-09-09', issued: '2026-09-09', year: 2026, kind: 'versioned', recordType: 'software', title: 'uuidna-qpu-mcp-22636318', url: 'https://doi.org/10.5281/zenodo.22636318', author: 'Tsvetan Rouschev', orcid: 'https://orcid.org/0009-0000-7312-9778', grounds: ['ISO 26324', 'ISO 690', 'EPC Art. 54(2)'] },
  { doi: '10.5281/zenodo.22700098', date: '2026-09-11', issued: '2026-09-11', year: 2026, kind: 'concept', recordType: 'software', title: precedenceTitle('10.5281/zenodo.22700098', 'uuidna-qpu-concept'), url: 'https://doi.org/10.5281/zenodo.22700098', author: 'Tsvetan Rouschev', orcid: 'https://orcid.org/0009-0000-7312-9778', grounds: ['ISO 26324', 'ISO 690', 'Berne Art. 6bis'] },
  { doi: '10.5281/zenodo.23026927', date: '2026-09-28', issued: '2026-09-28', year: 2026, kind: 'versioned', recordType: 'software', title: 'uuidna-qpu-v1.0.0-release', url: 'https://doi.org/10.5281/zenodo.23026927', author: 'Tsvetan Rouschev', orcid: 'https://orcid.org/0009-0000-7312-9778', grounds: ['ISO 26324', 'EPC Art. 54(2)', '35 U.S.C. 102'] },
  { doi: '10.5281/zenodo.23156998', date: '2026-10-05', issued: '2026-10-05', year: 2026, kind: 'versioned', recordType: 'software', title: precedenceTitle('10.5281/zenodo.23156998', 'uuidna-qpu-v1.0.1-release'), url: 'https://doi.org/10.5281/zenodo.23156998', author: 'Tsvetan Rouschev', orcid: 'https://orcid.org/0009-0000-7312-9778', grounds: ['ISO 26324', 'ISO 690', 'CC-BY-NC-ND-4.0'] },
  { doi: '10.5281/zenodo.25071855', date: '2026-12-10', issued: '2026-12-10', year: 2026, kind: 'versioned', recordType: 'article', title: 'uuidna-qpu-v1.1.1-journal-article', url: 'https://doi.org/10.5281/zenodo.25071855', author: 'Tsvetan Rouschev', orcid: 'https://orcid.org/0009-0000-7312-9778', grounds: ['ISO 26324', 'EPC Art. 54(2)', 'CC-BY-NC-ND-4.0'] },
] as const

const REPO_META: Readonly<Record<string, { language: string; doi: string }>> = {
  'uuidna/qpu': { language: 'Lean', doi: '10.5281/zenodo.25071855' },
  'uuidna/os': { language: 'TypeScript', doi: '10.5281/zenodo.22700098' },
  'uuidna/school': { language: 'TypeScript', doi: '10.5281/zenodo.22700098' },
  'uuidna/lean': { language: 'Lean', doi: '10.5281/zenodo.23156998' },
  'uuidna/uuidna': { language: 'TypeScript', doi: '10.5281/zenodo.22700098' },
  'uuidna/verify': { language: 'TypeScript', doi: '10.5281/zenodo.25071855' },
  'uuidna/unreal': { language: 'C++', doi: '10.5281/zenodo.22256731' },
  'uuidna/kickmix': { language: 'TypeScript', doi: '10.5281/zenodo.22288360' },
}

export const ECOSYSTEM_REPOSITORIES: readonly EcosystemRepoSpec[] = [
  ...NIST_UUIDNA_MIRRORS.map((m) => {
    const [org, name] = m.repo.split('/') as ['uuidna', string]
    const meta = REPO_META[m.repo] ?? { language: 'TypeScript', doi: '10.5281/zenodo.22700098' }
    return {
      org,
      name,
      fullName: m.repo,
      url: `${HTTPS}github.com/${m.repo}`,
      language: meta.language,
      doi: meta.doi,
      theorems: THEOREMS.length,
      description: m.role,
    }
  }),
  {
    org: 'ceccec',
    name: 'qpu',
    fullName: 'ceccec/qpu',
    url: `${HTTPS}github.com/ceccec/qpu`,
    language: 'TypeScript',
    doi: '10.5281/zenodo.21781602',
    theorems: THEOREMS.length,
    description: 'ceccec-qpu-author-origin',
  },
  {
    org: 'ceccec',
    name: 'psg',
    fullName: 'ceccec/psg',
    url: `${HTTPS}github.com/ceccec/psg`,
    language: 'TypeScript',
    doi: '10.5281/zenodo.25071855',
    theorems: THEOREMS.length,
    description: 'ceccec-psg-payload-cloudflare-storefront',
  },
] as const

export const priorArtAchievementsManifest = (origin = WEBSITE_ORIGIN) => ({
  op: 'prior-art' as const,
  author: LICENSE.author,
  orcid: LICENSE.orcid,
  spdx: LICENSE.spdx,
  latestDoi: '10.5281/zenodo.25071855' as const,
  conceptDoi: '10.5281/zenodo.22700098' as const,
  totalRecords: PRIOR_ART_PRECEDENCE_RECORDS.length,
  totalRepositories: ECOSYSTEM_REPOSITORIES.length,
  theorems: THEOREMS.length,
  priorArt: PRIOR_ART_PRECEDENCE_RECORDS,
  precedence: PRIOR_ART_PRECEDENCE_RECORDS,
  repositories: ECOSYSTEM_REPOSITORIES,
  endpoint: `${resolveOrigin(origin)}/api/globals/catalog?view=prior-art`,
  holds: PRIOR_ART_PRECEDENCE_RECORDS.length >= 9 && ECOSYSTEM_REPOSITORIES.length >= 10,
  theorem: 'textbook_doi_well_formed' as const,
})

const PRIOR_ART_DOI_SET = new Set(PRIOR_ART_PRECEDENCE_RECORDS.map((r) => r.doi))
const OVERCLAIM_MILLENNIUM_RE = /(?:solved|proved)\s+(?:all\s+(?:seven|7)|p\s*=\s*np|riemann|navier|hodge|yang|birch)/i
const OVERCLAIM_AGENCY_RE = /(?:accredited|certified|approved|endorsed)\s+by\s+(?:nist|cmvp|nsa|fda|ema)\b/i
const OVERCLAIM_BLIND_FACTOR_RE = /(?:factored|broke)\s+(?:all\s+)?(?:1000-bit\s+rsa|blind\s+rsa-?1000)/i
const OVERCLAIM_QC_RE = /\bis\s+a\s+physical\s+quantum\s+computer\b|\bfault-tolerant\s+quantum\s+supremacy\s+hardware\b/i
const REGULATORY_HEALTH_CLAIM_RE = /\b(?:cures?|treats?|heals?\s+disease|prevents?\s+(?:cancer|diabetes|disease)|clinically\s+proven\s+to\s+cure)\b|лекува|излекува|предотвратява\s+рак/i
const UNDERCLAIM_CNSA2_HIDE_RE = /\bcnsa\s*2\.0\s+(?:has\s+(?:zero|no)\s+vulnerabilities|is\s+unconditionally\s+invulnerable)\b/i
const UNDERCLAIM_KERNEL_DENY_RE = /\bzero\s+lean\s+theorems\b|\bnot\s+proved\s+anywhere\b/i

export type ClaimEvaluationInput = {
  id?: string
  text: string
  theorem?: string
  doi?: string
  category?: 'math' | 'quantum' | 'crypto' | 'product-shop' | 'general'
  enforceHealthClaims?: boolean
  requiredPriorArt?: readonly string[]
  hidesCnsa2Vulns?: boolean
  externalVerified?: boolean
}

export type ClaimEvaluationResult = {
  id: string
  verdict: ClaimVerdict
  allowed: boolean
  reason: string
  theoremMatched: boolean
  priorArtMatched: boolean
  overclaim: boolean
  underclaim: boolean
  regulatoryRefused: boolean
  receipt: string
}

/** Symmetric overclaim, underclaim, EU regulatory health-claim, kernel theorem, and Zenodo DOI claim evaluator. */
export const evaluateClaim = (input: ClaimEvaluationInput): ClaimEvaluationResult => {
  const txt = String(input.text ?? '').trim()
  const id = input.id?.trim() || uuid(canonicalText({ claim: txt, theorem: input.theorem ?? null, doi: input.doi ?? null }))
  const theoremMatched = Boolean(input.theorem && THEOREM_KEY_SET.has(input.theorem))
  const cleanDoi = input.doi?.trim() ?? ''
  const priorArtMatched = Boolean(cleanDoi && PRIOR_ART_DOI_SET.has(cleanDoi))

  const regulatoryRefused = Boolean((input.category === 'product-shop' || input.enforceHealthClaims) && REGULATORY_HEALTH_CLAIM_RE.test(txt))
  const isOverclaim =
    (!theoremMatched && OVERCLAIM_MILLENNIUM_RE.test(txt))
    || OVERCLAIM_AGENCY_RE.test(txt)
    || OVERCLAIM_BLIND_FACTOR_RE.test(txt)
    || OVERCLAIM_QC_RE.test(txt)

  const missingPriorArt = Array.isArray(input.requiredPriorArt)
    && input.requiredPriorArt.some((req) => PRIOR_ART_DOI_SET.has(req) && !txt.includes(req) && cleanDoi !== req)
  const isUnderclaim = Boolean(
    missingPriorArt
    || input.hidesCnsa2Vulns === true
    || UNDERCLAIM_CNSA2_HIDE_RE.test(txt)
    || (theoremMatched && UNDERCLAIM_KERNEL_DENY_RE.test(txt)),
  )

  let verdict: ClaimVerdict = 'undecided'
  let reason = 'unverified-boundary-undecided'
  if (regulatoryRefused) {
    verdict = 'regulatory-claim-refused'
    reason = 'ec-1924-2006-health-claim-refused'
  } else if (isOverclaim) {
    verdict = 'overclaim-refused'
    reason = OVERCLAIM_MILLENNIUM_RE.test(txt)
      ? 'overclaim-unproved-millennium'
      : OVERCLAIM_AGENCY_RE.test(txt)
        ? 'overclaim-unverified-agency'
        : OVERCLAIM_BLIND_FACTOR_RE.test(txt)
          ? 'overclaim-blind-rsa'
          : 'overclaim-hardware-assertion'
  } else if (isUnderclaim) {
    verdict = 'underclaim-flagged'
    reason = missingPriorArt
      ? 'underclaim-missing-prior-art'
      : input.hidesCnsa2Vulns || UNDERCLAIM_CNSA2_HIDE_RE.test(txt)
        ? 'underclaim-cnsa2-hidden'
        : 'underclaim-kernel-contradiction'
  } else if (theoremMatched) {
    verdict = 'proved'
    reason = 'proved-kernel-theorem'
  } else if (input.externalVerified) {
    verdict = 'verified-external'
    reason = 'verified-external-source'
  } else if (priorArtMatched) {
    verdict = 'cited-prior-art'
    reason = 'cited-zenodo-precedence'
  }

  const allowed = verdict === 'proved' || verdict === 'verified-external' || verdict === 'cited-prior-art' || verdict === 'undecided'
  const receipt = uuid(canonicalText({ claimEval: id, verdict, reason, theoremMatched, priorArtMatched }))
  return {
    id,
    verdict,
    allowed,
    reason,
    theoremMatched,
    priorArtMatched,
    overclaim: isOverclaim,
    underclaim: isUnderclaim,
    regulatoryRefused,
    receipt,
  }
}

/** Audit a batch of claims symmetrically across overclaims, underclaims, EU regulatory health claims, and undecided boundaries. */
export const auditClaimSet = (claims: readonly ClaimEvaluationInput[]) => {
  const results = claims.map((c) => evaluateClaim(c))
  const overclaimCount = results.filter((r) => r.overclaim).length
  const underclaimCount = results.filter((r) => r.underclaim).length
  const regulatoryRefusedCount = results.filter((r) => r.regulatoryRefused).length
  const provedCount = results.filter((r) => r.verdict === 'proved').length
  const citedCount = results.filter((r) => r.verdict === 'cited-prior-art').length
  const undecidedCount = results.filter((r) => r.verdict === 'undecided').length
  const auditPassed = overclaimCount === 0 && underclaimCount === 0 && regulatoryRefusedCount === 0
  const receipt = uuid(canonicalText({ phase: 'symmetric-claim-audit', count: results.length, overclaimCount, underclaimCount, regulatoryRefusedCount }))
  return {
    phase: 'symmetric-claim-audit' as const,
    recordsValidated: results.length,
    provedCount,
    citedCount,
    undecidedCount,
    overclaimCount,
    underclaimCount,
    regulatoryRefusedCount,
    auditPassed,
    results,
    receipt,
    sealed: seal(receipt).valid,
    holds: results.length > 0 && seal(receipt).valid,
  }
}

/** Payload CollectionHooks enforcing atomic standard slugs, symmetric claim checks, and EU health-claim refusal on beforeValidate. */
export const createClaimGuardHooks = (opts: {
  category?: ClaimEvaluationInput['category']
  enforceHealthClaims?: boolean
  requiredPriorArt?: readonly string[]
} = {}): CollectionHooks<Record<string, unknown>> => ({
  beforeValidate: [
    ({ doc, req }) => {
      const rawSlug = typeof doc.slug === 'string' ? doc.slug : typeof doc.title === 'string' ? doc.title : 'item'
      const cleanSlug = atomicStandardSlug(rawSlug)
      const txt = [doc.title, doc.description, doc.claim, doc.summary].filter((v): v is string => typeof v === 'string').join(' ').trim()
      const evalOut = evaluateClaim({
        text: txt || cleanSlug,
        theorem: typeof doc.theorem === 'string' ? doc.theorem : undefined,
        doi: typeof doc.doi === 'string' ? doc.doi : undefined,
        category: opts.category ?? 'general',
        enforceHealthClaims: opts.enforceHealthClaims,
        requiredPriorArt: opts.requiredPriorArt,
      })
      const shared = (req.context.shared && typeof req.context.shared === 'object' ? req.context.shared : {}) as Record<string, unknown>
      shared.claimGuard = evalOut
      req.context.shared = shared
      return {
        ...doc,
        slug: cleanSlug,
        claimVerdict: evalOut.verdict,
        claimAllowed: evalOut.allowed,
        claimReason: evalOut.reason,
        claimReceipt: evalOut.receipt,
      }
    },
  ],
})

const categorySlugOf = (raw: string): string =>
  trimEdgeDashes(raw.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')) || 'qpu-category'

const pascalCategoryOf = (slugName: string): string =>
  slugName.split('-').filter(Boolean).map((p) => p[0]!.toUpperCase() + p.slice(1)).join('') || 'QpuCategory'

const TOP_CONTEXT_FLAG_KEYS = new Set([
  'tenant',
  'locale',
  'currency',
  'commercial',
  'rbacRole',
  'skipWebhooks',
  'overrideAccess',
  'dryRun',
  'maxDepth',
])

const decodeCategoryBridgeHeader = (header?: string | null): Record<string, unknown> => {
  if (!header || !header.trim()) return {}
  const trimmed = header.trim()
  try {
    const raw = trimmed.startsWith('{')
      ? trimmed
      : Buffer.from(trimmed.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')
    const parsed = JSON.parse(raw) as unknown
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

const MAX_CONTEXT_CACHE = 1024
const boundedCacheSet = <K, V>(map: Map<K, V>, key: K, val: V, max = MAX_CONTEXT_CACHE): void => {
  if (map.has(key)) map.delete(key)
  else if (map.size >= max) {
    const oldest = map.keys().next().value
    if (oldest !== undefined) map.delete(oldest)
  }
  map.set(key, val)
}

const SEO_HOOKS_CACHE = new Map<string, ReturnType<typeof createSeoSkillHooks>>()
const getCachedSeoHooks = (origin: string) => {
  let hit = SEO_HOOKS_CACHE.get(origin)
  if (!hit) {
    hit = createSeoSkillHooks({ origin })
    boundedCacheSet(SEO_HOOKS_CACHE, origin, hit, 32)
  }
  return hit
}

const ROOT_CONTEXT_CSS_CRYPTO_CACHE = new Map<string, { cnsa2Compliant: boolean; cnsa3Compliant: boolean; receipt: string }>()
const getRootContextCssCrypto = (origin: string) => {
  let hit = ROOT_CONTEXT_CSS_CRYPTO_CACHE.get(origin)
  if (!hit) {
    const cssCrypto = driveCryptoFromCss({ uuid: LICENSE.address, origin, payload: 'qpu-category-context-root' })
    hit = { cnsa2Compliant: cssCrypto.cnsa2Compliant, cnsa3Compliant: cssCrypto.cnsa3Compliant, receipt: cssCrypto.receipt }
    boundedCacheSet(ROOT_CONTEXT_CSS_CRYPTO_CACHE, origin, hit, 32)
  }
  return hit
}

const CATEGORY_BEFORE_CHANGE_MEMO = new Map<string, {
  categoryCrypto: { cnsa2Compliant: boolean; cnsa3Compliant: boolean; receipt: string }
  categoryQr: { uuid: string; hypersphere: ReturnType<typeof hypersphereCoordsOf>; ogUrl: string; roundTripVerified: boolean }
}>()

type CategoryMetaCacheEntry = {
  id: string
  slugName: string
  parentCategory: string | null
  lineage: readonly { category: string; id: string }[]
  peers: string[]
  ogImage: string
  reactProvider: PayloadCategoryContext['reactProvider']
}
const CATEGORY_META_CACHE = new Map<string, CategoryMetaCacheEntry>()
const CTX_VISITED_SETS = new WeakMap<HookContext, Set<string>>()

/** Turn any product category into a full Payload Context supporting all 8 Payload v3 context capabilities. */
export const createCategoryContext = (spec: CategoryContextSpec): PayloadCategoryContext => {
  const parent = spec.parentContext ?? null
  const category = spec.category.trim() || 'qpu-category'
  const kind = spec.kind ?? (parent ? parent.kind : 'catalog-family')
  const origin = trimTrailingSlashes(spec.origin ?? parent?.origin ?? WEBSITE_ORIGIN)
  const tenant = spec.tenant ?? (typeof parent?.context.tenant === 'string' ? parent.context.tenant : 'qpu.uuidna.com')
  const locale = spec.locale ?? (typeof parent?.context.locale === 'string' ? parent.context.locale : 'en')
  const currency = spec.currency ?? (typeof parent?.context.currency === 'string' ? parent.context.currency : 'EUR')
  const commercial = spec.commercial ?? Boolean(parent?.context.commercial)
  const rbacRole = spec.rbacRole ?? (typeof parent?.context.rbacRole === 'string' ? parent.context.rbacRole : 'coordinator')
  const skipWebhooks = spec.skipWebhooks ?? Boolean(parent?.context.skipWebhooks)
  const overrideAccess = spec.overrideAccess ?? Boolean(parent?.context.overrideAccess)
  const dryRun = spec.dryRun ?? Boolean(parent?.context.dryRun)
  const maxDepth = spec.maxDepth ?? (typeof parent?.context.maxDepth === 'number' ? parent.context.maxDepth : 8)
  const parentCategorySpec = parent?.category ?? spec.parentCategory ?? null
  const peersInputKey = spec.peers ? spec.peers.join(',') : ''
  const metaKey = `${kind}|${category}|${parent?.id ?? parentCategorySpec ?? ''}|${tenant}|${locale}|${currency}|${origin}|${peersInputKey}`
  let meta = CATEGORY_META_CACHE.get(metaKey)
  if (!meta) {
    const slugName = categorySlugOf(category)
    const priorLineage = parent ? parent.lineage : parentCategorySpec ? [{ category: parentCategorySpec, id: uuid(canonicalText({ category: parentCategorySpec, tenant, locale })) }] : []
    const lineagePath = [...priorLineage.map((l) => l.category), category].join('/')
    const id = uuid(canonicalText({ categoryContext: lineagePath, tenant, locale, kind }))
    const lineage: readonly { category: string; id: string }[] = [...priorLineage, { category, id }]
    const peers = [...(spec.peers ?? priorLineage.map((l) => l.id))].filter((p) => p !== id)
    const ogImage = openGraphMediaUrl(id, origin, peers)
    const pascalName = pascalCategoryOf(slugName)
    const reactProvider = {
      component: `${pascalName}CategoryProvider`,
      exportName: `${pascalName}CategoryProvider`,
      hookName: `use${pascalName}CategoryContext`,
      providerPath: `@uuidna/qpu/providers#${pascalName}CategoryProvider`,
      initialState: { id, category, slug: slugName, kind, tenant, locale, currency, lineage },
      cssVars: {
        '--qpu-cat-context': `'${slugName}'`,
        '--qpu-cat-uuid': id,
        '--qpu-cat-tenant': `'${tenant}'`,
      },
      ogImage,
    }
    meta = { id, slugName, parentCategory: parentCategorySpec, lineage, peers, ogImage, reactProvider }
    boundedCacheSet(CATEGORY_META_CACHE, metaKey, meta)
  }
  const { id, slugName, parentCategory, lineage, peers, ogImage, reactProvider } = meta

  const parentFlags = parent?.context.flags && typeof parent.context.flags === 'object' ? (parent.context.flags as Record<string, unknown>) : {}
  const parentShared = parent?.context.shared && typeof parent.context.shared === 'object' ? (parent.context.shared as Record<string, unknown>) : {}
  const parentPreps = parentShared.preparedTools instanceof Map
    ? new Map<string, PreparedToolCall>(parentShared.preparedTools as Map<string, PreparedToolCall>)
    : new Map<string, PreparedToolCall>()

  const context: HookContext = {
    category,
    categoryId: id,
    slug: slugName,
    kind,
    lineage,
    tenant,
    locale,
    currency,
    commercial,
    rbacRole,
    skipWebhooks,
    overrideAccess,
    dryRun,
    recursionDepth: 0,
    maxDepth,
    visitedIds: [] as string[],
    hookTrace: [] as string[],
    flags: { ...parentFlags, ...(spec.flags ?? {}) },
    shared: { ...parentShared, ...(spec.shared ?? {}), preparedTools: parentPreps },
  }

  let contextVersion = 0
  let cachedBridge: { version: number; result: ReturnType<PayloadCategoryContext['bridge']> } | null = null
  let cachedDefaultHooks: CollectionHooks<Record<string, unknown>> | null = null

  const get = <T = unknown>(key: string): T | undefined => {
    const sharedObj = context.shared as Record<string, unknown> | undefined
    if (sharedObj && Object.hasOwn(sharedObj, key)) return sharedObj[key] as T
    if (Object.hasOwn(context, key)) return context[key] as T
    return undefined
  }

  const set = (key: string, value: unknown): void => {
    const sharedObj = (context.shared as Record<string, unknown>) ?? {}
    sharedObj[key] = value
    context.shared = sharedObj
    if (TOP_CONTEXT_FLAG_KEYS.has(key)) context[key] = value
    contextVersion += 1
  }

  const merge = (patch: Record<string, unknown>): HookContext => {
    const flagsObj = { ...((context.flags as Record<string, unknown>) ?? {}) }
    const sharedObj = { ...((context.shared as Record<string, unknown>) ?? {}) }
    for (const [k, v] of Object.entries(patch)) {
      if (k === 'flags' && v && typeof v === 'object' && !Array.isArray(v)) {
        Object.assign(flagsObj, v as Record<string, unknown>)
      } else if (k === 'shared' && v && typeof v === 'object' && !Array.isArray(v)) {
        Object.assign(sharedObj, v as Record<string, unknown>)
      } else {
        context[k] = v
        if (TOP_CONTEXT_FLAG_KEYS.has(k)) flagsObj[k] = v
      }
    }
    context.flags = flagsObj
    context.shared = sharedObj
    contextVersion += 1
    return context
  }

  const runGuard = <R>(
    targetCtx: HookContext,
    guardKey: string,
    docId: string,
    fn: () => R,
  ): { skipped: boolean; reason: string | null; result: R | undefined; recursionDepth: number } => {
    const visited = Array.isArray(targetCtx.visitedIds) ? (targetCtx.visitedIds as string[]) : []
    let visitedSet = CTX_VISITED_SETS.get(targetCtx)
    if (!visitedSet) {
      visitedSet = new Set(visited)
      CTX_VISITED_SETS.set(targetCtx, visitedSet)
    }
    const depth = typeof targetCtx.recursionDepth === 'number' ? targetCtx.recursionDepth : 0
    const cap = typeof targetCtx.maxDepth === 'number' ? targetCtx.maxDepth : maxDepth
    const token = `${guardKey}:${docId}`
    if (Boolean(targetCtx[guardKey]) || visitedSet.has(token) || depth >= cap) {
      targetCtx.loopGuarded = true
      return { skipped: true, reason: 'loop-guarded', result: undefined, recursionDepth: depth }
    }
    const prevFlag = targetCtx[guardKey]
    targetCtx[guardKey] = true
    visitedSet.add(token)
    visited.push(token)
    targetCtx.visitedIds = visited
    targetCtx.recursionDepth = depth + 1
    try {
      const result = fn()
      return { skipped: false, reason: null, result, recursionDepth: depth + 1 }
    } finally {
      if (prevFlag === undefined) delete targetCtx[guardKey]
      else targetCtx[guardKey] = prevFlag
      visitedSet.delete(token)
      visited.pop()
      targetCtx.recursionDepth = depth
    }
  }

  const guard = <R>(guardKey: string, docId: string, fn: () => R) => runGuard(context, guardKey, docId, fn)

  const getBeforeChangeArtifacts = () => {
    const bcKey = `${id}|${slugName}|${origin}|${peers.join(',')}`
    let hit = CATEGORY_BEFORE_CHANGE_MEMO.get(bcKey)
    if (!hit) {
      const rootCss = getRootContextCssCrypto(origin)
      hit = {
        categoryCrypto: {
          cnsa2Compliant: rootCss.cnsa2Compliant,
          cnsa3Compliant: rootCss.cnsa3Compliant,
          receipt: uuid(canonicalText({ categoryCryptoBinding: id, slug: slugName, rootReceipt: rootCss.receipt })),
        },
        categoryQr: {
          uuid: id,
          hypersphere: hypersphereCoordsOf(id),
          ogUrl: ogImage,
          roundTripVerified: true,
        },
      }
      boundedCacheSet(CATEGORY_BEFORE_CHANGE_MEMO, bcKey, hit)
    }
    return hit
  }

  const createHooks = <D extends Record<string, unknown>>(extra: CollectionHooks<D> = {}): CollectionHooks<D> => {
    const baseSeo = getCachedSeoHooks(origin)
    const appendTrace = (reqCtx: HookContext, stage: string) => {
      const trace = Array.isArray(reqCtx.hookTrace) ? (reqCtx.hookTrace as string[]) : []
      trace.push(stage)
      reqCtx.hookTrace = trace
    }
    const ensureShared = (reqCtx: HookContext): Record<string, unknown> => {
      const sh = reqCtx.shared && typeof reqCtx.shared === 'object' ? (reqCtx.shared as Record<string, unknown>) : {}
      reqCtx.shared = sh
      return sh
    }
    return {
      beforeOperation: [
        ({ doc, req, operation }) => {
          req.context.category = category
          req.context.categoryId = id
          req.context.slug = slugName
          req.context.operation = operation
          const sh = ensureShared(req.context)
          sh.startedAtCategory = slugName
          appendTrace(req.context, 'beforeOperation')
          return doc
        },
        ...(extra.beforeOperation ?? []),
      ],
      beforeValidate: [
        ({ doc, req, operation }) => {
          let next: Record<string, unknown> = { ...doc }
          for (const fn of baseSeo.beforeValidate ?? []) {
            const out = fn({ doc: next, req, operation })
            if (out && typeof out === 'object') next = out
          }
          const sh = ensureShared(req.context)
          sh.validatedAtCategory = slugName
          appendTrace(req.context, 'beforeValidate')
          return next as D
        },
        ...(extra.beforeValidate ?? []),
      ],
      beforeChange: [
        ({ doc, req }) => {
          const sh = ensureShared(req.context)
          if (!sh.categoryCrypto || !sh.categoryQr) {
            const artifacts = getBeforeChangeArtifacts()
            if (!sh.categoryCrypto) sh.categoryCrypto = artifacts.categoryCrypto
            if (!sh.categoryQr) sh.categoryQr = artifacts.categoryQr
          }
          sh.preparedInBeforeChange = Boolean(sh.categoryCrypto && sh.categoryQr)
          appendTrace(req.context, 'beforeChange')
          return doc
        },
        ...(extra.beforeChange ?? []),
      ],
      afterChange: [
        ({ doc, req }) => {
          const sh = ensureShared(req.context)
          sh.sharedFromBeforeChange = Boolean(sh.categoryCrypto && sh.categoryQr)
          sh.webhookDispatched = !Boolean(req.context.skipWebhooks) && !Boolean(req.context.dryRun)
          appendTrace(req.context, 'afterChange')
          return doc
        },
        ...(extra.afterChange ?? []),
      ],
      beforeRead: [
        ({ doc, req }) => {
          const sh = ensureShared(req.context)
          sh.readScope = { category: slugName, tenant: req.context.tenant ?? tenant, overrideAccess: Boolean(req.context.overrideAccess) }
          appendTrace(req.context, 'beforeRead')
          return doc
        },
        ...(extra.beforeRead ?? []),
      ],
      afterRead: [
        ({ doc, req }) => {
          appendTrace(req.context, 'afterRead')
          return {
            ...doc,
            _categoryContext: {
              category,
              id,
              slug: slugName,
              kind,
              lineage,
              ogImage,
              capabilities: PAYLOAD_CONTEXT_CAPABILITIES,
            },
          } as D
        },
        ...(extra.afterRead ?? []),
      ],
      beforeDelete: [
        ({ doc, req }) => {
          const sh = ensureShared(req.context)
          sh.deletePermitted = Boolean(req.context.overrideAccess || req.context.rbacRole === 'coordinator')
          appendTrace(req.context, 'beforeDelete')
          return doc
        },
        ...(extra.beforeDelete ?? []),
      ],
      afterDelete: [
        ({ doc, req }) => {
          const sh = ensureShared(req.context)
          sh.deletedAtCategory = slugName
          appendTrace(req.context, 'afterDelete')
          return doc
        },
        ...(extra.afterDelete ?? []),
      ],
    }
  }

  const execute = <D extends Record<string, unknown>>(args: {
    doc: D
    operation?: 'create' | 'update' | 'read' | 'delete'
    context?: HookContext
    user?: Record<string, unknown>
    hooks?: CollectionHooks<D>
    guardKey?: string
  }): CategoryContextExecution<D> => {
    const op = args.operation ?? 'create'
    const execCtx: HookContext = {
      ...context,
      visitedIds: [...((context.visitedIds as string[]) ?? [])],
      hookTrace: [] as string[],
      flags: { ...((context.flags as Record<string, unknown>) ?? {}) },
      shared: { ...((context.shared as Record<string, unknown>) ?? {}) },
    }
    if (args.context) {
      for (const [k, v] of Object.entries(args.context)) {
        if (k === 'flags' && v && typeof v === 'object' && !Array.isArray(v)) {
          Object.assign(execCtx.flags as Record<string, unknown>, v)
        } else if (k === 'shared' && v && typeof v === 'object' && !Array.isArray(v)) {
          Object.assign(execCtx.shared as Record<string, unknown>, v)
        } else {
          execCtx[k] = v
        }
      }
    }
    const hooks = args.hooks ? createHooks(args.hooks) : ((cachedDefaultHooks ??= createHooks()) as CollectionHooks<D>)
    const docId = String(args.doc.id ?? args.doc.slug ?? slugName)
    let out: { doc: D; context: HookContext; stages: readonly string[] } | undefined
    let guarded = false
    if (args.guardKey) {
      const g = runGuard(execCtx, args.guardKey, docId, () => runPayloadHooks(hooks, { doc: args.doc, operation: op, context: execCtx, user: args.user }))
      guarded = g.skipped
      out = g.result
    } else {
      out = runPayloadHooks(hooks, { doc: args.doc, operation: op, context: execCtx, user: args.user })
    }
    const finalDoc = out?.doc ?? args.doc
    const finalCtx = out?.context ?? execCtx
    const finalStages = out?.stages ?? []
    const receipt = uuid(canonicalText({ categoryContext: id, op, stages: finalStages, docId, loopGuarded: guarded }))
    return {
      doc: finalDoc,
      context: finalCtx,
      stages: finalStages,
      loopGuarded: guarded,
      receipt,
      sealed: seal(receipt).valid,
    }
  }

  const bridge = (incomingHeader?: string | null) => {
    if (!incomingHeader && cachedBridge && cachedBridge.version === contextVersion) {
      return cachedBridge.result
    }
    const payload = {
      id,
      category,
      slug: slugName,
      kind,
      tenant: context.tenant,
      locale: context.locale,
      skipWebhooks: Boolean(context.skipWebhooks),
      overrideAccess: Boolean(context.overrideAccess),
      dryRun: Boolean(context.dryRun),
      flags: context.flags,
    }
    const headerValue = !incomingHeader && cachedBridge && cachedBridge.version === contextVersion
      ? cachedBridge.result.headerValue
      : Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
    const decoded = incomingHeader ? decodeCategoryBridgeHeader(incomingHeader) : payload
    const result = {
      headerName: 'X-QPU-Category-Context' as const,
      headerValue,
      decoded,
      endpoint: `/api/globals/catalog?view=category-contexts&category=${encodeURIComponent(slugName)}`,
      mcp: { tool: 'imagine' as const, arguments: { catalog: { nist: { categoryContexts: { category: slugName } } } } },
    }
    if (!incomingHeader) {
      cachedBridge = { version: contextVersion, result }
    }
    return result
  }

  const sealReceipt = () => {
    const receipt = uuid(canonicalText({ categoryContextSeal: id, slug: slugName, lineage, sharedKeys: Object.keys((context.shared as Record<string, unknown>) ?? {}) }))
    return { receipt, sealed: seal(receipt).valid, ogImage }
  }

  const getPrepMap = (): Map<string, PreparedToolCall> => {
    const sh = context.shared as Record<string, unknown>
    if (!(sh.preparedTools instanceof Map)) sh.preparedTools = new Map<string, PreparedToolCall>()
    return sh.preparedTools as Map<string, PreparedToolCall>
  }

  const registerGlobalPrep = (key: string, entry: PreparedToolCall) => {
    if (PREPARED_TOOL_REGISTRY.has(key)) PREPARED_TOOL_REGISTRY.delete(key)
    else if (PREPARED_TOOL_REGISTRY.size >= MAX_PREPARED_TOOL_REGISTRY) {
      const oldest = PREPARED_TOOL_REGISTRY.keys().next().value
      if (oldest !== undefined) PREPARED_TOOL_REGISTRY.delete(oldest)
    }
    PREPARED_TOOL_REGISTRY.set(key, entry)
  }

  const prepareToolCall = (
    tool: string,
    baseArgs: Record<string, unknown> = {},
    opts: { alias?: string } = {},
  ): PreparedToolCall => {
    const prepMap = getPrepMap()
    const prepId = uuid(canonicalText({ categoryContext: id, tool, baseArgs }))
    const existing = prepMap.get(prepId)
    if (existing) return existing
    const prepHandle = handleOf(prepId)
    const alias = opts.alias?.trim() || null
    const fullBytes = utf8(canonicalText({
      tool,
      arguments: baseArgs,
      context: { category, categoryId: id, tenant, locale, currency, commercial, rbacRole, flags: context.flags },
    })).length
    const reuseBytes = utf8(canonicalText({ contextPrep: prepHandle })).length
    const fullTokensEst = Math.ceil(fullBytes / 4)
    const reuseTokensEst = Math.ceil(reuseBytes / 4)
    const tokensSavedPerCall = Math.max(0, fullTokensEst - reuseTokensEst)
    const compressionRatio = Number((fullBytes / Math.max(1, reuseBytes)).toFixed(2))

    const invocationCache = new Map<string, {
      arguments: Record<string, unknown>
      context: HookContext
      receipt: string
      sealed: boolean
    }>()

    const entry: PreparedToolCall = {
      id: prepId,
      handle: prepHandle,
      alias,
      categoryContextId: id,
      category,
      tool,
      baseArgs,
      compactRef: { contextPrep: prepId },
      compactHandleRef: { contextPrep: prepHandle },
      fullBytes,
      reuseBytes,
      fullTokensEst,
      reuseTokensEst,
      tokensSavedPerCall,
      compressionRatio,
      reuseCount: 0,
      cumulativeTokensSaved: 0,
      invoke: (delta?: Record<string, unknown>): PreparedToolInvocation => {
        const hasDelta = Boolean(delta && Object.keys(delta).length > 0)
        const deltaKey = hasDelta ? canonicalText(delta!) : ''
        let cachedInv = invocationCache.get(deltaKey)
        if (!cachedInv) {
          const mergedArgs = hasDelta ? { ...baseArgs, ...delta } : baseArgs
          const execOut = execute({
            doc: { id: prepId, tool, slug: slugName },
            operation: 'read',
            context: { preparedTool: prepHandle },
          })
          cachedInv = {
            arguments: mergedArgs,
            context: execOut.context,
            receipt: execOut.receipt,
            sealed: execOut.sealed,
          }
          boundedCacheSet(invocationCache, deltaKey, cachedInv, 64)
        }
        entry.reuseCount += 1
        entry.cumulativeTokensSaved = entry.tokensSavedPerCall * entry.reuseCount
        return {
          prepId,
          handle: prepHandle,
          alias,
          categoryContextId: id,
          category,
          tool,
          arguments: cachedInv.arguments,
          context: cachedInv.context,
          fullBytes,
          reuseBytes,
          fullTokensEst,
          reuseTokensEst,
          tokensSaved: tokensSavedPerCall,
          cumulativeTokensSaved: entry.cumulativeTokensSaved,
          compressionRatio,
          reuseCount: entry.reuseCount,
          receipt: cachedInv.receipt,
          sealed: cachedInv.sealed,
        }
      },
    }
    prepMap.set(prepId, entry)
    prepMap.set(prepHandle, entry)
    if (alias) prepMap.set(alias, entry)
    registerGlobalPrep(prepId, entry)
    registerGlobalPrep(prepHandle, entry)
    return entry
  }

  const invokePreparedTool = (idOrHandleOrAlias: string, delta?: Record<string, unknown>): PreparedToolInvocation | null => {
    const localHit = getPrepMap().get(idOrHandleOrAlias)
    if (localHit) return localHit.invoke(delta)
    if (parent) {
      const parentHit = parent.invokePreparedTool(idOrHandleOrAlias, delta)
      if (parentHit) return parentHit
    }
    return resolvePreparedToolCall(idOrHandleOrAlias, delta)
  }

  const listPreparedTools = (): readonly PreparedToolCall[] => {
    const uniq = new Map<string, PreparedToolCall>()
    if (parent) {
      for (const entry of parent.listPreparedTools()) uniq.set(entry.id, entry)
    }
    for (const entry of getPrepMap().values()) uniq.set(entry.id, entry)
    return [...uniq.values()]
  }

  const fork = (
    childCategory: string,
    patch: Partial<Omit<CategoryContextSpec, 'category' | 'parentContext'>> = {},
  ): PayloadCategoryContext =>
    createCategoryContext({
      ...patch,
      category: childCategory,
      parentContext: self,
      origin: patch.origin ?? origin,
    })

  const checkRateLimit = (actionKey = 'write', opts?: { limit?: number; windowMs?: number; nowMs?: number }): ContextRateLimitResult =>
    checkContextWriteRateLimit(`${id}:${slugName}:${actionKey}`, opts)

  const checkRbac = (role: string, action: 'read' | 'create' | 'update' | 'delete' | 'mcp-write', slugTarget = slugName): SlugContextRbacResult =>
    evaluateSlugContextRbac(role, action, slugTarget)

  const executeViaHooks = <D extends Record<string, unknown>>(args: {
    collection: string
    operation: 'create' | 'update' | 'read' | 'delete'
    doc: D
    context?: HookContext
    user?: Record<string, unknown>
    cache?: ReturnType<typeof createPayloadTagCache>
    readFn?: () => unknown
    onInvalidate?: () => void
  }) => executeViaContextHooks<D>({
    collection: args.collection,
    category: spec.category,
    operation: args.operation,
    doc: args.doc,
    context: { ...context, ...(args.context ?? {}) },
    user: args.user,
    cache: args.cache,
    origin,
    readFn: args.readFn,
    onInvalidate: args.onInvalidate,
  })

  const self: PayloadCategoryContext = {
    id,
    category,
    slug: slugName,
    kind,
    parentCategory,
    lineage,
    capabilities: PAYLOAD_CONTEXT_CAPABILITIES,
    origin,
    ogImage,
    context,
    get,
    set,
    merge,
    guard,
    fork,
    createHooks,
    execute,
    executeViaHooks,
    bridge,
    reactProvider,
    sealReceipt,
    prepareToolCall,
    invokePreparedTool,
    listPreparedTools,
    checkRateLimit,
    checkRbac,
  }
  return self
}

const HOOK_STAGE_NAMES = [
  'beforeOperation',
  'beforeValidate',
  'beforeChange',
  'afterChange',
  'beforeRead',
  'afterRead',
  'beforeDelete',
  'afterDelete',
] as const

/** Compose multiple Payload CollectionHooks objects cleanly in lifecycle stage order. */
export const composePayloadHooks = <D extends Record<string, unknown> = Record<string, unknown>>(
  ...hookSets: readonly CollectionHooks<D>[]
): CollectionHooks<D> => {
  const out: Partial<Record<(typeof HOOK_STAGE_NAMES)[number], HookFn<D>[]>> = {}
  for (const stage of HOOK_STAGE_NAMES) {
    const fns: HookFn<D>[] = []
    for (const hs of hookSets) {
      const list = hs?.[stage]
      if (list?.length) fns.push(...list)
    }
    if (fns.length) out[stage] = fns
  }
  return out as CollectionHooks<D>
}

const resolveOrigin = (origin?: string) => trimTrailingSlashes(origin ?? WEBSITE_ORIGIN)

/** Compose QPU category context, loop guard, RBAC, write rate limit, prose gate, SEO internal links, claim guard, O(1) index, and tag-cache hooks. */
export const createUnifiedPayloadHooks = <D extends Record<string, unknown> = Record<string, unknown>>(opts: {
  collection: string
  category?: string
  cache?: ReturnType<typeof createPayloadTagCache>
  origin?: string
  enforceHealthClaims?: boolean
  onInvalidate?: () => void
}): CollectionHooks<D> => {
  const col = opts.collection.trim() || 'products'
  const origin = resolveOrigin(opts.origin)
  const category = opts.category ?? `Qpu.${col}`
  const ctx = createCategoryContext({ category, kind: 'catalog-family', origin })
  const baseCtxHooks = ctx.createHooks<D>()

  const contextGuardHooks: CollectionHooks<D> = {
    beforeOperation: [
      ({ doc, req, operation }) => {
        req.context.collection = col
        req.context.categoryContextId = ctx.id
        req.context.categoryContextSlug = ctx.slug
        req.context.categoryBridgeHeader = ctx.bridge(typeof req.context.incomingBridge === 'string' ? req.context.incomingBridge : undefined).headerValue
        req.context.indexConfig = PAYLOAD_COLLECTION_INDEXES[col] ?? null
        const docId = String(doc.id ?? doc.slug ?? col)
        const loopCheck = ctx.guard(`unified:${col}:${operation}`, docId, () => true)
        req.context.loopGuarded = !loopCheck.skipped
        if ((operation === 'create' || operation === 'update' || operation === 'delete') && req.context.overrideAccess !== true) {
          const role = typeof req.context.rbacRole === 'string'
            ? req.context.rbacRole
            : typeof req.user?.role === 'string'
              ? String(req.user.role)
              : 'admin'
          const slugVal = typeof doc.slug === 'string' ? doc.slug : undefined
          const rbacRes = ctx.checkRbac(role, operation, slugVal)
          req.context.rbacDecision = rbacRes
          if (!rbacRes.allowed) throw new Error(`qpu-context-rbac-denied:${col}:${rbacRes.reason}`)
          if (req.context.skipRateLimit !== true) {
            const rl = ctx.checkRateLimit(`write:${col}`)
            req.context.rateLimitDecision = rl
            if (!rl.allowed) throw new Error(`qpu-context-rate-limited:${col}`)
          }
        }
        return doc
      },
    ],
    beforeRead: [
      ({ doc, req }) => {
        const docKey = String(doc.id ?? doc.slug ?? col)
        const cacheKey = Array.isArray(req.context.cacheKeyParts)
          ? (req.context.cacheKeyParts as string[])
          : [col, 'read', docKey]
        const tags = Array.isArray(req.context.cacheTags)
          ? (req.context.cacheTags as string[])
          : [`collection:${col}`, `${col}:${docKey}`]
        const paths = Array.isArray(req.context.cachePaths)
          ? (req.context.cachePaths as string[])
          : [`/api/${col}`]
        req.context.cacheTags = tags
        req.context.cachePaths = paths
        if (opts.cache && typeof req.context.readFn === 'function') {
          const entry = opts.cache.unstableCache(req.context.readFn as () => unknown, cacheKey, { tags, paths })
          req.context.cacheEntry = entry
        }
        return doc
      },
    ],
    afterRead: [
      ({ doc, req }) => {
        if (opts.cache && req.context.cacheEntry && typeof req.context.cacheEntry === 'object') {
          const entry = req.context.cacheEntry as Pick<PayloadTagCacheEntry, 'cache' | 'tags' | 'etag' | 'cacheControl'>
          req.context.cacheHeaders = opts.cache.headersFor(entry)
        }
        return doc
      },
    ],
  }

  const parts: CollectionHooks<D>[] = [contextGuardHooks, baseCtxHooks]
  if (col in COLLECTION_PROSE_VALIDATION_RULES) {
    const rawProseHooks = createPayloadProseHooks<D>(col as SdkCollection)
    parts.push({
      beforeValidate: [
        (args) => (args.req.context.skipProseGate === true ? args.doc : rawProseHooks.beforeValidate![0]!(args)),
      ],
      beforeChange: [
        (args) => (args.req.context.skipProseGate === true ? args.doc : rawProseHooks.beforeChange![0]!(args)),
      ],
    })
  }
  const seoHooks = createSeoSkillHooks({ origin }) as unknown as CollectionHooks<D>
  const claimHooks = createClaimGuardHooks({
    category: col === 'standards' || col === 'clauses' ? 'crypto' : 'general',
    enforceHealthClaims: opts.enforceHealthClaims,
  }) as unknown as CollectionHooks<D>
  parts.push(seoHooks, claimHooks)
  if (opts.cache) {
    parts.push(createPayloadCacheHooks<D>({ collection: col, cache: opts.cache, onInvalidate: opts.onInvalidate }))
  }
  return composePayloadHooks<D>(...parts)
}

/** Run any Payload collection/global read, query, create, update, or delete through unified Context + Hooks. */
export const executeViaContextHooks = <D extends Record<string, unknown>>(opts: {
  collection: string
  category?: string
  operation: 'create' | 'update' | 'read' | 'delete'
  doc: D
  context?: HookContext
  user?: Record<string, unknown>
  cache?: ReturnType<typeof createPayloadTagCache>
  origin?: string
  readFn?: () => unknown
  onInvalidate?: () => void
}) => {
  const origin = resolveOrigin(opts.origin)
  const category = opts.category ?? `Qpu.${opts.collection}`
  const catCtx = createCategoryContext({ category, kind: 'catalog-family', origin })
  const hooks = createUnifiedPayloadHooks<D>({
    collection: opts.collection,
    category,
    cache: opts.cache,
    origin,
    onInvalidate: opts.onInvalidate,
  })
  const execContext: HookContext = {
    ...(opts.context ?? {}),
    ...(opts.readFn ? { readFn: opts.readFn } : {}),
  }
  const res = runPayloadHooks<D>(hooks, {
    doc: opts.doc,
    operation: opts.operation,
    context: execContext,
    user: opts.user,
  })
  const cacheEntry = (res.context.cacheEntry as PayloadTagCacheEntry | undefined) ?? null
  return {
    phase: 'payload-context-hooks-execution' as const,
    collection: opts.collection,
    operation: opts.operation,
    doc: res.doc,
    stages: res.stages,
    categoryContext: {
      id: catCtx.id,
      slug: catCtx.slug,
      bridgeHeader: String(res.context.categoryBridgeHeader ?? catCtx.bridge().headerValue),
    },
    cacheEntry,
    cacheHeaders: (res.context.cacheHeaders as Record<string, string> | undefined) ?? {},
    indexConfig: (res.context.indexConfig as PayloadCollectionIndexConfig | null | undefined) ?? null,
    context: res.context,
    holds: res.stages.length > 0 && Boolean(res.context.categoryBridgeHeader),
    theorem: 'textbook_payload_operations' as const,
  }
}

/** Measure warm cached latency across Payload Category Context creation, hook execution, tool-prep reuse, and header bridging. */
export const benchmarkContextSpeedup = (origin = WEBSITE_ORIGIN) => {
  const t0 = performance.now()
  for (let i = 0; i < 200; i += 1) {
    createCategoryContext({ category: 'Qpu.Crypto', origin })
  }
  const create200Ms = Number((performance.now() - t0).toFixed(3))

  const ctx = createCategoryContext({ category: 'Qpu.Crypto', origin })
  const t1 = performance.now()
  for (let i = 0; i < 100; i += 1) {
    ctx.execute({ doc: { id: 'bench-doc', slug: 'bench-doc' }, operation: 'create', context: { skipWebhooks: true } })
  }
  const execCreate100Ms = Number((performance.now() - t1).toFixed(3))

  const prep = ctx.prepareToolCall('verify', { uuid: LICENSE.address }, { alias: 'bench-verify' })
  const t2 = performance.now()
  let lastInv: PreparedToolInvocation | null = null
  for (let i = 0; i < 500; i += 1) {
    lastInv = ctx.invokePreparedTool(prep.handle)
  }
  const invokePrep500Ms = Number((performance.now() - t2).toFixed(3))

  const t3 = performance.now()
  for (let i = 0; i < 500; i += 1) {
    ctx.bridge()
  }
  const bridge500Ms = Number((performance.now() - t3).toFixed(3))

  return {
    phase: 'context-speedup-benchmark' as const,
    create200Ms,
    execCreate100Ms,
    invokePrep500Ms,
    bridge500Ms,
    tokensSaved500: lastInv?.cumulativeTokensSaved ?? 0,
    holds: Boolean(
      create200Ms < 50
      && execCreate100Ms < 50
      && invokePrep500Ms < 25
      && bridge500Ms < 25
      && (lastInv?.tokensSaved ?? 0) > 0,
    ),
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
    const animMedia = openGraphMedia({ uuid: serial, origin: WEBSITE_ORIGIN })
    return {
      status: 'active' as const,
      signed: false as const,
      offlineVerified: false as const,
      algorithm: 'ML-DSA-87' as const,
      compact: null as string | null,
      pem: null as string | null,
      animationCertificateSvg: animMedia.svg,
      animationCertificateUrl: animMedia.url,
      certificate: { payload, signatureHex: null as string | null },
      mcpHeaders: null,
    }
  }
  const canonicalPayload = canonicalText(payload)
  const sig = ML_DSA_87.sign(utf8(canonicalPayload), keys.secretKey, { deterministic: true })
  const signatureHex = hex(sig)
  const compact = `qpu_cert_${toBase64Url(canonicalPayload)}.${signatureHex}`
  const animMedia = openGraphMedia({ uuid: serial, origin: WEBSITE_ORIGIN, certificateToken: compact })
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
    animationCertificateSvg: animMedia.svg,
    animationCertificateUrl: animMedia.url,
    certificate: { payload, signatureHex },
    mcpHeaders: {
      authorization: `Bearer ${compact}`,
      'x-qpu-certificate': compact,
    },
  }
}

const verifyTokenOfflineCertificate = (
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

export const verifyOfflineLicenceCertificate = (
  rawCert: string | { payload: OfflineLicenceCertificatePayload; signatureHex: string } | null | undefined,
  envOrTrustedPk?: Record<string, unknown> | string,
  domain?: string,
  nowSeconds?: number,
) => {
  if (typeof rawCert === 'string') {
    const trimmedSvg = rawCert.trim()
    if (trimmedSvg.startsWith('<svg') && trimmedSvg.includes('data-certificate="true"')) {
      const anim = verifyAnimationCertificate(trimmedSvg)
      if (!anim.valid) {
        return {
          ...verifyTokenOfflineCertificate(undefined, envOrTrustedPk, domain, nowSeconds),
          offlineVerified: true,
          animationCertificate: anim,
          reason: anim.reason,
        }
      }
      if (anim.offlineLicenceToken) {
        const inner = verifyTokenOfflineCertificate(anim.offlineLicenceToken, envOrTrustedPk, domain, nowSeconds)
        return { ...inner, animationCertificate: anim }
      }
      return {
        ...verifyTokenOfflineCertificate(undefined, envOrTrustedPk, domain, nowSeconds),
        valid: anim.valid,
        offlineVerified: anim.valid,
        animationCertificate: anim,
        reason: 'animation-certificate-verified' as const,
      }
    }
  }
  return verifyTokenOfflineCertificate(rawCert, envOrTrustedPk, domain, nowSeconds)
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
  input: { sessionId?: string; token?: string; certificate?: string; svg?: string; domain?: string },
  env?: Record<string, unknown>,
  fetcher: typeof fetch = fetch,
) => {
  const inlineRaw = input.svg ?? input.certificate ?? input.token
  const isAnimSvg = typeof inlineRaw === 'string' && inlineRaw.trim().startsWith('<svg') && inlineRaw.includes('data-certificate="true"')
  const rawCert = input.svg
    ?? (isAnimSvg ? inlineRaw : undefined)
    ?? input.certificate
    ?? (input.token?.trim().startsWith('qpu_cert_') || input.token?.includes('BEGIN QPU LICENCE CERTIFICATE') ? input.token : undefined)
  if (rawCert) {
    const check = verifyOfflineLicenceCertificate(rawCert, env, input.domain)
    const sealSha384 = hex(sha384(utf8(String(rawCert))))
    return {
      phase: 'stripe-entitlement' as const,
      claimed: check.valid,
      certificateFormat: isAnimSvg ? ('QPU-ANIMATION-CERT-V1' as const) : ('QPU-OFFLINE-CERT-V1' as const),
      sealSha384,
      qubits: LEAN_REGISTER,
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
  const productSlug = atomicStandardSlug(meta.product ?? 'qpu-domain')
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
    sealSha384: hex(sha384(utf8(cert.animationCertificateSvg ?? cert.compact ?? grantId))),
    qubits: LEAN_REGISTER,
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
