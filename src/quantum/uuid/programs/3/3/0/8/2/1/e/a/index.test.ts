// ISO/IEC/IEEE 29119-3 test cases for the pipelines read against each other: what research dispatches can be dispatched, land merges
// on every gate research starts, research starts every gate land waits on, the online steps live in research alone, and the steps the
// runner's next names are the ones the pipelines call. The workflow files are read as text, line by line, for the few keys these need.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { execFileSync, spawnSync } from 'node:child_process'
import { NEXT_STEPS, evaluateMaximumSpeedupSeal, planMachine, recordMachine } from './index.ts'

const DIR = '.github/workflows'
const ACTIONS_DIR = '.github/actions'
const workflows = Object.fromEntries(readdirSync(DIR).filter((f) => f.endsWith('.yml')).map((f) => [f, readFileSync(`${DIR}/${f}`, 'utf8')]))
const actions = Object.fromEntries(readdirSync(ACTIONS_DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => [`actions/${d.name}/action.yml`, readFileSync(`${ACTIONS_DIR}/${d.name}/action.yml`, 'utf8')]))
const nameOf = (text: string) => /^name:\s*(\S+)/m.exec(text)?.[1] ?? ''
/** The events a workflow starts on: the keys under its top-level on:. */
const triggers = (text: string) => { const block = /^on:\n((?: {2}[^\n]*\n)+)/m.exec(text)?.[1] ?? ''; return [...block.matchAll(/^ {2}([a-z_]+):/gm)].map((m) => m[1]!) }
const byName = Object.fromEntries(Object.entries(workflows).map(([file, text]) => [nameOf(text), { file, text }]))
const research = workflows['research.yml']!, land = workflows['land.yml']!, cron = workflows['cron.yml']!
const dispatched = [...research.matchAll(/gh workflow run (\S+\.yml)/g)].map((m) => m[1]!)
const waitedOn = (/workflows:\s*\[([^\]]+)\]/.exec(land)?.[1] ?? '').split(',').map((s) => s.trim())

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every workflow has one name, and every action it uses is pinned to a commit. */
test('every workflow has one name, and every action it uses is pinned to a commit', () => {
  const names = Object.values(workflows).map(nameOf)
  assert.equal(new Set(names).size, names.length)
  for (const [file, text] of Object.entries({ ...workflows, ...actions })) for (const m of text.matchAll(/uses:\s*([^\s#]+)/g)) if (!m[1]!.startsWith('./')) assert.match(m[1]!, /@[0-9a-f]{40}$/, `${file}: ${m[1]}`)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: no workflow runs a download unchecked, and elan is one release whose SHA-256 is checked before it runs. */
test('no workflow runs a download unchecked, and elan is one release whose SHA-256 is checked before it runs', () => {
  // a download piped into a shell runs whatever the address holds on the day of the run
  for (const [file, text] of Object.entries({ ...workflows, ...actions })) assert.doesNotMatch(text, /\b(?:curl|wget)\b[^\n]*\|\s*(?:sudo\s+)?(?:ba|z)?sh\b/, file)
  const action = readFileSync('.github/actions/elan/action.yml', 'utf8')
  assert.doesNotMatch(action, /\b(?:curl|wget)\b[^\n]*\|\s*(?:sudo\s+)?(?:ba|z)?sh\b/)
  // one release by its tag, never a branch or the latest one
  assert.match(action, /ELAN_VERSION: v\d+\.\d+\.\d+\n/)
  assert.match(action, /releases\/download\/\$\{ELAN_VERSION\}\//)
  assert.doesNotMatch(action, /\/master\/|releases\/latest/)
  // the archive is checked against the digest written beside the tag, and only then unpacked and run
  assert.match(action, /ELAN_SHA256: [0-9a-f]{64}\n/)
  const checked = action.indexOf('sha256sum --check'), unpacked = action.indexOf('tar -x'), ran = action.indexOf('./elan-init ')
  assert.ok(checked > 0 && checked < unpacked && unpacked < ran, `checked ${checked}, unpacked ${unpacked}, ran ${ran}`)
  // every workflow or composite action that keeps elan's toolchains installs elan through that one action
  const all = { ...workflows, ...actions }
  const withLean = Object.entries(all).filter(([, text]) => text.includes('.elan/toolchains')).map(([file]) => file)
  assert.ok(withLean.length > 0)
  assert.deepEqual(withLean.filter((file) => !all[file]!.includes('uses: ./.github/actions/elan\n')), [])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the prose gate reads the scripts and the documents beside the programs, and every finding that stands is named on a list that only shrinks. */
test('the prose gate reads the scripts and the documents beside the programs, and every finding that stands is named on a list that only shrinks', () => {
  // the gate listed src/scripts, a folder the tree does not hold, so no script was read, and it read no Markdown at all (uuidna/qpu#180)
  const run = spawnSync(process.execPath, ['scripts/proseCheck.ts'], { encoding: 'utf8' })
  const said = JSON.parse(run.stdout.trim().split('\n').pop()!) as { files: number; documents: number; standing: number; entered: string[]; struck: string[]; documentsNoGeneratorWrites: string[]; holds: boolean }
  const tracked = execFileSync('git', ['ls-files', 'src/quantum', 'scripts'], { encoding: 'utf8' }).split('\n')
  const sources = tracked.filter((f) => /^(src\/quantum|scripts)\/.*\.ts$/.test(f) && !/(_test\.ts|\.test\.ts|\.d\.ts)$/.test(f)), documents = tracked.filter((f) => f.endsWith('.md'))
  assert.ok(sources.includes('scripts/oneText.ts') && sources.includes('scripts/proseCheck.ts'))
  assert.deepEqual([said.files, said.documents], [sources.length, documents.length])
  // a document a generator writes says so at its head, or is a copy of the one text above its hardware mark; every other one is named
  const written = (text: string) => /^<!--\n\/\/ generated by /i.test(text) || text.includes('<!-- hardware -->')
  assert.deepEqual([...said.documentsNoGeneratorWrites].sort(), documents.filter((f) => !written(readFileSync(f, 'utf8'))).sort())
  for (const generated of ['src/quantum/BLUEPRINT.md', 'src/quantum/CATALOGUE.md', 'src/quantum/STATUS.md', 'src/quantum/README.md']) assert.ok(!said.documentsNoGeneratorWrites.includes(generated), generated)
  // what stands is exactly what the committed list names: nothing enters it and nothing fixed stays on it
  const listed = JSON.parse(readFileSync('lean/ProseBaseline.json', 'utf8')) as string[]
  assert.deepEqual([said.standing, said.entered, said.struck, said.holds, run.status], [listed.length, [], [], true, 0])
  for (const document of said.documentsNoGeneratorWrites) assert.ok(listed.some((entry) => entry.startsWith(`${document}: `)), document)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every gate research dispatches exists and accepts a dispatch. */
test('every gate research dispatches exists and accepts a dispatch', () => {
  assert.ok(dispatched.length > 0)
  for (const file of dispatched) { assert.ok(workflows[file], file); assert.ok(triggers(workflows[file]!).includes('workflow_dispatch'), file) }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: land waits on exactly the gates research dispatches, and merges on a dispatched run. */
test('land waits on exactly the gates research dispatches, and merges on a dispatched run', () => {
  assert.deepEqual(dispatched.map((f) => nameOf(workflows[f]!)).sort(), [...waitedOn].sort())
  for (const name of waitedOn) { assert.ok(byName[name], name); assert.ok(triggers(byName[name]!.text).includes('pull_request'), name) }
  assert.match(land, /workflow_run\.event == 'workflow_dispatch'/)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: research runs the online steps of next, and cron stays offline. */
test('research runs the online steps of next, and cron stays offline', () => {
  const online = NEXT_STEPS.filter((s) => s.needs === 'online' && s.via === 'generator')
  assert.ok(online.length >= 2)
  for (const s of online) assert.ok(research.includes(`step ${s.tool} '${JSON.stringify(s.arguments)}' --write`), s.name)
  assert.match(cron, /next --offline/)
  for (const s of online) assert.ok(!cron.includes(`step ${s.tool} '${JSON.stringify(s.arguments)}'`), `cron runs ${s.name}`)
  assert.ok(triggers(research).includes('schedule') && triggers(research).includes('workflow_dispatch'))
  // the factor chain is long, so the hooks skip it; research runs it every day and commits what it reached
  const chain = NEXT_STEPS.find((s) => s.name === 'chain:gen')!
  assert.ok(chain.long && research.includes(`step ${chain.tool} '${JSON.stringify(chain.arguments)}' --write`))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: research commits only the programs it generates, and only when something changed. */
test('research commits only the programs it generates, and only when something changed', () => {
  assert.match(research, /git diff --quiet -- src\/quantum\/uuid\/programs/)
  assert.match(research, /git add -- src\/quantum\/uuid\/programs\n/)
  assert.ok(!/git add (-A|\.)/.test(research))
  assert.match(research, /contents: write/)
  assert.match(research, /OPENALEX_API_KEY: \$\{\{ secrets\.OPENALEX_API_KEY \}\}/)
  // the key is a secret of the production environment, so the job runs in it
  assert.match(research, /^ {4}environment: production$/m)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the pipeline writes the receipt then the manifest itself, stages every copy, and serves the local host its e2e gate reaches. */
test('the pipeline writes the receipt then the manifest itself, stages every copy, and serves the local host its e2e gate reaches', async () => {
  // nothing is left to a hand: before this, the receipt and the manifest were written by running scripts by hand, and the pre-push e2e gate
  // needed a server started by hand. If this fails, put the step back in NEXT_STEPS, its copy back in the stage list, or serveLocally back in e2e.
  const step = (name: string) => NEXT_STEPS.find((s) => s.name === name)!
  const doi = step('doi:gen'), site = step('site:gen'), outputs = step('outputs:gen'), tests = NEXT_STEPS.filter((s) => s.name === 'test')
  assert.deepEqual([doi.args, site.args], [['scripts/doiRecord.ts'], ['scripts/site.ts']])
  assert.ok(outputs.wave < doi.wave && doi.wave < site.wave && tests.every((t) => site.wave < t.wave))
  const repository = readFileSync('src/quantum/uuid/programs/f/1/d/1/3/a/e/6/index.ts', 'utf8')
  for (const copy of ['README.md', 'src/quantum/README.md', '.zenodo.json', 'src/quantum/uuid/programs/2/b/c/0/d/1/3/d/index.ts']) assert.ok(repository.includes(`'${copy}'`), copy)
  const runner = readFileSync('src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts', 'utf8')
  assert.match(runner, /const ok = \(await answers\(\)\) \|\| \(await serveLocally\(url, cwd, answers\)\)/)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a generator runs in a wave after every generator whose file its answers read, so no two race for one file. */
test('a generator runs in a wave after every generator whose file its answers read, so no two race for one file', () => {
  const wave = (name: string) => NEXT_STEPS.find((s) => s.name === name)!.wave
  // the commit example decides the linked gate, which reads the unlinked list prose:links writes
  assert.ok(wave('prose:links') < wave('outputs:gen'), `prose:links ${wave('prose:links')} before outputs:gen ${wave('outputs:gen')}`)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every step a mode skips is run by a pipeline, so a run that skips it leaves nothing undone. */
test('every step a mode skips is run by a pipeline, so a run that skips it leaves nothing undone', async () => {
  const { coveredBy } = await import('./index.ts')
  const dir = '.github/workflows', flows = Object.fromEntries(readdirSync(dir).filter((f) => /\.ya?ml$/.test(f)).map((f) => [f, readFileSync(`${dir}/${f}`, 'utf8')]))
  const skippable = NEXT_STEPS.filter((s) => s.long || s.needs === 'online')
  assert.ok(skippable.length > 0)
  assert.deepEqual(skippable.filter((s) => coveredBy(s, flows).length === 0).map((s) => s.name), [], 'each skippable step names a workflow that runs it')
  // the end-to-end decode runs on every pull request, the online leads in research, the long steps in the daily run
  assert.ok(coveredBy(NEXT_STEPS.find((s) => s.name === 'e2e')!, flows).includes('ci.yml'))
  assert.ok(coveredBy(NEXT_STEPS.find((s) => s.name === 'metrics')!, flows).includes('cron.yml'))
  // a next run with the flag that skips a step does not cover it
  assert.deepEqual(coveredBy(NEXT_STEPS.find((s) => s.name === 'metrics')!, { 'x.yml': 'run: node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts next --fast' }), [])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a merge of the base into a branch resolves no hunk to either side by itself, and names the base last. */
test('a merge of the base into a branch resolves no hunk to either side by itself, and names the base last', () => {
  const p = planMachine({ action: 'merge', branch: 'FETCH_HEAD' }, () => ({ allowed: true, says: '', violated: [], unknown: [] }))
  // a conflicted generated file is the runner's to take from the base (uuidna/qpu#254), and a hand-written one the author's: -X ours would keep the branch's copy of both
  assert.deepEqual(p.allowed && [p.command.args.at(-1), p.command.args.includes('-X')], ['FETCH_HEAD', false])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a run's record names what it was given on its input by digest, so two runs that differ only in their input are two records, and a run given nothing keeps the record it had. */
test('a run\'s record names what it was given on its input by digest, so two runs that differ only in their input are two records, and a run given nothing keeps the record it had', () => {
  const run = { action: 'patch', command: { cmd: 'git', args: ['apply', '-p1'] }, status: 0, stdout: '', stderr: '', ms: 15, root: '/r' }
  const [a, b, again, none] = [recordMachine({ ...run, input: 'diff a' }), recordMachine({ ...run, input: 'diff b' }), recordMachine({ ...run, input: 'diff a' }), recordMachine(run)]
  assert.deepEqual([a.entry.id === b.entry.id, a.entry.id === again.entry.id, (a.entry.body as { input?: string }).input?.length, 'input' in none.entry.body], [false, true, 64, false])
  assert.equal(none.entry.id, recordMachine({ ...run, input: null }).entry.id)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: land leaves no check on the head without a verdict and no push of its own without the gate it waits on. */
test('land leaves no check on the head without a verdict and no push of its own without the gate it waits on', () => {
  // the green step counts a check that is not success, skipped or neutral as pending, so a run GitHub holds for approval
  // (conclusion action_required) keeps the count above zero for as long as it is held: it is unmeasured, not passed
  assert.match(land, /conclusion != "success" and \.conclusion != "skipped" and \.conclusion != "neutral"/)
  // so a held run is named in the run's own record, with the person who must approve it, and is never read as a pass
  assert.match(land, /select\(\.conclusion == "action_required"\)/)
  // and is never approved by the pipeline itself: approving is a person's act, and a pipeline that approves its own
  // held runs decides for them (the deadlock this case is about is cured by saying so, not by taking that act over)
  assert.ok(!/\/approve/.test(land))
  // a push this workflow's token makes starts no push workflow, as this file's own header states, so the branch it
  // updates gets the gate dispatched on it; otherwise land waits for a ci run that will never be created
  assert.match(land, /gh pr update-branch "\$\{\{ steps\.pr\.outputs\.number \}\}"\n\s*gh workflow run ci\.yml --ref "\$HEAD_BRANCH"/)
  // and the update it makes is not swallowed: a push that failed is not a branch that was updated
  assert.ok(!/gh pr update-branch[^\n]*\|\| true/.test(land))
  // a refusal to merge is recorded as a refusal, not left as the step's silent success
  assert.match(land, /GITHUB_STEP_SUMMARY/)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the speedup seal reaches no verdict on a speedup nobody timed, lanes nobody counted or a residency nobody measured. */
test('the speedup seal reaches no verdict on a speedup nobody timed, lanes nobody counted or a residency nobody measured', () => {
  // a seal asked with nothing at all reads one core and one lane, where a gain of 1 is the whole maximum
  const nothing = evaluateMaximumSpeedupSeal({})
  assert.equal(nothing.speedupMeasured, false)
  assert.equal(nothing.empiricalSpeedup, 1)
  // lanes and cores without a clock: the gain is not the lane count, which no run established
  const untimed = evaluateMaximumSpeedupSeal({ lanes: 8, cores: 8, stepCount: 16 })
  assert.equal(untimed.empiricalSpeedup, 1)
  assert.equal(untimed.speedupMeasured, false)
  assert.equal(untimed.maximumSpeedupAchieved, false)
  // lanes the caller did not name are the lanes the runner could reach, which it schedules: the seal says which it had
  const unlaned = evaluateMaximumSpeedupSeal({ cores: 10, stepCount: 127, sumMs: 1957383, wallMs: 1700295 })
  assert.equal(unlaned.lanesMeasured, false)
  assert.equal(unlaned.lanes, 10)
  assert.equal(unlaned.empiricalSpeedup, 1.15)
  // a run that was timed on lanes it counted still seals, and says that residency was never measured
  const timed = evaluateMaximumSpeedupSeal({ lanes: 8, cores: 8, stepCount: 16, sumMs: 8000, wallMs: 1200 })
  assert.equal(timed.empiricalSpeedup, 6.67)
  assert.equal(timed.lanesMeasured, true)
  assert.equal(timed.speedupMeasured, true)
  assert.equal(timed.maximumSpeedupAchieved, true)
  assert.equal(timed.ramSpace.ramTelemetryProvided, false)
  assert.equal(timed.ramSpace.ramResidentComplete, null)
  // and residency measured is residency answered, in either direction
  const resident = evaluateMaximumSpeedupSeal({ lanes: 8, cores: 8, stepCount: 16, sumMs: 8000, wallMs: 1200, availableRamBytes: 8 * 2 ** 30, totalRamBytes: 16 * 2 ** 30, swapBytes: 0, uuidSpaceBudgetBytes: 2 ** 24, uuidSpaceRamBytes: 4096, uuidSpaceEvictions: 0, catalogProductsTotal: 4, catalogProductsResident: 4, nonProductEntries: 0 })
  assert.equal(resident.ramSpace.ramTelemetryProvided, true)
  assert.equal(resident.ramSpace.ramResidentComplete, true)
  const evicted = evaluateMaximumSpeedupSeal({ lanes: 8, cores: 8, stepCount: 16, sumMs: 8000, wallMs: 1200, availableRamBytes: 8 * 2 ** 30, totalRamBytes: 16 * 2 ** 30, swapBytes: 0, uuidSpaceBudgetBytes: 2 ** 24, uuidSpaceRamBytes: 4096, uuidSpaceEvictions: 3, catalogProductsTotal: 4, catalogProductsResident: 4, nonProductEntries: 0 })
  assert.equal(evicted.ramSpace.ramResidentComplete, false)
})
