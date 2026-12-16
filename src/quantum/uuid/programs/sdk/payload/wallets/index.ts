import type { AccessResult, PayloadRequest, SanitizedConfig } from '../../../../../../../adapters/payload/index.ts'
import { LEAN_REGISTER, canonicalText, coins, seal, uuid } from '../../../2/7/1/a/7/6/4/9/index.ts'
import { hex, sha384, utf8 } from '../../../9/e/8/6/7/0/6/8/index.ts'
import { THEOREMS } from '../../../3/f/0/e/7/a/6/f/index.ts'
import type { ScopedSwarmRole, TheoremTeamRole } from '../../../3/2/7/5/4/2/0/1/index.ts'
import { resolveCollabTheoremRole } from '../collab/index.ts'
import type { QpuHardwareLaneId } from '../torus/index.ts'
import {
  assertMonotonicQuantumTick,
  buildQpuPayloadConfig,
  computeBillQubits,
  createQfsInMemoryStore,
  createRuntimePayloadRequest,
  executePayloadAccess,
  extractUserTenants,
  isAdminRole,
  matchesWhere,
  recordQfsMutation,
  resolveActiveTenant,
  resolveAuthoritativeClock,
  resolveFailClosedRole,
  resolvePluginOrigin,
  roleRank,
  type QfsInMemoryStore,
  type RuntimeUser,
  type SwarmRbacAction,
} from '../runtime/index.ts'

export const TOKENS_PER_COIN = LEAN_REGISTER
export const MAX_WALLET_COINS_PER_OP = 10_000 as const
export const WALLET_GENESIS_PREV_HASH = hex(sha384(utf8('qpu:wallet:genesis:sha384')))

export type WalletCurrency = 'EUR' | 'USD' | 'GBP'

export type WalletLedgerEntry = {
  readonly index: number
  readonly kind: 'genesis' | 'credit' | 'debit' | 'transfer-out' | 'transfer-in'
  readonly walletId: string
  readonly actorId: string
  readonly tenant: string | null
  readonly coinDelta: number
  readonly tokenDelta: number
  readonly balanceCoinsAfter: number
  readonly balanceTokensAfter: number
  readonly coins: readonly string[]
  readonly idempotencyKey: string
  readonly clockMs: number
  readonly stampIso: string
  readonly prevHash: string
  readonly entryHash: string
  readonly billingUuid: string
  readonly netMinor: number
}

export type QuantumWalletDoc = {
  readonly id: string
  readonly title: string
  readonly owner: string
  readonly actor: string
  readonly role: string
  readonly theoremRole: string | null
  readonly module: string | null
  readonly productId: string | null
  readonly tenant: string | null
  readonly currency: WalletCurrency
  readonly coinBalance: number
  readonly tokenBalance: number
  readonly remainderTokens: number
  readonly lockedCoins: number
  readonly coins: readonly string[]
  readonly idempotencyKeys: readonly string[]
  readonly ledger: readonly WalletLedgerEntry[]
  readonly headHash: string
  readonly lastClockMs: number
  readonly revoked: boolean
  readonly createdAt: string
  readonly updatedAt: string
}

export type WalletOperationContext = {
  readonly store?: QfsInMemoryStore
  readonly config?: SanitizedConfig
  readonly user?: RuntimeUser | null
  readonly context?: Record<string, unknown>
  readonly trustedNowMs?: number
  readonly clientInput?: Record<string, unknown> | null
  readonly origin?: string
}

const normalizeCurrency = (raw?: string | null): WalletCurrency => {
  const up = (raw ?? 'EUR').trim().toUpperCase()
  if (up === 'USD' || up === 'GBP' || up === 'EUR') return up
  return 'EUR'
}

const assertPositiveInt = (raw: unknown, max: number): number => {
  if (typeof raw !== 'number' || !Number.isFinite(raw) || !Number.isInteger(raw) || raw <= 0 || raw > max) {
    throw new Error('invalid-wallet-amount')
  }
  return raw
}

const assertNonNegativeInt = (raw: unknown, max: number): number => {
  if (typeof raw !== 'number' || !Number.isFinite(raw) || !Number.isInteger(raw) || raw < 0 || raw > max) {
    throw new Error('invalid-wallet-amount')
  }
  return raw
}

const hashWalletLedgerEntry = (fields: Omit<WalletLedgerEntry, 'entryHash'>): string =>
  hex(sha384(utf8(canonicalText(fields))))

export type WalletRoleProvider = {
  readonly resolveTheoremTeamRole: (key: string) => TheoremTeamRole | null
  readonly checkSwarmRbac: (
    roles: readonly ScopedSwarmRole[],
    subject: 'products' | 'swarm-board' | 'steps',
    action: SwarmRbacAction,
    doc?: Record<string, unknown>,
    user?: { id?: string; allowedModules?: readonly string[]; allowedProducts?: readonly string[] },
  ) => { readonly allowed: boolean; readonly reason: string }
  readonly billQubits: (qubitsUsed: number, currency?: string, commercial?: boolean) => {
    readonly estimatedCost: number
    readonly uuid: string
    readonly [k: string]: unknown
  }
  readonly draftCnsa3Coins: (opts?: { origin?: string }) => {
    readonly uuid: string
    readonly merkleRoot: string
    readonly coinLedger: { readonly coins: readonly string[] }
  }
  readonly stripeUnitEconomics: (spec: { amountMinor: number; currency: string }) => {
    readonly grossMinor: number
    readonly feeMinor: number
    readonly netMinor: number
    readonly [k: string]: unknown
  }
}

