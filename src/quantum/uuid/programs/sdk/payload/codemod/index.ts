// Node-only Payload 3.x -> 4.x codemod, migration planner, and config repair pipeline.
// Never import this module from Cloudflare Worker entrypoints or runtime Worker bundles.
import { existsSync, mkdirSync, realpathSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { isAbsolute, relative, resolve } from 'node:path'
import type {
  Access,
  CollectionConfig,
  Config,
  Endpoint,
  Field,
  GlobalConfig,
  Payload,
  PayloadRequest,
  SanitizedConfig,
} from '../../../../../../../adapters/payload/index.ts'
import {
  PAYLOAD_UPSTREAM_TRANSFORMS,
  buildConfig,
  calculateVersionLocaleStatuses,
  createMigration,
  inspectOfficialPluginSchema,
  lexicalEditor,
  loadProject,
  runTransforms,
  sanitizeConfig,
  toSnakeCase,
  type Transform,
  type VersionLocaleStatusMap,
  type VersionRecord,
} from '../../../../../../../adapters/payload/codemod.ts'
import { seconds, stamp, tick } from '../../../clock/index.ts'
import { canonicalText, seal, uuid } from '../../../2/7/1/a/7/6/4/9/index.ts'
import { evaluateStrictProductCodemode, type AgencyContractVerificationFault, type AgencyContractVerificationResult, type ProductCertificationFault, type SignedAgencyRoleContract, type StrictProductCodemodeResult } from '../../../8/9/f/f/0/b/a/3/index.ts'
import {
  CLOCK_OVERRIDE_KEYS,
  PAYLOAD_PASSWORD_HASH_ITERATIONS,
  PAYLOAD_RUNTIME_VERSION,
  createQfsDatabaseAdapterResult,
  createQfsInMemoryStore,
  isVerifiedSystemKernelToken,
  resolveAuthoritativeClock,
  resolveFailClosedRole,
  resolveRuntimeSecret,
  type QfsInMemoryStore,
  type RuntimeUser,
} from '../runtime/index.ts'

export { inspectOfficialPluginSchema }

export const PAYLOAD_CODEMOD_PACKAGE_VERSION = '4.0.0-beta.14' as const

export type CodemodTransformDescriptor = {
  name: string
  description: string
  securityPolicy: 'apply' | 'excluded-noop' | 'excluded-fail-closed' | 'qpu-hardening'
}

const REMOVED_SHARP_UPLOAD_KEYS = [
  'constructorOptions',
  'formatOptions',
  'imageSizes',
  'resizeOptions',
  'trimOptions',
  'withMetadata',
  'variants',
] as const

const DISABLE_TO_DISABLED_KEYS: Readonly<Record<string, string>> = {
  disableBulkEdit: 'bulkEdit',
  disableGroupBy: 'groupBy',
  disableListColumn: 'column',
  disableListFilter: 'filter',
}

const LOCAL_API_CALL_RE = /\b((?:req\.)?payload(?:\.jobs)?\.(?:count|countGlobalVersions|countVersions|create|delete|duplicate|find|findByID|findDistinct|findGlobal|findGlobalVersionByID|findGlobalVersions|findOne|findVersionByID|findVersions|forgotPassword|login|restoreGlobalVersion|restoreVersion|unlock|update|updateGlobal))\(\s*\{/g

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const cloneRecord = (value: Record<string, unknown>): Record<string, unknown> => ({ ...value })

const cloneConfigForBuild = (source: Config): Config => ({
  ...source,
  admin: source.admin ? { ...source.admin } : undefined,
  auth: source.auth ? { ...source.auth } : undefined,
  collections: source.collections ? [...source.collections] : [],
  globals: source.globals ? [...source.globals] : [],
  endpoints: source.endpoints ? [...source.endpoints] : [],
  plugins: source.plugins ? [...source.plugins] : [],
})

const isValidLexicalEditor = (editor: unknown): boolean => {
  if (typeof editor === 'function') {
    const fnText = Function.prototype.toString.call(editor)
    return !fnText.includes('richtext-slate') && !fnText.includes('slateEditor')
  }
  if (!editor || typeof editor !== 'object') return false
  const rec = editor as Record<string, unknown>
  if (rec.type === 'slate') return false
  if (typeof rec.CellComponent === 'string' && rec.CellComponent.includes('richtext-slate')) return false
  if (isRecord(rec.FieldComponent) && typeof rec.FieldComponent.path === 'string' && rec.FieldComponent.path.includes('richtext-slate')) {
    return false
  }
  return (
    typeof rec.CellComponent === 'string'
    || typeof rec.FieldComponent === 'string'
    || (isRecord(rec.FieldComponent) && typeof rec.FieldComponent.path === 'string')
    || isRecord(rec.editorConfig)
    || typeof rec.outputSchema === 'function'
    || typeof rec.graphQL === 'object'
    || typeof rec.validate === 'function'
  )
}

const isValidDbAdapter = (db: unknown): boolean => {
  if (!db || typeof db !== 'object') return false
  const rec = db as Record<string, unknown>
  return typeof rec.init === 'function' && typeof rec.name === 'string'
}

const findMatchingBrace = (text: string, openIdx: number): { closeIdx: number; hasTopOverrideAccess: boolean; hasTopSpread: boolean } | null => {
  let depth = 0
  let inSingle = false
  let inDouble = false
  let inTemplate = false
  let inLineComment = false
  let inBlockComment = false
  let topLevelBuf = ''

  for (let i = openIdx; i < text.length; i += 1) {
    const ch = text[i]!
    const next = text[i + 1]

    if (inLineComment) {
      if (ch === '\n') inLineComment = false
      continue
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false
        i += 1
      }
      continue
    }
    if (inSingle) {
      if (ch === '\\') i += 1
      else if (ch === "'") inSingle = false
      continue
    }
    if (inDouble) {
      if (ch === '\\') i += 1
      else if (ch === '"') inDouble = false
      continue
    }
    if (inTemplate) {
      if (ch === '\\') {
        i += 1
        continue
      }
      if (ch === '`') {
        inTemplate = false
        continue
      }
      if (ch === '$' && next === '{') {
        depth += 1
        i += 1
        continue
      }
    }

    if (ch === '/' && next === '/') {
      inLineComment = true
      i += 1
      continue
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true
      i += 1
      continue
    }
    if (ch === "'") {
      inSingle = true
      continue
    }
    if (ch === '"') {
      inDouble = true
      continue
    }
    if (ch === '`') {
      inTemplate = true
      continue
    }

    if (ch === '{') {
      depth += 1
      continue
    }
    if (ch === '}') {
      depth -= 1
      if (depth === 0) {
        return {
          closeIdx: i,
          hasTopOverrideAccess: /\boverrideAccess\s*:/.test(topLevelBuf),
          hasTopSpread: /\.\.\./.test(topLevelBuf),
        }
      }
      continue
    }
    if (depth === 1) {
      topLevelBuf += ch
    }
  }
  return null
}

const injectOverrideAccessFalseIntoCalls = (sourceText: string): string => {
  const insertions: { index: number; text: string }[] = []
  LOCAL_API_CALL_RE.lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = LOCAL_API_CALL_RE.exec(sourceText)) !== null) {
    const openIdx = match.index + match[0].length - 1
    const balanced = findMatchingBrace(sourceText, openIdx)
    if (!balanced || balanced.hasTopOverrideAccess || balanced.hasTopSpread) continue
    const inner = sourceText.slice(openIdx + 1, balanced.closeIdx)
    const trimmed = inner.trim()
    if (!trimmed) {
      insertions.push({ index: openIdx + 1, text: ' overrideAccess: false ' })
      continue
    }
    const lastNonSpaceIdx = inner.search(/\S\s*$/)
    const lastChar = lastNonSpaceIdx >= 0 ? inner[lastNonSpaceIdx] : ''
    const needsComma = lastChar !== ','
    insertions.push({
      index: balanced.closeIdx,
      text: `${needsComma ? ', ' : ' '}overrideAccess: false `,
    })
  }
  if (insertions.length === 0) return sourceText
  insertions.sort((a, b) => b.index - a.index)
  let out = sourceText
  for (const ins of insertions) {
    out = `${out.slice(0, ins.index)}${ins.text}${out.slice(ins.index)}`
  }
  return out
}

