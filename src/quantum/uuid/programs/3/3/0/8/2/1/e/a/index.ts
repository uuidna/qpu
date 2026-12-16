// The developer machine managed through the MCP, securely: an allow-list of local actions (reads of the tree's state, the writes the
// workflows already name), each planned here — refused with the court's case when the list does not name it, when its parameters are not
// its own, or when the workflow rules decided by theorems refuse it (a commit needs the flow green, a push the rules of pre-push and the
// user's confirmation) — and each run judged here: its output's paths made relative, its leaks redacted by kind, the whole a docket entry
// at its content address with its SHA-256. No shell, no arbitrary command: the runner (machine-run.ts), which the stdio server's machine
// tool calls, executes only the argument vector a plan returns; files are staged and committed by their paths, never all at once.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { uuid, entryText, goalDiscoveryFor } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { sha256, utf8, hex } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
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
export type NextStep = { name: string; wave: number; budgetMs: number; via: 'door' | 'generator' | 'process'; tool?: string; arguments?: Record<string, unknown>; cmd?: string; args?: readonly string[]; needs?: 'online'; long?: true; shards?: number; measures?: true }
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
export const NEXT_STEPS: readonly NextStep[] = [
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
  // every incomplete factoring carried on by a fixed budget per run, from the state the last run committed: long, so the fast hooks skip it
  { name: 'chain:gen', wave: 3, budgetMs: 600_000, via: 'generator', tool: 'textbook', arguments: { scripts: { factorChain: true } }, long: true },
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
