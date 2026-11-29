// The one text the build writes, loaded from sealed receipts: the home page, the README, the npm package's README and the Zenodo record
// are this text and no other. It states the theorems Lean holds that the NIST door and the CERN door both name while each holds, and
// nothing else (src/quantum/uuid/programs/e/5/1/d/e/c/1/5/index.ts): each is one receipt (src/quantum/uuid/programs/c/6/6/e/6/f/2/6/index.ts), sealed by the seal door
// under the UUID of its kind and canonical text, as schema.org JSON-LD with the formula Lean wrote, its cost, the licence, the donation
// link and the device that minted it. The text is the merge of those receipts: the RFC 6962 root the seal door computes over their
// UUIDs, so the merge is decided from the handles and UUIDs alone. Every table is rendered from a receipt's JSON-LD and nothing else:
// no sentence is written here or filled in from a template. The text itself is one more receipt, the address of its Markdown, which
// verify { uuid, content } decides over MCP.
import { readFileSync, statfsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import * as os from 'node:os'
const started = performance.now()
import { GENERATED_LEMMAS, KERNEL_THEOREMS, SORRIED, THEOREMS, THEOREM_KEYS } from '../src/quantum/uuid/programs/3/f/0/e/7/a/6/f/index.ts'
import { PROSE, proseFill } from '../src/quantum/uuid/programs/5/9/e/4/9/1/a/4/index.ts'
import { leanPath, proofLines } from '../src/quantum/uuid/programs/e/1/c/6/d/e/b/3/index.ts'
import { catalogSummary } from '../src/quantum/uuid/programs/3/2/7/5/4/2/0/1/index.ts'
import { EXAMPLES } from '../src/quantum/uuid/programs/9/d/4/f/e/4/4/2/index.ts'
import { RECEIPT_RESOURCE, TOOLBOXES, call, handle } from '../src/quantum/uuid/programs/3/8/5/9/0/2/0/f/index.ts'
import { BINDINGS } from '../src/quantum/uuid/programs/1/f/e/f/1/5/d/d/index.ts'
import { uuid, uuidQubits, handleOf, LEAN_REGISTER } from '../src/quantum/uuid/programs/2/7/1/a/7/6/4/9/index.ts'
import { teleportProof } from '../src/quantum/uuid/programs/b/1/c/2/3/6/2/1/index.ts'
import { TEXTBOOK_THEOREMS } from '../src/quantum/uuid/programs/3/4/7/e/0/c/e/0/index.ts'
import { LICENSE } from '../src/quantum/uuid/programs/a/f/3/d/e/a/5/f/index.ts'
import { RELEASE_REPOSITORY } from '../src/quantum/uuid/programs/6/6/5/9/1/f/5/8/index.ts'
import { callEnvelope } from '../src/quantum/uuid/programs/d/e/7/d/b/7/1/6/index.ts'
import { HARDWARE_MARK, readJson } from '../src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts'
import { deviceJsonLd, isProperties, isRows, receiptBody, receiptJsonLd, receiptText, type Json } from '../src/quantum/uuid/programs/c/6/6/e/6/f/2/6/index.ts'
import { verifiedByBoth } from '../src/quantum/uuid/programs/e/5/1/d/e/c/1/5/index.ts'
import { isoTermsOf, physicalEvidence } from '../src/quantum/uuid/programs/d/f/0/d/9/1/3/b/index.ts'
import { ISO_4217_COIN, ISO_80000_UNITS, isoDocument, isoUnit, type IsoBlock } from '../src/quantum/uuid/programs/0/b/7/1/f/2/4/6/index.ts'
import { quantumCapacity } from '../src/quantum/uuid/programs/0/8/7/0/6/d/2/8/index.ts'
import { quantumPivot } from '../src/quantum/uuid/programs/e/7/a/6/d/5/2/2/index.ts'

export const pkg = readJson<{ name: string; version: string; description: string }>('src/quantum/package.json')!
const SITE = 'https://qpu.uuidna.com', MCP = `${SITE}/api/mcp`, REPO = `https://github.com/${RELEASE_REPOSITORY}`, TAG = `v${pkg.version}`
const sourceOf = (module: string) => `${REPO}/blob/${TAG}/lean/${module.replace(/\./g, '/')}.lean`
const answered = async (name: string, args: object) => ((await handle(callEnvelope(name, args, 0))) as { result?: { structuredContent?: Record<string, any> } }).result?.structuredContent ?? {}
const asked = (tool: string, args: object) => `${tool} ${JSON.stringify(args)}`

// the two doors, and the theorems Lean holds that both name while each holds: the text is not written while there is none
const DOORS = { nist: { nist: true }, cern: { nist: { reverse: true, via: 'cern' } } }
const nist = await answered('seal', DOORS.nist), cern = await answered('seal', DOORS.cern)
/** The theorems the text states: those Lean holds that both doors name while each holds. */
export const verified: string[] = verifiedByBoth(nist as { holds: boolean; theorems: string[] }, cern as { holds: boolean; theorems: string[] })
if (!verified.length) throw new Error(`${asked('seal', DOORS.nist)} holds ${nist.holds}, ${asked('seal', DOORS.cern)} holds ${cern.holds}: no theorem is named by both`)

// the receipts: one a theorem, its body what the kernel holds of it and what each door answers, every body sealed in one call of the seal door
const kernel = new Map(THEOREMS.map((t) => [t.key, t]))
const technique = `lean/tools/Theorems.lean, ${asked('seal', DOORS.nist)}, ${asked('seal', DOORS.cern)}`
// the exact links each door probes, as the door names them: what anyone can fetch to check the verification for themselves
const probesOf = (door: Record<string, any>) => (door.requests as { id: string; url: string }[]).map((r) => ({ id: r.id, url: r.url }))
const bodies: { kind: string; technique: string; body: Json }[] = verified.map((theorem) => {
  const t = kernel.get(theorem)!
  return { kind: theorem, technique, body: { theorem, module: t.module, source: sourceOf(t.module), axioms: t.axioms, nist: { host: nist.host, holds: nist.holds, probes: probesOf(nist) }, cern: { host: cern.host, via: cern.via, holds: cern.holds, probes: probesOf(cern) } } }
})
type Item = { bytes: number; sha256: string; address: string }
const sealAll = async (texts: string[]) => (await answered('seal', { texts })).items as Item[]
const items = await sealAll(bodies.map((b) => receiptText(b.kind, b.body)))
const place = { site: SITE, version: pkg.version, source: sourceOf }
const parts = bodies.map((b, i) => receiptJsonLd({ ...b, ...place, address: items[i]!.address, sha256: items[i]!.sha256 }))
// the merge: the RFC 6962 root the seal door computes over the parts' UUIDs, sealed as a receipt whose parts they are
const addresses = items.map((i) => i.address)
const root = (await answered('seal', { merkle: { leaves: addresses } })).root as string
const merged = { rfc: 6962, root, parts: addresses }
const [mergedItem] = await sealAll([receiptText('qpu', merged)])
const combination = receiptJsonLd({ kind: 'qpu', technique: asked('seal', { merkle: { leaves: ['uuid'] } }), body: merged, ...place, address: mergedItem!.address, sha256: mergedItem!.sha256, parts: bodies.map((b, i) => ({ kind: b.kind, address: addresses[i]! })) })
/** The receipts the text is loaded from, the merge first and its parts in order: each a schema.org Dataset. */
export const receipts: Json[] = [combination, ...parts]

// rendering: a receipt's JSON-LD to blocks, and blocks to Markdown and HTML; an inline token is a code span, a formula, a URL or plain text
type Block = IsoBlock
type Property = { name: string; value: unknown }
const code = (s: string) => `\`${s}\``
const word = (v: unknown) => (v === null || v === undefined ? '' : typeof v !== 'string' ? String(v) : (/[_.]/.test(v) && THEOREM_KEYS.has(v)) || /^[{[]/.test(v) ? code(v) : v)
const cell = (v: unknown) => (isProperties(v) ? code(JSON.stringify(receiptBody(v))) : Array.isArray(v) ? v.map(word).join(', ') : v !== null && typeof v === 'object' ? code(JSON.stringify(v)) : word(v))
const tablesOf = (path: string, properties: Property[]): Block[] => {
  const flat = properties.filter((p) => !isProperties(p.value)), nested = properties.filter((p) => isProperties(p.value)) as (Property & { value: Property[] })[]
  return [
    ...(flat.length ? [{ kind: 'table' as const, head: [path, 'value'], rows: flat.map((p) => [p.name, cell(p.value)]) }] : []),
    ...nested.flatMap((p): Block[] => {
      if (!isRows(p.value)) return tablesOf(`${path}.${p.name}`, p.value)
      const rows = p.value.map((r) => (isProperties(r.value) ? r.value : [{ name: p.name, value: r.value }])), head = [...new Set(rows.flatMap((r) => r.map((c) => c.name)))]
      return [{ kind: 'h3', text: `${path}.${p.name}` }, { kind: 'table', head, rows: rows.map((r) => head.map((h) => cell(r.find((c) => c.name === h)?.value))) }]
    }),
  ]
}
const named = (list: unknown) => Object.fromEntries((list as Property[]).map((p) => [p.name, p.value]))
// a currency row right after every coin row: as many currency rows as coin rows, which the register's ISO 4217 row counts
// (CirqBridge.currency_beside_every_coin); a quantity with its unit symbol, as ISO/IEC 80000 writes a quantity over its unit in a table
const unit = (name: string) => (ISO_80000_UNITS[name] ? `${name} / ${ISO_80000_UNITS[name]}` : name)
/** One receipt as blocks: what seals it, what it costs, how it is computed, its author, licence and donation link, its variables and its formulas. */
const blocksOf = (r: Json, variables: 'variableMeasured' | 'additionalProperty' = 'variableMeasured'): Block[] => {
  const kind = String(r.alternateName ?? r.name), id = named(r.identifier), size = r.size ? named(r.size) : {}, formulas = (r.isBasedOn ?? []) as (Json & { size: Property[] })[], creator = r.creator as Json | undefined
  return [
    { kind: 'h2', text: kind },
    { kind: 'table', head: ['receipt', 'value'], rows: [
      ...Object.entries(id).flatMap(([k, v]) => [[k, k === 'handle' ? code(String(v)) : String(v)], ...(k === 'coin' ? [['currency', ISO_4217_COIN.unit]] : [])]), ...Object.entries(size).map(([k, v]) => [unit(k), String(v)]),
      ...(r.measurementTechnique ? [['technique', code(String(r.measurementTechnique))]] : []),
      // the author, the licence and the donation link stand once, on the merge, and not again on every part
      ...(creator && r.hasPart ? [['author', String(creator.name)], ['orcid', String(creator.identifier)], ['licence', String(r.license)], ['licensing', String(r.acquireLicensePage)], ['donation', String((r.potentialAction as Json).target)], ['contact', String((creator.contactPoint as Json).url)]] : []),
      ...(r.hasPart ? [['parts', String((r.hasPart as unknown[]).length)]] : []),
    ] },
    ...(r.hasPart ? [{ kind: 'table' as const, head: ['part', 'handle', 'uuid'], rows: (r.hasPart as Json[]).map((x) => [code(String(x.name)), code(String(x.identifier).slice(0, 8)), String(x.identifier)]) }] : []),
    ...tablesOf(kind, r[variables] as Property[]),
    ...(formulas.length ? [{ kind: 'h3' as const, text: `${kind}.formula` }, { kind: 'table' as const, head: ['theorem', 'formula', ...['bytes', 'bits', 'tokens', 'joules'].map(unit), 'coin', 'currency', 'source'], rows: formulas.map((f) => { const c = named(f.size); return [code(String(f.name)), `$${f.text}$`, String(c.bytes), String(c.bits), String(c.tokens), String(c.joules), String(f.identifier), ISO_4217_COIN.unit, String(f.url)] }) }] : []),
  ]
}
type Token = { kind: 'code' | 'math' | 'url' | 'text'; text: string }
const tokens = (s: string): Token[] => s.split(/(`[^`]+`|\$[^$\n]+\$|https?:\/\/[^\s)]+[^\s).,;:])/).filter(Boolean).map((t) => t.startsWith('`') ? { kind: 'code', text: t.slice(1, -1) } : t.length > 2 && t.startsWith('$') && t.endsWith('$') ? { kind: 'math', text: t.slice(1, -1) } : /^https?:/.test(t) ? { kind: 'url', text: t } : { kind: 'text', text: t })
const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const inlineHtml = (s: string) => tokens(s).map((t) => t.kind === 'code' || t.kind === 'math' ? `<code>${escapeHtml(t.text)}</code>` : t.kind === 'url' ? `<a href="${escapeHtml(t.text)}">${escapeHtml(t.text)}</a>` : escapeHtml(t.text)).join('')
const inlineMarkdown = (s: string) => tokens(s).map((t) => t.kind === 'code' ? `\`${t.text}\`` : t.kind === 'math' ? `$${t.text}$` : t.kind === 'url' ? `<${t.text}>` : t.text.replace(/([\\*_[\]<>|#{}])/g, '\\$1')).join('')
// a bar inside a code span or a formula would end the cell: it is escaped, as a table reads it back
const barred = (s: string) => s.split('|').join('\\|') // GFM: in a code span or a formula only the bar is escaped; a backslash there is literal ($\\forall$)
const cellMarkdown = (s: string) => tokens(s).map((t) => t.kind === 'code' ? `\`${barred(t.text)}\`` : t.kind === 'math' ? `$${barred(t.text)}$` : inlineMarkdown(t.text)).join('').replace(/\n/g, ' ')
const blockMarkdown = (b: Block) => b.kind === 'p' ? inlineMarkdown(b.text!) : b.kind === 'code' ? ['```json', b.text!, '```'].join('\n') : b.kind === 'h2' ? `## ${inlineMarkdown(b.text!)}` : b.kind === 'h3' ? `### ${inlineMarkdown(b.text!)}` : [`| ${b.head!.map(cellMarkdown).join(' | ')} |`, `|${b.head!.map(() => ' --- ').join('|')}|`, ...b.rows!.map((r) => `| ${r.map(cellMarkdown).join(' | ')} |`)].join('\n')
const blockHtml = (b: Block) => b.kind === 'p' ? `<p>${inlineHtml(b.text!)}</p>` : b.kind === 'code' ? `<pre><code>${escapeHtml(b.text!)}</code></pre>` : b.kind === 'h2' ? `<h2>${inlineHtml(b.text!)}</h2>` : b.kind === 'h3' ? `<h3>${inlineHtml(b.text!)}</h3>` : `<table><thead><tr>${b.head!.map((c) => `<th>${inlineHtml(c)}</th>`).join('')}</tr></thead><tbody>${b.rows!.map((r) => `<tr>${r.map((c) => `<td>${inlineHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`

export const title = `${pkg.name} v${pkg.version}: ${pkg.description}`
// what the text states first: the summary in the numbers Lean wrote, every statement the parts prove with the line of its proof, the kernel
// counted, and one call to make; then the receipts the text is loaded from
const stated = receipts.slice(1).flatMap((r) => ((r.isBasedOn ?? []) as Json[]).map((f) => ({ key: String(f.name), tex: String(f.text), url: String(f.url) })))
const kernelOf = new Map(THEOREMS.map((t) => [t.key, t]))
const leanFiles = Object.fromEntries([...new Set(stated.map((s) => kernelOf.get(s.key)!.module))].map((m) => [leanPath(m), readFileSync(leanPath(m), 'utf8')]))
const lines = proofLines(stated.map((s) => kernelOf.get(s.key)!), leanFiles)
const recomputed = catalogSummary(EXAMPLES).claimed
// the capacity the abstract states, read from the register the code builds and the kernel's own statements, never a number typed here
const uuidRegister = uuidQubits(4), { digits, hexbit: width, version, variant, effective: qubits } = uuidRegister
const programs = Number(/= (\d+)$/.exec(kernelOf.get('Qpu.Verify.Uuid.program_capacity')!.statement)![1]), programQubits = Math.log2(programs), uuidBytes = (digits * width) / 8
const teleport = teleportProof()
// the computer the abstract defines: every worked example of the quantum doors, replayed on this build, each named by the theorem that makes it true
const COMPUTER = ['algorithm', 'circuit', 'processor', 'quantum-error-correction', 'echo']
const computer = EXAMPLES.filter((e) => COMPUTER.includes(e.tool)).map((e) => ({ e, verdict: e.expect(call(e.tool, e.arguments).result?.structuredContent) }))
const failing = computer.filter((c) => c.verdict !== null).map((c) => c.e.id)
if (failing.length || computer.some((c) => !c.e.theorem)) throw new Error(`computer: ${failing.join(', ')}`)
if (digits * width - version - variant !== qubits || !teleport.holds) throw new Error(`capacity ${qubits}; teleport holds ${teleport.holds}`)
const iso = isoDocument({ identifier: mergedItem!.address, version: pkg.version, source: `${REPO}/tree/${TAG}/lean`, mcp: MCP, capacity: quantumCapacity() })
const pivot = quantumPivot()
const compactReceipts = (merge: Json, partReceipts: readonly Json[]): Block[] => {
  const mid = named(merge.identifier), msize = merge.size ? named(merge.size) : {}
  const partRows = partReceipts.map((r) => {
    const id = named(r.identifier), size = r.size ? named(r.size) : {}, f = ((r.isBasedOn ?? []) as Json[])[0]
    return [
      code(String(r.alternateName ?? r.name)),
      code(String(id.handle ?? '')),
      String(id.uuid ?? ''),
      f ? `$${String(f.text)}$` : '—',
      String(size.bytes ?? ''),
      String(size.bits ?? ''),
      String(size.joules ?? ''),
    ]
  })
  return [
    { kind: 'h3', text: '7.1 Merkle merge receipt' },
    { kind: 'table', head: ['receipt', 'value'], rows: [
      ['uuid', String(mid.uuid ?? '')],
      ['handle', code(String(mid.handle ?? ''))],
      ['sha256', String(mid.sha256 ?? '')],
      ['coin', String(mid.coin ?? '')],
      ['currency', ISO_4217_COIN.unit],
      ['rfc', '6962'],
      ['root', root],
      ['parts', String(partReceipts.length)],
      [isoUnit('bytes'), String(msize.bytes ?? '')],
      [isoUnit('bits'), String(msize.bits ?? '')],
      ['tokens', String(msize.tokens ?? '')],
      [isoUnit('joules'), String(msize.joules ?? '')],
    ] },
    { kind: 'h3', text: '7.2 Verified theorem receipts' },
    { kind: 'table', head: ['theorem', 'handle', 'uuid', 'formula', isoUnit('bytes'), isoUnit('bits'), isoUnit('joules')], rows: partRows },
  ]
}
const doorSummaryRows = (cases: readonly { e: (typeof EXAMPLES)[number] }[]) =>
  COMPUTER.map((door) => {
    const group = cases.filter((c) => c.e.tool === door)
    return [code(door), String(group.length), String(new Set(group.map((g) => g.e.theorem).filter(Boolean)).size), group.map((g) => code(g.e.id)).join(', ')]
  })
// how any client connects, composed from the one MCP address: a client's configuration, Claude Code's command, and the bare request
const connect = [
  ['any MCP client', code(JSON.stringify({ mcpServers: { qpu: { type: 'http', url: MCP } } }))],
  ['Claude Code', code(['claude', 'mcp', 'add', '--transport', 'http', 'qpu', MCP].join(' '))],
  ['HTTP', code(['curl', '-s', MCP, '-H', "'content-type: application/json'", '-H', "'accept: application/json, text/event-stream'", '-d', `'${JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' })}'`].join(' '))],
]
// the key Payload's MCP plugin reads, named where the bindings registry names it
const payloadKey = BINDINGS.find((row) => row.provider === 'payload-mcp')!.names[0]!
const receiptOfText = { uuid: mergedItem!.address, sha256: mergedItem!.sha256 }
const lead: IsoBlock[] = [
  // the abstract first: the register and its capacity, the author's thesis, and what this build proves beside what stays open
  { kind: 'h2', text: 'Abstract' },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_abstractRegister, digits, width, version, variant, qubits, uuidBytes, THEOREMS.length, SORRIED) },
  { kind: 'p', text: PROSE.scriptsDoiRecord_abstractThesis },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_abstractOpen, THEOREMS.length, EXAMPLES.length) },
  ...iso.identification,
  ...iso.legal,
  { kind: 'h2', text: `3. Scope and invention specification: 128-bit folding into ${LEAN_REGISTER}-qubit UUIDs` },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_summary, digits, width, version, variant, qubits, uuidBytes, programQubits, programs, qubits - programQubits, THEOREMS.length, KERNEL_THEOREMS, SORRIED, recomputed, MCP) },
  { kind: 'h3', text: '3.1 Quantum OS fractal pivot' },
  { kind: 'table', head: ['scale', 'entity', 'count', 'surface', 'endpoint'], rows: pivot.rows.map((r) => [r.scale, r.entity, r.count, code(r.surface), code(r.endpoint)]) },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_computer, computer.length, COMPUTER.length) },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_solved, EXAMPLES.filter((e) => e.made).length, THEOREMS.length - recomputed) },
  ...iso.capacity,
  ...iso.standards,
  { kind: 'h2', text: '6. Verification evidence and test cases' },
  { kind: 'h3', text: '6.1 Kernel ledger' },
  { kind: 'table', head: ['kernel', 'value'], rows: [['declared theorems', String(THEOREMS.length)], ['kernel theorems', String(KERNEL_THEOREMS)], ['generated lemmas', String(GENERATED_LEMMAS)], ['sorry', String(SORRIED)], ['recomputed by an example', String(recomputed)], ['source', `${REPO}/tree/${TAG}/lean`]] },
  { kind: 'h3', text: '6.2 Verified statements' },
  { kind: 'table', head: ['theorem', 'statement', 'lean', 'axioms', 'proof'], rows: stated.map((s) => [code(s.key), `$${s.tex}$`, code(TEXTBOOK_THEOREMS.find((t) => t.key === s.key)?.lean ?? kernelOf.get(s.key)!.statement), kernelOf.get(s.key)!.axioms.join(', ') || 'none', `${s.url}#L${lines.get(s.key)}`]) },
  { kind: 'h3', text: '6.3 Executable quantum test cases (ISO/IEC/IEEE 29119-3)' },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_teleport, teleport.qubits, teleport.bits, teleport.corrections) },
  { kind: 'table', head: ['door', 'count', 'theorems', 'examples'], rows: doorSummaryRows(computer) },
  { kind: 'h3', text: '6.4 Use' },
  // what the server tells every client, said here in the same words: verify this text, then call, then improve through the author
  { kind: 'p', text: proseFill(PROSE.quantumProcessingMcp_welcome, receiptOfText.uuid, receiptOfText.sha256, RECEIPT_RESOURCE) },
  { kind: 'p', text: PROSE.quantumProcessingMcp_use },
  { kind: 'table', head: ['client', 'connect'], rows: connect },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_auth, payloadKey) },
  { kind: 'code', text: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'metrics', arguments: {} } }) },
  { kind: 'table', head: ['surface', 'endpoint'], rows: [['mcp', MCP], ['studio', `${SITE}/studio`], ['payload-ui', `${SITE}/api/globals/payload-ui`], ['pipeline', `${SITE}/api/globals/pipeline`], ['google', `${SITE}/api/globals/google`]] },
  { kind: 'p', text: proseFill(PROSE.quantumProcessingMcp_improve, SITE, LICENSE.spdx) },
  { kind: 'h3', text: '6.5 Toolboxes' },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_toolboxes, TOOLBOXES.length, TOOLBOXES.reduce((n, b) => n + b.tools.length, 0)) },
  { kind: 'table', head: ['toolbox', 'tools', 'what it serves'], rows: TOOLBOXES.map((b) => [code(b.name), b.tools.map((t) => code(typeof t === "string" ? t : t.name)).join(', '), b.idea]) },
  { kind: 'h2', text: '7. Cryptographic and quantum receipts' },
]
// the links the NIST and CERN doors probe, each table as the receipt carries it, so the one text names every link a door reads
const probeBlocks = (rs: readonly Json[]): Block[] => rs.flatMap((r) => { const bs = tablesOf(String(r.alternateName ?? r.name), (r.variableMeasured ?? []) as Property[]); return bs.flatMap((b, i) => (b.kind === 'h3' && b.text!.endsWith('.probes') ? [b, bs[i + 1]!] : [])) })
const probed = new Map<string, { id: string; url: string; doors: Set<string>; theorems: Set<string> }>()
const probeList = probeBlocks(receipts)
for (let i = 0; i < probeList.length; i += 2) {
  const [theorem, door] = probeList[i]!.text!.replace(/\.probes$/, '').split(/\.(?=[^.]+$)/)
  for (const [id, url] of (probeList[i + 1]!.rows ?? []) as string[][]) { const at = probed.get(url!) ?? { id: id!, url: url!, doors: new Set(), theorems: new Set() }; at.doors.add(door!); at.theorems.add(theorem!); probed.set(url!, at) }
}
const probes: Block[] = probed.size ? [{ kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_probes, probed.size) }, { kind: 'table', head: ['id', 'url', 'doors', 'theorems'], rows: [...probed.values()].map((p) => [p.id, p.url, [...p.doors].join(', '), [...p.theorems].map((t) => code(t.replace(/\\_/g, '_'))).join(', ')]) }] : []
const blocks = [...lead, ...compactReceipts(combination, parts), ...(probes.length ? [{ kind: 'h3' as const, text: '7.3 Verification probes' }, ...probes] : [])]
/** The text as Markdown, the content its receipt addresses. */
export const markdown = blocks.map(blockMarkdown).join('\n\n') + '\n'
/** The text a verifier reads: everything above the rule of any Markdown copy, the title included. */
export const above = `# ${inlineMarkdown(title)}\n\n${markdown}`
/** The receipt of the text: the address of the Markdown above the rule, which verify { uuid, content } decides over MCP, and its SHA-256,
 *  with the merge it is loaded from and the parts of that merge by kind, handle and UUID. */