let customWalletRoleProvider: WalletRoleProvider | null = null

export const registerWalletRoleProvider = (provider: WalletRoleProvider): void => {
  customWalletRoleProvider = provider
}

const fallbackStripeUnitEconomics = (spec: { amountMinor: number; currency: string; feeBps?: number; fixedMinor?: number }) => {
  const gross = Math.max(0, Math.round(spec.amountMinor))
  const bps = spec.feeBps ?? 290
  const fixed = spec.fixedMinor ?? 30
  const feeMinor = Math.round((gross * bps) / 10000) + fixed
  const netMinor = Math.max(0, gross - feeMinor)
  return {
    phase: 'stripe-unit-economics' as const,
    plugin: 'stripe' as const,
    currency: spec.currency.toUpperCase(),
    grossMinor: gross,
    feeMinor,
    netMinor,
    holds: gross >= 0 && netMinor <= gross,
    theorem: 'textbook_billing_complete' as const,
  }
}

const fallbackDraftCnsa3Coins = (opts: { origin?: string } = {}) => {
  const origin = resolvePluginOrigin(opts.origin)
  const seeded = coins([
    canonicalText({ cnsa3: origin, slot: 0, theorem: THEOREMS[0]?.key ?? 'qpu' }),
    canonicalText({ cnsa3: origin, slot: 1, theorem: THEOREMS[1]?.key ?? 'qpu' }),
  ])
  return {
    uuid: uuid(canonicalText({ cnsa3Draft: origin })),
    merkleRoot: hex(sha384(utf8(seeded.coins.join('|')))),
    coinLedger: { coins: seeded.coins },
  }
}

const fallbackCheckSwarmRbac = (
  roles: readonly ScopedSwarmRole[],
  subject: 'products' | 'swarm-board' | 'steps',
  action: SwarmRbacAction,
  doc: Record<string, unknown> = {},
  user: { id?: string; allowedModules?: readonly string[]; allowedProducts?: readonly string[] } = {},
) => {
  const allowedModules = new Set<string>(user.allowedModules ?? [])
  const allowedProducts = new Set<string>(user.allowedProducts ?? [])
  let hasScope = Boolean(user.allowedModules?.length || user.allowedProducts?.length)
  let abilityAllowed = false
  for (const r of roles) {
    const resolved = resolveCollabTheoremRole(r.name)
    const tier = resolved?.abilityTier ?? r.name
    if (tier !== 'guest-reader' && tier !== 'guest') abilityAllowed = true
    else if (action === 'read') abilityAllowed = true
    if (resolved) {
      hasScope = true
      for (const m of resolved.allowedModules) allowedModules.add(m)
      for (const p of resolved.allowedProducts) allowedProducts.add(p)
    }
    if (r.allowedModules?.length) {
      hasScope = true
      for (const m of r.allowedModules) allowedModules.add(m)
    }
    if (r.allowedProducts?.length) {
      hasScope = true
      for (const p of r.allowedProducts) allowedProducts.add(p)
    }
  }
  if (!abilityAllowed) return { allowed: false, reason: 'role-ability-denied' }
  if (hasScope && (subject === 'products' || subject === 'steps')) {
    const thKey = typeof doc.theorem === 'string' && doc.theorem.trim() ? doc.theorem.trim() : null
    const thMatch = thKey ? THEOREMS.find((t) => t.key === thKey) : undefined
    if (thKey && !thMatch) return { allowed: false, reason: 'role-theorem-scope-denied' }
    const mod = typeof doc.module === 'string' && doc.module.trim() ? doc.module.trim() : thMatch?.module ?? null
    const prod = typeof doc.productId === 'string' && doc.productId.trim() ? doc.productId.trim() : null
    if (!mod && !prod) return { allowed: false, reason: 'role-theorem-scope-denied' }
    if (mod && allowedModules.size > 0 && !allowedModules.has(mod)) return { allowed: false, reason: 'role-theorem-scope-denied' }
    if (prod && allowedProducts.size > 0 && !allowedProducts.has(prod)) return { allowed: false, reason: 'role-theorem-scope-denied' }
  }
  return { allowed: true, reason: 'allowed' }
}

const mintWalletCoins = (
  walletId: string,
  count: number,
  seq: number,
  idempotencyKey: string,
): { readonly coins: readonly string[]; readonly cnsa3Root: string } => {
  if (count <= 0) return { coins: [], cnsa3Root: WALLET_GENESIS_PREV_HASH }
  const cnsa3 = (customWalletRoleProvider?.draftCnsa3Coins ?? fallbackDraftCnsa3Coins)({ origin: resolvePluginOrigin() })
  const baseCoins = cnsa3.coinLedger.coins
  const seeds: string[] = []
  for (let i = 0; i < count; i += 1) {
    const anchor = baseCoins[i % baseCoins.length] ?? cnsa3.uuid
    seeds.push(canonicalText({ walletId, seq, index: i, idempotencyKey, anchor }))
  }
  const sealed = coins(seeds)
  if (!sealed.sealed || sealed.coins.length !== count) {
    throw new Error('wallet-coin-seal-failed')
  }
  return { coins: sealed.coins, cnsa3Root: cnsa3.merkleRoot }
}

