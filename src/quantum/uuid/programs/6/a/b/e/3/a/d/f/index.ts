// Lean with Mathlib behind the Worker: the lean tool checks a Lean source against Mathlib and this tree's own Lean, and
// runs Lean's library search over every theorem (lean/tools/Gaps.lean). The prover runs in a Cloudflare Container with
// no internet (prover-object.ts, alpine/prover-server.ts), so the tool exists where that binding does: the deployed Worker.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { refusalOf, toolAnswer } from '../../../../../../../../3/1/1/a/2/d/9/3/index.ts'
import { receiptOf } from '../../../../../../../../index.ts'
import { uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'

/** The prover's shape, stated once: the seconds Lean takes when the caller names none (a caller may name any), the instances the checks
 *  spread over (wrangler.jsonc max_instances: the account's 15,000 concurrent vCPU as standard-4 instances, four cores and 12 GiB each,
 *  the 3 GiB Mathlib loaded needs for every core), and the minutes an idle container stays
 *  loaded (prover-object.ts: INACTIVITY_TIMEOUT_MS). Nothing bounds a source's length or the checks at once: each instance checks as
 *  many as it has cores (alpine/prover-server.ts), and a check waits its turn rather than being refused. */
export const PROVER_LIMITS = { seconds: 300, instances: 3750, idleMinutes: 10 } as const
/** The instance a source is checked on, named by its content address: the same source always meets the same instance, and distinct
 *  sources spread over all of them with no coordinator. */
export const proverOf = (source: string) => `lean-${Number.parseInt(uuid(source).slice(0, 8), 16) % PROVER_LIMITS.instances}`
export type ProverNamespace = { getByName(name: string): { fetch(request: Request): Promise<Response> } }

export const PROVER_TOOLS = [
  { name: 'lean', description: PROSE.quantumNetProver_lean, annotations: { title: 'lean', readOnlyHint: true, idempotentHint: true, openWorldHint: false }, _meta: { state: { writes: false, idempotent: true } },
    outputSchema: { type: 'object', properties: { ok: { type: 'boolean' }, verdict: { type: 'string' }, timedOut: { type: 'boolean' }, ms: { type: 'integer' }, messages: { type: 'array' }, toolchain: { type: 'string' }, receipt: { type: 'object' } } },
    inputSchema: { type: 'object', properties: { source: { type: 'string', minLength: 1, description: PROSE.quantumNetProver_source }, seconds: { type: 'integer', minimum: 1 }, gaps: { type: 'boolean', description: PROSE.quantumNetProver_gaps } } } },
] as const

/** What the container's server answers a check with (alpine/prover-server.ts): Lean's verdict, or its own failure. */
type Checked = { ok?: unknown; timedOut?: unknown; ms?: unknown; messages?: unknown; toolchain?: unknown; error?: unknown; exit?: unknown; signal?: unknown; stderr?: unknown }
/** No verdict, in the one shape every refusal has: { error, code }, with whether asking again can help and what the prover left behind. */
const noVerdict = (code: 'time_limit' | 'prover_failed' | 'prover_unavailable', error: string, more: Record<string, unknown> = {}) => answer(refusalOf(code, error, { verdict: null, retryable: code !== 'time_limit', ...more }), true)
const hasError = (messages: unknown) => Array.isArray(messages) && messages.some((m) => (m as { severity?: unknown } | null)?.severity === 'error')

const answer = toolAnswer

/** One lean tools/call against the prover: the source checked before the container is reached, and Lean's verdict sealed as a quantum receipt.
 *  A receipt is issued for a verdict alone: accepted (ok true), or rejected (ok false with at least one error message Lean wrote). It is the
 *  address of { source, ok, messages, toolchain }, so the same source under the same toolchain has the same receipt. The time limit passing,
 *  the prover failing or being out of reach are not verdicts: each is answered by its code, with no ok and no receipt. */
export const callProver = async (prover: ProverNamespace, args: Record<string, unknown>) => {
  const unreachable = (e: unknown) => noVerdict('prover_unavailable', proseFill(PROSE.quantumNetProver_unavailable, String(e instanceof Error ? e.message : e)))
  if (args.gaps === true) {
    try {
      const r = await prover.getByName('lean').fetch(new Request('http://prover/gaps', { method: 'POST' }))
      return answer(await r.json() as Record<string, unknown>, !r.ok)
    } catch (e) { return unreachable(e) }
  }
  if (typeof args.source !== 'string' || args.source.length === 0) return answer(refusalOf('invalid_params', PROSE.quantumNetProver_source), true)
  const seconds = Number.isInteger(args.seconds) && (args.seconds as number) > 0 ? args.seconds as number : PROVER_LIMITS.seconds
  let status: number, text: string
  try {
    const r = await prover.getByName(proverOf(args.source)).fetch(new Request('http://prover/check', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ source: args.source, seconds }) }))
    status = r.status; text = await r.text()
  } catch (e) { return unreachable(e) }
  let v: Checked
  try { v = JSON.parse(text) as Checked } catch { v = { error: 'prover_failed', stderr: text } }
  // a verdict is what Lean decided and nothing else: accepted, or rejected with an error of its own
  const accepted = status === 200 && v.ok === true && v.timedOut !== true && !hasError(v.messages), rejected = status === 200 && v.ok === false && v.timedOut !== true && hasError(v.messages)
  if (status === 200 && v.ok === false && v.timedOut === true) return noVerdict('time_limit', proseFill(PROSE.quantumNetProver_timeLimit, seconds), { timedOut: true, ms: v.ms, messages: v.messages, toolchain: v.toolchain })
  if (!accepted && !rejected) return noVerdict('prover_failed', proseFill(PROSE.quantumNetProver_failed, typeof v.exit === 'number' ? v.exit : `unknown, HTTP ${status}`), { status, exit: v.exit ?? null, signal: v.signal ?? null, stderr: typeof v.stderr === 'string' ? v.stderr : text, toolchain: v.toolchain })
  return answer({ ok: accepted, verdict: accepted ? 'accepted' : 'rejected', timedOut: false, ms: v.ms, messages: v.messages, toolchain: v.toolchain, receipt: receiptOf('lean', { source: args.source, ok: v.ok, messages: v.messages, toolchain: v.toolchain }) }, !accepted)
}
