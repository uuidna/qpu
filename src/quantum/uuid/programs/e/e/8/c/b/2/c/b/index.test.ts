import { test } from 'node:test'
import assert from 'node:assert/strict'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { VERIFIED_CLOCK, quantumClock, sp800_22, beaconRandomness } from './index.ts'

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

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the SP 800-22 tests give the P-values NIST SP 800-22 Rev. 1a prints for its own examples ('2.1.4, 2.1.8, 2.2.4, 2.2.8, 2.3.4, 2.3.8, 2.4.8, 2.13.4, 2.13.8), read from the document through seal { pdf }. */
test('the SP 800-22 tests give the P-values NIST SP 800-22 Rev. 1a prints for its own examples', () => {
  const e100 = '11001001000011111101101010100010001000010110100011' + '00001000110100110001001100011001100010100010111000'
  const near = (got: number | undefined, printed: number, digits = 6) => assert.ok(got !== undefined && Math.abs(got - printed) < 0.5 * 10 ** -digits + 1e-12, `${got} is ${printed}`)
  const big = sp800_22(e100, { blockM: 10 })
  near(big.tests.frequency?.pValue, 0.109599); assert.equal(big.tests.frequency?.S, -16)
  near(big.tests.blockFrequency?.pValue, 0.706438); near(big.tests.blockFrequency?.chi2, 7.2)
  near(big.tests.runs?.pValue, 0.500798); assert.equal(big.tests.runs?.V, 52); near(big.tests.runs?.pi, 0.42)
  near(big.tests.cusumForward?.pValue, 0.219194); near(big.tests.cusumBackward?.pValue, 0.114866); assert.equal(big.tests.cusumForward?.zNormal, 1.6); assert.equal(big.tests.cusumBackward?.zNormal, 1.9)
  near(sp800_22('1011010101', { blockM: 10 }).tests.frequency?.pValue, 0.527089)
  near(sp800_22('0110011010', { blockM: 3 }).tests.blockFrequency?.pValue, 0.801252)
  near(sp800_22('1001101011', { blockM: 10 }).tests.runs?.pValue, 0.147232)
  // §2.13.4 prints 0.4116588 and §2.13.6 the same P-value to six places, 0.411658: it is held to six
  near(sp800_22('1011010111', { blockM: 10 }).tests.cusumForward?.pValue, 0.4116588)
  // '2.4.8 prints χ² = 4.882605 and its P-value twice, 0.180598 in step 4 and 0.180609 in '2.4.6: the test holds it to both
  const lr = sp800_22('110011000001010101101100010011001' + '11000000000001001' + '00110101010001000100111101011010000000110101111100' + '1100111001101101100010110010').tests.longestRun
  assert.equal(lr?.M, 8); near(lr?.chi2, 4.882605); near(lr?.pValue, 0.1806035, 4)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: beaconRandomness verifies each pulse and links them, runs SP 800-22 over their outputs, and names a pulse changed by one character. */
test('beaconRandomness verifies each pulse and links them, runs SP 800-22 over their outputs, and names a pulse changed by one character', () => {
  const v = TABLES.RECEIPT_VERIFICATION as unknown as { nist: { text: string }[] }
  const r = beaconRandomness(v.nist.map((n) => n.text))
  assert.deepEqual([r.pulses, r.verified, r.linked, r.failed.length, r.output.n, r.local.n], [v.nist.length, v.nist.length, true, 0, 512 * v.nist.length, 512 * v.nist.length])
  assert.deepEqual([r.hashed, r.proves, r.output.standard], ['SHA-512', 'non-rejection', 'NIST SP 800-22 Rev. 1a'])
  const flip = (t: string) => t.replace(/("localRandomValue"\s*:\s*")(.)/, (_, k: string, c: string) => k + (c === 'A' ? 'B' : 'A'))
  const changed = beaconRandomness(v.nist.map((n, i) => (i === 0 ? flip(n.text) : n.text)))
  assert.equal(changed.verified, v.nist.length - 1)
  assert.ok(changed.failed[0]?.failing.includes('signature'), JSON.stringify(changed.failed))
})
