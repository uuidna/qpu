import type { CollectionConfig, Config, Field, FieldAccess, GlobalConfig, PayloadRequest } from '../../../../../../../adapters/payload/index.ts'
import { canonicalText, uuid } from '../../../2/7/1/a/7/6/4/9/index.ts'
import { PLUGIN_MESH_PACKAGE_MAP, PLUGIN_MESH_STAGE_ORDER, type PluginMeshStageId } from '../../../4/5/8/2/8/f/3/f/index.ts'
import { THEOREMS } from '../../../3/f/0/e/7/a/6/f/index.ts'
import { OFFICIAL_PLUGINS } from '../../../d/e/a/3/e/d/e/1/index.ts'
import { SDK_COLLECTIONS, SDK_GLOBALS, type SdkGlobal } from '../../schema/index.ts'
import {
  ADMIN_ROLES_SET,
  DEFAULT_FAIL_CLOSED_ROLE,
  PAYLOAD_SANDBOX_ALLOWED_HOSTS,
  SECRET_MARKERS,
  WRITE_ROLES_SET,
  XSS_MARKERS,
  resolveActiveTenant,
  resolveAuthoritativeClock,
  resolveFailClosedRole,
  resolveOverrideAccess,
  resolvePluginOrigin,
  roleRank,
  type PayloadCollectionSlug,
  type RuntimeUser,
} from '../runtime/index.ts'
import type { AgentSuperpositionState } from '../torus/index.ts'
import {
  DIALECT_SPEECH_PROFILES,
  SUPPORTED_PAYLOAD_LOCALES,
  bindSpeechAndAnimation,
  resolveRequestLocale,
} from '../i18n/index.ts'
import { SHADCN_DESIGN } from '../../../3/3/f/b/b/6/0/1/index.ts'
import {
  PAYLOAD_UI_SHADCN_BOUNDARY,
  auditZeroManualOverrides,
  renderDesignTemplate,
  resolveDesignTemplate,
  simulateCreateAgent,
  type ShadcnAllStyle,
  type StrictDesignTemplate,
  type UiSdkBase,
  type UiSdkFramework,
} from '../../../shadcn/create/index.ts'

export {
  DEFAULT_FAIL_CLOSED_ROLE as ADMIN_FAIL_CLOSED_ROLE,
  PAYLOAD_SANDBOX_ALLOWED_HOSTS as ADMIN_ALLOWED_HOSTS,
} from '../runtime/index.ts'

export const ADMIN_UI_VERSION = '4.0.0-beta.14' as const
export const ADMIN_AUTOSAVE_INTERVAL_MS = 800 as const
export const ADMIN_MAX_VERSIONS_PER_DOC = 10 as const
export const ADMIN_IMPORT_MAP_FILE = ['src', 'quantum', 'uuid', 'programs', 'sdk', 'payload', 'admin', 'index.ts'].join('/')

export const QPU_PAYLOAD_ROUTES = {
  admin: '/admin',
  api: '/api',
  graphQL: '/api/graphql',
  graphQLPlayground: '/api/graphql-playground',
} as const

export const QPU_ADMIN_ROUTES = {
  account: '/account',
  createFirstUser: '/create-first-user',
  forgot: '/forgot',
  inactivity: '/logout-inactivity',
  login: '/login',
  logout: '/logout',
  reset: '/reset',
  unauthorized: '/unauthorized',
} as const

export type LivePreviewBreakpoint = {
  readonly name: 'mobile' | 'tablet' | 'desktop'
  readonly label: string
  readonly width: number
  readonly height: number
}

export const ADMIN_LIVE_PREVIEW_BREAKPOINTS: readonly LivePreviewBreakpoint[] = [
  { name: 'mobile', label: 'Mobile', width: 375, height: 667 },
  { name: 'tablet', label: 'Tablet', width: 768, height: 1024 },
  { name: 'desktop', label: 'Desktop', width: 1440, height: 900 },
] as const

export type AdminImportMapComponentKey =
  | 'theoremRoleWidget'
  | 'lexicalChatSearchCommandBar'
  | 'doubleTorusOctantNavigator'
  | 'rbacSandboxAuditLedger'
  | 'redirectShareManager'
  | 'pluginMeshMatrix'

export type AdminImportMapEntry = {
  readonly key: AdminImportMapComponentKey
  readonly exportName: string
  readonly path: string
  readonly slot: 'beforeDashboard' | 'afterDashboard' | 'actions' | 'Nav' | 'views'
  readonly minRole: 'guest-reader' | 'viewer' | 'editor' | 'coordinator' | 'admin'
  readonly mutating: boolean
}

export const QPU_ADMIN_IMPORT_MAP: readonly AdminImportMapEntry[] = [
  { key: 'theoremRoleWidget', exportName: 'TheoremRoleDashboardWidget', path: '@/qpu/admin#TheoremRoleDashboardWidget', slot: 'beforeDashboard', minRole: 'viewer', mutating: false },
  { key: 'lexicalChatSearchCommandBar', exportName: 'LexicalChatSearchCommandBar', path: '@/qpu/admin#LexicalChatSearchCommandBar', slot: 'actions', minRole: 'guest-reader', mutating: false },
  { key: 'doubleTorusOctantNavigator', exportName: 'DoubleTorusOctantNav', path: '@/qpu/admin#DoubleTorusOctantNav', slot: 'Nav', minRole: 'guest-reader', mutating: false },
  { key: 'rbacSandboxAuditLedger', exportName: 'RbacSandboxAuditLedgerWidget', path: '@/qpu/admin#RbacSandboxAuditLedgerWidget', slot: 'beforeDashboard', minRole: 'coordinator', mutating: true },
  { key: 'redirectShareManager', exportName: 'RedirectShareManagerAction', path: '@/qpu/admin#RedirectShareManagerAction', slot: 'actions', minRole: 'editor', mutating: true },
  { key: 'pluginMeshMatrix', exportName: 'PluginMeshMatrixWidget', path: '@/qpu/admin#PluginMeshMatrixWidget', slot: 'afterDashboard', minRole: 'viewer', mutating: false },
] as const

