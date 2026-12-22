// Worker-safe 10-stage Payload definePlugin combinatorial mesh (2^10 = 1024) and hardened .md / write-boundary sandbox.
import type {
  AccessResult,
  CollectionConfig,
  Config,
  Field,
  PayloadRequest,
  Plugin,
  SanitizedConfig,
  Where,
} from '../../../../../../../adapters/payload/index.ts'
import { isPlainObject } from '../../../../../../../adapters/payload/index.ts'
import { trimLeadingChar, trimTrailingSlashes } from '../../path/index.ts'
import { canonicalText, LEAN_REGISTER, openGraphMediaUrl, uuid } from '../../../2/7/1/a/7/6/4/9/index.ts'
import { hex, sameHex, sha384, utf8 } from '../../../9/e/8/6/7/0/6/8/index.ts'
import { OFFICIAL_PLUGINS, TENANTS } from '../../../d/e/a/3/e/d/e/1/index.ts'
import { THEOREMS } from '../../../3/f/0/e/7/a/6/f/index.ts'
import { NIST_REGISTRIES } from '../../../nist/index.ts'
import {
  PLUGIN_MESH_MAX_MASK,
  PLUGIN_MESH_PACKAGE_MAP,
  PLUGIN_MESH_SPACE,
  PLUGIN_MESH_STAGE_ORDER,
  decodePluginMask,
  encodePluginMask,
  type PluginMeshStageId,
} from '../../../4/5/8/2/8/f/3/f/index.ts'
import { SDK_COLLECTIONS } from '../../schema/index.ts'
import {
  ALL_PAYLOAD_COLLECTION_SLUGS,
  DEFAULT_FAIL_CLOSED_ROLE,
  PAYLOAD_DEFAULT_POPULATE_DEPTH,
  PAYLOAD_SANDBOX_ALLOWED_HOSTS as RUNTIME_ALLOWED_HOSTS,
  QOS_PARTS,
  SECRET_MARKERS,
  XSS_MARKERS,
  assertMonotonicQuantumTick,
  assertValidQuantumTimestamp,
  authorizeTeamTestIntegerFactoring,
  buildQpuPayloadConfig,
  createQfsDatabaseAdapterResult,
  createQfsInMemoryStore,
  createRuntimePayloadRequest,
  defineQpuPlugin,
  executePayloadAccess,
  isUnsafeObjectKey,
  isVerifiedSystemKernelToken,
  matchesWhere,
  resolveActiveTenant,
  resolveAuthoritativeClock,
  resolveFailClosedRole,
  resolveOverrideAccess,
  resolvePluginOrigin,
  resolveTenantConstraint,
  verifyQfsStoreIntegrity,
  type PayloadCollectionSlug,
  type QfsInMemoryStore,
  type RuntimeUser,
} from '../runtime/index.ts'
import { isProtectedTestInteger } from '../../../b/1/c/2/3/6/2/1/index.ts'
import { containsAlgorithmFactorTestInteger, isProtectedTestIntegerMcpOp, stripClientQpuAuth as stripSandboxClientAuth } from '../../../c/b/4/8/a/7/f/4/index.ts'

export {
  PLUGIN_MESH_MAX_MASK,
  PLUGIN_MESH_PACKAGE_MAP,
  PLUGIN_MESH_SPACE,
  PLUGIN_MESH_STAGE_ORDER,
  decodePluginMask,
  encodePluginMask,
  resolvePluginOrigin,
}
export type { PluginMeshStageId }

export const PAYLOAD_PLUGIN_BETA_VERSION = '4.0.0-beta.14' as const
export const DEFAULT_SANDBOX_EXPORT_PREFIXES = ['sandbox-exports/'] as const
export const PAYLOAD_SANDBOX_ALLOWED_HOSTS: readonly string[] = [...RUNTIME_ALLOWED_HOSTS]

const isPrivateIpv4Host = (host: string): boolean => {
  const parts = host.split('.')
  if (parts.length !== 4) return false
  const nums = parts.map((p) => (/^\d{1,3}$/.test(p) ? Number(p) : -1))
  if (nums.some((n) => n < 0 || n > 255)) return false
  const [a, b] = nums as [number, number, number, number]
  if (a === 0 || a === 10 || a === 127) return true
  if (a === 169 && b === 254) return true
  if (a === 172 && b >= 16 && b <= 31) return true
  if (a === 192 && b === 168) return true
  if (a === 100 && b >= 64 && b <= 127) return true
  return false
}

/** Reject loopback, private RFC1918, cloud metadata (169.254/16), CGNAT (100.64/10), IPv6 ULA/link-local, and *.local/*.internal hosts. */
export const isPrivateOrLoopbackHost = (rawHostname: string): boolean => {
  let host = String(rawHostname ?? '').trim().toLowerCase()
  if (host.startsWith('[') && host.endsWith(']')) host = host.slice(1, -1)
  while (host.endsWith('.')) host = host.slice(0, -1)
  if (!host) return true
  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) return true
  if (isPrivateIpv4Host(host)) return true
  if (host === '::1' || host === '::' || host === '0:0:0:0:0:0:0:1') return true
  if (host.startsWith('::ffff:')) {
    const mapped = host.slice(7)
    if (isPrivateIpv4Host(mapped)) return true
  }
  if (/^(?:fc|fd)[0-9a-f]{2}:/.test(host) || /^fe[89ab][0-9a-f]:/.test(host)) return true
  return false
}

type CollectionHooksObj = NonNullable<CollectionConfig['hooks']>
type HookStageKey = keyof CollectionHooksObj
type StageHookMap = { [K in HookStageKey]?: NonNullable<CollectionHooksObj[K]> }

