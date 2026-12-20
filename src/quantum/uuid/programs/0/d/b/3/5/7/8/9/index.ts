#!/usr/bin/env node
// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// The one runner of a planned machine action, in the tree: the argument vector the plan returns, spawned with no shell, its output read line by
// line as it arrives (each line handed to the caller at once, so a client that sent a progress token sees the run as it happens) and the whole
// judged into the record the repository tool addresses. next is run here too: the waves of NEXT_STEPS, each door step a child process of this
// file (`step <tool> <json>`) calling the handler as a library (the same code the door serves), each generator writing the path and text its
// door answers, each process step the command the table names; a step past its budget is killed with its process group and recorded red; the
// red steps are retried once after the generators ran; the receipt is the last line, `RECEIPT {json}`, the body of the machine's entry.
import { AFTER_HOOKS, AGENT_CONFIRM_RULES, AGENT_HOOKS } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, openSync, readdirSync, readFileSync, readlinkSync, realpathSync, rmSync, statSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs'
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { availableParallelism, freemem, homedir, loadavg, tmpdir, totalmem } from 'node:os'
import { fileURLToPath } from 'node:url'
import { MACHINE_ACTIONS, MACHINE_RUNNER, NEXT_STEPS, analyzeNextObservability, coveredBy, forecastTimes, isRequiredToPublish, materializeProductUuidRamSpace, observePresentNext, redact, type NextObservabilityInput, type NextStep, type NextStepHistorySample } from '../../../../../../../../3/3/0/8/2/1/e/a/index.ts'
import { clock, stamp, tick } from '../../../../../../../../clock/index.ts'
import { canonicalText, uuid, handleOf, hexTrinity, goalDiscoveryFor, seal, type GoalDiscovery } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import unreal from "../../../../../../../../5/3/9/1/9/c/9/f/index.ts"
import { hexagonHandle } from '../../../../../../../../d/7/8/3/e/4/6/3/index.ts'
import { hardenedSandboxEvaluate, inspectSandboxPaths } from '../../../../../../../../sdk/payload/plugins/index.ts'
import { createAuthorizedReleaseTeamContext, issueInternalKernelToken, type TeamFactorAuthInput } from '../../../../../../../../sdk/payload/runtime/index.ts'

export type MachineProgress = { progress: number; total?: number; message: string }
type Run = { status: number | null; stdout: string; stderr: string; ms: number; timedOut: boolean }
const STEP_LINE = /^\s*[✓✗·↻⏱○]\s/
const SELF = fileURLToPath(import.meta.url)
/** lake where elan or Homebrew put it; the table names only `lake`. */
const lakeOf = () => [`${homedir()}/.elan/toolchains/leanprover--lean4---v4.33.0/bin/lake`, `${homedir()}/.elan/bin/lake`, '/opt/homebrew/bin/lake', 'lake'].find((p) => p === 'lake' || existsSync(p))!
const cmdOf = (cmd: string) => (cmd === 'lake' ? lakeOf() : cmd)

/** One command with no shell: its lines streamed, the whole kept, the process group killed at the budget (a grandchild outlived its npx parent). */
export const spawnRun = (cmd: string, args: readonly string[], o: { cwd: string; input?: string | null; budgetMs?: number; /** a variable given as undefined is withheld from the command */ env?: Record<string, string | undefined>; onLine?: (line: string) => void } ): Promise<Run> =>
  new Promise((resolve) => {
    const t0 = clock()
    // git hands a hook its own GIT_DIR and GIT_INDEX_FILE, absolute in a linked worktree: lake runs git inside each package, which would then read
    // this repository for the package's (and write the package's index over this worktree's), so lake is started without them
    const env: Record<string, string | undefined> = { ...process.env, FORCE_COLOR: '0', ...(o.env ?? {}) }
    if (cmd === 'lake') for (const k of Object.keys(env)) if (/^GIT_(DIR|INDEX_FILE|WORK_TREE|COMMON_DIR|PREFIX|OBJECT_DIRECTORY|ALTERNATE_OBJECT_DIRECTORIES)$/.test(k)) delete env[k]
    const child = spawn(cmdOf(cmd), [...args], { cwd: o.cwd, shell: false, detached: process.platform !== 'win32', env })
    let stdout = '', stderr = '', timedOut = false
    // the whole is kept up to SPAWN_KEPT characters a stream; past it the head and the newest tail are kept with the count between them, so no
    // child's output can end the runner (a string has a length the engine bounds) and what it said last, the verdict, is never lost
    const counted = { stdout: 0, stderr: 0 }
    const keep = (held: string, s: string, total: number) => {
      if (total <= SPAWN_KEPT) return held + s
      const head = held.slice(0, SPAWN_HEAD), tail = (held.slice(SPAWN_HEAD) + s).slice(-(SPAWN_KEPT - SPAWN_HEAD))
      return `${head}\n${proseFill(PROSE.quantumProcessingMachineRun_spawnTruncated, total - SPAWN_KEPT)}\n${tail}`
    }
    const lineOf = (stream: 'stdout' | 'stderr') => { let rest = ''; return (chunk: Buffer) => {
      const s = chunk.toString('utf8'); counted[stream] += s.length; if (stream === 'stdout') stdout = keep(stdout, s, counted.stdout); else stderr = keep(stderr, s, counted.stderr)
      const lines = (rest + s).split('\n'); rest = lines.pop() ?? ''
      for (const line of lines) if (line.trim()) o.onLine?.(line)
    } }
    child.stdout.on('data', lineOf('stdout'))
    child.stderr.on('data', lineOf('stderr'))
    const timer = o.budgetMs ? setTimeout(() => { timedOut = true; try { process.kill(-child.pid!, 'SIGKILL') } catch { child.kill('SIGKILL') } }, o.budgetMs) : null
    child.on('error', (e) => { if (timer) clearTimeout(timer); stderr += String(e); resolve({ status: null, stdout, stderr, ms: clock() - t0, timedOut }) })
    child.on('close', (code) => { if (timer) clearTimeout(timer); resolve({ status: code, stdout, stderr, ms: clock() - t0, timedOut }) })
    child.stdin.on('error', () => {}).end(o.input ?? '')
  })

// A door step's arguments resolved in the child: { $file } is that file's text, { $exec } the output of the command over the script text a door answers.
import type { Call } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import type { CatchupBranch, CatchupStep } from '../../../../../../../../f/1/d/1/3/a/e/6/index.ts'
import { callEnvelope, headOf, listEnvelope, within } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { isoLiterals } from '../../../../../../../../0/b/7/1/f/2/4/6/index.ts'
const resolveArgs = async (x: unknown, cwd: string, call: Call): Promise<unknown> => {
  if (Array.isArray(x)) return Promise.all(x.map((v) => resolveArgs(v, cwd, call)))
  if (!x || typeof x !== 'object') return x
  const o = x as Record<string, unknown>
  if (typeof o.$file === 'string' && Object.keys(o).length === 1) return readFileSync(join(cwd, o.$file), 'utf8')
  if (o.$device === true && Object.keys(o).length === 1) return readDevice(cwd)
  // a command answers with its stdout: what the package manager or the shell writes beside it on stderr is no line of that answer, and only a
  // command that failed and answered nothing is read by its stderr, so a crash is still a report that does not hold
  if (o.$run && typeof o.$run === 'object' && Object.keys(o).length === 1) { const e = o.$run as { cmd: string; args: string[] }; const r = await spawnRun(e.cmd, e.args, { cwd }); return r.status !== 0 && !r.stdout.trim() ? r.stderr : r.stdout }
  // { $lean: true }: every module the Lean UUID programs reach from the root, as { path: text }
  if (o.$lean === true && Object.keys(o).length === 1) return Object.fromEntries((await import('../../../../../../../../lean/index.ts')).leanPrograms().rows.map((row) => [row.source, readFileSync(join(cwd, row.source), 'utf8')]))
  if (o.$exec && typeof o.$exec === 'object' && Object.keys(o).length === 1) {
    const e = o.$exec as { cmd: string; args: string[]; script: { tool: string; arguments: Record<string, unknown>; key: string } }
    const asked = call(e.script.tool, e.script.arguments); if (asked.error) throw new Error(asked.error.message)
    const file = join(tmpdir(), `qpu-${process.pid}-${e.script.key}.lean`); writeFileSync(file, String(asked.result?.structuredContent?.[e.script.key] ?? ''))
    const r = await spawnRun(e.cmd, [...e.args, file], { cwd }); if (r.status !== 0) throw new Error(`${e.cmd} ${e.args.join(' ')} ended with status ${r.status}: ${r.stderr.trim().split('\n').slice(-3).join(' | ')}`)
    return r.stdout
  }
  return Object.fromEntries(await Promise.all(Object.entries(o).map(async ([k, v]) => [k, await resolveArgs(v, cwd, call)])))
}
/** The child of a door or generator step: the handler called as a library, the answer printed as one JSON line, a generator's path and text written. */
// ISO/IEC 4879:2024 3.4.29 quantum memory on the filesystem: each answer the door measured (3.2.16) is written under its content address,
// in a folder named by the code that computed it, so a later process on the same code reads it back instead of computing it again
type Block = { address: string; structured: unknown; widget: string }
// Every final answer a source gives is sealed under the hexbit address of the request that asked it (the UUID of its method, URL and body,
// never a key, with the hexagon's handle: the SHA-256 of its program's six rotations over its tail), in the folder of that address's first eight hexbits, with the SHA-256 of what came back. While the source's own validity
// holds (its Cache-Control max-age, else one day) the answer is read back by its address and verified by its digest, not fetched again: a
// verification costs one fetch per address per validity. Only a lookup is sealed (a GET: a POST calls a live service, whose answer is its
// own each time), and only what is final (2xx, 404 and 410); a refusal or a failure is left to the handling that asks it again, and a
// request the door asks again is fetched afresh, never read back, since it is asked again because its last answer did not hold.
type SealedAnswer = { address: string; sha256: string; status: number; text: string; etag: string | null; /** the address that answered, where it is not the one asked */ location?: string; until: string }
/** An answer that came from another address than the one asked names it: a reader then knows the text is that address's, not the one it asked for. */
export const answeredFrom = (res: { redirected: boolean; url: string }): { location?: string } => (res.redirected ? { location: res.url } : {})
const answerAt = (cwd: string, q: { method: string; url: string; body?: unknown }) => {
  const address = hexagonHandle(uuid(`${q.method} ${q.url}\n${q.body === undefined ? '' : JSON.stringify(q.body)}`)).uuid
  return { address, file: join(cwd, '.qpu', 'answers', ...address.replace(/-/g, '').slice(0, 8), `${address}.json`) }
}
export const sealedAnswer = (cwd: string, q: { method: string; url: string; body?: unknown }): SealedAnswer | null => {
  if (q.method !== 'GET') return null
  const { file } = answerAt(cwd, q)
  if (!existsSync(file)) return null
  try { const a = JSON.parse(readFileSync(file, 'utf8')) as SealedAnswer; return stamp() < a.until && createHash('sha256').update(a.text).digest('hex') === a.sha256 ? a : null } catch { return null }
}
export const sealAnswer = (cwd: string, q: { method: string; url: string; body?: unknown }, a: { status: number; text: string; etag: string | null; location?: string }, cacheControl: string | null) => {
  if (q.method !== 'GET' || !((a.status >= 200 && a.status < 300) || a.status === 404 || a.status === 410)) return
  const { address, file } = answerAt(cwd, q), maxAge = Number(/max-age=(\d+)/.exec(cacheControl ?? '')?.[1] ?? 86_400)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, JSON.stringify({ address, sha256: createHash('sha256').update(a.text).digest('hex'), status: a.status, text: a.text, etag: a.etag, ...(a.location ? { location: a.location } : {}), until: stamp(clock() + maxAge * 1000) } satisfies SealedAnswer))
}

const memoryOf = (cwd: string) => {
  const root = join(cwd, 'src/quantum'), code = createHash('sha256')
  for (const f of (readdirSync(root, { recursive: true }) as string[]).filter((f) => /\.(ts|js|json)$/.test(f)).sort()) code.update(f).update(readFileSync(join(root, f)))
  const base = join(cwd, '.qpu', 'memory'), dir = join(base, code.digest('hex'))
  const read = (): Block[] => {
    if (!existsSync(dir)) return []
    // keep one latest entry per address and ignore oversized single blocks so .qpu/memory never overflows the 16 MiB balancer
    const byAddress = new Map<string, Block>()
    for (const f of readdirSync(dir).sort()) {
      for (const l of readFileSync(join(dir, f), 'utf8').split('\n')) {
        if (!l || l.length > 8 * 1024 * 1024) continue
        try { const b = JSON.parse(l) as Block; if (typeof b.address === 'string') byAddress.set(b.address, b) } catch { /* ignore */ }
      }
    }
    return [...byAddress.values()]
  }
  const write = (blocks: readonly Block[]) => {
    const lines = blocks.flatMap((b) => { try { const s = JSON.stringify(b); return s.length <= 8 * 1024 * 1024 ? [s] : [] } catch { return [] } })
    if (!lines.length) return
    if (existsSync(base)) for (const old of readdirSync(base)) if (join(base, old) !== dir) rmSync(join(base, old), { recursive: true, force: true })
    mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, `${process.pid}.ndjson`), lines.join('\n'))
  }
  return { read, write }
}