const resolveAuthenticatedWalletActor = (ctx: WalletOperationContext, claimedActorId?: string): {
  readonly user: RuntimeUser
  readonly actorId: string
  readonly role: string
  readonly admin: boolean
} => {
  const user = ctx.user ?? null
  if (!user || typeof user.id !== 'string' || !user.id.trim()) {
    throw new Error('wallet-unauthenticated')
  }
  const actualRole = resolveFailClosedRole({ userRole: user.role, user })
  if (roleRank(actualRole) < 2) {
    throw new Error('wallet-role-forbidden')
  }
  const claimedContextRole = typeof ctx.context?.rbacRole === 'string' && ctx.context.rbacRole.trim()
    ? ctx.context.rbacRole.trim().toLowerCase()
    : null
  if (claimedContextRole && roleRank(claimedContextRole) > roleRank(actualRole)) {
    throw new Error('wallet-actor-spoofing-denied')
  }
  const uid = user.id.trim()
  const admin = isAdminRole(user)
  if (claimedActorId && claimedActorId.trim() && claimedActorId.trim() !== uid && !admin) {
    throw new Error('wallet-actor-spoofing-denied')
  }
  return {
    user,
    actorId: claimedActorId?.trim() || uid,
    role: actualRole,
    admin,
  }
}

const enforceTheoremWalletRole = (
  actor: { readonly user: RuntimeUser; readonly role: string },
  opts: { readonly theoremRole?: string | null; readonly theorem?: string | null; readonly module?: string | null; readonly productId?: string | null },
  action: SwarmRbacAction,
) => {
  const thKey = typeof opts.theorem === 'string' && opts.theorem.trim() ? opts.theorem.trim() : null
  const thMatch = thKey ? THEOREMS.find((t) => t.key === thKey) : undefined
  if (thKey && !thMatch) throw new Error('unknown-theorem-wallet-theorem')
  const roleKey = opts.theoremRole ?? opts.module ?? thMatch?.module ?? null
  if (!roleKey) return null
  const resolved = (customWalletRoleProvider?.resolveTheoremTeamRole ?? resolveCollabTheoremRole)(roleKey)
  if (!resolved) throw new Error('unknown-theorem-wallet-role')
  const targetModule = opts.module ?? thMatch?.module ?? resolved.module
  if (Array.isArray(actor.user.allowedModules) && actor.user.allowedModules.length > 0 && !actor.user.allowedModules.includes(targetModule)) {
    throw new Error('wallet-theorem-rbac-denied:role-theorem-scope-denied')
  }
  if (opts.productId && Array.isArray(actor.user.allowedProducts) && actor.user.allowedProducts.length > 0 && !actor.user.allowedProducts.includes(opts.productId)) {
    throw new Error('wallet-theorem-rbac-denied:role-theorem-scope-denied')
  }
  const scoped: ScopedSwarmRole[] = [{
    name: resolved.roleId,
    resourceType: 'products',
    resource: opts.productId ?? '*',
    allowedModules: resolved.allowedModules,
    allowedProducts: resolved.allowedProducts,
    theoremKey: thKey ?? undefined,
  }]
  const check = (customWalletRoleProvider?.checkSwarmRbac ?? fallbackCheckSwarmRbac)(
    scoped,
    'products',
    action,
    {
      theorem: thKey ?? resolved.skills[0]?.theoremKey,
      module: targetModule,
      productId: opts.productId ?? resolved.allowedProducts[0],
    },
    {
      id: actor.user.id ?? undefined,
      allowedModules: actor.user.allowedModules,
      allowedProducts: actor.user.allowedProducts,
    },
  )
  if (!check.allowed) {
    throw new Error(`wallet-theorem-rbac-denied:${check.reason}`)
  }
  return { resolved, check }
}

const authorizeWalletCollectionAccess = async (
  store: QfsInMemoryStore,
  config: SanitizedConfig,
  operation: 'read' | 'create' | 'update',
  ctx: WalletOperationContext,
  user: RuntimeUser,
  doc?: Record<string, unknown>,
): Promise<PayloadRequest> => {
  const walletsCol = config.collections.find((c) => c.slug === 'wallets')
  if (!walletsCol) throw new Error('missing-wallets-collection')
  const safeContext = { ...(ctx.context ?? {}), overrideAccess: false }
  const req = createRuntimePayloadRequest({
    user,
    context: safeContext,
    data: doc,
    operation,
    pathname: '/api/wallets',
    payload: { config },
  })
  const accessResult: AccessResult = await executePayloadAccess({
    access: walletsCol.access?.[operation],
    req,
    id: typeof doc?.id === 'string' ? doc.id : undefined,
    slug: 'wallets',
    data: doc,
    disableErrors: true,
  })
  if (accessResult === false) {
    throw new Error('wallet-access-denied')
  }
  if (doc && typeof accessResult === 'object' && !matchesWhere(doc, accessResult, user)) {
    throw new Error('wallet-access-denied')
  }
  if (!store.collections.has('wallets')) {
    store.collections.set('wallets', new Map())
  }
  return req
}

const getWalletsBucket = (store: QfsInMemoryStore): Map<string, QuantumWalletDoc> => {
  let bucket = store.collections.get('wallets') as Map<string, QuantumWalletDoc> | undefined
  if (!bucket) {
    bucket = new Map()
    store.collections.set('wallets', bucket as unknown as Map<string, Record<string, unknown>>)
  }
  return bucket
}