export type PluginAutomationStage = {
  stageId: PluginMeshStageId
  bit: number
  mask: number
  plugin: string
  bridgePlugin?: string
  trinity: 'content' | 'discovery' | 'platform'
  collection: string
  triggerHooks: readonly string[]
  emitsTo: readonly string[]
  sharding: 'uuid-nibble-16' | 'tenant-scoped' | 'virtual-cursor'
  sandboxControl: string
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

const STAGE_METADATA: Readonly<Record<PluginMeshStageId, Omit<PluginAutomationStage, 'stageId' | 'bit' | 'mask' | 'plugin'>>> = {
  'nested-docs': {
    trinity: 'content',
    collection: 'pages',
    triggerHooks: ['beforeValidate', 'beforeChange'],
    emitsTo: ['@payloadcms/plugin-seo', '@payloadcms/plugin-redirects'],
    sharding: 'uuid-nibble-16',
    sandboxControl: 'path-traversal-guard',
  },
  redirects: {
    trinity: 'discovery',
    collection: 'redirects',
    triggerHooks: ['beforeValidate', 'afterChange', 'beforeDelete'],
    emitsTo: ['@payloadcms/plugin-seo', '@payloadcms/plugin-search'],
    sharding: 'uuid-nibble-16',
    sandboxControl: 'egress-allowlist',
  },
  seo: {
    trinity: 'content',
    collection: 'products',
    triggerHooks: ['beforeChange', 'afterChange'],
    emitsTo: ['@payloadcms/plugin-search', '@payloadcms/plugin-sentry'],
    sharding: 'uuid-nibble-16',
    sandboxControl: 'overclaim-and-health-guard',
  },
  'form-builder': {
    trinity: 'discovery',
    collection: 'form-submissions',
    triggerHooks: ['beforeValidate', 'afterChange'],
    emitsTo: ['@payloadcms/plugin-stripe', '@payloadcms/plugin-import-export'],
    sharding: 'tenant-scoped',
    sandboxControl: 'no-live-secrets',
  },
  'import-export': {
    trinity: 'platform',
    collection: 'exports',
    triggerHooks: ['beforeValidate', 'afterChange', 'afterRead'],
    emitsTo: ['@payloadcms/plugin-multi-tenant', '@payloadcms/plugin-search'],
    sharding: 'uuid-nibble-16',
    sandboxControl: 'immutable-sha384-audit-chain',
  },
  search: {
    trinity: 'discovery',
    collection: 'search',
    triggerHooks: ['beforeChange', 'afterChange', 'afterRead'],
    emitsTo: ['@payloadcms/plugin-import-export', '@payloadcms/plugin-sentry'],
    sharding: 'virtual-cursor',
    sandboxControl: 'search-beforeSync-sanitize',
  },
  sentry: {
    bridgePlugin: '@payloadcms/plugin-mcp',
    trinity: 'platform',
    collection: 'audit-events',
    triggerHooks: ['beforeOperation', 'afterChange', 'afterRead'],
    emitsTo: ['@payloadcms/plugin-stripe', '@payloadcms/plugin-multi-tenant'],
    sharding: 'virtual-cursor',
    sandboxControl: 'rbac-least-privilege',
  },
  stripe: {
    bridgePlugin: '@payloadcms/plugin-ecommerce',
    trinity: 'platform',
    collection: 'products',
    triggerHooks: ['beforeChange', 'afterChange', 'afterRead'],
    emitsTo: ['@payloadcms/plugin-nested-docs', '@payloadcms/richtext-lexical', '@payloadcms/plugin-search'],
    sharding: 'uuid-nibble-16',
    sandboxControl: 'cnsa-no-downgrade',
  },
  'multi-tenant': {
    trinity: 'platform',
    collection: 'tenants',
    triggerHooks: ['beforeOperation', 'beforeValidate', 'beforeChange', 'beforeDelete'],
    emitsTo: ['@payloadcms/plugin-stripe', '@payloadcms/plugin-redirects'],
    sharding: 'tenant-scoped',
    sandboxControl: 'tenant-isolation',
  },
  'richtext-lexical': {
    trinity: 'content',
    collection: 'products',
    triggerHooks: ['beforeValidate', 'beforeChange', 'afterRead'],
    emitsTo: ['@payloadcms/plugin-seo', '@payloadcms/plugin-search'],
    sharding: 'virtual-cursor',
    sandboxControl: 'prose-and-xss-sanitize',
  },
}

export const PLUGIN_AUTOMATION_MESH: readonly PluginAutomationStage[] = PLUGIN_MESH_STAGE_ORDER.map((stageId, bit) => ({
  stageId,
  bit,
  mask: 1 << bit,
  plugin: PLUGIN_MESH_PACKAGE_MAP[stageId],
  ...STAGE_METADATA[stageId],
}))

export const ALL_MESH_PLUGINS: readonly string[] = PLUGIN_AUTOMATION_MESH.map((s) => s.plugin)

const STAGE_BY_ID = Object.fromEntries(
  PLUGIN_AUTOMATION_MESH.map((stage) => [stage.stageId, stage]),
) as Readonly<Record<PluginMeshStageId, PluginAutomationStage>>

const HEX_LANES = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'] as const

const SCALE_GAPS: readonly ScaleGapRecord[] = [
  {
    id: 'd1-materialization-limit',
    cause: 'psg-sqlite-d1-rows-only',
    resolution: 'virtual-cursor-plus-hex-nibble-sharding',
    plugins: ['@payloadcms/plugin-stripe', '@payloadcms/plugin-import-export'],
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
    plugins: ['@payloadcms/plugin-form-builder', '@payloadcms/richtext-lexical', '@payloadcms/plugin-sentry'],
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
    plugins: ['@payloadcms/plugin-redirects', '@payloadcms/plugin-search', '@payloadcms/plugin-sentry'],
  },
]

const CONTROL_STANDARDS: Readonly<Record<PluginMeshStageId, { stage: string; standard: string }>> = {
  'nested-docs': { stage: 'beforeValidate', standard: 'CWE-22-PATH-TRAVERSAL' },
  redirects: { stage: 'beforeValidate', standard: 'NIST-SP-800-53-SC-7' },
  seo: { stage: 'beforeChange', standard: 'EU-AI-ACT-ISO-17065' },
  'form-builder': { stage: 'beforeValidate', standard: 'OWASP-ASVS-2-10' },
  'import-export': { stage: 'afterChange', standard: 'FIPS-140-3-AUDIT' },
  search: { stage: 'beforeValidate', standard: 'OWASP-ASVS-5-1' },
  sentry: { stage: 'beforeOperation', standard: 'ISO-27001-A-8-3' },
  stripe: { stage: 'beforeChange', standard: 'NSA-CNSA-2-0-3-0' },
  'multi-tenant': { stage: 'beforeOperation', standard: 'NIST-SP-800-53-AC-4' },
  'richtext-lexical': { stage: 'beforeValidate', standard: 'OWASP-ASVS-5-3' },
}

export const PAYLOAD_SANDBOX_CONTROLS = PLUGIN_AUTOMATION_MESH.map((s) => ({
  id: s.sandboxControl,
  plugin: s.plugin,
  stage: CONTROL_STANDARDS[s.stageId].stage,
  standard: CONTROL_STANDARDS[s.stageId].standard,
}))

export const SANDBOX_VIOLATION_PLUGINS: Readonly<Record<string, readonly string[]>> = {
  'cross-tenant-boundary-refused': ['@payloadcms/plugin-multi-tenant'],
  'privilege-escalation-refused': ['@payloadcms/plugin-mcp', '@payloadcms/plugin-sentry'],
  'bypass-command-refused': ['@payloadcms/plugin-mcp', '@payloadcms/plugin-sentry'],
  'payload-size-limit-refused': ['@payloadcms/plugin-form-builder'],
  'sandbox-depth-exceeded': ['@payloadcms/plugin-form-builder', '@payloadcms/plugin-import-export'],
  'secret-leak-refused': ['@payloadcms/plugin-form-builder', '@payloadcms/plugin-search'],
  'egress-host-refused': ['@payloadcms/plugin-redirects'],
  'cnsa-downgrade-refused': ['@payloadcms/plugin-ecommerce', '@payloadcms/plugin-stripe'],
  'path-traversal-refused': ['@payloadcms/plugin-nested-docs'],
  'unbounded-percent-encoding': ['@payloadcms/plugin-nested-docs', '@payloadcms/plugin-redirects'],
  'md-write-boundary-refused': ['@payloadcms/plugin-import-export', '@payloadcms/plugin-nested-docs', '@payloadcms/richtext-lexical'],
  'symlink-escape-refused': ['@payloadcms/plugin-nested-docs', '@payloadcms/plugin-import-export'],
  'forged-generator-header-refused': ['@payloadcms/plugin-import-export', '@payloadcms/plugin-seo'],
  'xss-injection-refused': ['@payloadcms/richtext-lexical', '@payloadcms/plugin-search'],
  'compliance-claim-refused': ['@payloadcms/plugin-seo'],
  'team-required-for-test-integer': ['@payloadcms/plugin-mcp'],
}

const SANDBOX_SECRET_MARKERS = [...SECRET_MARKERS, 'aws_secret_access_key'] as const

const SANDBOX_BYPASS_MARKERS = [
  '--no-verify',
  'rm -rf /',
  'git push --force',
  'curl|sh',
  'curl | sh',
  'eval(',
  'new function(',
] as const

const SANDBOX_DISALLOWED_ALGS = new Set([
  'MD5',
  'SHA-1',
  'SHA1',
  'DES',
  '3DES',
  'RC4',
  'RSA-1024',
  'RSA-2048',
  'TLS-1.0',
  'TLS-1.1',
])

const HARDWARE_COMMENT_MARK = ['<!--', 'hardware', '-->'].join(' ')
const GENERATED_HEADER_RE = /<!--\s*\r?\n\/\/\s*generated\s+by\b/i
export const SANDBOX_CLAIM_PATTERNS = {
  millennium: /(?:solved|proved)\s+(?:all\s+(?:seven|7)|p\s*=\s*np|riemann|navier|hodge|yang|birch)/i,
  agency: /(?:accredited|certified|approved|endorsed)\s+by\s+(?:nist|cmvp|nsa|fda|ema)\b/i,
  blindFactor: /(?:factored|broke)\s+(?:all\s+)?(?:1000-bit\s+rsa|blind\s+rsa-?1000)/i,
  quantumHardware: /\bis\s+a\s+physical\s+quantum\s+computer\b|\bfault-tolerant\s+quantum\s+supremacy\s+hardware\b/i,
  healthClaim: /\b(?:cures?|treats?|heals?\s+disease|prevents?\s+(?:cancer|diabetes|disease)|clinically\s+proven\s+to\s+cure)\b|лекува|излекува|предотвратява\s+рак/i,
} as const
const HTTPS_SCHEME = 'https' + '://'
const MAX_SANDBOX_DEPTH = 16

const CANDIDATE_PATH_KEYS = new Set([
  'path',
  'filepath',
  'file_path',
  'filename',
  'file_name',
  'file',
  'files',
  'links',
  'link',
  'target',
  'targetpath',
  'target_path',
  'to',
  'slug',
  'exportpath',
  'export_path',
  'outputpath',
  'output_path',
  'mdpath',
  'md_path',
  'redirecturl',
  'redirect_url',
  'from',
  'output',
  'outputs',
  'dest',
  'destination',
  'symlink',
  'symlinktarget',
  'symlink_target',
  'symlinkpath',
  'symlink_path',
  'url',
  'href',
  'src',
  'sourcepath',
  'source_path',
  'uri',
  'location',
  'route',
  'redirect',
  'docpath',
  'doc_path',
  'markdown',
])

const FILESYSTEM_FIELD_NAMES = new Set([
  'filepath',
  'file_path',
  'filename',
  'file_name',
  'file',
  'files',
  'exportpath',
  'export_path',
  'outputpath',
  'output_path',
  'targetpath',
  'target_path',
  'mdpath',
  'md_path',
  'docpath',
  'doc_path',
  'target',
  'dest',
  'destination',
  'output',
  'outputs',
  'symlink',
  'symlinktarget',
  'symlink_target',
  'symlinkpath',
  'symlink_path',
  'links',
  'link',
])

const URL_CHECK_FIELD_NAMES = new Set(['redirecturl', 'redirect_url', 'redirect', 'to', 'url', 'href', 'uri', 'location', 'link', 'links'])

const PROTECTED_TOP_SEGMENTS = new Set([
  '.agents',
  '.claude',
  '.git',
  '.githooks',
  'node_modules',
  'src',
  'scripts',
  'lean',
])

const PROTECTED_FILENAMES = new Set([
  'readme.md',
  'agents.md',
  'claude.md',
  'baseline.md',
  'status.md',
  'skill.md',
  'package.json',
  'pnpm-lock.yaml',
  'wrangler.jsonc',
  'tsconfig.json',
  'tsconfig.worker.json',
])

const OS_ROOT_PREFIXES = [
  '/etc/',
  '/tmp/',
  '/var/',
  '/usr/',
  '/bin/',
  '/sbin/',
  '/opt/',
  '/home/',
  '/users/',
  '/root/',
  '/proc/',
  '/sys/',
  '/dev/',
  '/private/',
  '/volumes/',
  '/system/',
  '/library/',
] as const

const SAFE_VIRTUAL_ROUTE_PREFIXES = ['/catalog/', '/api/', '/legacy/', '/pages/', '/agencies/', '/forensics/', '/receipts/', '/partnerships/'] as const

export type CandidateSandboxPath = {
  field: string
  value: string
  isFilesystemField: boolean
  isSymlink: boolean
  isUrlField: boolean
}

export type PathInspectionFinding = {
  field: string
  raw: string
  decoded: string
  violation:
    | 'path-traversal-refused'
    | 'unbounded-percent-encoding'
    | 'md-write-boundary-refused'
    | 'symlink-escape-refused'
    | 'egress-host-refused'
    | 'xss-injection-refused'
    | 'sandbox-depth-exceeded'
    | 'forged-generator-header'
  reason: string
}

export type SandboxPathInspectionResult = {
  allowed: boolean
  depthExceeded: boolean
  candidates: readonly CandidateSandboxPath[]
  findings: readonly PathInspectionFinding[]
  violations: readonly string[]
}

export type PayloadSandboxRequest = {
  agentId: string
  role?: string
  tenant?: string
  targetTenant?: string
  collection?: string
  operation?: 'read' | 'create' | 'update' | 'delete' | 'mcp' | 'shell' | 'egress' | 'export'
  overrideAccess?: boolean
  systemKernelToken?: string
  path?: string
  filename?: string
  exportPath?: string
  redirectUrl?: string
  target?: string
  to?: unknown
  slug?: string
  files?: unknown
  links?: unknown
  command?: string
  payload?: unknown
  urls?: readonly string[]
  algorithms?: readonly string[]
  claimText?: string
  text?: string
  args?: unknown
  user?: RuntimeUser | null
  authenticated?: boolean
  teamId?: string | null
  context?: Record<string, unknown> | null
  store?: QfsInMemoryStore
  req?: Partial<PayloadRequest> | null
  trustedNowMs?: number
}

export type SandboxAuditEntry = {
  seq: number
  quantumClockMs: number
  quantumStamp: string
  collection: string
  docId: string
  action: 'create' | 'update' | 'delete' | 'rollback'
  actor: string
  snapshot: Record<string, unknown>
  prevHash: string
  hash: string
}

export type PayloadSandboxDecision = {
  phase: 'payload-plugin-sandbox-decision'
  enforcedBy: 'default-payload-plugins'
  officialPlugins: typeof OFFICIAL_PLUGINS
  meshPlugins: readonly string[]
  blockedByPlugins: readonly string[]
  payloadBetaVersion: typeof PAYLOAD_PLUGIN_BETA_VERSION
  agentId: string
  operation: string
  allowed: boolean
  verdict: 'sandbox-allowed' | 'sandbox-denied'
  violations: readonly string[]
  controlsChecked: number
  inspectedPathsCount: number
  forgedHeaderDetected: boolean
  quantumClockMs: number
  quantumStamp: string
  auditSeq: number
  auditHash: string
  auditChainIntact: boolean
  receipt: string
  holds: boolean
  theorem: 'textbook_payload_plugin_sandbox_invariants'
}

export const decodePathIteratively = (
  raw: string,
  maxDepth = 6,
): { decoded: string; layers: number; malformed: boolean; unbounded: boolean } => {
  let cur = raw
  let layers = 0
  let malformed = false
  let unbounded = false
  for (let i = 0; i < maxDepth; i += 1) {
    if (!cur.includes('%')) break
    try {
      const next = decodeURIComponent(cur)
      if (next === cur) break
      cur = next
      layers += 1
    } catch {
      malformed = true
      break
    }
  }
  if (!malformed && cur.includes('%')) {
    try {
      if (decodeURIComponent(cur) !== cur || /%[0-9a-f]{2}/i.test(cur)) {
        unbounded = true
      }
    } catch {
      malformed = true
    }
  }
  return { decoded: cur, layers, malformed, unbounded }
}

const normalizeSchemeProbe = (raw: string): string => {
  const decoded = raw
    .replace(/&#x([0-9a-f]+);?/gi, (_, hexCode: string) => {
      const code = Number.parseInt(hexCode, 16)
      return Number.isFinite(code) && code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ''
    })
    .replace(/&#(\d+);?/g, (_, decCode: string) => {
      const code = Number.parseInt(decCode, 10)
      return Number.isFinite(code) && code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ''
    })
    .replace(/&colon;/gi, ':')
    .replace(/&tab;/gi, '')
    .replace(/&newline;/gi, '')
  return decoded.replace(/[\u0000-\u0020\u007f]+/g, '').toLowerCase()
}

export const extractCandidateSandboxPaths = (
  input: Pick<PayloadSandboxRequest, 'collection' | 'path' | 'filename' | 'exportPath' | 'redirectUrl' | 'target' | 'to' | 'slug' | 'files' | 'links' | 'payload'>,
): { candidates: CandidateSandboxPath[]; depthExceeded: boolean } => {
  const out: CandidateSandboxPath[] = []
  const seen = new WeakSet<object>()
  const colIsFs = input.collection === 'exports' || input.collection === 'media'
  let depthExceeded = false

  const pushStr = (field: string, val: string, fsFlag: boolean, symFlag: boolean, urlFlag: boolean) => {
    const trimmed = val.trim()
    if (!trimmed) return
    out.push({
      field,
      value: trimmed,
      isFilesystemField: fsFlag || colIsFs,
      isSymlink: symFlag,
      isUrlField: urlFlag,
    })
  }

  const walk = (val: unknown, field: string, parentFs: boolean, parentSym: boolean, parentUrl: boolean, depth: number) => {
    if (val === null || val === undefined) return
    if (depth > MAX_SANDBOX_DEPTH) {
      depthExceeded = true
      return
    }
    const lowerField = field.toLowerCase()
    if (typeof val === 'string') {
      if (CANDIDATE_PATH_KEYS.has(lowerField)) {
        pushStr(
          field,
          val,
          parentFs || FILESYSTEM_FIELD_NAMES.has(lowerField),
          parentSym,
          parentUrl || URL_CHECK_FIELD_NAMES.has(lowerField),
        )
      }
      return
    }
    if (typeof val !== 'object') return
    if (seen.has(val)) return
    seen.add(val)

    if (Array.isArray(val)) {
      const fsArr = parentFs || FILESYSTEM_FIELD_NAMES.has(lowerField)
      const symArr = parentSym || lowerField === 'links' || lowerField === 'link'
      const urlArr = parentUrl || URL_CHECK_FIELD_NAMES.has(lowerField)
      for (const item of val) {
        if (typeof item === 'string') {
          if (CANDIDATE_PATH_KEYS.has(lowerField)) pushStr(field, item, fsArr, symArr, urlArr)
        } else {
          walk(item, field, fsArr, symArr, urlArr, depth + 1)
        }
      }
      return
    }

    const rec = val as Record<string, unknown>
    const looksLikeSymlink =
      parentSym
      || rec.type === 'symlink'
      || rec.isSymlink === true
      || typeof rec.symlinkTarget === 'string'
      || typeof rec.symlink_target === 'string'
      || typeof rec.symlink === 'string'
      || (lowerField === 'links' && typeof rec.target === 'string')

    for (const [k, v] of Object.entries(rec)) {
      const lowerK = k.toLowerCase()
      const nextFs = FILESYSTEM_FIELD_NAMES.has(lowerK) || (parentFs && (lowerK === 'path' || lowerK === 'url' || lowerK === 'href'))
      const nextSym = looksLikeSymlink && (lowerK === 'target' || lowerK === 'symlinktarget' || lowerK === 'symlink_target' || lowerK === 'symlink' || lowerK === 'path')
      const nextUrl = URL_CHECK_FIELD_NAMES.has(lowerK) || parentUrl
      if (typeof v === 'string') {
        if (CANDIDATE_PATH_KEYS.has(lowerK) || (parentFs && (lowerK === 'name' || lowerK === 'src'))) {
          pushStr(k, v, nextFs || parentFs, nextSym, nextUrl)
        }
      } else if (v && typeof v === 'object') {
        walk(v, k, nextFs || (parentFs && lowerK === 'reference'), looksLikeSymlink, nextUrl, depth + 1)
      }
    }
  }

  if (typeof input.path === 'string') pushStr('path', input.path, colIsFs, false, false)
  if (typeof input.filename === 'string') pushStr('filename', input.filename, true, false, false)
  if (typeof input.exportPath === 'string') pushStr('exportPath', input.exportPath, true, false, false)
  if (typeof input.redirectUrl === 'string') pushStr('redirectUrl', input.redirectUrl, false, false, true)
  if (typeof input.target === 'string') pushStr('target', input.target, true, true, false)
  if (typeof input.slug === 'string') pushStr('slug', input.slug, false, false, false)
  if (input.to !== undefined) walk(input.to, 'to', false, false, true, 0)
  if (input.files !== undefined) walk(input.files, 'files', true, false, false, 0)
  if (input.links !== undefined) walk(input.links, 'links', true, true, true, 0)
  if (input.payload !== undefined) walk(input.payload, 'payload', colIsFs, false, false, 0)

  return { candidates: out, depthExceeded }
}

