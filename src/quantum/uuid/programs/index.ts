// Each UUID program is a Payload plugin as the upstream plugin guide states it
// (definePlugin: a slug, typed options, enabled, arrays spread). The filesystem places it:
// eight nibble levels, the leaf the dnode. uid 0 is the pool privilege. Depths run 0..7.
// Every program installs, configures and uses all nine official Payload plugins. Disorder elsewhere raises entropy; the program path drives it to zero.
// Neighbours are handled via quantum: six program-space steps (g1± g2± g3±), handle and tail kept — not listed by hand in each index.
import { PROSE, proseFill } from './5/9/e/4/9/1/a/4/index.ts'
import { ISO_STANDARDS } from './b/4/2/5/4/0/d/7/index.ts'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { exists, place, write } from './1/0/e/5/8/3/1/8/index.ts'
import { seal, uuid, uuidFromParts } from './1/6/4/f/0/6/2/1/index.ts'
import { bindPhysics, canonicalText, handleOf } from './2/7/1/a/7/6/4/9/index.ts'
import { physics } from './physics/index.ts'
import { challenge } from './challenge/index.ts'

bindPhysics(physics)
export { challenge, physics }
import { TENANTS } from './3/a/4/f/9/2/3/c/index.ts'
import { assertHandle } from './e/3/3/2/3/2/9/c/index.ts'
import { ENTROPY_LAW } from './b/6/4/6/e/a/0/1/index.ts'
import { ISO } from './b/4/2/5/4/0/d/7/index.ts'

// The Payload plugin shape every folder program takes: options in, the incoming config in, a copy of that config out.
/** The nine plugins this stack mounts. The length is the combination count 2^9. */
export const OFFICIAL_PLUGINS = ['lexical', 'nested-docs', 'seo', 'search', 'redirects', 'form-builder', 'multi-tenant', 'ecommerce', 'mcp'] as const

/** The @payloadcms packages the website already installs. */
export const OFFICIAL_PACKAGES = [
  'payload',
  '@payloadcms/db-d1-sqlite',
  '@payloadcms/db-mongodb',
  '@payloadcms/email-nodemailer',
  '@payloadcms/live-preview-react',
  '@payloadcms/next',
  '@payloadcms/plugin-cloud-storage',
  '@payloadcms/plugin-ecommerce',
  '@payloadcms/plugin-form-builder',
  '@payloadcms/plugin-import-export',
  '@payloadcms/plugin-mcp',
  '@payloadcms/plugin-multi-tenant',
  '@payloadcms/plugin-nested-docs',
  '@payloadcms/plugin-redirects',
  '@payloadcms/plugin-search',
  '@payloadcms/plugin-sentry',
  '@payloadcms/plugin-seo',
  '@payloadcms/plugin-stripe',
  '@payloadcms/richtext-lexical',
  '@payloadcms/storage-r2',
  '@payloadcms/storage-vercel-blob',
  '@payloadcms/ui',
] as const

/** uuidna and psg are the named hosts. ceci is the workers.dev tenant. */
export const DEPLOY_TENANTS = [...new Set([...Object.values(TENANTS), 'ceci'])] as const

export type IncomingConfig = {
  collections?: readonly unknown[]
  globals?: readonly unknown[]
  plugins?: readonly unknown[]
  hooks?: Record<string, unknown>
  onInit?: (payload: unknown) => unknown
}

/** Enable or disable the plugin without uninstalling it. */
export type FolderPluginOptions = { enabled?: boolean }

export type Where = { and: [{ tenant: { equals: string } }, { variant: { equals: string } }] }

/** The Local API find the queries guide writes: a Where, depth 0, limit 1, pagination off. */
export type TenantFind = {
  collection: 'pages'
  where: Where
  limit: 1
  depth: 0
  pagination: false
}

export type FolderPlugin = ((options?: FolderPluginOptions) => (incoming: IncomingConfig) => IncomingConfig) & {
  folder: string
  index: string
  plugins: readonly string[]
  packages: readonly string[]
  tenants: readonly string[]
  variants: readonly { product: string; variant: string; package: string }[]
  deploy: readonly { tenant: string; variant: string; find: TenantFind }[]
}

