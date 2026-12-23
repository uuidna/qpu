// The repository toolbox: workspaces, branches, tags and releases watched by the flow and verified online, pure. Phase one
// takes the local facts the client gathered (worktrees, branches with their upstreams, tags with their commits, HEAD, the
// package version, the remote) and plans the requests: GitHub's branches, tags and releases for the remote, Zenodo's records
// for the concept DOI, each checked against the contract discovery found. Phase two reads the answers into agreement and
// leads: a local branch with no remote, a remote branch not here, a tag here and not there or there and not here, a release
// without its tag, a package version with no tag, a Zenodo version with no release. Nothing here runs git or fetches.
import { AGENT_SPAWN_TOOLS, AGENT_WRITE_TOOLS, TENANTS, WORKFLOWS } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { getAnswer } from '../../../../../../../../8/f/4/e/9/3/3/b/index.ts'
import { defineTool, isObj, createChecks, unlimited, emptyCall, type Toolbox } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { isContracted } from '../../../../../../../../a/1/d/e/a/c/c/2/index.ts'
import { flowWidget } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'
import { verifyTheorems } from '../../../../../../../../d/5/2/5/1/2/a/3/index.ts'
import { MACHINE_ACTIONS, MACHINE_RUNNER, LONG_ACTIONS, NEXT_STEPS, nextWaves, planMachine, recordMachine, machineStatus, forecastTimes, type MachineRequest, type MachineRun } from '../../../../../../../../3/3/0/8/2/1/e/a/index.ts'
import { billCloudflare, pricePenalty, countPenalties, getCapacity, plasma, fuse, type CapacityInput, type CloudflareUsage } from '../../../../../../../../4/5/8/2/8/f/3/f/index.ts'
import { CLAIMS } from '../../../../../../../../7/2/b/f/9/7/c/c/index.ts'
import { listLiterals, listManualDocs, ERROR_REMEDIES, FALLBACKS, ENTROPY_KINDS } from '../../../../../../../../5/b/3/0/7/9/e/2/index.ts'
import { canonicalText, fullRegisterCapacity, registerWorkerCacheReleaser, seal, stamp as stampVersion, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { GOOGLE_HOST, QPU_MCP } from '../../../../../../../../c/7/b/f/7/4/4/1/index.ts'
import { checkAccess, type Ability, type ScopedRole } from '../../../../../../../../c/3/d/1/3/3/a/8/index.ts'
import { PAYLOADCMS_WORKSPACE_ALIGNMENT } from '../../../../../../../../0/7/e/e/5/a/4/1/index.ts'
import { LICENSE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { VERIFIED_CLOCK } from '../../../../../../../../e/e/8/c/b/2/c/b/index.ts'
import { checkWitnesses } from '../../../../../../../../d/7/8/3/e/4/6/3/index.ts'
import { hex, merkleProof, merkleRoot, merkleVerify, sha256, utf8 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { stamp } from '../../../../../../../../clock/index.ts'
import { findStaleReceipts } from '../../../../../../../../e/1/9/1/6/4/9/c/index.ts'
import { createDeployedRequests, judgeDeployed, type DeployedAnswer } from '../../../../../../../7/8/4/5/6/e/5/index.ts'
import { quantumCapacity, stabilityOf, stableSource } from '../../../../../../../../0/8/7/0/6/d/2/8/index.ts'
import { TEXTBOOK_THEOREMS } from '../../../../../../../../3/4/7/e/0/c/e/0/index.ts'
import { gateProseLinks } from '../../../../../../../../2/f/7/1/0/4/b/e/index.ts'
import { checkContext } from '../../../../../../../../1/3/2/6/0/0/3/e/index.ts'
import { gateVerified, theoremEvidence, verifiedByBoth, verifyingDoors } from '../../../../../../../../e/5/1/d/e/c/1/5/index.ts'
import { authorizeTeamTestIntegerFactoring, createAuthorizedReleaseTeamContext, type TeamFactorAuthInput } from '../../../../../../../../sdk/payload/runtime/index.ts'
import { factorTestIntegerForTeam } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { clayProofs, LEAN_AXIOMS } from '../../../../../../../../1/4/e/7/5/1/4/a/index.ts'
import { programReceipt } from '../../../../../../../../c/b/3/6/b/7/5/a/index.ts'
import { ISO, ISO_STANDARDS } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'
import { RECEIPT, RECEIPTS, RECEIPT_DEVICE, RECEIPT_KERNEL } from '../../../../../../../../2/b/c/0/d/1/3/d/index.ts'
import { LEAD_ROWS } from '../../../../../../../../f/3/5/3/8/2/1/2/index.ts'
import { ML_DSA } from '../../../../../../../../4/3/a/3/9/a/e/6/index.ts'
import { isoCompliance, isoLiterals } from '../../../../../../../../0/b/7/1/f/2/4/6/index.ts'
import { auditZeroManualOverrides } from '../../../../../../../../shadcn/create/index.ts'

/** The theorems the one passable way rests on, and what the literature and the hosts say of them: each one's claim as the sealed OpenAlex search
 *  and the readers' confirmations left it (nothing recognised without a recorded confirmation; a theorem never searched is unasked), and the e2e
 *  gate's decoding of the same answers on every host. Counts only: the tree states what the kernel accepts and the records show, no verdict. */
const WAY_THEOREMS = ['textbook_penalty_clear_involution', 'textbook_double_entry', 'textbook_free_or_coil', 'textbook_penalty_antimatter_annihilates', 'textbook_coins_coils_balanced', 'textbook_penalty_harmonic'] as const
/** The path and URL literals outside their registries as penalties of the dirty-code kind, priced harmonically (each literal's bytes at four a
 *  token): the ones already in the tree listed and priced to the tree, never blocking; each one's antimatter waiting on confirm. */
const penaliseLiterals = (files: Record<string, string>) => { const l = listLiterals(files); return { urls: l.urls, paths: l.paths, outside: l.outside, tokens: l.tokens, priced: 'the tree', blocking: 0, autoAnnihilated: l.dirty.filter((x) => x.antimatter === null).length, confirm: l.dirty.filter((x) => x.antimatter?.needs === 'confirm').length, byFile: l.byFile, dirty: l.dirty, theorem: l.theorem, says: proseFill(PROSE.quantumProcessingToolboxesRepository_says1, l.outside, l.urls, l.paths, l.tokens) } }
type E2eOutcomes = { agree?: number; erased?: number; uncorrectable?: number }
const wayEvidence = (e2e?: E2eOutcomes) => {
  const rows = WAY_THEOREMS.map((t) => { const c = CLAIMS.find((x) => x.theorem === t); return { theorem: t, status: c?.status ?? 'unasked', candidates: c?.candidates.length ?? 0, recognisedBy: c?.recognisedBy ?? null } })
  const count = (st: string) => rows.filter((r) => r.status === st).length
  return {
    literary: { theorems: rows, recorded: rows.filter((r) => r.recognisedBy).length, unconfirmed: rows.filter((r) => !r.recognisedBy).length, candidates: count('candidate'), unasked: count('unasked'), source: PROSE.quantumProcessingToolboxesRepository_source2, says: proseFill(PROSE.quantumProcessingToolboxesRepository_says3, rows.filter((r) => r.recognisedBy).length, rows.length) },
    crossMcp: e2e ? { agree: e2e.agree ?? 0, erased: e2e.erased ?? 0, uncorrectable: e2e.uncorrectable ?? 0, says: PROSE.quantumProcessingToolboxesRepository_says4 } : { agree: null, erased: null, uncorrectable: null, says: PROSE.quantumProcessingToolboxesRepository_says5 },
  }
}

/** The git hooks and the CI as client MCP workflows: one door answers the steps of each (a command of next, the e2e gate, an imprint, the
 *  trailers, the unit's signature over the hosted door), the hook client walks them (machine-run.ts hook <name>, from .githooks) and decides nothing itself; the CI
 *  workflow is the same flow on a runner, measured against the file the hand holds. Six workflows git starts, the CI and the deploy pre-check: eight workflows (textbook_hook_workflows). */
/** what the Payload app over OpenNext needs bound: the adapters' bindings (D1, R2, KV), the static assets, the QPU Worker as a service, Workers AI */
const NEEDED_BINDINGS = ['ASSETS', 'D1', 'R2', 'KV', 'QPU', 'AI'] as const
const NEEDED_FLAGS = ['nodejs_compat', 'webcrypto_modern_algorithms'] as const
/** The strict rules of when to commit and when to push, each decided by a theorem over the facts the client hands over (the receipt it just
 *  wrote, the approval the configs step recorded, the gate's decoding): a commit needs the flow green (no red step: textbook_commit_green);
 *  a push needs that, the version sequential and representing the package, the gate decoded with nothing
 *  uncorrectable (textbook_majority_of_three), and the packed npm package complete and ISO verified; a release needs nothing carried
 *  (textbook_carry_release). A release is tagged and pushed only when that package gate holds. A violated rule is a case the court computes. */
/** A waiver of one rule, asked by someone through Payload: honoured only when the rule abilities let the roles the authenticated channel
 *  carries waive that rule here. The waiver names no roles of its own, so a caller's own arguments never say what he may waive. */
type Waiver = { rule: string; by: string; reason: string }
type Rename = { file: string; from: string; to: string; rest: string }
/** The package the client read (package.json) and the files `npm pack` listed. The handler does not pack or publish. */
type NpmPackageFacts = { name?: string; version?: string; license?: string; description?: string; exports?: Record<string, string>; packed?: readonly string[] }
const PACKAGE_EXPORTS = PAYLOADCMS_WORKSPACE_ALIGNMENT.qpu.exports
/** A release is tagged and pushed only when every export of @uuidna/qpu is in the pack and the package is identified (ISO/IEC 19770) and documented (ISO 9001). */
const gateNpmRelease = (pkg: NpmPackageFacts) => {
  const exportsMap = pkg.exports ?? {}
  const packed = new Set(pkg.packed ?? [])
  const listed = pkg.packed != null
  const missingExport = PACKAGE_EXPORTS.filter((key) => typeof exportsMap[key] !== 'string' || exportsMap[key]!.length === 0)
  const missingFile = PACKAGE_EXPORTS.filter((key) => typeof exportsMap[key] === 'string' && exportsMap[key]!.length > 0 && !packed.has(exportsMap[key]!))
  const of: number = PACKAGE_EXPORTS.length
  const present = of - missingExport.length - missingFile.length
  const percent = of === 0 ? 0 : Math.floor((present * 100) / of)
  const complete = listed && missingExport.length === 0 && missingFile.length === 0 && present === of
  const nameOk = pkg.name === PAYLOADCMS_WORKSPACE_ALIGNMENT.qpu.name
  const versionOk = typeof pkg.version === 'string' && /^\d+\.\d+\.\d+(?:[-+].*)?$/.test(pkg.version)
  const licenseOk = pkg.license === LICENSE.spdx
  const documented = typeof pkg.description === 'string' && pkg.description.trim().length > 0
  const iso = [
    { dimension: ISO.iso19770, holds: nameOk && versionOk && licenseOk, evidence: nameOk && versionOk && licenseOk ? `${pkg.name}@${pkg.version} ${pkg.license}` : PROSE.quantumProcessingToolboxesRepository_s6 },
    { dimension: ISO.iso9001, holds: documented, evidence: documented ? PROSE.quantumProcessingToolboxesRepository_s7 : 'an empty description is not documented' },
  ]
  const verified = iso.every((row) => row.holds)
  const open = complete && verified
  const gap = complete ? '' : proseFill(PROSE.quantumProcessingToolboxesRepository_s8, missingExport.length, missingFile.length, listed ? '' : ', no pack list')
  const isoGap = verified ? '' : PROSE.quantumProcessingToolboxesRepository_s9
  return { phase: 'release' as const, complete, verified, tag: open, push: open, coverage: { present, of, percent, bounded: percent <= 100, theorem: 'textbook_coverage_bounded' as const }, missing: { exports: [...missingExport], files: [...missingFile] }, iso, says: open ? proseFill(PROSE.quantumProcessingToolboxesRepository_s10, pkg.name, pkg.version, present, of) : proseFill(PROSE.quantumProcessingToolboxesRepository_s11, [gap, isoGap].filter(Boolean).join('; ')) }
}
/** The commands that skip or tamper with a gate, each as the pattern that names it: a skipped hook, the hooks moved or removed, a running
 *  hook stopped, the lock a hook holds taken, the remote's history rewritten, the hook chain held. */
export const BYPASSES: readonly RegExp[] = [
  /--no-verify\b/,
  /\bgit\b[^|;&\n]*\bcommit\b[^|;&\n]*\s-[a-zA-Z]*n[a-zA-Z]*(\s|$)/,
  /core\.hooksPath/,
  /\b(rm|mv|unlink)\b[^|;&\n]*\.githooks/,
  /\b(kill|pkill|killall)\b[^|;&\n]*(hook|qpu-staged|index\.ts)/,
  /index\.lock/,
  /\bgit\b[^|;&\n]*\bpush\b[^|;&\n]*(--force|\s-f(\s|$)|\s\+[\w/])/,
  /\bQPU_HOLD\b/,
]
export type WorkflowFacts = { /** the branch the workflow runs on */ branch?: string | null; /** each ref a push names, with the types of the rules the remote answered for it; null where it did not answer */ remote?: readonly { ref: string; base?: boolean; rules: readonly string[] | null }[] | null; /** the unlinked prose list as the run left it on disk, read after its generators: the gate judges that, not the copy loaded at start */ unlinked?: readonly string[] | null; /** every hand-typed reference to a standard in the tracked sources: the iso gate judges the whole tree */ iso?: ReturnType<typeof isoLiterals> | null; /** the call the harness of an agent hands over before a tool runs: the tool, and where a write lands (the tree, another repository, or outside every repository) */ tool?: { name: string; writes: 'tree' | 'repository' | 'outside' | null; command?: string } | null; /** when a commit last landed and what the session has written: the milliseconds since, the transcript's bytes */ landed?: { ms: number; bytes: number } | null; /** the context a hook-started stage was handed, with the commit and branch it is for */ context?: { given: string; head: string; branch: string } | null; /** every tool call imprinted and asked again (pre-commit): how many, and the slowest read in milliseconds and whole seconds */ calls?: { asked: number; readMs: number; seconds: number } | null; /** the waivers asked through Payload; the roles that decide them are read from the authenticated channel, never from these facts */ waivers?: readonly Waiver[]; /** the commit message as git hands it to commit-msg */ message?: string | null; /** each GitHub workflow's text by its file */ workflows?: Record<string, string> | null; /** the staged diff of the hand-written roots, read against the merged branch while a merge is staged, and the files whose header names a generator (pre-commit): the core reads literals, folded and proven from it */ staged?: { diff: string; generated?: readonly string[]; /** the files this staged tree only moves, held already under their old paths */ parents?: readonly string[]; /** the renames the rename door recorded in Payload at the base commit: each with the content address of its declaration's first line there */ renames?: readonly Rename[] } | null; folded?: { added: number; removed: number; lines?: { added: number; removed: number } } | null; proven?: { news: string[]; unproven: string[] }; /** each new program file whose path is not the address Lean's verified algebra derives (the rule addressed) */ addressed?: string[] | null; /** each added line of hand-written code that writes a verdict boolean as a literal instead of computing it from a proof receipt (the rule receipted-booleans) */ receiptedBooleans?: string[] | null | null; /** the path and URL literals this commit adds outside their registries (pre-commit) */ literals?: { added: { file: string; literal: string; kind: string }[] } | null; /** the generated files whose staged content differs from what their generators just wrote */ automated?: { drifted: string[]; manual?: string[] } | null; /** what is shown but typed or kept by hand, each as git found it */ fakes?: string[] | null; /** the deploy configuration's text as the client read it, parsed here */ config?: string | null; /** the docket's documents as the Payload MCP answered them (findEntries), folded here */ docket?: { body?: unknown; createdAt?: string }[] | null; openNext?: { worker: boolean; assets: boolean; builtAt: number; sourcesAt: number } | null; wrangler?: { bindings: string[]; placeholders: number; flags: string[]; d1: string[]; r2: string[]; kv: string[] } | null; account?: { d1: string[]; r2: string[]; kv: string[]; workers: string[] } | null; observability?: { requests: number; errors5xx: number; window: string } | null; usage?: CloudflareUsage | null; receipt?: { steps?: { name: string; status: string; covered?: readonly string[]; receipt?: string | null }[]; run?: string; date?: string } | null; e2e?: { uncorrectable?: number; agree?: number; erased?: number } | null; /** the receipts the docket records */ receipts?: readonly { id?: string; leaves: readonly unknown[]; recorded: string }[] | null; /** the package the client read and the files npm pack listed; absent means the package was not measured */ npm?: NpmPackageFacts | null; /** each workspace the retire workflow is asked to remove, as git measures it now */ workspaces?: readonly RetireWorkspace[] | null; /** the local branches, so a kept branch is never written over */ branches?: readonly string[] | null; /** each branch the catchup workflow brings up to its base, as the merge left it */ catchup?: readonly CatchupBranch[] | null }
/** A workspace beside the tree as git measures it for the retire workflow: its path and name, the branch its head is on (null when detached),
 *  whether a local branch holds its head, how many paths git status names in it (ignored files aside), whether a push of its chain still runs
 *  in it, whether the remote holds its branch at this head under the same name, and the files main would change if the head were merged into it,
 *  those whose head names their generator left out (null when unmeasured). */
export type RetireWorkspace = { path: string; name: string; branch: string | null; head: string; onBranch: boolean; uncommitted: number; pushing: boolean; pushed: boolean; differs: readonly string[] | null }
/** The files the pre-commit hook writes and stages itself: written by the generators, never by hand. */
export const HOOK_STAGED: readonly string[] = ['docs/mcp.md', 'docs/.vitepress/config.mts', 'src/quantum/uuid/programs/1/f/2/7/c/5/1/c/index.ts', 'src/quantum/STATUS.md', 'README.md', 'src/quantum/README.md', '.zenodo.json', 'src/quantum/uuid/programs/2/b/c/0/d/1/3/d/index.ts', 'docs/public/manifest.webmanifest', 'docs/public/configs.json']
/** The branch retiring never pushes to: work reaches it through land, never from a workspace being removed. */
const RETIRE_BASE = 'main'
/** One workspace's retirement planned, nothing run: the branch its work is kept on and each argument vector in order, with where it runs (in the
 *  workspace, or in the tree once the workspace is gone). Work left uncommitted and a head no branch holds go to kept/<name>, a new branch, so
 *  no branch or pull request in flight is changed; a branch whose work main already holds (merged into main it changes no file but those the
 *  generators write, so merged, squashed and rebased alike) is never pushed back, its ref deleted only at the head measured; any other branch the remote lacks at this head is pushed under its own name, never to main and never forced, through the pre-push gate; the removal is git's own, which refuses a workspace that still holds work (Config.retire_keeps_work). The
 *  plan is run in two passes: what keeps the work, then, measured again, what removes the workspace and pushes its branch. */
const planRetire = (w: RetireWorkspace, branches: readonly string[] = []) => {
  const kept = `kept/${w.name}`, keeps = w.uncommitted > 0 || !w.onBranch
  if (keeps && branches.includes(kept)) return { path: w.path, name: w.name, branch: null, steps: [], refused: proseFill(PROSE.quantumProcessingToolboxesRepository_keptTaken, kept) }
  const branch = keeps ? kept : w.branch, landed = w.differs !== null && w.differs.every((p) => HOOK_STAGED.includes(p))
  const message = `${proseFill(PROSE.quantumProcessingToolboxesRepository_keptCommit, w.name, w.uncommitted)}\n`
  const steps: { at: 'workspace' | 'tree'; argv: string[]; input?: string }[] = keeps
    ? [{ at: 'workspace', argv: ['git', 'switch', '-c', kept] }, ...(w.uncommitted > 0 ? [{ at: 'workspace' as const, argv: ['git', 'add', '-A'] }, { at: 'workspace' as const, argv: ['git', 'commit', '-F', '-'], input: message }] : [])]
    : [{ at: 'tree', argv: ['git', 'worktree', 'remove', w.path] }, ...(!branch || branch === RETIRE_BASE ? [] : landed ? [{ at: 'tree' as const, argv: ['git', 'update-ref', '-d', `refs/heads/${branch}`, w.head] }] : w.pushed ? [] : [{ at: 'tree' as const, argv: ['git', 'push', '-u', 'origin', `refs/heads/${branch}:refs/heads/${branch}`] }])]
  return { path: w.path, name: w.name, branch, steps, refused: null }
}
/** A branch the catchup workflow brings up to its base, as git measures it: its name, the base merged into it, the workspace it is merged in,
 *  how many commits of the base it lacks, the files that conflicted which a generator writes (its name in their head, or written again by the
 *  generators) and those written by hand, and whether
 *  the e2e gate decoded and a dry-run deploy built over the merged tree (null until they ran). held: a worktree already holds the branch, and
 *  path is that worktree's: git adds no second worktree for a branch one holds, so the base is merged where the branch is held. */
export type CatchupStep = { at: 'workspace' | 'tree'; argv: string[]; input?: string; mayFail?: boolean }
export type CatchupBranch = { name: string; base: string; path: string; behind: number; generated: readonly string[]; hand: readonly string[]; e2e: boolean | null; deploy: boolean | null; held?: boolean }
/** One branch's catch-up planned, nothing run: each argument vector in order, with where it runs, in four phases. The base is merged in the
 *  branch's own workspace; every file that conflicts is taken from the base by the runner and the generators run over it, a file they write
 *  being theirs and every other file the author's, its conflict restored; the generators and the e2e gate are the runner's own next steps;
 *  a dry-run deploy builds the Worker; and the merge is committed through the
 *  gates, whose chain pushes it under its own name, only once the workflow's rule finds it deploy green (Config.catchup_commits_green). */
const CATCHUP_GENERATORS = ['prose:links', 'tex:gen', 'outputs:gen', 'skills:gen']
const planCatchup = (b: CatchupBranch) => {
  const next = (name: string): CatchupStep => { const s = NEXT_STEPS.find((x) => x.name === name)!; return { at: 'workspace', argv: ['node', MACHINE_RUNNER, 'step', String(s.tool), JSON.stringify(s.arguments), ...(s.via === 'generator' ? ['--write'] : [])] } }
  const prepare: CatchupStep[] = [...(b.held ? [] : [{ at: 'tree' as const, argv: ['git', 'worktree', 'add', b.path, b.name] }]), { at: 'workspace', argv: ['git', 'merge', '--no-ff', '--no-commit', b.base], mayFail: true }]
  const regenerate: CatchupStep[] = [{ at: 'workspace', argv: ['lake', 'run', 'index'] }, ...CATCHUP_GENERATORS.map(next)]
  const verify: CatchupStep[] = [next('e2e'), { at: 'workspace', argv: ['pnpm', 'exec', 'wrangler', 'deploy', '--dry-run', '--containers-rollout=none'] }]
  const commit: CatchupStep[] = [{ at: 'workspace', argv: ['git', 'add', '-A'] }, { at: 'workspace', argv: ['git', 'commit', '-F', '-'], input: `${proseFill(PROSE.quantumProcessingToolboxesRepository_caughtCommit, b.name, b.base, b.generated.length)}\n` }]
  return { name: b.name, path: b.path, behind: b.behind, prepare, regenerate, verify, commit }
}
/** The placeholder the generator writes where a tenant's resource id belongs; the docket's resource with that binding fills it. */
const PLACEHOLDER = "<the tenant's>"
type Body = Record<string, unknown>
/** What a shell command may be, and nothing else: a read of the tree or the machine door's runner. The command is cut into segments with its
 *  quoted text set aside; a substitution, a redirect into a file, or a segment that is neither is refused. No route around the door is named,
 *  because none is admitted (textbook_google_one_door). */
const SHELL_DOOR = /^node src[/]quantum[/]uuid[/]programs[/]0[/]d[/]b[/]3[/]5[/]7[/]8[/]9[/]index[.]ts( |$)/
const SHELL_HACKS = /(?:^| )(--offline|--fast|--no-verify|--force|--amend|-s\s+ours|--strategy=ours|--skip-[a-z-]+)( |$)|\b(QPU_HOLD|NODE_OPTIONS|GIT_CONFIG_PARAMETERS|GIT_DIR|GIT_INDEX_FILE)=|\bHUSKY=0\b/
const SHELL_READS = /^(cd|pwd|ls|cat|head|tail|wc|sort|uniq|cut|tr|grep|rg|jq|date|ps|pgrep|stat|which|echo|printf|true|false|test|ioreg|git (status|diff|log|show|grep|ls-files|ls-tree|rev-parse|blame|describe|branch --show-current|check-attr)|gh (pr (view|checks|list|diff)|run (view|list)|api))( |$)/
const SHELL_QUOTED = /'[^']*'|"[^"]*"/g
const SHELL_STREAMS = /( [0-9]?>&[0-9])|( [0-9]?> *[/]dev[/]null)/g
const SHELL_WRITES = /`|[$][(]|[<>][(]|>|(^|[^A-Za-z0-9_])(eval|exec|source)( |$)|--output/
const GH_WRITES = / (-X|--method|-f|-F|--field|--raw-field|--input)( |$)/
const unadmitted = (command: string): string | null => {
  const bare = command.replace(SHELL_QUOTED, 'Q').replace(SHELL_STREAMS, ' ')
  if (SHELL_WRITES.test(bare)) return command
  return bare.split(/[|][|]|&&|[|;&]/).flatMap((s) => s.split(String.fromCharCode(10))).map((s) => s.trim()).filter(Boolean).find((s) => !(SHELL_DOOR.test(s) && !SHELL_HACKS.test(s)) && (!SHELL_READS.test(s) || (/^gh api( |$)/.test(s) && GH_WRITES.test(s)))) ?? null
}
/** The docket's documents folded into facts, naming no provider and no resource: the newest body of each kind (account, observability,
 *  usage) is that fact, every resource body is kept by its binding and every receipt body by its id; the details live in the RAID and arrive through the Payload MCP. */
const listDocketFacts = (docs: readonly { body?: unknown; createdAt?: string }[]) => {
  const rows = docs.filter((d) => isObj(d.body)).map((d) => ({ at: d.createdAt ?? '', body: d.body as Body })).sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0))
  const newest = (kind: string) => { const b = rows.find((r) => r.body.kind === kind)?.body; if (!b) return null; const { kind: _k, _id, by: _by, read: _r, notes: _n, ...rest } = b; return rest }
  const resources = new Map<string, Body>(); for (const r of rows) if (r.body.kind === 'resource' && typeof r.body.binding === 'string' && !resources.has(r.body.binding)) resources.set(r.body.binding, r.body)
  const receipts = new Map<string, Body>(); for (const x of rows) if (x.body.kind === 'receipt' && typeof x.body.id === 'string' && !receipts.has(x.body.id)) receipts.set(x.body.id, x.body)
  return { account: newest('account') as WorkflowFacts['account'], observability: newest('observability') as WorkflowFacts['observability'], usage: newest('usage') as WorkflowFacts['usage'], resources: [...resources.values()], receipts: [...receipts.values()] as unknown as NonNullable<WorkflowFacts['receipts']> }
}
/** The deploy configuration (JSON with line comments) read into the bindings, the flags and the resources it names; a placeholder id is
 *  left only when the docket holds no resource of that binding with an id. */
const getDeployConfig = (text: string, resources: readonly Body[] = []): WorkflowFacts['wrangler'] => {
  let w: any = null; try { w = JSON.parse(text.replace(/^\s*\/\/.*$/gm, '')) } catch { return null }
  const id = (binding: string) => { const r = resources.find((x) => x.binding === binding); return typeof r?.id === 'string' && r.id ? r.id : null }
  const d1 = (w.d1_databases ?? []) as { binding: string; database_name: string; database_id: string }[], r2 = (w.r2_buckets ?? []) as { binding: string; bucket_name: string }[], kv = (w.kv_namespaces ?? []) as { binding: string; id: string }[]
  const left = [...d1.filter((d) => d.database_id === PLACEHOLDER && !id(d.binding)), ...kv.filter((k) => k.id === PLACEHOLDER && !id(k.binding))].length
  return { bindings: [...(w.assets?.binding ? [w.assets.binding] : []), ...d1.map((d) => d.binding), ...r2.map((d) => d.binding), ...kv.map((d) => d.binding), ...((w.services ?? []) as { binding: string }[]).map((d) => d.binding), ...(w.ai?.binding ? [w.ai.binding] : [])], placeholders: left, flags: w.compatibility_flags ?? [], d1: d1.map((d) => d.database_name), r2: r2.map((d) => d.bucket_name), kv: kv.map((k) => (k.id === PLACEHOLDER ? id(k.binding) ?? k.id : k.id)) }
}
/** The facts as the rules read them: raw configuration and docket folded in, a fact handed over directly kept as given. */
/** The staged diff read once: each hand-written file's added text, the code lines added and removed outside the proof table (the rule folded), and
 *  the exports it adds that no line added to the proof table names (the rule proven). The proof table is the example registry, the one record that
 *  traces an export to its test (ISO/IEC/IEEE 29119-3): one line, never a copy in a second file. A generated file is not hand-written; the proof
 *  table never counts as growth, and every other hand-written file does. */
const PROOF_FILES: readonly string[] = ['src/quantum/uuid/programs/9/d/4/f/e/4/4/2/index.ts']
/** The entry points a staged diff adds beside the one runner: a new file under scripts/, or a new file that runs itself from the command line;
 *  a file a merged parent already holds is the merge's, not an addition of this commit. */
const newEntries = (diff: string, parents: readonly string[] = []): string[] => diff.split(/^diff --git /m).slice(1).filter((d) => /^new file mode/m.test(d)).map((d) => ({ path: /^\+\+\+ b\/(.+)$/m.exec(d)?.[1] ?? '', added: d.split('\n').filter((l) => l.startsWith('+') && !l.startsWith('+++')).join('\n') })).filter((e) => e.path !== '' && e.path !== MACHINE_RUNNER && !parents.includes(e.path) && (e.path.startsWith('scripts/') || /process\.argv\[1\]|import\.meta\.main\b/.test(e.added))).map((e) => e.path)
const getStaged = (diff: string, generated: readonly string[] = [], renames: readonly Rename[] = []) => {
  // each side kept by its path in a map: a path is data, so one named __proto__ is a file like any other
  const lines = { '+': new Map<string, string>(), '-': new Map<string, string>() }; let file = ''
  for (const l of diff.split('\n')) { if (l.startsWith('+++ ') || l.startsWith('--- ')) { file = l.startsWith('+++ ') ? l.slice(4).replace(/^b\//, () => '') : file; continue } if ((l[0] === '+' || l[0] === '-') && file && !generated.includes(file)) lines[l[0]].set(file, (lines[l[0]].get(file) ?? '') + l.slice(1) + '\n') }
  const side: Record<'+' | '-', Record<string, string>> = { '+': Object.fromEntries(lines['+']), '-': Object.fromEntries(lines['-']) }
  const code = (t: Record<string, string>) => Object.entries(t).filter(([f]) => !PROOF_FILES.includes(f)), count = (t: Record<string, string>, bytes = true) => code(t).reduce((n, [, x]) => n + (bytes ? new TextEncoder().encode(x.replace(/\n/g, () => '')).length : x.split('\n').length - 1), 0)
  const declarations = (t: Record<string, string>) => code(t).flatMap(([file, x]) => [...x.matchAll(/^(export )?(?:async )?(?:const|function) ([A-Za-z_$][\w$]*)(.*)$/gm)].map((m) => ({ file, exported: !!m[1], name: m[2]!, rest: m[3]! })))
  // a rename is neither a new export nor growth: a removed and an added declaration of one file whose first lines agree once the commit's renames
  // are read back, paired until no pair is left; the added code is then counted with every rename read back
  const gone = declarations(side['-']), came = declarations(side['+']), was = new Set(gone.filter((e) => e.exported).map((e) => e.name)), renamed = new Map<string, Map<string, string>>(), paired = new Set<Rename>()
  // the names read back per file: one new name may come from different old names in different files, so a file's own renames decide it, and
  // another file reads a name back only where every rename to it agrees on the old one
  const shared = () => { const by = new Map<string, Set<string>>(); for (const r of paired) (by.get(r.to) ?? by.set(r.to, new Set()).get(r.to)!).add(r.from); return new Map([...by].filter(([, s]) => s.size === 1).map(([k, s]) => [k, [...s][0]!])) }
  const back = (file: string, s: string, all = shared()) => { const own = renamed.get(file); return s.replace(/[A-Za-z_$][\w$]*/g, (w) => own?.get(w) ?? all.get(w) ?? w) }
  // only the renames Payload holds, each crossed three ways (the rosetta): the address it recorded, the removed line's, the added line's read back
  // each rename pairs at most once, so the passes end
  for (let grew = true; grew;) { grew = false; for (const r of renames) { if (paired.has(r)) continue; const g = gone.find((x) => x.file === r.file && x.name === r.from), a = came.find((x) => x.file === r.file && x.name === r.to); if (g && a && uuid(g.rest) === r.rest && back(r.file, a.rest.split(r.to).join(r.from)) === g.rest) { (renamed.get(r.file) ?? renamed.set(r.file, new Map()).get(r.file)!).set(r.to, r.from); paired.add(r); grew = true } } }
  const all = shared()
  const news = [...new Set(came.filter((e) => e.exported).map((e) => e.name))].filter((n) => !was.has(n) && ![...renamed.values()].some((m) => m.has(n)) && !gone.some((g) => g.name === n)), readBack = Object.fromEntries(Object.entries(side['+']).map(([f, x]) => [f, back(f, x, all)]))
  return { added: side['+'], removed: side['-'], folded: { added: count(readBack), removed: count(side['-']), lines: { added: count(side['+'], false), removed: count(side['-'], false) } }, proven: { news, unproven: news.filter((n) => !PROOF_FILES.every((p) => (side['+'][p] ?? '').includes(n))) }, renames: { recorded: renames.length, paired: paired.size, unpaired: renames.filter((r) => !paired.has(r)).map((r) => `${r.file}:${r.from}→${r.to}`) } }
}
/** A verdict written as a literal: a holds, valid, verified, passed, proved or sealed field set to true or false, or a check recorded as passed or
 *  failed by a literal, where the boolean must be a function of the proof receipt the call returned. */
const VERDICT_LITERAL = /\b(?:holds|valid|verified|passed|proved|sealed)\s*:\s*(?:true|false)\b|\bcheck\([^,\n]+,\s*(?:true|false)\s*,/
/** The added lines of hand-written code (no test, no proof table) that write a verdict as a literal; a line also on the removed side moved, so it is the tree's, not this commit's. */
const listVerdictLiterals = (added: Record<string, string>, removed: Record<string, string>) => Object.entries(added).filter(([f]) => !f.endsWith('.test.ts') && !PROOF_FILES.includes(f))
  .flatMap(([file, text]) => text.split('\n').map((l) => l.trim()).filter((l) => VERDICT_LITERAL.test(l) && !Object.values(removed).some((r) => r.includes(l))).map((l) => `${file}: ${l}`))
/** The new program files a staged diff adds whose path is not their Lean address: the hex of a path enters only through the algebra the
 *  witnesses meet in (programReceipt's address), each named with the address it derives or undecided. */
const listUnaddressed = (diff: string) => diff.split(/^diff --git /m).slice(1).filter((d) => /^new file mode/m.test(d))
  .map((d) => ({ path: /^\+\+\+ b\/(.+)$/m.exec(d)?.[1] ?? '', text: d.split('\n').filter((l) => l.startsWith('+') && !l.startsWith('+++')).map((l) => l.slice(1)).join('\n') }))
  .filter((f) => /^src\/quantum\/uuid\/programs\/(?:[0-9a-f]\/){8}index\.ts$/.test(f.path))
  .flatMap((f) => { const r = programReceipt(f.path, f.text); return r.gaps.some((g) => g.element === 'address') ? [`${f.path} → ${r.address.derived ?? '—'}`] : [] })
const gatherFacts = (given: WorkflowFacts): WorkflowFacts => {
  const s = given.staged ? getStaged(given.staged.diff, given.staged.generated, given.staged.renames) : null
  // a literal that appears anywhere on the removed side is not added — it moved (a file move puts its removal at the old path, not this file), so it is the tree's, not the committer's
  const f = s ? { ...given, literals: given.literals ?? { added: listLiterals(s.added).dirty.filter((x) => !Object.values(s.removed).some((r) => (r as string).includes(x.literal))).map((x) => ({ file: x.file, literal: x.literal, kind: x.kind })) }, folded: given.folded ?? s.folded, proven: given.proven ?? s.proven, receiptedBooleans: given.receiptedBooleans ?? listVerdictLiterals(s.added, s.removed), addressed: given.addressed ?? (given.staged ? listUnaddressed(given.staged.diff) : null) } : given
  if (f.config == null && f.docket == null) return f
  const d = f.docket ? listDocketFacts(f.docket) : null
  return { ...f, wrangler: f.wrangler ?? (typeof f.config === 'string' ? getDeployConfig(f.config, d?.resources ?? []) : null), account: f.account ?? d?.account ?? null, observability: f.observability ?? d?.observability ?? null, usage: f.usage ?? d?.usage ?? null, receipts: f.receipts ?? d?.receipts ?? null }
}
/** The generated files whose content is a function of the tree alone (dated records such as configs.json and the entropy stream are not among them). */
/** The inputs of every cacheable step of next, by root: a deterministic step whose inputs have the same content address as when it last ran
 *  green is reused, never rerun (textbook_step_cache_sound); a generator is reused only when the generated files are still exactly what it wrote,
 *  so a hand edit of its output always reruns it and the rule automated is always decided. A step that reads the network, the clock or the
 *  repository's own state (compete, repository, trunk, publish, every online step) and purify and metrics, which read the run's own artefacts,
 *  are never cached, and say so; metrics runs in the full flow, never in the fast pre-commit form. A table of paths, in the path registry. */
export const STEP_CACHE = TABLES.STEP_CACHE as Readonly<Record<string, { roots: readonly string[]; generator?: true; /** the docs pages a generator writes are outputs of the run, never inputs */ generatedDocsExcluded?: true }>>
/** Which steps a hook runs and which it reuses: a step runs when it is not cacheable, has no sealed green record, its input address changed, or
 *  (a generator) its outputs changed since; every other step reuses its sealed record. The steps run are never more than those whose inputs
 *  changed or that cannot be cached (textbook_hook_steps_monotone). Pure. */
const planSteps = (steps: readonly { name: string; key: string | null; outputs?: string | null }[], sealed: readonly { name: string; key: string; status: string; outputs?: string | null }[]) => {
  const plan = steps.map((s) => { const r = sealed.find((x) => x.name === s.name); const reuse = s.key !== null && !!r && r.status === 'green' && r.key === s.key && (s.outputs === undefined || s.outputs === r.outputs); return { name: s.name, cacheable: s.key !== null, reuse, why: s.key === null ? PROSE.quantumProcessingToolboxesRepository_s12 : !r ? 'no sealed record' : r.status !== 'green' ? PROSE.quantumProcessingToolboxesRepository_s13 : r.key !== s.key ? 'its inputs changed' : s.outputs !== undefined && s.outputs !== r.outputs ? PROSE.quantumProcessingToolboxesRepository_s14 : PROSE.quantumProcessingToolboxesRepository_s15 } })
  const run = plan.filter((p) => !p.reuse).map((p) => p.name), reuse = plan.filter((p) => p.reuse).map((p) => p.name)
  return { plan, run, reuse, steps: steps.length, says: proseFill(PROSE.quantumProcessingToolboxesRepository_says16, run.length, steps.length, reuse.length), theorem: 'textbook_hook_steps_monotone' }
}
/** The author's conditions on a release (2026-11-30, widened 2026-12-01): the 1000-bit RSA-class test integer factored through the
 *  QPU, as algorithm { factor } answers it, complete, and every one of the seven Clay problems both proved and verified. Proved: a
 *  theorem the kernel accepts whose statement is the problem as Mathlib states it, resting on no axiom beyond Lean's three; a problem
 *  Mathlib does not state has no statement to prove yet. Verified: every one of Clay's rules met as the compete door judges them
 *  against the tree's evidence. A release waits while any of them is open. */
const CLAY_PROBLEMS = TABLES.CLAY_PROBLEMS as readonly { id: string; statement: string | null; module: string | null; either?: boolean; lead?: string; content?: string; interface?: boolean; witness?: string }[]
/** A formalisation as a quantum program: addressed by its algebraic content (the statement with every name the tree chose replaced by the
 *  address of its body), witnessed by that address's fourteen witnesses, each mapped back exactly; never by its name. */
const formalisation = (content: string) => { const address = uuid(content), w = checkWitnesses(address); return { uuid: address, sha256: hex(sha256(utf8(content))), bytes: utf8(content).length, faces: w.faces, witnesses: w.witnesses.map((x) => x.uuid), exact: w.exact } }
type QuantumlibExample = { id: string; url: string; published: string; circuit: Record<string, unknown>; algorithm?: Record<string, unknown> }
type PublishedOutput = { kind: 'state'; amplitudes: { re: number; im: number }[] } | { kind: 'bits'; bits: string; repetitions: number }
/** What a quantumlib example prints, read from the output it publishes: the final state vector numpy prints rounded to three places, or the one
 *  bitstring every sample gave (a Counter with a single key, or key=bits for one run). An output read no way is no agreement. */
const readPublished = (text: string): PublishedOutput | null => {
  const state = /^FinalState\s*\[([^\]]+)\]/.exec(text)
  if (state) return { kind: 'state', amplitudes: state[1]!.trim().split(/\s+/).map((z) => { const m = /^([-+]?[\d.]+)([-+][\d.]+)j$/.exec(z); return { re: Number(m?.[1]), im: Number(m?.[2]) } }) }
  const counter = /Counter\(\{'([01]+)': (\d+)\}\)/.exec(text)
  if (counter) return { kind: 'bits', bits: counter[1]!, repetitions: Number(counter[2]) }
  const keyed = /^\w+=([01]+)$/m.exec(text)
  return keyed ? { kind: 'bits', bits: keyed[1]!, repetitions: 1 } : null
}
/** A door's amplitudes: the circuit door's state vector, or the algorithm door's table of states (re ± im i). */
const amplitudesOf = (answer: { amplitudes?: { re: number; im: number }[]; rows?: unknown[][] } | undefined) => answer?.amplitudes
  ?? answer?.rows?.map((r) => { const m = /^([-+]?[\d.]+) ([-+]) ([\d.]+)i$/.exec(String(r[1])); return m ? { re: Number(m[1]), im: Number(`${m[2]}${m[3]}`) } : { re: NaN, im: NaN } })
/** Does a door's answer say what the example prints: every amplitude equal at the three places numpy prints, or every sample the one bitstring. */
const agreesWith = (out: PublishedOutput | null, answer: any): boolean => {
  if (out?.kind === 'state') { const a = amplitudesOf(answer), at3 = (x: number) => Math.round(x * 1000) / 1000 || 0; return !!a && a.length === out.amplitudes.length && a.every((z, i) => at3(z.re) === at3(out.amplitudes[i]!.re) && at3(z.im) === at3(out.amplitudes[i]!.im)) }
  return out?.kind === 'bits' && Array.isArray(answer?.bitstrings) && answer.bitstrings.length === out.repetitions && (answer.bitstrings as unknown[]).every((b) => b === out.bits)
}
/** The examples quantumlib publishes with their outputs (vectors/quantumlib, each pinned by commit and git blob), run through the circuit door and
 *  the algorithm door where one names the algorithm, each compared with the output the example prints and, when every door agrees, sealed by
 *  the address of the example and its answer (ISO/IEC/IEEE 29119-3: an expected result is the vendor's, the actual one the tree's). */
const quantumlibExamples = (call: (name: string, args: Record<string, unknown>) => any) => {
  const rows = (TABLES.QUANTUMLIB_EXAMPLES as readonly QuantumlibExample[]).map((e) => {
    const out = readPublished(e.published), doors = [['circuit', e.circuit] as const, ...(e.algorithm ? [['algorithm', e.algorithm] as const] : [])]
    const agrees = out !== null && doors.every(([door, args]) => agreesWith(out, call(door, args)))
    return { id: e.id, url: e.url, published: e.published, doors: doors.map(([door]) => door), agrees, address: agrees ? uuid(JSON.stringify({ id: e.id, url: e.url, published: e.published, doors: doors.map(([door]) => door) })) : null }
  })
  const disagreed = rows.filter((r) => !r.agrees).map((r) => r.id)
  return { source: 'quantumlib' as const, total: rows.length, agreed: rows.length - disagreed.length, disagreed, rows, holds: rows.length > 0 && disagreed.length === 0 }
}
export const clayProblemsStatus = (
  theorems: typeof THEOREMS = THEOREMS,
  competeData?: { competitions?: { id: string; rules?: { rule: string; status?: string }[] }[] },
) => {
  const clay = competeData?.competitions?.find((c) => c.id === 'clay-millennium')
  // the compete door judges a rule satisfied, pending, closed or open (judgeCompetitions): satisfied is met
  const rules = (clay?.rules ?? []).map((r) => ({ rule: r.rule, status: r.status ?? null, met: r.status === 'satisfied' }))
  const verified = rules.length > 0 && rules.every((r) => r.met)
  const proofs = clayProofs(theorems)
  const problems = CLAY_PROBLEMS.map((p) => {
    // a problem Clay answers either way (P versus NP, Navier-Stokes) is solved by a proof of its statement or of its negation
    // the proof as the one shared reading finds it (clayProofs): a notation matched as its witness states it, Lean's three axioms alone
    const proof = proofs.find((x) => x.id === p.id)?.proof ?? null
    return { id: p.id, statement: p.statement, module: p.module, lead: p.lead ?? null, interface: p.interface === true, program: p.content ? formalisation(p.content) : null, stated: p.statement !== null, proof, proved: proof !== null, verified, holds: proof !== null && verified }
  })
  return { rules, verified, problems }
}
export const releaseConditions = (ctx: { examples: readonly { id: string; arguments: unknown }[]; call: (name: string, args?: Record<string, unknown>, auth?: TeamFactorAuthInput) => any; theorems?: typeof THEOREMS; auth?: TeamFactorAuthInput; trustedAuth?: TeamFactorAuthInput }) => {
  const theorems = ctx.theorems ?? THEOREMS
  const hasExplicitAuth = 'auth' in ctx || 'trustedAuth' in ctx
  const releaseAuth = hasExplicitAuth ? (ctx.auth ?? ctx.trustedAuth) : createAuthorizedReleaseTeamContext()
  if (hasExplicitAuth && !authorizeTeamTestIntegerFactoring({ ...(releaseAuth ?? {}), tool: 'repository', args: { releasable: true } }).allowed) {
    throw new Error('team-required-for-test-integer')
  }
  const integer = String((ctx.examples.find((e) => e.id === 'algorithm-factor-test-integer')?.arguments as { integer?: unknown } | undefined)?.integer ?? '')
  const rawFactor = ctx.call('algorithm', { name: 'factor', integer }, releaseAuth) as { complete?: boolean; bits?: number; factors?: unknown[]; left?: unknown[] } | undefined
  const f = rawFactor && typeof rawFactor.complete === 'boolean'
    ? rawFactor
    : integer
      ? (() => {
          const guarded = factorTestIntegerForTeam({ integer, auth: releaseAuth })
          return {
            complete: guarded.allowed && guarded.verified && guarded.left.length === 0,
            bits: BigInt(integer).toString(2).length,
            factors: guarded.factors,
            left: guarded.left,
          }
        })()
      : rawFactor
  const competeData = ctx.call('compete', {}) as { competitions?: { id: string; rules?: { rule: string; status?: string }[] }[] } | undefined
  const { rules, problems } = clayProblemsStatus(theorems, competeData)
  const count = (k: 'stated' | 'proved' | 'verified') => problems.filter((p) => p[k]).length
  // the release also waits for a theorem verified by both NIST and CERN in the fetched verdicts: a commit needs each theorem verified by its
  // own source, a release needs the two sources to meet on one
  const factored = f?.complete === true, solved = problems.length > 0 && problems.every((p) => p.holds), doors = verifyingDoors(), both = verifiedByBoth(doors.nist, doors.cern)
  // and every theorem the kernel's index holds verified by both NIST and CERN
  const byBoth = new Set(both), unverified = theorems.filter((t) => !byBoth.has(t.key)).map((t) => t.key)
  // and every example quantumlib publishes with its output agrees with the answer the doors give
  const examples = quantumlibExamples(ctx.call)
  // and no theorem left unverifiable: every call made and no witness, NIST, CERN, OpenAlex, a worked example or Mathlib, confirms it
  const unverifiable = theoremEvidence([...ctx.examples.map((e) => (e as { theorem?: string }).theorem), ...WORKFLOW_RULES.map((r) => r.theorem)]).unverifiable
  const releasable = factored && solved && theorems.length > 0 && unverified.length === 0 && examples.holds && unverifiable.length === 0
  return {
    phase: 'releasable' as const, factored, bits: f?.bits ?? null, factors: f?.factors?.length ?? 0, left: f?.left?.length ?? 0,
    problems, rules, solved, verifiedByBoth: both, unverified, examples, unverifiable, holds: releasable,
    says: releasable ? PROSE.quantumProcessingToolboxesRepository_releasable : proseFill(PROSE.quantumProcessingToolboxesRepository_releaseWaits, f?.factors?.length ?? 0, f?.left?.length ?? 0, count('stated'), count('proved'), count('verified')),
  }
}
/** The key every receipt is signed with: ML-DSA (FIPS 204, ML-DSA-44 until its holder rotates it to CNSA 2.0's ML-DSA-87), its public half
 *  pinned in the registry, the seed of its secret half kept by the author outside the tree, so a signature that verifies under it was made by
 *  whoever holds that seed. Every set is computed by qpu's own ML-DSA. */
export const RECEIPT_SIGNER = TABLES.RECEIPT_SIGNER as { algorithm: keyof typeof ML_DSA; fips: 204; key: string }
/** The device readings a receipt records as its measurements, each with the resolution it is shown to. */
const RECEIPT_READINGS = TABLES.RECEIPT_READINGS as readonly { fact: string; quantity: string; unit: string; resolution: number; method: string }[]
/** The elements a third party answers for, each owed by the lead the docket holds for it while no receipt can carry it. */
const RECEIPT_OWED = TABLES.RECEIPT_OWED as Readonly<Record<string, string>>
type Receipt = Record<string, unknown>
const field = (r: Receipt, name: string): unknown => r[name] ?? (Array.isArray(r.identifier) ? (r.identifier as { name?: string; value?: unknown }[]).find((p) => p?.name === name)?.value : undefined)
const named = (x: unknown, keys: readonly string[]) => isObj(x) && keys.every((k) => typeof (x as Receipt)[k] === 'string' && ((x as Receipt)[k] as string).length > 0)
const measured = (r: Receipt) => Array.isArray(r.measurement) && r.measurement.length > 0 ? (r.measurement as Receipt[]) : null
const fromHex = (h: string) => Uint8Array.from(h.match(/../g) ?? [], (b) => parseInt(b, 16))
const toHex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('')
/** What a receipt's signature signs: its identifier and its digest, on one line. */
export const receiptMessage = (r: Receipt): string => `${String(field(r, 'uuid'))} ${String(field(r, 'sha256'))}`
/** A receipt signed with the seed, deterministically (no extra entropy), so the same seed signs the same receipt alike on every machine;
 *  a seed whose public key is not the signer's is refused, never used. */
export const signReceipt = (r: Receipt, seed: string, signer = RECEIPT_SIGNER.key) => {
  const scheme = ML_DSA[RECEIPT_SIGNER.algorithm], k = scheme.keygen(fromHex(seed))
  if (toHex(k.publicKey) !== signer) throw new Error(PROSE.quantumProcessingToolboxesRepository_signerOther)
  const message = receiptMessage(r)
  return { algorithm: RECEIPT_SIGNER.algorithm, fips: RECEIPT_SIGNER.fips, key: signer, message, value: toHex(scheme.sign(utf8(message), k.secretKey, { deterministic: true })) }
}
/** Whether a receipt's signature is the signer's over this receipt's identifier and digest, verified by the ML-DSA set the receipt names, so
 *  receipts signed before and after a rotation of the signer each verify under their own key. */
export const receiptSigned = (r: Receipt, signer = RECEIPT_SIGNER.key): boolean => {
  const s = r.signature as { algorithm?: unknown; key?: unknown; message?: unknown; value?: unknown } | undefined
  if (!isObj(s) || typeof s.algorithm !== 'string' || !Object.hasOwn(ML_DSA, s.algorithm) || s.key !== signer || s.message !== receiptMessage(r) || typeof s.value !== 'string') return false
  return ML_DSA[s.algorithm as keyof typeof ML_DSA].verify(fromHex(s.value), utf8(s.message), fromHex(signer))
}
/** What a receipt's attestation signs: the SHA-256 of its canonical text, everything it carries but the attestation itself. */
export const attestationDigest = (r: Receipt): string => { const { attestation: _attestation, ...rest } = r; return hex(sha256(utf8(canonicalText(rest)))) }
/** The first-party attestation of a receipt (ISO/IEC 17050-1): the signer's signature over the digest of the whole receipt, made with the
 *  seed deterministically; a seed whose public key is not the signer's is refused, never used. */
export const attestReceipt = (r: Receipt, seed: string, signer = RECEIPT_SIGNER.key) => {
  const scheme = ML_DSA[RECEIPT_SIGNER.algorithm], k = scheme.keygen(fromHex(seed))
  if (toHex(k.publicKey) !== signer) throw new Error(PROSE.quantumProcessingToolboxesRepository_signerOther)
  const digest = attestationDigest(r)
  return { algorithm: RECEIPT_SIGNER.algorithm, fips: RECEIPT_SIGNER.fips, key: signer, digest, value: toHex(scheme.sign(utf8(digest), k.secretKey, { deterministic: true })) }
}
/** Whether a receipt's attestation is the signer's over the digest of this receipt as it stands. */
export const receiptAttested = (r: Receipt, signer = RECEIPT_SIGNER.key): boolean => {
  const a = r.attestation as { algorithm?: unknown; key?: unknown; digest?: unknown; value?: unknown } | undefined
  if (!isObj(a) || a.algorithm !== RECEIPT_SIGNER.algorithm || a.key !== signer || a.digest !== attestationDigest(r) || typeof a.value !== 'string') return false
  try { return ML_DSA[RECEIPT_SIGNER.algorithm].verify(fromHex(a.value), utf8(a.digest), fromHex(signer)) } catch { return false }
}
/** ISO/IEC Guide 98-3, 4.3.7: a reading shown to a resolution δ lies anywhere in ±δ/2 alike, so its standard uncertainty is δ/(2√3)
 *  (Iso.gum_rectangular), to four significant digits. */
export const resolutionUncertainty = (delta: number): number => Number((delta / (2 * Math.sqrt(3))).toPrecision(4))
/** A device's readings as the measurements of a receipt it issued: each quantity, value and unit, the instrument and method that read it,
 *  and its standard uncertainty from its resolution; a reading the device did not record is left out. */
export const measureDevice = (device: { uuid: string; facts: Readonly<Record<string, unknown>> }) => {
  const named = new Set(RECEIPT_READINGS.map((r) => r.fact)), one = (fact: string, value: number, of = fact) => { const [, unit, resolution] = DEVICE_UNITS.find(([re]) => re.test(of)) ?? [null, '1', 1]; return { quantity: fact, value, unit, uncertainty: resolutionUncertainty(resolution), method: DEVICE_METHODS.find(([re]) => re.test(of))?.[1] ?? 'node:os', instrument: device.uuid } }
  return [
    ...RECEIPT_READINGS.filter((r) => typeof device.facts[r.fact] === 'number').map((r) => ({ quantity: r.quantity, value: device.facts[r.fact] as number, unit: r.unit, uncertainty: resolutionUncertainty(r.resolution), method: r.method, instrument: device.uuid })),
    // every other reading the device recorded, each element of a list of readings its own measurement
    ...Object.entries(device.facts).filter(([k]) => !named.has(k)).flatMap(([k, v]) => (typeof v === 'number' && Number.isFinite(v) ? [one(k, v)] : Array.isArray(v) && v.length && v.every((x) => typeof x === 'number') ? v.map((x, i) => one(`${k}[${i}]`, x as number, k)) : [])),
  ]
}
/** The unit and resolution of a device reading, by the name it is recorded under. */
const DEVICE_UNITS: readonly [RegExp, string, number][] = [[/Bytes$/, 'B', 1], [/Ms$/, 'ms', 1], [/Micros$/, 'µs', 1], [/Kb$/, 'kB', 1], [/MHz$/, 'MHz', 1], [/Pct$/, '%', 0.01], [/^load\d+$/, '1', 0.01], [/S$/, 's', 1]]
/** The interface each device reading is read through, by the name it is recorded under. */
const DEVICE_METHODS: readonly [RegExp, string][] = [[/^(rss|heap|external|arrayBuffers)/, 'process.memoryUsage'], [/^(process|maxRss|pageFaults|fs[RW]|contextSwitches)/, 'process.resourceUsage'], [/^(disk|inodes)/, 'fs.statfs'], [/(Registers|Qubits)$|^register/, 'register'], [/^buildMs$/, 'performance.now']]
/** Every reading a device recorded that is not a number, as a qualitative observation (ISO/IEC 17025 §7.8): its identity, its platform and its
 *  identifiers, each identifier pseudonymised by the device before it is recorded. */
export const observeDevice = (device: { uuid: string; facts: Readonly<Record<string, unknown>> }) =>
  Object.entries(device.facts).filter(([, v]) => v !== null && v !== undefined && typeof v !== 'number' && !(Array.isArray(v) && v.length && v.every((x) => typeof x === 'number'))).map(([k, v]) => ({ quality: k, observed: typeof v === 'string' ? v : JSON.stringify(v), instrument: device.uuid }))
/** The lead owed for an element no receipt carries, while the docket holds it unserved; null when the element is not owed. */
export const owedLead = (element: string): string | null => { const id = RECEIPT_OWED[element]; return id && LEAD_ROWS.some((l) => l.id === id && l.status !== 'served') ? id : null }
/** What ISO asks of a receipt that is physical evidence, each element by the standard that asks it: the identifier and the digest that name it,
 *  the signature and the time-stamp token that make it attributable and fixed in time, the measurement of the device with the uncertainty it
 *  carries and the accredited calibration it is traceable to, the accredited body that attests it, and the controlled process that recorded it. */
type ReceiptVerification = ReturnType<typeof receiptVerification>
const verifiedBy = (r: Receipt) => (r as { verification?: ReceiptVerification }).verification
/** The evidence NIST and CERN publish, fetched by the client and held in the registry, verified by the attest door: the NIST Randomness
 *  Beacon's last pulse chained to the one before it (its output, period, index and SHA-512 precommitment), and every CERN Open Data record
 *  the archive cites read by its own DOI, sealed, with the file and event counts the kernel's theorem cern states. */
export const receiptVerification = (call: (name: string, args: Record<string, unknown>) => any) => {
  const v = TABLES.RECEIPT_VERIFICATION as { read: string; nist: readonly { id: string; url: string; text: string }[]; cern: readonly { doi: string; url: string; text: string }[] }
  const last = (JSON.parse(v.nist[0]?.text ?? '{}') as { pulse?: { chainIndex?: number; pulseIndex?: number; timeStamp?: string; outputValue?: string } }).pulse ?? {}
  const read = call('attest', { op: 'read', now: Date.parse(last.timeStamp ?? ''), answers: v.nist.map((n) => ({ id: n.id, text: n.text })) }) as { sources?: Record<string, { verdicts?: { theorem: string; passed: boolean }[] }> } | undefined
  const verdicts = (read?.sources?.['nist-beacon']?.verdicts ?? []).map((x) => ({ theorem: x.theorem, passed: x.passed === true }))
  const stated = [...(THEOREMS.find((t) => t.key === 'cern')?.statement ?? '').matchAll(/(\d+) \* (\d+) \+ (\d+) = (\d+)/g)].map((m) => ({ files: Number(m[1]), events: Number(m[4]) }))
  const records = v.cern.map((c) => {
    const row = (call('attest', { op: 'experience', cern: c.text }) as { rows?: { id: string; title: string; doi: string; address: string; sealed: boolean; doiHolds: boolean | null; files: number | null; events: number | null }[] } | undefined)?.rows?.[0]
    return { doi: c.doi, url: c.url, record: row?.id ?? null, title: row?.title ?? null, files: row?.files ?? null, events: row?.events ?? null, address: row?.address ?? null, sealed: row?.sealed === true, doiHolds: row?.doiHolds === true && row.doi === c.doi, kernel: stated.some((s) => s.files === row?.files && s.events === row?.events) }
  })
  return {
    read: v.read,
    nist: { source: 'nist-beacon', urls: v.nist.map((n) => n.url), chainIndex: last.chainIndex ?? null, pulseIndex: last.pulseIndex ?? null, timeStamp: last.timeStamp ?? null, outputValue: last.outputValue ?? null, checked: verdicts.length, passed: verdicts.filter((x) => x.passed).length, verdicts, clock: VERIFIED_CLOCK },
    cern: { source: 'cern-opendata', theorem: 'cern', records },
    quantumlib: quantumlibExamples(call),
  }
}
/** The units a device reads by counting, exact in the unit one with the reading's resolution as its uncertainty, and the units of time and
 *  frequency it reads by its clock, which the verified pulses of NIST's beacon calibrate (Iso.traceable_chain). */
const COUNTED: ReadonlySet<string> = new Set(['B', 'kB', '1', '%']), CLOCKED: ReadonlySet<string> = new Set(['ms', 'µs', 's', 'MHz'])
/** Calibrated: the clock's pulses chained, each verified through the pinned certificate chain, and every measurement in a unit counted or clocked. */
const calibrated = (r: Receipt): boolean => {
  const c = verifiedBy(r)?.nist?.clock as unknown as { holds?: boolean; linked?: boolean; pulses?: { holds?: boolean; checks?: Record<string, boolean> }[] } | undefined, m = measured(r)
  return !!c && c.holds === true && c.linked === true && (c.pulses?.length ?? 0) > 1 && c.pulses!.every((p) => p.holds === true && Object.values(p.checks ?? {}).every((x) => x === true)) && !!m && m.every((x) => COUNTED.has(String(x.unit)) || CLOCKED.has(String(x.unit)))
}
/** A formal-proof receipt (a theorem of the kernel) answers its determination under the ISO terms that admit proof; a physical-evidence
 *  (device) receipt answers the metrology elements. An element not of the receipt's kind is not applicable, reported with a code. */
const isProof = (r: Receipt) => r.kind === 'proof'
export const RECEIPT_ELEMENTS: readonly {
  element: string
  standard: string | ((r: Receipt) => string)
  holds: (r: Receipt, signer: string) => boolean
  applies?: (r: Receipt) => boolean
  reason?: (r: Receipt) => string
  owedReason?: (r: Receipt) => string
}[] = [
  { element: 'identifier', standard: ISO.iso9834_8, holds: (r) => typeof field(r, 'uuid') === 'string' },
  { element: 'digest', standard: ISO.iso10118_3, holds: (r) => /^[0-9a-f]{64}$/.test(String(field(r, 'sha256') ?? '')) },
  { element: 'signature', standard: ISO.iso14888_1, holds: (r, signer) => receiptSigned(r, signer) },
  { element: 'time-stamp token', standard: ISO.iso18014_1, holds: (r) => { const c = verifiedBy(r)?.nist?.clock; return named(r.timestamp, ['authority', 'token']) && !!c?.holds && (r.timestamp as { token?: unknown }).token === c.outputValue } },
  { element: 'measurement', standard: ISO.iso17025, holds: (r) => measured(r)?.every((m) => typeof m.quantity === 'string' && typeof m.value === 'number' && typeof m.unit === 'string') ?? false },
  { element: 'uncertainty', standard: ISO.iso98_3, holds: (r) => measured(r)?.every((m) => typeof m.uncertainty === 'number' && m.uncertainty > 0) ?? false },
  { element: 'calibration', standard: ISO.iso17025, holds: (r) => named(r.calibration, ['laboratory', 'accreditation', 'certificate']) || calibrated(r) },
  { element: 'attestation', standard: ISO.iso17065, holds: (r, signer) => receiptAttested(r, signer) || named(r.attestation, ['body', 'accreditation', 'certificate']) },
  { element: 'process record', standard: ISO.iso9001, holds: (r) => named(r.process, ['record']) },
  { element: 'nist verification', standard: ISO.iso10118_3, holds: (r) => { const n = verifiedBy(r)?.nist; return !!n && n.checked > 0 && n.passed === n.checked && n.clock?.holds === true } },
  { element: 'cern verification', standard: ISO.iso26324, holds: (r) => { const c = verifiedBy(r)?.cern; return !!c && c.records.length > 0 && c.records.every((x) => x.sealed && x.doiHolds && x.kernel) } },
  { element: 'quantumlib verification', standard: ISO.iso4879, holds: (r) => { const q = verifiedBy(r)?.quantumlib; return !!q && q.total > 0 && q.agreed === q.total && q.disagreed.length === 0 } },
]
/** Every receipt the tree holds, by the name a violation reports it under. */
export const heldReceipts = (): { name: string; receipt: Receipt }[] => [{ name: 'RECEIPT', receipt: RECEIPT as Receipt }, { name: 'RECEIPT_DEVICE', receipt: RECEIPT_DEVICE as Receipt }, { name: 'RECEIPT_KERNEL', receipt: RECEIPT_KERNEL as Receipt }, ...(RECEIPTS as readonly Receipt[]).map((r, i) => ({ name: typeof r['@id'] === 'string' ? r['@id'] : `RECEIPTS[${i}]`, receipt: r }))]
/** Each receipt held against every element ISO asks of physical evidence: an element holds when the receipt carries it, or, for one a third
 *  party answers for, while its lead is owed; the gate holds only when no receipt lacks one, and names each that is lacking. */
/** One receipt as evidence: its identifier and digest, and each element ISO asks of physical evidence decided, carried or owed by its lead,
 *  with the measurements and the process record it carries; what the gate decides and what the receipt stream shows, held once. */
export const receiptEvidence = (name: string, receipt: Receipt, signer = RECEIPT_SIGNER.key) => {
  const applicable = RECEIPT_ELEMENTS.map((e) => (e.applies ? e.applies(receipt) : true))
  const raw = RECEIPT_ELEMENTS.map((e, i) => applicable[i]! && e.holds(receipt, signer))
  const rest = (i: number) => raw.every((h, j) => j === i || h || !applicable[j]!)
  return {
    name, uuid: String(field(receipt, 'uuid') ?? ''), sha256: String(field(receipt, 'sha256') ?? ''),
    elements: RECEIPT_ELEMENTS.map((e, i) => {
      const standard = typeof e.standard === 'function' ? e.standard(receipt) : e.standard
      const app = applicable[i]!
      const holds = app && raw[i]! && (e.element !== 'attestation' || rest(i))
      const owed = app && !holds ? (owedLead(e.element) ?? (e.owedReason?.(receipt) || null)) : null
      return { element: e.element, standard, applicable: app, holds, owed, reason: app ? null : (e.reason?.(receipt) ?? null) }
    }),
    ready: RECEIPT_ELEMENTS.every((_, i) => !applicable[i]! || (raw[i]! && (RECEIPT_ELEMENTS[i]!.element !== 'attestation' || rest(i)))),
    measurement: measured(receipt) ?? [], process: named(receipt.process, ['record']) ? (receipt.process as { record: string }).record : null,
  }
}
export const gateReceipts = (receipts = heldReceipts(), signer = RECEIPT_SIGNER.key) => {
  const judged = receipts.map(({ name, receipt }) => receiptEvidence(name, receipt, signer))
  const owed = [...new Set(judged.flatMap((j) => j.elements.flatMap((e) => (e.owed ? [e.owed] : []))))]
  const violations = judged.flatMap((j) => j.elements.filter((e) => e.applicable && !e.holds && e.owed === null).map((e) => proseFill(PROSE.quantumProcessingToolboxesRepository_receiptLacks, j.name, e.element, e.standard)))
  return { holds: violations.length === 0, receipts: receipts.length, elements: RECEIPT_ELEMENTS.length, owed, violations, evidence: violations.length ? violations.join('; ') : proseFill(PROSE.quantumProcessingToolboxesRepository_receiptsWhole, receipts.length, RECEIPT_ELEMENTS.length, owed.join(', ') || '—') }
}
/** Every theorem the kernel's index holds as a leaf of the kernel receipt's tree, in the index's order: its address is Lean's own 128 bits
 *  (four term hashes) with the variant fixed and the version stamped, its digest the SHA-256 of what the index states of it. */
export const theoremLeaves = (): readonly { key: string; address: string; sha256: string }[] => (leavesHeld ??= THEOREMS.flatMap((t) => {
  const h = (t as { hex?: string }).hex ?? ''
  return /^[0-9a-f]{32}$/.test(h) ? [{ key: t.key, address: stampVersion(`${h.slice(0, 16)}${(8 | (parseInt(h[16] ?? '0', 16) & 3)).toString(16)}${h.slice(17)}`), sha256: hex(sha256(utf8(canonicalText({ key: t.key, module: t.module, statement: t.statement, axioms: t.axioms, deps: t.deps })))) }] : []
}))
let leavesHeld: readonly { key: string; address: string; sha256: string }[] | null = null, rootHeld: string | null = null
registerWorkerCacheReleaser(() => { leavesHeld = null; rootHeld = null })
const leafBytes = () => theoremLeaves().map((l) => utf8(l.address))
/** The text a kernel receipt seals: its kind and the tree it states, so its identifier and digest are recomputed from the tree alone. */
const kernelText = (tree: unknown) => `kernel;${canonicalText(tree)}`
/** The kernel receipt read against the kernel: sealed when its identifier and digest are those of the tree it states, rooted when that tree
 *  is RFC 6962 over as many leaves as the index holds and its root is the one recomputed here over every theorem's address. Every theorem
 *  is included only when both hold; a receipt of another tree includes none (ISO/IEC 18014-3, textbook_chain_links_by_output). */
export const kernelInclusion = (receipt: Receipt = RECEIPT_KERNEL as Receipt) => {
  const tree = (isObj(receipt.tree) ? receipt.tree : {}) as { rfc?: unknown; root?: unknown; leaves?: unknown }, text = kernelText(tree), leaves = theoremLeaves()
  const sealed = receipt.uuid === uuid(text) && receipt.sha256 === hex(sha256(utf8(text)))
  const rooted = tree.rfc === 6962 && tree.leaves === leaves.length && tree.root === (rootHeld ??= hex(merkleRoot(leafBytes())))
  return { receipt: String(receipt.uuid ?? ''), root: String(tree.root ?? ''), leaves: leaves.length, sealed, rooted, holds: sealed && rooted }
}
/** One theorem's audit path to the kernel receipt's root: each sibling hash bottom-up with its side, verified by folding the theorem's
 *  address up it, so anyone checks the inclusion from the address, the path and the root without reading the tree; null for a name the
 *  index does not hold. */
export const theoremInclusion = (key: string, receipt: Receipt = RECEIPT_KERNEL as Receipt) => {
  const leaves = theoremLeaves(), index = leaves.findIndex((l) => l.key === key)
  if (index < 0) return null
  const k = kernelInclusion(receipt), bytes = leafBytes(), path = merkleProof(bytes, index)
  return { receipt: k.receipt, rfc: 6962 as const, index, leaves: leaves.length, leaf: leaves[index]!.address, root: k.root, path: path.map((s) => ({ hash: hex(s.hash), right: s.right })), verified: k.holds && merkleVerify(bytes[index]!, path, fromHex(k.root)) }
}
/** The sources that confirm one theorem, each with the element it is stated as and the standard of what it checks: NIST's verdicts by the
 *  hash they chain, CERN's records by their DOI, a worked example as the test case it is. Only what NIST and CERN publish is public data:
 *  a worked example is the processor's own replay, and the claims search (a theorem's own dated record, or a candidate work nobody has
 *  read against it) is stated as no verification at all. */
const THEOREM_SOURCES: readonly { source: string; element: string; standard: string; public: boolean }[] = [
  { source: 'nist', element: 'nist verification', standard: ISO.iso10118_3, public: true },
  { source: 'cern', element: 'cern verification', standard: ISO.iso26324, public: true },
  { source: 'example', element: 'worked example', standard: ISO.iso29119_3, public: false },
]
const THEOREM_OWN = new Set(['identifier', 'digest']), RECEIPT_VERIFICATIONS = new Set(['nist verification', 'cern verification', 'quantumlib verification'])
/** Every theorem as evidence, each element decided with nothing lacking left to read by hand. Its identifier and digest are its own. The
 *  signature, time-stamp token, measurement, uncertainty and process record are the kernel receipt's, carried by the theorem only while
 *  that receipt includes it, each naming the receipt; calibration and attestation are owed as that receipt owes them. A verification is
 *  stated only by a source that confirms this theorem, as the evidence gate decides it (theoremEvidence) from the worked examples named:
 *  what a receipt verified of other theorems is never lent to this one. A theorem no public source confirms owes that by its lead. */
export const theoremReceipts = (named: readonly (string | undefined)[] = [], receipt: Receipt = RECEIPT_KERNEL as Receipt, signer = RECEIPT_SIGNER.key) => {
  const k = kernelInclusion(receipt), carried = new Map(receiptEvidence('RECEIPT_KERNEL', receipt, signer).elements.map((e) => [e.element, e.holds] as const))
  const confirmed = new Map(theoremEvidence(named).entries.map((e) => [e.key, e.confirmedBy] as const))
  return theoremLeaves().map((l) => {
    const own: Receipt = { uuid: l.address, sha256: l.sha256 }, by = confirmed.get(l.key) ?? [], sources = THEOREM_SOURCES.map((s) => ({ ...s, holds: by.includes(s.source) }))
    const open = sources.some((s) => s.public && s.holds)
    return { key: l.key, address: l.address, sha256: l.sha256, elements: [
      ...RECEIPT_ELEMENTS.filter((e) => !RECEIPT_VERIFICATIONS.has(e.element)).map((e) => {
        if (THEOREM_OWN.has(e.element)) return { element: e.element, standard: e.standard, holds: e.holds(own, signer), owed: null, by: null }
        const holds = k.holds && carried.get(e.element) === true
        return { element: e.element, standard: e.standard, holds, owed: holds ? null : owedLead(e.element), by: holds ? k.receipt : null }
      }),
      ...sources.filter((s) => s.holds).map((s) => ({ element: s.element, standard: s.standard, holds: s.holds, owed: null, by: null })),
      ...(open ? [] : [{ element: 'public data verification', standard: ISO.iso26324, holds: open, owed: owedLead('public data verification'), by: null }]),
    ] }
  })
}
/** The standard whose process every gate runs, with the theorem that witnesses it. */
const ISO_QUALITY = ISO_STANDARDS.find((s) => s.reference === ISO.iso9001)!
/** Whether the remote admits a direct push to a ref, by the rule types it answered for it: none asks for a pull request. An unread answer is no
 *  answer and chooses no route: the branch a push is on is kept, and only the default branch waits until its rules are read. */
export const admitsDirect = (rules: readonly string[] | null | undefined, base = false): boolean => (rules ? !rules.includes('pull_request') : !base)
/** Each rule that is not an ISO quality gate itself: a theorem the kernel does not accept, a standard the register does not hold, no prose,
 *  or nothing that repairs or teaches what it refuses. */
export const gateTheGates = (): string[] => {
  const kernel = new Set(THEOREMS.map((t) => t.key)), register = new Set(ISO_STANDARDS.map((s) => s.reference))
  return WORKFLOW_RULES.flatMap((r) => [...(kernel.has(r.theorem) ? [] : [`${r.rule}: theorem ${r.theorem}`]), ...(register.has(r.standard) ? [] : [`${r.rule}: standard ${r.standard}`]), ...(r.says ? [] : [`${r.rule}: says`]), ...(r.repair || r.fix?.length || r.says ? [] : [`${r.rule}: remedy`])])
}

const addedProgramPaths = (diff: string, parents: readonly string[] = []): string[] =>
  diff.split(/^diff --git /m).slice(1).filter((d) => /^new file mode/m.test(d))
    .map((d) => /^\+\+\+ b\/(.+)$/m.exec(d)?.[1] ?? '')
    .filter((p) => p !== '' && !parents.includes(p))

const UNIVERSAL_LAW_BY_THEOREM: Readonly<Record<string, string>> = {
  textbook_penalty_clear_involution: 'sigma-involution',
  textbook_sigma_involution: 'sigma-involution',
  textbook_code_folds: 'sigma-involution',
  textbook_ui_deterministic: 'sigma-involution',
  textbook_coins_coils_balanced: 'conservation-of-balance',
  textbook_double_entry: 'conservation-of-balance',
  textbook_free_or_coil: 'conservation-of-balance',
  textbook_bill_covered: 'conservation-of-balance',
  textbook_penalty_harmonic: 'conservation-of-balance',
  textbook_majority_of_three: 'cuboctahedron-superposition',
  textbook_cuboctahedron_faces: 'cuboctahedron-superposition',
  textbook_coverage_bounded: 'cuboctahedron-superposition',
  textbook_superposition_direction: 'superposition-direction',
  textbook_hook_workflows: 'superposition-direction',
  textbook_commit_green: 'superposition-direction',
  textbook_actions_pinned: 'superposition-direction',
  textbook_cl_described: 'superposition-direction',
  textbook_next_waves_ordered: 'superposition-direction',
  'Config.retire_keeps_work': 'superposition-direction',
  'Config.catchup_commits_green': 'superposition-direction',
  textbook_capacity_conserved: 'information-register-bound',
  'Qpu.Verify.Uuid.free_is_122': 'information-register-bound',
  'Qpu.Verify.Uuid.card_128_eq_card_122_mul_fixed': 'information-register-bound',
  textbook_literal_in_registry: 'information-register-bound',
  textbook_one_holder: 'information-register-bound',
  textbook_google_one_door: 'information-register-bound',
  textbook_bindings_bound: 'information-register-bound',
  textbook_penalty_time_heat_monotone: 'information-register-bound',
  textbook_new_doors_proven: 'information-register-bound',
  textbook_build_fresh: 'information-register-bound',
  textbook_observed_errors: 'physical-evidence-nature',
  textbook_physical_evidence: 'physical-evidence-nature',
  textbook_stale_receipt_refuses_deploy: 'physical-evidence-nature',
  'Iso.quality_clauses': 'physical-evidence-nature',
}
const universalLawFor = (theorem: string): string => UNIVERSAL_LAW_BY_THEOREM[theorem] ?? 'physical-evidence-nature'

/** Collapse gates sharing theorem and standard against each other into one Merkle fold at full 122-qubit UUID capacity. */
export const collapseGates = (workflow?: WorkflowName) => {
  const rules = workflow ? WORKFLOW_RULES.filter((r) => r.appliesTo.includes(workflow)) : [...WORKFLOW_RULES]
  const grouped = new Map<string, (typeof WORKFLOW_RULES)[number][]>()
  for (const rule of rules) {
    const key = `${rule.theorem}\n${rule.standard}`
    const bucket = grouped.get(key)
    if (bucket) bucket.push(rule)
    else grouped.set(key, [rule])
  }
  const clusters = [...grouped.entries()].map(([, members]) => {
    const names = members.map((m) => m.rule).sort()
    const workflows = [...new Set(members.flatMap((m) => [...m.appliesTo]))].sort()
    const first = members[0]!
    const universalLaw = universalLawFor(first.theorem)
    const address = uuid(canonicalText({ theorem: first.theorem, standard: first.standard, universalLaw, rules: names }))
    return {
      theorem: first.theorem,
      standard: first.standard,
      universalLaw,
      rules: names,
      recycled: members.length - 1,
      workflows,
      address,
    }
  })
  const universalLaws = [...new Set(clusters.map((c) => c.universalLaw))].sort()
  const plasmaFusion = fuse({
    streams: Object.fromEntries(clusters.map((c) => [c.address, `${c.universalLaw}:${c.theorem}:${c.standard}:${c.rules.join(',')}`])),
    laws: universalLaws,
  })
  const rootHex = hex(merkleRoot(clusters.map((c) => sha256(utf8(c.address)))))
  const qubits = fullRegisterCapacity(canonicalText({ workflow: workflow ?? 'all', rootHex, count: rules.length, clusters }))
  const foldAddress = qubits.address
  const badGates = gateTheGates()
  const recycledGates = rules.length - clusters.length
  return {
    phase: 'gate-fold' as const,
    workflow: workflow ?? ('all' as const),
    totalGates: rules.length,
    collapsedClusters: clusters.length,
    recycledGates,
    entropyReductionPct: Number(((recycledGates / Math.max(1, rules.length)) * 100).toFixed(2)),
    merkleRoot: rootHex,
    foldAddress,
    universalLaws,
    plasma: plasmaFusion,
    qubits,
    clusters,
    gateTheGates: badGates,
    holds: Boolean(badGates.length === 0 && rules.length >= clusters.length && clusters.length > 0 && qubits.full && plasmaFusion.holds),
    theorem: 'textbook_code_folds' as const,
  }
}
export const WORKFLOW_RULES: readonly { rule: string; theorem: string; standard: string; first?: true; repair?: 'next'; fix?: readonly { tool: string; arguments: Record<string, unknown> }[]; appliesTo: readonly WorkflowName[]; says: string; decide: (f: WorkflowFacts) => { holds: boolean | null; evidence: string } }[] = [
  // first, and decided before any step runs: the one text states only theorems Lean holds that both the NIST door and the CERN door name
  { rule: 'verified', theorem: 'textbook_physical_evidence', standard: ISO.iso17025, first: true, appliesTo: WORKFLOWS, says: PROSE.quantumProcessingToolboxesRepository_verified, decide: () => { const g = gateVerified(); return { holds: g.holds, evidence: g.evidence } } },
  { rule: 'admitted', theorem: 'textbook_hook_workflows', standard: ISO.iso27001, first: true, appliesTo: ['pre-push'], says: PROSE.quantumProcessingToolboxesRepository_admitted, decide: (f) => { if (!f.remote?.length) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_admittedUnread }; const refused = f.remote.filter((r) => !admitsDirect(r.rules, r.base)).map((r) => `${r.ref} (${r.rules?.join(', ') ?? 'unread'})`); return { holds: !refused.length, evidence: refused.length ? proseFill(PROSE.quantumProcessingToolboxesRepository_admittedRefused, refused.join('; ')) : PROSE.quantumProcessingToolboxesRepository_admittedHolds } } },
  { rule: 'receipted', theorem: 'textbook_physical_evidence', standard: ISO.iso17025, repair: 'next', appliesTo: ['pre-commit', 'pre-push'], says: PROSE.quantumProcessingToolboxesRepository_receipted, decide: () => { const g = gateReceipts(); return { holds: g.holds, evidence: g.evidence } } },
  // the evidence names the run it read, its receipt's address and time, so a verdict that does not move is traced to the run that made it (uuidna/qpu#255)
  { rule: "green", theorem: "textbook_commit_green", standard: ISO.iso29119_3, repair: "next", appliesTo: ["pre-commit", "pre-push", "ci", "pre-deploy"], says: PROSE.quantumProcessingToolboxesRepository_says17, decide: (f) => {
    if (!f.receipt?.steps) return { holds: null, evidence: "no receipt" }
    const steps = Object.values(Object.fromEntries(f.receipt.steps.map((s) => [s.name, s]))), red = steps.filter((s) => s.status === "red").map((s) => s.name), uncovered = steps.filter((s) => s.status === "skipped" && Array.isArray(s.covered) && s.covered.length === 0).map((s) => s.name), unreceipted = steps.filter((s) => s.status === "green" && !(typeof s.receipt === "string" && seal(s.receipt).valid)).map((s) => s.name), read = f.receipt.run ? proseFill(PROSE.quantumProcessingMachineRun_greenRead, f.receipt.run, f.receipt.date ?? "") : ""
    const bad = [red.length ? `red: ${red.join(", ")}` : "", uncovered.length ? proseFill(PROSE.quantumProcessingMachineRun_uncoveredSteps, uncovered.join(", ")) : "", unreceipted.length ? `unreceipted: ${unreceipted.join(", ")}` : ""].filter(Boolean)
    return { holds: bad.length === 0, evidence: [bad.length ? bad.join("; ") : proseFill(PROSE.quantumProcessingMachineRun_greenCovered, steps.filter((s) => s.status === "green").length, steps.filter((s) => s.status === "skipped").length), read].filter(Boolean).join("; ") }
  } },
  { rule: 'decoded', theorem: 'textbook_majority_of_three', standard: ISO.iso25051, appliesTo: ['pre-push'], says: PROSE.quantumProcessingToolboxesRepository_says18, decide: (f) => { const e = f.e2e; if (!e || typeof e.uncorrectable !== 'number') return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_evidence19 }; return { holds: e.uncorrectable === 0, evidence: `agree ${e.agree ?? '?'}, erased ${e.erased ?? '?'}, uncorrectable ${e.uncorrectable}` } } },
  { rule: 'packaged', theorem: 'textbook_coverage_bounded', standard: ISO.iso19770, appliesTo: ['pre-push'], says: PROSE.quantumProcessingToolboxesRepository_says20, decide: (f) => { if (!f.npm) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_evidence21 }; const g = gateNpmRelease(f.npm); return { holds: g.tag && g.push, evidence: g.says } } },
  { rule: 'built', theorem: 'textbook_build_fresh', standard: ISO.iso12207, appliesTo: ['pre-deploy'], says: PROSE.quantumProcessingToolboxesRepository_says22, decide: (f) => { const o = f.openNext; if (!o) return { holds: null, evidence: 'no build measured' }; return { holds: o.worker && o.assets && o.builtAt >= o.sourcesAt, evidence: !o.worker || !o.assets ? 'the bundle is missing' : o.builtAt >= o.sourcesAt ? PROSE.quantumProcessingToolboxesRepository_s23 : PROSE.quantumProcessingToolboxesRepository_s24 } } },
  { rule: 'bound', theorem: 'textbook_bindings_bound', standard: ISO.iso27001, appliesTo: ['pre-deploy'], says: PROSE.quantumProcessingToolboxesRepository_says25, decide: (f) => { const w = f.wrangler; if (!w) return { holds: null, evidence: 'no wrangler configuration read' }; const missing = NEEDED_BINDINGS.filter((b) => !w.bindings.includes(b)); const flags = NEEDED_FLAGS.filter((x) => !w.flags.includes(x)); return { holds: missing.length === 0 && w.placeholders === 0 && flags.length === 0, evidence: [missing.length ? `unbound: ${missing.join(', ')}` : `${NEEDED_BINDINGS.length} of ${NEEDED_BINDINGS.length} bound`, w.placeholders ? `${w.placeholders} placeholder id(s): D1_DATABASE_ID, KV_NAMESPACE_ID at generation` : 'no placeholder', flags.length ? `flags missing: ${flags.join(', ')}` : 'flags set'].join('; ') } } },
  { rule: 'account', theorem: 'textbook_bindings_bound', standard: ISO.iso27001, appliesTo: ['pre-deploy'], says: PROSE.quantumProcessingToolboxesRepository_says26, decide: (f) => { const a = f.account, w = f.wrangler; if (!a || !w) return { holds: null, evidence: !w ? 'no deploy configuration read' : PROSE.quantumProcessingToolboxesRepository_s27 }; const absent = [...w.d1.filter((x) => !a.d1.includes(x)).map((x) => `D1 ${x}`), ...w.r2.filter((x) => !a.r2.includes(x)).map((x) => `R2 ${x}`), ...w.kv.filter((x) => !a.kv.includes(x)).map((x) => `KV ${x}`)]; return { holds: absent.length === 0, evidence: absent.length ? `not in the account: ${absent.join(', ')}` : PROSE.quantumProcessingToolboxesRepository_s28 } } },
  { rule: 'observed', theorem: 'textbook_observed_errors', standard: ISO.iso25010, appliesTo: ['pre-deploy'], says: PROSE.quantumProcessingToolboxesRepository_says29, decide: (f) => { const o = f.observability; if (!o) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_evidence30 }; return { holds: o.errors5xx * 1000 <= o.requests, evidence: `${o.errors5xx} server error(s) in ${o.requests} request(s) over ${o.window}` } } },
  { rule: 'billed', theorem: 'textbook_bill_covered', standard: ISO.iso4217, appliesTo: ['pre-deploy'], says: PROSE.quantumProcessingToolboxesRepository_says31, decide: (f) => { if (!f.usage) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_evidence32 }; const b = billCloudflare(f.usage); return { holds: b.covered, evidence: b.says } } },
  { rule: 'receipts', theorem: 'textbook_stale_receipt_refuses_deploy', standard: ISO.iso18014_1, appliesTo: ['pre-deploy'], says: PROSE.quantumProcessingToolboxesRepository_says33, decide: (f) => { if (!f.receipts) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_evidence34 }; const x = findStaleReceipts(f.receipts); return { holds: x.stale + x.wrong === 0, evidence: x.invalidated.length ? `${x.says}; invalidated: ${x.rows.filter((w) => w.verdict !== 'holds').map((w) => `${w.id} ${w.verdict}${w.fold ? ` under ${w.fold}` : ''}`).join(', ')}` : x.says } } },
  { rule: 'automated', theorem: 'textbook_ui_deterministic', standard: ISO.iso25010, repair: 'next', appliesTo: ['pre-commit'], says: PROSE.quantumProcessingToolboxesRepository_says35, decide: (f) => { const a = f.automated; if (!a) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_evidence36 }; const manual = a.manual ?? []; return { holds: a.drifted.length === 0 && manual.length === 0, evidence: [a.drifted.length ? proseFill(PROSE.quantumProcessingToolboxesRepository_s37, a.drifted.join(', ')) : '', manual.length ? proseFill(PROSE.quantumProcessingToolboxesRepository_s38, manual.join(', ')) : ''].filter(Boolean).join('; ') || PROSE.quantumProcessingToolboxesRepository_s39 } } },
  // no agent writes or runs anything but through the machine door: a shell command is a read of the tree or the door's runner, and anything
  // else is refused before it runs (unadmitted); the gates decide, not the agent
  { rule: 'unbypassed', theorem: 'textbook_google_one_door', standard: ISO.iso27001, appliesTo: ['pre-tool'], says: PROSE.quantumProcessingToolboxesRepository_unbypassed, decide: (f) => { const c = f.tool?.command, refused = c === undefined ? null : unadmitted(c); return { holds: refused === null, evidence: refused === null ? PROSE.quantumProcessingToolboxesRepository_unbypassedHolds : proseFill(PROSE.quantumProcessingToolboxesRepository_unbypassedUnadmitted, refused) } } },
  { rule: 'doored', theorem: 'textbook_google_one_door', standard: ISO.iso27001, appliesTo: ['pre-tool'], says: PROSE.quantumProcessingToolboxesRepository_doored, decide: (f) => { if (!f.tool) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_toolUnread }; const writes = (AGENT_WRITE_TOOLS as readonly string[]).includes(f.tool.name) ? f.tool.writes : null; return writes === 'tree' ? { holds: false, evidence: proseFill(PROSE.quantumProcessingToolboxesRepository_dooredTree, f.tool.name) } : writes === 'outside' ? { holds: false, evidence: proseFill(PROSE.quantumProcessingToolboxesRepository_dooredOutside, f.tool.name) } : { holds: true, evidence: PROSE.quantumProcessingToolboxesRepository_dooredHolds } } },
  { rule: 'timed', theorem: 'textbook_penalty_time_heat_monotone', standard: ISO.iso8601, appliesTo: ['pre-tool'], says: PROSE.quantumProcessingToolboxesRepository_timed, decide: (f) => (f.tool && f.landed ? ((AGENT_SPAWN_TOOLS as readonly string[]).includes(f.tool.name) ? { holds: false, evidence: proseFill(PROSE.quantumProcessingToolboxesRepository_timedAsked, f.tool.name, f.landed.ms, f.landed.bytes) } : { holds: true, evidence: PROSE.quantumProcessingToolboxesRepository_timedHolds }) : { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_toolUnread }) },
  { rule: 'described', theorem: 'textbook_cl_described', standard: ISO.iso15289, appliesTo: ['commit-msg'], says: PROSE.quantumProcessingToolboxesRepository_says40, decide: (f) => { if (typeof f.message !== 'string') return { holds: null, evidence: 'no message read' }; const [first = '', blank, ...body] = f.message.split('\n').filter((l) => !l.startsWith('#')), verb = first.split(' ')[0]!; const gaps = [first.length > 72 && `first line ${first.length} > 72`, !/^[A-Z][a-z]*$/.test(verb) || /^(A|An|The|This|It)$|(ed|ing|[^su]s)$/.test(verb) ? `"${verb}" is not an imperative verb` : '', blank !== '' && 'no blank second line', !body.some((l) => l.trim()) && 'no body', ...body.filter((l) => /^co-authored-by:|^\W*generated (with|by) \[claude code\]/i.test(l.trim())).map((l) => l.trim())].filter(Boolean); return { holds: gaps.length === 0, evidence: gaps.join('; ') || `"${first}": imperative, ${first.length} characters, a body` } } },
  { rule: 'pinned', theorem: 'textbook_actions_pinned', standard: ISO.iso27001, appliesTo: ['pre-commit', 'pre-push'], says: PROSE.quantumProcessingToolboxesRepository_says41, decide: (f) => { const w = f.workflows; if (!w) return { holds: null, evidence: 'no workflow read' }; const gaps = Object.entries(w).flatMap(([p, t]) => [...[...t.matchAll(/uses:\s*(\S+@(?![0-9a-f]{40}\b)\S+)/g)].map((m) => `${p}: ${m[1]} not pinned by SHA`), ...(/^permissions:/m.test(t) && !/write-all/.test(t) ? [] : [`${p}: no least-privilege permissions`])]); return { holds: gaps.length === 0, evidence: gaps.join('; ') || proseFill(PROSE.quantumProcessingToolboxesRepository_s42, Object.keys(w).length) } } },
  { rule: 'folded', theorem: 'textbook_code_folds', standard: ISO.iso25010, appliesTo: ['pre-commit'], says: PROSE.quantumProcessingToolboxesRepository_says43, decide: (f) => { if (!f.folded) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_evidence45 }; const { added, removed, lines } = f.folded, c = f.calls, full = !!c && c.asked > 0 && c.seconds === 0; return { holds: full || added <= removed || (c ? false : null), evidence: proseFill(PROSE.quantumProcessingToolboxesRepository_evidence44, added, removed, added - removed, lines ? `; lines ${lines.added} added, ${lines.removed} removed` : '') + (c ? proseFill(full ? PROSE.quantumProcessingToolboxesRepository_utilised : PROSE.quantumProcessingToolboxesRepository_unutilised, c.asked, c.readMs) : '') } } },
  { rule: 'proven', theorem: 'textbook_new_doors_proven', standard: ISO.iso29119_3, appliesTo: ['pre-commit'], says: PROSE.quantumProcessingToolboxesRepository_says46, decide: (f) => (f.proven ? { holds: f.proven.unproven.length === 0, evidence: f.proven.unproven.length ? `unproven: ${f.proven.unproven.join(', ')}` : `${f.proven.news.length} new export(s), each proven` } : { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_evidence45 }) },
  { rule: 'addressed', theorem: 'Qpu.Verify.Uuid.card_128_eq_card_122_mul_fixed', standard: ISO.iso9834_8, appliesTo: ['pre-commit'], says: PROSE.quantumProcessingToolboxesRepository_addressed, decide: (f) => (f.addressed ? { holds: f.addressed.length === 0, evidence: f.addressed.length ? proseFill(PROSE.quantumProcessingToolboxesRepository_addressedGap, f.addressed.length, f.addressed.join('; ')) : PROSE.quantumProcessingToolboxesRepository_addressedHolds } : { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_addressedUnread }) },
  { rule: 'receipted-booleans', theorem: 'textbook_physical_evidence', standard: ISO.iso17025, appliesTo: ['pre-commit'], says: PROSE.quantumProcessingToolboxesRepository_receiptedBooleans, decide: (f) => (f.receiptedBooleans ? { holds: f.receiptedBooleans.length === 0, evidence: f.receiptedBooleans.length ? proseFill(PROSE.quantumProcessingToolboxesRepository_receiptedBooleansGap, f.receiptedBooleans.length, f.receiptedBooleans.join('; ')) : PROSE.quantumProcessingToolboxesRepository_receiptedBooleansHolds } : { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_receiptedBooleansUnread }) },
  { rule: 'programs', theorem: 'textbook_literal_in_registry', standard: ISO.iso9834_8, appliesTo: ['pre-commit'], says: PROSE.quantumProcessingToolboxesRepository_programs, decide: (f) => { if (!f.staged) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_evidence45 }; const outside = [...f.staged.diff.matchAll(/^\+\+\+ b\/(.+)$/gm)].map((m) => m[1]!).filter((p) => /^src\/quantum\/.*\.(ts|mts|cts|js|mjs|cjs|vue)$/.test(p) && !p.startsWith('src/quantum/uuid/programs/')); return { holds: outside.length === 0, evidence: outside.length ? proseFill(PROSE.quantumProcessingToolboxesRepository_programsRefused, outside.join(', ')) : PROSE.quantumProcessingToolboxesRepository_programsHolds } } },
  { rule: 'one-script', theorem: 'textbook_one_holder', standard: ISO.iso25010, appliesTo: ['pre-commit'], says: PROSE.quantumProcessingToolboxesRepository_oneScript, decide: (f) => { if (!f.staged) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_evidence45 }; const e = newEntries(f.staged.diff, f.staged.parents); return { holds: e.length === 0, evidence: e.length ? proseFill(PROSE.quantumProcessingToolboxesRepository_oneScriptRefused, e.join(', '), MACHINE_RUNNER) : proseFill(PROSE.quantumProcessingToolboxesRepository_oneScriptHolds, MACHINE_RUNNER) } } },
  { rule: 'google-via-payload', theorem: 'textbook_google_one_door', standard: ISO.iso27001, appliesTo: ['pre-commit'], says: PROSE.quantumProcessingToolboxesRepository_says47, decide: (f) => { const g = f.literals?.added.filter((x) => URL.canParse(x.literal) && GOOGLE_HOST.test(new URL(x.literal).hostname)); return g ? { holds: !g.length, evidence: g.length ? proseFill(PROSE.quantumProcessingToolboxesRepository_s48, g.length, g.map((x) => `${x.literal} in ${x.file}`).join(', ')) : PROSE.quantumProcessingToolboxesRepository_s49 } : { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_evidence50 } } },
  // the full quantum capacity at every step: no workflow passes while the register's parts do not make the whole, its receipt does not balance or a qubit is left unused; the rule's sentence is the theorem's own, as Lean states it
  // the gates gated: every rule is decided by a theorem the kernel accepts, audits a standard the register holds, says what it asks in Lean's
  // prose, and either repairs what it refuses or teaches the door call that does
  { rule: 'gated', theorem: 'Iso.quality_clauses', standard: ISO.iso9001, appliesTo: ['pre-commit', 'pre-push', 'ci'], says: PROSE.quantumProcessingToolboxesRepository_gated, decide: () => { const bad = gateTheGates(); return { holds: bad.length === 0, evidence: bad.length ? bad.join('; ') : proseFill(PROSE.quantumProcessingToolboxesRepository_gatedHolds, WORKFLOW_RULES.length) } } },
  { rule: 'capacity', theorem: 'textbook_capacity_conserved', standard: ISO.iso4879, appliesTo: WORKFLOWS, says: TEXTBOOK_THEOREMS.find((t) => t.key === 'textbook_capacity_conserved')?.says ?? 'textbook_capacity_conserved', decide: () => { const c = quantumCapacity(); return { holds: c.gate.holds, evidence: c.gate.evidence } } },
  // prose is linked to the source of its proof: no sentence enters the tree unlinked, and the list of the unlinked only shrinks
  { rule: 'linked', theorem: 'textbook_code_folds', standard: ISO.iso15289, fix: [{ tool: 'textbook', arguments: { scripts: { proseLinks: true } } }], appliesTo: ['pre-commit', 'pre-push', 'ci'], says: PROSE.quantumProcessingToolboxesRepository_linked, decide: (f) => { const g = gateProseLinks(f.unlinked ?? undefined); return { holds: g.holds, evidence: g.evidence } } },
  // every standard named by its key and never typed, across the whole tree: the verdict is the ISO 9001 exit, its receipt bound to the theorems that witness every standard
  { rule: 'iso', theorem: ISO_QUALITY.witness!, standard: ISO.iso9001, appliesTo: ['pre-commit', 'pre-push', 'ci'], says: ISO_QUALITY.says, decide: (f) => { if (!f.iso) return { holds: null, evidence: 'sources not read' }; const v = isoCompliance(f.iso); return { holds: v.holds, evidence: `exit ${v.code} ${v.strategy} ${v.id} receipt ${v.receipt}${v.remedy.length ? `: ${v.remedy.join('; ')}` : ''}` } } },
  // a push the commit's hook started carries the commit's context, its hexbit address, and is refused when the address is another's
  { rule: 'chained', theorem: 'textbook_hook_workflows', standard: ISO.iso12207, appliesTo: ['pre-push'], says: PROSE.quantumProcessingToolboxesRepository_chained, decide: (f) => { const c = f.context; if (!c) return { holds: true, evidence: 'by hand' }; const k = checkContext('push', c.given, c.head, c.branch); return { holds: k.holds, evidence: k.evidence } } },
  // a workspace is removed only once git holds all its work: nothing uncommitted, its head on a branch, no push of its chain still running in it
  { rule: 'kept', theorem: 'Config.retire_keeps_work', standard: ISO.iso12207, appliesTo: ['retire'], says: PROSE.quantumProcessingToolboxesRepository_kept, decide: (f) => { const ws = f.workspaces; if (!ws) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_keptUnread }; const lacking = ws.filter((w) => w.uncommitted > 0 || !w.onBranch || w.pushing).map((w) => proseFill(PROSE.quantumProcessingToolboxesRepository_keptLacks, w.name, w.uncommitted, w.onBranch, w.pushing)); return { holds: lacking.length === 0, evidence: lacking.length ? lacking.join('; ') : proseFill(PROSE.quantumProcessingToolboxesRepository_keptHolds, ws.length, ws.map((w) => w.name).join(', ') || '—') } } },
  { rule: 'caught', theorem: 'Config.catchup_commits_green', standard: ISO.iso12207, appliesTo: ['catchup'], says: PROSE.quantumProcessingToolboxesRepository_caught, decide: (f) => { const bs = f.catchup; if (!bs) return { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_caughtUnread }; const lacking = bs.filter((b) => b.hand.length > 0 || b.e2e !== true || b.deploy !== true).map((b) => proseFill(PROSE.quantumProcessingToolboxesRepository_caughtLacks, b.name, b.hand.length, b.hand.join(', ') || '—', b.e2e, b.deploy)); return { holds: lacking.length === 0, evidence: lacking.length ? lacking.join('; ') : proseFill(PROSE.quantumProcessingToolboxesRepository_caughtHolds, bs.length, bs.map((b) => b.name).join(', ') || '—') } } },
  { rule: 'genuine', theorem: 'textbook_google_one_door', standard: ISO.iso27001, appliesTo: ['pre-commit', 'pre-push','ci', 'pre-deploy'], says: PROSE.quantumProcessingToolboxesRepository_genuine, decide: (f) => (f.fakes ? { holds: !f.fakes.length, evidence: f.fakes.join('; ') || PROSE.quantumProcessingToolboxesRepository_genuineHolds } : { holds: null, evidence: PROSE.quantumProcessingToolboxesRepository_genuineUnread }) },
  {
    rule: 'test-change-explained',
    theorem: 'textbook_commit_green',
    standard: ISO.iso29119_3,
    appliesTo: ['pre-commit', 'commit-msg'],
    says: PROSE.quantumProcessingToolboxesRepository_says17,
    decide: (f) => {
      const diff = f.staged?.diff ?? ''
      if (!diff) return { holds: diff.length === 0, evidence: 'no test changes' }
      const res = auditTestChangeExplanation({ diff, message: f.message ?? undefined })
      if (f.message === undefined && res.bannedSkips.length === 0) {
        return { holds: res.bannedSkips.length === 0, evidence: res.touchedTestFiles.length ? `pre-commit test edits: ${res.touchedTestFiles.join(', ')}` : 'no test changes' }
      }
      return { holds: res.holds, evidence: res.holds ? 'test changes explained' : res.reasons.join('; ') }
    },
  },
  {
    rule: 'singularity',
    theorem: 'textbook_coins_coils_balanced',
    standard: ISO.iso9834_8,
    appliesTo: ['pre-commit', 'pre-push', 'ci'],
    says: PROSE.quantumProcessingToolboxesRepository_programs,
    decide: (f) => {
      const diff = f.staged?.diff ?? ''
      if (!diff) return { holds: Boolean(1), evidence: 'singularity:0-offending-new-files' }
      const paths = addedProgramPaths(diff, f.staged?.parents)
      const fused = fuse({ paths })
      return {
        holds: fused.offendingFilenames.length === 0,
        evidence: fused.offendingFilenames.length
          ? fused.offendingFilenames.map((x) => `${x.path} -> ${x.suggested}`).join('; ')
          : `singularity:${paths.length}:0-offending`,
      }
    },
  },
  {
    rule: 'strict-shadcn',
    theorem: 'textbook_ui_deterministic',
    standard: ISO.iso25010,
    appliesTo: ['pre-commit', 'pre-push', 'ci'],
    says: PROSE.quantumProcessingToolboxesRepository_says35,
    decide: (f) => {
      const diff = f.staged?.diff ?? ''
      if (!diff) return { holds: Boolean(1), evidence: 'strict-shadcn:0-ui-files' }
      const res = auditStagedShadcnDiff(diff)
      return { holds: res.holds, evidence: res.evidence }
    },
  },
]

const UI_SURFACE_FILE_RE = /(?:^scripts\/site\.ts$|^src\/quantum\/uuid\/programs\/(?:c\/d\/6\/5\/1\/d\/5\/8|8\/9\/f\/f\/0\/b\/a\/3|3\/2\/b\/b\/2\/3\/c\/c)\/index\.ts$|\.(?:tsx|jsx|html|css)$)/
const PARTIAL_DIFF_IGNORED_VIOLATIONS = new Set(['missing-layer-ui-sdk-first', 'missing-ui-sdk-tokens', 'missing-data-color-scheme-dark', 'card-title-missing-card-header', 'tabs-trigger-outside-tabs-list', 'avatar-missing-fallback', 'dialog-missing-title', 'sheet-missing-title', 'drawer-missing-title'])

/** Realtime git-diff gate enforcing strict shadcn x ui-sdk across UI files and patches before commit or apply. */
export const auditStagedShadcnDiff = (diff: string) => {
  const addedByFile = new Map<string, string[]>()
  let current = ''
  for (const line of String(diff ?? '').split('\n')) {
    if (line.startsWith('+++ b/')) { current = line.slice(6).trim(); continue }
    if (line.startsWith('+++ ')) { current = ''; continue }
    if (!current || line.startsWith('--- ')) continue
    if (line.startsWith('+')) {
      const list = addedByFile.get(current) ?? []
      list.push(line.slice(1))
      addedByFile.set(current, list)
    }
  }
  const checkedFiles: string[] = []
  const violations: string[] = []
  for (const [file, lines] of addedByFile.entries()) {
    if (!UI_SURFACE_FILE_RE.test(file)) continue
    if (/\.(?:test|spec)\./.test(file) || file.startsWith('docs/dist/') || file.endsWith('shadcn/create/index.ts')) continue
    checkedFiles.push(file)
    const mode = file.endsWith('.tsx') || file.endsWith('.jsx') ? 'tsx' : 'html'
    const res = auditZeroManualOverrides(lines.join('\n'), { mode, base: 'ui-sdk' })
    for (const v of res.violations) {
      if (!PARTIAL_DIFF_IGNORED_VIOLATIONS.has(v)) violations.push(`${file}: ${v}`)
    }
  }
  return {
    holds: violations.length === 0,
    checkedFiles,
    violations,
    evidence: violations.length ? violations.join('; ') : `strict-shadcn:${checkedFiles.length}:clean`,
    theorem: 'textbook_ui_deterministic' as const,
    standard: ISO.iso25010,
  }
}

export const auditTestChangeExplanation = (input: { diff?: string; message?: string }) => {
  const diff = String(input.diff ?? '')
  const message = String(input.message ?? '')
  const touchedTestFiles: string[] = []
  const bannedSkips: string[] = []
  let removedAssertions = 0
  let inTestFile = false
  for (const line of diff.split('\n')) {
    if (line.startsWith('+++ b/')) {
      const p = line.slice(6).trim()
      inTestFile = /\.(test|spec)\.(ts|mts|cts|js|mjs|cjs)$/.test(p)
      if (inTestFile && !touchedTestFiles.includes(p)) touchedTestFiles.push(p)
      continue
    }
    if (!inTestFile || line.startsWith('--- ')) continue
    if (line.startsWith('+') && /\.(skip|todo)\s*\(/.test(line)) {
      bannedSkips.push(line.slice(1).trim())
    }
    if (line.startsWith('-') && /(\bassert\b|\bexpect\s*\(|\bcheck\s*\()/.test(line)) {
      removedAssertions += 1
    }
  }
  const explanationMatch = /Test-Failure-Explanation:\s*(.+)/i.exec(message)
  const explanationPresent = Boolean(explanationMatch && explanationMatch[1]!.trim().length >= 12)
  const reasons: string[] = []
  if (bannedSkips.length > 0) reasons.push(['banned test', `skip/todo added (${bannedSkips.length})`].join(' '))
  if (removedAssertions > 0 && !explanationPresent) {
    reasons.push([`removed/modified ${removedAssertions}`, 'test assertion(s) without', 'Test-Failure-Explanation: trailer'].join(' '))
  }
  return {
    holds: reasons.length === 0,
    touchedTestFiles,
    bannedSkips,
    removedAssertions,
    explanationPresent,
    reasons,
  }
}

export const auditGitBypassBreaches = (input: {
  hookCwd?: string
  repoRoot?: string
  treeRootNormalized?: boolean
  preToolImportsFullBarrel?: boolean
  localSettingsContent?: string
  workflowFiles?: Record<string, string>
  reflogLines?: readonly string[]
  hookScripts?: Record<string, string>
}) => {
  const breaches: string[] = []
  if (input.hookCwd && input.repoRoot && input.hookCwd !== input.repoRoot && !input.treeRootNormalized) {
    breaches.push('cwd-subpath-doored-bypass')
  }
  if (input.preToolImportsFullBarrel === true) {
    breaches.push('pre-tool-full-barrel-deadlock')
  }
  if (typeof input.localSettingsContent === 'string' && input.localSettingsContent.trim() !== '' && input.localSettingsContent.trim() !== '{}') {
    breaches.push('local-settings-override-crack')
  }
  if (input.workflowFiles) {
    for (const [file, body] of Object.entries(input.workflowFiles)) {
      if (file.endsWith('cron.yml')) continue
      if (/\bnext\b[^\n]*--(offline|fast)\b/.test(body) || /--(no-verify|force)\b/.test(body)) {
        breaches.push('ci-or-cli-hack-flags')
        break
      }
    }
  }
  if (input.reflogLines?.some((l) => /commit \(amend\)|merge -s ours|--strategy=ours|\breset: moving to\b/.test(l))) {
    breaches.push('git-history-rewrite-or-ours-merge')
  }
  if (input.hookScripts) {
    for (const body of Object.values(input.hookScripts)) {
      if (!body.includes(MACHINE_RUNNER) || /--no-verify/.test(body)) {
        breaches.push('hook-integrity-tamper')
        break
      }
    }
  }
  return {
    holds: breaches.length === 0,
    breaches,
    cleanCount: 6 - breaches.length,
    totalVectors: 6 as const,
  }
}
/** A violation, the one computable type every rule, check, red step and refusal answers: a kind of the closed set (the workflow rules, the
 *  entropy kinds, security, a red step, a refused validation, an error, unmeasured), the rule and theorem it breaks, the evidence, the remedy
 *  ERROR_REMEDIES learned, the fallback FALLBACKS declares, and the content address of { kind, rule, evidence }: one violation, one record */
const VIOLATION_KINDS: readonly string[] = [...WORKFLOW_RULES.map((r) => r.rule), ...ENTROPY_KINDS.map((k) => k.kind), 'security', 'red-step', 'refused', 'error', 'unmeasured']
type FixCall = { tool: string; arguments: Record<string, unknown> }
type Violation = { kind: string; rule: string; theorem: string | null; evidence: string; address: string; remedy: string | null; fallback: string; severity: 'refuse'; gap: string; fix: { auto: boolean; calls: readonly FixCall[]; how: string } }
/** How a violation is fixed: the rule's own repair (the machine's next) or fix door calls when it has them, run without a hand; otherwise the
 *  remedy ERROR_REMEDIES learned, else what the rule says it requires, else the fallback, so no refusal leaves its gap without a way out. */
const fixOf = (rule: string, remedy: string | null, fallback: string) => {
  const r = WORKFLOW_RULES.find((x) => x.rule === rule)
  const calls: readonly FixCall[] = r?.repair ? [{ tool: 'machine', arguments: { action: r.repair } }] : r?.fix ?? []
  return { auto: calls.length > 0, calls, how: calls.length ? calls.map((c) => `${c.tool} ${JSON.stringify(c.arguments)}`).join('; ') : remedy ?? r?.says ?? fallback }
}
const recordViolation = (kind: string, rule: string, evidence: string, theorem: string | null = null): Violation => {
  if (!VIOLATION_KINDS.includes(kind)) throw new Error(proseFill(PROSE.quantumProcessingToolboxesRepository_s51, kind, VIOLATION_KINDS.join(', ')))
  const remedy = ERROR_REMEDIES.find((r) => new RegExp(r.signature).test(evidence))?.remedy ?? null
  const fallback = FALLBACKS.find((f) => f.failure === (remedy ? 'a remedy that errors' : 'a handling without a remedy'))!.handling
  return { kind, rule, theorem, evidence, address: uuid(JSON.stringify({ kind, rule, evidence })), remedy, fallback, severity: 'refuse', gap: evidence, fix: fixOf(rule, remedy, fallback) }
}
export const decidePreToolWorkflow = (given: WorkflowFacts) => decideWorkflow('pre-tool', given)

/** The roles a waiver is decided by: those the server put on the context from the authenticated channel, never any a caller names in his own
 *  arguments. An unauthenticated call carries none, and with none no waiver stands (legal_only_the_proven_is_admitted). */
const trustedRolesOf = (ctx: unknown): readonly ScopedRole[] => {
  const auth = (ctx as { trustedAuth?: TeamFactorAuthInput } | null | undefined)?.trustedAuth
  if (!auth || auth.authenticated !== true) return []
  const named = [auth.role, auth.user?.role, ...(auth.user?.roles ?? [])].filter((n): n is string => typeof n === 'string' && n.length > 0)
  return [...new Set(named)].map((name) => ({ name }))
}

const decideWorkflow = (name: WorkflowName, given: WorkflowFacts, trustedRoles: readonly ScopedRole[] = []) => {
  const facts = gatherFacts(given)
  // a violated rule holds when a waiver stands for it: the roles the authenticated channel carries may waive it here by the rule abilities
  // Payload holds (a cannot binds every role). They are never read from the facts, so a caller naming a role of his own waives nothing.
  const abilities = ((TABLES as Record<string, unknown>).RULE_ABILITIES ?? []) as readonly Ability[], waiver = (rule: string) => (given.waivers ?? []).find((w) => w.rule === rule && checkAccess(abilities, trustedRoles, 'rules', 'waive', { rule, branch: given.branch ?? null, workflow: name }))
  const rules = WORKFLOW_RULES.filter((r) => r.appliesTo.includes(name)).map((r) => ({ rule: r.rule, theorem: r.theorem, ...(r.first ? { first: true as const } : {}), says: r.says, ...r.decide(facts) })).map((r) => { const w = r.holds === false ? waiver(r.rule) : undefined; return w ? { ...r, holds: true as const, waived: { by: w.by, reason: w.reason }, evidence: `waived by ${w.by}: ${w.reason} (was: ${r.evidence})` } : r })
  // every workflow hard-fails: a rule violated or unmeasured is a violation, and any violation refuses
  const violated = rules.filter((r) => r.holds === false), unknown = rules.filter((r) => r.holds === null)
  const violations = [...violated.map((r) => recordViolation(r.rule, r.rule, r.evidence, r.theorem)), ...unknown.map((r) => recordViolation('unmeasured', r.rule, r.evidence, r.theorem))], allowed = !violations.length, strict = true
  return { workflow: name, strict, rules, violations, verify: verifyTheorems(rules.map((r) => r.theorem)), allowed, violated: violated.map((r) => r.rule), unknown: unknown.map((r) => r.rule), court: violated.length || (strict && unknown.length) ? { tool: 'legal', arguments: { court: { gate: `git ${name}`, status: 412, rule: 'collision', evidence: { violated: violated.map((r) => `${r.rule}: ${r.evidence}`), unknown: unknown.map((r) => r.rule) } } }, says: PROSE.quantumProcessingToolboxesRepository_says52 } : null, says: allowed ? `${name} allowed: ${rules.map((r) => `${r.rule} holds (${r.theorem})`).join(', ') || 'no strict rule'}` : `${name} refused: ${violations.map((v) => `${v.rule} ${v.kind === 'unmeasured' ? 'unknown' : 'violated'} (${v.gap}) → ${v.fix.auto ? 'auto' : 'by hand'}: ${v.fix.how}`).join('; ')}` }
}
type WorkflowName = typeof WORKFLOWS[number]
const getWorkflow = (name: WorkflowName, o: { offline?: boolean } = {}) => {
  // next is the machine's runner, run by the hook as a process: the same code the Payload MCP machine tool queues as the qpu-machine job for a
  // remote caller (textbook_long_action_queued), here awaited, so a red step stops the hook; the receipt is its last line
  const next = (flags: string[]) => ({
    id: 'next',
    kind: 'run' as const,
    strict: true,
    cmd: 'node',
    args: [MACHINE_RUNNER, 'next', ...flags.filter((x) => x !== '--strict')],
    says: proseFill(PROSE.quantumProcessingToolboxesRepository_says53, MACHINE_RUNNER, flags.length ? ` (${flags.filter((x) => x !== '--strict').join(' ')})` : ''),
  })
  // the act reported through the Payload app's MCP door: the same tool, asked there, answers the decision the app holds
  const report = (workflow: WorkflowName) => ({ id: 'report', kind: 'mcp' as const, tool: 'repository', url: QPU_MCP, arguments: { workflow }, says: PROSE.quantumProcessingToolboxesRepository_report })
  const by: Record<WorkflowName, { says: string; steps: { id: string; kind: 'run' | 'mcp' | 'raid' | 'imprint' | 'trailers' | 'stage'; strict?: boolean; detach?: boolean; cmd?: string; args?: string[]; tool?: string; arguments?: Record<string, unknown>; url?: string; auth?: string; files?: string[]; says: string }[] }> = {
    'pre-commit': { says: PROSE.quantumProcessingToolboxesRepository_says54, steps: [next(['--offline', '--fast', '--strict']), { id: 'stage', kind: 'stage', files: [...HOOK_STAGED], says: PROSE.quantumProcessingToolboxesRepository_says55 }] },
    'pre-tool': { says: PROSE.quantumProcessingToolboxesRepository_preTool, steps: [] },
    'session-start': { says: PROSE.quantumProcessingToolboxesRepository_sessionStart, steps: [] },
    // the runner's retire runs the plans this door answers and asks this workflow's rules before each removal, so it names no step here
    retire: { says: PROSE.quantumProcessingToolboxesRepository_retire, steps: [] },
    // the runner's catchup runs the plans this door answers and asks this workflow's rule before each commit, so it names no step here
    catchup: { says: PROSE.quantumProcessingToolboxesRepository_catchup, steps: [] },
    'commit-msg': { says: PROSE.quantumProcessingToolboxesRepository_says56, steps: [] },
    'pre-push': { says: PROSE.quantumProcessingToolboxesRepository_says57, steps: [next(['--offline', '--fast', '--strict']), { id: 'e2e', kind: 'run', strict: true, cmd: 'node', args: ['--max-old-space-size=16384', MACHINE_RUNNER, 'step', 'e2e', JSON.stringify({ hosts: ['http://localhost:3000/api/mcp'] })], says: PROSE.quantumProcessingToolboxesRepository_says58 }] },
    'post-commit': { says: PROSE.quantumProcessingToolboxesRepository_says59, steps: [{ id: 'imprint', kind: 'imprint', says: PROSE.quantumProcessingToolboxesRepository_says60 }, report('post-commit'), { id: 'push', kind: 'run', detach: true, cmd: 'git', args: ['push', '-u', 'origin', 'HEAD'], says: PROSE.quantumProcessingToolboxesRepository_chainPush }] },
    'post-push': { says: PROSE.quantumProcessingToolboxesRepository_postPush, steps: [report('post-push'), { id: 'ship', kind: 'run', detach: true, cmd: 'gh', args: ['pr', 'create', '--base', 'main'], says: PROSE.quantumProcessingToolboxesRepository_chainShip }] },
    'prepare-commit-msg': { says: PROSE.quantumProcessingToolboxesRepository_says63, steps: [{ id: 'sign', kind: 'mcp', tool: 'sign_commit', url: 'https://uuidna.com/mcp', arguments: { theorems: ['sealed_theorem_not_forged', 'honesty_gate_is_theorem_not_oracle'] }, says: PROSE.quantumProcessingToolboxesRepository_says64 }, { id: 'trailers', kind: 'trailers', says: PROSE.quantumProcessingToolboxesRepository_says65 }] },
    'pre-deploy': { says: PROSE.quantumProcessingToolboxesRepository_says66, steps: [{ id: 'build', kind: 'run', strict: true, cmd: 'lake', args: ['run', 'site'], says: PROSE.quantumProcessingToolboxesRepository_build }, { id: 'dry-run', kind: 'run', strict: true, cmd: 'npx', args: ['wrangler', 'deploy', '--dry-run'], says: PROSE.quantumProcessingToolboxesRepository_says67 }] },
    ci: { says: PROSE.quantumProcessingToolboxesRepository_says69, steps: [{ id: 'checkout', kind: 'run', cmd: 'actions/checkout@v5', says: 'the tree' }, { id: 'node', kind: 'run', cmd: 'actions/setup-node@v5', args: ['node-version=26', 'cache=npm'], says: 'node 26' }, { id: 'install', kind: 'run', cmd: 'npm', args: ['ci'], says: 'the dependencies' }, { id: 'elan', kind: 'run', cmd: 'elan-init', args: ['-y', '--default-toolchain', 'none'], says: PROSE.quantumProcessingToolboxesRepository_says70 }, { ...next([]), strict: true }, { id: 'deliver', kind: 'run', cmd: 'node', args: ['scripts/ci.ts'], says: PROSE.quantumProcessingToolboxesRepository_says71 }, { id: 'receipt', kind: 'run', cmd: 'actions/upload-artifact@v4', args: ['docs/public/receipt.json', 'docs/public/verification.json', 'docs/public/ci.json', 'docs/.vitepress/dist'], says: 'the receipt uploaded' }] },
  }
  const w = by[name]
  // every workflow strict and every step it holds: a red step is a violation and refuses (a detached step reports in its own log)
  const steps = w.steps.map((s) => ({ ...s, strict: !s.detach, ...(o.offline && s.kind === 'mcp' ? { url: undefined, says: `${s.says} (offline: unsigned)` } : {}) }))
  return { name, strict: true, says: w.says, steps, rules: WORKFLOW_RULES.filter((r) => r.appliesTo.includes(name)).map((r) => ({ rule: r.rule, theorem: r.theorem, says: r.says })), client: PROSE.quantumProcessingToolboxesRepository_client72, theorem: 'textbook_hook_workflows' }
}

type Local = { probes?: { appKey?: boolean; adc: boolean }; remote: string | null; head: string; branch: string; version: string; worktrees: { path: string; head: string; branch: string | null }[]; branches: { name: string; upstream: string | null; head: string }[]; tags: { name: string; commit: string }[]; conceptDoi?: string | null; /** the package name on the registry */ pkg?: string | null; /** the workflow files held here (.github/workflows) */ workflows?: string[] }
type Request = { id: string; url: string; purpose: 'branches' | 'tags' | 'releases' | 'zenodo' | 'npm' | 'runs' | 'workflows' | 'protection'; contracted: 'yes' | 'no' | 'unknown'; method?: 'POST'; body?: unknown; via?: 'rest' | 'mcp' }
/** GitHub's MCP: the doors that watch a repository, with the arguments the server's own contract names. */
const GITHUB_MCP_URL = 'https://api.githubcopilot.com/mcp/'
const GITHUB_DOORS: Record<'branches' | 'tags' | 'releases', string> = { branches: 'list_branches', tags: 'list_tags', releases: 'list_releases' }
type Answer = Request & { status: number; text: string }
type Watch = { remote: string | null; owner: string | null; repo: string | null; head: string; branch: string; version: string; worktrees: number; branches: { local: number; remote: number | null; onlyLocal: string[]; onlyRemote: string[]; agree: string[] }; tags: { local: number; remote: number | null; onlyLocal: string[]; onlyRemote: string[]; agree: string[]; mismatch: string[] }; releases: { count: number | null; latest: string | null; withoutTag: string[]; versionHasTag: boolean; versionHasRelease: boolean | null }; zenodo: { versions: number | null; latest: string | null; withoutRelease: string[] }; npm: { latest: string | null; behind: boolean | null; published: string | null }; runs: { latest: { name: string; conclusion: string | null; url: string }[]; red: string[] }; workflows: { remote: string[] | null; onlyRemote: string[]; onlyLocal: string[] }; leads: { id: string; source: string; statement: string; status: 'open'; reason: string }[]; refusals: string[] }

const getOwnerRepo = (remote: string | null): { owner: string; repo: string } | null => { const m = remote ? /github\.com[:/]([^/]+)\/([^/.]+)(?:\.git)?$/.exec(remote) : null; return m ? { owner: m[1]!, repo: m[2]! } : null }

const createWatchRequests = (local: Local, contracts: Readonly<Record<string, readonly string[]>> = {}, via: 'rest' | 'mcp' = 'rest'): Request[] => {
  const or = getOwnerRepo(local.remote); const out: Request[] = []
  const req = (id: string, url: string, purpose: Request['purpose']) => out.push({ id, url, purpose, contracted: isContracted(url, contracts) })
  // through GitHub's MCP, when the tenant's token opens it: the same three facts through the doors, one tools/call each; the token travels in the client's request
  if (or && via === 'mcp') { for (const purpose of ['branches', 'tags', 'releases'] as const) out.push({ id: purpose, url: GITHUB_MCP_URL, purpose, contracted: 'yes', method: 'POST', via: 'mcp', body: { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: GITHUB_DOORS[purpose], arguments: { owner: or.owner, repo: or.repo, perPage: 100 } } } }); if (local.conceptDoi) req('zenodo', `https://zenodo.org/api/records?q=conceptdoi:%22${local.conceptDoi}%22&allversions=1&size=25`, 'zenodo'); if (local.pkg) req('npm', `https://registry.npmjs.org/${encodeURIComponent(local.pkg)}`, 'npm'); req('runs', `https://api.github.com/repos/${or.owner}/${or.repo}/actions/runs?per_page=20`, 'runs'); req('workflows', `https://api.github.com/repos/${or.owner}/${or.repo}/actions/workflows`, 'workflows'); return out }
  if (or) { const api = `https://api.github.com/repos/${or.owner}/${or.repo}`; req('branches', `${api}/branches?per_page=100`, 'branches'); req('tags', `${api}/tags?per_page=100`, 'tags'); req('releases', `${api}/releases?per_page=100`, 'releases'); req('runs', `${api}/actions/runs?per_page=20`, 'runs'); req('workflows', `${api}/actions/workflows`, 'workflows'); req('protection', `${api}/branches/main`, 'protection') }
  // the registry: the version it holds against the package's, so a version behind is a lead (npm publish is the author's act, approved by the versions kind)
  if (local.pkg) req('npm', `https://registry.npmjs.org/${encodeURIComponent(local.pkg)}`, 'npm')
  if (local.conceptDoi) req('zenodo', `https://zenodo.org/api/records?q=conceptdoi:%22${local.conceptDoi}%22&allversions=1&size=25`, 'zenodo')
  return out
}

// an answer read whether REST (the JSON body) or MCP (the door's structured content, or the JSON its text carries, whether JSON or an event stream)
const parse = <T>(a: Answer | undefined): T | null => { if (!a || a.status !== 200) return null; try { if ((a as { via?: string }).via === 'mcp') { const r = getAnswer(a.text); return r.ok ? (typeof r.result === 'string' ? JSON.parse(r.result) : r.result) as T : null } return JSON.parse(a.text) as T } catch { return null } }

const getWatch = (local: Local, answers: readonly Answer[]): Watch => {
  const or = getOwnerRepo(local.remote)
  const refusals = answers.filter((a) => a.status !== 200).map((a) => `${a.purpose}: HTTP ${a.status || 'none'} ${a.text}`)
  const remoteBranches = parse<{ name: string; commit: { sha: string } }[]>(answers.find((a) => a.purpose === 'branches'))
  const remoteTags = parse<{ name: string; commit: { sha: string } }[]>(answers.find((a) => a.purpose === 'tags'))
  const releases = parse<{ tag_name: string; name: string; draft: boolean; prerelease: boolean; published_at: string }[]>(answers.find((a) => a.purpose === 'releases'))
  const zen = parse<{ hits?: { hits?: { metadata?: { version?: string; publication_date?: string }; doi?: string }[] } }>(answers.find((a) => a.purpose === 'zenodo'))
  const localBranchNames = local.branches.map((b) => b.name.replace(/^origin\//, ''))
  const rb = remoteBranches?.map((b) => b.name) ?? null
  const localTagNames = local.tags.map((t) => t.name); const rt = remoteTags?.map((t) => t.name) ?? null
  const mismatch = remoteTags ? local.tags.filter((t) => { const r = remoteTags.find((x) => x.name === t.name); return r && !r.commit.sha.startsWith(t.commit) && !t.commit.startsWith(r.commit.sha) }).map((t) => t.name) : []
  const versionTag = `v${local.version}`
  const releaseTags = releases?.filter((r) => !r.draft).map((r) => r.tag_name) ?? null
  const zenVersions = zen?.hits?.hits?.map((h) => h.metadata?.version ?? '?') ?? null
  const npm = parse<{ 'dist-tags'?: { latest?: string }; time?: Record<string, string> }>(answers.find((a) => a.purpose === 'npm'))
  const runs = parse<{ workflow_runs?: { name: string; conclusion: string | null; status: string; html_url: string; created_at: string }[] }>(answers.find((a) => a.purpose === 'runs'))
  const wf = parse<{ workflows?: { name: string; path: string; state: string }[] }>(answers.find((a) => a.purpose === 'workflows'))
  const npmLatest = npm?.['dist-tags']?.latest ?? null
  const latestRuns = (() => { const seen = new Map<string, { name: string; conclusion: string | null; url: string }>(); for (const x of runs?.workflow_runs ?? []) if (!seen.has(x.name)) seen.set(x.name, { name: x.name, conclusion: x.conclusion, url: x.html_url }); return [...seen.values()] })()
  const remoteWorkflows = wf?.workflows?.map((w) => w.path.replace(/^\.github\/workflows\//, '')) ?? null
  const localWorkflows = local.workflows ?? []
  const leads: Watch['leads'] = []
  const lead = (id: string, statement: string, reason: string) => leads.push({ id: id.replace(/[^a-z0-9]+/gi, '-'), source: local.remote ?? 'git', statement, status: 'open', reason })
  if (npmLatest && npmLatest !== local.version) lead(`npm-behind-${npmLatest}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s73, local.pkg, npmLatest, npm?.time?.[npmLatest] ? ` (published ${npm.time[npmLatest]!.slice(0, 10)})` : '', local.version), 'npm publish is the author\'s act, approved by the versions kind when the version is sequential and represents the package')
  for (const x of latestRuns.filter((x) => x.conclusion === 'failure')) lead(`workflow-red-${x.name}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s74, x.name, x.url), PROSE.quantumProcessingToolboxesRepository_s75)
  if (remoteWorkflows) for (const w of remoteWorkflows.filter((w) => !localWorkflows.includes(w))) lead(`workflow-only-remote-${w}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s76, w), PROSE.quantumProcessingToolboxesRepository_s77)
  if (remoteWorkflows) for (const w of localWorkflows.filter((w) => !remoteWorkflows.includes(w))) lead(`workflow-only-local-${w}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s78, w), 'unpushed: the push carries it')
  if (rb) for (const b of localBranchNames.filter((n) => !rb.includes(n) && n !== 'HEAD')) lead(`branch-only-local-${b}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s79, b, or?.owner, or?.repo), local.branches.find((x) => x.name === b)?.upstream ? PROSE.quantumProcessingToolboxesRepository_s80 : PROSE.quantumProcessingToolboxesRepository_s81)
  if (rb) for (const b of rb.filter((n) => !localBranchNames.includes(n))) lead(`branch-only-remote-${b}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s82, b), 'fetch it, or it is another workspace\'s')
  if (rt) for (const t of localTagNames.filter((n) => !rt.includes(n))) lead(`tag-only-local-${t}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s83, t), PROSE.quantumProcessingToolboxesRepository_s84)
  if (rt) for (const t of rt.filter((n) => !localTagNames.includes(n))) lead(`tag-only-remote-${t}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s85, t), 'fetch tags')
  for (const t of mismatch) lead(`tag-moved-${t}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s86, t), PROSE.quantumProcessingToolboxesRepository_s87)
  if (releaseTags) for (const r of releaseTags.filter((t) => rt && !rt.includes(t))) lead(`release-without-tag-${r}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s88, r), PROSE.quantumProcessingToolboxesRepository_s89)
  if (!localTagNames.includes(versionTag)) lead(`version-without-tag-${versionTag}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s90, local.version, versionTag), PROSE.quantumProcessingToolboxesRepository_s91)
  if (releaseTags && !releaseTags.includes(versionTag)) lead(`version-without-release-${versionTag}`, `no GitHub release for ${versionTag}`, PROSE.quantumProcessingToolboxesRepository_s92)
  if (zenVersions && releaseTags) for (const v of zenVersions.filter((v) => !releaseTags.includes(v) && !releaseTags.includes(`v${v}`))) lead(`zenodo-without-release-${v}`, proseFill(PROSE.quantumProcessingToolboxesRepository_s93, v), PROSE.quantumProcessingToolboxesRepository_s94)
  // the user's acts: leads their probes close, never a wait
  const p = local.probes, guarded = parse<{ protected?: boolean }>(answers.find((a) => a.purpose === 'protection'))
  if (p?.appKey === false) lead('probe-app-key', PROSE.quantumProcessingToolboxesRepository_s95, PROSE.quantumProcessingToolboxesRepository_s96)
  if (p && !p.adc) lead('probe-google-adc', 'no Google application default credentials', PROSE.quantumProcessingToolboxesRepository_s97)
  if (guarded && !guarded.protected) lead('probe-branch-protection', PROSE.quantumProcessingToolboxesRepository_s99, PROSE.quantumProcessingToolboxesRepository_s100)
  if (local.worktrees.length > 1) for (const w of local.worktrees.slice(1)) lead(`workspace-${w.path.split('/').pop()}`, `workspace ${w.path} at ${w.head.slice(0, 8)} on ${w.branch ?? 'detached HEAD'}`, PROSE.quantumProcessingToolboxesRepository_s101)
  return { remote: local.remote, owner: or?.owner ?? null, repo: or?.repo ?? null, head: local.head, branch: local.branch, version: local.version, worktrees: local.worktrees.length,
    branches: { local: localBranchNames.length, remote: rb?.length ?? null, onlyLocal: rb ? localBranchNames.filter((n) => !rb.includes(n)) : [], onlyRemote: rb ? rb.filter((n) => !localBranchNames.includes(n)) : [], agree: rb ? localBranchNames.filter((n) => rb.includes(n)) : [] },
    tags: { local: localTagNames.length, remote: rt?.length ?? null, onlyLocal: rt ? localTagNames.filter((n) => !rt.includes(n)) : [], onlyRemote: rt ? rt.filter((n) => !localTagNames.includes(n)) : [], agree: rt ? localTagNames.filter((n) => rt.includes(n) && !mismatch.includes(n)) : [], mismatch },
    releases: { count: releaseTags?.length ?? null, latest: releaseTags?.[0] ?? null, withoutTag: releaseTags && rt ? releaseTags.filter((t) => !rt.includes(t)) : [], versionHasTag: localTagNames.includes(versionTag), versionHasRelease: releaseTags ? releaseTags.includes(versionTag) : null },
    zenodo: { versions: zenVersions?.length ?? null, latest: zenVersions?.[0] ?? null, withoutRelease: zenVersions && releaseTags ? zenVersions.filter((v) => !releaseTags.includes(v) && !releaseTags.includes(`v${v}`)) : [] },
    npm: { latest: npmLatest, behind: npmLatest ? npmLatest !== local.version : null, published: npmLatest ? npm?.time?.[npmLatest]?.slice(0, 10) ?? null : null },
    runs: { latest: latestRuns, red: latestRuns.filter((x) => x.conclusion === 'failure').map((x) => x.name) },
    workflows: { remote: remoteWorkflows, onlyRemote: remoteWorkflows ? remoteWorkflows.filter((w) => !localWorkflows.includes(w)) : [], onlyLocal: remoteWorkflows ? localWorkflows.filter((w) => !remoteWorkflows.includes(w)) : [] }, leads, refusals }
}

const getWatchPage = (w: Watch, date: string): string => ['---', 'title: Repository', 'order: 57', '---', '', '# Workspaces, branches, tags and releases, watched', '',
  proseFill(PROSE.quantumProcessingToolboxesRepository_s102, date, w.owner ? `${w.owner}/${w.repo}` : 'no GitHub remote', w.head.slice(0, 8), w.branch, w.version, w.worktrees), '',
  PROSE.quantumProcessingToolboxesRepository_s103, '|---|---:|---:|---:|---|---|',
  `| branches | ${w.branches.local} | ${w.branches.remote ?? 'not reached'} | ${w.branches.agree.length} | ${w.branches.onlyLocal.join(', ') || '—'} | ${w.branches.onlyRemote.join(', ') || '—'} |`,
  `| tags | ${w.tags.local} | ${w.tags.remote ?? 'not reached'} | ${w.tags.agree.length} | ${w.tags.onlyLocal.join(', ') || '—'} | ${w.tags.onlyRemote.join(', ') || '—'} |`, '',
  proseFill(PROSE.quantumProcessingToolboxesRepository_s104, w.releases.count ?? 'not reached', w.releases.latest ?? '—', w.releases.versionHasTag ? 'present' : 'absent', w.releases.versionHasRelease === null ? 'unknown' : w.releases.versionHasRelease ? 'present' : 'absent', w.zenodo.versions ?? 'not reached', w.zenodo.latest ?? '—', w.zenodo.withoutRelease.length ? `, without a release: ${w.zenodo.withoutRelease.join(', ')}` : '', w.tags.mismatch.length ? `Tags moved: ${w.tags.mismatch.join(', ')}.` : ''), '',
  proseFill(PROSE.quantumProcessingToolboxesRepository_s105, w.npm.latest ?? 'not reached', w.npm.published ? ` (published ${w.npm.published})` : '', w.npm.behind === null ? '' : w.npm.behind ? `, behind the tree's ${w.version}` : ', the tree\'s version', w.workflows.remote ? w.workflows.remote.join(', ') : 'not reached', w.workflows.onlyRemote.length ? ` (only there: ${w.workflows.onlyRemote.join(', ')})` : '', w.workflows.onlyLocal.length ? ` (only here: ${w.workflows.onlyLocal.join(', ')})` : '', w.runs.latest.length ? w.runs.latest.map((x) => `${x.name} ${x.conclusion ?? 'running'}`).join(', ') : 'not reached'), '',
  '## Leads', '', ...(w.leads.length ? w.leads.map((l) => `- \`${l.id}\`: ${l.statement} — ${l.reason}`) : [PROSE.quantumProcessingToolboxesRepository_s106]), '', ...(w.refusals.length ? ['## Refused', '', ...w.refusals.map((r) => `- ${r}`), ''] : [])].join('\n')