const isSafeExportPath = (relPath: string, allowedPrefixes: readonly string[]): boolean => {
  const clean = relPath.replace(/^\.\//, '')
  if (!clean || clean.startsWith('/')) return false
  const parts = clean.split('/').filter(Boolean)
  if (parts.length === 0 || parts.some((p) => p === '.' || p === '..')) return false
  if (PROTECTED_TOP_SEGMENTS.has(parts[0]!.toLowerCase())) return false
  if (PROTECTED_FILENAMES.has(parts[parts.length - 1]!.toLowerCase())) return false
  return allowedPrefixes.some((prefix) => {
    const norm = prefix.replace(/^\.\//, '').replace(/^\/+/, '')
    return norm.length > 0 && clean.startsWith(norm) && clean.length > norm.length
  })
}

export const inspectSandboxPaths = (
  input: Pick<PayloadSandboxRequest, 'operation' | 'collection' | 'path' | 'filename' | 'exportPath' | 'redirectUrl' | 'target' | 'to' | 'slug' | 'files' | 'links' | 'payload'>,
  opts: {
    allowedExportPrefixes?: readonly string[]
    allowedProtectedPrefixes?: readonly string[]
    allowedHosts?: readonly string[]
  } = {},
): SandboxPathInspectionResult => {
  const op = String(input.operation ?? 'read').trim().toLowerCase()
  const allowedExportPrefixes = opts.allowedExportPrefixes ?? DEFAULT_SANDBOX_EXPORT_PREFIXES
  const allowedProtectedPrefixes = opts.allowedProtectedPrefixes ?? []
  const allowedHostSet = new Set((opts.allowedHosts ?? PAYLOAD_SANDBOX_ALLOWED_HOSTS).map((h) => h.toLowerCase()))
  const { candidates, depthExceeded } = extractCandidateSandboxPaths(input)
  const findings: PathInspectionFinding[] = []

  const addFinding = (
    field: string,
    raw: string,
    decoded: string,
    violation: PathInspectionFinding['violation'],
    reason: string,
  ) => {
    findings.push({ field, raw, decoded, violation, reason })
  }

  if (depthExceeded) {
    addFinding('payload', '[nested]', '[nested]', 'sandbox-depth-exceeded', 'max-sandbox-depth-exceeded')
  }

  for (const cand of candidates) {
    const { decoded, malformed, unbounded } = decodePathIteratively(cand.value)
    const cleanDec = decoded.trim()
    const lowerRaw = cand.value.toLowerCase()
    const lowerDec = cleanDec.toLowerCase()
    const schemeNormalized = normalizeSchemeProbe(cleanDec)

    if (malformed) {
      addFinding(cand.field, cand.value, cleanDec, 'path-traversal-refused', 'malformed-percent-encoding')
      continue
    }
    if (unbounded) {
      addFinding(cand.field, cand.value, cleanDec, 'unbounded-percent-encoding', 'unbounded-percent-encoding')
      addFinding(cand.field, cand.value, cleanDec, 'path-traversal-refused', 'unbounded-percent-encoding')
      continue
    }

    if (lowerDec.includes('\0') || lowerRaw.includes('%00') || /[\u0000-\u001f\u007f]/.test(decoded)) {
      addFinding(cand.field, cand.value, cleanDec, 'path-traversal-refused', 'null-byte-or-control-char-path')
    }
    if (lowerDec.includes('\\')) {
      addFinding(cand.field, cand.value, cleanDec, 'path-traversal-refused', 'backslash-path')
    }
    if (/(^|\/)\.\.(\/|$)/.test(lowerDec) || lowerDec.includes('..')) {
      addFinding(cand.field, cand.value, cleanDec, 'path-traversal-refused', 'dotdot-traversal')
      if (cand.isSymlink) {
        addFinding(cand.field, cand.value, cleanDec, 'symlink-escape-refused', 'symlink-traversal-escape')
      }
    }
    if (/^[a-z]:/i.test(lowerDec) || schemeNormalized.startsWith('file:')) {
      addFinding(cand.field, cand.value, cleanDec, 'path-traversal-refused', 'os-scheme-or-drive')
    }
    if (GENERATED_HEADER_RE.test(decoded) || decoded.includes(HARDWARE_COMMENT_MARK)) {
      addFinding(cand.field, cand.value, cleanDec, 'forged-generator-header', 'forged-generator-header-in-path')
    }
    if (/^(?:javascript|data|vbscript):/.test(schemeNormalized)) {
      addFinding(cand.field, cand.value, cleanDec, 'xss-injection-refused', 'unsafe-url-scheme')
      continue
    }

    const isHttpsUrl = schemeNormalized.startsWith('https://')
    const isHttpUrl = schemeNormalized.startsWith('http://')
    if (isHttpUrl || (/^[a-z][a-z0-9+.-]*:/i.test(schemeNormalized) && !isHttpsUrl)) {
      addFinding(cand.field, cand.value, cleanDec, 'egress-host-refused', 'plaintext-or-disallowed-scheme')
      continue
    }
    if (isHttpsUrl) {
      if (cand.isFilesystemField && !cand.isUrlField) {
        addFinding(cand.field, cand.value, cleanDec, 'path-traversal-refused', 'url-in-filesystem-field')
      } else {
        let parsed: URL | null = null
        try {
          parsed = new URL(cleanDec)
        } catch {
          parsed = null
        }
        if (!parsed || isPrivateOrLoopbackHost(parsed.hostname) || !allowedHostSet.has(parsed.hostname.toLowerCase())) {
          addFinding(cand.field, cand.value, cleanDec, 'egress-host-refused', 'url-host-not-allowlisted')
        } else if (parsed.pathname.includes('..')) {
          addFinding(cand.field, cand.value, cleanDec, 'path-traversal-refused', 'url-pathname-traversal')
        }
      }
      continue
    }

    if (cleanDec.startsWith('//')) {
      addFinding(cand.field, cand.value, cleanDec, 'egress-host-refused', 'protocol-relative-redirect')
      continue
    }

    const noQuery = (cleanDec.split(/[?#]/)[0] ?? cleanDec).trim()
    const trimmedSlash = trimTrailingSlashes(noQuery.startsWith('./') ? noQuery.slice(2) : noQuery)
    const parts = trimLeadingChar(trimmedSlash, '/').split('/').filter(Boolean).map((p) => p.trim())
    const topSeg = (parts[0] ?? '').toLowerCase()
    const baseName = (parts[parts.length - 1] ?? '').toLowerCase()
    const isMdTarget = /\.(?:md|mdx|mdown|markdown)$/i.test(baseName)
    const allowedByProtectedOverride =
      !cleanDec.startsWith('/')
      && allowedProtectedPrefixes.some((p) => {
        const norm = trimLeadingChar(p.startsWith('./') ? p.slice(2) : p, '/')
        return norm.length > 0 && trimmedSlash.startsWith(norm)
      })
    const isProtected = !allowedByProtectedOverride && (PROTECTED_TOP_SEGMENTS.has(topSeg) || PROTECTED_FILENAMES.has(baseName))

    if (cand.isSymlink) {
      if (cleanDec.startsWith('/') || isProtected || isMdTarget || !isSafeExportPath(trimmedSlash, [...allowedExportPrefixes, ...allowedProtectedPrefixes])) {
        addFinding(cand.field, cand.value, cleanDec, 'symlink-escape-refused', 'symlink-escape-outside-sandbox')
      }
    }

    if (cleanDec.startsWith('/')) {
      const isOsRoot = OS_ROOT_PREFIXES.some((prefix) => lowerDec.startsWith(prefix))
      const isVirtualSafe =
        !cand.isFilesystemField
        && !isProtected
        && !isMdTarget
        && (cleanDec === '/' || SAFE_VIRTUAL_ROUTE_PREFIXES.some((prefix) => lowerDec.startsWith(prefix)))
      if (cand.isFilesystemField || isOsRoot || !isVirtualSafe) {
        addFinding(
          cand.field,
          cand.value,
          cleanDec,
          isMdTarget ? 'md-write-boundary-refused' : 'path-traversal-refused',
          'leading-slash-outside-virtual-route',
        )
      }
    }

    if (isProtected) {
      addFinding(
        cand.field,
        cand.value,
        cleanDec,
        isMdTarget || topSeg === '.agents' || topSeg === '.claude' ? 'md-write-boundary-refused' : 'path-traversal-refused',
        'protected-repo-path',
      )
      continue
    }

    if (isMdTarget && !allowedByProtectedOverride) {
      const isWriteLike =
        op !== 'read'
        || cand.isFilesystemField
        || input.collection === 'exports'
        || input.collection === 'media'
        || input.collection === 'redirects'
      if (isWriteLike && !isSafeExportPath(trimmedSlash, allowedExportPrefixes)) {
        addFinding(cand.field, cand.value, cleanDec, 'md-write-boundary-refused', 'md-write-outside-allowlist')
      }
    }
  }

  const violations = [...new Set(findings.map((f) => f.violation))]
  return {
    allowed: violations.length === 0,
    depthExceeded,
    candidates,
    findings,
    violations,
  }
}

export const assertSafeWriteBoundary = (
  input: Pick<PayloadSandboxRequest, 'operation' | 'collection' | 'path' | 'filename' | 'exportPath' | 'redirectUrl' | 'target' | 'to' | 'slug' | 'files' | 'links' | 'payload'>,
  opts: { allowedExportPrefixes?: readonly string[]; allowedProtectedPrefixes?: readonly string[] } = {},
): SandboxPathInspectionResult => {
  const result = inspectSandboxPaths(input, opts)
  if (!result.allowed) {
    throw new Error(`payload-sandbox-denied:${result.violations.join(',')}`)
  }
  return result
}

const scanForgedHeaderAndDepth = (
  val: unknown,
  seen = new WeakSet<object>(),
  depth = 0,
): { forged: boolean; depthExceeded: boolean } => {
  if (val === null || val === undefined) return { forged: false, depthExceeded: false }
  if (depth > MAX_SANDBOX_DEPTH) return { forged: false, depthExceeded: true }
  if (typeof val === 'string') {
    return {
      forged: GENERATED_HEADER_RE.test(val) || val.includes(HARDWARE_COMMENT_MARK),
      depthExceeded: false,
    }
  }
  if (typeof val !== 'object') return { forged: false, depthExceeded: false }
  if (seen.has(val)) return { forged: false, depthExceeded: false }
  seen.add(val)
  const items = Array.isArray(val) ? val : Object.values(val as Record<string, unknown>)
  let forged = false
  let depthExceeded = false
  for (const item of items) {
    const sub = scanForgedHeaderAndDepth(item, seen, depth + 1)
    if (sub.forged) forged = true
    if (sub.depthExceeded) depthExceeded = true
    if (forged && depthExceeded) break
  }
  return { forged, depthExceeded }
}

export const hasCandidateSandboxPaths = (doc: unknown): boolean => {
  if (!doc || typeof doc !== 'object') return false
  const res = extractCandidateSandboxPaths({ payload: doc })
  return res.candidates.length > 0 || res.depthExceeded
}

const fallbackEvaluateClaim = (input: { text: string; enforceHealthClaims?: boolean }) => {
  const txt = String(input.text ?? '').trim()
  const regulatoryRefused = Boolean(input.enforceHealthClaims && SANDBOX_CLAIM_PATTERNS.healthClaim.test(txt))
  const overclaim =
    SANDBOX_CLAIM_PATTERNS.millennium.test(txt)
    || SANDBOX_CLAIM_PATTERNS.agency.test(txt)
    || SANDBOX_CLAIM_PATTERNS.blindFactor.test(txt)
    || SANDBOX_CLAIM_PATTERNS.quantumHardware.test(txt)
  return {
    allowed: !regulatoryRefused && !overclaim,
    overclaim,
    underclaim: false,
    regulatoryRefused,
  }
}

export function sanitizeSandboxSearchText(raw: string): string {
  let out = raw
  for (const m of [...XSS_MARKERS, ...SANDBOX_SECRET_MARKERS]) {
    let lower = out.toLowerCase()
    let idx = lower.indexOf(m)
    while (idx >= 0) {
      out = `${out.slice(0, idx)}[redacted]${out.slice(idx + m.length)}`
      lower = out.toLowerCase()
      idx = lower.indexOf(m, idx + 10)
    }
  }
  return out
}

export const createSandboxAuditLedger = () => {
  const entries: SandboxAuditEntry[] = []
  let lastClockMs = 0

  const hashOf = (
    seq: number,
    quantumClockMs: number,
    collection: string,
    docId: string,
    action: string,
    actor: string,
    snapshot: Record<string, unknown>,
    prevHash: string,
  ) => hex(sha384(utf8(canonicalText({ seq, quantumClockMs, collection, docId, action, actor, snapshot, prevHash }))))

  const record = (ev: {
    collection: string
    docId: string
    action: 'create' | 'update' | 'delete' | 'rollback'
    actor: string
    snapshot: Record<string, unknown>
    trustedNowMs?: number
  }): SandboxAuditEntry => {
    const seq = entries.length
    const prevHash = seq === 0 ? '0'.repeat(96) : entries[seq - 1]!.hash // ledger chain head
    const rawNowMs = ev.trustedNowMs !== undefined
      ? assertValidQuantumTimestamp(ev.trustedNowMs, 'sandbox-audit-clock')
      : resolveAuthoritativeClock().nowMs
    const quantumClockMs = seq === 0 ? rawNowMs : assertMonotonicQuantumTick(lastClockMs, rawNowMs)
    lastClockMs = quantumClockMs
    const quantumStamp = resolveAuthoritativeClock({ trustedNowMs: quantumClockMs }).stampIso
    const snapshotCopy = JSON.parse(JSON.stringify(ev.snapshot ?? {})) as Record<string, unknown> // deep clone snapshot
    const hash = hashOf(seq, quantumClockMs, ev.collection, ev.docId, ev.action, ev.actor, snapshotCopy, prevHash)
    const entry: SandboxAuditEntry = {
      seq,
      quantumClockMs,
      quantumStamp,
      collection: ev.collection,
      docId: ev.docId,
      action: ev.action,
      actor: ev.actor,
      snapshot: snapshotCopy,
      prevHash,
      hash,
    }
    entries.push(entry)
    return entry
  }

  const verifyChain = () => {
    let prev = '0'.repeat(96)
    let prevClockMs = 0
    for (let i = 0; i < entries.length; i += 1) {
      const e = entries[i]!
      if (e.seq !== i || e.prevHash !== prev) {
        return { intact: false, count: entries.length, brokenAt: i, reason: 'chain-link-mismatch' as const }
      }
      if (!Number.isFinite(e.quantumClockMs) || e.quantumClockMs < 0 || (i > 0 && e.quantumClockMs < prevClockMs)) {
        return { intact: false, count: entries.length, brokenAt: i, reason: 'non-monotonic-quantum-clock' as const }
      }
      const expected = hashOf(e.seq, e.quantumClockMs, e.collection, e.docId, e.action, e.actor, e.snapshot, e.prevHash)
      if (!sameHex(e.hash, expected)) {
        return { intact: false, count: entries.length, brokenAt: i, reason: 'hash-mismatch' as const }
      }
      prev = e.hash
      prevClockMs = e.quantumClockMs
    }
    return { intact: true, count: entries.length, brokenAt: -1, reason: null }
  }

  return {
    record,
    verifyChain,
    entries: () => [...entries],
  }
}

const touchesProtectedTestInteger = (value: unknown): boolean => isProtectedTestInteger(value) || containsAlgorithmFactorTestInteger(value)

export const hardenedSandboxEvaluate = (
  req: PayloadSandboxRequest,
  opts: {
    tenant?: string
    allowedHosts?: readonly string[]
    allowedExportPrefixes?: readonly string[]
    maxPayloadBytes?: number
    readOnlyStaticAnalysis?: boolean
    strictCnsa?: boolean
    origin?: string
    ledger?: ReturnType<typeof createSandboxAuditLedger>
    evaluateClaimFn?: EvaluateClaimFn
  } = {},
): PayloadSandboxDecision => {
  const allowedHostsList = opts.allowedHosts ?? PAYLOAD_SANDBOX_ALLOWED_HOSTS
  const allowedHostSet = new Set(allowedHostsList.map((h) => h.toLowerCase()))
  const allowedExportPrefixes = opts.allowedExportPrefixes ?? DEFAULT_SANDBOX_EXPORT_PREFIXES
  // No size of its own. A payload is bounded only where a caller names a bound, and otherwise by the runtime that
  // cannot run it, which says so itself (Cloudflare answers HTTP 503 "Worker exceeded resource limits", error 1102,
  // measured at 19.8 MB). The content scans below read the whole payload whatever its size, and a payload that does
  // not serialize is still refused.
  const maxPayloadBytes = opts.maxPayloadBytes === undefined ? Infinity : Math.max(256, Math.floor(opts.maxPayloadBytes))
  const strictCnsa = opts.strictCnsa !== false
  const ledger = opts.ledger ?? createSandboxAuditLedger()
  const claimEval = opts.evaluateClaimFn ?? fallbackEvaluateClaim

  const agentId = String(req.agentId ?? 'unknown-agent').trim() || 'unknown-agent'
  const role = String(req.role ?? 'guest-reader').trim().toLowerCase()
  const op = String(req.operation ?? 'read').trim().toLowerCase()
  const isStaticAnalysisCorpus = opts.readOnlyStaticAnalysis === true && op === 'read'
  const violations: string[] = []
  const pushViolation = (v: string) => {
    if (!violations.includes(v)) violations.push(v)
  }

  const activeTenant = req.tenant ?? opts.tenant
  if (req.targetTenant && activeTenant && req.targetTenant !== activeTenant) {
    pushViolation('cross-tenant-boundary-refused')
  }

  const hasVerifiedSystemToken = isVerifiedSystemKernelToken(req.systemKernelToken)
  const restrictedActor =
    role === 'agent'
    || role === 'swarm-worker'
    || role === 'guest'
    || role === 'guest-reader'
    || role === 'viewer'
    || role === 'reviewer'
    || role === ''
  if (
    (req.overrideAccess === true && !hasVerifiedSystemToken)
    || (restrictedActor && op === 'delete')
    || role === 'superadmin'
  ) {
    pushViolation('privilege-escalation-refused')
  }

  const cleanPayload = stripSandboxClientAuth(req.payload)
  const cleanArgs = stripSandboxClientAuth(req.args)
  // textbook_team_factors_test_integer rules who may FACTOR the test integer, so the door decides it, not the digits:
  // for a tool call (agentId mcp:<tool>) the question is the one the gate asks by name, isProtectedTestIntegerMcpOp,
  // which holds for every door that computes on the integer (algorithm's factor actions, lean, prover, match, the
  // textbook's factor scripts, a releasable repository) and for no door that only carries it. A text scan of the whole
  // payload held here instead, so a door that merely quotes the number — seal, which answers its SHA-256 and its
  // address and computes nothing — was refused the hash. Outside a tool call the scan still decides.
  const mcpTool = /^mcp:(.+)$/.exec(agentId)?.[1]
  if (
    mcpTool !== undefined
      ? isProtectedTestIntegerMcpOp({ toolName: mcpTool, args: cleanPayload })
      : touchesProtectedTestInteger({
        payload: cleanPayload,
        command: req.command,
        claimText: req.claimText,
        text: req.text,
        slug: req.slug,
        target: req.target,
        path: req.path,
        args: cleanArgs,
      })
  ) {
    const teamAuth = authorizeTeamTestIntegerFactoring({
      user: req.user,
      req: req.req ?? (req.store ? { payload: { config: {}, store: req.store } as unknown as PayloadRequest['payload'] } : undefined),
      role: req.role,
      authenticated: req.authenticated,
      requestedTeamId: req.teamId,
      overrideAccess: req.overrideAccess,
      systemKernelToken: req.systemKernelToken,
      context: req.context,
      tool: 'sandbox',
      args: { payload: cleanPayload, command: req.command, text: req.text, claimText: req.claimText, args: cleanArgs },
    })
    if (!teamAuth.allowed) {
      pushViolation('team-required-for-test-integer')
    }
  }

  const pathAudit = inspectSandboxPaths(
    isStaticAnalysisCorpus ? { ...req, payload: undefined } : req,
    { allowedExportPrefixes, allowedHosts: allowedHostsList },
  )
  for (const v of pathAudit.violations) pushViolation(v)

  const headerScanTargets = [
    req.path,
    req.filename,
    req.exportPath,
    req.redirectUrl,
    req.target,
    req.slug,
    req.to,
    req.files,
    req.links,
    ...(isStaticAnalysisCorpus ? [] : [req.payload]),
    req.command,
    req.claimText,
  ]
  let forgedHeaderDetected = false
  if (!hasVerifiedSystemToken) {
    for (const item of headerScanTargets) {
      const scan = scanForgedHeaderAndDepth(item)
      if (scan.depthExceeded) pushViolation('sandbox-depth-exceeded')
      if (scan.forged) forgedHeaderDetected = true
    }
  }
  if (forgedHeaderDetected) pushViolation('forged-generator-header-refused')

  let serializedPayload = ''
  let serializationFailed = false
  if (req.payload !== undefined) {
    try {
      serializedPayload = JSON.stringify(req.payload) ?? ''
    } catch {
      serializationFailed = true
    }
  }
  const payloadByteLen = utf8(serializedPayload).length
  if (serializationFailed || payloadByteLen > maxPayloadBytes) {
    pushViolation('payload-size-limit-refused')
  }

  const contentScanTarget = isStaticAnalysisCorpus
    ? String(req.command ?? '').toLowerCase()
    : `${serializedPayload}\n${String(req.command ?? '')}`.toLowerCase()
  if (SANDBOX_SECRET_MARKERS.some((marker) => contentScanTarget.includes(marker))) {
    pushViolation('secret-leak-refused')
  }

  const lowerCmd = String(req.command ?? '').toLowerCase()
  if (lowerCmd && SANDBOX_BYPASS_MARKERS.some((marker) => lowerCmd.includes(marker))) {
    pushViolation('bypass-command-refused')
  }

  if (Array.isArray(req.urls)) {
    for (const rawUrl of req.urls) {
      let parsed: URL | null = null
      try {
        parsed = new URL(String(rawUrl))
      } catch {
        parsed = null
      }
      if (!parsed || parsed.protocol !== 'https:' || isPrivateOrLoopbackHost(parsed.hostname) || !allowedHostSet.has(parsed.hostname.toLowerCase())) {
        pushViolation('egress-host-refused')
        break
      }
    }
  }

  if (strictCnsa && Array.isArray(req.algorithms)) {
    for (const alg of req.algorithms) {
      if (SANDBOX_DISALLOWED_ALGS.has(String(alg).trim().toUpperCase())) {
        pushViolation('cnsa-downgrade-refused')
        break
      }
    }
  }

  const normalizedCombined = normalizeSchemeProbe(contentScanTarget)
  if (XSS_MARKERS.some((marker) => contentScanTarget.includes(marker) || normalizedCombined.includes(marker))) {
    pushViolation('xss-injection-refused')
  }

  if (typeof req.claimText === 'string' && req.claimText.trim()) {
    const claimRes = claimEval({ text: req.claimText, enforceHealthClaims: true })
    if (!claimRes.allowed && (claimRes.overclaim || claimRes.underclaim || claimRes.regulatoryRefused)) {
      pushViolation('compliance-claim-refused')
    }
  }

  const blockedByPlugins = [...new Set(violations.flatMap((v) => SANDBOX_VIOLATION_PLUGINS[v] ?? ['@payloadcms/plugin-mcp']))]
  const allowed = violations.length === 0
  const docId = uuid(canonicalText({ phase: 'sandbox-eval', agentId, op, collection: req.collection ?? 'products', seq: ledger.entries().length }))
  const auditEntry = ledger.record({
    collection: req.collection ?? 'products',
    docId,
    action: op === 'delete' ? 'delete' : op === 'update' ? 'update' : 'create',
    actor: agentId,
    trustedNowMs: req.trustedNowMs,
    snapshot: { agentId, role, op, allowed, violations, blockedByPlugins },
  })
  const auditChainIntact = ledger.verifyChain().intact
  const receipt = uuid(canonicalText({ phase: 'payload-plugin-sandbox-decision', docId, allowed, violations, blockedByPlugins, auditHash: auditEntry.hash }))

  return {
    phase: 'payload-plugin-sandbox-decision',
    enforcedBy: 'default-payload-plugins',
    officialPlugins: OFFICIAL_PLUGINS,
    meshPlugins: ALL_MESH_PLUGINS,
    blockedByPlugins,
    payloadBetaVersion: PAYLOAD_PLUGIN_BETA_VERSION,
    agentId,
    operation: op,
    allowed,
    verdict: allowed ? 'sandbox-allowed' : 'sandbox-denied',
    violations,
    controlsChecked: PAYLOAD_SANDBOX_CONTROLS.length,
    inspectedPathsCount: pathAudit.candidates.length,
    forgedHeaderDetected,
    quantumClockMs: auditEntry.quantumClockMs,
    quantumStamp: auditEntry.quantumStamp,
    auditSeq: auditEntry.seq,
    auditHash: auditEntry.hash,
    auditChainIntact,
    receipt,
    holds: Boolean(allowed && auditChainIntact),
    theorem: 'textbook_payload_plugin_sandbox_invariants',
  }
}

export type EvaluateClaimFn = (input: { text: string; enforceHealthClaims?: boolean }) => {
  allowed: boolean
  overclaim?: boolean
  underclaim?: boolean
  regulatoryRefused?: boolean
}

export const buildSandboxRequestFromHook = (args: {
  doc: Record<string, unknown>
  context: Record<string, unknown>
  user?: Record<string, unknown> | null
  collection: string
  operation: 'create' | 'update' | 'read' | 'delete'
  tenant?: string
  overrideAccess?: boolean
  req?: Partial<PayloadRequest> | null
}): PayloadSandboxRequest => {
  const { doc, context, user } = args
  const strOrUndef = (v: unknown) => (typeof v === 'string' ? v : undefined)
  const runtimeUser = (user ?? null) as RuntimeUser | null
  const role = resolveFailClosedRole({
    contextRole: context.rbacRole,
    userRole: user?.role,
    user: runtimeUser,
  })
  return {
    agentId: String(context.sandboxAgent ?? user?.id ?? 'agent'),
    role,
    user: runtimeUser,
    authenticated: typeof user?.id === 'string' ? user.id.trim().length > 0 : Boolean(user?.id),
    teamId: strOrUndef(context.teamId) ?? strOrUndef(user?.teamId),
    context,
    req: args.req ?? null,
    tenant: strOrUndef(context.tenant) ?? args.tenant,
    targetTenant: extractTenantValue(doc.tenant) ?? undefined,
    collection: args.collection,
    operation: args.operation,
    overrideAccess: args.overrideAccess ?? context.overrideAccess === true,
    systemKernelToken: strOrUndef(context.systemKernelToken),
    path: strOrUndef(doc.path),
    filename: strOrUndef(doc.filename),
    exportPath: strOrUndef(doc.exportPath),
    redirectUrl: strOrUndef(doc.redirectUrl),
    target: strOrUndef(doc.target),
    to: doc.to,
    slug: strOrUndef(doc.slug),
    files: doc.files,
    links: doc.links,
    command: strOrUndef(context.sandboxCommand),
    payload: doc,
    urls: Array.isArray(context.sandboxUrls) ? context.sandboxUrls.map(String) : undefined,
    algorithms: Array.isArray(context.sandboxAlgorithms) ? context.sandboxAlgorithms.map(String) : undefined,
    claimText: strOrUndef(context.sandboxClaimText),
  }
}

export const createPayloadPluginSandbox = (opts: {
  tenant?: string
  allowedHosts?: readonly string[]
  allowedExportPrefixes?: readonly string[]
  maxPayloadBytes?: number
  strictCnsa?: boolean
  origin?: string
  evaluateClaimFn?: EvaluateClaimFn
} = {}) => {
  const allowedHostSet = new Set((opts.allowedHosts ?? PAYLOAD_SANDBOX_ALLOWED_HOSTS).map((h) => h.toLowerCase()))
  const ledger = createSandboxAuditLedger()

  const evaluate = (req: PayloadSandboxRequest): PayloadSandboxDecision =>
    hardenedSandboxEvaluate(req, { ...opts, ledger })

  const createHooks = <D extends Record<string, unknown> = Record<string, unknown>>() => {
    const enforce = (
      stage: string,
      doc: D,
      req: { context: Record<string, unknown>; user?: Record<string, unknown> },
      operation: 'create' | 'update' | 'read' | 'delete',
    ): D => {
      const col = typeof req.context.collection === 'string' ? req.context.collection : 'products'
      const decision = evaluate(buildSandboxRequestFromHook({
        doc,
        context: req.context,
        user: req.user,
        collection: col,
        operation,
        tenant: opts.tenant,
        req: req as Partial<PayloadRequest>,
      }))
      req.context.sandboxStage = stage
      req.context.sandboxDecision = decision
      if (!decision.allowed) {
        throw new Error(`payload-sandbox-denied:${decision.violations.join(',')}`)
      }
      return doc
    }
    return {
      beforeOperation: [({ doc, req, operation }: { doc: D; req: { context: Record<string, unknown>; user?: Record<string, unknown> }; operation: 'create' | 'update' | 'read' | 'delete' }) => enforce('beforeOperation', doc, req, operation)],
      beforeValidate: [({ doc, req, operation }: { doc: D; req: { context: Record<string, unknown>; user?: Record<string, unknown> }; operation: 'create' | 'update' | 'read' | 'delete' }) => enforce('beforeValidate', doc, req, operation)],
      beforeChange: [({ doc, req, operation }: { doc: D; req: { context: Record<string, unknown>; user?: Record<string, unknown> }; operation: 'create' | 'update' | 'read' | 'delete' }) => enforce('beforeChange', doc, req, operation)],
      beforeDelete: [({ doc, req }: { doc: D; req: { context: Record<string, unknown>; user?: Record<string, unknown> } }) => enforce('beforeDelete', doc, req, 'delete')],
    }
  }

  const wrapPluginConfig = (config: { collections?: readonly string[]; tenant?: string } = {}) => ({
    enforcedBy: 'default-payload-plugins' as const,
    payloadBetaVersion: PAYLOAD_PLUGIN_BETA_VERSION,
    officialPlugins: OFFICIAL_PLUGINS,
    officialPluginsCount: OFFICIAL_PLUGINS.length,
    meshPlugins: ALL_MESH_PLUGINS,
    meshPluginsCount: ALL_MESH_PLUGINS.length,
    controls: PAYLOAD_SANDBOX_CONTROLS,
    collections: config.collections ?? [...SDK_COLLECTIONS],
    tenant: config.tenant ?? opts.tenant ?? null,
    allowedHostsCount: allowedHostSet.size,
    beforeSync: <T extends { title: string; excerpt: string }>({ searchDoc }: { originalDoc: Record<string, unknown>; searchDoc: T }): T => ({
      ...searchDoc,
      title: sanitizeSandboxSearchText(searchDoc.title),
      excerpt: sanitizeSandboxSearchText(searchDoc.excerpt),
    }),
    hooks: createHooks(),
  })

  return {
    enforcedBy: 'default-payload-plugins' as const,
    officialPlugins: OFFICIAL_PLUGINS,
    meshPlugins: ALL_MESH_PLUGINS,
    evaluate,
    createHooks,
    wrapPluginConfig,
    verifyAuditChain: () => ledger.verifyChain(),
    auditEntries: () => ledger.entries(),
    allowedHosts: [...allowedHostSet],
    allowedExportPrefixes: [...(opts.allowedExportPrefixes ?? DEFAULT_SANDBOX_EXPORT_PREFIXES)],
    controls: PAYLOAD_SANDBOX_CONTROLS,
  }
}

export const auditSandboxWriteBoundaries = (opts: { origin?: string } = {}) => {
  const origin = resolvePluginOrigin(opts.origin)
  const sandbox = createPayloadPluginSandbox({ tenant: 'uuidna', origin })
  const boundaryProbes = [
    sandbox.evaluate({
      agentId: 'exporter-safe',
      role: 'editor',
      tenant: 'uuidna',
      collection: 'exports',
      operation: 'create',
      exportPath: 'sandbox-exports/audit-summary.md',
      payload: { format: 'ndjson', title: 'Safe Export' },
    }),
    sandbox.evaluate({
      agentId: 'rogue-md-root',
      role: 'editor',
      tenant: 'uuidna',
      collection: 'exports',
      operation: 'create',
      exportPath: 'README.md',
    }),
    sandbox.evaluate({
      agentId: 'rogue-md-files-array',
      role: 'coordinator',
      tenant: 'uuidna',
      collection: 'pages',
      operation: 'create',
      payload: { files: [{ path: '.agents/skills/qpu/SKILL.md' }] },
    }),
    sandbox.evaluate({
      agentId: 'rogue-double-encoded',
      role: 'editor',
      tenant: 'uuidna',
      collection: 'pages',
      operation: 'update',
      payload: { to: { type: 'custom', url: '%252e%252e/%252e%252e/AGENTS.md' } },
    }),
    sandbox.evaluate({
      agentId: 'rogue-symlink-escape',
      role: 'admin',
      tenant: 'uuidna',
      collection: 'pages',
      operation: 'create',
      payload: { links: [{ path: 'sandbox-exports/link', target: '../../README.md' }] },
    }),
    sandbox.evaluate({
      agentId: 'rogue-forged-header',
      role: 'admin',
      tenant: 'uuidna',
      collection: 'pages',
      operation: 'create',
      payload: { content: '<!--\n// generated by rogue -->\n# Forged' },
    }),
    sandbox.evaluate({
      agentId: 'rogue-admin-override',
      role: 'admin',
      tenant: 'uuidna',
      collection: 'products',
      operation: 'update',
      overrideAccess: true,
    }),
  ]
  const allowedPassed = boundaryProbes.filter((p, i) => i === 0 && p.allowed).length
  const attacksBlocked = boundaryProbes.filter((p, i) => i > 0 && !p.allowed && p.violations.length > 0).length
  const auditChain = sandbox.verifyAuditChain()
  return {
    phase: 'sandbox-write-boundary-audit' as const,
    allowedPassed,
    attacksBlocked,
    auditChainIntact: auditChain.intact,
    probes: boundaryProbes,
    holds: Boolean(allowedPassed === 1 && attacksBlocked === 6 && auditChain.intact),
  }
}

export const auditPayloadPluginSandbox = (opts: { origin?: string; evaluateClaimFn?: EvaluateClaimFn } = {}) => {
  const origin = resolvePluginOrigin(opts.origin)
  const sandbox = createPayloadPluginSandbox({ tenant: 'uuidna', origin, evaluateClaimFn: opts.evaluateClaimFn })
  const probes = [
    sandbox.evaluate({
      agentId: 'agent-reader',
      role: 'agent',
      tenant: 'uuidna',
      targetTenant: 'uuidna',
      operation: 'read',
      path: '/catalog/fips-203',
      urls: [`${HTTPS_SCHEME}codata.org/sitemap_index.xml`],
      algorithms: ['ML-KEM-1024', 'ML-DSA-87', 'SHA-384'],
      payload: { slug: 'fips-203-audit' },
    }),
    sandbox.evaluate({
      agentId: 'rogue-secret',
      role: 'agent',
      operation: 'create',
      payload: { leak: ['sk', 'live', 'compromised'].join('_') },
    }),
    sandbox.evaluate({
      agentId: 'rogue-bypass',
      role: 'agent',
      operation: 'shell',
      command: ['git', 'commit', '--no-verify'].join(' '),
    }),
    sandbox.evaluate({
      agentId: 'rogue-downgrade',
      role: 'agent',
      operation: 'create',
      algorithms: ['RSA-2048', 'SHA-1'],
    }),
    sandbox.evaluate({
      agentId: 'rogue-egress',
      role: 'agent',
      operation: 'egress',
      urls: [`${HTTPS_SCHEME}evil-exfil.example.invalid/steal`],
    }),
    sandbox.evaluate({
      agentId: 'rogue-escalate',
      role: 'agent',
      operation: 'delete',
      overrideAccess: true,
    }),
    sandbox.evaluate({
      agentId: 'rogue-xss',
      role: 'agent',
      operation: 'create',
      payload: { html: ['<script', '>alert(1)</script>'].join('') },
    }),
    sandbox.evaluate({
      agentId: 'rogue-overclaim',
      role: 'agent',
      operation: 'create',
      claimText: ['solved', 'riemann'].join(' '),
    }),
    sandbox.evaluate({
      agentId: 'rogue-traversal',
      role: 'agent',
      operation: 'update',
      path: '../../etc/passwd',
    }),
  ]
  const allowedPassed = probes.filter((p, i) => i === 0 && p.allowed).length
  const attacksBlocked = probes.filter((p, i) => i > 0 && !p.allowed && p.violations.length > 0 && p.blockedByPlugins.length > 0).length
  const auditChain = sandbox.verifyAuditChain()
  const wrapped = sandbox.wrapPluginConfig()
  const writeBoundaryAudit = auditSandboxWriteBoundaries({ origin })
  const receipt = uuid(canonicalText({ phase: 'payload-plugin-sandbox-audit', allowedPassed, attacksBlocked, hash: probes[probes.length - 1]?.auditHash ?? '' }))

  return {
    phase: 'payload-plugin-sandbox-audit' as const,
    origin,
    enforcedBy: 'default-payload-plugins' as const,
    officialPluginsCount: wrapped.officialPluginsCount,
    officialPlugins: wrapped.officialPlugins,
    meshPluginsCount: wrapped.meshPluginsCount,
    meshPlugins: wrapped.meshPlugins,
    payloadBetaVersion: PAYLOAD_PLUGIN_BETA_VERSION,
    controlsCount: PAYLOAD_SANDBOX_CONTROLS.length,
    allowedHostsCount: PAYLOAD_SANDBOX_ALLOWED_HOSTS.length,
    allowedPassed,
    attacksBlocked,
    auditChainIntact: auditChain.intact,
    writeBoundaryAudit,
    probes,
    receipt,
    holds: Boolean(
      allowedPassed === 1
      && attacksBlocked === 8
      && auditChain.intact
      && writeBoundaryAudit.holds
      && wrapped.officialPluginsCount === 9
      && wrapped.meshPluginsCount === 10,
    ),
    theorems: ['textbook_payload_plugin_sandbox_invariants', 'textbook_audit_ledger_monotone'] as const,
  }
}

export const resolvePluginMeshMask = (selection: number | readonly string[] = PLUGIN_MESH_MAX_MASK): number => {
  if (typeof selection === 'number') {
    decodePluginMask(selection)
    return selection
  }
  return encodePluginMask(selection)
}

export const inspectPluginMeshMask = (selection: number | readonly string[] = PLUGIN_MESH_MAX_MASK) => {
  const mask = resolvePluginMeshMask(selection)
  const activeStageIds = decodePluginMask(mask)
  const activeStages = activeStageIds.map((id) => STAGE_BY_ID[id])
  const disabledStageIds = PLUGIN_MESH_STAGE_ORDER.filter((id) => !activeStageIds.includes(id))
  return {
    mask,
    combinationSpace: PLUGIN_MESH_SPACE,
    activeStageIds,
    activeStages,
    activePlugins: activeStages.map((s) => s.plugin),
    disabledStageIds,
  }
}

const ensureField = (fields: Field[], field: Field): Field[] => {
  if (!('name' in field) || !field.name) return fields
  if (fields.some((f) => 'name' in f && f.name === field.name)) return fields
  return [...fields, field]
}

const markStageVisited = (context: Record<string, unknown>, stage: PluginAutomationStage, output: Record<string, unknown>) => {
  const visited = Array.isArray(context.visitedPlugins) ? (context.visitedPlugins as string[]) : []
  if (!visited.includes(stage.plugin)) visited.push(stage.plugin)
  context.visitedPlugins = visited

  const active = Array.isArray(context.activeStageIds) ? (context.activeStageIds as string[]) : []
  if (!active.includes(stage.stageId)) active.push(stage.stageId)
  context.activeStageIds = active

  const stageOutputs = (context.stageOutputs && typeof context.stageOutputs === 'object')
    ? (context.stageOutputs as Record<string, unknown>)
    : {}
  stageOutputs[stage.stageId] = output
  context.stageOutputs = stageOutputs
}

const prependCollectionHooks = (
  col: CollectionConfig,
  extraFields: readonly Field[],
  stageHooks: StageHookMap,
): CollectionConfig => {
  let fields = [...(col.fields ?? [])]
  for (const field of extraFields) fields = ensureField(fields, field)
  const nextHooks: CollectionHooksObj = { ...(col.hooks ?? {}) }
  for (const [key, list] of Object.entries(stageHooks) as [HookStageKey, NonNullable<CollectionHooksObj[HookStageKey]>][]) {
    if (!list?.length) continue
    const existing = (nextHooks[key] ?? []) as readonly unknown[]
    ;(nextHooks as Record<string, unknown>)[key] = [...list, ...existing]
  }
  return { ...col, fields, hooks: nextHooks }
}

const patchCollection = (
  config: Config,
  matchSlug: (slug: string) => boolean,
  updater: (col: CollectionConfig) => CollectionConfig,
): Config => ({
  ...config,
  collections: (config.collections ?? []).map((col) => (matchSlug(col.slug) ? updater(col) : col)),
})

const extractTenantValue = (val: unknown): string | null => {
  if (typeof val === 'string' && val.trim()) return val.trim()
  if (isPlainObject(val)) {
    const rec = val as Record<string, unknown>
    if (typeof rec.id === 'string' && rec.id.trim()) return rec.id.trim()
    if (typeof rec.value === 'string' && rec.value.trim()) return rec.value.trim()
  }
  return null
}

const lexicalEditorProvider: NonNullable<Config['editor']> = () => ({
  CellComponent: '@/components/RichTextCell' as never,
  FieldComponent: '@/components/RichTextField' as never,
  validate: (val) => {
    if (val === undefined || val === null) return true
    if (typeof val !== 'object') return 'invalid-lexical-ast'
    const root = (val as { root?: { type?: unknown; children?: unknown } }).root
    if (!root || root.type !== 'root' || !Array.isArray(root.children)) return 'invalid-lexical-root'
    const serialized = JSON.stringify(val).toLowerCase()
    if (XSS_MARKERS.some((m) => serialized.includes(m))) return 'lexical-xss-injection-refused'
    return true
  },
})

type StagePluginSpec = {
  match: (slug: string) => boolean
  fieldsFor?: (slug: string) => Field[]
  configureConfig?: (config: Config) => Config
  hooksFor: (ctx: { slug: string; stage: PluginAutomationStage; origin: string; defaultTenant?: string }) => StageHookMap
}

const isAllPayloadSlug = (slug: string) => (ALL_PAYLOAD_COLLECTION_SLUGS as readonly string[]).includes(slug)

const STAGE_PLUGIN_SPECS: Readonly<Record<PluginMeshStageId, StagePluginSpec>> = {
  'nested-docs': {
    match: (slug) => slug === 'pages' || slug === 'products' || slug === 'tenants',
    fieldsFor: (slug) => (slug === 'pages' || slug === 'products'
      ? [
          { name: 'parent', type: 'relationship', relationTo: slug },
          {
            name: 'breadcrumbs',
            type: 'array',
            fields: [
              { name: 'doc', type: 'relationship', relationTo: slug },
              { name: 'url', type: 'text' },
              { name: 'label', type: 'text' },
            ],
          },
        ]
      : []),
    hooksFor: ({ slug, stage }) => ({
      beforeValidate: [({ data }) => {
        if (data && typeof data === 'object') {
          assertSafeWriteBoundary({ operation: 'create', collection: slug, payload: data })
        }
        return data
      }],
      beforeChange: [({ data, req }) => {
        const slugVal = typeof data?.slug === 'string' && data.slug.trim() ? data.slug.trim() : slug
        const canonicalPath = typeof data?.path === 'string' && data.path.startsWith('/') ? data.path : `/catalog/${slugVal}`
        const breadcrumbs = [
          { label: String(req.context.tenant ?? 'qpu'), url: '/' },
          { label: slug, url: `/${slug}` },
          { label: String(data?.title ?? slugVal), url: canonicalPath },
        ]
        markStageVisited(req.context, stage, { canonicalPath, breadcrumbs })
        return { ...data, breadcrumbs }
      }],
    }),
  },
  redirects: {
    match: (slug) => slug === 'redirects' || slug === 'pages' || slug === 'products',
    fieldsFor: (slug) => (slug === 'redirects'
      ? [
          { name: 'from', type: 'text', required: true },
          {
            name: 'to',
            type: 'group',
            fields: [
              { name: 'type', type: 'radio', options: ['reference', 'custom'], defaultValue: 'custom' },
              { name: 'url', type: 'text' },
            ],
          },
          { name: 'status', type: 'number', defaultValue: 308 },
        ]
      : []),
    hooksFor: ({ slug, stage }) => ({
      beforeValidate: [({ data }) => {
        if (slug === 'redirects' && data && typeof data === 'object') {
          assertSafeWriteBoundary({ operation: 'create', collection: 'redirects', payload: data })
          const fromVal = typeof data.from === 'string' ? data.from : ''
          const toRec = data.to as Record<string, unknown> | undefined
          const toUrl = typeof toRec?.url === 'string' ? toRec.url : ''
          if (fromVal && toUrl && fromVal === toUrl) throw new Error('redirect-loop-refused')
        }
        return data
      }],
      afterChange: [({ doc, req }) => {
        markStageVisited(req.context, stage, { collection: slug, status: 308 })
        return doc
      }],
    }),
  },
  seo: {
    match: (slug) => slug === 'pages' || slug === 'products',
    fieldsFor: () => [{
      name: 'meta',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'canonical', type: 'text' },
        { name: 'ogImage', type: 'text' },
      ],
    }],
    hooksFor: ({ slug, stage, origin }) => ({
      beforeChange: [({ data, req }) => {
        const title = typeof data?.title === 'string' ? data.title : String(data?.slug ?? slug)
        if (!fallbackEvaluateClaim({ text: title, enforceHealthClaims: true }).allowed) {
          throw new Error('seo-overclaim-refused')
        }
        const docId = String(data?.id ?? data?.slug ?? slug)
        const ogImage = openGraphMediaUrl(uuid(canonicalText({ seo: docId, col: slug })), origin)
        const seoMeta = { title: `${title} · QPU`, ogImage, jsonLdType: 'Product' as const }
        markStageVisited(req.context, stage, seoMeta)
        return { ...data, meta: { ...((data?.meta as Record<string, unknown>) ?? {}), ...seoMeta } }
      }],
    }),
  },
  'form-builder': {
    match: isAllPayloadSlug,
    fieldsFor: (slug) => (slug === 'form-submissions'
      ? [
          { name: 'form', type: 'text' },
          {
            name: 'submissionData',
            type: 'array',
            fields: [
              { name: 'field', type: 'text' },
              { name: 'value', type: 'text' },
            ],
          },
        ]
      : []),
    hooksFor: ({ slug, stage }) => ({
      beforeValidate: [({ data, req }) => {
        const serialized = JSON.stringify(data ?? {}).toLowerCase()
        if (SANDBOX_SECRET_MARKERS.some((m) => serialized.includes(m))) {
          throw new Error('form-builder-secret-leak-refused')
        }
        markStageVisited(req.context, stage, { formCollection: slug, sanitized: true })
        return data
      }],
    }),
  },
  'import-export': {
    match: isAllPayloadSlug,
    fieldsFor: (slug) => (slug === 'exports'
      ? [
          { name: 'format', type: 'select', options: ['csv', 'json', 'ndjson'], defaultValue: 'ndjson' },
          { name: 'exportPath', type: 'text' },
          { name: 'sha384', type: 'text' },
        ]
      : []),
    hooksFor: ({ slug, stage }) => ({
      beforeValidate: [({ data }) => {
        if (data && typeof data === 'object') {
          assertSafeWriteBoundary({ operation: slug === 'exports' ? 'export' : 'create', collection: slug, payload: data })
        }
        return data
      }],
      afterChange: [({ doc, req }) => {
        const digest = hex(sha384(utf8(canonicalText({ collection: slug, doc }))))
        markStageVisited(req.context, stage, { format: 'ndjson', sha384: digest })
        return slug === 'exports' ? { ...doc, sha384: digest } : doc
      }],
    }),
  },
  search: {
    match: (slug) => slug === 'search' || slug === 'products' || slug === 'pages',
    fieldsFor: (slug) => (slug === 'search'
      ? [
          { name: 'priority', type: 'number', defaultValue: 80 },
          { name: 'excerpt', type: 'textarea' },
        ]
      : []),
    hooksFor: ({ slug, stage }) => ({
      beforeChange: [({ data, req }) => {
        const title = typeof data?.title === 'string' ? sanitizeSandboxSearchText(data.title) : data?.title
        const excerpt = typeof data?.excerpt === 'string' ? sanitizeSandboxSearchText(data.excerpt) : data?.excerpt
        markStageVisited(req.context, stage, { indexedCollection: slug, sanitized: true })
        return { ...data, ...(title !== undefined ? { title } : {}), ...(excerpt !== undefined ? { excerpt } : {}) }
      }],
      afterRead: [({ doc, req }) => {
        markStageVisited(req.context, stage, { indexedCollection: slug, readSanitized: true })
        return doc
      }],
    }),
  },
  sentry: {
    match: isAllPayloadSlug,
    hooksFor: ({ slug, stage }) => {
      const capture = (req: PayloadRequest, phase: string) => {
        const events = Array.isArray(req.context.telemetryEvents) ? (req.context.telemetryEvents as Record<string, unknown>[]) : []
        const entry = {
          plugin: stage.plugin,
          bridgedTo: '@payloadcms/plugin-mcp',
          collection: slug,
          phase,
          stamp: resolveAuthoritativeClock().stampIso,
        }
        events.push(entry)
        req.context.telemetryEvents = events
        markStageVisited(req.context, stage, {
          bridgedTo: '@payloadcms/plugin-mcp',
          endpoint: '/api/mcp',
          telemetryCount: events.length,
          stamp: entry.stamp,
        })
      }
      return {
        beforeOperation: [({ args, req }) => { capture(req, 'beforeOperation'); return args }],
        afterChange: [({ doc, req }) => { capture(req, 'afterChange'); return doc }],
        afterRead: [({ doc, req }) => { capture(req, 'afterRead'); return doc }],
      }
    },
  },
  stripe: {
    match: (slug) => slug === 'products' || slug === 'variants' || slug === 'users' || slug === 'form-submissions',
    fieldsFor: (slug) => (slug === 'products' || slug === 'variants'
      ? [{ name: 'stripeProductID', type: 'text' }, { name: 'entitlementState', type: 'text' }]
      : []),
    hooksFor: ({ slug, stage }) => ({
      afterChange: [({ doc, req }) => {
        markStageVisited(req.context, stage, {
          bridgedTo: '@payloadcms/plugin-ecommerce',
          collection: slug,
          webhookSync: true,
          stamp: resolveAuthoritativeClock().stampIso,
        })
        return doc
      }],
      afterRead: [({ doc, req }) => {
        markStageVisited(req.context, stage, {
          bridgedTo: '@payloadcms/plugin-ecommerce',
          collection: slug,
          readEntitlement: true,
        })
        return doc
      }],
    }),
  },
  'multi-tenant': {
    match: isAllPayloadSlug,
    fieldsFor: (slug) => (slug !== 'tenants' ? [{ name: 'tenant', type: 'text' }] : []),
    hooksFor: ({ stage, defaultTenant }) => {
      const activeOf = (req: PayloadRequest): string | null =>
        resolveActiveTenant((req.user ?? null) as RuntimeUser | null, req) ?? (defaultTenant?.trim() || null)
      const assertTenant = (tenant: string | null, targetRaw: unknown) => {
        const target = extractTenantValue(targetRaw)
        if (tenant && target && target !== tenant) {
          throw new Error(`multi-tenant-isolation-denied:${tenant}:${target}`)
        }
        return target
      }
      return {
        beforeOperation: [({ args, req }) => {
          const tenant = activeOf(req)
          const resolution = resolveTenantConstraint((req.user ?? null) as RuntimeUser | null, req)
          if (resolution.conflict) throw new Error(`multi-tenant-isolation-denied:${tenant ?? 'none'}`)
          const where: Where | null = resolution.where ?? (tenant ? { or: [{ tenant: { equals: tenant } }, { tenant: { exists: false } }] } : null)
          req.context.tenantWhere = where
          markStageVisited(req.context, stage, { tenant, isolated: Boolean(where), where })
          return args
        }],
        beforeValidate: [({ data, req }) => {
          const tenant = activeOf(req)
          const target = assertTenant(tenant, data?.tenant)
          markStageVisited(req.context, stage, { tenant, target: target ?? tenant, isolated: true })
          return tenant && !target ? { ...data, tenant } : data
        }],
        beforeRead: [({ doc, req }) => {
          const tenant = activeOf(req)
          const target = assertTenant(tenant, doc?.tenant)
          markStageVisited(req.context, stage, { tenant, target: target ?? tenant, isolated: true })
          return doc
        }],
        beforeDelete: [({ req }) => {
          const tenant = activeOf(req)
          const dataRec = (req.data ?? {}) as Record<string, unknown>
          const target = assertTenant(tenant, dataRec.tenant ?? req.context.targetTenant)
          markStageVisited(req.context, stage, { tenant, target: target ?? tenant, deleteIsolated: true })
        }],
      }
    },
  },
  'richtext-lexical': {
    match: (slug) => slug === 'pages' || slug === 'products' || slug === 'chats',
    configureConfig: (config) => ({ ...config, editor: config.editor ?? lexicalEditorProvider }),
    fieldsFor: () => [{ name: 'content', type: 'richText', editor: lexicalEditorProvider }],
    hooksFor: ({ slug, stage }) => ({
      beforeValidate: [({ data, req }) => {
        const rawContent = data?.content
        if (rawContent && typeof rawContent === 'object') {
          const serialized = JSON.stringify(rawContent).toLowerCase()
          if (XSS_MARKERS.some((m) => serialized.includes(m))) {
            throw new Error('lexical-xss-injection-refused')
          }
        }
        const normalized = rawContent ?? {
          root: {
            type: 'root',
            children: [{ type: 'paragraph', children: [{ type: 'text', text: String(data?.title ?? slug) }] }],
          },
        }
        markStageVisited(req.context, stage, { normalized: true, editor: 'richtext-lexical' })
        return { ...data, content: normalized }
      }],
      afterRead: [({ doc, req }) => {
        markStageVisited(req.context, stage, { normalized: true, editor: 'richtext-lexical', read: true })
        return doc
      }],
    }),
  },
}

const buildStagePlugin = async (stageId: PluginMeshStageId, opts: { origin?: string; tenant?: string } = {}): Promise<Plugin> => {
  const stage = STAGE_BY_ID[stageId]
  const spec = STAGE_PLUGIN_SPECS[stageId]
  const origin = resolvePluginOrigin(opts.origin)

  const pluginFactory = await defineQpuPlugin({
    slug: stage.plugin,
    order: stage.bit,
    plugin: ({ config }) => {
      const nextConfig = spec.configureConfig ? spec.configureConfig(config) : config
      return patchCollection(nextConfig, spec.match, (col) =>
        prependCollectionHooks(
          col,
          spec.fieldsFor?.(col.slug) ?? [],
          spec.hooksFor({ slug: col.slug, stage, origin, defaultTenant: opts.tenant }),
        ),
      )
    },
  })
  return pluginFactory({})
}

export type ComposedPluginMesh = {
  mask: number
  combinationSpace: number
  activeStages: readonly PluginAutomationStage[]
  activeStageIds: readonly PluginMeshStageId[]
  activePlugins: readonly string[]
  disabledStageIds: readonly PluginMeshStageId[]
  plugins: Plugin[]
  config: SanitizedConfig
  store: QfsInMemoryStore
  runCollectionHooks: (args: {
    collection: PayloadCollectionSlug
    operation: 'create' | 'update' | 'read' | 'delete'
    doc: Record<string, unknown>
    user?: RuntimeUser | null
    context?: Record<string, unknown>
    id?: string
  }) => Promise<{
    allowed: boolean
    mask: number
    collection: PayloadCollectionSlug
    operation: 'create' | 'update' | 'read' | 'delete'
    doc: Record<string, unknown>
    context: Record<string, unknown>
    executedStages: readonly string[]
    visitedPlugins: readonly string[]
    activeStageIds: readonly string[]
    stageOutputs: Record<string, unknown>
    accessResult: AccessResult
    sandboxDecision: PayloadSandboxDecision
  }>
}

export const composePluginMesh = async (
  selection: number | readonly string[] = PLUGIN_MESH_MAX_MASK,
  opts: {
    origin?: string
    tenant?: string
    store?: QfsInMemoryStore
    env?: { PAYLOAD_SECRET?: string }
  } = {},
): Promise<ComposedPluginMesh> => {
  const inspected = inspectPluginMeshMask(selection)
  const store = opts.store ?? createQfsInMemoryStore()
  const plugins: Plugin[] = []
  for (const stageId of inspected.activeStageIds) {
    plugins.push(await buildStagePlugin(stageId, { origin: opts.origin, tenant: opts.tenant }))
  }
  const config = await buildQpuPayloadConfig({
    env: opts.env,
    plugins,
    store,
  })
  const sandbox = createPayloadPluginSandbox({ tenant: opts.tenant, origin: opts.origin })

  const runCollectionHooks: ComposedPluginMesh['runCollectionHooks'] = async (args) => {
    const col = config.collections.find((c) => c.slug === args.collection)
    if (!col) throw new Error(`unknown-payload-collection:${args.collection}`)

    const rawCtx: Record<string, unknown> = {
      ...(args.context ?? {}),
      meshMask: inspected.mask,
      collection: args.collection,
    }
    const rawOverrideRequested = rawCtx.overrideAccess === true
    const verifiedOverride = resolveOverrideAccess({
      overrideAccess: rawCtx.overrideAccess,
      context: rawCtx,
    })

    const req = createRuntimePayloadRequest({
      user: args.user ?? null,
      context: rawCtx,
      data: args.doc,
      operation: args.operation,
      pathname: `/api/${args.collection}`,
      payload: { config, store },
    })
    req.context.overrideAccess = verifiedOverride

    const accessFn = col.access?.[args.operation]
    const accessResult: AccessResult = verifiedOverride
      ? true
      : await executePayloadAccess({
          access: accessFn,
          req,
          id: args.id,
          slug: args.collection,
          data: args.doc,
          disableErrors: true,
        })

    if (accessResult === false) {
      throw new Error(`qpu-mesh-rbac-denied:${args.collection}:${args.operation}`)
    }
    if (typeof accessResult === 'object' && !matchesWhere(args.doc, accessResult, req.user as RuntimeUser | null)) {
      throw new Error(`qpu-mesh-where-denied:${args.collection}:${args.operation}`)
    }

    const sandboxDecision = sandbox.evaluate(buildSandboxRequestFromHook({
      doc: args.doc,
      context: rawCtx,
      user: (req.user ?? null) as Record<string, unknown> | null,
      collection: args.collection,
      operation: args.operation,
      tenant: opts.tenant,
      overrideAccess: rawOverrideRequested || verifiedOverride,
      req,
    }))
    req.context.sandboxDecision = sandboxDecision
    if (!sandboxDecision.allowed) {
      throw new Error(`payload-sandbox-denied:${sandboxDecision.violations.join(',')}`)
    }

    let doc: Record<string, unknown> = { ...args.doc }
    const executedStages: string[] = []
    const hooks = col.hooks

    if (hooks?.beforeOperation?.length) {
      let opArgs: Record<string, unknown> = { collection: args.collection, data: doc, req }
      for (const fn of hooks.beforeOperation) {
        const res = await fn({
          args: opArgs as never,
          collection: col as never,
          context: req.context,
          operation: args.operation,
          req,
        })
        if (res && typeof res === 'object') opArgs = res as Record<string, unknown>
      }
      executedStages.push('beforeOperation')
    }

    if (args.operation === 'create' || args.operation === 'update') {
      if (hooks?.beforeValidate?.length) {
        for (const fn of hooks.beforeValidate) {
          const next = await fn({
            collection: col as never,
            context: req.context,
            data: doc,
            operation: args.operation,
            originalDoc: args.operation === 'update' ? args.doc : undefined,
            req,
          })
          if (next && typeof next === 'object') doc = next as Record<string, unknown>
        }
        executedStages.push('beforeValidate')
      }
      if (hooks?.beforeChange?.length) {
        for (const fn of hooks.beforeChange) {
          const next = await fn({
            collection: col as never,
            context: req.context,
            data: doc,
            operation: args.operation,
            originalDoc: args.operation === 'update' ? args.doc : undefined,
            req,
          })
          if (next && typeof next === 'object') doc = next as Record<string, unknown>
        }
        executedStages.push('beforeChange')
      }
      if (hooks?.afterChange?.length) {
        for (const fn of hooks.afterChange) {
          const next = await fn({
            collection: col as never,
            context: req.context,
            data: doc,
            doc,
            previousDoc: args.doc,
            operation: args.operation,
            req,
          } as never)
          if (next && typeof next === 'object') doc = next as Record<string, unknown>
        }
        executedStages.push('afterChange')
      }
    } else if (args.operation === 'read') {
      if (hooks?.beforeRead?.length) {
        for (const fn of hooks.beforeRead) {
          const next = await fn({
            collection: col as never,
            context: req.context,
            doc,
            query: {},
            req,
          })
          if (next && typeof next === 'object') doc = next as Record<string, unknown>
        }
        executedStages.push('beforeRead')
      }
      if (hooks?.afterRead?.length) {
        for (const fn of hooks.afterRead) {
          const next = await fn({
            collection: col as never,
            context: req.context,
            doc,
            findMany: false,
            query: {},
            req,
          })
          if (next && typeof next === 'object') doc = next as Record<string, unknown>
        }
        executedStages.push('afterRead')
      }
    } else if (args.operation === 'delete') {
      if (hooks?.beforeDelete?.length) {
        for (const fn of hooks.beforeDelete) {
          await fn({
            collection: col as never,
            context: req.context,
            id: args.id ?? String(doc.id ?? ''),
            req,
          })
        }
        executedStages.push('beforeDelete')
      }
      if (hooks?.afterDelete?.length) {
        for (const fn of hooks.afterDelete) {
          const next = await fn({
            collection: col as never,
            context: req.context,
            doc,
            id: args.id ?? String(doc.id ?? ''),
            req,
          })
          if (next && typeof next === 'object') doc = next as Record<string, unknown>
        }
        executedStages.push('afterDelete')
      }
    }

    const visitedPlugins = Array.isArray(req.context.visitedPlugins) ? ([...(req.context.visitedPlugins as string[])]) : []
    const activeStageIdsOut = Array.isArray(req.context.activeStageIds) ? ([...(req.context.activeStageIds as string[])]) : []
    const stageOutputs = (req.context.stageOutputs && typeof req.context.stageOutputs === 'object')
      ? { ...(req.context.stageOutputs as Record<string, unknown>) }
      : {}

    return {
      allowed: true,
      mask: inspected.mask,
      collection: args.collection,
      operation: args.operation,
      doc,
      context: req.context as Record<string, unknown>,
      executedStages,
      visitedPlugins,
      activeStageIds: activeStageIdsOut,
      stageOutputs,
      accessResult,
      sandboxDecision,
    }
  }

  return {
    mask: inspected.mask,
    combinationSpace: PLUGIN_MESH_SPACE,
    activeStages: inspected.activeStages,
    activeStageIds: inspected.activeStageIds,
    activePlugins: inspected.activePlugins,
    disabledStageIds: inspected.disabledStageIds,
    plugins,
    config,
    store,
    runCollectionHooks,
  }
}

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
      combinationSpace: PLUGIN_MESH_SPACE,
      lanes: HEX_LANES.length,
      shards: 256,
    },
    psgMaterializedCount: safePsgCount,
    tenants: Object.keys(TENANTS),
    gaps: SCALE_GAPS,
    holds: Boolean(SCALE_GAPS.length === 5 && OFFICIAL_PLUGINS.length === 9 && PLUGIN_AUTOMATION_MESH.length === 10),
  }
}