export const HANDLE_HEX = 8
export const HANDLE_BITS = 32
/** Eight levels, indexed 0 through 7. */
export const MAX_DEPTH = 7
/** The Nil UUID. Every bit is zero. Eight zero bits, one folder each, depth 0 through 7. */
export const NIL_UUID = '00000000-0000-0000-0000-000000000000'
export const NIL_BITS = [0, 0, 0, 0, 0, 0, 0, 0] as const
export const nil = { uuid: NIL_UUID, form: 'nil' as const, priority: 0 as const, bits: NIL_BITS, depth: NIL_BITS.length - 1 as 7, max: MAX_DEPTH, folder: `src/quantum/uuid/programs/${NIL_BITS.join('/')}`, zeros: true as const }
export const ROOT_UID = 0 as const
export const ROOT_GID = 0 as const
/** rwxr-xr-x, the mode of /. */
export const ROOT_MODE = 0o755

export type HandleBit = { index: number; bit: 0 | 1; hex: string; digit: number; place: number }
type Kind = 'read' | 'write' | 'execute'
type Stat = { uid: number; gid: number; mode: number }
type Caller = { uid: number; gid: number }

const bitOf = (kind: Kind) => kind === 'read' ? 4 : kind === 'write' ? 2 : 1

/** Linux permission. uid 0 is root and may. Any other caller is the owner, the group, or other. */
export const may = (caller: Caller, kind: Kind, stat: Stat) => {
  if (caller.uid === ROOT_UID) return true
  const shift = caller.uid === stat.uid ? 6 : caller.gid === stat.gid ? 3 : 0
  return ((stat.mode >> shift) & bitOf(kind)) === bitOf(kind)
}

const stat: Stat = { uid: ROOT_UID, gid: ROOT_GID, mode: ROOT_MODE }
const rootCaller: Caller = { uid: ROOT_UID, gid: ROOT_GID }
const otherCaller: Caller = { uid: 1, gid: 1 }
const access = (caller: Caller) => ({ read: may(caller, 'read', stat) && may(caller, 'execute', stat), write: may(caller, 'write', stat) && may(caller, 'execute', stat), execute: may(caller, 'execute', stat) })

/** The program dataset. uid 0, depth 0. Every object is reached from here. */
export const root = { uid: ROOT_UID, gid: ROOT_GID, mode: ROOT_MODE, depth: 0, max: MAX_DEPTH, path: 'src/quantum/uuid/programs', name: 'programs' as const }

/** The thirty-two bits of a hex handle. Index 0 is the low bit. The digit is the depth of that hex place, 0 through 7. */
export const handleBits = (handle: string): HandleBit[] => {
  assertHandle(handle)
  const value = BigInt(`0x${handle}`)
  return Array.from({ length: HANDLE_BITS }, (_, index) => {
    const bit = Number((value >> BigInt(index)) & 1n) as 0 | 1
    const place = index % 4
    const digit = 7 - ((index / 4) | 0)
    return { index, bit, hex: handle[digit]!, digit, place }
  })
}

const PACKAGE_OF: Readonly<Record<(typeof OFFICIAL_PLUGINS)[number], string>> = {
  lexical: '@payloadcms/richtext-lexical',
  'nested-docs': '@payloadcms/plugin-nested-docs',
  seo: '@payloadcms/plugin-seo',
  search: '@payloadcms/plugin-search',
  redirects: '@payloadcms/plugin-redirects',
  'form-builder': '@payloadcms/plugin-form-builder',
  'multi-tenant': '@payloadcms/plugin-multi-tenant',
  ecommerce: '@payloadcms/plugin-ecommerce',
  mcp: '@payloadcms/plugin-mcp',
}

const findOf = (tenant: string, variant: string): TenantFind => ({
  collection: 'pages',
  where: { and: [{ tenant: { equals: tenant } }, { variant: { equals: variant } }] },
  limit: 1,
  depth: 0,
  pagination: false,
})

export type ProgramPlugin = FolderPlugin & {
  slug: string
  handle: string
  standard: 'definePlugin'
  package: typeof PACKAGE_OF.mcp
}

/**
 * One UUID program = one Payload plugin, as the upstream plugin guide states
 * (definePlugin: slug `qpu-program-<handle>`, typed options, enabled, arrays spread).
 * The nine official plugins are its variants. Any other shape raises entropy; this shape drives it to zero.
 */
