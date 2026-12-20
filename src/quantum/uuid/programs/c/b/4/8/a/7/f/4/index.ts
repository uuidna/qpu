// Payload MCP RBAC for every API and every MCP. A read is anyone's, a create is an editor or a writer, an update or a delete
// is manage (tenant-admin, admin). The decision is getAccess, the same CanCanCan table the MCP plugin asks first.
import { isProtectedTestInteger } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { authorizeTeamTestIntegerFactoring, isVerifiedSystemKernelToken, type TeamFactorAuthInput } from '../../../../../../../../sdk/payload/runtime/index.ts'
import { BATCH_ACTIONS, OPERATIONS } from '../../../../../../../../d/3/4/e/6/b/9/a/index.ts'
import { getAccess, type Ability } from '../../../../../../../3/d/1/3/3/a/8/index.ts'

const ROLES = ['viewer', 'reader', 'editor', 'writer', 'tenant-admin', 'admin'] as const
const ABILITIES: Ability[] = (['apis', 'mcps'] as const).flatMap((subject) => [
  { role: 'viewer', can: ['read'], subject },
  { role: 'reader', can: ['read'], subject },
  { role: 'editor', can: ['read', 'create'], subject },
  { role: 'writer', can: ['read', 'create'], subject },
  { role: 'tenant-admin', can: ['manage'], subject },
  { role: 'admin', can: ['manage'], subject },
])

const actionOfCall = (method: string): (typeof OPERATIONS)[number] => {
  const m = method.toLowerCase()
  if (m === 'get' || m === 'head' || m === 'tools/list' || m === 'resources/read' || m === 'resources/list' || m === 'ping') return 'read'
  if (m === 'put' || m === 'patch') return 'update'
  return m === 'delete' ? 'delete' : 'create'
}

export type PayloadRbacContext = {
  readonly params?: unknown
  readonly toolName?: string
  readonly args?: unknown
  readonly trustedAuth?: TeamFactorAuthInput | null
  readonly untrustedRoleClaim?: boolean
}

const isObjectRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

export const stripClientQpuAuth = (value: unknown, depth = 0): unknown => {
  if (depth > 8 || value === null || typeof value !== 'object') return value
  if (Array.isArray(value)) return value.map((v) => stripClientQpuAuth(v, depth + 1))
  const obj = value as Record<string, unknown>
  let changed = '__qpuAuth' in obj
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(obj)) {
    if (k === '__qpuAuth') continue
    const next = stripClientQpuAuth(v, depth + 1)
    if (next !== v) changed = true
    out[k] = next
  }
  return changed ? out : value
}

export const containsAlgorithmFactorTestInteger = (v: unknown, depth = 0): boolean => {
  if (depth > 6 || v === null || v === undefined) return false
  if (typeof v === 'string') return v.includes('algorithm-factor-test-integer')
  if (Array.isArray(v)) return v.some((x) => containsAlgorithmFactorTestInteger(x, depth + 1))
  if (isObjectRecord(v)) return Object.values(v).some((x) => containsAlgorithmFactorTestInteger(x, depth + 1))
  return false
}

const TEXTBOOK_FACTOR_SCRIPTS = new Set(['factorChain', 'factors', 'factorsIndex', 'status', 'outputs'])
const READONLY_TEXTBOOK_SCRIPTS = new Set([
  'disclosure',
  'moduleTex',
  'theoremsIndex',
  'blueprint',
  'clayContent',
  'proseLinks',
  'textbookLean',
  'skills',
  'eslintOptions',
  'payloadSkill',
  'payloadDocs',
  'shadcn',
  'claims',
  'kernelBindings',
  'programReceipts',
])