const saveWalletDoc = (store: QfsInMemoryStore, doc: QuantumWalletDoc): QuantumWalletDoc => {
  const bucket = getWalletsBucket(store)
  const existed = bucket.has(doc.id)
  bucket.set(doc.id, doc)
  recordQfsMutation(store, existed ? 'updateOne' : 'create', 'wallets', doc.id, doc)
  return doc
}

const computeBilling = (tokens: number, currency: WalletCurrency, commercial: boolean) => {
  const billing = (customWalletRoleProvider?.billQubits ?? computeBillQubits)(Math.max(TOKENS_PER_COIN, tokens), currency, commercial)
  const econ = (customWalletRoleProvider?.stripeUnitEconomics ?? fallbackStripeUnitEconomics)({
    amountMinor: Math.max(0, Math.round(billing.estimatedCost * 100)),
    currency,
  })
  return { billing, econ }
}

export const createQuantumWallet = async (
  input: WalletOperationContext & {
    readonly id?: string
    readonly title?: string
    readonly owner?: string
    readonly currency?: WalletCurrency
    readonly initialCoins?: number
    readonly theoremRole?: string
    readonly theorem?: string
    readonly module?: string
    readonly productId?: string
    readonly idempotencyKey?: string
    readonly commercial?: boolean
  },
) => {
  const store = input.store ?? createQfsInMemoryStore()
  const config = input.config ?? await buildQpuPayloadConfig({ store, origin: input.origin })
  const actor = resolveAuthenticatedWalletActor(input, input.owner)
  if (input.owner && input.owner !== actor.user.id && !actor.admin) {
    throw new Error('wallet-actor-spoofing-denied')
  }
  const theoremAuth = enforceTheoremWalletRole(actor, input, 'mutate')
  const ownerId = input.owner?.trim() || actor.actorId
  const initialCoins = input.initialCoins !== undefined ? assertNonNegativeInt(input.initialCoins, MAX_WALLET_COINS_PER_OP) : 0
  const clockObj = resolveAuthoritativeClock({
    trustedNowMs: input.trustedNowMs,
    clientInput: input.clientInput,
  })
  const currency = normalizeCurrency(input.currency)
  const reqTenant = typeof input.context?.tenant === 'string' && input.context.tenant.trim() ? input.context.tenant.trim() : null
  const activeTenant = resolveActiveTenant(actor.user, createRuntimePayloadRequest({ user: actor.user, context: input.context }))
  const userTenants = extractUserTenants(actor.user)
  if (reqTenant && !actor.admin && !userTenants.includes(reqTenant)) {
    throw new Error('wallet-tenant-mismatch')
  }
  const tenant = reqTenant ?? activeTenant
  const walletId = input.id?.trim() || uuid(canonicalText({ phase: 'qpu-wallet', ownerId, tenant, stampIso: clockObj.stampIso, tick: clockObj.monotonicTick }))
  const bucket = getWalletsBucket(store)
  if (bucket.has(walletId)) {
    throw new Error(`wallet-already-exists:${walletId}`)
  }

  const candidateDoc: Record<string, unknown> = {
    id: walletId,
    owner: ownerId,
    actor: actor.actorId,
    role: actor.role,
    tenant,
  }
  await authorizeWalletCollectionAccess(store, config, 'create', input, actor.user, candidateDoc)

  const idempKey = input.idempotencyKey?.trim() || uuid(canonicalText({ walletId, kind: 'genesis', initialCoins, stampIso: clockObj.stampIso }))
  const initialTokens = initialCoins * TOKENS_PER_COIN
  const minted = mintWalletCoins(walletId, initialCoins, 0, idempKey)
  const { billing, econ } = computeBilling(initialTokens, currency, input.commercial === true)

  const genesisBody: Omit<WalletLedgerEntry, 'entryHash'> = {
    index: 0,
    kind: 'genesis',
    walletId,
    actorId: actor.actorId,
    tenant,
    coinDelta: initialCoins,
    tokenDelta: initialTokens,
    balanceCoinsAfter: initialCoins,
    balanceTokensAfter: initialTokens,
    coins: minted.coins,
    idempotencyKey: idempKey,
    clockMs: clockObj.nowMs,
    stampIso: clockObj.stampIso,
    prevHash: WALLET_GENESIS_PREV_HASH,
    billingUuid: billing.uuid,
    netMinor: econ.netMinor,
  }
  const entryHash = hashWalletLedgerEntry(genesisBody)
  const genesisEntry: WalletLedgerEntry = { ...genesisBody, entryHash }

  const walletDoc: QuantumWalletDoc = {
    id: walletId,
    title: input.title?.trim() || `Wallet ${ownerId}`,
    owner: ownerId,
    actor: actor.actorId,
    role: actor.role,
    theoremRole: theoremAuth?.resolved.roleId ?? input.theoremRole ?? null,
    module: input.module ?? theoremAuth?.resolved.module ?? null,
    productId: input.productId ?? null,
    tenant,
    currency,
    coinBalance: initialCoins,
    tokenBalance: initialTokens,
    remainderTokens: 0,
    lockedCoins: 0,
    coins: minted.coins,
    idempotencyKeys: [idempKey],
    ledger: [genesisEntry],
    headHash: entryHash,
    lastClockMs: clockObj.nowMs,
    revoked: false,
    createdAt: clockObj.stampIso,
    updatedAt: clockObj.stampIso,
  }
  saveWalletDoc(store, walletDoc)
  const receipt = uuid(canonicalText({ op: 'create-wallet', walletId, headHash: entryHash }))
  return {
    ok: true as const,
    wallet: walletDoc,
    entry: genesisEntry,
    billing,
    unitEconomics: econ,
    rejectedClientClockOverrides: clockObj.rejectedClientClockOverrides,
    receipt,
    sealed: seal(receipt).valid,
  }
}

