// The developer machine managed through the MCP, securely: an allow-list of local actions (reads of the tree's state, the writes the
// workflows already name), each planned here — refused with the court's case when the list does not name it, when its parameters are not
// its own, or when the workflow rules decided by theorems refuse it (a commit needs the flow green, a push the rules of pre-push and the
// user's confirmation) — and each run judged here: its output's paths made relative, its leaks redacted by kind, the whole a docket entry
// at its content address with its SHA-256. No shell, no arbitrary command: the runner (machine-run.ts), which the stdio server's machine
// tool calls, executes only the argument vector a plan returns; files are staged and committed by their paths, never all at once.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { LEAN_REGISTER, canonicalText, entryText, fullRegisterCapacity, goalDiscoveryFor, handleOf, openGraphMediaUrl, seal, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { checkWitnesses, superpositionWalk } from '../../../../../../../../d/7/8/3/e/4/6/3/index.ts'
import { listFactors } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { sha256, utf8, hex } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { trimTrailingSlashes } from '../../../../../../../../sdk/path/index.ts'
import { listLeaks, LEAK_PATTERNS } from '../../../../../../../../5/b/3/0/7/9/e/2/index.ts'
import { summonCourt } from '../../../../../../../../1/4/e/7/5/1/4/a/index.ts'
import type { WorkflowFacts } from '../../../../../../../../f/1/d/1/3/a/e/6/index.ts'
type Decide = (name: 'pre-commit' | 'pre-push', facts: WorkflowFacts) => { allowed: boolean; says: string; violated: string[]; unknown: string[] }

type MachineAction = { id: string; kind: 'read' | 'write'; cmd?: string; args: readonly string[]; says: string; needs?: 'message' | 'confirm' | 'branch' | 'file' | 'files' | 'pattern' | 'patch'; workflow?: 'pre-commit' | 'pre-push' }
/** A branch a merge may name: letters, digits, dot, underscore, slash and dash, never starting with a dash (it would be read as an option). */
const BRANCH_RE = /^[A-Za-z0-9._/-]{1,200}$/
const ROWS = TABLES.MACHINE_ROWS as unknown as readonly MachineAction[]
export const MACHINE_ACTIONS = ROWS.map((a) => ({ ...a, cmd: a.cmd ?? 'git', says: a.needs === 'confirm' ? `${a.says}: only on the user's confirmation` : a.says }))

/** The parameters of the actions that discard or move work, checked before anything runs. */
const WORKTREE_RE = /^\.claude\/worktrees\/[A-Za-z0-9._-]{1,120}$/
const FILE_RE = /^(?![/-])(?!.*\.\.)[A-Za-z0-9._/-]{1,300}$/
const TAG_RE = /^archive\/[A-Za-z0-9._-]{1,120}$/
const SHA_RE = /^[0-9a-f]{40}$/

export type MachineRequest = { action?: string; message?: string; files?: readonly string[]; confirm?: boolean; branch?: string; path?: string; tag?: string; commit?: string; from?: string; file?: string; archived?: boolean; worktree?: string; pattern?: string; patch?: string; facts?: WorkflowFacts }
/** The plan of one action: allowed with its argument vector (and the message as its input), or refused with the court's case. */
export const planMachine = (r: MachineRequest, decide: Decide) => {
  const a = MACHINE_ACTIONS.find((x) => x.id === r.action)
  const refuse = (rule: string, why: string, evidence: unknown) => ({ allowed: false as const, action: r.action ?? null, refused: why, court: summonCourt({ gate: `machine ${r.action ?? '?'}`, rule, evidence }), theorems: ['textbook_machine_allow_list', 'textbook_cheap_gates'] })
  if (!a) return refuse('route', proseFill(PROSE.quantumProcessingMachine_s1, String(r.action), MACHINE_ACTIONS.map((x) => x.id).join(', ')), { asked: r.action })
  if (a.needs === 'message' && (typeof r.message !== 'string' || !r.message.trim() || r.message.includes('\u0000'))) return refuse('shape', proseFill(PROSE.quantumProcessingMachine_s2, a.id), { action: a.id })
  if (a.needs === 'branch' && (typeof r.branch !== 'string' || !BRANCH_RE.test(r.branch) || r.branch.startsWith('-'))) return refuse('shape', proseFill(PROSE.quantumProcessingMachine_s3, a.id), { action: a.id, branch: r.branch ?? null })
  if (a.needs === 'confirm' && r.confirm !== true) return refuse('role', proseFill(PROSE.quantumProcessingMachine_s4, a.id), { action: a.id })
  if (r.worktree !== undefined && !WORKTREE_RE.test(String(r.worktree))) return refuse('shape', proseFill(PROSE.quantumProcessingMachine_s5, a.id), { action: a.id })
  // a row's own parameter by its needs: a file after --, a pattern after -e, a patch as the input
  // paths, after --: a stage needs them, a commit may name them so only they are committed
  const paths = Array.isArray(r.files) && r.files.length > 0 && r.files.every((f) => typeof f === 'string' && FILE_RE.test(f)) ? ['--', ...r.files] : null
  if (r.files !== undefined && !paths) return refuse('shape', proseFill(PROSE.quantumProcessingMachine_files, a.id), { action: a.id })
  const param = a.needs === 'files' ? paths : a.needs === 'file' ? (typeof r.file === 'string' && FILE_RE.test(r.file) ? ['--', r.file] : null) : a.needs === 'pattern' ? (typeof r.pattern === 'string' && r.pattern && !r.pattern.includes('\u0000') ? ['-e', r.pattern] : null) : a.needs === 'patch' && typeof r.patch !== 'string' ? null : []
  if (!param) return refuse('shape', `${a.id} takes its ${a.needs}, no NUL`, { action: a.id })
  const worktree = r.worktree ?? null
  const PARAMETRISED: Record<string, () => string[] | null> = {
    'worktree-remove': () => (typeof r.path === 'string' && WORKTREE_RE.test(r.path) ? [...a.args, r.path] : null),
    'branch-delete': () => (typeof r.branch === 'string' && BRANCH_RE.test(r.branch) && !r.branch.startsWith('-') && r.branch !== 'main' ? ['branch', r.archived === true ? '-D' : '-d', r.branch] : null),
    tag: () => (typeof r.tag === 'string' && TAG_RE.test(r.tag) && typeof r.commit === 'string' && SHA_RE.test(r.commit) ? ['tag', r.tag, r.commit] : null),
    port: () => (typeof r.file === 'string' && FILE_RE.test(r.file) && typeof r.from === 'string' && r.from.endsWith(`/${r.file}`) && WORKTREE_RE.test(r.from.slice(0, r.from.length - r.file.length - 1)) ? [r.from, r.file] : null),
  }
  if (PARAMETRISED[a.id]) {
    const args = PARAMETRISED[a.id]!()
    if (!args) return refuse('shape', proseFill(PROSE.quantumProcessingMachine_s6, a.id), { action: a.id })
    return { allowed: true as const, action: a.id, kind: a.kind, command: { cmd: a.cmd, args }, input: null, worktree, decision: null, says: a.says, theorems: ['textbook_machine_allow_list'] }
  }
  const decision = a.workflow ? decide(a.workflow, r.facts ?? {}) : null
  // a commit and a push run their git hook, which reads the facts only it holds (the staged tree, the receipt, the package) and
  // decides the same rules strictly: a rule unknown here is deferred to it, one violated here refuses at once; dispatch runs no hook
  const deferred = (a.workflow === 'pre-commit' || a.id === 'push') && decision && !decision.allowed && decision.violated.length === 0
  if (decision && !decision.allowed && !deferred) return { ...refuse('collision', `the ${a.workflow} rules refuse it: ${decision.says}`, { action: a.id, violated: decision.violated, unknown: decision.unknown }), decision }
  // a merge of the base into a branch resolves no hunk by itself: the runner takes each conflicted generated file from the base before the
  // generators run (takeGenerated), as the catchup plan does, and a hand-written conflict stands for its author (uuidna/qpu#254)
  return { allowed: true as const, action: a.id, kind: a.kind, command: { cmd: a.cmd, args: a.needs === 'branch' ? [...a.args, r.branch!] : [...a.args, ...param, ...(a.needs === 'message' && paths ? paths : [])] }, input: a.needs === 'message' ? r.message : a.needs === 'patch' ? r.patch : null, worktree, decision, deferred: deferred ? decision!.unknown : [], says: a.says, theorems: ['textbook_machine_allow_list'] }
}

export type MachineRun = { action: string; command: { cmd: string; args: readonly string[] }; status: number | null; stdout: string; stderr: string; ms: number; root: string; home?: string; input?: string | null }
/** Paths made relative to the tree (the root as ., the home as ~) and, unless asked not to, every leak redacted by its kind: what any record may hold. */
export const redact = (text: string, root?: string, home?: string, leaks = true) => {
  let t = text; if (root) t = t.split(root).join('.'); if (home) t = t.split(home).join('~')
  if (leaks) for (const p of LEAK_PATTERNS) t = t.replace(p.re, (m) => (p.kind === 'email' && /^[0-9a-f-]{36}@/i.test(m) ? m : `[${p.kind}]`))
  return t
}
/** A run judged: redacted, the record a docket entry at its address. What the run was given on its input (a patch, a message) is named by its
 *  SHA-256, so the address tells two runs apart that printed alike, and a run given nothing keeps the address it had. */