const ADMIN_ONLY_COLS = new Set<string>(['users', 'audit-events', 'exports', 'form-submissions'])
const RESTRICTED_COLS = new Set<string>(['users', 'audit-events', 'exports', 'form-submissions', 'tenants', 'teams', 'wallets'])
const READONLY_FIELDS = new Set<string>(['id', 'theorem', 'module', 'productId', 'uuid', 'clockStamp', 'auditHash', 'prevHash', 'octant'])
const SIDEBAR_FIELDS = new Set<string>(['_status', 'tenant', 'teamId', 'teamRole', 'status', 'theorem', 'module', 'productId', 'octant', 'role', 'referrerId', 'expiresAt', 'revoked'])
const PRIVILEGED_FIELDS = new Set<string>(['tenant', 'role', 'revoked', 'referrerId', 'expiresAt', 'apiKey'])
const THEOREM_SCOPE_FIELDS = new Set<string>(['theorem', 'module', 'productId', 'octant'])

const decodeSafe = (raw: string): { readonly decoded: string; readonly malformed: boolean } => {
  let cur = raw
  for (let i = 0; i < 4; i += 1) {
    try {
      const next = decodeURIComponent(cur)
      if (next === cur) return { decoded: cur, malformed: cur.includes('%') }
      cur = next
    } catch {
      return { decoded: cur, malformed: true }
    }
  }
  return { decoded: cur, malformed: cur.includes('%') }
}

const minRoleRank = (minRole: AdminImportMapEntry['minRole']): number => {
  if (minRole === 'admin' || minRole === 'coordinator') return 4
  if (minRole === 'editor') return 3
  if (minRole === 'viewer') return 2
  return 0
}

const isCollectionVisibleForRole = (slug: PayloadCollectionSlug, role: string, restricted: boolean): boolean => {
  if (ADMIN_ONLY_COLS.has(slug)) return ADMIN_ROLES_SET.has(role)
  return !restricted || roleRank(role) >= 2
}

export const buildSafePreviewUrl = (rawUrl: unknown, origin?: string): string | null => {
  if (typeof rawUrl !== 'string') return null
  const trimmed = rawUrl.trim()
  if (!trimmed) return null
  const { decoded, malformed } = decodeSafe(trimmed)
  if (malformed) return null
  const compact = decoded.replace(/[\u0000-\u0020]+/g, '').toLowerCase()
  if (
    compact.startsWith('//')
    || compact.startsWith('javascript:')
    || compact.startsWith('data:')
    || compact.startsWith('vbscript:')
    || compact.startsWith('file:')
    || compact.startsWith('blob:')
    || decoded.includes('..')
    || decoded.includes('\\')
    || decoded.includes('\0')
  ) {
    return null
  }
  if (trimmed.startsWith('/')) return trimmed
  try {
    const u = new URL(trimmed)
    const originHost = new URL(resolvePluginOrigin(origin)).hostname.toLowerCase()
    const host = u.hostname.toLowerCase()
    if (u.protocol !== 'https:') return null
    if (!PAYLOAD_SANDBOX_ALLOWED_HOSTS.has(host) && host !== originHost) return null
    return u.toString()
  } catch {
    return null
  }
}

export const buildLivePreviewUrl = (
  slug: string,
  doc: Record<string, unknown> = {},
  locale = 'en',
  origin?: string,
): string | null => {
  const rawId = typeof doc.slug === 'string' && doc.slug.trim()
    ? doc.slug.trim()
    : typeof doc.id === 'string' && doc.id.trim()
      ? doc.id.trim()
      : slug
  const cleanSlug = slug.replace(/[^a-z0-9-]/gi, '') || 'products'
  const cleanLoc = (locale || 'en').replace(/[^a-z0-9_-]/gi, '') || 'en'
  const rel = `/${cleanSlug}/${encodeURIComponent(rawId)}?preview=1&locale=${encodeURIComponent(cleanLoc)}`
  return buildSafePreviewUrl(rel, origin)
}

export type CollectionAdminRow = {
  readonly group: 'Commerce' | 'Quantum Core' | 'Content' | 'Discovery' | 'Platform'
  readonly useAsTitle: string
  readonly defaultColumns: readonly string[]
  readonly listSearchableFields: readonly string[]
  readonly drafts: boolean
  readonly restricted: boolean
}

const CORE_COLS: readonly string[] = ['title', 'slug', '_status', 'tenant']
const CORE_SEARCH: readonly string[] = ['id', 'title', 'slug', 'tenant']
const THEOREM_COLS: readonly string[] = ['title', 'theorem', 'module', '_status']
const THEOREM_SEARCH: readonly string[] = ['id', 'title', 'slug', 'theorem', 'module', 'productId']

export const COLLECTION_ADMIN_TABLE: Readonly<Record<PayloadCollectionSlug, CollectionAdminRow>> = {
  variantTypes: { group: 'Commerce', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: true, restricted: false },
  variantOptions: { group: 'Commerce', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: true, restricted: false },
  products: { group: 'Commerce', useAsTitle: 'title', defaultColumns: THEOREM_COLS, listSearchableFields: THEOREM_SEARCH, drafts: true, restricted: false },
  variants: { group: 'Commerce', useAsTitle: 'title', defaultColumns: THEOREM_COLS, listSearchableFields: THEOREM_SEARCH, drafts: true, restricted: false },
  computations: { group: 'Quantum Core', useAsTitle: 'title', defaultColumns: THEOREM_COLS, listSearchableFields: THEOREM_SEARCH, drafts: true, restricted: false },
  standards: { group: 'Quantum Core', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: true, restricted: false },
  clauses: { group: 'Quantum Core', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: true, restricted: false },
  tenants: { group: 'Platform', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: true, restricted: true },
  teams: { group: 'Platform', useAsTitle: 'title', defaultColumns: ['title', 'slug', 'status', 'teamRole', 'tenant'], listSearchableFields: ['id', 'title', 'slug', 'ownerId', 'tenant'], drafts: true, restricted: true },
  pages: { group: 'Content', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: true, restricted: false },
  search: { group: 'Discovery', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: true, restricted: false },
  redirects: { group: 'Discovery', useAsTitle: 'from', defaultColumns: ['from', 'referrerId', 'expiresAt', 'revoked'], listSearchableFields: ['id', 'from', 'referrerId', 'tenant'], drafts: true, restricted: false },
  'form-submissions': { group: 'Discovery', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: false, restricted: true },
  exports: { group: 'Platform', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: false, restricted: true },
  users: { group: 'Platform', useAsTitle: 'email', defaultColumns: ['id', 'email', 'role', 'tenant'], listSearchableFields: ['id', 'email', 'role', 'tenant'], drafts: false, restricted: true },
  media: { group: 'Content', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: true, restricted: false },
  'audit-events': { group: 'Platform', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: false, restricted: true },
  chats: { group: 'Content', useAsTitle: 'title', defaultColumns: CORE_COLS, listSearchableFields: CORE_SEARCH, drafts: true, restricted: false },
  wallets: { group: 'Commerce', useAsTitle: 'title', defaultColumns: ['title', 'owner', 'coinBalance', 'tokenBalance', 'currency', 'tenant'], listSearchableFields: ['id', 'title', 'owner', 'actor', 'currency', 'tenant'], drafts: false, restricted: true },
}

