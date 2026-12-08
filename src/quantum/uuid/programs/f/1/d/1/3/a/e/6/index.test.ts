// ISO/IEC/IEEE 29119-3 test cases for the agent's shell: a command that would skip or tamper with a gate is refused before it runs, and one
// that leaves every gate to decide passes.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ML_DSA_44, ML_DSA_87 } from '../../../../../../../../4/3/a/3/9/a/e/6/index.ts'
import { observeDevice, RECEIPT_ELEMENTS, WORKFLOW_RULES, attestReceipt, gateReceipts, measureDevice, receiptEvidence, receiptSigned, receiptVerification, releaseConditions, resolutionUncertainty, signReceipt, gateTheGates, theoremFeedReceipts, theoremReceipts } from './index.ts'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { EXAMPLES } from '../../../../../../../../9/d/4/f/e/4/4/2/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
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

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a receipt is ready only carrying every element ISO asks of physical evidence, its signature and its attestation verifying under the signer, and each one lacking is named with the standard that asks it. */
test('a receipt is ready only carrying every element ISO asks of physical evidence, its signature and its attestation verifying under the signer, and each one lacking is named with the standard that asks it', () => {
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
  assert.deepEqual(lacks({ ...unprocessed, attestation: attestReceipt(unprocessed, seed, signer) }), ['process record', 'attestation'])
  assert.equal(receiptEvidence('x', unprocessed, signer).ready, false)
  assert.deepEqual(whole.measurement.map((m) => [m.quantity, m.value, m.unit, m.uncertainty]), [['total memory', 1024, 'B', 0.2887], ['build duration', 5, 'ms', 0.2887]])
  assert.equal(resolutionUncertainty(1), 0.2887)
  // a signature under another key, or over another receipt, is no signature; a seed that is not the signer's signs nothing
  assert.deepEqual([receiptSigned(signed, signer), receiptSigned(signed), receiptSigned({ ...signed, sha256: '1'.repeat(64) }, signer)], [true, false, false])
  assert.throws(() => signReceipt(whole, seed), /signs no receipt/)
  for (const e of RECEIPT_ELEMENTS) assert.ok(e.standard.length > 0, e.element)
  const carried = ['signature', 'measurement', 'uncertainty', 'calibration', 'attestation', 'process record', 'nist verification', 'cern verification', 'time-stamp token'], bare = gateReceipts([{ name: 'bare', receipt: base }], signer)
  assert.deepEqual([bare.holds, bare.violations.length], [false, carried.length])
  for (const e of RECEIPT_ELEMENTS.filter((x) => carried.includes(x.element))) assert.ok(bare.violations.some((v) => v.includes(e.element) && v.includes(e.standard)), e.element)
  // the tree's own receipts, as the gate reads them before a commit
  const held = gateReceipts()
  assert.ok(held.holds, held.evidence)
  assert.ok(WORKFLOW_RULES.some((r) => r.rule === 'receipted' && r.appliesTo.includes('pre-commit') && r.appliesTo.includes('pre-push')))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every theorem the kernel holds is a receipt carrying every element ISO asks, by its inclusion in the signed receipt whose text states their tree head; a changed leaf or path carries only its own identifier and digest. */
test('every theorem the kernel holds is a receipt carrying every element ISO asks, by its inclusion in the signed receipt whose text states their tree head; a changed leaf or path carries only its own identifier and digest', () => {
  const feed = theoremFeedReceipts(), tree = theoremReceipts()
  assert.equal(feed.length, tree.receipts.length)
  assert.ok(feed.length > 1000, String(feed.length))
  const judged = gateReceipts(feed)
  assert.ok(judged.holds, judged.evidence)
  const one = feed.find((r) => r.name === 'Vocabulary.model_fits')!
  assert.equal(one.receipt.uuid.slice(0, 8), 'c6f045fa')
  assert.equal(receiptEvidence(one.name, one.receipt).ready, true)
  const own = (r: Record<string, unknown>) => receiptEvidence('x', r).elements.filter((e) => e.holds).map((e) => e.element)
  assert.deepEqual(own({ ...one.receipt, sha256: '1'.repeat(64) }), ['identifier', 'digest'])
  assert.deepEqual(own({ ...one.receipt, inclusion: { ...one.receipt.inclusion, proof: one.receipt.inclusion.proof.slice(1) } }), ['identifier', 'digest'])
  assert.deepEqual(own({ ...one.receipt, inclusion: { ...one.receipt.inclusion, root: '2'.repeat(64) } }), ['identifier', 'digest'])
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
  assert.equal(call('repository', { releasable: true }).result?.structuredContent?.holds, false)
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
  const theorem = (key: string, statement: string, axioms = ['propext', 'Classical.choice', 'Quot.sound']) => ({ key, module: 'Qpu.General.Millennium', hex: '', statement, tex: '', axioms, deps: [], bound: false })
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
