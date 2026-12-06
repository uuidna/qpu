// Every CNSA 2.0 and FIPS compliance suite computed end to end: each ACVP suite grounded in its standard and a NIST known-answer vector.
import test from 'node:test'
import assert from 'node:assert/strict'
import { cnsaPrograms } from './index.ts'
import { sha384, utf8, hex } from '../9/e/8/6/7/0/6/8/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: SHA-384 matches the FIPS 180-4 known-answer vectors for abc and the empty message. */
test('SHA-384 matches the FIPS 180-4 known-answer vectors for abc and the empty message', () => {
  assert.equal(hex(sha384(utf8('abc'))), 'cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7')
  assert.equal(hex(sha384(utf8(''))), '38b060a751ac96384cd9327eb1b1e36a21fdb71114be07434c0cc7bf63f6e1da274edebfe76f65fbd51ad2f14898b95b')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every CNSA 2.0 FIPS suite holds, nothing ignored, each case sealed and the batch receipted and logged. */
test('every CNSA 2.0 FIPS suite holds, nothing ignored, each case sealed and the batch receipted and logged', () => {
  const r = cnsaPrograms()
  assert.equal(r.holds, true)
  assert.equal(r.ignored, 0)
  assert.equal(r.suites, 11)
  const suites = r.rows.map((row) => row.suite)
  for (const s of ['SHA2-256', 'SHA2-384', 'SHA2-512', 'ACVP-AES-GCM', 'ML-KEM-keyGen-FIPS203', 'ML-KEM-encapDecap-FIPS203', 'ML-DSA-keyGen-FIPS204', 'ML-DSA-sigGen-FIPS204', 'ML-DSA-sigVer-FIPS204', 'SLH-DSA-FIPS205', 'LMS-HSS-SP800-208']) assert.ok(suites.includes(s), s)
  assert.equal(r.rows.every((row) => row.verified && row.sealed && row.holds), true)
  assert.equal(r.provenance.log.included, true)
  assert.equal(r.provenance.signature.verified && r.provenance.signature.refusesChanged, true)
  assert.equal(r.provenance.signature.fips, 204)
})