export const creditWalletCoins = async (
  input: WalletOperationContext & {
    readonly walletId: string
    readonly coinsAmount: number
    readonly idempotencyKey: string
    readonly actorId?: string
    readonly commercial?: boolean
  },
) => {
  const store = input.store ?? createQfsInMemoryStore()
  const config = input.config ?? await buildQpuPayloadConfig({ store, origin: input.origin })
  const actor = resolveAuthenticatedWalletActor(input, input.actorId)
  const amount = assertPositiveInt(input.coinsAmount, MAX_WALLET_COINS_PER_OP)
  const idempKey = input.idempotencyKey?.trim()
  if (!idempKey) throw new Error('missing-wallet-idempotency-key')

  const wallet = getWalletsBucket(store).get(input.walletId)
  if (!wallet) throw new Error(`wallet-not-found:${input.walletId}`)
  if (wallet.revoked) throw new Error('wallet-revoked')
  if (wallet.owner !== actor.user.id && !actor.admin) {
    throw new Error('wallet-actor-spoofing-denied')
  }
  await authorizeWalletCollectionAccess(store, config, 'update', input, actor.user, wallet as unknown as Record<string, unknown>)
  enforceTheoremWalletRole(actor, wallet, 'mutate')

  if (wallet.idempotencyKeys.includes(idempKey)) {
    throw new Error('duplicate-wallet-idempotency-key')
  }

  const clockObj = resolveAuthoritativeClock({
    trustedNowMs: input.trustedNowMs,
    clientInput: input.clientInput,
  })
  assertMonotonicQuantumTick(wallet.lastClockMs, clockObj.nowMs)

  const addedTokens = amount * TOKENS_PER_COIN
  const nextTokens = wallet.tokenBalance + addedTokens
  const nextCoins = Math.floor(nextTokens / TOKENS_PER_COIN)
  const nextRemainder = nextTokens % TOKENS_PER_COIN
  const minted = mintWalletCoins(wallet.id, amount, wallet.ledger.length, idempKey)
  const { billing, econ } = computeBilling(addedTokens, wallet.currency, input.commercial === true)

  const body: Omit<WalletLedgerEntry, 'entryHash'> = {
    index: wallet.ledger.length,
    kind: 'credit',
    walletId: wallet.id,
    actorId: actor.actorId,
    tenant: wallet.tenant,
    coinDelta: amount,
    tokenDelta: addedTokens,
    balanceCoinsAfter: nextCoins,
    balanceTokensAfter: nextTokens,
    coins: minted.coins,
    idempotencyKey: idempKey,
    clockMs: clockObj.nowMs,
    stampIso: clockObj.stampIso,
    prevHash: wallet.headHash,
    billingUuid: billing.uuid,
    netMinor: econ.netMinor,
  }
  const entryHash = hashWalletLedgerEntry(body)
  const entry: WalletLedgerEntry = { ...body, entryHash }
  const updated: QuantumWalletDoc = {
    ...wallet,
    coinBalance: nextCoins,
    tokenBalance: nextTokens,
    remainderTokens: nextRemainder,
    coins: [...wallet.coins, ...minted.coins],
    idempotencyKeys: [...wallet.idempotencyKeys, idempKey],
    ledger: [...wallet.ledger, entry],
    headHash: entryHash,
    lastClockMs: clockObj.nowMs,
    updatedAt: clockObj.stampIso,
  }
  saveWalletDoc(store, updated)
  const receipt = uuid(canonicalText({ op: 'credit-wallet', walletId: wallet.id, headHash: entryHash }))
  return {
    ok: true as const,
    wallet: updated,
    entry,
    billing,
    unitEconomics: econ,
    rejectedClientClockOverrides: clockObj.rejectedClientClockOverrides,
    receipt,
    sealed: seal(receipt).valid,
  }
}