const qpuEnforceOverrideAccessFalseTransform: Transform = {
  name: 'qpu-enforce-override-access-false',
  description: 'qpu:enforce-overrideAccess-false-skipProseGate-false',
  apply: ({ project }) => {
    const filesChanged = new Set<string>()
    const notes: string[] = []
    for (const sourceFile of project.getSourceFiles()) {
      const before = sourceFile.getFullText()
      let next = before.replace(/\boverrideAccess\s*:\s*true\b/g, 'overrideAccess: false')
      next = next.replace(/\bskipProseGate\s*:\s*true\b/g, 'skipProseGate: false')
      next = injectOverrideAccessFalseIntoCalls(next)
      if (next !== before) {
        sourceFile.replaceWithText(next)
        filesChanged.add(sourceFile.getFilePath())
        notes.push(`${sourceFile.getFilePath()}:qpu-override-access-false`)
      }
    }
    return { filesChanged: [...filesChanged], notes }
  },
}

const qpuStripLegacyConfigPropsTransform: Transform = {
  name: 'qpu-strip-legacy-config-props',
  description: 'qpu:strip-admin-autoLogin-localizeStatus',
  apply: ({ project }) => {
    const filesChanged = new Set<string>()
    const notes: string[] = []
    for (const sourceFile of project.getSourceFiles()) {
      const before = sourceFile.getFullText()
      let next = before
      next = next.replace(/\bautoLogin\s*:\s*(?:true|false|\{[^}]*\})\s*,?\s*/g, '')
      next = next.replace(/\bexperimental\s*:\s*\{\s*localizeStatus\s*:\s*true\s*,?\s*\}\s*,?\s*/g, '')
      next = next.replace(/\blocalizeStatus\s*:\s*true\s*,?\s*/g, '')
      if (next !== before) {
        sourceFile.replaceWithText(next)
        filesChanged.add(sourceFile.getFilePath())
        notes.push(`${sourceFile.getFilePath()}:qpu-legacy-config-props-stripped`)
      }
    }
    return { filesChanged: [...filesChanged], notes }
  },
}

export const QPU_CUSTOM_CODEMOD_TRANSFORMS: readonly Transform[] = [
  qpuEnforceOverrideAccessFalseTransform,
  qpuStripLegacyConfigPropsTransform,
]

export const PAYLOAD_CODEMOD_REGISTRY: readonly CodemodTransformDescriptor[] = [
  ...PAYLOAD_UPSTREAM_TRANSFORMS.map((t): CodemodTransformDescriptor => ({
    name: t.name,
    description: t.description,
    securityPolicy:
      t.name === 'example-noop'
        ? 'excluded-noop'
        : t.name === 'add-override-access-true'
          ? 'excluded-fail-closed'
          : 'apply',
  })),
  ...QPU_CUSTOM_CODEMOD_TRANSFORMS.map((t): CodemodTransformDescriptor => ({
    name: t.name,
    description: t.description,
    securityPolicy: 'qpu-hardening',
  })),
]

export type SourceCodemodResult = {
  filename: string
  sourceBefore: string
  sourceAfter: string
  changed: boolean
  transformsApplied: string[]
  notes: string[]
  diagnostics: string[]
  clockStamp: string
  receipt: string
}

export const codemodV3ToV4Source = async (args: {
  source: string
  filename?: string
  transformNames?: readonly string[]
  enforceOverrideAccessFalse?: boolean
  includeOfficialAddOverrideAccessTrue?: boolean
  trustedNowMs?: number
}): Promise<SourceCodemodResult> => {
  const filename = args.filename?.trim() || 'payload.config.ts'
  const virtualDir = '/__qpu_codemod_virtual__'
  const virtualPath = `${virtualDir}/${filename.replace(/^\/+/, '')}`
  const enforceFailClosed = args.enforceOverrideAccessFalse !== false
  const allowAddOverrideTrue = args.includeOfficialAddOverrideAccessTrue === true && !enforceFailClosed

  const selectedUpstream = PAYLOAD_UPSTREAM_TRANSFORMS.filter((t) => {
    if (t.name === 'example-noop') return false
    if (t.name === 'add-override-access-true' && !allowAddOverrideTrue) return false
    if (args.transformNames && args.transformNames.length > 0) {
      return args.transformNames.includes(t.name)
    }
    return true
  })

  const selectedCustom = QPU_CUSTOM_CODEMOD_TRANSFORMS.filter((t) => {
    if (t.name === 'qpu-enforce-override-access-false' && !enforceFailClosed) return false
    if (args.transformNames && args.transformNames.length > 0) {
      return args.transformNames.includes(t.name) || t.name.startsWith('qpu-')
    }
    return true
  })

  const project = loadProject(virtualDir)
  const sourceFile = project.createSourceFile(virtualPath, args.source, { overwrite: true })
  const run = await runTransforms({
    project,
    transforms: [...selectedUpstream, ...selectedCustom],
  })

  const sourceAfter = sourceFile.getFullText()
  const transformsApplied = run.results
    .filter((r) => r.filesChanged.length > 0)
    .map((r) => r.name)
  const notes = run.results.flatMap((r) => r.notes ?? [])
  const diagnostics: string[] = []
  if (run.failed) {
    for (const r of run.results) {
      if (r.error) diagnostics.push(`transform-error:${r.name}:${r.error.message}`)
    }
  }
  if (!allowAddOverrideTrue) {
    diagnostics.push('policy:override-access-false-enforced')
  }

  const clockStamp = stamp(args.trustedNowMs)
  const receipt = uuid(canonicalText({
    kind: 'payload-codemod-source',
    filename,
    transformsApplied,
    changed: sourceAfter !== args.source,
    clockStamp,
  }))

  return {
    filename,
    sourceBefore: args.source,
    sourceAfter,
    changed: sourceAfter !== args.source,
    transformsApplied,
    notes,
    diagnostics,
    clockStamp,
    receipt,
  }
}

