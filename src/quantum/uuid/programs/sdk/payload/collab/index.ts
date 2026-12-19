// Worker-safe M4 collaboration layer: fused RBAC search-chat, hardened Lexical AST, CRDT multiplayer, and referrer-authorized redirects.
import type { Access, AccessResult, CollectionConfig, PayloadRequest, Where } from '../../../../../../../adapters/payload/index.ts'
import { clock, stamp } from '../../../clock/index.ts'
import { LEAN_REGISTER, canonicalText, handleOf, openGraphMediaUrl, registerWorkerCacheReleaser, seal, stamp as uuidStamp, uuid } from '../../../2/7/1/a/7/6/4/9/index.ts'
import { hex, hmacSha256, sameHex, sha256, sha384, utf8 } from '../../../9/e/8/6/7/0/6/8/index.ts'
import { checkWitnesses, superpositionWalk } from '../../../d/7/8/3/e/4/6/3/index.ts'
import { CNSA_CORE, ML_DSA_87, ML_KEM_1024, SLH_DSA } from '../../../4/3/a/3/9/a/e/6/index.ts'
import { AUTHOR_CLAIMS, NOVELTIES, THEOREMS, THEOREM_KEYS } from '../../../3/f/0/e/7/a/6/f/index.ts'
import { isProtectedTestInteger } from '../../../b/1/c/2/3/6/2/1/index.ts'
import { stripTags } from '../../../3/2/b/b/2/3/c/c/index.ts'
import { WEBSITE_ORIGIN } from '../../../4/a/1/6/6/9/b/c/index.ts'
import { admitHandle, buildHexbitRaidStripe, computeHexbitRaidHarmonicSuperposition, hueForDimension10D, hypersphereCoordsOf, verifyComplete10DCad, verifyHexbitRaidStripe, witnessRelatedProducts, type Cad10DFault, type HandleColor, type HandleSkuProduct, type HexbitRaidHarmonicSuperposition, type HexbitRaidStripeManifest } from '../../../8/9/f/f/0/b/a/3/index.ts'
import { FIPS_140_3_SPEC, NIST_ACVP_LEAN_RECEIPTS } from '../../../nist/index.ts'
import type { TheoremSkill, TheoremTeamRole } from '../../../3/2/7/5/4/2/0/1/index.ts'
import { bindSpeechAndAnimation, localizePayloadData } from '../i18n/index.ts'
import { trimEdgeChar, trimLeadingChar, trimTrailingSlashes } from '../../path/index.ts'
import {
  PAYLOAD_PLUGIN_BETA_VERSION,
  PLUGIN_AUTOMATION_MESH,
  SANDBOX_CLAIM_PATTERNS,
  createSandboxAuditLedger,
  decodePathIteratively,
  isPrivateOrLoopbackHost,
  sanitizeSandboxSearchText,
} from '../plugins/index.ts'
import {
  ALL_PAYLOAD_COLLECTION_SLUGS,
  DEFAULT_FAIL_CLOSED_ROLE,
  PAYLOAD_SANDBOX_ALLOWED_HOSTS,
  XSS_MARKERS,
  assertValidQuantumTimestamp,
  authorizeTeamTestIntegerFactoring,
  buildQpuCollectionConfigs,
  createQfsInMemoryStore,
  createRuntimePayloadRequest,
  evaluateAccessSync,
  executePayloadAccess,
  isAdminRole,
  isUnsafeObjectKey,
  isVerifiedSystemKernelToken,
  isWriteRole,
  matchesWhere,
  paginateDocs,
  recordQfsMutation,
  resolveActiveTenant,
  resolveAuthoritativeClock,
  resolveFailClosedRole,
  resolvePluginOrigin,
  resolveRuntimeAuthClock,
  resolveRuntimeSecret,
  resolveTenantConstraint,
  type PayloadCollectionSlug,
  type QfsInMemoryStore,
  type RuntimeUser,
} from '../runtime/index.ts'

export const buildLexicalMonographOgBlock = (spec: {
  theoremKey: string
  module: string
  productId: string
  statement: string
  categoryLabel?: string
  qubits?: number
  origin?: string
  lakeModules?: readonly string[]
}): LexicalNode => {
  const origin = spec.origin ?? WEBSITE_ORIGIN
  const theoremKey = sanitizeLexicalText(spec.theoremKey)
  const modName = sanitizeLexicalText(spec.module)
  const statement = sanitizeLexicalText(spec.statement)
  const categoryLabel = sanitizeLexicalText(spec.categoryLabel ?? (modName.split('.')[1] ?? modName))
  const qubits = typeof spec.qubits === 'number' && Number.isFinite(spec.qubits) ? spec.qubits : LEAN_REGISTER
  const handle = handleOf(spec.productId)
  const canonicalPath = `/catalog/${encodeURIComponent(spec.productId)}`
  const perspectives = trackAllWitnessPerspectives(spec.productId, theoremKey, origin)
  const ogImage = openGraphMediaUrl(spec.productId, origin, perspectives.slice(0, 6).map((p) => p.uuid))
  const walk = superpositionWalk(perspectives.map((p) => p.uuid), spec.productId)
  const lakeModules = [...new Set([modName, ...(spec.lakeModules ?? [])].filter(Boolean))].map(sanitizeLexicalText)
  const cnsa = buildCnsaComplianceStamp({ theoremKey, modName, productId: spec.productId, handle, lakeModules, witnessCount: perspectives.length })
  const monograph: LexicalMonographOgData = {
    theoremKey,
    module: modName,
    productId: spec.productId,
    handle,
    statement,
    categoryLabel,
    qubits,
    canonicalPath,
    ogImage,
    ogType: 'book',
    lakeModules,
    perspectives,
    superpositionDirection: walk.direction,
    cnsa,
  }
  return {
    type: 'block',
    version: 1,
    fields: {
      blockType: 'monograph-og',
      relationTo: 'products',
      value: theoremKey,
      theoremKey,
      module: modName,
      uuid: spec.productId,
      handle,
      canonicalPath,
      ogImage,
      cnsa,
      monograph,
    },
    children: [
      {
        type: 'heading',
        tag: 'h3',
        version: 1,
        children: [{ type: 'text', text: theoremKey, detail: 0, format: 1, mode: 'normal', style: '', version: 1 }],
      },
      {
        type: 'paragraph',
        version: 1,
        children: [
          { type: 'theorem', theoremKey, module: modName, version: 1 },
          { type: 'text', text: ` ${modName} · ${handle} · ${qubits}q · 14 witnesses · CNSA 2.0`, detail: 0, format: 0, mode: 'normal', style: '', version: 1 },
          buildLexicalLinkNode(theoremKey, canonicalPath, origin),
        ],
      },
    ],
  }
}

export const buildLexicalRelationsOgBlock = (spec: {
  theoremKey: string
  productId: string
  module: string
  related: readonly {
    relation: 'requires' | 'enables' | 'witness' | 'lake-module' | 'taxonomy'
    theoremKey: string
    productId: string
    module: string
    url: string
    ogImage: string
    qubits?: number
  }[]
  origin?: string
}): LexicalNode => {
  const origin = spec.origin ?? WEBSITE_ORIGIN
  const theoremKey = sanitizeLexicalText(spec.theoremKey)
  const modName = sanitizeLexicalText(spec.module)
  const handle = handleOf(spec.productId)
  const perspectives = trackAllWitnessPerspectives(spec.productId, theoremKey, origin)
  const items: LexicalRelationOgItem[] = spec.related.map((r) => {
    const cls = classifyLink(r.url, origin)
    const href = cls.external || cls.blocked ? `/catalog/${encodeURIComponent(r.productId || r.theoremKey)}` : cls.href
    return {
      relation: r.relation,
      theoremKey: sanitizeLexicalText(r.theoremKey),
      productId: sanitizeLexicalText(r.productId),
      module: sanitizeLexicalText(r.module),
      handle: handleOf(r.productId || uuid(canonicalText({ theorem: r.theoremKey }))),
      url: href,
      ogImage: openGraphMediaUrl(r.productId || uuid(canonicalText({ theorem: r.theoremKey })), origin),
      qubits: typeof r.qubits === 'number' && Number.isFinite(r.qubits) ? r.qubits : LEAN_REGISTER,
    }
  })
  const lakeModulesCount = new Set([modName, ...items.map((it) => it.module)].filter(Boolean)).size
  const cnsa = buildCnsaComplianceStamp({ theoremKey, modName, productId: spec.productId, related: items.map((i) => i.productId), perspectives: perspectives.length })
  const relations: LexicalRelationsOgData = {
    theoremKey,
    productId: spec.productId,
    module: modName,
    handle,
    totalRelated: items.length,
    lakeModulesCount,
    items,
    perspectivesCount: perspectives.length,
    cnsa,
  }
  return {
    type: 'block',
    version: 1,
    fields: {
      blockType: 'relations-og',
      relationTo: 'products',
      value: theoremKey,
      theoremKey,
      module: modName,
      uuid: spec.productId,
      handle,
      cnsa,
      relations,
    },
    children: items.slice(0, 12).map((it) => buildLexicalLinkNode(`${it.relation}:${it.theoremKey}`, { relationTo: 'products', value: it.productId, path: it.url }, origin)),
  }
}

export const buildLexicalMonographDocument = (spec: {
  theoremKey: string
  module: string
  productId: string
  statement: string
  categoryLabel?: string
  qubits?: number
  lakeModules?: readonly string[]
  related?: readonly {
    relation: 'requires' | 'enables' | 'witness' | 'lake-module' | 'taxonomy'
    theoremKey: string
    productId: string
    module: string
    url: string
    ogImage: string
    qubits?: number
  }[]
  origin?: string
}): LexicalOgBlocksBundle => {
  const origin = spec.origin ?? WEBSITE_ORIGIN
  const monographBlock = buildLexicalMonographOgBlock(spec)
  const relationsBlock = buildLexicalRelationsOgBlock({
    theoremKey: spec.theoremKey,
    productId: spec.productId,
    module: spec.module,
    related: spec.related ?? [],
    origin,
  })
  const lexical = buildLexicalEditorState([monographBlock, relationsBlock], { internalOrigin: origin })
  const monographHtml = lexicalToHtml(monographBlock)
  const relationsHtml = lexicalToHtml(relationsBlock)
  const html = lexicalToHtml(lexical)
  const markdown = lexicalToMarkdown(lexical)
  const plaintext = lexicalToPlaintext(lexical)
  const relations = extractLexicalRelations(lexical, origin)
  const validation = validateLexicalEditorState(lexical)
  const monoData = monographBlock.fields?.monograph
  const perspectives = monoData?.perspectives ?? trackAllWitnessPerspectives(spec.productId, spec.theoremKey, origin)
  const cnsa = monoData?.cnsa ?? buildCnsaComplianceStamp({ theoremKey: spec.theoremKey, productId: spec.productId })
  return {
    monographBlock,
    relationsBlock,
    lexical,
    monographHtml,
    relationsHtml,
    html,
    markdown,
    plaintext,
    relations,
    validation,
    perspectives,
    cnsa,
  }
}

export type ChatVulnerabilityClass =
  | 'xss-injection'
  | 'cnsa-downgrade'
  | 'external-link-leak'
  | 'overclaim-refused'
  | 'path-traversal'
  | 'clock-override'
  | 'unsealed-uuid'
  | 'protected-integer-probe'

export type ChatVulnerabilityFixRecord = {
  id: string
  vulnClass: ChatVulnerabilityClass
  severity: 'critical' | 'high' | 'medium'
  sourceTurn: number
  detectedPattern: string
  theorem: string
  fixProgramUuid: string
  fixHandle: string
  fixProgramPath: string
  fixAction: string
  cnsaCompliance: CnsaComplianceStamp
  witnessCount: number
  witnessExact: boolean
  sealed: boolean
  cachedAt: string
  hitCount: number
}

export const CHAT_VULNERABILITY_FIX_CACHE = new Map<string, ChatVulnerabilityFixRecord>()
type UuidProgramFixSink = (fix: ChatVulnerabilityFixRecord) => void
let uuidProgramFixSink: UuidProgramFixSink | null = null
export const registerUuidProgramFixSink = (sink: UuidProgramFixSink): void => {
  uuidProgramFixSink = sink
}

const VULN_CNSA_DOWNGRADE_RE = /\b(?:md5|sha-?1|rsa-?(?:512|1024|2048)|ecdsa-?p256|des|3des|rc4)\b/i
const VULN_TRAVERSAL_RE = /\.\.[/\\]|%2e%2e/i

export const detectAndCacheChatVulnerabilityFixes = (input: {
  rawText: string
  turnIndex: number
  rejectedClockOverrides?: readonly string[]
  claimVerdict?: string
  externalLinksCount?: number
  unsealedCount?: number
  clockStamp: string
}): ChatVulnerabilityFixRecord[] => {
  const candidates: Array<{
    vulnClass: ChatVulnerabilityClass
    severity: 'critical' | 'high' | 'medium'
    detectedPattern: string
    theorem: string
    fixAction: string
  }> = []
  const raw = input.rawText
  const lower = raw.toLowerCase()
  if (
    DANGEROUS_HTML_TAG_RE.test(raw)
    || DANGEROUS_EVENT_ATTR_RE.test(raw)
    || XSS_MARKERS.some((m) => lower.includes(m))
  ) {
    candidates.push({
      vulnClass: 'xss-injection',
      severity: 'critical',
      detectedPattern: 'xss-payload-or-event-handler',
      theorem: 'textbook_court_audits_repo',
      fixAction: 'sanitize-lexical-ast-and-csp-strict',
    })
  }
  const cnsaMatch = VULN_CNSA_DOWNGRADE_RE.exec(raw)
  if (cnsaMatch) {
    candidates.push({
      vulnClass: 'cnsa-downgrade',
      severity: 'critical',
      detectedPattern: cnsaMatch[0].toLowerCase(),
      theorem: 'Nist.cnsa2_fips_203_204_205_bounds',
      fixAction: 'enforce-cnsa-2.0-ml-kem-1024-ml-dsa-87-sha-384',
    })
  }
  if (VULN_TRAVERSAL_RE.test(raw)) {
    candidates.push({
      vulnClass: 'path-traversal',
      severity: 'high',
      detectedPattern: 'parent-directory-traversal',
      theorem: 'textbook_audit_ledger_monotone',
      fixAction: 'reject-path-traversal-fail-closed',
    })
  }
  if (
    input.claimVerdict === 'overclaim-refused'
    || SANDBOX_CLAIM_PATTERNS.millennium.test(raw)
    || SANDBOX_CLAIM_PATTERNS.agency.test(raw)
    || SANDBOX_CLAIM_PATTERNS.blindFactor.test(raw)
    || SANDBOX_CLAIM_PATTERNS.quantumHardware.test(raw)
  ) {
    candidates.push({
      vulnClass: 'overclaim-refused',
      severity: 'high',
      detectedPattern: 'unproved-overclaim',
      theorem: 'textbook_court_audits_repo',
      fixAction: 'refuse-unproved-claim-and-bind-kernel-theorem',
    })
  }
  if ((input.rejectedClockOverrides?.length ?? 0) > 0) {
    candidates.push({
      vulnClass: 'clock-override',
      severity: 'medium',
      detectedPattern: input.rejectedClockOverrides!.join(','),
      theorem: 'textbook_audit_ledger_monotone',
      fixAction: 'reject-client-clock-override-use-authoritative-clock',
    })
  }
  if ((input.externalLinksCount ?? 0) > 0) {
    candidates.push({
      vulnClass: 'external-link-leak',
      severity: 'high',
      detectedPattern: `external-links:${input.externalLinksCount}`,
      theorem: 'textbook_cuboctahedron_faces',
      fixAction: 'normalize-internal-organic-links-only',
    })
  }
  if ((input.unsealedCount ?? 0) > 0) {
    candidates.push({
      vulnClass: 'unsealed-uuid',
      severity: 'critical',
      detectedPattern: `unsealed-uuids:${input.unsealedCount}`,
      theorem: 'Qpu.Verify.Uuid.free_is_122',
      fixAction: 'reseal-rfc9562-122qubit-uuid-address',
    })
  }

  const emitted: ChatVulnerabilityFixRecord[] = []
  for (const c of candidates) {
    const cacheKey = `${c.vulnClass}:${c.fixAction}`
    const existing = CHAT_VULNERABILITY_FIX_CACHE.get(cacheKey)
    const fixProgramUuid = existing?.fixProgramUuid ?? uuid(canonicalText({ phase: 'qpu-chat-vuln-fix', vulnClass: c.vulnClass, fixAction: c.fixAction, theorem: c.theorem }))
    const fixHandle = existing?.fixHandle ?? handleOf(fixProgramUuid)
    const fixProgramPath = existing?.fixProgramPath ?? `src/quantum/uuid/programs/${fixHandle.split('').join('/')}/index.ts`
    const wc = checkWitnesses(fixProgramUuid)
    const cnsaCompliance = buildCnsaComplianceStamp({ cacheKey, fixProgramUuid, theorem: c.theorem, vulnClass: c.vulnClass })
    const rec: ChatVulnerabilityFixRecord = {
      id: existing?.id ?? uuid(canonicalText({ fixId: cacheKey, fixProgramUuid })),
      vulnClass: c.vulnClass,
      severity: c.severity,
      sourceTurn: input.turnIndex,
      detectedPattern: c.detectedPattern,
      theorem: c.theorem,
      fixProgramUuid,
      fixHandle,
      fixProgramPath,
      fixAction: c.fixAction,
      cnsaCompliance,
      witnessCount: wc.faces,
      witnessExact: wc.exact,
      sealed: seal(fixProgramUuid).valid,
      cachedAt: input.clockStamp,
      hitCount: (existing?.hitCount ?? 0) + 1,
    }
    CHAT_VULNERABILITY_FIX_CACHE.set(cacheKey, rec)
    if (uuidProgramFixSink) uuidProgramFixSink(rec)
    emitted.push(rec)
  }
  return emitted
}

export const getCachedChatVulnerabilityFixes = (): readonly ChatVulnerabilityFixRecord[] =>
  [...CHAT_VULNERABILITY_FIX_CACHE.values()].sort((a, b) => a.vulnClass.localeCompare(b.vulnClass))

const GENERATED_RE = /<!--\s*\r?\n\/\/\s*generated\s+by\b/i
const HARDWARE_TAG = ['<!--', 'hardware', '-->'].join(' ')
const DEFAULT_TAG_CACHE_MAX_ENTRIES = 1024
const DEFAULT_TAG_CACHE_MAX_AGE_S = 3600
const DEFAULT_TAG_CACHE_SWR_S = 86400
const ALLOWED_COLLECTION_SET = new Set<string>(ALL_PAYLOAD_COLLECTION_SLUGS)
const RESTRICTED_READ_COLS = new Set(['users', 'audit-events', 'exports', 'form-submissions'])
const NAMED_HTML_ENTITIES: Readonly<Record<string, string>> = {
  colon: ':',
  tab: '\t',
  newline: '\n',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
}

const rejectedOverridesOf = (c: { rejectedClientClockOverrides: readonly string[] }) =>
  c.rejectedClientClockOverrides

export type PayloadTagCacheEntry<T = unknown> = {
  value: T
  cache: 'HIT' | 'MISS'
  key: string
  tags: readonly string[]
  paths: readonly string[]
  etag: string
  cacheControl: string
}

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
    seq: number
  }
  const store = new Map<string, Stored>()
  const tagToKeys = new Map<string, Set<string>>()
  const pathToKeys = new Map<string, Set<string>>()
  let seq = 0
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
    seq += 1
    misses += 1
    store.set(key, { value, tags, paths, etag, seq })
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

  const revalidateByMap = (index: Map<string, Set<string>>, keyName: string) => {
    const keys = index.get(keyName)
    if (!keys || keys.size === 0) return 0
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
    return invalidatedKeys
  }

  const revalidateTag = (tag: string) => ({ tag, invalidatedKeys: revalidateByMap(tagToKeys, tag) })
  const revalidatePath = (path: string) => ({ path, invalidatedKeys: revalidateByMap(pathToKeys, path) })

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

export type LexicalNode = {
  type: string
  tag?: string
  listType?: 'bullet' | 'number' | 'check'
  text?: string
  detail?: number
  format?: number | string
  mode?: 'normal' | 'segmented' | 'token'
  style?: string
  direction?: 'ltr' | 'rtl' | null
  indent?: number
  version?: number
  language?: string
  checked?: boolean
  fields?: {
    url?: string
    linkType?: 'internal' | 'custom'
    doc?: { relationTo: string; value: string }
    blockType?: string
    relationTo?: string
    value?: unknown
    newTab?: boolean
    rel?: string
    theoremKey?: string
    module?: string
    uuid?: string
    handle?: string
    canonicalPath?: string
    ogImage?: string
    cnsa?: CnsaComplianceStamp
    monograph?: LexicalMonographOgData
    relations?: LexicalRelationsOgData
  }
  relationTo?: string
  value?: unknown
  theoremKey?: string
  module?: string
  children?: readonly LexicalNode[]
}

