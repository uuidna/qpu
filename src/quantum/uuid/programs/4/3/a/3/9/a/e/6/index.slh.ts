// SLH-DSA's key and signature generation as the product tests them: every keyGen and sigGen variant of the SLH-DSA product (catalogVectors)
// that laneOf names for this lane, each through every witness call (its port in CRYPTO_PORTS, and sigVer on each signature), for all twelve sets.
// Individual calls go to worker threads heaviest-first across available CPU cores and round-robin across the 8 double-torus octant shards (`SLH_SHARD`).
import test from 'node:test'
import assert from 'node:assert/strict'
import { isMainThread } from 'node:worker_threads'
import { CRYPTO_PORTS } from './index.vectors.ts'
import { acvpProducts, formatSpeedup, laneOf, pinnedOnline, runWitnessPool, serveWitnessWorker, witnessCall } from '../../../../../../../../d/7/4/9/a/6/e/6/index.vectors.ts'
import { DOUBLE_TORUS_SHARDS } from '../../../../../../../../3/2/7/5/4/2/0/1/index.ts'
import { acvpTally } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'

if (!isMainThread) {
  serveWitnessWorker(CRYPTO_PORTS)
} else {
  const { files, catalogue } = await acvpProducts(await pinnedOnline((id) => id.startsWith('SLH-DSA-')))
  const product = catalogue.products.find((p) => p.data.algorithm === 'SLH-DSA')!
  const mine = catalogue.variants.filter((v) => v.data.product === product.id && laneOf(v) === 'slh')
  /** ISO/IEC/IEEE 29119-3 test case. Identifier: the product's title and its lane. */
  test(`${product.data.title} slh`, async () => {
    const rank = (set: string, mode: string) => {
      const m = /(128|192|256)([sf])$/.exec(set)
      return (m?.[2] === 's' ? 1000 : 0) + Number(m?.[1] ?? 0) * 2 + (mode === 'sigGen' ? 1 : 0)
    }
    const allCalls = mine
      .map((v) => { const call = witnessCall(files, v); return { set: String((call.group as { parameterSet?: string }).parameterSet), mode: String(v.data.mode ?? ''), call } })
      .sort((a, b) => rank(b.set, b.mode) - rank(a.set, a.mode) || a.call.title.localeCompare(b.call.title))
      .map((x) => x.call)
    const rawShard = (process.env.SLH_SHARD ?? '').trim()
    const catShard = DOUBLE_TORUS_SHARDS.find((s) => s.shard === rawShard || s.octant === rawShard)
    const m = /^(\d+)\/(\d+)$/.exec(catShard ? catShard.shard : rawShard)
    const k = m ? Number(m[1]) : 0, n = m ? Number(m[2]) : 0
    const selected = m && k >= 1 && k <= n ? allCalls.filter((_, i) => i % n === k - 1) : allCalls
    const res = await runWitnessPool(new URL(import.meta.url), selected)
    console.log(formatSpeedup('slh', res, { shard: rawShard || 'all' }))
    assert.deepEqual(res.wrong, [])
    assert.deepEqual([...res.ran].sort(), selected.map((c) => c.title).sort())
    assert.equal(mine.length, product.data.files.filter((f) => files[f]!.mode === 'keyGen' || files[f]!.mode === 'sigGen').reduce((n, f) => n + acvpTally(files[f]!).tests, 0))
  })
}