export type PluginAdminUiProjection = {
  readonly stageId: PluginMeshStageId
  readonly plugin: string
  readonly collection: string
  readonly widgetKey: AdminImportMapComponentKey
  readonly adminRoute: string
  readonly panelSlot: 'sidebar' | 'toolbar' | 'tab' | 'dashboard'
  readonly capabilities: readonly string[]
  readonly securityControl: string
}

const STAGE_WIDGET_META: Readonly<Record<PluginMeshStageId, Omit<PluginAdminUiProjection, 'stageId' | 'plugin'>>> = {
  'nested-docs': { collection: 'pages', widgetKey: 'doubleTorusOctantNavigator', adminRoute: '/admin/collections/pages', panelSlot: 'sidebar', capabilities: ['breadcrumbs', 'parent-tree'], securityControl: 'path-traversal-guard' },
  redirects: { collection: 'redirects', widgetKey: 'redirectShareManager', adminRoute: '/admin/collections/redirects', panelSlot: 'toolbar', capabilities: ['referrer-grant', 'ttl-clock'], securityControl: 'egress-allowlist' },
  seo: { collection: 'products', widgetKey: 'pluginMeshMatrix', adminRoute: '/admin/collections/products', panelSlot: 'tab', capabilities: ['serp-preview', 'jsonld-schema'], securityControl: 'overclaim-and-health-guard' },
  'form-builder': { collection: 'form-submissions', widgetKey: 'pluginMeshMatrix', adminRoute: '/admin/collections/form-submissions', panelSlot: 'tab', capabilities: ['dynamic-schema', 'secret-filter'], securityControl: 'no-live-secrets' },
  'import-export': { collection: 'exports', widgetKey: 'rbacSandboxAuditLedger', adminRoute: '/admin/collections/exports', panelSlot: 'dashboard', capabilities: ['ndjson-cursor', 'sha384-seal'], securityControl: 'immutable-sha384-audit-chain' },
  search: { collection: 'search', widgetKey: 'lexicalChatSearchCommandBar', adminRoute: '/admin/collections/search', panelSlot: 'toolbar', capabilities: ['fused-chat-search', 'where-filter'], securityControl: 'search-beforeSync-sanitize' },
  sentry: { collection: 'audit-events', widgetKey: 'rbacSandboxAuditLedger', adminRoute: '/admin/collections/audit-events', panelSlot: 'dashboard', capabilities: ['telemetry-trace', 'mcp-health'], securityControl: 'rbac-least-privilege' },
  stripe: { collection: 'products', widgetKey: 'theoremRoleWidget', adminRoute: '/admin/collections/products', panelSlot: 'sidebar', capabilities: ['entitlement-badge', 'cnsa-pricing'], securityControl: 'cnsa-no-downgrade' },
  'multi-tenant': { collection: 'tenants', widgetKey: 'pluginMeshMatrix', adminRoute: '/admin/collections/tenants', panelSlot: 'toolbar', capabilities: ['tenant-switcher', 'base-filter'], securityControl: 'tenant-isolation' },
  'richtext-lexical': { collection: 'products', widgetKey: 'lexicalChatSearchCommandBar', adminRoute: '/admin/collections/products', panelSlot: 'tab', capabilities: ['lexical-ast', 'safe-markdown'], securityControl: 'prose-and-xss-sanitize' },
}

export const PLUGIN_ADMIN_UI_PROJECTIONS: readonly PluginAdminUiProjection[] = PLUGIN_MESH_STAGE_ORDER.map((stageId) => ({
  stageId,
  plugin: PLUGIN_MESH_PACKAGE_MAP[stageId],
  ...STAGE_WIDGET_META[stageId],
}))

export const buildQpuAdminConfig = (origin?: string): NonNullable<Config['admin']> => ({
  user: 'users',
  meta: {
    titleSuffix: ' - QPU Studio',
  },
  routes: { ...QPU_ADMIN_ROUTES },
  dateFormat: 'yyyy-MM-dd HH:mm:ss zzz',
  timezones: {
    defaultTimezone: 'UTC',
    supportedTimezones: ({ defaultTimezones }) => defaultTimezones,
  },
  importMap: {
    autoGenerate: false,
    importMapFile: ADMIN_IMPORT_MAP_FILE,
  },
  livePreview: {
    breakpoints: ADMIN_LIVE_PREVIEW_BREAKPOINTS.map((b) => ({ ...b })),
    collections: ['products', 'variants', 'computations', 'standards', 'clauses', 'pages'],
    globals: [...SDK_GLOBALS],
    url: ({ collectionConfig, globalConfig, data, locale }) =>
      buildLivePreviewUrl(
        collectionConfig?.slug ?? globalConfig?.slug ?? 'catalog',
        (data ?? {}) as Record<string, unknown>,
        typeof locale === 'string' ? locale : locale?.code,
        origin,
      ),
  },
  components: {
    graphics: {
      Logo: '@/qpu/admin#FoldedHexRing',
      Icon: '@/qpu/admin#HexZeroMark',
    },
    Nav: '@/qpu/admin#DoubleTorusOctantNav',
    beforeDashboard: ['@/qpu/admin#TheoremRoleDashboardWidget', '@/qpu/admin#RbacSandboxAuditLedgerWidget'],
    afterDashboard: ['@/qpu/admin#LexicalChatSearchCommandBar', '@/qpu/admin#PluginMeshMatrixWidget'],
    actions: ['@/qpu/admin#LexicalChatSearchCommandBar', '@/qpu/admin#RedirectShareManagerAction', '@/qpu/admin#DoubleTorusOctantAction'],
    views: {
      workspace: { Component: '@/qpu/admin#QpuAdminWorkspaceView', path: '/workspace' },
      audit: { Component: '@/qpu/admin#RbacSandboxAuditLedgerWidget', path: '/audit-ledger' },
    },
  },
  custom: {
    version: ADMIN_UI_VERSION,
    routes: { ...QPU_PAYLOAD_ROUTES, ...QPU_ADMIN_ROUTES },
    importMapEntries: QPU_ADMIN_IMPORT_MAP,
    pluginProjections: PLUGIN_ADMIN_UI_PROJECTIONS,
    shadcnExtension: PAYLOAD_UI_SHADCN_BOUNDARY,
    versionsPolicy: {
      drafts: {
        autosave: { interval: ADMIN_AUTOSAVE_INTERVAL_MS },
        schedulePublish: true,
        validate: true,
      },
      maxPerDoc: ADMIN_MAX_VERSIONS_PER_DOC,
    },
  },
})

