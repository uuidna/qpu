import assert from 'node:assert/strict'
import test from 'node:test'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { receiptAddressOf, seal } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every receipt address is a sealed RFC 9562 UUID whose variant nibble is 8 to b, and keeps the theorem hex outside the version and variant nibbles. */
test('every receipt address is a sealed RFC 9562 UUID whose variant nibble is 8 to b, and keeps the theorem hex outside the version and variant nibbles', () => {
  const hexes = THEOREMS.map((t) => (t as { hex?: string }).hex ?? '').filter((h) => /^[0-9a-f]{32}$/.test(h))
  assert.ok(hexes.length > 0)
  for (const h of hexes.slice(0, 64)) { const a = receiptAddressOf(h), bare = a.replace(/-/g, ''); assert.equal(seal(a).valid, true); assert.match(bare[16]!, /[89ab]/); assert.equal(bare.slice(0, 12) + bare.slice(17), h.slice(0, 12) + h.slice(17)) }
})
