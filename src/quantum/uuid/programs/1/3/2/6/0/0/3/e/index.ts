// One pipeline from a commit to a release, each stage started by the hook after the one before it and gated by its own hook before:
// post-commit starts the push, which pre-push gates; post-push starts the pull request, which the checks gate; the landing starts the deploy
// and a deploy that passed starts the release (the workflows). Every stage has a context, a hexbit address: the UUID of its stage, the
// commit, the branch and the context before it, so the contexts are a chain and a stage started by a hook carries the address of the stage
// that started it. A hook before a stage checks that address; a stage started by hand carries none and is gated as it always was.
import { receiptOf } from '../../../../../../../../index.ts'
import { measureOf, quantumCapacity } from '../../../../../../../../0/8/7/0/6/d/2/8/index.ts'
import { canonicalText } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'

/** The stages the hooks chain on this machine, in order; the workflows carry the pull request on to the landing, the deploy and the release. */
export const PIPELINE = ['commit', 'push', 'ship'] as const
export type Stage = (typeof PIPELINE)[number]

/** A stage's context, of a hook's stage or of any exit of the runner: its address is the receipt of { stage, head, branch, prev }, a UUID of the register, and prev is the context before it.
 *  The register's used and left are measured from the very text the address is the UUID of (textbook_capacity_conserved). */
export const stageContext = (stage: string, head: string, branch: string, prev: string | null = null) => {
  const body = { stage, head, branch, prev }, r = receiptOf('pipeline', body), c = quantumCapacity(), m = measureOf(`pipeline;${canonicalText(body)}`, c.register.free)
  return { stage, head, branch, prev, address: r.address, handle: r.handle, sealed: r.sealed, register: { free: c.register.free, used: m.used, left: m.left, information: m.information, full: m.left === 0, gate: c.gate.holds && m.used <= m.qubits && m.used + m.left === m.qubits } }
}
/** The contexts of one commit on one branch, each holding the address of the one before. */
export const pipelineContexts = (head: string, branch: string) => {
  const commit = stageContext('commit', head, branch), push = stageContext('push', head, branch, commit.address), ship = stageContext('ship', head, branch, push.address)
  return { commit, push, ship }
}
/** What the hook before a stage decides of the context handed to it: none is a stage started by hand, and one given must be the address of
 *  the stage before, for this commit and branch. */
export const checkContext = (stage: Exclude<Stage, 'commit'>, given: string | null | undefined, head: string, branch: string) => {
  if (given === null || given === undefined || given === '') return { holds: true, by: 'hand' as const, evidence: 'by hand' }
  const before = pipelineContexts(head, branch)[PIPELINE[PIPELINE.indexOf(stage) - 1]!], holds = given === before.address
  return { holds, by: 'hook' as const, expected: before.address, evidence: `${before.stage} ${given}${holds ? '' : ` ≠ ${before.address}`}` }
}