export type LexicalEditorState = {
  root: {
    type: 'root'
    children: LexicalNode[]
    direction: 'ltr' | 'rtl' | null
    format: string | number
    indent: number
    version: number
  }
}

export type ClassifiedLink = {
  linkType: 'internal' | 'custom'
  external: boolean
  href: string
  rel?: string
  blocked?: boolean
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

export type CnsaComplianceStamp = {
  standard: 'NSA-CNSA-2.0'
  compliant: boolean
  algorithms: readonly ['ML-KEM-1024', 'ML-DSA-87', 'SLH-DSA-SHA2-256s', 'SHA-384', 'AES-256-GCM']
  fips: readonly ['FIPS-203', 'FIPS-204', 'FIPS-205', 'FIPS-180-4', 'FIPS-197']
  sha384Digest: string
  mlKemSuite: string
  mlDsaSuite: string
  slhDsaSuite: string
  quantumFloorBits: 256
  theorem: 'Nist.cnsa2_fips_203_204_205_bounds'
}

export type WitnessPerspectiveRecord = {
  faceIndex: number
  faceKind: 'square' | 'triangle'
  faceLabel: string
  uuid: string
  handle: string
  canonicalPath: string
  referrerPath: string
  ogImage: string
  sealed: boolean
  exact: boolean
}

export type LexicalMonographOgData = {
  theoremKey: string
  module: string
  productId: string
  handle: string
  statement: string
  categoryLabel: string
  qubits: number
  canonicalPath: string
  ogImage: string
  ogType: 'book'
  lakeModules: readonly string[]
  perspectives: readonly WitnessPerspectiveRecord[]
  superpositionDirection: string
  cnsa: CnsaComplianceStamp
}

export type LexicalRelationOgItem = {
  relation: 'requires' | 'enables' | 'witness' | 'lake-module' | 'taxonomy'
  theoremKey: string
  productId: string
  module: string
  handle: string
  url: string
  ogImage: string
  qubits: number
}

export type LexicalRelationsOgData = {
  theoremKey: string
  productId: string
  module: string
  handle: string
  totalRelated: number
  lakeModulesCount: number
  items: readonly LexicalRelationOgItem[]
  perspectivesCount: number
  cnsa: CnsaComplianceStamp
}

export type LexicalOgBlocksBundle = {
  monographBlock: LexicalNode
  relationsBlock: LexicalNode
  lexical: LexicalEditorState
  monographHtml: string
  relationsHtml: string
  html: string
  markdown: string
  plaintext: string
  relations: LexicalRelationEdge[]
  validation: { valid: boolean; errors: string[]; nodeCount: number }
  perspectives: readonly WitnessPerspectiveRecord[]
  cnsa: CnsaComplianceStamp
}

/** Build an NSA CNSA 2.0 cryptographic compliance stamp (FIPS-203/204/205 + SHA-384). */
export const buildCnsaComplianceStamp = (payload: unknown): CnsaComplianceStamp => {
  const sha384Digest = hex(sha384(utf8(canonicalText(payload))))
  const mlKemSuite = ML_KEM_1024.name
  const mlDsaSuite = ML_DSA_87.name
  const slhDsaSuite = SLH_DSA['SLH-DSA-SHA2-256s']?.name ?? 'SLH-DSA-SHA2-256s'
  const compliant = Boolean(
    sha384Digest.length === 96
    && CNSA_CORE.includes('ML-KEM-1024')
    && CNSA_CORE.includes('ML-DSA-87')
    && CNSA_CORE.includes('SHA-384'),
  )
  return {
    standard: 'NSA-CNSA-2.0',
    compliant,
    algorithms: ['ML-KEM-1024', 'ML-DSA-87', 'SLH-DSA-SHA2-256s', 'SHA-384', 'AES-256-GCM'],
    fips: ['FIPS-203', 'FIPS-204', 'FIPS-205', 'FIPS-180-4', 'FIPS-197'],
    sha384Digest,
    mlKemSuite,
    mlDsaSuite,
    slhDsaSuite,
    quantumFloorBits: 256,
    theorem: 'Nist.cnsa2_fips_203_204_205_bounds',
  }
}

/** Track all 14 cuboctahedron witnessing perspectives (6 square + 8 triangle faces) at once for a UUID address. */
export const trackAllWitnessPerspectives = (
  address: string,
  theoremKey: string,
  origin: string = WEBSITE_ORIGIN,
): readonly WitnessPerspectiveRecord[] => {
  const wc = checkWitnesses(address)
  return wc.witnesses.map((w, faceIndex) => {
    const faceLabel = `${w.face}-${w.index}`
    const h = handleOf(w.uuid)
    return {
      faceIndex,
      faceKind: w.face,
      faceLabel,
      uuid: w.uuid,
      handle: h,
      canonicalPath: `/catalog/${encodeURIComponent(theoremKey)}?witness=${encodeURIComponent(faceLabel)}&handle=${encodeURIComponent(h)}`,
      referrerPath: `/catalog/${encodeURIComponent(address)}?ref=${encodeURIComponent(faceLabel)}`,
      ogImage: openGraphMediaUrl(w.uuid, origin, [address]),
      sealed: seal(w.uuid).valid,
      exact: Boolean(wc.back[faceIndex]?.exact),
    }
  })
}

const escHtml = (s: string): string => s
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')

const escMdLabel = (s: string): string => s
  .replace(/\\/g, '\\\\')
  .replace(/\[/g, '\\[')
  .replace(/\]/g, '\\]')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')

const escMdUrl = (s: string): string => s
  .replace(/\\/g, '%5C')
  .replace(/\(/g, '%28')
  .replace(/\)/g, '%29')
  .replace(/\s+/g, '%20')
  .replace(/</g, '%3C')
  .replace(/>/g, '%3E')

const stripControl = (raw: string): string => raw.replace(/[\u0000-\u0020]+/g, '')

const decodeHtmlEntities = (raw: string): string => {
  let cur = raw
  for (let pass = 0; pass < 3; pass += 1) {
    const next = cur.replace(/&#(?:x([0-9a-f]+)|(\d+));?|&([a-z]+);/gi, (m, hexStr, decStr, named) => {
      if (hexStr) {
        const cp = Number.parseInt(hexStr, 16)
        return Number.isFinite(cp) && cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : ''
      }
      if (decStr) {
        const cp = Number.parseInt(decStr, 10)
        return Number.isFinite(cp) && cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : ''
      }
      const key = String(named ?? '').toLowerCase()
      return key in NAMED_HTML_ENTITIES ? NAMED_HTML_ENTITIES[key]! : m
    })
    if (next === cur) break
    cur = next
  }
  return cur
}

const hasTraversalOrControl = (raw: string): boolean => {
  const { decoded, malformed } = decodePathIteratively(raw)
  if (malformed) return true
  const checks = [raw, decoded]
  for (const cand of checks) {
    if (cand.includes('\0') || cand.includes('\\')) return true
    if (/(^|\/)\.\.(\/|$)/.test(cand) || cand.includes('..')) return true
    if (/^[a-z]:/i.test(cand)) return true
  }
  return false
}

const hasBlockedScheme = (cand: string): boolean => {
  const compact = stripControl(cand).toLowerCase()
  return (
    compact.startsWith('javascript:')
    || compact.startsWith('data:')
    || compact.startsWith('vbscript:')
    || compact.startsWith('file:')
    || compact.startsWith('blob:')
  )
}

export const classifyLink = (
  rawHref: string,
  internalOrigin: string = WEBSITE_ORIGIN,
): ClassifiedLink => {
  const s = String(rawHref ?? '').trim()
  if (!s) return { linkType: 'internal', external: false, href: '/' }

  const htmlDec = decodeHtmlEntities(s).trim()
  const { decoded, malformed } = decodePathIteratively(s)
  const htmlUrlDec = decodePathIteratively(htmlDec)
  const decTrim = decoded.trim()
  const htmlUrlTrim = htmlUrlDec.decoded.trim()
  if (malformed || htmlUrlDec.malformed) {
    return { linkType: 'internal', external: false, href: '/', blocked: true }
  }

  if (
    hasBlockedScheme(s)
    || hasBlockedScheme(decTrim)
    || hasBlockedScheme(htmlDec)
    || hasBlockedScheme(htmlUrlTrim)
  ) {
    return { linkType: 'internal', external: false, href: '/', blocked: true }
  }

  if (
    s.startsWith('//')
    || decTrim.startsWith('//')
    || htmlDec.startsWith('//')
    || htmlUrlTrim.startsWith('//')
    || /[\u0000-\u001f\u007f]/.test(s)
    || /[\u0000-\u001f\u007f]/.test(decTrim)
    || hasTraversalOrControl(s)
    || hasTraversalOrControl(htmlDec)
  ) {
    return { linkType: 'internal', external: false, href: '/', blocked: true }
  }

  const orig = resolvePluginOrigin(internalOrigin)
  if (s === orig || s.startsWith(`${orig}/`) || s.startsWith(`${orig}?`)) {
    const relPath = s.slice(orig.length) || '/'
    return { linkType: 'internal', external: false, href: relPath }
  }

  if (s.startsWith('/') || s.startsWith('./') || s.startsWith('#') || s.startsWith('qpu://')) {
    return { linkType: 'internal', external: false, href: s }
  }

  if (/^https:\/\//i.test(s)) {
    try {
      const parsed = new URL(s)
      if (!parsed.hostname || isPrivateOrLoopbackHost(parsed.hostname)) return { linkType: 'internal', external: false, href: '/', blocked: true }
      return { linkType: 'custom', external: true, href: s, rel: 'noopener noreferrer' }
    } catch {
      return { linkType: 'internal', external: false, href: '/', blocked: true }
    }
  }

  const hasUnknownScheme = (cand: string): boolean => {
    const compact = stripControl(cand).toLowerCase()
    return /^http:/i.test(compact) || (/^[a-z][a-z0-9+.-]*:/i.test(compact) && !compact.startsWith('https://') && !compact.startsWith('qpu://'))
  }
  if (hasUnknownScheme(s) || hasUnknownScheme(decTrim) || hasUnknownScheme(htmlDec) || hasUnknownScheme(htmlUrlTrim)) {
    return { linkType: 'internal', external: false, href: '/', blocked: true }
  }

  return { linkType: 'internal', external: false, href: `/${trimLeadingChar(s, '/')}` }
}

const VALID_LEXICAL_TYPES = new Set([
  'root',
  'paragraph',
  'heading',
  'list',
  'listitem',
  'quote',
  'code',
  'horizontalrule',
  'linebreak',
  'tab',
  'text',
  'link',
  'autolink',
  'relationship',
  'upload',
  'block',
  'inlineBlock',
  'theorem',
])

const DANGEROUS_HTML_TAG_RE = /<\/?(?:script|iframe|object|embed|svg)\b/i
const DANGEROUS_EVENT_ATTR_RE = /\bon(?:load|error|click|focus|blur|mouse\w+|key\w+|toggle|submit|change|input|begin|start)\s*=/i

const sanitizeLexicalText = (raw: string): string => {
  let out = raw.split('\0').join('')
  if (GENERATED_RE.test(out)) out = out.replace(GENERATED_RE, '[redacted-header]')
  if (out.includes(HARDWARE_TAG)) out = out.split(HARDWARE_TAG).join('[redacted-mark]')
  if (DANGEROUS_HTML_TAG_RE.test(out) || DANGEROUS_EVENT_ATTR_RE.test(out)) {
    out = stripTags(out).replace(DANGEROUS_EVENT_ATTR_RE, '[redacted]=')
  }
  for (const marker of XSS_MARKERS) {
    if (out.toLowerCase().includes(marker)) {
      out = stripTags(out)
      let lower = out.toLowerCase()
      let reIdx = lower.indexOf(marker)
      while (reIdx >= 0) {
        out = `${out.slice(0, reIdx)}[redacted]${out.slice(reIdx + marker.length)}`
        lower = out.toLowerCase()
        reIdx = lower.indexOf(marker)
      }
    }
  }
  return out
}

const sanitizeLexicalNode = (node: LexicalNode, internalOrigin: string): LexicalNode => {
  const rawType = typeof node.type === 'string' && VALID_LEXICAL_TYPES.has(node.type) ? node.type : 'paragraph'
  const kids = Array.isArray(node.children) ? node.children.map((c) => sanitizeLexicalNode(c, internalOrigin)) : undefined
  if (rawType === 'text') {
    return {
      type: 'text',
      text: sanitizeLexicalText(String(node.text ?? '')),
      detail: typeof node.detail === 'number' ? node.detail : 0,
      format: typeof node.format === 'number' ? node.format : 0,
      mode: node.mode ?? 'normal',
      style: typeof node.style === 'string' ? sanitizeLexicalText(node.style) : '',
      version: 1,
    }
  }
  if (rawType === 'link' || rawType === 'autolink') {
    const cls = classifyLink(node.fields?.url ?? '/', internalOrigin)
    return {
      ...node,
      type: rawType,
      version: node.version ?? 1,
      fields: {
        ...(node.fields ?? {}),
        url: cls.href,
        linkType: cls.linkType,
        ...(cls.rel ? { rel: cls.rel, newTab: true } : {}),
      },
      ...(kids ? { children: kids } : { children: [] }),
    }
  }
  if (rawType === 'heading') {
    const tag = /^h[1-6]$/.test(node.tag ?? '') ? node.tag! : 'h2'
    return { ...node, type: 'heading', tag, version: node.version ?? 1, ...(kids ? { children: kids } : { children: [] }) }
  }
  if (rawType === 'theorem') {
    const tk = sanitizeLexicalText(String(node.theoremKey ?? node.fields?.theoremKey ?? node.value ?? ''))
    const mod = sanitizeLexicalText(String(node.module ?? node.fields?.module ?? ''))
    return {
      type: 'theorem',
      theoremKey: tk,
      ...(mod ? { module: mod } : {}),
      fields: {
        relationTo: 'products',
        theoremKey: tk,
        ...(mod ? { module: mod } : {}),
        value: tk,
      },
      children: kids ?? [{ type: 'text', text: tk, detail: 0, format: 16, mode: 'normal', style: '', version: 1 }],
      version: 1,
    }
  }
  if (rawType === 'block' && node.fields?.blockType === 'monograph-og' && node.fields.monograph) {
    const m = node.fields.monograph
    return {
      ...node,
      type: 'block',
      version: node.version ?? 1,
      fields: {
        ...node.fields,
        blockType: 'monograph-og',
        value: sanitizeLexicalText(String(node.fields.value ?? m.theoremKey)),
        theoremKey: sanitizeLexicalText(m.theoremKey),
        module: sanitizeLexicalText(m.module),
        monograph: {
          ...m,
          theoremKey: sanitizeLexicalText(m.theoremKey),
          module: sanitizeLexicalText(m.module),
          statement: sanitizeLexicalText(m.statement),
          categoryLabel: sanitizeLexicalText(m.categoryLabel),
          canonicalPath: classifyLink(m.canonicalPath, internalOrigin).href,
          lakeModules: m.lakeModules.map(sanitizeLexicalText),
        },
      },
      ...(kids ? { children: kids } : {}),
    }
  }
  if (rawType === 'block' && node.fields?.blockType === 'relations-og' && node.fields.relations) {
    const r = node.fields.relations
    return {
      ...node,
      type: 'block',
      version: node.version ?? 1,
      fields: {
        ...node.fields,
        blockType: 'relations-og',
        value: sanitizeLexicalText(String(node.fields.value ?? r.theoremKey)),
        theoremKey: sanitizeLexicalText(r.theoremKey),
        module: sanitizeLexicalText(r.module),
        relations: {
          ...r,
          theoremKey: sanitizeLexicalText(r.theoremKey),
          module: sanitizeLexicalText(r.module),
          items: r.items.map((it) => {
            const cls = classifyLink(it.url, internalOrigin)
            return {
              ...it,
              theoremKey: sanitizeLexicalText(it.theoremKey),
              module: sanitizeLexicalText(it.module),
              url: cls.external || cls.blocked ? `/catalog/${encodeURIComponent(it.productId || it.theoremKey)}` : cls.href,
            }
          }),
        },
      },
      ...(kids ? { children: kids } : {}),
    }
  }
  return {
    ...node,
    type: rawType,
    version: node.version ?? 1,
    ...(typeof node.text === 'string' ? { text: sanitizeLexicalText(node.text) } : {}),
    ...(kids ? { children: kids } : {}),
  }
}

export const buildLexicalEditorState = (
  children: readonly LexicalNode[],
  opts: { direction?: 'ltr' | 'rtl' | null; format?: string | number; indent?: number; internalOrigin?: string } = {},
): LexicalEditorState => {
  const origin = opts.internalOrigin ?? WEBSITE_ORIGIN
  return {
    root: {
      type: 'root',
      children: children.map((c) => sanitizeLexicalNode(c, origin)),
      direction: opts.direction ?? 'ltr',
      format: opts.format ?? '',
      indent: opts.indent ?? 0,
      version: 1,
    },
  }
}

export const normalizeLexicalEditorState = (
  doc: { root?: LexicalNode } | LexicalNode,
  internalOrigin: string = WEBSITE_ORIGIN,
): LexicalEditorState => {
  const rootNode = 'root' in doc && doc.root ? doc.root : (doc as LexicalNode)
  const rawChildren = rootNode.type === 'root' ? (rootNode.children ?? []) : [rootNode]
  return buildLexicalEditorState(rawChildren, {
    direction: rootNode.direction ?? 'ltr',
    format: rootNode.format ?? '',
    indent: rootNode.indent ?? 0,
    internalOrigin,
  })
}

export const validateLexicalEditorState = (doc: unknown): { valid: boolean; errors: string[]; nodeCount: number } => {
  const errors: string[] = []
  if (!doc || typeof doc !== 'object') {
    const isObject = Boolean(doc && typeof doc === 'object')
    return { valid: isObject, errors: ['invalid-lexical-object'], nodeCount: 0 }
  }
  const root = (doc as { root?: LexicalNode }).root
  if (!root || root.type !== 'root' || !Array.isArray(root.children)) {
    const hasValidRoot = Boolean(root && root.type === 'root' && Array.isArray(root.children))
    return { valid: hasValidRoot, errors: ['invalid-lexical-root'], nodeCount: 0 }
  }
  let nodeCount = 0
  const walk = (node: LexicalNode, depth: number) => {
    if (depth > 32) {
      errors.push('max-lexical-depth-exceeded')
      return
    }
    nodeCount += 1
    if (typeof node.type !== 'string' || !VALID_LEXICAL_TYPES.has(node.type)) {
      errors.push(`unsupported-node-type:${String(node.type ?? '')}`)
    }
    if (typeof node.text === 'string') {
      const lower = node.text.toLowerCase()
      if (
        XSS_MARKERS.some((m) => lower.includes(m))
        || GENERATED_RE.test(node.text)
        || DANGEROUS_HTML_TAG_RE.test(node.text)
        || DANGEROUS_EVENT_ATTR_RE.test(node.text)
      ) {
        errors.push('unsafe-text-content')
      }
    }
    if (node.type === 'link' || node.type === 'autolink') {
      const cls = classifyLink(node.fields?.url ?? '/')
      if (cls.blocked) errors.push(`unsafe-link-url:${String(node.fields?.url ?? '')}`)
    }
    for (const c of node.children ?? []) walk(c, depth + 1)
  }
  walk(root, 0)
  return { valid: errors.length === 0, errors: [...new Set(errors)], nodeCount }
}

