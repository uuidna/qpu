// SLH-DSA's key and signature generation as the product tests them: every keyGen and sigGen variant of the SLH-DSA product (catalogVectors)
// that laneOf names for this lane, each through every witness call (its port in CRYPTO_PORTS, and sigVer on each signature), for all twelve sets. A small set signs
// in seconds, so the variants go to worker threads a group at a time, the small sets' groups first; `npm run test:slh` runs this lane, and
// the test workflow's slh job runs it on every pull request.
import test from 'node:test'
import assert from 'node:assert/strict'
import { availableParallelism } from 'node:os'
import { Worker, isMainThread, parentPort } from 'node:worker_threads'
import { CRYPTO_PORTS } from './index.vectors.ts'
import { acvpProducts, laneOf, pinnedOnline, runWitnessed, witnessCall, type WitnessCall } from '../../../../../../../../d/7/4/9/a/6/e/6/index.vectors.ts'
import { DOUBLE_TORUS_SHARDS } from '../../../../../../../../3/2/7/5/4/2/0/1/index.ts'
import { acvpTally } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'

type Job = { set: string; calls: WitnessCall[] }
type Answer = { ran: string[]; wrong: string[] }

if (!isMainThread) {
  parentPort!.on('message', (job: Job | null) => {
    if (job === null) process.exit(0)
    const answer: Answer = { ran: [], wrong: [] }
    for (const c of job.calls) { try { runWitnessed(CRYPTO_PORTS, c) } catch (e) { answer.wrong.push(`${c.title}: ${String((e as Error).cause ?? e)}`) } answer.ran.push(c.title) }
    parentPort!.postMessage(answer)
  })
} else {
  /** The jobs over a pool of worker threads, the small sets' groups first (each of their signatures takes seconds); every answer comes back. */
  const pool = (jobs: Job[]) => new Promise<Answer[]>((resolve, reject) => {
    const queue = [...jobs]
    const answers: Answer[] = [], size = Math.max(1, Math.min(queue.length, availableParallelism()))
    let live = size
    for (let i = 0; i < size; i += 1) {
      const w = new Worker(new URL(import.meta.url))
      const next = () => w.postMessage(queue.shift() ?? null)
      w.on('message', (a: Answer) => { answers.push(a); next() })
      w.on('error', reject)
      w.on('exit', () => { live -= 1; if (live === 0) resolve(answers) })
      next()
    }
  })

  const { files, catalogue } = await acvpProducts(await pinnedOnline((id) => id.startsWith('SLH-DSA-')))
  const product = catalogue.products.find((p) => p.data.algorithm === 'SLH-DSA')!
  const mine = catalogue.variants.filter((v) => v.data.product === product.id && laneOf(v) === 'slh')
  /** ISO/IEC/IEEE 29119-3 test case. Identifier: the product's title and its lane. */
  test(`${product.data.title} slh`, async () => {
    const jobs = new Map<string, Job>()
    for (const v of mine) {
      const call = witnessCall(files, v), at = `${v.data.file} ${v.data.tgId}`
      const job = jobs.get(at) ?? jobs.set(at, { set: String((call.group as { parameterSet?: string }).parameterSet), calls: [] }).get(at)!
      job.calls.push(call)
    }
    const allJobs = [...jobs.values()].sort((a, b) => Number(b.set.endsWith('s')) - Number(a.set.endsWith('s')) || b.calls.length - a.calls.length || a.set.localeCompare(b.set))
    const rawShard = (process.env.SLH_SHARD ?? '').trim()
    const catShard = DOUBLE_TORUS_SHARDS.find((s) => s.shard === rawShard || s.octant === rawShard)
    const m = /^(\d+)\/(\d+)$/.exec(catShard ? catShard.shard : rawShard)
    const k = m ? Number(m[1]) : 0, n = m ? Number(m[2]) : 0
    const selected = m && k >= 1 && k <= n ? allJobs.filter((_, i) => i % n === k - 1) : allJobs
    const answers = await pool(selected)
    assert.deepEqual(answers.flatMap((a) => a.wrong), [])
    assert.deepEqual(answers.flatMap((a) => a.ran).sort(), selected.flatMap((j) => j.calls.map((c) => c.title)).sort())
    assert.equal(mine.length, product.data.files.filter((f) => files[f]!.mode === 'keyGen' || files[f]!.mode === 'sigGen').reduce((n, f) => n + acvpTally(files[f]!).tests, 0))
  })
}