export const buildCollectionVersionsConfig = (
  slug: PayloadCollectionSlug,
  opts: { readonly schedulePublish?: boolean; readonly maxPerDoc?: number } = {},
): NonNullable<CollectionConfig['versions']> => {
  const row = COLLECTION_ADMIN_TABLE[slug]
  const maxPerDoc = typeof opts.maxPerDoc === 'number' && opts.maxPerDoc > 0 ? Math.min(15, Math.floor(opts.maxPerDoc)) : ADMIN_MAX_VERSIONS_PER_DOC
  if (!row.drafts) return { maxPerDoc }
  return {
    drafts: {
      autosave: { interval: ADMIN_AUTOSAVE_INTERVAL_MS },
      schedulePublish: opts.schedulePublish === true,
      validate: true,
    },
    maxPerDoc,
  }
}

export const buildCollectionAdminConfig = (
  slug: PayloadCollectionSlug,
  origin?: string,
): NonNullable<CollectionConfig['admin']> => {
  const row = COLLECTION_ADMIN_TABLE[slug]
  return {
    group: row.group,
    useAsTitle: row.useAsTitle,
    defaultColumns: [...row.defaultColumns],
    listSearchableFields: [...row.listSearchableFields],
    pagination: {
      defaultLimit: 10,
      limits: [5, 10, 15],
    },
    hidden: ({ user }) => {
      const role = resolveFailClosedRole({ user: (user ?? null) as RuntimeUser | null })
      return !isCollectionVisibleForRole(slug, role, row.restricted)
    },
    preview: (doc, options) => buildLivePreviewUrl(slug, doc ?? {}, options?.locale ?? 'en', origin),
    livePreview: {
      breakpoints: ADMIN_LIVE_PREVIEW_BREAKPOINTS.map((b) => ({ ...b })),
      url: ({ data, locale }) =>
        buildLivePreviewUrl(slug, (data ?? {}) as Record<string, unknown>, typeof locale === 'string' ? locale : locale?.code, origin),
    },
    custom: {
      restricted: row.restricted,
      draftsEnabled: row.drafts,
      plugins: PLUGIN_ADMIN_UI_PROJECTIONS.filter((p) => p.collection === slug).map((p) => p.plugin),
    },
  }
}

export const buildGlobalAdminConfig = (
  slug: SdkGlobal,
  origin?: string,
): NonNullable<GlobalConfig['admin']> => ({
  group: 'Quantum Globals',
  hidden: ({ user }) => {
    const role = resolveFailClosedRole({ user: (user ?? null) as RuntimeUser | null })
    return slug === 'pipeline' && roleRank(role) < 2
  },
  preview: (doc, options) => buildSafePreviewUrl(`/api/globals/${slug}?locale=${encodeURIComponent(options?.locale ?? 'en')}&doc=${encodeURIComponent(String(doc?.slug ?? slug))}`, origin),
  livePreview: {
    breakpoints: ADMIN_LIVE_PREVIEW_BREAKPOINTS.map((b) => ({ ...b })),
    url: ({ data, locale }) =>
      buildSafePreviewUrl(`/api/globals/${slug}?preview=1&locale=${encodeURIComponent(typeof locale === 'string' ? locale : locale?.code ?? 'en')}&view=${encodeURIComponent(String((data as Record<string, unknown> | undefined)?.view ?? 'admin'))}`, origin),
  },
})

const buildFieldAccess = (slug: PayloadCollectionSlug, name: string): {
  readonly create: FieldAccess
  readonly read: FieldAccess
  readonly update: FieldAccess
} => {
  const isPrivileged = PRIVILEGED_FIELDS.has(name)
  const isImmutable = READONLY_FIELDS.has(name)
  const isRestrictedCol = RESTRICTED_COLS.has(slug)
  const roleFrom = (req: PayloadRequest) =>
    resolveFailClosedRole({
      contextRole: req.context?.rbacRole,
      userRole: (req.user as RuntimeUser | null)?.role,
      user: (req.user ?? null) as RuntimeUser | null,
      systemKernelToken: req.context?.systemKernelToken,
    })
  return {
    create: ({ req, data }) => {
      const role = roleFrom(req)
      if (slug === 'teams') return ADMIN_ROLES_SET.has(role)
      if (name === 'tenant') {
        if (ADMIN_ROLES_SET.has(role)) return true
        if (!WRITE_ROLES_SET.has(role)) return false
        const requested = (data as Record<string, unknown> | undefined)?.tenant
        if (requested === undefined || requested === null) return true
        const user = (req.user ?? null) as RuntimeUser | null
        const active = resolveActiveTenant(user, req)
        const list = Array.isArray(user?.tenants) ? user.tenants.map((t) => (typeof t === 'string' ? t : t?.tenant ?? t?.id)) : []
        return requested === active || (typeof user?.tenant === 'string' && user.tenant === requested) || list.includes(requested as string)
      }
      if (isPrivileged) return ADMIN_ROLES_SET.has(role)
      return WRITE_ROLES_SET.has(role)
    },
    read: ({ req, doc }) => {
      const role = roleFrom(req)
      if (isRestrictedCol || isPrivileged) {
        if (ADMIN_ROLES_SET.has(role)) return true
        const uid = (req.user as RuntimeUser | null)?.id
        const docRec = doc as Record<string, unknown> | undefined
        const docOwner = docRec?.owner ?? docRec?.ownerId ?? docRec?.actor ?? docRec?.id
        const isTeamMember = slug === 'teams' && Array.isArray(docRec?.memberIds) && Boolean(uid && docRec.memberIds.map(String).includes(String(uid)))
        return Boolean(uid && ((docOwner && uid === docOwner) || isTeamMember))
      }
      if (name === '_status' || THEOREM_SCOPE_FIELDS.has(name)) {
        return role !== DEFAULT_FAIL_CLOSED_ROLE && role !== 'guest' ? true : (doc as Record<string, unknown> | undefined)?._status !== 'draft'
      }
      return true
    },
    update: ({ req }) => {
      if (isImmutable && name === 'id') return false
      const role = roleFrom(req)
      if (slug === 'teams') return ADMIN_ROLES_SET.has(role)
      if (isPrivileged) return ADMIN_ROLES_SET.has(role)
      if (THEOREM_SCOPE_FIELDS.has(name)) {
        if (!WRITE_ROLES_SET.has(role)) return false
        const mods = (req.user as RuntimeUser | null)?.allowedModules ?? (req.context?.allowedModules as readonly string[] | undefined)
        return !Array.isArray(mods) || mods.length > 0
      }
      return WRITE_ROLES_SET.has(role)
    },
  }
}