const migrateFieldArray = (
  fieldsRaw: unknown,
  changes: string[],
  diagnostics: string[],
): Field[] => {
  if (!Array.isArray(fieldsRaw)) return []
  return fieldsRaw.map((raw) => {
    if (!isRecord(raw)) return raw as Field
    const field = cloneRecord(raw)

    if ('typescriptSchema' in field) {
      if (!('jsonSchema' in field)) {
        field.jsonSchema = field.typescriptSchema
        changes.push(`field:${String(field.name ?? 'unknown')}:renamed-typescriptSchema-to-jsonSchema`)
      }
      delete field.typescriptSchema
    }

    if (field.type === 'blocks' && 'blockReferences' in field) {
      const refs = field.blockReferences
      const existingBlocks = Array.isArray(field.blocks) ? field.blocks : []
      if (Array.isArray(refs) && existingBlocks.length === 0) {
        field.blocks = refs
        changes.push(`field:${String(field.name ?? 'blocks')}:migrated-blockReferences-to-blocks`)
      } else {
        diagnostics.push(`field:${String(field.name ?? 'blocks')}:manual-blockReferences-merge`)
      }
      delete field.blockReferences
    }

    if (isRecord(field.admin)) {
      const admin = cloneRecord(field.admin)
      const disabledMap: Record<string, boolean> = isRecord(admin.disabled)
        ? { ...(admin.disabled as Record<string, boolean>) }
        : {}
      let migratedDisable = false
      for (const [oldKey, newKey] of Object.entries(DISABLE_TO_DISABLED_KEYS)) {
        if (oldKey in admin) {
          if (admin[oldKey] === true && admin.disabled !== true) {
            disabledMap[newKey] = true
          }
          delete admin[oldKey]
          migratedDisable = true
        }
      }
      if (migratedDisable) {
        if (admin.disabled !== true && Object.keys(disabledMap).length > 0) {
          admin.disabled = disabledMap
        }
        changes.push(`field:${String(field.name ?? 'unknown')}:migrated-admin-disabled`)
      }
      field.admin = admin
    }

    if (isRecord(field.custom) && isRecord(field.custom['plugin-import-export'])) {
      const ie = cloneRecord(field.custom['plugin-import-export'])
      const toCSV = ie.toCSV
      const fromCSV = ie.fromCSV
      if (toCSV !== undefined || fromCSV !== undefined) {
        const hooks = isRecord(ie.hooks) ? cloneRecord(ie.hooks) : {}
        if (toCSV !== undefined && !('beforeExport' in hooks)) hooks.beforeExport = toCSV
        if (fromCSV !== undefined && !('beforeImport' in hooks)) hooks.beforeImport = fromCSV
        delete ie.toCSV
        delete ie.fromCSV
        ie.hooks = hooks
        field.custom = { ...field.custom, 'plugin-import-export': ie }
        changes.push(`field:${String(field.name ?? 'unknown')}:migrated-import-export-hooks`)
      }
    }

    if (field.type === 'richText' && !isValidLexicalEditor(field.editor)) {
      field.editor = lexicalEditor()
      changes.push(`field:${String(field.name ?? 'richText')}:attached-lexical-editor`)
    }

    if (Array.isArray(field.fields)) {
      field.fields = migrateFieldArray(field.fields, changes, diagnostics)
    }
    if (Array.isArray(field.tabs)) {
      field.tabs = field.tabs.map((tab) => {
        if (!isRecord(tab)) return tab
        return {
          ...tab,
          fields: migrateFieldArray(tab.fields, changes, diagnostics),
        }
      })
    }
    if (Array.isArray(field.blocks)) {
      field.blocks = field.blocks.map((blk) => {
        if (!isRecord(blk)) return blk
        return {
          ...blk,
          fields: migrateFieldArray(blk.fields, changes, diagnostics),
        }
      })
    }

    return field as unknown as Field
  })
}

const buildFailClosedDefaultAccess = (action: 'read' | 'create' | 'update' | 'delete'): Access => {
  return ({ req }) => {
    const user = (req.user ?? null) as RuntimeUser | null
    const role = resolveFailClosedRole({
      contextRole: req.context?.rbacRole,
      userRole: user?.role,
      user,
    })
    if (action === 'read') {
      if (role === 'admin' || role === 'coordinator' || role === 'swarm-coordinator' || role === 'editor') {
        return true
      }
      return {
        or: [
          { _status: { equals: 'published' } },
          { _status: { exists: false } },
        ],
      }
    }
    if (action === 'delete') {
      return role === 'admin' || role === 'coordinator' || role === 'swarm-coordinator'
    }
    return Boolean(user) && role !== 'guest-reader'
  }
}

export type LegacyHandlerInput = {
  handler?: (req: PayloadRequest, ...rest: unknown[]) => unknown
  method?: Endpoint['method']
  path?: string
  overrideAccess?: boolean
  skipProseGate?: boolean
  context?: Record<string, unknown>
  operation?: string
  source?: string
  filename?: string
}

export type MigratedHandlerResult = {
  overrideAccess: false
  skipProseGate: false
  contextPropagated: true
  context: Record<string, unknown>
  endpoint?: Endpoint
  handler: (req: PayloadRequest, ...rest: unknown[]) => Promise<unknown>
  sourceAfter?: string
  changes: string[]
  diagnostics: string[]
  clockStamp: string
  receipt: string
}

const sanitizeContextObject = (raw?: Record<string, unknown>): Record<string, unknown> => {
  const next: Record<string, unknown> = { ...(raw ?? {}) }
  const tokenValid = isVerifiedSystemKernelToken(next.systemKernelToken)
  if (!tokenValid || next.overrideAccess !== true) {
    next.overrideAccess = false
  }
  next.skipProseGate = false
  return next
}

const ensureSafeReqContext = (
  req: PayloadRequest,
  defaults: Record<string, unknown> = {},
): Record<string, unknown> => {
  const current = isRecord(req.context) ? req.context : {}
  const user = (req.user ?? null) as RuntimeUser | null
  const role = resolveFailClosedRole({
    contextRole: current.rbacRole ?? defaults.rbacRole,
    userRole: user?.role,
    user,
  })
  const merged: Record<string, unknown> = {
    ...defaults,
    ...current,
    rbacRole: role,
    skipProseGate: false,
  }
  if (!isVerifiedSystemKernelToken(merged.systemKernelToken) || merged.overrideAccess !== true) {
    merged.overrideAccess = false
  }
  req.context = merged as PayloadRequest['context']
  return merged
}

const stripUntrustedClockOverrides = (
  req: PayloadRequest,
  context: Record<string, unknown>,
  trustedNowMs?: number,
) => {
  const authClock = resolveAuthoritativeClock({
    clientInput: {
      ...(isRecord(req.query) ? req.query : {}),
      ...(isRecord(req.data) ? req.data : {}),
    },
    trustedNowMs,
  })
  for (const key of CLOCK_OVERRIDE_KEYS) {
    if (isRecord(req.query) && Object.hasOwn(req.query, key)) {
      delete req.query[key]
    }
    if (isRecord(req.data) && Object.hasOwn(req.data, key)) {
      delete req.data[key]
    }
  }
  context.rejectedClockOverrides = authClock.rejectedClientClockOverrides
  context.quantumClockStamp = authClock.stampIso
  context.quantumNowSeconds = authClock.nowSeconds
  return authClock
}

export const codemodV3ToV4Handler = async (
  input: LegacyHandlerInput | string,
  opts: { trustedNowMs?: number } = {},
): Promise<MigratedHandlerResult> => {
  const changes: string[] = []
  const diagnostics: string[] = []
  const clockStamp = stamp(opts.trustedNowMs)

  if (typeof input === 'string' || typeof input.source === 'string') {
    const src = typeof input === 'string' ? input : input.source!
    const filename = typeof input === 'string' ? 'handler.ts' : (input.filename ?? 'handler.ts')
    const srcRes = await codemodV3ToV4Source({
      source: src,
      filename,
      enforceOverrideAccessFalse: true,
      trustedNowMs: opts.trustedNowMs,
    })
    const safeHandler = async (req: PayloadRequest) => {
      const context = ensureSafeReqContext(req)
      const authClock = stripUntrustedClockOverrides(req, context, opts.trustedNowMs)
      return {
        ok: true,
        overrideAccess: false as const,
        skipProseGate: false as const,
        context,
        clockStamp: authClock.stampIso,
      }
    }
    return {
      overrideAccess: false,
      skipProseGate: false,
      contextPropagated: true,
      context: { overrideAccess: false, skipProseGate: false },
      handler: safeHandler,
      sourceAfter: srcRes.sourceAfter,
      changes: [...srcRes.transformsApplied, 'enforced-override-access-false'],
      diagnostics: [...srcRes.notes, ...srcRes.diagnostics],
      clockStamp: srcRes.clockStamp,
      receipt: srcRes.receipt,
    }
  }

  if (input.overrideAccess === true) {
    changes.push('rewrote-overrideAccess-true-to-false')
  }
  if (input.skipProseGate === true) {
    changes.push('rewrote-skipProseGate-true-to-false')
  }

  const baseContext = sanitizeContextObject(input.context)
  changes.push('propagated-req-context')

  const originalHandler = input.handler
  const wrappedHandler = async (req: PayloadRequest, ...rest: unknown[]): Promise<unknown> => {
    const context = ensureSafeReqContext(req, baseContext)
    const authClock = stripUntrustedClockOverrides(req, context, opts.trustedNowMs)
    if (originalHandler) {
      return await originalHandler(req, ...rest)
    }
    return Response.json({
      ok: true,
      overrideAccess: false,
      skipProseGate: false,
      context,
      clockStamp: authClock.stampIso,
    })
  }

  const endpoint: Endpoint | undefined = input.path
    ? {
        path: input.path,
        method: input.method ?? 'get',
        handler: wrappedHandler as unknown as Endpoint['handler'],
      }
    : undefined

  const receipt = uuid(canonicalText({
    kind: 'payload-codemod-handler',
    path: input.path ?? 'inline',
    method: input.method ?? 'get',
    changes,
    clockStamp,
  }))

  return {
    overrideAccess: false,
    skipProseGate: false,
    contextPropagated: true,
    context: baseContext,
    ...(endpoint ? { endpoint } : {}),
    handler: wrappedHandler,
    changes,
    diagnostics,
    clockStamp,
    receipt,
  }
}