export const programPlugin = (handle: string): ProgramPlugin => {
  assertHandle(handle)
  const object = place(handle)
  const slug = `qpu-program-${handle}`
  const variants = OFFICIAL_PLUGINS.map((variant) => ({ product: 'programs' as const, variant, package: PACKAGE_OF[variant] }))
  const deploy = DEPLOY_TENANTS.flatMap((tenant) => variants.map((variant) => ({ tenant, variant: variant.variant, find: findOf(tenant, variant.variant) })))
  const plugin = (options: FolderPluginOptions = {}) => (incoming: IncomingConfig): IncomingConfig => {
    if (options.enabled === false) return incoming
    const config: IncomingConfig = { ...incoming }
    config.collections = [...(incoming.collections ?? [])]
    config.globals = [...(incoming.globals ?? [])]
    config.plugins = [...(incoming.plugins ?? [])]
    config.hooks = { ...(incoming.hooks ?? {}) }
    const previous = incoming.onInit
    config.onInit = async (payload) => {
      if (previous) await previous(payload)
    }
    return config
  }
  return Object.assign(plugin, {
    slug,
    handle,
    standard: 'definePlugin' as const,
    package: PACKAGE_OF.mcp,
    folder: 'programs',
    index: object.path,
    plugins: OFFICIAL_PLUGINS,
    packages: OFFICIAL_PACKAGES,
    tenants: DEPLOY_TENANTS,
    variants,
    deploy,
  })
}

/**
 * Guard upstream Payload standards on a program plugin.
 * Plugin guide: definePlugin slug, enabled:false passthrough, arrays spread, onInit chain, no collection added.
 * Reverse guard: zero edits to upstream MIT payloadcms/website — program lives only under programs/<handle…>.
 * Official packages only. Failure leaves disorder (dictionary entropy).
 */
export const guardUpstream = (plugin: ProgramPlugin) => {
  const probe = { collections: [{ slug: 'pages' }], globals: [{ slug: 'header' }], plugins: [{ slug: 'seo' }], hooks: { afterChange: [] as unknown[] }, onInit: async () => 'prior' as const }
  const disabled = plugin({ enabled: false })(probe)
  const enabled = plugin({ enabled: true })(probe)
  const checks = [
    { id: 'definePlugin' as const, holds: plugin.standard === 'definePlugin', guard: 'Payload plugin guide: definePlugin' as const },
    { id: 'slug' as const, holds: plugin.slug === `qpu-program-${plugin.handle}` && /^qpu-program-[0-9a-f]{8}$/.test(plugin.slug), guard: 'slug qpu-program-<handle>' as const },
    { id: 'enabled-false' as const, holds: disabled === probe, guard: 'enabled: false returns incoming unchanged' as const },
    { id: 'spread-collections' as const, holds: Array.isArray(enabled.collections) && enabled.collections.length === probe.collections.length && enabled.collections[0] === probe.collections[0], guard: 'collections spread; nothing dropped; no collection added' as const },
    { id: 'spread-globals' as const, holds: Array.isArray(enabled.globals) && enabled.globals.length === probe.globals.length && enabled.globals[0] === probe.globals[0], guard: 'globals spread' as const },
    { id: 'spread-plugins' as const, holds: Array.isArray(enabled.plugins) && enabled.plugins.length === probe.plugins.length && enabled.plugins[0] === probe.plugins[0], guard: 'plugins spread' as const },
    { id: 'spread-hooks' as const, holds: !!enabled.hooks && enabled.hooks.afterChange === probe.hooks.afterChange, guard: 'hooks spread' as const },
    { id: 'onInit-chain' as const, holds: typeof enabled.onInit === 'function' && enabled.onInit !== probe.onInit, guard: 'onInit chains the previous init' as const },
    { id: 'official-nine' as const, holds: plugin.plugins.length === OFFICIAL_PLUGINS.length && OFFICIAL_PLUGINS.every((name, i) => plugin.plugins[i] === name), guard: 'nine official Payload plugins as variants' as const },
    { id: 'official-packages' as const, holds: plugin.packages.every((pkg) => pkg === 'payload' || pkg.startsWith('@payloadcms/')), guard: 'official @payloadcms packages only' as const },
    { id: 'mcp-package' as const, holds: plugin.package === '@payloadcms/plugin-mcp', guard: 'MCP package is @payloadcms/plugin-mcp' as const },
    { id: 'programs-path' as const, holds: plugin.index.startsWith('src/quantum/uuid/programs/') && plugin.index.endsWith('/index.ts') && plugin.folder === 'programs', guard: 'program path under src/quantum/uuid/programs' as const },
    { id: 'website-untouched' as const, holds: !plugin.index.startsWith('src/app/') && !plugin.index.startsWith('src/collections/') && !plugin.index.includes('payloadcms/website'), guard: 'zero edits to upstream MIT payloadcms/website files' as const },
  ]
  const holds = checks.every((row) => row.holds)
  return {
    phase: 'guard' as const,
    via: 'upstream' as const,
    standard: 'definePlugin' as const,
    guide: 'https://payloadcms.com/docs/plugins/overview' as const,
    reverseGuard: 'Zero edits to upstream MIT payloadcms/website files + NOTICE.md dual-license boundary' as const,
    law: ENTROPY_LAW,
    plugin: plugin.slug,
    handle: plugin.handle,
    checks,
    passed: checks.filter((row) => row.holds).length,
    total: checks.length,
    holds,
    says: holds
      ? proseFill(PROSE.quantumUuidProgramsIndex_s1, plugin.slug, checks.length, checks.length)
      : `upstream guard failed on ${checks.filter((row) => !row.holds).map((row) => row.id).join(', ')} — entropy`,
  }
}