export const buildSecuredAdminFields = (slug: PayloadCollectionSlug, fields: readonly Field[]): Field[] =>
  fields.map((field) => {
    const fname = 'name' in field && typeof field.name === 'string' ? field.name : ''
    if (!fname) return field
    const isReadOnly = READONLY_FIELDS.has(fname)
    const isSidebar = SIDEBAR_FIELDS.has(fname)
    const isPrivileged = PRIVILEGED_FIELDS.has(fname)
    const access = buildFieldAccess(slug, fname)
    const existingAdmin = ('admin' in field && field.admin ? field.admin : {}) as Record<string, unknown>
    return {
      ...field,
      access,
      admin: {
        ...existingAdmin,
        ...(isReadOnly ? { readOnly: true } : {}),
        ...(isSidebar ? { position: 'sidebar' as const } : {}),
        condition: (_data, _siblingData, { user }) => {
          const role = resolveFailClosedRole({ user: (user ?? null) as RuntimeUser | null })
          if (ADMIN_ONLY_COLS.has(slug)) return ADMIN_ROLES_SET.has(role)
          if (isPrivileged || RESTRICTED_COLS.has(slug)) return roleRank(role) >= 2
          if (THEOREM_SCOPE_FIELDS.has(fname)) return roleRank(role) >= 1 || slug === 'products' || slug === 'variants' || slug === 'computations'
          return true
        },
      },
    } as Field
  })

export type AdminSecurityPostureInput = {
  readonly role?: unknown
  readonly user?: RuntimeUser | null
  readonly authenticated?: boolean
  readonly forgedRoleAttempt?: boolean
  readonly overrideAccess?: boolean
  readonly context?: Record<string, unknown>
  readonly collection?: string
  readonly operation?: 'read' | 'create' | 'update' | 'delete' | 'write'
  readonly path?: string
  readonly previewUrl?: string
  readonly payload?: unknown
  readonly clientInput?: Record<string, unknown> | null
  readonly trustedNowMs?: number
  readonly origin?: string
  readonly overrides?: Record<string, unknown>
  readonly hostVars?: Record<string, string>
}

export type AdminSecurityPostureResult = {
  readonly phase: 'payload-admin-security-posture'
  readonly allowed: boolean
  readonly status: 200 | 403
  readonly role: string
  readonly authenticated: boolean
  readonly canAccessAdminRoutes: boolean
  readonly canMutate: boolean
  readonly overrideAccessGranted: boolean
  readonly restrictedCollectionsHidden: boolean
  readonly violations: readonly string[]
  readonly clock: {
    readonly nowMs: number
    readonly nowSeconds: number
    readonly stampIso: string
    readonly monotonicTick: number
    readonly rejectedClientClockOverrides: readonly string[]
  }
  readonly receipt: string
  readonly theorem: 'textbook_payload_operations'
  readonly holds: boolean
}

const collectStrings = (val: unknown, out: string[] = []): string[] => {
  if (typeof val === 'string') {
    out.push(val)
    return out
  }
  if (Array.isArray(val)) {
    for (const item of val) collectStrings(item, out)
    return out
  }
  if (val && typeof val === 'object') {
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (k === 'path' || k === 'filename' || k === 'targetPath' || k === 'to' || k === 'url' || k === 'from' || k === 'files' || k === 'links' || k === 'markdown') {
        collectStrings(v, out)
      } else if (v && typeof v === 'object') {
        collectStrings(v, out)
      } else if (typeof v === 'string') {
        out.push(v)
      }
    }
  }
  return out
}

const hasNonEmptyOverride = (v: unknown): boolean => {
  if (v === undefined || v === null || v === false) return false
  if (typeof v === 'string') return v.trim().length > 0
  if (Array.isArray(v)) return v.length > 0
  if (typeof v === 'object') return Object.keys(v as Record<string, unknown>).length > 0
  return true
}

const parseRankOpt = (raw: unknown): { rank?: bigint; valid: boolean } => {
  if (raw === undefined || raw === null || raw === '') {
    const emptyOk = raw === undefined || raw === null || raw === ''
    return { valid: emptyOk }
  }
  if (typeof raw === 'bigint') {
    const bigintOk = typeof raw === 'bigint'
    return { rank: raw, valid: bigintOk }
  }
  if (typeof raw === 'number') {
    const intOk = Number.isInteger(raw)
    return intOk ? { rank: BigInt(raw), valid: intOk } : { valid: intOk }
  }
  if (typeof raw === 'string' && /^-?\d+$/.test(raw.trim())) {
    const strOk = /^-?\d+$/.test(raw.trim())
    return { rank: BigInt(raw.trim()), valid: strOk }
  }
  const notRank = typeof raw === 'bigint'
  return { valid: notRank }
}