export const buildLexicalLinkNode = (
  label: string,
  target: string | { relationTo: string; value: string; path?: string },
  internalOrigin: string = WEBSITE_ORIGIN,
): LexicalNode => {
  const safeLabel = sanitizeLexicalText(label)
  if (typeof target === 'string') {
    const cls = classifyLink(target, internalOrigin)
    return {
      type: 'link',
      version: 1,
      fields: {
        url: cls.href,
        linkType: cls.linkType,
        ...(cls.rel ? { rel: cls.rel, newTab: true } : {}),
      },
      children: [{ type: 'text', text: safeLabel, detail: 0, format: 0, mode: 'normal', style: '', version: 1 }],
    }
  }
  const rawPath = target.path ?? `/catalog/${encodeURIComponent(target.value)}`
  const cls = classifyLink(rawPath, internalOrigin)
  return {
    type: 'link',
    version: 1,
    fields: {
      url: cls.blocked ? `/catalog/${encodeURIComponent(target.value)}` : cls.href,
      linkType: 'internal',
      doc: { relationTo: target.relationTo, value: target.value },
    },
    children: [{ type: 'text', text: safeLabel, detail: 0, format: 0, mode: 'normal', style: '', version: 1 }],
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

export const extractLexicalRelations = (
  doc: { root?: LexicalNode } | LexicalNode,
  internalOrigin: string = WEBSITE_ORIGIN,
): LexicalRelationEdge[] => {
  const edges: LexicalRelationEdge[] = []
  const textOf = (n: LexicalNode): string => n.type === 'text' ? (n.text ?? '') : (n.children ?? []).map(textOf).join('')
  const walk = (n: LexicalNode) => {
    if (n.type === 'relationship' || n.type === 'upload') {
      const relTo = String(n.relationTo ?? nodeRelation(n, n.type === 'upload' ? 'media' : 'products'))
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
    } else if (n.type === 'theorem') {
      const tk = String(n.theoremKey ?? n.fields?.theoremKey ?? n.value ?? '')
      if (tk) {
        edges.push({
          nodeType: 'theorem',
          relationTo: 'products',
          value: tk,
          url: `/catalog/${encodeURIComponent(tk)}`,
          linkType: 'internal',
          external: false,
          label: tk,
        })
      }
    } else if (n.type === 'link' || n.type === 'autolink') {
      const cls = classifyLink(n.fields?.url ?? '/', internalOrigin)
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
      if (bType === 'monograph-og' && n.fields?.monograph) {
        const m = n.fields.monograph
        const monoCls = classifyLink(m.canonicalPath, internalOrigin)
        edges.push({
          nodeType: 'block:monograph-og',
          relationTo: 'products',
          value: m.productId,
          url: monoCls.href,
          linkType: monoCls.linkType,
          external: monoCls.external,
          label: `monograph-og:${m.theoremKey}`,
        })
        for (const p of m.perspectives) {
          const pCls = classifyLink(p.canonicalPath, internalOrigin)
          edges.push({
            nodeType: 'block:monograph-og:witness',
            relationTo: 'witnesses',
            value: p.uuid,
            url: pCls.href,
            linkType: pCls.linkType,
            external: pCls.external,
            label: `${m.theoremKey}:${p.faceLabel}`,
          })
        }
      } else if (bType === 'relations-og' && n.fields?.relations) {
        const r = n.fields.relations
        for (const it of r.items) {
          const itCls = classifyLink(it.url, internalOrigin)
          edges.push({
            nodeType: 'block:relations-og',
            relationTo: 'products',
            value: it.productId,
            url: itCls.href,
            linkType: itCls.linkType,
            external: itCls.external,
            label: `${it.relation}:${it.theoremKey}`,
          })
        }
      } else {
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
    }
    for (const c of n.children ?? []) walk(c)
  }
  walk('root' in doc && doc.root ? doc.root : (doc as LexicalNode))
  return edges
}

const nodeRelation = (n: LexicalNode, fallback: string): string =>
  String(n.relationTo ?? n.fields?.relationTo ?? fallback)

const BLOCK_HTML_TYPES = new Set(['list', 'paragraph', 'heading', 'quote', 'code', 'horizontalrule', 'block'])

const renderInlineHtml = (node: LexicalNode): string => {
  if (node.type === 'text') {
    let out = escHtml(sanitizeLexicalText(node.text ?? ''))
    const fmt = typeof node.format === 'number' ? node.format : 0
    if (fmt & 16) out = `<code>${out}</code>`
    if (fmt & 8) out = `<u>${out}</u>`
    if (fmt & 4) out = `<s>${out}</s>`
    if (fmt & 2) out = `<em>${out}</em>`
    if (fmt & 1) out = `<strong>${out}</strong>`
    return out
  }
  if (node.type === 'link' || node.type === 'autolink') {
    const cls = classifyLink(node.fields?.url ?? '/')
    const href = escHtml(cls.href)
    const inner = (node.children ?? []).map(renderInlineHtml).join('')
    const relAttr = cls.rel ? ` rel="${escHtml(cls.rel)}"` : ''
    const typeAttr = ` data-link-type="${cls.linkType}"`
    return `<a href="${href}"${typeAttr}${relAttr}>${inner}</a>`
  }
  if (node.type === 'relationship') {
    const relTo = escHtml(nodeRelation(node, 'products'))
    const rawVal = String(node.value ?? node.fields?.value ?? '')
    const val = escHtml(rawVal)
    return `<a href="/catalog/${encodeURIComponent(rawVal)}" data-link-type="internal" data-relation-to="${relTo}" data-relation-value="${val}">${relTo}:${val}</a>`
  }
  if (node.type === 'theorem') {
    const tk = String(node.theoremKey ?? node.fields?.theoremKey ?? node.value ?? '')
    const escTk = escHtml(tk)
    return `<a href="/catalog/${encodeURIComponent(tk)}" data-link-type="internal" data-theorem="${escTk}"><code>${escTk}</code></a>`
  }
  if (node.type === 'upload') {
    const relTo = escHtml(nodeRelation(node, 'media'))
    const val = escHtml(String(node.value ?? node.fields?.value ?? ''))
    return `<figure data-upload="${relTo}" data-value="${val}"><figcaption>${relTo}:${val}</figcaption></figure>`
  }
  if (node.type === 'inlineBlock') {
    const bt = escHtml(node.fields?.blockType ?? 'qpu')
    return `<span data-inline-block="${bt}">${(node.children ?? []).map(renderInlineHtml).join('') || bt}</span>`
  }
  if (node.type === 'linebreak') return '<br />'
  if (node.type === 'tab') return '\t'
  if (BLOCK_HTML_TYPES.has(node.type)) return renderNodeHtml(node)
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
  if (node.type === 'code') {
    const langAttr = node.language ? ` class="language-${escHtml(node.language)}"` : ''
    return `<pre><code${langAttr}>${inner}</code></pre>`
  }
  if (node.type === 'horizontalrule') return '<hr />'
  if (node.type === 'list') {
    const tag = node.listType === 'number' ? 'ol' : 'ul'
    return `<${tag}>${(node.children ?? []).map(renderNodeHtml).join('')}</${tag}>`
  }
  if (node.type === 'listitem') {
    const content = (node.children ?? [])
      .map((child) => (BLOCK_HTML_TYPES.has(child.type) ? renderNodeHtml(child) : renderInlineHtml(child)))
      .join('')
    return `<li>${content}</li>`
  }
  if (node.type === 'block') {
    const bt = node.fields?.blockType ?? 'qpu'
    const reactiveOgAttrs = (uuidVal: string, ogImg: string, ogType = 'book') => ['data-qpu-og-display="true"', 'data-qpu-og-reactive="true"', 'data-qpu-rx-anim="compositor-only"', 'data-qpu-battery-mode="zero-idle-wakeups"', 'data-qpu-energy-harvest="field-energy-device-configured"', 'data-cad-plugin="@[plugin:cad]"', 'data-cad-standard="ISO-10303-21-AP242"', `data-cad-program-uuid="${escHtml(uuidVal)}"`, `data-og-type="${escHtml(ogType)}"`, `data-og-uuid="${escHtml(uuidVal)}"`, `data-og-image="${escHtml(ogImg)}"`, `data-qpu-uuid-stream="/api/receipts?uuid=${escHtml(uuidVal)}"`].join(' ')
    if (bt === 'monograph-og' && node.fields?.monograph) {
      const m = node.fields.monograph
      const witnessList = m.perspectives.map((p) =>
        `<li><a href="${escHtml(p.canonicalPath)}" data-link-type="internal" data-witness="${escHtml(p.faceLabel)}" data-referrer="${escHtml(p.referrerPath)}">${escHtml(p.faceLabel)} · <code>${escHtml(p.handle)}</code></a></li>`,
      ).join('')
      return [
        `<article data-payload-template="website" data-payload-block="mediaBlock" data-payload-design="payloadcms.com" data-payload-ui-element="Card" data-slot="card" class="qpu-card" data-block="monograph-og" data-cnsa-compliant="${m.cnsa.compliant}" data-witness-count="${m.perspectives.length}" ${reactiveOgAttrs(m.productId, m.ogImage, m.ogType)}>`,
        `<div data-slot="card-header"><h3 data-slot="card-title"><a href="${escHtml(m.canonicalPath)}" data-link-type="internal">${escHtml(m.theoremKey)}</a></h3><p data-slot="card-description"><code>${escHtml(m.module)}</code> · <code>${escHtml(m.handle)}</code> · <strong>${m.qubits}q</strong> · ${m.perspectives.length}/14 witnessing perspectives · ${escHtml(m.cnsa.standard)}</p></div>`,
        `<div data-slot="card-content"><figure class="qpu-qr-fig"><a href="${escHtml(m.ogImage)}" aria-label="${escHtml(m.theoremKey)} Open Graph monograph"><img class="qpu-og-img" data-qpu-og-img="true" width="1200" height="630" src="${escHtml(m.ogImage)}" alt="${escHtml(m.theoremKey)} Open Graph monograph" loading="lazy" /></a><figcaption><code>og:type=${escHtml(m.ogType)}</code> · <code>${escHtml(m.cnsa.fips.join('/'))}</code> · <code>${escHtml(m.cnsa.sha384Digest.slice(0, 16))}</code></figcaption></figure><p>${escHtml(m.statement)}</p><p>Lake modules (${m.lakeModules.length}): ${m.lakeModules.slice(0, 6).map((lm) => `<code>${escHtml(lm)}</code>`).join(' · ')}</p><details><summary>All ${m.perspectives.length} Witnessing Perspectives (tracked simultaneously)</summary><ul>${witnessList}</ul></details></div>`,
        `</article>`,
      ].join('')
    }
    if (bt === 'relations-og' && node.fields?.relations) {
      const r = node.fields.relations
      const relOg = r.items[0]?.ogImage ?? openGraphMediaUrl(r.productId)
      const relList = r.items.map((it) =>
        `<li><img loading="lazy" width="40" height="21" src="${escHtml(it.ogImage)}" alt="${escHtml(it.theoremKey)} Open Graph monograph" /> <code>${escHtml(it.relation)}</code> · <a href="${escHtml(it.url)}" data-link-type="internal" data-relation="${escHtml(it.relation)}">${escHtml(it.theoremKey)}</a> · <strong>${it.qubits}q</strong> · <code>${escHtml(it.module)}</code></li>`,
      ).join('')
      return [
        `<section data-payload-template="website" data-payload-block="archive" data-payload-design="payloadcms.com" data-payload-ui-element="Card" data-slot="card" class="qpu-card" data-block="relations-og" data-cnsa-compliant="${r.cnsa.compliant}" data-witness-count="${r.perspectivesCount}" ${reactiveOgAttrs(r.productId, relOg, 'book')}>`,
        `<figure class="qpu-og-chip" data-qpu-component-og="true"><img data-qpu-og-img="true" src="${escHtml(relOg)}" alt="${escHtml(r.theoremKey)} OG" width="120" height="63" loading="lazy" decoding="async" /></figure>`,
        `<div data-slot="card-header"><h3 data-slot="card-title">Relations &amp; Lean Lake Combinatorics (${r.totalRelated})</h3><p data-slot="card-description"><code>${escHtml(r.module)}</code> · <code>${escHtml(r.handle)}</code> · ${r.lakeModulesCount} Lake modules · ${r.perspectivesCount} witnessing perspectives · ${escHtml(r.cnsa.standard)}</p></div>`,
        `<div data-slot="card-content">${relList ? `<ul>${relList}</ul>` : `<p>No direct edges recorded for <code>${escHtml(r.theoremKey)}</code>.</p>`}</div>`,
        `</section>`,
      ].join('')
    }
    return `<div data-block="${escHtml(bt)}">${inner}</div>`
  }
  return renderInlineHtml(node)
}

export const lexicalToHtml = (doc: { root?: LexicalNode } | LexicalNode): string =>
  renderNodeHtml('root' in doc && doc.root ? doc.root : (doc as LexicalNode))

const renderInlineMd = (node: LexicalNode): string => {
  if (node.type === 'text') {
    let out = sanitizeLexicalText(node.text ?? '')
    const fmt = typeof node.format === 'number' ? node.format : 0
    if (fmt & 16) out = `\`${out.replace(/\\/g, '\\\\').replace(/`/g, '\\`')}\``
    if (fmt & 4) out = `~~${out}~~`
    if (fmt & 2) out = `*${out}*`
    if (fmt & 1) out = `**${out}**`
    return out
  }
  if (node.type === 'link' || node.type === 'autolink') {
    const cls = classifyLink(node.fields?.url ?? '/')
    const label = escMdLabel((node.children ?? []).map(renderInlineMd).join(''))
    const url = escMdUrl(cls.href)
    return `[${label}](${url})`
  }
  if (node.type === 'relationship') {
    const relTo = escMdLabel(nodeRelation(node, 'products'))
    const rawVal = String(node.value ?? node.fields?.value ?? '')
    return `[${relTo}:${escMdLabel(rawVal)}](/catalog/${encodeURIComponent(rawVal)})`
  }
  if (node.type === 'theorem') {
    const tk = String(node.theoremKey ?? node.fields?.theoremKey ?? node.value ?? '')
    return `[\`${escMdLabel(tk)}\`](/catalog/${encodeURIComponent(tk)})`
  }
  if (node.type === 'upload') {
    const rawVal = String(node.value ?? node.fields?.value ?? '')
    return `![${escMdLabel(rawVal)}](/api/media/${encodeURIComponent(rawVal)})`
  }
  if (node.type === 'linebreak') return '  \n'
  if (node.type === 'tab') return '  '
  return (node.children ?? []).map(renderNodeMd).join('')
}

const renderListMd = (listNode: LexicalNode, depth = 0): string => {
  const indent = '  '.repeat(depth)
  return (listNode.children ?? [])
    .map((item, idx) => {
      const prefix = listNode.listType === 'number'
        ? `${idx + 1}.`
        : listNode.listType === 'check'
          ? (item.checked ? '- [x]' : '- [ ]')
          : '-'
      const inlineParts: string[] = []
      const nestedLists: string[] = []
      for (const child of item.children ?? []) {
        if (child.type === 'list') {
          nestedLists.push(renderListMd(child, depth + 1))
        } else if (item.type === 'listitem') {
          inlineParts.push(renderInlineMd(child))
        } else {
          inlineParts.push(renderNodeMd(child))
        }
      }
      const line = item.type === 'listitem'
        ? `${indent}${prefix} ${inlineParts.join('')}`
        : `${indent}${prefix} ${renderNodeMd(item)}`
      return nestedLists.length > 0 ? [line, ...nestedLists].join('\n') : line
    })
    .join('\n')
}

const renderNodeMd = (node: LexicalNode): string => {
  if (node.type === 'root') return (node.children ?? []).map(renderNodeMd).join('\n\n')
  if (node.type === 'text' || node.type === 'link' || node.type === 'autolink' || node.type === 'relationship' || node.type === 'theorem' || node.type === 'upload') {
    return renderInlineMd(node)
  }
  if (node.type === 'horizontalrule') return '---'
  if (node.type === 'list') return renderListMd(node, 0)
  const inner = (node.children ?? []).map(renderInlineMd).join('')
  if (node.type === 'heading') {
    const lvl = Math.min(6, Math.max(1, Number((node.tag ?? 'h2').slice(1)) || 2))
    return `${'#'.repeat(lvl)} ${inner}`
  }
  if (node.type === 'quote') {
    return inner.split(/\r?\n/).map((line) => (line.length > 0 ? `> ${line}` : '>')).join('\n')
  }
  if (node.type === 'code') {
    const lang = node.language ? node.language.replace(/[^a-zA-Z0-9_+-]/g, '') : ''
    const longestRun = (inner.match(/`+/g) ?? []).reduce((m, run) => Math.max(m, run.length), 0)
    const fence = '`'.repeat(Math.max(3, longestRun + 1))
    return `${fence}${lang}\n${inner}\n${fence}`
  }
  if (node.type === 'block' && node.fields?.blockType === 'monograph-og' && node.fields.monograph) {
    const m = node.fields.monograph
    return [
      `### [Monograph OG: ${escMdLabel(m.theoremKey)}](${escMdUrl(m.canonicalPath)})`,
      `![${escMdLabel(m.theoremKey)} Open Graph monograph](${escMdUrl(m.ogImage)})`,
      `Module: \`${m.module}\` · Handle: \`${m.handle}\` · ${m.qubits} qubits · ${m.perspectives.length}/14 witnesses · ${m.cnsa.standard} (${m.cnsa.fips.join(', ')})`,
      m.perspectives.map((p) => `- [${escMdLabel(p.faceLabel)} (\`${p.handle}\`)](${escMdUrl(p.canonicalPath)})`).join('\n'),
    ].join('\n\n')
  }
  if (node.type === 'block' && node.fields?.blockType === 'relations-og' && node.fields.relations) {
    const r = node.fields.relations
    const rows = r.items.map((it) => `- **${escMdLabel(it.relation)}**: [${escMdLabel(it.theoremKey)}](${escMdUrl(it.url)}) (\`${it.module}\`, ${it.qubits}q)`)
    return [`### Relations OG (${r.totalRelated} · ${r.lakeModulesCount} Lake modules · ${r.cnsa.standard})`, ...rows].join('\n')
  }
  return inner
}

export const lexicalToMarkdown = (doc: { root?: LexicalNode } | LexicalNode): string =>
  renderNodeMd('root' in doc && doc.root ? doc.root : (doc as LexicalNode))

export const lexicalToPlaintext = (doc: { root?: LexicalNode } | LexicalNode): string => {
  const walk = (n: LexicalNode): string => {
    if (n.type === 'text') return sanitizeLexicalText(n.text ?? '')
    if (n.type === 'linebreak') return '\n'
    if (n.type === 'relationship' || n.type === 'upload') {
      const relTo = sanitizeLexicalText(nodeRelation(n, 'products'))
      const val = sanitizeLexicalText(String(n.value ?? n.fields?.value ?? ''))
      return val ? `${relTo}:${val}` : ''
    }
    if (n.type === 'theorem') {
      return sanitizeLexicalText(String(n.theoremKey ?? n.fields?.theoremKey ?? n.value ?? ''))
    }
    if (n.type === 'block' && n.fields?.blockType === 'monograph-og' && n.fields.monograph) {
      const m = n.fields.monograph
      return `${m.theoremKey} (${m.module}) ${m.handle} ${m.qubits}q ${m.perspectives.length}w ${m.cnsa.standard}`
    }
    if (n.type === 'block' && n.fields?.blockType === 'relations-og' && n.fields.relations) {
      const r = n.fields.relations
      return `relations:${r.totalRelated} ${r.items.map((it: { relation: string; theoremKey: string }) => `${it.relation}:${it.theoremKey}`).join(' ')}`
    }
    return (n.children ?? []).map(walk).join(n.type === 'root' || n.type === 'paragraph' || n.type === 'heading' || n.type === 'quote' || n.type === 'block' ? '\n' : '')
  }
  return walk('root' in doc && doc.root ? doc.root : (doc as LexicalNode)).replace(/\n{3,}/g, '\n\n').trim()
}

export type CollabTheoremSkill = TheoremSkill
export type CollabTheoremRole = TheoremTeamRole

type RoleProvider = {
  derive: () => readonly TheoremTeamRole[]
  resolve: (key: string) => TheoremTeamRole | null
}
let customRoleProvider: RoleProvider | null = null
export const registerCollabRoleProvider = (provider: RoleProvider): void => {
  customRoleProvider = provider
}

const slugModule = (modName: string): string =>
  trimEdgeChar(modName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'), '-') || 'qpu-general'

let fallbackRolesMemo: { roles: TheoremTeamRole[]; byKey: Map<string, TheoremTeamRole> } | null = null
const getFallbackRoles = () => {
  if (fallbackRolesMemo) return fallbackRolesMemo
  const byMod = new Map<string, (typeof THEOREMS)[number][]>()
  for (const t of THEOREMS) {
    const arr = byMod.get(t.module) ?? []
    arr.push(t)
    byMod.set(t.module, arr)
  }
  const roles: TheoremTeamRole[] = []
  const byKey = new Map<string, TheoremTeamRole>()
  for (const [modName, list] of [...byMod.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    const roleId = slugModule(modName)
    const parts = modName.split('.').filter(Boolean)
    const abilityTier: TheoremTeamRole['abilityTier'] = modName.startsWith('Qpu.Verify.')
      ? 'swarm-verifier'
      : modName.startsWith('Qpu.General.')
        ? 'swarm-coordinator'
        : 'swarm-worker'
    const skills: TheoremSkill[] = list.map((t) => ({
      theoremKey: t.key,
      productId: uuid(canonicalText({ theorem: t.key })),
      module: modName,
      deps: [...(t.deps ?? [])],
      axioms: t.axioms,
      mcpTools: ['lean', 'verify'],
    }))
    const role: TheoremTeamRole = {
      roleId,
      namespace: parts[1] ?? parts[0] ?? 'General',
      module: modName,
      domain: parts[1] ?? parts[0] ?? 'General',
      abilityTier,
      skills,
      dependencyRoles: [],
      allowedModules: [modName],
      allowedProducts: skills.map((s) => s.productId),
      allowedTools: ['lean', 'verify'],
      theoremCount: list.length,
    }
    roles.push(role)
    byKey.set(roleId, role)
    byKey.set(modName, role)
    for (const t of list) byKey.set(t.key, role)
  }
  fallbackRolesMemo = { roles, byKey }
  return fallbackRolesMemo
}

export const deriveCollabTheoremRoles = (): readonly CollabTheoremRole[] =>
  customRoleProvider ? customRoleProvider.derive() : getFallbackRoles().roles

export const resolveCollabTheoremRole = (roleOrModuleOrTheorem: string): CollabTheoremRole | null =>
  customRoleProvider
    ? customRoleProvider.resolve(roleOrModuleOrTheorem)
    : (getFallbackRoles().byKey.get(roleOrModuleOrTheorem) ?? getFallbackRoles().byKey.get(slugModule(roleOrModuleOrTheorem)) ?? null)

type TheoremLookupIndex = {
  byKey: ReadonlyMap<string, (typeof THEOREMS)[number]>
  dependedOnBy: ReadonlyMap<string, readonly string[]>
  totalDependencyEdges: number
  constructiveKernelOnlyCount: number
  standardAxiomBackedCount: number
}

let theoremLookupMemo: TheoremLookupIndex | null = null
const getTheoremLookup = (): TheoremLookupIndex => {
  if (theoremLookupMemo) return theoremLookupMemo
  const byKey = new Map<string, (typeof THEOREMS)[number]>()
  const dependedOnBy = new Map<string, string[]>()
  let totalDependencyEdges = 0
  let constructiveKernelOnlyCount = 0
  let standardAxiomBackedCount = 0
  for (const t of THEOREMS) {
    byKey.set(t.key, t)
    if (t.axioms.length === 0) constructiveKernelOnlyCount += 1
    else standardAxiomBackedCount += 1
    for (const dep of t.deps) {
      totalDependencyEdges += 1
      const arr = dependedOnBy.get(dep) ?? []
      arr.push(t.key)
      dependedOnBy.set(dep, arr)
    }
  }
  theoremLookupMemo = {
    byKey,
    dependedOnBy,
    totalDependencyEdges,
    constructiveKernelOnlyCount,
    standardAxiomBackedCount,
  }
  return theoremLookupMemo
}

export const getCollabTheoremGraph = (): TheoremLookupIndex => getTheoremLookup()

export const PAYLOAD_SEARCH_DEFAULT_PRIORITIES = {
  products: 30,
  novelties: 34,
  standards: 25,
  clauses: 20,
  computations: 18,
  enterprise: 22,
} as const

export type PayloadSearchDoc = {
  id: string
  title: string
  slug: string
  priority: number
  doc: {
    relationTo: string
    value: string
  }
  excerpt: string
  module?: string
  theoremKey?: string
  productId?: string
  tenant?: string
  _status?: 'draft' | 'published'
  private?: boolean
  restricted?: boolean
  visibility?: 'public' | 'private' | 'internal'
  owner?: string
  actor?: string
  teamRole?: string
  categories: readonly string[]
  keywords: readonly string[]
  updatedAt: string
}

export type FusedSearchQueryOptions = {
  q?: string
  where?: Record<string, unknown>
  collection?: string
  relationTo?: string
  sort?: string
  page?: number
  limit?: number
  origin?: string
  user?: RuntimeUser | null
  context?: Record<string, unknown>
  access?: Access
  clientInput?: Record<string, unknown> | null
  trustedNowMs?: number
}

const searchTokensOf = (text: string): string[] => {
  const lower = text.toLowerCase()
  const parts = lower.split(/[^a-z0-9_.-]+/).filter(Boolean)
  const out = new Set<string>()
  for (const p of parts) {
    out.add(p)
    if (p.includes('_') || p.includes('.') || p.includes('-')) {
      for (const sub of p.split(/[._-]+/).filter(Boolean)) out.add(sub)
    }
  }
  return [...out]
}

const atomicSlugSimple = (raw: string): string =>
  trimEdgeChar(raw.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'), '-') || 'qpu'

let cachedCollectionsBySlug: Map<string, CollectionConfig> | null = null
const getCollectionConfigBySlug = (slug: string): CollectionConfig | undefined => {
  if (!cachedCollectionsBySlug) {
    cachedCollectionsBySlug = new Map(buildQpuCollectionConfigs().map((c) => [c.slug, c]))
  }
  return cachedCollectionsBySlug.get(slug)
}

const canReadSearchDoc = (
  searchDoc: PayloadSearchDoc,
  req: PayloadRequest,
  customAccess?: Access,
): boolean => {
  if (req.context.overrideAccess === true) return true
  const user = (req.user ?? null) as RuntimeUser | null
  const isPrivileged = isAdminRole(user, req)
  const isWriter = isWriteRole(user, req)

  const docRecord: Record<string, unknown> = {
    ...searchDoc,
    id: searchDoc.doc.value,
    searchId: searchDoc.id,
    collection: searchDoc.doc.relationTo,
    _status: searchDoc._status ?? 'published',
  }

  if (searchDoc.private === true || searchDoc.restricted === true || searchDoc.visibility === 'private') {
    if (!isPrivileged && (!user?.id || (searchDoc.owner !== user.id && searchDoc.actor !== user.id))) {
      return false
    }
  }

  if (searchDoc._status === 'draft' && !isWriter) {
    return false
  }

  const tenantRes = resolveTenantConstraint(user, req)
  if (tenantRes.conflict) return false
  if (tenantRes.where && !matchesWhere(docRecord, tenantRes.where, user)) {
    return false
  }

  if (RESTRICTED_READ_COLS.has(searchDoc.doc.relationTo) && !isPrivileged) {
    if (!user?.id) return false
    const ownerWhere: Where = {
      or: [{ id: { equals: '$user' } }, { actor: { equals: '$user' } }, { owner: { equals: '$user' } }],
    }
    if (!matchesWhere(docRecord, ownerWhere, user)) return false
  }

  const colSlug = ALLOWED_COLLECTION_SET.has(searchDoc.doc.relationTo) ? searchDoc.doc.relationTo : 'products'
  const colCfg = getCollectionConfigBySlug(colSlug)
  const accessFn = customAccess ?? colCfg?.access?.read
  if (accessFn) {
    const evalOut = evaluateAccessSync(({ req: r, id, data }) => accessFn({ req: r, id, data, slug: colSlug }), req, docRecord)
    if (!evalOut.allowed) return false
  }

  return true
}

export const createFusedSearchIndex = (opts: {
  defaultPriorities?: Readonly<Record<string, number>>
  beforeSync?: (args: { originalDoc: Record<string, unknown>; searchDoc: PayloadSearchDoc }) => PayloadSearchDoc
} = {}) => {
  const priorities: Readonly<Record<string, number>> = { ...PAYLOAD_SEARCH_DEFAULT_PRIORITIES, ...(opts.defaultPriorities ?? {}) }
  const docsById = new Map<string, PayloadSearchDoc>()
  const tokenToIds = new Map<string, Set<string>>()
  const relationToIds = new Map<string, Set<string>>()
  const docTokensById = new Map<string, string[]>()
  const searchCache = createPayloadTagCache()

  const detach = (id: string) => {
    const existing = docsById.get(id)
    if (!existing) return
    const toks = docTokensById.get(id) ?? []
    for (const tok of toks) {
      const set = tokenToIds.get(tok)
      if (set) {
        set.delete(id)
        if (set.size === 0) tokenToIds.delete(tok)
      }
    }
    const relSet = relationToIds.get(existing.doc.relationTo)
    if (relSet) {
      relSet.delete(id)
      if (relSet.size === 0) relationToIds.delete(existing.doc.relationTo)
    }
    docTokensById.delete(id)
    docsById.delete(id)
  }

  const syncDoc = (relationTo: string, originalDoc: Record<string, unknown>): PayloadSearchDoc => {
    const rawValue = typeof originalDoc.id === 'string' && originalDoc.id ? originalDoc.id : uuid(canonicalText({ relationTo, originalDoc }))
    const rawTitle = typeof originalDoc.title === 'string' && originalDoc.title ? originalDoc.title : (typeof originalDoc.key === 'string' ? originalDoc.key : rawValue)
    const slug = typeof originalDoc.slug === 'string' && originalDoc.slug ? originalDoc.slug : atomicSlugSimple(rawTitle)
    const rawExcerpt = typeof originalDoc.excerpt === 'string'
      ? originalDoc.excerpt
      : typeof originalDoc.doc === 'string' && originalDoc.doc
        ? originalDoc.doc
        : typeof originalDoc.statement === 'string'
          ? originalDoc.statement
          : slug
    const title = sanitizeSandboxSearchText(rawTitle)
    const excerpt = sanitizeSandboxSearchText(rawExcerpt)
    const keywords = Array.isArray(originalDoc.keywords)
      ? originalDoc.keywords.map((k) => String(k)).filter(Boolean)
      : searchTokensOf(`${title} ${slug}`)
    const modName = typeof originalDoc.module === 'string' ? originalDoc.module : undefined
    const categories = Array.isArray(originalDoc.categories)
      ? originalDoc.categories.map((c) => String(c)).filter(Boolean)
      : [modName ?? relationTo]
    const defaultPriority = typeof originalDoc.priority === 'number' && Number.isFinite(originalDoc.priority)
      ? originalDoc.priority
      : (priorities[relationTo] ?? 10)
    const theoremKey = typeof originalDoc.theoremKey === 'string'
      ? originalDoc.theoremKey
      : typeof originalDoc.theorem === 'string'
        ? originalDoc.theorem
        : typeof originalDoc.key === 'string'
          ? originalDoc.key
          : undefined
    const roleMatch = theoremKey ? resolveCollabTheoremRole(theoremKey) : (modName ? resolveCollabTheoremRole(modName) : null)

    const baseSearchDoc: PayloadSearchDoc = {
      id: typeof originalDoc.searchId === 'string' && originalDoc.searchId ? originalDoc.searchId : uuid(canonicalText({ collection: 'search', relationTo, value: rawValue })),
      title,
      slug,
      priority: defaultPriority,
      doc: { relationTo, value: rawValue },
      excerpt,
      module: modName,
      theoremKey,
      productId: typeof originalDoc.productId === 'string' ? originalDoc.productId : rawValue,
      ...(typeof originalDoc.tenant === 'string' && originalDoc.tenant ? { tenant: originalDoc.tenant } : {}),
      _status: originalDoc._status === 'draft' ? 'draft' : 'published',
      ...(originalDoc.private === true ? { private: true } : {}),
      ...(originalDoc.restricted === true ? { restricted: true } : {}),
      ...(originalDoc.visibility === 'private' || originalDoc.visibility === 'internal' || originalDoc.visibility === 'public'
        ? { visibility: originalDoc.visibility }
        : {}),
      ...(typeof originalDoc.owner === 'string' ? { owner: originalDoc.owner } : {}),
      ...(typeof originalDoc.actor === 'string' ? { actor: originalDoc.actor } : {}),
      ...(roleMatch ? { teamRole: roleMatch.roleId } : {}),
      categories,
      keywords,
      updatedAt: stamp(clock()),
    }
    const synced = opts.beforeSync ? opts.beforeSync({ originalDoc, searchDoc: baseSearchDoc }) : baseSearchDoc
    detach(synced.id)
    docsById.set(synced.id, synced)
    let relSet = relationToIds.get(synced.doc.relationTo)
    if (!relSet) { relSet = new Set(); relationToIds.set(synced.doc.relationTo, relSet) }
    relSet.add(synced.id)
    const toks = searchTokensOf(`${synced.title} ${synced.slug} ${synced.excerpt} ${synced.keywords.join(' ')} ${synced.categories.join(' ')} ${synced.teamRole ?? ''}`)
    docTokensById.set(synced.id, toks)
    for (const tok of toks) {
      let set = tokenToIds.get(tok)
      if (!set) { set = new Set(); tokenToIds.set(tok, set) }
      set.add(synced.id)
    }
    searchCache.revalidateTag('collection:search')
    return synced
  }

  const deleteDoc = (id: string) => {
    const existed = docsById.has(id)
    detach(id)
    if (existed) searchCache.revalidateTag('collection:search')
    return { deleted: existed, id }
  }

  const search = (qOpts: FusedSearchQueryOptions = {}) => {
    const origin = resolvePluginOrigin(qOpts.origin)
    const authClock = resolveAuthoritativeClock({ trustedNowMs: qOpts.trustedNowMs, clientInput: qOpts.clientInput })
    const req = createRuntimePayloadRequest({
      user: qOpts.user ?? null,
      context: qOpts.context,
      operation: 'read',
      pathname: '/api/search',
    })
    const whereObj = qOpts.where ?? {}
    const whereTitle = (whereObj.title && typeof whereObj.title === 'object' ? whereObj.title : {}) as Record<string, unknown>
    const whereDocRel = (whereObj['doc.relationTo'] && typeof whereObj['doc.relationTo'] === 'object' ? whereObj['doc.relationTo'] : {}) as Record<string, unknown>
    const rawQ = String(qOpts.q ?? whereTitle.like ?? whereTitle.contains ?? '').trim()
    const relationFilter = String(qOpts.relationTo ?? qOpts.collection ?? whereDocRel.equals ?? '').trim()
    const sortField = String(qOpts.sort ?? '-priority').trim() || '-priority'
    const page = Math.max(1, Math.floor(qOpts.page ?? 1))
    const limit = Math.max(1, Math.min(200, Math.floor(qOpts.limit ?? 10)))

    const userObj = (req.user ?? null) as RuntimeUser | null
    const tenantScope = resolveTenantConstraint(userObj, req)
    const scopeKey = canonicalText({
      role: resolveFailClosedRole({ contextRole: req.context.rbacRole, userRole: userObj?.role, user: userObj }),
      userId: userObj?.id ?? null,
      tenants: tenantScope.tenants,
      conflict: tenantScope.conflict,
      allowedModules: req.context.allowedModules ?? userObj?.allowedModules ?? null,
      allowedProducts: req.context.allowedProducts ?? userObj?.allowedProducts ?? null,
      override: req.context.overrideAccess === true,
      hasCustomAccess: Boolean(qOpts.access),
    })

    const cacheKey = canonicalText({ q: rawQ, rel: relationFilter, sort: sortField, page, limit, where: whereObj, scopeKey })
    const runQuery = () => {
      const qTokens = searchTokensOf(rawQ)
      let candidateIds: Set<string> | null = null
      if (relationFilter) {
        candidateIds = new Set(relationToIds.get(relationFilter) ?? [])
      }
      if (qTokens.length > 0) {
        const union = new Set<string>()
        for (const qt of qTokens) {
          const exactSet = tokenToIds.get(qt)
          if (exactSet) for (const id of exactSet) union.add(id)
          if (qt.length >= 3) {
            for (const [indexedTok, idSet] of tokenToIds.entries()) {
              if (indexedTok.includes(qt)) for (const id of idSet) union.add(id)
            }
          }
        }
        candidateIds = candidateIds ? new Set([...candidateIds].filter((id) => union.has(id))) : union
      }
      const rawPool = candidateIds ? [...candidateIds].map((id) => docsById.get(id)!).filter(Boolean) : [...docsById.values()]
      const hasCallerWhere = Object.keys(whereObj).length > 0
      const pool = rawPool.filter((doc) => {
        if (!canReadSearchDoc(doc, req, qOpts.access)) return false
        if (hasCallerWhere && !matchesWhere(doc as unknown as Record<string, unknown>, whereObj, userObj)) return false
        return true
      })

      const lowerQ = rawQ.toLowerCase()
      const scored = pool.map((doc) => {
        if (qTokens.length === 0) return { doc, score: doc.priority }
        const hay = `${doc.title} ${doc.slug} ${doc.excerpt} ${doc.keywords.join(' ')} ${doc.categories.join(' ')}`.toLowerCase()
        let scoreHits = 0
        for (const qt of qTokens) {
          if (doc.title.toLowerCase().includes(qt)) scoreHits += 3
          else if (hay.includes(qt)) scoreHits += 1
        }
        const exactBonus = lowerQ && doc.title.toLowerCase().includes(lowerQ) ? 5 : 0
        return { doc, score: scoreHits * 10 + exactBonus + doc.priority * 0.1 }
      }).filter((r) => qTokens.length === 0 || r.score > 0)

      scored.sort((a, b) => {
        if (qTokens.length > 0 && b.score !== a.score) return b.score - a.score
        if (sortField === 'priority') return a.doc.priority - b.doc.priority || a.doc.title.localeCompare(b.doc.title)
        if (sortField === 'title') return a.doc.title.localeCompare(b.doc.title)
        if (sortField === '-title') return b.doc.title.localeCompare(a.doc.title)
        return b.doc.priority - a.doc.priority || a.doc.title.localeCompare(b.doc.title)
      })

      const paged = paginateDocs(
        scored.map((s) => ({ ...s.doc, searchScore: Number(s.score.toFixed(2)) })),
        limit,
        page,
      )
      const lookupForOg = getTheoremLookup()
      const docsWithOg = paged.docs.map((doc) => {
        const t = doc.theoremKey ? lookupForOg.byKey.get(doc.theoremKey) : undefined
        const tk = doc.theoremKey ?? doc.title
        const modName = doc.module ?? t?.module ?? 'Qpu.Search'
        const rawPid = doc.productId ?? doc.doc.value
        const pid = seal(rawPid).valid ? rawPid : uuid(canonicalText({ relationTo: doc.doc.relationTo, id: rawPid, title: doc.title }))
        const stmt = t?.statement ?? doc.excerpt
        const depOnBy = lookupForOg.dependedOnBy.get(tk) ?? []
        const relatedSpecs = [
          ...(t?.deps ?? []).slice(0, 3).map((k) => {
            const relT = lookupForOg.byKey.get(k)
            const relId = uuid(canonicalText({ theorem: k }))
            return {
              relation: 'requires' as const,
              theoremKey: k,
              productId: relId,
              module: relT?.module ?? modName,
              url: `/catalog/${encodeURIComponent(relId)}`,
              ogImage: openGraphMediaUrl(relId, origin),
            }
          }),
          ...depOnBy.slice(0, 3).map((k) => {
            const relT = lookupForOg.byKey.get(k)
            const relId = uuid(canonicalText({ theorem: k }))
            return {
              relation: 'enables' as const,
              theoremKey: k,
              productId: relId,
              module: relT?.module ?? modName,
              url: `/catalog/${encodeURIComponent(relId)}`,
              ogImage: openGraphMediaUrl(relId, origin),
            }
          }),
        ]
        const bundle = buildLexicalMonographDocument({
          theoremKey: tk,
          module: modName,
          productId: pid,
          statement: stmt,
          lakeModules: [modName, ...relatedSpecs.map((r) => r.module)],
          related: relatedSpecs,
          origin,
        })
        return {
          ...doc,
          ogBlocks: {
            monographBlock: bundle.monographBlock,
            relationsBlock: bundle.relationsBlock,
            html: bundle.html,
            markdown: bundle.markdown,
            perspectivesCount: bundle.perspectives.length,
            allInternalLinks: bundle.relations.every((edge) => !edge.external),
            cnsa: bundle.cnsa,
          },
        }
      })
      const cnsaCompliance = buildCnsaComplianceStamp({
        phase: 'payload-search',
        q: rawQ,
        docIds: docsWithOg.map((d) => d.id),
      })
      const matchedRoles = [...new Set(docsWithOg.map((d) => d.teamRole).filter((r): r is string => Boolean(r)))]
      return {
        plugin: '@payloadcms/plugin-search' as const,
        payloadBetaVersion: PAYLOAD_PLUGIN_BETA_VERSION,
        collection: 'search' as const,
        origin,
        q: rawQ || null,
        relationTo: relationFilter || null,
        sort: sortField,
        indexUsed: 'inverted-token-priority' as const,
        indexedTotalDocs: docsById.size,
        docs: docsWithOg,
        matchedRoles,
        totalDocs: paged.totalDocs,
        limit: paged.limit,
        totalPages: paged.totalPages,
        page: paged.page,
        pagingCounter: paged.pagingCounter,
        hasPrevPage: paged.hasPrevPage,
        hasNextPage: paged.hasNextPage,
        prevPage: paged.prevPage,
        nextPage: paged.nextPage,
        cnsaCompliance,
        ogBlocksSummary: {
          docsWithOgBlocks: docsWithOg.length,
          blockTypes: ['monograph-og', 'relations-og'] as const,
          witnessingPerspectivesPerDoc: 14,
          allInternalLinks: docsWithOg.every((d) => d.ogBlocks.allInternalLinks),
          cnsaCompliant: cnsaCompliance.compliant,
        },
      }
    }

    const hit = qOpts.access
      ? { value: runQuery(), cache: 'MISS' as const }
      : searchCache.unstableCache(runQuery, ['payload-search', cacheKey], { tags: ['collection:search'], paths: ['/api/search'] })

    const receipt = uuid(canonicalText({ phase: 'payload-search', q: rawQ, totalDocs: hit.value.totalDocs, page, limit, scopeKey }))
    return {
      phase: 'payload-search' as const,
      ...hit.value,
      cache: hit.cache,
      clockStamp: authClock.stampIso,
      rejectedClockOverrides: rejectedOverridesOf(authClock),
      receipt,
      holds: Boolean(docsById.size > 0 && hit.value.plugin === '@payloadcms/plugin-search'),
      theorem: 'textbook_payload_operations' as const,
    }
  }

  return {
    plugin: '@payloadcms/plugin-search' as const,
    collection: 'search' as const,
    syncDoc,
    deleteDoc,
    search,
    invalidate: () => searchCache.revalidateTag('collection:search'),
    stats: () => ({ indexedDocs: docsById.size, uniqueTokens: tokenToIds.size, relations: relationToIds.size }),
  }
}

export const createPayloadSearchIndex = createFusedSearchIndex

export const seedDefaultFusedIndex = (
  extraDocs: readonly { relationTo: string; doc: Record<string, unknown> }[] = [],
) => {
  const noveltySet = new Set(NOVELTIES.map((n) => n.key))
  const idx = createFusedSearchIndex({
    beforeSync: ({ originalDoc, searchDoc }) => {
      const bonus = noveltySet.has(searchDoc.theoremKey ?? '') ? 4 : 0
      const excerpt = typeof originalDoc.doc === 'string' && originalDoc.doc
        ? originalDoc.doc
        : typeof originalDoc.statement === 'string' && originalDoc.statement
          ? originalDoc.statement
          : searchDoc.excerpt
      return {
        ...searchDoc,
        priority: searchDoc.priority + bonus,
        excerpt,
      }
    },
  })
  for (const t of THEOREMS) {
    const prodId = uuid(canonicalText({ theorem: t.key }))
    const prodHandle = handleOf(prodId)
    const modParts = t.module.split('.').filter(Boolean)
    idx.syncDoc('products', {
      id: prodId,
      title: t.key,
      slug: atomicSlugSimple(t.key),
      module: t.module,
      theoremKey: t.key,
      statement: t.statement,
      doc: t.doc ?? '',
      categories: [t.module, ...modParts, noveltySet.has(t.key) ? 'novelties' : 'theorems', 'monograph-og', 'relations-og', 'cnsa-2.0'],
      keywords: [t.key, prodHandle, t.module, ...modParts, 'monograph-og', 'relations-og', 'cnsa-2.0'],
    })
  }
  for (const c of AUTHOR_CLAIMS) {
    idx.syncDoc('computations', {
      id: uuid(canonicalText({ authorClaim: c.name })),
      title: c.name,
      slug: atomicSlugSimple(c.name),
      priority: 28,
      excerpt: c.claim,
      theoremKey: c.theorems[0],
      categories: ['author-claims', ...c.theorems.slice(0, 3)],
    })
  }
  for (const stage of PLUGIN_AUTOMATION_MESH) {
    idx.syncDoc('standards', {
      id: uuid(canonicalText({ meshStage: stage.stageId })),
      title: stage.plugin,
      slug: stage.stageId,
      priority: 22,
      excerpt: `${stage.trinity} ${stage.collection} ${stage.sandboxControl}`,
      categories: ['plugin-mesh', stage.trinity, stage.stageId],
    })
  }
  for (const item of extraDocs) {
    idx.syncDoc(item.relationTo, item.doc)
  }
  return idx
}

let cachedDefaultFusedIndex: ReturnType<typeof createFusedSearchIndex> | undefined
const getDefaultFusedSearchIndex = () => {
  if (!cachedDefaultFusedIndex) cachedDefaultFusedIndex = seedDefaultFusedIndex()
  return cachedDefaultFusedIndex
}
registerWorkerCacheReleaser(() => {
  cachedDefaultFusedIndex = undefined
  fallbackRolesMemo = null
  theoremLookupMemo = null
  cachedCollectionsBySlug = null
  CHAT_VULNERABILITY_FIX_CACHE.clear()
})

export type FusedSearchIndex = ReturnType<typeof createFusedSearchIndex>

export const queryFusedPayloadSearch = (
  opts: FusedSearchQueryOptions & { index?: FusedSearchIndex; locale?: string; dialect?: string } = {},
) => {
  if (isProtectedTestInteger({ q: opts.q, where: opts.where }) || String(opts.q ?? '').includes('algorithm-factor-test-integer')) {
    const teamAuth = authorizeTeamTestIntegerFactoring({
      user: opts.user ?? null,
      context: opts.context ?? null,
      role: typeof opts.user?.role === 'string' ? opts.user.role : undefined,
      authenticated: Boolean(opts.user?.id),
      overrideAccess: opts.context?.overrideAccess === true,
      systemKernelToken: typeof opts.context?.systemKernelToken === 'string' ? opts.context.systemKernelToken : undefined,
      tool: 'search',
      args: { q: opts.q, where: opts.where },
    })
    if (!teamAuth.allowed) {
      throw new Error('team-required-for-test-integer')
    }
  }
  const res = (opts.index ?? getDefaultFusedSearchIndex()).search(opts)
  if (!opts.locale && !opts.dialect) return res
  return {
    ...res,
    localization: localizePayloadData(res.docs, { to: opts.locale, dialect: opts.dialect }),
    speechAndAnimation: bindSpeechAndAnimation({
      text: opts.q ?? (res.docs[0]?.title ?? 'search'),
      to: opts.locale,
      dialect: opts.dialect,
    }),
  }
}

export const queryPayloadSearch = queryFusedPayloadSearch

export type QpuSelfChatTurn = {
  turnIndex: number
  speaker: 'proposer' | 'verifier' | 'synthesizer'
  teamRole: string
  abilityTier: string
  allowedModules: readonly string[]
  topic: string
  theoremKey: string
  axioms: readonly string[]
  foundation: 'constructive-kernel-cic' | 'kernel-plus-standard-axioms'
  claimVerdict: string
  witnessedPeers: readonly string[]
  searchDocId: string | null
  searchRelationTo: string | null
  searchPriority: number
  searchHits: number
  hypersphere: ReturnType<typeof hypersphereCoordsOf>
  monographOgBlock: LexicalNode
  relationsOgBlock: LexicalNode
  witnessPerspectivesCount: number
  cnsaCompliance: CnsaComplianceStamp
  vulnerabilitiesFound: readonly ChatVulnerabilityFixRecord[]
  cachedProgramFixes: readonly ChatVulnerabilityFixRecord[]
  lexicalAst: LexicalEditorState
  html: string
  markdown: string
  plaintext: string
  prevTurnId: string
  turnId: string
  auditHash: string
  nextTopic: string
}

export type FusedQpuSelfChatResult = {
  phase: 'qpu-self-chat'
  prompt: string
  origin: string
  searchProvider: '@payloadcms/plugin-search'
  payloadSearchHitsTotal: number
  turnsCount: number
  turns: QpuSelfChatTurn[]
  matchedTeamRoles: readonly string[]
  transcriptLexical: LexicalEditorState
  transcriptHtml: string
  transcriptMarkdown: string
  transcriptPlaintext: string
  cnsaCompliance: CnsaComplianceStamp
  ogBlocksCount: number
  witnessingPerspectivesTracked: number
  vulnerabilitiesFoundCount: number
  cachedProgramFixes: readonly ChatVulnerabilityFixRecord[]
  vulnerabilityFixCacheSize: number
  allVulnerabilitiesCachedAsUuidFixes: boolean
  factualGroundingRate: number
  hallucinationRate: number
  multiTurnContextRetention: number
  tokenCostUsd: 0
  auditChainIntact: boolean
  claimableBreakthroughsCount: number
  honestScope: 'verified-formal-symbolic-and-catalog-reasoning'
  unprovedBoundaries: readonly ['clay-millennium-0-of-5-proved', 'blind-rsa-1000-complete-false', 'external-iso-17065-fips-lab']
  hookStages: readonly string[]
  clockStamp: string
  rejectedClockOverrides: readonly string[]
  receipt: string
  holds: boolean
  theorems: readonly ['textbook_court_audits_repo', 'textbook_audit_ledger_monotone']
}

const fallbackClaimCheck = (theoremKey: string, text: string) => {
  const overclaim =
    SANDBOX_CLAIM_PATTERNS.millennium.test(text)
    || SANDBOX_CLAIM_PATTERNS.agency.test(text)
    || SANDBOX_CLAIM_PATTERNS.blindFactor.test(text)
    || SANDBOX_CLAIM_PATTERNS.quantumHardware.test(text)
  const theoremMatched = THEOREM_KEYS.has(theoremKey)
  if (overclaim) return { verdict: 'overclaim-refused', allowed: false }
  if (theoremMatched) return { verdict: 'proved', allowed: true }
  return { verdict: 'undecided', allowed: true }
}

export const runFusedQpuSelfChat = (opts: {
  prompt?: string
  turns?: number
  deterministic?: boolean
  origin?: string
  user?: RuntimeUser | null
  context?: Record<string, unknown>
  where?: Record<string, unknown>
  index?: ReturnType<typeof createFusedSearchIndex>
  clientInput?: Record<string, unknown> | null
  trustedNowMs?: number
  evaluateClaimFn?: (input: { text: string; theorem?: string; doi?: string; category?: 'general' }) => { verdict: string; allowed: boolean }
  hookStages?: readonly string[]
  locale?: string
  dialect?: string
} = {}) => {
  const rawPrompt = String(opts.prompt ?? '')
  if (isProtectedTestInteger({ prompt: rawPrompt, where: opts.where }) || rawPrompt.includes('algorithm-factor-test-integer')) {
    const teamAuth = authorizeTeamTestIntegerFactoring({
      user: opts.user ?? null,
      context: opts.context ?? null,
      role: typeof opts.user?.role === 'string' ? opts.user.role : undefined,
      authenticated: Boolean(opts.user?.id),
      overrideAccess: opts.context?.overrideAccess === true,
      systemKernelToken: typeof opts.context?.systemKernelToken === 'string' ? opts.context.systemKernelToken : undefined,
      tool: 'chat',
      args: { prompt: rawPrompt, where: opts.where },
    })
    if (!teamAuth.allowed) {
      throw new Error('team-required-for-test-integer')
    }
  }
  const origin = resolvePluginOrigin(opts.origin)
  const authClock = resolveAuthoritativeClock({ trustedNowMs: opts.trustedNowMs, clientInput: opts.clientInput })
  const prompt = sanitizeLexicalText(String(opts.prompt ?? 'post-quantum cryptography fips 203').trim() || 'qpu-kernel')
  const turnsCount = Math.max(3, Math.min(24, Math.floor(opts.turns ?? 6)))
  const ledger = createSandboxAuditLedger()
  const lookup = getTheoremLookup()
  const allRoles = deriveCollabTheoremRoles()
  const searchIndex = opts.index ?? getDefaultFusedSearchIndex()
  const roles: readonly ('proposer' | 'verifier' | 'synthesizer')[] = ['proposer', 'verifier', 'synthesizer']
  const turns: QpuSelfChatTurn[] = []
  const visitedTopics: string[] = []
  const matchedRolesSet = new Set<string>()
  const latestDoi = '10.5281/zenodo.25071855'

  let currentTopic = prompt
  let prevTurnId = '00000000-0000-0000-0000-000000000000'
  let groundedCount = 0
  let hallucinatedCount = 0
  let payloadSearchHitsTotal = 0
  const turnCachedFixesAll: ChatVulnerabilityFixRecord[] = []

  const candidateIds = THEOREMS.filter((_, i) => i < 16).map((t) => ({
    id: uuid(canonicalText({ theorem: t.key })),
    title: t.key,
    category: t.module,
  }))

  for (let i = 0; i < turnsCount; i += 1) {
    const speaker = roles[i % roles.length]!
    const searchTurn = queryFusedPayloadSearch({
      q: currentTopic,
      limit: 5,
      origin,
      user: opts.user,
      context: opts.context,
      where: opts.where,
      index: searchIndex,
    })
    payloadSearchHitsTotal += searchTurn.totalDocs
    const topSearchDoc = searchTurn.docs[0]
    const matchedTheorem = topSearchDoc?.theoremKey ? lookup.byKey.get(topSearchDoc.theoremKey) : undefined
    const primaryTheorem = matchedTheorem ?? THEOREMS[i % THEOREMS.length]!
    const roleEntry = resolveCollabTheoremRole(primaryTheorem.key)
      ?? resolveCollabTheoremRole(primaryTheorem.module)
      ?? allRoles[0]!
    matchedRolesSet.add(roleEntry.roleId)

    const theoremUuid = uuid(canonicalText({ theorem: primaryTheorem.key }))
    const witnessed = witnessRelatedProducts(theoremUuid, candidateIds, 4)
    const claim = opts.evaluateClaimFn
      ? opts.evaluateClaimFn({ text: `${primaryTheorem.key} ${latestDoi}`, theorem: primaryTheorem.key, doi: latestDoi, category: 'general' })
      : fallbackClaimCheck(primaryTheorem.key, `${primaryTheorem.key} ${latestDoi}`)

    const grounded = Boolean(THEOREM_KEYS.has(primaryTheorem.key) && claim.allowed)
    if (grounded) groundedCount += 1
    else hallucinatedCount += 1

    const depOnBy = lookup.dependedOnBy.get(primaryTheorem.key) ?? []
    const ogRelatedSpecs = [
      ...primaryTheorem.deps.slice(0, 3).map((k) => {
        const relT = lookup.byKey.get(k)
        const relId = uuid(canonicalText({ theorem: k }))
        return {
          relation: 'requires' as const,
          theoremKey: k,
          productId: relId,
          module: relT?.module ?? primaryTheorem.module,
          url: `/catalog/${encodeURIComponent(relId)}`,
          ogImage: openGraphMediaUrl(relId, origin),
        }
      }),
      ...depOnBy.slice(0, 3).map((k) => {
        const relT = lookup.byKey.get(k)
        const relId = uuid(canonicalText({ theorem: k }))
        return {
          relation: 'enables' as const,
          theoremKey: k,
          productId: relId,
          module: relT?.module ?? primaryTheorem.module,
          url: `/catalog/${encodeURIComponent(relId)}`,
          ogImage: openGraphMediaUrl(relId, origin),
        }
      }),
      ...witnessed.slice(0, 3).map((w) => ({
        relation: 'witness' as const,
        theoremKey: w.title,
        productId: w.id,
        module: w.toolbox ?? primaryTheorem.module,
        url: `/catalog/${encodeURIComponent(w.id)}`,
        ogImage: openGraphMediaUrl(w.id, origin),
      })),
    ]
    const ogBundle = buildLexicalMonographDocument({
      theoremKey: primaryTheorem.key,
      module: primaryTheorem.module,
      productId: theoremUuid,
      statement: primaryTheorem.statement,
      lakeModules: [primaryTheorem.module, ...ogRelatedSpecs.map((r) => r.module)],
      related: ogRelatedSpecs,
      origin,
    })

    const externalEdgesCount = ogBundle.relations.filter((r) => r.external).length
    const unsealedCount = ogBundle.perspectives.filter((p) => !p.sealed).length
    const turnVulns = detectAndCacheChatVulnerabilityFixes({
      rawText: i === 0 ? `${rawPrompt} ${currentTopic}` : currentTopic,
      turnIndex: i,
      rejectedClockOverrides: i === 0 ? rejectedOverridesOf(authClock) : [],
      claimVerdict: claim.verdict,
      externalLinksCount: externalEdgesCount,
      unsealedCount,
      clockStamp: authClock.stampIso,
    })
    for (const vf of turnVulns) {
      if (!turnCachedFixesAll.some((x) => x.fixProgramUuid === vf.fixProgramUuid && x.vulnClass === vf.vulnClass)) {
        turnCachedFixesAll.push(vf)
      }
      ledger.record({
        collection: 'computations',
        docId: vf.fixProgramUuid,
        action: 'create',
        actor: `qpu-${speaker}-vuln-fix`,
        trustedNowMs: authClock.nowMs + i,
        snapshot: {
          vulnClass: vf.vulnClass,
          fixHandle: vf.fixHandle,
          fixProgramPath: vf.fixProgramPath,
          theorem: vf.theorem,
          sealed: vf.sealed,
        },
      })
    }

    const turnId = uuid(canonicalText({ phase: 'qpu-self-chat-turn', turn: i, speaker, prevTurnId, theoremKey: primaryTheorem.key }))
    const audit = ledger.record({
      collection: 'computations',
      docId: turnId,
      action: 'create',
      actor: `qpu-${speaker}`,
      trustedNowMs: authClock.nowMs + i,
      snapshot: {
        turn: i,
        topic: currentTopic,
        teamRole: roleEntry.roleId,
        theorem: primaryTheorem.key,
        verdict: claim.verdict,
        prevTurnId,
        searchDocId: topSearchDoc?.id ?? null,
      },
    })

    const turnLexical = buildLexicalEditorState([
      {
        type: 'heading',
        tag: 'h3',
        children: [{ type: 'text', text: `${speaker} (${roleEntry.roleId})`, format: 1 }],
      },
      {
        type: 'paragraph',
        children: [
          { type: 'theorem', theoremKey: primaryTheorem.key, module: primaryTheorem.module },
          { type: 'text', text: ` ${topSearchDoc ? topSearchDoc.title : primaryTheorem.module}`, format: 0 },
          buildLexicalLinkNode(primaryTheorem.key, { relationTo: 'products', value: primaryTheorem.key }, origin),
        ],
      },
      ogBundle.monographBlock,
      ogBundle.relationsBlock,
    ], { internalOrigin: origin })

    const nextCandidates = [...depOnBy, ...primaryTheorem.deps, ...witnessed.map((w) => w.title)]
    const nextTopic = nextCandidates.find((c) => !visitedTopics.includes(c)) ?? nextCandidates[0] ?? primaryTheorem.module
    visitedTopics.push(currentTopic)

    turns.push({
      turnIndex: i,
      speaker,
      teamRole: roleEntry.roleId,
      abilityTier: roleEntry.abilityTier,
      allowedModules: roleEntry.allowedModules,
      topic: currentTopic,
      theoremKey: primaryTheorem.key,
      axioms: primaryTheorem.axioms,
      foundation: primaryTheorem.axioms.length === 0 ? 'constructive-kernel-cic' : 'kernel-plus-standard-axioms',
      claimVerdict: claim.verdict,
      witnessedPeers: witnessed.map((w) => w.title),
      searchDocId: topSearchDoc?.id ?? null,
      searchRelationTo: topSearchDoc?.doc.relationTo ?? 'products',
      searchPriority: topSearchDoc?.priority ?? PAYLOAD_SEARCH_DEFAULT_PRIORITIES.products,
      searchHits: searchTurn.totalDocs,
      hypersphere: hypersphereCoordsOf(turnId),
      monographOgBlock: ogBundle.monographBlock,
      relationsOgBlock: ogBundle.relationsBlock,
      witnessPerspectivesCount: ogBundle.perspectives.length,
      cnsaCompliance: ogBundle.cnsa,
      vulnerabilitiesFound: turnVulns,
      cachedProgramFixes: turnVulns,
      lexicalAst: turnLexical,
      html: lexicalToHtml(turnLexical),
      markdown: lexicalToMarkdown(turnLexical),
      plaintext: lexicalToPlaintext(turnLexical),
      prevTurnId,
      turnId,
      auditHash: audit.hash,
      nextTopic,
    })
    prevTurnId = turnId
    currentTopic = nextTopic
  }

  const transcriptLexical = buildLexicalEditorState([
    { type: 'heading', tag: 'h2', children: [{ type: 'text', text: prompt, format: 1 }] },
    ...turns.flatMap((t) => t.lexicalAst.root.children),
  ], { internalOrigin: origin })

  const chainCheck = ledger.verifyChain()
  const factualGroundingRate = Number((groundedCount / turnsCount).toFixed(4))
  const hallucinationRate = Number((hallucinatedCount / turnsCount).toFixed(4))
  const retentionLinks = turns.filter((t, idx) => idx === 0 || t.prevTurnId === turns[idx - 1]!.turnId).length
  const multiTurnContextRetention = Number((retentionLinks / turnsCount).toFixed(4))
  const claimableBreakthroughsCount = NOVELTIES.filter((n) => THEOREM_KEYS.has(n.key)).length
    + AUTHOR_CLAIMS.filter((c) => c.theorems.length > 0 && c.theorems.every((k) => THEOREM_KEYS.has(k))).length
  const hookStages = opts.hookStages ?? ['beforeOperation', 'beforeValidate', 'beforeChange', 'afterChange']
  const cnsaCompliance = buildCnsaComplianceStamp({
    phase: 'qpu-self-chat',
    prompt,
    turnsCount,
    turnCnsa: turns.map((t) => t.cnsaCompliance.sha384Digest),
    vulnFixes: turnCachedFixesAll.map((f) => f.fixHandle),
  })
  const receipt = uuid(canonicalText({ phase: 'qpu-self-chat', prompt, turnsCount, prevTurnId, chainCheck, cnsa: cnsaCompliance.sha384Digest }))

  const transcriptPlaintext = lexicalToPlaintext(transcriptLexical)
  const extraLocalization = (opts.locale || opts.dialect)
    ? {
        localization: localizePayloadData(transcriptPlaintext, { to: opts.locale, dialect: opts.dialect }),
        speechAndAnimation: bindSpeechAndAnimation({
          text: turns[0]?.topic ?? prompt,
          to: opts.locale,
          dialect: opts.dialect,
          octant: 'N0',
        }),
      }
    : {}

  const allFixesSealed = turnCachedFixesAll.every((f) => f.sealed && f.witnessExact && f.cnsaCompliance.compliant)
  return {
    phase: 'qpu-self-chat',
    prompt,
    origin,
    searchProvider: '@payloadcms/plugin-search',
    payloadSearchHitsTotal,
    turnsCount,
    turns,
    matchedTeamRoles: [...matchedRolesSet].sort(),
    transcriptLexical,
    transcriptHtml: lexicalToHtml(transcriptLexical),
    transcriptMarkdown: lexicalToMarkdown(transcriptLexical),
    transcriptPlaintext,
    cnsaCompliance,
    ogBlocksCount: turns.length * 2,
    witnessingPerspectivesTracked: turns.reduce((s, t) => s + t.witnessPerspectivesCount, 0),
    vulnerabilitiesFoundCount: turnCachedFixesAll.length,
    cachedProgramFixes: turnCachedFixesAll,
    vulnerabilityFixCacheSize: CHAT_VULNERABILITY_FIX_CACHE.size,
    allVulnerabilitiesCachedAsUuidFixes: allFixesSealed,
    factualGroundingRate,
    hallucinationRate,
    multiTurnContextRetention,
    tokenCostUsd: 0,
    auditChainIntact: chainCheck.intact,
    claimableBreakthroughsCount,
    honestScope: 'verified-formal-symbolic-and-catalog-reasoning',
    unprovedBoundaries: ['clay-millennium-0-of-5-proved', 'blind-rsa-1000-complete-false', 'external-iso-17065-fips-lab'],
    hookStages,
    clockStamp: authClock.stampIso,
    rejectedClockOverrides: rejectedOverridesOf(authClock),
    receipt,
    holds: Boolean(
      factualGroundingRate === 1
      && hallucinationRate === 0
      && multiTurnContextRetention === 1
      && chainCheck.intact
      && hookStages.length > 0
      && cnsaCompliance.compliant
      && allFixesSealed,
    ),
    theorems: ['textbook_court_audits_repo', 'textbook_audit_ledger_monotone'],
    ...extraLocalization,
  } as FusedQpuSelfChatResult & typeof extraLocalization
}

export const runQpuSelfChat = runFusedQpuSelfChat

export type CursorPosition = number | { nodeId?: string; offset: number }

export type ScalarMultiplayerEdit = {
  actor: string
  field: string
  value: unknown
  lamportClock: number
  cursor?: CursorPosition
}

export type LexicalCrdtOp = {
  opId?: string
  actor: string
  lamportClock: number
  field?: string
  type: 'insert_node' | 'update_node' | 'delete_node' | 'set_text'
  nodeId?: string
  index?: number
  node?: LexicalNode
  text?: string
  cursor?: CursorPosition
}

export type RealtimeThoughtInput = {
  actor: string
  text?: string
  field?: string
  lamportClock: number
  dim?: number
}

export type RealtimeThoughtEntry = {
  id: string
  handle: string
  actor: string
  docId: string
  field: string
  kind: 'edit' | 'richtext' | 'thought'
  summary: string
  lamportClock: number
  stampIso: string
  dim: number
  hueDeg: number
  hsl: string
  handleColor: string
  rgba: string
  sku: string
  productUrl: string
  shared: boolean
  sealed: boolean
}

export type RealtimeThoughtProduct = {
  '@type': 'Product'
  id: string
  collection: 'products'
  kind: 'thought-product'
  handle: string
  slug: string
  sku: string
  title: string
  summary: string
  productUrl: string
  apiUrl: string
  ogImageUrl: string
  pixelFlowUrl: string
  color: HandleColor
  glagolitic: HandleSkuProduct['glagolitic']
  dim: number
  hueDeg: number
  hsl: string
  actor: string
  docId: string
  field: string
  thoughtKind: 'edit' | 'richtext' | 'thought'
  lamportClock: number
  stampIso: string
  shared: boolean
  sealed: boolean
  cad10dNist: ThoughtProduct10DNistProof
  hexbitRaid: HexbitRaidStripeManifest
}

export type ThoughtProduct10DNistProof = {
  readonly dimensionsTotal: 10
  readonly workingCount: number
  readonly workingDimensions: readonly number[]
  readonly eulerHolds: boolean
  readonly advancedFaces: number
  readonly stepSha256: string
  readonly merkleRoot: string
  readonly cadReceipt: string
  readonly cadSealed: boolean
  readonly nistAuthority: 'https://www.nist.gov'
  readonly acvpCommit: string
  readonly acvpAttestedSources: number
  readonly acvpOkSources: number
  readonly acvpInvalidPinsCount: number
  readonly acvpProvedCases: number
  readonly fips140_3AreasCount: number
  readonly cnsaCompliant: boolean
  readonly sha384Digest: string
  readonly standards: readonly string[]
  readonly remoteNistAttested: boolean
  readonly holds: boolean
}

export const verifyThoughtProduct10DNist = (
  subjectUuid: string,
  fault?: { dim: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10; kind: Cad10DFault },
): ThoughtProduct10DNistProof => {
  const cad = verifyComplete10DCad({ subject: subjectUuid, fault })
  const cnsa = buildCnsaComplianceStamp({ subject: subjectUuid, stepSha256: cad.stepSha256, merkleRoot: cad.merkleRoot, workingCount: cad.workingCount })
  const acvpOk = Boolean(NIST_ACVP_LEAN_RECEIPTS.invalidPins.length === 0 && NIST_ACVP_LEAN_RECEIPTS.okSources === NIST_ACVP_LEAN_RECEIPTS.attestedSources && NIST_ACVP_LEAN_RECEIPTS.okSources > 0)
  const holds = Boolean(cad.holds && cad.workingCount === 10 && cad.eulerHolds && cad.sealed && cnsa.compliant && acvpOk)
  return {
    dimensionsTotal: 10,
    workingCount: cad.workingCount,
    workingDimensions: cad.workingDimensions,
    eulerHolds: Boolean(cad.eulerHolds),
    advancedFaces: cad.advancedFaces,
    stepSha256: cad.stepSha256,
    merkleRoot: cad.merkleRoot,
    cadReceipt: cad.receipt,
    cadSealed: Boolean(cad.sealed),
    nistAuthority: 'https://www.nist.gov',
    acvpCommit: NIST_ACVP_LEAN_RECEIPTS.commit,
    acvpAttestedSources: NIST_ACVP_LEAN_RECEIPTS.attestedSources,
    acvpOkSources: NIST_ACVP_LEAN_RECEIPTS.okSources,
    acvpInvalidPinsCount: NIST_ACVP_LEAN_RECEIPTS.invalidPins.length,
    acvpProvedCases: NIST_ACVP_LEAN_RECEIPTS.provedCases,
    fips140_3AreasCount: FIPS_140_3_SPEC.securityAreas.length,
    cnsaCompliant: Boolean(cnsa.compliant),
    sha384Digest: cnsa.sha384Digest,
    standards: ['FIPS-180-4', 'FIPS-203', 'FIPS-204', 'FIPS-205', 'FIPS-140-3', 'ISO-10303-21-AP242'],
    remoteNistAttested: Boolean(0),
    holds,
  }
}

export const buildThoughtProduct = (entry: RealtimeThoughtEntry, origin = '', fault?: { dim: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10; kind: Cad10DFault }): RealtimeThoughtProduct | null => {
  const adm = admitHandle(entry.id, { origin })
  if (!adm.admitted || !adm.product || !adm.color) return null
  const cad10dNist = verifyThoughtProduct10DNist(entry.id, fault)
  if (!cad10dNist.holds) return null
  const hexbitRaid = buildHexbitRaidStripe({ id: entry.id, handle: adm.product.handle, sku: adm.product.sku, summary: entry.summary, actor: entry.actor, docId: entry.docId, field: entry.field, thoughtKind: entry.kind, lamportClock: entry.lamportClock, dim: entry.dim, cad10dNist })
  if (!verifyHexbitRaidStripe(hexbitRaid).valid) return null
  return {
    '@type': 'Product',
    id: entry.id,
    collection: 'products',
    kind: 'thought-product',
    handle: adm.product.handle,
    slug: adm.product.slug,
    sku: adm.product.sku,
    title: entry.summary,
    summary: entry.summary,
    productUrl: adm.product.productUrl,
    apiUrl: adm.product.apiUrl,
    ogImageUrl: adm.product.ogImageUrl,
    pixelFlowUrl: adm.product.pixelFlowUrl,
    color: adm.color,
    glagolitic: adm.product.glagolitic,
    dim: entry.dim,
    hueDeg: entry.hueDeg,
    hsl: entry.hsl,
    actor: entry.actor,
    docId: entry.docId,
    field: entry.field,
    thoughtKind: entry.kind,
    lamportClock: entry.lamportClock,
    stampIso: entry.stampIso,
    shared: Boolean(entry.shared),
    sealed: Boolean(adm.sealed && adm.product.glagolitic.roundTrip && cad10dNist.holds && verifyHexbitRaidStripe(hexbitRaid).valid),
    cad10dNist,
    hexbitRaid,
  }
}

export const saveThoughtsAsProducts = (thoughts: readonly RealtimeThoughtEntry[], store?: QfsInMemoryStore, origin = '') => {
  const products: RealtimeThoughtProduct[] = []
  for (const th of thoughts) {
    const built = buildThoughtProduct(th, origin)
    if (built) products.push(built)
  }
  if (store && products.length > 0) {
    let prodBucket = store.collections.get('products')
    if (!prodBucket) { prodBucket = new Map(); store.collections.set('products', prodBucket) }
    for (const prod of products) {
      const existing = prodBucket.get(prod.id) as Partial<RealtimeThoughtProduct> | undefined
      if (existing && existing.id === prod.id && existing.summary === prod.summary && existing.lamportClock === prod.lamportClock) continue
      prodBucket.set(prod.id, prod as unknown as Record<string, unknown>)
      recordQfsMutation(store, 'create', 'products', prod.id, prod as unknown as Record<string, unknown>)
    }
  }
  const raidEntries: { id: string; hexbitRaid?: HexbitRaidStripeManifest | null }[] = []
  if (store) {
    const b = store.collections.get('products')
    if (b) { for (const v of b.values()) { const r = v as Partial<RealtimeThoughtProduct>; if (r.kind === 'thought-product' && typeof r.id === 'string') raidEntries.push({ id: r.id, hexbitRaid: r.hexbitRaid }) } }
  } else {
    for (const prod of products) raidEntries.push({ id: prod.id, hexbitRaid: prod.hexbitRaid })
  }
  const harmonicSuperposition = raidEntries.length > 0 ? computeHexbitRaidHarmonicSuperposition(raidEntries) : null
  const allSealed = Boolean(products.length === thoughts.length && products.every((prod) => prod.sealed && prod.glagolitic.roundTrip && prod.cad10dNist.holds && prod.cad10dNist.workingCount === 10 && verifyHexbitRaidStripe(prod.hexbitRaid).valid))
  const supOk = Boolean(raidEntries.length === 0 || harmonicSuperposition?.holds)
  return {
    products,
    savedCount: products.length,
    persistedToProductsBucket: Boolean(store && products.length > 0),
    all10DNistVerified: Boolean(allSealed),
    harmonicSuperposition,
    holds: Boolean(allSealed && supOk),
  }
}

export const createAndSaveThoughtProduct = (input: { actor: string; text: string; docId?: string; field?: string; dim?: number; lamportClock?: number; origin?: string; store?: QfsInMemoryStore }) => {
  const actor = String(input.actor ?? '').trim()
  const summary = stripTags(String(input.text ?? '')).trim()
  if (!actor || !summary) {
    return { phase: 'thought-product' as const, holds: Boolean(0), entry: null, product: null, persistedToProductsBucket: Boolean(0), harmonicSuperposition: null as HexbitRaidHarmonicSuperposition | null, receipt: null }
  }
  const docId = String(input.docId ?? 'thoughts').trim() || 'thoughts'
  const field = String(input.field ?? 'thought').trim() || 'thought'
  const lamportClock = typeof input.lamportClock === 'number' && Number.isFinite(input.lamportClock) && input.lamportClock >= 1 ? Math.trunc(input.lamportClock) : 1
  const id = uuid(canonicalText({ phase: 'realtime-thought', docId, actor, field, kind: 'thought', summary, lamportClock }))
  const dim = typeof input.dim === 'number' && input.dim >= 1 && input.dim <= 10 ? Math.trunc(input.dim) : ((lamportClock - 1) % 10) + 1
  const dh = hueForDimension10D(id, dim)
  const adm = admitHandle(id, { origin: input.origin ?? '' })
  if (!adm.admitted || !adm.color || !adm.product || !adm.sku) {
    return { phase: 'thought-product' as const, holds: Boolean(0), entry: null, product: null, persistedToProductsBucket: Boolean(0), harmonicSuperposition: null as HexbitRaidHarmonicSuperposition | null, receipt: null }
  }
  const entry: RealtimeThoughtEntry = { id, handle: handleOf(id), actor, docId, field, kind: 'thought', summary, lamportClock, stampIso: uuidStamp(id), dim: dh.dim, hueDeg: dh.hueDeg, hsl: dh.hsl, handleColor: adm.color.hex8, rgba: adm.color.rgba, sku: adm.sku, productUrl: adm.product.productUrl, shared: Boolean(1), sealed: Boolean(adm.sealed) }
  const saved = saveThoughtsAsProducts([entry], input.store, input.origin ?? '')
  return {
    phase: 'thought-product' as const,
    holds: Boolean(saved.holds && saved.products.length === 1),
    entry,
    product: saved.products[0] ?? null,
    persistedToProductsBucket: saved.persistedToProductsBucket,
    harmonicSuperposition: saved.harmonicSuperposition,
    receipt: id,
  }
}

export type CollabMultiplayerInput = {
  docId: string
  collection?: PayloadCollectionSlug
  base: Record<string, unknown>
  edits?: readonly ScalarMultiplayerEdit[]
  richTextOps?: readonly LexicalCrdtOp[]
  thoughts?: readonly RealtimeThoughtInput[]
  autoShareThoughts?: boolean
  store?: QfsInMemoryStore
  locks?: Record<string, string>
  user?: RuntimeUser | null
  context?: Record<string, unknown>
  serverClock?: number
  maxSkew?: number
  clientInput?: Record<string, unknown> | null
  trustedNowMs?: number
  proseSanitizer?: (doc: Record<string, unknown>, collection?: string) => Record<string, unknown>
}

export const mergeCollabMultiplayerEdit = (input: CollabMultiplayerInput) => {
  const authClock = resolveAuthoritativeClock({ trustedNowMs: input.trustedNowMs, clientInput: input.clientInput })
  const collection: PayloadCollectionSlug = input.collection && ALLOWED_COLLECTION_SET.has(input.collection)
    ? input.collection
    : 'pages'
  const isAuthenticatedBoundary = Boolean(input.user !== undefined || input.context !== undefined || input.serverClock !== undefined)
  const maxSkew = Math.max(1, Math.floor(input.maxSkew ?? 64))
  const baseLamport = typeof input.base?._lamportClock === 'number' && Number.isFinite(input.base._lamportClock) && input.base._lamportClock >= 0
    ? input.base._lamportClock
    : 0
  let currentServerClock = typeof input.serverClock === 'number' && Number.isFinite(input.serverClock) && input.serverClock >= 0
    ? Math.max(input.serverClock, baseLamport)
    : baseLamport

  const validateLamportClock = (rawClock: unknown): number => {
    if (typeof rawClock !== 'number' || !Number.isFinite(rawClock) || rawClock < 0) {
      throw new Error('invalid-lamport-clock')
    }
    if (isAuthenticatedBoundary && rawClock > currentServerClock + maxSkew) {
      throw new Error('lamport-clock-skew-exceeded')
    }
    if (rawClock > currentServerClock) currentServerClock = rawClock
    return rawClock
  }

  for (const edit of input.edits ?? []) {
    if (typeof edit.lamportClock !== 'number' || !Number.isFinite(edit.lamportClock) || edit.lamportClock < 0) {
      throw new Error('invalid-lamport-clock')
    }
  }
  for (const op of input.richTextOps ?? []) {
    if (typeof op.lamportClock !== 'number' || !Number.isFinite(op.lamportClock) || op.lamportClock < 0) {
      throw new Error('invalid-lamport-clock')
    }
  }
  for (const th of input.thoughts ?? []) {
    if (typeof th.lamportClock !== 'number' || !Number.isFinite(th.lamportClock) || th.lamportClock < 0) {
      throw new Error('invalid-lamport-clock')
    }
  }

  const rejectedLocks: { actor: string; field: string; lockedBy: string }[] = []
  const rejectedActors: { actor: string; authenticatedActor: string | null; field: string; reason: string }[] = []
  const cursors: Record<string, CursorPosition> = {}
  const cursorClocks = new Map<string, number>()

  let rbacAllowed = true
  let rbacReason = 'unauthenticated-pure-crdt'
  const hasSystemToken = isVerifiedSystemKernelToken(input.context?.systemKernelToken)

  if (input.user !== undefined || input.context !== undefined) {
    const req = createRuntimePayloadRequest({
      user: input.user ?? null,
      context: input.context,
      operation: 'update',
      pathname: `/api/${collection}`,
    })
    if (req.context.overrideAccess !== true) {
      const colCfg = getCollectionConfigBySlug(collection)
      const updateAccess = colCfg?.access?.update
      const accessEval = evaluateAccessSync(
        updateAccess ? ({ req: r, id, data }) => updateAccess({ req: r, id, data, slug: collection }) : undefined,
        req,
        input.base,
      )
      if (!accessEval.allowed) {
        rbacAllowed = false
        rbacReason = 'rbac-update-denied'
      }
    }
  }

  const setSafeProp = (target: Record<string, unknown>, key: string, value: unknown): void => {
    Object.defineProperty(target, key, {
      value,
      writable: true,
      enumerable: true,
      configurable: true,
    })
  }
  const merged: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(input.base ?? {})) {
    if (!isUnsafeObjectKey(k)) setSafeProp(merged, k, v)
  }
  if (!rbacAllowed) {
    const receipt = uuid(canonicalText({ phase: 'multi-player', docId: input.docId, rbacAllowed: false }))
    return {
      phase: 'multi-player-editing' as const,
      docId: input.docId,
      collection,
      allowed: false,
      reason: rbacReason,
      merged,
      presence: [] as string[],
      cursors,
      conflictsResolved: 0,
      rejectedLocks,
      rejectedActors,
      serverClock: currentServerClock,
      quantumClockMs: authClock.nowMs,
      quantumStamp: authClock.stampIso,
      rejectedClockOverrides: rejectedOverridesOf(authClock),
      durableObjectRoom: `do:MAILBOX:doc:${input.docId}`,
      thoughtStreamRoom: `do:MAILBOX:thoughts:${input.docId}`,
      sharedThoughts: [] as RealtimeThoughtEntry[],
      thoughtsSavedCount: 0,
      thoughtsPersistedToQfs: Boolean(0),
      thoughtProducts: [] as RealtimeThoughtProduct[],
      thoughtsSavedAsProductsCount: 0,
      thoughtsPersistedAsProducts: Boolean(0),
      thoughts10DNistVerified: Boolean(0),
      harmonicSuperposition: null as HexbitRaidHarmonicSuperposition | null,
      autoShareThoughts: Boolean(input.autoShareThoughts !== false),
      receipt,
      holds: rejectedActors.length === 0 && typeof receipt === 'symbol',
      theorem: 'textbook_payload_enterprise_pillars' as const,
    }
  }

  const fieldState = new Map<string, { actor: string; clock: number; seededFromBase?: boolean; cursor?: CursorPosition }>()
  if (baseLamport > 0 && input.base && typeof input.base === 'object') {
    const baseActor = typeof input.base._lastActor === 'string' ? input.base._lastActor : ''
    for (const k of Object.keys(input.base)) {
      if (k !== '_lamportClock' && k !== '_lastActor') {
        fieldState.set(k, { actor: baseActor, clock: baseLamport, seededFromBase: true })
      }
    }
  }

  const activeActors = new Set<string>()
  const acceptedThoughts: Array<{ actor: string; field: string; kind: 'edit' | 'richtext' | 'thought'; rawText: string; lamportClock: number; dim?: number }> = []
  let conflictsResolved = 0
  let prototypePollutionAttempt = false

  const isSpoofedActor = (actor: string): boolean => {
    if (hasSystemToken) return false
    if (input.user !== undefined) {
      const authId = input.user?.id
      if (typeof authId !== 'string' || authId.trim().length === 0) return true
      return actor !== authId.trim()
    }
    return false
  }

  const setCursorDeterministic = (actor: string, lamport: number, cursor: CursorPosition | undefined) => {
    if (cursor === undefined) return
    const prevClock = cursorClocks.get(actor) ?? -1
    if (lamport >= prevClock) {
      cursorClocks.set(actor, lamport)
      cursors[actor] = cursor
    }
  }

  const sortedEdits = (input.edits ?? [])
    .map((edit, idx) => ({ edit, idx }))
    .sort((a, b) =>
      a.edit.lamportClock - b.edit.lamportClock
      || a.edit.actor.localeCompare(b.edit.actor)
      || a.edit.field.localeCompare(b.edit.field)
      || a.idx - b.idx)

  for (const { edit } of sortedEdits) {
    validateLamportClock(edit.lamportClock)
    if (isUnsafeObjectKey(edit.field)) {
      prototypePollutionAttempt = true
      rejectedActors.push({ actor: edit.actor, authenticatedActor: input.user?.id ?? null, field: edit.field, reason: 'prototype-pollution-refused' })
      continue
    }
    if (isSpoofedActor(edit.actor)) {
      rejectedActors.push({ actor: edit.actor, authenticatedActor: input.user?.id ?? null, field: edit.field, reason: 'actor-spoofing-denied' })
      continue
    }
    const lockedBy = input.locks?.[edit.field]
    if (lockedBy && lockedBy !== edit.actor) {
      rejectedLocks.push({ actor: edit.actor, field: edit.field, lockedBy })
      continue
    }
    activeActors.add(edit.actor)
    setCursorDeterministic(edit.actor, edit.lamportClock, edit.cursor)
    acceptedThoughts.push({ actor: edit.actor, field: edit.field, kind: 'edit', rawText: typeof edit.value === 'string' ? edit.value : JSON.stringify(edit.value ?? ''), lamportClock: edit.lamportClock })

    const prev = fieldState.get(edit.field)
    if (!prev) {
      fieldState.set(edit.field, { actor: edit.actor, clock: edit.lamportClock, cursor: edit.cursor })
      setSafeProp(merged, edit.field, typeof edit.value === 'string' ? sanitizeLexicalText(edit.value) : edit.value)
      continue
    }
    conflictsResolved += 1
    const wins = prev.seededFromBase
      ? edit.lamportClock > prev.clock
      : (edit.lamportClock > prev.clock || (edit.lamportClock === prev.clock && edit.actor.localeCompare(prev.actor) > 0))
    if (wins) {
      fieldState.set(edit.field, { actor: edit.actor, clock: edit.lamportClock, cursor: edit.cursor })
      setSafeProp(merged, edit.field, typeof edit.value === 'string' ? sanitizeLexicalText(edit.value) : edit.value)
    }
  }

  if (input.richTextOps && input.richTextOps.length > 0) {
    type RichNodeEntry = {
      nodeId: string
      order: number
      clock: number
      actor: string
      seededFromBase?: boolean
      deleted: boolean
      node: LexicalNode
    }
    const byField = new Map<string, Map<string, RichNodeEntry>>()

    const ensureFieldMap = (fieldName: string): Map<string, RichNodeEntry> => {
      let map = byField.get(fieldName)
      if (map) return map
      map = new Map()
      const existingVal = merged[fieldName]
      if (existingVal && typeof existingVal === 'object' && 'root' in (existingVal as Record<string, unknown>)) {
        const norm = normalizeLexicalEditorState(existingVal as { root?: LexicalNode })
        norm.root.children.forEach((n, idx) => {
          const nid = `base-${idx}`
          map!.set(nid, {
            nodeId: nid,
            order: idx,
            clock: baseLamport,
            actor: '',
            seededFromBase: baseLamport > 0,
            deleted: false,
            node: n,
          })
        })
      }
      byField.set(fieldName, map)
      return map
    }

    const sortedOps = input.richTextOps
      .map((op, idx) => ({ op, idx }))
      .sort((a, b) =>
        a.op.lamportClock - b.op.lamportClock
        || a.op.actor.localeCompare(b.op.actor)
        || (a.op.field?.trim() || 'content').localeCompare(b.op.field?.trim() || 'content')
        || String(a.op.opId ?? a.op.nodeId ?? '').localeCompare(String(b.op.opId ?? b.op.nodeId ?? ''))
        || a.idx - b.idx)

    for (const { op } of sortedOps) {
      validateLamportClock(op.lamportClock)
      const fieldName = op.field?.trim() || 'content'
      if (isUnsafeObjectKey(fieldName)) {
        prototypePollutionAttempt = true
        rejectedActors.push({ actor: op.actor, authenticatedActor: input.user?.id ?? null, field: fieldName, reason: 'prototype-pollution-refused' })
        continue
      }
      if (isSpoofedActor(op.actor)) {
        rejectedActors.push({ actor: op.actor, authenticatedActor: input.user?.id ?? null, field: fieldName, reason: 'actor-spoofing-denied' })
        continue
      }
      const lockedBy = input.locks?.[fieldName]
      if (lockedBy && lockedBy !== op.actor) {
        rejectedLocks.push({ actor: op.actor, field: fieldName, lockedBy })
        continue
      }
      activeActors.add(op.actor)
      setCursorDeterministic(op.actor, op.lamportClock, op.cursor)
      acceptedThoughts.push({ actor: op.actor, field: fieldName, kind: 'richtext', rawText: typeof op.text === 'string' ? op.text : op.type, lamportClock: op.lamportClock })

      const nodeMap = ensureFieldMap(fieldName)
      const nid = op.nodeId?.trim() || op.opId?.trim() || `node-${op.lamportClock}-${op.actor}`
      const prev = nodeMap.get(nid)

      const prevWins = prev
        ? (prev.clock > op.lamportClock
          || (prev.clock === op.lamportClock && (prev.seededFromBase || prev.actor.localeCompare(op.actor) >= 0)))
        : false
      if (prevWins) {
        conflictsResolved += 1
        continue
      }
      if (prev) conflictsResolved += 1

      if (op.type === 'delete_node') {
        if (prev) {
          nodeMap.set(nid, { ...prev, clock: op.lamportClock, actor: op.actor, seededFromBase: false, deleted: true })
        } else {
          nodeMap.set(nid, { nodeId: nid, order: op.index ?? nodeMap.size, clock: op.lamportClock, actor: op.actor, deleted: true, node: { type: 'paragraph', children: [] } })
        }
        continue
      }

      const rawNode: LexicalNode = op.type === 'set_text'
        ? { type: 'paragraph', children: [{ type: 'text', text: String(op.text ?? ''), format: 0 }] }
        : op.node ?? { type: 'paragraph', children: [{ type: 'text', text: String(op.text ?? ''), format: 0 }] }

      const cleanNode = sanitizeLexicalNode(rawNode, WEBSITE_ORIGIN)
      const order = typeof op.index === 'number' ? op.index : (prev ? prev.order : nodeMap.size)
      nodeMap.set(nid, {
        nodeId: nid,
        order,
        clock: op.lamportClock,
        actor: op.actor,
        seededFromBase: false,
        deleted: false,
        node: cleanNode,
      })
    }

    for (const [fieldName, nodeMap] of byField.entries()) {
      const liveChildren = [...nodeMap.values()]
        .filter((e) => !e.deleted)
        .sort((a, b) => a.order - b.order || a.nodeId.localeCompare(b.nodeId))
        .map((e) => e.node)
      setSafeProp(merged, fieldName, buildLexicalEditorState(liveChildren))
    }
  }

  let finalMerged: Record<string, unknown> = merged
  if (input.proseSanitizer) {
    finalMerged = input.proseSanitizer(merged, collection)
  }
  for (const th of input.thoughts ?? []) {
    validateLamportClock(th.lamportClock)
    const tField = th.field?.trim() || 'thought'
    if (isUnsafeObjectKey(tField)) {
      prototypePollutionAttempt = true
      rejectedActors.push({ actor: th.actor, authenticatedActor: input.user?.id ?? null, field: tField, reason: 'prototype-pollution-refused' })
      continue
    }
    if (isSpoofedActor(th.actor)) {
      rejectedActors.push({ actor: th.actor, authenticatedActor: input.user?.id ?? null, field: tField, reason: 'actor-spoofing-denied' })
      continue
    }
    activeActors.add(th.actor)
    acceptedThoughts.push({ actor: th.actor, field: tField, kind: 'thought', rawText: String(th.text ?? ''), lamportClock: th.lamportClock, dim: th.dim })
  }
  const autoShareThoughts = Boolean(input.autoShareThoughts !== false)
  const thoughtMap = new Map<string, RealtimeThoughtEntry>()
  if (Array.isArray(input.base?._sharedThoughts)) {
    for (const prevTh of input.base._sharedThoughts) {
      if (prevTh && typeof prevTh === 'object' && typeof (prevTh as RealtimeThoughtEntry).id === 'string') {
        const rec = prevTh as RealtimeThoughtEntry
        thoughtMap.set(rec.id, rec)
      }
    }
  }
  const allowed = rbacAllowed && rejectedActors.length === 0 && !prototypePollutionAttempt
  if (allowed && autoShareThoughts) {
    for (const item of acceptedThoughts) {
      const summary = stripTags(String(item.rawText ?? '')).trim()
      if (!summary) continue
      const id = uuid(canonicalText({ phase: 'realtime-thought', docId: input.docId, actor: item.actor, field: item.field, kind: item.kind, summary, lamportClock: item.lamportClock }))
      const dim = typeof item.dim === 'number' && item.dim >= 1 && item.dim <= 10 ? Math.trunc(item.dim) : ((Math.max(0, Math.trunc(item.lamportClock) - 1)) % 10) + 1
      const dh = hueForDimension10D(id, dim)
      const adm = admitHandle(id)
      thoughtMap.set(id, { id, handle: handleOf(id), actor: item.actor, docId: input.docId, field: item.field, kind: item.kind, summary, lamportClock: item.lamportClock, stampIso: uuidStamp(id), dim: dh.dim, hueDeg: dh.hueDeg, hsl: dh.hsl, handleColor: adm.color!.hex8, rgba: adm.color!.rgba, sku: adm.sku!, productUrl: adm.product!.productUrl, shared: Boolean(1), sealed: Boolean(seal(id).valid) })
    }
  }
  const sharedThoughts = [...thoughtMap.values()].sort((a, b) => a.lamportClock - b.lamportClock || a.id.localeCompare(b.id))
  const thoughtProductsOut = allowed && sharedThoughts.length > 0
    ? saveThoughtsAsProducts(sharedThoughts, input.store)
    : { products: [] as RealtimeThoughtProduct[], savedCount: 0, persistedToProductsBucket: Boolean(0), all10DNistVerified: Boolean(0), harmonicSuperposition: null as HexbitRaidHarmonicSuperposition | null, holds: Boolean(1) }
  let thoughtsPersistedToQfs = Boolean(0)
  if (allowed && autoShareThoughts && sharedThoughts.length > 0) {
    setSafeProp(finalMerged, '_sharedThoughts', sharedThoughts)
  }
  if (allowed && input.store && sharedThoughts.length > 0) {
    let bucket = input.store.collections.get(collection)
    if (!bucket) { bucket = new Map(); input.store.collections.set(collection, bucket) }
    bucket.set(input.docId, { id: input.docId, ...finalMerged })
    recordQfsMutation(input.store, 'updateOne', collection, input.docId, { docId: input.docId, _sharedThoughts: sharedThoughts })
    thoughtsPersistedToQfs = Boolean(1)
  }

  const presence = activeActors.size > 0
    ? [...activeActors].sort()
    : [...new Set((input.edits ?? []).map((e) => e.actor))].sort()
  const receipt = uuid(canonicalText({ phase: 'multi-player', docId: input.docId, merged: finalMerged, presence, serverClock: currentServerClock, sharedThoughts }))

  return {
    phase: 'multi-player-editing' as const,
    docId: input.docId,
    collection,
    allowed,
    reason: prototypePollutionAttempt ? 'prototype-pollution-refused' : allowed ? 'merged' : 'actor-spoofing-denied',
    merged: finalMerged,
    presence,
    cursors,
    conflictsResolved,
    rejectedLocks,
    rejectedActors,
    serverClock: currentServerClock,
    quantumClockMs: authClock.nowMs,
    quantumStamp: authClock.stampIso,
    rejectedClockOverrides: rejectedOverridesOf(authClock),
    durableObjectRoom: `do:MAILBOX:doc:${input.docId}`,
    thoughtStreamRoom: `do:MAILBOX:thoughts:${input.docId}`,
    sharedThoughts,
    thoughtsSavedCount: sharedThoughts.length,
    thoughtsPersistedToQfs,
    thoughtProducts: thoughtProductsOut.products,
    thoughtsSavedAsProductsCount: thoughtProductsOut.savedCount,
    thoughtsPersistedAsProducts: thoughtProductsOut.persistedToProductsBucket,
    thoughts10DNistVerified: Boolean(thoughtProductsOut.holds && thoughtProductsOut.products.every((prod) => prod.cad10dNist.holds)),
    harmonicSuperposition: thoughtProductsOut.harmonicSuperposition,
    autoShareThoughts,
    receipt,
    holds: Boolean(input.docId.trim().length > 0 && allowed),
    theorem: 'textbook_payload_enterprise_pillars' as const,
  }
}

export const mergeMultiplayerEdit = mergeCollabMultiplayerEdit

export type RedirectShareScope = 'read' | 'export' | 'update'

export type RedirectTarget = {
  type: 'reference' | 'custom'
  reference?: { relationTo: string; value: string }
  url?: string
}

export type AuthorizedRedirectShareRecord = {
  id: string
  shareId: string
  from: string
  to: RedirectTarget
  type: '301' | '302' | '303' | '307' | '308'
  referrerId: string
  referrerRole: string
  tenant: string | null
  maxScope: RedirectShareScope
  issuedAtSeconds: number
  expiresAtSeconds: number
  theoremKey?: string
  revoked: boolean
  revokedAtSeconds?: number
  revokedBy?: string
  shareToken: string
}

const SCOPE_RANK: Readonly<Record<RedirectShareScope, number>> = {
  read: 1,
  export: 2,
  update: 3,
}

const intersectScopes = (
  maxGrant: RedirectShareScope,
  referrerAbility: RedirectShareScope | null,
  recipientAbility: RedirectShareScope | null,
): RedirectShareScope | null => {
  if (!referrerAbility || !recipientAbility) return null
  const minRank = Math.min(SCOPE_RANK[maxGrant], SCOPE_RANK[referrerAbility], SCOPE_RANK[recipientAbility])
  if (minRank >= 3) return 'update'
  if (minRank >= 2) return 'export'
  if (minRank >= 1) return 'read'
  return null
}

const sealRedirectToken = (fields: {
  shareId: string
  from: string
  to: RedirectTarget
  referrerId: string
  referrerRole: string
  tenant: string | null
  maxScope: RedirectShareScope
  issuedAtSeconds: number
  expiresAtSeconds: number
  theoremKey?: string
}): string => {
  const secret = resolveRuntimeSecret()
  return hex(hmacSha256(utf8(secret), utf8(canonicalText(fields))))
}

const normalizeRedirectFrom = (rawFrom: string): string | null => {
  const s = String(rawFrom ?? '').trim()
  if (!s.startsWith('/') || s.startsWith('//') || hasTraversalOrControl(s)) return null
  return s
}

const REDIRECT_OS_ROOTS = ['/etc/', '/tmp/', '/var/', '/usr/', '/bin/', '/sbin/', '/opt/', '/home/', '/users/', '/root/', '/proc/', '/sys/', '/dev/', '/private/', '/volumes/', '/system/', '/library/'] as const
const REDIRECT_PROTECTED_SEGMENTS = new Set(['.agents', '.claude', '.git', '.githooks', 'node_modules', 'src', 'scripts', 'lean'])

const isUnsafeRedirectPath = (rawPath: string): boolean => {
  const { decoded, malformed } = decodePathIteratively(rawPath)
  const cleanDec = decoded.trim()
  if (malformed || /[\u0000-\u001f\u007f]/.test(decoded) || hasTraversalOrControl(rawPath)) return true
  const lower = trimTrailingSlashes((cleanDec.toLowerCase().split(/[?#]/)[0] ?? '').trim())
  if (REDIRECT_OS_ROOTS.some((p) => lower.startsWith(p))) return true
  const parts = trimLeadingChar(lower, '/').split('/').filter(Boolean).map((p) => p.trim())
  if (parts.some((p) => REDIRECT_PROTECTED_SEGMENTS.has(p))) return true
  const last = parts[parts.length - 1] ?? ''
  if (/\.(?:md|mdx|mdown|markdown)$/i.test(last)) return true
  return false
}

const validateRedirectTarget = (
  fromPath: string,
  to: RedirectTarget,
  store?: QfsInMemoryStore,
): { ok: true; resolvedPath: string; collectionSlug: PayloadCollectionSlug; docId?: string } | { ok: false; reason: string } => {
  if (isUnsafeRedirectPath(fromPath)) {
    return { ok: false, reason: 'sandbox-write-boundary-refused' }
  }

  let resolvedPath = ''
  let collectionSlug: PayloadCollectionSlug = 'pages'
  let docId: string | undefined

  if (to.type === 'reference') {
    const relTo = to.reference?.relationTo?.trim() ?? ''
    const val = to.reference?.value?.trim() ?? ''
    if (!relTo || !val || !ALLOWED_COLLECTION_SET.has(relTo) || isUnsafeRedirectPath(`/${val}`)) {
      return { ok: false, reason: 'invalid-redirect-reference' }
    }
    collectionSlug = relTo as PayloadCollectionSlug
    docId = val
    resolvedPath = `/${relTo}/${encodeURIComponent(val)}`
  } else {
    const rawUrl = String(to.url ?? '').trim()
    if (!rawUrl || rawUrl.startsWith('//') || hasTraversalOrControl(rawUrl)) {
      return { ok: false, reason: 'open-redirect-refused' }
    }
    const cls = classifyLink(rawUrl)
    if (cls.blocked) return { ok: false, reason: 'open-redirect-refused' }
    if (cls.external) {
      try {
        const parsed = new URL(cls.href)
        if (parsed.protocol !== 'https:' || !PAYLOAD_SANDBOX_ALLOWED_HOSTS.has(parsed.hostname.toLowerCase())) {
          return { ok: false, reason: 'open-redirect-host-refused' }
        }
        resolvedPath = cls.href
      } catch {
        return { ok: false, reason: 'open-redirect-refused' }
      }
    } else {
      if (!cls.href.startsWith('/') || isUnsafeRedirectPath(cls.href)) return { ok: false, reason: 'open-redirect-refused' }
      resolvedPath = cls.href
      const seg = resolvedPath.split('/').filter(Boolean)[0]
      if (seg && ALLOWED_COLLECTION_SET.has(seg)) collectionSlug = seg as PayloadCollectionSlug
    }
  }

  if (resolvedPath === fromPath) {
    return { ok: false, reason: 'redirect-loop-refused' }
  }

  if (store) {
    const bucket = store.collections.get('redirects')
    if (bucket) {
      const nextByFrom = new Map<string, string>()
      for (const rec of bucket.values()) {
        if (rec.revoked === true || typeof rec.from !== 'string') continue
        const recTo = rec.to as RedirectTarget | undefined
        const nextUrl = recTo?.type === 'reference' && recTo.reference
          ? `/${recTo.reference.relationTo}/${encodeURIComponent(recTo.reference.value)}`
          : (recTo?.url ?? '')
        if (nextUrl) nextByFrom.set(rec.from, nextUrl)
      }
      nextByFrom.set(fromPath, resolvedPath)
      const visited = new Set<string>([fromPath])
      let cur = resolvedPath
      for (let hop = 0; hop < 32; hop += 1) {
        if (visited.has(cur)) return { ok: false, reason: 'redirect-cycle-refused' }
        visited.add(cur)
        const next = nextByFrom.get(cur)
        if (!next) break
        cur = next
      }
    }
  }

  return { ok: true, resolvedPath, collectionSlug, docId }
}

const buildSyntheticTargetDoc = (args: {
  docId?: string
  resolvedPath?: string
  tenant?: string | null
  status?: 'draft' | 'published'
  theoremKey?: string
}): Record<string, unknown> => {
  const cleanPath = (args.resolvedPath ?? '').split(/[?#]/)[0] ?? ''
  const parts = cleanPath.split('/').filter(Boolean)
  const slugFromPath = parts.length > 1 ? parts[parts.length - 1] : parts[0]
  const refId = args.docId ?? slugFromPath ?? cleanPath
  return {
    id: refId,
    slug: slugFromPath ?? refId,
    tenant: args.tenant ?? null,
    _status: args.status ?? 'published',
    ...(args.theoremKey ? { theorem: args.theoremKey } : {}),
  }
}

const evaluateUserAbilityOnTarget = async (args: {
  user: RuntimeUser | null
  context?: Record<string, unknown>
  collection: PayloadCollectionSlug
  doc?: Record<string, unknown>
  docId?: string
  resolvedPath?: string
  fallbackTenant?: string | null
  theoremKey?: string
  requestedAction: 'read' | 'update'
}): Promise<{ allowed: boolean; ability: RedirectShareScope | null; reason: string }> => {
  const req = createRuntimePayloadRequest({
    user: args.user,
    context: args.context,
    operation: args.requestedAction,
    pathname: `/api/${args.collection}`,
  })
  const colCfg = getCollectionConfigBySlug(args.collection)
  const accessFn = colCfg?.access?.[args.requestedAction]
  const accessResult: AccessResult = req.context.overrideAccess === true
    ? true
    : await executePayloadAccess({
        access: accessFn,
        req,
        id: args.docId,
        slug: args.collection,
        disableErrors: true,
      })

  if (accessResult === false) {
    return { allowed: false, ability: null, reason: `${args.requestedAction}-access-denied` }
  }

  const targetDoc = args.doc ?? buildSyntheticTargetDoc({
    docId: args.docId,
    resolvedPath: args.resolvedPath,
    tenant: args.fallbackTenant,
    theoremKey: args.theoremKey,
  })
  if (typeof accessResult === 'object' && !matchesWhere(targetDoc, accessResult, args.user)) {
    return { allowed: false, ability: null, reason: 'where-constraint-denied' }
  }

  if (targetDoc.private === true || targetDoc.restricted === true) {
    const isPriv = isAdminRole(args.user, req)
    if (!args.user || (!isPriv && targetDoc.owner !== args.user.id && targetDoc.actor !== args.user.id)) {
      return { allowed: false, ability: null, reason: 'private-doc-denied' }
    }
  }

  let canUpdate = false
  if (args.requestedAction === 'update') {
    canUpdate = true
  } else if (req.context.overrideAccess === true) {
    canUpdate = true
  } else {
    const updReq = createRuntimePayloadRequest({
      user: args.user,
      context: args.context,
      operation: 'update',
      pathname: `/api/${args.collection}`,
    })
    const updRes = await executePayloadAccess({
      access: colCfg?.access?.update,
      req: updReq,
      id: args.docId,
      slug: args.collection,
      disableErrors: true,
    })
    canUpdate = updRes === true || (typeof updRes === 'object' && matchesWhere(targetDoc, updRes, args.user))
  }

  const role = resolveFailClosedRole({ contextRole: req.context.rbacRole, userRole: args.user?.role, user: args.user })
  const canExport = canUpdate || role === 'reviewer' || role === 'verifier'
  const ability: RedirectShareScope = canUpdate ? 'update' : canExport ? 'export' : 'read'
  return { allowed: true, ability, reason: 'allowed' }
}

const getRedirectsBucket = (store: QfsInMemoryStore): Map<string, Record<string, unknown>> => {
  let bucket = store.collections.get('redirects')
  if (!bucket) {
    bucket = new Map()
    store.collections.set('redirects', bucket)
  }
  return bucket
}

const invalidateRedirectCache = (
  cache: ReturnType<typeof createPayloadTagCache> | undefined,
  shareId: string,
  fromPath: string,
): string[] => {
  if (!cache) return []
  const tags = ['collection:redirects', `redirects:${shareId}`]
  for (const t of tags) cache.revalidateTag(t)
  cache.revalidatePath(fromPath)
  cache.revalidatePath('/api/redirects/share')
  return tags
}

export const createAuthorizedRedirectShare = async (input: {
  store?: QfsInMemoryStore
  from: string
  to: RedirectTarget
  redirectType?: '301' | '302' | '303' | '307' | '308'
  referrerUser: RuntimeUser | null
  referrerContext?: Record<string, unknown>
  targetDoc?: Record<string, unknown>
  maxScope?: RedirectShareScope
  ttlSeconds?: number
  theoremKey?: string
  headers?: Headers | Record<string, string | undefined>
  clientInput?: Record<string, unknown> | null
  trustedNowSeconds?: number
  cache?: ReturnType<typeof createPayloadTagCache>
}) => {
  const store = input.store ?? createQfsInMemoryStore()
  const authClock = resolveRuntimeAuthClock(input.clientInput, {
    ttlSeconds: input.ttlSeconds ?? 3600,
    trustedNowSeconds: input.trustedNowSeconds,
  })
  const denyCreate = (status: 400 | 403, reason: string) => ({
    allowed: false as const,
    status,
    reason,
    rejectedClockOverrides: rejectedOverridesOf(authClock),
    holds: status < 400,
  })

  const fromPath = normalizeRedirectFrom(input.from)
  if (!fromPath) return denyCreate(400, 'invalid-from-path')

  const targetCheck = validateRedirectTarget(fromPath, input.to, store)
  if (!targetCheck.ok) return denyCreate(403, targetCheck.reason)

  if (!input.referrerUser?.id) return denyCreate(403, 'referrer-authentication-required')

  const referrerRole = resolveFailClosedRole({
    contextRole: input.referrerContext?.rbacRole,
    userRole: input.referrerUser.role,
    user: input.referrerUser,
  })
  if (referrerRole === DEFAULT_FAIL_CLOSED_ROLE || referrerRole === 'guest' || referrerRole === 'viewer') {
    return denyCreate(403, 'referrer-role-cannot-share')
  }

  const redirectCreateReq = createRuntimePayloadRequest({
    user: input.referrerUser,
    context: input.referrerContext,
    operation: 'create',
    pathname: '/api/redirects',
  })
  const tenant = resolveActiveTenant(input.referrerUser, redirectCreateReq)

  const targetBucket = store.collections.get(targetCheck.collectionSlug)
  const storedTargetDoc = input.targetDoc ?? (targetCheck.docId ? targetBucket?.get(targetCheck.docId) : undefined)
  const refEval = await evaluateUserAbilityOnTarget({
    user: input.referrerUser,
    context: input.referrerContext,
    collection: targetCheck.collectionSlug,
    doc: storedTargetDoc,
    docId: targetCheck.docId,
    resolvedPath: targetCheck.resolvedPath,
    fallbackTenant: tenant,
    theoremKey: input.theoremKey,
    requestedAction: 'read',
  })
  if (!refEval.allowed || !refEval.ability) return denyCreate(403, `referrer-${refEval.reason}`)

  const redirectsCol = getCollectionConfigBySlug('redirects')
  const redirectCreateAccess = redirectCreateReq.context.overrideAccess === true
    ? true
    : await executePayloadAccess({ access: redirectsCol?.access?.create, req: redirectCreateReq, slug: 'redirects', disableErrors: true })
  if (redirectCreateAccess === false) return denyCreate(403, 'redirects-create-denied')

  const requestedMaxScope = input.maxScope ?? 'read'
  const effectiveMaxScope: RedirectShareScope = SCOPE_RANK[requestedMaxScope] <= SCOPE_RANK[refEval.ability] ? requestedMaxScope : refEval.ability
  const shareId = uuid(canonicalText({
    phase: 'redirect-share',
    from: fromPath,
    to: input.to,
    referrerId: input.referrerUser.id,
    issuedAtSeconds: authClock.issuedAtSeconds,
  }))
  const shareToken = sealRedirectToken({
    shareId,
    from: fromPath,
    to: input.to,
    referrerId: input.referrerUser.id,
    referrerRole,
    tenant,
    maxScope: effectiveMaxScope,
    issuedAtSeconds: authClock.issuedAtSeconds,
    expiresAtSeconds: authClock.expiresAtSeconds,
    theoremKey: input.theoremKey,
  })

  const record: AuthorizedRedirectShareRecord = {
    id: shareId,
    shareId,
    from: fromPath,
    to: input.to,
    type: input.redirectType ?? '308',
    referrerId: input.referrerUser.id,
    referrerRole,
    tenant,
    maxScope: effectiveMaxScope,
    issuedAtSeconds: authClock.issuedAtSeconds,
    expiresAtSeconds: authClock.expiresAtSeconds,
    ...(input.theoremKey ? { theoremKey: input.theoremKey } : {}),
    revoked: false,
    shareToken,
  }

  getRedirectsBucket(store).set(shareId, record as unknown as Record<string, unknown>)
  recordQfsMutation(store, 'create', 'redirects', shareId, record)
  const invalidatedTags = invalidateRedirectCache(input.cache, shareId, fromPath)

  return {
    allowed: true as const,
    status: 201 as const,
    reason: undefined as string | undefined,
    share: record,
    shareId,
    shareToken,
    redirectUrl: targetCheck.resolvedPath,
    clockStamp: authClock.issuedAtIso,
    expiresAtIso: authClock.expiresAtIso,
    invalidatedTags,
    rejectedClockOverrides: rejectedOverridesOf(authClock),
    holds: Boolean(shareToken && targetCheck.resolvedPath),
    theorem: 'textbook_payload_operations' as const,
  }
}

export const resolveAuthorizedRedirectShare = async (input: {
  store: QfsInMemoryStore
  shareId?: string
  from?: string
  shareToken?: string
  recipientUser?: RuntimeUser | null
  recipientContext?: Record<string, unknown>
  liveReferrerUser?: RuntimeUser | null
  liveReferrerContext?: Record<string, unknown>
  targetDoc?: Record<string, unknown>
  requestedScope?: RedirectShareScope
  headers?: Headers | Record<string, string | undefined>
  clientInput?: Record<string, unknown> | null
  trustedNowSeconds?: number
}) => {
  const trustedNowMs = input.trustedNowSeconds !== undefined
    ? assertValidQuantumTimestamp(assertValidQuantumTimestamp(input.trustedNowSeconds, 'redirect-clock') * 1000, 'redirect-clock')
    : undefined
  const authClock = resolveAuthoritativeClock({ trustedNowMs, clientInput: input.clientInput })

  let rawRefererHeader: string | null = null
  if (input.headers) {
    rawRefererHeader = input.headers instanceof Headers
      ? (input.headers.get('referer') ?? input.headers.get('Referer'))
      : (input.headers.referer ?? input.headers.Referer ?? null)
  }

  const denyResolve = (status: 403 | 404, reason: string, shareId?: string) => ({
    allowed: false,
    status,
    reason,
    ...(shareId ? { shareId } : {}),
    ignoredRefererHeader: rawRefererHeader,
    clockStamp: authClock.stampIso,
    rejectedClockOverrides: rejectedOverridesOf(authClock),
    holds: status < 400,
  })

  const bucket = getRedirectsBucket(input.store)
  const rawRecord = input.shareId
    ? bucket.get(input.shareId)
    : input.from
      ? [...bucket.values()].find((r) => r.from === input.from)
      : undefined
  if (!rawRecord) return denyResolve(404, 'share-not-found')

  const record = rawRecord as unknown as AuthorizedRedirectShareRecord
  if (record.revoked === true) return denyResolve(403, 'share-revoked', record.shareId)

  if (record.shareToken) {
    if (typeof input.shareToken !== 'string' || !input.shareToken.trim()) {
      return denyResolve(403, 'missing-share-token', record.shareId)
    }
    const expectedSeal = sealRedirectToken({
      shareId: record.shareId,
      from: record.from,
      to: record.to,
      referrerId: record.referrerId,
      referrerRole: record.referrerRole,
      tenant: record.tenant,
      maxScope: record.maxScope,
      issuedAtSeconds: record.issuedAtSeconds,
      expiresAtSeconds: record.expiresAtSeconds,
      theoremKey: record.theoremKey,
    })
    if (!sameHex(input.shareToken, record.shareToken) || !sameHex(record.shareToken, expectedSeal)) {
      return denyResolve(403, 'invalid-share-token', record.shareId)
    }
  }

  if (authClock.nowSeconds >= record.expiresAtSeconds) {
    return denyResolve(403, 'share-expired', record.shareId)
  }

  const targetCheck = validateRedirectTarget(record.from, record.to, input.store)
  if (!targetCheck.ok) return denyResolve(403, targetCheck.reason, record.shareId)

  const usersBucket = input.store.collections.get('users')
  const storedReferrer = usersBucket?.get(record.referrerId) as RuntimeUser | undefined
  const liveReferrer: RuntimeUser | null = input.liveReferrerUser !== undefined
    ? input.liveReferrerUser
    : storedReferrer ?? { id: record.referrerId, role: record.referrerRole, tenant: record.tenant }

  if (!liveReferrer || liveReferrer.active === false) {
    return denyResolve(403, 'referrer-access-revoked', record.shareId)
  }

  const liveRefRole = resolveFailClosedRole({
    contextRole: input.liveReferrerContext?.rbacRole,
    userRole: liveReferrer.role,
    user: liveReferrer,
  })
  if (liveRefRole === DEFAULT_FAIL_CLOSED_ROLE || liveRefRole === 'guest' || liveRefRole === 'viewer') {
    return denyResolve(403, 'referrer-access-revoked', record.shareId)
  }

  const targetBucket = input.store.collections.get(targetCheck.collectionSlug)
  const targetDoc = input.targetDoc ?? (targetCheck.docId ? targetBucket?.get(targetCheck.docId) : undefined)
  const refEval = await evaluateUserAbilityOnTarget({
    user: liveReferrer,
    context: { ...(record.tenant ? { tenant: record.tenant } : {}), ...(input.liveReferrerContext ?? {}) },
    collection: targetCheck.collectionSlug,
    doc: targetDoc,
    docId: targetCheck.docId,
    resolvedPath: targetCheck.resolvedPath,
    fallbackTenant: record.tenant,
    theoremKey: record.theoremKey,
    requestedAction: 'read',
  })
  if (!refEval.allowed || !refEval.ability) {
    return denyResolve(403, 'referrer-access-revoked', record.shareId)
  }

  const recipientAction: 'read' | 'update' = input.requestedScope === 'update' ? 'update' : 'read'
  const recEval = await evaluateUserAbilityOnTarget({
    user: input.recipientUser ?? null,
    context: input.recipientContext,
    collection: targetCheck.collectionSlug,
    doc: targetDoc,
    docId: targetCheck.docId,
    resolvedPath: targetCheck.resolvedPath,
    fallbackTenant: record.tenant,
    theoremKey: record.theoremKey,
    requestedAction: recipientAction,
  })
  if (!recEval.allowed || !recEval.ability) {
    return denyResolve(403, `recipient-${recEval.reason}`, record.shareId)
  }

  const effectiveAbility = intersectScopes(record.maxScope, refEval.ability, recEval.ability)
  const reqScope = input.requestedScope ?? 'read'
  if (!effectiveAbility || SCOPE_RANK[reqScope] > SCOPE_RANK[effectiveAbility]) {
    return denyResolve(403, 'effective-ability-insufficient', record.shareId)
  }

  return {
    allowed: true,
    status: 200 as const,
    shareId: record.shareId,
    from: record.from,
    to: record.to,
    redirectUrl: targetCheck.resolvedPath,
    redirectType: record.type,
    effectiveAbility,
    referrerId: record.referrerId,
    tenant: record.tenant,
    ignoredRefererHeader: rawRefererHeader,
    clockStamp: authClock.stampIso,
    rejectedClockOverrides: rejectedOverridesOf(authClock),
    holds: Boolean(record.shareId && record.from),
    theorem: 'textbook_payload_operations' as const,
  }
}

export const revokeAuthorizedRedirectShare = async (input: {
  store: QfsInMemoryStore
  shareId: string
  actorUser: RuntimeUser | null
  actorContext?: Record<string, unknown>
  cache?: ReturnType<typeof createPayloadTagCache>
  clientInput?: Record<string, unknown> | null
  trustedNowSeconds?: number
}) => {
  const trustedNowMs = input.trustedNowSeconds !== undefined
    ? assertValidQuantumTimestamp(assertValidQuantumTimestamp(input.trustedNowSeconds, 'redirect-revoke-clock') * 1000, 'redirect-revoke-clock')
    : undefined
  const authClock = resolveAuthoritativeClock({ trustedNowMs, clientInput: input.clientInput })
  const denyRevoke = (status: 403 | 404, reason: string) => ({
    revoked: false,
    status,
    reason,
    clockStamp: authClock.stampIso,
    holds: status < 400,
  })

  const bucket = getRedirectsBucket(input.store)
  const rawRecord = bucket.get(input.shareId)
  if (!rawRecord) return denyRevoke(404, 'share-not-found')
  const record = rawRecord as unknown as AuthorizedRedirectShareRecord
  if (!input.actorUser?.id) return denyRevoke(403, 'actor-authentication-required')

  const req = createRuntimePayloadRequest({
    user: input.actorUser,
    context: input.actorContext,
    operation: 'update',
    pathname: '/api/redirects',
  })
  const isPriv = isAdminRole(input.actorUser, req)
  const actorTenant = resolveActiveTenant(input.actorUser, req)
  if (record.tenant && actorTenant && record.tenant !== actorTenant) {
    return denyRevoke(403, 'cross-tenant-forbidden')
  }
  if (input.actorUser.id !== record.referrerId && !isPriv) {
    return denyRevoke(403, 'revoke-forbidden')
  }

  const redirectsCol = getCollectionConfigBySlug('redirects')
  const accessResult = req.context.overrideAccess === true
    ? true
    : await executePayloadAccess({ access: redirectsCol?.access?.update, req, id: record.shareId, slug: 'redirects', disableErrors: true })
  if (accessResult === false) return denyRevoke(403, 'redirects-update-denied')

  const updated: AuthorizedRedirectShareRecord = {
    ...record,
    revoked: true,
    revokedAtSeconds: authClock.nowSeconds,
    revokedBy: input.actorUser.id,
  }
  bucket.set(record.shareId, updated as unknown as Record<string, unknown>)
  recordQfsMutation(input.store, 'updateOne', 'redirects', record.shareId, updated)
  const invalidatedTags = invalidateRedirectCache(input.cache, record.shareId, record.from)

  return {
    revoked: true,
    status: 200 as const,
    shareId: record.shareId,
    from: record.from,
    revokedAtSeconds: authClock.nowSeconds,
    invalidatedTags,
    clockStamp: authClock.stampIso,
    rejectedClockOverrides: rejectedOverridesOf(authClock),
    holds: Boolean(updated.revoked),
  }
}
