// What the one text may state, each theorem by the source that verifies it: the Lean kernel for every theorem it accepts without sorry,
// NIST for what NIST publishes and CERN for what CERN publishes, each read from the verdicts the build fetched and sealed in its receipt
// (receiptVerification), never from a list typed here. A theorem the text names with no source does not hold; verified by both NIST and
// CERN is counted apart, and may be none. It is the first rule of every workflow.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { RECEIPTS, RECEIPT_TEXT } from '../../../../../../../../2/b/c/0/d/1/3/d/index.ts'
import { THEOREMS, THEOREM_KEYS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'

type Door = { holds: boolean; theorems: readonly string[] }
type Verification = { nist?: { checked?: number; passed?: number; verdicts?: { theorem: string; passed: boolean }[] }; cern?: { records?: { sealed?: boolean; doiHolds?: boolean }[] } }
/** The theorems Lean holds that both doors name while each holds: a meet is the top only when both are (textbook_physical_evidence). */
export const verifiedByBoth = (nist: Door, cern: Door): string[] => (nist.holds === true && cern.holds === true ? nist.theorems.filter((t) => cern.theorems.includes(t) && THEOREM_KEYS.has(t)) : [])
/** Each source as the build fetched and sealed its verdicts: NIST names a theorem only when every fetched verdict on it passed and every
 *  check it made passed; CERN names the DOI theorem only when every record it read is sealed and its DOI checks; the kernel names every
 *  theorem it accepts without sorry. An empty fetch names nothing. */
export const verifyingDoors = () => {
  const v = ((RECEIPTS[0] ?? {}) as { verification?: Verification }).verification ?? {}
  const verdicts = v.nist?.verdicts ?? [], failed = new Set(verdicts.filter((x) => !x.passed).map((x) => x.theorem))
  const nistHolds = (v.nist?.checked ?? 0) > 0 && v.nist?.passed === v.nist?.checked
  const records = v.cern?.records ?? [], cernHolds = records.length > 0 && records.every((r) => r.sealed === true && r.doiHolds === true)
  const kernel = THEOREMS.filter((t) => !t.axioms.includes('sorryAx')).map((t) => t.key)
  return {
    nist: { holds: nistHolds, theorems: nistHolds ? [...new Set(verdicts.filter((x) => x.passed && !failed.has(x.theorem)).map((x) => x.theorem))].filter((t) => THEOREM_KEYS.has(t)) : [] },
    cern: { holds: cernHolds, theorems: cernHolds ? ['textbook_doi_well_formed'].filter((t) => THEOREM_KEYS.has(t)) : [] },
    kernel: { holds: kernel.length > 0, theorems: kernel },
  }
}
/** The theorems a text names: every word of it that is a theorem the kernel holds, or is written as the textbook names one whether the
 *  kernel holds it or not, so a name no kernel theorem answers to is met and refused like any other. */
export const namedTheorems = (text: string): string[] => [...new Set(text.match(/[A-Za-z_][\w.]*/g) ?? [])].filter((w) => (/[_.]/.test(w) && THEOREM_KEYS.has(w)) || /^textbook_[a-z0-9_]*[a-z0-9]$/.test(w))
/** The gate over the one text and the receipts it is loaded from: every theorem named has a source that verifies it, and every theorem NIST
 *  or CERN verified is the kind of one receipt; verified by both is reported beside, and may be none. */
export const gateVerified = (text: string = RECEIPT_TEXT, receipts: readonly Record<string, unknown>[] = RECEIPTS) => {
  const doors = verifyingDoors(), external = [...new Set([...doors.nist.theorems, ...doors.cern.theorems])], kernel = new Set(doors.kernel.theorems)
  const verified = new Set([...external, ...kernel]), both = verifiedByBoth(doors.nist, doors.cern)
  const kinds = receipts.slice(1).map((r) => String(r.alternateName)), based = receipts.flatMap((r) => ((r.isBasedOn ?? []) as { name: string }[]).map((f) => f.name))
  const named = [...new Set([...namedTheorems(text), ...based, ...kinds])]
  const unverified = named.filter((t) => !verified.has(t)), absent = external.filter((t) => !kinds.includes(t))
  return { verified: external, both, kernel: kernel.size, named, unverified, absent, holds: unverified.length === 0 && absent.length === 0,
    evidence: proseFill(PROSE.quantumProcessingToolboxesRepository_verifiedEvidence, named.length, kernel.size, doors.nist.theorems.length, doors.cern.theorems.length, both.length, unverified.length, absent.length, unverified.length ? `: ${unverified.slice(0, 8).join(', ')}` : '') }
}