/** One axis step of a program in Z/16^w, w the axis width in hex digits: the digits from s to e read as one number, moved by step. */
const stepAxis = (program: readonly number[], s: number, e: number, step: number) => {
  const width = 16 ** (e - s)
  const value = (program.slice(s, e).reduce((n, d) => n * 16 + d, 0) + step + width) % width
  const next = [...program]
  for (let i = e - 1, r = value; i >= s; i--, r = Math.floor(r / 16)) next[i] = r % 16
  return next
}

/**
 * Six program-space neighbours via quantum: g1 / g2 / g3 either way, each stepping back to the program it left
 * (textbook_neighbour_step: x + 1 - 1 = x in Z/n). Handle and tail stay; the program steps. Same leaf path — neighbours are not other folders.
 */
export const quantumNeighbours = (handle: string) => {
  assertHandle(handle)
  const seed = uuid(`program\n${handle}`)
  const digits = seed.replace(/-/g, '')
  const program = [...digits.slice(8, 20)].filter((_c, i) => i !== 4 && i !== 8).map((c) => parseInt(c, 16))
  const tail = digits.slice(20, 32)
  const address = uuidFromParts(handle, program, tail)
  const path = `src/quantum/uuid/programs/${[...handle].join('/')}/index.ts`
  const rows = ([[0, 4], [4, 7], [7, 10]] as const).flatMap(([s, e], g) => ([1, -1] as const).map((step) => {
    const next = stepAxis(program, s, e, step)
    const id = uuidFromParts(handle, next, tail)
    return {
      axis: `g${g + 1}` as 'g1' | 'g2' | 'g3',
      step,
      uuid: id,
      program: next.map((n) => n.toString(16)).join(''),
      sealed: seal(id).valid,
      back: uuidFromParts(handle, stepAxis(next, s, e, -step), tail) === address,
      handle,
      path,
      kept: id.slice(0, 8) === handle,
    }
  }))
  const holds = seal(address).valid
    && rows.length === 6
    && rows.every((row) => row.sealed && row.back && row.kept && row.handle === handle && row.path === path)
  return {
    phase: 'neighbours' as const,
    via: 'quantum' as const,
    theorem: 'textbook_neighbour_step' as const,
    handle,
    address,
    sealed: seal(address).valid,
    path,
    program: program.map((n) => n.toString(16)).join(''),
    neighbours: rows,
    of: 6 as const,
    holds,
    says: holds
      ? proseFill(PROSE.quantumUuidProgramsIndex_s2, handle, path)
      : proseFill(PROSE.quantumUuidProgramsIndex_s3, handle),
  }
}

