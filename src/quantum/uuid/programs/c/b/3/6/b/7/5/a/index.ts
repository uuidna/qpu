// The program receipts: every UUID program received as itself, its address, its digest and its source, with the ISO standards its source
// names that the register holds (ISO/IEC 9834-8 for the address), the kernel theorems it cites that the kernel accepts, and the verified
// quantum clock's pulse as its time-stamp (ISO/IEC 18014-1). A receipt holds only when its program names a registered standard, cites a
// kernel theorem and the clock verifies; what it lacks is named, so every gap is a lead. Receipts are the API: computed once when the tree
// is built, served as static files by address, and checked by recomputing the address from the source they carry.
import { uuid, stamp, handleOf, seal } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { hex, sha256, utf8 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { ISO, ISO_STANDARDS } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { verifiedByBoth, verifyingDoors } from '../../../../../../../../e/5/1/d/e/c/1/5/index.ts'
import { VERIFIED_CLOCK } from '../../../../../../../../e/e/8/c/b/2/c/b/index.ts'

const KERNEL = new Set(THEOREMS.map((t) => t.key))
const escaped = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')
/** Each registered standard, found in a source by its reference without the year or by the key the register names it under. */
const FINDERS = ISO_STANDARDS.map((s) => {
  const key = Object.entries(ISO).find(([, v]) => v === s.reference)?.[0]
  return { reference: s.reference, base: new RegExp(`${escaped(s.reference.replace(/:\d{4}$/, ''))}(?![\\d-])`), key: key ? new RegExp(`\\bISO\\.${key}\\b`) : null }
})
const ROOT = 'src/quantum/uuid/programs/'
/** Each theorem's 128 bits as Lean writes them, 32 hex digits: four structural term hashes, never its text. */
const HEX = new Map(THEOREMS.map((t) => [t.key, (t as { hex?: string }).hex ?? null] as const))
/** The theorems whose hex is admitted: where the witnesses meet, the NIST door and the CERN door both naming the theorem while each holds. */
let admitted: ReadonlySet<string> | null = null
const admittedTheorems = (): ReadonlySet<string> => (admitted ??= new Set((() => { const d = verifyingDoors(); return verifiedByBoth(d.nist, d.cern) })()))
/** A program's address by Lean's algebra alone: the exclusive-or of the 128 bits of the admitted theorems it cites, stamped to an
 *  ISO/IEC 9834-8 address of 122 free qubits and 6 fixed (Qpu.Verify.Uuid.fold_128_to_122_fiber), its handle the path; null, undecided,
 *  when it cites none, since no hex enters but through verified Lean algebra. */
const leanAddress = (theorems: readonly string[]) => {
  const hexes = theorems.filter((k) => admittedTheorems().has(k)).map((k) => HEX.get(k)).filter((h): h is string => typeof h === 'string' && /^[0-9a-f]{32}$/.test(h))
  // the two variant bits fixed first and the version decided by the stamp: six fixed bits, 122 free (Qpu.Verify.Uuid.fold_128_to_122_fiber)
  const folded = hexes.length ? hexes.reduce((a, h) => a ^ BigInt(`0x${h}`), 0n).toString(16).padStart(32, '0') : null
  const lean = folded ? stamp(`${folded.slice(0, 16)}${(8 | (parseInt(folded[16]!, 16) & 3)).toString(16)}${folded.slice(17)}`) : null
  return { lean, derived: lean ? `${ROOT}${lean.slice(0, 8).split('').join('/')}/index.ts` : null, admitted: hexes.length }
}
/** One program's receipt, computed from its path and its source alone. */
export const programReceipt = (path: string, source: string) => {
  const handle = path.slice(ROOT.length).replace(/\/index\.ts$/, '')
  const exports = [...source.matchAll(/^export (?:async )?(?:const|function|type|class|let|interface) ([A-Za-z0-9_$]+)/gm)].map((m) => m[1]!)
  const iso = FINDERS.filter((f) => f.base.test(source) || (f.key?.test(source) ?? false)).map((f) => f.reference)
  const theorems = [...new Set(source.match(/\b(?:textbook_[a-z0-9_]+|Iso\.[a-z_]+|Qpu\.[A-Za-z0-9_.]+)/g) ?? [])].filter((k) => KERNEL.has(k)).sort()
  const timestamp = VERIFIED_CLOCK.holds ? { authority: VERIFIED_CLOCK.authority, token: VERIFIED_CLOCK.outputValue, notBefore: VERIFIED_CLOCK.instant } : null
  // each gap as an auditor names it and a teacher answers it: the element, the standard that asks it, what to do, and the door call that does it
  const content = contentAddressOf(handle, source), lean = leanAddress(theorems)
  const address = { ...lean, content, derived: content ? path : lean.derived }
  const header = source.split('\n').filter((l) => l.startsWith('//')).slice(0, 4).map((l) => l.replace(/^\/\/\s?/, '')).join(' ').slice(0, 400)
  const gaps = [
    ...(iso.length ? [] : [{ element: 'standard', standard: ISO.iso9001, says: PROSE.quantumProcessingToolboxesRepository_gapStandard, fix: { tool: 'match', arguments: { search: header } } }]),
    ...(theorems.length ? [] : [{ element: 'theorem', standard: ISO.iso25010, says: PROSE.quantumProcessingToolboxesRepository_gapTheorem, fix: { tool: 'match', arguments: { statement: header } } }]),
    ...(timestamp ? [] : [{ element: 'clock', standard: ISO.iso18014_1, says: PROSE.quantumProcessingToolboxesRepository_gapClock, fix: { tool: 'attest', arguments: { op: 'read' } } }]),
    ...(address.derived === path ? [] : [{ element: 'address', standard: ISO.iso9834_8, says: proseFill(PROSE.quantumProcessingToolboxesRepository_gapAddress, address.derived ?? '—', address.admitted), fix: { tool: 'match', arguments: { statement: header } } }]),
  ]
  return { handle, path, uuid: uuid(source), sha256: hex(sha256(utf8(source))), bytes: utf8(source).length, exports, iso, theorems, timestamp, address, holds: gaps.length === 0, gaps, source }
}
/** The receipts of every program the list names: first the files to read, then, given them, one receipt file each and their index. */
export const programReceipts = (list: string, files?: Readonly<Record<string, string>>) => {
  const paths = list.split('\n').map((p) => p.trim()).filter((p) => p.startsWith(ROOT) && p.endsWith('/index.ts'))
  if (!files) return { phase: 'program-receipts-read' as const, readList: paths }
  const receipts = paths.filter((p) => typeof files[p] === 'string').map((p) => programReceipt(p, files[p]!))
  const index = receipts.map(({ source: _, ...r }) => r)
  const holding = receipts.filter((r) => r.holds).length
  return {
    phase: 'scripts-program-receipts' as const, programs: receipts.length, holding, gaps: receipts.length - holding,
    files: [...receipts.map((r) => ({ path: `docs/public/receipts/programs/${r.handle}.json`, text: JSON.stringify(r) })), { path: 'docs/public/receipts/programs/index.json', text: JSON.stringify({ programs: receipts.length, holding, clock: VERIFIED_CLOCK.outputValue, index }) }],
  }
}
/** ISO/IEC 9834-8 also admits a content-addressed register file: a generated snapshot whose handle is the name-based UUID of the identity its generator derives it from (shadcnRegistryHandle, 2/f/b/0/0/f/c/e), declared in the source and preimage-hard to place elsewhere (textbook_hash_bits). */
const CONTENT_SCHEMES: readonly { of: RegExp; key: (style: string) => string }[] = [
  { of: /^export const SHADCN_STYLE = "([^"]+)"/m, key: (style) => `shadcn registry ${style}` },
]
/** The content address a source carries when its handle is the sealed name-based UUID of a scheme identity; null when the source declares none. */
const contentAddressOf = (handle: string, source: string): string | null => {
  const bare = handle.replace(/\//g, () => "")
  for (const s of CONTENT_SCHEMES) { const m = s.of.exec(source); if (m) { const a = uuid(s.key(m[1]!)); if (handleOf(a) === bare && seal(a).valid) return a } }
  return null
}
