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
  for (const row of r.rows) assert.ok(row.holds, JSON.stringify({ suite: row.suite, verified: row.verified, sealed: row.sealed, acvp: row.acvp, native: row.native, checks: row.checks }))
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

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every CNSA 2.0 suite runs NIST's whole pinned ACVP file and agrees with the runtime's native crypto, what neither reaches listed as owed. */
test("every CNSA 2.0 suite runs NIST's whole pinned ACVP file and agrees with the runtime's native crypto, what neither reaches listed as owed", () => {
  const r = cnsaPrograms()
  assert.deepEqual(r.rows.map((row) => [row.suite, row.cnsa, row.acvp && [row.acvp.pinned, row.acvp.total, row.acvp.ran, row.acvp.passed, row.acvp.owed], row.native]), [
    ['SHA2-256', false, null, true],
    ['SHA2-384', true, [true, 1029, 1025, 1025, 4], true],
    ['SHA2-512', true, [true, 1029, 1025, 1025, 4], true],
    ['ACVP-AES-GCM', true, [true, 15810, 15810, 15810, 0], true],
    ['ML-KEM-keyGen-FIPS203', true, [true, 25, 25, 25, 0], true],
    ['ML-KEM-encapDecap-FIPS203', true, [true, 55, 55, 55, 0], true],
    ['ML-DSA-keyGen-FIPS204', true, [true, 25, 25, 25, 0], true],
    ['ML-DSA-sigGen-FIPS204', true, [true, 120, 120, 120, 0], true],
    ['ML-DSA-sigVer-FIPS204', true, [true, 60, 60, 60, 0], true],
    ['SLH-DSA-FIPS205', false, null, null],
    ['LMS-HSS-SP800-208', true, [true, 37, 37, 37, 0], null],
  ])
  assert.deepEqual(r.owed, [
    { suite: 'SHA2-256', side: 'acvp', cases: null },
    { suite: 'SHA2-384', side: 'acvp', cases: 4 },
    { suite: 'SHA2-512', side: 'acvp', cases: 4 },
    { suite: 'SLH-DSA-FIPS205', side: 'acvp', cases: null },
    { suite: 'SLH-DSA-FIPS205', side: 'native', cases: null },
    { suite: 'LMS-HSS-SP800-208', side: 'native', cases: null },
  ])
})