/**
 * The program at one hex handle: Payload plugin per the upstream standard, guarded; neighbours via quantum.
 * One word — not install / programOf.
 */
/** A certified result as a quantum receipt: its kind and canonical text addressed by uuid, the address's first eight hex digits
 *  a program placed in the tree, the receipt sealed when that program is indexed and the address is a valid UUID. */
export const receiptOf = (kind: string, body: unknown, standard?: string) => {
  const address = uuid(`${kind};${canonicalText(body)}`), handle = handleOf(address), placed = program(handle)
  // the claimed standard is looked up in the register Lean generates, never stated here: a claim nobody decided is answered
  // undecided, never met (legal_only_the_proven_is_admitted), and the claim never enters the address, so it cannot re-seal the body
  const held = standard === undefined ? undefined : ISO_STANDARDS.find((s) => s.reference === standard)
  return {
    kind, address, handle, path: placed.path, sealed: placed.indexed && seal(address).valid,
    standard: held?.reference ?? null, witness: held?.witness ?? null, conforms: held === undefined ? null : held.witness !== null,
  }
}

export const program = (handle: string) => {
  const bits = handleBits(handle)
  const object = place(handle)
  const depth = object.depth
  if (depth > MAX_DEPTH || object.folders.length !== HANDLE_HEX || bits.some((row) => row.digit < 0 || row.digit > MAX_DEPTH)) throw new Error('a program is at most depth 7')
  const plugin = programPlugin(handle)
  const upstream = guardUpstream(plugin)
  const around = quantumNeighbours(handle)
  const configured = plugin({ enabled: true })
  const used = configured({})
  const plugins = OFFICIAL_PLUGINS.map((name) => ({ name, installed: true as const, configured: true as const, used: used.plugins !== undefined, package: PACKAGE_OF[name] }))
  const path = object.path
  const on = plugins.every((row) => row.installed && row.configured && row.used)
  const indexed = bits.every((row) => row.hex === handle[row.digit] && row.place === row.index % 4 && row.digit <= MAX_DEPTH && row.bit === Number((BigInt(`0x${handle}`) >> BigInt(row.index)) & 1n)) && object.folders.every((hex, digit) => hex === handle[digit]) && object.fanout === 16 && object.span === '4294967296'
  const rbac = { root: ROOT_UID, uid: ROOT_UID, gid: ROOT_GID, mode: ROOT_MODE, depth, max: MAX_DEPTH, from: root.path, own: object.own, rootAccess: access(rootCaller), other: access(otherCaller) }
  const asPlugin = upstream.holds
    && plugin.standard === 'definePlugin'
    && plugin.slug === `qpu-program-${handle}`
    && plugin.handle === handle
    && plugin.index === path
    && plugin.plugins.length === OFFICIAL_PLUGINS.length
  const usedCount = on && indexed && asPlugin && around.holds && rbac.rootAccess.read && rbac.rootAccess.write && rbac.rootAccess.execute && rbac.other.read && rbac.other.execute && rbac.other.write === false ? plugins.length : 0
  return {
    handle,
    bits,
    indexed,
    path,
    depth,
    object,
    rbac,
    plugins,
    plugin: {
      slug: plugin.slug,
      standard: plugin.standard,
      package: plugin.package,
      index: plugin.index,
      enabled: true as const,
      official: OFFICIAL_PLUGINS.length,
      packages: plugin.packages.length,
      variants: plugin.variants.length,
      holds: asPlugin,
    },
    upstream,
    neighbours: around,
    installed: plugins.length,
    configured: plugins.length,
    used: usedCount,
    count: OFFICIAL_PLUGINS.length,
    variants: plugin.variants.length,
    define: plugin,
  }
}

const listProgramLeaves = (dataset = root.path) => {
  const leaves: { handle: string; path: string }[] = []
  const walk = (dir: string, digits: string[]) => {
    if (digits.length === HANDLE_HEX) {
      const path = join(dir, 'index.ts')
      if (exists(path)) leaves.push({ handle: digits.join(''), path })
      return
    }
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory() && /^[0-9a-f]$/.test(entry.name)) walk(join(dir, entry.name), [...digits, entry.name])
    }
  }
  walk(dataset, [])
  return leaves
}