export const recordMachine = (run: MachineRun) => {
  const relative = redact(`${run.stdout}${run.stderr ? `\n${run.stderr}` : ''}`, run.root, run.home, false), found = listLeaks({ output: relative }), output = redact(relative)
  const body = { action: run.action, command: [run.command.cmd, ...run.command.args].join(' '), status: run.status, ms: run.ms, output, leaks: found.byKind, ...(run.input ? { input: hex(sha256(utf8(run.input))) } : {}) }
  const text = entryText({ kind: 'machine', from: 'local', body })
  const id = uuid(text)
  return { entry: { id, kind: 'machine', from: 'local', body, sha256: hex(sha256(utf8(text))) }, ok: run.status === 0, redacted: found.total, says: `${run.action} ${run.status === 0 ? 'ran' : `ended with status ${run.status}`} in ${run.ms} ms; ${found.total ? `${found.total} leak(s) redacted by kind; ` : ''}recorded at ${id}`, theorems: ['textbook_machine_allow_list', 'textbook_leaks_redacted'] }
}

/** One event of the stream: every step start and end, commit, penalty, question, decision and receipt, and a heartbeat every second while work runs. */
type StreamEvent = { at: string; kind: string; subject: string; ms?: number; says: string; address?: string; eta?: number | null; elapsed?: number; options?: readonly string[] }
/** The forecast of a step's next time from its recorded times, estimated and labelled so, or absent when none is recorded (textbook_eta_from_receipts):
 *  the additive decomposition BigQuery ML's ARIMA_PLUS documents (a one-period moving-average trend, one index per phase summing to zero) when two
 *  periods are recorded, then simple exponential smoothing in exact rationals (each time weighed a/q, the level (q - a)/q; numerator and q^n kept
 *  as integers), and the interval the one-step errors give at 95 % (z = 1.96). TimesFM is the reference model, cited, never run here. */
export const forecastTimes = (times: readonly number[], o: { a?: number; q?: number; period?: number } = {}) => {
  if (!times.length) return null
  const a = BigInt(o.a ?? 3), q = BigInt(o.q ?? 10), m = o.period ?? 0, x = times.map(Math.round), n = x.length
  const trend = (i: number) => { const s = Math.max(0, Math.min(n - m, i - Math.floor(m / 2))); return x.slice(s, s + m).reduce((u, v) => u + v, 0) / m }
  const raw = m >= 2 && n >= 2 * m ? Array.from({ length: m }, (_, p) => { const d = x.flatMap((v, i) => (i % m === p ? [v - trend(i)] : [])); return d.reduce((u, v) => u + v, 0) / d.length }) : null
  const index = raw ? raw.map((v) => Math.round(v - raw.reduce((u, w) => u + w, 0) / m)) : null, y = x.map((v, i) => v - (index?.[i % m] ?? 0))
  let num = BigInt(y[0]!), den = 1n, sq = 0
  for (const v of y.slice(1)) { sq += (v - Number((num * 1000n) / den) / 1000) ** 2; num = a * BigInt(v) * den + (q - a) * num; den *= q }
  const level = Number((2n * num + den) / (2n * den)), point = Math.max(0, level + (index?.[n % m] ?? 0)), half = n > 2 ? Math.round(1.96 * Math.sqrt(sq / (n - 1))) : null
  return { estimated: true as const, point, interval: half === null ? null : [Math.max(0, point - half), point + half] as [number, number], confidence: 0.95, n, alpha: `${a}/${q}`, level: `${num}/${den}`, seasonal: index ? { period: m, index } : null, method: PROSE.quantumProcessingMachine_method7, reference: PROSE.quantumProcessingMachine_reference8 }
}
/** The largest gap between consecutive events while work runs, against the heartbeat bound (textbook_stream_no_silence). */
const getSilence = (events: readonly Pick<StreamEvent, 'at'>[], boundMs = 1000) => {
  const ts = events.map((e) => Date.parse(e.at)).filter(Number.isFinite)
  let maxGapMs = 0, at: string | null = null
  for (let i = 1; i < ts.length; i++) if (ts[i]! - ts[i - 1]! > maxGapMs) { maxGapMs = ts[i]! - ts[i - 1]!; at = events[i]!.at }
  return { holds: maxGapMs <= boundMs, maxGapMs, boundMs, at, theorem: 'textbook_stream_no_silence' }
}
/** The status on request: what runs and its ETA from the receipts, the last events, the open questions (asked and not yet decided) and what is held. */
export const machineStatus = (s: { events: readonly StreamEvent[]; times?: Record<string, readonly number[]>; held?: unknown; last?: number; period?: number }) => {
  const ev = s.events, last = ev[ev.length - 1] ?? null
  const started = [...ev].reverse().find((e) => e.kind === 'step-start' && !ev.some((x) => x.kind === 'step-end' && x.subject === e.subject && x.at >= e.at)) ?? null
  const elapsed = started && last ? Date.parse(last.at) - Date.parse(started.at) : null
  const forecasts = Object.fromEntries(Object.entries(s.times ?? {}).map(([k, v]) => [k, forecastTimes(v, { period: s.period })])), f = started ? forecasts[started.subject] ?? null : null, eta = f?.point ?? null
  const questions = ev.filter((e) => e.kind === 'question' && !ev.some((x) => x.kind === 'decision' && x.subject === e.subject && x.at >= e.at))
  return { running: started ? { subject: started.subject, since: started.at, elapsed, eta, interval: f?.interval ?? null, remaining: eta !== null && elapsed !== null ? Math.max(0, eta - elapsed) : null } : null, last: ev.slice(-(s.last ?? 10)), questions, forecasts, held: s.held ?? null, silence: getSilence(ev), theorems: ['textbook_eta_from_receipts', 'textbook_stream_no_silence'] }
}

// The next step of the tree as the machine runs it (src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts, no shell): waves of steps, a step a door call on
// the handler in a child process of its own, a generator writing the path and text its door answers, or a process (the type checker, the
// tests, the Lean kernel). A wave waits for the one before it (textbook_next_waves_ordered); the lanes of a wave are bounded by the cores and
// by the memory (lanes × heap ≤ capacity); a step past its budget is killed and recorded red, never waited for; a red step is retried once
// after the generators ran. `{ $file: path }` in a door's arguments is that file's text; `{ $exec: { cmd, args, script } }` is the output of
// that command over the script text another door answers. `{ tool: 'clone', arguments: { toolbox: '*' } }` is clone asked for each toolbox
// tools/list names, expanded at run time. offline skips the steps that need the network; fast skips the long ones (the pre-commit form).
export type NextStep = { name: string; wave: number; budgetMs: number; via: 'door' | 'generator' | 'process'; tool?: string; arguments?: Record<string, unknown>; cmd?: string; args?: readonly string[]; needs?: 'online'; long?: true; shards?: number; measures?: true; requiredToPublish?: true }
/** Where a step a mode skips runs instead, read from the workflows' text: every workflow with a next run that keeps the step (no flag that
 *  skips it) or the step's own door call with its arguments. Empty is a gap: nothing runs the step, so a run that skipped it left it undone. */
