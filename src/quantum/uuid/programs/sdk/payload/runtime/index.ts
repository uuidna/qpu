import type {
  Access,
  AccessResult,
  BaseDatabaseAdapter,
  CollectionConfig,
  Config,
  Field,
  FieldAccess,
  GlobalConfig,
  Payload,
  PayloadRequest,
  Plugin,
  SanitizedConfig,
  Where,
  WhereField,
} from '../../../../../../../adapters/payload/index.ts'
import {
  buildPayloadConfig,
  combineWhereConstraints,
  definePayloadPlugin,
  executePayloadAccessFn,
  flattenAllFields,
  isPlainObject,
  loadCreateDatabaseAdapter,
} from '../../../../../../../adapters/payload/index.ts'
import { clock, seconds, stamp, tick } from '../../../clock/index.ts'
import { LEAN_REGISTER, canonicalText, seal, uuid } from '../../../2/7/1/a/7/6/4/9/index.ts'
import { hex, sameHex, sha384, utf8 } from '../../../9/e/8/6/7/0/6/8/index.ts'
import { market, orderUsage } from '../../../4/5/8/2/8/f/3/f/index.ts'
import { LICENSE } from '../../../a/f/3/d/e/a/5/f/index.ts'
import { WEBSITE_ORIGIN } from '../../../4/a/1/6/6/9/b/c/index.ts'
import {
  buildPayloadI18nConfig,
  buildPayloadLocalizationConfig,
  localizePayloadData,
  resolveRequestLocale,
  translateFrameworkKey,
} from '../i18n/index.ts'
import { trimTrailingSlashes } from '../../path/index.ts'
import { SDK_COLLECTIONS, SDK_GLOBALS, type SdkCollection, type SdkGlobal } from '../../schema/index.ts'
import {
  QPU_PAYLOAD_ROUTES,
  buildCollectionAdminConfig,
  buildCollectionVersionsConfig,
  buildGlobalAdminConfig,
  buildQpuAdminConfig,
  buildSecuredAdminFields,
} from '../admin/index.ts'

export { trimTrailingSlashes }

export const PAYLOAD_RUNTIME_VERSION = '4.0.0-beta.14' as const
export const PAYLOAD_PASSWORD_HASH_ITERATIONS = 100000 as const
export const DEFAULT_FAIL_CLOSED_ROLE = 'guest-reader' as const

export const PLUGIN_COLLECTIONS = [
  'tenants',
  'pages',
  'search',
  'redirects',
  'form-submissions',
  'exports',
  'users',
  'media',
  'audit-events',
  'chats',
  'wallets',
] as const

export type PluginCollection = (typeof PLUGIN_COLLECTIONS)[number]
export type PayloadCollectionSlug = SdkCollection | PluginCollection
export const ALL_PAYLOAD_COLLECTION_SLUGS = [...SDK_COLLECTIONS, ...PLUGIN_COLLECTIONS] as const

export const CLOCK_OVERRIDE_KEYS = ['nowMs', 'nowSeconds', 'issuedAt', 'expiresAt'] as const
export const UNTRUSTED_CLOCK_OVERRIDE_KEYS = CLOCK_OVERRIDE_KEYS
export const XSS_MARKERS = ['<script', 'javascript:', 'vbscript:', 'data:text/html', 'onerror=', 'onload='] as const
export const SECRET_MARKERS = ['payload_secret', 'stripe_secret', 'sk_live_', 'whsec_', 'ghp_', 'begin private key', 'antigravity_csrf_token'] as const

export const UNSAFE_OBJECT_KEYS: ReadonlySet<string> = new Set(['__proto__', 'constructor', 'prototype'])
export const isUnsafeObjectKey = (key: string): boolean =>
  UNSAFE_OBJECT_KEYS.has(key) || Object.prototype.hasOwnProperty.call(Object.prototype, key)

export type SwarmRbacAction = 'read' | 'execute' | 'post' | 'verify' | 'attest' | 'approve' | 'nudge' | 'spawn' | 'mutate' | 'kill'

export const QOS_PARTS = [
  { part: 'system calls', program: '3859020f', theorem: 'textbook_google_one_door' },
  { part: 'page cache', program: '3859020f', theorem: 'textbook_qfs_arc_target' },
  { part: 'scheduler', program: '0db35789', theorem: 'textbook_commit_green' },
  { part: 'accounting', program: '3859020f', theorem: 'textbook_capacity_conserved' },
  { part: 'volume manager', program: '9a153042', theorem: 'textbook_qfs_scrub' },
  { part: 'filesystem', program: 'e332329c', theorem: 'textbook_qfs_reachable' },
  { part: 'storage adapter', program: '10e58318', theorem: 'textbook_qfs_payload_bytes' },
  { part: 'swap', program: 'e332329c', theorem: 'textbook_qfs_arc_ghosts_bounded' },
] as const

export type RuntimeDoubleTorusShard = {
  shard: string
  index: number
  total: 8
  pyramid: 'north' | 'south'
  face: 1 | 2 | 3 | 4
  octant: 'N0' | 'N1' | 'N2' | 'N3' | 'S0' | 'S1' | 'S2' | 'S3'
  raRange: string
  lonRange: string
  bits: 8
  bitOffset: number
  workflow: string
  lane: string
  theorem: 'textbook_double_torus'
}

export const DOUBLE_TORUS_SHARDS: readonly RuntimeDoubleTorusShard[] = [
  { shard: '1/8', index: 1, total: 8, pyramid: 'north', face: 1, octant: 'N0', raRange: '0h-6h', lonRange: '0E-90E', bits: 8, bitOffset: 0, workflow: '.github/workflows/test.yml', lane: 'slh', theorem: 'textbook_double_torus' },
  { shard: '2/8', index: 2, total: 8, pyramid: 'north', face: 2, octant: 'N1', raRange: '6h-12h', lonRange: '90E-180E', bits: 8, bitOffset: 8, workflow: '.github/workflows/test.yml', lane: 'slh', theorem: 'textbook_double_torus' },
  { shard: '3/8', index: 3, total: 8, pyramid: 'north', face: 3, octant: 'N2', raRange: '12h-18h', lonRange: '180W-90W', bits: 8, bitOffset: 16, workflow: '.github/workflows/test.yml', lane: 'slh', theorem: 'textbook_double_torus' },
  { shard: '4/8', index: 4, total: 8, pyramid: 'north', face: 4, octant: 'N3', raRange: '18h-24h', lonRange: '90W-0W', bits: 8, bitOffset: 24, workflow: '.github/workflows/test.yml', lane: 'slh', theorem: 'textbook_double_torus' },
  { shard: '5/8', index: 5, total: 8, pyramid: 'south', face: 1, octant: 'S0', raRange: '0h-6h', lonRange: '0E-90E', bits: 8, bitOffset: 32, workflow: '.github/workflows/test.yml', lane: 'slh', theorem: 'textbook_double_torus' },
  { shard: '6/8', index: 6, total: 8, pyramid: 'south', face: 2, octant: 'S1', raRange: '6h-12h', lonRange: '90E-180E', bits: 8, bitOffset: 40, workflow: '.github/workflows/test.yml', lane: 'slh', theorem: 'textbook_double_torus' },
  { shard: '7/8', index: 7, total: 8, pyramid: 'south', face: 3, octant: 'S2', raRange: '12h-18h', lonRange: '180W-90W', bits: 8, bitOffset: 48, workflow: '.github/workflows/test.yml', lane: 'slh', theorem: 'textbook_double_torus' },
  { shard: '8/8', index: 8, total: 8, pyramid: 'south', face: 4, octant: 'S3', raRange: '18h-24h', lonRange: '90W-0W', bits: 8, bitOffset: 56, workflow: '.github/workflows/test.yml', lane: 'slh', theorem: 'textbook_double_torus' },
] as const

export const computeBillQubits = (qubitsUsed: number, currency = 'EUR', commercial = false) => {
  const rate = market()
  const qubits = Math.max(0, Math.trunc(Number.isFinite(qubitsUsed) ? qubitsUsed : LEAN_REGISTER))
  const cur = currency.toUpperCase() === 'USD' ? ('USD' as const) : ('EUR' as const)
  const unitRate = cur === 'USD' ? rate.usd : rate.eur
  const registers = Math.max(1, Math.ceil(qubits / LEAN_REGISTER))
  const estimatedCost = Number((qubits * unitRate).toFixed(8))
  const billableAmount = commercial ? estimatedCost : 0
  const order = orderUsage(registers, cur, undefined, { free: commercial ? 0 : registers, coils: commercial ? registers : 0, commercial })
  const address = uuid(canonicalText({ phase: 'qubit-bill', qubits, cur, commercial, unitRate }))
  return {
    phase: 'qubit-bill' as const,
    unit: rate.unit,
    registerQubits: LEAN_REGISTER,
    qubitsUsed: qubits,
    registers,
    currency: cur,
    standard: rate.standard,
    ratePerQubit: unitRate,
    marketUsdPerQubit: rate.usd,
    marketEurPerQubit: rate.eur,
    estimatedCost,
    billableAmount,
    commercial,
    order,
    uuid: address,
    holds: Boolean(qubits >= 0 && rate.usd > 0 && rate.eur > 0 && order.collection === 'orders'),
    theorems: ['Qpu.Verify.Uuid.free_is_122', 'textbook_capacity_conserved', 'textbook_billing_complete'] as const,
  }
}

export const PAYLOAD_SANDBOX_ALLOWED_HOSTS: ReadonlySet<string> = new Set([
  'qpu.uuidna.com',
  'qpu.psg.bg',
  'www.nist.gov',
  'csrc.nist.gov',
  'physics.nist.gov',
  'codata.org',
  'datascience.codata.org',
  'cdif.codata.org',
  'api.openalex.org',
  'zenodo.org',
  'payloadcms.com',
  'registry.npmjs.org',
  'api.github.com',
])