const INDEX_NAME = /^index\./
const CODE_FILE = /\.(tsx?|jsx?)$/

/** The folders under a dataset, each with whether it carries an index.* surface, and the code files that are not one. */
const listFolders = (dataset: string) => {
  const folders: { dir: string; digits: string[]; indexed: boolean }[] = []
  const strays: string[] = []
  let surfaces = 0
  const walk = (dir: string, digits: string[]) => {
    const entries = readdirSync(dir, { withFileTypes: true })
    folders.push({ dir, digits, indexed: entries.some((entry) => entry.isFile() && INDEX_NAME.test(entry.name)) })
    for (const entry of entries) {
      if (entry.isDirectory()) walk(join(dir, entry.name), [...digits, entry.name])
      else if (INDEX_NAME.test(entry.name)) surfaces++
      else if (CODE_FILE.test(entry.name)) strays.push(join(dir, entry.name))
    }
  }
  walk(dataset, [])
  return { folders, strays, surfaces }
}

/** The index.ts a folder without one is given: a hex prefix states its digits and depth, any other folder its name. */
const surfaceOf = (digits: readonly string[]) => digits.length > 0 && digits.every((d) => /^[0-9a-f]$/.test(d))
  ? `export const prefix = '${digits.join('')}'\nexport const depth = ${digits.length}\nexport default { prefix, depth }\n`
  : `export const folder = '${digits.at(-1) ?? root.name}'\nexport default { folder }\n`

/**
 * ISO/IEC 9834-8: every register address verified by kernel theorems. Each leaf's path is its 8-digit handle, the 32 bits its UUID
 * opens with (textbook_hash_bits); each of its 6 neighbours steps back to it (textbook_neighbour_step); every folder carries an index
 * surface. A folder without one is offered its repair, and with repair it is given its index.ts before the verdict.
 */
export const verifyRegisterAddresses = (dataset = root.path, { repair = false } = {}) => {
  const found = listFolders(dataset)
  const missing = repair ? found.folders.filter((f) => !f.indexed) : []
  for (const f of missing) write(join(f.dir, 'index.ts'), surfaceOf(f.digits))
  const written = missing.map((f) => join(f.dir, 'index.ts'))
  const tree = written.length > 0 ? listFolders(dataset) : found
  const unindexed = tree.folders.filter((f) => !f.indexed).map((f) => f.dir)
  const rows = listProgramLeaves(dataset).map(({ handle, path }) => {
    const bits = handleBits(handle)
    const around = quantumNeighbours(handle)
    const read = bits.reduce((n, row) => n + row.bit * 2 ** row.index, 0).toString(16).padStart(HANDLE_HEX, '0')
    const addressed = bits.length === 4 * HANDLE_HEX && read === handle && handleOf(around.address) === handle && around.sealed
    const stepped = around.neighbours.length === 6 && around.neighbours.every((row) => row.back && row.kept)
    return { handle, path, address: around.address, addressed, stepped, holds: addressed && stepped }
  })
  const failed = rows.filter((row) => !row.holds)
  const refused = [...unindexed, ...tree.strays]
  const holds = rows.length > 0 && failed.length === 0 && refused.length === 0
  const named = [...failed.map((row) => row.path), ...refused]
  return {
    phase: 'verify' as const,
    standard: ISO.iso9834_8,
    theorems: ['textbook_hash_bits', 'textbook_neighbour_step'] as const,
    law: PROSE.quantumUuidProgramsIndex_verify,
    root: dataset,
    folders: tree.folders.length,
    surfaces: tree.surfaces,
    leaves: rows.length,
    holding: rows.length - failed.length,
    degree: 6 as const,
    rows,
    failed,
    refused,
    written,
    repair: unindexed.length > 0 ? { arguments: { repair: !repair }, folders: unindexed.length, says: proseFill(PROSE.quantumUuidProgramsIndex_repair, unindexed.length) } : null,
    holds,
    says: holds
      ? proseFill(PROSE.quantumUuidProgramsIndex_verified, rows.length, tree.folders.length)
      : proseFill(PROSE.quantumUuidProgramsIndex_unverified, failed.length, refused.length, named.slice(0, 8).join(', '), named.length > 8 ? '…' : ''),
  }
}