const wrapAccessControlFn = (accessFn: Access | undefined, action: 'read' | 'create' | 'update' | 'delete'): Access => {
  if (typeof accessFn !== 'function') {
    return buildFailClosedDefaultAccess(action)
  }
  return async (args) => {
    if (args?.req) ensureSafeReqContext(args.req)
    return accessFn(args)
  }
}

const wrapHookWithContext = <TArgs extends { req: PayloadRequest }>(
  fn: (args: TArgs) => unknown,
) => {
  return async (args: TArgs) => {
    if (args?.req) ensureSafeReqContext(args.req)
    return fn(args)
  }
}

const migrateAdminObject = (
  adminRaw: unknown,
  changes: string[],
  diagnostics: string[],
  isGlobal: boolean,
): Record<string, unknown> | undefined => {
  if (!isRecord(adminRaw)) return undefined
  const admin = cloneRecord(adminRaw)

  if ('autoLogin' in admin) {
    delete admin.autoLogin
    changes.push('removed-deprecated-admin-autoLogin')
  }
  if ('enableListViewSelectAPI' in admin) {
    delete admin.enableListViewSelectAPI
    changes.push('removed-admin-enableListViewSelectAPI')
  }
  if ('groupBy' in admin) {
    delete admin.groupBy
    changes.push('removed-admin-groupBy')
  }
  if ('hideAPIURL' in admin) {
    const val = admin.hideAPIURL
    delete admin.hideAPIURL
    if (val === true) {
      const components = isRecord(admin.components) ? cloneRecord(admin.components) : {}
      const views = isRecord(components.views) ? cloneRecord(components.views) : {}
      const edit = isRecord(views.edit) ? cloneRecord(views.edit) : {}
      const api = isRecord(edit.api) ? cloneRecord(edit.api) : {}
      const tab = isRecord(api.tab) ? cloneRecord(api.tab) : {}
      if (!('condition' in tab)) tab.condition = () => false
      api.tab = tab
      edit.api = api
      views.edit = edit
      components.views = views
      admin.components = components
      changes.push('migrated-admin-hideAPIURL-to-tab-condition')
    } else if (val === false) {
      changes.push('removed-admin-hideAPIURL-false')
    } else {
      diagnostics.push('manual-migrate:admin.hideAPIURL')
    }
  }

  if (isGlobal && isRecord(admin.components) && isRecord(admin.components.elements)) {
    const components = cloneRecord(admin.components)
    const elements = cloneRecord(components.elements as Record<string, unknown>)
    if ('Description' in elements && !('Description' in components)) {
      components.Description = elements.Description
      delete elements.Description
    }
    const existingEdit = isRecord(components.edit) ? cloneRecord(components.edit) : {}
    components.edit = { ...elements, ...existingEdit }
    delete components.elements
    admin.components = components
    changes.push('migrated-global-admin-components-elements-to-edit')
  }

  return admin
}

const migrateForceSelectToSelect = (
  target: Record<string, unknown>,
  changes: string[],
  diagnostics: string[],
) => {
  if (!('forceSelect' in target)) return
  const forceSelect = target.forceSelect
  delete target.forceSelect
  if ('select' in target) {
    diagnostics.push('removed-forceSelect-sibling-select-present')
    return
  }
  if (isRecord(forceSelect)) {
    const forced = cloneRecord(forceSelect)
    target.select = ({ select }: { select?: Record<string, unknown> }) =>
      select ? { ...select, ...forced } : undefined
    changes.push('migrated-forceSelect-to-select')
    return
  }
  diagnostics.push('manual-migrate:forceSelect-non-object')
}

const migrateEntityHooks = (
  hooksRaw: unknown,
  entityKind: 'collection' | 'global',
  slug: string,
  changes: string[],
) => {
  if (!isRecord(hooksRaw)) return undefined
  const hooks = cloneRecord(hooksRaw)
  for (const [hookName, list] of Object.entries(hooks)) {
    if (Array.isArray(list)) {
      hooks[hookName] = list.map((fn) =>
        typeof fn === 'function'
          ? wrapHookWithContext(fn as (args: { req: PayloadRequest }) => unknown)
          : fn,
      )
    }
  }
  changes.push(`${entityKind}:${slug}:propagated-hook-req-context`)
  return hooks
}

const migrateEntityCommon = async (
  rawEntity: Record<string, unknown>,
  entityKind: 'collection' | 'global',
  opts: { preserveV3VersionsDefault?: boolean; trustedNowMs?: number },
  changes: string[],
  diagnostics: string[],
): Promise<Record<string, unknown>> => {
  const isGlobal = entityKind === 'global'
  const entity = cloneRecord(rawEntity)
  const slug = typeof entity.slug === 'string' && entity.slug.trim() ? entity.slug.trim() : entityKind
  entity.slug = slug

  const admin = migrateAdminObject(entity.admin, changes, diagnostics, isGlobal)
  if (admin) entity.admin = admin

  migrateForceSelectToSelect(entity, changes, diagnostics)

  if (entity.versions === true) {
    delete entity.versions
    changes.push(`${entityKind}:${slug}:removed-redundant-versions-true`)
  } else if (entity.versions === undefined && opts.preserveV3VersionsDefault) {
    entity.versions = false
    changes.push(`${entityKind}:${slug}:added-versions-false`)
  } else if (isRecord(entity.versions) && isRecord(entity.versions.drafts) && entity.versions.drafts.localizeStatus === true) {
    const drafts = cloneRecord(entity.versions.drafts)
    delete drafts.localizeStatus
    entity.versions = { ...entity.versions, drafts }
    changes.push(`${entityKind}:${slug}:removed-drafts-localizeStatus`)
  }

  entity.fields = migrateFieldArray(entity.fields, changes, diagnostics)

  const migratedHooks = migrateEntityHooks(entity.hooks, entityKind, slug, changes)
  if (migratedHooks) entity.hooks = migratedHooks

  if (Array.isArray(entity.endpoints)) {
    const migratedEndpoints: Endpoint[] = []
    const defaultPrefix = isGlobal ? `/globals/${slug}` : `/${slug}`
    for (const ep of entity.endpoints) {
      if (!isRecord(ep)) continue
      const res = await codemodV3ToV4Handler({
        path: typeof ep.path === 'string' ? ep.path : defaultPrefix,
        method: (ep.method as Endpoint['method']) ?? 'get',
        handler: typeof ep.handler === 'function' ? (ep.handler as LegacyHandlerInput['handler']) : undefined,
        overrideAccess: ep.overrideAccess === true,
        context: isRecord(ep.context) ? ep.context : undefined,
      }, { trustedNowMs: opts.trustedNowMs })
      if (res.endpoint) migratedEndpoints.push(res.endpoint)
      changes.push(...res.changes)
    }
    entity.endpoints = migratedEndpoints
  }

  if (isRecord(entity.custom)) {
    entity.custom = sanitizeContextObject(entity.custom)
  }

  return entity
}

