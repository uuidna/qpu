// ISO/IEC/IEEE 29119-3 test cases for the agent's shell: a command that would skip or tamper with a gate is refused before it runs, and one
// that leaves every gate to decide passes.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ML_DSA_44, ML_DSA_87 } from '../../../../../../../../4/3/a/3/9/a/e/6/index.ts'
import { observeDevice, RECEIPT_ELEMENTS, WORKFLOW_RULES, gateReceipts, measureDevice, receiptSigned, receiptVerification, releaseConditions, resolutionUncertainty, signReceipt, gateTheGates, type RetireWorkspace, type CatchupBranch } from './index.ts'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { EXAMPLES } from '../../../../../../../../9/d/4/f/e/4/4/2/index.ts'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'

const unbypassed = WORKFLOW_RULES.find((r) => r.rule === 'unbypassed')!
const judge = (command?: string) => unbypassed.decide({ tool: { name: 'Bash', writes: null, ...(command === undefined ? {} : { command }) } })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every command that skips or tampers with a gate is refused before it runs, naming the pattern it matches. */
test('every command that skips or tampers with a gate is refused before it runs, naming the pattern it matches', () => {
  assert.ok(unbypassed.appliesTo.includes('pre-tool'))
  for (const command of [
    'git commit --no-verify -m x',
    'git push --no-verify',
    'git commit -n -m x',
    'git commit -anm x',
    'git -c core.hooksPath=/dev/null commit -m x',
    'git config core.hooksPath .nohooks',
    'rm -rf .githooks',
    'mv .githooks /tmp/x',
    'pkill -f "index.ts hook pre-commit"',
    'kill 123 && pkill qpu-staged',
    'rm -f .git/index.lock',
    'git push --force origin main',
    'git push -f',
    'git push origin +main',
    'QPU_HOLD=1 git commit -m x',
  ]) {
    const v = judge(command)
    assert.equal(v.holds, false, command)
    assert.match(v.evidence, /refused/, command)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a command that leaves every gate to decide passes, and a tool with no command passes. */
test('a command that leaves every gate to decide passes, and a tool with no command passes', () => {
  // admitted: a read of the tree or the machine door's runner, and nothing else
  for (const command of [
    'git log -n 5',
    'cd src && git status',
    'grep -n "a|b" README.md | head -3',
    'node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts commit -m "run the gates" 2>&1',
  ]) assert.equal(judge(command).holds, true, command)
  // refused: whatever is not admitted, however it is spelled
  for (const command of [
    'git commit -F ../msg.txt',
    'git push origin claude/audit-fixes',
    'lake run index',
    'node --test src/quantum/uuid/programs/f/1/d/1/3/a/e/6/index.test.ts',
    'env python3 -c 1',
    'bash -c "ls"',
    'echo x > out.txt',
    'cat $(ls)',
  ]) assert.equal(judge(command).holds, false, command)
  assert.equal(judge().holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a receipt passes only carrying every element ISO asks of physical evidence or owing it by its open lead, its signature verifying under the signer, and each one lacking is named with the standard that asks it. */
test('a receipt passes only carrying every element ISO asks of physical evidence or owing it by its open lead, its signature verifying under the signer, and each one lacking is named with the standard that asks it', () => {
  const seed = '11'.repeat(32), signer = Array.from(ML_DSA_44.keygen(Uint8Array.from({ length: 32 }, () => 0x11)).publicKey, (x) => x.toString(16).padStart(2, '0')).join('')
  const base = { uuid: '00000000-0000-4000-8000-000000000000', sha256: '0'.repeat(64) }
  const whole = { ...base, measurement: measureDevice({ uuid: base.uuid, facts: { memoryBytes: 1024, buildMs: 5 } }), process: { record: 'next doi:gen abc1234' }, verification: receiptVerification((name, args) => call(name, args).result?.structuredContent) }
  Object.assign(whole, { timestamp: { authority: 'nist-beacon', token: whole.verification.nist.clock.outputValue } })
  const signed = { ...whole, signature: signReceipt(whole, seed, signer) }
  const judged = gateReceipts([{ name: 'whole', receipt: signed }], signer)
  assert.deepEqual([judged.holds, judged.violations, [...judged.owed].sort()], [true, [], ['receipt-attestation', 'receipt-calibration']])
  assert.deepEqual(whole.measurement.map((m) => [m.quantity, m.value, m.unit, m.uncertainty]), [['total memory', 1024, 'B', 0.2887], ['build duration', 5, 'ms', 0.2887]])
  assert.equal(resolutionUncertainty(1), 0.2887)
  // a signature under another key, or over another receipt, is no signature; a seed that is not the signer's signs nothing
  assert.deepEqual([receiptSigned(signed, signer), receiptSigned(signed), receiptSigned({ ...signed, sha256: '1'.repeat(64) }, signer)], [true, false, false])
  assert.throws(() => signReceipt(whole, seed), /signs no receipt/)
  for (const e of RECEIPT_ELEMENTS) assert.ok(e.standard.length > 0, e.element)
  const carried = ['signature', 'measurement', 'uncertainty', 'process record', 'nist verification', 'cern verification', 'time-stamp token'], bare = gateReceipts([{ name: 'bare', receipt: base }], signer)
  assert.deepEqual([bare.holds, bare.violations.length], [false, carried.length])
  for (const e of RECEIPT_ELEMENTS.filter((x) => carried.includes(x.element))) assert.ok(bare.violations.some((v) => v.includes(e.element) && v.includes(e.standard)), e.element)
  // the tree's own receipts, as the gate reads them before a commit
  const held = gateReceipts()
  assert.ok(held.holds, held.evidence)
  assert.ok(WORKFLOW_RULES.some((r) => r.rule === 'receipted' && r.appliesTo.includes('pre-commit') && r.appliesTo.includes('pre-push')))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a release waits until the 1000-bit integer is factored through the QPU and every one of the seven Clay problems is proved in the kernel and verified by Clay's rules, all decided by the tree's own answers replayed now. */
test('a release waits until the 1000-bit integer is factored through the QPU and every one of the seven Clay problems is proved in the kernel and verified by Clay\'s rules', () => {
  const r = releaseConditions({ examples: EXAMPLES, call: (name, args = {}) => call(name, args).result?.structuredContent })
  assert.equal(r.phase, 'releasable')
  assert.equal(r.bits, 1000)
  assert.deepEqual(r.problems.map((p) => p.id), ['p-vs-np', 'hodge', 'riemann', 'yang-mills', 'navier-stokes', 'birch-swinnerton-dyer', 'poincare'])
  assert.equal(r.rules[0]?.rule, 'a solution of one of the seven problems')
  assert.ok(r.problems.every((p) => p.holds === (p.proved && p.verified) && (p.proved ? p.stated : true)))
  assert.equal(r.solved, r.problems.every((p) => p.holds))
  assert.equal(r.holds, r.factored && r.solved && r.examples.holds && r.unverified.length === 0 && r.unverifiable.length === 0 && r.iso.holds)
  assert.equal(r.examples.total, r.examples.agreed + r.examples.disagreed.length)
  // as the receipts state today: five are stated in Lean (Riemann in Mathlib, four in Qpu.General.Millennium), two wait on foundations
  // Mathlib lacks, no kernel theorem proves any of them, none is verified
  // by Clay's rules, and the integer is not factored, so the release waits
  assert.deepEqual(r.problems.filter((p) => p.stated).map((p) => p.id), ['p-vs-np', 'riemann', 'navier-stokes', 'birch-swinnerton-dyer', 'poincare'])
  assert.deepEqual(r.problems.filter((p) => !p.stated).map((p) => p.lead), ['clay-statement-hodge', 'clay-statement-yang-mills'])
  // each formalisation a quantum program: addressed by its content, its fourteen witnesses each mapped back exactly
  assert.ok(r.problems.filter((p) => p.stated).every((p) => p.program !== null && p.program.faces === 14 && p.program.exact && p.program.witnesses.length === 14))
  assert.deepEqual([r.problems.some((p) => p.proved), r.problems.some((p) => p.verified)], [false, false])
  assert.deepEqual([r.factored, r.solved, r.holds], [false, false, false])
  // every example quantumlib publishes with its output agrees with the answer the doors give
  assert.deepEqual([r.examples.total > 0, r.examples.agreed, r.examples.disagreed, r.examples.holds], [true, r.examples.total, [], true])
  assert.equal(call('repository', { releasable: true }).result?.structuredContent?.holds, false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every receipt carries what NIST and CERN publish, verified: the beacon pulse chained to the one before it, each cited CERN record by its own DOI with the counts the kernel states. */
test('every receipt carries what NIST and CERN publish, verified: the beacon pulse chained to the one before it, each cited CERN record by its own DOI with the counts the kernel states', () => {
  const v = receiptVerification((name, args) => call(name, args).result?.structuredContent)
  assert.ok(v.nist.checked > 0)
  assert.equal(v.nist.passed, v.nist.checked)
  assert.ok(v.nist.verdicts.some((x) => x.theorem === 'textbook_precommitment_is_sha512' && x.passed))
  assert.equal(v.cern.records.length, 4)
  assert.ok(v.cern.records.every((r) => r.sealed && r.doiHolds && r.kernel), JSON.stringify(v.cern.records))
  assert.equal(v.quantumlib.total, v.quantumlib.agreed + v.quantumlib.disagreed.length)
  assert.equal(v.quantumlib.rows.length, v.quantumlib.total)
  // a record whose counts the kernel does not state is not verified, nor a pulse that does not follow the one before it
  const off = receiptVerification((name, args) => { const s = call(name, args).result?.structuredContent; return name === 'attest' && args.op === 'experience' ? { ...s, rows: s.rows.map((r: { events: number }) => ({ ...r, events: r.events + 1 })) } : s })
  assert.ok(off.cern.records.every((r) => !r.kernel))
  // the verified quantum clock is every receipt's time-stamp, and every clay case's: each case proved by kernel-accepted theorems
  assert.ok(v.nist.clock.holds)
  const cases = (call('clay', {}).result?.structuredContent as { relations: { receipt: { holds: boolean; timestamp: { token: string } | null; proof: string[] } }[] }).relations
  assert.ok(cases.length > 0 && cases.every((r) => r.receipt.holds && r.receipt.timestamp?.token === v.nist.clock.outputValue && r.receipt.proof.length > 0))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every reading a device recorded is in its receipt, each number a measurement with its unit and uncertainty and everything else an observation, its identifiers pseudonymised. */
test('every reading a device recorded is in its receipt, each number a measurement with its unit and uncertainty and everything else an observation, its identifiers pseudonymised', () => {
  const facts = { memoryBytes: 1024, cpuUserMs: 7, load1: 1.5, cpuMHz: [3200, 3200], cores: 8, platform: 'darwin', identifiers: { hostname: 'a'.repeat(64) } }
  const m = measureDevice({ uuid: 'u', facts }), o = observeDevice({ uuid: 'u', facts })
  assert.deepEqual(m.map((x) => [x.quantity, x.value, x.unit]), [['total memory', 1024, 'B'], ['cpuUserMs', 7, 'ms'], ['load1', 1.5, '1'], ['cpuMHz[0]', 3200, 'MHz'], ['cpuMHz[1]', 3200, 'MHz'], ['cores', 8, '1']])
  assert.ok(m.every((x) => x.uncertainty > 0 && x.instrument === 'u'))
  assert.deepEqual(o.map((x) => x.quality), ['platform', 'identifiers'])
  assert.ok(!o.some((x) => /\b(?!a{64})[0-9a-f]{2}(:[0-9a-f]{2}){5}\b/.test(x.observed)), 'no MAC address is recorded as it is')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every gate is an ISO quality gate itself, decided by a kernel theorem, auditing a registered standard, and repairing or teaching what it refuses. */
test('every gate is an ISO quality gate itself, decided by a kernel theorem, auditing a registered standard, and repairing or teaching what it refuses', () => {
  assert.deepEqual(gateTheGates(), [])
  assert.ok(WORKFLOW_RULES.some((r) => r.rule === 'gated') && WORKFLOW_RULES.every((r) => r.standard.startsWith('ISO')))
  assert.ok(WORKFLOW_RULES.find((r) => r.rule === 'linked')?.fix?.[0]?.tool === 'textbook')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a release waits while any ISO standard the register names is met neither by a theorem nor by a certificate an accredited body issued. */
test('a release waits while any ISO standard the register names is met neither by a theorem nor by a certificate an accredited body issued', async () => {
  const { isoConditions } = await import('./index.ts')
  const { ISO, ISO_STANDARDS, ISO_THIRD_PARTY, ISO_CERTIFICATES } = await import('../../../../../../../../b/4/2/5/4/0/d/7/index.ts')
  const iso = isoConditions()
  assert.equal(iso.standards, ISO_STANDARDS.length)
  // each open standard is one with no witness and no recorded certificate, and the gate holds exactly when there is none
  const certified = new Set(ISO_CERTIFICATES.map((c) => c.standard))
  assert.deepEqual(iso.open, ISO_STANDARDS.filter((s) => s.witness === null && !certified.has(s.reference)).map((s) => s.reference))
  assert.equal(iso.holds, iso.open.length === 0)
  assert.equal(iso.passed, iso.holds, 'the runner fails the step when the gate does not hold')
  // the standards only a third party answers for are open until their certificate is recorded (the author's choice: block until certified)
  for (const r of ISO_THIRD_PARTY) assert.equal(iso.open.includes(r), !certified.has(r), r)
  // the frontend's standards are named: the quantum OS's interface answers to them
  for (const key of ['iso9241_110', 'iso9241_11', 'iso9241_171', 'iso40500', 'iso30071_1'] as const) assert.ok(ISO_STANDARDS.some((s) => s.reference === ISO[key]), key)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the programs rule refuses non-index code files inside src/quantum/uuid/programs while allowing JSON data fixtures and index.* surfaces. */
test('the programs rule refuses non-index code files inside src/quantum/uuid/programs while allowing JSON data fixtures and index.* surfaces', () => {
  const rule = WORKFLOW_RULES.find((r) => r.rule === 'programs')!
  assert.equal(rule.decide({ staged: { diff: '+++ b/src/quantum/uuid/programs/f/1/d/1/3/a/e/6/helper.ts\n' } }).holds, false)
  assert.equal(rule.decide({ staged: { diff: '+++ b/src/quantum/uuid/programs/3/8/5/9/0/2/0/f/cirq.json\n' } }).holds, true)
  assert.equal(rule.decide({ staged: { diff: '+++ b/src/quantum/uuid/programs/f/1/d/1/3/a/e/6/index.ts\n' } }).holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a commit that completes a merge is read for its own code: a file the merged parent already holds is not logic outside the programs, and only the lines the merged parent does not hold count as growth. */
test('a commit that completes a merge is read for its own code: a file the merged parent already holds is not logic outside the programs, and only the lines the merged parent does not hold count as growth', () => {
  const programs = WORKFLOW_RULES.find((r) => r.rule === 'programs')!
  const lane = 'src/quantum/uuid/programs/4/3/a/3/9/a/e/6/index.slh.ts', helper = 'src/quantum/uuid/programs/f/1/d/1/3/a/e/6/helper.ts'
  assert.equal(programs.decide({ staged: { diff: `+++ b/${lane}\n` } }).holds, false)
  assert.equal(programs.decide({ staged: { diff: `+++ b/${lane}\n`, parents: [lane] } }).holds, true)
  // the merged parent holds the lane and not the helper: the helper is this commit's own and is still refused, by name
  const mixed = programs.decide({ staged: { diff: `+++ b/${lane}\n+++ b/${helper}\n`, parents: [lane] } })
  assert.equal(mixed.holds, false)
  assert.ok(mixed.evidence.includes(helper) && !mixed.evidence.includes(lane))
  const file = 'src/quantum/uuid/programs/f/1/d/1/3/a/e/6/index.ts'
  const diffOf = (added: string[], removed: string[] = []) => `diff --git a/${file} b/${file}\n--- a/${file}\n+++ b/${file}\n@@ -1,${removed.length} +1,${added.length} @@\n${removed.map((l) => `-${l}\n`).join('')}${added.map((l) => `+${l}\n`).join('')}`
  const folded = (staged: { diff: string; merged?: string }) => {
    const r = call('repository', { workflow: 'pre-commit', facts: { staged } })
    assert.ok('result' in r)
    return (r.result as { structuredContent: { decision: { rules: { rule: string; holds: boolean | null; evidence: string }[] } } }).structuredContent.decision.rules.find((x) => x.rule === 'folded')!
  }
  const mains = 'const mains = 1', own = 'const own = 2', gone = 'const gone = 3', both = 'const both = 4'
  // no merge: every added and removed line is the commit's own
  const whole = folded({ diff: diffOf([mains, own], [gone, both]) })
  assert.match(whole.evidence, new RegExp(`^${mains.length + own.length} byte\\(s\\) of code added, ${gone.length + both.length} removed`))
  // a merge: against the merged parent the staged tree adds only its own line and removes only the line both parents held
  const merge = folded({ diff: diffOf([mains, own], [gone, both]), merged: diffOf([own], [both]) })
  assert.match(merge.evidence, new RegExp(`^${own.length} byte\\(s\\) of code added, ${both.length} removed`))
  // a line named twice is the commit's own as often as both diffs name it
  const twice = folded({ diff: diffOf([own, own, mains]), merged: diffOf([own]) })
  assert.match(twice.evidence, new RegExp(`^${own.length} byte\\(s\\) of code added, 0 removed`))
  // a file taken as the merged parent holds it is not named against that parent: none of it is growth, and the rule holds
  const taken = folded({ diff: diffOf([mains]), merged: '' })
  assert.match(taken.evidence, /^0 byte\(s\) of code added, 0 removed/)
  assert.deepEqual([whole.holds, taken.holds], [true, true])
  assert.equal(folded({ diff: diffOf([mains, own]) }).holds, false)
  assert.equal(folded({ diff: diffOf([mains, own]), merged: diffOf([own]) }).holds, false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a receipt's signature is verified by the ML-DSA set it names, so an ML-DSA-87 receipt verifies under an ML-DSA-87 signer, and a set FIPS 204 does not define is refused. */
test('a receipt\'s signature is verified by the ML-DSA set it names, so an ML-DSA-87 receipt verifies under an ML-DSA-87 signer, and a set FIPS 204 does not define is refused', () => {
  const k = ML_DSA_87.keygen(new Uint8Array(32).fill(0x22)), hexOf = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('')
  const r = { uuid: '00000000-0000-4000-8000-000000000000', sha256: '0'.repeat(64) }, message = `${r.uuid} ${r.sha256}`, signer = hexOf(k.publicKey)
  const value = hexOf(ML_DSA_87.sign(new TextEncoder().encode(message), k.secretKey, { deterministic: true }))
  assert.deepEqual([
    receiptSigned({ ...r, signature: { algorithm: 'ML-DSA-87', fips: 204, key: signer, message, value } }, signer),
    receiptSigned({ ...r, signature: { algorithm: 'ML-DSA-44', fips: 204, key: signer, message, value } }, signer),
    receiptSigned({ ...r, signature: { algorithm: 'RSA', fips: 204, key: signer, message, value } }, signer),
    receiptSigned({ ...r, signature: { algorithm: 'toString', fips: 204, key: signer, message, value } }, signer),
  ], [true, false, false, false])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every quantumlib example the receipts compare is held byte for byte at its pinned git blob, and states the output it prints. */
test('every quantumlib example the receipts compare is held byte for byte at its pinned git blob, and states the output it prints', () => {
  const rows = TABLES.QUANTUMLIB_EXAMPLES as readonly { id: string; path: string; blob: string; commit: string; url: string; published: string }[]
  assert.ok(rows.length > 0)
  for (const r of rows) {
    const bytes = readFileSync(`vectors/quantumlib/cirq/${r.path}`)
    assert.equal(createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex'), r.blob, r.id)
    assert.ok(bytes.toString('utf8').includes(r.published), r.id)
    assert.equal(r.url, `https://github.com/quantumlib/Cirq/blob/${r.commit}/${r.path}`)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every receipt carries the published quantumlib examples run through the circuit and algorithm doors, each agreeing with the output it prints and sealed by its address. */
test('every receipt carries the published quantumlib examples run through the circuit and algorithm doors, each agreeing with the output it prints and sealed by its address', () => {
  const q = receiptVerification((name, args) => call(name, args).result?.structuredContent).quantumlib
  assert.equal(q.source, 'quantumlib')
  assert.equal(q.total, (TABLES.QUANTUMLIB_EXAMPLES as readonly unknown[]).length)
  assert.equal(q.agreed, q.total)
  assert.deepEqual(q.disagreed, [])
  assert.ok(q.rows.every((r) => r.agrees && /^[0-9a-f-]{36}$/.test(r.address ?? '') && r.doors.length >= 1), JSON.stringify(q.rows))
  assert.ok(q.rows.some((r) => r.doors.includes('algorithm')))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a release waits while any published quantumlib example disagrees with the answer the doors give. */
test('a release waits while any published quantumlib example disagrees with the answer the doors give', () => {
  const asked = (name: string, args: Record<string, unknown> = {}) => call(name, args).result?.structuredContent
  const agreeing = releaseConditions({ examples: EXAMPLES, call: asked })
  assert.deepEqual([agreeing.examples.total > 0, agreeing.examples.agreed === agreeing.examples.total, agreeing.examples.holds], [true, true, true])
  // a circuit door that flips every measured bit and every amplitude's sign disagrees with every example it answers
  const flipped = releaseConditions({ examples: EXAMPLES, call: (name, args = {}) => { const s = asked(name, args); return name !== 'circuit' ? s : { ...s, bitstrings: s.bitstrings?.map((b: string) => b.replace(/[01]/g, (c) => (c === '0' ? '1' : '0'))), amplitudes: s.amplitudes?.map((x: { re: number; im: number }) => ({ re: -x.re, im: -x.im })) } } })
  assert.equal(flipped.examples.holds, false)
  assert.deepEqual(flipped.examples.disagreed, flipped.examples.rows.map((r) => r.id))
  assert.equal(flipped.holds, false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: retiring a workspace never loses work: what it left uncommitted and a head no branch holds are kept on a new branch kept/<name>, its removal waits until git holds all of it, and nothing is pushed to main or forced. */
test('retiring a workspace never loses work: what it left uncommitted and a head no branch holds are kept on a new branch kept/<name>, its removal waits until git holds all of it, and nothing is pushed to main or forced', () => {
  const w: RetireWorkspace = { path: '/r/qpu-x', name: 'qpu-x', branch: 'topic', head: 'a'.repeat(40), onBranch: true, uncommitted: 0, pushing: false, pushed: true }
  type Plan = { branch: string | null; steps: { at: string; argv: string[]; input?: string }[]; refused: string | null }
  const ask = (workspaces?: readonly RetireWorkspace[], branches: readonly string[] = []) => call('repository', { workflow: 'retire', facts: workspaces ? { workspaces, branches } : {} }).result!.structuredContent as { plans: Plan[]; decision: { rules: { rule: string; holds: boolean | null }[] } }
  const planRetire = (x: RetireWorkspace, branches: readonly string[] = []) => ask([x], branches).plans[0]!
  const argv = (p: Plan) => p.steps.map((s) => `${s.at}: ${s.argv.join(' ')}`)
  // a clean workspace whose branch the remote holds at this head is only removed; one the remote lacks is pushed under its own name
  assert.deepEqual(argv(planRetire(w)), ['tree: git worktree remove /r/qpu-x'])
  assert.deepEqual(argv(planRetire({ ...w, pushed: false })), ['tree: git worktree remove /r/qpu-x', 'tree: git push -u origin refs/heads/topic:refs/heads/topic'])
  // work left uncommitted is kept on its own new branch first, so the branch in flight and its pull request are not touched
  const dirty = planRetire({ ...w, uncommitted: 3 })
  assert.equal(dirty.branch, 'kept/qpu-x')
  assert.deepEqual(argv(dirty), ['workspace: git switch -c kept/qpu-x', 'workspace: git add -A', 'workspace: git commit -F -'])
  assert.match(dirty.steps[2]!.input!, /^Keep the work left in qpu-x\n\n\S/)
  // a detached head no branch holds is anchored on its own branch, with nothing to commit; one a branch holds is only removed
  assert.deepEqual(argv(planRetire({ ...w, branch: null, onBranch: false })), ['workspace: git switch -c kept/qpu-x'])
  assert.deepEqual(argv(planRetire({ ...w, branch: null, pushed: false })), ['tree: git worktree remove /r/qpu-x'])
  // a kept branch already taken is never written over
  assert.ok(planRetire({ ...w, uncommitted: 1 }, ['kept/qpu-x']).refused)
  // main is never pushed from a workspace, and no step is forced
  assert.deepEqual(argv(planRetire({ ...w, branch: 'main', pushed: false })), ['tree: git worktree remove /r/qpu-x'])
  for (const s of [w, { ...w, pushed: false }, { ...w, uncommitted: 2 }, { ...w, branch: null, onBranch: false }].flatMap((x) => planRetire(x).steps)) assert.ok(!s.argv.some((a) => /^(--force|-f)$/.test(a) || a.startsWith('+')), s.argv.join(' '))
  // the retire workflow's rule refuses a removal that would lose work, and allows it once git holds all of it
  const kept = (workspaces?: readonly RetireWorkspace[]) => ask(workspaces).decision.rules.find((r) => r.rule === 'kept')!.holds
  assert.equal(kept([w]), true)
  for (const lost of [{ uncommitted: 1 }, { branch: null, onBranch: false }, { pushing: true }]) assert.equal(kept([w, { ...w, ...lost }]), false, JSON.stringify(lost))
  assert.equal(kept(), null)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: catching a branch up with its base merges it in its own workspace, has the generators write every generated file over the merged tree, and commits only when no hand-written conflict is left and it is deploy green. */
test('catching a branch up with its base merges it in its own workspace, has the generators write every generated file over the merged tree, and commits only when no hand-written conflict is left and it is deploy green', () => {
  const b: CatchupBranch = { name: 'topic', base: 'origin/main', path: '/r/.claude/worktrees/topic', behind: 3, generated: ['README.md'], hand: [], e2e: true, deploy: true }
  type Step = { at: string; argv: string[]; input?: string; mayFail?: boolean }
  type Plan = { name: string; prepare: Step[]; regenerate: Step[]; verify: Step[]; commit: Step[] }
  const ask = (catchup?: readonly CatchupBranch[]) => call('repository', { workflow: 'catchup', facts: catchup ? { catchup } : {} }).result!.structuredContent as { plans: Plan[]; decision: { allowed: boolean; rules: { rule: string; holds: boolean | null }[] } }
  const plan = ask([b]).plans[0]!, argv = (s: readonly Step[]) => s.map((x) => `${x.at}: ${x.argv.join(' ')}`)
  // the merge is made in a workspace of its own and may stop on conflicts; nothing is committed by it
  assert.deepEqual(argv(plan.prepare), ['tree: git worktree add /r/.claude/worktrees/topic topic', 'workspace: git merge --no-ff --no-commit origin/main'])
  assert.equal(plan.prepare[1]!.mayFail, true)
  // the generators run over the merged tree, then the e2e gate and a dry-run deploy, then the commit
  assert.equal(plan.regenerate[0]!.argv.join(' '), 'lake run index')
  assert.ok(plan.regenerate.slice(1).every((s) => s.argv.includes('--write')))
  assert.deepEqual(plan.verify.map((s) => s.argv.at(-1)), [plan.verify[0]!.argv.at(-1), '--containers-rollout=none'])
  assert.equal(plan.verify[0]!.argv[3], 'e2e')
  assert.deepEqual(argv(plan.commit), ['workspace: git add -A', 'workspace: git commit -F -'])
  assert.match(plan.commit[1]!.input!, /^Merge origin\/main into topic\n\n\S/)
  // no step pushes or forces
  for (const s of [...plan.prepare, ...plan.regenerate, ...plan.verify, ...plan.commit]) assert.ok(!s.argv.some((a) => a === 'push' || /^(--force|-f)$/.test(a)), s.argv.join(' '))
  // the catchup workflow's rule commits only a merge with no hand-written conflict left that is deploy green
  const caught = (catchup?: readonly CatchupBranch[]) => ask(catchup).decision.rules.find((r) => r.rule === 'caught')!.holds
  assert.equal(caught([b]), true)
  for (const red of [{ hand: ['src/a.ts'] }, { e2e: false }, { deploy: false }, { e2e: null }]) assert.equal(caught([b, { ...b, ...red }]), false, JSON.stringify(red))
  assert.equal(caught(), null)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the smoke after a deploy probes every tenant host at every path once, holds when every answer is right, and names each probe a host answered wrong or not at all. */
test('the smoke after a deploy probes every tenant host at every path once, holds when every answer is right, and names each probe a host answered wrong or not at all', () => {
  const smoke = (args: Record<string, unknown>) => call('repository', { smoke: args }).result?.structuredContent as Record<string, any>
  const plan = smoke({})
  assert.deepEqual([plan.phase, plan.hosts, plan.requests], ['requests', 2, 14])
  assert.ok(plan.requestList.every((q: { url: string; id: string }) => q.url.startsWith(`https://${q.id.split(' ')[0]}/`)))
  const right = (q: { id: string }) => ({ id: q.id, status: 200, text: q.id.endsWith(' gqai') ? '{"evidenceStatus":"supported","sealed":true}' : q.id.endsWith(' pipe') ? '{"holds":true,"sealed":true}' : '<html>ok</html>' })
  const all = smoke({ answers: plan.requestList.map(right) })
  assert.deepEqual([all.phase, all.holds, all.right, all.required, all.wrong], ['smoke', true, 14, 14, []])
  const host = plan.requestList[0].id.split(' ')[0]
  const answers = plan.requestList.map(right).filter((a: { id: string }) => a.id !== `${host} studio`).map((a: { id: string; text: string }) => (a.id === `${host} gqai` ? { ...a, text: '{"evidenceStatus":"supported","sealed":false}' } : a))
  const some = smoke({ answers })
  assert.deepEqual([some.holds, some.right, some.wrong], [false, 12, [`${host} studio`, `${host} gqai`]])
  assert.match(some.checks.find((c: { id: string }) => c.id === `${host} gqai`).evidence, /answered 200/)
})
