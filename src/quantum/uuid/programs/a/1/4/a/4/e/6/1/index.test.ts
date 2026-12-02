import { test } from 'node:test'
import assert from 'node:assert/strict'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { pathValid } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a certification path holds at an instant inside every validity period, under the pinned root, and at no instant outside or under another pin. */
test('a certification path holds at an instant inside every validity period, under the pinned root, and at no instant outside or under another pin', () => {
  const c = (TABLES.RECEIPT_VERIFICATION as unknown as { nistChain: { leaf: string; intermediate: string; root: string; rootSha256: string } }).nistChain
  const inside = pathValid(c, Date.UTC(2026, 10, 26))
  assert.ok(inside.holds, JSON.stringify(inside.checks))
  assert.deepEqual([pathValid(c, Date.UTC(2030, 0, 1)).checks.valid, pathValid(c, Date.UTC(2026, 10, 26)).holds, pathValid({ ...c, rootSha256: '0'.repeat(64) }, Date.UTC(2026, 10, 26)).checks.pinned], [false, true, false])
})
