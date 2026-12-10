// Every CNSA 2.0 and FIPS compliance suite computed end to end: each ACVP suite grounded in its standard and a NIST known-answer vector.
import test from 'node:test'
import assert from 'node:assert/strict'
import { cnsaPrograms, cnsaSuite } from './index.ts'
import { existsSync, readFileSync } from 'node:fs'
import ACVP from '../../../../../vectors/nist/acvp.json' with { type: 'json' }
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
  const r = cnsaPrograms(), pins = (ACVP as { files: Record<string, { file: string }> }).files
  const has = (name: string) => existsSync(new URL(`../../../../../vectors/nist/${pins[name]!.file}`, import.meta.url))
  assert.deepEqual(r.rows.map((row) => [row.suite, row.cnsa, row.acvp && [row.acvp.pinned, row.acvp.total, row.acvp.ran, row.acvp.passed, row.acvp.owed], row.native]), [
    ['SHA2-256', false, null, true],
    ['SHA2-384', true, has('SHA2-384-1.0') ? [true, 1029, 1025, 1025, 4] : null, true],
    ['SHA2-512', true, has('SHA2-512-1.0') ? [true, 1029, 1025, 1025, 4] : null, true],
    ['ACVP-AES-GCM', true, has('ACVP-AES-GCM-1.0') && has('gcmtestvectors') ? [true, 15810, 15810, 15810, 0] : null, true],
    ['ML-KEM-keyGen-FIPS203', true, has('ML-KEM-keyGen-FIPS203') ? [true, 25, 25, 25, 0] : null, true],
    ['ML-KEM-encapDecap-FIPS203', true, has('ML-KEM-encapDecap-FIPS203') ? [true, 55, 55, 55, 0] : null, true],
    ['ML-DSA-keyGen-FIPS204', true, has('ML-DSA-keyGen-FIPS204') ? [true, 25, 25, 25, 0] : null, true],
    ['ML-DSA-sigGen-FIPS204', true, has('ML-DSA-sigGen-FIPS204') ? [true, 120, 120, 120, 0] : null, true],
    ['ML-DSA-sigVer-FIPS204', true, has('ML-DSA-sigVer-FIPS204') ? [true, 60, 60, 60, 0] : null, true],
    ['SLH-DSA-FIPS205', false, null, null],
    ['LMS-HSS-SP800-208', true, has('LMS-keyGen-1.0') && has('LMS-sigGen-1.0') && has('LMS-sigVer-1.0') ? [true, 37, 37, 37, 0] : null, null],
  ])
  for (const row of r.rows) if (row.acvp === null) assert.ok(r.owed.some((o) => o.suite === row.suite && o.side === 'acvp' && o.cases === null), row.suite)
  assert.ok(r.owed.some((o) => o.suite === 'SLH-DSA-FIPS205' && o.side === 'native'))
  assert.ok(r.owed.some((o) => o.suite === 'LMS-HSS-SP800-208' && o.side === 'native'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a suite asked online names NIST's pinned sources to fetch as base64, is judged from the bytes it is handed, and refuses bytes that differ from the pin. */
test("a suite asked online names NIST's pinned sources to fetch as base64, is judged from the bytes it is handed, and refuses bytes that differ from the pin", () => {
  const pins = (ACVP as { files: Record<string, { source: string; file: string }> }).files
  const ask = cnsaSuite('LMS-HSS-SP800-208', { online: true }) as unknown as { phase: string; requestList: { id: string; url: string; as: string }[] }
  assert.deepEqual([ask.phase, ask.requestList.map((q) => [q.id, q.as, q.url === pins[q.id]?.source])], ['requests', [['LMS-keyGen-1.0', 'base64', true], ['LMS-sigGen-1.0', 'base64', true], ['LMS-sigVer-1.0', 'base64', true]]])
  const unpinned = cnsaSuite('LMS-HSS-SP800-208', { answers: ask.requestList.map((q) => ({ id: q.id, status: 200, text: Buffer.from('{}').toString('base64') })) })
  assert.deepEqual([unpinned.acvp?.pinned, unpinned.online?.map((o) => o.status), unpinned.witnesses.holds], [false, [200, 200, 200], true])
  if (ask.requestList.every((q) => existsSync(new URL(`../../../../../vectors/nist/${pins[q.id]!.file}`, import.meta.url)))) {
    const answers = ask.requestList.map((q) => ({ id: q.id, status: 200, text: readFileSync(new URL(`../../../../../vectors/nist/${pins[q.id]!.file}`, import.meta.url)).toString('base64') }))
    const judged = cnsaSuite('LMS-HSS-SP800-208', { answers })
    assert.deepEqual([judged.acvp, judged.online?.map((o) => o.status)], [{ file: 'LMS-keyGen-1.0+LMS-sigGen-1.0+LMS-sigVer-1.0', pinned: true, total: 37, ran: 37, passed: 37, owed: 0 }, [200, 200, 200]])
  }
})
