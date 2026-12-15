import { test } from 'node:test'
import assert from 'node:assert/strict'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { VERIFIED_CLOCK, quantumClock } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the quantum clock verifies each pulse by NIST's signature, its certificate path and its output, links them by their outputs, and refuses a pulse changed by one character. */
test('the quantum clock verifies each pulse by NIST\'s signature, its certificate path and its output, links them by their outputs, and refuses a pulse changed by one character', () => {
  const v = TABLES.RECEIPT_VERIFICATION as unknown as { nist: { text: string }[]; nistChain: { leaf: string; intermediate: string; root: string; rootSha256: string } }
  for (const n of v.nist) { const c = quantumClock(n.text, v.nistChain); assert.ok(c.holds, JSON.stringify(c.checks)) }
  assert.deepEqual([VERIFIED_CLOCK.holds, VERIFIED_CLOCK.linked, VERIFIED_CLOCK.pulses.length], [true, true, v.nist.length])
  const moved = v.nist[0]!.text.replace(/("timeStamp"\s*:\s*"[^"]*)00\.000Z"/, '$101.000Z"')
  assert.notEqual(moved, v.nist[0]!.text)
  const c = quantumClock(moved, v.nistChain)
  assert.deepEqual([c.checks.signature, c.checks.output, c.holds], [false, false, false])
})