const isTextbookProtectedScriptOp = (args: unknown): boolean => {
  if (!isObjectRecord(args)) return isProtectedTestInteger(args) || containsAlgorithmFactorTestInteger(args)
  if (args.reuse === 'algorithm-factor-test-integer') return true
  const scripts = args.scripts
  if (isObjectRecord(scripts)) {
    const keys = Object.keys(scripts)
    if (keys.some((k) => TEXTBOOK_FACTOR_SCRIPTS.has(k) && scripts[k] !== undefined)) return true
    if (keys.length > 0 && keys.every((k) => READONLY_TEXTBOOK_SCRIPTS.has(k)) && args.reuse === undefined) return false
  }
  return isProtectedTestInteger(args) || containsAlgorithmFactorTestInteger(args)
}

const FACTOR_TOOL_ACTIONS = new Set([
  'factor',
  'shor',
  'method',
  'pasteInteger',
  'observe',
  'witness',
  'order',
  'primality',
  'testPrimality',
  'reduce',
  'shorReduction',
  'listFactors',
  'orderFinding',
  'orderWitness',
  'pollardRho',
  'pollardPm1',
  'ecm',
  'impossible',
  'decode',
  'decodeImpossible',
])

export const isProtectedTestIntegerMcpOp = (ctx?: PayloadRbacContext): boolean => {
  if (!ctx) return false
  const paramsObj = isObjectRecord(ctx.params) ? ctx.params : undefined
  const toolName = ctx.toolName ?? (typeof paramsObj?.name === 'string' ? paramsObj.name : undefined)
  if (toolName === 'fold') return false
  const args = ctx.args ?? paramsObj?.arguments ?? ctx.params
  if (toolName === 'textbook') return isTextbookProtectedScriptOp(args)
  if (toolName === 'match') return isProtectedTestInteger(args) || containsAlgorithmFactorTestInteger(args)
  if (toolName === 'algorithm') {
    const argName = isObjectRecord(args) && typeof args.name === 'string' ? args.name : undefined
    if (argName !== undefined && !FACTOR_TOOL_ACTIONS.has(argName)) return containsAlgorithmFactorTestInteger(args)
    return isProtectedTestInteger(args) || containsAlgorithmFactorTestInteger(args)
  }
  if (toolName === 'lean' || toolName === 'prover') return isProtectedTestInteger(args) || containsAlgorithmFactorTestInteger(args)
  if (toolName === 'repository') return isObjectRecord(args) && args.releasable === true
  if (toolName !== undefined) return false
  return isProtectedTestInteger(args) || isTextbookProtectedScriptOp(args)
}

/** A worked example as the MCP gate sees its call: team-gated when the gate holds it (the test integers, the release verdict), public otherwise. */
export const isProtectedExample = (e: { tool: string; arguments: unknown }): boolean => isProtectedTestIntegerMcpOp({ toolName: e.tool, args: e.arguments })

const READ_ONLY_ROLES = new Set(['viewer', 'reader'])

const verifiedRoleOfTrustedAuth = (auth?: TeamFactorAuthInput | null): string | undefined => {
  if (!auth) return undefined
  if (auth.overrideAccess === true && isVerifiedSystemKernelToken(auth.systemKernelToken)) return 'admin'
  if (isVerifiedSystemKernelToken(auth.systemKernelToken)) return 'admin'
  if (auth.user && typeof auth.user.id === 'string' && auth.user.id.trim().length > 0 && typeof auth.user.role === 'string' && (ROLES as readonly string[]).includes(auth.user.role)) {
    return auth.user.role
  }
  const teamAuth = authorizeTeamTestIntegerFactoring(auth)
  if (teamAuth.allowed) {
    if (teamAuth.teamRole === 'tenant-admin' || teamAuth.teamRole === 'admin') return teamAuth.teamRole
    return 'writer'
  }
  return undefined
}

