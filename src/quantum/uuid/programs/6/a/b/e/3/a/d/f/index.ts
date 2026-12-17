// Lean with Mathlib behind the Worker: the lean tool checks a Lean source against Mathlib and this tree's own Lean, and
// runs Lean's library search over every theorem (lean/tools/Gaps.lean). The prover runs in a Cloudflare Container with
// no internet (prover-object.ts, alpine/prover-server.ts), so the tool exists where that binding does: the deployed Worker.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { refusalOf, toolAnswer } from '../../../../../../../../3/1/1/a/2/d/9/3/index.ts'
import { receiptOf } from '../../../../../../../../index.ts'
import { canonicalText, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { quantumCapacity, utilisationOf } from '../../../../../../../../0/8/7/0/6/d/2/8/index.ts'
import { ISO } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'
import { sha256, utf8, hex, type AcvpPin } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import ACVP from '../../../../../../../../../../../../vectors/nist/acvp.json' with { type: 'json' }
import { PROVER_CORES, PROVER_INSTANCES } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { isProtectedTestInteger } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { containsAlgorithmFactorTestInteger as containsProtectedFactorReference } from '../../../../../../../../c/b/4/8/a/7/f/4/index.ts'
import { authorizeTeamTestIntegerFactoring, type TeamFactorAuthInput } from '../../../../../../../../sdk/payload/runtime/index.ts'

/** The prover's shape, stated once: the seconds Lean takes when the caller names none (a caller may name any), the instances the checks
 *  spread over and the cores of each (wrangler.jsonc max_instances: Config.proverInstances and Config.proverCores, every standard-4 instance of four cores and 12 GiB, the 3 GiB
 *  Mathlib loaded needs for every core, that the account's 15,000 concurrent vCPU holds beside its other container applications;
 *  prover_instances_fit), and the minutes an idle container stays
 *  loaded (prover-object.ts: INACTIVITY_TIMEOUT_MS). Nothing bounds a source's length or the checks at once: each instance checks as
 *  many as it has cores (alpine/prover-server.ts), and a check waits its turn rather than being refused. */
export const PROVER_LIMITS = { seconds: 300, instances: PROVER_INSTANCES, cores: PROVER_CORES, idleMinutes: 10 } as const
/** packOf(costs) → the instance each of a wave's sources is checked on, the one way a wave reaches the prover: longest first, each
 *  to the core of least load, ties to the lower core, so the same wave always lands the same way. Core k is on instance
 *  k / PROVER_LIMITS.cores (pack_exact), so a wave no larger than every core of every instance (pack_fits) fills each instance it
 *  starts, all but its last, and ends in one round; a larger one uses every instance. A cost is at least one microsecond, so no two
 *  sources share a core while one stands empty. The instance is routing alone: no receipt names it. */
export const packOf = (costs: readonly number[], instances: number = PROVER_LIMITS.instances, cores: number = PROVER_LIMITS.cores): number[] => {
  const slots = instances * cores, load = new Float64Array(slots), heap = Array.from({ length: slots }, (_, i) => i), at = new Array<number>(costs.length)
  const less = (a: number, b: number) => load[a]! < load[b]! || (load[a] === load[b] && a < b)
  const down = (i: number) => { for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < slots && less(heap[l]!, heap[m]!)) m = l; if (r < slots && less(heap[r]!, heap[m]!)) m = r; if (m === i) return; [heap[i], heap[m]] = [heap[m]!, heap[i]!]; i = m } }
  const order = costs.map((_, i) => i).sort((a, b) => costs[b]! - costs[a]! || a - b)
  for (const i of order) { const s = heap[0]!; at[i] = Math.floor(s / cores); load[s] += Math.max(1e-6, costs[i]!); down(0) }
  return at
}
/** packHolds(at) → whether a wave's instances use the full capacity of every handle it starts: a wave of n sources no larger than
 *  every core starts ceil(n / cores) instances, each holding cores sources but the last; a larger one starts every instance, each
 *  holding at least cores. Any other plan is refused before a source is sent. */
export const packHolds = (at: readonly number[], instances: number = PROVER_LIMITS.instances, cores: number = PROVER_LIMITS.cores): boolean => {
  const n = at.length, per = new Map<number, number>()
  for (const x of at) { if (!Number.isInteger(x) || x < 0 || x >= instances) return false; per.set(x, (per.get(x) ?? 0) + 1) }
  if (n > instances * cores) return per.size === instances && [...per.values()].every((c) => c >= cores)
  const used = Math.ceil(n / cores)
  return per.size === used && [...per].every(([x, c]) => x < used && c === (x === used - 1 ? n - (used - 1) * cores : cores))
}
/** The instance a source is checked on, named by its content address: the same source always meets the same instance, and distinct
 *  sources spread over all of them with no coordinator. */