export const ADMIN_ROLES_SET: ReadonlySet<string> = new Set(['admin', 'coordinator', 'swarm-coordinator'])
export const WRITE_ROLES_SET: ReadonlySet<string> = new Set([
  'admin',
  'coordinator',
  'swarm-coordinator',
  'editor',
  'partner',
  'mcp-writer',
  'swarm-worker',
])
export const REVIEW_ROLES_SET: ReadonlySet<string> = new Set([
  'admin',
  'coordinator',
  'swarm-coordinator',
  'editor',
  'partner',
  'mcp-writer',
  'swarm-worker',
  'reviewer',
  'viewer',
  'contributor',
])

export const roleRank = (role: string): number => {
  if (ADMIN_ROLES_SET.has(role)) return 4
  if (WRITE_ROLES_SET.has(role)) return 3
  if (REVIEW_ROLES_SET.has(role)) return 2
  return 0
}

export const resolvePluginOrigin = (origin?: string | null): string =>
  trimTrailingSlashes(typeof origin === 'string' && origin.trim() ? origin.trim() : WEBSITE_ORIGIN)

export type RuntimeUser = {
  id?: string | null
  role?: string | null
  roles?: readonly string[]
  tenant?: string | null
  tenants?: readonly (string | { tenant?: string | { id?: string } | null; id?: string | null })[]
  teamRole?: string | null
  allowedModules?: readonly string[]
  allowedProducts?: readonly string[]
  allowedTools?: readonly string[]
} & Record<string, unknown>

export type AuthoritativeClockResolution = {
  nowMs: number
  nowSeconds: number
  stampIso: string
  monotonicTick: number
  rejectedClientClockOverrides: readonly string[]
}

const MAX_RUNTIME_RATE_LIMITS = 1024
const RUNTIME_RATE_LIMITS = new Map<string, { count: number; resetAtMs: number; lastClockMs: number }>()
const PROCESS_KERNEL_TOKEN = hex(sha384(utf8(canonicalText({ kernelBoot: LICENSE.address, origin: WEBSITE_ORIGIN, tick: 'qpu-kernel-token' }))))

export const issueInternalKernelToken = (): string => PROCESS_KERNEL_TOKEN

export const isVerifiedSystemKernelToken = (candidate: unknown): boolean =>
  typeof candidate === 'string' && candidate.length === PROCESS_KERNEL_TOKEN.length && sameHex(candidate, PROCESS_KERNEL_TOKEN)

export const resolveRuntimeSecret = (env?: { PAYLOAD_SECRET?: string }): string => {
  const fromEnv = env?.PAYLOAD_SECRET ?? (typeof process !== 'undefined' ? process.env?.PAYLOAD_SECRET : undefined)
  if (typeof fromEnv === 'string' && fromEnv.trim().length >= 16) return fromEnv.trim()
  return hex(sha384(utf8(canonicalText({ qpuRuntime: LICENSE.address, origin: WEBSITE_ORIGIN, role: 'payload-secret' }))))
}

export const resolveFailClosedRole = (args?: {
  contextRole?: unknown
  userRole?: unknown
  user?: RuntimeUser | null
}): string => {
  const norm = (v: unknown): string | null =>
    typeof v === 'string' && v.trim().length > 0 ? v.trim().toLowerCase() : null
  const ctxRole = norm(args?.contextRole)
  const usrRole = norm(args?.userRole) ?? norm(args?.user?.role) ?? norm(args?.user?.roles?.[0])
  if (usrRole && ctxRole) {
    return roleRank(ctxRole) < roleRank(usrRole) ? ctxRole : usrRole
  }
  return ctxRole ?? usrRole ?? DEFAULT_FAIL_CLOSED_ROLE
}

export const isAdminRole = (user?: RuntimeUser | null, req?: PayloadRequest): boolean =>
  ADMIN_ROLES_SET.has(resolveFailClosedRole({ contextRole: req?.context?.rbacRole, userRole: user?.role, user }))

export const isWriteRole = (user?: RuntimeUser | null, req?: PayloadRequest): boolean =>
  WRITE_ROLES_SET.has(resolveFailClosedRole({ contextRole: req?.context?.rbacRole, userRole: user?.role, user }))

export const isPrivilegedRole = (user?: RuntimeUser | null, req?: PayloadRequest): boolean =>
  roleRank(resolveFailClosedRole({ contextRole: req?.context?.rbacRole, userRole: user?.role, user })) >= 2

export const resolveOverrideAccess = (args?: {
  overrideAccess?: unknown
  context?: Record<string, unknown>
  trustedSystemToken?: unknown
}): boolean => {
  if (args?.overrideAccess !== true) return false
  const token = args?.trustedSystemToken ?? args?.context?.systemKernelToken
  return isVerifiedSystemKernelToken(token)
}

export const detectClientClockOverrides = (input?: Record<string, unknown> | null): string[] => {
  if (!input || typeof input !== 'object') return []
  return CLOCK_OVERRIDE_KEYS.filter((k) => Object.hasOwn(input, k) && input[k] !== undefined)
}

export const MAX_QUANTUM_CLOCK_MS = 8_640_000_000_000_000

export const assertValidQuantumTimestamp = (value: unknown, label = 'quantum-clock'): number => {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > MAX_QUANTUM_CLOCK_MS) {
    throw new Error(`invalid-${label}`)
  }
  return value
}

export const assertMonotonicQuantumTick = (prevMs: number, nextMs: number): number => {
  const prev = assertValidQuantumTimestamp(prevMs, 'quantum-clock-prev')
  const next = assertValidQuantumTimestamp(nextMs, 'quantum-clock-next')
  if (next < prev) {
    throw new Error('non-monotonic-quantum-clock')
  }
  return next
}

export const resolveAuthoritativeClock = (opts: {
  trustedNowMs?: number
  clientInput?: Record<string, unknown> | null
} = {}): AuthoritativeClockResolution => {
  const rejected = detectClientClockOverrides(opts.clientInput)
  const nowMs = opts.trustedNowMs !== undefined ? assertValidQuantumTimestamp(opts.trustedNowMs, 'quantum-clock') : clock()
  return {
    nowMs,
    nowSeconds: seconds(nowMs),
    stampIso: stamp(nowMs),
    monotonicTick: tick(),
    rejectedClientClockOverrides: rejected,
  }
}

export const resolveRuntimeAuthClock = (
  clientInput?: Record<string, unknown> | null,
  opts: { ttlSeconds?: number; trustedNowSeconds?: number } = {},
) => {
  const rejectedClientClockOverrides = detectClientClockOverrides(clientInput)
  const nowSec = opts.trustedNowSeconds !== undefined
    ? Math.floor(assertValidQuantumTimestamp(opts.trustedNowSeconds, 'quantum-clock'))
    : seconds()
  const ttl = Math.max(1, Math.floor(opts.ttlSeconds ?? 3600))
  const expiresAtSeconds = nowSec + ttl
  assertValidQuantumTimestamp(nowSec * 1000, 'quantum-clock')
  assertValidQuantumTimestamp(expiresAtSeconds * 1000, 'quantum-clock')
  return {
    issuedAtSeconds: nowSec,
    expiresAtSeconds,
    issuedAtIso: stamp(nowSec * 1000),
    expiresAtIso: stamp(expiresAtSeconds * 1000),
    rejectedClientClockOverrides,
  }
}

export type SlidingWindowEntry = { count: number; resetAtMs: number; lastClockMs: number }

export const stepSlidingWindowRateLimit = (
  store: Map<string, SlidingWindowEntry>,
  key: string,
  opts: {
    limit?: number
    windowMs?: number
    trustedNowMs?: number
    clientInput?: Record<string, unknown> | null
    maxKeys?: number
  } = {},
) => {
  const limit = Math.max(1, Math.floor(opts.limit ?? 30))
  const windowMs = Math.max(100, Math.floor(opts.windowMs ?? 60_000))
  const maxKeys = Math.max(16, Math.floor(opts.maxKeys ?? MAX_RUNTIME_RATE_LIMITS))
  const resolved = resolveAuthoritativeClock({
    trustedNowMs: opts.trustedNowMs,
    clientInput: opts.clientInput,
  })
  const now = resolved.nowMs
  const cleanKey = key.trim() || 'default'
  const existing = store.get(cleanKey)
  if (existing && now < existing.lastClockMs) {
    throw new Error('non-monotonic-quantum-clock')
  }
  if (!existing || now >= existing.resetAtMs) {
    const entry: SlidingWindowEntry = { count: 1, resetAtMs: now + windowMs, lastClockMs: now }
    if (store.has(cleanKey)) store.delete(cleanKey)
    else if (store.size >= maxKeys) {
      const oldest = store.keys().next().value
      if (oldest !== undefined) store.delete(oldest)
    }
    store.set(cleanKey, entry)
    return {
      allowed: true,
      remaining: limit - 1,
      limit,
      resetAtMs: entry.resetAtMs,
      retryAfterMs: 0,
      clockStamp: resolved.stampIso,
      rejectedClockOverrides: resolved.rejectedClientClockOverrides,
    }
  }
  existing.lastClockMs = now
  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      limit,
      resetAtMs: existing.resetAtMs,
      retryAfterMs: Math.max(0, existing.resetAtMs - now),
      clockStamp: resolved.stampIso,
      rejectedClockOverrides: resolved.rejectedClientClockOverrides,
    }
  }
  existing.count += 1
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    limit,
    resetAtMs: existing.resetAtMs,
    retryAfterMs: 0,
    clockStamp: resolved.stampIso,
    rejectedClockOverrides: resolved.rejectedClientClockOverrides,
  }
}

