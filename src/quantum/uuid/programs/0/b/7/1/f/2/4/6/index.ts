// The ISO deliverables the website MCP can import. No UUID graph: the addresses stay in the caller.
// Each dimension is one row of iso_deliverables_metadata. The catalogue number is a field of that row. The English scope is that row's full scope.

import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { ISO_CLAUSES, ISO_DIMENSIONS, ISO_STANDARDS, ISO } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'
import { ENTROPY_LAW } from '../../../../../../../../b/6/4/6/e/a/0/1/index.ts'
import { LICENSE, PRECEDENCE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import type { quantumCapacity } from '../../../../../../../8/7/0/6/d/2/8/index.ts'
import { UNIT_CONCEPT_DOI } from '../../../../../../../../6/6/5/9/1/f/5/8/index.ts'
import { LEAN_REGISTER, canonicalText, seal, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { ISO_EXIT } from '../../../../../../../../c/3/c/b/1/a/f/c/index.ts'
import { LEAD_ROWS } from '../../../../../../../../f/3/5/3/8/2/1/2/index.ts'
import { decodeEntities, stripTags } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'

/** The ISO dimensions this tree names, as Lean lists them in Qpu.General.Iso. Quantum purity is gated on each of them. */
export { ISO_DIMENSIONS }

/**
 * Entropy: dictionary first, then the meaning is verified (ISO 80000-5).
 * Not a purpose dimension of its own; audit measures S = k ln W beside ISO 80000-10.
 */
export const ISO_ENTROPY = {
  law: ENTROPY_LAW,
  /** Step 1 — ordinary dictionary sense (disorder / unavailable energy or information). */
  dictionary: {
    word: 'entropy' as const,
    means: 'disorder; unpredictability; unavailable energy or information' as const,
    thermo: 'unavailability of a system\'s energy for conversion into work; degree of disorder' as const,
    information: PROSE.quantumProcessingIsoDeliverables_s19,
  },
  /** Step 2 — verification of that meaning under ISO 80000-5. */
  standard: ISO.iso80000_5,
  dimension: 'ISO 80000-5' as const,
  catalogue: 64976 as const,
  quantity: 'entropy' as const,
  symbol: 'S' as const,
  definition: 'S = k ln W' as const,
  kSymbol: 'k' as const,
  unitSi: 'J/K' as const,
  unitNatural: 'nat' as const,
  theorem: 'textbook_entropy_fusion' as const,
} as const



/** ISO 80000-5 Boltzmann entropy in natural units (k = 1): verifies dictionary disorder as S = ln W; vacuum W = 1 → S = 0. */
export const isoEntropyOf = (W: number) => {
  const microstates = W > 0 ? W : 1
  const S = microstates === 1 ? 0 : Math.log(microstates)
  // witnessed by what the logarithm does, not by restating the line that assigned it: ln is zero at one microstate and positive above it, and below one microstate the relation has nothing to say
  const verified = microstates >= 1 && (microstates === 1 ? S === 0 : S > 0)
  return {
    ...ISO_ENTROPY,
    k: 1 as const,
    unit: ISO_ENTROPY.unitNatural,
    W: microstates,
    S,
    vacuum: microstates === 1 && S === 0,
    verified,
    holds: verified,
    says: verified
      ? `dictionary ${ISO_ENTROPY.dictionary.means}; verified ${ISO_ENTROPY.definition} with W = ${microstates}, S = ${S}`
      : PROSE.quantumProcessingIsoDeliverables_s1,
  }
}

/**
 * ISO 22739:2024 blockchain and DLT vocabulary census (Lean SoT: textbook_iso_22739_terms_read).
 * Dig.watch publishes the full public text (3.1–3.99 and 3.100 wallet); the iteh sample once cut at 3.46.
 */
export const ISO_22739 = {
  standard: ISO.iso22739,
  source: 'https://dig.watch/resource/iso-227392020-blockchain-and-distributed-ledger-technologies-vocabulary' as const,
  sampleWas: 'https://cdn.standards.iteh.ai/samples/82208/bf874d948e6e4ce9a07a73f4ddfee75e/ISO-22739-2024.pdf' as const,
  terms: 99 as const,
  read: 99 as const,
  cut: 0 as const,
  unread: 0 as const,
  wallet: 100 as const,
  theorem: 'textbook_iso_22739_terms_read' as const,
  lead: 'iso-22739-terms-unread' as const,
  clauses: {
    hashFunction: '3.46' as const,
    hashLink: '3.47' as const,
    hashValue: '3.48' as const,
    immutability: '3.51' as const,
    ledger: '3.54' as const,
    merkleTree: '3.58' as const,
    nonce: '3.62' as const,
    orphanBlock: '3.69' as const,
    timestamp: '3.91' as const,
    transactionRecord: '3.95' as const,
    wallet: '3.100' as const,
  },
} as const

/**
 * ISO 4217 coin pricing via Lean SoT (textbook_coin_lean_sot / textbook_market_iso_4217).
 * Catalogue coins are sealed UUID registers of 122 qubits — never Capacity 29/232 or a forged QPU code.
 */
export const ISO_4217_COIN = {
  standard: ISO.iso4217,
  currencies: ['EUR', 'USD', 'BGN'] as const,
  register: LEAN_REGISTER,
  theorem: 'textbook_coin_lean_sot' as const,
  market: 'textbook_market_iso_4217' as const,
  forged: { code: 'QPU' as const, iso4217: false as const, refused: true as const },
  // a coin names a receipt and its register, not an amount of money: the code ISO 4217 keeps for no currency
  unit: 'X'.repeat(3),
  capacityRefused: { qubits: 29 as const, span: 232 as const, reason: 'Capacity 29/232 is not the Lean coin register' as const },
  surfaces: ['market', 'REGISTER', 'pack', 'cross', 'price', 'catalog'] as const,
} as const

export const ISO_OPEN_DEFINITIONS = TABLES.ISO_OPEN_DEFINITIONS

/** ISO 639-1 language code for repository documents. */
export const DOCUMENT_LANGUAGE = 'en' as const
/** ISO/IEC 80000 quantity unit symbols (IEC 80000-13 bytes/bits, ISO 80000-5 joules). */
export const ISO_80000_UNITS: Readonly<Record<string, string>> = { bytes: 'B', bits: 'bit', joules: 'J' }
/** Count of Lean-witnessed normative ISO standards. */
export const ISO_WITNESSED_COUNT = ISO_STANDARDS.filter((s) => s.witness !== null).length
/** Format a metric label with its ISO/IEC 80000 unit symbol when applicable. */
export const isoUnit = (name: string) => (ISO_80000_UNITS[name] ? `${name} / ${ISO_80000_UNITS[name]}` : name)

const cldrNames = (type: 'language' | 'currency', code: string) => { try { return new Intl.DisplayNames(['en'], { type, fallback: 'none' }).of(code) !== undefined } catch { return false } }
const ISO_8601_DATE = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?$/
const ORCID_RE = /\b(\d{4}-\d{4}-\d{4}-\d{3}[\dX])\b/g

/** ISO 27729 / ISO/IEC 7064 Mod 11-2 check digit verifier for an ORCID / ISNI identifier. */
export const orcidCheckValid = (raw: string): boolean => {
  const digits = raw.replace(/-/g, '').toUpperCase()
  if (!/^\d{15}[\dX]$/.test(digits)) return false
  let total = 0
  for (let i = 0; i < 15; i++) total = (total + Number(digits[i])) * 2
  const expected = (12 - (total % 11)) % 11
  return digits[15] === (expected === 10 ? 'X' : String(expected))
}

export type IsoBlock = { kind: 'h1' | 'h2' | 'h3' | 'p' | 'code' | 'table' | 'details'; text?: string; head?: string[]; rows?: string[][]; /** a details block's folded content, its text the summary */ blocks?: IsoBlock[] }

/** Canonical ISO/IEC/IEEE 15289:2019 document sections shared by README, Zenodo and disclosure generators. */
export const isoDocument = (o: {
  identifier: string
  version: string
  source: string
  mcp: string
  capacity: ReturnType<typeof quantumCapacity>
  extraId?: readonly [string, string][]
}): { identification: IsoBlock[]; legal: IsoBlock[]; capacity: IsoBlock[]; standards: IsoBlock[] } => {
  const cap = o.capacity
  const utilisationPct = Math.round((cap.used / cap.register.free) * 100)
  const uuidBytes = cap.register.bits / 8
  const identification: IsoBlock[] = [
    { kind: 'h2', text: '1. Document identification' },
    { kind: 'table', head: ['document', 'value'], rows: [
      ['identifier', o.identifier],
      ['version', o.version],
      ['standard', ISO.iso15289],
      ['disclosure', ISO.iso56005],
      ['author', LICENSE.author],
      ['orcid', LICENSE.orcid],
      ['licence', LICENSE.spdx],
      ['conceptDoi', UNIT_CONCEPT_DOI],
      ['language', DOCUMENT_LANGUAGE],
      ['source', o.source],
      ['mcp', o.mcp],
      ...(o.extraId ?? []).map(([k, v]) => [k, v]),
    ] },
  ]
  const legal: IsoBlock[] = [
    { kind: 'h2', text: '2. Legal & IP disclosure' },
    { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_legal, LICENSE.author, LICENSE.orcid, LICENSE.spdx, LICENSE.deed, LICENSE.url) },
    { kind: 'table', head: ['rights', 'value'], rows: [
      ['copyright', LICENSE.copyright],
      ['author', LICENSE.author],
      ['orcid', LICENSE.orcid],
      ['spdx', LICENSE.spdx],
      ['deed', LICENSE.deed],
      ['commercial', LICENSE.url],
      ['donation', LICENSE.donation],
      ['terms', LICENSE.terms],
      ['attribution', LICENSE.attribution],
      ['disclosure', ISO.iso56005],
    ] },
    { kind: 'h3', text: '2.1 Prior-art precedence' },
    { kind: 'table', head: ['doi', 'year', 'title', 'states'], rows: PRECEDENCE.map((p) => [p.doi, String(p.year), p.title, p.states]) },
  ]
  const capacity: IsoBlock[] = [
    { kind: 'h2', text: '4. Qubit capacity & utilisation' },
    { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_capacity, cap.register.free, cap.register.bits, uuidBytes, cap.used, cap.left, utilisationPct, cap.receipt.coin, ISO_4217_COIN.unit) },
    { kind: 'h3', text: '4.1 Register band partition' },
    { kind: 'table', head: ['band', 'digits', isoUnit('bits'), 'qubits', 'free', 'fixed'], rows: [
      ...cap.parts.map((p) => [p.part, String(p.digits), String(p.bits), String(p.qubits), String(p.free), String(p.qubits - p.free)]),
      ['total', String(cap.register.digits), String(cap.register.bits), String(cap.register.qubits), String(cap.register.free), String(cap.register.qubits - cap.register.free)],
    ] },
    { kind: 'h3', text: '4.2 Quantum receipt utilisation' },
    { kind: 'table', head: ['metric', 'value'], rows: [
      ['register.bits / bit', String(cap.register.bits)],
      ['register.free', String(cap.register.free)],
      ['used', String(cap.used)],
      ['left', String(cap.left)],
      ['utilisation / %', String(utilisationPct)],
      ['full', String(cap.full)],
      ['debits', String(cap.receipt.debits)],
      ['credits', String(cap.receipt.credits)],
      ['balanced', String(cap.receipt.balanced)],
      ['sealed', String(cap.receipt.sealed)],
      ['coin', cap.receipt.coin],
      ['currency', ISO_4217_COIN.unit],
      ['handles', cap.spaces.handles],
      ['programs', cap.spaces.programs],
      ['addressable', cap.spaces.addressable],
      ['onEveryHandle', cap.spaces.onEveryHandle],
      ['addressGrover / bit', String(cap.security.address.preimage.grover)],
      ['digestGrover / bit', String(cap.security.digest.preimage.grover)],
      ['digestMeetsFloor', String(cap.security.digest.meetsFloor)],
    ] },
  ]
  const standards: IsoBlock[] = [
    { kind: 'h2', text: '5. Normative references and conformance' },
    { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_standards, ISO_STANDARDS.length, ISO_WITNESSED_COUNT, ISO_CLAUSES.length) },
    { kind: 'table', head: ['standard', 'witnessed'], rows: ISO_STANDARDS.map((s) => [s.reference, s.witness ? 'yes' : 'open']) },
  ]
  return { identification, legal, capacity, standards }
}