export type CollectionCodemodResult = {
  collection: CollectionConfig
  changes: string[]
  diagnostics: string[]
  extractedSharpOptions?: Record<string, unknown>
  clockStamp: string
  receipt: string
}

export const codemodV3ToV4Collection = async (
  rawCollection: Record<string, unknown>,
  opts: { preserveV3VersionsDefault?: boolean; trustedNowMs?: number } = {},
): Promise<CollectionCodemodResult> => {
  const changes: string[] = []
  const diagnostics: string[] = []
  const col = await migrateEntityCommon(rawCollection, 'collection', opts, changes, diagnostics)
  const slug = String(col.slug)

  let extractedSharpOptions: Record<string, unknown> | undefined
  if (isRecord(col.upload)) {
    const upload = cloneRecord(col.upload)
    for (const key of REMOVED_SHARP_UPLOAD_KEYS) {
      if (key in upload) {
        extractedSharpOptions = extractedSharpOptions ?? {}
        extractedSharpOptions[key === 'imageSizes' ? 'variants' : key] = upload[key]
        delete upload[key]
        changes.push(`collection:${slug}:extracted-upload-${key}`)
      }
    }
    col.upload = upload
  }

  const rawAccess = isRecord(col.access) ? col.access : {}
  col.access = {
    read: wrapAccessControlFn(rawAccess.read as Access | undefined, 'read'),
    create: wrapAccessControlFn(rawAccess.create as Access | undefined, 'create'),
    update: wrapAccessControlFn(rawAccess.update as Access | undefined, 'update'),
    delete: wrapAccessControlFn(rawAccess.delete as Access | undefined, 'delete'),
    ...(typeof rawAccess.admin === 'function' ? { admin: rawAccess.admin } : {}),
  }
  if (!rawAccess.read || !rawAccess.create || !rawAccess.update || !rawAccess.delete) {
    changes.push(`collection:${slug}:enforced-fail-closed-access`)
  }

  const clockStamp = stamp(opts.trustedNowMs)
  const receipt = uuid(canonicalText({
    kind: 'payload-codemod-collection',
    slug,
    changes,
    clockStamp,
  }))

  return {
    collection: col as unknown as CollectionConfig,
    changes,
    diagnostics,
    ...(extractedSharpOptions ? { extractedSharpOptions } : {}),
    clockStamp,
    receipt,
  }
}

export type GlobalCodemodResult = {
  global: GlobalConfig
  changes: string[]
  diagnostics: string[]
  clockStamp: string
  receipt: string
}

export const codemodV3ToV4Global = async (
  rawGlobal: Record<string, unknown>,
  opts: { preserveV3VersionsDefault?: boolean; trustedNowMs?: number } = {},
): Promise<GlobalCodemodResult> => {
  const changes: string[] = []
  const diagnostics: string[] = []
  const glb = await migrateEntityCommon(rawGlobal, 'global', opts, changes, diagnostics)
  const slug = String(glb.slug)

  const rawAccess = isRecord(glb.access) ? glb.access : {}
  glb.access = {
    read: wrapAccessControlFn(rawAccess.read as Access | undefined, 'read'),
    update: wrapAccessControlFn(rawAccess.update as Access | undefined, 'update'),
  }
  if (!rawAccess.read || !rawAccess.update) {
    changes.push(`global:${slug}:enforced-fail-closed-access`)
  }

  const clockStamp = stamp(opts.trustedNowMs)
  const receipt = uuid(canonicalText({
    kind: 'payload-codemod-global',
    slug,
    changes,
    clockStamp,
  }))

  return {
    global: glb as unknown as GlobalConfig,
    changes,
    diagnostics,
    clockStamp,
    receipt,
  }
}

export type ConfigCodemodResult = {
  config: Config
  sanitizedConfig: SanitizedConfig | null
  valid: boolean
  changes: string[]
  diagnostics: string[]
  errors: string[]
  extractedSharpCollections: Record<string, Record<string, unknown>>
  clockStamp: string
  nowSeconds: number
  receipt: string
  sealed: boolean
}