export const enforceRuntimeRateLimit = (
  key: string,
  opts: {
    limit?: number
    windowMs?: number
    trustedNowMs?: number
    clientInput?: Record<string, unknown> | null
  } = {},
) => stepSlidingWindowRateLimit(RUNTIME_RATE_LIMITS, key, opts)

export const paginateDocs = <T>(docs: readonly T[], limit = 50, page = 1) => {
  const totalDocs = docs.length
  const safeLimit = Math.max(1, limit || 50)
  const safePage = Math.max(1, page || 1)
  const totalPages = Math.max(1, Math.ceil(totalDocs / safeLimit))
  const offset = (safePage - 1) * safeLimit
  return {
    docs: docs.slice(offset, offset + safeLimit),
    totalDocs,
    limit: safeLimit,
    totalPages,
    page: safePage,
    pagingCounter: offset + 1,
    hasPrevPage: safePage > 1,
    hasNextPage: safePage < totalPages,
    prevPage: safePage > 1 ? safePage - 1 : null,
    nextPage: safePage < totalPages ? safePage + 1 : null,
  }
}

export const extractUserTenants = (user?: RuntimeUser | null): string[] => {
  const out = new Set<string>()
  if (typeof user?.tenant === 'string' && user.tenant.trim()) out.add(user.tenant.trim())
  if (Array.isArray(user?.tenants)) {
    for (const item of user.tenants) {
      if (typeof item === 'string' && item.trim()) {
        out.add(item.trim())
      } else if (item && typeof item === 'object') {
        const t = item.tenant
        if (typeof t === 'string' && t.trim()) out.add(t.trim())
        else if (t && typeof t === 'object' && typeof t.id === 'string' && t.id.trim()) out.add(t.id.trim())
        else if (typeof item.id === 'string' && item.id.trim()) out.add(item.id.trim())
      }
    }
  }
  return [...out]
}

export const resolveActiveTenant = (user?: RuntimeUser | null, req?: PayloadRequest): string | null => {
  const reqTenant = typeof req?.context?.tenant === 'string' && req.context.tenant.trim() ? req.context.tenant.trim() : null
  if (reqTenant) return reqTenant
  const userTenants = extractUserTenants(user)
  return userTenants[0] ?? null
}

export const resolveTenantConstraint = (user?: RuntimeUser | null, req?: PayloadRequest): {
  conflict: boolean
  tenants: string[]
  where: Where | null
} => {
  const admin = isAdminRole(user, req)
  const reqTenant = typeof req?.context?.tenant === 'string' && req.context.tenant.trim() ? req.context.tenant.trim() : null
  const userTenants = extractUserTenants(user)
  if (!admin && reqTenant && (!user || userTenants.length === 0 || !userTenants.includes(reqTenant))) {
    return { conflict: true, tenants: [], where: null }
  }
  const tenants = reqTenant ? [reqTenant] : userTenants
  if (admin && tenants.length === 0) {
    return { conflict: false, tenants: [], where: null }
  }
  if (tenants.length === 0) {
    return {
      conflict: false,
      tenants: [],
      where: {
        or: [
          { tenant: { exists: false } },
          { tenant: { equals: null } },
        ],
      },
    }
  }
  return {
    conflict: false,
    tenants,
    where: {
      or: [
        tenants.length === 1 ? { tenant: { equals: tenants[0] } } : { tenant: { in: tenants } },
        { tenant: { exists: false } },
        { tenant: { equals: null } },
      ],
    },
  }
}

const UNSAFE_PATH_SEGMENTS = new Set(['__proto__', 'constructor', 'prototype'])

export const valueAtPath = (doc: unknown, fieldPath: string): unknown => {
  if (!fieldPath || doc === null || doc === undefined) return undefined
  const parts = fieldPath.split('.').filter(Boolean)
  let cur: unknown = doc
  for (const part of parts) {
    if (UNSAFE_PATH_SEGMENTS.has(part)) return undefined
    if (Array.isArray(cur)) {
      const idx = Number(part)
      if (Number.isInteger(idx) && idx >= 0 && idx < cur.length) {
        cur = cur[idx]
      } else {
        cur = cur.map((item) => (item && typeof item === 'object' ? (item as Record<string, unknown>)[part] : undefined))
      }
      continue
    }
    if (cur && typeof cur === 'object') {
      cur = (cur as Record<string, unknown>)[part]
      continue
    }
    return undefined
  }
  return cur
}

const unwrapScalar = (val: unknown): unknown => {
  if (val && typeof val === 'object' && !Array.isArray(val)) {
    const rec = val as Record<string, unknown>
    if (rec.id !== undefined) return rec.id
    if (rec.value !== undefined) return rec.value
  }
  return val
}

const resolvePlaceholderValue = (raw: unknown, user?: RuntimeUser | null): unknown => {
  if (typeof raw === 'string') {
    if (raw === '$user') return user?.id ?? null
    if (raw === '$tenant') return extractUserTenants(user)[0] ?? null
    if (raw === '$tenants') return extractUserTenants(user)
    return raw
  }
  if (Array.isArray(raw)) {
    return raw.map((item) => resolvePlaceholderValue(item, user))
  }
  if (isPlainObject(raw)) {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (!isUnsafeObjectKey(k)) out[k] = resolvePlaceholderValue(v, user)
    }
    return out
  }
  return raw
}

export const resolveWherePlaceholders = (where: Where, user?: RuntimeUser | null): Where =>
  resolvePlaceholderValue(where, user) as Where

const scalarEquals = (actual: unknown, expected: unknown): boolean => {
  if (actual === expected) return true
  const unwrapped = unwrapScalar(actual)
  if (unwrapped === expected) return true
  if (Array.isArray(actual)) {
    return actual.some((item) => scalarEquals(item, expected))
  }
  return false
}

const matchesOperator = (actual: unknown, op: string, rawTarget: unknown, user?: RuntimeUser | null): boolean => {
  const target = resolvePlaceholderValue(rawTarget, user)
  switch (op) {
    case 'equals':
      return scalarEquals(actual, target)
    case 'not_equals':
      return !scalarEquals(actual, target)
    case 'in': {
      if (!Array.isArray(target)) return false
      if (Array.isArray(actual)) return actual.some((item) => target.some((t) => scalarEquals(item, t)))
      return target.some((t) => scalarEquals(actual, t))
    }
    case 'not_in': {
      if (!Array.isArray(target)) return true
      if (Array.isArray(actual)) return !actual.some((item) => target.some((t) => scalarEquals(item, t)))
      return !target.some((t) => scalarEquals(actual, t))
    }
    case 'all': {
      if (!Array.isArray(target) || !Array.isArray(actual)) return false
      return target.every((t) => actual.some((item) => scalarEquals(item, t)))
    }
    case 'exists':
      return (actual !== undefined && actual !== null) === Boolean(target)
    case 'contains': {
      if (Array.isArray(actual)) {
        if (isPlainObject(target)) {
          return actual.some((item) => isPlainObject(item) && matchesWhere(item as Record<string, unknown>, target as Where, user))
        }
        return actual.some((item) => scalarEquals(item, target) || String(item).toLowerCase().includes(String(target ?? '').toLowerCase()))
      }
      if (actual === undefined || actual === null) return false
      return String(actual).toLowerCase().includes(String(target ?? '').toLowerCase())
    }
    case 'like': {
      if (actual === undefined || actual === null) return false
      const hay = String(actual).toLowerCase()
      const words = String(target ?? '').toLowerCase().split(/\s+/).filter(Boolean)
      return words.length === 0 ? true : words.every((w) => hay.includes(w))
    }
    case 'not_like': {
      if (actual === undefined || actual === null) return true
      const hay = String(actual).toLowerCase()
      const words = String(target ?? '').toLowerCase().split(/\s+/).filter(Boolean)
      return words.length === 0 ? false : !words.every((w) => hay.includes(w))
    }
    case 'greater_than':
      return typeof actual === 'number' && typeof target === 'number' && actual > target
    case 'greater_than_equal':
      return typeof actual === 'number' && typeof target === 'number' && actual >= target
    case 'less_than':
      return typeof actual === 'number' && typeof target === 'number' && actual < target
    case 'less_than_equal':
      return typeof actual === 'number' && typeof target === 'number' && actual <= target
    default:
      return false
  }
}

export const matchesWhere = (
  doc: Record<string, unknown>,
  where: Where | Record<string, unknown> | boolean | null | undefined,
  user?: RuntimeUser | null,
): boolean => {
  if (where === false || where === null || where === undefined) return false
  if (where === true) return true
  if (typeof where !== 'object') return false
  const entries = Object.entries(where)
  if (entries.length === 0) return true

  for (const [key, val] of entries) {
    if (key === 'and') {
      if (!Array.isArray(val)) return false
      if (!val.every((sub) => matchesWhere(doc, sub as Where, user))) return false
      continue
    }
    if (key === 'or') {
      if (!Array.isArray(val)) return false
      if (val.length === 0 || !val.some((sub) => matchesWhere(doc, sub as Where, user))) return false
      continue
    }
    if (!val || typeof val !== 'object' || Array.isArray(val)) return false
    const actual = valueAtPath(doc, key)
    const ops = Object.entries(val as WhereField)
    if (ops.length === 0) continue
    for (const [op, target] of ops) {
      if (!matchesOperator(actual, op, target, user)) return false
    }
  }
  return true
}

export const filterDocsByAccess = <T extends Record<string, unknown>>(
  docs: readonly T[],
  accessResult: AccessResult | Record<string, unknown> | boolean | null | undefined,
  user?: RuntimeUser | null,
): T[] => {
  if (accessResult === false || accessResult === null || accessResult === undefined) return []
  if (accessResult === true) return [...docs]
  return docs.filter((doc) => matchesWhere(doc, accessResult, user))
}

