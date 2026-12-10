// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// The ACVP large-data tests (LDT) of SHA-384 and SHA-512 as the products test them: 1, 2, 4 and 8 GiB messages, streamed, 30 GiB in all
// (minutes, not seconds). Every variant of the SHA2-384 and SHA2-512 products that laneOf names for this lane, each handed through its
// port (HASH_PORTS) to the hash; `npm run test:ldt` runs this lane, and the products lane runs every other variant of the same products.
import test from 'node:test'
import assert from 'node:assert/strict'
import { acvpProducts, laneOf, pinnedOnline, runWitnessed, witnessCall } from '../../../../../../../../d/7/4/9/a/6/e/6/index.vectors.ts'
import { HASH_PORTS } from './index.vectors.ts'

const { files, catalogue } = await acvpProducts(await pinnedOnline((id) => id.startsWith('SHA2-')))
const mine = catalogue.variants.filter((v) => laneOf(v) === 'ldt')
assert.deepEqual(catalogue.products.map((p) => [p.data.title, mine.filter((v) => v.data.product === p.id).length]), [['SHA2-384', 4], ['SHA2-512', 4]])
for (const v of mine) {
  /** ISO/IEC/IEEE 29119-3 test case. Identifier: the variant's title. */
  test(v.data.title, () => runWitnessed(HASH_PORTS, witnessCall(files, v)))
}