const roleForCall = (action: (typeof OPERATIONS)[number], claimed?: string, ctx?: PayloadRbacContext): string => {
  if (ctx && isProtectedTestIntegerMcpOp(ctx)) {
    const teamAuth = authorizeTeamTestIntegerFactoring(ctx.trustedAuth ?? undefined)
    if (teamAuth.allowed) return verifiedRoleOfTrustedAuth(ctx.trustedAuth) ?? 'writer'
    return 'viewer'
  }
  const verifiedRole = verifiedRoleOfTrustedAuth(ctx?.trustedAuth)
  if (verifiedRole) {
    if (claimed && READ_ONLY_ROLES.has(claimed)) return claimed
    return verifiedRole
  }
  const untrusted = Boolean(ctx?.untrustedRoleClaim) || (ctx?.params !== undefined && !ctx?.trustedAuth)
  if (untrusted) {
    if (claimed && READ_ONLY_ROLES.has(claimed)) return claimed
    if (action === 'read') return 'reader'
    if (action === 'create') return 'writer'
    return 'viewer'
  }
  return claimed ?? (action === 'read' ? 'reader' : action === 'create' ? 'writer' : 'admin')
}

export const decideApiMcp = (subject: 'apis' | 'mcps', action: string, role: string, ctx?: PayloadRbacContext): boolean => {
  if (ctx && isProtectedTestIntegerMcpOp(ctx) && !authorizeTeamTestIntegerFactoring(ctx.trustedAuth ?? undefined).allowed) return false
  if (!(ROLES as readonly string[]).includes(role)) return false
  return getAccess(ABILITIES, [{ name: role }], subject, action) === true
}

export const rbac = (subject: 'apis' | 'mcps', method: string, claimed?: string, ctx?: PayloadRbacContext) => {
  const action = actionOfCall(method)
  const role = roleForCall(action, claimed, ctx)
  return { subject, action, role, access: decideApiMcp(subject, action, role, ctx), managedBy: 'payload-mcp' as const }
}

const fillGrant = (subject: 'apis' | 'mcps') => Object.fromEntries(ROLES.map((role) => [role, { ...Object.fromEntries(OPERATIONS.map((op) => [op, decideApiMcp(subject, op, role)])), batch: Object.fromEntries(BATCH_ACTIONS.map((b) => [b.action, decideApiMcp(subject, b.action, role)])) }]))
const GRANTS: { apis?: ReturnType<typeof fillGrant>; mcps?: ReturnType<typeof fillGrant> } = {}
export const grant = (subject: 'apis' | 'mcps') => GRANTS[subject] ??= fillGrant(subject)


/** One call, asked of the one Payload RBAC MCP before any other host. A known URL is a door. The mcps grant decides the method. */
export const askPayloadRbac = (hosts: readonly { name: string; url: string }[], target: string, method: string, claimed?: string, ctx?: PayloadRbacContext) => {
  const door = hosts.find((row) => row.url === target || row.name === target) ?? null
  const decision = rbac('mcps', method, claimed, ctx)
  return {
    server: 'payload-rbac' as const, one: true as const, first: true as const, managedBy: 'payload-mcp' as const,
    host: door?.url ?? null, door: door?.name ?? null, found: door !== null,
    subject: decision.subject, action: decision.action, role: decision.role, access: decision.access,
  }
}

/** Every named MCP host as a door of the one Payload RBAC MCP. The grant is the mcps grant. A call is allowed when that grant allows it. */
export const payloadRbacMcp = (hosts: readonly { name: string; url: string }[]) => {
  const doors = hosts.map((host) => ({ name: host.name, url: host.url, server: 'payload-rbac' as const, subject: 'mcps' as const, rbac: rbac('mcps', 'tools/list') }))
  const urls = new Set(doors.map((door) => door.url))
  return {
    server: 'payload-rbac' as const, one: true as const, managedBy: 'payload-mcp' as const, subject: 'mcps' as const,
    grant: grant('mcps'), hosts: doors.length, doors,
    merged: doors.length > 0 && urls.size === doors.length && doors.every((door) => door.rbac.managedBy === 'payload-mcp' && door.rbac.subject === 'mcps' && door.rbac.access),
  }
}