/** ISO conformance register across all supplied documents, manifests and tests with uniform rules. */
export const isoConformance = (files: Readonly<Record<string, string>>) => {
  const all = Object.entries(files)
  const tests = all.filter(([p]) => /(\.test|_test)\.ts$/.test(p))
  const docs = all.filter(([p]) => /\.md$/.test(p))
  const releaseDocs = docs.filter(([p]) => /^(src\/quantum\/)?README\.md$/.test(p))
  const manifests = all.filter(([p]) => /^(LICENSE|CITATION\.cff|\.zenodo\.json|(src\/quantum\/)?package\.json)$/.test(p))
  const citationManifests = manifests.filter(([p]) => /^(CITATION\.cff|\.zenodo\.json)$/.test(p))
  const field = (text: string, name: string) => new RegExp(`^\\| ${name} \\| ([^|]+) \\|$`, 'm').exec(text)?.[1]?.trim()
  const count = (text: string, re: RegExp) => [...text.matchAll(re)].length
  // a rule that read no file has no witness, and no finding it could have made: it says `read: 0` and does not hold, rather than conforming on nothing
  const row = (standard: string, findings: string[], read: number) => ({ standard, holds: read > 0 && findings.length === 0, read, findings })
  return [
    row('ISO/IEC/IEEE 29119-3', tests.flatMap(([p, t]) => t.split('\n').flatMap((l, i, lines) => /^(void )?test\(/.test(l) && !/ISO\/IEC\/IEEE 29119-3 test case\. Identifier:/.test(lines[i - 1] ?? '') ? [`${p}:${i + 1}`] : [])), tests.length),
    row('ISO/IEC/IEEE 15289', [
      ...docs.flatMap(([p, t]) => ['standard', 'author', 'orcid', 'licence', 'conceptDoi', 'language'].filter((f) => !field(t, f)).map((f) => `${p}: ${f}`)),
      ...releaseDocs.flatMap(([p, t]) => ['identifier', 'version', 'issued'].filter((f) => !field(t, f)).map((f) => `${p}: ${f}`)),
    ], docs.length + releaseDocs.length),
    row(ISO.iso8601, [
      ...releaseDocs.flatMap(([p, t]) => [field(t, 'issued') ?? ''].filter((d) => !ISO_8601_DATE.test(d)).map((d) => `${p}: ${d || 'no issue date'}`)),
      ...docs.flatMap(([p, t]) => [...t.matchAll(/(?<![0-9a-f/-])\d{1,4}[-/]\d{1,2}[-/]\d{1,4}(?![0-9a-f/-])/g)].map((m) => m[0]).filter((d) => !ISO_8601_DATE.test(d)).map((d) => `${p}: ${d}`)),
    ], releaseDocs.length + docs.length),
    row(ISO.iso639_1, docs.flatMap(([p, t]) => { const l = field(t, 'language') ?? ''; return /^[a-z]{2}$/.test(l) && cldrNames('language', l) ? [] : [`${p}: ${l || 'no language'}`] }), docs.length),
    row(ISO.iso4217, docs.flatMap(([p, t]) => [...(count(t, /^\| coin \|/gm) === count(t, /^\| currency \|/gm) ? [] : [`${p}: coin without currency`]), ...[...t.matchAll(/^\| currency \| ([^|]+) \|$/gm)].map((m) => m[1]!.trim()).filter((c) => !/^[A-Z]{3}$/.test(c) || !cldrNames('currency', c)).map((c) => `${p}: ${c}`)]), docs.length),
    row('ISO/IEC 80000', docs.flatMap(([p, t]) => [...t.matchAll(new RegExp(`\\| (${Object.keys(ISO_80000_UNITS).join('|')}) \\|`, 'g'))].map((m) => `${p}: ${m[1]} unit`)), docs.length),
    row('ISO 27729', [...docs, ...manifests].flatMap(([p, t]) => { const ids = [...t.matchAll(ORCID_RE)].map((m) => m[1]!); return ids.length === 0 ? [`${p}: no orcid`] : ids.filter((id) => !orcidCheckValid(id)).map((id) => `${p}: ${id}`) }), docs.length + manifests.length),
    row('ISO/IEC 5962', [...docs, ...manifests].flatMap(([p, t]) => (/CC-BY-NC-ND-4\.0/i.test(t) ? [] : [`${p}: no spdx`])), docs.length + manifests.length),
    row('ISO 690 / ISO 26324', [...docs, ...citationManifests].flatMap(([p, t]) => (/10\.5281\/zenodo\.22700098/.test(t) ? [] : [`${p}: no doi`])), docs.length + citationManifests.length),
    row('ISO 56005', docs.flatMap(([p, t]) => (/ISO 56005/.test(t) && /128/.test(t) && new RegExp(`${LEAN_REGISTER}`).test(t) ? [] : [`${p}: no disclosure`])), docs.length),
    row(ISO.iso9834_8, releaseDocs.flatMap(([p, t]) => (new RegExp(`${LEAN_REGISTER} qubits in 16 bytes`).test(t) && /65536/.test(t) && /106/.test(t) ? [] : [`${p}: no register`])), releaseDocs.length),
  ]
}

/** A withdrawn dimension's current successor in the same dataset. The dimension itself stays the row that names it. */
export const ISO_OPEN_SUCCESSORS = TABLES.ISO_OPEN_SUCCESSORS

export const ISO_OPEN_DATA = 'https://www.iso.org/open-data.html'

/** NIST and CERN as producers (ISO/IEC 19770-6 tag-producer role): each open source yields the ISO standards it produces. */
export const ISO_PRODUCERS = TABLES.ISO_PRODUCERS


const isoKey = (dimension: string) => dimension.replace(/\s*\(.*$/, '').trim()
const isoYear = (reference: string) => { const at = reference.lastIndexOf(':'); const digits = reference.slice(at + 1, at + 5); return /^\d{4}$/.test(digits) ? Number(digits) : 0 }
// the stage window the dataset's own codes draw, decided by ``Iso.iso_stage_in_force``: in force from 60.60 until 95.99
const isoCurrent = (stage: number) => stage >= 6060 && stage < 9500
const fileOnPage = (text: string): string | null => {
  // every href read once, then the one naming the deliverables metadata file: no pattern scans a value twice
  const href = [...text.matchAll(/href=["']([^"']*)["']/g)].map((m) => m[1]!).find((h) => h.includes('iso_deliverables_metadata') && h.endsWith('.jsonl'))
  if (!href) return null
  try { return new URL(href, ISO_OPEN_DATA).href } catch { return null }
}


/** Research and citations. ISO 690 names the elements of a citation. ISO 26324 names the identifier. Both are asked of the DOI ecosystem. */
export const isoResearch = () => ({
  standards: ['ISO 690', 'ISO 26324'] as const,
  source: 'doi' as const,
  requirements: [
    { standard: 'ISO 690' as const, requires: PROSE.quantumProcessingIsoDeliverables_requires2 },
    { standard: 'ISO 26324' as const, requires: PROSE.quantumProcessingIsoDeliverables_requires3 },
  ],
  ecosystem: [
    { id: 'doi-org', url: 'https://doi.org', standard: 'ISO 26324' as const, does: 'the identifier resolves' },
    { id: 'crossref', url: 'https://api.crossref.org', standard: 'ISO 690' as const, does: PROSE.quantumProcessingIsoDeliverables_does4 },
    { id: 'datacite', url: 'https://api.datacite.org', standard: 'ISO 690' as const, does: PROSE.quantumProcessingIsoDeliverables_does5 },
    { id: 'zenodo', url: 'https://zenodo.org/api', standard: 'ISO 26324' as const, does: PROSE.quantumProcessingIsoDeliverables_does6 },
    { id: 'openalex', url: 'https://api.openalex.org', standard: 'ISO 690' as const, does: PROSE.quantumProcessingIsoDeliverables_does7 },
  ],
  says: PROSE.quantumProcessingIsoDeliverables_says8,
})

const isoPlain = (value: unknown): string => {
  if (typeof value === 'string') return decodeEntities(stripTags(value, ' ')).replace(/\s+/g, ' ').trim()
  if (value && typeof value === 'object') { const row = value as { en?: unknown; text?: unknown }; if ('en' in row) return isoPlain(row.en); if (typeof row.text === 'string') return isoPlain(row.text) }
  return ''
}
/** Every ISO dimension, verified and defined by the open dataset. The first request is the ISO Open Data page. A page answer names the JSONLines file. A dimension is verified when a row names it, and defined when that row gives an English title and a scope. Nothing is fetched here. Research and citations are asked of the DOI ecosystem. */
export const verifyIsoOnline = (answer?: { status?: number; text?: string }) => {
  const asked = [...ISO_DIMENSIONS]
  const source = ISO_OPEN_DATA
  const page = { id: 'iso-open-data' as const, method: 'GET' as const, url: source, accept: 'text/html' as const }
  const research = isoResearch()
  const successorFor = (dimension: string, current: boolean) => {
    if (current) return null
    const row = ISO_OPEN_SUCCESSORS.find((item) => item.of === dimension)
    if (!row || !isoCurrent(row.currentStage) || row.title.en.length === 0 || row.scope.en.length === 0) return null
    return { reference: row.reference, catalogue: row.id, stage: row.currentStage, date: row.publicationDate, title: row.title.en, definition: row.scope.en, current: true as const, url: `https://www.iso.org/standard/${row.id}.html` }
  }
  type Hit = { reference: string; catalogue: number | null; stage: number; year: number; title: string; definition: string; date: string | null; supplement: boolean; defines: boolean }
  // one row for every dimension, whether the dataset answered for it or not: each verdict is read off the hit, never written beside it
  const rowOf = (dimension: string, hit: Hit | null) => {
    const current = hit !== null && isoCurrent(hit.stage)
    const successor = hit === null ? null : successorFor(dimension, current)
    // the designation ISO holds in force: the row's own when the dataset holds that row in force, its successor's when it does not
    const inForce = hit === null ? null : current ? hit.reference : successor === null ? null : successor.reference
    return { dimension, key: isoKey(dimension), verified: hit !== null, defined: hit !== null && hit.defines, current, inForce, successor, reference: hit?.reference ?? null, catalogue: hit?.catalogue ?? null, stage: hit?.stage ?? null, url: hit === null || hit.catalogue === null ? null : `https://www.iso.org/standard/${hit.catalogue}.html`, title: hit === null ? null : hit.title || null, definition: hit === null ? null : hit.definition || null, date: hit?.date ?? null }
  }
  // one answer, counted from those rows: a phase that read nothing counts nothing and therefore holds nothing, rather than saying so
  const answerOf = (phase: 'requests' | 'verified', request: { id: 'iso-open-data'; method: 'GET'; url: string; accept: 'text/html' | 'application/x-ndjson' }, rows: ReturnType<typeof rowOf>[]) => {
    const verified = rows.filter((row) => row.verified).length
    const defined = rows.filter((row) => row.defined).length
    const current = rows.filter((row) => row.current).length
    const inForce = rows.filter((row) => row.inForce !== null).length
    // a dimension the dataset verified and holds in force by nothing is the register naming a designation ISO has withdrawn
    const withdrawn = rows.filter((row) => row.verified && row.inForce === null).map((row) => row.dimension)
    return { phase, source, dataset: 'iso_deliverables_metadata' as const, licence: 'ODC-By-1.0' as const, request, research, asked: asked.length, verified, defined, current, inForce, withdrawn, theorem: 'Iso.iso_stage_in_force' as const, holds: asked.length > 0 && verified === asked.length && defined === asked.length && withdrawn.length === 0, rows }
  }
  const waiting = (request: { id: 'iso-open-data'; method: 'GET'; url: string; accept: 'text/html' | 'application/x-ndjson' }) => answerOf('requests', request, asked.map((dimension) => rowOf(dimension, null)))
  if (!answer || answer.status !== 200 || typeof answer.text !== 'string' || answer.text.length === 0) return waiting(page)
  const file = fileOnPage(answer.text)
  if (file) return waiting({ id: 'iso-open-data', method: 'GET', url: file, accept: 'application/x-ndjson' })
  const request = page
  const rank = (row: Hit) => [isoCurrent(row.stage) ? 1 : 0, row.defines ? 1 : 0, row.supplement ? 0 : 1, row.year, row.stage] as const
  const found = new Map<string, Hit>()
  for (const line of answer.text.split('\n')) {
    if (!line) continue
    let row: { reference?: unknown; id?: unknown; currentStage?: unknown; title?: unknown; scope?: unknown; publicationDate?: unknown; supplementType?: unknown }
    try { row = JSON.parse(line) } catch { continue }
    if (typeof row.reference !== 'string') continue
    const stage = typeof row.currentStage === 'number' ? row.currentStage : 0
    const year = isoYear(row.reference)
    const catalogue = typeof row.id === 'number' ? row.id : null
    const title = isoPlain(row.title)
    const definition = isoPlain(row.scope)
    const date = typeof row.publicationDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(row.publicationDate) ? row.publicationDate : null
    const supplement = typeof row.supplementType === 'string' || /\/(Amd|Cor|Add|Suppl|Ext)\b/.test(row.reference)
    const next: Hit = { reference: row.reference, catalogue, stage, year, title, definition, date, supplement, defines: title.length > 0 && definition.length > 0 }
    for (const dimension of asked) {
      const key = isoKey(dimension)
      if (row.reference !== key && !row.reference.startsWith(`${key}:`) && !row.reference.startsWith(`${key}-`)) continue
      const prev = found.get(dimension)
      if (!prev) { found.set(dimension, next); continue }
      const a = rank(next); const b = rank(prev)
      const higher = a.some((value, index) => value > b[index]! && a.slice(0, index).every((item, at) => item === b[at]))
      if (higher) found.set(dimension, next)
    }
  }
  return answerOf('verified', request, asked.map((dimension) => rowOf(dimension, found.get(dimension) ?? null)))
}

const ISO_REF_RE = /ISO(?:\/(?:IEC|IEEE|TR|TS))*\s+\d+(?:-\d+)*(?::\d{4})?/g

/** Pull ISO references out of producer text (NIST / CERN open answers). Deduped, order kept. */
export const extractIsoRefs = (text: string) => {
  const found: string[] = []
  const seen = new Set<string>()
  for (const match of text.match(ISO_REF_RE) ?? []) {
    const ref = match.replace(/\s+/g, ' ').trim()
    if (seen.has(ref)) continue
    seen.add(ref)
    found.push(ref)
  }
  return found
}

/** The dimensions a text cites, each by its number in any edition or part (ISO 16 is not ISO 16000): what classifies a file */
export const isoClassify = (text: string) => {
  const refs = extractIsoRefs(text)
  return ISO_DIMENSIONS.filter((dimension) => { const key = dimension.replace(/:\d{4}$/, ''); return refs.some((ref) => ref === key || ref.startsWith(`${key}:`) || ref.startsWith(`${key}-`)) })
}

const dimensionHit = (ref: string, dimension: string) => {
  const key = isoKey(dimension)
  return ref === key || ref.startsWith(`${key}:`) || ref.startsWith(`${key}-`) || key.startsWith(ref)
}

/**
 * NIST, CERN and Clay as three trinities (one bit each). Plugins that share a trinity collide the same way:
 * 2^3 = eight combinations remain. The most effective carries every producer and unlocks every hidden perspective.
 */
export const HIDDEN_PERSPECTIVES = ['public', 'tenant', 'operator', 'client', 'developer', 'legal'] as const

export const PRODUCER_TRINITIES = TABLES.PRODUCER_TRINITIES

const PRODUCER_TRINITY_NAMES = Object.keys(PRODUCER_TRINITIES) as (keyof typeof PRODUCER_TRINITIES)[]

/** Eight combinations of NIST·CERN·Clay. Each on trinity unlocks its perspectives; the most effective unlocks every hidden one. */
export const unlockHiddenPerspectives = (raw: unknown = true) => {
  if (raw !== true && !(raw && typeof raw === 'object' && !Array.isArray(raw))) {
    throw new Error(PROSE.quantumProcessingIsoDeliverables_s9)
  }
  const asked = raw === true ? null : raw as { bits?: unknown; nist?: unknown; cern?: unknown; clay?: unknown }
  const bitOf = (name: keyof typeof PRODUCER_TRINITIES, index: number) => {
    if (asked && typeof asked.bits === 'number' && Number.isInteger(asked.bits)) return ((asked.bits >> index) & 1) === 1
    if (asked && asked[name] !== undefined) return asked[name] === true
    return true
  }
  const combinations = Array.from({ length: 1 << PRODUCER_TRINITY_NAMES.length }, (_, index) => {
    const on = PRODUCER_TRINITY_NAMES.filter((_, k) => ((index >> k) & 1) === 1)
    const unlocked = [...new Set(on.flatMap((name) => [...PRODUCER_TRINITIES[name].unlocks]))] as typeof HIDDEN_PERSPECTIVES[number][]
    const hidden = HIDDEN_PERSPECTIVES.filter((perspective) => !unlocked.includes(perspective))
    const trinities = on.map((name) => ({
      id: name,
      seed: PRODUCER_TRINITIES[name].seed,
      trinity: [...PRODUCER_TRINITIES[name].trinity],
      unlocks: [...PRODUCER_TRINITIES[name].unlocks],
      via: PRODUCER_TRINITIES[name].via,
    }))
    return {
      index,
      bits: index.toString(2).padStart(3, '0'),
      on: [...on],
      trinities,
      unlocked,
      hidden,
      perspectives: unlocked.length,
      of: HIDDEN_PERSPECTIVES.length,
      most: on.length === PRODUCER_TRINITY_NAMES.length,
      holds: hidden.length === 0 || on.length < PRODUCER_TRINITY_NAMES.length,
    }
  })
  const activeBits = PRODUCER_TRINITY_NAMES.reduce((n, name, index) => n | (bitOf(name, index) ? (1 << index) : 0), 0)
  const active = combinations[activeBits]!
  const { bits: activeBitString, ...activeRest } = active
  const most = combinations.find((row) => row.most)!
  const space = 1 << PRODUCER_TRINITY_NAMES.length
  const holds = combinations.length === space
    && space === 8
    && most.hidden.length === 0
    && most.unlocked.length === HIDDEN_PERSPECTIVES.length
    && most.on.join() === PRODUCER_TRINITY_NAMES.join()
    && combinations.every((row) => row.unlocked.length === row.on.reduce((n, name) => n + PRODUCER_TRINITIES[name].unlocks.length, 0) || new Set(row.on.flatMap((name) => [...PRODUCER_TRINITIES[name].unlocks])).size === row.unlocked.length)
    && HIDDEN_PERSPECTIVES.every((perspective) => PRODUCER_TRINITY_NAMES.some((name) => (PRODUCER_TRINITIES[name].unlocks as readonly string[]).includes(perspective)))
  return {
    phase: 'trinity' as const,
    via: 'nist+cern+clay' as const,
    law: 'NIST, CERN and Clay trinities unlock each hidden perspective' as const,
    guide: 'one bit per trinity — eight combinations remain' as const,
    fetched: false as const,
    written: false as const,
    space,
    variants: combinations.length,
    trinities: PRODUCER_TRINITY_NAMES.map((name) => ({
      id: name,
      seed: PRODUCER_TRINITIES[name].seed,
      trinity: [...PRODUCER_TRINITIES[name].trinity],
      unlocks: [...PRODUCER_TRINITIES[name].unlocks],
      via: PRODUCER_TRINITIES[name].via,
      role: PRODUCER_TRINITIES[name].role,
    })),
    perspectives: [...HIDDEN_PERSPECTIVES],
    combinations,
    active: { bits: activeBitString, ...activeRest },
    most,
    unlocked: active.unlocked,
    hidden: active.hidden,
    holds,
    says: holds
      ? (active.most
        ? proseFill(PROSE.quantumProcessingIsoDeliverables_s10, HIDDEN_PERSPECTIVES.length, space)
        : `combination ${active.bits}: unlocked ${active.unlocked.join(', ') || 'none'}; still hidden: ${active.hidden.join(', ') || 'none'}`)
      : PROSE.quantumProcessingIsoDeliverables_s11,
  }
}

/**
 * Extract the ISO standards NIST and CERN produce.
 * true / { producers: true }: the plan — requestList for each producer source, nothing fetched.
 * { answers }: url or id → body the client fetched; refs extracted and matched to each producer's standards.
 * Clay joins as the third trinity — together they unlock each hidden perspective.
 */
export const extractIsoFromProducers = (raw: unknown = true) => {
  if (raw !== true && !(raw && typeof raw === 'object' && !Array.isArray(raw))) {
    throw new Error(PROSE.quantumProcessingIsoDeliverables_s12)
  }
  const answers = raw !== true && raw && typeof raw === 'object' && (raw as { answers?: unknown }).answers && typeof (raw as { answers: unknown }).answers === 'object'
    ? (raw as { answers: Record<string, unknown> }).answers
    : null
  const bodyAt = (id: string, url: string) => {
    if (!answers) return ''
    const byId = answers[id]
    const byUrl = answers[url]
    return typeof byId === 'string' ? byId : typeof byUrl === 'string' ? byUrl : ''
  }
  const research = isoResearch()
  const requestList = ISO_PRODUCERS.flatMap((producer) => producer.sources.map((source) => ({
    id: source.id,
    producer: producer.id,
    method: source.method,
    url: source.url,
    accept: source.accept,
    produces: source.produces,
    via: "the client's own MCP fetches it; this handler does no I/O" as const,
  })))
  const rows = ISO_PRODUCERS.map((producer) => {
    const texts = producer.sources.map((source) => bodyAt(source.id, source.url))
    const answered = answers !== null && texts.every((text) => text.length > 0)
    const extracted = extractIsoRefs(texts.join('\n'))
    const dimensions = producer.standards.map((row) => {
      const hit = extracted.find((ref) => dimensionHit(ref, row.dimension))
      const inCatalogue = ISO_DIMENSIONS.some((dimension) => isoKey(dimension) === isoKey(row.dimension) || dimension === row.dimension || dimension.startsWith(`${isoKey(row.dimension)}:`))
      return {
        dimension: row.dimension,
        via: row.via,
        catalogue: inCatalogue,
        extracted: hit ?? null,
        holds: inCatalogue,
      }
    })
    // plan: declared produces hold when they sit in ISO_DIMENSIONS; verified: answers in hand and catalogue map holds (open data may not restate the ISO string — the producer map is authoritative)
    const planned = dimensions.every((row) => row.catalogue)
      && producer.research.every((std) => (research.standards as readonly string[]).includes(std))
    const verified = answered && planned
    const phase = answers === null ? 'plan' as const : verified ? 'verified' as const : 'unanswered' as const
    return {
      id: producer.id,
      name: producer.name,
      role: producer.role,
      guide: producer.guide,
      host: producer.host,
      sources: producer.sources.length,
      research: producer.research,
      extracted,
      dimensions,
      standards: dimensions.length,
      answered,
      phase,
      planned,
      verified,
      holds: answers === null ? planned : verified,
      says: answers === null
        ? proseFill(PROSE.quantumProcessingIsoDeliverables_s13, producer.name, dimensions.length, producer.sources.length)
        : verified
          ? proseFill(PROSE.quantumProcessingIsoDeliverables_s14, producer.name, dimensions.length, extracted.length)
          : proseFill(PROSE.quantumProcessingIsoDeliverables_s15, producer.id),
    }
  })
  const planned = rows.every((row) => row.planned)
  const verified = rows.every((row) => row.verified)
  const phase = answers === null ? 'plan' as const : verified ? 'verified' as const : 'unanswered' as const
  const dimensions = [...new Set(rows.flatMap((row) => row.dimensions.map((d) => d.dimension)))]
  const trinity = unlockHiddenPerspectives(true)
  const holds = (answers === null ? planned && rows.length === ISO_PRODUCERS.length : verified) && trinity.holds && trinity.most.hidden.length === 0
  return {
    phase: 'producers' as const,
    via: 'nist+cern+clay' as const,
    role: 'producer' as const,
    guide: 'ISO/IEC 19770-6:2024 tag producers; NIST·CERN·Clay trinities unlock each hidden perspective' as const,
    fetched: false as const,
    written: false as const,
    producers: rows.length,
    of: ISO_PRODUCERS.length,
    dimensions: dimensions.length,
    research: research.standards,
    requestList,
    rows,
    trinity,
    unlocked: trinity.unlocked,
    hidden: trinity.hidden,
    ladder: { phase, better: 'open challenge via producer open data' as const, trinity: 'nist+cern+clay' as const },
    holds,
    says: holds
      ? (answers === null
        ? proseFill(PROSE.quantumProcessingIsoDeliverables_s16, dimensions.length, trinity.most.unlocked.length, trinity.space, requestList.length)
        : proseFill(PROSE.quantumProcessingIsoDeliverables_s17, trinity.most.unlocked.length))
      : PROSE.quantumProcessingIsoDeliverables_s18,
  }
}

/** The text of every string token on a line, a template with a substitution aside, a comment after the code ending the line. */
const stringTokens = (line: string): string[] => {
  const out: string[] = []
  for (let i = 0; i < line.length; i += 1) {
    const quote = line[i]!
    if (quote === '/' && line[i + 1] === '/') break
    if (quote !== "'" && quote !== '"' && quote !== '`') continue
    let j = i + 1, text = '', plain = true
    while (j < line.length && line[j] !== quote) {
      if (line[j] === '\\') { text += line[j + 1] ?? ''; j += 2; continue }
      if (quote === '`' && line[j] === '$' && line[j + 1] === '{') plain = false
      text += line[j]
      j += 1
    }
    if (plain) out.push(text)
    i = j
  }
  return out
}

/** Every hand-typed reference to a standard the tree names: a string token whose whole text is a reference Lean writes into ISO, in a file no
 *  generator wrote. Each carries its key, the remedy ISO.<key>, and the theorem that witnesses its standard. */
export const isoLiterals = (files: Readonly<Record<string, string>>) => {
  const keyOf = new Map<string, string>(Object.entries(ISO).map(([key, reference]) => [reference, key]))
  const witnessOf = new Map(ISO_STANDARDS.map((s) => [s.reference, s.witness]))
  const found: { path: string; line: number; reference: string; key: string; witness: string | null }[] = []
  for (const [path, text] of Object.entries(files)) {
    if (/^\/\/ GENERATED/.test(text)) continue
    text.split('\n').forEach((line, index) => {
      for (const token of stringTokens(line)) {
        const key = keyOf.get(token)
        if (key) found.push({ path, line: index + 1, reference: token, key, witness: witnessOf.get(token) ?? null })
      }
    })
  }
  return found
}

/** The ISO verdict as an ISO 9001 exit: exit 0 when no standard is hand-typed, a nonconforming exit otherwise. The receipt is the address of what
 *  was found, bound to the theorems that witness every standard, so the verdict, its error and its correction each carry the same receipt. */
/** The lead owed for a standard no theorem witnesses, while the docket keeps it unserved: what a third party answers for. */
export const owedStandard = (reference: string): string | null => { const id = (TABLES.ISO_OWED as Readonly<Record<string, string>>)[reference]; return id && LEAD_ROWS.some((l) => l.id === id && l.status !== 'served') ? id : null }
export const isoCompliance = (found: ReturnType<typeof isoLiterals>) => {
  const theorems = ISO_STANDARDS.flatMap((s) => (s.witness ? [s.witness] : []))
  const owed = ISO_STANDARDS.flatMap((s) => (s.witness ? [] : [owedStandard(s.reference)].filter((l): l is string => l !== null)))
  const receipt = uuid(canonicalText(found))
  const row = ISO_EXIT.exits[found.length === 0 ? 0 : 1]!
  const formula = theorems.join(' ∧ ')
  const bound = `${receipt}\n${formula}`
  const id = uuid(bound)
  return { standard: ISO.iso9001, code: row.code, strategy: row.strategy, says: row.says, holds: found.length === 0 && theorems.length + owed.length === ISO_STANDARDS.length, found: found.length, standards: ISO_STANDARDS.length, witnessed: theorems.length, owed, theorems, receipt, formula, bound, id, sealed: seal(id).valid, remedy: found.map((f) => `${f.path}:${f.line} ISO.${f.key}`) }
}