export const proverOf = (source: string) => `lean-${Number.parseInt(uuid(source).slice(0, 8), 16) % PROVER_LIMITS.instances}`
export type ProverNamespace = { getByName(name: string): { fetch(request: Request): Promise<Response> } }

export const PROVER_TOOLS = [
  { name: 'lean', description: PROSE.quantumNetProver_lean, annotations: { title: 'lean', readOnlyHint: true, idempotentHint: true, openWorldHint: false }, _meta: { state: { writes: false, idempotent: true } },
    outputSchema: { type: 'object', properties: { ok: { type: 'boolean' }, verdict: { type: 'string' }, timedOut: { type: 'boolean' }, ms: { type: 'integer' }, messages: { type: 'array' }, toolchain: { type: 'string' }, receipt: { type: 'object' }, attestation: { type: 'object' } } },
    inputSchema: { type: 'object', properties: { source: { type: 'string', minLength: 1, description: PROSE.quantumNetProver_source }, seconds: { type: 'integer', minimum: 1 }, toolchain: { type: 'string', minLength: 1 }, gaps: { type: 'boolean', description: PROSE.quantumNetProver_gaps }, instance: { type: 'integer', minimum: 0 } } } },
] as const

/** What the container's server answers a check with (alpine/prover-server.ts): Lean's verdict, or its own failure. */
type Checked = { ok?: unknown; timedOut?: unknown; ms?: unknown; messages?: unknown; toolchain?: unknown; error?: unknown; exit?: unknown; signal?: unknown; stderr?: unknown }
/** No verdict, in the one shape every refusal has: { error, code }, with whether asking again can help and what the prover left behind. */
const noVerdict = (code: 'time_limit' | 'prover_failed' | 'prover_unavailable', error: string, more: Record<string, unknown> = {}) => answer(refusalOf(code, error, { verdict: null, retryable: code !== 'time_limit', ...more }), true)
const hasError = (messages: unknown) => Array.isArray(messages) && messages.some((m) => (m as { severity?: unknown } | null)?.severity === 'error')

const answer = toolAnswer

/** The axioms Lean's kernel rests on (propositional extensionality, quotient soundness, choice): a theorem stating any other axiom, the
 *  native_decide axiom Lean.ofReduceBool among them, rests on something the kernel did not check. */
export const KERNEL_AXIOMS = ['propext', 'Quot.sound', 'Classical.choice'] as const
/** What lets a source reach a verdict the kernel did not reach itself: the compiler trusted (native_decide, decide +native,
 *  Lean.ofReduceBool, implemented_by, extern), a gap left open (sorry, admit), an axiom of its own, or unsafe code. */
