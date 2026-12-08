import assert from 'node:assert/strict'
import test from 'node:test'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { evidenceOf, propositionOf, theoremEvidence, theoremFeed } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: each theorem is decided with no hand: verified by a call or a worked example, algebraic by Mathlib, support under either, pending while a call is owed, and unverifiable only after every call with no witness. */
test('each theorem is decided with no hand: verified by a call or a worked example, algebraic by Mathlib, support under either, pending while a call is owed, and unverifiable only after every call with no witness', () => {
  const rows = [
    { key: 'sha', deps: ['lemma'], doc: 'FIPS 202 sponge (examples: seal-block-sha3)' },
    { key: 'lemma', deps: [] },
    { key: 'fetched', deps: [] }, { key: 'recorded', deps: [] }, { key: 'named', deps: [] },
    { key: 'bound', deps: [], doc: "From Mathlib's `pow_mul`", axioms: [] as string[], bound: true },
    { key: 'novel', deps: [], doc: 'stated, searched, unrecognised', axioms: ['sorryAx'] },
    { key: 'unasked', deps: [] },
  ]
  const claims = { sha: 'own', recorded: 'own', novel: 'unrecognised', bound: 'unrecognised', fetched: 'unrecognised', named: 'unrecognised', lemma: 'unrecognised' }
  const all = evidenceOf(rows, { nist: ['fetched'], cern: [], nistFetched: true, cernFetched: true, claims }, ['named']), by = Object.fromEntries(all.entries.map((x) => [x.key, x.status]))
  assert.deepEqual(by, { sha: 'verified', lemma: 'support', fetched: 'verified', recorded: 'verified', named: 'verified', bound: 'algebraic', novel: 'unverifiable', unasked: 'pending' })
  assert.deepEqual(all.unverifiable, ['novel']); assert.equal(all.holds, false)
  assert.deepEqual(all.owed, [{ source: 'opendata', tool: 'textbook', arguments: { scripts: { claims: true } } }])
  // before CERN is fetched, nothing is unverifiable: the novel theorem waits on the call it is owed
  const early = evidenceOf(rows, { nist: ['fetched'], cern: [], nistFetched: true, cernFetched: false, claims }, ['named'])
  assert.deepEqual(early.unverifiable, []); assert.equal(early.holds, true)
  assert.ok(early.owed.some((c) => c.source === 'cern' && c.tool === 'attest'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every crypto theorem the seal toolbox replays is verified and cites NIST, and ML-KEM-768 cites FIPS 203. */
test('every crypto theorem the seal toolbox replays is verified and cites NIST, and ML-KEM-768 cites FIPS 203', () => {
  const by = Object.fromEntries(theoremEvidence().entries.map((x) => [x.key, x]))
  for (const key of ['textbook_sha256_fips_180_4', 'textbook_sha3_fips_202', 'textbook_pqc_standards_three', 'textbook_ed25519_sizes', 'textbook_x25519_sizes', 'textbook_pbkdf2_blocks']) assert.equal(by[key]?.status === 'verified' && by[key]?.cites.includes('nist'), true, key)
  assert.ok(by['Qpu.Verify.MlKem.ml_kem_768_ind_cpa_reduces_to_mlwe']?.cites.includes('nist'), 'ML-KEM-768 cites FIPS 203')
})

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
