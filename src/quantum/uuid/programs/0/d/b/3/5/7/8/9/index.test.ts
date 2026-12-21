import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { EOL, availableParallelism, tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { answeredFrom, assertStepPathContained, chainVerdict, classifyReapCandidate, hexbitWaveLanes, lanesNow, persistTimeoutForensics, resumeAction, runNext, sealAnswer, sealedAnswer, stagedOf, stageWritten, swapUsageBytes, takeGenerated, unlinkedOnDisk, validateStepChildArtifacts, writtenState } from './index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { seal, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import unreal from "../../../../../../../../5/3/9/1/9/c/9/f/index.ts"
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the runner's lanes, read from node:os now, lie between one and the cores, as Supremacy.lanes_pos and Supremacy.lanes_le_cores prove. */
test("the runner's lanes, read from node:os now, lie between one and the cores, as Supremacy.lanes_pos and Supremacy.lanes_le_cores prove", () => {
  const lanes = lanesNow(), cores = availableParallelism()
  assert.ok(Number.isInteger(lanes))
  assert.ok(lanes >= 1, `lanes ${lanes} below one`)
  assert.ok(lanes <= cores, `lanes ${lanes} above the ${cores} cores`)
  // the load leaves no more lanes than the cores it leaves idle: a load that fills every core runs one lane
  for (const load of [0, cores - 1, cores, 4 * cores]) assert.ok(lanesNow(load) >= 1 && lanesNow(load) <= Math.max(1, cores - Math.floor(load)), `load ${load}`)
  for (const key of ['Supremacy.lanes_pos', 'Supremacy.lanes_le_cores']) assert.ok(THEOREMS.some((t) => t.key === key), `${key} is in the kernel index`)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a command a step runs answers with its stdout, and with its stderr only where it failed and answered nothing. */
test('a command a step runs answers with its stdout, and with its stderr only where it failed and answered nothing', () => {
  const step = (script: string) => spawnSync(process.execPath, [fileURLToPath(new URL('./index.ts', import.meta.url)), 'step', 'audit', JSON.stringify({ dead: { output: { $run: { cmd: process.execPath, args: ['-e', script] } } } })], { encoding: 'utf8' }).stdout
  const said = (out: string) => JSON.parse(/^answered (.+)$/m.exec(out)?.[1] ?? 'null') as { findings: number; errors: number; holds: boolean } | null
  // the compiler's one finding, with the warning npm writes for a config key it does not know: the report holds
  const warned = said(step("process.stdout.write(\"a.ts(1,10): error TS6133: 'b' is declared but its value is never read.\\n\"); process.stderr.write('npm warn Unknown project config\\n')"))
  assert.deepEqual([warned?.findings, warned?.errors, warned?.holds], [1, 0, true])
  // a compiler that crashed answers nothing on stdout: its stderr is the report, and it does not hold
  assert.equal(said(step("process.stderr.write('RangeError: Maximum call stack size exceeded\\n'); process.exit(1)"))?.holds, false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a step run on the staged tree decides by the index alone, an unstaged change in the same file deciding nothing, and what it stages reaches the working tree only where no unstaged edit stood. */
test('a step run on the staged tree decides by the index alone, an unstaged change in the same file deciding nothing, and what it stages reaches the working tree only where no unstaged edit stood', () => {
  const runner = fileURLToPath(new URL('./index.ts', import.meta.url))
  const repo = mkdtempSync(join(tmpdir(), 'qpu-staged-test-')), tools = mkdtempSync(join(tmpdir(), 'qpu-staged-step-'))
  const { GIT_DIR: _d, GIT_INDEX_FILE: _i, GIT_WORK_TREE: _w, ...env } = process.env
  const git = (...a: string[]) => execFileSync('git', a, { cwd: repo, env, encoding: 'utf8' })
  try {
    git('init', '-q'); git('config', 'user.email', 'step@example.invalid'); git('config', 'user.name', 'step'); git('config', 'commit.gpgsign', 'false')
    for (const [f, t] of [['gate.txt', 'green\n'], ['gen.txt', 'old\n'], ['kept.txt', 'old\n']]) writeFileSync(join(repo, f!), t!)
    git('add', '.'); git('commit', '-q', '-m', 'first')
    // the step: green exactly when gate.txt reads green; it writes and stages two outputs, and says where it ran
    const step = join(tools, 'step.mjs')
    writeFileSync(step, [
      "import { readFileSync, writeFileSync } from 'node:fs'",
      "import { execFileSync } from 'node:child_process'",
      "console.log('AT ' + process.cwd())",
      "writeFileSync('gen.txt', 'new\\n'); writeFileSync('kept.txt', 'generated\\n')",
      "execFileSync('git', ['add', '--', 'gen.txt', 'kept.txt'])",
      "process.exit(readFileSync('gate.txt', 'utf8') === 'green\\n' ? 0 : 1)",
    ].join('\n'))
    const run = () => { const r = spawnSync(process.execPath, [runner, 'staged', process.execPath, step], { cwd: repo, env, encoding: 'utf8' }); return { status: r.status, at: /AT (.+)/.exec(r.stdout)?.[1] ?? null, out: r.stdout + r.stderr } }

    // staged green, unstaged red: the index decides, green
    writeFileSync(join(repo, 'gate.txt'), 'red\n'); writeFileSync(join(repo, 'kept.txt'), 'mine\n')
    const green = run()
    assert.equal(green.status, 0, green.out)
    assert.ok(green.at && green.at !== repo && !existsSync(green.at), `the step ran in a checkout of its own, removed after: ${green.at}`)
    assert.equal(readFileSync(join(repo, 'gate.txt'), 'utf8'), 'red\n', 'the unstaged change is left as it was')
    assert.equal(git('show', ':gen.txt'), 'new\n'); assert.equal(readFileSync(join(repo, 'gen.txt'), 'utf8'), 'new\n', 'a staged output reaches a file with no unstaged edit')
    assert.equal(git('show', ':kept.txt'), 'generated\n'); assert.equal(readFileSync(join(repo, 'kept.txt'), 'utf8'), 'mine\n', 'an unstaged edit is never overwritten')

    // staged red, unstaged green: the index decides, red
    writeFileSync(join(repo, 'gate.txt'), 'red\n'); git('add', 'gate.txt'); writeFileSync(join(repo, 'gate.txt'), 'green\n')
    const red = run()
    assert.equal(red.status, 1, red.out)
    assert.equal(readFileSync(join(repo, 'gate.txt'), 'utf8'), 'green\n')
  } finally { rmSync(repo, { recursive: true, force: true }); rmSync(tools, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the tree holds none of the fakes the table names, and an entropy typed as a number is found where it is written. */
test('the tree holds none of the fakes the table names, and an entropy typed as a number is found where it is written', () => {
  const runner = fileURLToPath(new URL('./index.ts', import.meta.url)), root = fileURLToPath(new URL('../../../../../../../../../../../..', import.meta.url))
  const { GIT_DIR: _d, GIT_INDEX_FILE: _i, GIT_WORK_TREE: _w, ...env } = process.env
  const fakes = (cwd: string) => { const r = spawnSync(process.execPath, [runner, 'fakes'], { cwd, env, encoding: 'utf8' }); return { status: r.status, lines: r.stdout.split('\n').filter(Boolean), err: r.stderr } }
  const here = fakes(root)
  assert.deepEqual(here.lines, [])
  assert.equal(here.status, 0, here.err)
  const name = 'an entropy typed as a number'
  assert.ok(TABLES.FAKES.some((k) => k.fake === name))
  // a tree of its own with the fake written in it; the word and the number are joined here so this file holds no such line
  const repo = mkdtempSync(join(tmpdir(), 'qpu-fakes-test-'))
  try {
    const git = (...a: string[]) => execFileSync('git', a, { cwd: repo, env, encoding: 'utf8' })
    git('init', '-q'); mkdirSync(join(repo, 'src'))
    writeFileSync(join(repo, 'src', 'typed.ts'), `export const answer = { ${['entropy', ': 0'].join('')} }\n`)
    writeFileSync(join(repo, 'src', 'measured.ts'), `export const answer = (text: string) => ({ ${['entropy', ': text.length'].join('')} })\n`)
    git('add', '.')
    const there = fakes(repo)
    assert.equal(there.status, 1, there.err)
    assert.deepEqual(there.lines.map((l) => l.split(':').slice(0, 2).join(':')), [`${name}: src/typed.ts`])
  } finally { rmSync(repo, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a step run on the staged tree is handed none of git's own variables, so a tool with repositories of its own reads its own, and the index is named to it. */
test("a step run on the staged tree is handed none of git's own variables, so a tool with repositories of its own reads its own, and the index is named to it", () => {
  const runner = fileURLToPath(new URL('./index.ts', import.meta.url))
  const repo = mkdtempSync(join(tmpdir(), 'qpu-staged-env-')), tools = mkdtempSync(join(tmpdir(), 'qpu-staged-envstep-'))
  const { GIT_DIR: _d, GIT_INDEX_FILE: _i, GIT_WORK_TREE: _w, ...env } = process.env
  const git = (...a: string[]) => execFileSync('git', a, { cwd: repo, env, encoding: 'utf8' })
  try {
    git('init', '-q'); git('config', 'user.email', '[email]'); git('config', 'user.name', 'step'); git('config', 'commit.gpgsign', 'false')
    writeFileSync(join(repo, 'a.txt'), 'a\n'); git('add', '.'); git('commit', '-q', '-m', 'first')
    // another repository beside it, as a package manager keeps
    const other = join(tools, 'package'), remote = 'https://example.invalid/package'
    mkdirSync(other); execFileSync('git', ['init', '-q'], { cwd: other, env }); execFileSync('git', ['remote', 'add', 'origin', remote], { cwd: other, env })
    const step = join(tools, 'step.mjs')
    writeFileSync(step, [
      "import { execFileSync } from 'node:child_process'",
      "const git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8' }).trim()",
      "const e = process.env",
      "console.log('SEEN ' + JSON.stringify({ dir: e.GIT_DIR ?? null, index: e.GIT_INDEX_FILE ?? null, tree: e.GIT_WORK_TREE ?? null, named: e.QPU_STAGED_INDEX ?? null, own: git(process.cwd(), 'rev-parse', '--absolute-git-dir'), other: git(process.argv[2], 'remote', 'get-url', 'origin') }))",
    ].join('\n'))
    // as git runs a hook in a linked worktree: its directory and its index are both named
    const gitDir = git('rev-parse', '--absolute-git-dir').trim(), index = join(gitDir, 'index')
    const r = spawnSync(process.execPath, [runner, 'staged', process.execPath, step, other], { cwd: repo, env: { ...env, GIT_DIR: gitDir, GIT_INDEX_FILE: index }, encoding: 'utf8' })
    assert.equal(r.status, 0, r.stdout + r.stderr)
    assert.deepEqual(JSON.parse(/SEEN (.+)/.exec(r.stdout)![1]!), { dir: null, index: null, tree: null, named: index, own: gitDir, other: remote })
  } finally { rmSync(repo, { recursive: true, force: true }); rmSync(tools, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the work once done by hand is the door's: settle, sync, ratchet and intake are actions the runner itself answers, and an intake names each content once and each command by the action that covers it. */
test('the work once done by hand is the door\'s: settle, sync, ratchet and intake are actions the runner itself answers, and an intake names each content once and each command by the action that covers it', () => {
  const rows = TABLES.MACHINE_ROWS as readonly { id: string; kind: string; cmd?: string; args: readonly string[] }[]
  for (const id of ['settle', 'sync', 'ratchet', 'intake']) assert.deepEqual(rows.filter((r) => r.id === id).map((r) => [r.cmd, ...r.args]), [['node', 'src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts', id]], id)
  const runner = fileURLToPath(new URL('./index.ts', import.meta.url)), dir = mkdtempSync(join(tmpdir(), 'qpu-intake-'))
  try {
    mkdirSync(join(dir, 'work'))
    writeFileSync(join(dir, 'work', 'a.txt'), 'one content')
    writeFileSync(join(dir, 'work', 'b.txt'), 'one content')
    writeFileSync(join(dir, 'work', 'run.py'), "subprocess.run(['git', 'status'])\nsubprocess.run(['node', '.wrangler/mcp.mjs', 'seal', '{}'])\nsubprocess.run(['git', 'mv', 'a', 'b'])\n")
    const out = spawnSync(process.execPath, [runner, 'intake', 'work'], { cwd: dir, encoding: 'utf8' })
    assert.equal(out.status, 0, out.stderr)
    const answer = JSON.parse(out.stdout.trim().split('\n').pop()!)
    assert.deepEqual([answer.phase, answer.roots, answer.files, answer.distinct, answer.repeatedBytes, answer.ofTree], ['intake', 1, 3, 2, 'one content'.length, 0])
    assert.deepEqual(answer.doors, { seal: 1 })
    assert.deepEqual(answer.direct, [{ command: 'git mv', uses: 1, action: null }, { command: 'git status', uses: 1, action: 'status' }])
    // the merge is the seal door's root over the distinct digests in order, and the list stays beside the tree that asked
    const list = JSON.parse(readFileSync(join(dir, '.qpu', 'intake', `${answer.handle}.json`), 'utf8')).list as { path: string; sha256: string }[]
    assert.deepEqual(list.map((f) => f.path), ['0/a.txt', '0/b.txt', '0/run.py'])
    const leaves = [...new Set(list.map((f) => f.sha256))].sort()
    assert.equal(call('seal', { merkle: { leaves, hex: true } }).result!.structuredContent.root, answer.root)
    assert.equal(JSON.stringify(answer).includes(dir), false)
    // with no directory named there is nothing to take in
    assert.equal(spawnSync(process.execPath, [runner, 'intake'], { cwd: dir, encoding: 'utf8', env: { ...process.env, QPU_SCRATCH: '' } }).status, 1)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: each test file a package script names is a step of its own kept under the address of the files it reads, so a test whose reads did not change reads its receipt in 0 seconds and only a test whose reads changed computes, a red one never kept. */
test('each test file a package script names is a step of its own kept under the address of the files it reads, so a test whose reads did not change reads its receipt in 0 seconds and only a test whose reads changed computes, a red one never kept', async () => {
  const repo = mkdtempSync(join(tmpdir(), 'qpu-kept-test-'))
  const { GIT_DIR: _d, GIT_INDEX_FILE: _i, GIT_WORK_TREE: _w, ...env } = process.env
  const git = (...a: string[]) => execFileSync('git', a, { cwd: repo, env, encoding: 'utf8' })
  const files: Record<string, string> = {
    'package.json': JSON.stringify({ type: 'module', scripts: { test: 'node --test "t/**/*_test.ts"' } }),
    'a.ts': 'export const a = 1\n',
    'b.ts': "import { readFileSync } from 'node:fs'\nexport const b = () => readFileSync('data/b.txt', 'utf8').trim()\n",
    'data/b.txt': 'two\n',
    'loose.txt': 'read by no test\n',
    't/a_test.ts': "import { test } from 'node:test'\nimport assert from 'node:assert/strict'\nimport { a } from '../a.ts'\ntest('a', () => assert.equal(a, 1))\n",
    't/b_test.ts': "import { test } from 'node:test'\nimport assert from 'node:assert/strict'\nimport { b } from '../b.ts'\ntest('b', () => assert.equal(b(), 'two'))\n",
    // c lists a directory, so it reads what no literal names: the whole tree
    'c.ts': "import { readdirSync } from 'node:fs'\nexport const c = () => readdirSync('.').length > 0\n",
    't/c_test.ts': "import { test } from 'node:test'\nimport assert from 'node:assert/strict'\nimport { c } from '../c.ts'\ntest('c', () => assert.ok(c()))\n",
    'README.md': 'text\n<!-- hardware -->\nissued 1\n',
    '.gitignore': '.qpu/\n',
  }
  const write = (f: string, t: string) => { mkdirSync(join(repo, f, '..'), { recursive: true }); writeFileSync(join(repo, f), t) }
  const run = async () => {
    // a test process this test starts runs as a test of its own, not as a child reporting to this runner
    const context = process.env.NODE_TEST_CONTEXT; delete process.env.NODE_TEST_CONTEXT
    const lines: string[] = [], r = await runNext({ cwd: repo, only: ['test'], onLine: (l) => lines.push(l) }).finally(() => { if (context !== undefined) process.env.NODE_TEST_CONTEXT = context })
    // the run's own receipt outlives the console: kept in the store the tree and its copies share, under the address of its text (uuidna/qpu#251)
    assert.equal(uuid(readFileSync(join(repo, '.qpu', 'runs', `${r.run}.json`), 'utf8')), r.run, 'the run receipt is kept under the address of its text')
    const state = (name: string) => { const s = r.steps.filter((x) => x.name === name).pop(); return !s ? 'absent' : s.status !== 'green' ? s.status : lines.some((l) => l.startsWith(`✓ ${name} (receipt `)) ? 'kept' : 'computed' }
    return { a: state('test:t/a_test.ts'), b: state('test:t/b_test.ts'), c: state('test:t/c_test.ts'), whole: state('test') }
  }
  try {
    git('init', '-q'); git('config', 'user.email', 'kept@example.invalid'); git('config', 'user.name', 'kept'); git('config', 'commit.gpgsign', 'false')
    for (const [f, t] of Object.entries(files)) write(f, t)
    git('add', '.'); git('commit', '-q', '-m', 'first')
    assert.deepEqual(await run(), { a: 'computed', b: 'computed', c: 'computed', whole: 'absent' }, 'the script is one step for each test file, each computed once')
    assert.deepEqual(await run(), { a: 'kept', b: 'kept', c: 'kept', whole: 'absent' }, 'nothing read changed: every step reads its receipt')
    // a record the commit's own stage step writes is read by no test that does not name it, even one that lists the tree
    write('README.md', 'other text\n<!-- hardware -->\nissued 2\n')
    assert.deepEqual(await run(), { a: 'kept', b: 'kept', c: 'kept', whole: 'absent' }, 'the stage step wrote its record again: no test that does not name it computes')
    write('loose.txt', 'still read by no test\n')
    assert.deepEqual(await run(), { a: 'kept', b: 'kept', c: 'computed', whole: 'absent' }, 'a file no literal names changes no address but that of a test which lists the tree')
    write('data/b.txt', 'three\n')
    assert.deepEqual(await run(), { a: 'kept', b: 'red', c: 'computed', whole: 'absent' }, 'the data b reads by a literal path changed: b computes and is red, a reads its receipt')
    assert.deepEqual(await run(), { a: 'kept', b: 'red', c: 'kept', whole: 'absent' }, 'a red step is never kept: it computes again')
    write('data/b.txt', 'two\n')
    assert.deepEqual(await run(), { a: 'kept', b: 'kept', c: 'kept', whole: 'absent' }, 'back to the green content: its receipt is read again')
  } finally { rmSync(repo, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a run of next leaves the context a hook was handed as it found it, so the hook before a push reads a push started by hand as carrying none and the commit's own as the commit's. */
test("a run of next leaves the context a hook was handed as it found it, so the hook before a push reads a push started by hand as carrying none and the commit's own as the commit's", async () => {
  const repo = mkdtempSync(join(tmpdir(), 'qpu-context-test-'))
  const { GIT_DIR: _d, GIT_INDEX_FILE: _i, GIT_WORK_TREE: _w, ...env } = process.env
  const git = (...a: string[]) => execFileSync('git', a, { cwd: repo, env, encoding: 'utf8' })
  const files: Record<string, string> = {
    'package.json': JSON.stringify({ type: 'module', scripts: { test: 'node --test "t/**/*_test.ts"' } }),
    'a.ts': 'export const a = 1\n',
    't/a_test.ts': "import { test } from 'node:test'\nimport assert from 'node:assert/strict'\nimport { a } from '../a.ts'\ntest('a', () => assert.equal(a, 1))\n",
    'README.md': 'text\n<!-- hardware -->\nissued 1\n',
    '.gitignore': '.qpu/\n',
  }
  // the context this test's own process was handed, and the test context a child test must not report to, are put back as they were
  const handed = process.env.QPU_CONTEXT, context = process.env.NODE_TEST_CONTEXT
  const run = async (given: string | undefined) => {
    if (given === undefined) delete process.env.QPU_CONTEXT; else process.env.QPU_CONTEXT = given
    const r = await runNext({ cwd: repo, only: ['test'] })
    return { red: r.red, ran: r.steps.some((s) => s.status === 'green'), left: process.env.QPU_CONTEXT }
  }
  try {
    delete process.env.NODE_TEST_CONTEXT
    git('init', '-q'); git('config', 'user.email', 'context@example.invalid'); git('config', 'user.name', 'context'); git('config', 'commit.gpgsign', 'false')
    for (const [f, t] of Object.entries(files)) { mkdirSync(join(repo, f, '..'), { recursive: true }); writeFileSync(join(repo, f), t) }
    git('add', '.'); git('commit', '-q', '-m', 'first')
    assert.deepEqual(await run(undefined), { red: 0, ran: true, left: undefined }, 'a push started by hand carries no context, and a green step of the gate hands it none')
    const given = uuid("the commit's context")
    assert.deepEqual(await run(given), { red: 0, ran: true, left: given }, "the commit's context is the one the hook was handed, not a step's receipt")
  } finally {
    if (handed === undefined) delete process.env.QPU_CONTEXT; else process.env.QPU_CONTEXT = handed
    if (context !== undefined) process.env.NODE_TEST_CONTEXT = context
    rmSync(repo, { recursive: true, force: true })
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a failure's FIX lines are read as door calls only, each once, and nothing else is taken as a fix. */
test("a failure's FIX lines are read as door calls only, each once, and nothing else is taken as a fix", async () => {
  const { fixesIn } = await import('./index.ts')
  const out = [
    'not ok 1 - the table is stale; fix it: FIX {"tool":"textbook","arguments":{"scripts":{"kernelBindings":true}}}',
    'again: FIX {"tool":"textbook","arguments":{"scripts":{"kernelBindings":true}}}',
    'FIX {"tool":"rm -rf /","arguments":{}}',
    'FIX {"cmd":"sh","args":["-c","echo"]}',
    'FIX {"tool":"textbook"}',
    'FIX {not json}',
  ].join('\n')
  assert.deepEqual(fixesIn(out), [{ tool: 'textbook', arguments: { scripts: { kernelBindings: true } } }])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the files a run writes are read off the tree whatever their format, new ones included, and an untouched edit is not among them. */
test('the files a run writes are read off the tree whatever their format, new ones included, and an untouched edit is not among them', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'qpu-tree-'))
  try {
    const g = (...a: string[]) => execFileSync('git', a, { cwd: dir, env: { ...process.env, GIT_DIR: undefined, GIT_INDEX_FILE: undefined, GIT_WORK_TREE: undefined } })
    g('init', '-q'); writeFileSync(join(dir, 'Config.tex'), 'a\n'); writeFileSync(join(dir, 'kept.md'), 'a\n'); g('add', '.'); g('-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-qm', 'base')
    writeFileSync(join(dir, 'kept.md'), 'hand edit\n')
    const before = await writtenState(dir)
    writeFileSync(join(dir, 'Config.tex'), 'b\n'); mkdirSync(join(dir, 'skills')); writeFileSync(join(dir, 'skills', 'SKILL.md'), 'new\n')
    const after = await writtenState(dir)
    assert.deepEqual([...after].filter(([p, h]) => before.get(p) !== h).map(([p]) => p).sort(), ['Config.tex', 'skills/SKILL.md'])
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: what the generators wrote is staged after a green run, and after a red one it is staged not and named drifted, so a stale index reads as a stale index. */
test('what the generators wrote is staged after a green run, and after a red one it is staged not and named drifted, so a stale index reads as a stale index', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'qpu-drift-'))
  try {
    const env = { ...process.env, GIT_DIR: undefined, GIT_INDEX_FILE: undefined, GIT_WORK_TREE: undefined }
    const g = async (...a: string[]) => execFileSync('git', a, { cwd: dir, env, encoding: 'utf8' }).trim()
    await g('init', '-q'); writeFileSync(join(dir, 'table.ts'), '// GENERATED by lake run index\nexport const t = 1\n'); writeFileSync(join(dir, 'Config.tex'), 'a\n'); writeFileSync(join(dir, 'kept.md'), 'a\n')
    await g('add', '.'); await g('-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-qm', 'base')
    // a hand edit stands before the run; the run rewrites the table (its head names its generator) and a file with no header
    writeFileSync(join(dir, 'kept.md'), 'hand edit\n')
    const before = await writtenState(dir)
    writeFileSync(join(dir, 'table.ts'), '// GENERATED by lake run index\nexport const t = 2\n'); writeFileSync(join(dir, 'Config.tex'), 'b\n')
    // red: nothing is staged, and each regenerated file is named as one the index holds stale (uuidna/qpu#252)
    assert.deepEqual(await stageWritten(g, dir, before, [], true), { drifted: ['table.ts', 'Config.tex'], staged: [] })
    assert.equal(await g('diff', '--cached', '--name-only'), '')
    // green: the same files are staged with the commit, and the hand edit is left as it stands
    assert.deepEqual(await stageWritten(g, dir, before, [], false), { drifted: [], staged: ['table.ts', 'Config.tex'] })
    assert.deepEqual((await g('diff', '--cached', '--name-only')).split('\n').sort(), ['Config.tex', 'table.ts'])
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a merge counts as its own only the code neither parent holds, so a catch-up adds nothing and an edit made in it is read. */
test('a merge counts as its own only the code neither parent holds, so a catch-up adds nothing and an edit made in it is read', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'qpu-merged-'))
  try {
    const env = { ...process.env, GIT_DIR: undefined, GIT_INDEX_FILE: undefined, GIT_WORK_TREE: undefined }
    const git = async (...a: string[]) => execFileSync('git', ['-c', 'user.email=t@t', '-c', 'user.name=t', '-c', 'commit.gpgsign=false', ...a], { cwd: dir, env, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
    const put = (p: string, s: string) => { mkdirSync(join(dir, 'src'), { recursive: true }); writeFileSync(join(dir, p), s) }
    await git('init', '-q', '-b', 'main'); put('src/a.ts', 'export const a = 1\n'); await git('add', '.'); await git('commit', '-qm', 'base')
    await git('checkout', '-qb', 'topic'); put('src/a.ts', 'export const a = 3\n'); put('src/b.ts', 'export const b = 2\n'); await git('add', '.'); await git('commit', '-qm', 'topic')
    // the catch-up as uuidna/qpu#247 measured it: the base moved after the branch left it, and the base is merged into the branch
    await git('checkout', '-q', 'main'); put('src/d.ts', 'export const d = 5\n'); await git('add', '.'); await git('commit', '-qm', 'main moves')
    await git('checkout', '-q', 'topic'); await git('merge', '-q', '--no-ff', '--no-commit', 'main')
    // the variants: the catch-up as git stages it, the same merge with an edit of its own, and a copy below the hardware mark, generated by any name
    for (const v of [{ path: '', own: [], generated: [] }, { path: 'src/c.ts', own: ['+export const c = 4'], generated: [] }, { path: 'src/c.md', own: ['+<!-- hardware -->', '+export const c = 4'], generated: ['src/c.md'] }]) {
      if (v.path) { put(v.path, v.path.endsWith('.md') ? '<!-- hardware -->\n' : 'export const c = 4\n'); await git('add', '.') }
      const { diff, generated } = await stagedOf(git, ['src'])
      assert.deepEqual(generated, v.generated)
      assert.deepEqual(diff.split('\n').filter((l) => /^\+[^+]/.test(l)), v.own)
    }
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a merge of the base takes each conflicted generated file from the base before the generators run, and leaves a hand-written conflict to its author. */
test('a merge of the base takes each conflicted generated file from the base before the generators run, and leaves a hand-written conflict to its author', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'qpu-conflicted-'))
  try {
    const env = { ...process.env, GIT_DIR: undefined, GIT_INDEX_FILE: undefined, GIT_WORK_TREE: undefined }
    const git = async (...a: string[]) => { const r = spawnSync('git', ['-c', 'user.email=t@t', '-c', 'user.name=t', '-c', 'commit.gpgsign=false', ...a], { cwd: dir, env, encoding: 'utf8' }); return r.stdout.trim() }
    const table = (n: number) => `// GENERATED by lake run index\nexport const RECEIPT_KERNEL = ${n}\n`
    const put = (n: number) => { writeFileSync(join(dir, 'table.ts'), table(n)); writeFileSync(join(dir, 'hand.ts'), `export const h = ${n}\n`) }
    await git('init', '-q', '-b', 'main'); put(1); await git('add', '.'); await git('commit', '-qm', 'base')
    await git('checkout', '-qb', 'topic'); put(2); await git('commit', '-qam', 'topic')
    await git('checkout', '-q', 'main'); put(3); await git('commit', '-qam', 'main moves')
    // the lean-figures catch-up as uuidna/qpu#254 measured it: both sides changed the generated table, and a hand-written file
    await git('checkout', '-q', 'topic'); await git('merge', '-q', '--no-ff', '--no-commit', 'main')
    assert.deepEqual(await takeGenerated(git), { generated: ['table.ts'], hand: ['hand.ts'] })
    // the table is the base's, staged, so the generators read the export the base holds; the hand-written conflict stands for the author
    assert.equal(readFileSync(join(dir, 'table.ts'), 'utf8'), table(3))
    assert.equal(await git('diff', '--name-only', '--diff-filter=U'), 'hand.ts')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a starting session pushes a commit the remote lacks, waits for a push still running, and leaves main alone. */
test('a starting session pushes a commit the remote lacks, waits for a push still running, and leaves main alone', () => {
  assert.equal(resumeAction({ branch: 'claude/x', ahead: 2, running: false }), 'push')
  assert.equal(resumeAction({ branch: 'claude/x', ahead: 2, running: true }), 'running')
  assert.equal(resumeAction({ branch: 'claude/x', ahead: 0, running: false }), 'none')
  assert.equal(resumeAction({ branch: 'main', ahead: 3, running: false }), 'none')
  assert.equal(resumeAction({ branch: '', ahead: 3, running: false }), 'none')
  assert.deepEqual(chainVerdict('noise\n✗ green: red\nhook pre-push: refused\nFIX {"tool":"x"}\nmore'), ['✗ green: red', 'hook pre-push: refused', 'FIX {"tool":"x"}'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the gate after the generators reads the unlinked list from disk, as the run left it. */
test('the gate after the generators reads the unlinked list from disk, as the run left it', async () => {
  const { PROSE_UNLINKED } = await import('../../../../../../../../3/7/2/f/3/1/1/5/index.ts')
  assert.deepEqual(unlinkedOnDisk(process.cwd()), [...PROSE_UNLINKED])
  assert.equal(unlinkedOnDisk(tmpdir()), null)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the fixes a test names are read in time linear in its output, however many FIX openings one line repeats. */
test('the fixes a test names are read in time linear in its output, however many FIX openings one line repeats', async () => {
  const { fixesIn } = await import('./index.ts')
  const t0 = performance.now()
  assert.deepEqual(fixesIn('FIX {{'.repeat(200_000)), [])
  assert.ok(performance.now() - t0 < 1000, 'a hostile line is read once')
  assert.deepEqual(fixesIn('noise\nFIX {"tool":"textbook","arguments":{"a":1}}\nFIX {"tool":"textbook","arguments":{"a":1}}'), [{ tool: 'textbook', arguments: { a: 1 } }])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: retire plans every workspace and changes nothing until it is confirmed; confirmed, it keeps what each one left uncommitted and a head no branch holds on a branch kept/<name>, removes it only once git holds all of it, pushes each branch to its own name and never touches main. */
test('retire plans every workspace and changes nothing until it is confirmed; confirmed, it keeps what each one left uncommitted and a head no branch holds on a branch kept/<name>, removes it only once git holds all of it, pushes each branch to its own name and never touches main', () => {
  const runner = fileURLToPath(new URL('./index.ts', import.meta.url)), dir = mkdtempSync(join(tmpdir(), 'qpu-retire-'))
  // a hook's own git variables (GIT_DIR, GIT_INDEX_FILE) never reach this repository
  const env = { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_'))), GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_AUTHOR_NAME: 'retire', GIT_AUTHOR_EMAIL: 'retire@example.invalid', GIT_COMMITTER_NAME: 'retire', GIT_COMMITTER_EMAIL: 'retire@example.invalid' }
  const git = (cwd: string, ...a: string[]) => execFileSync('git', a, { cwd, env, encoding: 'utf8' }).trim()
  try {
    const origin = join(dir, 'origin.git'), repo = join(dir, 'repo')
    git(dir, 'init', '-q', '--bare', '-b', 'main', origin)
    git(dir, 'init', '-q', '-b', 'main', repo)
    writeFileSync(join(repo, 'a.txt'), 'a')
    git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'one'); git(repo, 'remote', 'add', 'origin', origin); git(repo, 'push', '-q', 'origin', 'main')
    const mainAt = git(origin, 'rev-parse', 'main')
    // clean and pushed; clean and unpushed; left uncommitted; a commit no branch holds
    for (const [name, add] of [['clean', ['-b', 'clean']], ['unpushed', ['-b', 'unpushed']], ['dirty', ['-b', 'dirty']], ['detached', ['--detach']]] as const) {
      git(repo, 'worktree', 'add', '-q', ...add, join(dir, name))
      writeFileSync(join(dir, name, `${name}.txt`), name)
      if (name !== 'dirty') { git(join(dir, name), 'add', '-A'); git(join(dir, name), 'commit', '-q', '-m', name) }
    }
    git(join(dir, 'clean'), 'push', '-q', 'origin', 'clean')
    const run = (...a: string[]) => spawnSync(process.execPath, [runner, 'retire', ...a], { cwd: repo, env, encoding: 'utf8' })
    const plan = run()
    assert.equal(plan.status, 0, plan.stdout + plan.stderr)
    assert.match(plan.stdout, /^clean \(clean, 0 uncommitted\): \[tree\] git worktree remove \S+clean$/m)
    assert.match(plan.stdout, /^dirty \(dirty, 1 uncommitted\): \[workspace\] git switch -c kept\/dirty → \[workspace\] git add -A → \[workspace\] git commit -F -$/m)
    assert.match(plan.stdout, /^detached \(detached, 0 uncommitted\): \[workspace\] git switch -c kept\/detached$/m)
    assert.equal(git(repo, 'worktree', 'list', '--porcelain').split('\n\n').length, 5, 'the plan changes nothing')
    const done = run('--confirm', ...['clean', 'unpushed', 'dirty', 'detached'].map((n) => join(dir, n)))
    assert.equal(done.status, 0, done.stdout + done.stderr)
    assert.match(done.stdout, /✓ kept: /)
    assert.equal(git(repo, 'worktree', 'list', '--porcelain').split('\n\n').length, 1, 'every workspace is retired')
    for (const name of ['clean', 'unpushed', 'dirty', 'detached']) assert.ok(!existsSync(join(dir, name)), name)
    // the remote holds every branch and every file left behind, under the branch's own name; main is where it was
    assert.deepEqual(git(origin, 'for-each-ref', '--format=%(refname:short)', 'refs/heads').split('\n').sort(), ['clean', 'kept/detached', 'kept/dirty', 'main', 'unpushed'])
    assert.equal(git(origin, 'show', 'kept/dirty:dirty.txt'), 'dirty')
    assert.match(git(origin, 'log', '-1', '--format=%B', 'kept/dirty'), /^Keep the work left in dirty\n\n/)
    assert.equal(git(origin, 'show', 'kept/detached:detached.txt'), 'detached')
    assert.equal(git(origin, 'show', 'unpushed:unpushed.txt'), 'unpushed')
    assert.equal(git(origin, 'rev-parse', 'main'), mainAt)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an answer that came from another address than the one asked names that address, fetched or read back from its seal, and an answer from the address asked names none. */
test('an answer that came from another address than the one asked names that address, fetched or read back from its seal, and an answer from the address asked names none', () => {
  assert.deepEqual(answeredFrom({ redirected: true, url: 'https://example.org/news' }), { location: 'https://example.org/news' })
  assert.deepEqual(answeredFrom({ redirected: false, url: 'https://example.org/rules' }), {})
  const cwd = mkdtempSync(join(tmpdir(), 'qpu-sealed-'))
  try {
    const moved = { method: 'GET', url: 'https://example.org/moved' }, kept = { method: 'GET', url: 'https://example.org/rules' }
    sealAnswer(cwd, moved, { status: 200, text: 'news', etag: null, location: 'https://example.org/news' }, null)
    sealAnswer(cwd, kept, { status: 200, text: 'rules', etag: null }, null)
    assert.equal(sealedAnswer(cwd, moved)?.location, 'https://example.org/news', 'the seal keeps the address that answered')
    assert.equal(sealedAnswer(cwd, moved)?.text, 'news')
    assert.equal(sealedAnswer(cwd, kept)?.location, undefined, 'an answer from the address asked names no other')
    assert.equal(sealedAnswer(cwd, kept)?.text, 'rules')
  } finally { rmSync(cwd, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: catchup plans every branch behind its base and changes nothing until it is confirmed; confirmed, a conflict in a file no generator writes is restored for its author and nothing is committed. */
test('catchup plans every branch behind its base and changes nothing until it is confirmed; confirmed, a conflict in a file no generator writes is restored for its author and nothing is committed', () => {
  const runner = fileURLToPath(new URL('./index.ts', import.meta.url)), dir = mkdtempSync(join(tmpdir(), 'qpu-catchup-'))
  const env = { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_'))), GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_AUTHOR_NAME: 'catchup', GIT_AUTHOR_EMAIL: 'catchup@example.invalid', GIT_COMMITTER_NAME: 'catchup', GIT_COMMITTER_EMAIL: 'catchup@example.invalid' }
  const git = (cwd: string, ...a: string[]) => execFileSync('git', a, { cwd, env, encoding: 'utf8' }).trim()
  try {
    const repo = join(dir, 'repo')
    git(dir, 'init', '-q', '-b', 'main', repo)
    writeFileSync(join(repo, 'a.txt'), 'a\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'one')
    git(repo, 'switch', '-q', '-c', 'topic'); writeFileSync(join(repo, 'a.txt'), 'topic\n'); git(repo, 'commit', '-qam', 'topic')
    git(repo, 'switch', '-q', 'main'); writeFileSync(join(repo, 'a.txt'), 'main\n'); git(repo, 'commit', '-qam', 'main')
    const topicAt = git(repo, 'rev-parse', 'topic')
    const run = (...a: string[]) => spawnSync(process.execPath, [runner, 'catchup', '--base', 'main', ...a], { cwd: repo, env, encoding: 'utf8' })
    const plan = run()
    assert.equal(plan.status, 0, plan.stdout + plan.stderr)
    assert.match(plan.stdout, /^topic \(behind 1, 1 conflict\(s\), 0 named generated, read after the generators: a\.txt\): \[tree\] git worktree add \S+topic topic → \[workspace\] git merge --no-ff --no-commit main/m)
    assert.equal(git(repo, 'worktree', 'list', '--porcelain').split('\n\n').length, 1, 'the plan changes nothing')
    const done = run('--confirm', 'topic')
    assert.equal(done.status, 1, done.stdout + done.stderr)
    assert.match(done.stdout, /✗ caught: /)
    // the merge waits in its own workspace with the author's conflict restored; the branch is where it was
    const at = join(repo, '.claude', 'worktrees', 'topic')
    assert.match(readFileSync(join(at, 'a.txt'), 'utf8'), /^<<<<<<< /m)
    assert.equal(git(repo, 'rev-parse', 'topic'), topicAt)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a branch a worktree already holds is caught up in that worktree, with no worktree added, and only once its holder has left it with no work uncommitted. */
test('a branch a worktree already holds is caught up in that worktree, with no worktree added, and only once its holder has left it with no work uncommitted', () => {
  const runner = fileURLToPath(new URL('./index.ts', import.meta.url)), dir = mkdtempSync(join(tmpdir(), 'qpu-catchup-held-'))
  const env = { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_'))), GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_AUTHOR_NAME: 'catchup', GIT_AUTHOR_EMAIL: 'catchup@example.invalid', GIT_COMMITTER_NAME: 'catchup', GIT_COMMITTER_EMAIL: 'catchup@example.invalid' }
  const git = (cwd: string, ...a: string[]) => execFileSync('git', a, { cwd, env, encoding: 'utf8' }).trim()
  try {
    const repo = join(dir, 'repo'), held = join(dir, 'held')
    git(dir, 'init', '-q', '-b', 'main', repo)
    writeFileSync(join(repo, 'a.txt'), 'a\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'one')
    git(repo, 'switch', '-q', '-c', 'topic'); writeFileSync(join(repo, 'a.txt'), 'topic\n'); git(repo, 'commit', '-qam', 'topic')
    git(repo, 'switch', '-q', 'main'); writeFileSync(join(repo, 'a.txt'), 'main\n'); git(repo, 'commit', '-qam', 'main')
    // the branch is held by a worktree of its own, as every session's branch is
    git(repo, 'worktree', 'add', '-q', held, 'topic')
    const run = (...a: string[]) => spawnSync(process.execPath, [runner, 'catchup', '--base', 'main', ...a], { cwd: repo, env, encoding: 'utf8' })
    const plan = run()
    assert.equal(plan.status, 0, plan.stdout + plan.stderr)
    assert.match(plan.stdout, /^topic \(behind 1, 1 conflict\(s\), 0 named generated, read after the generators: a\.txt\): \[workspace\] git merge --no-ff --no-commit main/m)
    assert.doesNotMatch(plan.stdout, /worktree add/)
    // work its holder has not committed is never swept into the merge: the run is refused before it merges
    writeFileSync(join(held, 'b.txt'), 'unsaved\n')
    const busy = run('--confirm', 'topic')
    assert.equal(busy.status, 1, busy.stdout + busy.stderr)
    assert.equal(spawnSync('git', ['rev-parse', '-q', '--verify', 'MERGE_HEAD'], { cwd: held, env }).status, 1, 'nothing is merged')
    rmSync(join(held, 'b.txt'))
    // handed over clean, the merge is made where the branch is held, and no other workspace is made for it
    const done = run('--confirm', 'topic')
    assert.equal(done.status, 1, done.stdout + done.stderr)
    assert.match(done.stdout, /✗ caught: /)
    assert.match(readFileSync(join(held, 'a.txt'), 'utf8'), /^<<<<<<< /m)
    assert.equal(existsSync(join(repo, '.claude', 'worktrees', 'topic')), false)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a copy keeps an answer where the tree reads it again, even of a kind the tree has never kept: the store is one directory for the tree and its copies, reached by one link, so a receipt a run earns in a copy that is about to be deleted is not deleted with it and the next run reads it instead of running the step again. */
test('a copy keeps an answer where the tree reads it again, even of a kind the tree has never kept', () => {
  const runner = fileURLToPath(new URL('./index.ts', import.meta.url))
  const repo = mkdtempSync(join(tmpdir(), 'qpu-store-test-')), tools = mkdtempSync(join(tmpdir(), 'qpu-store-step-'))
  const { GIT_DIR: _d, GIT_INDEX_FILE: _i, GIT_WORK_TREE: _w, ...env } = process.env
  const git = (...a: string[]) => execFileSync('git', a, { cwd: repo, env, encoding: 'utf8' })
  try {
    git('init', '-q'); git('config', 'user.email', 'store@example.invalid'); git('config', 'user.name', 'store'); git('config', 'commit.gpgsign', 'false')
    writeFileSync(join(repo, 'gate.txt'), 'green'); git('add', '.'); git('commit', '-q', '-m', 'first')
    // the step keeps an answer under a kind of address this tree has never kept, and says what it reached the store through
    const step = join(tools, 'step.mjs')
    writeFileSync(step, [
      "import { mkdirSync, writeFileSync, lstatSync } from 'node:fs'",
      "mkdirSync('.qpu/receipts', { recursive: true })",
      "writeFileSync('.qpu/receipts/kept.json', '{}')",
      "console.log(lstatSync('.qpu').isSymbolicLink() ? 'linked' : 'mirrored')",
    ].join(EOL))
    const r = spawnSync(process.execPath, [runner, 'staged', process.execPath, step], { cwd: repo, env, encoding: 'utf8' })
    assert.equal(r.status, 0, r.stderr)
    assert.match(r.stdout, /linked/, 'the copy reaches the store through one link, not a mirror of the entries it happened to find')
    assert.ok(existsSync(join(repo, '.qpu', 'receipts', 'kept.json')), 'and the answer it kept is in the tree the copy was made from')
    assert.ok(!existsSync(join(repo, '.qpu', 'receipts', 'receipts')), 'the store is not nested inside itself')
  } finally { rmSync(repo, { recursive: true, force: true }); rmSync(tools, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a linked worktree falls back to the main repository node_modules in staged. */
test('a linked worktree falls back to the main repository node_modules in staged', () => {
  const runner = fileURLToPath(new URL('./index.ts', import.meta.url))
  const repo = mkdtempSync(join(tmpdir(), 'qpu-wt-main-')), wt = join(tmpdir(), 'qpu-wt-leaf-' + process.pid)
  const { GIT_DIR: _d, GIT_INDEX_FILE: _i, GIT_WORK_TREE: _w, ...env } = process.env
  const git = (cwd: string, ...a: string[]) => execFileSync('git', a, { cwd, env, encoding: 'utf8' })
  try {
    git(repo, 'init', '-q'); git(repo, 'config', 'user.email', 'wt@example.invalid'); git(repo, 'config', 'user.name', 'wt'); git(repo, 'config', 'commit.gpgsign', 'false')
    writeFileSync(join(repo, 'gate.txt'), 'ok'); git(repo, 'add', '.'); git(repo, 'commit', '-q', '-m', 'init')
    mkdirSync(join(repo, 'node_modules', 'demo-pkg'), { recursive: true })
    writeFileSync(join(repo, 'node_modules', 'demo-pkg', 'index.js'), 'module.exports = 42')
    git(repo, 'worktree', 'add', '-q', '-b', 'wt-leaf', wt, 'HEAD')
    const r = spawnSync(process.execPath, [runner, 'staged', process.execPath, '-e', "console.log(require('demo-pkg'))"], { cwd: wt, env, encoding: 'utf8' })
    assert.equal(r.status, 0, r.stderr)
    assert.match(r.stdout, /^42/m)
  } finally {
    try { git(repo, 'worktree', 'remove', '--force', wt) } catch { /* ignore */ }
    rmSync(wt, { recursive: true, force: true }); rmSync(repo, { recursive: true, force: true })
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: validateStepChildArtifacts and assertStepPathContained block traversal, encoded traversal, backslashes, absolute paths, symlink escapes, and unlisted markdown writes while permitting allowlisted generated paths inside cwd. */
test('validateStepChildArtifacts and assertStepPathContained block traversal, encoded traversal, backslashes, absolute paths, symlink escapes, and unlisted markdown writes while permitting allowlisted generated paths inside cwd', () => {
  const dir = mkdtempSync(join(tmpdir(), 'qpu-step-contain-'))
  const outside = mkdtempSync(join(tmpdir(), 'qpu-step-outside-'))
  try {
    const insideDir = join(dir, 'sandbox-exports')
    mkdirSync(insideDir, { recursive: true })
    writeFileSync(join(outside, 'secret.txt'), 'secret')
    symlinkSync(outside, join(dir, 'escape-dir'))

    // assertStepPathContained blocks traversal, encoded traversal, backslashes, absolute paths, and symlinked ancestor escapes
    const badPaths = [
      '../escape.md',
      'sandbox-exports/../../escape.md',
      '%2e%2e/escape.md',
      'sandbox-exports\\escape.md',
      '/etc/passwd',
      'escape-dir/secret.txt',
      'sandbox-exports/bad\0.md',
    ]
    for (const p of badPaths) {
      assert.throws(() => assertStepPathContained(dir, p), `expected containment failure for ${p}`)
    }

    const okContained = assertStepPathContained(dir, 'sandbox-exports/report.md')
    assert.equal(okContained.relPosix, 'sandbox-exports/report.md')

    // validateStepChildArtifacts rejects unlisted .md writes and symlink target escapes
    const badArtifacts = validateStepChildArtifacts({
      cwd: dir,
      outputs: [
        { path: 'README.md', text: '# Forged' },
        { path: 'docs/unlisted.md', text: '# Unlisted' },
        { path: '../outside.md', text: '# Escape' },
      ],
      links: [
        { path: 'sandbox-exports/bad-link', target: '../../outside/secret.txt' },
        { path: 'sandbox-exports/abs-link', target: '/etc/passwd' },
        { path: 'sandbox-exports/real-link', target: '../escape-dir/secret.txt' },
      ],
    })
    assert.equal(badArtifacts.ok, false)
    assert.equal(badArtifacts.acceptedOutputs.length, 0)
    assert.equal(badArtifacts.acceptedLinks.length, 0)
    assert.ok(badArtifacts.violations.length >= 6)

    // Allowlisted generated outputs and contained relative links inside cwd succeed
    mkdirSync(join(dir, 'skills', 'qpu'), { recursive: true })
    writeFileSync(join(dir, 'skills', 'qpu', 'SKILL.md'), '# Skill')
    const goodArtifacts = validateStepChildArtifacts({
      cwd: dir,
      outputs: [
        { path: 'sandbox-exports/report.md', text: '# Safe Export' },
        { path: 'skills/qpu/SKILL.md', text: '# Skill' },
        { path: 'src/quantum/STATUS.md', text: '# Status' },
      ],
      links: [
        { path: 'skills/qpu/alias-skill', target: 'SKILL.md' },
      ],
    })
    assert.equal(goodArtifacts.ok, true, goodArtifacts.violations.join('; '))
    assert.equal(goodArtifacts.acceptedOutputs.length, 3)
    assert.equal(goodArtifacts.acceptedLinks.length, 1)

    // runStepChild --write in a scratch cwd writes allowlisted generated skills inside cwd without escaping
    const runner = fileURLToPath(new URL('./index.ts', import.meta.url))
    const stepDir = mkdtempSync(join(tmpdir(), 'qpu-step-run-'))
    try {
      mkdirSync(join(stepDir, 'src', 'quantum'), { recursive: true })
      const r = spawnSync(process.execPath, [runner, 'step', 'textbook', '{"scripts":{"skills":true}}', '--write'], {
        cwd: stepDir,
        encoding: 'utf8',
      })
      assert.equal(r.status, 0, r.stdout + r.stderr)
      assert.ok(existsSync(join(stepDir, 'skills', 'qpu', 'SKILL.md')))
    } finally {
      rmSync(stepDir, { recursive: true, force: true })
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
    rmSync(outside, { recursive: true, force: true })
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: lanesNow swap clamp and reap filter — swap pressure clamps lanesNow to 1 and classifyReapCandidate protects ancestors and desktop apps. */
test('lanesNow swap clamp and reap filter', () => {
  assert.ok(swapUsageBytes() >= 0)
  assert.equal(lanesNow(0, 512 * 1024 * 1024, 256 * 1024 * 1024), 1)
  assert.equal(lanesNow(0, 0, 1), 1)
  assert.ok(lanesNow(0, 512 * 1024 * 1024, 16 * 1024 * 1024 * 1024) >= Math.min(2, availableParallelism()))
  const cwd = '/repo/qpu'
  const protectedPids = new Set([100])
  assert.equal(classifyReapCandidate({ pid: 200, ppid: 1, rssKb: 400000, etime: '02:30', comm: 'node', args: 'node /repo/qpu/scripts/site.ts' }, { protectedPids, cwd, minRssMb: 256, minAgeSec: 60 }).match, true)
  assert.equal(classifyReapCandidate({ pid: 100, ppid: 1, rssKb: 900000, etime: '20:00', comm: 'node', args: 'node /repo/qpu/scripts/site.ts' }, { protectedPids, cwd, minRssMb: 256, minAgeSec: 60 }).match, false)
  assert.equal(classifyReapCandidate({ pid: 300, ppid: 1, rssKb: 900000, etime: '20:00', comm: 'Electron', args: 'Antigravity' }, { protectedPids, cwd, minRssMb: 256, minAgeSec: 60 }).match, false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: unreal UE5 and Glagolitic Matrix skins animate sealed receipts and reflect products. */
test("unreal UE5 and Glagolitic Matrix skins animate sealed receipts and reflect products", async () => {
  const glagRe = /[\u2C00-\u2C5F]/, kanaRe = /[\u30A0-\u30FF]/, esc = String.fromCharCode(27)
  const skin = unreal.selectSkin()
  assert.equal(skin.mode, "dual")
  assert.equal(unreal.loadable(skin.viewportScene("test:a.test.ts", 1).gltf).loadable, true)
  const cascade = unreal.matrixSkin.rainCascade("matrix", 2, 18, 3, false)
  assert.equal(cascade.length, 3)
  assert.ok(cascade.some((row) => glagRe.test(row)) && cascade.every((row) => !kanaRe.test(row)))
  const ttyLine = skin.hudStepLine({ name: "a", ok: true, cached: true, ms: 500, receipt: uuid("a"), speedup: 4.5, savedMs: 500, frame: 2, tty: true })
  const plainLine = skin.hudStepLine({ name: "a", ok: true, cached: true, ms: 500, receipt: uuid("a"), speedup: 4.5, savedMs: 500, frame: 2, tty: false })
  assert.ok(ttyLine.rendered.includes(`${esc}[38;2;`) && !plainLine.rendered.includes(esc))
  const cat = unreal.products()
  assert.equal(cat.sealed, true)
  assert.deepEqual(cat.products.map((p) => p.slug), ["qpu-unreal-terminal-skin", "qpu-glagolitic-matrix-skin", "qpu-sealed-receipt-gate"])
  assert.ok(cat.products.every((p) => seal(p.id).valid) && cat.variants.every((v) => seal(v.id).valid))
  const repo = mkdtempSync(join(tmpdir(), "qpu-skin-receipt-")), prevCtx = process.env.NODE_TEST_CONTEXT
  try {
    delete process.env.NODE_TEST_CONTEXT
    const git = (...a: string[]) => execFileSync("git", a, { cwd: repo, encoding: "utf8" })
    git("init", "-q"); git("config", "user.email", "s@example.invalid"); git("config", "user.name", "s"); git("config", "commit.gpgsign", "false")
    writeFileSync(join(repo, "package.json"), JSON.stringify({ name: "skin-test", type: "module", scripts: { test: "node --test *.test.ts" } }))
    writeFileSync(join(repo, "a.test.ts"), `import { test } from "node:test"; test("ok", () => {})`)
    git("add", "."); git("commit", "-q", "-m", "init")
    const lines1: string[] = [], r1 = await runNext({ cwd: repo, only: ["test"], onLine: (l) => lines1.push(l) })
    const st1 = r1.steps.find((s) => s.name === "test:a.test.ts")!
    assert.ok(st1.receipt && seal(st1.receipt).valid && st1.cached === false)
    assert.ok(lines1.some((l) => l.includes(`receipt ${st1.receipt}`) && l.includes("UE5") && glagRe.test(l) && l.includes("× [")))
    assert.ok(lines1.some((l) => l.startsWith("⚡ UE5 ") && l.includes("speedup")))
    const lines2: string[] = [], r2 = await runNext({ cwd: repo, only: ["test"], onLine: (l) => lines2.push(l) })
    const st2 = r2.steps.find((s) => s.name === "test:a.test.ts")!
    assert.ok(st2.receipt === st1.receipt && st2.cached === true && lines2.some((l) => l.startsWith("✓ test:a.test.ts (receipt ")))
    const cacheFile = join(repo, ".qpu", "receipts", `${st1.receipt}.json`)
    writeFileSync(cacheFile, JSON.stringify({ name: "test:a.test.ts", status: "green", ms: 1, receipt: "00000000-0000-4000-8000-000000000000" }))
    const r3 = await runNext({ cwd: repo, only: ["test"] })
    assert.equal(r3.steps.find((s) => s.name === "test:a.test.ts")!.cached, false)
  } finally { if (prevCtx !== undefined) process.env.NODE_TEST_CONTEXT = prevCtx; rmSync(repo, { recursive: true, force: true }) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: hexbitWaveLanes preserves wave concurrency under CI-like load while clamping on swap or low RAM */
test('hexbitWaveLanes preserves wave concurrency under CI-like load while clamping on swap or low RAM', () => {
  const mem = 16 * 1024 * 1024 * 1024
  const avail = 8 * 1024 * 1024 * 1024
  assert.equal(hexbitWaveLanes(4, 0, avail, 4, mem), 4)
  assert.equal(hexbitWaveLanes(2, 0, avail, 4, mem), 4)
  assert.equal(hexbitWaveLanes(12, 0, avail, 4, mem), 1)
  assert.equal(hexbitWaveLanes(1, avail + 1, avail, 4, mem), 1)
  assert.equal(hexbitWaveLanes(1, 0, mem * 0.05, 4, mem), 1)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: persistTimeoutForensics writes sealed forensic receipts for timeouts */
test('persistTimeoutForensics writes sealed forensic receipts for timeouts', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'qpu-fx-test-'))
  try {
    const clean = await persistTimeoutForensics(dir, [], { commonDir: dir })
    assert.equal(clean.holds, true)
    assert.equal(clean.timedOutCount, 0)
    const report = await persistTimeoutForensics(dir, [{ source: 'step', target: 'test:timeout', budgetMs: 5000, elapsedMs: 5500, signal: 'SIGKILL', tail: 'killed' }], { commonDir: dir })
    assert.equal(report.holds, false)
    assert.equal(report.timedOutCount, 1)
    assert.ok(seal(report.receipt).valid)
    const file = join(dir, '.qpu', 'forensics', `${report.receipt}.json`)
    assert.equal(existsSync(file), true)
    const saved = JSON.parse(readFileSync(file, 'utf8')) as { receipt: string; timedOutCount: number; sealed: boolean; witnessInterrogation: { askedCount: number; experiencedCount: number } }
    assert.deepEqual([saved.receipt, saved.timedOutCount, saved.sealed, saved.witnessInterrogation.askedCount, saved.witnessInterrogation.experiencedCount], [report.receipt, 1, true, 14, 14])
  } finally { rmSync(dir, { recursive: true, force: true }) }
})