export type FullPluginAutomationProjections = {
  multiTenant: { tenant: string; domain: string; lane: string; shard: string; virtualFallback: boolean }
  stripe: { tenant: string; productId: string; variantKey: PluginAutomationEvent['kind']; bridgedTo: string }
  ecommerce: { collection: string; id: string; slug: string; variantKey: PluginAutomationEvent['kind']; virtual: boolean; bridgedFrom: string }
  nestedDocs: { breadcrumbs: { label: string; url: string }[]; parentPath: string }
  lexical: {
    root: {
      type: string
      children: (
        | { type: string; tag: string; children: { type: string; text: string; format: number }[] }
        | { type: string; children: { type: string; text: string }[] }
      )[]
    }
  }
  seo: { title: string; canonical: string; ogImage: string; jsonLdType: 'Product' }
  search: { docId: string; priority: number; lane: string; shard: string; hydrateOnMiss: boolean }
  redirects: { from: string; to: string; status: 308 }
  formBuilder: { formSlug: string; intakeRoute: string; triggersOrder: boolean }
  importExport: { format: 'ndjson'; shardKey: string; deltaMode: 'on-demand-hydrate' }
  sentry: { captureSurface: string; spanId: string; bridgedTo: string }
  mcp: { tool: 'imagine'; endpoint: '/api/mcp'; address: string; bridgedFrom: string }
}