/** The device this runner runs on, read as a step finishes: its identifier kept only as a content address, and what its own sensors report */
const readDevice = async (cwd: string) => {
  const os = await import('node:os'), read = async (cmd: string, args: string[]) => (await spawnRun(cmd, args, { cwd })).stdout
  const raw = existsSync('/etc/machine-id') ? readFileSync('/etc/machine-id', 'utf8').trim() : /IOPlatformUUID" = "([^"]+)"/.exec(await read('ioreg', ['-rd1', '-c', 'IOPlatformExpertDevice']))?.[1] ?? os.hostname()
  const battery = await read('ioreg', ['-rn', 'AppleSmartBattery']), gauge = (k: string) => Number(new RegExp(`"${k}" = (\\d+)`).exec(battery)?.[1]) || undefined
  return { id: uuid(`device\n${raw}`), platform: os.platform(), arch: os.arch(), cpu: os.cpus()[0]?.model ?? '', cores: os.cpus().length, memoryBytes: os.totalmem(), sensors: { load1: os.loadavg()[0], freeMemoryBytes: os.freemem(), uptimeS: os.uptime(), cpuMHz: os.cpus()[0]?.speed, batteryMillivolts: gauge('Voltage'), batteryCycles: gauge('CycleCount') }, at: stamp() }
}

/** A local host the e2e gate must reach is served by the step itself: when http://localhost:<port> does not answer, the runner starts the
 *  tree's own Worker there (wrangler dev, the dev script of the package) with the asset folder it needs (empty and ignored, made only if absent),
 *  waits until tools/list answers (two minutes at most), and stops it, removing what it made, when the step ends. A remote host is never started. */
const serveLocally = async (url: string, cwd: string, answers: () => Promise<boolean>): Promise<boolean> => {
  const u = new URL(url)
  if (!['localhost', '127.0.0.1', '[::1]'].includes(u.hostname)) return false
  const assets = join(cwd, 'docs', 'dist'), made = !existsSync(assets)
  if (made) mkdirSync(assets, { recursive: true })
  const server = spawn(cmdOf('pnpm'), ['exec', 'wrangler', 'dev', '--local', '--port', u.port || '80'], { cwd, shell: false, detached: process.platform !== 'win32', stdio: 'ignore', env: { ...process.env, CHOKIDAR_USEPOLLING: 'true' } })
  const stop = () => { try { if (server.pid) process.kill(process.platform === 'win32' ? server.pid : -server.pid) } catch { /* gone */ } if (made) rmSync(assets, { recursive: true, force: true }) }
  // the server is unref'd: a live child would hold the step's event loop open, 'exit' would never fire, and stop would never run
  server.unref()
  process.once('exit', stop)
  console.log(JSON.stringify({ served: url, by: 'wrangler dev', pid: server.pid }))
  for (const t0 = clock(); clock() - t0 < 120_000; ) { if (await answers()) return true; await new Promise((r) => setTimeout(r, 2000)) }
  stop()
  return false
}
/** The rounds a door learning in stages may ask for: each stage it names, and each round of throttled answers it asks again. */
const STAGED_ROUNDS = 256
/** The characters of a child's stream kept whole (2^26), and of its head kept once the whole is past it (2^20): the rest of it is its newest tail. */
const SPAWN_KEPT = 2 ** 26
const SPAWN_HEAD = 2 ** 20
export const STEP_CHILD_ALLOWED_PREFIXES: readonly string[] = [
  'skills/',
  'plugins/qpu/',
  '.claude-plugin/',
  '.agents/',
  '.cursor-plugin/',
  '.vscode/',
  '.claude/',
  '.disclosure/',
  'src/quantum/',
  'lean/',
  'docs/public/receipts/',
  'sandbox-exports/',
] as const

export const STEP_CHILD_ALLOWED_EXACT_FILES: ReadonlySet<string> = new Set([
  'gemini-extension.json',
  'server.json',
  '.mcp.json',
  'src/quantum/STATUS.md',
])

export const STEP_CHILD_ALLOWED_MD_PREFIXES: readonly string[] = [
  'skills/',
  'plugins/qpu/',
  '.disclosure/',
  'sandbox-exports/',
] as const

const normalizeStepRelPath = (raw: string): string => raw.replace(/\\/g, '/').replace(/^\.\//, '')

const assertRealpathAncestorsContained = (cwdReal: string, candidateAbs: string, label: string): void => {
  let selfStat: ReturnType<typeof lstatSync> | null = null
  try {
    selfStat = lstatSync(candidateAbs)
  } catch {
    selfStat = null
  }
  if (selfStat) {
    if (selfStat.isSymbolicLink()) {
      const rawTarget = readlinkSync(candidateAbs)
      if (isAbsolute(rawTarget) || rawTarget.startsWith('/')) {
        const realSelfTarget = existsSync(rawTarget) ? realpathSync(rawTarget) : resolve(rawTarget)
        if (realSelfTarget !== cwdReal && !realSelfTarget.startsWith(`${cwdReal}${sep}`)) {
          throw new Error(`step_child_symlink_escape:${label}`)
        }
      } else {
        const resolvedSelfTarget = resolve(dirname(candidateAbs), rawTarget)
        if (resolvedSelfTarget !== cwdReal && !resolvedSelfTarget.startsWith(`${cwdReal}${sep}`)) {
          throw new Error(`step_child_symlink_escape:${label}`)
        }
        assertRealpathAncestorsContained(cwdReal, resolvedSelfTarget, label)
      }
    }
    if (existsSync(candidateAbs)) {
      const realSelf = realpathSync(candidateAbs)
      if (realSelf !== cwdReal && !realSelf.startsWith(`${cwdReal}${sep}`)) {
        throw new Error(`step_child_symlink_escape:${label}`)
      }
    }
  }
  let cursor = dirname(candidateAbs)
  while (cursor.length >= cwdReal.length) {
    let cursorStat: ReturnType<typeof lstatSync> | null = null
    try {
      cursorStat = lstatSync(cursor)
    } catch {
      cursorStat = null
    }
    if (cursorStat) {
      if (!existsSync(cursor)) {
        throw new Error(`step_child_symlink_ancestor_escape:${label}`)
      }
      const resolvedAncestor = realpathSync(cursor)
      if (resolvedAncestor !== cwdReal && !resolvedAncestor.startsWith(`${cwdReal}${sep}`)) {
        throw new Error(`step_child_symlink_ancestor_escape:${label}`)
      }
      break
    }
    const parent = dirname(cursor)
    if (parent === cursor) break
    cursor = parent
  }
}

export const assertStepPathContained = (cwd: string, rawPath: string): { readonly cwdReal: string; readonly resolvedAbs: string; readonly relPosix: string } => {
  if (!rawPath || typeof rawPath !== 'string') throw new Error('step_child_empty_path')
  if (rawPath.includes('\0') || rawPath.includes('\\')) throw new Error(`step_child_invalid_chars:${rawPath}`)
  if (/%2e%2e/i.test(rawPath)) throw new Error(`step_child_encoded_traversal:${rawPath}`)
  if (isAbsolute(rawPath) || rawPath.startsWith('/')) throw new Error(`step_child_absolute_path:${rawPath}`)
  const relPosix = normalizeStepRelPath(rawPath)
  const segments = relPosix.split('/').filter(Boolean)
  if (!segments.length || segments.some((seg) => seg === '..' || seg === '.')) {
    throw new Error(`step_child_traversal:${rawPath}`)
  }
  const cwdReal = realpathSync(cwd)
  const resolvedAbs = resolve(cwdReal, relPosix)
  if (!resolvedAbs.startsWith(`${cwdReal}${sep}`)) {
    throw new Error(`step_child_escape:${rawPath}`)
  }
  assertRealpathAncestorsContained(cwdReal, resolvedAbs, rawPath)
  return { cwdReal, resolvedAbs, relPosix }
}

const isAllowedStepOutputPath = (relPosix: string): boolean => {
  if (STEP_CHILD_ALLOWED_EXACT_FILES.has(relPosix)) return true
  if (relPosix.toLowerCase().endsWith('.md')) {
    return STEP_CHILD_ALLOWED_MD_PREFIXES.some((prefix) => relPosix.startsWith(prefix))
  }
  return STEP_CHILD_ALLOWED_PREFIXES.some((prefix) => relPosix.startsWith(prefix))
}

export interface StepChildValidationResult {
  readonly ok: boolean
  readonly cwdReal: string
  readonly acceptedOutputs: readonly { readonly path: string; readonly text: string; readonly resolvedAbs: string }[]
  readonly acceptedLinks: readonly { readonly path: string; readonly target: string; readonly resolvedAbs: string }[]
  readonly violations: readonly string[]
}

export const validateStepChildArtifacts = (opts: {
  readonly cwd: string
  readonly outputs: readonly { readonly path: string; readonly text: string }[]
  readonly links: readonly { readonly path: string; readonly target: string }[]
  readonly trustedInternalKernel?: boolean
}): StepChildValidationResult => {
  const cwdReal = realpathSync(opts.cwd)
  const violations: string[] = []
  const acceptedOutputs: { path: string; text: string; resolvedAbs: string }[] = []
  const acceptedLinks: { path: string; target: string; resolvedAbs: string }[] = []
  const allowedPrefixes = [
    ...STEP_CHILD_ALLOWED_PREFIXES,
    ...STEP_CHILD_ALLOWED_EXACT_FILES,
  ]
  const pathInspectOpts = {
    allowedExportPrefixes: allowedPrefixes,
    allowedProtectedPrefixes: allowedPrefixes,
  }

  for (const o of opts.outputs) {
    try {
      const contained = assertStepPathContained(cwdReal, o.path)
      if (!isAllowedStepOutputPath(contained.relPosix)) {
        violations.push(`disallowed_output_prefix:${contained.relPosix}`)
        continue
      }
      const pathCheck = inspectSandboxPaths(
        { operation: 'export', path: contained.relPosix },
        pathInspectOpts,
      )
      if (!pathCheck.allowed) {
        violations.push(`sandbox_denied:${contained.relPosix}:${pathCheck.violations.join(',')}`)
        continue
      }
      const sandboxCheck = hardenedSandboxEvaluate(
        {
          agentId: `step-child:${contained.relPosix}`,
          operation: 'export',
          role: 'coordinator',
          payload: opts.trustedInternalKernel
            ? { bytes: o.text.length }
            : { text: o.text },
          ...(opts.trustedInternalKernel ? { systemKernelToken: issueInternalKernelToken() } : {}),
        },
        {
          allowedExportPrefixes: allowedPrefixes,
          maxPayloadBytes: opts.trustedInternalKernel
            ? Math.max(65536, Buffer.byteLength(o.text, 'utf8') + 1024)
            : 65536,
        },
      )
      if (!sandboxCheck.allowed) {
        violations.push(`sandbox_denied:${contained.relPosix}:${sandboxCheck.violations.join(',')}`)
        continue
      }
      acceptedOutputs.push({ path: o.path, text: o.text, resolvedAbs: contained.resolvedAbs })
    } catch (err) {
      violations.push(err instanceof Error ? err.message : String(err))
    }
  }

  for (const l of opts.links) {
    try {
      const linkContained = assertStepPathContained(cwdReal, l.path)
      if (!l.target || typeof l.target !== 'string' || l.target.includes('\0') || l.target.includes('\\') || isAbsolute(l.target) || l.target.startsWith('/') || /%2e%2e/i.test(l.target)) {
        violations.push(`invalid_symlink_target:${l.path}->${l.target}`)
        continue
      }
      const linkTargetAbs = resolve(dirname(linkContained.resolvedAbs), l.target)
      if (linkTargetAbs !== cwdReal && !linkTargetAbs.startsWith(`${cwdReal}${sep}`)) {
        violations.push(`symlink_target_escape:${l.path}->${l.target}`)
        continue
      }
      assertRealpathAncestorsContained(cwdReal, linkTargetAbs, `${l.path}->${l.target}`)
      if (existsSync(linkTargetAbs)) {
        const realTarget = realpathSync(linkTargetAbs)
        if (realTarget !== cwdReal && !realTarget.startsWith(`${cwdReal}${sep}`)) {
          violations.push(`symlink_realpath_escape:${l.path}->${l.target}`)
          continue
        }
      }
      const relTarget = relative(cwdReal, linkTargetAbs).replace(/\\/g, '/')
      if (!isAllowedStepOutputPath(linkContained.relPosix) || !isAllowedStepOutputPath(relTarget)) {
        violations.push(`disallowed_symlink_scope:${linkContained.relPosix}->${relTarget}`)
        continue
      }
      acceptedLinks.push({ path: l.path, target: l.target, resolvedAbs: linkContained.resolvedAbs })
    } catch (err) {
      violations.push(err instanceof Error ? err.message : String(err))
    }
  }

  return {
    ok: violations.length === 0,
    cwdReal,
    acceptedOutputs,
    acceptedLinks,
    violations,
  }
}

export const runStepChild = async (tool: string, argsJson: string, write: boolean, cwd: string, json = false) => {
  const stepStart = clock(), stepBudget = Number(process.env.QPU_STEP_BUDGET_MS) || 0
  const { call, balancerLoad, balancerSnapshot, configureBalancerRamBudget } = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts') as { call: (name: string, args: unknown, trustedAuth?: TeamFactorAuthInput) => ReturnType<Call>; balancerLoad: (b: readonly Block[]) => number; balancerSnapshot: (p: { onlyNew?: boolean }) => Block[]; configureBalancerRamBudget: (availableRamBytes: number | null) => number }
  const releaseAuth = createAuthorizedReleaseTeamContext()
  const callTrusted: Call = (name, a) => call(name, a, releaseAuth)
  const memory = memoryOf(cwd)
  const availRam = reclaimable(); configureBalancerRamBudget(swapUsageBytes() <= availRam ? availRam : null)
  balancerLoad(memory.read())
  const args = await resolveArgs(JSON.parse(argsJson), cwd, callTrusted)
  // e2e asks each host once before it replays a single example: a host that does not answer tools/list as JSON-RPC is named
  if (tool === 'e2e') for (const url of new Set((args as { hosts?: string[] }).hosts ?? [])) { const answers = () => fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', accept: PROSE.quantumProcessingMachineRun_accept1 }, body: '{"jsonrpc":"2.0","id":0,"method":"tools/list"}', signal: within(20000) }).then((r) => /json|event-stream/.test(r.headers.get('content-type') ?? ''), () => false); const ok = (await answers()) || (await serveLocally(url, cwd, answers)); if (!ok) { console.log(JSON.stringify({ error: proseFill(PROSE.quantumProcessingMachineRun_error2, url) })); process.exitCode = 1; return } }
  const r = callTrusted(tool, args)
  if (r.error) { console.log(JSON.stringify({ error: r.error.message })); process.exitCode = 1; return }
  let s = r.result?.structuredContent ?? null
  // a door that answers with requests has them fetched, eight at a time, then answers again with them: e2e decodes here, every other door is asked with answers
  if (Array.isArray(s?.requestList) && !(args as { answers?: unknown }).answers) {
    // a request may name the variable its service's key is held under (bearer): the runner, the client, sends it when it holds one; the door never sees it
    type Asked = { id?: string; kind?: string; url: string; method: string; accept: string; headers?: Record<string, string>; body?: unknown; timeoutMs?: number; bearer?: string }
    // each request is answered in its own space, sealed under its address; local hosts fan out across 16 hexbit lanes
    // and remote hosts across the 3 trinity lanes of the request's content address (Sigma.hex_trinities_cover),
    // except remote deployed gate checks which serialize heavy Worker audits cleanly onto a dedicated worker lane.
    const hostOf = (url: string) => { try { return new URL(url).host } catch { return '' } }
    const isLocal = (host: string) => /^(localhost|127\.0\.0\.1|\[::1\])(:|$)/.test(host)
    const isRemoteDeployed = tool === 'repository' && Boolean((args as { deployed?: unknown }).deployed)
    const e2eMod = tool === 'e2e' ? await import('../../../../../../../../f/4/1/9/b/9/0/e/index.ts') : null
    const fetchAll = async (requests: Asked[], afresh = false) => {
      const answers: unknown[] = [], fetchTimeouts: { source: 'fetch'; target: string; budgetMs: number; elapsedMs: number; signal: 'budget-margin' | 'TimeoutError' | 'AbortError'; tail: string }[] = [], down = new Map<string, { runs: number; text: string }>(), throttled = new Map<string, { runs: number; status: number; text: string }>(), lanes = new Map<string, { host: string; lane: string; list: Asked[] }>()
      for (const q of requests) {
        const host = hostOf(q.url)
        const reqAddr = q.body !== undefined ? uuid(`${q.url}:${JSON.stringify(q.body)}`) : uuid(q.url)
        const lane = isRemoteDeployed && !isLocal(host)
          ? ((q.kind === 'lean-holds' || q.kind === 'lean-fails' || q.id?.startsWith('lean-')) ? 'deployed-lean' : 'deployed-worker')
          : (isLocal(host) ? reqAddr[0]! : hexTrinity(parseInt(reqAddr[0]!, 16)).trinity.join())
        const key = `${host} ${lane}`
        ;(lanes.get(key) ?? lanes.set(key, { host, lane, list: [] }).get(key)!).list.push(q)
      }
      await Promise.all([...lanes.values()].map(async ({ host, lane, list }) => {
        let fetchedHere = 0
        for (const q of list) {
          const dead = down.get(host); if (dead && dead.runs >= 3) { answers.push({ ...q, status: 0, ms: 0, text: dead.text }); continue }
          const hit = throttled.get(host); if (hit && hit.runs >= 3) { answers.push({ ...q, status: hit.status, ms: 0, text: hit.text }); continue }
          if (stepBudget > 0 && clock() - stepStart + 45_000 >= stepBudget) { fetchTimeouts.push({ source: 'fetch', target: q.url, budgetMs: stepBudget, elapsedMs: clock() - stepStart, signal: 'budget-margin', tail: 'step-budget-margin' }); answers.push({ ...q, status: 0, ms: 0, text: 'step budget margin' }); continue }
          const held = afresh ? null : sealedAnswer(cwd, { ...q, method: q.method ?? 'GET' }); if (held) { answers.push({ ...q, status: held.status, ms: 0, text: held.text, etag: held.etag, ...(held.location ? { location: held.location } : {}), sealed: held.address }); continue }
          if (fetchedHere++ > 0 && !isLocal(host)) await new Promise((r) => setTimeout(r, lane === 'deployed-worker' ? 250 : 50))
          const t0 = tick()
          try {
            const headers: Record<string, string> = { 'user-agent': 'qpu/1.1.1 (uuidna/qpu)', ...(q.body !== undefined ? { 'content-type': 'application/json' } : {}), ...(q.accept ? { accept: q.accept } : {}), ...q.headers, ...(q.bearer && process.env[q.bearer] ? { authorization: `Bearer ${process.env[q.bearer]}` } : {}) }
            const res = await fetch(q.url, { method: q.method, headers, body: q.body === undefined ? undefined : JSON.stringify(q.body), signal: within(q.timeoutMs ?? 20000) })
            const rawText = await res.text()
            const compacted = e2eMod && res.status === 200 ? e2eMod.witness(rawText) : rawText
            const answer = {
              status: res.status,
              text: compacted,
              etag: res.headers.get('etag'),
              ...(e2eMod ? { address: res.headers.get('x-qpu-address'), version: res.headers.get('x-qpu-version') } : {}),
              ...answeredFrom(res),
            }
            down.delete(host)
            if (res.status === 429 || (res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0')) throttled.set(host, { runs: (throttled.get(host)?.runs ?? 0) + 1, status: res.status, text: answer.text })
            else { throttled.delete(host); sealAnswer(cwd, { ...q, method: q.method ?? 'GET' }, answer, res.headers.get('cache-control')) }
            answers.push({ ...q, ...answer, ms: tick() - t0 })
          } catch (e) { const elapsed = tick() - t0, text = String(e); if (/TimeoutError|AbortError|aborted|timeout/i.test(text)) fetchTimeouts.push({ source: 'fetch', target: q.url, budgetMs: q.timeoutMs ?? 20000, elapsedMs: elapsed, signal: /AbortError/i.test(text) ? 'AbortError' : 'TimeoutError', tail: text.slice(0, 160) }); down.set(host, { runs: (down.get(host)?.runs ?? 0) + 1, text }); answers.push({ ...q, status: 0, ms: elapsed, text }) }
        }
      }))
      if (fetchTimeouts.length > 0) { const fx = await persistTimeoutForensics(cwd, fetchTimeouts); console.error(`⏱ timeout→forensics ${fx.receipt} (${fx.timedOutCount})`) }
      return answers
    }
    let answers = await fetchAll(s.requestList as Asked[])
    // in this process: the door's wrapper re-serialises e2e's bodies past a string's length
    if (tool === 'e2e') { const d = (await import('../../../../../../../../f/4/1/9/b/9/0/e/index.ts')).decodeE2e(answers as never); if (Number((d.outcomes as { uncorrectable?: number }).uncorrectable ?? 0) > 0) process.exitCode = 1; s = { phase: 'decoded', ...d.outcomes, combos: d.combos, copies: d.copies, uncorrectableLeads: d.leads.filter((l) => l.id.startsWith('e2e-uncorrectable')).map((l) => l.id).join(' ') } }
    else {
      // a door that answers the answers with requests again says why (retry), is waited for, and is asked once more with what it kept and the new answers
      for (let attempt = 1; ; attempt++) {
        const again = callTrusted(tool, { ...(args as object), answers, attempt }); if (again.error) { console.log(JSON.stringify({ error: again.error.message })); process.exitCode = 1; return }
        s = again.result?.structuredContent ?? null
        // a door learning in stages names the stage it asks for: its rounds are planned, not retries, and run to the larger cap
        if (!Array.isArray(s?.requestList) || !Array.isArray(s?.retry) || attempt >= (typeof s?.stage === 'string' ? STAGED_ROUNDS : 8)) break
        const waitMs = typeof s.waitMs === 'number' ? s.waitMs : 0
        if (typeof s?.stage !== 'string' && stepBudget > 0 && clock() - stepStart + waitMs + 30_000 >= stepBudget) {
          const final = callTrusted(tool, { ...(args as object), answers, attempt: 8 }); if (!final.error) s = final.result?.structuredContent ?? s; break
        }
        for (const r of s.retry as { says?: string }[]) console.log(`retry ${r.says ?? JSON.stringify(r)}`)
        await new Promise((done) => setTimeout(done, waitMs))
        answers = [...(Array.isArray(s.kept) ? s.kept : []), ...await fetchAll(s.requestList as Asked[], true)]
      }
      // requests still owed when the attempts ran out are a gate that did not hold
      if (Array.isArray(s?.requestList) && Array.isArray(s?.retry)) process.exitCode = 1
    }
  }

  // a door that names its readList answers again with those files
  if (Array.isArray(s?.readList) && !(args as { files?: unknown }).files) {
    const cwdReal = realpathSync(cwd)
    const files = Object.fromEntries(
      (s.readList as string[]).flatMap((p) => {
        const rel = normalizeStepRelPath(p)
        if (rel.startsWith('.lake/')) {
          if (!p || p.includes('\0') || p.includes('\\') || /%2e%2e/i.test(p) || isAbsolute(p) || p.startsWith('/')) {
            throw new Error(`step_child_invalid_read:${p}`)
          }
          const segs = rel.split('/').filter(Boolean)
          if (!segs.length || segs.some((seg) => seg === '..' || seg === '.')) {
            throw new Error(`step_child_traversal:${p}`)
          }
          const abs = resolve(cwdReal, rel)
          return abs.startsWith(`${cwdReal}${sep}.lake${sep}`) && existsSync(abs) ? [[p, readFileSync(abs, 'utf8')]] : []
        }
        const contained = assertStepPathContained(cwd, p)
        return existsSync(contained.resolvedAbs) ? [[p, readFileSync(contained.resolvedAbs, 'utf8')]] : []
      }),
    )
    const again = callTrusted(tool, { ...(args as object), files }); if (again.error) { console.log(JSON.stringify({ error: again.error.message })); process.exitCode = 1; return } s = again.result?.structuredContent ?? null
  }
  const wrote: string[] = []
  // a generator writes the path and text it answers, or every file of its files list, and makes every link of its links list (a relative symlink)
  const outputs = [...(s && typeof s.path === 'string' && typeof s.text === 'string' ? [{ path: s.path, text: s.text }] : []), ...(Array.isArray(s?.files) ? s.files : [])] as { path: string; text: string }[]
  const links = (Array.isArray(s?.links) ? s.links : []) as { path: string; target: string }[]
  const validatedWrites = write
    ? validateStepChildArtifacts({ cwd, outputs, links, trustedInternalKernel: true })
    : { ok: true, cwdReal: realpathSync(cwd), acceptedOutputs: [], acceptedLinks: [], violations: [] }
  if (write && !validatedWrites.ok) {
    console.log(JSON.stringify({ error: 'step_child_sandbox_violation', violations: validatedWrites.violations }))
    process.exitCode = 1
    return
  }
  if (write) for (const o of validatedWrites.acceptedOutputs) { const f = o.resolvedAbs; assertRealpathAncestorsContained(validatedWrites.cwdReal, f, o.path); mkdirSync(dirname(f), { recursive: true }); if (!existsSync(f) || readFileSync(f, 'utf8') !== o.text) { writeFileSync(f, o.text); wrote.push(o.path) } }
  if (write) for (const l of validatedWrites.acceptedLinks) {
    const p = l.resolvedAbs
    assertRealpathAncestorsContained(validatedWrites.cwdReal, p, l.path)
    mkdirSync(dirname(p), { recursive: true })
    assertRealpathAncestorsContained(validatedWrites.cwdReal, p, l.path)
    if (lstatSync(dirname(p)).isSymbolicLink()) {
      throw new Error(`step_child_symlink_parent_escape:${l.path}`)
    }
    let current: string | null = null
    try {
      const st = lstatSync(p)
      if (!st.isSymbolicLink()) throw new Error(`step_child_non_symlink_collision:${l.path}`)
      current = readlinkSync(p)
    } catch (err) {
      if (err instanceof Error && err.message.startsWith('step_child_')) throw err
      current = null
    }
    if (current !== l.target) {
      if (current !== null) unlinkSync(p)
      assertRealpathAncestorsContained(validatedWrites.cwdReal, p, l.path)
      if (!existsSync(p)) { symlinkSync(l.target, p); wrote.push(l.path) }
    }
  }
  memory.write(balancerSnapshot({ onlyNew: true }))
  // a pipeline cleans after itself: under a root it owns, a file whose first line carries its mark and that it no longer answers is removed
  const answeredPaths = new Set(outputs.map((o) => o.path)), cleaned: string[] = []
  if (write && s && typeof s.mark === 'string' && s.mark) for (const root of (Array.isArray(s.owns) ? s.owns : []) as string[]) {
    let rootContained: { readonly cwdReal: string; readonly resolvedAbs: string; readonly relPosix: string }
    try { rootContained = assertStepPathContained(cwd, root) } catch { continue }
    if (!existsSync(rootContained.resolvedAbs) || lstatSync(rootContained.resolvedAbs).isSymbolicLink()) continue
    for (const name of readdirSync(rootContained.resolvedAbs)) { const p = `${root}/${name}`, at = resolve(rootContained.resolvedAbs, name); if (!at.startsWith(`${rootContained.cwdReal}${sep}`)) continue; if (!answeredPaths.has(p) && lstatSync(at).isFile() && readFileSync(at, 'utf8').split('\n', 1)[0]!.includes(s.mark)) { unlinkSync(at); cleaned.push(p) } }
  }
  if (cleaned.length) console.log(`removed ${cleaned.join(', ')}`)
  const brief = s && typeof s === 'object' ? Object.fromEntries(Object.entries(s).filter(([k, v]) => k !== 'text' && (typeof v !== 'object' || v === null))) : s
  if (write && outputs.length > 1) (brief as Record<string, unknown>).files = outputs.length
  console.log(`${write ? (wrote.length ? `wrote ${wrote.join(', ')}` : 'unchanged') : 'answered'} ${JSON.stringify(json ? s : brief)}`)
  if (s && s.passed === false) process.exitCode = 1
  if (s && s.holds === false) process.exitCode = 1
}

/** A JSON file read and parsed, null when it is missing or is not JSON: the one reader. */
export const readJson = <T>(path: string): T | null => { try { return JSON.parse(readFileSync(path, 'utf8')) as T } catch { return null } }
/** The memory a new lane can have now. On macOS freemem counts only pages never used, while the pages the kernel reclaims at once
 *  (inactive, speculative, purgeable) are as free to a new process, so vm_stat is read there; elsewhere freemem. */
const reclaimable = () => {
  if (process.platform !== 'darwin') return freemem()
  try {
    const out = execFileSync('vm_stat', { encoding: 'utf8' }), page = Number(/page size of (\d+)/.exec(out)?.[1] ?? 4096), pages = (re: RegExp) => Number(re.exec(out)?.[1] ?? 0)
    return Math.max(freemem(), page * (pages(/Pages free:\s+(\d+)/) + pages(/Pages inactive:\s+(\d+)/) + pages(/Pages speculative:\s+(\d+)/) + pages(/Pages purgeable:\s+(\d+)/)))
  } catch { return freemem() }
}
/** The runner's lanes: the cores scaled by the share of memory a new lane can have, and no more than the cores the load leaves idle, so a run
 *  never adds lanes to a machine its load already fills (Supremacy.lanes_pos, lanes_le_cores). */
export const swapUsageBytes = (): number => {
  try {
    if (process.platform === 'darwin') {
      const out = execFileSync('sysctl', ['vm.swapusage'], { encoding: 'utf8' })
      const m = /used\s*=\s*([0-9.]+)\s*([KMGTP]?)/i.exec(out)
      if (!m) return 0
      const mul = { K: 1024, M: 1048576, G: 1073741824, T: 1099511627776, P: 1125899906842624 }[(m[2] ?? 'M').toUpperCase()] ?? 1048576
      return Math.round(Number(m[1]) * mul)
    }
    const info = readFileSync('/proc/meminfo', 'utf8')
    const tot = Number(/SwapTotal:\s+(\d+)/.exec(info)?.[1] ?? 0)
    const free = Number(/SwapFree:\s+(\d+)/.exec(info)?.[1] ?? 0)
    return Math.max(0, (tot - free) * 1024)
  } catch { return 0 }
}
export const lanesNow = (load = loadavg()[0]!, swapBytes = swapUsageBytes(), availBytes = reclaimable()) => {
  const cores = availableParallelism()
  const mem = totalmem()
  if (availBytes < mem * 0.15 || swapBytes > availBytes) return 1
  const ramCap = Math.max(1, Math.floor(availBytes / (192 * 1024 * 1024)))
  return Math.max(1, Math.min(cores, ramCap, cores - Math.floor(load)))
}
export const hexbitWaveLanes = (load = loadavg()[0]!, swapBytes = swapUsageBytes(), availBytes = reclaimable(), cores = availableParallelism(), mem = totalmem()) => {
  if (availBytes < mem * 0.1 || swapBytes > availBytes) return 1
  const ramCap = Math.max(1, Math.floor(availBytes / (192 * 1024 * 1024)))
  const loadCap = load > cores * 2.5 ? Math.max(1, cores - Math.floor(load - cores * 2)) : cores
  return Math.max(1, Math.min(cores, ramCap, loadCap))
}
export type TimeoutForensicInput = { source: 'step' | 'fetch' | 'spawn' | 'e2e' | 'worker' | 'workflow' | 'manual-override'; target: string; budgetMs: number; elapsedMs: number; signal?: 'SIGKILL' | 'SIGTERM' | 'AbortError' | 'TimeoutError' | 'budget-margin' | 'manual-hack'; receipt?: string | null; tail?: string; manualWorkDetected?: boolean }
export const persistTimeoutForensics = async (cwd: string, events: readonly TimeoutForensicInput[], opts?: { manualWorkDetected?: boolean; lines?: readonly string[]; commonDir?: string }) => {
  const { recordTimeoutToForensics } = await import('../../../../../../../../3/2/7/5/4/2/0/1/index.ts')
  const report = recordTimeoutToForensics({ events, lines: opts?.lines, manualWorkDetected: opts?.manualWorkDetected })
  if (events.length > 0 || opts?.manualWorkDetected) {
    const root = opts?.commonDir ?? dirname((await spawnRun('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], { cwd })).stdout.trim())
    const dir = join(root, '.qpu', 'forensics')
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, `${report.receipt}.json`), JSON.stringify(report))
  }
  return report
}

const REAP_WORKERS = new Set(['node', 'lake', 'lean', 'leanc', 'esbuild', 'tsx', 'tsc', 'wrangler', 'workerd', 'vite', 'vitest', 'npm', 'pnpm', 'clang', 'clang++'])
const REAP_SCOPE_RE = /(qpu|--test|\.qpu\/|scripts\/site\.ts|\blean\/|\btsx\b|\bvitest\b|\besbuild\b|\bwrangler\b|\bworkerd\b)/
const parseElapsedSec = (etime: string): number => {
  const [dPart, tPart] = etime.includes('-') ? etime.split('-') : ['0', etime]
  const nums = (tPart ?? '0').split(':').map(Number)
  const [h, m, s] = nums.length === 3 ? nums : nums.length === 2 ? [0, nums[0]!, nums[1]!] : [0, 0, nums[0] ?? 0]
  return (Number(dPart) * 86400) + ((h ?? 0) * 3600) + ((m ?? 0) * 60) + (s ?? 0)
}
export const classifyReapCandidate = (proc: { pid: number; ppid: number; rssKb: number; etime: string; comm: string; args: string }, o: { protectedPids: ReadonlySet<number>; cwd: string; minRssMb: number; minAgeSec: number }) => {
  const exe = basename(proc.comm.trim()).toLowerCase()
  const rssMb = Number((proc.rssKb / 1024).toFixed(1))
  const ageSec = parseElapsedSec(proc.etime)
  const inScope = proc.args.includes(o.cwd) || REAP_SCOPE_RE.test(proc.args)
  const blocked = proc.pid <= 1 || o.protectedPids.has(proc.pid) || /(antigravity|electron|language_server|windowserver)/i.test(proc.args + proc.comm)
  const match = !blocked && REAP_WORKERS.has(exe) && inScope && (rssMb >= o.minRssMb || (ageSec >= o.minAgeSec && rssMb >= 64))
  return { match, pid: proc.pid, ppid: proc.ppid, rssMb, ageSec, comm: exe }
}
const runReap = async (rest: readonly string[], cwd: string): Promise<number> => {
  const flagNum = (k: string, def: number) => { const i = rest.indexOf(k); return i >= 0 && Number(rest[i + 1]) > 0 ? Number(rest[i + 1]) : def }
  const confirm = rest.includes('--confirm'), minRssMb = flagNum('--min-rss-mb', 256), minAgeSec = flagNum('--min-age-s', 60)
  const protectedPids = new Set<number>([0, 1, process.pid, process.ppid])
  let walk = process.ppid
  for (let i = 0; i < 16 && walk > 1; i++) { try { walk = Number(execFileSync('ps', ['-o', 'ppid=', '-p', String(walk)], { encoding: 'utf8' }).trim()); if (walk > 1) protectedPids.add(walk) } catch { break } }
  const commCol = process.platform === 'darwin' ? 'ucomm=' : 'comm='
  const rows = execFileSync('ps', ['-axo', `pid=,ppid=,rss=,etime=,${commCol},args=`], { encoding: 'utf8' }).split('\n')
  const workers: Array<{ pid: number; rssMb: number; ageSec: number; comm: string }> = []
  const candidates = rows.flatMap((line) => {
    const m = /^\s*(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(\S+)\s*(.*)$/.exec(line)
    if (!m) return []
    const c = classifyReapCandidate({ pid: Number(m[1]), ppid: Number(m[2]), rssKb: Number(m[3]), etime: m[4]!, comm: m[5]!, args: m[6] ?? '' }, { protectedPids, cwd, minRssMb, minAgeSec })
    if (REAP_WORKERS.has(c.comm) && !protectedPids.has(c.pid) && c.rssMb >= 32) workers.push({ pid: c.pid, rssMb: c.rssMb, ageSec: c.ageSec, comm: c.comm })
    return c.match ? [c] : []
  })
  workers.sort((a, b) => b.rssMb - a.rssMb)
  const toMb = (b: number) => Number((b / 1048576).toFixed(1)), swapBeforeMb = toMb(swapUsageBytes()), reclaimableBeforeMb = toMb(reclaimable())
  if (!confirm) { console.log(JSON.stringify({ phase: 'reap', dryRun: true, swapBeforeMb, reclaimableBeforeMb, lanes: lanesNow(), candidateCount: candidates.length, candidates, workers: workers.slice(0, 10), killedCount: 0, killed: [] })); return 0 }
  const killed: typeof candidates = []
  for (const c of candidates) { try { process.kill(c.pid, 'SIGTERM'); killed.push(c) } catch {} }
  if (killed.length) await new Promise((r) => setTimeout(r, 400))
  for (const c of killed) { try { process.kill(c.pid, 0); process.kill(c.pid, 'SIGKILL') } catch {} }
  const reclaimedRssMb = Number(killed.reduce((s, c) => s + c.rssMb, 0).toFixed(1))
  console.log(JSON.stringify({ phase: 'reap', dryRun: false, swapBeforeMb, swapAfterMb: toMb(swapUsageBytes()), reclaimableBeforeMb, reclaimableAfterMb: toMb(reclaimable()), reclaimedRssMb, lanes: lanesNow(), killedCount: killed.length, killed, workers: workers.slice(0, 10) }))
  return 0
}

/** A step's cpuS is the CPU seconds its process spent as POSIX time measured it, null where nothing measured it; run is the address of the
 *  receipt's text, every field but run itself, as the shared store keeps it (uuidna/qpu#251). */
export type Receipt = { date: string; head: string; runner: string; offline: boolean; fast: boolean; slim?: boolean; observed?: ReturnType<typeof observePresentNext>; observability?: ReturnType<typeof analyzeNextObservability>; lanes: number; ambientLoad?: number; waveLanes?: number[]; steps: { covered?: string[]; name: string; status: 'green' | 'red' | 'skipped'; ms: number; cpuS?: number | null; via: NextStep['via']; tail: string; attempt: number; receipt?: string | null; cached?: boolean; analytics?: { samples: number; forecastMs: number | null; deltaMs: number | null; cacheHitRate: number; trend: 'improved' | 'regressed' | 'steady' | 'baseline' }; goal?: GoalDiscovery }[]; green: number; red: number; skipped: number; wallMs: number; sumMs: number; speedup: number | null; uuidSpaceComplete?: boolean; ramSpace?: ReturnType<typeof materializeProductUuidRamSpace>['summary']; timeoutForensics?: { count: number; manualHackCount: number; receipt: string; handle: string; holds: boolean; sealed: boolean; events: readonly TimeoutForensicInput[] }; sealed?: boolean; run?: string; goal?: GoalDiscovery }
/** next: slim present-observed waves of NEXT_STEPS run at the root, each step a child, the receipt returned and printed as the last line. */
export const runNext = async (o: { cwd: string; offline?: boolean; fast?: boolean; generators?: boolean; full?: boolean; slim?: boolean; observeOnly?: boolean; only?: readonly string[]; onLine?: (line: string) => void }): Promise<Receipt> => {
  const say = (l: string) => { console.log(l); o.onLine?.(l) }
  const wall0 = clock()
  // the lanes of a wave are capped by the load other work puts on the machine, read once before the first step: the one-minute load average
  // that the run's own children raise would otherwise cap every later wave at one lane, and the run ends unsealed at speedup 1 (the breach the
  // seal names); the RAM and swap caps stay live, since those the children can really exhaust. Every wave's lane count is kept in the receipt
  const ambientLoad = loadavg()[0]!
  let lanes = hexbitWaveLanes(ambientLoad)
  const waveLanesSeen: number[] = []
  const stepTimeouts: TimeoutForensicInput[] = []
  const availRam0 = reclaimable(), totRam0 = totalmem(), swapRam0 = swapUsageBytes()
  const { configureBalancerRamBudget } = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts')
  configureBalancerRamBudget(availRam0)
  const initialRamSpace = materializeProductUuidRamSpace({ availableRamBytes: availRam0, totalRamBytes: totRam0, swapBytes: swapRam0, nonProductEntries: 0 })
  // a step receipt is addressed by the step and the content of everything the step reads, so one kept in any checkout of this repository
  // answers in every other: a fresh worktree holds none of its own and asks the common checkout before it runs a step a second time, and
  // reads it where it lies rather than keeping a copy of an answer that already has an address
  const common = dirname((await spawnRun('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], { cwd: o.cwd })).stdout.trim())
  const head = (await spawnRun('git', ['rev-parse', '--short', 'HEAD'], { cwd: o.cwd })).stdout.trim()
  const lines = async (...a: string[]) => (await spawnRun('git', a, { cwd: o.cwd })).stdout.split('\n').filter(Boolean)
  const changedFiles = await lines('diff', '--name-only')
  const stagedFiles = await lines('diff', '--cached', '--name-only')
  const untrackedFiles = await lines('ls-files', '-o', '--exclude-standard')
  const readObservabilityHistory = (): { redSteps: string[]; observability: NextObservabilityInput } => {
    const runsDir = join(common, '.qpu', 'runs')
    if (!existsSync(runsDir)) return { redSteps: [], observability: { runs: 0, history: [], speedupHistory: [] } }
    try {
      const files = readdirSync(runsDir)
        .filter((f) => f.endsWith('.json'))
        .map((f) => ({ f, mt: statSync(join(runsDir, f)).mtimeMs }))
        .sort((a, b) => b.mt - a.mt)
      const parsed = files.slice(0, 14).map((entry) => readJson<Partial<Receipt>>(join(runsDir, entry.f))).filter((r): r is Partial<Receipt> => Boolean(r))
      const latest = parsed[0]
      const baseNames = new Set(NEXT_STEPS.map((n) => n.name))
      const redSteps = latest
        ? [...new Set((latest.steps ?? [])
            .filter((st) => st.status === 'red')
            .map((st) => st.name.split(':')[0]!)
            .filter((name) => baseNames.has(name)))]
        : []
      const history: NextStepHistorySample[] = []
      const speedupHistory: number[] = []
      for (const r of [...parsed].reverse()) {
        if (typeof r.speedup === 'number' && Number.isFinite(r.speedup) && r.speedup > 0) speedupHistory.push(r.speedup)
        for (const st of r.steps ?? []) {
          if (typeof st.name === 'string' && typeof st.ms === 'number' && Number.isFinite(st.ms)) {
            history.push({ name: st.name, status: st.status, ms: st.ms, cpuS: st.cpuS ?? null, cached: st.cached, attempt: st.attempt })
          }
        }
      }
      return { redSteps, observability: { runs: files.length, history, speedupHistory } }
    } catch {
      return { redSteps: [], observability: { runs: 0, history: [], speedupHistory: [] } }
    }
  }
  const obsHistory = readObservabilityHistory()
  const observation = observePresentNext({
    head,
    changedFiles,
    stagedFiles,
    untrackedFiles,
    redSteps: o.only || o.full || o.generators || o.slim === false ? [] : obsHistory.redSteps,
    observability: { ...obsHistory.observability, lanes, cores: availableParallelism(), stepCount: 1, ...initialRamSpace.summary },
    offline: o.offline,
    fast: o.fast,
    full: o.full || o.generators || o.slim === false,
    only: o.only,
  })
  say(`◉ present (${observation.reason}, changed=${observation.present.changedCount}) → ${observation.selectedNames.join(', ') || 'none'}`)
  const obsSummary = observation.observability
  if (PROSE.quantumProcessingMachineRun_observability) say(proseFill(PROSE.quantumProcessingMachineRun_observability, obsSummary.runsObserved, Math.round(obsSummary.cacheHitRatio * 100), obsSummary.sloHolds ? 'pass' : 'fail', obsSummary.improvements.length))
  for (const imp of obsSummary.improvements.filter((x) => x.priority === 'critical' || x.priority === 'high')) say(`  ↳ improve [${imp.priority}] ${imp.target} (${imp.kind}): ${imp.action}`)
  if (o.observeOnly === true) {
    const receipt: Receipt = {
      date: stamp(),
      head,
      runner: MACHINE_RUNNER,
      offline: o.offline === true,
      fast: o.fast === true,
      slim: observation.slim,
      observed: observation,
      observability: observation.observability,
      lanes,
      steps: [],
      green: 0,
      red: 0,
      skipped: observation.skippedByObservationCount,
      wallMs: clock() - wall0,
      sumMs: 0,
      speedup: null,
      uuidSpaceComplete: observation.observability.uuidSpaceComplete,
      ramSpace: initialRamSpace.summary,
      sealed: observation.observability.sealed,
    }
    const runs = join(common, '.qpu', 'runs')
    receipt.run = receipt.sealed ? uuid(JSON.stringify(receipt)) : undefined
    receipt.goal = receipt.run ? observation.goal : undefined
    mkdirSync(runs, { recursive: true })
    writeFileSync(join(runs, `${receipt.run ?? 'incomplete-observe'}.json`), JSON.stringify(receipt))
    console.log(`RECEIPT ${JSON.stringify(receipt)}`)
    return receipt
  }
  // the wildcard step expanded from tools/list: clone asked once for each toolbox the list names, the one door of a toolbox's selftest
  const expand = async (): Promise<NextStep[]> => {
    const out: NextStep[] = []
    const allowed = new Set(observation.selectedNames)
    for (const s of NEXT_STEPS.filter((n) => (!o.only || o.only.includes(n.name)) && (!observation.slim || allowed.has(n.name)))) {
      if (s.arguments?.toolbox !== '*') { out.push(s); continue }
      const { handle } = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts') as { handle: (m: unknown) => { result?: { tools?: { _meta?: { toolbox?: string } }[] } } }
      const boxes = new Set((handle(listEnvelope()).result?.tools ?? []).map((t) => t._meta?.toolbox).filter((b): b is string => typeof b === 'string'))
      for (const box of boxes) out.push({ ...s, name: `${s.name}:${box}`, arguments: { toolbox: box } })
    }
    return out
  }
  // a step is a UUID program addressed by itself over what it reads, read as each wave starts: a test file the files its source names (each
  // relative or root-relative string literal that is a file or a directory of the tree, a template literal by the directory before its first
  // substitution, walked through every script it reaches) and the package files; tsc the TypeScript and JSON files; lake the Lean tree; any
  // other step the minimal declared inputs. A green answer that asks nothing of the world is kept under that address and read again in 0 seconds
  // a record the commit's own stage step writes is its content above the hardware mark: the telemetry below it (the issued stamp, the device read
  // then) differs at every run and decides no step
  const { HOOK_STAGED } = await import('../../../../../../../../f/1/d/1/3/a/e/6/index.ts')
  let blobs = new Map<string, string>()
  const read = async () => {
    blobs = new Map((await lines('ls-files', '-s')).map((l) => [l.slice(l.indexOf('\t') + 1), l.split(' ')[1]!]))
    const loose = [...await lines('diff', '--name-only'), ...await lines('ls-files', '-o', '--exclude-standard')], present = loose.filter((p) => existsSync(join(o.cwd, p)) || !blobs.delete(p))
    const hashed = present.length ? (await spawnRun('git', ['hash-object', '--stdin-paths'], { cwd: o.cwd, input: present.join('\n') })).stdout.split('\n') : []
    present.forEach((p, i) => blobs.set(p, hashed[i]!))
    for (const p of HOOK_STAGED) if (blobs.has(p) && existsSync(join(o.cwd, p))) blobs.set(p, uuid(readFileSync(join(o.cwd, p), 'utf8').split(HARDWARE_MARK)[0]!))
  }
  let under = new Map<string, string[]>(), edges = new Map<string, string[]>(), reads = new Map<string, Set<string>>()
  const index = () => {
    under = new Map(); edges = new Map(); reads = new Map()
    for (const p of blobs.keys()) for (let d = dirname(p); d !== '.'; d = dirname(d)) { const at = under.get(d); if (at) at.push(p); else under.set(d, [p]) }
  }
  const PACKAGE = /^(package\.json|pnpm-lock\.yaml|package-lock\.json|tsconfig[^/]*\.json)$/
  // a script that lists a directory or asks git reads what no literal names, so a step reaching one reads the whole tree
  const LISTS = /readdirSync|opendirSync|globSync|\breaddir\(|\bglob\(|['"`]git['"`]/
  const named = (p: string): string[] => {
    const hit = edges.get(p); if (hit) return hit
    const out = new Set<string>()
    let text = ''; try { text = readFileSync(join(o.cwd, p), 'utf8') } catch { /* a path the index names and the tree does not hold names nothing */ }
    const take = (q: string) => { if (q === '.') { for (const f of blobs.keys()) out.add(f); return true } if (blobs.has(q)) { out.add(q); return true } const files = under.get(q); if (files) { for (const f of files) out.add(f); return true } return false }
    if (LISTS.test(text)) take('.')
    for (const re of [/'([^'\\\n]+)'/g, /"([^"\\\n]+)"/g, /`([^`\\]+)`/g]) for (const m of text.matchAll(re)) {
      let lit = m[1]!
      if (lit.includes('${')) { lit = lit.slice(0, lit.indexOf('${')); if (!lit.includes('/')) continue; lit = lit.slice(0, lit.lastIndexOf('/') + 1) }
      if (!lit || lit === '.' || lit.length > 300 || /\s/.test(lit)) continue
      const q = join(lit.startsWith('.') ? dirname(p) : '.', lit.replace(/^\/+/, '')).replace(/\/+$/, '') || '.'
      if (q.startsWith('..')) continue
      void (take(q) || take(`${q}.ts`) || take(q.replace(/\.js$/, '.ts')) || take(join(q, 'index.ts')))
    }
    const list = [...out]; edges.set(p, list); return list
  }
  const closure = (entry: string) => {
    const hit = reads.get(entry); if (hit) return hit
    const out = new Set<string>([entry, ...[...blobs.keys()].filter((p) => PACKAGE.test(p))]), todo = [entry]
    while (todo.length) { const p = todo.pop()!; if (/\.[cm]?[jt]sx?$/.test(p)) for (const q of named(p)) if (!out.has(q)) { out.add(q); todo.push(q) } }
    reads.set(entry, out); return out
  }
  const entryOf = new Map<string, string>()
  const readsOf = (s: NextStep): ((p: string) => boolean) => {
    const entry = entryOf.get(s.name)
    if (entry) { const set = closure(entry); return (p) => set.has(p) }
    if (s.cmd === 'lake') return (p) => /\.lean$|^lake|^scripts\/proseCheck\.ts$/.test(p)
    if (s.name === "publish:gate") return (p) => /^package\.json$|^src\/quantum\/package\.json$|^\.zenodo\.json$|^CITATION\.cff$|^\.github\/workflows\/(release|publish)\.yml$|^src\/quantum\/uuid\/programs\/(3\/2\/7\/5\/4\/2\/0\/1|3\/3\/0\/8\/2\/1\/e\/a)\/index\.ts$/.test(p)
    if (s.name === "leads:wave-bulk") return (p) => /^src\/quantum\/uuid\/programs\/(9\/0\/e\/0\/c\/2\/f\/4|3\/2\/7\/5\/4\/2\/0\/1|3\/3\/0\/8\/2\/1\/e\/a|7\/b\/0\/4\/c\/3\/6\/8|f\/3\/5\/3\/8\/2\/1\/2)\/index\.ts$/.test(p)
    if (s.name === "context:collapse") return (p) => /^src\/quantum\/uuid\/programs\/(3\/2\/7\/5\/4\/2\/0\/1|3\/3\/0\/8\/2\/1\/e\/a|sdk\/payload|sdk\/schema)\/index\.ts$/.test(p)
    if (s.name === "academy:labs-hw") return (p) => /^src\/quantum\/uuid\/programs\/(3\/2\/7\/5\/4\/2\/0\/1|3\/3\/0\/8\/2\/1\/e\/a|nist)\/index\.ts$/.test(p)
    if (s.name === "eurlex:adapter") return (p) => /^src\/quantum\/uuid\/programs\/(3\/2\/7\/5\/4\/2\/0\/1|3\/3\/0\/8\/2\/1\/e\/a|sdk)\/index\.ts$/.test(p)
    if (s.name === "blocks:achievements") return (p) => /^src\/quantum\/uuid\/programs\/(3\/2\/7\/5\/4\/2\/0\/1|3\/3\/0\/8\/2\/1\/e\/a|shadcn\/create)\/index\.ts$|^scripts\/site\.ts$/.test(p)
    if (s.name === "humandesign:nist") return (p) => /^src\/quantum\/uuid\/programs\/(3\/2\/7\/5\/4\/2\/0\/1|3\/3\/0\/8\/2\/1\/e\/a|nist)\/index\.ts$/.test(p)
    if (s.name === "rd:theorem-seo") return (p) => /^src\/quantum\/uuid\/programs\/(3\/2\/7\/5\/4\/2\/0\/1|3\/3\/0\/8\/2\/1\/e\/a|nist)\/index\.ts$/.test(p)
    if (s.name === "grpc:transport") return (p) => /^src\/quantum\/uuid\/programs\/(3\/2\/7\/5\/4\/2\/0\/1|3\/3\/0\/8\/2\/1\/e\/a|sdk|8\/7\/b\/1\/e\/7\/e\/9)\/index\.ts$/.test(p)
    if (s.name === 'clay:gen') return (p) => p === 'lean/Qpu/General/Clay.lean'
    if (s.name === "blueprint:gen" || s.name === "tex:gen" || s.name === "theorems:index") return (p) => /\.lean$|^lake/.test(p)
    if (s.name === "docs:gen") return (p) => /^lean\/Qpu\/General\/Textbook\.lean$|^src\/quantum\/uuid\/programs\/(?:3\/f\/0\/e\/7\/a\/6\/f|2\/f\/b\/0\/0\/f\/c\/e)\/index\.ts$/.test(p)
    if (s.name === "factors:gen") return (p) => /^src\/quantum\/uuid\/programs\/(?:9\/d\/4\/f\/e\/4\/4\/2|b\/1\/c\/2\/3\/6\/2\/1|2\/f\/b\/0\/0\/f\/c\/e|sdk\/payload\/runtime)\/index\.ts$/.test(p)
    if (s.name === "clay:content") return (p) => /^lean\/Qpu\/General\/Millennium\.lean$|^src\/quantum\/uuid\/programs\/(?:3\/f\/0\/e\/7\/a\/6\/f|1\/2\/a\/4\/3\/2\/a\/8|2\/f\/b\/0\/0\/f\/c\/e)\/index\.ts$/.test(p)
    if (s.name === "prose:links") return (p) => /^lean\/Qpu\/General\/Prose|^src\/quantum\/uuid\/programs\/(?:3\/7\/2\/f\/3\/1\/1\/5|5\/9\/e\/4\/9\/1\/a\/4|3\/f\/0\/e\/7\/a\/6\/f|2\/f\/b\/0\/0\/f\/c\/e)\//.test(p)
    if (s.name === "kernel:gen") return (p) => /^src\/quantum\/uuid\/programs\/(?:3\/f\/0\/e\/7\/a\/6\/f|2\/f\/b\/0\/0\/f\/c\/e)\//.test(p)
    if (s.name === 'doi:gen') return (p) => /^scripts\/(doiRecord|oneText)\.ts$|^package\.json$|^README\.md$|^src\/quantum\/uuid\/programs\/(3\/2\/7\/5\/4\/2\/0\/1|9\/d\/4\/f\/e\/4\/4\/2|3\/f\/0\/e\/7\/a\/6\/f|e\/5\/1\/d\/e\/c\/1\/5|2\/f\/b\/0\/0\/f\/c\/e|f\/e\/e\/2\/8\/4\/4\/7)\//.test(p)
    if (s.name === 'site:gen') return (p) => /^scripts\/(site|oneText)\.ts$|^src\/quantum\/uuid\/programs\/(3\/2\/7\/5\/4\/2\/0\/1|8\/9\/f\/f\/0\/b\/a\/3|sdk|shadcn\/create)\//.test(p)
    if (s.name === 'skills:gen' || s.name === 'payload:skill') return (p) => /^(skills|src\/quantum\/uuid\/programs\/1\/5\/0\/9\/4\/2\/4\/4)\//.test(p)
    if (s.name === 'eslint:gen') return (p) => /^eslint\.config|^package\.json$/.test(p)
    // the compiler reads the TypeScript and JSON files, run as a step of its own or by the door that reads its report
    if ((s.cmd === 'npx' && s.args?.[0] === 'tsc') || /"\$run":\{"cmd":"npx","args":\["tsc"/.test(JSON.stringify(s.arguments ?? {}))) return (p) => /\.[cm]?tsx?$|\.json$/.test(p) || PACKAGE.test(p)
    if (s.name === "receipts:gen") return (p) => /^src\/quantum\/uuid\/programs\//.test(p)
    // the chain reads its own record and the search that carries it on: the record is new on every run (measures), so that read keys a receipt of its own each run and, as entropy, never puts a step behind
    if (s.name === "chain:gen") return (p) => /^src\/quantum\/uuid\/programs\/(?:8\/9\/c\/8\/3\/2\/5\/c|b\/1\/c\/2\/3\/6\/2\/1|2\/f\/b\/0\/0\/f\/c\/e|sdk\/payload\/runtime)\/index\.ts$/.test(p)
    if (s.name === "outputs:gen" || s.name === "status:gen" || s.name === "leads" || s.name === "textbook" || s.name === "chat" || s.name === "metrics" || s.name.startsWith("selftest:")) return (p) => /^src\/quantum\/uuid\/programs\/|^package\.json$/.test(p)
    return () => true
  }
  // the records the stage step writes are read by a generator, which keeps its whole address, and by a test whose own text names them; by no other step
  const keyed = (s: NextStep): ((p: string) => boolean) => { const want = readsOf(s), entry = entryOf.get(s.name), text = entry && existsSync(join(o.cwd, entry)) ? readFileSync(join(o.cwd, entry), 'utf8') : ''; return (p) => want(p) && (s.via === 'generator' || !HOOK_STAGED.includes(p) || text.includes(p)) }
  const kept = (s: NextStep) => { const want = keyed(s); return join(o.cwd, '.qpu', 'receipts', uuid(JSON.stringify(s) + [...blobs].filter(([p]) => want(p)).sort().join('\n')) + '.json') }
  // a package script `node --test <globs>` is one step for each file its globs match, so a test file whose reads did not change reads its receipt
  const shared = (at: string) => join(common, '.qpu', 'receipts', basename(at))
  const perFile = (s: NextStep): NextStep[] => {
    if (s.via !== 'process' || s.cmd !== 'npm' || !s.args?.length) return [s]
    const name = s.args[0] === 'test' && s.args.length === 1 ? 'test' : s.args[0] === 'run' && s.args.length === 2 ? s.args[1]! : ''
    const script = readJson<{ scripts?: Record<string, string> }>(join(o.cwd, 'package.json'))?.scripts?.[name] ?? ''
    const words = [...script.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map((m) => m[1] ?? m[2] ?? m[3]!)
    if (words[0] !== 'node' || words[1] !== '--test' || words.length < 3 || words.slice(2).some((w) => w.startsWith('-'))) return [s]
    const globs = words.slice(2).map((g) => new RegExp(`^${g.split(/(\*\*\/|\*)/).map((t) => (t === '**/' ? '(?:.*/)?' : t === '*' ? '[^/]*' : t.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))).join('')}$`))
    const files = [...blobs.keys()].filter((p) => globs.some((g) => g.test(p))).sort()
    if (!files.length) return [s]
    const shardCount = Math.min(8, Math.max(2, availableParallelism()))
    return files.flatMap((f) => {
      let text = ''; try { text = readFileSync(join(o.cwd, f), "utf8") } catch { text = '' }
      // node's --test-shard deals out files, not the tests of one file, so one shard ran a large file whole past its budget and the other shards ran
      // nothing: the tests the file declares are dealt round the shards by name (--test-name-pattern), each shard naming its own. A test runs when its
      // name or an ancestor's matches, and the root's matches any complement, so no shard is named by what the others are not; a file whose test calls
      // the names do not all account for runs whole, so no test is dealt to nobody
      if (text.length > 150_000) {
        const names = [...text.matchAll(/^test\((['"])((?:\\.|(?!\1).)*)\1/gm)].map((m) => m[2]!.replace(/\\(.)/g, '$1')), calls = text.match(/^test\(/gm)?.length ?? 0
        const literal = (n: string) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), pattern = (idx: number) => `^(?:${names.filter((_, i) => i % shardCount === idx).map(literal).join('|')})$`
        if (names.length === calls && names.length >= shardCount) return Array.from({ length: shardCount }, (_, idx) => { const nm = `${s.name}:${f}#${idx + 1}/${shardCount}`; entryOf.set(nm, f); return { ...s, name: nm, cmd: process.execPath, args: ["--test", `--test-name-pattern=${pattern(idx)}`, f] } })
      }
      entryOf.set(`${s.name}:${f}`, f); return [{ ...s, name: `${s.name}:${f}`, cmd: process.execPath, args: ["--test", f] }]
    })
  }
  await read(); index()
  const rawSteps = (await expand()).filter((s) => !o.generators || s.via === 'generator' || s.name === 'lean').flatMap(perFile)
  const changedNow = new Set([...changedFiles, ...stagedFiles, ...untrackedFiles])
  const steps = observation.slim && changedNow.size > 0
    ? (() => {
        const nonTest = rawSteps.filter((s) => !s.name.startsWith('test:'))
        const testSteps = rawSteps.filter((s) => s.name.startsWith('test:'))
        const impactedTests = testSteps.filter((s) => {
          const entry = entryOf.get(s.name)
          if (!entry) return true
          if (changedNow.has(entry)) return true
          for (const p of closure(entry)) if (changedNow.has(p)) return true
          return false
        })
        const keptTests = impactedTests.length > 0
          ? impactedTests
          : testSteps.filter((s) => s.name.includes("e/5/1/d/e/c/1/5/index.test.ts"))
        return [...nonTest, ...(keptTests.length > 0 ? keptTests : testSteps.slice(0, 1))]
      })()
    : rawSteps
  const flows = join(o.cwd, '.github/workflows'), workflows: Record<string, string> = existsSync(flows) ? Object.fromEntries(readdirSync(flows).filter((f) => /\.ya?ml$/.test(f)).map((f) => [f, readFileSync(join(flows, f), 'utf8')])) : {}
  const receipt: Receipt = { date: stamp(), head, runner: MACHINE_RUNNER, offline: o.offline === true, fast: o.fast === true, slim: observation.slim, observed: observation, lanes, steps: [], green: 0, red: 0, skipped: 0, wallMs: 0, sumMs: 0, speedup: null }
  const tty = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR
  const skin = unreal.selectSkin(process.env.QPU_TERMINAL_SKIN)
  const banner = skin.hudBanner(head, steps.length, tty); if (banner) console.log(banner)
  let doneCount = 0, cachedCount = 0, cumSumMs = 0, cumSavedMs = 0
  let chainPrev: string | null = process.env.QPU_CONTEXT || readJson<{ address?: string }>(join(chainDir(o.cwd), 'exit.json'))?.address || null
  const ramStepReceipts = new Map<string, { had: Record<string, unknown>; bytes: number }>()
  const emitStep = (line: { plain: string; rendered: string }) => { const clr = skin.hudClear(tty); if (clr) process.stdout.write(clr); console.log(line.rendered); o.onLine?.(line.plain) }
  const run = async (s: NextStep, attempt: number): Promise<boolean> => {
    const skip = s.needs === 'online' && o.offline ? 'offline' : s.long && o.fast ? 'fast' : null
    // a skipped step is not done: the run names the workflow that runs it, or records it as a gap the green rule refuses
    if (skip) { const covered = coveredBy(s, workflows); receipt.steps.push({ name: s.name, status: 'skipped', ms: 0, via: s.via, tail: skip, attempt, covered, goal: goalDiscoveryFor({ step: s.name, tool: s.tool, prev: chainPrev }) }); say(`· ${s.name}: ${skip} → ${covered.length ? covered.join(', ') : PROSE.quantumProcessingMachineRun_uncovered}`); return true }
    const t0 = clock(), at = kept(s), from = existsSync(at) ? at : shared(at), receiptId = basename(at, ".json")
    const priorStats = observation.observability.byStep[s.name] ?? observation.observability.byStep[s.name.split(':')[0]!]
    const stepAnalytics = (msNow: number) => priorStats ? { samples: priorStats.samples, forecastMs: priorStats.forecastMs, deltaMs: priorStats.samples > 0 ? Math.round(msNow - priorStats.forecastMs) : null, cacheHitRate: priorStats.cacheHitRate, trend: priorStats.trend } : undefined
    ranAt.set(s.name, tick)
    if (existsSync(from) && seal(receiptId).valid) {
      const ramHit = ramStepReceipts.get(receiptId)
      const had = ramHit ? ramHit.had : (() => { try { return readJson<any>(from) } catch { return null } })()
      if (!ramHit && had) ramStepReceipts.set(receiptId, { had, bytes: JSON.stringify(had).length })
      if (had && had.status === "green" && (!had.receipt || had.receipt === receiptId)) {
        const hadMs = Number(had.ms ?? 0), sp = Math.max(1, (cumSumMs + hadMs) / Math.max(1, clock() - wall0))
        doneCount++; cachedCount++; cumSumMs += hadMs; cumSavedMs += hadMs
        receipt.steps.push({ ...had, receipt: receiptId, cached: true, attempt, analytics: stepAnalytics(hadMs), goal: had.goal ?? goalDiscoveryFor({ step: s.name, tool: s.tool, address: receiptId, prev: chainPrev }) })
        chainPrev = receiptId
        emitStep(skin.hudStepLine({ name: s.name, ok: true, cached: true, common: from !== at, ms: hadMs, receipt: receiptId, speedup: sp, savedMs: hadMs, frame: doneCount, tty, target: Math.max(1, lanes) })); return true
      }
    }
    const liveHud = skin.hudLive({ step: s.name, done: doneCount, total: steps.length, speedup: Math.max(1, cumSumMs / Math.max(1, clock() - wall0)), savedMs: cumSavedMs, tty, target: Math.max(1, lanes) }); if (liveHud) process.stdout.write(liveHud)
    if (s.name === 'lean') {
      const { gateLeanDecideViaHarmonicTests } = await import('../../../../../../../../3/2/7/5/4/2/0/1/index.ts')
      const gate = gateLeanDecideViaHarmonicTests({})
      if (!gate.admittedToLeanDecide) {
        const msg = `lean-decide-harmonic-gate:${gate.violations.join(',')}`
        receipt.steps.push({ name: s.name, status: 'red', ms: clock() - t0, cpuS: null, via: s.via, tail: msg, attempt, goal: goalDiscoveryFor({ step: s.name, tool: s.tool, prev: chainPrev }) })
        say(`✗ ${s.name} (${msg})`)
        return false
      }
    }
    // each step measured by the system's own accounting of its process: POSIX time reports the CPU seconds the step's process spent, user
    // and system, so every step's receipt carries its own heat's measure; where no such clock exists the step runs unmeasured
    const [cmd, args] = s.via === 'process' ? [s.cmd!, s.args!] : [process.execPath, [SELF, 'step', s.tool!, JSON.stringify(s.arguments ?? {}), ...(s.via === 'generator' ? ['--write'] : [])]]
    const timed = process.platform !== 'win32' && existsSync('/usr/bin/time'), env = { ...(chainPrev ? { QPU_CONTEXT: chainPrev } : {}), ...(cmd === 'lake' ? Object.fromEntries(Object.keys(process.env).filter((k) => /^GIT_(DIR|INDEX_FILE|WORK_TREE|COMMON_DIR|PREFIX|OBJECT_DIRECTORY|ALTERNATE_OBJECT_DIRECTORIES)$/.test(k)).map((k) => [k, undefined])) : {}), ...(s.via !== 'process' ? { QPU_STEP_BUDGET_MS: String(s.budgetMs) } : {}) }
    const r = timed ? await spawnRun('/usr/bin/time', ['-p', cmd, ...args], { cwd: o.cwd, budgetMs: s.budgetMs, env }) : await spawnRun(cmd, args, { cwd: o.cwd, budgetMs: s.budgetMs, env })
    const clocked = timed ? /\buser\s+([\d.]+)\s+sys\s+([\d.]+)/.exec(r.stderr) : null, cpuS = clocked ? Math.round((Number(clocked[1]) + Number(clocked[2])) * 1000) / 1000 : null
    const out = `${r.stdout}${r.stderr ? `\n${r.stderr}` : ''}`, ok = r.status === 0 && !r.timedOut
    const failing = [...new Set(out.split('\n').filter((l) => /^(✖|✗|not ok) |error TS\d+|^\s*AssertionError|^error:/.test(l)))]
    const tail = redact((failing.length ? failing.join('\n') + '\n' : '') + (r.timedOut ? `⏱ killed at its budget of ${s.budgetMs / 1000} s\n` : '') + out.trim().split('\n').slice(-8).join('\n'), o.cwd, homedir())
    const elapsed = clock() - t0, stepReceipt = ok && seal(receiptId).valid ? receiptId : null
    if (r.timedOut) stepTimeouts.push({ source: 'step', target: s.name, budgetMs: s.budgetMs, elapsedMs: elapsed, signal: 'SIGKILL', receipt: stepReceipt, tail: tail.slice(0, 160) })
    doneCount++; cumSumMs += elapsed
    const sp = Math.max(1, cumSumMs / Math.max(1, clock() - wall0))
    receipt.steps.push({ name: s.name, status: ok ? "green" : "red", ms: elapsed, cpuS, via: s.via, tail, attempt, receipt: stepReceipt, cached: false, analytics: stepAnalytics(elapsed), goal: goalDiscoveryFor({ step: s.name, tool: s.tool, ...(stepReceipt ? { address: stepReceipt } : {}), prev: chainPrev }) })
    if (ok && s.needs !== "online" && stepReceipt) { const stepDoc = { name: s.name, status: "green", ms: elapsed, cpuS, via: s.via, tail: `${tail}\nkept ${stamp()}`, receipt: stepReceipt, device: await readDevice(o.cwd) }, stepText = JSON.stringify(stepDoc); mkdirSync(dirname(at), { recursive: true }); writeFileSync(at, stepText); ramStepReceipts.set(stepReceipt, { had: stepDoc, bytes: Buffer.byteLength(stepText, "utf8") }) }
    if (ok && stepReceipt) chainPrev = stepReceipt
    emitStep(skin.hudStepLine({ name: s.name, ok, timedOut: r.timedOut, cached: false, ms: elapsed, receipt: stepReceipt, speedup: sp, savedMs: 0, frame: doneCount, tty, target: Math.max(1, lanes) }))
    if (!ok) for (const l of tail.split('\n').slice(0, 6)) say(`  ${l}`)
    return ok
  }
  let execWallMs = 0, maxWaveWidth = 0
  const pool = async <T,>(items: readonly T[], fn: (x: T) => Promise<boolean>, n: number) => { if (items.length > maxWaveWidth) maxWaveWidth = items.length; const t = clock(); const out: boolean[] = new Array(items.length); let i = 0; await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]!) } })); execWallMs += Math.max(1, clock() - t); return out }
  const failed: NextStep[] = []
  // the version of every path: the tick of the read that found its content address changed. A step is behind only when a path it reads
  // changed after it ran; what a wave of measuring steps alone wrote is entropy, new on every run, and puts no step behind, so a pass in
  // which no address a step reads has moved asks nothing again: a held answer costs no time
  const ranAt = new Map<string, number>(), changedAt = new Map<string, number>(), entropy = new Set<string>()
  let tick = 0, seen = new Map<string, string>()
  const stampChanges = () => { tick++; for (const p of new Set([...seen.keys(), ...blobs.keys()])) if (seen.get(p) !== blobs.get(p)) changedAt.set(p, tick); seen = new Map(blobs) }
  const behind = (s: NextStep) => { const since = ranAt.get(s.name)!, want = keyed(s); for (const [p, t] of changedAt) if (t > since && !entropy.has(p) && want(p)) return true; return false }
  const runWave = async (inWave: readonly NextStep[], attempt: number) => {
    await read(); index(); stampChanges()
    const waveLanes = hexbitWaveLanes(ambientLoad)
    if (waveLanes > lanes) lanes = waveLanes; waveLanesSeen.push(waveLanes)
    const measuring = inWave.length > 0 && inWave.every((s) => s.measures), results = await pool(inWave, (s) => run(s, attempt), waveLanes)
    if (measuring) { await read(); stampChanges(); for (const [p, t] of changedAt) if (t === tick) entropy.add(p) }
    // the context this process was handed stays as handed: a step's receipt reaches the next step in the env that step is given, never in this process's own, so the hook before a push reads the commit's context or none
    return results
  }
  const lptWave = (list: readonly NextStep[]) => [...list].sort((a, b) => (isRequiredToPublish(a) ? 0 : 1) - (isRequiredToPublish(b) ? 0 : 1) || (observation.observability.priorityByStep[b.name] ?? b.budgetMs) - (observation.observability.priorityByStep[a.name] ?? a.budgetMs) || a.name.localeCompare(b.name))
  for (const wave of [...new Set(steps.map((s) => s.wave))].sort((a, b) => a - b)) {
    const inWave = lptWave(steps.filter((s) => s.wave === wave)), results = await runWave(inWave, 1)
    for (const [i, ok] of results.entries()) if (!ok) failed.push(inWave[i]!)
  }
  if (failed.length) {
    const retryLanes = hexbitWaveLanes(ambientLoad)
    if (retryLanes > lanes) lanes = retryLanes; waveLanesSeen.push(retryLanes)
    await pool(lptWave(failed), (s) => { say(`↻ retry ${s.name}`); return run(s, 2) }, retryLanes)
  }
  // settle: a step that read what a later wave wrote ran on a tree that no longer stands, so every such step runs again, wave by wave, until
  // a pass leaves what each non-entropy read as it found it (a fixed point, at most three passes); a step's own measured outputs stay in entropy
  for (let pass = 1; pass <= 3; pass++) {
    await read(); index(); stampChanges()
    const stale = steps.filter((s) => ranAt.has(s.name) && behind(s))
    if (!stale.length) break
    say(proseFill(PROSE.quantumProcessingMachineRun_settle, pass, stale.length))
    for (const wave of [...new Set(stale.map((s) => s.wave))].sort((a, b) => a - b)) await runWave(lptWave(stale.filter((s) => s.wave === wave)), 2 + pass)
  }
  // the last attempt of each step decides
  const last = Object.values(Object.fromEntries(receipt.steps.map((s) => [s.name, s])))
  receipt.lanes = lanes; receipt.ambientLoad = Number(ambientLoad.toFixed(2)); receipt.waveLanes = waveLanesSeen
  receipt.green = last.filter((s) => s.status === 'green').length; receipt.red = last.filter((s) => s.status === 'red').length; receipt.skipped = last.filter((s) => s.status === 'skipped').length
  receipt.wallMs = clock() - wall0; receipt.sumMs = receipt.steps.reduce((n, s) => n + s.ms, 0)
  const effectiveWallMs = execWallMs || receipt.wallMs; receipt.speedup = effectiveWallMs ? Number((receipt.sumMs / effectiveWallMs).toFixed(2)) : null
  const availRam = reclaimable(), totRam = totalmem(), swapRam = swapUsageBytes()
  const ramSpace = materializeProductUuidRamSpace({ availableRamBytes: availRam, totalRamBytes: totRam, swapBytes: swapRam, productReceipts: [...ramStepReceipts.entries()].map(([id, v]) => ({ id, uuid: id, bytes: v.bytes })), nonProductEntries: 0 })
  const runHistory: NextStepHistorySample[] = last.map((st) => ({ name: st.name, status: st.status, ms: st.ms, cpuS: st.cpuS, cached: st.cached, attempt: st.attempt }))
  receipt.observability = analyzeNextObservability({
    ...obsHistory.observability,
    runs: (obsHistory.observability.runs ?? 0) + 1,
    history: [...(obsHistory.observability.history ?? []), ...runHistory],
    speedupHistory: [...(obsHistory.observability.speedupHistory ?? []), ...(receipt.speedup ? [receipt.speedup] : [])],
    lanes,
    cores: availableParallelism(),
    stepCount: maxWaveWidth || last.length,
    sumMs: receipt.sumMs,
    wallMs: effectiveWallMs,
    ...ramSpace.summary,
  }, steps)
  const fxReport = await persistTimeoutForensics(o.cwd, stepTimeouts, { commonDir: common })
  receipt.timeoutForensics = { count: fxReport.timedOutCount, manualHackCount: fxReport.manualHackCount, receipt: fxReport.receipt, handle: fxReport.handle, holds: fxReport.holds, sealed: fxReport.sealed, events: stepTimeouts }
  receipt.uuidSpaceComplete = receipt.observability.uuidSpaceComplete
  receipt.ramSpace = ramSpace.summary
  receipt.sealed = Boolean(receipt.observability.sealed && fxReport.holds)
  if (!receipt.sealed) say(`✗ uuid-space-incomplete:${receipt.observability.speedupSeal.reason ?? 'suboptimal-speedup'}`)
  if (stepTimeouts.length > 0) say(`⏱ timeout→forensics ${fxReport.receipt} (${fxReport.timedOutCount})`)
  if (PROSE.quantumProcessingMachineRun_analytics) say(proseFill(PROSE.quantumProcessingMachineRun_analytics, last.length, Math.round(receipt.observability.cacheHitRatio * 100), receipt.speedup ?? 1, receipt.observability.improvements.length, receipt.observability.handle))
  say(proseFill(PROSE.quantumProcessingMachineRun_s3, receipt.green, receipt.red, receipt.skipped, (receipt.wallMs / 1000).toFixed(1), receipt.lanes, receipt.speedup))
  emitStep(skin.hudSummary({ speedup: receipt.speedup ?? 1, cached: cachedCount, green: receipt.green, savedMs: cumSavedMs, tty, target: Math.max(1, lanes) }))
  // the run's receipt is kept beside the step receipts, in the store the tree and its copies share, under the address of its text, so a
  // gate's verdict outlives the console it was printed to: verify { uuid, content } reads it again
  const text = JSON.stringify(receipt), runs = join(common, '.qpu', 'runs')
  receipt.run = receipt.observability.sealed ? uuid(text) : undefined
  receipt.goal = receipt.run ? goalDiscoveryFor({ step: 'next', address: receipt.run }) : undefined
  mkdirSync(runs, { recursive: true }); writeFileSync(join(runs, `${receipt.run ?? 'incomplete-suboptimal-speedup'}.json`), text)
  console.log(`RECEIPT ${JSON.stringify(receipt)}`)
  return receipt
}

type Plan = { allowed: boolean; action: string; command: { cmd: string; args: string[] }; input?: string | null; worktree?: string | null; decision?: { says?: string } | null; refused?: string }
/** Runs an asked action: planned by the repository tool's rules against the facts the caller read (the last receipt, the approval), run with no
 *  shell, each line streamed, then recorded; an action the rules refuse answers its plan and runs nothing; next runs its waves here. */
export const runMachine = async (args: Record<string, unknown>, cwd: string, onProgress: (p: MachineProgress) => void = () => {}, o: { facts?: Record<string, unknown>; times?: Record<string, readonly number[]> } = {}) => {
  const { caller } = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts') as { caller: (name: string) => (a: Record<string, unknown>) => any }
  const repository = caller('repository')
  // the door reads the tree the hook reads: planned with no facts at all, every rule over the staged diff is unmeasured, and an unmeasured
  // rule refuses, so a commit asked here could never be measured. A caller holding its own facts keeps them (the MCP door supplies them)
  const { LITERAL_ROOTS } = await import('../../../../../../../../5/b/3/0/7/9/e/2/index.ts')
  const gitAt = async (...a: string[]) => (await spawnRun('git', a, { cwd, env: indexEnv(cwd) })).stdout.trim()
  if (args.action === 'patch' && typeof args.patch === 'string') {
    const { auditStagedShadcnDiff } = await import('../../../../../../../../f/1/d/1/3/a/e/6/index.ts')
    const sd = auditStagedShadcnDiff(args.patch)
    if (!sd.holds) {
      const denied: Plan = { allowed: Boolean(0), action: 'patch', command: { cmd: 'git', args: ['apply'] }, refused: sd.evidence, decision: { says: sd.evidence } }
      return { plan: denied, answer: { ...denied, violations: sd.violations } }
    }
  }
  const commitFacts = async () => ({ staged: await stagedOf(gitAt, LITERAL_ROOTS), ...(typeof args.message === 'string' ? { message: args.message } : {}) })
  const facts = o.facts ?? (args.action === 'commit' ? await commitFacts() : {})
  let plan = repository({ machine: { plan: { ...args, facts } } }) as Plan
  // a commit refused only by rules over what the generators write is repaired by them: the door runs them once, offline and fast, stages
  // exactly the files that run changed, and plans the commit again; a rule with no repair, or one still violated, refuses as before. A rule
  // the facts could not measure is repaired the same way: unmeasured refuses exactly as violated does, so it must be able to reopen too
  const decided = (plan as { decision?: { violated?: readonly string[]; unknown?: readonly string[] } | null }).decision
  const violated = decided?.violated ?? [], unmeasured = decided?.unknown ?? [], refused = [...violated, ...unmeasured]
  if (!plan.allowed && args.action === 'commit' && refused.length) {
    const { WORKFLOW_RULES } = await import('../../../../../../../../f/1/d/1/3/a/e/6/index.ts')
    const refusing = WORKFLOW_RULES.filter((w) => refused.includes(w.rule)), fixes = refusing.flatMap((w) => w.fix ?? [])
    if (fixes.length || refusing.some((w) => w.repair === 'next')) {
      const changed = async () => new Map((await spawnRun('git', ['diff', '--name-only'], { cwd })).stdout.split('\n').filter(Boolean).map((p) => [p, existsSync(join(cwd, p)) ? readFileSync(join(cwd, p), 'utf8') : '']))
      const before = await changed()
      onProgress({ progress: 0, message: proseFill(PROSE.quantumProcessingMachineRun_repair, refused.join(', ')) })
      // each fix a refusing gate names, made as the door call it is, then the generators once so what the fixes wrote settles
      for (const f of fixes) { const r = await spawnRun(process.execPath, [SELF, 'step', f.tool, JSON.stringify(f.arguments), '--write'], { cwd, budgetMs: 600_000 }); onProgress({ progress: 0, message: `${r.status === 0 ? '✓' : '✗'} fix ${f.tool} ${JSON.stringify(f.arguments)}` }) }
      await runNext({ cwd, offline: true, fast: true, onLine: (l) => onProgress({ progress: 0, message: l }) })
      const wrote = [...(await changed())].filter(([p, text]) => before.get(p) !== text).map(([p]) => p)
      if (wrote.length) await spawnRun('git', ['add', '--', ...wrote], { cwd })
      // the repair staged what it wrote, so the facts are read again: the second plan judges what is staged now, not what was staged before it
      plan = repository({ machine: { plan: { ...args, facts: o.facts ?? (args.action === 'commit' ? await commitFacts() : {}) } } }) as Plan
    }
  }
  if (!plan.allowed) return { plan, answer: plan }
  const at = plan.worktree ? join(cwd, plan.worktree) : cwd
  const eta = forecastTimes(o.times?.[plan.action] ?? [])
  let progress = 0
  const t0 = clock()
  let receipt: Receipt | null = null, run: Run
  if (plan.action === 'next' || plan.action === 'regenerate') {
    const flags = plan.command.args
    const lines: string[] = []
    receipt = await runNext({ cwd: at, offline: flags.includes('--offline'), fast: flags.includes('--fast'), generators: plan.action === 'regenerate', onLine: (l) => { lines.push(l); if (STEP_LINE.test(l)) onProgress({ progress: ++progress, message: l }) } })
    run = { status: receipt.red ? 1 : 0, stdout: lines.join('\n'), stderr: '', ms: clock() - t0, timedOut: false }
  } else run = await spawnRun(plan.command.cmd, plan.command.args, { cwd: at, input: plan.input ?? null, onLine: (l) => onProgress({ progress: ++progress, message: l }) })
  if (run.timedOut) { const fx = await persistTimeoutForensics(at, [{ source: 'spawn', target: plan.action, budgetMs: run.ms, elapsedMs: run.ms, signal: 'SIGKILL', tail: `${plan.command.cmd}:${run.stderr.slice(0, 120)}` }]); onProgress({ progress: ++progress, message: `⏱ timeout→forensics ${fx.receipt}` }) }
  // a merge left with conflicts: the generated files are taken from the base before any generator runs, and only a hand-written conflict
  // keeps the merge red, named for its author (uuidna/qpu#254)
  if (plan.action === 'merge' && run.status !== 0 && (await spawnRun('git', ['rev-parse', '-q', '--verify', 'MERGE_HEAD'], { cwd: at })).status === 0) {
    const taken = await takeGenerated(async (...a: string[]) => (await spawnRun('git', a, { cwd: at })).stdout.trim())
    run = { ...run, status: taken.hand.length ? run.status : 0, stdout: `${run.stdout}\n${JSON.stringify(taken)}` }
  }
  const record = repository({ machine: { record: { action: plan.action, command: plan.command, status: run.status, stdout: run.stdout, stderr: run.stderr, ms: run.ms, root: at, home: homedir(), input: plan.input ?? null } } }) as { says: string; ok: boolean; redacted: number; entry: { id: string; kind: string; from: string; body: Record<string, unknown>; sha256: string } }
  if (receipt) record.entry.body = { ...record.entry.body, receipt }
  // the verdict alone, read from the redacted output: each gate's line, each hook's decision and each red step, once each and whole, as the record holds it,
  // so a harness that repeats a commit or a push reads a few hundred bytes where the record holds tens of thousands; each line is held once, by
  // the record, and kept by the filter (CirqBridge.brief_sound)
  const brief = [...new Set(String(record.entry.body.output ?? '').split(/\n|\\n/).map((l) => l.trim()).filter((l) => /^([✓✗?] [a-z-]+:|hook [a-z-]+:|RED STEP)/.test(l)))]
  const stash = plan.action === 'set-aside' && run.status === 0 ? (await spawnRun('git', ['rev-parse', '-q', '--verify', 'refs/stash'], { cwd: at })).stdout.trim() || null : null
  return { plan, record, answer: { plan: { action: plan.action, command: plan.command, decision: plan.decision?.says ?? null }, eta, brief, record: { says: record.says, ok: record.ok, redacted: record.redacted, entry: record.entry }, ...(receipt ? { receipt: { green: receipt.green, red: receipt.red, skipped: receipt.skipped, wallMs: receipt.wallMs, red_steps: receipt.steps.filter((s) => s.status === 'red').map((s) => s.name) } } : {}), ...(stash ? { stash } : {}) } }
}

/** The local Worker the e2e step replays against: kept when it answers on :3000, else started and stopped after. */
const serveLocal = async (cwd: string) => {
  const answers = async () => { try { return (await fetch('http://localhost:3000/api/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: '{"jsonrpc":"2.0","id":1,"method":"tools/list"}', signal: within(5000) })).ok } catch { return false } }
  if (await answers()) return null
  const child = spawn('npm', ['run', '-s', 'dev'], { cwd, detached: true, stdio: 'ignore' })
  for (let i = 0; i < 90 && !(await answers()); i++) await new Promise((r) => setTimeout(r, 1000))
  return () => { try { process.kill(-child.pid!, 'SIGTERM') } catch { /* gone */ } }
}

/** The staged tree: the index (the one git hands the hook in GIT_INDEX_FILE, a commit by pathspec's own) checked out into a directory of its
 *  own whose git is the repository's, the untracked tools (node_modules, .lake, .qpu) linked into it entry by entry, a link into the tree itself
 *  turned to the copy, and the command run there; so what decides reads exactly what the commit will hold, and one session's unstaged work
 *  never decides another's commit. What the command stages there (a generator's output) is in the index already; it is copied to the working
 *  tree where that file held no unstaged edit of its own, and left as it was where it did. The directory is removed after. */
const inStagedTree = async (cwd: string, cmd: string, args: readonly string[], onLine?: (line: string) => void): Promise<Run> => {
  // a relative GIT_INDEX_FILE or GIT_DIR names a file under the repository; resolved here so the copy reads the same index
  const env = Object.fromEntries((['GIT_INDEX_FILE', 'GIT_DIR'] as const).flatMap((k) => { const v = process.env[k]; return v && !isAbsolute(v) ? [[k, resolve(cwd, v)]] : [] }))
  const git = async (a: string[], input?: string) => { const r = await spawnRun('git', a, { cwd, env, input }); if (r.status !== 0) throw new Error(`git ${a[0]} ended with status ${r.status}: ${r.stderr.trim()}`); return r.stdout }
  const indexed = async () => new Map((await git(['ls-files', '-s', '-z'])).split('\0').filter(Boolean).map((l) => [l.slice(l.indexOf('\t') + 1), l.split(' ')[1]!] as const))
  const gitDir = (await git(['rev-parse', '--absolute-git-dir'])).trim(), commonRoot = dirname(resolve(cwd, (await git(['rev-parse', '--git-common-dir'])).trim())), before = await indexed()
  const dir = mkdtempSync(join(tmpdir(), 'qpu-staged-')), root = realpathSync(cwd)
  const inside = (p: string, root: string) => p === root || p.startsWith(root + sep)
  // each entry a link to the tool's own; a scope (@x) a directory of links; an entry whose real path is in the tree outside the tool, the copy's
  const link = (top: string, from: string, to: string) => {
    mkdirSync(to, { recursive: true })
    for (const e of readdirSync(from, { withFileTypes: true })) {
      const at = join(from, e.name)
      if (e.name.startsWith('@') && e.isDirectory()) { link(top, at, join(to, e.name)); continue }
      let real = at; try { real = realpathSync(at) } catch { /* a dangling link stays as it is */ }
      symlinkSync(inside(real, root) && !inside(real, top) ? join(dir, relative(root, real)) : at, join(to, e.name))
    }
  }
  try {
    await git(['checkout-index', '--all', `--prefix=${dir}${sep}`])
    writeFileSync(join(dir, '.git'), `gitdir: ${gitDir}\n`)
    // the cache is one directory for the tree and its copies: linked whole, so a kind of answer this tree has not kept before is kept where the
    // tree can read it again rather than in a copy that is about to be deleted. Mirrored entry by entry it was not: a directory absent here
    // became a real one in the copy, and every step receipt a run earned there died with it, so the next run ran every step again
    mkdirSync(join(cwd, '.qpu'), { recursive: true }); symlinkSync(realpathSync(join(cwd, '.qpu')), join(dir, '.qpu'))
    for (const name of ['node_modules', '.lake']) { const top = existsSync(join(cwd, name)) ? join(cwd, name) : join(commonRoot, name); if (existsSync(top)) link(realpathSync(top), top, join(dir, name)) }
    // the site build is an ignored output (docs/* in .gitignore) that the tests read as `npm run site` left it, so it is never in the index: linked
    // whole where the tree holds it, like .qpu, or every test that reads docs/dist fails ENOENT in the copy while passing in the tree
    for (const rel of ['docs/dist']) { const top = join(cwd, rel); if (existsSync(top)) { mkdirSync(dirname(join(dir, rel)), { recursive: true }); symlinkSync(realpathSync(top), join(dir, rel)) } }
    // the command finds the repository through the copy's .git and is told the index by name; git's own variables are withheld from it, because a
    // tool it runs that keeps repositories of its own (Lake, in .lake/packages) would read this repository in their place and delete what it took for changed
    const index = process.env.GIT_INDEX_FILE ? resolve(cwd, process.env.GIT_INDEX_FILE) : undefined
    const r = await spawnRun(cmd, args, { cwd: dir, env: { GIT_DIR: undefined, GIT_INDEX_FILE: undefined, GIT_WORK_TREE: undefined, QPU_STAGED_INDEX: index, QPU_STAGED_AT: realpathSync(dir), QPU_STAGED_FROM: cwd }, onLine })
    const moved = [...(await indexed())].filter(([p, blob]) => before.get(p) !== blob && lstatSync(join(dir, p), { throwIfNoEntry: false })?.isFile())
    const present = moved.filter(([p]) => existsSync(join(cwd, p)))
    const hashed = present.length ? (await git(['hash-object', '--stdin-paths'], present.map(([p]) => p).join('\n'))).split('\n') : []
    const held = new Map(present.map(([p], i) => [p, hashed[i]!]))
    for (const [p] of moved) if ((held.get(p) ?? null) === (before.get(p) ?? null)) { mkdirSync(dirname(join(cwd, p)), { recursive: true }); copyFileSync(join(dir, p), join(cwd, p)) }
    return r
  } finally { rmSync(dir, { recursive: true, force: true }) }
}

/** The index this repository's own git reads in a hook: the one the commit holds, named by the staged run for its copy alone, so a runner at work
 *  on any other tree reads that tree's own; git's own where none is named. */
const indexEnv = (cwd: string) => (process.env.QPU_STAGED_INDEX && process.env.QPU_STAGED_AT === realpathSync(cwd) ? { GIT_INDEX_FILE: process.env.QPU_STAGED_INDEX } : undefined)

/** The fakes the table names, found in the tracked tree: each finder is one git command over its paths, and what a kernel theorem or the
 *  finder's standing list holds is no finding. The hooks decide by them, the `fakes` action prints them, and the deploy runs that action first. */
const findFakes = async (cwd: string): Promise<string[]> => {
  const held = new Set<string>(THEOREMS.map((t) => t.key)), git = async (...a: string[]) => (await spawnRun('git', a, { cwd, env: indexEnv(cwd) })).stdout.trim()
  return (await Promise.all(TABLES.FAKES.map(async (k) => [...new Set((await git(...k.git, '--', ...k.paths)).split('\n'))].filter((l) => l && !('standing' in k && (held.has(l) || (k.standing as readonly string[]).includes(l)))).map((l) => `${k.fake}: ${l}`)))).flat()
}

/** A git hook as the client of its workflow (repository { workflow }): its steps walked as the door answers them (next run here, a command spawned,
 *  the generated files compared before they are staged), the facts read (the receipt, the staged diff of the hand-written roots, the workflow files,
 *  the message, the packed package, the gate's decoding) and the decision obeyed: a refused rule or a red step ends the hook with status 1. */
/** The tree's changed and untracked files, each with the hash of its content: two states compared name the files written between them. */
export const writtenState = async (cwd: string): Promise<Map<string, string>> => {
  const listed = await spawnRun('git', ['status', '--porcelain', '-z', '--untracked-files=all'], { cwd, env: indexEnv(cwd) })
  const paths = listed.stdout.split('\0').filter((e) => e.length > 3).map((e) => e.slice(3)).filter((p) => existsSync(join(cwd, p)) && !statSync(join(cwd, p)).isDirectory())
  if (!paths.length) return new Map()
  const hashed = await spawnRun('git', ['hash-object', '--stdin-paths'], { cwd, input: paths.join('\n') + '\n' })
  const hashes = hashed.stdout.trim().split('\n')
  return new Map(paths.map((p, i) => [p, hashes[i] ?? '']))
}
const GENERATED = /^\/\/ generated by |(automatically|generated) by payload|generated by configure \{/im
/** The stage step after the gate's run: what the generators wrote, read off the tree, never off a list (a changed file whose head names its
 *  generator, or any file the run changed, whatever its format: .tex, SKILL.md and settings JSON carry no header). After a green run it is
 *  staged with the commit, beside the files the step names; after a red one nothing is staged and each is named drifted, a staged copy that is
 *  not what its generator writes, so a stale index reads as a stale index and not as what the stale copy lacks (uuidna/qpu#252). */
export const stageWritten = async (git: (...a: string[]) => Promise<string>, cwd: string, before: Map<string, string> | null, named: readonly string[], red: boolean) => {
  const changed = (await git('diff', '--name-only')).split('\n').filter((p) => p && existsSync(join(cwd, p)))
  const after = before ? await writtenState(cwd) : null
  const ran = after ? [...after].filter(([p, h]) => before!.get(p) !== h).map(([p]) => p) : []
  const written = [...new Set([...changed.filter((p) => GENERATED.test(headOf(readFileSync(join(cwd, p), 'utf8')))), ...ran])]
  if (red) return { drifted: written, staged: [] as string[] }
  const files = [...new Set([...named.filter((p) => existsSync(join(cwd, p))), ...written])]; if (files.length) await git('add', '-A', '--', ...files)
  return { drifted: [] as string[], staged: written }
}
/** A merge of the base left with conflicts: each conflicted file whose base copy is generated (its head names its generator, or it carries the
 *  device's reading below the hardware mark) is taken from the base and staged, so the generators run over the base's own copy and its exports,
 *  as the catchup plan takes them; a hand-written conflict is left as git left it, for its author (uuidna/qpu#254). */
export const takeGenerated = async (git: (...a: string[]) => Promise<string>) => {
  const left = (await git('diff', '--name-only', '--diff-filter=U')).split('\n').filter(Boolean), generated: string[] = [], hand: string[] = []
  for (const p of left) { const base = await git('show', `MERGE_HEAD:${p}`); (GENERATED.test(headOf(base)) || base.includes(HARDWARE_MARK) ? generated : hand).push(p) }
  if (generated.length) { await git('checkout', '--theirs', '--', ...generated); await git('add', '--', ...generated) }
  return { generated, hand }
}
/** A merge's own diff (uuidna/qpu#247): of the diff against HEAD, each line added or removed that the diff against the merged branch shows too,
 *  as often as both show it, since a line either parent holds is that parent's. A file left with no line of its own is not this commit's, and a
 *  file is new only where neither parent holds it. */
export const mergeOwn = (ours: string, theirs: string): string => {
  const sections = (d: string) => d.split(/^(?=diff --git )/m).filter((s) => s.startsWith('diff --git '))
  // a section is named by its +++ line, or by its --- line where the file is deleted: one anchored match each, as newEntries reads it
  const pathOf = (s: string) => /^\+\+\+ b\/(.+)$/m.exec(s)?.[1] ?? /^--- a\/(.+)$/m.exec(s)?.[1] ?? ''
  const of = new Map(sections(theirs).map((s) => [pathOf(s), s]))
  return sections(ours).flatMap((s) => {
    const other = of.get(pathOf(s)), lines = s.split('\n'), at = lines.findIndex((l) => l.startsWith('@@'))
    if (!other || at === -1) return []
    const held = new Map([] as [string, number][]), body = other.split('\n')
    for (const l of body.slice(Math.max(0, body.findIndex((x) => x.startsWith('@@'))))) if (l[0] === '+' || l[0] === '-') held.set(l, (held.get(l) ?? 0) + 1)
    const own = lines.slice(at).filter((l) => { const n = held.get(l) ?? 0; if (!(l[0] === '+' || l[0] === '-') || !n) return false; held.set(l, n - 1); return true })
    if (!own.length) return []
    return [[...lines.slice(0, at).filter((l) => !l.startsWith('new file mode') || /^new file mode/m.test(other)), ...own].join('\n') + '\n']
  }).join('')
}
/** The staged facts every pre-commit rule over the diff reads: the diff across the literal roots, which of its files are generated, and the
 *  paths a merge or a move already holds. It takes the git caller rather than making one, so the hook and the door read one tree the one way. */
export const stagedOf = async (git: (...a: string[]) => Promise<string>, roots: readonly string[]) => {
  // a merge's own code is what neither parent holds: the diff against HEAD kept only where the diff against the merged branch agrees (mergeOwn)
  const merging = await git('rev-parse', '-q', '--verify', 'MERGE_HEAD'), read = (...against: string[]) => git('diff', '--cached', '-U0', '--no-color', '--no-renames', ...against, '--', ...roots)
  const diff = merging ? mergeOwn(await read(), await read(merging)) : await read(), generated: string[] = []
  // generated is what names its generator in its head, or carries the device's reading below the hardware mark (the copies of the one text)
  for (const f of [...diff.matchAll(/^\+\+\+ b\/(.+)$/gm)].map((m) => m[1]!)) { const text = await git('show', `:${f}`); if (GENERATED.test(headOf(text)) || text.includes(HARDWARE_MARK)) generated.push(f) }
  // a file this commit only moves is held already, under its old path
  const moved = (await git('diff', '--cached', '--name-status', '--find-renames', '--diff-filter=R', '--', ...roots)).split('\n').flatMap((l) => { const [, , to] = l.split('\t'); return to ? [to] : [] })
  return { diff, generated, ...(moved.length ? { parents: moved } : {}) }
}
/** The unlinked prose list as the tree holds it now, read from its generated file: a gate decided after the generators judges what they
 *  wrote, never the copy this process loaded before they ran. */
export const unlinkedOnDisk = (cwd: string): string[] | null => {
  const file = join(cwd, 'src/quantum/uuid/programs/3/7/2/f/3/1/1/5/index.ts')
  const list = existsSync(file) ? /=\s*(\[[\s\S]*\])\s*$/m.exec(readFileSync(file, 'utf8'))?.[1] : undefined
  return list ? (JSON.parse(list) as string[]) : null
}
const runHook = async (name: string, rest: readonly string[], cwd: string) => {
  // the workflow before a push decides on the commit it pushes alone: HEAD's tree checked out on its own, so work going on beside it decides
  // nothing and a push started apart from a session cannot be broken by edits made after the commit; the refs git names on stdin go with it
  if (name === 'pre-push' && !process.env.QPU_STAGED_FROM) {
    const at = mkdtempSync(join(tmpdir(), 'qpu-pushed-')), index = join(at, 'index'), held = process.env.GIT_INDEX_FILE
    const refs = process.stdin.isTTY ? [] : readFileSync(0, 'utf8').split('\n').flatMap((l) => l.split(' ')[2] ?? [])
    if ((await spawnRun('git', ['read-tree', 'HEAD'], { cwd, env: { ...process.env, GIT_INDEX_FILE: index } })).status !== 0) { rmSync(at, { recursive: true, force: true }); console.log(PROSE.quantumProcessingMachineRun_pushedUnread); return 1 }
    process.env.GIT_INDEX_FILE = index
    try { return (await inStagedTree(cwd, process.execPath, [MACHINE_RUNNER, 'hook', name, ...rest.slice(0, 2), ...refs], (l) => console.log(l))).status === 0 ? 0 : 1 }
    finally { if (held === undefined) delete process.env.GIT_INDEX_FILE; else process.env.GIT_INDEX_FILE = held; rmSync(at, { recursive: true, force: true }) }
  }
  // the workflow before a commit decides on the staged tree alone: the hook runs itself again in a checkout of the index, and obeys that run
  if (name === 'pre-commit' && !process.env.QPU_STAGED_FROM) return (await inStagedTree(cwd, process.execPath, [MACHINE_RUNNER, 'hook', name, ...rest], (l) => console.log(l))).status === 0 ? 0 : 1
  const { call } = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts') as { call: Call }, { LITERAL_ROOTS } = await import('../../../../../../../../5/b/3/0/7/9/e/2/index.ts')
  const ask = (a: Record<string, unknown>) => { const r = call('repository', a); if (r.error) throw new Error(r.error.message); return r.result!.structuredContent }
  const git = async (...a: string[]) => (await spawnRun('git', a, { cwd, env: indexEnv(cwd) })).stdout.trim()
  // a workflow after the act reports through the door, so its door is asked for; the others run here, offline
  const after = (AFTER_HOOKS as readonly string[]).includes(name)
  const w = ask({ workflow: name, offline: !after }).workflow as { steps: { id: string; kind: string; detach?: boolean; cmd?: string; args?: string[]; files?: string[] }[] }
  const facts: Record<string, unknown> = { branch: await git('branch', '--show-current') }
  // the remote's own answer for each ref pushed (the branch, where git named none), asked before any step so a ref it declines runs none
  if (name === 'pre-push') facts.remote = await remoteRules(cwd, rest.length > 2 ? rest.slice(2) : [`refs/heads/${facts.branch}`])
  // first and fast: a rule the door marks first is decided before any step runs, and a workflow it refuses runs none
  const first = after ? [] : (ask({ workflow: name, facts }).decision as { rules: { rule: string; first?: boolean; holds: boolean | null; evidence: string }[] }).rules.filter((r) => r.first && r.holds === false)
  if (first.length) { for (const r of first) console.log(`✗ ${r.rule}: ${r.evidence}`); console.log(`hook ${name}: refused first: ${first.map((r) => r.rule).join(', ')}`); return 1 }
  let red = false, before: Map<string, string> | null = null
  for (const s of w.steps) {
    if (s.detach || (s.kind !== 'run' && s.kind !== 'stage')) continue
    // the stage step runs after a red run too, naming what it would have staged as drifted, so the rules decide with the stale index named
    if (s.kind === 'stage') {
      facts.automated = await stageWritten(git, cwd, before, s.files ?? [], red)
      continue
    }
    if (red) continue
    if (s.args?.[1] === 'next') { before = await writtenState(cwd); const r = await runNext({ cwd, offline: s.args.includes('--offline'), fast: s.args.includes('--fast') }); facts.receipt = r; red = r.red > 0; continue }
    const served = s.id === 'e2e' ? await serveLocal(cwd) : null
    const r = await spawnRun(s.cmd!, s.args ?? [], { cwd, onLine: (l) => console.log(l) }); red = r.status !== 0
    served?.()
    if (s.id === 'e2e') { const m = /\{.*\}\s*$/.exec(r.stdout.trim().split('\n').pop() ?? ''); facts.e2e = m ? JSON.parse(m[0]) : null }
  }
  const flows = join(cwd, '.github/workflows')
  facts.workflows = existsSync(flows) ? Object.fromEntries(readdirSync(flows).filter((f) => /\.ya?ml$/.test(f)).map((f) => [`.github/workflows/${f}`, readFileSync(join(flows, f), 'utf8')])) : null
  facts.fakes = await findFakes(cwd)
  facts.unlinked = unlinkedOnDisk(cwd)
  // the whole tree, not the staged diff: every tracked source read for a standard typed instead of named by its key
  facts.iso = isoLiterals(Object.fromEntries((await git('ls-files', '--', 'src/quantum/uuid/programs', 'scripts')).split('\n').filter((p) => p.endsWith('.ts')).map((p) => [p, readFileSync(join(cwd, p), 'utf8')])))
  if (name === 'commit-msg') facts.message = readFileSync(rest[0]!, 'utf8')
  if (name === 'pre-commit') {
    facts.staged = await stagedOf(git, LITERAL_ROOTS)
    // every tool call imprinted: each example and each tool's own call is asked once, the answers that took a second or more are kept under
    // their addresses in the memory of this code, and all are asked again; the slowest read is the time the rule folded reads
    const kernel = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts') as unknown as { handle: (m: object, decided?: boolean, trustedAuth?: TeamFactorAuthInput) => unknown; balancerLoad: (b: readonly Block[], costMs?: number) => number; balancerSnapshot: (p: { onlyNew?: boolean; used?: boolean; address?: string }) => Block[]; configureBalancerRamBudget: (availableRamBytes: number | null) => number }
    const releaseAuth = createAuthorizedReleaseTeamContext()
    const { EXAMPLES } = await import('../../../../../../../../9/d/4/f/e/4/4/2/index.ts'), memory = memoryOf(cwd), slow = new Set<string>()
    const availRam = reclaimable(); kernel.configureBalancerRamBudget(swapUsageBytes() <= availRam ? availRam : null)
    kernel.balancerLoad(memory.read(), 100)
    const tools = ((await kernel.handle(listEnvelope(undefined, 0), false, releaseAuth)) as { result: { tools: { name: string }[] } }).result.tools
    const asked = [...EXAMPLES.map((e) => [e.tool, e.arguments] as const), ...tools.map((t) => [t.name, {}] as const)], pinned = new Map<string, Block>()
    const time = async (capture: boolean) => {
      let slowest = 0
      for (const [tool, args] of asked) {
        const t0 = performance.now(); await kernel.handle(callEnvelope(tool, args, 0), false, releaseAuth); const ms = performance.now() - t0
        if (capture && ms >= 150) { const a = uuid(`${tool}${canonicalText(args)}`); slow.add(a); const b = kernel.balancerSnapshot({ address: a })[0]; if (b) pinned.set(a, b) }
        slowest = Math.max(slowest, ms)
      }
      return slowest
    }
    const computeMs = Math.round(await time(true))
    if (slow.size > 0) {
      const imprinted = kernel.balancerSnapshot({ onlyNew: true }).filter((b) => slow.has(b.address))
      for (const b of imprinted) pinned.set(b.address, b)
      memory.write(imprinted)
      // reload captured slow blocks right before the second pass so earlier balancer writes never evict them before readMs runs
      kernel.balancerLoad([...pinned.values()], 10_000)
    }
    const readMs = slow.size === 0 ? computeMs : Math.round(await time(false))
    facts.calls = { asked: asked.length, computeMs, readMs, seconds: Math.floor(readMs / 1000) }
  }
  if (name === 'pre-push') {
    const dir = join(cwd, 'src/quantum'), pkg = readJson<any>(join(dir, 'package.json')), packed = JSON.parse((await spawnRun('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: dir })).stdout || '[]')[0]?.files?.map((f: { path: string }) => `./${f.path}`) ?? null
    facts.npm = { name: pkg.name, version: pkg.version, license: pkg.license, description: pkg.description, exports: pkg.exports, packed }
  }
  // a push the commit's hook started carries the commit's context: the hook before the push is handed it with the commit and branch it is for
  if (name === 'pre-push' && process.env.QPU_CONTEXT) facts.context = { given: process.env.QPU_CONTEXT, head: await git('rev-parse', 'HEAD'), branch: facts.branch }
  type Decision = { allowed: boolean; says?: string; rules: { rule: string; holds: boolean | null; evidence: string }[] }
  // a workflow after the act reports it to the door: the commit, and for a push every remote-tracking ref that moved (old, new, ref, as git hands them over)
  if (after) {
    facts.commit = { head: await git('rev-parse', 'HEAD'), subject: await git('log', '-1', '--format=%s') }
    if (name === 'post-push') facts.pushed = Array.from({ length: Math.floor(rest.length / 3) }, (_, i) => ({ from: rest[3 * i]!, to: rest[3 * i + 1]!, ref: rest[3 * i + 2]! }))
  }
  const d = ask({ workflow: name, facts }).decision as Decision
  for (const r of d.rules) console.log(`${r.holds === true ? '✓' : r.holds === false ? '✗' : '?'} ${r.rule}: ${r.evidence}`)
  console.log(`hook ${name}: ${after ? 'reported' : d.allowed && !red ? 'allowed' : 'refused'}${d.says ? `: ${d.says}` : ''}`)
  // one pipeline: the hook after a stage starts the next, handing it this stage's context; a rule that does not hold or a detached head starts nothing
  const branch = String(facts.branch ?? ''), chain = w.steps.find((s) => s.detach && (s.id === 'push' || s.id === 'ship'))
  if (after && chain && branch && d.rules.every((r) => r.holds !== false)) {
    const { pipelineContexts } = await import('../../../../../../../../1/3/2/6/0/0/3/e/index.ts'), head = await git('rev-parse', 'HEAD'), contexts = pipelineContexts(head, branch)
    if (chain.id === 'push') {
      console.log(`context commit ${contexts.commit.address}`)
      // where the remote admits no direct push to the branch, or did not answer, the commit goes to a branch of its own named by its context, and that push opens the pull request
      const { admitsDirect } = await import('../../../../../../../../f/1/d/1/3/a/e/6/index.ts'), [to] = await remoteRules(cwd, [`refs/heads/${branch}`])
      const args = admitsDirect(to?.rules, to?.base) ? chain.args ?? [] : (chain.args ?? []).filter((a) => a !== '-u').map((a) => a === 'HEAD' ? `HEAD:refs/heads/ship/${handleOf(contexts.commit.address)}` : a)
      // detached: the push and its pre-push gate outlive the session that committed; its log is read by the next session's start
      console.log(`chain push: started ${args.join(' ')}, log ${startChain(cwd, head, chain.cmd!, args, { QPU_CONTEXT: contexts.commit.address })}`)
    } else {
      // the branch this push moved to this commit, other than the remote's default: its pull request is opened where none is and it is ahead of the default
      const base = (await git('rev-parse', '--abbrev-ref', 'origin/HEAD')).replace(/^origin\//, ''), shipped = rest.flatMap((x, i) => i % 3 === 2 && rest[i - 1] === head && x.startsWith('refs/remotes/origin/') ? [x.slice(20)] : []).find((b) => b !== base)
      if (!shipped) return 0
      const open = await spawnRun('gh', ['pr', 'list', '--head', shipped, '--state', 'open', '--json', 'url', '--jq', '.[0].url'], { cwd }), ahead = Number(await git('rev-list', '--count', `origin/${base}..${head}`))
      console.log(`context push ${contexts.push.address}`)
      if (open.status === 0 && open.stdout.trim()) console.log(`chain ship: ${open.stdout.trim()}`)
      else if (open.status === 0 && ahead > 0) {
        const body = `${await git('log', '-1', '--format=%b')}\n\ncontext: ${contexts.ship.address} (ship) ← ${contexts.push.address} (push) ← ${contexts.commit.address} (commit)`
        const made = await spawnRun(chain.cmd!, [...(chain.args ?? []), '--head', shipped, '--title', await git('log', '-1', '--format=%s'), '--body', body], { cwd })
        console.log(`chain ship: ${made.status === 0 ? made.stdout.trim().split('\n').pop() : `exit ${made.status} ${made.stderr.trim().split('\n').pop()}`}`)
      } else console.log(`chain ship: none, ${open.status === 0 ? `${ahead} commit(s) ahead of ${base}` : `gh exit ${open.status} ${open.stderr.trim().split('\n').pop()}`}`)
    }
  }
  // the act has already happened: a workflow after it reports and never refuses
  return !after && (red || !d.allowed) ? 1 : 0
}

/** An agent hook as the client of its workflow: the call the harness hands over on stdin (the tool, the path a write names, the session's transcript)
 *  and what git and that transcript measure (the milliseconds since a commit last landed, the bytes the session has written) are the facts; the
 *  decision is printed as the harness reads it: deny where a rule refuses, ask where every refused rule is one the owner confirms, nothing where all hold. */
/** Where a detached chain writes: one log per commit and the running push's process id, under the tree's own ignored folder. */
const chainDir = (cwd: string) => join(cwd, '.qpu', 'chain')
/** The rule types the remote applies to each ref, as it answers them (GitHub's rules for a branch); null where it gave no answer, which admits no direct push. */
// the remote's rule types for each ref, and whether it is the default branch; a read the network did not answer is asked again a bounded number
// of times, and one still unanswered stays unread: a timeout is no answer
const remoteRules = async (cwd: string, refs: readonly string[]) => { const base = `refs/heads/${(await spawnRun('git', ['rev-parse', '--abbrev-ref', 'origin/HEAD'], { cwd })).stdout.trim().replace(/^origin\//, '')}`; return Promise.all(refs.map(async (ref) => {
  for (const _ of [0, 1, 2]) { const r = await spawnRun('gh', ['api', `repos/{owner}/{repo}/rules/branches/${ref.replace(/^refs\/heads\//, '')}`, '--jq', '[.[].type]'], { cwd }); try { if (r.status === 0) return { ref, base: ref === base, rules: JSON.parse(r.stdout) as string[] } } catch { break } }
  return { ref, base: ref === base, rules: null }
})) }
/** The push started apart from the session: its own process group, its output to the commit's log, so no session's end stops it. */
export const startChain = (cwd: string, head: string, cmd: string, args: readonly string[], env: Record<string, string> = {}): string => {
  const dir = chainDir(cwd); mkdirSync(dir, { recursive: true })
  const log = join(dir, `${head.slice(0, 12)}.log`), out = openSync(log, 'a')
  const child = spawn(cmd, [...args], { cwd, detached: true, stdio: ['ignore', out, out], env: { ...process.env, ...env } })
  writeFileSync(join(dir, 'pid'), String(child.pid ?? '')); child.unref()
  return relative(cwd, log)
}
/** Every exit of the runner as one stage context: chained to the context a hook handed over (QPU_CONTEXT) or else to the exit before it in
 *  this checkout, kept under the chain folder for the next command and written to stderr, so no reader of an answer on stdout meets it. */
const createExit = async (cwd: string, stage: string, status: number, extra: Record<string, unknown> = {}): Promise<number> => {
  const git = async (...a: string[]) => (await spawnRun('git', a, { cwd })).stdout.trim()
  const { stageContext } = await import('../../../../../../../../1/3/2/6/0/0/3/e/index.ts')
  const dir = chainDir(cwd), file = join(dir, 'exit.json')
  const prev = process.env.QPU_CONTEXT || readJson<{ address?: string }>(file)?.address || null
  const baseExit = stageContext(stage, await git('rev-parse', 'HEAD'), await git('branch', '--show-current'), prev)
  const exit = { ...baseExit, goal: goalDiscoveryFor({ step: stage, address: baseExit.address, prev }), status, ...extra }
  mkdirSync(dir, { recursive: true }); writeFileSync(file, JSON.stringify(exit))
  process.stderr.write(`${JSON.stringify({ exit })}\n`)
  return status
}
/** What a starting session does with the chain: nothing off a branch or on main, wait for a push still running, push a commit the
 *  remote does not hold. */
export const resumeAction = (s: { branch: string; ahead: number; running: boolean }): 'none' | 'running' | 'push' =>
  !s.branch || s.branch === 'main' ? 'none' : s.running ? 'running' : s.ahead > 0 ? 'push' : 'none'
/** The verdict of the last chain: each line that decides or names a fix, read from its log. */
export const chainVerdict = (log: string): string[] => log.split('\n').filter((l) => /^(✗ |hook |chain |FIX |To https)/.test(l))
const resumeChain = async (cwd: string, antigravity = false): Promise<number> => {
  const git = async (...a: string[]) => (await spawnRun('git', a, { cwd })).stdout.trim()
  const branch = await git('branch', '--show-current')
  if (branch) await spawnRun('git', ['fetch', '-q', 'origin', branch], { cwd })
  const upstream = branch && (await git('rev-parse', '--verify', '-q', `origin/${branch}`)) ? `origin/${branch}` : 'origin/main'
  const ahead = Number(await git('rev-list', '--count', `${upstream}..HEAD`)) || 0
  const dir = chainDir(cwd), pidFile = join(dir, 'pid')
  const pid = existsSync(pidFile) ? Number(readFileSync(pidFile, 'utf8')) : 0
  const running = pid > 0 && (() => { try { process.kill(pid, 0); return true } catch { return false } })()
  const logs = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.log')).map((f) => join(dir, f)).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs) : []
  if (!antigravity && logs[0]) for (const line of chainVerdict(readFileSync(logs[0], 'utf8'))) console.log(`last chain ${relative(cwd, logs[0])}: ${line}`)
  const action = resumeAction({ branch, ahead, running })
  const head = await git('rev-parse', 'HEAD')
  const { pipelineContexts } = await import('../../../../../../../../1/3/2/6/0/0/3/e/index.ts')
  const started = action === 'push' ? startChain(cwd, head, 'git', ['push', '-u', 'origin', 'HEAD'], { QPU_CONTEXT: pipelineContexts(head, branch).commit.address }) : null
  const msg = `session-start: ${action}, ${ahead} commit(s) ahead of ${upstream}${started ? `, log ${started}` : ''}`
  console.log(antigravity ? JSON.stringify({ injectSteps: [{ systemMessage: { systemMessage: msg } }] }) : msg)
  return 0
}

const AGY_TOOLS: Record<string, string> = {
  write_file: 'Write',
  edit_file: 'Edit',
  multi_edit: 'MultiEdit',
  notebook_edit: 'NotebookEdit',
  run_command: 'Bash',
  invoke_subagent: 'Agent',
  run_workflow: 'Workflow',
}

export const normalizeAgentHook = (asked: Record<string, unknown>, antigravityFlag = false) => {
  const tc = (asked.toolCall && typeof asked.toolCall === 'object' ? asked.toolCall : null) as { name?: unknown; args?: Record<string, unknown> } | null
  const isAntigravity = Boolean(antigravityFlag || tc || typeof asked.hookEventName === 'string' || Array.isArray(asked.workspacePaths))
  const ti = (asked.tool_input && typeof asked.tool_input === 'object' ? asked.tool_input : {}) as { file_path?: unknown; notebook_path?: unknown; command?: unknown }
  const ta = tc?.args ?? {}
  const rawName = String(tc?.name ?? asked.tool_name ?? '')
  const rawPath = ta.Path ?? ta.TargetFile ?? ti.file_path ?? ti.notebook_path
  const rawCmd = ta.CommandLine ?? ti.command
  return {
    isAntigravity,
    toolName: AGY_TOOLS[rawName] ?? rawName,
    filePath: typeof rawPath === 'string' ? rawPath : undefined,
    command: typeof rawCmd === 'string' ? rawCmd : undefined,
    transcript: typeof asked.transcriptPath === 'string' ? asked.transcriptPath : typeof asked.transcript_path === 'string' ? asked.transcript_path : null,
    eventName: typeof asked.hookEventName === 'string' ? asked.hookEventName : typeof asked.hook_event_name === 'string' ? asked.hook_event_name : undefined,
  }
}

export const formatAgentHook = (
  isAntigravity: boolean,
  eventName: string | undefined,
  decision: 'allow' | 'ask' | 'deny',
  reason: string,
): Record<string, unknown> | null => isAntigravity
  ? { decision, ...(reason ? { reason } : {}) }
  : decision === 'allow'
    ? null
    : { hookSpecificOutput: { hookEventName: eventName, permissionDecision: decision, permissionDecisionReason: reason } }

const runAgentHook = async (name: string, cwd: string, antigravityFlag = false) => {
  if (name === 'session-start') return resumeChain(cwd, antigravityFlag)
  const asked = JSON.parse(readFileSync(0, 'utf8') || '{}') as Record<string, unknown>
  const hook = normalizeAgentHook(asked, antigravityFlag)
  const git = async (at: string, ...a: string[]) => (await spawnRun('git', a, { cwd: at })).stdout.trim()
  const rawTop = await git(cwd, 'rev-parse', '--show-toplevel')
  const treeRoot = realpathSync(rawTop || cwd)
  const held = (dir: string): string => (existsSync(dir) || dir === dirname(dir) ? dir : held(dirname(dir)))
  const rawFile = hook.filePath === undefined ? null : resolve(cwd, hook.filePath)
  const file = rawFile === null ? null : (() => { const d = held(dirname(rawFile)); return join(realpathSync(d), relative(d, rawFile)) })()
  // where a write lands: in this tree (normalized to repo top-level via realpathSync), in another repository, or outside every repository
  const writes: 'tree' | 'repository' | 'outside' | null = file === null ? null : (file === treeRoot || file.startsWith(treeRoot + sep)) ? 'tree' : (await git(held(dirname(file)), 'rev-parse', '--show-toplevel')) ? 'repository' : 'outside'
  const size = (p: string): number => { try { const s = statSync(p); return s.isDirectory() ? readdirSync(p).reduce((n, f) => n + size(join(p, f)), 0) : s.size } catch { return 0 } }
  const facts = { tool: { name: hook.toolName, writes, ...(typeof hook.command === 'string' ? { command: hook.command } : {}) }, landed: { ms: clock() - 1000 * Number(await git(cwd, 'log', '-1', '--format=%ct')), bytes: hook.transcript ? size(hook.transcript) + size(hook.transcript.replace(/\.jsonl$/, '')) : 0 } }
  let d: { allowed: boolean; violated: string[]; unknown: string[]; rules: { rule: string; holds: boolean | null; evidence: string }[] }
  if (name === 'pre-tool') {
    const { decidePreToolWorkflow } = await import('../../../../../../../../f/1/d/1/3/a/e/6/index.ts')
    d = decidePreToolWorkflow(facts)
  } else {
    const { call } = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts') as { call: Call }
    const r = call('repository', { workflow: name, facts }); if (r.error) throw new Error(r.error.message)
    d = r.result!.structuredContent.decision as typeof d
  }
  const decision: 'allow' | 'ask' | 'deny' = d.allowed ? 'allow' : d.unknown.length === 0 && d.violated.every((rule) => (AGENT_CONFIRM_RULES as readonly string[]).includes(rule)) ? 'ask' : 'deny'
  const reason = d.allowed ? '' : d.rules.filter((x) => x.holds !== true).map((x) => `${x.rule}: ${x.evidence}`).join('; ')
  const out = formatAgentHook(hook.isAntigravity, hook.eventName, decision, reason)
  if (out) console.log(JSON.stringify(out))
  return 0
}

// Work that was done by hand becomes the runner's own. settle: the index, the generators and the seed run in rounds until the tree they
// write stops changing, then the check. sync: the default branch is fetched and this branch moved forward to it, only by fast-forward.
// ratchet: the Lean library is built and the meaning gate writes its list again. intake: the work kept outside the tree is taken in
// (runIntake below).
const BASE_BRANCH = 'main'
const SETTLE = { rounds: 4, steps: [['lake', ['run', 'index']], [process.execPath, [MACHINE_RUNNER, 'next', '--generators']], ['lake', ['run', 'seed']]] as const, check: ['lake', ['run', 'check']] as const }
const shown = (cmd: string, args: readonly string[]) => [cmd === process.execPath ? 'node' : cmd, ...args].join(' ')
/** Where the device's own reading starts in a file the build writes: what follows it differs at every run, so nothing compares it. */
export const HARDWARE_MARK = '<!-- hardware -->'
/** The tree the generators write, as one digest: every path git names as changed, with its content up to the hardware mark. */
const treeState = async (cwd: string) => {
  const names = (await spawnRun('git', ['status', '--porcelain=v1', '-z'], { cwd })).stdout.split('\0').filter(Boolean).map((row) => row.slice(3)).sort()
  const digest = createHash('sha256')
  for (const name of names) { digest.update(`${name}\0`); try { const bytes = readFileSync(join(cwd, name)), at = bytes.indexOf(HARDWARE_MARK); digest.update(at < 0 ? bytes : bytes.subarray(0, at)) } catch { digest.update('\0') } }
  return digest.digest('hex')
}
const runSettle = async (cwd: string): Promise<number> => {
  let before = await treeState(cwd)
  for (let round = 1; round <= SETTLE.rounds; round++) {
    for (const [cmd, args] of SETTLE.steps) { const r = await spawnRun(cmd, args, { cwd }); console.log(`${r.status === 0 ? '✓' : '✗'} ${shown(cmd, args)} (${r.ms} ms)`); if (r.status !== 0) { console.log(`${r.stdout}${r.stderr}`.trim().split('\n').slice(-12).join('\n')); return 1 } }
    const after = await treeState(cwd)
    console.log(`round ${round}: ${after === before ? 'settled' : 'changed'}`)
    if (after === before) { const c = await spawnRun(SETTLE.check[0], SETTLE.check[1], { cwd }); console.log(`${c.status === 0 ? '✓' : '✗'} ${shown(...SETTLE.check)} (${c.ms} ms)`); return c.status === 0 ? 0 : 1 }
    before = after
  }
  console.log(`✗ ${SETTLE.rounds} rounds: still changing`)
  return 1
}
const runSync = async (cwd: string, rest: readonly string[] = []): Promise<number> => {
  const syncTimeouts: TimeoutForensicInput[] = []
  const msgIdx = rest.indexOf('-m'), message = msgIdx >= 0 ? rest[msgIdx + 1] : undefined
  const fetchR = await spawnRun('git', ['fetch', 'origin', BASE_BRANCH], { cwd, budgetMs: 60_000 })
  if (fetchR.timedOut) syncTimeouts.push({ source: 'spawn', target: 'git-fetch-origin', budgetMs: 60_000, elapsedMs: fetchR.ms, signal: 'SIGKILL', tail: fetchR.stderr.slice(0, 120) })
  console.log(`${fetchR.status === 0 ? '✓' : '✗'} git fetch origin ${BASE_BRANCH}: ${fetchR.status === 0 ? (`${fetchR.stdout}${fetchR.stderr}`.trim().split('\n').pop() ?? '') : `${fetchR.stdout}${fetchR.stderr}`.trim()}`)
  let commitOk = true, mergeOk = true
  const branch0 = (await spawnRun('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd })).stdout.trim()
  const ahead0 = fetchR.status === 0 ? Number((await spawnRun('git', ['rev-list', '--count', `origin/${BASE_BRANCH}..HEAD`], { cwd })).stdout.trim() || 0) : 0
  if (fetchR.status === 0 && !message && ahead0 === 0) {
    const mR = await spawnRun('git', ['merge', '--ff-only', 'FETCH_HEAD'], { cwd })
    mergeOk = mR.status === 0
    console.log(`${mergeOk ? '✓' : '✗'} ${['git', 'merge', '--ff-only', 'FETCH_HEAD'].join(' ')}: ${`${mR.stdout}${mR.stderr}`.trim().split('\n').pop() ?? ''}`)
  }
  if (message || rest.includes('--commit')) {
    const c = await runMachine({ action: 'commit', message }, cwd)
    commitOk = (c as { record?: { ok?: boolean } }).record?.ok !== false
  }
  const head = (await spawnRun('git', ['rev-parse', '--short', 'HEAD'], { cwd })).stdout.trim()
  const ahead = fetchR.status === 0 ? Number((await spawnRun('git', ['rev-list', '--count', `origin/${BASE_BRANCH}..HEAD`], { cwd })).stdout.trim() || 0) : 0
  const dirty = (await spawnRun('git', ['status', '--porcelain'], { cwd })).stdout.split('\n').filter(Boolean).length
  let pushed = ahead === 0
  if (ahead > 0 && branch0 && rest.includes('--push')) {
    const { pipelineContexts } = await import('../../../../../../../../1/3/2/6/0/0/3/e/index.ts')
    const { admitsDirect } = await import('../../../../../../../../f/1/d/1/3/a/e/6/index.ts')
    const fullHead = (await spawnRun('git', ['rev-parse', 'HEAD'], { cwd })).stdout.trim()
    const ctx = pipelineContexts(fullHead, branch0)
    const [to] = await remoteRules(cwd, [`refs/heads/${branch0}`])
    const pArgs = admitsDirect(to?.rules, to?.base) ? ['push', '-u', 'origin', 'HEAD'] : ['push', 'origin', `HEAD:refs/heads/ship/${handleOf(ctx.commit.address)}`]
    console.log(`chain push: started ${pArgs.join(' ')}, log ${startChain(cwd, fullHead, 'git', pArgs, { QPU_CONTEXT: ctx.commit.address })}`)
    pushed = true
  }
  const repoStates: { repo: string; branch: string; head: string; dirty: number; ahead: number; pushed: boolean }[] = [{ repo: 'uuidna/qpu', branch: branch0 || BASE_BRANCH, head, dirty, ahead, pushed }]
  for (const rel of ['../../ceccec/psg', '../psg']) {
    const p = resolve(cwd, rel)
    if (!existsSync(join(p, '.git'))) continue
    const pBranch = (await spawnRun('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd: p })).stdout.trim()
    const pHead = (await spawnRun('git', ['rev-parse', '--short', 'HEAD'], { cwd: p })).stdout.trim()
    const pDirty = (await spawnRun('git', ['status', '--porcelain'], { cwd: p })).stdout.split('\n').filter(Boolean).length
    repoStates.push({ repo: 'ceccec/psg', branch: pBranch || BASE_BRANCH, head: pHead, dirty: pDirty, ahead: 0, pushed: pDirty === 0 })
    break
  }
  const { coordinatePublishedReleaseSync } = await import('../../../../../../../../3/2/7/5/4/2/0/1/index.ts')
  if (syncTimeouts.length > 0) await persistTimeoutForensics(cwd, syncTimeouts)
  const coord = coordinatePublishedReleaseSync({ repoStates, timeouts: syncTimeouts })
  console.log(JSON.stringify(coord))
  return fetchR.status === 0 && mergeOk && commitOk && coord.holds ? 0 : 1
}
const runRatchet = async (cwd: string): Promise<number> => {
  for (const [args, env] of [[['build', 'Qpu'], {}], [['env', 'lean', 'lean/Gate.lean'], { MEANING_RATCHET: '1' }]] as const) { const r = await spawnRun('lake', args, { cwd, env }), out = `${r.stdout}${r.stderr}`.trim().split('\n'); console.log(`${r.status === 0 ? '✓' : '✗'} ${shown('lake', args)}: ${r.status === 0 ? (out.pop() ?? '') : out.join('\n')}`); if (r.status !== 0) return 1 }
  return 0
}
// retire: each workspace beside the tree retired without losing work. The repository door plans it and its retire workflow decides each
// removal (Config.retire_keeps_work); without --confirm and the workspaces named, the plans are printed and nothing runs.
const RETIRE_WAIT = { ms: 60 * 60 * 1000, every: 5000 }
/** Every workspace of this repository beside the main working tree and the one the runner stands in, as git measures it now. */
const workspacesOf = async (cwd: string) => {
  const git = async (at: string, ...a: string[]) => (await spawnRun('git', a, { cwd: at })).stdout.trim()
  const here = realpathSync(await git(cwd, 'rev-parse', '--show-toplevel'))
  const blocks = (await git(cwd, 'worktree', 'list', '--porcelain')).split('\n\n').map((b) => new Map(b.split('\n').map((l) => { const i = l.indexOf(' '); return [i < 0 ? l : l.slice(0, i), i < 0 ? '' : l.slice(i + 1)] as const })))
  const found: { path: string; name: string; branch: string | null; head: string; onBranch: boolean; uncommitted: number; pushing: boolean; pushed: boolean; differs: string[] | null }[] = []
  // the files main would change with the head merged into it (a conflicted file among them), those whose head on main names their generator left
  // out; the door decides from them whether main already holds the work
  const mainTree = await git(cwd, 'rev-parse', 'origin/main^{tree}')
  const differsFrom = async (head: string) => {
    const m = await spawnRun('git', ['merge-tree', '--write-tree', 'origin/main', head], { cwd }), tree = m.stdout.split('\n')[0]!.trim()
    if ((m.status !== 0 && m.status !== 1) || !/^[0-9a-f]{40,64}$/.test(tree)) return null
    const paths = (await git(cwd, 'diff', '--name-only', mainTree, tree)).split('\n').filter(Boolean), out: string[] = []
    for (const p of paths) if (!GENERATED.test(headOf(await git(cwd, 'show', `origin/main:${p}`)))) out.push(p)
    return out
  }
  // the first block is the main working tree, never retired; nor is the workspace the runner stands in, nor one whose folder is gone
  for (const b of blocks.slice(1)) {
    const listed = b.get('worktree') ?? ''
    if (!listed || b.has('bare') || !existsSync(listed)) continue
    const path = realpathSync(listed)
    if (path === here) continue
    const branch = b.get('branch')?.replace(/^refs\/heads\//, '') ?? null, head = b.get('HEAD') ?? ''
    const uncommitted = (await git(path, 'status', '--porcelain=v1')).split('\n').filter(Boolean).length
    const onBranch = branch !== null || (await git(cwd, 'branch', '--contains', head, '--format=%(refname)')).length > 0
    const pidFile = join(path, '.qpu', 'chain', 'pid'), pid = existsSync(pidFile) ? Number(readFileSync(pidFile, 'utf8')) : 0
    const pushing = pid > 0 && (() => { try { process.kill(pid, 0); return true } catch { return false } })()
    const pushed = branch !== null && (await git(cwd, 'ls-remote', '--heads', 'origin', `refs/heads/${branch}`)).split(/\s/)[0] === head
    found.push({ path, name: basename(path), branch, head, onBranch, uncommitted, pushing, pushed, differs: head === '' ? null : await differsFrom(head) })
  }
  return found
}
const runRetire = async (rest: readonly string[], cwd: string): Promise<number> => {
  const { call } = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts') as { call: Call }
  type Step = { at: 'workspace' | 'tree'; argv: string[]; input?: string }
  type Workspace = Awaited<ReturnType<typeof workspacesOf>>[number]
  // the door answers the plan and the rules over the workspace as measured now
  const ask = async (w: Workspace) => {
    const branches = (await spawnRun('git', ['branch', '--format=%(refname:short)'], { cwd })).stdout.split('\n').filter(Boolean)
    const a = call('repository', { workflow: 'retire', facts: { workspaces: [w], branches } }); if (a.error) throw new Error(a.error.message)
    const s = a.result!.structuredContent as { plans: { steps: Step[]; refused: string | null }[]; decision: { allowed: boolean; rules: { rule: string; holds: boolean | null; evidence: string }[] } }
    return { plan: s.plans[0]!, decision: s.decision }
  }
  const shown = (s: Step) => `[${s.at}] ${s.argv.join(' ')}`
  const run = async (w: Workspace, steps: readonly Step[]) => {
    for (const s of steps) {
      const r = await spawnRun(s.argv[0]!, s.argv.slice(1), { cwd: s.at === 'tree' ? cwd : w.path, input: s.input ?? null })
      console.log(`${r.status === 0 ? '✓' : '✗'} ${w.name}: ${shown(s)}`)
      if (r.status !== 0) { console.log(`${r.stdout}${r.stderr}`.trim().split('\n').slice(-12).join('\n')); return false }
    }
    return true
  }
  const confirm = rest.includes('--confirm'), named = rest.filter((r) => r !== '--confirm').map((p) => resolve(cwd, p)).map((p) => (existsSync(p) ? realpathSync(p) : p))
  const all = await workspacesOf(cwd), unknown = named.filter((p) => !all.some((w) => w.path === p))
  for (const p of unknown) console.log(`✗ ${p}: no workspace of this tree`)
  let red = unknown.length > 0
  for (const w of named.length ? all.filter((x) => named.includes(x.path)) : all) {
    const { plan } = await ask(w)
    if (!confirm || !named.length) { console.log(`${w.name} (${w.branch ?? 'detached'}, ${w.uncommitted} uncommitted${w.pushing ? ', pushing' : ''}): ${plan.refused ?? plan.steps.map(shown).join(' → ')}`); continue }
    // the first pass keeps the work in the workspace: a new branch, and a commit of what was left uncommitted
    if (plan.refused) { console.log(`✗ ${w.name}: ${plan.refused}`); red = true; continue }
    if (!(await run(w, plan.steps.filter((s) => s.at === 'workspace')))) { red = true; continue }
    // measured again, waiting while a push its commit's chain started still runs in it; the workflow's rules decide the removal
    const measure = async () => (await workspacesOf(cwd)).find((x) => x.path === w.path)
    let now = await measure()
    for (const until = clock() + RETIRE_WAIT.ms; now?.pushing && clock() < until; now = await measure()) await new Promise((r) => setTimeout(r, RETIRE_WAIT.every))
    if (!now) { console.log(`✗ ${w.name}: no longer a workspace of this tree`); red = true; continue }
    const second = await ask(now)
    for (const x of second.decision.rules) console.log(`${x.holds === true ? '✓' : '✗'} ${x.rule}: ${x.evidence}`)
    // the second pass: git's own removal, which refuses a workspace that still holds work, then the branch pushed under its own name
    if (!second.decision.allowed || !(await run(now, second.plan.steps))) red = true
  }
  return red ? 1 : 0
}
// catchup: each branch brought up to its base without losing work or pushing a merge that is not deploy green. The repository door plans it and
// its catchup workflow decides each commit (Config.catchup_commits_green); without --confirm and the branches named, the plans are printed and
// nothing runs. What the generators write is read off the tree, never off a list: every conflicted file is taken from the base and the
// generators run over it; a file whose head names its generator or that they wrote again is theirs, every other has its conflict restored.
const runCatchup = async (rest: readonly string[], cwd: string): Promise<number> => {
  const { call } = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts') as { call: Call }
  type Step = CatchupStep
  type Branch = CatchupBranch
  const git = async (at: string, ...a: string[]) => (await spawnRun('git', a, { cwd: at })).stdout.trim()
  const at = rest.indexOf('--base'), base = at >= 0 && rest[at + 1] ? rest[at + 1]! : 'origin/main', confirm = rest.includes('--confirm')
  const named = rest.filter((r, i) => r !== '--confirm' && r !== '--base' && (at < 0 || i !== at + 1))
  const top = realpathSync(await git(cwd, 'rev-parse', '--show-toplevel'))
  const headed = async (ref: string, path: string) => GENERATED.test(headOf(await git(cwd, 'show', `${ref}:${path}`)))
  const ask = (b: Branch) => {
    const a = call('repository', { workflow: 'catchup', facts: { catchup: [b] } }); if (a.error) throw new Error(a.error.message)
    const s = a.result!.structuredContent as { plans: { prepare: Step[]; regenerate: Step[]; verify: Step[]; commit: Step[] }[]; decision: { allowed: boolean; rules: { rule: string; holds: boolean | null; evidence: string }[] } }
    return { plan: s.plans[0]!, decision: s.decision }
  }
  const shown = (s: Step) => `[${s.at}] ${s.argv.join(' ')}`
  const run = async (b: Branch, steps: readonly Step[]) => {
    for (const s of steps) {
      const r = await spawnRun(s.argv[0]!, s.argv.slice(1), { cwd: s.at === 'tree' ? cwd : b.path, input: s.input ?? null })
      console.log(`${r.status === 0 ? '✓' : s.mayFail ? '·' : '✗'} ${b.name}: ${shown(s)}`)
      if (r.status !== 0 && !s.mayFail) { console.log(`${r.stdout}${r.stderr}`.trim().split('\n').slice(-12).join('\n')); return false }
    }
    return true
  }
  // the tables the branch changed since it left the base, written again through the textbook door over the base's tables
  const tablesOf = async (ref: string, path: string) => { const line = (await git(cwd, 'show', `${ref}:${path}`)).split('\n')[1] ?? ''; try { return JSON.parse(line.slice(line.indexOf('=') + 1).trim().replace(/ as const;?$/, '')) as Record<string, unknown> } catch { return {} } }
  const ownTables = async (b: Branch, path: string) => {
    const fork = await git(cwd, 'merge-base', b.base, b.name), was = await tablesOf(fork, path), mine = await tablesOf(b.name, path)
    const tables = Object.fromEntries(Object.entries(mine).filter(([k, v]) => JSON.stringify(was[k]) !== JSON.stringify(v)))
    if (!Object.keys(tables).length) return true
    // the tables go to the step as a file (`step … @<file>`): written inline they can pass the system's argument limit (E2BIG)
    const dir = mkdtempSync(join(tmpdir(), 'qpu-catchup-')), asked = join(dir, 'tables.json')
    writeFileSync(asked, JSON.stringify({ scripts: { tablesIndex: { tables } } }))
    try { return (await spawnRun(process.execPath, [process.argv[1]!, 'step', 'textbook', `@${asked}`, '--write'], { cwd: b.path })).status === 0 } finally { rmSync(dir, { recursive: true, force: true }) }
  }
  // without names, every local branch that holds work of its own and lacks some of the base
  const all = (await git(cwd, 'for-each-ref', '--format=%(refname:short)', 'refs/heads')).split('\n').filter(Boolean)
  const counted = async (range: string) => Number(await git(cwd, 'rev-list', '--count', range))
  const names = named.length ? named : (await Promise.all(all.map(async (n) => ((await counted(`${n}..${base}`)) > 0 && (await counted(`${base}..${n}`)) > 0 ? n : null)))).filter((n): n is string => n !== null)
  // the worktree that holds each branch, as git lists them: a branch one holds is merged there, since git adds no second worktree for it
  const holders = new Map((await git(cwd, 'worktree', 'list', '--porcelain')).split('\n\n').flatMap((w) => {
    const at = /^worktree (.+)$/m.exec(w)?.[1], branch = /^branch refs\/heads\/(.+)$/m.exec(w)?.[1]
    return at && branch ? [[branch, at] as const] : []
  }))
  let red = false
  for (const name of names) {
    if (!all.includes(name)) { console.log(`✗ ${name}: no local branch`); red = true; continue }
    const holder = holders.get(name), held = holder !== undefined
    const behind = await counted(`${name}..${base}`), path = holder ?? join(top, '.claude', 'worktrees', name)
    // the conflicts git's own merge would leave, read without touching a tree
    const trial = (await git(cwd, 'merge-tree', '--write-tree', '--name-only', base, name)).split('\n\n')[0]!.split('\n').slice(1).filter(Boolean)
    const marked: string[] = [], other: string[] = []
    for (const p of trial) ((await headed(base, p)) ? marked : other).push(p)
    let b: Branch = { name, base, path, behind, generated: marked, hand: [], e2e: null, deploy: null, ...(held ? { held } : {}) }
    const { plan } = ask(b)
    if (!confirm || !named.length) { console.log(`${name} (behind ${behind}, ${trial.length} conflict(s), ${marked.length} named generated${other.length ? `, read after the generators: ${other.join(', ')}` : ''}): ${[...plan.prepare, ...plan.regenerate, ...plan.verify, ...plan.commit].map(shown).join(' → ')}`); continue }
    if (!behind) { console.log(`✓ ${name}: ${base} held`); continue }
    if (!held && existsSync(path)) { console.log(`✗ ${name}: ${path} exists`); red = true; continue }
    // a held worktree is merged in only as its holder handed it over: work left uncommitted there would be swept into the merge's commit
    const unsaved = held ? (await git(path, 'status', '--porcelain')).split('\n').filter(Boolean) : []
    if (unsaved.length) { console.log(`✗ ${name}: ${path} holds ${unsaved.length} uncommitted change(s)`); red = true; continue }
    if (!(await run(b, plan.prepare))) { red = true; continue }
    // every conflicted file taken from the base, the branch's own tables written again over the base's, then the generators run over it
    const left = (await git(path, 'diff', '--name-only', '--diff-filter=U')).split('\n').filter(Boolean)
    if (left.length) await spawnRun('git', ['checkout', '--theirs', '--', ...left], { cwd: path })
    for (const p of left) if (/tablesIndex/.test(headOf(await git(cwd, 'show', `${base}:${p}`))) && !(await ownTables(b, p))) red = true
    const before = await writtenState(path), ran = await run(b, plan.regenerate), after = await writtenState(path)
    const wrote = new Set([...after].filter(([p, h]) => before.get(p) !== h).map(([p]) => p))
    const generated: string[] = [], hand: string[] = []
    for (const p of left) ((await headed(base, p)) || wrote.has(p) ? generated : hand).push(p)
    // a file the generators do not write is the author's: its conflict is restored for the author to resolve
    if (hand.length) await spawnRun('git', ['checkout', '-m', '--', ...hand], { cwd: path })
    b = { ...b, generated, hand }
    if (ran && !hand.length) {
      // deploy green before the commit: the e2e gate, then a dry-run deploy, with the asset folder it needs made only if absent
      const assets = join(path, 'docs', 'dist'), made = !existsSync(assets)
      if (made) mkdirSync(assets, { recursive: true })
      const e2e = await run(b, plan.verify.slice(0, 1)), deploy = e2e && (await run(b, plan.verify.slice(1)))
      if (made) rmSync(assets, { recursive: true, force: true })
      b = { ...b, e2e, deploy }
    }
    const second = ask(b)
    for (const x of second.decision.rules) console.log(`${x.holds === true ? '✓' : '✗'} ${x.rule}: ${x.evidence}`)
    if (!ran || !second.decision.allowed || !(await run(b, second.plan.commit))) red = true
  }
  return red ? 1 : 0
}
const INTAKE = { scripts:/\.(py|ts|mts|cts|mjs|cjs|js|sh)$/, skipped: /(^|\/)(node_modules|\.git|\.lake)(\/|$)/, scriptBytes: 1 << 18, door: /(?:mcp\.mjs|d\.py)['", ]+['"]?([a-z][a-z-]*)|callEnvelope\('([a-z_]+)'|["']action["']: ?["']([a-z-]+)["']/g, argv: /\[\s*['"](git|lake|node|npx|pnpm|npm|curl|tsc|python3|docker)['"]\s*(?:,\s*\[?\s*['"]([a-z][a-z0-9:-]*)['"])?/g, shell: /^[ \t]*(?:[A-Z_]+=\S+[ \t]+)*(git|lake|node|npx|pnpm|npm|curl|tsc|python3|docker)(?:[ \t]+([a-z][a-z0-9:-]*))?(?![\w./])/gm, runner: /mcp\.mjs|d\.py|machine-run\.ts/ }
/** The work kept outside the tree taken in. Every file is read once and named by its SHA-256, so a content that stands in many places is one piece:
 *  the merge is the RFC 6962 root the seal door computes over the distinct digests in order, decided from the digests alone, wherever the files lay.
 *  A script is read for the doors it calls and for the commands it runs past them; each such command is set beside the door action that already
 *  covers it, or stands as one still to add. The answer holds counts, digests and command names only: no path and no content leaves the list file. */
const runIntake = async (roots: readonly string[], cwd: string): Promise<number> => {
  if (!roots.length) { console.log(JSON.stringify({ phase: 'intake', roots: 0, asked: 'QPU_SCRATCH' })); return 1 }
  const started = clock()
  const { call } = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts') as { call: Call }
  const files: { path: string; bytes: number; sha256: string }[] = [], kinds: Record<string, { files: number; bytes: number }> = {}, doors: Record<string, number> = {}, direct: Record<string, number> = {}
  const count = (into: Record<string, number>, key: string) => { into[key] = (into[key] ?? 0) + 1 }
  const sha256 = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex')
  // the tree's own files by content: a copy of one of them outside the tree is the tree's, and is not read as work done past the doors
  const tracked = new Set((await spawnRun('git', ['ls-files', '-z'], { cwd })).stdout.split('\0').filter(Boolean).flatMap((name) => { try { return [sha256(readFileSync(join(cwd, name)))] } catch { return [] } }))
  let ofTree = 0
  const walk = (at: string, root: string, n: number): void => {
    let s; try { s = lstatSync(at) } catch { return }
    if (s.isSymbolicLink()) return
    if (s.isDirectory()) { let names: string[]; try { names = readdirSync(at).sort() } catch { return }; for (const name of names) walk(join(at, name), root, n); return }
    if (!s.isFile()) return
    let bytes: Buffer; try { bytes = readFileSync(at) } catch { return }
    const path = `${n}/${relative(root, at) || '.'}`, kind = /\.([A-Za-z0-9]+)$/.exec(at)?.[1]?.toLowerCase() ?? ''
    const digest = sha256(bytes)
    files.push({ path, bytes: bytes.length, sha256: digest })
    kinds[kind] = { files: (kinds[kind]?.files ?? 0) + 1, bytes: (kinds[kind]?.bytes ?? 0) + bytes.length }
    if (tracked.has(digest)) { ofTree += 1; return }
    if (INTAKE.scripts.test(at) && !INTAKE.skipped.test(path) && bytes.length <= INTAKE.scriptBytes) {
      const text = bytes.toString('utf8')
      for (const m of text.matchAll(INTAKE.door)) count(doors, (m[1] ?? m[2] ?? m[3])!)
      // a command runs where it heads an argument vector, or a line of a shell script; one that starts the door's own client or the runner is a call
      // through the door, counted above
      for (const m of [...text.matchAll(INTAKE.argv), ...(at.endsWith('.sh') ? text.matchAll(INTAKE.shell) : [])]) if (!INTAKE.runner.test(text.slice(m.index, m.index + m[0].length + 80).split('\n')[0]!)) count(direct, m[2] ? `${m[1]} ${m[2]}` : m[1]!)
    }
  }
  roots.forEach((root, n) => walk(resolve(cwd, root), resolve(cwd, root), n))
  const sizes = new Map(files.map((f) => [f.sha256, f.bytes])), distinct = [...sizes.keys()].sort(), total = files.reduce((n, f) => n + f.bytes, 0)
  const merged = call('seal', { merkle: { leaves: distinct, hex: true } }); if (merged.error) throw new Error(merged.error.message)
  const root = String(merged.result!.structuredContent.root), held = [...sizes.values()].reduce((n, b) => n + b, 0)
  const address = uuid(`intake;${canonicalText({ rfc: 6962, root, distinct: distinct.length, bytes: held })}`), handle = handleOf(address)
  const ranked = (of: Record<string, number>) => Object.entries(of).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
  const covering = (command: string) => { const [cmd, sub] = command.split(' '); return MACHINE_ACTIONS.find((a) => a.cmd === cmd && a.args[0] === sub)?.id ?? null }
  const ms = clock() - started
  const answer = {
    phase: 'intake', roots: roots.length, files: files.length, bytes: total, distinct: distinct.length, distinctBytes: held, repeatedBytes: total - held, ofTree, rfc: 6962, root, address, handle,
    kinds: Object.fromEntries(Object.entries(kinds).sort((a, b) => b[1].bytes - a[1].bytes).slice(0, 12)), doors: Object.fromEntries(ranked(doors)),
    direct: ranked(direct).map(([command, uses]) => ({ command, uses, action: covering(command) })), ms, bytesPerSecond: ms > 0 ? Math.round((total * 1000) / ms) : null,
  }
  const out = join(cwd, '.qpu', 'intake'); mkdirSync(out, { recursive: true }); writeFileSync(join(out, `${handle}.json`), JSON.stringify({ ...answer, list: files }))
  console.log(JSON.stringify(answer))
  return 0
}

/** The fixes a test failure names: each line `FIX {"tool": …, "arguments": {…}}` a test writes into its failure is a door call that repairs what
 *  it found. Only a tool and an arguments object are taken: a fix is a call to one of the tree's own doors, never a shell command. */
export const fixesIn = (output: string): { tool: string; arguments: Record<string, unknown> }[] => {
  const seen = new Set<string>()
  // each line read once: the text from its first FIX { to its last }, so no pattern backtracks over a long line (linear in the output)
  const asked = output.split('\n').flatMap((line) => { const at = line.indexOf('FIX {'), end = line.lastIndexOf('}'); return at >= 0 && end > at ? [line.slice(at + 4, end + 1)] : [] })
  return asked.flatMap((text) => {
    try { const f = JSON.parse(text) as { tool?: unknown; arguments?: unknown }; const key = JSON.stringify(f); if (typeof f.tool !== 'string' || !/^[a-z][a-z0-9-]*$/.test(f.tool) || !f.arguments || typeof f.arguments !== 'object' || seen.has(key)) return []; seen.add(key); return [{ tool: f.tool, arguments: f.arguments as Record<string, unknown> }] } catch { return [] }
  })
}
/** `fix [test…]`: the tests run; every fix their failures name is made as a door call that writes what it returns (the child a generator step
 *  runs); the tests run again. Green before or after is status 0; still red after the fixes is status 1, with what was fixed and what stands. */
const runFix = async (files: readonly string[], cwd: string) => {
  const tests = files.length ? [...files] : ['src/quantum/**/*_test.ts', 'src/quantum/**/*.test.ts']
  const first = await spawnRun(process.execPath, ['--test', ...tests], { cwd, budgetMs: 1_800_000 })
  if (first.status === 0) { console.log('green: nothing to fix'); return 0 }
  const fixes = fixesIn(`${first.stdout}\n${first.stderr}`)
  if (!fixes.length) {
    const raw = `${first.stdout}\n${first.stderr}`.split('\n')
    const failLines = raw.filter((l) => /not ok|AssertionError|Error:|✖|actual:|expected:|SyntaxError|TypeError/.test(l))
    const tail = (failLines.length ? failLines.slice(0, 19) : raw.slice(-19)).join('\n')
    if (tail) console.log(redact(tail, cwd, homedir()))
    console.log(PROSE.quantumProcessingMachineRun_fixNone)
    return 1
  }
  for (const f of fixes) { const r = await spawnRun(process.execPath, [SELF, 'step', f.tool, JSON.stringify(f.arguments), '--write'], { cwd, budgetMs: 600_000 }); console.log(`fix ${f.tool} ${JSON.stringify(f.arguments)}: ${r.status === 0 ? 'applied' : `failed (${(r.stderr || r.stdout).trim().split('\n').at(-1) ?? ''})`}`) }
  const again = await spawnRun(process.execPath, ['--test', ...tests], { cwd, budgetMs: 1_800_000 })
  console.log(again.status === 0 ? `green after ${fixes.length} fix(es)` : proseFill(PROSE.quantumProcessingMachineRun_fixStill, fixes.length))
  return again.status === 0 ? 0 : 1
}

/** `fix --watch [test…]`: the fix run once, then again on every change under src/quantum and lean, a burst of saves taken as one (a quiet
 *  half second), so a failure is shown, fixed by the door call it names and shown green while the code is written. The files a fix writes are
 *  not taken as a change of their own, so a fix never starts another. */
const watchFix = async (files: readonly string[], cwd: string) => {
  const { watch } = await import('node:fs')
  let timer: ReturnType<typeof setTimeout> | null = null, running = false, again = false, quietUntil = 0
  const run = async () => {
    if (running) { again = true; return }
    running = true
    console.log(`— ${stamp()} running`)
    await runFix(files, cwd)
    quietUntil = Date.parse(stamp()) + 1000
    running = false
    if (again) { again = false; void run() }
  }
  for (const dir of ['src/quantum', 'lean']) watch(join(cwd, dir), { recursive: true }, (_, name) => {
    if (!name || !/\.(ts|lean)$/.test(String(name)) || Date.parse(stamp()) < quietUntil) return
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => void run(), 500)
  })
  await run()
  await new Promise(() => {})
}

// the runner from the command line: `step <tool> <json> [--write]` (the child of a door step), `next [--offline] [--fast]`, `fix [--watch] [test…]`, or any allowed action
const isCliEntry = (() => {
  if (!process.argv[1]) return false
  try { return realpathSync(SELF) === realpathSync(fileURLToPath(new URL(process.argv[1], 'file://'))) } catch { return false }
})()
if (isCliEntry) {
  const invokedAsNext = basename(process.argv[1]!) === 'qpu-next'
  const [, , rawAction, ...rawRest] = process.argv
  const action = invokedAsNext ? 'next' : rawAction
  const rest = invokedAsNext ? (rawAction === 'next' ? rawRest : rawAction ? [rawAction, ...rawRest] : rawRest) : rawRest
  // a patch named /dev/stdin is read as a stream to its end: a pipe that is not ready yet answers a whole read with EAGAIN, a stream waits for it
  const readPatch = async (path: string) => { if (path !== '/dev/stdin') return readFileSync(path, 'utf8'); const chunks: Buffer[] = []; for await (const chunk of process.stdin) chunks.push(Buffer.from(chunk)); return Buffer.concat(chunks).toString('utf8') }
  let exitExtra: Record<string, unknown> = {}
  // the arguments as JSON, or @<file> holding the JSON (a list of texts outgrows an argument)
  if (action === 'step') await runStepChild(rest[0]!, rest[1]?.startsWith('@') ? readFileSync(rest[1].slice(1), 'utf8') : rest[1] ?? '{}', rest.includes('--write'), process.cwd(), rest.includes('--json'))
  // `staged <cmd> [args…]`: the command run in a checkout of the index (inStagedTree), its status the runner's
  else if (action === 'staged') process.exitCode = (await inStagedTree(process.cwd(), rest[0]!, rest.slice(1), (l) => console.log(l))).status ?? 1
  // `fakes`: every fake the table's finders name in the tracked tree, one a line; status 1 when any stands
  else if (action === 'fix') { if (rest.includes('--watch')) await watchFix(rest.filter((r) => r !== '--watch'), process.cwd()); else process.exitCode = await runFix(rest, process.cwd()) }
  else if (action === 'fakes') { const found = await findFakes(process.cwd()); for (const f of found) console.log(f); process.exitCode = found.length ? 1 : 0 }
  // an agent's hook that cannot decide denies: a gate that errors closes, never opens (textbook_google_one_door)
  else if (action === 'hook') { const agent = (AGENT_HOOKS as readonly string[]).includes(rest[0] ?? ''), agy = rest.includes('--antigravity'); try { process.exitCode = agent ? await runAgentHook(rest[0]!, process.cwd(), agy) : await runHook(rest[0] ?? '', rest.slice(1), process.cwd()) } catch (e) { if (!agent) throw e; console.log(JSON.stringify(formatAgentHook(agy, 'PreToolUse', 'deny', e instanceof Error ? e.message : String(e)))); process.exitCode = 0 } }
  else if (action === 'next') { const r = await runNext({ cwd: process.cwd(), offline: rest.includes('--offline'), fast: rest.includes('--fast'), generators: rest.includes('--generators'), full: rest.includes('--full'), slim: rest.includes('--slim') ? true : undefined, observeOnly: rest.includes('--observe') }); exitExtra = { green: r.green, red: r.red, skipped: r.skipped, slim: r.slim ?? false, lanes: r.lanes, speedup: r.speedup, uuidSpaceComplete: r.uuidSpaceComplete ?? false, ramProducts: r.ramSpace ? `${r.ramSpace.catalogProductsResident}/${r.ramSpace.catalogProductsTotal}` : null, ramResidentComplete: r.ramSpace?.ramResidentComplete ?? false, timeoutsCount: r.timeoutForensics?.count ?? 0, timeoutForensicsReceipt: r.timeoutForensics?.receipt ?? null, sealed: r.sealed ?? false }; process.exitCode = r.red || r.sealed === false ? 1 : 0 }
  // the work once done by hand: `settle`, `sync`, `ratchet`, and `intake [dir…]` (the directories QPU_SCRATCH names where none is given)
  else if (action === 'settle') process.exitCode = await runSettle(process.cwd())
  else if (action === 'sync') process.exitCode = await runSync(process.cwd(), rest)
  else if (action === 'ratchet') process.exitCode = await runRatchet(process.cwd())
  else if (action === 'retire') process.exitCode = await runRetire(rest, process.cwd())
  else if (action === 'catchup') process.exitCode = await runCatchup(rest, process.cwd())
  else if (action === 'reap') process.exitCode = await runReap(rest, process.cwd())
  else if (action === 'intake') process.exitCode = await runIntake(rest.length ? rest : (process.env.QPU_SCRATCH ?? '').split(':').filter(Boolean), process.cwd())
  else if (action === 'verify-prose') { const txt = rest.includes('--stdin') || !rest.length ? await readPatch('/dev/stdin') : rest.join(' '); const { verifyAnyProseInput } = await import('../../../../../../../../3/2/7/5/4/2/0/1/index.ts'); const res = verifyAnyProseInput({ text: txt, source: 'terminal' }); console.log(JSON.stringify({ phase: res.phase, source: res.source, holds: res.holds, verified: res.verified, inLeanProse: res.inLeanProse, leanProseKey: res.leanProseKey, textSha384: res.textSha384, citedTheorems: res.citedTheorems, matchedIsoTerms: res.matchedIsoTerms, pixelFused: res.pixel.fused, raidSigned: res.raidSigned.verified, receipt: res.receipt, handle: res.handle, violations: res.violations })); process.exitCode = res.holds ? 0 : 1 }
  // any allowed action, its parameters as the MCP door takes them: --files names the paths up to the next flag, --patch the file holding the unified diff
  else if (action) { const at = rest.indexOf('--files'), tail = at >= 0 ? rest.slice(at + 1) : [], end = tail.findIndex((a) => a.startsWith('-')), files = at >= 0 ? (end < 0 ? tail : tail.slice(0, end)) : undefined; const r = await runMachine({ action, confirm: rest.includes('--confirm'), message: rest.includes('-m') ? rest[rest.indexOf('-m') + 1] : undefined, branch: rest.includes('--branch') ? rest[rest.indexOf('--branch') + 1] : undefined, ...(files ? { files } : {}), ...(rest.includes('--patch') ? { patch: await readPatch(rest[rest.indexOf('--patch') + 1]!) } : {}) }, process.cwd()); console.log(JSON.stringify(r.answer)); const held = r.answer as { record?: { entry?: { id?: string } }; stash?: string }; exitExtra = { record: held.record?.entry?.id ?? null, stash: held.stash ?? null }; process.exitCode = (r as { record?: { ok: boolean } }).record?.ok === false ? 1 : 0 }
  else console.log(proseFill(PROSE.quantumProcessingMachineRun_s4, MACHINE_RUNNER, MACHINE_ACTIONS.map((a) => a.id).join(' | ')))
  if (action && !(action === 'hook' && (AGENT_HOOKS as readonly string[]).includes(rest[0] ?? ''))) await createExit(process.cwd(), action === 'step' || action === 'hook' ? `${action} ${rest[0]}` : action, Number(process.exitCode ?? 0), exitExtra)
}