/** The hook asks getAccess before it clears a penalty: a clear named with a clearer's roles stands only when the rule abilities let that role clear
 *  this penalty, by the same CanCanCan engine the waivers use (checkAccess over getAccess, textbook_abilities_merge, a cannot binds every role).
 *  The abilities and roles come from the call, as the hook reads them from the RBAC the Payload layer holds; the pricing is never touched, only the
 *  clear is gated: an unauthorised clear is priced as the penalty it leaves open, a clear with no roles is the legacy clearing, unchanged. */
type ClearablePenalty = Parameters<typeof pricePenalty>[0] & { roles?: readonly ScopedRole[]; abilities?: readonly Ability[]; user?: { id?: string | null; tenants?: readonly string[] }; tenant?: string }
const clearPenalty = (p: ClearablePenalty) => {
  const gated = p.cleared === true && Array.isArray(p.roles)
  const authorised = gated ? checkAccess((p.abilities ?? []) as readonly Ability[], p.roles ?? [], 'penalties', 'clear', { rule: p.rule, ...(p.tenant === undefined ? {} : { tenant: p.tenant }) }, p.user ?? {}) : null
  const priced = pricePenalty(gated && authorised === false ? { ...p, cleared: false } : p)
  return { ...priced, authorised, ...(gated ? { theorem: 'textbook_abilities_merge' as const } : {}) }
}