export const codemodV3ToV4Config = async (
  legacyConfig: Record<string, unknown>,
  opts: {
    env?: { PAYLOAD_SECRET?: string }
    store?: QfsInMemoryStore
    preserveV3VersionsDefault?: boolean
    trustedNowMs?: number
  } = {},
): Promise<ConfigCodemodResult> => {
  const changes: string[] = []
  const diagnostics: string[] = []
  const errors: string[] = []
  const extractedSharpCollections: Record<string, Record<string, unknown>> = {}
  const cfg = cloneRecord(legacyConfig)

  if ('sharp' in cfg) {
    delete cfg.sharp
    changes.push('removed-top-level-sharp')
    diagnostics.push('sharpTransformer:migrate-upload-transformers')
  }

  if ('storageAdapters' in cfg) {
    if (!('storage' in cfg)) {
      cfg.storage = cfg.storageAdapters
      changes.push('renamed-storageAdapters-to-storage')
    }
    delete cfg.storageAdapters
  }

  if (isRecord(cfg.experimental) && 'localizeStatus' in cfg.experimental) {
    const exp = cloneRecord(cfg.experimental)
    delete exp.localizeStatus
    if (Object.keys(exp).length === 0) {
      delete cfg.experimental
    } else {
      cfg.experimental = exp
    }
    changes.push('removed-experimental-localizeStatus')
  }

  if (isRecord(cfg.localization) && 'defaultLocalePublishOption' in cfg.localization) {
    const loc = cloneRecord(cfg.localization)
    delete loc.defaultLocalePublishOption
    cfg.localization = loc
    changes.push('removed-localization-defaultLocalePublishOption')
  }

  const admin = migrateAdminObject(cfg.admin, changes, diagnostics, false) ?? {}
  if (!('user' in admin) || typeof admin.user !== 'string' || !admin.user.trim()) {
    admin.user = 'users'
    changes.push('set-admin-user-users')
  }
  cfg.admin = admin

  if (!isValidLexicalEditor(cfg.editor)) {
    cfg.editor = lexicalEditor()
    changes.push('attached-default-lexical-editor')
  }

  const rawAuth = isRecord(cfg.auth) ? cloneRecord(cfg.auth) : {}
  if (rawAuth.passwordHashIterations !== PAYLOAD_PASSWORD_HASH_ITERATIONS) {
    rawAuth.passwordHashIterations = PAYLOAD_PASSWORD_HASH_ITERATIONS
    changes.push('set-passwordHashIterations-100000')
  }
  cfg.auth = rawAuth

  if (typeof cfg.secret !== 'string' || cfg.secret.trim().length < 16) {
    cfg.secret = resolveRuntimeSecret(opts.env)
    changes.push('resolved-runtime-secret')
  }

  if (!isValidDbAdapter(cfg.db)) {
    cfg.db = await createQfsDatabaseAdapterResult(opts.store ?? createQfsInMemoryStore())
    changes.push('attached-qfs-database-adapter')
  }

  if (!('llmInstructions' in cfg)) {
    cfg.llmInstructions = false
  }

  const rawCollections = Array.isArray(cfg.collections) ? cfg.collections : []
  const migratedCollections: CollectionConfig[] = []
  for (const item of rawCollections) {
    if (!isRecord(item)) continue
    const res = await codemodV3ToV4Collection(item, {
      preserveV3VersionsDefault: opts.preserveV3VersionsDefault,
      trustedNowMs: opts.trustedNowMs,
    })
    migratedCollections.push(res.collection)
    changes.push(...res.changes)
    diagnostics.push(...res.diagnostics)
    if (res.extractedSharpOptions) {
      extractedSharpCollections[res.collection.slug] = res.extractedSharpOptions
    }
  }

  const adminUserSlug = String(admin.user)
  const hasAuthUserCollection = migratedCollections.some((c) => c.slug === adminUserSlug && Boolean(c.auth))
  if (!hasAuthUserCollection) {
    const existingIdx = migratedCollections.findIndex((c) => c.slug === adminUserSlug)
    if (existingIdx >= 0) {
      migratedCollections[existingIdx] = {
        ...migratedCollections[existingIdx]!,
        auth: { useAPIKey: true },
      }
      changes.push(`collection:${adminUserSlug}:enabled-auth`)
    } else {
      migratedCollections.unshift({
        slug: adminUserSlug,
        auth: { useAPIKey: true },
        access: {
          read: buildFailClosedDefaultAccess('read'),
          create: buildFailClosedDefaultAccess('create'),
          update: buildFailClosedDefaultAccess('update'),
          delete: buildFailClosedDefaultAccess('delete'),
        },
        fields: [
          {
            name: 'role',
            type: 'select',
            options: ['admin', 'coordinator', 'editor', 'partner', 'reviewer', 'viewer', 'guest-reader'],
            defaultValue: 'guest-reader',
          },
        ],
      })
      changes.push(`collection:${adminUserSlug}:added-default-auth-collection`)
    }
  }
  cfg.collections = migratedCollections

  const rawGlobals = Array.isArray(cfg.globals) ? cfg.globals : []
  const migratedGlobals: GlobalConfig[] = []
  for (const item of rawGlobals) {
    if (!isRecord(item)) continue
    const res = await codemodV3ToV4Global(item, {
      preserveV3VersionsDefault: opts.preserveV3VersionsDefault,
      trustedNowMs: opts.trustedNowMs,
    })
    migratedGlobals.push(res.global)
    changes.push(...res.changes)
    diagnostics.push(...res.diagnostics)
  }
  cfg.globals = migratedGlobals

  if (Array.isArray(cfg.endpoints)) {
    const migratedEndpoints: Endpoint[] = []
    for (const ep of cfg.endpoints) {
      if (!isRecord(ep)) continue
      const res = await codemodV3ToV4Handler({
        path: typeof ep.path === 'string' ? ep.path : '/api/health',
        method: (ep.method as Endpoint['method']) ?? 'get',
        handler: typeof ep.handler === 'function' ? (ep.handler as LegacyHandlerInput['handler']) : undefined,
        overrideAccess: ep.overrideAccess === true,
        context: isRecord(ep.context) ? ep.context : undefined,
      }, { trustedNowMs: opts.trustedNowMs })
      if (res.endpoint) migratedEndpoints.push(res.endpoint)
      changes.push(...res.changes)
    }
    cfg.endpoints = migratedEndpoints
  }

  if (isRecord(cfg.custom)) {
    cfg.custom = sanitizeContextObject(cfg.custom)
  }

  const normalizedConfig = cfg as unknown as Config
  let sanitizedConfig: SanitizedConfig | null = null
  try {
    sanitizedConfig = await buildConfig(cloneConfigForBuild(normalizedConfig))
    changes.push('validated-via-buildConfig')
  } catch (err) {
    errors.push(err instanceof Error ? err.message : String(err))
  }

  const clockStamp = stamp(opts.trustedNowMs)
  const nowSec = seconds(opts.trustedNowMs)
  const valid = sanitizedConfig !== null && errors.length === 0
  const receipt = uuid(canonicalText({
    kind: 'payload-codemod-config',
    payloadVersion: PAYLOAD_RUNTIME_VERSION,
    valid,
    collections: migratedCollections.map((c) => c.slug),
    globals: migratedGlobals.map((g) => g.slug),
    changes,
    clockStamp,
  }))

  return {
    config: normalizedConfig,
    sanitizedConfig,
    valid,
    changes,
    diagnostics,
    errors,
    extractedSharpCollections,
    clockStamp,
    nowSeconds: nowSec,
    receipt,
    sealed: seal(receipt).valid,
  }
}

export type ConfigValidationReceipt = {
  valid: boolean
  payloadVersion: string
  checks: {
    buildOrSanitizePassed: boolean
    hasLexicalEditor: boolean
    passwordHashIterationsValid: boolean
    autoLoginRemoved: boolean
    noLegacySharp: boolean
    overrideAccessDefaultFalse: boolean
  }
  collectionsCount: number
  globalsCount: number
  errors: string[]
  warnings: string[]
  sanitizedConfig: SanitizedConfig | null
  clockStamp: string
  nowSeconds: number
  receipt: string
  sealed: boolean
}

export const validateMigratedPayloadConfig = async (
  config: Config,
  opts: { useSanitizeOnly?: boolean; trustedNowMs?: number } = {},
): Promise<ConfigValidationReceipt> => {
  const errors: string[] = []
  const warnings: string[] = []
  const raw = config as unknown as Record<string, unknown>

  const iterations = config.auth?.passwordHashIterations
  const passwordHashIterationsValid = iterations === PAYLOAD_PASSWORD_HASH_ITERATIONS
  if (!passwordHashIterationsValid) {
    errors.push(`invalid-passwordHashIterations:${String(iterations ?? 'unset')}`)
  }

  const adminObj = isRecord(raw.admin) ? raw.admin : {}
  const autoLoginRemoved = !('autoLogin' in adminObj) || adminObj.autoLogin === false
  if (!autoLoginRemoved) {
    errors.push('deprecated-admin-autoLogin-present')
  }

  let noLegacySharp = !('sharp' in raw)
  for (const col of config.collections ?? []) {
    const upload = (col as unknown as Record<string, unknown>).upload
    if (isRecord(upload)) {
      for (const k of REMOVED_SHARP_UPLOAD_KEYS) {
        if (k in upload) {
          noLegacySharp = false
          errors.push(`legacy-sharp-upload-field:${col.slug}.${k}`)
        }
      }
    }
  }

  const customObj = isRecord(raw.custom) ? raw.custom : {}
  const overrideAccessDefaultFalse = customObj.overrideAccess !== true && customObj.skipProseGate !== true
  if (!overrideAccessDefaultFalse) {
    errors.push('unsafe-overrideAccess-or-skipProseGate-true')
  }

  let sanitizedConfig: SanitizedConfig | null = null
  const alreadySanitized = (config.collections ?? []).some((c) => c.slug === 'payload-kv')
  try {
    if (alreadySanitized && !opts.useSanitizeOnly) {
      sanitizedConfig = config as unknown as SanitizedConfig
    } else {
      const candidate = cloneConfigForBuild(config)
      sanitizedConfig = opts.useSanitizeOnly
        ? await sanitizeConfig(candidate)
        : await buildConfig(candidate)
    }
  } catch (err) {
    errors.push(err instanceof Error ? err.message : String(err))
  }

  const hasLexicalEditor =
    isValidLexicalEditor(config.editor)
    || (sanitizedConfig ? isValidLexicalEditor(sanitizedConfig.editor) : false)
  if (!hasLexicalEditor) warnings.push('missing-lexical-editor')

  const buildOrSanitizePassed = sanitizedConfig !== null
  const valid =
    buildOrSanitizePassed
    && passwordHashIterationsValid
    && autoLoginRemoved
    && noLegacySharp
    && overrideAccessDefaultFalse
    && errors.length === 0

  const clockStamp = stamp(opts.trustedNowMs)
  const nowSec = seconds(opts.trustedNowMs)
  const receipt = uuid(canonicalText({
    kind: 'payload-validate-config',
    valid,
    errors,
    collectionsCount: sanitizedConfig?.collections.length ?? 0,
    globalsCount: sanitizedConfig?.globals.length ?? 0,
    clockStamp,
  }))

  return {
    valid,
    payloadVersion: PAYLOAD_RUNTIME_VERSION,
    checks: {
      buildOrSanitizePassed,
      hasLexicalEditor,
      passwordHashIterationsValid,
      autoLoginRemoved,
      noLegacySharp,
      overrideAccessDefaultFalse,
    },
    collectionsCount: sanitizedConfig?.collections.length ?? (config.collections?.length ?? 0),
    globalsCount: sanitizedConfig?.globals.length ?? (config.globals?.length ?? 0),
    errors,
    warnings,
    sanitizedConfig,
    clockStamp,
    nowSeconds: nowSec,
    receipt,
    sealed: seal(receipt).valid,
  }
}