export const debitWalletTokens = async (
  input: WalletOperationContext & {
    readonly walletId: string
    readonly tokensAmount: number
    readonly idempotencyKey: string
    readonly actorId?: string
    readonly commercial?: boolean
  },
) => {
  const store = input.store ?? createQfsInMemoryStore()
  const config = input.config ?? await buildQpuPayloadConfig({ store, origin: input.origin })
  const actor = resolveAuthenticatedWalletActor(input, input.actorId)
  const tokens = assertPositiveInt(input.tokensAmount, MAX_WALLET_COINS_PER_OP * TOKENS_PER_COIN)
  const idempKey = input.idempotencyKey?.trim()
  if (!idempKey) throw new Error('missing-wallet-idempotency-key')

  const wallet = getWalletsBucket(store).get(input.walletId)
  if (!wallet) throw new Error(`wallet-not-found:${input.walletId}`)
  if (wallet.revoked) throw new Error('wallet-revoked')
  if (wallet.owner !== actor.user.id && !actor.admin) {
    throw new Error('wallet-actor-spoofing-denied')
  }
  await authorizeWalletCollectionAccess(store, config, 'update', input, actor.user, wallet as unknown as Record<string, unknown>)
  enforceTheoremWalletRole(actor, wallet, 'execute')

  if (wallet.idempotencyKeys.includes(idempKey)) {
    throw new Error('duplicate-wallet-idempotency-key')
  }
  if (wallet.tokenBalance < tokens) {
    throw new Error('insufficient-wallet-balance')
  }

  const clockObj = resolveAuthoritativeClock({
    trustedNowMs: input.trustedNowMs,
    clientInput: input.clientInput,
  })
  assertMonotonicQuantumTick(wallet.lastClockMs, clockObj.nowMs)

  const nextTokens = wallet.tokenBalance - tokens
  const nextCoins = Math.floor(nextTokens / TOKENS_PER_COIN)
  const nextRemainder = nextTokens % TOKENS_PER_COIN
  const retiredCoinsCount = Math.max(0, wallet.coinBalance - nextCoins)
  const remainingCoins = retiredCoinsCount > 0 ? wallet.coins.slice(0, Math.max(0, wallet.coins.length - retiredCoinsCount)) : wallet.coins
  const spentCoins = retiredCoinsCount > 0 ? wallet.coins.slice(Math.max(0, wallet.coins.length - retiredCoinsCount)) : []
  const { billing, econ } = computeBilling(tokens, wallet.currency, input.commercial === true)

  const body: Omit<WalletLedgerEntry, 'entryHash'> = {
    index: wallet.ledger.length,
    kind: 'debit',
    walletId: wallet.id,
    actorId: actor.actorId,
    tenant: wallet.tenant,
    coinDelta: -retiredCoinsCount,
    tokenDelta: -tokens,
    balanceCoinsAfter: nextCoins,
    balanceTokensAfter: nextTokens,
    coins: spentCoins,
    idempotencyKey: idempKey,
    clockMs: clockObj.nowMs,
    stampIso: clockObj.stampIso,
    prevHash: wallet.headHash,
    billingUuid: billing.uuid,
    netMinor: econ.netMinor,
  }
  const entryHash = hashWalletLedgerEntry(body)
  const entry: WalletLedgerEntry = { ...body, entryHash }
  const updated: QuantumWalletDoc = {
    ...wallet,
    coinBalance: nextCoins,
    tokenBalance: nextTokens,
    remainderTokens: nextRemainder,
    coins: remainingCoins,
    idempotencyKeys: [...wallet.idempotencyKeys, idempKey],
    ledger: [...wallet.ledger, entry],
    headHash: entryHash,
    lastClockMs: clockObj.nowMs,
    updatedAt: clockObj.stampIso,
  }
  saveWalletDoc(store, updated)
  const receipt = uuid(canonicalText({ op: 'debit-wallet', walletId: wallet.id, headHash: entryHash }))
  return {
    ok: true as const,
    wallet: updated,
    entry,
    billing,
    unitEconomics: econ,
    rejectedClientClockOverrides: clockObj.rejectedClientClockOverrides,
    receipt,
    sealed: seal(receipt).valid,
  }
}

