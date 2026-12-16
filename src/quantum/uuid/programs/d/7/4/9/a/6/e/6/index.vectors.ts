// Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (https://orcid.org/0009-0000-7312-9778)
// The attest door's vectors op as a client uses it: the door plans the NIST files acvp.json pins, the client fetches each from its source,
// and the door admits it only as the pinned bytes. Each ACVP file read as products and variants (catalogVectors), and each variant checked
// by every witness it has: its address sealed and its fourteen witnesses, the slim adapter of its algorithm and mode handing it to the
// product that answers it, and the second mode Lean's acvpTestedBy names checking the case's own output; the products, slh and ldt lanes
// test through this. The door and the catalogue load only when files are fetched, so a worker thread loads the ports alone.
import assert from 'node:assert/strict'
import { availableParallelism } from 'node:os'
import { Worker, parentPort } from 'node:worker_threads'
import { DOUBLE_TORUS_SHARDS, type catalogVectors } from '../../../../../../../../3/2/7/5/4/2/0/1/index.ts'
import { checkWitnesses } from '../../../../../../../../d/7/8/3/e/4/6/3/index.ts'
import { seal } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { ACVP_TESTED_BY } from '../../../../../../../../sdk/schema/index.ts'
import type { AcvpPort, PinPort } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { HASH_PIN_PORTS, HASH_PORTS } from '../../../../../../../../9/e/8/6/7/0/6/8/index.vectors.ts'
import { CRYPTO_PIN_PORTS, CRYPTO_PORTS } from '../../../../../../../../4/3/a/3/9/a/e/6/index.vectors.ts'
import { LMS_PORTS } from '../../../../../../../../f/d/5/7/1/c/e/1/index.vectors.ts'
import { PHYSICS_PIN_PORTS } from '../../../../../../../../e/e/9/3/3/7/a/c/index.vectors.ts'

/** Every ACVP product's modes, by algorithm and mode as the files name them. */
export const PORTS: Readonly<Record<string, AcvpPort>> = { ...CRYPTO_PORTS, ...HASH_PORTS, ...LMS_PORTS }
/** Every pinned file that is not ACVP, a product of its own, by its name in acvp.json. */
export const PIN_PORTS: Readonly<Record<string, PinPort>> = { ...CRYPTO_PIN_PORTS, ...HASH_PIN_PORTS, ...PHYSICS_PIN_PORTS }

type Files = Parameters<typeof catalogVectors>[0]
type Variant = ReturnType<typeof catalogVectors>['variants'][number]

/** The pinned files a lane asks for, every one by default: planned by the attest door, fetched from their sources, admitted by the door. */
export const pinnedOnline = async (wanted: (id: string) => boolean = () => true): Promise<Map<string, Buffer>> => {
  const { call } = await import('../../../../../../../../3/8/5/9/0/2/0/f/index.ts')
  await import('./index.ts')
  const attest = (args: Record<string, unknown>) => { const r = call('attest', args); if (r.error) throw new Error(r.error.message); return r.result!.structuredContent as any }
  const plan = attest({ op: 'vectors' }) as { requests: { id: string; url: string }[] }, fetched = new Map<string, Buffer>()
  // what each origin asserts about its file, read from the response that carried it and handed to the door beside the bytes
  const heard = new Map<string, { etag?: string; lastModified?: string }>()
  for (const r of plan.requests.filter((r) => wanted(r.id))) {
    const res = await fetch(r.url)
    fetched.set(r.id, Buffer.from(await res.arrayBuffer()))
    heard.set(r.id, { etag: res.headers.get('etag') ?? undefined, lastModified: res.headers.get('last-modified') ?? undefined })
  }
  const admitted = attest({ op: 'vectors', answers: [...fetched].map(([id, bytes]) => ({ id, base64: bytes.toString('base64'), ...heard.get(id) })) })
  assert.deepEqual([admitted.holds, admitted.unpinned, admitted.checked.filter((c: { holds: boolean }) => !c.holds), fetched.size > 0], [true, [], [], true])
  return fetched
}

/** The fetched ACVP files, as the catalogue reads them, and their products and variants. */
export const acvpProducts = async (fetched: ReadonlyMap<string, Buffer>) => {
  const { catalogVectors: catalogue } = await import('../../../../../../../../3/2/7/5/4/2/0/1/index.ts')
  const files = Object.fromEntries([...fetched].filter(([id]) => !(id in PIN_PORTS)).map(([id, bytes]) => [id, JSON.parse(bytes.toString('utf8'))])) as Files
  return { files, catalogue: catalogue(files) }
}

/** The lane that runs a variant too large to run among the others: SLH-DSA's keygen and signing (seconds a signature) in the slh lane,
 *  SHA-2's large-data tests (gigabytes a message) in the ldt lane; none for every other variant, which the products lane runs. */
export const laneOf = (v: Variant): 'slh' | 'ldt' | undefined =>
  v.data.algorithm === 'SLH-DSA' && (v.data.mode === 'keyGen' || v.data.mode === 'sigGen') ? 'slh' : v.data.params['testType'] === 'LDT' ? 'ldt' : undefined

/** The port a variant goes through, by its algorithm and mode. */
export const portKey = (v: Variant) => [v.data.algorithm, v.data.mode].filter((x) => x !== null).join(' ')
/** The group and the case a variant names, read from its file. */
export const caseOf = (files: Files, v: Variant) => {
  const group = files[v.data.file]!.testGroups.find((g) => g.tgId === v.data.tgId)!
  return { group, test: group.tests.find((t) => t.tcId === v.data.tcId)! }
}
/** The second mode that checks a variant's own output, where Lean's acvpTestedBy names one (sigGen by sigVer, encapsulation by
 *  decapsulation, encrypt by decrypt). */