export const verifyAdminWorkspaceAgent = (markup: string) => simulateCreateAgent(markup)

const ADMIN_CTRL_TAGS = new Set([
  'button', 'input', 'inputgroupinput', 'textarea', 'select', 'switch', 'checkbox',
  'radiogroupitem', 'togglegroupitem', 'tabstrigger', 'alertdialogclose', 'dialogtrigger',
])

const scanBalancedMarkupTags = (src: string) => {
  const tags: Array<{ lower: string; closing: boolean; selfClose: boolean; attrs: string; start: number; openEnd: number }> = []
  let i = 0
  while (i < src.length) {
    const lt = src.indexOf('<', i)
    if (lt < 0) break
    if (src.startsWith('<!--', lt)) { const ce = src.indexOf('-->', lt + 4); i = ce < 0 ? src.length : ce + 3; continue }
    if (src[lt + 1] === '!' || src[lt + 1] === '?') { const ge = src.indexOf('>', lt + 2); i = ge < 0 ? src.length : ge + 1; continue }
    const closing = src[lt + 1] === '/'
    let p = closing ? lt + 2 : lt + 1
    let name = ''
    while (p < src.length && /[A-Za-z0-9_.:-]/.test(src[p]!)) { name += src[p]; p += 1 }
    if (!name) { i = lt + 1; continue }
    let q = '', bd = 0, end = -1
    while (p < src.length) {
      const ch = src[p]!
      if (q) { if (ch === '\\') { p += 2; continue } if (ch === q) q = '' }
      else if (ch === '"' || ch === "'" || ch === '`') q = ch
      else if (ch === '{') bd += 1
      else if (ch === '}' && bd > 0) bd -= 1
      else if (ch === '>' && bd === 0) { end = p; break }
      p += 1
    }
    if (end < 0) break
    const rawAttrs = src.slice(lt + 1 + (closing ? 1 : 0) + name.length, end)
    const lower = name.toLowerCase()
    const selfClose = !closing && (/\/\s*$/.test(rawAttrs) || (/^(?:input|hr|br|img|meta|link)$/.test(lower) && name === lower))
    tags.push({ lower, closing, selfClose, attrs: rawAttrs.replace(/\/\s*$/, ''), start: lt, openEnd: end + 1 })
    i = end + 1
  }
  return tags
}

