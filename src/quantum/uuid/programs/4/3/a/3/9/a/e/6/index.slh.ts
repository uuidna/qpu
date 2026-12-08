// SLH-DSA's key and signature generation against every case of NIST's ACVP files: the 120 keyGen cases and the 624 sigGen cases (pure,
// pre-hash and internal, deterministic and with the given addrnd) of all twelve sets. A small set signs in seconds, so the groups are spread
// over worker threads, largest first; `npm run test:slh` runs this lane, and the test workflow's slh job runs it on every pull request.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'
import ACVP from '../../../../../../../../../../../../vectors/nist/acvp.json' with { type: 'json' }
import { acvpTally, hex, sha256, unhex } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { PROSE } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { SLH_DSA, type PreHash, type SlhName } from './index.ts'

type Case = { tcId: number; sk?: string; message?: string; context?: string; hashAlg?: PreHash | 'none'; additionalRandomness?: string; signature?: string; skSeed?: string; skPrf?: string; pkSeed?: string; pk?: string }
type Group = { tgId: number; parameterSet: SlhName; deterministic?: boolean; signatureInterface?: 'internal' | 'external'; preHash?: 'pure' | 'preHash' | 'none'; tests: Case[] }
type Job = { kind: 'keyGen' | 'sigGen'; group: Group }
type Answer = { tgId: number; kind: string; ran: number; wrong: string[] }

/** One group's cases, each compared with NIST's answer; the cases that differ named by set, interface and tcId. */
const run = ({ kind, group: g }: Job): Answer => {
  const s = SLH_DSA[g.parameterSet], wrong: string[] = []; let ran = 0
  for (const t of g.tests) {
    if (kind === 'keyGen') {
      const pair = s.keygen(unhex(`${t.skSeed}${t.skPrf}${t.pkSeed}`))
      if (hex(pair.secretKey) !== t.sk!.toLowerCase() || hex(pair.publicKey) !== t.pk!.toLowerCase()) wrong.push(`${g.parameterSet} keyGen tcId ${t.tcId}`)
    } else {
      const m = unhex(t.message!), sk = unhex(t.sk!), addrnd = g.deterministic ? undefined : unhex(t.additionalRandomness!)
      const sig = g.signatureInterface === 'internal' ? s.signInternal(m, sk, addrnd)
        : s.sign(m, sk, { context: unhex(t.context ?? ''), ...(g.deterministic ? { deterministic: true } : { random: addrnd }), ...(g.preHash === 'preHash' ? { preHash: t.hashAlg as PreHash } : {}) })
      if (hex(sig) !== t.signature!.toLowerCase()) wrong.push(`${g.parameterSet} ${g.signatureInterface} ${g.preHash} ${g.deterministic ? 'deterministic' : 'hedged'} tcId ${t.tcId}`)
    }
    ran += 1
  }
  return { tgId: g.tgId, kind, ran, wrong }
}

if (!isMainThread) {
  parentPort!.on('message', (job: Job | null) => { if (job === null) process.exit(0); parentPort!.postMessage(run(job)) })
} else {
  const pinned = (name: string) => {
    const pin = (ACVP as { files: Record<string, { bytes: number; sha256: string; file: string }> }).files[name]!
    const bytes = readFileSync(new URL(`../../../../../../../../../../../../vectors/nist/${pin.file}`, import.meta.url))
    assert.equal(bytes.length, pin.bytes); assert.equal(hex(sha256(bytes)), pin.sha256)
    return JSON.parse(bytes.toString('utf8')) as { testGroups: Group[] }
  }
  /** The jobs, the small sets' groups first (each of their signatures takes seconds), over a pool of worker threads; every answer comes back. */
  const pool = (jobs: Job[]) => new Promise<Answer[]>((resolve, reject) => {
    const queue = [...jobs].sort((a, b) => Number(b.group.parameterSet.endsWith('s')) - Number(a.group.parameterSet.endsWith('s')) || b.group.tests.length - a.group.tests.length)
    const answers: Answer[] = [], size = Math.max(1, Math.min(queue.length, availableParallelism() - 1))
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

  /** ISO/IEC/IEEE 29119-3 test case. Identifier: SLH-DSA keygen from SK.seed, SK.prf and PK.seed gives every ACVP key pair, and signs every ACVP sigGen case byte for byte, for all twelve sets. */
  test(PROSE.quantumProcessingSlhDsa_acvp, async () => {
    const keyGen = pinned('SLH-DSA-keyGen-FIPS205'), sigGen = pinned('SLH-DSA-sigGen-FIPS205')
    const answers = await pool([...keyGen.testGroups.map((group) => ({ kind: 'keyGen' as const, group })), ...sigGen.testGroups.map((group) => ({ kind: 'sigGen' as const, group }))])
    assert.deepEqual(answers.flatMap((a) => a.wrong), [])
    const ran = (kind: string) => answers.filter((a) => a.kind === kind).reduce((n, a) => n + a.ran, 0)
    assert.deepEqual([ran('keyGen'), ran('sigGen')], [acvpTally(keyGen).tests, acvpTally(sigGen).tests])
    assert.deepEqual([acvpTally(keyGen).tests, acvpTally(sigGen).tests], [120, 624])
  })
}
