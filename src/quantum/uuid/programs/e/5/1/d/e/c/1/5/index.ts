// What the one text may state, each theorem by the source that verifies it: the Lean kernel for every theorem it accepts without sorry,
// NIST for what NIST publishes and CERN for what CERN publishes, each read from the verdicts the build fetched and sealed in its receipt
// (receiptVerification), never from a list typed here. A theorem the text names with no source does not hold; verified by both NIST and
// CERN is counted apart, and may be none. It is the first rule of every workflow.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { RECEIPTS, RECEIPT_TEXT } from '../../../../../../../../2/b/c/0/d/1/3/d/index.ts'
import { HANDLE_OF_THEOREM, THEOREMS, THEOREM_BY_HANDLE, THEOREM_HANDLES, THEOREM_KEYS, UNIQUE_THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { CLAIMS } from '../../../../../../../../7/2/b/f/9/7/c/c/index.ts'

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
/** The publications each external source answers for, matched in a theorem's Lean doc: NIST's standards and test vectors, CERN's records,
 *  and the open datasets (ISO Open Data, OpenAlex, Crossref, DataCite, Zenodo and the DOI system). */
export const EVIDENCE_SOURCES = { nist: /\b(FIPS|SP 800|NIST|ACVP|CAVP)\b/, cern: /\bCERN\b/, opendata: /\b(ISO|Open Data|OpenAlex|Crossref|DataCite|Zenodo|DOI)\b/ } as const
type EvidenceRow = { key: string; deps: readonly string[]; doc?: string; module?: string; axioms?: readonly string[]; bound?: boolean }
/** Lean's three axioms: a proof the kernel accepts on these alone, or on none (the kernel's own computation), has its meaning in them. */
export const STANDARD_AXIOMS: ReadonlySet<string> = new Set(['propext', 'Quot.sound', 'Classical.choice'])
/** What the calls returned: the theorems NIST's and CERN's fetched verdicts confirm, whether each source has been fetched at all, and each
 *  theorem's OpenAlex search status as textbook { scripts: { claims } } recorded it (own, candidate, unrecognised; absent is unasked). */
export type Calls = { nist: readonly string[]; cern: readonly string[]; nistFetched: boolean; cernFetched: boolean; claims: Readonly<Record<string, string>> }
/** The calls a client makes to ask what is still owed: NIST and CERN through attest's plan, OpenAlex through the claims search. */
export const OWED_CALLS = { nist: { tool: 'attest', arguments: { op: 'plan' } }, cern: { tool: 'attest', arguments: { op: 'plan' } }, opendata: { tool: 'textbook', arguments: { scripts: { claims: true } } } } as const
const CONFIRMING_CLAIMS = new Set(['own', 'candidate'])
/** Each theorem decided, with nothing left to judge by hand. verified: a fetched NIST or CERN verdict, an OpenAlex record of it, or a worked
 *  example confirms it. algebraic: the kernel accepts its proof on Lean's standard axioms alone, the axioms it carries being its meaning (none:
 *  the kernel's own computation); bound beside it says whether the meaning gate also finds a library theorem the proof reaches. support: a verified or algebraic theorem rests on
 *  it. pending: none of these, and a call is still owed (named in owed). unverifiable: none of these after every call was made: the only
 *  theorems to drop, and the only ones that hold a release back. */
export const evidenceOf = (rows: readonly EvidenceRow[], calls: Calls, named: readonly string[] = []) => {
  const nist = new Set(calls.nist), cern = new Set(calls.cern), replays = new Set(named)
  const own = rows.map((r) => {
    const doc = r.doc ?? '', claim = calls.claims[r.key]
    const replayed = replays.has(r.key) || /\(examples: [^)]+\)/.test(doc)
    const confirmedBy = [...(nist.has(r.key) ? ['nist'] : []), ...(cern.has(r.key) ? ['cern'] : []), ...(claim && CONFIRMING_CLAIMS.has(claim) ? ['opendata'] : []), ...(replayed ? ['example'] : [])]
    const owed = [...(calls.nistFetched ? [] : ['nist']), ...(calls.cernFetched ? [] : ['cern']), ...(claim === undefined || claim === 'unasked' ? ['opendata'] : [])]
    return { key: r.key, module: r.module ?? '', cites: Object.entries(EVIDENCE_SOURCES).filter(([, re]) => re.test(doc)).map(([s]) => s), confirmedBy, axioms: r.axioms ?? [], algebraic: r.axioms !== undefined && r.axioms.every((a) => STANDARD_AXIOMS.has(a)), bound: r.bound === true, owed }
  })
  const deps = new Map(rows.map((r) => [r.key, r.deps])), held = new Set<string>(), stack = own.filter((e) => e.confirmedBy.length > 0 || e.algebraic).map((e) => e.key)
  for (let key = stack.pop(); key !== undefined; key = stack.pop()) for (const d of deps.get(key) ?? []) if (!held.has(d)) { held.add(d); stack.push(d) }
  const entries = own.map((e) => ({ ...e, status: e.confirmedBy.length > 0 ? 'verified' as const : e.algebraic ? 'algebraic' as const : held.has(e.key) ? 'support' as const : e.owed.length > 0 ? 'pending' as const : 'unverifiable' as const }))
  const of = (s: string) => entries.filter((e) => e.status === s)
  const unverifiable = of('unverifiable').map((e) => e.key), pending = of('pending')
  const owed = [...new Set(pending.flatMap((e) => e.owed))].map((source) => ({ source, ...OWED_CALLS[source as keyof typeof OWED_CALLS] }))
  return { theorems: entries.length, verified: of('verified').length, algebraic: of('algebraic').length, support: of('support').length, pending: pending.length, unverifiable, owed, holds: unverifiable.length === 0, entries }
}
/** The calls as the build made them: NIST's and CERN's verdicts from the receipt, OpenAlex's search from the claims table. */
export const callsMade = (claims: readonly { theorem: string; status: string }[]): Calls => {
  const v = ((RECEIPTS[0] ?? {}) as { verification?: Verification }).verification ?? {}, doors = verifyingDoors()
  return { nist: doors.nist.theorems, cern: doors.cern.theorems, nistFetched: (v.nist?.checked ?? 0) > 0, cernFetched: (v.cern?.records ?? []).length > 0, claims: Object.fromEntries(claims.map((c) => [c.theorem, c.status])) }
}
/** Every theorem the kernel's index holds, decided from the calls the build made and the theorems the worked examples replay. */
export const theoremEvidence = (named: readonly (string | undefined)[] = []) => evidenceOf(THEOREMS, callsMade(CLAIMS), named.filter((n): n is string => typeof n === 'string'))
/** A statement as one proposition: its whitespace collapsed, and an equation's two sides put in one order, so `a = b` and `b = a`
 *  under the same binders are the same proposition. Only a body with a single top-level `=` and no other top-level relation or
 *  connective is turned; what sits inside parentheses is a term, not a relation of the body. */
