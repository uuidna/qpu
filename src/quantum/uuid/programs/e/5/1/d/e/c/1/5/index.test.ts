import assert from 'node:assert/strict'
import test from 'node:test'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { propositionOf, theoremFeed } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: an equation and its mirror under the same binders are one proposition; an inequality is never turned. */
test('an equation and its mirror under the same binders are one proposition; an inequality is never turned', () => {
  assert.equal(propositionOf('∀ (n : ℕ), Fintype.card (Fin n → Bool) = 2 ^ n'), propositionOf('∀ (n : ℕ), 2 ^ n = Fintype.card (Fin n → Bool)'))
  assert.notEqual(propositionOf('∀ (a b : ℕ), a ≤ b'), propositionOf('∀ (a b : ℕ), b ≤ a'))
  assert.equal(propositionOf('1 +  1 = 2'), propositionOf('2 = 1 + 1'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the feed of unique theorems names every declared theorem exactly once, as an entry or as an alias of one. */
test('the feed of unique theorems names every declared theorem exactly once, as an entry or as an alias of one', () => {
  const feed = theoremFeed()
  assert.equal(feed.holds, true)
  assert.equal(feed.declared, THEOREMS.length)
  const named = feed.entries.flatMap((e) => [e.key, ...e.aliases])
  assert.equal(new Set(named).size, THEOREMS.length)
  assert.equal(new Set(feed.entries.map((e) => e.proposition)).size, feed.unique)
  assert.ok(feed.unique < feed.declared)
  // a module's own theorem names its entry before a textbook fact stating the same
  assert.equal(feed.entries.find((e) => e.aliases.includes('textbook_teleport_three_qubits'))?.key, 'QuantumCommunication.teleport_exact')
})