export const testerOf = (v: Variant) => ACVP_TESTED_BY.find((t) => t.algorithm === v.data.algorithm && (t.field === 'mode' ? v.data.mode : v.data.params[t.field]) === t.value)

/** A variant's address witnessed: sealed, its fourteen witnesses (six squares, eight triangles) each mapping back exactly, none alike, none itself. */
export const facesHold = (v: Variant) => {
  const faces = checkWitnesses(v.data.address)
  assert.deepEqual([seal(v.data.address).valid, faces.faces, faces.exact, faces.duplicates, faces.selfAmong], [true, 14, true, 0, false], v.data.title)
}

/** The calls that witness a variant's case: its own port on the case, and where a second mode tests it, that mode's port, the field that picks
 *  the mode set to the tester's. Plain data, so a worker thread runs it. */
export type WitnessCall = { key: string; title: string; group: object; test: object; tester?: { key: string; title: string; group: object } }
export const witnessCall = (files: Files, v: Variant): WitnessCall => {
  const { group, test } = caseOf(files, v), t = testerOf(v)
  const tester = t && { key: t.field === 'mode' ? `${v.data.algorithm} ${t.mode}` : portKey(v), title: `${v.data.title} ${t.mode}`, group: t.field === 'mode' ? group : { ...group, [t.field]: t.mode } }
  return { key: portKey(v), title: v.data.title, group, test, ...(tester ? { tester } : {}) }
}

/** One call handed through its port to the product that answers it; a wrong answer fails under the variant's title. Whether it held. */
export const runPort = (port: AcvpPort | undefined, title: string, group: unknown, test: unknown): boolean => {
  assert.ok(port, title)
  try { return (port as (g: unknown, t: unknown) => void)(group, test) === undefined } catch (cause) { throw new Error(title, { cause }) }
}
/** A variant's case through every witness call: its own port, then the second mode's on the case's own output, read with its group's values
 *  and the verdict its own port gave. */
export const runWitnessed = (ports: Readonly<Record<string, AcvpPort>>, c: WitnessCall) => {
  const held = runPort(ports[c.key], c.title, c.group, c.test)
  if (c.tester) runPort(ports[c.tester.key], c.tester.title, c.tester.group, { ...c.group, ...c.test, testPassed: held })
}

export type PoolAnswer = { ran: string; wrong: string[]; ms: number }

/** Run one WitnessCall in a worker thread whenever messages arrive, timing each case and exiting cleanly on null. */
export const serveWitnessWorker = (ports: Readonly<Record<string, AcvpPort>>) => {
  parentPort!.on('message', (call: WitnessCall | null) => {
    if (call === null) process.exit(0)
    const wrong: string[] = [], t0 = performance.now()
    try { runWitnessed(ports, call) } catch (e) { wrong.push(`${call.title}: ${String((e as Error).cause ?? e)}`) }
    parentPort!.postMessage({ ran: call.title, wrong, ms: performance.now() - t0 } satisfies PoolAnswer)
  })
}

/** Format and print measured worker-pool throughput without multi-word prose literals. */
export const formatSpeedup = (lane: string, stats: { workers: number; cases: number; wallMs: number; sumMs: number; speedup: number }, extra: Record<string, string | number> = {}) =>
  [lane, ...Object.entries({ ...extra, workers: stats.workers, cases: stats.cases, wallMs: Math.round(stats.wallMs), sumMs: Math.round(stats.sumMs), speedup: `${stats.speedup.toFixed(2)}x` }).map(([k, v]) => `${k}=${v}`)].join(' ')

/** Select one double-torus reflected octant slice (`1/8`..`8/8` or octant address) balancing heavy and light bands across all shards. */
export const selectShard = <T>(items: readonly T[], rawShard: string): T[] => {
  const trimmed = rawShard.trim()
  const cat = DOUBLE_TORUS_SHARDS.find((s) => s.shard === trimmed || s.octant === trimmed)
  const m = /^(\d+)\/(\d+)$/.exec(cat ? cat.shard : trimmed)
  const k = m ? Number(m[1]) : 0, n = m ? Number(m[2]) : 0
  return m && k >= 1 && k <= n
    ? items.filter((_, i) => {
      const band = Math.floor(i / n), rem = i % n
      return (band % 2 === 0 ? rem : n - 1 - rem) === k - 1
    })
    : [...items]
}

/** Fan out individual WitnessCalls across available CPU cores one call at a time, reporting measured sumMs / wallMs speedup. */
export const runWitnessPool = (workerUrl: URL, calls: readonly WitnessCall[], concurrency = availableParallelism()) => new Promise<{ ran: string[]; wrong: string[]; workers: number; cases: number; wallMs: number; sumMs: number; speedup: number }>((resolve, reject) => {
  const queue = [...calls], cases = queue.length, size = Math.max(1, Math.min(cases, concurrency)), wall0 = performance.now()
  if (cases === 0) { resolve({ ran: [], wrong: [], workers: 0, cases: 0, wallMs: 0, sumMs: 0, speedup: 1 }); return }
  const ran: string[] = [], wrong: string[] = []
  let sumMs = 0, live = size
  for (let i = 0; i < size; i += 1) {
    const w = new Worker(workerUrl)
    const next = () => w.postMessage(queue.shift() ?? null)
    w.on('message', (a: PoolAnswer) => { ran.push(a.ran); wrong.push(...a.wrong); sumMs += a.ms; next() })
    w.on('error', reject)
    w.on('exit', () => { live -= 1; if (live === 0) { const wallMs = performance.now() - wall0; resolve({ ran, wrong, workers: size, cases, wallMs, sumMs, speedup: wallMs > 0 ? sumMs / wallMs : 1 }) } })
    next()
  }
})