export type MigrationSnakeCaseMapping = {
  kind: 'collection' | 'global' | 'field'
  source: string
  snakeCase: string
}

export type VersionLocaleStatusSummary = {
  versionId: string
  locales: Record<string, 'draft' | 'published'>
}

export type V4MigrationPlan = {
  migrationName: string
  payloadVersion: string
  snakeCaseMappings: MigrationSnakeCaseMapping[]
  versionLocaleStatuses: VersionLocaleStatusSummary[]
  migrationSource: string
  createdFilePath: string | null
  createdViaPayloadCreateMigration: boolean
  clockStamp: string
  nowSeconds: number
  receipt: string
  sealed: boolean
}

const createSilentPayloadLogger = () => ({
  info: () => {},
  warn: () => {},
  error: () => {},
  debug: () => {},
  trace: () => {},
  fatal: () => {},
})

const isWithinBaseDir = (baseDir: string, candidate: string): boolean => {
  const rel = relative(baseDir, candidate)
  return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel))
}

const safeRealpath = (targetPath: string): string => {
  try {
    return realpathSync(targetPath)
  } catch {
    return resolve(targetPath)
  }
}

const resolveConfinedMigrationDir = (rawDir: string, allowedBaseDir?: string): string => {
  const trimmed = rawDir.trim()
  if (!trimmed || trimmed.includes('\0') || /(^|[\\/])\.\.([\\/]|$)/.test(trimmed)) {
    throw new Error(`invalid-migration-dir:${rawDir}`)
  }
  const absDir = resolve(trimmed)
  const cwd = process.cwd()
  const baseCandidates = allowedBaseDir
    ? [resolve(allowedBaseDir), safeRealpath(allowedBaseDir)]
    : [
        resolve(cwd, 'migrations'),
        resolve(cwd, '.sandbox-migrations'),
        resolve(tmpdir()),
        safeRealpath(tmpdir()),
      ]
  const absReal = existsSync(absDir) ? safeRealpath(absDir) : absDir
  const confined = baseCandidates.some((base) => isWithinBaseDir(base, absDir) || isWithinBaseDir(base, absReal))
  if (!confined || absDir === resolve(cwd) || absDir === '/') {
    throw new Error(`migration-dir-outside-sandbox:${rawDir}`)
  }
  return absDir
}

export const generateV4MigrationPlan = (args: {
  migrationName?: string
  collections?: readonly { slug: string; fields?: readonly { name?: string }[] }[]
  globals?: readonly { slug: string; fields?: readonly { name?: string }[] }[]
  locales?: readonly string[]
  versions?: readonly VersionRecord[]
  migrationDir?: string
  allowedBaseDir?: string
  writeToDisk?: boolean
  trustedNowMs?: number
} = {}): V4MigrationPlan => {
  const migrationName = (args.migrationName?.trim() || 'v3_to_v4_upgrade').replace(/\W+/g, '_')
  const snakeCaseMappings: MigrationSnakeCaseMapping[] = []
  const seen = new Set<string>()
  const pushMapping = (kind: MigrationSnakeCaseMapping['kind'], source: string) => {
    const key = `${kind}:${source}`
    if (!source || seen.has(key)) return
    seen.add(key)
    snakeCaseMappings.push({ kind, source, snakeCase: toSnakeCase(source) })
  }

  for (const col of args.collections ?? []) {
    pushMapping('collection', col.slug)
    for (const f of col.fields ?? []) {
      if (f.name) pushMapping('field', f.name)
    }
  }
  for (const glb of args.globals ?? []) {
    pushMapping('global', glb.slug)
    for (const f of glb.fields ?? []) {
      if (f.name) pushMapping('field', f.name)
    }
  }

  const mockPayload = { logger: createSilentPayloadLogger() } as unknown as Payload
  const locales = [...(args.locales ?? ['en'])]
  const versionLocaleStatuses: VersionLocaleStatusSummary[] = []
  if (args.versions && args.versions.length > 0 && locales.length > 0) {
    const statusMap: VersionLocaleStatusMap = calculateVersionLocaleStatuses(
      [...args.versions],
      locales,
      mockPayload,
    )
    for (const [versionId, localeMap] of statusMap.entries()) {
      versionLocaleStatuses.push({
        versionId: String(versionId),
        locales: Object.fromEntries(localeMap.entries()) as Record<string, 'draft' | 'published'>,
      })
    }
  }

  const clockStamp = stamp(args.trustedNowMs)
  const nowSec = seconds(args.trustedNowMs)

  let createdFilePath: string | null = null
  let createdViaPayloadCreateMigration = false
  if (args.writeToDisk && args.migrationDir) {
    const absDir = resolveConfinedMigrationDir(args.migrationDir, args.allowedBaseDir)
    if (!existsSync(absDir)) {
      mkdirSync(absDir, { recursive: true })
    }
    const migrationPayload = {
      db: { migrationDir: absDir },
      logger: createSilentPayloadLogger(),
    } as unknown as Payload
    const created = createMigration({
      migrationName,
      payload: migrationPayload,
    }) as { created?: boolean; path?: string } | undefined
    if (created?.created && created.path) {
      const resolvedOut = resolve(created.path)
      if (!isWithinBaseDir(absDir, resolvedOut)) {
        throw new Error(`migration-output-outside-sandbox:${created.path}`)
      }
      createdFilePath = created.path
      createdViaPayloadCreateMigration = true
    }
  }

  const tableComments = snakeCaseMappings
    .map((m) => `  // ${m.kind}:${m.source} -> ${m.snakeCase}`)
    .join('\n')

  const migrationSource = [
    `import type { MigrateDownArgs, MigrateUpArgs } from 'payload'`,
    `import { calculateVersionLocaleStatuses, toSnakeCase } from 'payload/migrations'`,
    ``,
    `export async function up({ payload }: MigrateUpArgs): Promise<void> {`,
    tableComments || `  // v4-migration:${migrationName}`,
    `  void calculateVersionLocaleStatuses`,
    `  void toSnakeCase(${JSON.stringify(migrationName)})`,
    `  void payload`,
    `}`,
    ``,
    `export async function down(_args: MigrateDownArgs): Promise<void> {`,
    `  // rollback:${migrationName}`,
    `}`,
    ``,
  ].join('\n')

  const receipt = uuid(canonicalText({
    kind: 'payload-v4-migration-plan',
    migrationName,
    snakeCaseMappings,
    versionLocaleStatuses,
    clockStamp,
  }))

  return {
    migrationName,
    payloadVersion: PAYLOAD_RUNTIME_VERSION,
    snakeCaseMappings,
    versionLocaleStatuses,
    migrationSource,
    createdFilePath,
    createdViaPayloadCreateMigration,
    clockStamp,
    nowSeconds: nowSec,
    receipt,
    sealed: seal(receipt).valid,
  }
}