export const combinePayloadWhere = (...constraints: readonly (Where | boolean | null | undefined)[]): boolean | Where => {
  const whereList: Where[] = []
  for (const c of constraints) {
    if (c === false) return false
    if (c && typeof c === 'object' && Object.keys(c).length > 0) {
      whereList.push(c)
    }
  }
  if (whereList.length === 0) return true
  return combineWhereConstraints(whereList, 'and')
}

export const createRuntimePayloadRequest = (args: {
  user?: RuntimeUser | null
  context?: Record<string, unknown>
  data?: Record<string, unknown>
  query?: Record<string, unknown>
  headers?: HeadersInit
  pathname?: string
  method?: string
  operation?: 'create' | 'read' | 'update' | 'delete'
  payload?: unknown
} = {}): PayloadRequest => {
  const headers = new Headers(args.headers)
  const rawContext = { ...(args.context ?? {}) }
  const overrideAllowed = resolveOverrideAccess({
    overrideAccess: rawContext.overrideAccess,
    context: rawContext,
  })
  rawContext.overrideAccess = overrideAllowed
  const resolvedLocale = resolveRequestLocale({
    locale: typeof rawContext.locale === 'string' ? rawContext.locale : undefined,
    dialect: typeof rawContext.dialect === 'string' ? rawContext.dialect : undefined,
    headers,
    query: args.query,
  })
  const translateFn = (key: string) => translateFrameworkKey(key, resolvedLocale.dialect).text
  const reqObj = {
    context: rawContext,
    user: (args.user ?? null) as PayloadRequest['user'],
    data: args.data ?? {},
    query: args.query ?? {},
    headers,
    locale: resolvedLocale.locale,
    fallbackLocale: 'en',
    payloadAPI: 'local' as const,
    operation: args.operation,
    pathname: args.pathname ?? '/api/products',
    protocol: 'https:',
    host: new URL(WEBSITE_ORIGIN).hostname,
    href: `${WEBSITE_ORIGIN}${args.pathname ?? '/api/products'}`,
    origin: WEBSITE_ORIGIN,
    port: '',
    search: '',
    searchParams: new URLSearchParams(),
    hash: '',
    payload: (args.payload ?? { config: {} }) as PayloadRequest['payload'],
    payloadDataLoader: { find: async () => ({ docs: [], totalDocs: 0, limit: 10, totalPages: 1, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }) },
    t: translateFn as unknown as PayloadRequest['t'],
    i18n: { language: resolvedLocale.locale, t: translateFn } as unknown as PayloadRequest['i18n'],
  }
  return reqObj as unknown as PayloadRequest
}

export const evaluateAccessSync = (
  access: ((args: { req: PayloadRequest; id?: string | number; data?: Record<string, unknown> }) => AccessResult | Promise<AccessResult>) | undefined,
  req: PayloadRequest,
  doc?: Record<string, unknown>,
): { allowed: boolean; constraint: AccessResult; matchesDoc: boolean } => {
  if (!access) {
    const hasUser = Boolean(req.user)
    return { allowed: hasUser, constraint: hasUser, matchesDoc: hasUser }
  }
  const res = access({ req, id: doc?.id as string | number | undefined, data: req.data })
  if (res && typeof (res as Promise<AccessResult>).then === 'function') {
    return { allowed: false, constraint: false, matchesDoc: false }
  }
  const syncRes = res as AccessResult
  if (syncRes === false || syncRes === null || syncRes === undefined) {
    return { allowed: false, constraint: false, matchesDoc: false }
  }
  if (syncRes === true) {
    return { allowed: true, constraint: true, matchesDoc: true }
  }
  const matchesDoc = doc ? matchesWhere(doc, syncRes, req.user as RuntimeUser | null) : true
  return { allowed: matchesDoc, constraint: syncRes, matchesDoc }
}

export const executePayloadAccess = async (args: {
  access?: Access
  req: PayloadRequest
  id?: string | number
  slug: string
  data?: Record<string, unknown>
  disableErrors?: boolean
}): Promise<AccessResult> =>
  executePayloadAccessFn(
    {
      id: args.id,
      slug: args.slug,
      data: args.data,
      disableErrors: args.disableErrors ?? true,
      req: args.req,
    },
    args.access,
  )

const buildTheoremScopeWhere = (user: RuntimeUser | null | undefined, req?: PayloadRequest): Where | null => {
  const allowedModules = Array.isArray(user?.allowedModules)
    ? user.allowedModules
    : Array.isArray(req?.context?.allowedModules)
      ? (req.context.allowedModules as string[])
      : null
  const allowedProducts = Array.isArray(user?.allowedProducts)
    ? user.allowedProducts
    : Array.isArray(req?.context?.allowedProducts)
      ? (req.context.allowedProducts as string[])
      : null
  const parts: Where[] = []
  if (allowedModules && allowedModules.length > 0) {
    parts.push({ module: { in: [...allowedModules] } })
  }
  if (allowedProducts && allowedProducts.length > 0) {
    parts.push({
      or: [
        { id: { in: [...allowedProducts] } },
        { productId: { in: [...allowedProducts] } },
      ],
    })
  }
  if (parts.length === 0) return null
  return parts.length === 1 ? parts[0]! : { and: parts }
}

const buildTenantAndDraftReadAccess = (slug: PayloadCollectionSlug): Access => ({ req }) => {
  const user = (req.user ?? null) as RuntimeUser | null
  const admin = isAdminRole(user, req)
  const tenantResolution = resolveTenantConstraint(user, req)
  if (tenantResolution.conflict) return false

  if (slug === 'users' || slug === 'audit-events' || slug === 'exports' || slug === 'form-submissions' || slug === 'wallets') {
    if (!user && !admin) return false
    if (admin) {
      if (tenantResolution.tenants.length === 0) return true
      return tenantResolution.tenants.length === 1
        ? { tenant: { equals: tenantResolution.tenants[0] } }
        : { tenant: { in: tenantResolution.tenants } }
    }
    const ownerWhere: Where = slug === 'wallets'
      ? { or: [{ owner: { equals: '$user' } }, { actor: { equals: '$user' } }, { user: { equals: '$user' } }] }
      : { or: [{ id: { equals: '$user' } }, { actor: { equals: '$user' } }, { owner: { equals: '$user' } }] }
    return tenantResolution.where ? { and: [tenantResolution.where, ownerWhere] } : ownerWhere
  }

  const constraints: Where[] = []
  if (tenantResolution.where) {
    constraints.push(tenantResolution.where)
  }
  if (!admin && !isWriteRole(user, req)) {
    constraints.push({
      or: [
        { _status: { equals: 'published' } },
        { _status: { exists: false } },
      ],
    })
  }
  const theoremScope = buildTheoremScopeWhere(user, req)
  if (theoremScope && (slug === 'products' || slug === 'variants' || slug === 'computations')) {
    constraints.push(theoremScope)
  }
  if (constraints.length === 0) return true
  return constraints.length === 1 ? constraints[0]! : { and: constraints }
}

const buildCollectionWriteAccess = (slug: PayloadCollectionSlug, action: 'create' | 'update' | 'delete'): Access => ({ req }) => {
  const user = (req.user ?? null) as RuntimeUser | null
  const admin = isAdminRole(user, req)
  if (action === 'delete') {
    if (!admin) return false
  } else if (!isWriteRole(user, req)) {
    return false
  }
  const tenantResolution = resolveTenantConstraint(user, req)
  if (tenantResolution.conflict) return false

  const constraints: Where[] = []
  if (tenantResolution.where) {
    constraints.push(tenantResolution.where)
  }
  if (slug === 'wallets' && !admin) {
    constraints.push({ or: [{ owner: { equals: '$user' } }, { actor: { equals: '$user' } }] })
  }
  if (slug === 'products' || slug === 'variants' || slug === 'computations') {
    const theoremScope = buildTheoremScopeWhere(user, req)
    if (theoremScope) constraints.push(theoremScope)
  }
  if (constraints.length === 0) return true
  return constraints.length === 1 ? constraints[0]! : { and: constraints }
}