export const transferWalletCoins = async (
  input: WalletOperationContext & {
    readonly fromWalletId: string
    readonly toWalletId: string
    readonly coinsAmount: number
    readonly idempotencyKey: string
    readonly actorId?: string
    readonly commercial?: boolean
  },
) => {
  const store = input.store ?? createQfsInMemoryStore()
  const config = input.config ?? await buildQpuPayloadConfig({ store, origin: input.origin })
  const actor = resolveAuthenticatedWalletActor(input, input.actorId)
  const amount = assertPositiveInt(input.coinsAmount, MAX_WALLET_COINS_PER_OP)
  const idempKey = input.idempotencyKey?.trim()
  if (!idempKey) throw new Error('missing-wallet-idempotency-key')
  if (input.fromWalletId === input.toWalletId) throw new Error('wallet-self-transfer-forbidden')

  const bucket = getWalletsBucket(store)
  const fromWallet = bucket.get(input.fromWalletId)
  const toWallet = bucket.get(input.toWalletId)
  if (!fromWallet) throw new Error(`wallet-not-found:${input.fromWalletId}`)
  if (!toWallet) throw new Error(`wallet-not-found:${input.toWalletId}`)
  if (fromWallet.revoked || toWallet.revoked) throw new Error('wallet-revoked')
  if (fromWallet.tenant !== toWallet.tenant) throw new Error('wallet-cross-tenant-transfer-denied')
  if (fromWallet.owner !== actor.user.id && !actor.admin) {
    throw new Error('wallet-actor-spoofing-denied')
  }

  await authorizeWalletCollectionAccess(store, config, 'update', input, actor.user, fromWallet as unknown as Record<string, unknown>)
  enforceTheoremWalletRole(actor, fromWallet, 'execute')

  if (fromWallet.idempotencyKeys.includes(idempKey) || toWallet.idempotencyKeys.includes(idempKey)) {
    throw new Error('duplicate-wallet-idempotency-key')
  }
  const transferTokens = amount * TOKENS_PER_COIN
  if (fromWallet.tokenBalance < transferTokens || fromWallet.coinBalance < amount) {
    throw new Error('insufficient-wallet-balance')
  }

  const clockObj = resolveAuthoritativeClock({
    trustedNowMs: input.trustedNowMs,
    clientInput: input.clientInput,
  })
  assertMonotonicQuantumTick(fromWallet.lastClockMs, clockObj.nowMs)
  assertMonotonicQuantumTick(toWallet.lastClockMs, clockObj.nowMs)

  const movedCoins = fromWallet.coins.length >= amount
    ? fromWallet.coins.slice(fromWallet.coins.length - amount)
    : mintWalletCoins(fromWallet.id, amount, fromWallet.ledger.length, idempKey).coins
  const remainingFromCoins = fromWallet.coins.length >= amount
    ? fromWallet.coins.slice(0, fromWallet.coins.length - amount)
    : []
  const { billing, econ } = computeBilling(transferTokens, fromWallet.currency, input.commercial === true)

  const fromTokensAfter = fromWallet.tokenBalance - transferTokens
  const toTokensAfter = toWallet.tokenBalance + transferTokens

  const outBody: Omit<WalletLedgerEntry, 'entryHash'> = {
    index: fromWallet.ledger.length,
    kind: 'transfer-out',
    walletId: fromWallet.id,
    actorId: actor.actorId,
    tenant: fromWallet.tenant,
    coinDelta: -amount,
    tokenDelta: -transferTokens,
    balanceCoinsAfter: Math.floor(fromTokensAfter / TOKENS_PER_COIN),
    balanceTokensAfter: fromTokensAfter,
    coins: movedCoins,
    idempotencyKey: idempKey,
    clockMs: clockObj.nowMs,
    stampIso: clockObj.stampIso,
    prevHash: fromWallet.headHash,
    billingUuid: billing.uuid,
    netMinor: econ.netMinor,
  }
  const outHash = hashWalletLedgerEntry(outBody)
  const outEntry: WalletLedgerEntry = { ...outBody, entryHash: outHash }

  const inBody: Omit<WalletLedgerEntry, 'entryHash'> = {
    index: toWallet.ledger.length,
    kind: 'transfer-in',
    walletId: toWallet.id,
    actorId: actor.actorId,
    tenant: toWallet.tenant,
    coinDelta: amount,
    tokenDelta: transferTokens,
    balanceCoinsAfter: Math.floor(toTokensAfter / TOKENS_PER_COIN),
    balanceTokensAfter: toTokensAfter,
    coins: movedCoins,
    idempotencyKey: idempKey,
    clockMs: clockObj.nowMs,
    stampIso: clockObj.stampIso,
    prevHash: toWallet.headHash,
    billingUuid: billing.uuid,
    netMinor: econ.netMinor,
  }
  const inHash = hashWalletLedgerEntry(inBody)
  const inEntry: WalletLedgerEntry = { ...inBody, entryHash: inHash }

  const updatedFrom: QuantumWalletDoc = {
    ...fromWallet,
    coinBalance: Math.floor(fromTokensAfter / TOKENS_PER_COIN),
    tokenBalance: fromTokensAfter,
    remainderTokens: fromTokensAfter % TOKENS_PER_COIN,
    coins: remainingFromCoins,
    idempotencyKeys: [...fromWallet.idempotencyKeys, idempKey],
    ledger: [...fromWallet.ledger, outEntry],
    headHash: outHash,
    lastClockMs: clockObj.nowMs,
    updatedAt: clockObj.stampIso,
  }
  const updatedTo: QuantumWalletDoc = {
    ...toWallet,
    coinBalance: Math.floor(toTokensAfter / TOKENS_PER_COIN),
    tokenBalance: toTokensAfter,
    remainderTokens: toTokensAfter % TOKENS_PER_COIN,
    coins: [...toWallet.coins, ...movedCoins],
    idempotencyKeys: [...toWallet.idempotencyKeys, idempKey],
    ledger: [...toWallet.ledger, inEntry],
    headHash: inHash,
    lastClockMs: clockObj.nowMs,
    updatedAt: clockObj.stampIso,
  }
  saveWalletDoc(store, updatedFrom)
  saveWalletDoc(store, updatedTo)
  const receipt = uuid(canonicalText({ op: 'transfer-wallet', from: fromWallet.id, to: toWallet.id, outHash, inHash }))
  return {
    ok: true as const,
    fromWallet: updatedFrom,
    toWallet: updatedTo,
    outEntry,
    inEntry,
    billing,
    unitEconomics: econ,
    rejectedClientClockOverrides: clockObj.rejectedClientClockOverrides,
    receipt,
    sealed: seal(receipt).valid,
  }
}

export const getWalletBalance = async (
  input: WalletOperationContext & { readonly walletId: string; readonly commercial?: boolean },
) => {
  const store = input.store ?? createQfsInMemoryStore()
  const config = input.config ?? await buildQpuPayloadConfig({ store, origin: input.origin })
  const actor = resolveAuthenticatedWalletActor(input)
  const wallet = getWalletsBucket(store).get(input.walletId)
  if (!wallet) throw new Error(`wallet-not-found:${input.walletId}`)
  if (wallet.owner !== actor.user.id && !actor.admin) {
    throw new Error('wallet-access-denied')
  }
  await authorizeWalletCollectionAccess(store, config, 'read', input, actor.user, wallet as unknown as Record<string, unknown>)
  const clockObj = resolveAuthoritativeClock({
    trustedNowMs: input.trustedNowMs,
    clientInput: input.clientInput,
  })
  const { billing, econ } = computeBilling(wallet.tokenBalance, wallet.currency, input.commercial === true)
  const receipt = uuid(canonicalText({ op: 'balance', walletId: wallet.id, headHash: wallet.headHash, tokenBalance: wallet.tokenBalance }))
  return {
    ok: true as const,
    walletId: wallet.id,
    owner: wallet.owner,
    tenant: wallet.tenant,
    currency: wallet.currency,
    coinBalance: wallet.coinBalance,
    tokenBalance: wallet.tokenBalance,
    remainderTokens: wallet.remainderTokens,
    tokensPerCoin: TOKENS_PER_COIN,
    sealedCoinsCount: wallet.coins.length,
    headHash: wallet.headHash,
    lastClockMs: wallet.lastClockMs,
    stampIso: clockObj.stampIso,
    rejectedClientClockOverrides: clockObj.rejectedClientClockOverrides,
    billing,
    unitEconomics: econ,
    receipt,
    sealed: seal(receipt).valid,
  }
}