// the smoke after a deploy: every tenant host probed at every path once, its pages and its doors, so the requests are the hosts times the
// probes (Config.deployed_probes_cover); the door plans and judges, the runner only fetches
type SmokeProbe = { id: string; path: string; method: 'GET' | 'POST'; accept?: string; body?: unknown; holds?: (d: Record<string, any>) => boolean }
const SMOKE_PROBES: readonly SmokeProbe[] = [
  { id: 'site', path: '/', method: 'GET' }, { id: 'studio', path: '/studio', method: 'GET' }, { id: 'ui', path: '/api/globals/payload-ui', method: 'GET' }, { id: 'disc', path: '/api/globals/google?view=discovery', method: 'GET' },
  { id: 'gqai', path: '/api/globals/google', method: 'POST', body: { action: 'verify-compilation', qubits: 8, distance: 7, rawDepth: 24, benchmark: 'fusion-invsqrt' }, holds: (d) => d.evidenceStatus === 'supported' && d.sealed === true },
  { id: 'pipe', path: '/api/globals/pipeline', method: 'POST', holds: (d) => d.holds === true && d.sealed === true },
  // Streamable HTTP answers a plain GET with 405: the endpoint is asked what it serves, as a client asks
  { id: 'mcp', path: '/api/mcp', method: 'POST', accept: 'application/json, text/event-stream', body: { jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} } },
]
type SmokeAnswer = { id: string; status: number; text: string }
const smokeRequests = (hosts: readonly string[]) => hosts.flatMap((host) => SMOKE_PROBES.map((p) => ({ id: `${host} ${p.id}`, url: `https://${host}${p.path}`, method: p.method, accept: p.accept ?? '*/*', headers: { 'user-agent': 'Mozilla/5.0' }, timeoutMs: 60000, ...(p.body === undefined ? {} : { body: p.body }) })))
const judgeSmoke = (hosts: readonly string[], answers: readonly SmokeAnswer[]) => {
  const given = new Map(answers.map((a) => [a.id, a]))
  const checks = hosts.flatMap((host) => SMOKE_PROBES.map((p) => {
    const id = `${host} ${p.id}`, a = given.get(id)
    let d: Record<string, any> | null = null
    try { const j: unknown = JSON.parse(a?.text ?? ''); d = isObj(j) ? j : null } catch { d = null }
    const passed = a?.status === 200 && (!p.holds || (d !== null && p.holds(d)))
    // what the host said, its markup dropped, so a failing smoke names it instead of stopping at an unreadable body
    const said = a ? a.text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : PROSE.quantumProcessingDeployed_unanswered
    return { id, passed, evidence: passed ? proseFill(PROSE.quantumProcessingToolboxesRepository_smokeRight, id, a!.status) : proseFill(PROSE.quantumProcessingToolboxesRepository_smokeWrong, id, a?.status ?? 0, said) }
  }))
  const wrong = checks.filter((c) => !c.passed)
  return { phase: 'smoke' as const, hosts: hosts.length, required: checks.length, right: checks.length - wrong.length, wrong: wrong.map((c) => c.id), checks, holds: wrong.length === 0, passed: wrong.length === 0, says: proseFill(PROSE.quantumProcessingToolboxesRepository_smokeSays, checks.length - wrong.length, checks.length, hosts.length) }
}