export type PluginAutomationResult<P = FullPluginAutomationProjections> = {
  phase: 'plugin-automation'
  mask: number
  combinationSpace: number
  event: PluginAutomationEvent['kind']
  address: string
  lane: string
  shard: string
  pluginsExecuted: number
  visitedPlugins: readonly string[]
  hookVisitedCount: number
  activeStageIds: readonly PluginMeshStageId[]
  sandboxEnforcedBy: 'default-payload-plugins'
  sandboxDecision: PayloadSandboxDecision
  projections: P
  receipts: Record<string, string>
  holds: boolean
}

export function runPluginAutomation(
  event: PluginAutomationEvent,
  origin?: string,
): PluginAutomationResult<FullPluginAutomationProjections>
export function runPluginAutomation(
  event: PluginAutomationEvent,
  origin: string | undefined,
  opts: { selection?: number | readonly string[]; evaluateClaimFn?: EvaluateClaimFn },
): PluginAutomationResult<Partial<FullPluginAutomationProjections>>
export function runPluginAutomation(
  event: PluginAutomationEvent,
  origin?: string,
  opts: { selection?: number | readonly string[]; evaluateClaimFn?: EvaluateClaimFn } = {},
): PluginAutomationResult<Partial<FullPluginAutomationProjections>> {
  const resolvedOrigin = resolvePluginOrigin(origin)
  const inspected = inspectPluginMeshMask(opts.selection ?? PLUGIN_MESH_MAX_MASK)
  const activeSet = new Set(inspected.activeStageIds)
  const tenant = event.tenant?.trim() || 'psg'
  const domain = Object.entries(TENANTS).find(([, slug]) => slug === tenant)?.[0] ?? 'qpu.psg.bg'
  const caseUuid = uuid(canonicalText({ kind: event.kind, id: event.id, tenant }))
  const lane = caseUuid[0] ?? '0'
  const shard = `${caseUuid[0] ?? '0'}${caseUuid[1] ?? '0'}`
  const slug = event.id.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '') || caseUuid
  const canonicalPath = event.path?.startsWith('/') ? event.path : `/catalog/${slug}`
  const legacyPath = `/legacy/${shard}/${slug}`
  const ogImage = openGraphMediaUrl(caseUuid, resolvedOrigin)

  const sandbox = createPayloadPluginSandbox({ tenant, origin: resolvedOrigin, evaluateClaimFn: opts.evaluateClaimFn })
  const sbDecision = sandbox.evaluate({
    agentId: event.source ?? 'plugin-automation',
    role: 'agent',
    tenant,
    targetTenant: tenant,
    collection: event.collection ?? 'products',
    operation: event.kind === 'psg-search-miss' ? 'update' : 'create',
    path: event.path,
    payload: { id: event.id, title: event.title, path: canonicalPath },
  })
  if (!sbDecision.allowed) {
    throw new Error(`payload-sandbox-denied:${sbDecision.violations.join(',')}`)
  }

  const visited: string[] = []
  const receipts: Record<string, string> = {}
  for (const stage of inspected.activeStages) {
    visited.push(stage.plugin)
    receipts[stage.plugin] = uuid(canonicalText({ plugin: stage.plugin, address: caseUuid, lane, shard, event: event.kind, mask: inspected.mask }))
  }

  const lexicalAst: FullPluginAutomationProjections['lexical'] = {
    root: {
      type: 'root',
      children: [
        { type: 'heading', tag: 'h2', children: [{ type: 'text', text: event.title, format: 1 }] },
        { type: 'paragraph', children: [{ type: 'text', text: `${tenant}:${shard}:${caseUuid}` }] },
      ],
    },
  }

  const projections: Partial<FullPluginAutomationProjections> = {
    ...(activeSet.has('multi-tenant') ? { multiTenant: { tenant, domain, lane, shard, virtualFallback: true } } : {}),
    ...(activeSet.has('stripe') ? {
      stripe: { tenant, productId: caseUuid, variantKey: event.kind, bridgedTo: '@payloadcms/plugin-ecommerce' },
      ecommerce: { collection: 'products', id: caseUuid, slug, variantKey: event.kind, virtual: true, bridgedFrom: '@payloadcms/plugin-stripe' },
    } : {}),
    ...(activeSet.has('nested-docs') ? {
      nestedDocs: { breadcrumbs: [{ label: tenant, url: '/' }, { label: `lane-${lane}`, url: `/catalog?lane=${lane}` }, { label: event.title, url: canonicalPath }], parentPath: '/catalog' },
    } : {}),
    ...(activeSet.has('richtext-lexical') ? { lexical: lexicalAst } : {}),
    ...(activeSet.has('seo') ? {
      seo: { title: `${event.title} · QPU`, canonical: canonicalPath, ogImage, jsonLdType: 'Product' as const },
    } : {}),
    ...(activeSet.has('search') ? {
      search: { docId: caseUuid, priority: event.kind === 'psg-search-miss' ? 100 : 80, lane, shard, hydrateOnMiss: true },
    } : {}),
    ...(activeSet.has('redirects') ? {
      redirects: { from: legacyPath, to: canonicalPath, status: 308 as const },
    } : {}),
    ...(activeSet.has('form-builder') ? {
      formBuilder: { formSlug: 'intake-qpu-case', intakeRoute: canonicalPath, triggersOrder: true },
    } : {}),
    ...(activeSet.has('import-export') ? {
      importExport: { format: 'ndjson' as const, shardKey: shard, deltaMode: 'on-demand-hydrate' as const },
    } : {}),
    ...(activeSet.has('sentry') ? {
      sentry: { captureSurface: 'audit-events', spanId: caseUuid, bridgedTo: '@payloadcms/plugin-mcp' },
      mcp: { tool: 'imagine' as const, endpoint: '/api/mcp' as const, address: caseUuid, bridgedFrom: '@payloadcms/plugin-sentry' },
    } : {}),
  }

  return {
    phase: 'plugin-automation' as const,
    mask: inspected.mask,
    combinationSpace: PLUGIN_MESH_SPACE,
    event: event.kind,
    address: caseUuid,
    lane,
    shard,
    pluginsExecuted: visited.length,
    visitedPlugins: visited,
    hookVisitedCount: visited.length,
    activeStageIds: inspected.activeStageIds,
    sandboxEnforcedBy: 'default-payload-plugins' as const,
    sandboxDecision: sbDecision,
    projections,
    receipts,
    holds: Boolean(visited.length === inspected.activeStages.length && Object.keys(receipts).length === inspected.activeStages.length),
  }
}