const inspectAgentReadinessSync = (markup: string) => {
  const allTags = scanBalancedMarkupTags(markup)
  const hiddenRanges: Array<readonly [number, number]> = []
  let hiddenRegionsCount = 0
  for (let i = 0; i < allTags.length; i += 1) {
    const tg = allTags[i]!
    if (tg.closing || !/\bdata-agent-hidden\b/i.test(tg.attrs)) continue
    hiddenRegionsCount += 1
    let closeEnd = tg.openEnd
    let nextIdx = i
    if (!tg.selfClose) {
      let depth = 1
      for (let j = i + 1; j < allTags.length; j += 1) {
        if (allTags[j]!.lower === tg.lower) depth += allTags[j]!.closing ? -1 : 1
        if (depth === 0) {
          closeEnd = allTags[j]!.openEnd
          nextIdx = j
          break
        }
      }
      if (depth > 0) closeEnd = markup.length
    }
    hiddenRanges.push([tg.start, closeEnd])
    if (nextIdx > i) i = nextIdx
  }
  let visible = ''
  let cursor = 0
  for (const [start, end] of hiddenRanges) {
    if (start > cursor) visible += markup.slice(cursor, start)
    if (end > cursor) cursor = end
  }
  visible += markup.slice(cursor)
  const tags = scanBalancedMarkupTags(visible)
  let controlsCount = 0
  let unnamedCount = 0
  let confirmCount = 0
  let secretCount = 0
  for (let i = 0; i < tags.length; i += 1) {
    const tg = tags[i]!
    if (tg.closing || !ADMIN_CTRL_TAGS.has(tg.lower)) continue
    controlsCount += 1
    const attrs = tg.attrs
    let innerRaw = ''
    if (!tg.selfClose) {
      let depth = 1
      for (let j = i + 1; j < tags.length; j += 1) {
        if (tags[j]!.lower === tg.lower) depth += tags[j]!.closing ? -1 : 1
        if (depth === 0) { innerRaw = visible.slice(tg.openEnd, tags[j]!.start); break }
      }
    }
    let inner = innerRaw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    if (!inner && /\brender\s*=\s*\{/.test(attrs)) {
      const rm = /\brender\s*=\s*\{([\s\S]+)\}/.exec(attrs)
      if (rm?.[1]) inner = rm[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    }
    const ariaLabel = /\baria-label\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(attrs)
    const idMatch = /\bid\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(attrs)
    let hasLabel = Boolean((ariaLabel?.[1] ?? ariaLabel?.[2] ?? '').trim() || inner)
    if (!hasLabel && idMatch) {
      const id = idMatch[1] ?? idMatch[2] ?? ''
      if (id && new RegExp(`<[^>]+(?:for|htmlFor)\\s*=\\s*["']${id}["']`, 'i').test(visible)) hasLabel = true
    }
    if (!hasLabel) unnamedCount += 1
    if (/\bdata-agent-confirm\b/i.test(attrs)) confirmCount += 1
    if (/\bdata-agent-secret\b/i.test(attrs) || /\btype\s*=\s*["']password["']/i.test(attrs)) secretCount += 1
  }
  return {
    ready: controlsCount > 0 && unnamedCount === 0 && confirmCount > 0 && secretCount > 0,
    controlsCount,
    unnamedCount,
    confirmGated: confirmCount > 0,
    secretRedacted: secretCount > 0,
    confirmCount,
    secretCount,
    hiddenRegionsCount,
  }
}

export const evaluateAdminUiSecurityPosture = (input: AdminSecurityPostureInput = {}): AdminSecurityPostureResult => {
  const origin = resolvePluginOrigin(input.origin)
  const authenticated = Boolean(input.authenticated ?? (input.user && input.user.id))
  const claimedRoleRaw = input.role ?? input.context?.rbacRole
  const claimedRole = typeof claimedRoleRaw === 'string' && claimedRoleRaw.trim() ? claimedRoleRaw.trim().toLowerCase() : null
  const role = authenticated
    ? resolveFailClosedRole({
        contextRole: input.role ?? input.context?.rbacRole,
        userRole: input.user?.role,
        user: input.user,
        systemKernelToken: input.context?.systemKernelToken,
      })
    : DEFAULT_FAIL_CLOSED_ROLE
  const op = input.operation ?? 'read'
  const isMutation = op !== 'read'
  const violations: string[] = []
  const clockObj = resolveAuthoritativeClock({
    trustedNowMs: input.trustedNowMs,
    clientInput: input.clientInput,
  })

  if (input.forgedRoleAttempt) violations.push('forged-role-refused')
  const overrideRequested = input.overrideAccess === true || input.context?.overrideAccess === true
  const overrideAccessGranted = resolveOverrideAccess({
    overrideAccess: overrideRequested,
    context: input.context,
  })
  if (overrideRequested && !overrideAccessGranted) violations.push('override-access-refused')

  if (!authenticated && claimedRole && claimedRole !== DEFAULT_FAIL_CLOSED_ROLE && claimedRole !== 'guest') {
    violations.push('unauthenticated-privileged-role')
  }

  if (input.collection) {
    if (ADMIN_ONLY_COLS.has(input.collection) && !ADMIN_ROLES_SET.has(role)) {
      violations.push('restricted-collection-forbidden')
    } else if (RESTRICTED_COLS.has(input.collection) && roleRank(role) < 2) {
      violations.push('restricted-collection-forbidden')
    }
  }

  if (role === DEFAULT_FAIL_CLOSED_ROLE || role === 'guest' || role === 'superadmin') {
    if (isMutation) violations.push('guest-mutation-forbidden')
  } else if (isMutation && !WRITE_ROLES_SET.has(role)) {
    violations.push('role-mutation-forbidden')
  }

  if (input.previewUrl !== undefined && buildSafePreviewUrl(input.previewUrl, origin) === null) {
    violations.push('unsafe-preview-or-redirect-url')
  }

  if (
    hasNonEmptyOverride(input.overrides)
    || hasNonEmptyOverride(input.hostVars)
    || hasNonEmptyOverride(input.clientInput?.overrides)
    || hasNonEmptyOverride(input.clientInput?.hostVars)
    || (input.payload && typeof input.payload === 'object' && !Array.isArray(input.payload) && (
      hasNonEmptyOverride((input.payload as Record<string, unknown>).overrides)
      || hasNonEmptyOverride((input.payload as Record<string, unknown>).hostVars)
      || hasNonEmptyOverride((input.payload as Record<string, unknown>).styleOverrides)
      || hasNonEmptyOverride((input.payload as Record<string, unknown>).inlineStyle)
    ))
  ) {
    violations.push('manual-override-refused')
  }

  const candidateStrings = [
    ...(input.path ? [input.path] : []),
    ...collectStrings(input.payload),
  ]
  for (const s of candidateStrings) {
    const dec = decodeSafe(s)
    if (dec.malformed) {
      violations.push('malformed-path-encoding')
      break
    }
    const low = dec.decoded.toLowerCase()
    if (low.includes('..') || low.includes('\\') || low.includes('\0')) {
      violations.push('path-traversal-refused')
      break
    }
    if (isMutation && low.endsWith('.md') && !low.startsWith('sandbox-exports/')) {
      violations.push('markdown-write-refused')
      break
    }
    if (XSS_MARKERS.some((m) => low.includes(m))) {
      violations.push('xss-payload-refused')
      break
    }
    if (SECRET_MARKERS.some((m) => low.includes(m))) {
      violations.push('secret-leak-refused')
      break
    }
    const styleAudit = auditZeroManualOverrides(s, { mode: 'html' })
    if (
      !styleAudit.checks.inlineCssProperties
      || !styleAudit.checks.jsStyleMutations
      || !styleAudit.checks.leftStripe
      || !styleAudit.checks.manualZIndex
      || !styleAudit.checks.rawPalette
      || !styleAudit.checks.manualDark
      || !styleAudit.checks.noImportant
    ) {
      violations.push('manual-override-refused')
      break
    }
  }

  const allowed = violations.length === 0
  const canAccessAdminRoutes = Boolean(allowed && authenticated && roleRank(role) >= 2)
  const canMutate = Boolean(allowed && authenticated && WRITE_ROLES_SET.has(role))
  const receipt = uuid(canonicalText({ phase: 'admin-posture', role, authenticated, op, allowed, violations, stampIso: clockObj.stampIso }))
  return {
    phase: 'payload-admin-security-posture',
    allowed,
    status: allowed ? 200 : 403,
    role,
    authenticated,
    canAccessAdminRoutes,
    canMutate,
    overrideAccessGranted,
    restrictedCollectionsHidden: !ADMIN_ROLES_SET.has(role),
    violations,
    clock: clockObj,
    receipt,
    theorem: 'textbook_payload_operations',
    holds: allowed,
  }
}

export type AdminWorkspaceProjectionInput = AdminSecurityPostureInput & {
  readonly theoremKey?: string
  readonly moduleName?: string
  readonly q?: string
  readonly torusState?: AgentSuperpositionState | Record<string, unknown> | null
  readonly searchHits?: readonly Record<string, unknown>[]
  readonly locale?: string
  readonly dialect?: string
  readonly base?: UiSdkBase | string
  readonly style?: ShadcnAllStyle | string
  readonly framework?: UiSdkFramework | string
  readonly template?: StrictDesignTemplate | string
  readonly designAddress?: string
  readonly designRank?: bigint | string | number
}

export const resolveAdminWorkspaceProjection = (input: AdminWorkspaceProjectionInput = {}) => {
  const origin = resolvePluginOrigin(input.origin)
  const posture = evaluateAdminUiSecurityPosture(input)
  const rank = roleRank(posture.role)
  const adminConfig = buildQpuAdminConfig(origin)
  const localeInfo = resolveRequestLocale({ locale: input.locale, dialect: input.dialect })

  const collections = (Object.keys(COLLECTION_ADMIN_TABLE) as PayloadCollectionSlug[])
    .filter((slug) => isCollectionVisibleForRole(slug, posture.role, COLLECTION_ADMIN_TABLE[slug].restricted))
    .map((slug) => {
      const row = COLLECTION_ADMIN_TABLE[slug]
      return {
        slug,
        group: row.group,
        useAsTitle: row.useAsTitle,
        defaultColumns: row.defaultColumns,
        listSearchableFields: row.listSearchableFields,
        pagination: { defaultLimit: 10, limits: [5, 10, 15] },
        versions: buildCollectionVersionsConfig(slug),
        livePreviewUrl: buildLivePreviewUrl(slug, { id: slug }, localeInfo.locale, origin),
        canCreate: posture.canMutate && (!row.restricted || ADMIN_ROLES_SET.has(posture.role)),
        canUpdate: posture.canMutate && (!row.restricted || ADMIN_ROLES_SET.has(posture.role)),
        canDelete: posture.allowed && posture.authenticated && ADMIN_ROLES_SET.has(posture.role),
      }
    })

  const globals = SDK_GLOBALS
    .filter((g) => g !== 'pipeline' || rank >= 2)
    .map((slug) => ({
      slug,
      canUpdate: posture.allowed && posture.authenticated && ADMIN_ROLES_SET.has(posture.role),
      previewUrl: buildSafePreviewUrl(`/api/globals/${slug}?view=admin`, origin),
    }))

  const visibleWidgets = QPU_ADMIN_IMPORT_MAP.filter((w) => {
    if (rank < minRoleRank(w.minRole)) return false
    if (w.mutating && !posture.canMutate) return false
    return true
  })

  const theoremMatch = input.theoremKey
    ? THEOREMS.find((t) => t.key === input.theoremKey)
    : input.moduleName
      ? THEOREMS.find((t) => t.module === input.moduleName)
      : THEOREMS[0]

  const theoremRole = theoremMatch
    ? {
        roleId: theoremMatch.module.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        theoremKey: theoremMatch.key,
        module: theoremMatch.module,
        depsCount: theoremMatch.deps.length,
        productSlug: theoremMatch.key,
      }
    : null

  const rankParsed = parseRankOpt(input.designRank)
  const resolvedDesign = resolveDesignTemplate(SHADCN_DESIGN, {
    base: input.base ?? 'ui-sdk',
    style: input.style ?? 'nova',
    framework: input.framework ?? 'react',
    template: input.template ?? 'admin',
    locale: localeInfo.locale,
    ...(input.designAddress ? { address: input.designAddress } : {}),
    ...(rankParsed.rank !== undefined ? { rank: rankParsed.rank } : {}),
    ...(input.overrides ? { overrides: input.overrides } : {}),
    ...(input.hostVars ? { hostVars: input.hostVars } : {}),
  })
  const designMarkup = resolvedDesign.refused ? '' : renderDesignTemplate(resolvedDesign.config)
  const htmlAudit = auditZeroManualOverrides(designMarkup, { mode: 'html', base: resolvedDesign.config.base })
  const cssAudit = resolvedDesign.stylesheet
    ? auditZeroManualOverrides(resolvedDesign.stylesheet, { mode: 'css', base: resolvedDesign.config.base })
    : { clean: false, violations: ['manual-override-refused'], checks: htmlAudit.checks }
  const designAudit = {
    clean: rankParsed.valid && !resolvedDesign.refused && htmlAudit.clean && cssAudit.clean,
    violations: [...(rankParsed.valid ? [] : ['invalid-rank']), ...resolvedDesign.violations, ...htmlAudit.violations, ...cssAudit.violations],
    html: htmlAudit,
    css: cssAudit,
  }
  const agentReadiness = inspectAgentReadinessSync(designMarkup)
  const agentReady = {
    ...agentReadiness,
    ready: designAudit.clean && agentReadiness.ready,
    holds: designAudit.clean && agentReadiness.ready,
  }

  return {
    phase: 'payload-admin-workspace' as const,
    version: ADMIN_UI_VERSION,
    origin,
    posture,
    admin: {
      user: adminConfig.user,
      meta: adminConfig.meta,
      routes: posture.canAccessAdminRoutes ? { ...QPU_PAYLOAD_ROUTES, ...QPU_ADMIN_ROUTES } : { login: QPU_ADMIN_ROUTES.login, unauthorized: QPU_ADMIN_ROUTES.unauthorized },
      dateFormat: adminConfig.dateFormat,
      defaultTimezone: 'UTC' as const,
      importMapAutoGenerate: false as const,
      livePreviewBreakpoints: ADMIN_LIVE_PREVIEW_BREAKPOINTS,
    },
    collections,
    sdkCollectionsCount: SDK_COLLECTIONS.length,
    globals,
    widgets: visibleWidgets,
    pluginViews: PLUGIN_ADMIN_UI_PROJECTIONS.map((p) => ({
      ...p,
      active: true as const,
      editable: posture.canMutate && (!RESTRICTED_COLS.has(p.collection) || ADMIN_ROLES_SET.has(posture.role)),
    })),
    officialPluginsCount: OFFICIAL_PLUGINS.length,
    meshPluginsCount: PLUGIN_ADMIN_UI_PROJECTIONS.length,
    theoremRole,
    localization: {
      locales: [...SUPPORTED_PAYLOAD_LOCALES],
      dialects: Object.keys(DIALECT_SPEECH_PROFILES),
      activeLocale: localeInfo.locale,
      activeDialect: localeInfo.dialect,
      glagoliticSupported: true,
      speechAndAnimation: bindSpeechAndAnimation({
        text: theoremRole?.theoremKey ?? 'Admin Workspace',
        to: localeInfo.locale,
        dialect: localeInfo.dialect,
      }),
    },
    torus: input.torusState ?? null,
    search: input.q ? { query: input.q, hits: input.searchHits ?? [] } : null,
    designTemplate: { ...resolvedDesign, markup: designMarkup },
    designAudit,
    agentReady,
    clock: posture.clock,
    receipt: uuid(canonicalText({ phase: 'admin-workspace', role: posture.role, cols: collections.length, widgets: visibleWidgets.length, design: resolvedDesign.address, stamp: posture.clock.stampIso })),
    theorem: 'textbook_payload_operations' as const,
    holds: posture.allowed && !resolvedDesign.refused && designAudit.clean && agentReady.holds,
  }
}