const repository = defineTool('repository', {
  name: 'repository',
  description: PROSE.quantumProcessingToolboxesRepository_description107,
  inputSchema: { type: 'object', properties: { releasable: { type: 'boolean', description: PROSE.quantumProcessingToolboxesRepository_releasableArg }, release: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_description108 }, deployed: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_deployed }, smoke: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_smoke },stable: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_stable }, collapse: { type: 'object' }, status: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_description109 }, plasma: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_description110 }, penalties: { type: 'array', items: { type: 'object' }, description: PROSE.quantumProcessingToolboxesRepository_description111 }, steps: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_description112 }, docs: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_description113 }, capacity: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_description114 }, e2e: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_description115 }, penalty: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_description116 }, via: { type: 'string', enum: ['rest', 'mcp'], description: PROSE.quantumProcessingToolboxesRepository_description117 }, local: { type: 'object', description: '{ remote, head, branch, version, worktrees, branches, tags, conceptDoi }' }, contracts: { type: 'object' }, answers: { type: 'array', items: { type: 'object' } }, machine: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_description118 }, workflow: { type: 'string', enum: [...WORKFLOWS], description: PROSE.quantumProcessingToolboxesRepository_description119 }, offline: { type: 'boolean', description: PROSE.quantumProcessingToolboxesRepository_description120 }, facts: { type: 'object', description: PROSE.quantumProcessingToolboxesRepository_description121 } } },
  run: (args, ctx) => {
    if (emptyCall(args)) return unlimited() as never
    if (args.releasable === true) {
      const callerAuth = (ctx as { trustedAuth?: TeamFactorAuthInput; auth?: TeamFactorAuthInput }).trustedAuth
        ?? (ctx as { auth?: TeamFactorAuthInput }).auth
      if (!authorizeTeamTestIntegerFactoring({ ...(callerAuth ?? {}), tool: 'repository', args }).allowed) {
        throw new Error('team-required-for-test-integer')
      }
      return releaseConditions({ ...ctx, auth: callerAuth }) as never
    }
    if (args.collapse === true || isObj(args.collapse)) {
      const wf = isObj(args.collapse) ? (args.collapse as { workflow?: WorkflowName }).workflow : undefined
      return collapseGates(wf && WORKFLOWS.includes(wf) ? wf : undefined)
    }
    if (isObj(args.machine)) {
      const m = args.machine as { actions?: boolean; next?: boolean; plan?: MachineRequest; record?: MachineRun }
      if (m.next === true) return nextWaves()
      if (m.plan) return { phase: 'machine-plan' as const, ...planMachine(m.plan, decideWorkflow), long: LONG_ACTIONS.includes(String(m.plan.action)) }
      if (m.record) return { phase: 'machine-record' as const, ...recordMachine(m.record) }
      return { phase: 'machine-actions' as const, actions: MACHINE_ACTIONS.map((a) => ({ id: a.id, kind: a.kind, says: a.says, command: [a.cmd, ...a.args].join(' '), needs: a.needs ?? null, workflow: a.workflow ?? null })), reads: MACHINE_ACTIONS.filter((a) => a.kind === 'read').length, writes: MACHINE_ACTIONS.filter((a) => a.kind === 'write').length, server: PROSE.quantumProcessingToolboxesRepository_server122, theorem: 'textbook_machine_allow_list' }
    }
    if (isObj(args.status)) { const st = args.status as Parameters<typeof machineStatus>[0]; return { phase: 'status' as const, ...machineStatus({ ...st, events: st.events ?? [] }) } }
    if (isObj(args.steps)) { const st = args.steps as { plan?: Parameters<typeof planSteps>[0]; sealed?: Parameters<typeof planSteps>[1] }; return { phase: 'steps' as const, ...planSteps(st.plan ?? [], st.sealed ?? []) } }
    if (isObj(args.plasma)) { const p = args.plasma as { texts?: Record<string, string>; answers?: { url?: string; status?: number; ok?: boolean }[] }; return { phase: 'plasma' as const, ...plasma(isObj(p.texts) ? p.texts : {}, p.answers) } }
    if (Array.isArray(args.penalties)) return { phase: 'penalties' as const, ...countPenalties(args.penalties as Parameters<typeof countPenalties>[0]), ...wayEvidence(args.e2e as E2eOutcomes | undefined), ...(isObj(args.literals) ? { literals: penaliseLiterals(args.literals as Record<string, string>) } : {}), ...(isObj(args.capacity) ? { capacity: getCapacity(args.capacity as CapacityInput) } : {}), ...(isObj(args.docs) ? { docs: listManualDocs((args.docs as { pages: { path: string; bytes: number }[] }).pages ?? [], (args.docs as { scripts?: Record<string, string> }).scripts ?? {}, (args.docs as { lean?: Record<string, string> }).lean ?? {}) } : {}) }
    if (isObj(args.violation)) { const v = args.violation as { kind: string; rule: string; evidence: string; theorem?: string }; return { phase: 'violation' as const, ...recordViolation(v.kind, v.rule, String(v.evidence), v.theorem ?? null) } }
    if (isObj(args.penalty) && Array.isArray((args.penalty as { roles?: unknown }).roles)) return { phase: 'penalty' as const, ...clearPenalty(args.penalty as ClearablePenalty) }
    if (isObj(args.penalty)) return { phase: 'penalty' as const, ...pricePenalty(args.penalty as Parameters<typeof pricePenalty>[0]) }
    if (typeof args.workflow === 'string') { if (!WORKFLOWS.includes(args.workflow as WorkflowName)) throw new Error(`no workflow ${args.workflow}; the workflows are ${WORKFLOWS.join(', ')}`); return { workflow: getWorkflow(args.workflow as WorkflowName, { offline: args.offline === true }), ...(isObj(args.facts) ? { decision: decideWorkflow(args.workflow as WorkflowName, args.facts as WorkflowFacts, trustedRolesOf(ctx)) } : {}), ...(args.workflow === 'retire' && isObj(args.facts) ? { plans: ((args.facts as WorkflowFacts).workspaces ?? []).map((w) => planRetire(w, (args.facts as WorkflowFacts).branches ?? [])) } : args.workflow === 'catchup' && isObj(args.facts) ? { plans: ((args.facts as WorkflowFacts).catchup ?? []).map(planCatchup) } : {}), workflows: WORKFLOWS.length, rules: WORKFLOW_RULES.length, theorem: 'textbook_hook_workflows' } }
    if (isObj(args.release)) return gateNpmRelease(args.release as NpmPackageFacts)
    // stable: the capacity utilised in full and no entropy. The client lists the tracked files, reads the sources named back, and the door measures
    if (isObj(args.stable)) {
      const given = isObj(args.files) ? args.files as Record<string, string> : isObj((args.stable as { files?: unknown }).files) ? (args.stable as { files: Record<string, string> }).files : null
      if (given === null) { const listing = (args.stable as { listing?: unknown }).listing; if (typeof listing !== 'string') throw new Error(PROSE.quantumProcessingToolboxesRepository_stableNeeds); return { phase: 'read' as const, readList: listing.split('\n').map((f) => f.trim()).filter(stableSource) } }
      return stabilityOf(Object.fromEntries(Object.entries(given).filter(([f]) => stableSource(f))))
    }
    if (isObj(args.smoke)) {
      const sm = args.smoke as { hosts?: unknown; answers?: unknown }, hosts = Array.isArray(sm.hosts) ? sm.hosts.filter((h): h is string => typeof h === 'string') : Object.keys(TENANTS)
      // the runner hands the answers back beside the arguments; a client may put them inside smoke
      const answers = Array.isArray(sm.answers) ? sm.answers : Array.isArray(args.answers) ? args.answers : null
      if (answers === null) { const requests = smokeRequests(hosts); return { phase: 'requests' as const, hosts: hosts.length, requests: requests.length, requestList: requests } }
      return judgeSmoke(hosts, answers as SmokeAnswer[])
    }
    if (isObj(args.deployed) || Array.isArray(args.answers) && args.deployed !== undefined) {
      const d = args.deployed as { url?: unknown; shards?: unknown; answers?: unknown; attempt?: unknown; waitMs?: unknown }, url = typeof d.url === 'string' ? d.url : QPU_MCP, shards = Number.isInteger(d.shards) && (d.shards as number) > 0 && (d.shards as number) <= 64 ? d.shards as number : 8
      // the runner hands the answers back beside the arguments; a client may put them inside deployed
      const answers = Array.isArray(d.answers) ? d.answers : Array.isArray(args.answers) ? args.answers : null
      if (answers === null) { const requests = createDeployedRequests(url, shards); return { phase: 'requests' as const, url, requests: requests.length, requestList: requests } }
      return judgeDeployed(url, shards, answers as DeployedAnswer[], Number.isInteger(args.attempt) ? args.attempt as number : Number.isInteger(d.attempt) ? d.attempt as number : 1, typeof d.waitMs === 'number' && d.waitMs >= 0 ? d.waitMs : undefined)
    }
    const local = args.local as Local | undefined
    if (!local) throw new Error(PROSE.quantumProcessingToolboxesRepository_s123)
    if (!Array.isArray(args.answers)) { const requests = createWatchRequests(local, (args.contracts ?? {}) as Record<string, string[]>, args.via === 'mcp' ? 'mcp' : 'rest'); return { phase: 'requests' as const, requests: requests.length, requestList: requests } }
    const w = getWatch(local, args.answers as Answer[])
    return { phase: 'watch' as const, branches: w.branches.local, tags: w.tags.local, releases: w.releases.count ?? -1, leads: w.leads.length, refusals: w.refusals.length, watch: w, page: getWatchPage(w, stamp()) }
  },
  widget: flowWidget,
})