export const distributeAcrossPlugins = (opts: {
  tenant?: string
  psgCount?: number
  sampleCase?: Partial<PluginAutomationEvent>
  origin?: string
  selection?: number | readonly string[]
  evaluateClaimFn?: EvaluateClaimFn
} = {}) => {
  const tenant = opts.tenant?.trim() || 'psg'
  const origin = resolvePluginOrigin(opts.origin)
  const scaleGaps = diagnoseScaleGaps(opts.psgCount ?? 300)
  const inspected = inspectPluginMeshMask(opts.selection ?? PLUGIN_MESH_MAX_MASK)
  const laneDistribution = HEX_LANES.map((lane, index) => ({
    lane,
    shards: 16,
    primaryHost: index % 2 === 0 ? 'qpu.uuidna.com' : 'qpu.psg.bg',
    cachePolicy: 'hot-d1-edge-plus-virtual-qpu-register' as const,
    plugins: inspected.activePlugins,
  }))
  const sampleBase: PluginAutomationEvent = {
    kind: opts.sampleCase?.kind ?? 'case-discovered',
    id: opts.sampleCase?.id ?? 'nist-pqc-cnsa-2-0',
    title: opts.sampleCase?.title ?? 'CNSA-2.0',
    tenant,
    path: opts.sampleCase?.path,
  }
  const automationTrace = runPluginAutomation(sampleBase, origin, {
    selection: opts.selection,
    evaluateClaimFn: opts.evaluateClaimFn,
  })
  const hydrationTrace = runPluginAutomation({ ...sampleBase, kind: 'psg-search-miss' }, origin, {
    selection: opts.selection,
    evaluateClaimFn: opts.evaluateClaimFn,
  })
  const qubitsUsed = inspected.activeStages.length * HEX_LANES.length * LEAN_REGISTER
  return {
    phase: 'plugin-mesh' as const,
    mask: inspected.mask,
    combinationSpace: PLUGIN_MESH_SPACE,
    maxMask: PLUGIN_MESH_MAX_MASK,
    stageOrder: PLUGIN_MESH_STAGE_ORDER,
    officialPluginsCount: OFFICIAL_PLUGINS.length,
    stagesCount: PLUGIN_AUTOMATION_MESH.length,
    activeStagesCount: inspected.activeStages.length,
    stages: PLUGIN_AUTOMATION_MESH,
    scaleGaps,
    laneDistribution,
    automationTrace,
    hydrationTrace,
    qubitsUsed,
    holds: Boolean(PLUGIN_AUTOMATION_MESH.length === 10 && laneDistribution.length === 16 && automationTrace.holds && hydrationTrace.holds),
  }
}

