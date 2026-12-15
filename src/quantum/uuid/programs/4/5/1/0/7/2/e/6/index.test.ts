import { test } from 'node:test'
import assert from 'node:assert/strict'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { rsaVerifies } from './index.ts'
import { certificateOf } from '../../../../../../../../a/1/4/a/4/e/6/1/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an RSA signature verifies under its key and its hash and under no other message, key or hash. */
test('an RSA signature verifies under its key and its hash and under no other message, key or hash', () => {
  const c = (TABLES.RECEIPT_VERIFICATION as unknown as { nistChain: { leaf: string; intermediate: string } }).nistChain, leaf = certificateOf(c.leaf), mid = certificateOf(c.intermediate)
  assert.equal(rsaVerifies(mid.key, leaf.signature, leaf.hash, leaf.tbs), true)
  const moved = leaf.tbs.slice(); moved[moved.length - 1] ^= 1
  assert.deepEqual([rsaVerifies(mid.key, leaf.signature, leaf.hash, moved), rsaVerifies(leaf.key, leaf.signature, leaf.hash, leaf.tbs), rsaVerifies(mid.key, leaf.signature, 'sha512', leaf.tbs), rsaVerifies(mid.key, leaf.signature, null, leaf.tbs)], [false, false, false, false])
})