const UNCHECKED = /\b(?:native_decide|ofReduceBool|implemented_by|extern|sorry|admit|unsafe)\b|\bdecide\s*\+native\b|^\s*(?:private\s+)?axiom\s/m
/** A source with its comments removed: a doc comment and a line comment state nothing the kernel checks. */
const code = (source: string) => source.replace(/\/-[\s\S]*?-\//g, '').replace(/--[^\n]*/g, '')
type Requisite = { holds: boolean | null; standard: string; [k: string]: unknown }

/** requisitesOf(source, verdict, pinned) → every requisite of a receipt, each checked here and named by the standard it meets (ISO,
 *  generated from Qpu.General.Iso): the source addressed and digested, Lean's verdict, the kernel alone deciding, the axioms each
 *  theorem states, the toolchain the caller pinned, and the NIST file the source names held to its pin in acvp.json. A requisite a
 *  source does not raise is null, never true: no theorems, no vectors line, no toolchain named. */
export const requisitesOf = (source: string, verdict: { ok?: unknown; messages?: unknown; toolchain?: unknown }, pinned: { toolchain?: unknown } = {}) => {
  const body = code(source)
  const theorems = [...body.matchAll(/^\s*(?:@\[[^\]]*\]\s*)?(?:theorem|lemma)\s+([^\s:(]+)/gm)].map((m) => m[1]!)
  const guards = new Map([...source.matchAll(/^\/-- info: '([^']+)' (?:depends on axioms: \[([^\]]*)\]|does not depend on any axioms) -\/\s*\n#guard_msgs[^\n]*#print axioms (\S+)/gm)]
    .filter((m) => m[1] === m[3]).map((m) => [m[1]!, (m[2] ?? '').split(',').map((a) => a.trim()).filter(Boolean)] as const))
  const guardOf = (t: string) => [...guards.entries()].find(([name]) => name === t || name.endsWith(`.${t}`))?.[1]
  const unguarded = theorems.filter((t) => !guardOf(t)), foreign = [...new Set([...guards.values()].flat().filter((a) => !(KERNEL_AXIOMS as readonly string[]).includes(a)))]
  const accepted = verdict.ok === true && !hasError(verdict.messages)
  const vectors = /^-- vectors: (\S+) · sha256 ([0-9a-f]{64})\b/m.exec(source), pin = vectors ? (ACVP.files as Record<string, AcvpPin>)[vectors[1]!] : undefined
  const address = uuid(source), digest = hex(sha256(utf8(source)))
  const r: Record<string, Requisite> = {
    source: { holds: /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(address) && digest.length === 64, standard: ISO.iso9834_8, address, sha256: digest, digest: ISO.iso10118_3 },
    verdict: { holds: accepted, standard: ISO.iso29119_3 },
    kernel: { holds: theorems.length ? !UNCHECKED.test(body) : null, standard: ISO.iso4879, theorems: theorems.length },
    axioms: { holds: theorems.length ? accepted && unguarded.length === 0 && foreign.length === 0 : null, standard: ISO.iso4879, kernel: KERNEL_AXIOMS, unguarded, foreign },
    toolchain: { holds: typeof pinned.toolchain === 'string' ? pinned.toolchain === verdict.toolchain : null, standard: ISO.iso12207, pinned: pinned.toolchain ?? null, ran: verdict.toolchain ?? null },
    vectors: { holds: vectors ? pin?.sha256 === vectors[2] : null, standard: ISO.iso10118_3, file: vectors?.[1] ?? null, sha256: vectors?.[2] ?? null, pinned: pin?.sha256 ?? null, retrieved: vectors ? ACVP.retrieved : null },
  }
  return r
}

/** attestationOf(source, verdict, pinned, receipt) → the requisites and whether every one raised holds, sealed beside Lean's receipt as
 *  the address of { receipt, requisites }: the receipt is unchanged, and the attestation names it. Two requisites are the receipt's own:
 *  its handle placed and sealed, and the content it seals filling the handle's register (utilisationOf against the register's free
 *  qubits, textbook_capacity_conserved). A register left partly unused is a gap, and a gap is a lead: a theorem not yet discovered. */
export const attestationOf = (source: string, verdict: { ok?: unknown; messages?: unknown; toolchain?: unknown }, pinned: { toolchain?: unknown }, receipt: { address: string; handle?: string; path?: string; sealed?: boolean }) => {
  const sealedText = `lean;${canonicalText({ source, ok: verdict.ok, messages: verdict.messages, toolchain: verdict.toolchain })}`
  const u = utilisationOf(sealedText), register = quantumCapacity()
  const requisites: Record<string, Requisite> = {
    ...requisitesOf(source, verdict, pinned),
    receipt: { holds: receipt.sealed === true && uuid(sealedText) === receipt.address, standard: ISO.iso9834_8, address: receipt.address, handle: receipt.handle ?? null, path: receipt.path ?? null },
    capacity: { holds: register.gate.holds && u.full && u.holds, standard: ISO.iso4879, qubits: u.qubits, information: u.information, used: u.used, left: u.left, theorem: u.theorem, gate: register.gate.evidence },
  }
  const raised = Object.values(requisites).filter((q) => q.holds !== null)
  const leads = u.left > 0 ? [{ kind: 'undiscovered-theorem', handle: receipt.handle ?? null, left: u.left, qubits: u.qubits, theorem: u.theorem }] : []
  return { holds: raised.every((q) => q.holds === true), requisites, leads, standards: [...new Set(Object.values(requisites).flatMap((q) => [q.standard, ...(typeof q.digest === 'string' ? [q.digest] : [])]))], seal: receiptOf('lean-attestation', { receipt: receipt.address, requisites }) }
}

/** One lean tools/call against the prover: the source checked before the container is reached, and Lean's verdict sealed as a quantum receipt.
 *  A receipt is issued for a verdict alone: accepted (ok true), or rejected (ok false with at least one error message Lean wrote). It is the
 *  address of { source, ok, messages, toolchain }, so the same source under the same toolchain has the same receipt. The time limit passing,
 *  the prover failing or being out of reach are not verdicts: each is answered by its code, with no ok and no receipt. */
export const callProver = async (prover: ProverNamespace, args: Record<string, unknown>, trustedAuth?: TeamFactorAuthInput) => {
  const { __qpuAuth: _dropped, ...cleanArgs } = args
  const unreachable = (e: unknown) => noVerdict('prover_unavailable', proseFill(PROSE.quantumNetProver_unavailable, String(e instanceof Error ? e.message : e)))
  const protectedPayload = isProtectedTestInteger(cleanArgs) || containsProtectedFactorReference(cleanArgs)
  const verifiedTeamAuth = protectedPayload ? authorizeTeamTestIntegerFactoring({ ...trustedAuth, tool: 'lean', args: cleanArgs }) : null
  if (protectedPayload && !verifiedTeamAuth?.allowed) {
    return answer(refusalOf('refused', 'team-required-for-test-integer', { status: verifiedTeamAuth!.status, reason: verifiedTeamAuth!.reason, theorem: verifiedTeamAuth!.theorem, receipt: verifiedTeamAuth!.receipt }), true)
  }
  if (cleanArgs.gaps === true) {
    try {
      const r = await prover.getByName('lean').fetch(new Request('http://prover/gaps', { method: 'POST' }))
      return answer(await r.json() as Record<string, unknown>, !r.ok)
    } catch (e) { return unreachable(e) }
  }
  if (typeof cleanArgs.source !== 'string' || cleanArgs.source.length === 0) return answer(refusalOf('invalid_params', PROSE.quantumNetProver_source), true)
  const seconds = Number.isInteger(cleanArgs.seconds) && (cleanArgs.seconds as number) > 0 ? cleanArgs.seconds as number : PROVER_LIMITS.seconds
  let status: number, text: string
  try {
    // a wave names the instance packOf chose; a source alone meets the instance its address names
    const instance = Number.isInteger(cleanArgs.instance) && (cleanArgs.instance as number) >= 0 && (cleanArgs.instance as number) < PROVER_LIMITS.instances ? `lean-${cleanArgs.instance}` : proverOf(cleanArgs.source)
    const forwardBody: Record<string, unknown> = { source: cleanArgs.source, seconds }
    if (verifiedTeamAuth?.allowed) {
      forwardBody.teamAuth = {
        teamId: verifiedTeamAuth.teamId,
        teamRole: verifiedTeamAuth.teamRole,
        actorId: verifiedTeamAuth.actorId,
        theorem: verifiedTeamAuth.theorem,
        receipt: verifiedTeamAuth.receipt,
      }
    }
    const r = await prover.getByName(instance).fetch(new Request('http://prover/check', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(forwardBody) }))
    status = r.status; text = await r.text()
  } catch (e) { return unreachable(e) }
  let v: Checked
  try { v = JSON.parse(text) as Checked } catch { v = { error: 'prover_failed', stderr: text } }
  // a verdict is what Lean decided and nothing else: accepted, or rejected with an error of its own
  const accepted = status === 200 && v.ok === true && v.timedOut !== true && !hasError(v.messages), rejected = status === 200 && v.ok === false && v.timedOut !== true && hasError(v.messages)
  if (status === 200 && v.ok === false && v.timedOut === true) return noVerdict('time_limit', proseFill(PROSE.quantumNetProver_timeLimit, seconds), { timedOut: true, ms: v.ms, messages: v.messages, toolchain: v.toolchain })
  if (!accepted && !rejected) return noVerdict('prover_failed', proseFill(PROSE.quantumNetProver_failed, typeof v.exit === 'number' ? v.exit : `unknown, HTTP ${status}`), { status, exit: v.exit ?? null, signal: v.signal ?? null, stderr: typeof v.stderr === 'string' ? v.stderr : text, toolchain: v.toolchain })
  const receipt = receiptOf('lean', { source: cleanArgs.source, ok: v.ok, messages: v.messages, toolchain: v.toolchain })
  return answer({ ok: accepted, verdict: accepted ? 'accepted' : 'rejected', timedOut: false, ms: v.ms, messages: v.messages, toolchain: v.toolchain, receipt, attestation: attestationOf(cleanArgs.source, v, { toolchain: cleanArgs.toolchain }, receipt) }, !accepted)
}