export const propositionOf = (statement: string): string => {
  const s = statement.replace(/\s+/g, ' ').trim(), cut = s.lastIndexOf(', ') + 1, binders = s.slice(0, cut), body = s.slice(cut).trim()
  let top = body
  for (let inner = top.replace(/\([^()]*\)/g, ''); inner !== top; inner = top.replace(/\([^()]*\)/g, '')) top = inner
  const sides = body.split(' = ')
  if (sides.length !== 2 || top.split(' = ').length !== 2 || /[≤≥<>≠∧∨→↔∣]|\bif\b/.test(top)) return s
  return `${binders}${binders ? ' ' : ''}${[...sides].sort().join(' = ')}`
}
/** The feed of unique theorems: every theorem the author declared, grouped by the proposition it states, one entry for each.
 *  The entry is named by its first name outside the textbook (a module's own theorem before a textbook fact), else its first in order,
 *  every other name kept as an alias of the same proposition; each entry carries what the kernel, NIST and CERN say of any of its names,
 *  read from verifyingDoors, never typed here. */
export const theoremFeed = () => {
  const doors = verifyingDoors(), nist = new Set(doors.nist.theorems), cern = new Set(doors.cern.theorems), kernel = new Set(doors.kernel.theorems)
  const groups = new Map<string, (typeof THEOREMS)[number][]>()
  for (const t of THEOREMS) { const p = propositionOf(t.statement); groups.set(p, [...(groups.get(p) ?? []), t]) }
  const entries = [...groups.entries()].map(([proposition, rows]) => {
    const canonical = rows.find((r) => !r.key.startsWith('textbook_')) ?? rows[0]!
    const names = rows.map((r) => r.key)
    const onNist = names.some((n) => nist.has(n)), onCern = names.some((n) => cern.has(n))
    return { key: canonical.key, handle: canonical.handle, module: canonical.module, statement: canonical.statement, proposition, aliases: names.filter((n) => n !== canonical.key),
      kernel: names.every((n) => kernel.has(n)), nist: onNist, cern: onCern, both: onNist && onCern }
  })
  const aliased = entries.reduce((n, e) => n + e.aliases.length, 0)
  return { declared: THEOREMS.length, unique: entries.length, uniqueHandles: UNIQUE_THEOREMS.length, handleAliased: THEOREMS.length - UNIQUE_THEOREMS.length, aliased, holds: entries.length + aliased === THEOREMS.length,
    kernel: entries.filter((e) => e.kernel).length, nist: entries.filter((e) => e.nist).length, cern: entries.filter((e) => e.cern).length,
    both: entries.filter((e) => e.both).length, entries }
}

/** Unique theorem index keyed strictly by each theorem's unique 8-hex Lean statement handle, linking all aliases to one canonical kernel entry. */
export const uniqueHandleTheoremIndex = () => {
  const doors = verifyingDoors(), nist = new Set(doors.nist.theorems), cern = new Set(doors.cern.theorems), kernel = new Set(doors.kernel.theorems)
  const seenHandles = new Set<string>(), collisions: string[] = []
  const entries = UNIQUE_THEOREMS.map((u) => {
    if (seenHandles.has(u.handle)) collisions.push(u.handle)
    seenHandles.add(u.handle)
    const names = [u.key, ...u.aliases]
    const onNist = names.some((n) => nist.has(n)), onCern = names.some((n) => cern.has(n))
    return { handle: u.handle, key: u.key, module: u.module, hex: u.hex, statement: u.statement, aliases: u.aliases, kernel: names.every((n) => kernel.has(n)), nist: onNist, cern: onCern, both: onNist && onCern, indexed: THEOREM_BY_HANDLE.get(u.handle)?.key === u.key && HANDLE_OF_THEOREM.get(u.key) === u.handle }
  })
  const aliased = entries.reduce((n, e) => n + e.aliases.length, 0)
  return {
    declared: THEOREMS.length,
    unique: UNIQUE_THEOREMS.length,
    handles: THEOREM_HANDLES.size,
    aliased,
    collisions,
    holds: Boolean(UNIQUE_THEOREMS.length === THEOREM_HANDLES.size && UNIQUE_THEOREMS.length + aliased === THEOREMS.length && collisions.length === 0 && entries.every((e) => e.indexed)),
    entries,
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