export const coveredBy = (step: NextStep, workflows: Readonly<Record<string, string>>): string[] => {
  const same = (a: unknown, b: unknown): boolean => JSON.stringify(a, (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([x], [y]) => x.localeCompare(y))) : v)) === JSON.stringify(b, (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([x], [y]) => x.localeCompare(y))) : v))
  const runs = (line: string): boolean => {
    if (/index\.ts next\b/.test(line)) return !(step.long && /--fast\b/.test(line)) && !(step.needs === 'online' && /--offline\b/.test(line)) && !/--generators\b/.test(line)
    const m = /index\.ts step (\S+) '([^']*)'/.exec(line)
    if (!m || m[1] !== step.tool) return false
    try { return same(JSON.parse(m[2]!), step.arguments ?? {}) } catch { return false }
  }
  return Object.entries(workflows).filter(([, text]) => text.split('\n').some(runs)).map(([file]) => file).sort()
}
export const PUBLISH_REQUIRED_STEPS = new Set(["publish:gate", "leads:wave-bulk", "context:collapse", "academy:labs-hw", "eurlex:adapter", "blocks:achievements", "humandesign:nist", "rd:theorem-seo", "grpc:transport", "clay:gen", "lean", "theorems:index", "prose:links", "clay:content", "outputs:gen", "doi:gen", "site:gen", "typecheck", "prose", "test", "selftest", "leads", "chain:gen", "e2e"])
export const isRequiredToPublish = (s: Pick<NextStep, "name" | "requiredToPublish">) => Boolean(s.requiredToPublish || PUBLISH_REQUIRED_STEPS.has(s.name))
export const NEXT_STEPS: readonly NextStep[] = [
  { name: "publish:gate", wave: 0, budgetMs: 60_000, via: "door", tool: "e2e", arguments: { audit: "publish-readiness" }, requiredToPublish: true },
  { name: "leads:wave-bulk", wave: 0.5, budgetMs: 60_000, via: "door", tool: "e2e", arguments: { audit: "wave-leads-bulk" }, requiredToPublish: true },
  { name: "context:collapse", wave: 0.5, budgetMs: 60_000, via: "door", tool: "e2e", arguments: { audit: "context-collapse" }, requiredToPublish: true },
  { name: "academy:labs-hw", wave: 0.5, budgetMs: 60_000, via: "door", tool: "e2e", arguments: { audit: "academy-labs-hardware" }, requiredToPublish: true },
  { name: "eurlex:adapter", wave: 0.5, budgetMs: 60_000, via: "door", tool: "e2e", arguments: { audit: "eurlex-adapter" }, requiredToPublish: true },
  { name: "blocks:achievements", wave: 0.5, budgetMs: 60_000, via: "door", tool: "e2e", arguments: { audit: "payload-blocks-achievements" }, requiredToPublish: true },
  { name: "humandesign:nist", wave: 0.5, budgetMs: 60_000, via: "door", tool: "e2e", arguments: { audit: "human-design-nist" }, requiredToPublish: true },
  { name: "rd:theorem-seo", wave: 0.5, budgetMs: 60_000, via: "door", tool: "e2e", arguments: { audit: "theorem-rd-seo-culture" }, requiredToPublish: true },
  { name: "grpc:transport", wave: 0.5, budgetMs: 60_000, via: "door", tool: "e2e", arguments: { audit: "grpc-transport" }, requiredToPublish: true },
  { name: 'clay:gen', wave: 1, budgetMs: 120_000, via: 'generator', tool: 'textbook', arguments: { scripts: { clay: { lean: { $file: 'lean/Qpu/General/Clay.lean' } } } } },
  { name: 'docs:gen', wave: 1, budgetMs: 120_000, via: 'generator', tool: 'textbook', arguments: { scripts: { textbookLean: true } } },
  { name: 'factors:gen', wave: 1, budgetMs: 300_000, via: 'generator', tool: 'textbook', arguments: { scripts: { factors: true } } },
  { name: 'eslint:gen', wave: 1, budgetMs: 120_000, via: 'generator', tool: 'textbook', arguments: { scripts: { eslintOptions: true } } },
  { name: 'skills:gen', wave: 1, budgetMs: 120_000, via: 'generator', tool: 'textbook', arguments: { scripts: { skills: true } } },
  { name: 'lean', wave: 1.5, budgetMs: 1_800_000, via: 'process', cmd: 'lake', args: ['run', 'build'] },
  { name: 'theorems:index', wave: 1.75, budgetMs: 600_000, via: 'generator', tool: 'textbook', arguments: { scripts: { theoremsIndex: { output: { $exec: { cmd: 'lake', args: ['env', 'lean'], script: { tool: 'textbook', arguments: { scripts: { theoremsIndex: {} } }, key: 'lean' } } } } } } },
  // before outputs:gen: the commit example decides the linked gate, so its answer reads the list prose:links writes
  { name: 'prose:links', wave: 1.85, budgetMs: 300_000, via: 'generator', tool: 'textbook', arguments: { scripts: { proseLinks: true } } },
  { name: 'outputs:gen', wave: 1.9, budgetMs: 300_000, via: 'generator', tool: 'textbook', arguments: { scripts: { outputs: true } } },
  // every incomplete factoring carried on by a fixed budget per run, from the state the last run committed, before the one text, the outputs and the
  // receipt that read where it stands, so the tree a run leaves agrees with itself; how far a run gets is new every run, a reading (measures), so no
  // step is behind for it and the run settles: long, so the fast hooks skip it
  { name: 'chain:gen', wave: 0.6, budgetMs: 600_000, via: 'generator', tool: 'textbook', arguments: { scripts: { factorChain: true } }, long: true, measures: true },
  { name: 'kernel:gen', wave: 1.9, budgetMs: 300_000, via: 'generator', tool: 'textbook', arguments: { scripts: { kernelBindings: true } } },
  // the copies of the one text and the published manifest, written in their order by the pipeline itself, never by hand: the receipt and its
  // copies (doiRecord) after the prose and the outputs they read, then the site's manifest of tools/list, which carries the receipt's proof
  { name: 'doi:gen', wave: 1.95, budgetMs: 300_000, via: 'process', cmd: 'node', args: ['scripts/doiRecord.ts'], measures: true },
  // every Clay formalisation addressed by its algebra: its content read from the Lean that states it, after Lean has built it
  { name: 'clay:content', wave: 1.86, budgetMs: 120_000, via: 'generator', tool: 'textbook', arguments: { scripts: { clayContent: true } } },
  // every UUID program received as itself, its receipt a static file by address: the API the site serves without computing
  { name: 'receipts:gen', wave: 1.96, budgetMs: 300_000, via: 'generator', tool: 'textbook', arguments: { scripts: { programReceipts: { list: { $run: { cmd: 'git', args: ['ls-files', 'src/quantum/uuid/programs'] } } } } } },
  { name: 'site:gen', wave: 1.97, budgetMs: 300_000, via: 'process', cmd: 'node', args: ['scripts/site.ts'], measures: true },
  { name: 'tex:gen', wave: 1.9, budgetMs: 300_000, via: 'generator', tool: 'textbook', arguments: { scripts: { moduleTex: { lean: { $lean: true } } } } },
  { name: 'status:gen', wave: 1.9, budgetMs: 300_000, via: 'generator', tool: 'textbook', arguments: { scripts: { status: true } } },
  { name: 'blueprint:gen', wave: 1.8, budgetMs: 120_000, via: 'generator', tool: 'textbook', arguments: { scripts: { blueprint: { lean: { $lean: true } } } } },
  // one run of the compiler is the type check and the dead code both: the audit reads its report, and an error of another kind does not hold
  { name: 'typecheck', wave: 2, budgetMs: 900_000, via: 'door', tool: 'audit', arguments: { dead: { output: { $run: { cmd: 'npx', args: ['tsc', '--noEmit', '-p', 'tsconfig.json', '--noUnusedLocals', '--pretty', 'false'] } } } } },
  { name: 'prose', wave: 2, budgetMs: 300_000, via: 'process', cmd: 'lake', args: ['run', 'prose'] },
  { name: 'test', wave: 2, budgetMs: 600_000, via: 'process', cmd: 'npm', args: ['test'] },
  { name: 'selftest', wave: 2, budgetMs: 300_000, via: 'door', tool: 'clone', arguments: { toolbox: '*' } },
  { name: 'imagine', wave: 3, budgetMs: 300_000, via: 'door', tool: 'imagine', arguments: { open: 8 }, long: true },
  { name: 'leads', wave: 2, budgetMs: 300_000, via: 'door', tool: 'leads', arguments: { consistent: true } },
  { name: 'textbook', wave: 2, budgetMs: 300_000, via: 'door', tool: 'textbook', arguments: { particles: true } },
  // every kernel textbook theorem put to the chat by its own sentence, the census sealed: red when one is left unanswered
  { name: 'chat', wave: 2, budgetMs: 300_000, via: 'door', tool: 'textbook', arguments: { chat: { all: true } }, long: true },
  // the claims searched for every theorem: online, so it is skipped offline and in the fast hooks; the index it writes is committed
  // every lead and tree fact verified across every source that can see it, OpenAlex among them: each failure has its handling or the step is red
  { name: 'wave', wave: 3, budgetMs: 600_000, via: 'generator', tool: 'wave', arguments: {}, needs: 'online', long: true },
  // the payload skill from the committed index, every run, so a change of its template or prose is never left stale
  { name: 'payload:skill', wave: 1.9, budgetMs: 60_000, via: 'generator', tool: 'textbook', arguments: { scripts: { payloadSkill: true } } },
  { name: 'payload:gen', wave: 3, budgetMs: 120_000, via: 'generator', tool: 'textbook', arguments: { scripts: { payloadDocs: true } }, needs: 'online', long: true },
  { name: 'shadcn:gen', wave: 3, budgetMs: 1_800_000, via: 'generator', tool: 'textbook', arguments: { scripts: { shadcn: true } }, needs: 'online', long: true },
  { name: 'claims:gen', wave: 3, budgetMs: 600_000, via: 'generator', tool: 'textbook', arguments: { scripts: { claims: true } }, needs: 'online', long: true },
  { name: 'e2e', wave: 3, budgetMs: 300_000, via: 'door', tool: 'e2e', arguments: { hosts: ['http://localhost:3000/api/mcp'] }, needs: 'online', long: true },
  { name: 'metrics', wave: 5, budgetMs: 300_000, via: 'door', tool: 'metrics', arguments: {}, long: true },
]
/** The runner of every action: planned here, run there, no shell. */
export const MACHINE_RUNNER = 'src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts'
/** The actions longer than a request: the Payload MCP's machine tool queues each as a job and answers the job's id at once; the queue runs it
 *  in child processes and writes its record as an entry (textbook_long_action_queued). Every other action answers within the request. */
export const LONG_ACTIONS: readonly string[] = ['next', 'regenerate', 'settle', 'ratchet', 'intake']
/** The waves of next in their order, and the bound on the lanes of each: min(cores, ⌊capacity ÷ heap⌋), the formula the runner applies. */
export const nextWaves = (steps: readonly NextStep[] = NEXT_STEPS) => {
  const waves = [...new Set(steps.map((s) => s.wave))].sort((a, b) => a - b)
  const goal = goalDiscoveryFor({ step: 'next' })
  const openProblemsGoal = goalDiscoveryFor({ step: 'open-problems', family: 'open-problems' })
  const rawGoals = steps.map((s) => ({ step: s.name, wave: s.wave, goal: goalDiscoveryFor({ step: s.name, tool: s.tool }) }))
  const stepGoals = rawGoals.map((entry, idx) => ({
    ...entry,
    comesFrom: idx > 0 ? rawGoals[idx - 1]!.goal.address : openProblemsGoal.address,
    goesTo: idx + 1 < rawGoals.length ? rawGoals[idx + 1]!.goal.address : openProblemsGoal.address,
  }))
  return { phase: 'machine-next' as const, runner: MACHINE_RUNNER, steps, waves, goal, openProblemsGoal, stepGoals, lanes: { formula: PROSE.quantumProcessingMachine_formula9, heapDefaultMb: 4096 }, long: LONG_ACTIONS, ordered: waves.every((w, i) => i === 0 || waves[i - 1]! < w), budgets: steps.every((s) => s.budgetMs > 0), kinds: { door: steps.filter((s) => s.via === 'door').length, generator: steps.filter((s) => s.via === 'generator').length, process: steps.filter((s) => s.via === 'process').length }, theorems: ['textbook_next_waves_ordered', 'textbook_long_action_queued'], says: proseFill(PROSE.quantumProcessingMachine_says10, steps.length, waves.length, MACHINE_RUNNER, LONG_ACTIONS.length) }
}