export const receipt = { uuid: uuid(above), sha256: createHash('sha256').update(above).digest('hex'), mcp: MCP, merge: { uuid: mergedItem!.address, handle: handleOf(mergedItem!.address), root, rfc: 6962 }, parts: bodies.map((b, i) => ({ kind: b.kind, handle: addresses[i]!.slice(0, 8), uuid: addresses[i]! })) }
const signed: Block = { kind: 'table', head: ['text', 'value'], rows: [['uuid', receipt.uuid], ['sha256', receipt.sha256], ['merge', receipt.merge.uuid], ['verify', code(asked('verify', { uuid: receipt.uuid, content: 'text' }))], ['mcp', MCP]] }
/** The text as HTML, block for block, with the receipt: the Zenodo description and the release note. */
export const html = [...blocks.map(blockHtml), '<hr>', blockHtml(signed)].join('')

// the device that minted the receipts: every reading the machine gives of itself, read as the text is finished; no host name, user,
// address or path is kept. Its qubit capacity is the register's own count and no other figure stands beside it: the registers its
// memory holds, one for every byte count the register's bits make, and their qubits at the register's free qubits each, as the
// metrics door carries the register. It changes from machine to machine, so it is its own receipt and the check of the one text
// leaves it out.
// the challenges and their solutions, computed on this device: each one receipt, its theorems' formulas the ones Lean wrote, its metrics
// compared with the QPU only through the terms ISO/IEC 4879 defines. None is a theorem both doors verify, so they stand below the mark
// with the hardware receipt of the device that computed them, outside the one text the verified rule reads.
const solved = (await answered('google', { challenges: true })).challenges as Json[]
const challengeBodies = solved.map((c) => ({ kind: String(c.id), technique: asked('google', { challenge: c.id }), body: { challenge: c.id, title: c.title, category: c.category, theorem: c.theorem, relatedTheorems: c.relatedTheorems, formula: c.formula, holds: c.holds, kernelAccepted: c.kernelAccepted, solution: { uuid: c.address, sha256: c.sha256 }, iso: isoTermsOf(c as { title?: unknown; category?: unknown; value?: unknown }) } as Json }))
const challengeItems = await sealAll(challengeBodies.map((b) => receiptText(b.kind, b.body)))
/** The challenges as receipts, each with its solution, its formulas and its ISO/IEC 4879 terms, sealed like every receipt. */
export const challenges = challengeBodies.map((b, i) => receiptJsonLd({ ...b, ...place, address: challengeItems[i]!.address, sha256: challengeItems[i]!.sha256 }))
const challengeBlocks = challenges.flatMap((r) => blocksOf(r))
const register = (await answered('metrics', {})).quantumCapacity.register as { free: number; bits: number }
const lean = readFileSync('lean-toolchain', 'utf8').trim()
const memoryBytes = os.totalmem(), cpus = os.cpus(), used = process.memoryUsage(), spent = process.resourceUsage(), disk = statfsSync('.')
const registerQubits = Number(register.free), registerBytes = Number(register.bits) / 8
const registersInMemory = Math.floor(memoryBytes / registerBytes), registerQubitsInMemory = registersInMemory * registerQubits
const freeMemoryBytes = os.freemem(), freeMemoryRegisters = Math.floor(freeMemoryBytes / registerBytes), freeMemoryQubits = freeMemoryRegisters * registerQubits
const usedMemoryRegisters = registersInMemory - freeMemoryRegisters, usedMemoryQubits = usedMemoryRegisters * registerQubits
const memoryUtilisationPct = Number((((memoryBytes - freeMemoryBytes) / memoryBytes) * 100).toFixed(2))
const processRssRegisters = Math.floor(used.rss / registerBytes), processRssQubits = processRssRegisters * registerQubits
const issued = new Date().toISOString()
const sum = (of: (c: os.CpuInfo) => number) => cpus.reduce((n, c) => n + of(c), 0)
const facts = {
  issued,
  registerBytes, registerQubits, registersInMemory, registerQubitsInMemory,
  freeMemoryRegisters, freeMemoryQubits, usedMemoryRegisters, usedMemoryQubits, memoryUtilisationPct,
  processRssRegisters, processRssQubits,
  platform: os.platform(), type: os.type(), release: os.release(), version: os.version(), arch: os.arch(), machine: os.machine(), endianness: os.endianness(),
  cpu: cpus[0]?.model ?? '', cores: cpus.length, parallelism: os.availableParallelism(), cpuMHz: cpus.map((c) => c.speed),
  cpuUserMs: sum((c) => c.times.user), cpuNiceMs: sum((c) => c.times.nice), cpuSysMs: sum((c) => c.times.sys), cpuIdleMs: sum((c) => c.times.idle), cpuIrqMs: sum((c) => c.times.irq),
  memoryBytes, freeMemoryBytes, load1: os.loadavg()[0], load5: os.loadavg()[1], load15: os.loadavg()[2], uptimeS: Math.round(os.uptime()),
  diskBytes: disk.blocks * disk.bsize, diskFreeBytes: disk.bfree * disk.bsize, diskAvailableBytes: disk.bavail * disk.bsize, diskBlockBytes: disk.bsize, inodes: disk.files, inodesFree: disk.ffree,
  networkInterfaces: Object.keys(os.networkInterfaces()).length,
  versions: { ...process.versions }, lean,
  rssBytes: used.rss, heapTotalBytes: used.heapTotal, heapUsedBytes: used.heapUsed, externalBytes: used.external, arrayBuffersBytes: used.arrayBuffers,
  processUserMicros: spent.userCPUTime, processSystemMicros: spent.systemCPUTime, maxRssKb: spent.maxRSS, pageFaults: spent.majorPageFault + spent.minorPageFault, fsReads: spent.fsRead, fsWrites: spent.fsWrite, contextSwitches: spent.voluntaryContextSwitches + spent.involuntaryContextSwitches,
  challenges: challengeItems.map((i) => handleOf(i.address)), isoHardwareTerms: physicalEvidence().terms.map((t) => `${t.clause} ${t.name}`), quantumBehaviour: physicalEvidence().quantumBehaviour,
  buildMs: Math.round(performance.now() - started), at: issued,
}
const [deviceItem] = await sealAll([receiptText('hardware', facts)])
/** The device as a schema.org Product, sealed like every receipt, and its readings. */
export const hardware = { uuid: deviceItem!.address, sha256: deviceItem!.sha256, facts, jsonLd: deviceJsonLd({ kind: 'hardware', body: facts, address: deviceItem!.address, sha256: deviceItem!.sha256, site: SITE }) }
/** Where the hardware begins in every copy: what is above it is recomputed, what is below it is the device receipt, verified by its seal. */
export { HARDWARE_MARK }
// what stands below the mark of every copy: when the copy was issued and by which hardware, the device receipt, and the challenges it computed
const issuedOf = (device: Json): Block => {
  const id = Object.fromEntries((device.identifier as { name: string; value: string }[]).map((p) => [p.name, p.value])), read = receiptBody(device.additionalProperty) as Json
  return { kind: 'table', head: ['copy', 'value'], rows: [['issued', String(read.at)], ['hardware', String(id.uuid)]] }
}
/** The text as HTML with a device receipt below the mark: the Zenodo description and the release note. */
export const htmlWithDevice = (device: Json) => `${html}${HARDWARE_MARK}${blockHtml(issuedOf(device))}<details><summary>hardware</summary>${blocksOf(device, 'additionalProperty').map(blockHtml).join('')}</details>${challengeBlocks.map(blockHtml).join('')}`
/** The page every Markdown copy is with a device receipt: the title, the text, the receipt under a rule, and the device below the mark. */
export const pageWithDevice = (device: Json) => `${above}---\n\n${blockMarkdown(signed)}\n\n${HARDWARE_MARK}\n\n${blockMarkdown(issuedOf(device))}\n\n<details>\n<summary>hardware</summary>\n\n${blocksOf(device, 'additionalProperty').map(blockMarkdown).join('\n\n')}\n\n</details>\n\n${challengeBlocks.map(blockMarkdown).join('\n\n')}\n`
/** A device receipt verified by its own content: its UUID is the address, and its SHA-256 the digest, of the body its properties carry. */
export const deviceVerifies = (device: Json) => {
  const id = Object.fromEntries((device.identifier as { name: string; value: string }[]).map((p) => [p.name, p.value])), text = receiptText(String(device.name), receiptBody(device.additionalProperty))
  return { uuid: id.uuid as string, sha256: id.sha256 as string, holds: id.uuid === uuid(text) && id.sha256 === createHash('sha256').update(text).digest('hex') }
}
export const htmlWithHardware = htmlWithDevice(hardware.jsonLd)
/** The page every Markdown copy is: the title, the text, the receipt under a rule, and the hardware receipt of the build. */
export const page = pageWithDevice(hardware.jsonLd)
/** A copy above its mark: what is recomputed, the device receipt below it being verified by its seal. */
export const beforeHardware = (text: string) => text.split(HARDWARE_MARK)[0]!