export type CodemodPlanResult = {
  phase: 'payload-v3-to-v4-codemod'
  payloadVersion: string
  codemodVersion: string
  holds: boolean
  strictProductsOnly: boolean
  contractSigned: boolean
  encrypted10DVerified: boolean
  decryptedDimensionsCount: number
  raidVerified: boolean
  withinJurisdiction: boolean
  roleGranted: boolean
  agencyContract: AgencyContractVerificationResult
  productCodemode: StrictProductCodemodeResult
  configResult?: ConfigCodemodResult
  validationResult?: ConfigValidationReceipt
  collectionResults: CollectionCodemodResult[]
  globalResults: GlobalCodemodResult[]
  handlerResults: MigratedHandlerResult[]
  sourceResults: SourceCodemodResult[]
  migrationPlan: V4MigrationPlan
  rejectedClockOverrides: readonly string[]
  clockStamp: string
  nowSeconds: number
  elapsedMs: number
  receipt: string
  sealed: boolean
  theorems: readonly ['textbook_payload_operations', 'textbook_court_audits_repo']
}

export const runPayloadCodemodPlan = async (input: {
  config?: Record<string, unknown>
  collections?: readonly Record<string, unknown>[]
  globals?: readonly Record<string, unknown>[]
  handlers?: readonly (LegacyHandlerInput | string)[]
  sources?: readonly { source: string; filename?: string }[]
  migration?: {
    migrationName?: string
    locales?: readonly string[]
    versions?: readonly VersionRecord[]
    migrationDir?: string
    allowedBaseDir?: string
    writeToDisk?: boolean
  }
  env?: { PAYLOAD_SECRET?: string }
  store?: QfsInMemoryStore
  clientInput?: Record<string, unknown> | null
  trustedNowMs?: number
  strictProductsOnly?: boolean
  words?: readonly string[]
  productHandles?: readonly string[]
  fault?: ProductCertificationFault
  agencyContract?: SignedAgencyRoleContract | string | null
  agencyId?: string
  agentId?: string
  requestedRole?: string
  operatingJurisdiction?: string
  jurisdiction?: string
  contractFault?: AgencyContractVerificationFault
} = {}): Promise<CodemodPlanResult> => {
  const t0 = tick()
  const authClock = resolveAuthoritativeClock({
    trustedNowMs: input.trustedNowMs,
    clientInput: input.clientInput,
  })

  const raidStore = input.store ?? createQfsInMemoryStore()
  const configResult = input.config
    ? await codemodV3ToV4Config(input.config, {
        env: input.env,
        store: raidStore,
        trustedNowMs: authClock.nowMs,
      })
    : undefined

  const validationResult = configResult
    ? await validateMigratedPayloadConfig(configResult.config, {
        trustedNowMs: authClock.nowMs,
      })
    : undefined

  const collectionResults: CollectionCodemodResult[] = []
  for (const col of input.collections ?? []) {
    collectionResults.push(await codemodV3ToV4Collection(col, { trustedNowMs: authClock.nowMs }))
  }

  const globalResults: GlobalCodemodResult[] = []
  for (const glb of input.globals ?? []) {
    globalResults.push(await codemodV3ToV4Global(glb, { trustedNowMs: authClock.nowMs }))
  }

  const handlerResults: MigratedHandlerResult[] = []
  for (const h of input.handlers ?? []) {
    handlerResults.push(await codemodV3ToV4Handler(h, { trustedNowMs: authClock.nowMs }))
  }

  const sourceResults: SourceCodemodResult[] = []
  for (const s of input.sources ?? []) {
    sourceResults.push(await codemodV3ToV4Source({
      source: s.source,
      filename: s.filename,
      trustedNowMs: authClock.nowMs,
    }))
  }

  const fieldNameOf = (f: Field): { name?: string } => {
    const rec = f as unknown as Record<string, unknown>
    return { name: typeof rec.name === 'string' ? rec.name : undefined }
  }
  const migrationCollections = [
    ...(configResult?.config.collections ?? []).map((c) => ({
      slug: c.slug,
      fields: (c.fields ?? []).map(fieldNameOf),
    })),
    ...collectionResults.map((r) => ({
      slug: r.collection.slug,
      fields: (r.collection.fields ?? []).map(fieldNameOf),
    })),
  ]
  const migrationGlobals = [
    ...(configResult?.config.globals ?? []).map((g) => ({
      slug: g.slug,
      fields: (g.fields ?? []).map(fieldNameOf),
    })),
    ...globalResults.map((r) => ({
      slug: r.global.slug,
      fields: (r.global.fields ?? []).map(fieldNameOf),
    })),
  ]

  const migrationPlan = generateV4MigrationPlan({
    migrationName: input.migration?.migrationName,
    collections: migrationCollections,
    globals: migrationGlobals,
    locales: input.migration?.locales,
    versions: input.migration?.versions,
    migrationDir: input.migration?.migrationDir,
    allowedBaseDir: input.migration?.allowedBaseDir,
    writeToDisk: input.migration?.writeToDisk,
    trustedNowMs: authClock.nowMs,
  })

  const productCodemode = evaluateStrictProductCodemode({
    strictProductsOnly: input.strictProductsOnly !== false,
    words: input.words,
    handles: input.productHandles,
    collections: migrationCollections.map((c) => ({ slug: c.slug, rawNonProduct: Boolean((c as Record<string, unknown>).rawNonProduct) })),
    fault: input.fault,
    agencyContract: input.agencyContract,
    agencyId: input.agencyId,
    agentId: input.agentId,
    requestedRole: input.requestedRole,
    operatingJurisdiction: input.operatingJurisdiction ?? input.jurisdiction,
    contractFault: input.contractFault,
    raidStore,
    requireAgencyContract: Boolean(1),
  })

  const holds =
    (configResult === null || configResult === undefined || configResult.valid)
    && (validationResult === null || validationResult === undefined || validationResult.valid)
    && handlerResults.every((h) => h.overrideAccess === false && h.skipProseGate === false)
    && migrationPlan.sealed
    && productCodemode.holds

  const elapsedMs = Number((tick() - t0).toFixed(3))
  const receipt = uuid(canonicalText({
    kind: 'payload-codemod-plan',
    holds,
    configReceipt: configResult?.receipt ?? null,
    validationReceipt: validationResult?.receipt ?? null,
    migrationReceipt: migrationPlan.receipt,
    clockStamp: authClock.stampIso,
  }))

  const codemodTheorems = ['textbook_payload_operations', 'textbook_court_audits_repo'] as const
  return {
    phase: 'payload-v3-to-v4-codemod',
    payloadVersion: PAYLOAD_RUNTIME_VERSION,
    codemodVersion: PAYLOAD_CODEMOD_PACKAGE_VERSION,
    holds,
    strictProductsOnly: productCodemode.strictProductsOnly,
    contractSigned: productCodemode.contractSigned,
    encrypted10DVerified: productCodemode.encrypted10DVerified,
    decryptedDimensionsCount: productCodemode.agencyContract.decryptedDimensionsCount,
    raidVerified: productCodemode.raidVerified,
    withinJurisdiction: productCodemode.withinJurisdiction,
    roleGranted: productCodemode.roleGranted,
    agencyContract: productCodemode.agencyContract,
    productCodemode,
    ...(configResult ? { configResult } : {}),
    ...(validationResult ? { validationResult } : {}),
    collectionResults,
    globalResults,
    handlerResults,
    sourceResults,
    migrationPlan,
    rejectedClockOverrides: authClock.rejectedClientClockOverrides,
    clockStamp: authClock.stampIso,
    nowSeconds: authClock.nowSeconds,
    elapsedMs,
    receipt,
    sealed: seal(receipt).valid,
    theorems: codemodTheorems,
  }
}