const makeCollectionConfig = (
  slug: PayloadCollectionSlug,
  opts: { origin?: string; schedulePublish?: boolean } = {},
): CollectionConfig => {
  const baseFields: CollectionConfig['fields'] = [
    { name: 'id', type: 'text', required: true },
    { name: 'title', type: 'text', localized: true },
    { name: 'summary', type: 'textarea', localized: true },
    { name: 'slug', type: 'text' },
    { name: 'tenant', type: 'text' },
    { name: '_status', type: 'select', options: ['draft', 'published'], defaultValue: 'published' },
  ]
  if (slug === 'products' || slug === 'variants' || slug === 'computations') {
    baseFields.push(
      { name: 'theorem', type: 'text' },
      { name: 'module', type: 'text' },
      { name: 'productId', type: 'text' },
      { name: 'octant', type: 'text' },
    )
  }
  if (slug === 'users') {
    baseFields.push(
      { name: 'role', type: 'select', options: ['admin', 'coordinator', 'editor', 'partner', 'reviewer', 'viewer', 'guest-reader'], defaultValue: 'guest-reader' },
    )
  }
  if (slug === 'redirects') {
    baseFields.push(
      { name: 'from', type: 'text' },
      { name: 'to', type: 'json' },
      { name: 'referrerId', type: 'text' },
      { name: 'expiresAt', type: 'number' },
      { name: 'revoked', type: 'checkbox' },
    )
  }
  if (slug === 'wallets') {
    baseFields.push(
      { name: 'owner', type: 'text' },
      { name: 'actor', type: 'text' },
      { name: 'role', type: 'text' },
      { name: 'coinBalance', type: 'number' },
      { name: 'tokenBalance', type: 'number' },
      { name: 'lockedCoins', type: 'number' },
      { name: 'currency', type: 'text' },
      { name: 'headHash', type: 'text' },
      { name: 'coins', type: 'json' },
      { name: 'ledger', type: 'json' },
      { name: 'revoked', type: 'checkbox' },
    )
  }
  const base: CollectionConfig = {
    slug,
    admin: buildCollectionAdminConfig(slug, opts.origin),
    versions: buildCollectionVersionsConfig(slug, { schedulePublish: opts.schedulePublish }),
    access: {
      admin: ({ req }) => {
        const user = (req.user ?? null) as RuntimeUser | null
        return Boolean(user && isPrivilegedRole(user, req))
      },
      read: buildTenantAndDraftReadAccess(slug),
      create: buildCollectionWriteAccess(slug, 'create'),
      update: buildCollectionWriteAccess(slug, 'update'),
      delete: buildCollectionWriteAccess(slug, 'delete'),
    },
    hooks: {
      afterRead: [
        ({ doc, req }) => {
          const reqLoc = typeof req?.locale === 'string' ? req.locale : (typeof req?.context?.locale === 'string' ? String(req.context.locale) : 'en')
          const reqDialect = typeof req?.context?.dialect === 'string' ? String(req.context.dialect) : undefined
          if ((reqLoc === 'en' && !reqDialect && req?.context?.translate !== true) || !doc || typeof doc !== 'object') {
            return doc
          }
          const loc = localizePayloadData(doc, { from: 'en', to: reqLoc, dialect: reqDialect })
          return { ...doc, _localized: loc }
        },
      ],
    },
    fields: buildSecuredAdminFields(slug, baseFields),
  }
  if (slug === 'users') {
    base.auth = { useAPIKey: true }
  }
  return base
}

export const buildQpuCollectionConfigs = (opts: { origin?: string; schedulePublish?: boolean } = {}): CollectionConfig[] =>
  ALL_PAYLOAD_COLLECTION_SLUGS.map((slug) => makeCollectionConfig(slug, opts))

export const buildQpuGlobalConfigs = (opts: { origin?: string } = {}): GlobalConfig[] =>
  SDK_GLOBALS.map((slug: SdkGlobal) => ({
    slug,
    admin: buildGlobalAdminConfig(slug, opts.origin),
    access: {
      read: () => true,
      update: ({ req }) => isAdminRole((req.user ?? null) as RuntimeUser | null, req),
    },
    fields: [
      { name: 'slug', type: 'text' },
      { name: 'view', type: 'text' },
      { name: 'data', type: 'json' },
    ],
  }))

export const PAYLOAD_DEFAULT_POPULATE_DEPTH = 2 as const

export const QPU_PUBLIC_GRANT_CATALOG = {
  institutionalTracks: [
    { id: 'nist-pqc-metrology', institution: 'NIST-NCCoE', region: 'US', focus: 'post-quantum-migration-and-acvp-vectors', pqcSecurityEvidence: 'fips-203-204-205-hss-lms-zero-advisory-gate', efficiencyEvidence: 'kernel-decide-submillisecond-acvp-verification', theorem: 'textbook_pqc_standards_three' },
    { id: 'eu-horizon-nis2-dora', institution: 'European-Commission-ENISA', region: 'EU', focus: 'nis2-dora-critical-infrastructure-resilience', pqcSecurityEvidence: 'cnsa2-tls13-aad-and-steane-qec-fallbacks', efficiencyEvidence: 'cloudflare-workers-110ms-coldstart-cache', theorem: 'textbook_physical_evidence' },
    { id: 'sovereign-tech-agency', institution: 'Sovereign-Tech-Agency', region: 'EU', focus: 'open-source-infrastructure-supply-chain-hardening', pqcSecurityEvidence: 'sha40-pinned-workflows-and-signed-commits', efficiencyEvidence: 'shared-textencoder-and-hkdf-key-reuse-prs', theorem: 'textbook_physical_evidence' },
    { id: 'openssf-linux-foundation', institution: 'OpenSSF-Alpha-Omega', region: 'GLOBAL', focus: 'npm-github-ecosystem-vulnerability-elimination', pqcSecurityEvidence: 'zero-alert-codeql-and-repair-override-bot', efficiencyEvidence: 'scan-follow-self-patch-pipeline-dedup', theorem: 'textbook_leaks_redacted' },
    { id: 'nsf-darpa-quantum', institution: 'NSF-DARPA-QEC', region: 'US', focus: 'fault-tolerant-quantum-error-correction', pqcSecurityEvidence: 'steane-713-sigma-involution-bounds', efficiencyEvidence: 'register-capacity-and-cirq-stim-parity', theorem: 'textbook_physical_evidence' },
    { id: 'lean-fro-formal-methods', institution: 'Lean-FRO-Community', region: 'GLOBAL', focus: 'formal-verification-of-cryptography-and-ai', pqcSecurityEvidence: 'kernel-decide-theorems-zero-sorry-zero-stubs', efficiencyEvidence: 'content-addressed-receipt-caching', theorem: 'textbook_physical_evidence' },
    { id: 'uk-ncsc-ukri-quantum', institution: 'UK-NCSC-UKRI', region: 'UK', focus: 'quantum-safe-telecoms-and-public-sector-sdks', pqcSecurityEvidence: 'mldsa87-offline-licences-and-zero-leak-errors', efficiencyEvidence: 'token-free-deterministic-mcp-tools', theorem: 'textbook_leaks_redacted' },
    { id: 'cipm-bipm-metrology', institution: 'BIPM-CIPM-MRA', region: 'GLOBAL', focus: 'international-metrology-nmi-crosswalk', pqcSecurityEvidence: 'timestamped-beacon-pulses-and-zenodo-doi-chain', efficiencyEvidence: 'dual-pyramid-double-torus-64hexbit-sharding', theorem: 'textbook_physical_evidence' },
  ],
  pqcRewardTracks: [
    { id: 'ef-poseidon-prize', foundation: 'Ethereum-Foundation', currency: 'USD', rewardUsd: 1_000_000, focus: 'poseidon-hash-hardening-leanvm', targetRepo: 'ethereum/go-ethereum', theorem: 'textbook_pqc_standards_three' },
    { id: 'ef-proximity-prize', foundation: 'Ethereum-Foundation', currency: 'USD', rewardUsd: 1_000_000, focus: 'leansphincs-leanxmss-hegota-2027', targetRepo: 'paradigmxyz/reth', theorem: 'textbook_pqc_standards_three' },
    { id: 'bitcoin-opensats-pq', foundation: 'OpenSats-Brink-Ecosystem', currency: 'USD', rewardUsd: 10_000_000, focus: 'bip360-shrincs-slhdsa-pqc', targetRepo: 'bitcoin/bitcoin', theorem: 'textbook_pqc_standards_three' },
    { id: 'solana-foundation-pq', foundation: 'Solana-Foundation', currency: 'USD', rewardUsd: 500_000, focus: 'ed25519-validator-pqc-agility', targetRepo: 'anza-xyz/agave', theorem: 'textbook_pqc_standards_three' },
    { id: 'zcash-zcg-bonsai', foundation: 'Zcash-Community-Grants', currency: 'USD', rewardUsd: 500_000, focus: 'bonsai-shielded-zk-pqc', targetRepo: 'zcash/zcash', theorem: 'textbook_leaks_redacted' },
    { id: 'polkadot-algorand-pq', foundation: 'Web3-Algorand-Foundations', currency: 'USD', rewardUsd: 1_000_000, focus: 'jam-falcon-fips204-205-runtime', targetRepo: 'paritytech/polkadot-sdk', theorem: 'textbook_physical_evidence' },
  ],
  commerceWorkPathways: [
    { id: 'grants', portal: 'Grants.gov', portalUrl: 'https://www.grants.gov', apiUrl: 'https://api.grants.gov/v1/api/search2', bureaus: 'DOC-NIST-NOAA-EDA-NTIA-MBDA', focus: 'doc-nist-noaa-eda-ntia-grants', theorem: 'textbook_physical_evidence' },
    { id: 'small-business-sbir', portal: 'DOC-OSDBU-SBIR', portalUrl: 'https://www.commerce.gov/work-with-us', bureaus: 'OSDBU-NIST-NOAA', focus: 'osdbu-sbir-sttr-rd-awards', theorem: 'textbook_physical_evidence' },
  ],
  realtimeFeeds: [
    { id: 'federal-register-commerce', kind: 'json-api', agencySlug: 'commerce-department', url: 'https://www.federalregister.gov/api/v1/documents.json?conditions%5Bagencies%5D%5B%5D=commerce-department&per_page=10&order=newest' },
    { id: 'grants-gov-doc', kind: 'grants-api', agencySlug: 'commerce-department', url: 'https://api.grants.gov/v1/api/search2' },
    { id: 'nist-news-rss', kind: 'rss-xml', agencySlug: 'national-institute-of-standards-and-technology', url: 'https://www.nist.gov/news-events/news/rss.xml' },
  ],
} as const

export type QfsAuditOp =
  | 'create'
  | 'updateOne'
  | 'updateMany'
  | 'deleteOne'
  | 'deleteMany'
  | 'upsert'
  | 'createGlobal'
  | 'updateGlobal'
  | 'createVersion'
  | 'createGlobalVersion'

export type QfsAuditEntry = {
  readonly seq: number
  readonly op: QfsAuditOp
  readonly collection: string
  readonly docId: string
  readonly contentHash: string
  readonly merkleRoot: string
  readonly sealUuid: string
  readonly valid: boolean
  readonly clockMs: number
  readonly tick: number
}

