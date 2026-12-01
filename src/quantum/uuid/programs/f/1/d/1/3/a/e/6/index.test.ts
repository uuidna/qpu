// ISO/IEC/IEEE 29119-3 test cases for the agent's shell: a command that would skip or tamper with a gate is refused before it runs, and one
// that leaves every gate to decide passes.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ml_dsa44 } from '@noble/post-quantum/ml-dsa.js'
import { RECEIPT_ELEMENTS, WORKFLOW_RULES, gateReceipts, measureDevice, receiptSigned, receiptVerification, releaseConditions, resolutionUncertainty, signReceipt } from './index.ts'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { EXAMPLES } from '../../../../../../../../9/d/4/f/e/4/4/2/index.ts'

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
  for (const command of [
    'git commit -F ../msg.txt',
    'git commit -m "run the gates"',
    'git push origin claude/audit-fixes',
    'git log -n 5',
    'lake run index',
    'node --test src/quantum/uuid/programs/f/1/d/1/3/a/e/6/index.test.ts',
  ]) assert.equal(judge(command).holds, true, command)
  assert.equal(judge().holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a receipt passes only carrying every element ISO asks of physical evidence or owing it by its open lead, its signature verifying under the signer, and each one lacking is named with the standard that asks it. */
test('a receipt passes only carrying every element ISO asks of physical evidence or owing it by its open lead, its signature verifying under the signer, and each one lacking is named with the standard that asks it', () => {
  const seed = '11'.repeat(32), signer = Array.from(ml_dsa44.keygen(Uint8Array.from({ length: 32 }, () => 0x11)).publicKey, (x) => x.toString(16).padStart(2, '0')).join('')
  const base = { uuid: '00000000-0000-4000-8000-000000000000', sha256: '0'.repeat(64) }
  const whole = { ...base, measurement: measureDevice({ uuid: base.uuid, facts: { memoryBytes: 1024, buildMs: 5 } }), process: { record: 'next doi:gen abc1234' }, verification: receiptVerification((name, args) => call(name, args).result?.structuredContent) }
  const signed = { ...whole, signature: signReceipt(whole, seed, signer) }
  const judged = gateReceipts([{ name: 'whole', receipt: signed }], signer)
  assert.deepEqual([judged.holds, judged.violations, [...judged.owed].sort()], [true, [], ['receipt-attestation', 'receipt-calibration', 'receipt-time-stamp-token']])
  assert.deepEqual(whole.measurement.map((m) => [m.quantity, m.value, m.unit, m.uncertainty]), [['total memory', 1024, 'B', 0.2887], ['build duration', 5, 'ms', 0.2887]])
  assert.equal(resolutionUncertainty(1), 0.2887)
  // a signature under another key, or over another receipt, is no signature; a seed that is not the signer's signs nothing
  assert.deepEqual([receiptSigned(signed, signer), receiptSigned(signed), receiptSigned({ ...signed, sha256: '1'.repeat(64) }, signer)], [true, false, false])
  assert.throws(() => signReceipt(whole, seed), /signs no receipt/)
  for (const e of RECEIPT_ELEMENTS) assert.ok(e.standard.length > 0, e.element)
  const carried = ['signature', 'measurement', 'uncertainty', 'process record', 'nist verification', 'cern verification'], bare = gateReceipts([{ name: 'bare', receipt: base }], signer)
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
  assert.equal(r.holds, r.factored && r.solved)
  // as the receipts state today: Mathlib states only the Riemann Hypothesis, no kernel theorem proves it or any other, none is verified
  // by Clay's rules, and the integer is not factored, so the release waits
  assert.deepEqual(r.problems.filter((p) => p.stated).map((p) => p.id), ['riemann'])
  assert.deepEqual([r.problems.some((p) => p.proved), r.problems.some((p) => p.verified)], [false, false])
  assert.deepEqual([r.factored, r.solved, r.holds], [false, false, false])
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
  // a record whose counts the kernel does not state is not verified, nor a pulse that does not follow the one before it
  const off = receiptVerification((name, args) => { const s = call(name, args).result?.structuredContent; return name === 'attest' && args.op === 'experience' ? { ...s, rows: s.rows.map((r: { events: number }) => ({ ...r, events: r.events + 1 })) } : s })
  assert.ok(off.cern.records.every((r) => !r.kernel))
})