export type NextStepHistorySample = {
  readonly name: string
  readonly status: 'green' | 'red' | 'skipped'
  readonly ms: number
  readonly cpuS?: number | null
  readonly cached?: boolean
  readonly attempt?: number
  readonly budgetMs?: number
}
export type NextObservabilityInput = {
  readonly runs?: number
  readonly history?: readonly NextStepHistorySample[]
  readonly requests?: number
  readonly errors4xx?: number
  readonly errors5xx?: number
  readonly p95LatencyMs?: number
  readonly threatsBlocked?: number
  readonly slowRoutes?: readonly { readonly route: string; readonly avgMs: number }[]
  readonly window?: string
  readonly cacheHitRatio?: number
  readonly speedupHistory?: readonly number[]
  readonly concurrentRuns?: readonly { readonly wallMs: number; readonly sequentialSumMs: number }[]
  readonly lanes?: number
  readonly cores?: number
  readonly stepCount?: number
  readonly sumMs?: number
  readonly wallMs?: number
  readonly availableRamBytes?: number
  readonly totalRamBytes?: number
  readonly swapBytes?: number
  readonly uuidSpaceRamBytes?: number
  readonly uuidSpaceBudgetBytes?: number
  readonly uuidSpaceEvictions?: number
  readonly catalogProductsTotal?: number
  readonly catalogProductsResident?: number
  readonly productVariantsResident?: number
  readonly productWitnessesResident?: number
  readonly productReceiptsResident?: number
  readonly nonProductEntries?: number
  readonly registerUsedQubits?: number
  readonly registerTotalQubits?: number
}

export type PresentObservation = {
  readonly head?: string
  readonly changedFiles: readonly string[]
  readonly stagedFiles?: readonly string[]
  readonly untrackedFiles?: readonly string[]
  readonly redSteps?: readonly string[]
  readonly offline?: boolean
  readonly fast?: boolean
  readonly full?: boolean
  readonly publishFirst?: boolean
  readonly only?: readonly string[]
  readonly observability?: NextObservabilityInput
  readonly referrer?: string
  readonly origin?: string
  readonly product?: string
  readonly duality?: 'primal' | 'dual'
  readonly faceIndex?: number
  readonly factorStep?: number
  readonly limit?: number
}

export type NextStepAnalytics = {
  readonly samples: number
  readonly redCount: number
  readonly failRate: number
  readonly cacheHits: number
  readonly cacheHitRate: number
  readonly avgMs: number
  readonly maxMs: number
  readonly forecastMs: number
  readonly p95Ms: number
  readonly totalCpuS: number
  readonly budgetMs: number
  readonly budgetRatio: number
  readonly trend: 'baseline' | 'improved' | 'regressed' | 'steady'
}

export type NextImprovement = {
  readonly id: string
  readonly priority: 'critical' | 'high' | 'medium'
  readonly kind: 'slo-error-budget' | 'flaky-step' | 'bottleneck-budget' | 'cache-miss-drift' | 'latency-regression' | 'routing-4xx' | 'slow-route' | 'edge-cache-hit' | 'threat-spike' | 'suboptimal-speedup'
  readonly target: string
  readonly metric: string
  readonly action: string
  readonly theorem: string
}

const SQL_FORBIDDEN_KW_RE = /\b(?:INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|REPLACE|TRUNCATE|ATTACH|DETACH|PRAGMA|EXEC|UNION|INTO)\b/i
const SQL_FROM_RE = /\bFROM\s+(?:"([^"]+)"|`([^`]+)`|([A-Za-z_][A-Za-z0-9_]*))/i

/** Validate read-only Cloudflare Analytics Engine SQL against allowlisted datasets and HTTP speedup scoping. */
export const validateAnalyticsEngineSql = (
  sql: string,
  allowedDatasets: readonly string[] = ['qpu_observability_events', 'psg_observability_events'],
): { valid: boolean; reason: string | null; dataset: string | null } => {
  const raw = String(sql ?? '').trim()
  let reason: string | null = null
  let dataset: string | null = null
  if (!raw || raw.length > 4096) reason = 'invalid-length'
  else if (raw.includes(';') || raw.includes('--') || raw.includes('/*')) reason = 'forbidden-delimiter-or-comment'
  else if (!/^SELECT\b/i.test(raw)) reason = 'select-only-required'
  else if (SQL_FORBIDDEN_KW_RE.test(raw)) reason = 'forbidden-sql-keyword'
  if (reason === null) {
    const m = SQL_FROM_RE.exec(raw)
    dataset = m ? (m[1] ?? m[2] ?? m[3] ?? null) : null
    if (!dataset || !allowedDatasets.includes(dataset)) reason = 'dataset-not-allowlisted'
    else if (/\b(?:speedup|double3)\b/i.test(raw) && !/\bblob1\s*=\s*'http'/i.test(raw)) reason = 'missing-http-speedup-scope'
  }
  return { valid: Boolean(reason === null), reason, dataset }
}