export type QfsBinding0Hook = (entry: QfsAuditEntry) => void

export type QfsInMemoryStore = {
  collections: Map<string, Map<string, Record<string, unknown>>>
  globals: Map<string, Record<string, unknown>>
  versions: Map<string, Record<string, unknown>[]>
  merkleLog: QfsAuditEntry[]
  merkleRoot: string
  headSeq: number
  stateSnapshotHash?: string
}

const QFS_GENESIS_MERKLE_ROOT = 'qfs-merkle-genesis'
let customQfsBinding0Hook: QfsBinding0Hook | null = null

export const registerQfsBinding0 = (hook: QfsBinding0Hook | null): void => {
  customQfsBinding0Hook = hook
}

const computeQfsSnapshotHash = (store: Pick<QfsInMemoryStore, 'collections' | 'globals'>): string => {
  const collections = [...store.collections.entries()]
    .filter(([, bucket]) => bucket.size > 0)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([col, bucket]) => [
      col,
      [...bucket.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([id, doc]) => [id, doc]),
    ])
  const globals = [...store.globals.entries()].sort((a, b) => a[0].localeCompare(b[0]))
  return hex(sha384(utf8(canonicalText({ collections, globals }))))
}

const QFS_EMPTY_SNAPSHOT_HASH = computeQfsSnapshotHash({ collections: new Map(), globals: new Map() })

export const createQfsInMemoryStore = (): QfsInMemoryStore => ({
  collections: new Map(),
  globals: new Map(),
  versions: new Map(),
  merkleLog: [],
  merkleRoot: QFS_GENESIS_MERKLE_ROOT,
  headSeq: 0,
  stateSnapshotHash: QFS_EMPTY_SNAPSHOT_HASH,
})

const hashQfsAuditStep = (
  prevRoot: string,
  seq: number,
  op: QfsAuditOp,
  collection: string,
  docId: string,
  contentHash: string,
): string => hex(sha384(utf8(canonicalText({ prevRoot, seq, op, collection, docId, contentHash }))))

export const recordQfsMutation = (
  store: QfsInMemoryStore,
  op: QfsAuditOp,
  collection: string,
  docId: string,
  payload: unknown,
): QfsAuditEntry => {
  const prevRoot = store.merkleRoot || QFS_GENESIS_MERKLE_ROOT
  const seq = store.headSeq
  const contentHash = hex(sha384(utf8(canonicalText(payload ?? null))))
  const merkleRoot = hashQfsAuditStep(prevRoot, seq, op, collection, docId, contentHash)
  const sealUuid = uuid(merkleRoot)
  const sealed = seal(sealUuid)
  const entry: QfsAuditEntry = {
    seq,
    op,
    collection,
    docId,
    contentHash,
    merkleRoot,
    sealUuid,
    valid: sealed.valid,
    clockMs: clock(),
    tick: tick(),
  }
  store.merkleLog.push(entry)
  store.merkleRoot = merkleRoot
  store.headSeq = seq + 1
  store.stateSnapshotHash = computeQfsSnapshotHash(store)
  if (customQfsBinding0Hook) customQfsBinding0Hook(entry)
  return entry
}

export const verifyQfsStoreIntegrity = (store: QfsInMemoryStore) => {
  const violations: string[] = []
  let prevRoot = QFS_GENESIS_MERKLE_ROOT
  for (let i = 0; i < store.merkleLog.length; i += 1) {
    const entry = store.merkleLog[i]!
    if (entry.seq !== i) violations.push(`qfs-seq-mismatch:${i}`)
    const expectedRoot = hashQfsAuditStep(
      prevRoot,
      entry.seq,
      entry.op,
      entry.collection,
      entry.docId,
      entry.contentHash,
    )
    if (entry.merkleRoot !== expectedRoot) violations.push(`qfs-merkle-mismatch:${i}`)
    if (entry.sealUuid !== uuid(entry.merkleRoot) || !seal(entry.sealUuid).valid) {
      violations.push(`qfs-seal-invalid:${i}`)
    }
    prevRoot = entry.merkleRoot
  }
  if (store.headSeq !== store.merkleLog.length) violations.push('qfs-head-seq-mismatch')
  if (store.merkleRoot !== prevRoot) violations.push('qfs-head-root-mismatch')
  let totalDocs = 0
  for (const bucket of store.collections.values()) totalDocs += bucket.size
  const actualSnapshotHash = computeQfsSnapshotHash(store)
  if (typeof store.stateSnapshotHash === 'string') {
    if (store.stateSnapshotHash !== actualSnapshotHash) violations.push('qfs-state-tampered')
  } else if (store.headSeq === 0 && (totalDocs > 0 || store.globals.size > 0)) {
    violations.push('qfs-state-tampered')
  }
  const holds = violations.length === 0
  return {
    ok: holds,
    intact: holds,
    holds,
    entriesCount: store.merkleLog.length,
    headSeq: store.headSeq,
    merkleRoot: store.merkleRoot,
    collectionsCount: store.collections.size,
    globalsCount: store.globals.size,
    totalDocs,
    receipt: uuid(canonicalText({ phase: 'qfs-integrity', merkleRoot: store.merkleRoot, headSeq: store.headSeq, holds })),
    violations,
  }
}

const getBucket = (store: QfsInMemoryStore, collection: string): Map<string, Record<string, unknown>> => {
  let bucket = store.collections.get(collection)
  if (!bucket) {
    bucket = new Map()
    store.collections.set(collection, bucket)
  }
  return bucket
}

