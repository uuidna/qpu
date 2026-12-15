// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// The ACVP large-data tests (LDT) of SHA-384 and SHA-512 as the products test them: 1, 2, 4 and 8 GiB messages, streamed, 30 GiB in all.
// All eight variants run concurrently across worker threads heaviest-first (8 GiB -> 1 GiB) via `npm run test:ldt` and CI `ldt`.
import test from 'node:test'
import assert from 'node:assert/strict'
import { isMainThread } from 'node:worker_threads'
import { acvpProducts, formatSpeedup, laneOf, pinnedOnline, runWitnessPool, serveWitnessWorker, witnessCall } from '../../../../../../../../d/7/4/9/a/6/e/6/index.vectors.ts'
import { HASH_PORTS } from './index.vectors.ts'

if (!isMainThread) {
  serveWitnessWorker(HASH_PORTS)
} else {
  const { files, catalogue } = await acvpProducts(await pinnedOnline((id) => id.startsWith('SHA2-')))
  const mine = catalogue.variants.filter((v) => laneOf(v) === 'ldt')
  assert.deepEqual(catalogue.products.map((p) => [p.data.title, mine.filter((v) => v.data.product === p.id).length]), [['SHA2-384', 4], ['SHA2-512', 4]])
  /** ISO/IEC/IEEE 29119-3 test case. Identifier: SHA-384 and SHA-512 large-data tests across parallel worker threads. */
  test(`${catalogue.products.map((p) => p.data.title).join(' ')} ldt`, async () => {
    const calls = mine
      .map((v) => witnessCall(files, v))
      .sort((a, b) => Number((b.test as { largeMsg?: { fullLength?: number } }).largeMsg?.fullLength ?? 0) - Number((a.test as { largeMsg?: { fullLength?: number } }).largeMsg?.fullLength ?? 0))
    const res = await runWitnessPool(new URL(import.meta.url), calls)
    console.log(formatSpeedup('ldt', res))
    assert.deepEqual(res.wrong, [])
    assert.deepEqual([...res.ran].sort(), calls.map((c) => c.title).sort())
  })
}