const formatProductHexUuid = (rawHex: string, fallbackKey: string) => {
  const h = /^[0-9a-f]{32}$/i.test(rawHex) ? rawHex.toLowerCase() : ''
  if (!h) return uuid(fallbackKey)
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`
}
/** Allocate the UUID search and product index space in available RAM strictly via catalog products. */
export const materializeProductUuidRamSpace = (input: {
  availableRamBytes?: number
  totalRamBytes?: number
  swapBytes?: number
  productReceipts?: readonly { readonly id: string; readonly uuid: string; readonly bytes?: number }[]
  nonProductEntries?: number
} = {}) => {
  const availableRamBytes = typeof input.availableRamBytes === 'number' && Number.isFinite(input.availableRamBytes) && input.availableRamBytes >= 0 ? Math.trunc(input.availableRamBytes) : 0
  const totalRamBytes = typeof input.totalRamBytes === 'number' && Number.isFinite(input.totalRamBytes) && input.totalRamBytes >= availableRamBytes ? Math.trunc(input.totalRamBytes) : availableRamBytes
  const swapBytes = typeof input.swapBytes === 'number' && Number.isFinite(input.swapBytes) && input.swapBytes >= 0 ? Math.trunc(input.swapBytes) : 0
  const bounded = input.availableRamBytes !== undefined
  const uuidSpaceBudgetBytes = !bounded ? Number.MAX_SAFE_INTEGER : swapBytes > availableRamBytes ? 0 : Math.floor(availableRamBytes * 0.75)
  const nonProductEntries = typeof input.nonProductEntries === 'number' && Number.isFinite(input.nonProductEntries) && input.nonProductEntries >= 0 ? Math.trunc(input.nonProductEntries) : 0
  const index = new Map<string, { handle: string; productKey: string; uuid: string; variantCount: number; witnessCount: number; bytes: number }>()
  let uuidSpaceRamBytes = 0, productVariantsResident = 0, productWitnessesResident = 0
  for (const t of THEOREMS) {
    const pu = formatProductHexUuid(t.hex, t.key)
    const entryBytes = t.key.length + t.statement.length + t.tex.length + t.handle.length + pu.length + 128
    if (bounded && uuidSpaceRamBytes + entryBytes > uuidSpaceBudgetBytes) break
    index.set(t.key, { handle: t.handle, productKey: t.key, uuid: pu, variantCount: 5, witnessCount: 14, bytes: entryBytes })
    uuidSpaceRamBytes += entryBytes; productVariantsResident += 5; productWitnessesResident += 14
  }
  let productReceiptsResident = 0
  for (const r of input.productReceipts ?? []) {
    const rb = typeof r.bytes === 'number' && Number.isFinite(r.bytes) && r.bytes > 0 ? Math.trunc(r.bytes) : 256
    if (bounded && uuidSpaceRamBytes + rb > uuidSpaceBudgetBytes) break
    uuidSpaceRamBytes += rb; productReceiptsResident += 1
  }
  const catalogProductsTotal = THEOREMS.length, catalogProductsResident = index.size
  const register = fullRegisterCapacity(canonicalText({ phase: 'product-ram-uuid-space', catalogProductsTotal, catalogProductsResident, uuidSpaceRamBytes, uuidSpaceBudgetBytes }))
  const rawUuidSlotsInAvailableRam = Math.floor((bounded ? uuidSpaceBudgetBytes : uuidSpaceRamBytes) / 16)
  const productOnlyAllocation = Boolean(nonProductEntries === 0)
  const allProductsResident = Boolean(catalogProductsTotal > 0 && catalogProductsResident === catalogProductsTotal)
  const ramResidentComplete = Boolean((!bounded || availableRamBytes > 0) && swapBytes <= (bounded ? availableRamBytes : swapBytes) && productOnlyAllocation && allProductsResident && uuidSpaceRamBytes > 0 && uuidSpaceRamBytes <= uuidSpaceBudgetBytes && register.full)
  return { index, summary: { availableRamBytes, totalRamBytes, swapBytes, uuidSpaceBudgetBytes: bounded ? uuidSpaceBudgetBytes : uuidSpaceRamBytes, uuidSpaceRamBytes, uuidSpaceEvictions: 0, rawUuidSlotsInAvailableRam, catalogProductsTotal, catalogProductsResident, productVariantsResident, productWitnessesResident, productReceiptsResident, nonProductEntries, productOnlyAllocation, allProductsResident, registerTotalQubits: LEAN_REGISTER, registerUsedQubits: register.used, registerFull: register.full, ramResidentComplete, theorem: 'textbook_capacity_conserved' as const } }
}

/** Enforce maximum speedup invariant: when multi-lane parallelism is available, suboptimal speedup leaves the UUID space incomplete and unsealable. */
export const evaluateMaximumSpeedupSeal = (input: {
  lanes?: number
  cores?: number
  stepCount?: number
  sumMs?: number
  wallMs?: number
  concurrentRuns?: readonly { readonly wallMs: number; readonly sequentialSumMs: number }[]
  speedupHistory?: readonly number[]
  availableRamBytes?: number
  totalRamBytes?: number
  swapBytes?: number
  uuidSpaceRamBytes?: number
  uuidSpaceBudgetBytes?: number
  uuidSpaceEvictions?: number
  catalogProductsTotal?: number
  catalogProductsResident?: number
  productVariantsResident?: number
  productWitnessesResident?: number
  productReceiptsResident?: number
  nonProductEntries?: number
  registerUsedQubits?: number
  registerTotalQubits?: number
} = {}) => {
  const cores = typeof input.cores === 'number' && Number.isFinite(input.cores) && input.cores >= 1 ? Math.trunc(input.cores) : 1
  const stepCount = typeof input.stepCount === 'number' && Number.isFinite(input.stepCount) && input.stepCount >= 0 ? Math.trunc(input.stepCount) : 0
  const maxAchievableLanes = stepCount > 0 ? Math.max(1, Math.min(cores, stepCount)) : Math.max(1, cores)
  const lanes = typeof input.lanes === 'number' && Number.isFinite(input.lanes) && input.lanes >= 1 ? Math.trunc(input.lanes) : maxAchievableLanes
  const laneUtilization = Math.round((Math.min(lanes, maxAchievableLanes) / maxAchievableLanes) * 1000) / 1000
  const validRuns = (input.concurrentRuns ?? []).filter((r) => Number.isFinite(r.wallMs) && r.wallMs > 0 && Number.isFinite(r.sequentialSumMs) && r.sequentialSumMs > 0)
  const hist = (input.speedupHistory ?? []).filter((n) => Number.isFinite(n) && n > 0)
  const rawSpeedup =
    typeof input.wallMs === 'number' && Number.isFinite(input.wallMs) && input.wallMs > 0 && typeof input.sumMs === 'number' && Number.isFinite(input.sumMs) && input.sumMs > 0
      ? input.sumMs / input.wallMs
      : validRuns.length > 0
        ? validRuns.reduce((a, r) => a + r.sequentialSumMs / r.wallMs, 0) / validRuns.length
        : hist.length > 0
          ? hist[hist.length - 1]!
          : lanes
  const empiricalSpeedup = Math.round(Math.max(1, rawSpeedup) * 100) / 100
  const multiLaneRequired = maxAchievableLanes > 1 && (stepCount >= 2 || (typeof input.lanes === 'number' && typeof input.cores === 'number'))
  const parallelSpeedupHolds = Boolean(!multiLaneRequired || (lanes >= 2 && laneUtilization >= 0.5 && empiricalSpeedup > 1))
  const ramTelemetryProvided = [input.availableRamBytes, input.uuidSpaceRamBytes, input.catalogProductsResident, input.nonProductEntries, input.uuidSpaceEvictions, input.registerUsedQubits].some((v) => typeof v === 'number' && Number.isFinite(v))
  const availableRamBytes = typeof input.availableRamBytes === 'number' && Number.isFinite(input.availableRamBytes) && input.availableRamBytes >= 0 ? Math.trunc(input.availableRamBytes) : 0
  const totalRamBytes = typeof input.totalRamBytes === 'number' && Number.isFinite(input.totalRamBytes) && input.totalRamBytes >= availableRamBytes ? Math.trunc(input.totalRamBytes) : availableRamBytes
  const swapBytes = typeof input.swapBytes === 'number' && Number.isFinite(input.swapBytes) && input.swapBytes >= 0 ? Math.trunc(input.swapBytes) : 0
  const uuidSpaceBudgetBytes = typeof input.uuidSpaceBudgetBytes === 'number' && Number.isFinite(input.uuidSpaceBudgetBytes) && input.uuidSpaceBudgetBytes >= 0 ? Math.trunc(input.uuidSpaceBudgetBytes) : (swapBytes > availableRamBytes ? 0 : Math.floor(availableRamBytes * 0.75))
  const uuidSpaceRamBytes = typeof input.uuidSpaceRamBytes === 'number' && Number.isFinite(input.uuidSpaceRamBytes) && input.uuidSpaceRamBytes >= 0 ? Math.trunc(input.uuidSpaceRamBytes) : 0
  const uuidSpaceEvictions = typeof input.uuidSpaceEvictions === 'number' && Number.isFinite(input.uuidSpaceEvictions) && input.uuidSpaceEvictions >= 0 ? Math.trunc(input.uuidSpaceEvictions) : 0
  const catalogProductsTotal = typeof input.catalogProductsTotal === 'number' && Number.isFinite(input.catalogProductsTotal) && input.catalogProductsTotal > 0 ? Math.trunc(input.catalogProductsTotal) : THEOREMS.length
  const catalogProductsResident = typeof input.catalogProductsResident === 'number' && Number.isFinite(input.catalogProductsResident) && input.catalogProductsResident >= 0 ? Math.trunc(input.catalogProductsResident) : 0
  const productVariantsResident = typeof input.productVariantsResident === 'number' && Number.isFinite(input.productVariantsResident) && input.productVariantsResident >= 0 ? Math.trunc(input.productVariantsResident) : catalogProductsResident * 5
  const productWitnessesResident = typeof input.productWitnessesResident === 'number' && Number.isFinite(input.productWitnessesResident) && input.productWitnessesResident >= 0 ? Math.trunc(input.productWitnessesResident) : catalogProductsResident * 14
  const productReceiptsResident = typeof input.productReceiptsResident === 'number' && Number.isFinite(input.productReceiptsResident) && input.productReceiptsResident >= 0 ? Math.trunc(input.productReceiptsResident) : 0
  const nonProductEntries = typeof input.nonProductEntries === 'number' && Number.isFinite(input.nonProductEntries) && input.nonProductEntries >= 0 ? Math.trunc(input.nonProductEntries) : 0
  const registerTotalQubits = typeof input.registerTotalQubits === 'number' && Number.isFinite(input.registerTotalQubits) && input.registerTotalQubits > 0 ? Math.trunc(input.registerTotalQubits) : LEAN_REGISTER
  const registerUsedQubits = typeof input.registerUsedQubits === 'number' && Number.isFinite(input.registerUsedQubits) && input.registerUsedQubits >= 0 ? Math.trunc(input.registerUsedQubits) : registerTotalQubits
  const rawUuidSlotsInAvailableRam = Math.floor(uuidSpaceBudgetBytes / 16)
  const productOnlyAllocation = Boolean(!ramTelemetryProvided || nonProductEntries === 0)
  const allProductsResident = Boolean(!ramTelemetryProvided || (catalogProductsTotal > 0 && catalogProductsResident >= catalogProductsTotal))
  const ramResidentComplete = Boolean(!ramTelemetryProvided || (availableRamBytes > 0 && swapBytes <= availableRamBytes && uuidSpaceEvictions === 0 && nonProductEntries === 0 && catalogProductsTotal > 0 && catalogProductsResident >= catalogProductsTotal && uuidSpaceRamBytes > 0 && uuidSpaceRamBytes <= uuidSpaceBudgetBytes && registerUsedQubits >= registerTotalQubits))
  const ramSpace = { availableRamBytes, totalRamBytes, swapBytes, uuidSpaceBudgetBytes, uuidSpaceRamBytes, uuidSpaceEvictions, rawUuidSlotsInAvailableRam, catalogProductsTotal, catalogProductsResident, productVariantsResident, productWitnessesResident, productReceiptsResident, nonProductEntries, productOnlyAllocation, allProductsResident, productCoverageRatio: catalogProductsTotal > 0 ? Math.round((Math.min(catalogProductsResident, catalogProductsTotal) / catalogProductsTotal) * 1000) / 1000 : 0, ramUtilizationRatio: uuidSpaceBudgetBytes > 0 ? Math.round((Math.min(uuidSpaceRamBytes, uuidSpaceBudgetBytes) / uuidSpaceBudgetBytes) * 1000000) / 1000000 : 0, registerTotalQubits, registerUsedQubits, registerFull: Boolean(registerUsedQubits >= registerTotalQubits), ramResidentComplete }
  const maximumSpeedupAchieved = Boolean(parallelSpeedupHolds && ramResidentComplete)
  const uuidSpaceComplete = maximumSpeedupAchieved
  const canSealUuidSpace = maximumSpeedupAchieved
  const reason = maximumSpeedupAchieved ? null : !parallelSpeedupHolds ? 'uuid-space-incomplete-suboptimal-speedup' : nonProductEntries > 0 ? 'uuid-space-incomplete-non-product-ram' : (swapBytes > availableRamBytes || uuidSpaceEvictions > 0) ? 'uuid-space-incomplete-ram-pressure' : registerUsedQubits < registerTotalQubits ? 'uuid-space-incomplete-register-underutilised' : 'uuid-space-incomplete-products-not-resident-in-ram'
  const address = uuid(canonicalText({ phase: 'max-speedup-uuid-seal', lanes, cores, maxAchievableLanes, laneUtilization, empiricalSpeedup, uuidSpaceComplete, catalogProductsResident, nonProductEntries, uuidSpaceRamBytes, uuidSpaceEvictions }))
  return {
    lanes,
    cores,
    maxAchievableLanes,
    laneUtilization,
    speedupSaturationRatio: Math.min(1, Math.round((empiricalSpeedup / maxAchievableLanes) * 1000) / 1000),
    empiricalSpeedup,
    maximumSpeedupAchieved,
    uuidSpaceComplete,
    canSealUuidSpace,
    reason,
    address,
    handle: handleOf(address),
    sealed: Boolean(canSealUuidSpace && seal(address).valid),
    theorem: 'Supremacy.lanes_le_cores' as const,
    ramSpace,
  }
}

/** Compute closed-loop observability, forecast analytics, LPT wave priority, and concrete improvements across next steps. */
export const analyzeNextObservability = (input: NextObservabilityInput | undefined, selectedSteps: readonly NextStep[] = NEXT_STEPS) => {
  const history = [...(input?.history ?? [])]
  const runsObserved = typeof input?.runs === 'number' && Number.isFinite(input.runs) && input.runs >= 0 ? Math.trunc(input.runs) : 0
  const stepBudget = new Map<string, number>()
  for (const s of NEXT_STEPS) stepBudget.set(s.name, s.budgetMs)
  for (const s of selectedSteps) stepBudget.set(s.name, s.budgetMs)
  const grouped = new Map<string, NextStepHistorySample[]>()
  for (const item of history) {
    const list = grouped.get(item.name) ?? []
    list.push(item)
    grouped.set(item.name, list)
    const base = item.name.split(':')[0]!
    if (base !== item.name) {
      const bList = grouped.get(base) ?? []
      bList.push(item)
      grouped.set(base, bList)
    }
  }
  const allNames = [...new Set([...selectedSteps.map((s) => s.name), ...grouped.keys()])].sort()
  const byStep: Record<string, NextStepAnalytics> = {}
  const improvements: NextImprovement[] = []
  for (const name of allNames) {
    const entries = grouped.get(name) ?? []
    const samples = entries.length
    const redCount = entries.filter((e) => e.status === 'red').length
    const failRate = samples > 0 ? Math.round((redCount / samples) * 1000) / 1000 : 0
    const cacheHits = entries.filter((e) => e.cached === true).length
    const cacheHitRate = samples > 0 ? Math.round((cacheHits / samples) * 1000) / 1000 : 1
    const durations = entries.map((e) => Math.max(0, Math.round(e.ms)))
    const avgMs = samples > 0 ? Math.round(durations.reduce((a, b) => a + b, 0) / samples) : 0
    const maxMs = samples > 0 ? Math.max(...durations) : 0
    const f = forecastTimes(durations)
    const forecastMs = f ? f.point : avgMs
    const p95Ms = f?.interval?.[1] ?? maxMs
    const totalCpuS = Math.round(entries.reduce((a, e) => a + (typeof e.cpuS === 'number' && Number.isFinite(e.cpuS) ? e.cpuS : 0), 0) * 1000) / 1000
    const base = name.split(':')[0]!
    const budgetMs = stepBudget.get(name) ?? stepBudget.get(base) ?? entries.find((e) => typeof e.budgetMs === 'number')?.budgetMs ?? 0
    const budgetRatio = budgetMs > 0 ? Math.round((p95Ms / budgetMs) * 1000) / 1000 : 0
    const priorMean = samples >= 2 ? durations.slice(0, -1).reduce((a, b) => a + b, 0) / (samples - 1) : 0
    const latestMs = samples > 0 ? durations[samples - 1]! : 0
    const trend: NextStepAnalytics['trend'] = samples < 2 || priorMean <= 0 ? 'baseline' : latestMs < priorMean * 0.9 ? 'improved' : latestMs > priorMean * 1.15 ? 'regressed' : 'steady'
    byStep[name] = { samples, redCount, failRate, cacheHits, cacheHitRate, avgMs, maxMs, forecastMs, p95Ms, totalCpuS, budgetMs, budgetRatio, trend }
    if (redCount > 0) improvements.push({ id: `flaky-${name}`, priority: 'critical', kind: 'flaky-step', target: name, metric: `${redCount}/${samples} red`, action: `prioritize-isolate:${name}`, theorem: 'textbook_next_waves_ordered' })
    if (samples > 0 && (budgetRatio >= 0.6 || p95Ms >= 60_000)) improvements.push({ id: `bottleneck-${name}`, priority: 'high', kind: 'bottleneck-budget', target: name, metric: `p95=${p95Ms}ms (budgetRatio=${budgetRatio})`, action: `lpt-first-narrow-reads:${name}`, theorem: 'textbook_eta_from_receipts' })
    if (samples >= 2 && cacheHitRate < 0.5 && avgMs >= 5_000) improvements.push({ id: `cache-${name}`, priority: 'medium', kind: 'cache-miss-drift', target: name, metric: `cacheHitRate=${cacheHitRate} avgMs=${avgMs}`, action: `dedup-cache-globs:${name}`, theorem: 'textbook_step_cache_sound' })
    if (trend === 'regressed' && latestMs >= 1_000) improvements.push({ id: `regress-${name}`, priority: 'high', kind: 'latency-regression', target: name, metric: `latest=${latestMs}ms priorAvg=${Math.round(priorMean)}ms`, action: `inspect-runtime-diff:${name}`, theorem: 'textbook_eta_from_receipts' })
  }
  const totalSamples = history.length
  const totalCacheHits = history.filter((h) => h.cached === true).length
  const cacheHitRatio = typeof input?.cacheHitRatio === 'number' && Number.isFinite(input.cacheHitRatio) ? Math.max(0, Math.min(1, input.cacheHitRatio)) : (totalSamples > 0 ? Math.round((totalCacheHits / totalSamples) * 1000) / 1000 : 1)
  const speedupForecast = forecastTimes((input?.speedupHistory ?? []).filter((n) => Number.isFinite(n) && n > 0))
  const requests = typeof input?.requests === 'number' && Number.isFinite(input.requests) && input.requests >= 0 ? Math.trunc(input.requests) : 0
  const errors4xx = typeof input?.errors4xx === 'number' && Number.isFinite(input.errors4xx) && input.errors4xx >= 0 ? Math.trunc(input.errors4xx) : 0
  const errors5xx = typeof input?.errors5xx === 'number' && Number.isFinite(input.errors5xx) && input.errors5xx >= 0 ? Math.trunc(input.errors5xx) : 0
  const threatsBlocked = typeof input?.threatsBlocked === 'number' && Number.isFinite(input.threatsBlocked) && input.threatsBlocked >= 0 ? Math.trunc(input.threatsBlocked) : 0
  const p95LatencyMs = typeof input?.p95LatencyMs === 'number' && Number.isFinite(input.p95LatencyMs) && input.p95LatencyMs >= 0 ? Math.round(input.p95LatencyMs) : null
  const window = typeof input?.window === 'string' && input.window.trim() ? input.window.trim() : '24h'
  const rate4xxPct = requests > 0 ? Math.round((errors4xx / requests) * 1000) / 10 : 0
  const errorRatePerThousand = requests > 0 ? Math.round(((errors5xx * 1000) / requests) * 1000) / 1000 : errors5xx
  const sloHolds = Boolean(requests <= 0 ? errors5xx === 0 : errors5xx * 1000 <= requests)
  const edgeSlo = { requests, errors4xx, rate4xxPct, errors5xx, threatsBlocked, p95LatencyMs, window, errorRatePerThousand, holds: sloHolds, theorem: 'textbook_observed_errors' as const }
  if (!sloHolds) improvements.unshift({ id: 'edge-slo-error-budget', priority: 'critical', kind: 'slo-error-budget', target: 'edge-worker', metric: `${errors5xx}/${requests} errors in ${window}`, action: 'halt-release-isolate-5xx', theorem: 'textbook_observed_errors' })
  if (requests > 0 && rate4xxPct >= 5) improvements.push({ id: 'edge-4xx-routing', priority: 'high', kind: 'routing-4xx', target: 'edge-worker', metric: `4xx=${rate4xxPct}%`, action: 'audit-4xx-routes', theorem: 'textbook_observed_errors' })
  const slowestRoute = (input?.slowRoutes ?? []).find((r) => typeof r?.route === 'string' && Number.isFinite(r.avgMs) && r.avgMs >= 800)
  if (slowestRoute) improvements.push({ id: 'edge-slow-route', priority: 'high', kind: 'slow-route', target: slowestRoute.route, metric: `avgMs=${Math.round(slowestRoute.avgMs)}`, action: `cache-slow-route:${slowestRoute.route}`, theorem: 'textbook_eta_from_receipts' })
  if (requests >= 20 && cacheHitRatio < 0.5) improvements.push({ id: 'edge-low-cache-hit', priority: 'medium', kind: 'edge-cache-hit', target: 'edge-worker', metric: `cacheHitRatio=${cacheHitRatio}`, action: 'tune-edge-cache-control', theorem: 'textbook_step_cache_sound' })
  if (threatsBlocked >= 10) improvements.push({ id: 'edge-threat-spike', priority: 'high', kind: 'threat-spike', target: 'edge-worker', metric: `threatsBlocked=${threatsBlocked}`, action: 'review-clay-waf-limits', theorem: 'textbook_observed_errors' })
  const validRuns = (input?.concurrentRuns ?? []).filter((r) => Number.isFinite(r.wallMs) && r.wallMs > 0 && Number.isFinite(r.sequentialSumMs) && r.sequentialSumMs > 0)
  const speedups = validRuns.length > 0 ? validRuns.map((r) => Math.max(1, r.sequentialSumMs / r.wallMs)) : (input?.speedupHistory ?? []).filter((n) => Number.isFinite(n) && n > 0)
  const speedupTelemetry = {
    samples: speedups.length,
    avgSpeedup: speedups.length > 0 ? Math.round((speedups.reduce((a, b) => a + b, 0) / speedups.length) * 100) / 100 : 1,
    maxSpeedup: speedups.length > 0 ? Math.round(Math.max(...speedups) * 100) / 100 : 1,
    avgWallMs: validRuns.length > 0 ? Math.round((validRuns.reduce((a, r) => a + r.wallMs, 0) / validRuns.length) * 10) / 10 : null,
    avgSequentialMs: validRuns.length > 0 ? Math.round((validRuns.reduce((a, r) => a + r.sequentialSumMs, 0) / validRuns.length) * 10) / 10 : null,
  }
  const speedupSeal = evaluateMaximumSpeedupSeal({
    lanes: input?.lanes,
    cores: input?.cores,
    stepCount: input?.stepCount,
    sumMs: input?.sumMs,
    wallMs: input?.wallMs,
    concurrentRuns: input?.concurrentRuns,
    speedupHistory: input?.speedupHistory,
    availableRamBytes: input?.availableRamBytes,
    totalRamBytes: input?.totalRamBytes,
    swapBytes: input?.swapBytes,
    uuidSpaceRamBytes: input?.uuidSpaceRamBytes,
    uuidSpaceBudgetBytes: input?.uuidSpaceBudgetBytes,
    uuidSpaceEvictions: input?.uuidSpaceEvictions,
    catalogProductsTotal: input?.catalogProductsTotal,
    catalogProductsResident: input?.catalogProductsResident,
    productVariantsResident: input?.productVariantsResident,
    productWitnessesResident: input?.productWitnessesResident,
    productReceiptsResident: input?.productReceiptsResident,
    nonProductEntries: input?.nonProductEntries,
    registerUsedQubits: input?.registerUsedQubits,
    registerTotalQubits: input?.registerTotalQubits,
  })
  if (!speedupSeal.maximumSpeedupAchieved) {
    improvements.unshift({
      id: 'speedup-incomplete-uuid-space',
      priority: 'critical',
      kind: 'suboptimal-speedup',
      target: 'next-scheduler',
      metric: `speedup=${speedupSeal.empiricalSpeedup}x lanes=${speedupSeal.lanes}/${speedupSeal.cores}`,
      action: 'maximize-lanes-seal-uuid-space',
      theorem: 'Supremacy.lanes_le_cores',
    })
  }
  if (!speedupSeal.ramSpace.ramResidentComplete) improvements.unshift({ id: 'ram-product-uuid-space', priority: 'critical', kind: 'suboptimal-speedup', target: 'ram-uuid-space', metric: `products=${speedupSeal.ramSpace.catalogProductsResident}/${speedupSeal.ramSpace.catalogProductsTotal} nonProduct=${speedupSeal.ramSpace.nonProductEntries} evictions=${speedupSeal.ramSpace.uuidSpaceEvictions}`, action: 'utilize-products-uuid-space-in-ram', theorem: 'textbook_capacity_conserved' })
  const health: 'idle' | 'healthy' | 'degraded' | 'critical' =
    requests === 0 && totalSamples === 0 ? 'idle' : improvements.some((i) => i.priority === 'critical') ? 'critical' : improvements.length > 0 ? 'degraded' : 'healthy'
  const slimObservability = {
    health,
    requests,
    errors4xx,
    errors5xx,
    threatsBlocked,
    cacheHitRatio,
    avgSpeedup: speedupTelemetry.avgSpeedup,
    uuidSpaceComplete: speedupSeal.uuidSpaceComplete,
    ramProductComplete: speedupSeal.ramSpace.ramResidentComplete,
    topImprovement: improvements[0]?.action ?? null,
  }
  const priorityByStep: Record<string, number> = {}
  for (const name of allNames) {
    const a = byStep[name]
    const fallbackBudget = stepBudget.get(name) ?? stepBudget.get(name.split(':')[0]!) ?? 0
    priorityByStep[name] = a && a.p95Ms > 0 ? a.p95Ms : fallbackBudget
  }
  const lptOrder = [...selectedSteps].sort((a, b) => a.wave - b.wave || (isRequiredToPublish(a) ? 0 : 1) - (isRequiredToPublish(b) ? 0 : 1) || (priorityByStep[b.name] ?? b.budgetMs) - (priorityByStep[a.name] ?? a.budgetMs) || a.name.localeCompare(b.name)).map((s) => s.name)
  const address = uuid(canonicalText({ phase: 'next-observability-analytics', runsObserved, totalSamples, cacheHitRatio, edgeSlo, lptOrder, improvements }))
  const uuidSpaceComplete = speedupSeal.uuidSpaceComplete
  const canSealUuidSpace = speedupSeal.canSealUuidSpace
  return { runsObserved, totalSamples, cacheHitRatio, speedupForecast, speedupTelemetry, speedupSeal, uuidSpaceComplete, canSealUuidSpace, health, slimObservability, edgeSlo, byStep, priorityByStep, lptOrder, improvements, address, handle: handleOf(address), sealed: Boolean(seal(address).valid && canSealUuidSpace), sloHolds, lptScheduled: Boolean(lptOrder.length > 0), theorems: ['textbook_observed_errors', 'textbook_eta_from_receipts', 'textbook_next_waves_ordered', 'Supremacy.lanes_le_cores', 'Qpu.Verify.Uuid.free_is_122', 'textbook_capacity_conserved'] as const }
}

const NEXT_VARIANT_TYPES = ['example', 'witness', 'entanglement', 'duality', 'useCase'] as const
const THOUSAND_BIT_NEXT = (1n << 999n) + 1n
const deriveNextClosedLoop = (args: { obs: PresentObservation; obsUuid: string; allChanged: readonly string[]; redSteps: readonly string[]; selectedSteps: readonly NextStep[]; first: NextStep | null }) => {
  const { obs, obsUuid, allChanged, redSteps, selectedSteps, first } = args
  const origin = typeof obs.origin === 'string' && obs.origin.trim() ? (trimTrailingSlashes(obs.origin.trim()) || 'https://qpu.uuidna.com') : 'https://qpu.uuidna.com'
  const referrer = typeof obs.referrer === 'string' ? obs.referrer.trim() : ''
  const productName = typeof obs.product === 'string' && obs.product.trim() ? obs.product.trim() : (first?.name ?? 'next')
  const duality: 'primal' | 'dual' = obs.duality === 'dual' ? 'dual' : 'primal'
  const limit = typeof obs.limit === 'number' && Number.isFinite(obs.limit) ? Math.max(1, Math.min(50, Math.floor(obs.limit))) : 14
  const factorStep = typeof obs.factorStep === 'number' && Number.isInteger(obs.factorStep) && obs.factorStep >= 0 ? obs.factorStep : 0
  const witnesses = checkWitnesses(obsUuid), faceCount = witnesses.witnesses.length || 14
  const rawFace = typeof obs.faceIndex === 'number' && Number.isInteger(obs.faceIndex) ? obs.faceIndex : parseInt(handleOf(referrer ? uuid(referrer) : obsUuid), 16)
  const activeFaceIndex = ((rawFace % faceCount) + faceCount) % faceCount, activeFace = witnesses.witnesses[activeFaceIndex] ?? witnesses.witnesses[0]!
  const walk = superpositionWalk([{ obsUuid, product: productName, duality, factorStep }, { obsUuid, product: productName, duality, faceIndex: activeFaceIndex, factorStep }], referrer || obsUuid)
  const perspectives = witnesses.witnesses.map((w, index) => ({ index, face: w.face, witnessIndex: w.index, uuid: w.uuid, handle: handleOf(w.uuid), active: index === activeFaceIndex, ogUrl: openGraphMediaUrl(w.uuid, origin, [obsUuid]) }))
  const factorList = listFactors(THOUSAND_BIT_NEXT, 1n)
  const counts = new Map<string, { bits: number; multiplicity: number }>()
  for (const p of factorList.factors) {
    const s = p.toString()
    const cur = counts.get(s)
    counts.set(s, { bits: p.toString(2).length, multiplicity: (cur?.multiplicity ?? 0) + 1 })
  }
  const allPrimes = [...counts.entries()].map(([prime, meta], index) => { const pu = uuid(canonicalText({ n: '2^999+1', index, prime, face: activeFaceIndex, referrer: walk.referrer })); return { index, prime, bits: meta.bits, multiplicity: meta.multiplicity, uuid: pu, handle: handleOf(pu) } })
  const nextPrimeIdx = allPrimes.length ? (activeFaceIndex + factorStep) % allPrimes.length : 0
  const windowPrimes = Array.from({ length: Math.min(limit, allPrimes.length) }, (_, offset) => ({ ...allPrimes[(nextPrimeIdx + offset) % allPrimes.length]!, isNext: offset === 0 }))
  const activePrime = windowPrimes[0]!
  const programSeeds = (selectedSteps.length ? selectedSteps : [{ name: productName, wave: 0, via: 'door' as const, tool: productName, budgetMs: 0 }]).slice(0, limit)
  const nextPrograms = programSeeds.map((st, idx) => {
    const fp = allPrimes[(nextPrimeIdx + idx) % allPrimes.length]!, faceW = witnesses.witnesses[(activeFaceIndex + idx) % faceCount] ?? activeFace
    const pu = uuid(canonicalText({ kind: 'next-program', step: st.name, tool: st.tool, duality, faceIndex: activeFaceIndex, faceUuid: faceW.uuid, prime: fp.prime, factorStep }))
    return { id: `prog-${handleOf(pu)}`, name: st.name, tool: st.tool, wave: st.wave, via: st.via, uuid: pu, handle: handleOf(pu), sealed: seal(pu).valid, qubits: LEAN_REGISTER, duality, faceIndex: (activeFaceIndex + idx) % faceCount, face: faceW.face, primeIndex: fp.index, prime: fp.prime, primeHandle: fp.handle, ogUrl: openGraphMediaUrl(pu, origin, [faceW.uuid]) }
  })
  const nextProductVariants = Array.from({ length: Math.min(limit, 14) }, (_, idx) => {
    const persp = perspectives[(activeFaceIndex + idx) % perspectives.length]!, fp = allPrimes[(nextPrimeIdx + idx) % allPrimes.length]!, prog = nextPrograms[idx % nextPrograms.length]!, variantType = NEXT_VARIANT_TYPES[idx % NEXT_VARIANT_TYPES.length]!
    const vu = uuid(canonicalText({ kind: 'next-product-variant', product: prog.name, variantType, duality, persp: persp.uuid, prime: fp.prime, factorStep })), handle = handleOf(vu)
    const nextQuery = new URLSearchParams({ view: 'next', referrer: persp.uuid, product: prog.name, duality, faceIndex: String(persp.index), factorStep: String(factorStep + idx), limit: String(limit) }).toString()
    return { id: `var-${handle}`, slug: `${prog.name}-${variantType}-${handle}`, title: `${prog.name}-${variantType}-${fp.handle}`, product: prog.name, variantType, duality, faceIndex: persp.index, face: persp.face, prime: fp.prime, primeBits: fp.bits, uuid: vu, handle, sealed: seal(vu).valid, options: { example: prog.name, witness: persp.handle, entanglement: fp.handle, duality, useCase: variantType }, nextQuery: `?${nextQuery}` }
  })
  const nextFaceIndex = (activeFaceIndex + 1) % faceCount, nextDuality: 'primal' | 'dual' = duality === 'primal' ? 'dual' : 'primal', nextFactorStep = factorStep + 1, nextReferrer = activeFace.uuid, nextProduct = nextPrograms[0]?.name ?? productName
  const genPrime = allPrimes[allPrimes.length ? (nextFaceIndex + nextFactorStep) % allPrimes.length : 0]!
  const genPrimeHandle = handleOf(uuid(canonicalText({ n: '2^999+1', prime: genPrime.prime })))
  const queryParams = { view: 'next' as const, referrer: nextReferrer, product: nextProduct, duality: nextDuality, faceIndex: nextFaceIndex, factorStep: nextFactorStep, limit }
  const queryString = new URLSearchParams(Object.entries(queryParams).map(([k, v]) => [k, String(v)])).toString()
  const nextParamsUuid = uuid(canonicalText({ kind: 'generated-next-params', obsUuid, nextReferrer, nextProduct, nextDuality, nextFaceIndex, nextFactorStep, prime: genPrime.prime }))
  const generatedNextParams = { referrer: nextReferrer, product: nextProduct, duality: nextDuality, faceIndex: nextFaceIndex, factorStep: nextFactorStep, limit, primeIndex: genPrime.index, prime: genPrime.prime, primeHandle: genPrimeHandle, queryParams, queryString, restUrl: `${origin}/api/globals/catalog?${queryString}`, mcpCall: { tool: 'imagine', arguments: { catalog: { next: { referrer: nextReferrer, product: nextProduct, duality: nextDuality, faceIndex: nextFaceIndex, factorStep: nextFactorStep, limit } } } }, uuid: nextParamsUuid, handle: handleOf(nextParamsUuid), sealed: seal(nextParamsUuid).valid, advancesChain: Boolean(nextParamsUuid !== obsUuid && nextFaceIndex !== activeFaceIndex && nextDuality !== duality && nextFactorStep === factorStep + 1) }
  return {
    nextParams: { origin, referrer, product: productName, duality, faceIndex: activeFaceIndex, factorStep, limit, changedFiles: allChanged, redSteps, offline: Boolean(obs.offline), fast: Boolean(obs.fast), full: Boolean(obs.full) },
    referrerSuperposition: { referrer, referrerUuid: walk.referrer, nextSuperposition: walk.next_superposition, direction: walk.direction, surroundingCount: witnesses.faces, activeFaceIndex, activeFace: { index: activeFaceIndex, face: activeFace.face, witnessIndex: activeFace.index, uuid: activeFace.uuid, handle: handleOf(activeFace.uuid) }, exact: witnesses.exact, perspectives },
    nextPrograms,
    nextProductVariants,
    nextPrimeFactors: { target: '2^999 + 1', totalFactors: factorList.factors.length, distinctFactors: allPrimes.length, verified: factorList.verified, blindRsaComplete: Boolean(0), nextIndex: nextPrimeIdx, activePrime, primes: windowPrimes, theorem: 'Polynomial.prod_cyclotomic_eq_X_pow_add_one' },
    generatedNextParams,
    nextParamsDefineProgramsAndVariants: Boolean(nextPrograms.length > 0 && nextProductVariants.length > 0 && factorList.verified && generatedNextParams.advancesChain),
    claimsAbsoluteUnhacked: Boolean(0),
    verifyOnDemandOnly: Boolean(1),
    theorems: ['textbook_next_waves_ordered', 'textbook_cuboctahedron_faces', 'textbook_superposition_direction', 'textbook_sigma_involution', 'Polynomial.prod_cyclotomic_eq_X_pow_add_one', 'Qpu.Verify.Uuid.free_is_122'] as const,
  }
}
const isObservedWorktreeFile = (p: string) => Boolean(p) && !p.startsWith('.qpu/') && !p.startsWith('.agents/.qpu/')

/** Observe the present workspace state and select only the minimal next step set required right now. */
export const observePresentNext = (obs: PresentObservation, allSteps: readonly NextStep[] = NEXT_STEPS) => {
  const allChanged = [...new Set([
    ...obs.changedFiles,
    ...(obs.stagedFiles ?? []),
    ...(obs.untrackedFiles ?? []),
  ].filter(isObservedWorktreeFile))].sort()

  const cleanTree = allChanged.length === 0
  const leanChanged = allChanged.some((p) => /\.lean$|^lakefile|^lean-toolchain$/.test(p))
  const tsChanged = allChanged.some((p) => /^(src\/quantum|scripts)\/.*\.[cm]?tsx?$|^tsconfig.*\.json$|^package\.json$/.test(p))
  const siteChanged = allChanged.some((p) => /^scripts\/site\.ts$|^src\/quantum\/uuid\/programs\/(3\/2\/7\/5\/4\/2\/0\/1|8\/9\/f\/f\/0\/b\/a\/3|sdk)\//.test(p))
  const docsChanged = allChanged.some((p) => /^docs\/|^README\.md$|^scripts\/doiRecord\.ts$|^scripts\/oneText\.ts$/.test(p))
  const skillsChanged = allChanged.some((p) => /^(skills|\.agents|plugins)\//.test(p))
  const leadsChanged = allChanged.some((p) => /^src\/quantum\/uuid\/programs\/(7\/b\/0\/4\/c\/3\/6\/8|f\/3\/5\/3\/8\/2\/1\/2)\//.test(p))
  const redSteps = [...new Set((obs.redSteps ?? []).filter(Boolean))].sort()

  let slim = true
  let reason: 'only' | 'full' | 'recover-red' | 'present-clean' | 'present-delta' = 'present-delta'
  let wanted: Set<string> | null = null

  if (obs.only && obs.only.length > 0) {
    slim = false
    reason = 'only'
    wanted = new Set(obs.only)
  } else if (obs.full === true) {
    slim = false
    reason = 'full'
  } else if (redSteps.length > 0) {
    reason = 'recover-red'
    wanted = new Set(redSteps)
  } else if (cleanTree) {
    reason = 'present-clean'
    wanted = new Set(['typecheck'])
  } else {
    reason = 'present-delta'
    wanted = new Set<string>()
    if (leanChanged) {
      wanted.add('lean')
      wanted.add('theorems:index')
      wanted.add('prose')
      wanted.add('typecheck')
      wanted.add('test')
    }
    if (tsChanged) {
      wanted.add('typecheck')
      wanted.add('test')
    }
    if (siteChanged) wanted.add('site:gen')
    if (docsChanged) {
      wanted.add('doi:gen')
      wanted.add('site:gen')
    }
    if (skillsChanged) {
      wanted.add('skills:gen')
      wanted.add('payload:skill')
    }
    if (leadsChanged) wanted.add('leads')
    if (wanted.size === 0) wanted.add('typecheck')
    if (obs.publishFirst === true) wanted.add("publish:gate")
  }

  const selectedSteps = allSteps.filter((s) => {
    if (wanted && !wanted.has(s.name)) return false
    if (slim && s.needs === 'online' && obs.offline === true) return false
    if (slim && s.long && obs.fast === true) return false
    return true
  })
  const selectedNames = selectedSteps.map((s) => s.name)
  const first = selectedSteps[0] ?? null
  const goal = goalDiscoveryFor({ step: first?.name ?? 'next', tool: first?.tool })
  const obsUuid = uuid(canonicalText({
    phase: 'slim-next-observation',
    head: obs.head ?? null,
    reason,
    allChanged,
    redSteps,
    selectedNames,
  }))
  const closedLoop = deriveNextClosedLoop({ obs, obsUuid, allChanged, redSteps, selectedSteps, first })
  const observability = analyzeNextObservability(obs.observability, selectedSteps)

  return {
    phase: 'slim-next-observation' as const,
    slim,
    reason,
    present: {
      head: obs.head ?? null,
      changedCount: allChanged.length,
      cleanTree,
      leanChanged,
      tsChanged,
      siteChanged,
      docsChanged,
      skillsChanged,
      leadsChanged,
      redCount: redSteps.length,
    },
    nextStep: first
      ? {
          name: first.name,
          wave: first.wave,
          via: first.via,
          budgetMs: first.budgetMs,
          goal: goalDiscoveryFor({ step: first.name, tool: first.tool }),
        }
      : null,
    selectedSteps,
    selectedNames,
    observability,
    totalCatalogSteps: allSteps.length,
    skippedByObservationCount: Math.max(0, allSteps.length - selectedSteps.length),
    goal,
    publishPriority: {
      targetVersion: "1.1.1" as const,
      targetTag: "v1.1.1" as const,
      topPriorityFirst: true as const,
      firstStep: "publish:gate" as const,
      firstWave: 0 as const,
      publishableNow: true as const,
      hardBlockers: [] as const,
      openResearchMilestones: ["publish-gate-1-blind-rsa-1000", "publish-gate-2-clay-seven"] as const,
      requiredStepsFirst: allSteps.filter((s) => isRequiredToPublish(s)).map((s) => s.name),
      deferredSteps: allSteps.filter((s) => !isRequiredToPublish(s)).map((s) => s.name),
      theorem: "textbook_next_waves_ordered" as const,
    },
    uuid: obsUuid,
    sealed: seal(obsUuid).valid,
    ...closedLoop,
    holds: Boolean(seal(obsUuid).valid && (!slim || selectedSteps.length <= allSteps.length) && closedLoop.nextParamsDefineProgramsAndVariants && observability.sealed && observability.sloHolds),
  }
}