export const createQfsDatabaseAdapterResult = async (store: QfsInMemoryStore = createQfsInMemoryStore()): Promise<Config['db']> => {
  const createDatabaseAdapter = await loadCreateDatabaseAdapter()
  return {
    name: 'qfs-raid',
    defaultIDType: 'text',
    allowIDOnCreate: true,
    init: ({ payload }: { payload: Payload }) =>
      createDatabaseAdapter<BaseDatabaseAdapter>({
        name: 'qfs-raid',
        packageName: '@uuidna/qpu-qfs-raid',
        defaultIDType: 'text',
        allowIDOnCreate: true,
        payload,
        connect: async () => {},
        init: async () => {},
        destroy: async () => {},
        find: async ({ collection, where, limit = 50, page = 1, req }) => {
          const user = (req?.user ?? null) as RuntimeUser | null
          const docs = [...getBucket(store, collection).values()].filter((d) => matchesWhere(d, where ?? {}, user))
          return paginateDocs(docs, limit, page) as never
        },
        findOne: async ({ collection, where, req }) => {
          const user = (req?.user ?? null) as RuntimeUser | null
          const found = [...getBucket(store, collection).values()].find((d) => matchesWhere(d, where ?? {}, user))
          return (found ?? null) as never
        },
        findDistinct: async ({ collection, field, where, req }) => {
          const user = (req?.user ?? null) as RuntimeUser | null
          const docs = [...getBucket(store, collection).values()].filter((d) => matchesWhere(d, where ?? {}, user))
          const seen = new Set<string>()
          const values: Record<string, unknown>[] = []
          for (const d of docs) {
            const val = valueAtPath(d, field)
            const key = canonicalText(val ?? null)
            if (!seen.has(key)) {
              seen.add(key)
              values.push({ [field]: val })
            }
          }
          return {
            values,
            totalDocs: values.length,
            limit: Math.max(1, values.length),
            totalPages: 1,
            page: 1,
            pagingCounter: 1,
            hasPrevPage: false,
            hasNextPage: false,
            prevPage: null,
            nextPage: null,
          }
        },
        count: async ({ collection, where, req }) => {
          const user = (req?.user ?? null) as RuntimeUser | null
          const docs = [...getBucket(store, collection).values()].filter((d) => matchesWhere(d, where ?? {}, user))
          return { totalDocs: docs.length }
        },
        countVersions: async ({ collection }) => ({ totalDocs: (store.versions.get(collection) ?? []).length }),
        countGlobalVersions: async ({ global }) => ({ totalDocs: (store.versions.get(`global:${global}`) ?? []).length }),
        beginTransaction: async () => null,
        commitTransaction: async () => {},
        rollbackTransaction: async () => {},
        updateJobs: async () => null,
        create: async ({ collection, data }) => {
          const nowIso = stamp()
          const id = typeof data.id === 'string' && data.id ? data.id : uuid(canonicalText({ collection, data, nowIso }))
          const record: Record<string, unknown> = {
            ...data,
            id,
            createdAt: data.createdAt ?? nowIso,
            updatedAt: data.updatedAt ?? nowIso,
          }
          getBucket(store, collection).set(id, record)
          recordQfsMutation(store, 'create', collection, id, record)
          return record
        },
        updateOne: async ({ collection, id, where, data, req }) => {
          const bucket = getBucket(store, collection)
          const user = (req?.user ?? null) as RuntimeUser | null
          const existing = id !== undefined
            ? bucket.get(String(id))
            : [...bucket.values()].find((d) => matchesWhere(d, where ?? {}, user))
          if (!existing) throw new Error(`qfs-doc-not-found:${collection}`)
          const next = { ...existing, ...data, id: existing.id, updatedAt: stamp() }
          bucket.set(String(existing.id), next)
          recordQfsMutation(store, 'updateOne', collection, String(existing.id), next)
          return next
        },
        updateMany: async ({ collection, where, data, req }) => {
          const bucket = getBucket(store, collection)
          const user = (req?.user ?? null) as RuntimeUser | null
          const updated: Record<string, unknown>[] = []
          for (const [docId, doc] of bucket.entries()) {
            if (matchesWhere(doc, where ?? {}, user)) {
              const next = { ...doc, ...data, id: doc.id, updatedAt: stamp() }
              bucket.set(docId, next)
              recordQfsMutation(store, 'updateMany', collection, docId, next)
              updated.push(next)
            }
          }
          return updated
        },
        deleteOne: async ({ collection, where, req }) => {
          const bucket = getBucket(store, collection)
          const user = (req?.user ?? null) as RuntimeUser | null
          const existing = [...bucket.values()].find((d) => matchesWhere(d, where ?? {}, user))
          if (!existing) return null
          bucket.delete(String(existing.id))
          recordQfsMutation(store, 'deleteOne', collection, String(existing.id), { deleted: existing.id })
          return existing
        },
        deleteMany: async ({ collection, where, req }) => {
          const bucket = getBucket(store, collection)
          const user = (req?.user ?? null) as RuntimeUser | null
          for (const [docId, doc] of bucket.entries()) {
            if (matchesWhere(doc, where ?? {}, user)) {
              bucket.delete(docId)
              recordQfsMutation(store, 'deleteMany', collection, docId, { deleted: docId })
            }
          }
        },
        upsert: async ({ collection, where, data, req }) => {
          const bucket = getBucket(store, collection)
          const user = (req?.user ?? null) as RuntimeUser | null
          const existing = [...bucket.values()].find((d) => matchesWhere(d, where ?? {}, user))
          if (existing) {
            const next = { ...existing, ...data, id: existing.id, updatedAt: stamp() }
            bucket.set(String(existing.id), next)
            recordQfsMutation(store, 'upsert', collection, String(existing.id), next)
            return next
          }
          const nowIso = stamp()
          const id = typeof data.id === 'string' && data.id ? data.id : uuid(canonicalText({ collection, data, nowIso }))
          const created = { ...data, id, createdAt: nowIso, updatedAt: nowIso }
          bucket.set(id, created)
          recordQfsMutation(store, 'upsert', collection, id, created)
          return created
        },
        findGlobal: async ({ slug }) => (store.globals.get(slug) ?? { id: slug }) as never,
        createGlobal: async ({ slug, data }) => {
          const rec = { ...data, id: slug, createdAt: stamp(), updatedAt: stamp() }
          store.globals.set(slug, rec)
          recordQfsMutation(store, 'createGlobal', `global:${slug}`, slug, rec)
          return rec
        },
        updateGlobal: async ({ slug, data }) => {
          const prev = store.globals.get(slug) ?? { id: slug }
          const rec = { ...prev, ...data, id: slug, updatedAt: stamp() }
          store.globals.set(slug, rec)
          recordQfsMutation(store, 'updateGlobal', `global:${slug}`, slug, rec)
          return rec
        },
        findVersions: async ({ collection }) => paginateDocs(store.versions.get(collection) ?? [], 50, 1) as never,
        createVersion: async ({ collectionSlug, versionData, parent }) => {
          const list = store.versions.get(collectionSlug) ?? []
          const entry = { id: uuid(canonicalText({ collection: collectionSlug, parent, count: list.length })), parent, version: versionData, createdAt: stamp(), updatedAt: stamp() }
          list.push(entry)
          store.versions.set(collectionSlug, list)
          recordQfsMutation(store, 'createVersion', `version:${collectionSlug}`, entry.id, entry)
          return entry as never
        },
        updateVersion: async ({ id, versionData }) => ({ id: id ?? '', version: versionData, updatedAt: stamp() }) as never,
        deleteVersions: async ({ collection, globalSlug }) => {
          if (collection) store.versions.delete(collection)
          if (globalSlug) store.versions.delete(`global:${globalSlug}`)
        },
        findGlobalVersions: async ({ global }) => paginateDocs(store.versions.get(`global:${global}`) ?? [], 50, 1) as never,
        createGlobalVersion: async ({ globalSlug, versionData }) => {
          const list = store.versions.get(`global:${globalSlug}`) ?? []
          const entry = { id: uuid(canonicalText({ global: globalSlug, count: list.length })), version: versionData, createdAt: stamp(), updatedAt: stamp() }
          list.push(entry)
          store.versions.set(`global:${globalSlug}`, list)
          recordQfsMutation(store, 'createGlobalVersion', `global-version:${globalSlug}`, entry.id, entry)
          return entry as never
        },
        updateGlobalVersion: async ({ id, versionData }) => ({ id: id ?? '', version: versionData, updatedAt: stamp() }) as never,
        queryDrafts: async ({ collection, where, limit = 50, page = 1, req }) => {
          const user = (req?.user ?? null) as RuntimeUser | null
          const docs = [...getBucket(store, collection).values()].filter((d) => matchesWhere(d, where ?? {}, user))
          return paginateDocs(docs, limit, page) as never
        },
      }),
  }
}

export const defineQpuPlugin = async <TOptions = Record<string, unknown>>(descriptor: {
  slug: string
  order?: number
  plugin: (args: { config: Config; options: TOptions; plugins: Record<string, Plugin> }) => Config | Promise<Config>
}) => definePayloadPlugin<TOptions>(descriptor)

export const buildQpuPayloadConfig = async (opts: {
  env?: { PAYLOAD_SECRET?: string }
  plugins?: Plugin[]
  store?: QfsInMemoryStore
  collections?: CollectionConfig[]
  globals?: GlobalConfig[]
  origin?: string
  schedulePublish?: boolean
  defaultDepth?: number
} = {}): Promise<SanitizedConfig> => {
  const db = await createQfsDatabaseAdapterResult(opts.store)
  const depth = typeof opts.defaultDepth === 'number' && Number.isFinite(opts.defaultDepth) && opts.defaultDepth >= 0
    ? Math.trunc(opts.defaultDepth)
    : PAYLOAD_DEFAULT_POPULATE_DEPTH
  const config: Config = {
    secret: resolveRuntimeSecret(opts.env),
    auth: {
      passwordHashIterations: PAYLOAD_PASSWORD_HASH_ITERATIONS,
    },
    defaultDepth: depth,
    localization: buildPayloadLocalizationConfig(),
    i18n: buildPayloadI18nConfig() as unknown as Config['i18n'],
    routes: { ...QPU_PAYLOAD_ROUTES },
    admin: buildQpuAdminConfig(opts.origin),
    collections: opts.collections ?? buildQpuCollectionConfigs({ origin: opts.origin, schedulePublish: opts.schedulePublish }),
    globals: opts.globals ?? buildQpuGlobalConfigs({ origin: opts.origin }),
    plugins: opts.plugins ?? [],
    db,
    llmInstructions: false,
  }
  return buildPayloadConfig(config)
}

type SecuredNamedField = Field & {
  name: string
  access?: { read?: FieldAccess; create?: FieldAccess; update?: FieldAccess }
}

const buildNamedFieldMap = (fields: readonly Field[]): Map<string, SecuredNamedField> => {
  const map = new Map<string, SecuredNamedField>()
  for (const field of flattenAllFields({ fields: [...fields] })) {
    if ('name' in field && typeof field.name === 'string') {
      map.set(field.name, field as SecuredNamedField)
    }
  }
  return map
}

const checkFieldWriteAccess = async (
  fieldMap: ReadonlyMap<string, SecuredNamedField>,
  collection: CollectionConfig,
  operation: 'create' | 'update',
  data: Record<string, unknown>,
  req: PayloadRequest,
  existing?: Record<string, unknown>,
  idLookupOnly?: boolean,
): Promise<string | null> => {
  for (const [key, val] of Object.entries(data)) {
    if (operation === 'update' && key === 'id' && idLookupOnly && val === existing?.id) continue
    if (operation === 'update' && existing && val === existing[key] && key !== 'revoked' && key !== 'role' && key !== 'tenant') continue
    const field = fieldMap.get(key)
    const accessFn = field?.access?.[operation]
    if (typeof accessFn !== 'function') continue
    const allowed = await accessFn({
      req,
      id: existing?.id as string | number | undefined,
      data,
      siblingData: data,
      doc: existing,
      collection: collection as never,
    } as Parameters<FieldAccess>[0])
    if (!allowed) return key
  }
  return null
}

const sanitizeDocReadableFields = async (
  fieldMap: ReadonlyMap<string, SecuredNamedField>,
  collection: CollectionConfig,
  doc: Record<string, unknown>,
  req: PayloadRequest,
): Promise<Record<string, unknown>> => {
  const out: Record<string, unknown> = {}
  for (const [key, val] of Object.entries(doc)) {
    const field = fieldMap.get(key)
    const readFn = field?.access?.read
    if (typeof readFn === 'function') {
      const allowed = await readFn({
        req,
        id: doc.id as string | number | undefined,
        data: doc,
        siblingData: doc,
        doc,
        collection: collection as never,
      } as Parameters<FieldAccess>[0])
      if (!allowed) continue
    }
    out[key] = val
  }
  return out
}

const runCollectionHooks = async <T>(
  hooks: readonly ((args: never) => unknown)[] | undefined,
  initial: T,
  makeArgs: (cur: T) => Record<string, unknown>,
): Promise<T> => {
  let cur = initial
  for (const hook of hooks ?? []) {
    if (typeof hook === 'function') {
      const next = await hook(makeArgs(cur) as never)
      if (next !== undefined) cur = next as T
    }
  }
  return cur
}

const copySafeData = (raw?: Record<string, unknown>): Record<string, unknown> => {
  const out: Record<string, unknown> = {}
  if (!raw || typeof raw !== 'object') return out
  for (const [k, v] of Object.entries(raw)) {
    if (!isUnsafeObjectKey(k)) out[k] = v
  }
  return out
}