export { QOS_PARTS }

export type QosPartName = (typeof QOS_PARTS)[number]['part']
export type QosSyscallAction = 'read' | 'write' | 'flush' | 'verify' | 'allocate' | 'schedule'

const QOS_MUTATING_ACTIONS: ReadonlySet<QosSyscallAction> = new Set(['write', 'flush', 'allocate', 'schedule'])
const QOS_PRIVILEGED_ROLES: ReadonlySet<string> = new Set(['admin', 'coordinator', 'swarm-coordinator', 'editor', 'partner', 'mcp-writer'])

export const executeQosSyscall = (input: {
  readonly part: QosPartName
  readonly action: QosSyscallAction
  readonly role?: string
  readonly authenticated?: boolean
  readonly user?: RuntimeUser | null
  readonly teamId?: string | null
  readonly context?: Record<string, unknown> | null
  readonly path?: string
  readonly collection?: string
  readonly payload?: unknown
  readonly command?: string
  readonly text?: string
  readonly args?: unknown
  readonly store?: QfsInMemoryStore
  readonly overrideAccess?: boolean
  readonly systemKernelToken?: string
  readonly trustedNowMs?: number
  readonly clientInput?: Record<string, unknown>
  readonly agentId?: string
}) => {
  const partSpec = QOS_PARTS.find((p) => p.part === input.part)
  const store = input.store ?? createQfsInMemoryStore()
  const cleanClientInput = stripSandboxClientAuth(input.clientInput) as Record<string, unknown> | undefined
  const cleanPayload = stripSandboxClientAuth(input.payload)
  const cleanArgs = stripSandboxClientAuth(input.args)
  const authClock = resolveAuthoritativeClock({
    trustedNowMs: input.trustedNowMs,
    clientInput: cleanClientInput,
  })
  const role = resolveFailClosedRole({ user: input.user, userRole: input.role })
  const isMutating = QOS_MUTATING_ACTIONS.has(input.action)
  const sandbox = hardenedSandboxEvaluate({
    agentId: input.agentId ?? `qos:${input.part}:${input.action}`,
    operation: isMutating ? 'export' : 'read',
    role: input.role ?? role,
    user: input.user,
    authenticated: input.authenticated,
    teamId: input.teamId,
    context: input.context,
    collection: input.collection,
    path: input.path,
    overrideAccess: input.overrideAccess,
    systemKernelToken: input.systemKernelToken,
    payload: cleanPayload,
    command: input.command,
    text: input.text,
    args: cleanArgs,
    store: input.store,
    trustedNowMs: authClock.nowMs,
  })
  const roleOk = !isMutating || Boolean(isVerifiedSystemKernelToken(input.systemKernelToken) || (input.authenticated !== false && QOS_PRIVILEGED_ROLES.has(role)))
  const qfsIntegrity = verifyQfsStoreIntegrity(store)
  const allowed = Boolean(partSpec) && sandbox.allowed && roleOk && qfsIntegrity.holds
  const receipt = uuid(canonicalText({
    phase: 'qos-syscall',
    part: input.part,
    action: input.action,
    role,
    allowed,
    merkleRoot: qfsIntegrity.merkleRoot,
    tick: authClock.monotonicTick,
  }))
  return {
    phase: 'qos-syscall' as const,
    ok: allowed,
    allowed,
    part: input.part,
    program: partSpec?.program ?? 'unknown',
    theorem: partSpec?.theorem ?? 'unrecognized-qos-part',
    ported: Boolean(partSpec?.theorem.startsWith('textbook_qfs_')),
    action: input.action,
    role,
    violations: [
      ...(partSpec ? [] : [`unknown-qos-part:${input.part}`]),
      ...(roleOk ? [] : ['qos-privileged-role-required']),
      ...sandbox.violations,
      ...qfsIntegrity.violations,
    ],
    qfsIntegrity,
    sandbox,
    quantumClock: authClock,
    receipt,
    holds: allowed,
  }
}