export const reconcileWalletLedger = async (
  input: WalletOperationContext & { readonly walletId: string },
) => {
  const store = input.store ?? createQfsInMemoryStore()
  const config = input.config ?? await buildQpuPayloadConfig({ store, origin: input.origin })
  const actor = resolveAuthenticatedWalletActor(input)
  const wallet = getWalletsBucket(store).get(input.walletId)
  if (!wallet) throw new Error(`wallet-not-found:${input.walletId}`)
  if (wallet.owner !== actor.user.id && !actor.admin) {
    throw new Error('wallet-access-denied')
  }
  await authorizeWalletCollectionAccess(store, config, 'read', input, actor.user, wallet as unknown as Record<string, unknown>)

  const violations: string[] = []
  const seenKeys = new Set<string>()
  let expectedPrev = WALLET_GENESIS_PREV_HASH
  let runningTokens = 0
  let prevClock = -1

  for (let i = 0; i < wallet.ledger.length; i += 1) {
    const entry = wallet.ledger[i]!
    if (entry.index !== i) violations.push(`index-mismatch:${i}`)
    if (entry.prevHash !== expectedPrev) violations.push(`prev-hash-mismatch:${i}`)
    const { entryHash, ...rest } = entry
    if (hashWalletLedgerEntry(rest) !== entryHash) violations.push(`entry-hash-mismatch:${i}`)
    if (prevClock >= 0 && entry.clockMs < prevClock) violations.push(`non-monotonic-ledger-clock:${i}`)
    if (seenKeys.has(entry.idempotencyKey)) violations.push(`duplicate-idempotency:${i}`)
    for (const c of entry.coins) {
      if (!seal(c).valid) violations.push(`unsealed-coin:${i}`)
    }
    seenKeys.add(entry.idempotencyKey)
    runningTokens += entry.tokenDelta
    if (runningTokens < 0 || entry.balanceTokensAfter !== runningTokens) {
      violations.push(`balance-conservation-mismatch:${i}`)
    }
    expectedPrev = entryHash
    prevClock = entry.clockMs
  }

  if (wallet.headHash !== expectedPrev) violations.push('head-hash-mismatch')
  if (wallet.tokenBalance !== runningTokens) violations.push('final-token-balance-mismatch')
  if (wallet.coinBalance !== Math.floor(wallet.tokenBalance / TOKENS_PER_COIN)) violations.push('final-coin-balance-mismatch')
  if (wallet.remainderTokens !== wallet.tokenBalance % TOKENS_PER_COIN) violations.push('final-remainder-mismatch')

  const valid = violations.length === 0
  const receipt = uuid(canonicalText({ op: 'reconcile', walletId: wallet.id, valid, headHash: wallet.headHash, entries: wallet.ledger.length }))
  return {
    ok: valid,
    valid,
    walletId: wallet.id,
    entriesChecked: wallet.ledger.length,
    coinBalance: wallet.coinBalance,
    tokenBalance: wallet.tokenBalance,
    remainderTokens: wallet.remainderTokens,
    expectedTokenBalance: runningTokens,
    headHash: wallet.headHash,
    violations,
    receipt,
    sealed: seal(receipt).valid,
  }
}

export const HARDWARE_LANE_TOKEN_COSTS: Readonly<Record<QpuHardwareLaneId, number>> = {
  'qpu-willow': TOKENS_PER_COIN,
  'gpu-webgpu': 4,
  'tpu-workers-ai': 8,
  'npu-tpm-nv': 6,
  'wasm-simd': 2,
  'cpu-node': 1,
} as const

export const billHardwareComputeLane = async (
  input: WalletOperationContext & {
    readonly walletId: string
    readonly laneId: QpuHardwareLaneId
    readonly units?: number
    readonly idempotencyKey?: string
    readonly actorId?: string
    readonly receiptId?: string
    readonly trustedNowMs?: number
    readonly clientInput?: Record<string, unknown>
  },
) => {
  const rawUnits = Number(input.units ?? 1)
  const units = Number.isFinite(rawUnits) && rawUnits >= 1 ? Math.trunc(rawUnits) : 1
  const perOp = HARDWARE_LANE_TOKEN_COSTS[input.laneId]
  if (!perOp) throw new Error(`unknown-hardware-lane:${input.laneId}`)
  const tokensAmount = perOp * units
  const debited = await debitWalletTokens({
    ...input,
    tokensAmount,
    idempotencyKey: input.idempotencyKey ?? uuid(canonicalText({ walletId: input.walletId, laneId: input.laneId, units, receiptId: input.receiptId ?? 'auto' })),
  })
  return {
    ...debited,
    laneId: input.laneId,
    units,
    tokenCost: tokensAmount,
    coinCost: tokensAmount / TOKENS_PER_COIN,
  }
}