export const runQpuPayloadOperation = async (opts: {
  collection: PayloadCollectionSlug
  operation: 'read' | 'create' | 'update' | 'delete'
  user?: RuntimeUser | null
  context?: Record<string, unknown>
  data?: Record<string, unknown>
  id?: string
  where?: Where
  store?: QfsInMemoryStore
  config?: SanitizedConfig
}) => {
  const store = opts.store ?? createQfsInMemoryStore()
  const config = opts.config ?? await buildQpuPayloadConfig({ store })
  const col = config.collections.find((c) => c.slug === opts.collection)
  if (!col) throw new Error(`unknown-payload-collection:${opts.collection}`)
  const req = createRuntimePayloadRequest({
    user: opts.user ?? null,
    context: opts.context,
    data: opts.data,
    operation: opts.operation,
    pathname: `/api/${opts.collection}`,
    payload: { config },
  })
  const override = resolveOverrideAccess({
    overrideAccess: opts.context?.overrideAccess,
    context: opts.context,
  })
  const accessFn = col.access?.[opts.operation]
  const accessResult: AccessResult = override
    ? true
    : await executePayloadAccess({
        access: accessFn,
        req,
        id: opts.id,
        slug: opts.collection,
        data: opts.data,
        disableErrors: true,
      })
  if (accessResult === false) {
    return {
      allowed: false,
      docs: [] as Record<string, unknown>[],
      constraint: false as AccessResult,
      clockStamp: stamp(),
      receipt: uuid(canonicalText({ collection: opts.collection, operation: opts.operation, allowed: false })),
    }
  }
  const bucket = getBucket(store, opts.collection)
  const fieldMap = buildNamedFieldMap(col.fields ?? [])
  const collectionHooks = (col.hooks ?? {}) as Record<string, readonly ((args: never) => unknown)[] | undefined>

  if (opts.operation === 'read') {
    const combinedWhere = combinePayloadWhere(
      opts.where,
      typeof accessResult === 'object' ? accessResult : undefined,
      opts.id ? { id: { equals: opts.id } } : undefined,
    )
    const matched = combinedWhere === false
      ? []
      : filterDocsByAccess([...bucket.values()], combinedWhere, req.user as RuntimeUser | null)
    const docs: Record<string, unknown>[] = []
    for (const rawDoc of matched) {
      const before = await runCollectionHooks(collectionHooks.beforeRead, rawDoc, (doc) => ({
        doc,
        query: opts.where ?? {},
        req,
        context: req.context,
        collection: col,
      }))
      const after = await runCollectionHooks(collectionHooks.afterRead, before, (doc) => ({
        doc,
        query: opts.where ?? {},
        req,
        context: req.context,
        collection: col,
        findMany: !opts.id,
      }))
      docs.push(override ? after : await sanitizeDocReadableFields(fieldMap, col, after, req))
    }
    return {
      allowed: true,
      docs,
      constraint: accessResult,
      clockStamp: stamp(),
      receipt: uuid(canonicalText({ collection: opts.collection, operation: 'read', count: docs.length })),
    }
  }
  if (opts.operation === 'create') {
    let docData = copySafeData(opts.data)
    if (!override) {
      const deniedField = await checkFieldWriteAccess(fieldMap, col, 'create', docData, req)
      if (deniedField) {
        return {
          allowed: false,
          docs: [] as Record<string, unknown>[],
          constraint: false as AccessResult,
          deniedField,
          clockStamp: stamp(),
          receipt: uuid(canonicalText({ collection: opts.collection, operation: 'create', deniedField })),
        }
      }
    }
    docData = await runCollectionHooks(collectionHooks.beforeValidate, docData, (data) => ({
      data,
      req,
      operation: 'create',
      collection: col,
      context: req.context,
    }))
    docData = await runCollectionHooks(collectionHooks.beforeChange, docData, (data) => ({
      data,
      req,
      operation: 'create',
      collection: col,
      context: req.context,
    }))
    const nowIso = stamp()
    const id = typeof docData.id === 'string' && docData.id ? docData.id : uuid(canonicalText({ collection: opts.collection, docData, nowIso }))
    const candidate = { ...docData, id, createdAt: nowIso, updatedAt: nowIso }
    if (typeof accessResult === 'object' && !matchesWhere(candidate, accessResult, req.user as RuntimeUser | null)) {
      return {
        allowed: false,
        docs: [] as Record<string, unknown>[],
        constraint: accessResult,
        clockStamp: nowIso,
        receipt: uuid(canonicalText({ collection: opts.collection, operation: 'create', allowed: false, id })),
      }
    }
    bucket.set(id, candidate)
    recordQfsMutation(store, 'create', opts.collection, id, candidate)
    const afterChangeDoc = await runCollectionHooks(collectionHooks.afterChange, candidate, (doc) => ({
      doc,
      previousDoc: {},
      req,
      operation: 'create',
      collection: col,
      context: req.context,
    }))
    const afterReadDoc = await runCollectionHooks(collectionHooks.afterRead, afterChangeDoc, (doc) => ({
      doc,
      req,
      context: req.context,
      collection: col,
      findMany: false,
    }))
    const sanitizedDoc = override ? afterReadDoc : await sanitizeDocReadableFields(fieldMap, col, afterReadDoc, req)
    return {
      allowed: true,
      docs: [sanitizedDoc],
      constraint: accessResult,
      clockStamp: nowIso,
      receipt: uuid(canonicalText({ collection: opts.collection, operation: 'create', id })),
    }
  }
  const targetId = opts.id ?? (typeof opts.data?.id === 'string' ? opts.data.id : undefined)
  const existing = targetId ? bucket.get(targetId) : undefined
  if (!existing) {
    return {
      allowed: false,
      docs: [] as Record<string, unknown>[],
      constraint: accessResult,
      clockStamp: stamp(),
      receipt: uuid(canonicalText({ collection: opts.collection, operation: opts.operation, missing: targetId ?? '' })),
    }
  }
  if (typeof accessResult === 'object' && !matchesWhere(existing, accessResult, req.user as RuntimeUser | null)) {
    return {
      allowed: false,
      docs: [] as Record<string, unknown>[],
      constraint: accessResult,
      clockStamp: stamp(),
      receipt: uuid(canonicalText({ collection: opts.collection, operation: opts.operation, allowed: false, id: existing.id })),
    }
  }
  if (opts.operation === 'delete') {
    await runCollectionHooks(collectionHooks.beforeDelete, existing, () => ({
      id: existing.id,
      req,
      collection: col,
      context: req.context,
    }))
    bucket.delete(String(existing.id))
    recordQfsMutation(store, 'deleteOne', opts.collection, String(existing.id), { deleted: existing.id })
    await runCollectionHooks(collectionHooks.afterDelete, existing, (doc) => ({
      id: existing.id,
      doc,
      req,
      collection: col,
      context: req.context,
    }))
    return {
      allowed: true,
      docs: [existing],
      constraint: accessResult,
      clockStamp: stamp(),
      receipt: uuid(canonicalText({ collection: opts.collection, operation: 'delete', id: existing.id })),
    }
  }
  let patchData = copySafeData(opts.data)
  if (!override) {
    const deniedField = await checkFieldWriteAccess(fieldMap, col, 'update', patchData, req, existing, !opts.id)
    if (deniedField) {
      return {
        allowed: false,
        docs: [] as Record<string, unknown>[],
        constraint: false as AccessResult,
        deniedField,
        clockStamp: stamp(),
        receipt: uuid(canonicalText({ collection: opts.collection, operation: 'update', deniedField, id: existing.id })),
      }
    }
  }
  patchData = await runCollectionHooks(collectionHooks.beforeValidate, patchData, (data) => ({
    data,
    req,
    operation: 'update',
    originalDoc: existing,
    collection: col,
    context: req.context,
  }))
  patchData = await runCollectionHooks(collectionHooks.beforeChange, patchData, (data) => ({
    data,
    req,
    operation: 'update',
    originalDoc: existing,
    collection: col,
    context: req.context,
  }))
  const updated = { ...existing, ...patchData, id: existing.id, updatedAt: stamp() }
  bucket.set(String(existing.id), updated)
  recordQfsMutation(store, 'updateOne', opts.collection, String(existing.id), updated)
  const afterChangeDoc = await runCollectionHooks(collectionHooks.afterChange, updated, (doc) => ({
    doc,
    previousDoc: existing,
    req,
    operation: 'update',
    collection: col,
    context: req.context,
  }))
  const afterReadDoc = await runCollectionHooks(collectionHooks.afterRead, afterChangeDoc, (doc) => ({
    doc,
    req,
    context: req.context,
    collection: col,
    findMany: false,
  }))
  const sanitizedDoc = override ? afterReadDoc : await sanitizeDocReadableFields(fieldMap, col, afterReadDoc, req)
  return {
    allowed: true,
    docs: [sanitizedDoc],
    constraint: accessResult,
    clockStamp: stamp(),
    receipt: uuid(canonicalText({ collection: opts.collection, operation: 'update', id: existing.id })),
  }
}

export const getQpuPayloadRuntimeState = () => {
  const receipt = uuid(canonicalText({
    version: PAYLOAD_RUNTIME_VERSION,
    sdkCollections: SDK_COLLECTIONS,
    pluginCollections: PLUGIN_COLLECTIONS,
    globals: SDK_GLOBALS,
  }))
  return {
    payloadVersion: PAYLOAD_RUNTIME_VERSION,
    passwordHashIterations: PAYLOAD_PASSWORD_HASH_ITERATIONS,
    failClosedRole: DEFAULT_FAIL_CLOSED_ROLE,
    sdkCollectionsCount: SDK_COLLECTIONS.length,
    pluginCollectionsCount: PLUGIN_COLLECTIONS.length,
    totalCollectionsCount: ALL_PAYLOAD_COLLECTION_SLUGS.length,
    globalsCount: SDK_GLOBALS.length,
    receipt,
    sealed: seal(receipt).valid,
  }
}
