// ISO/IEC/IEEE 29119-3 test cases for the agent's shell: a command that would skip or tamper with a gate is refused before it runs, and one
// that leaves every gate to decide passes.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ML_DSA_44, ML_DSA_87 } from '../../../../../../../../4/3/a/3/9/a/e/6/index.ts'
import { attestReceipt, collapseGates, observeDevice, RECEIPT_ELEMENTS, WORKFLOW_RULES, gateReceipts, heldReceipts, kernelInclusion, measureDevice, receiptEvidence, receiptSigned, receiptVerification, releaseConditions, resolutionUncertainty, signReceipt, gateTheGates, theoremInclusion, theoremLeaves, theoremReceipts, type RetireWorkspace, type CatchupBranch } from './index.ts'
import { RECEIPT_KERNEL } from '../../../../../../../../2/b/c/0/d/1/3/d/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { theoremEvidence, verifyingDoors } from '../../../../../../../../e/5/1/d/e/c/1/5/index.ts'
import { merkleTree } from '../../../../../../../../e/1/9/1/6/4/9/c/index.ts'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { TEST_INTEGER_DECIMAL } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { createAuthorizedReleaseTeamContext } from '../../../../../../../../sdk/payload/runtime/index.ts'
import { uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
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
    'node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts next --offline',
    'node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts next --fast',
    'node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts commit --no-verify -m x',
    'node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts commit --force -m x',
  ]) assert.equal(judge(command).holds, false, command)
  assert.equal(judge('node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts next --full').holds, true)
  assert.equal(judge('node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts commit -m "ban --offline hack"').holds, true)
  assert.equal(judge().holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a receipt passes only carrying every element ISO asks of physical evidence or owing it by its open lead, its signature verifying under the signer, and each one lacking is named with the standard that asks it. */
test('a receipt passes only carrying every element ISO asks of physical evidence or owing it by its open lead, its signature verifying under the signer, and each one lacking is named with the standard that asks it', () => {
  const seed = '11'.repeat(32), signer = Array.from(ML_DSA_44.keygen(Uint8Array.from({ length: 32 }, () => 0x11)).publicKey, (x) => x.toString(16).padStart(2, '0')).join('')
  const base = { uuid: '00000000-0000-4000-8000-000000000000', sha256: '0'.repeat(64) }
  const whole = { ...base, measurement: measureDevice({ uuid: base.uuid, facts: { memoryBytes: 1024, buildMs: 5 } }), process: { record: 'next doi:gen abc1234' }, verification: receiptVerification((name, args) => call(name, args).result?.structuredContent) }
  Object.assign(whole, { timestamp: { authority: 'nist-beacon', token: whole.verification.nist.clock.outputValue } })
  const signed = { ...whole, signature: signReceipt(whole, seed, signer) }, attested = { ...signed, attestation: attestReceipt(signed, seed, signer) }
  const judged = gateReceipts([{ name: 'whole', receipt: attested }], signer)
  assert.deepEqual([judged.holds, judged.violations, judged.owed], [true, [], []])
  assert.equal(receiptEvidence('whole', attested, signer).ready, true)
  // the attestation signs the whole receipt once every other element holds: a reading changed after it, or a receipt lacking an element, attests nothing
  const lacks = (r: Record<string, unknown>) => receiptEvidence('x', r, signer).elements.filter((e) => !e.holds).map((e) => e.element)
  assert.deepEqual(lacks({ ...attested, measurement: whole.measurement.map((m, i) => (i ? m : { ...m, value: m.value + 1 })) }), ['attestation'])
  const unprocessed = { ...signed, process: undefined }
  assert.deepEqual(lacks({ ...unprocessed, attestation: attestReceipt(unprocessed, seed, signer) }), ['attestation', 'process record'])
  assert.equal(receiptEvidence('x', unprocessed, signer).ready, false)
  assert.deepEqual(whole.measurement.map((m) => [m.quantity, m.value, m.unit, m.uncertainty]), [['total memory', 1024, 'B', 0.2887], ['build duration', 5, 'ms', 0.2887]])
  assert.equal(resolutionUncertainty(1), 0.2887)
  // a signature under another key, or over another receipt, is no signature; a seed that is not the signer's signs nothing
  assert.deepEqual([receiptSigned(signed, signer), receiptSigned(signed), receiptSigned({ ...signed, sha256: '1'.repeat(64) }, signer)], [true, false, false])
  assert.throws(() => signReceipt(whole, seed), /signs no receipt/)
  const stdOf = (e: (typeof RECEIPT_ELEMENTS)[number], r: Parameters<typeof receiptEvidence>[1]) => (typeof e.standard === 'function' ? e.standard(r) : e.standard)
  for (const e of RECEIPT_ELEMENTS) assert.ok(stdOf(e, base).length > 0, e.element)
  const carried = ['signature', 'measurement', 'uncertainty', 'process record', 'nist verification', 'cern verification', 'quantumlib verification', 'time-stamp token'], bare = gateReceipts([{ name: 'bare', receipt: base }], signer)
  assert.deepEqual([bare.holds, bare.violations.length], [false, carried.length])
  for (const e of RECEIPT_ELEMENTS.filter((x) => carried.includes(x.element))) assert.ok(bare.violations.some((v) => v.includes(e.element) && v.includes(stdOf(e, base))), e.element)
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
  assert.equal(r.holds, r.factored && r.solved)
  // as the receipts state today: five are stated in Lean (Riemann in Mathlib, four in Qpu.General.Millennium), two wait on foundations
  // Mathlib lacks, no kernel theorem proves any of them, none is verified
  // by Clay's rules, and the integer is not factored, so the release waits
  assert.deepEqual(r.problems.filter((p) => p.stated).map((p) => p.id), ['p-vs-np', 'riemann', 'navier-stokes', 'birch-swinnerton-dyer', 'poincare'])
  assert.deepEqual(r.problems.filter((p) => !p.stated).map((p) => p.lead), ['clay-statement-hodge', 'clay-statement-yang-mills'])
  // each formalisation a quantum program: addressed by its content, its fourteen witnesses each mapped back exactly
  assert.ok(r.problems.filter((p) => p.stated).every((p) => p.program !== null && p.program.faces === 14 && p.program.exact && p.program.witnesses.length === 14))
  assert.deepEqual([r.problems.some((p) => p.proved), r.problems.some((p) => p.verified)], [false, false])
  assert.deepEqual([r.factored, r.solved, r.holds], [false, false, false])
  const anonReleasable = call('repository', { releasable: true })
  assert.equal((anonReleasable.error as { code?: number; message?: string } | undefined)?.code, -32003)
  assert.equal(anonReleasable.error?.message, 'team-required-for-test-integer')
  const authReleasable = call('repository', { releasable: true }, createAuthorizedReleaseTeamContext())
  assert.equal(authReleasable.result?.structuredContent?.phase, 'releasable')
  assert.equal(authReleasable.result?.structuredContent?.holds, false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a Clay rule the compete door judges satisfied counts as met, so a problem can be verified by Clay's rules. */
test('a Clay rule the compete door judges satisfied counts as met, so a problem can be verified by Clay\'s rules', () => {
  const answer = (name: string, args: Record<string, unknown> = {}) => call(name, args).result?.structuredContent
  // the door's statuses are satisfied, pending, closed and open; every Clay rule judged satisfied verifies every problem
  const r = releaseConditions({ examples: EXAMPLES, call: (name, args = {}) => { const s = answer(name, args); return name === 'compete' ? { ...s, competitions: s.competitions.map((c: { id: string; rules: object[] }) => c.id === 'clay-millennium' ? { ...c, rules: c.rules.map((x) => ({ ...x, status: 'satisfied' })) } : c) } : s } })
  assert.ok(r.rules.length > 0 && r.rules.every((x) => x.met), JSON.stringify(r.rules))
  assert.ok(r.problems.every((p) => p.verified))
  // and one rule still pending verifies none
  const one = releaseConditions({ examples: EXAMPLES, call: (name, args = {}) => { const s = answer(name, args); return name === 'compete' ? { ...s, competitions: s.competitions.map((c: { id: string; rules: object[] }) => c.id === 'clay-millennium' ? { ...c, rules: c.rules.map((x, i) => ({ ...x, status: i === 0 ? 'pending' : 'satisfied' })) } : c) } : s } })
  assert.ok(one.problems.every((p) => !p.verified))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a kernel theorem whose statement is the problem as its witness states it counts as proved; its negation only where Clay accepts either, and never one resting on sorry. */
test('a kernel theorem whose statement is the problem as its witness states it counts as proved; its negation only where Clay accepts either, and never one resting on sorry', () => {
  // each witness is em on the problem, (S) ∨ ¬S as the index prints it, so S is its right side after ¬
  const stated = (key: string) => { const w = THEOREMS.find((t) => t.key === key)!.statement.replace(/\s+/g, ' ').trim(), s = w.slice(w.length - (w.length - 6) / 2); assert.equal(w, `(${s}) ∨ ¬${s}`); return s }
  const theorem = (key: string, statement: string, axioms = ['propext', 'Classical.choice', 'Quot.sound']) => ({ key, module: 'Qpu.General.Millennium', handle: '', hex: '', statement, tex: '', axioms, deps: [], bound: false })
  const theorems = [...THEOREMS,
    theorem('Millennium.poincare', stated('Millennium.poincare_stated')),
    theorem('Millennium.not_pEqualsNP', `¬${stated('Millennium.pEqualsNP_stated')}`),
    theorem('Millennium.not_bsd', `¬${stated('Millennium.birchSwinnertonDyer_stated')}`),
    theorem('Millennium.navierStokes', stated('Millennium.navierStokes_stated'), ['propext', 'sorryAx'])]
  const r = releaseConditions({ examples: EXAMPLES, call: (name, args = {}) => call(name, args).result?.structuredContent, theorems })
  assert.deepEqual(r.problems.filter((p) => p.proved).map((p) => [p.id, p.proof]), [['p-vs-np', 'Millennium.not_pEqualsNP'], ['poincare', 'Millennium.poincare']])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every receipt carries what NIST and CERN publish, verified: the beacon pulse chained to the one before it, each cited CERN record by its own DOI with the counts the kernel states. */
test('every receipt carries what NIST and CERN publish, verified: the beacon pulse chained to the one before it, each cited CERN record by its own DOI with the counts the kernel states', () => {
  const v = receiptVerification((name, args) => call(name, args).result?.structuredContent)
  assert.ok(v.nist.checked > 0)
  assert.equal(v.nist.passed, v.nist.checked)
  assert.ok(v.nist.verdicts.some((x) => x.theorem === 'textbook_precommitment_is_sha512' && x.passed))
  assert.equal(v.cern.records.length, 4)
  assert.ok(v.cern.records.every((r) => r.sealed && r.doiHolds && r.kernel), JSON.stringify(v.cern.records))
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
  // a push to a ref the remote admits only through a pull request, or whose rules were not read, is refused before any step; one it admits passes
  const admitted = WORKFLOW_RULES.find((r) => r.rule === 'admitted')!
  assert.ok(admitted.first && admitted.appliesTo.includes('pre-push'))
  // a rules read that timed out is no answer: the branch the push is on is kept, and only the default branch waits for its rules
  for (const [rules, base, holds] of [[[], false, true], [['non_fast_forward'], false, true], [['pull_request', 'non_fast_forward'], false, false], [null, false, true], [null, true, false]] as const) assert.equal(admitted.decide({ remote: [{ ref: 'refs/heads/x', base, rules }] }).holds, holds)
})
  // green names the run whose receipt it read, by the receipt's address and time, so a verdict that does not move is traced to its run
  const green = WORKFLOW_RULES.find((r) => r.rule === 'green')!, run = green.decide({ receipt: { steps: [{ name: 'a', status: 'green', receipt: uuid('a') }], run: THEOREMS[0]!.key, date: THEOREMS[1]!.key } })
  assert.ok(run.holds === true && run.evidence.includes(THEOREMS[0]!.key) && run.evidence.includes(THEOREMS[1]!.key), run.evidence)
  // a receipt that names no run reads as before: the run's sentence is added to the evidence, never put in place of it
  const plain = green.decide({ receipt: { steps: [{ name: 'a', status: 'green', receipt: uuid('a') }] } }).evidence; assert.ok(run.evidence.startsWith(plain) && run.evidence.length > plain.length, plain)
  const missing = green.decide({ receipt: { steps: [{ name: 'a', status: 'green' }] } })
  assert.equal(missing.holds, false, missing.evidence)
  assert.ok(missing.evidence.includes('unreceipted: a'), missing.evidence)
  const uid = uuid('a'), badId = uid.slice(0, 14) + (uid[14] === '4' ? '0' : '4') + uid.slice(15)
  const tampered = green.decide({ receipt: { steps: [{ name: 'a', status: 'green', receipt: badId }] } })
  assert.equal(tampered.holds, false, tampered.evidence)
  assert.ok(tampered.evidence.includes('unreceipted: a'), tampered.evidence)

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
  const w: RetireWorkspace = { path: '/r/qpu-x', name: 'qpu-x', branch: 'topic', head: 'a'.repeat(40), onBranch: true, uncommitted: 0, pushing: false, pushed: true, differs: ['src/x.ts'] }
  type Plan = { branch: string | null; steps: { at: string; argv: string[]; input?: string }[]; refused: string | null }
  const ask = (workspaces?: readonly RetireWorkspace[], branches: readonly string[] = []) => call('repository', { workflow: 'retire', facts: workspaces ? { workspaces, branches } : {} }).result!.structuredContent as { plans: Plan[]; decision: { rules: { rule: string; holds: boolean | null }[] } }
  const planRetire = (x: RetireWorkspace, branches: readonly string[] = []) => ask([x], branches).plans[0]!
  const argv = (p: Plan) => p.steps.map((s) => `${s.at}: ${s.argv.join(' ')}`)
  // a clean workspace whose branch the remote holds at this head is only removed; one the remote lacks is pushed under its own name
  assert.deepEqual(argv(planRetire(w)), ['tree: git worktree remove /r/qpu-x'])
  assert.deepEqual(argv(planRetire({ ...w, pushed: false })), ['tree: git worktree remove /r/qpu-x', 'tree: git push -u origin refs/heads/topic:refs/heads/topic'])
  // a branch whose work main already holds (merged, squashed or not) is never pushed back: merged into main it changes no file but those the
  // generators write, and its ref is deleted only at the head measured; a hand-written file it would change, or one unmeasured, keeps the push
  const deleted = ['tree: git worktree remove /r/qpu-x', `tree: git update-ref -d refs/heads/topic ${'a'.repeat(40)}`]
  assert.deepEqual(argv(planRetire({ ...w, pushed: false, differs: [] })), deleted)
  assert.deepEqual(argv(planRetire({ ...w, pushed: false, differs: ['.zenodo.json', 'README.md', 'docs/mcp.md', 'src/quantum/README.md'] })), deleted)
  assert.deepEqual(argv(planRetire({ ...w, differs: [] })), deleted)
  assert.deepEqual(argv(planRetire({ ...w, pushed: false, differs: ['README.md', 'src/x.ts'] })).at(-1), 'tree: git push -u origin refs/heads/topic:refs/heads/topic')
  assert.deepEqual(argv(planRetire({ ...w, pushed: false, differs: null })).at(-1), 'tree: git push -u origin refs/heads/topic:refs/heads/topic')
  assert.deepEqual(argv(planRetire({ ...w, branch: 'main', pushed: false, differs: [] })), ['tree: git worktree remove /r/qpu-x'])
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
  // a branch a worktree already holds is merged there: git adds no second worktree for a branch one holds
  assert.deepEqual(argv(ask([{ ...b, held: true }]).plans[0]!.prepare), ['workspace: git merge --no-ff --no-commit origin/main'])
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

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the kernel receipt holds every theorem at its Lean address under one RFC 6962 root, verifies by its own content, is held and signed like every receipt, and a theorem's audit path reaches its root. */
test('the kernel receipt holds every theorem at its Lean address under one RFC 6962 root, verifies by its own content, is held and signed like every receipt, and a theorem\'s audit path reaches its root', () => {
  const leaves = theoremLeaves(), k = kernelInclusion()
  // one leaf for each theorem, in the index's order; two names of one Lean term share its address, and each still has its own leaf
  assert.equal(leaves.length, THEOREMS.length)
  assert.deepEqual(leaves.map((l) => l.key), THEOREMS.map((t) => t.key))
  assert.ok(leaves.every((l) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(l.address) && /^[0-9a-f]{64}$/.test(l.sha256)))
  assert.deepEqual([k.receipt, k.leaves, k.sealed, k.rooted, k.holds], [(RECEIPT_KERNEL as { uuid: string }).uuid, leaves.length, true, true, true])
  // held with every other receipt, each element carried or owed by its open lead
  assert.ok(heldReceipts().some((r) => r.name === 'RECEIPT_KERNEL'))
  const elements = receiptEvidence('RECEIPT_KERNEL', RECEIPT_KERNEL).elements
  assert.deepEqual(elements.filter((e) => !e.holds).map((e) => [e.element, e.owed]), [])
  // one theorem's audit path: as many siblings as the tree has levels at that leaf, verified by the seal door's own reading of RFC 6962
  const at = leaves[7]!, path = theoremInclusion(at.key)!
  assert.deepEqual([path.receipt, path.index, path.leaves, path.leaf, path.root, path.verified], [k.receipt, 7, leaves.length, at.address, k.root, true])
  assert.ok(path.path.length > 0 && path.path.length <= Math.ceil(Math.log2(leaves.length)))
  assert.equal((merkleTree({ leaf: at.address, proof: path.path, root: path.root }) as { verified: boolean }).verified, true)
  // another theorem's address does not reach the root by this path, and a name the kernel does not hold has no path
  assert.equal((merkleTree({ leaf: leaves[8]!.address, proof: path.path, root: path.root }) as { verified: boolean }).verified, false)
  assert.equal(theoremInclusion('no_such_theorem'), null)
  // a receipt of another tree includes none of them
  const other = kernelInclusion({ ...RECEIPT_KERNEL, tree: { rfc: 6962, root: '0'.repeat(64), leaves: leaves.length } })
  assert.deepEqual([other.sealed, other.rooted, other.holds], [false, false, false])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every theorem carries its own identifier and digest, the signature, time-stamp token, measurement, uncertainty and process record of the kernel receipt that includes it, and its verification by each source that confirms it, with nothing lacking. */
test('every theorem carries its own identifier and digest, the signature, time-stamp token, measurement, uncertainty and process record of the kernel receipt that includes it, and its verification by each source that confirms it, with nothing lacking', () => {
  const named = EXAMPLES.map((x) => x.theorem), rows = theoremReceipts(named), receipt = (RECEIPT_KERNEL as { uuid: string }).uuid
  assert.equal(rows.length, THEOREMS.length)
  const of = (key: string) => rows.find((r) => r.key === key)!, state = (r: (typeof rows)[number]) => Object.fromEntries(r.elements.map((e) => [e.element, e]))
  for (const r of rows) {
    const e = state(r)
    assert.ok(r.elements.every((x) => x.holds || x.owed), `${r.key}: ${r.elements.filter((x) => !x.holds && !x.owed).map((x) => x.element).join(', ')}`)
    assert.deepEqual(['identifier', 'digest'].map((n) => [e[n]!.holds, e[n]!.by]), [[true, null], [true, null]], r.key)
    assert.deepEqual(['signature', 'time-stamp token', 'measurement', 'uncertainty', 'calibration', 'attestation', 'process record'].map((n) => [e[n]!.holds, e[n]!.by]), Array.from({ length: 7 }, () => [true, receipt]), r.key)
  }
  // a verification is stated of a theorem only by the source that confirms that theorem, as the evidence gate decides it
  const doors = verifyingDoors(), evidence = theoremEvidence(named)
  const holding = (element: string) => rows.filter((r) => r.elements.some((e) => e.element === element && e.holds)).map((r) => r.key).sort()
  const confirmed = (source: string) => evidence.entries.filter((e) => e.confirmedBy.includes(source)).map((e) => e.key).sort()
  assert.deepEqual(holding('nist verification'), [...doors.nist.theorems].sort())
  assert.deepEqual(holding('cern verification'), [...doors.cern.theorems].sort())
  assert.deepEqual(holding('open data verification'), [])
  assert.deepEqual(holding('worked example'), confirmed('example'))
  assert.ok(doors.nist.theorems.length > 0 && doors.cern.theorems.length > 0 && confirmed('opendata').length > 0 && confirmed('example').length > 0)
  // the claims search confirms no theorem here: its own dated record or an unread candidate work is stated as no verification
  // a theorem no public source confirms states no public verification: it is owed by the open lead, never shown as carried, and a
  // worked example beside it is stated as a worked example; one a public source confirms owes none
  const open = new Set([...confirmed('nist'), ...confirmed('cern')]), unconfirmed = evidence.entries.filter((e) => !open.has(e.key))
  assert.ok(unconfirmed.length > 0 && unconfirmed.every((e) => e.confirmedBy.includes('example')))
  const bareEvidence = theoremEvidence([]), bareRows = theoremReceipts([])
  const bareUnconfirmed = bareEvidence.entries.find((e) => !open.has(e.key) && e.confirmedBy.length === 0)
  assert.ok(bareUnconfirmed)
  assert.deepEqual(bareRows.find((r) => r.key === bareUnconfirmed.key)!.elements.filter((x) => /verification|example/.test(x.element)).map((x) => [x.element, x.holds, x.owed]), [['public data verification', false, 'theorem-public-data-unconfirmed']])
  for (const e of unconfirmed) assert.deepEqual(of(e.key).elements.filter((x) => /verification|example/.test(x.element)).map((x) => [x.element, x.holds, x.owed]), [...(e.confirmedBy.includes('example') ? [['worked example', true, null]] : []), ['public data verification', false, 'theorem-public-data-unconfirmed']], e.key)
  for (const key of open) assert.ok(!of(key).elements.some((e) => e.element === 'public data verification'), key)
  // under a receipt of another tree nothing is carried by inclusion: the five elements are lacking, and each names no receipt
  const stray = theoremReceipts(named, { ...RECEIPT_KERNEL, tree: { rfc: 6962, root: '0'.repeat(64), leaves: rows.length } })[0]!
  assert.deepEqual(stray.elements.filter((e) => !e.holds && !e.owed).map((e) => e.element), ['signature', 'time-stamp token', 'measurement', 'uncertainty', 'process record'])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a new export is proven by one line of the example registry, the one traceability record, and every other hand-written file, the textbook's included, counts as code. */
test('a new export is proven by one line of the example registry, the one traceability record, and every other hand-written file, the textbook\'s included, counts as code', () => {
  const registry = 'src/quantum/uuid/programs/9/d/4/f/e/4/4/2/index.ts', textbook = 'src/quantum/uuid/programs/3/4/7/e/0/c/e/0/index.ts'
  const rules = (diff: string) => Object.fromEntries((call('repository', { workflow: 'pre-commit', facts: { staged: { diff } } }).result!.structuredContent.decision.rules as { rule: string; holds: boolean | null }[]).map((r) => [r.rule, r.holds]))
  const once = rules(`+++ b/scripts/x.ts\n-const a = 1\n-const b = 2\n+export const fooBar = 1\n+++ b/${registry}\n+// proven: fooBar — exercised by x\n`)
  const grown = rules(`+++ b/${textbook}\n+export const grown = [1, 2, 3, 4, 5, 6]\n`)
  assert.deepEqual([once.proven, grown.folded, grown.proven, readFileSync(textbook, 'utf8').split('\n').filter((l) => l.startsWith('// proven')).length], [true, null, false, 0])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: workflow gates collapse against shared theorem and standard clusters at full 122-qubit UUID capacity. */
test('workflow gates collapse against shared theorem and standard clusters at full 122-qubit UUID capacity', () => {
  const folded = collapseGates()
  assert.equal(folded.phase, 'gate-fold')
  assert.equal(folded.totalGates, WORKFLOW_RULES.length)
  assert.ok(folded.collapsedClusters < folded.totalGates)
  assert.ok(folded.recycledGates > 0)
  assert.equal(folded.qubits.used, 122)
  assert.equal(folded.qubits.left, 0)
  assert.equal(folded.qubits.full, true)
  assert.equal(folded.qubits.walked, false)
  assert.equal(folded.qubits.teleport, 1)
  assert.equal(folded.holds, true)
  const viaDoor = call('repository', { collapse: {} }).result?.structuredContent as ReturnType<typeof collapseGates>
  assert.equal(viaDoor.foldAddress, folded.foldAddress)
  assert.equal(viaDoor.holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: releaseConditions exercises the protected 1000-bit test integer under authorized release-team context while unauthenticated callers are refused. */
test('releaseConditions exercises the protected 1000-bit test integer under authorized release-team context while unauthenticated callers are refused', () => {
  const denied = call('algorithm', { name: 'factor', integer: TEST_INTEGER_DECIMAL })
  assert.equal(denied.error?.message, 'team-required-for-test-integer')
  const rel = releaseConditions({
    examples: EXAMPLES,
    call: (name, args = {}, auth) => call(name, args, auth ?? createAuthorizedReleaseTeamContext()).result?.structuredContent,
  })
  assert.equal(rel.examples.holds, true)
  assert.equal(rel.bits, BigInt(TEST_INTEGER_DECIMAL).toString(2).length)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: extended SHELL_HACKS, decidePreToolWorkflow, auditGitBypassBreaches, and test-change-explained gate close agent bypass vectors. */
test('extended SHELL_HACKS, decidePreToolWorkflow, auditGitBypassBreaches, and test-change-explained gate close agent bypass vectors', async () => {
  const { WORKFLOW_RULES, auditGitBypassBreaches, auditTestChangeExplanation, decidePreToolWorkflow } = await import('./index.ts')

  // Extended SHELL_HACKS reject git/env/runner bypass flags
  for (const cmd of [
    'node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts next --offline',
    'node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts next --fast',
    'node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts commit --no-verify -m x',
    'node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts commit --amend -m x',
    'git merge -s ours origin/main',
    'HUSKY=0 git commit -m x',
    'QPU_HOLD=1 git commit -m x',
  ]) {
    const d = decidePreToolWorkflow({ tool: { name: 'run_command', writes: null, command: cmd } })
    assert.equal(d.allowed, false, cmd)
    assert.ok(d.violated.includes('unbypassed'), cmd)
  }

  // doored refuses repo-tree writes (including normalized .agents subdir when writes === 'tree')
  const treeWrite = decidePreToolWorkflow({ tool: { name: 'Edit', writes: 'tree' } })
  assert.equal(treeWrite.allowed, false)
  assert.ok(treeWrite.violated.includes('doored'))

  // 6-vector git bypass breach audit: clean vs every single breach vector
  const clean = auditGitBypassBreaches({
    hookCwd: '/repo/.agents',
    repoRoot: '/repo',
    treeRootNormalized: true,
    preToolImportsFullBarrel: false,
    localSettingsContent: '{}\n',
    workflowFiles: {
      '.github/workflows/ci.yml': 'run: pnpm run next\n',
      '.github/workflows/cron.yml': 'run: pnpm run next --offline\n',
    },
    reflogLines: ['abc commit: clean feature commit'],
    hookScripts: { '.githooks/pre-commit': 'node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts hook pre-commit\n' },
  })
  assert.equal(clean.holds, true)
  assert.equal(clean.cleanCount, 6)
  assert.equal(clean.totalVectors, 6)

  assert.deepEqual(auditGitBypassBreaches({ hookCwd: '/repo/.agents', repoRoot: '/repo', treeRootNormalized: false }).breaches, ['cwd-subpath-doored-bypass'])
  assert.deepEqual(auditGitBypassBreaches({ preToolImportsFullBarrel: true }).breaches, ['pre-tool-full-barrel-deadlock'])
  assert.deepEqual(auditGitBypassBreaches({ localSettingsContent: '{"permissions":{"allow":["Bash(*)"]}}' }).breaches, ['local-settings-override-crack'])
  assert.deepEqual(auditGitBypassBreaches({ workflowFiles: { '.github/workflows/ci.yml': 'pnpm run next --offline --fast' } }).breaches, ['ci-or-cli-hack-flags'])
  assert.deepEqual(auditGitBypassBreaches({ reflogLines: ['def commit (amend): fix'] }).breaches, ['git-history-rewrite-or-ours-merge'])
  assert.deepEqual(auditGitBypassBreaches({ hookScripts: { '.githooks/pre-commit': 'git commit --no-verify' } }).breaches, ['hook-integrity-tamper'])

  // test-change-explained bans .skip/.todo and requires Test-Failure-Explanation: on removed/altered assertions
  const skipDiff = ['+++ b/src/foo.test.ts', '+test.' + 'skip("broken", () => {})', ''].join('\n')
  assert.equal(auditTestChangeExplanation({ diff: skipDiff, message: 'Fix\n\nTest-Failure-Explanation: even with note skip is banned' }).holds, false)
  const modDiff = '+++ b/src/foo.test.ts\n-  assert.equal(x, 1)\n+  assert.equal(x, 2)\n'
  assert.equal(auditTestChangeExplanation({ diff: modDiff, message: 'Fix foo' }).holds, false)
  assert.equal(auditTestChangeExplanation({ diff: modDiff, message: 'Fix foo\n\nTest-Failure-Explanation: expected updated after fixing off-by-one bug' }).holds, true)

  const rule = WORKFLOW_RULES.find((r) => r.rule === 'test-change-explained')!
  assert.ok(rule)
  assert.equal(rule.decide({ staged: { diff: modDiff }, message: 'Fix foo' }).holds, false)
  assert.equal(rule.decide({ staged: { diff: modDiff }, message: 'Fix foo\n\nTest-Failure-Explanation: expected updated after fixing off-by-one bug' }).holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: auditStagedShadcnDiff and strict-shadcn rule gate UI patches and staged diffs in realtime. */
test('auditStagedShadcnDiff and strict-shadcn rule gate UI patches and staged diffs in realtime', async () => {
  const { auditStagedShadcnDiff, gateTheGates, WORKFLOW_RULES } = await import('./index.ts')
  const shadcnRule = WORKFLOW_RULES.find((r) => r.rule === 'strict-shadcn')!
  assert.ok(shadcnRule)
  assert.deepEqual(gateTheGates(), [])
  const cleanDiff = '+++ b/scripts/site.ts\n+<button data-slot="button" type="button">OK</button>\n'
  assert.equal(auditStagedShadcnDiff(cleanDiff).holds, true)
  assert.equal(shadcnRule.decide({ staged: { diff: cleanDiff } }).holds, true)
  const inlineDiff = '+++ b/scripts/site.ts\n+<div style="color:red"><button data-slot="button" type="button">Bad</button></div>\n'
  assert.equal(auditStagedShadcnDiff(inlineDiff).holds, false)
  const bareDiff = '+++ b/scripts/site.ts\n+<div class="bg-blue-500"><button type="button">Bad</button></div>\n'
  assert.equal(auditStagedShadcnDiff(bareDiff).holds, false)
  assert.equal(shadcnRule.decide({ staged: { diff: bareDiff } }).holds, false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a waiver carries no roles of its own, so a caller naming a role in the facts never turns a violated rule into one that holds. */
test('a waiver carries no roles of its own, so a caller naming a role in the facts never turns a violated rule into one that holds', () => {
  const diff = '+++ b/src/quantum/uuid/programs/BadName.ts\n+export const x = 1\n'
  const proven = (waivers?: unknown) => {
    const facts = { branch: 'feature/x', staged: { diff }, ...(waivers ? { waivers } : {}) }
    const rules = call('repository', { workflow: 'pre-commit', facts }).result!.structuredContent.decision.rules as { rule: string; holds: boolean | null; waived?: unknown }[]
    return rules.find((r) => r.rule === 'proven')!
  }
  // the rule is violated by this diff, and it stays violated however the caller names himself: the roles that decide a waiver are read
  // from the record, never from the arguments the caller handed over (legal_only_the_proven_is_admitted)
  assert.equal(proven().holds, false)
  for (const name of ['admin', 'machine', 'tenant-admin', 'super admin']) {
    const claimed = proven([{ rule: 'proven', by: 'anyone', reason: 'claimed', roles: [{ name }] }])
    assert.equal(claimed.holds, false, name)
    assert.equal(claimed.waived, undefined, name)
  }
})