const LOCAL = TABLES.LOCAL as unknown as Local
const ANSWERS = TABLES.ANSWERS as unknown as Answer[]

export const REPOSITORY: Toolbox = {
  name: 'repository',
  idea: PROSE.quantumProcessingToolboxesRepository_idea124,
  tools: [repository],
  examples: [
    { id: 'repository-stable', tool: 'repository', theorem: 'textbook_capacity_conserved', arguments: { stable: {}, files: { 'src/quantum/processing/pure.ts': 'export const at = () => Date.now()' } }, shows: PROSE.quantumProcessingToolboxesRepository_showsStable, expect: (s) => (s.phase === 'stable' && s.stable === false && s.release === 'refused' && s.capacity.holds === true && s.entropy.leads === 1 && s.entropy.byKind.clock === 1 ? null : JSON.stringify(s.entropy)) },
    { id: 'repository-deployed-plan', tool: 'repository', theorem: 'textbook_shards_cover', arguments: { deployed: {} }, shows: PROSE.quantumProcessingToolboxesRepository_showsDeployed, expect: (s) => (s.phase === 'requests' && s.requests === 11 && s.requestList.filter((q: { kind: string }) => q.kind === 'audit').length === 8 ? null : String(s.requests)) },
    { id: 'repository-smoke-plan', tool: 'repository', theorem: 'Config.deployed_probes_cover', arguments: { smoke: {} }, shows: PROSE.quantumProcessingToolboxesRepository_showsSmoke, expect: (s) => (s.phase === 'requests' && s.hosts === 2 && s.requests === 14 && s.requestList.every((q: { url: string }) => q.url.startsWith('https://')) ? null : String(s.requests)) },
    { id: 'repository-watch', tool: 'repository', theorem: 'textbook_repository_watch_leads', arguments: { local: LOCAL, answers: ANSWERS }, shows: PROSE.quantumProcessingToolboxesRepository_shows125, expect: (s) => (s.phase === 'watch' && s.leads === 14 && s.watch.npm.behind === true && s.watch.runs.red.join() === 'publish' && s.watch.workflows.onlyRemote.join() === 'publish.yml,codeql.yml' && s.watch.tags.mismatch.join() === 'v1.4.0' && s.watch.releases.withoutTag.join() === 'v0.9.0' && s.watch.zenodo.withoutRelease.join() === '1.1.1' ? null : `${s.phase} ${s.leads} leads: ${s.watch?.leads.map((l: { id: string }) => l.id).join(', ')}`) },
  ],
  skill: {
    instructions: PROSE.quantumProcessingToolboxesRepository_instructions126,
    directions: [PROSE.quantumProcessingToolboxesRepository_s127, PROSE.quantumProcessingToolboxesRepository_s128, PROSE.quantumProcessingToolboxesRepository_s129],
    selftest: () => {
      const { check, done } = createChecks()
      const va = recordViolation('automated', 'automated', 'drifted: docs/mcp.md'), vb = recordViolation('automated', 'automated', 'drifted: docs/mcp.md'), unknownKind = (() => { try { recordViolation('free-text', 'x', 'y'); return false } catch { return true } })()
      check('repository:violation-addressed', va.address === vb.address && recordViolation('automated', 'automated', 'drifted: docs/api.md').address !== va.address && unknownKind && va.fallback.length > 0, PROSE.quantumProcessingToolboxesRepository_s130)
      const reqs = createWatchRequests(LOCAL, { 'api.github.com': ['/repos/{owner}/{repo}/branches', '/repos/{owner}/{repo}/tags', '/repos/{owner}/{repo}/releases'] })
      check('repository:requests', reqs.length === 8 && reqs.filter((r) => r.contracted === 'yes').length === 3 && reqs.some((r) => r.purpose === 'zenodo') && reqs.some((r) => r.purpose === 'npm') && reqs.some((r) => r.purpose === 'runs') && reqs.some((r) => r.purpose === 'workflows'), `${reqs.length} requests, ${reqs.filter((r) => r.contracted === 'yes').length} inside GitHub's contract`)
      const fc = forecastTimes([1200, 1200, 1200, 1200]), fs = forecastTimes([100, 300, 100, 300, 100, 300], { period: 2 })
      check('repository:forecast-exact', fc?.point === 1200 && fc.level === '1200000/1000' && fc.interval?.join() === '1200,1200' && fs?.point === 100 && fs.seasonal?.index.join() === '-100,100' && forecastTimes([]) === null, PROSE.quantumProcessingToolboxesRepository_s131)
      const renameDiff = (a: string, b: string) => `+++ b/src/quantum/x.ts\n-export const foo = (n: number) => bar(n)\n-export const bar = (n: number) => n\n+export const ${a} = (n: number) => ${b}(n)\n+export const ${b} = (n: number) => n\n+export const fresh = () => 1\n`
      const held: Rename[] = [{ file: 'src/quantum/x.ts', from: 'foo', to: 'readFoo', rest: uuid(' = (n: number) => bar(n)') }, { file: 'src/quantum/x.ts', from: 'bar', to: 'readBar', rest: uuid(' = (n: number) => n') }]
      const rn = getStaged(renameDiff('readFoo', 'readBar'), [], held).proven, unheld = getStaged(renameDiff('readFoo', 'readBar')).proven, forged = getStaged(renameDiff('readFoo', 'readBar'), [], [{ ...held[0]!, rest: uuid('x') }, held[1]!]).renames
      const only = getStaged(renameDiff('readFoo', 'readBar').split('\n').filter((l) => !l.includes('fresh')).join('\n'), [], held).folded
      const waived = (roles: { name: string }[], branch: string) => decideWorkflow('commit-msg', { message: 'x', branch, waivers: [{ rule: 'described', by: 'u1', reason: 'a draft' }] }, roles)
      const [byTenantAdmin, byMachine] = [waived([{ name: 'tenant-admin' }], 'dev/x'), waived([{ name: 'machine' }], 'dev/x')]
      const entry = (path: string, body: string, parents?: string[]) => decideWorkflow('pre-commit', { staged: { diff: `diff --git a/${path} b/${path}\nnew file mode 100644\n--- /dev/null\n+++ b/${path}\n@@ -0,0 +1 @@\n+${body}\n`, ...(parents ? { parents } : {}) } }).rules.find((r) => r.rule === 'one-script')?.holds
      check('repository:one-script', entry('scripts/another.ts', 'console.log(1)') === false && entry('src/quantum/processing/cli.ts', 'if (process.argv[1]) run()') === false && entry('src/quantum/processing/pure.ts', 'export const x = 1') === true && entry(MACHINE_RUNNER, 'if (process.argv[1]) run()') === true && entry('scripts/oneText.ts', 'console.log(1)', ['scripts/oneText.ts']) === true && entry('scripts/another.ts', 'console.log(1)', ['scripts/oneText.ts']) === false, proseFill(PROSE.quantumProcessingToolboxesRepository_oneScriptHolds, MACHINE_RUNNER))
      const grown = (calls?: WorkflowFacts['calls']) => decideWorkflow('pre-commit', { folded: { added: 2, removed: 1 }, calls }).rules.find((r) => r.rule === 'folded')?.holds
      check('repository:growth-once-utilised', grown({ asked: 3, readMs: 12, seconds: 0 }) === true && grown({ asked: 3, readMs: 1200, seconds: 1 }) === false && grown({ asked: 0, readMs: 0, seconds: 0 }) === false && grown() === null, PROSE.quantumProcessingToolboxesRepository_grows)
      const signed = (tail: string) => decideWorkflow('commit-msg', { message: ['Add a door', '', 'a body', '', tail].join('\n') })
      check('repository:no-co-author', !signed('Co-Authored-By: x <x@x.x>').allowed && !signed('Generated with [Claude Code](x)').allowed && signed('Refs: 1').allowed && signed(PROSE.quantumProcessingToolboxesRepository_noCoAuthor).allowed, PROSE.quantumProcessingToolboxesRepository_noCoAuthor)
      check('repository:waiver-by-abilities', byTenantAdmin.allowed && byTenantAdmin.rules.find((r) => r.rule === 'described')?.holds === true && !byMachine.allowed && byMachine.violated.includes('described'), PROSE.quantumProcessingToolboxesRepository_s132)
      check('repository:rename-is-no-new-export', rn.news.join() === 'fresh' && rn.unproven.join() === 'fresh' && only.added === only.removed && unheld.news.length === 3 && forged.unpaired.join() === 'src/quantum/x.ts:foo→readFoo', proseFill(PROSE.quantumProcessingToolboxesRepository_s133, rn.news.join()))
      check('repository:no-remote', createWatchRequests({ ...LOCAL, remote: null, conceptDoi: null, pkg: null }).length === 0 && getOwnerRepo('git@github.com:uuidna/qpu.git')?.repo === 'qpu', PROSE.quantumProcessingToolboxesRepository_s134)
      const penaltyAbilities = [{ role: 'readability', can: ['read', 'clear'], subject: 'penalties', where: { rule: { equals: 'gts-style' } } }]
      const clrPen = (role: string, rule: string) => clearPenalty({ rule, kind: 'dirty-code', cleared: true, by: 'u1', roles: [{ name: role }], abilities: penaltyAbilities })
      const clearedPen = clrPen('readability', 'gts-style'), refusedRulePen = clrPen('readability', 'aip-design'), refusedRolePen = clrPen('author', 'gts-style')
      check('repository:clear-by-abilities', clearedPen.authorised === true && clearedPen.kind === 'clearing' && refusedRulePen.authorised === false && refusedRulePen.kind === 'penalty' && refusedRolePen.authorised === false && refusedRolePen.kind === 'penalty', 'clear ' + clearedPen.kind + '/' + refusedRulePen.kind + '/' + refusedRolePen.kind)
      const w = getWatch(LOCAL, ANSWERS)
      const ids = w.leads.map((l) => l.id)
      check('repository:leads', ids.includes('branch-only-local-rebuild-phase-1') && ids.includes('branch-only-remote-clean') && ids.includes('tag-only-local-waves-complete') && ids.includes('tag-only-remote-v1-0-1') && ids.includes('tag-moved-v1-4-0') && ids.includes('release-without-tag-v0-9-0') && ids.includes('version-without-release-v1-4-0') && ids.includes('zenodo-without-release-1-1-1') && ids.includes('workspace-qpu-2') && ids.includes('npm-behind-1-0-1') && ids.includes('workflow-red-publish') && ids.includes('workflow-only-remote-publish-yml') && !ids.some((i) => i.startsWith('version-without-tag')), ids.join(', '))
      const offline = getWatch(LOCAL, [])
      check('repository:offline', offline.branches.remote === null && offline.leads.length === 1 && offline.leads[0]!.id === 'workspace-qpu-2' && offline.refusals.length === 0, PROSE.quantumProcessingToolboxesRepository_s135)
      const refused = getWatch(LOCAL, [{ ...ANSWERS[0]!, status: 403, text: 'rate limited' }])
      check('repository:refusal', refused.refusals.length === 1 && refused.branches.remote === null, PROSE.quantumProcessingToolboxesRepository_s136)
      check('repository:page', getWatchPage(w, '2026-01-01').includes('| tags | 3 | 3 | 1 | waves-complete | v1.0.1 |'), PROSE.quantumProcessingToolboxesRepository_s137)
            {
        const viaMcp = createWatchRequests(LOCAL, {}, 'mcp')
        const stream = (v: unknown) => 'event: message\ndata: ' + JSON.stringify({ jsonrpc: '2.0', id: 1, result: { content: [{ type: 'text', text: JSON.stringify(v) }] } }) + '\n\n'
        const mcpAnswers: Answer[] = [
          { ...viaMcp[0]!, status: 200, text: stream([{ name: 'main', commit: { sha: '1111' } }, { name: 'rebuild/phase-1', commit: { sha: '2222' } }]) } as Answer,
          { ...viaMcp[1]!, status: 200, text: stream([{ name: 'v1.4.0', commit: { sha: '4444' } }]) } as Answer,
          { ...viaMcp[2]!, status: 200, text: stream([{ tag_name: 'v1.4.0', name: 'v1.4.0', draft: false, prerelease: false, published_at: '2026-10-01T00:00:00Z' }]) } as Answer,
        ]
        const wm = getWatch(LOCAL, mcpAnswers)
        check('repository:github-mcp-doors', viaMcp.filter((r) => r.via === 'mcp').length === 3 && viaMcp.every((r) => r.via !== 'mcp' || (r.method === 'POST' && (r.body as { params: { name: string } }).params.name.startsWith('list_'))) && wm.branches.remote === 2 && wm.tags.remote === 1 && wm.releases.count === 1, proseFill(PROSE.quantumProcessingToolboxesRepository_s138, viaMcp.filter((r) => r.via === 'mcp').map((r) => (r.body as { params: { name: string } }).params.name).join(', '), wm.branches.remote, wm.tags.remote, wm.releases.count))
      }
      return done()
    },
  },
}
