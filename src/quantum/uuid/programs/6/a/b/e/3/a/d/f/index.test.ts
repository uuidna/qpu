// The lean tool against a recording prover with the container server's contract, then the server itself against this
// checkout's Lean (skipped where lake is not installed): the container's own image runs the same server.
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn, spawnSync, type ChildProcess } from 'node:child_process'
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { PROVER_LIMITS, PROVER_TOOLS, KERNEL_AXIOMS, attestationOf, callProver, packHolds, packOf, proverOf, requisitesOf, type ProverNamespace } from './index.ts'
import ACVP from '../../../../../../../../../../../../vectors/nist/acvp.json' with { type: 'json' }
import { serveMcp } from '../../../../../../../../7/6/a/e/5/0/3/9/index.ts'

const recording = (reply: Record<string, unknown> | Error, status = 200) => {
  const asked: { name: string; url: string; body: string }[] = []
  const prover: ProverNamespace = { getByName: (name) => ({ fetch: async (r: Request) => { asked.push({ name, url: r.url, body: await r.text() }); if (reply instanceof Error) throw reply; return Response.json(reply, { status }) } }) }
  return { prover, asked }
}
const bodyOf = (r: { structuredContent: Record<string, unknown> }): Record<string, any> => r.structuredContent

/** ISO/IEC/IEEE 29119-3 test case. Identifier: only a source that is not Lean text is refused before the container; any other reaches the instance its address names, with its caller's seconds, and a verdict is sealed by its content. */
test('only a source that is not Lean text is refused before the container; any other reaches the instance its address names, with its caller\'s seconds, and a verdict is sealed by its content', async () => {
  const { prover, asked } = recording({ ok: true, messages: [], toolchain: 'leanprover/lean4:v4.33.0' })
  for (const source of ['', 7]) assert.equal((await callProver(prover, { source })).isError, true)
  assert.equal(asked.length, 0)
  const source = 'theorem t : 1 + 1 = 2 := rfl', once = await callProver(prover, { source }), again = await callProver(prover, { source })
  assert.deepEqual([once.isError, bodyOf(once).ok, bodyOf(once).receipt.address === bodyOf(again).receipt.address && bodyOf(once).receipt.sealed, asked[0]!.url, JSON.parse(asked[0]!.body).seconds, asked[0]!.name, asked[1]!.name], [false, true, true, 'http://prover/check', PROVER_LIMITS.seconds, proverOf(source), proverOf(source)])
  const long = `-- ${'x'.repeat(1 << 21)}\n${source}`
  await callProver(prover, { source: long, seconds: 86400 })
  assert.deepEqual([JSON.parse(asked.at(-1)!.body).seconds, JSON.parse(asked.at(-1)!.body).source.length, asked.at(-1)!.name], [86400, long.length, proverOf(long)])
  // distinct sources spread over the instances: a thousand of them meet hundreds of instances, every name one of the declared
  const names = new Set(Array.from({ length: 1000 }, (_, i) => proverOf(`theorem t${i} : ${i} = ${i} := rfl`)))
  assert.ok(names.size > 800 && [...names].every((n) => /^lean-\d+$/.test(n) && Number(n.slice(5)) < PROVER_LIMITS.instances), String(names.size))
  // a wave names the instance packOf chose; a name outside the declared instances falls back to the source's own
  await callProver(prover, { source, instance: 7 }); const packed = asked.at(-1)!.name
  await callProver(prover, { source, instance: PROVER_LIMITS.instances }); const outside = asked.at(-1)!.name
  assert.deepEqual([packed, outside], ['lean-7', proverOf(source)])
  await callProver(prover, { gaps: true })
  assert.deepEqual([asked.at(-1)!.url, asked.at(-1)!.name, PROVER_TOOLS.map((t) => t.name)], ['http://prover/gaps', 'lean', ['lean']])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the shape the lean tool states is the one the container's server, its Durable Object and the Worker's configuration hold, and none of them caps a check. */
test('the shape the lean tool states is the one the container\'s server, its Durable Object and the Worker\'s configuration hold, and none of them caps a check', () => {
  const server = readFileSync('alpine/prover-server.ts', 'utf8'), object = readFileSync('src/quantum/uuid/programs/3/6/6/e/b/a/3/b/index.ts', 'utf8'), wrangler = readFileSync('wrangler.jsonc', 'utf8'), n = (text: string, re: RegExp) => Number(re.exec(text)?.[1])
  assert.deepEqual([n(wrangler, /"max_instances": (\d+)/), /"instance_type": "standard-4"/.test(wrangler), n(object, /INACTIVITY_TIMEOUT_MS = (\d+) \* 60 \* 1000/)], [PROVER_LIMITS.instances, true, PROVER_LIMITS.idleMinutes])
  // every core checks, the rest wait: no fixed count, no queue that refuses, no seconds or body or output cut short
  assert.deepEqual([/AT_ONCE = availableParallelism\(\)/.test(server), /WAITING|prover_busy|Math\.min\(seconds|1 << 20/.test(server)], [true, false])
  assert.ok(!('maxLength' in PROVER_TOOLS[0].inputSchema.properties.source))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a wave reaches the prover only packed, filling every instance it starts but its last, and a plan that does not is refused. */
test('a wave reaches the prover only packed, filling every instance it starts but its last, and a plan that does not is refused', () => {
  // equal costs: ceil(N / cores) instances, each holding cores sources but the last; a wave larger than every core uses every instance
  const per = (at: number[]) => { const m = new Map<number, number>(); for (const x of at) m.set(x, (m.get(x) ?? 0) + 1); return m }
  const wave = packOf(Array(11397).fill(1)), big = packOf(Array(10).fill(1), 2, 2)
  assert.deepEqual([per(wave).size, Math.max(...per(wave).values()), packHolds(wave), [...per(big).values()], packHolds(big, 2, 2)], [Math.ceil(11397 / PROVER_LIMITS.cores), PROVER_LIMITS.cores, true, [6, 4], true])
  // unequal costs: the longest takes a core of its own, the thirty short ones fill the other seven cores in order, and the plan holds
  const costs = [700, ...Array(30).fill(10)], at = packOf(costs, 2, 4)
  assert.deepEqual([at[0], at.slice(1).filter((x) => x === at[0]).length, at.slice(1).filter((x) => x !== at[0]).length, packHolds(at, 2, 4), packOf(costs, 2, 4)], [0, 14, 16, true, at])
  // a hashed spread, an instance left under-filled or an instance outside the declared ones is refused
  const hashed = Array.from({ length: 1000 }, (_, i) => Number(proverOf(`theorem t${i} : ${i} = ${i} := rfl`).slice(5)))
  assert.deepEqual([packHolds(hashed), packHolds([0, 0, 0, 1, 1, 1, 1], 2, 4), packHolds([0, 0, 0, 0, PROVER_LIMITS.instances]), packHolds([0, 1, 0, 1], 2, 4)], [false, false, false, false])
  // the cores and the instances are Lean's (Config.proverCores, Config.proverInstances), and every lean call of the generator is packed
  const config = readFileSync('lean/tools/Config.lean', 'utf8'), generator = readFileSync('lean/vectors/acvp.mjs', 'utf8'), calls = generator.match(/call\('lean', \{[^}]*\}\)/g) ?? []
  assert.deepEqual([/def proverCores : Nat := (\d+)/.exec(config)?.[1], /theorem pack_exact/.test(config), /"instance_type": "standard-4"/.test(readFileSync('wrangler.jsonc', 'utf8')), calls.length > 0 && calls.every((c) => /\binstance\b/.test(c)), /packHolds\(/.test(generator)], [String(PROVER_LIMITS.cores), true, true, true, true])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a receipt is issued for Lean's verdict alone: a prover that failed, timed out or was out of reach answers its code, with no ok and no receipt. */
test('a receipt is issued for Lean\'s verdict alone: a prover that failed, timed out or was out of reach answers its code, with no ok and no receipt', async () => {
  const source = 'theorem t : 1 + 1 = 2 := rfl', toolchain = 'leanprover/lean4:v4.33.0'
  const ask = async (reply: Record<string, unknown> | Error, status = 200) => bodyOf(await callProver(recording(reply, status).prover, { source }))
  // what the live server answered on 2026-11-24: Lean never ran, and the answer read as a rejection and was sealed
  const silent = await ask({ ok: false, timedOut: false, ms: 688, messages: [], toolchain })
  assert.deepEqual([silent.code, 'ok' in silent, 'receipt' in silent, silent.verdict, silent.retryable], ['prover_failed', false, false, null, true])
  // an HTTP status is never reported as the process's exit code: the old container answers 200 with no exit, and the answer says so
  assert.match(silent.error, /\(exit unknown, HTTP 200\)/)
  assert.match(bodyOf(await callProver(recording({ error: 'prover_failed', exit: 1, signal: null, stderr: 'x', toolchain }, 500).prover, { source })).error, /\(exit 1\)/)
  const failed = await ask({ error: 'prover_failed', exit: 1, signal: null, stderr: 'error: permission denied (error code: 13)\n  file: /qpu/.lake/packages/mathlib/Counterexamples/QuadraticForm.lean', toolchain }, 500)
  assert.deepEqual([failed.code, failed.exit, /permission denied/.test(failed.stderr), 'ok' in failed, 'receipt' in failed], ['prover_failed', 1, true, false, false])
  const away = await ask(new Error('There is no container application assigned to this Durable Object namespace'))
  assert.deepEqual([away.code, /no container application assigned/.test(away.error), 'ok' in away, 'receipt' in away, away.retryable], ['prover_unavailable', true, false, false, true])
  const slow = await ask({ ok: false, timedOut: true, ms: 300000, messages: [], toolchain })
  assert.deepEqual([slow.code, slow.timedOut, 'ok' in slow, 'receipt' in slow, slow.retryable], ['time_limit', true, false, false, false])
  // a container from before checks waited their turn answers busy: no verdict, so no receipt
  const busy = await ask({ error: 'prover_busy', busy: 2, waiting: 8, retryAfterSeconds: 30 }, 503)
  assert.deepEqual([busy.code, 'receipt' in busy], ['prover_failed', false])
  const garbled = await ask({ ok: true, messages: [{ line: 1, column: 0, severity: 'error', text: 'x' }], toolchain })
  assert.deepEqual([garbled.code, 'receipt' in garbled], ['prover_failed', false])
  // the two verdicts, and only they, are sealed
  const rejected = await callProver(recording({ ok: false, timedOut: false, ms: 300, messages: [{ line: 1, column: 25, severity: 'error', text: 'Type mismatch' }], toolchain }).prover, { source: 'theorem t : 1 + 1 = 3 := rfl' })
  const accepted = await callProver(recording({ ok: true, timedOut: false, ms: 300, messages: [], toolchain }).prover, { source })
  assert.deepEqual([rejected.isError, bodyOf(rejected).ok, bodyOf(rejected).verdict, bodyOf(rejected).receipt.sealed, accepted.isError, bodyOf(accepted).ok, bodyOf(accepted).verdict, bodyOf(accepted).receipt.sealed], [true, false, 'rejected', true, false, true, 'accepted', true])
  for (const none of [silent, failed, away, slow, busy, garbled]) assert.equal(typeof none.error, 'string')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: where the Worker binds the prover, lean is served over MCP like the kernel's tools, and nowhere else. */
test('where the Worker binds the prover, lean is served over MCP like the kernel\'s tools, and nowhere else', async () => {
  const rpc = async (env: Record<string, unknown>, method: string, params: object = {}) => JSON.parse((await (await serveMcp(new Request('https://qpu.uuidna.com/mcp', { method: 'POST', headers: { host: 'qpu.uuidna.com', 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) }), env)).text()).replace(/^[\s\S]*?data: /, '')).result
  const { prover } = recording({ ok: true, messages: [], toolchain: 'leanprover/lean4:v4.33.0' })
  const named = async (env: Record<string, unknown>) => (await rpc(env, 'tools/list')).tools.map((t: { name: string }) => t.name).includes('lean')
  const called = await rpc({ PROVER: prover }, 'tools/call', { name: 'lean', arguments: { source: 'example : True := trivial' } })
  assert.deepEqual([await named({ PROVER: prover }), await named({}), called.structuredContent.ok], [true, false, true])
})

const lake = spawnSync('lake', ['--version']).status === 0
/** The container's server started on a port, resolved once it says it is listening: it asks lake for Lean's environment first, which takes
 *  seconds, so a wait on a fixed number of tries fails whenever the machine is busy. A server that exits before it listens fails the test. */
const started = (env: NodeJS.ProcessEnv) => new Promise<ChildProcess>((resolve, reject) => {
  const server = spawn('node', ['alpine/prover-server.ts'], { env })
  let out = ''
  server.stdout.on('data', (b: Buffer) => { out += b; if (/listening on/.test(out)) resolve(server) })
  server.on('exit', (code) => reject(new Error(`the server exited before it listened (${code}): ${out}`)))
})
/** ISO/IEC/IEEE 29119-3 test case. Identifier: the container's server returns Lean's own verdict, its messages with their place, and stops a check at its limit. */
test('the container\'s server returns Lean\'s own verdict, its messages with their place, and stops a check at its limit', { skip: !lake }, async () => {
  const port = 18432
  const server = await started({ ...process.env, QPU_ROOT: process.cwd(), PORT: String(port) })
  try {
    const post = async (source: string, seconds?: number) => {
      for (let i = 0; ; i++) {
        try { return await (await fetch(`http://127.0.0.1:${port}/check`, { method: 'POST', body: JSON.stringify({ source, seconds }) })).json() as any }
        catch (e) { if (i > 50) throw e; await new Promise((r) => setTimeout(r, 200)) }
      }
    }
    const holds = await post('theorem t : 1 + 1 = 2 := rfl'), fails = await post('theorem t : 1 + 1 = 3 := rfl'), slow = await post('#eval (List.range 100000000).foldl (· + ·) 0', 2)
    assert.deepEqual([holds.ok, fails.ok, fails.messages[0].line, fails.messages[0].severity, slow.ok, slow.timedOut], [true, false, 1, 'error', false, true])
  } finally {
    server.kill()
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a Lean that stops without a verdict is the prover's failure, answered 500 with its exit code and what it wrote, never ok false with no message. */
test('a Lean that stops without a verdict is the prover\'s failure, answered 500 with its exit code and what it wrote, never ok false with no message', { skip: !lake }, async () => {
  // a lean that cannot run, first on the server's PATH: what a broken image looks like from inside
  const bin = mkdtempSync(join(tmpdir(), 'broken-lean-')), port = 19432
  writeFileSync(join(bin, 'lean'), '#!/bin/sh\necho "error: permission denied (error code: 13)" >&2\nexit 1\n'); chmodSync(join(bin, 'lean'), 0o755)
  const server = await started({ ...process.env, PATH: `${bin}:${process.env.PATH}`, QPU_ROOT: process.cwd(), PORT: String(port) })
  try {
    for (let i = 0; ; i++) {
      try {
        const r = await fetch(`http://127.0.0.1:${port}/check`, { method: 'POST', body: JSON.stringify({ source: 'theorem t : 1 + 1 = 2 := rfl' }) }), body = await r.json() as any
        assert.deepEqual([r.status, body.error, body.exit, /permission denied/.test(body.stderr), 'ok' in body], [500, 'prover_failed', 1, true, false])
        const self = await fetch(`http://127.0.0.1:${port}/selftest`)
        assert.deepEqual([self.status, (await self.json() as any).selftest], [500, false])
        break
      } catch (e) { if (i > 50 || (e as { code?: string }).code === 'ERR_ASSERTION') throw e; await new Promise((r) => setTimeout(r, 200)) }
    }
  } finally {
    server.kill(); rmSync(bin, { recursive: true, force: true })
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a receipt's attestation holds only when every requisite it raises holds, and a requisite a source does not raise is null. */
test('a receipt\'s attestation holds only when every requisite it raises holds, and a requisite a source does not raise is null', async () => {
  const toolchain = 'leanprover/lean4:v4.33.0', [id, pin] = Object.entries(ACVP.files as Record<string, { sha256: string }>)[0]!
  const vector = (proof: string, axioms = 'depends on axioms: [propext]', sha = pin.sha256) => [
    `-- vectors: ${id} · sha256 ${sha} · test`, 'namespace Vectors.T', `/-- tcId 1 -/\ntheorem v_tc1 : 2 + 2 = 4 := by ${proof}`, 'end Vectors.T',
    `/-- info: 'Vectors.T.v_tc1' ${axioms} -/\n#guard_msgs (whitespace := lax) in #print axioms Vectors.T.v_tc1`, ''].join('\n')
  const ok = { ok: true, messages: [], toolchain }, held = (source: string, v: { ok?: unknown; messages?: unknown; toolchain?: unknown } = ok, pinned: { toolchain?: string } = { toolchain }) => {
    const q = requisitesOf(source, v, pinned)
    return Object.fromEntries(Object.entries(q).map(([k, r]) => [k, r.holds]))
  }
  assert.deepEqual(held(vector('decide +kernel')), { source: true, verdict: true, kernel: true, axioms: true, toolchain: true, vectors: true })
  assert.equal(held(vector('native_decide', `depends on axioms: [propext, Vectors.T.v_tc1._native.native_decide.ax_1_1]`)).kernel, false)
  assert.equal(held(vector('decide +kernel', 'depends on axioms: [propext, Lean.ofReduceBool]')).axioms, false)
  assert.equal(held(vector('decide +kernel').replace(/\/-- info:[\s\S]*$/, '')).axioms, false)
  assert.equal(held(vector('decide +kernel', undefined, '0'.repeat(64))).vectors, false)
  assert.equal(held(vector('decide +kernel'), ok, { toolchain: 'leanprover/lean4:v4.0.0' }).toolchain, false)
  assert.deepEqual(held('example : True := trivial', ok, {}), { source: true, verdict: true, kernel: null, axioms: null, toolchain: null, vectors: null })
  assert.equal(held(vector('decide +kernel'), { ok: false, messages: [{ severity: 'error', text: 'x' }], toolchain }).axioms, false)
  // the door answers the attestation beside the receipt, for the toolchain its caller names: its handle sealed and its register filled
  const ask = async (source: string) => bodyOf(await callProver(recording({ ok: true, timedOut: false, ms: 9, messages: [], toolchain }).prover, { source, toolchain }))
  const whole = await ask(vector('decide +kernel')), again = await ask(vector('decide +kernel')), broken = await ask(vector('sorry'))
  const q = whole.attestation.requisites
  assert.deepEqual([whole.ok, whole.attestation.holds, q.receipt.holds, q.receipt.address === whole.receipt.address, q.capacity.holds, q.capacity.left, whole.attestation.leads.length, q.vectors.file, whole.attestation.standards.length > 0],
    [true, true, true, true, true, 0, 0, id, true])
  assert.deepEqual([broken.attestation.holds, broken.attestation.requisites.kernel.holds, whole.attestation.seal.address === again.attestation.seal.address, whole.attestation.seal.address !== broken.attestation.seal.address, KERNEL_AXIOMS.includes('propext')], [false, false, true, true, true])
  // a receipt that names another content is not this verdict's
  assert.equal(attestationOf(vector('decide +kernel'), ok, { toolchain }, { ...whole.receipt, address: '00000000-0000-1000-8000-000000000000' }).requisites.receipt.holds, false)
})