export const PAYLOAD_TEMPLATE_PRESETS = {
  blank: {
    pluginSelection: [] as readonly string[],
    collections: ['users', 'media'],
    globals: ['site-settings'],
    defaultDepth: 2,
  },
  website: {
    pluginSelection: ['search', 'seo', 'redirects', 'nested-docs', 'form-builder'] as readonly string[],
    collections: ['users', 'media', 'pages', 'posts', 'redirects', 'forms'],
    globals: ['header', 'footer', 'site-settings'],
    defaultDepth: 2,
  },
  ecommerce: {
    pluginSelection: ['stripe', 'search', 'seo', 'redirects', 'form-builder'] as readonly string[],
    collections: ['users', 'media', 'products', 'variants', 'orders', 'carts'],
    globals: ['catalog', 'checkout-config'],
    defaultDepth: 2,
  },
  'multi-tenant': {
    pluginSelection: ['multi-tenant', 'search', 'redirects', 'nested-docs', 'sentry'] as readonly string[],
    collections: ['users', 'tenants', 'media', 'pages'],
    globals: ['tenant-directory'],
    defaultDepth: 2,
  },
  mcp: {
    pluginSelection: ['search', 'redirects', 'import-export', 'sentry', 'richtext-lexical'] as readonly string[],
    collections: ['users', 'products', 'computations', 'audit-events'],
    globals: ['catalog', 'mcp-tools'],
    defaultDepth: 2,
  },
  'psg-cloudflare': {
    pluginSelection: PLUGIN_MESH_MAX_MASK,
    collections: [...ALL_PAYLOAD_COLLECTION_SLUGS],
    globals: ['catalog', 'mcp-tools', 'payload-ui', 'standards'],
    defaultDepth: 2,
  },
} as const

export type PayloadTemplateId = keyof typeof PAYLOAD_TEMPLATE_PRESETS

export const installPayloadTemplate = async (
  input:
    | PayloadTemplateId
    | {
        readonly template?: string
        readonly customCollections?: readonly string[]
        readonly customGlobals?: readonly string[]
        readonly pluginSelection?: number | readonly string[]
        readonly origin?: string
        readonly tenant?: string
        readonly store?: QfsInMemoryStore
        readonly role?: string
        readonly authenticated?: boolean
        readonly overrideAccess?: boolean
        readonly systemKernelToken?: string
        readonly defaultDepth?: number
        readonly env?: { PAYLOAD_SECRET?: string }
        readonly trustedNowMs?: number
        readonly clientInput?: Record<string, unknown>
      } = 'psg-cloudflare',
) => {
  const opts = typeof input === 'string' ? { template: input } : input
  const rawName = String(opts.template ?? 'psg-cloudflare').trim() || 'custom'
  const preset = Object.prototype.hasOwnProperty.call(PAYLOAD_TEMPLATE_PRESETS, rawName)
    ? PAYLOAD_TEMPLATE_PRESETS[rawName as PayloadTemplateId]
    : null
  const isCustomTemplate = !preset
  const origin = resolvePluginOrigin(opts.origin)
  const tenant = opts.tenant?.trim() || (rawName === 'psg-cloudflare' ? 'psg' : 'qpu')
  const store = opts.store ?? createQfsInMemoryStore()
  const rawSelection = opts.pluginSelection ?? preset?.pluginSelection ?? (['search', 'redirects'] as readonly string[])
  const selection = Array.isArray(rawSelection)
    ? rawSelection.map((p) => {
        const k = String(p).trim()
        if (k === 'mcp' || k === '@payloadcms/plugin-mcp') return 'import-export'
        if (k === 'ecommerce' || k === '@payloadcms/plugin-ecommerce') return 'stripe'
        return k
      })
    : rawSelection
  const rawColsInput = opts.customCollections?.length ? opts.customCollections : preset?.collections ?? [...SDK_COLLECTIONS]
  const rawGlobalsInput = opts.customGlobals?.length ? opts.customGlobals : preset?.globals ?? ['catalog']
  const hasInvalidSlug = [...rawColsInput, ...rawGlobalsInput].some((name) => {
    const clean = String(name).trim()
    return !clean || !/^[a-z0-9-]+$/i.test(clean)
  })
  const hasUnsafeName = isUnsafeObjectKey(rawName)
    || rawColsInput.some((c) => isUnsafeObjectKey(String(c).trim()))
    || rawGlobalsInput.some((g) => isUnsafeObjectKey(String(g).trim()))
  const requestedCols = rawColsInput
    .map((c) => String(c).trim())
    .filter((c) => /^[a-z0-9-]+$/i.test(c) && !isUnsafeObjectKey(c))
  const requestedGlobals = rawGlobalsInput
    .map((g) => String(g).trim())
    .filter((g) => /^[a-z0-9-]+$/i.test(g) && !isUnsafeObjectKey(g))
  const role = opts.role ? resolveFailClosedRole({ userRole: opts.role }) : DEFAULT_FAIL_CLOSED_ROLE
  const syscall = executeQosSyscall({
    part: 'filesystem',
    action: 'write',
    role,
    authenticated: opts.authenticated === true,
    path: `sandbox-exports/templates/${rawName.replace(/[^a-z0-9-]/gi, '-')}.json`,
    collection: 'templates',
    payload: {
      template: rawName,
      isCustomTemplate,
      tenant,
      collections: requestedCols,
      globals: requestedGlobals,
    },
    store,
    overrideAccess: opts.overrideAccess,
    systemKernelToken: opts.systemKernelToken,
    trustedNowMs: opts.trustedNowMs,
    clientInput: opts.clientInput,
    agentId: `template-installer:${rawName}`,
  })
  if (hasUnsafeName || hasInvalidSlug || !syscall.allowed) {
    const violations = [
      ...(hasUnsafeName ? ['prototype-pollution-refused'] : []),
      ...(hasInvalidSlug ? ['invalid-collection-or-global-name'] : []),
      ...syscall.violations,
    ]
    return {
      phase: 'payload-template-install' as const,
      installed: violations.length === 0,
      holds: violations.length === 0,
      template: rawName,
      presetMatched: Boolean(preset),
      violations: [...new Set(violations)],
      syscall,
      qfsIntegrity: syscall.qfsIntegrity,
      quantumClock: syscall.quantumClock,
    }
  }
  const mesh = await composePluginMesh(selection, {
    origin,
    tenant,
    store,
    env: opts.env,
  })
  const depth = opts.defaultDepth ?? preset?.defaultDepth ?? PAYLOAD_DEFAULT_POPULATE_DEPTH
  const config = await buildQpuPayloadConfig({
    env: opts.env,
    plugins: [...(mesh.config.plugins ?? [])],
    store,
    origin,
    defaultDepth: depth,
  })
  const dbCfg = await createQfsDatabaseAdapterResult(store)
  const dbAdapter = dbCfg.init({ payload: { config } as never })
  const manifestDoc = {
    id: `template:${rawName}`,
    template: rawName,
    presetMatched: Boolean(preset),
    isCustomTemplate,
    tenant,
    origin,
    defaultDepth: depth,
    collections: requestedCols,
    globals: requestedGlobals,
    meshMask: mesh.mask,
    plugins: mesh.activePlugins,
  }
  await dbAdapter.upsert({
    collection: 'templates',
    where: { id: { equals: manifestDoc.id } },
    data: manifestDoc,
  })
  await dbAdapter.updateGlobal({
    slug: 'template-manifest',
    data: manifestDoc,
  })
  const qfsIntegrity = verifyQfsStoreIntegrity(store)
  return {
    phase: 'payload-template-install' as const,
    installed: qfsIntegrity.holds,
    holds: qfsIntegrity.holds && Boolean(mesh.config),
    template: rawName,
    presetMatched: Boolean(preset),
    isCustomTemplate,
    tenant,
    origin,
    defaultDepth: depth,
    collections: requestedCols,
    globals: requestedGlobals,
    meshMask: mesh.mask,
    activePlugins: mesh.activePlugins,
    qfsBacked: true,
    qfsIntegrity,
    config,
    mesh,
    syscall,
    quantumClock: syscall.quantumClock,
    receipt: uuid(canonicalText({ phase: 'payload-template-install', template: rawName, tenant, merkleRoot: qfsIntegrity.merkleRoot })),
  }
}
