// The one text the build writes, loaded from sealed receipts: the home page, the README, the npm package's README and the Zenodo record
// are this text and no other. It states the theorems Lean holds that the NIST door and the CERN door both name while each holds, and
// nothing else (src/quantum/uuid/programs/e/5/1/d/e/c/1/5/index.ts): each is one receipt (src/quantum/uuid/programs/c/6/6/e/6/f/2/6/index.ts), sealed by the seal door
// under the UUID of its kind and canonical text, as schema.org JSON-LD with the formula Lean wrote, its cost, the licence, the donation
// link and the device that minted it. The text is the merge of those receipts: the RFC 6962 root the seal door computes over their
// UUIDs, so the merge is decided from the handles and UUIDs alone. Every table is rendered from a receipt's JSON-LD and nothing else:
// no sentence is written here or filled in from a template. The text itself is one more receipt, the address of its Markdown, which
// verify { uuid, content } decides over MCP.
import { readFileSync, statfsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import * as os from 'node:os'
import { hex as sealHex, sha256 as sealSha256, utf8 as sealUtf8 } from '../src/quantum/uuid/programs/9/e/8/6/7/0/6/8/index.ts'
const started = performance.now()
import { AUTHOR_CLAIMS, GENERATED_LEMMAS, KERNEL_THEOREMS, SORRIED, THEOREMS, THEOREM_KEYS } from '../src/quantum/uuid/programs/3/f/0/e/7/a/6/f/index.ts'
import { PROSE, proseFill } from '../src/quantum/uuid/programs/5/9/e/4/9/1/a/4/index.ts'
import { leanPath, proofLines } from '../src/quantum/uuid/programs/e/1/c/6/d/e/b/3/index.ts'
import { EARTH_ASTRONOMY_REGISTRIES, antigravityActions, auditAntigravityQpuBridge, auditCnsa2Catalog, auditEarthAstronomyDoubleTorus, catalogCloudflareDoubleTorus, catalogCryptoMarketCnsa2, catalogNist, catalogReadmeTodo, catalogSummary, catalogTheoremSecurityScan, channelSubscriptions, cnsa1000BitCrossVerification, cnsaVulnerabilityAudit, combineGoals, followLeadsToConvergence, payloadDocsCatalog, qfsPayloadStore } from '../src/quantum/uuid/programs/3/2/7/5/4/2/0/1/index.ts'
import { computeBeaconExponentialPrice } from '../src/quantum/uuid/programs/sdk/payload/index.ts'
import { NIST_UUIDNA_MIRRORS } from '../src/quantum/uuid/programs/nist/index.ts'
import { EXAMPLES } from '../src/quantum/uuid/programs/9/d/4/f/e/4/4/2/index.ts'
import { catalogFillGaps, clay1000CmiGoogleProof } from '../src/quantum/uuid/programs/clay/thousand/index.ts'
import { RECEIPT_RESOURCE, TOOLBOXES, call, configureBalancerRamBudget, handle } from '../src/quantum/uuid/programs/3/8/5/9/0/2/0/f/index.ts'
import { BINDINGS } from '../src/quantum/uuid/programs/1/f/e/f/1/5/d/d/index.ts'
import { CLAIMS } from '../src/quantum/uuid/programs/7/2/b/f/9/7/c/c/index.ts'
import { AUTHORSHIP_GROUNDS, CLAIMABLE, CLAIM_LIMITS, DISCLOSURE_GROUNDS, PRECEDENCE_GROUNDS } from '../src/quantum/uuid/programs/2/3/3/6/7/5/e/f/index.ts'
import { uuid, uuidQubits, handleOf, LEAN_REGISTER, canonicalText } from '../src/quantum/uuid/programs/2/7/1/a/7/6/4/9/index.ts'
import { isProtectedTestInteger, teleportProof } from '../src/quantum/uuid/programs/b/1/c/2/3/6/2/1/index.ts'
import { TEXTBOOK_THEOREMS } from '../src/quantum/uuid/programs/3/4/7/e/0/c/e/0/index.ts'
import { LICENSE } from '../src/quantum/uuid/programs/a/f/3/d/e/a/5/f/index.ts'
import { RELEASE_REPOSITORY, UNIT_CONCEPT_DOI } from '../src/quantum/uuid/programs/6/6/5/9/1/f/5/8/index.ts'
import { callEnvelope } from '../src/quantum/uuid/programs/d/e/7/d/b/7/1/6/index.ts'
import { HARDWARE_MARK, readJson } from '../src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts'
import { ISO } from '../src/quantum/uuid/programs/b/4/2/5/4/0/d/7/index.ts'
import { deviceJsonLd, isProperties, isRows, receiptBody, receiptJsonLd, receiptText, type Json } from '../src/quantum/uuid/programs/c/6/6/e/6/f/2/6/index.ts'
import { verifyingDoors } from '../src/quantum/uuid/programs/e/5/1/d/e/c/1/5/index.ts'
import { releaseConditions, theoremLeaves } from '../src/quantum/uuid/programs/f/1/d/1/3/a/e/6/index.ts'
import { createAuthorizedReleaseTeamContext, type TeamFactorAuthInput } from '../src/quantum/uuid/programs/sdk/payload/runtime/index.ts'
import { isoTermsOf, physicalEvidence } from '../src/quantum/uuid/programs/d/f/0/d/9/1/3/b/index.ts'
import { ISO_4217_COIN, ISO_80000_UNITS, isoDocument, isoUnit, type IsoBlock } from '../src/quantum/uuid/programs/0/b/7/1/f/2/4/6/index.ts'
import { quantumCapacity } from '../src/quantum/uuid/programs/0/8/7/0/6/d/2/8/index.ts'
import { quantumPivot } from '../src/quantum/uuid/programs/e/7/a/6/d/5/2/2/index.ts'

export const pkg = readJson<{ name: string; version: string; description: string }>('src/quantum/package.json')!
configureBalancerRamBudget(os.totalmem())
const SITE = 'https://qpu.uuidna.com', MCP = `${SITE}/api/mcp`, REPO = `https://github.com/${RELEASE_REPOSITORY}`, TAG = `v${pkg.version}`
const sourceOf = (module: string) => `${REPO}/blob/${TAG}/lean/${module.replace(/\./g, '/')}.lean`
const releaseAuth = createAuthorizedReleaseTeamContext()
const answered = async (name: string, args: object) => ((await (handle as (m: unknown, decided?: boolean, trustedAuth?: TeamFactorAuthInput) => Promise<unknown>)(callEnvelope(name, args, 0), false, releaseAuth)) as { result?: { structuredContent?: Record<string, any> } }).result?.structuredContent ?? {}
const asked = (tool: string, args: object) => `${tool} ${JSON.stringify(args)}`

// the two doors as plans (their probes), and the theorems NIST or CERN verified in the verdicts the build fetched and sealed: the text is not
// written while there is none, and each theorem it states is one of these
const DOORS = { nist: { nist: true }, cern: { nist: { reverse: true, via: 'cern' } } }
const nist = await answered('seal', DOORS.nist), cern = await answered('seal', DOORS.cern)
/** The theorems the text states: those NIST or CERN verified in the fetched, sealed verdicts. */
export const verified: string[] = (() => { const d = verifyingDoors(); return [...new Set([...d.nist.theorems, ...d.cern.theorems])] })()
if (!verified.length) throw new Error(PROSE.scriptsDoiRecord_noVerifiedTheorem)

// the receipts: one a theorem, its body what the kernel holds of it and what each door answers, every body sealed in one call of the seal door
const kernel = new Map(THEOREMS.map((t) => [t.key, t]))
const technique = `lean/tools/Theorems.lean, ${asked('seal', DOORS.nist)}, ${asked('seal', DOORS.cern)}`
// the exact links each door probes, as the door names them: what anyone can fetch to check the verification for themselves
const probesOf = (door: Record<string, any>) => (door.requests as { id: string; url: string }[]).map((r) => ({ id: r.id, url: r.url }))
const verifiedDoors = verifyingDoors()
const bodies: { kind: string; technique: string; body: Json }[] = verified.map((theorem) => {
  const t = kernel.get(theorem)!
  const inNist = verifiedDoors.nist.theorems.includes(theorem), inCern = verifiedDoors.cern.theorems.includes(theorem)
  return {
    kind: theorem,
    technique,
    body: {
      theorem,
      module: t.module,
      source: sourceOf(t.module),
      axioms: t.axioms,
      nist: { host: nist.host, holds: inNist && verifiedDoors.nist.holds, probes: inNist ? probesOf(nist) : [] },
      cern: { host: cern.host, via: cern.via, holds: inCern && verifiedDoors.cern.holds, probes: inCern ? probesOf(cern) : [] },
    },
  }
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
// the kernel: every theorem the index holds at its Lean address, in the index's order, under the RFC 6962 root the seal door computes,
// sealed as one receipt, so a theorem that is no part of the merge is still carried by a receipt through its audit path to this root
const theoremAddresses = theoremLeaves().map((l) => l.address)
const theoremTree = { rfc: 6962, root: (await answered('seal', { merkle: { leaves: theoremAddresses } })).root as string, leaves: theoremAddresses.length }
const [theoremItem] = await sealAll([receiptText('kernel', theoremTree)])
/** The kernel receipt: the tree of every theorem, identified and digested by the tree it states. */
export const kernelReceipt = { uuid: theoremItem!.address, sha256: theoremItem!.sha256, kind: 'kernel', version: pkg.version, tree: theoremTree }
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
const tokens = (s: string): Token[] => s.split(/(`[^`]+`|\$[^$\n]+\$|https?:\/\/[^\s)<>]+[^\s).,;:<>])/).filter(Boolean).map((t) => t.startsWith('`') ? { kind: 'code', text: t.slice(1, -1) } : t.length > 2 && t.startsWith('$') && t.endsWith('$') ? { kind: 'math', text: t.slice(1, -1) } : /^https?:/.test(t) ? { kind: 'url', text: t } : { kind: 'text', text: t })
const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const inlineHtml = (s: string) => tokens(s).map((t) => t.kind === 'code' || t.kind === 'math' ? `<code>${escapeHtml(t.text)}</code>` : t.kind === 'url' ? `<a href="${escapeHtml(t.text).replace(/"/g, '&quot;')}">${escapeHtml(t.text)}</a>` : escapeHtml(t.text)).join('')
const inlineMarkdown = (s: string) => tokens(s).map((t) => t.kind === 'code' ? `\`${t.text}\`` : t.kind === 'math' ? `$${t.text}$` : t.kind === 'url' ? `<${t.text}>` : t.text.replace(/([\\*_[\]<>|#{}])/g, '\\$1')).join('')
// a bar inside a code span or a formula would end the cell: it is escaped, as a table reads it back
const barred = (s: string) => s.split('|').join('\\|') // GFM: in a code span or a formula only the bar is escaped; a backslash there is literal ($\\forall$)
const cellMarkdown = (s: string) => tokens(s).map((t) => t.kind === 'code' ? `\`${barred(t.text)}\`` : t.kind === 'math' ? `$${barred(t.text)}$` : inlineMarkdown(t.text)).join('').replace(/\n/g, ' ')
const blockMarkdown = (b: Block): string => b.kind === 'details' ? ['<details>', `<summary>${escapeHtml(b.text!)}</summary>`, '', ...(b.blocks ?? []).map(blockMarkdown).flatMap((x) => [x, '']), '</details>'].join('\n') : b.kind === 'p' ? inlineMarkdown(b.text!) : b.kind === 'code' ? ['```json', b.text!, '```'].join('\n') : b.kind === 'h2' ? `## ${inlineMarkdown(b.text!)}` : b.kind === 'h3' ? `### ${inlineMarkdown(b.text!)}` : [`| ${b.head!.map(cellMarkdown).join(' | ')} |`, `|${b.head!.map(() => ' --- ').join('|')}|`, ...b.rows!.map((r) => `| ${r.map(cellMarkdown).join(' | ')} |`)].join('\n')
const blockHtml = (b: Block): string => b.kind === 'details' ? `<details><summary>${escapeHtml(b.text!)}</summary>${(b.blocks ?? []).map(blockHtml).join('')}</details>` : b.kind === 'p' ? `<p>${inlineHtml(b.text!)}</p>` : b.kind === 'code' ? `<pre><code>${escapeHtml(b.text!)}</code></pre>` : b.kind === 'h2' ? `<h2>${inlineHtml(b.text!)}</h2>` : b.kind === 'h3' ? `<h3>${inlineHtml(b.text!)}</h3>` : `<table><thead><tr>${b.head!.map((c) => `<th>${inlineHtml(c)}</th>`).join('')}</tr></thead><tbody>${b.rows!.map((r) => `<tr>${r.map((c) => `<td>${inlineHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`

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
const computer = EXAMPLES.filter((e) => COMPUTER.includes(e.tool)).map((e) => ({ e, verdict: e.expect((call as (n: string, a: unknown, t?: TeamFactorAuthInput) => ReturnType<typeof call>)(e.tool, e.arguments, releaseAuth).result?.structuredContent) }))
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
  ['HTTP', code(['curl', '-s', MCP, '-H', "'content-type: application/json'", '-H', `'accept: ${'application/json'}, ${'text/event-stream'}'`, '-d', `'${JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' })}'`].join(' '))],
]
// the key Payload's MCP plugin reads, named where the bindings registry names it
const payloadKey = BINDINGS.find((row) => row.provider === 'payload-mcp')!.names[0]!
const receiptOfText = { uuid: mergedItem!.address, sha256: mergedItem!.sha256 }
// what was verified, read only from the QPU's sealed answers: each figure from a door's answer on this build, beside the receipt that
// answer is sealed under (its UUID, the address of its canonical text), so every value is checked with verify { uuid, content }
const sealedAnswer = async (name: string, args: object, trustedAuth?: TeamFactorAuthInput) => {
  const r = (await (handle as (m: unknown, decided?: boolean, auth?: TeamFactorAuthInput) => Promise<unknown>)(callEnvelope(name, args, 0), false, trustedAuth)) as { result?: { structuredContent?: Record<string, any>; _meta?: { proof?: { answer?: { address?: string } } } } }
  return { s: r.result?.structuredContent ?? {}, receipt: code(String(r.result?._meta?.proof?.answer?.address ?? '')) }
}
// a door whose answer also reports the moment (load, timings, counters) is read by the part that does not move, addressed by its own
// content, so verify { uuid, content } decides the part and every render of the text agrees
const partOf = (answer: { s: Record<string, any> }, keys: readonly string[]) => {
  const s = Object.fromEntries(keys.map((k) => [k, answer.s[k]]))
  return { s, receipt: code(uuid(canonicalText(s))) }
}
const metricsAnswer = await sealedAnswer('metrics', {}), capacityAnswer = { s: metricsAnswer.s.quantumCapacity as Record<string, any> }
const capacity = partOf(capacityAnswer, Object.keys(capacityAnswer.s))
const metrics = partOf(metricsAnswer, ['theoremsKernel', 'lemmasGenerated', 'theoremsHandWritten', 'examples'])
const q = capacity.s as { register: { bits: number; free: number; formula: string }; spaces: { handles: string; programs: string; addressable: string; onEveryHandle: string }; perHandle: number; scales: { handles: string }[]; receipt: { coin: string; debits: number; credits: number; balanced: boolean; sealed: boolean } }
// the exponent of an exact power, read from the integer itself: its bit length less one, and a quarter of that for base 16
const log2 = (n: string) => BigInt(n).toString(2).length - 1, log16 = (n: string) => log2(n) / 4
const growth = q.scales.length > 1 ? String(BigInt(q.scales[1]!.handles) / BigInt(q.scales[0]!.handles)) : '1'
const hadamard = EXAMPLES.find((e) => e.id === 'circuit-hadamard-amplitudes')!
const superposition = await sealedAnswer(hadamard.tool, hadamard.arguments as object)
const amplitudes = ((superposition.s.amplitudes ?? []) as { re: number; im: number }[]).map((a, i) => `${a.re.toFixed(4)}${a.im ? ` ${a.im < 0 ? '−' : '+'} ${Math.abs(a.im).toFixed(4)}i` : ''} |${i}⟩`).join(' + ')
const testInteger = (EXAMPLES.find((e) => e.id === 'algorithm-factor-test-integer')!.arguments as { integer: string }).integer
const factored = await sealedAnswer('algorithm', { name: 'factor', integer: testInteger }, releaseAuth)
const thousandBitEx = EXAMPLES.find((e) => e.id === 'algorithm-factor-1000-bit')!
const factoredCyclotomic = await sealedAnswer(thousandBitEx.tool, thousandBitEx.arguments as object)
const teamGatedCount = EXAMPLES.filter((e) => isProtectedTestInteger(e.arguments)).length
const publicExamplesCount = EXAMPLES.length - teamGatedCount
const cnsa1000 = cnsa1000BitCrossVerification(SITE)
const beaconPrice = computeBeaconExponentialPrice({ baseMinorUnits: 4320, currency: 'EUR' })
const beaconPriceNextCnsa = computeBeaconExponentialPrice({ baseMinorUnits: 4320, currency: 'EUR', officialCnsaVersion: 3 })
// the thousand-bit register through the clay door: every qubit count whose superposition lies below its bound walked and claimed, and every
// family formula below the bound counted by Lean; the factoring search beside it carries on by the calls it names, each resumable
const walk = await sealedAnswer('clay', { walk: true }), thousand = await sealedAnswer('clay', { thousand: true })
const resumes = ((factored.s.next ?? []) as { method: string; arguments: Record<string, string> }[]).map((n) => [n.method, ...Object.entries(n.arguments).filter(([, v]) => /^\d{1,9}$/.test(String(v))).map(([k, v]) => `${k} ${v}`)].join(' ')).join('; ')
const exponent = (bound: unknown) => { const [base = '', power] = String(bound).split('^').map((x) => x.trim()); return power ? `${base}^{${power}}` : base }
// the sources the QPU verifies through, each asked through its own door on this build: the NIST and CERN probes through the seal door,
// Cirq through the quantumlib door, the literature through OpenAlex by the claims door, and Mathlib's foundations in the kernel's axioms
const nistSeal = await sealedAnswer('seal', { nist: true }), cernSeal = await sealedAnswer('seal', { nist: { reverse: true, via: 'cern' } })
const quantumlib = await sealedAnswer('quantumlib', {}), literature = await sealedAnswer('textbook', { scripts: { claims: true } })
const axiomBase = new Set(THEOREMS.flatMap((t) => t.axioms ?? []))
// the probes' coverage: each door's theorems, those both doors verify, and every kernel theorem neither probes, a gap shown, not hidden
const nistTheorems = verifiedDoors.nist.theorems, cernTheorems = verifiedDoors.cern.theorems
const byBoth = nistTheorems.filter((t) => cernTheorems.includes(t)), unprobed = THEOREMS.filter((t) => !nistTheorems.includes(t.key) && !cernTheorems.includes(t.key)).length
// Mathlib's meaning, as the kernel's own gate measures it: the definitions bound to a Mathlib notion, and the standing violations its
// baseline names (generated by Lean, never by hand), each a lead; the baseline is addressed by its content, so verify checks it too
const baselineText = readFileSync('lean/GateBaseline.lean', 'utf8'), baseline = [...baselineText.matchAll(/"([^"\n]+)"/g)].map((m) => m[1]!)
const unbound = baseline.filter((x) => x.includes('no Mathlib meaning')).length, notFromMathlib = baseline.filter((x) => x.includes('meaning not from Mathlib')).length
const bound = THEOREMS.filter((t) => t.module === 'Qpu.General.Meaning').length
const verifiedThrough: string[][] = [
  ['NIST', 'probes per theorem', proseFill(PROSE.scriptsDoiRecord_doorVerified, verifiedDoors.nist.holds, nistTheorems.length, byBoth.length, unprobed), nistSeal.receipt],
  ['CERN', PROSE.scriptsDoiRecord_cernWhat, proseFill(PROSE.scriptsDoiRecord_doorVerified, verifiedDoors.cern.holds, cernTheorems.length, byBoth.length, unprobed), cernSeal.receipt],
  ['quantumlib', PROSE.scriptsDoiRecord_quantumlibWhat, proseFill(PROSE.scriptsDoiRecord_quantumlibMeasured, quantumlib.s.emulated, quantumlib.s.total), quantumlib.receipt],
  ['OpenAlex', 'literature per claimed theorem', `${CLAIMS.length} searched, ${((literature.s.requestList ?? []) as unknown[]).length} queued in research`, literature.receipt],
  ['Mathlib', 'meaning bound to Mathlib', proseFill(PROSE.scriptsDoiRecord_mathlibMeasured, bound, unbound, notFromMathlib, [...axiomBase].sort().join(', ')), code(uuid(baselineText))],
]
const measured: string[][] = [
  ['register qubits', String(q.register.free), `$${q.register.formula.replace(/\*/g, '\\cdot')}$`, capacity.receipt],
  ['register bytes', String(q.register.bits / 8), `$${q.register.bits} / 8 = ${q.register.bits / 8}$`, capacity.receipt],
  ['capacity ledger', `${q.receipt.debits} = ${q.receipt.credits}, balanced ${q.receipt.balanced}, sealed ${q.receipt.sealed}`, `coin ${code(q.receipt.coin)}`, capacity.receipt],
  ['handles in the UUID space', q.spaces.handles, `$16^{${log16(q.spaces.handles)}} = 2^{${log2(q.spaces.handles)}}$`, capacity.receipt],
  ['qubits across every handle', q.spaces.onEveryHandle, `$2^{${log2(q.spaces.handles)}} \\cdot ${q.perHandle}$`, capacity.receipt],
  ['programs', q.spaces.programs, `$16^{${log16(q.spaces.programs)}} = 2^{${log2(q.spaces.programs)}}$`, capacity.receipt],
  ['addressable registers', q.spaces.addressable, `$2^{${log2(q.spaces.handles)}} \\cdot 2^{${log2(q.spaces.programs)}} = 2^{${log2(q.spaces.addressable)}}$`, capacity.receipt],
  ['each further hex digit', `×${growth} handles`, `$16^{d+1} = ${growth} \\cdot 16^{d}$`, capacity.receipt],
  [PROSE.scriptsDoiRecord_basisStates, `$2^{${q.register.free}}$`, `$|\\{0,1\\}^{${q.register.free}}| = 2^{${q.register.free}}$`, capacity.receipt],
  [PROSE.scriptsDoiRecord_stateSpace, `$2^{${q.spaces.onEveryHandle}}$`, `$2^{2^{${log2(q.spaces.handles)}} \\cdot ${q.perHandle}}$`, capacity.receipt],
  ['superposition, computed', amplitudes, '$H|0\\rangle = (|0\\rangle + |1\\rangle)/\\sqrt{2}$', superposition.receipt],
  ['kernel theorems', String(metrics.s.theoremsHandWritten), `$${metrics.s.theoremsKernel} - ${metrics.s.lemmasGenerated} = ${metrics.s.theoremsHandWritten}$`, metrics.receipt],
  ['worked examples', String(metrics.s.examples), `$${metrics.s.examples}$`, metrics.receipt],
  [PROSE.scriptsDoiRecord_clayWalkLabel, `${walk.s.claimed} of ${walk.s.qubits}, ${walk.s.held} of ${walk.s.members} held, discovered ${walk.s.discovered}`, `$2^{k} < ${exponent(walk.s.bound)}$`, walk.receipt],
  [PROSE.scriptsDoiRecord_familyFormulasLabel, `${(thousand.s.formulas as unknown[]).length} in ${(thousand.s.families as unknown[]).length} families, ${(thousand.s.shared as unknown[]).length} shared`, `$f(n) < ${exponent(thousand.s.bound)}$`, thousand.receipt],
  [PROSE.scriptsDoiRecord_thousandCyclotomicLabel, `${factoredCyclotomic.s.bits} bits, complete: ${factoredCyclotomic.s.complete}, factors ${((factoredCyclotomic.s.factors ?? []) as unknown[]).length}`, `$2^{999}+1$; ${((factoredCyclotomic.s.left ?? []) as unknown[]).length} left`, factoredCyclotomic.receipt],
  [PROSE.scriptsDoiRecord_thousandSearchLabel, proseFill(PROSE.scriptsDoiRecord_thousandSearchRow, factored.s.bits, factored.s.complete, ((factored.s.factors ?? []) as unknown[]).length), `$${String((factored.s.left ?? [testInteger])[0]).length}$ digits left; next ${resumes}`, factored.receipt],
  ['pre-purchase scope', `${publicExamplesCount}/${EXAMPLES.length} public; ${teamGatedCount} team-gated (-32003)`, 'textbook_team_factors_test_integer', factored.receipt],
  ['CNSA metrology', `verified: ${cnsa1000.verifiedTrueOrFalse}, cnsaComplianceMet: ${cnsa1000.cmiSuperpositionExposure.cnsa2SafeConditionMet}, cmiPrimesExposed: ${cnsa1000.cmiSuperpositionExposure.primesExposedViaCmiSuperposition}`, `${cnsa1000.legalMetrology.standard}; beacons ${cnsa1000.cnsa2SafeStamp.prevPulseIndex}->${cnsa1000.cnsa2SafeStamp.nextPulseIndex}`, cnsa1000.address],
  ['beacon pricing', `competitiveForAll: ${beaconPrice.competitiveForAll}, ratio ${beaconPrice.competitivenessRatio}x, CNSA3 ${beaconPriceNextCnsa.competitiveMinorUnits}/${beaconPrice.competitiveMinorUnits}`, `2^${beaconPrice.merkleDepth} Merkle; ${beaconPrice.cnsaStandard.currentStandardProblemsCount} CNSA2 hazards; beacons ${beaconPrice.prevPulseIndex}->${beaconPrice.nextPulseIndex}`, beaconPrice.stampUuid],
  ['psg.bg consortium', proseFill(PROSE.scriptsDoiRecord_psgConsortiumRow, cnsa1000.consortiumDuty.nistAdoptionIsNistChoice, cnsa1000.consortiumDuty.nistAdoptionClaimed, cnsa1000.consortiumDuty.advancePublicExposureBlocked, cnsa1000.consortiumDuty.fullPackageDeliveryDuty), 'https://psg.bg', cnsa1000.cnsa2SafeStamp.uuid],
]
/** The abstract's first paragraph with the build's numbers: the register, its capacity and the kernel, as the site's description reads it. */
export const abstractRegister = proseFill(PROSE.scriptsDoiRecord_abstractRegister, digits, width, version, variant, qubits, uuidBytes, THEOREMS.length, SORRIED)
// what the literature records of each theorem a claim names, from the committed OpenAlex search; a theorem the search did not ask reads '—'
const literatureOf = new Map(CLAIMS.map((c) => [c.theorem, c.status]))
const claimTheorems = new Set(AUTHOR_CLAIMS.flatMap((c) => c.theorems as readonly string[]))
const claimsRecognised = [...claimTheorems].filter((k) => literatureOf.get(k) === 'recognised').length
const theoremOf = (k: string) => kernelOf.get(k) ?? THEOREMS.find((x) => x.key.endsWith('.' + k))
// what stays open is the replayed answer's, never a sentence: the 1000-bit test integer as the factor door left it, and the Merkle theorem as the kernel holds it
const factorParts = (k: string) => ((factored.s[k] ?? []) as unknown[]).length
const factorState = factored.s.complete === true ? proseFill(PROSE.scriptsDoiRecord_factorWhole, factorParts('factors')) : proseFill(PROSE.scriptsDoiRecord_factorLeft, factorParts('factors'), factorParts('left'))
const merkle = theoremOf('verify_beats_recompute_by_magnitudes')
const merkleState = merkle ? PROSE.scriptsDoiRecord_merkleHeld : PROSE.scriptsDoiRecord_merkleOwed
// every theorem whose precedence the claims door finds to hold, with the dated record it rests on: what the author claims, all of it
/** Every theorem whose precedence the claims door finds to hold, by name: what the author claims, read by every copy and the record. */
export const claimed = CLAIMS.filter((c) => c.precedence?.holds === true).sort((a, b) => a.theorem.localeCompare(b.theorem))
// where QPU stands, computed at this build from the doors themselves: the witness door for the quantum computer of clause 3.4.10, the
// release gate for the Clay problems and for what NIST and CERN both verify; every copy states it once, and nothing restates it by hand
const standing = await (async () => {
  const w = await answered('verify', { witnesses: true }), r = releaseConditions({ examples: EXAMPLES, call: (name, args, auth) => (call as (n: string, a: unknown, t?: TeamFactorAuthInput) => ReturnType<typeof call>)(name, args ?? {}, auth ?? releaseAuth).result?.structuredContent, auth: releaseAuth })
  const problems = (r.problems ?? []) as { stated: boolean; proved: boolean; verified: boolean }[]
  // the state of clause 3.4.10 exactly as the witness door words it: the one text restates nothing of its own
  const computer = String(w.state)
  return { stated: problems.filter((p) => p.stated).length, proved: problems.filter((p) => p.proved).length, verified: problems.filter((p) => p.verified).length, computer, both: (r.verifiedByBoth ?? []).length }
})()
const qfsSnap = qfsPayloadStore({ origin: SITE })
const cnsaSnap = cnsaVulnerabilityAudit({ origin: SITE })
const cnsaSelfSnap = auditCnsa2Catalog({ origin: SITE })
const fillGapsSnap = catalogFillGaps(SITE)
const cmiGoogleSnap = clay1000CmiGoogleProof(SITE, releaseAuth)
const streamsSnap = channelSubscriptions({ origin: SITE })
const globalSnap = catalogNist({ global: true }) as Extract<ReturnType<typeof catalogNist>, { phase: 'global-crosswalk' }>
const goalsSnap = combineGoals({ origin: SITE })
const actionsSnap = antigravityActions({ origin: SITE })
const payloadDocsSnap = payloadDocsCatalog({ origin: SITE })
const doubleTorusSnap = catalogCloudflareDoubleTorus({ origin: SITE })
const earthAstroSnap = auditEarthAstronomyDoubleTorus({ origin: SITE })
const agyGapSnap = auditAntigravityQpuBridge({ origin: SITE })
const loopSnap = followLeadsToConvergence({ origin: SITE })
const secScanSnap = catalogTheoremSecurityScan({ origin: SITE })
const readmeTodoSnap = catalogReadmeTodo({ origin: SITE })
const cryptoCnsa2Snap = catalogCryptoMarketCnsa2({ origin: SITE })
const streamByInst = new Map(streamsSnap.channels.map((c) => [c.id, c.recipient]))
const agencyRows: string[][] = [
  ['backend-qfs', ISO.iso9834_8, `${qfsSnap.layer} · ${qfsSnap.storage} · sharedSecrets ${qfsSnap.separation.sharedSecrets} · dbAtBuild ${qfsSnap.buildWithoutDb.dbConnectionRequiredAtBuild}`, `${SITE}/api/globals/catalog?view=qfs`],
  ['cnsa-2.0', 'FIPS 203/204/205', `${cnsaSnap.passedProbes}/${cnsaSnap.totalProbes} · ${cnsaSnap.vulnerabilitiesFound} vuln · ${cnsaSnap.suite.join(', ')}`, `${SITE}/api/globals/catalog?view=cnsa-audit`],
  ['cnsa-2.0-self-audit', 'FIPS 203/204/205 · CNSA 2.0', `${cnsaSelfSnap.passedCases}/${cnsaSelfSnap.totalCases} · ${cnsaSelfSnap.specHazards.length} hazards · ${cnsaSelfSnap.vulnerabilitiesFound} vuln`, `${SITE}/api/globals/catalog?view=cnsa-self-audit`],
  ['theorem-security-scan', 'textbook_pqc_standards_three', `${secScanSnap.counts.utilizedTheorems}/${secScanSnap.counts.totalTheorems} theorems (${secScanSnap.counts.coveragePercent}%) · ${secScanSnap.counts.domainsCovered} domains · ${secScanSnap.counts.modulesCovered} modules · sorry ${secScanSnap.counts.sorryTheorems}`, `${SITE}/api/globals/catalog?view=security-scan`],
  ['readme-todo', 'textbook_court_audits_repo', `${readmeTodoSnap.totals.withExamples}/${readmeTodoSnap.totals.theorems} examples · ${readmeTodoSnap.totals.unsearched} unsearched · ${readmeTodoSnap.remainingGaps.algebraicWithoutExamples} algebraic · ${readmeTodoSnap.counts.completeModules}/${readmeTodoSnap.counts.modules} modules`, `${SITE}/api/globals/catalog?view=readme-todo`],
  ['crypto-market-cnsa2', 'FIPS 203/204/205', `${cryptoCnsa2Snap.counts.networks} nets · ${cryptoCnsa2Snap.counts.tier6Repos} repos · ${cryptoCnsa2Snap.counts.rewardTracks} rewards · $${cryptoCnsa2Snap.counts.totalRewardPoolUsd}`, `${SITE}/api/globals/catalog?view=crypto-cnsa2`],
  ['global-crosswalk', 'NIST/NIS2/CIPM', `${globalSnap.frameworks.length} fw · ${globalSnap.rmos.length} RMO · ${globalSnap.nmis.length} NMI · ${globalSnap.registries.length} NIST`, `${SITE}/api/globals/catalog?view=global`],
  ['disclosure-cvd', 'NIST SP 800-61r3', `${cnsaSnap.disclosure.institutionsCount} agencies · ${cnsaSnap.disclosure.status}`, `${SITE}/api/globals/catalog?view=disclosure`],
  ['stream-channels', 'RFC 5233', `${streamsSnap.totalChannels} streams · ${streamsSnap.mailbox}`, `${SITE}/api/globals/catalog?view=streams`],
  ['combined-goal', ISO.iso4879, `${goalsSnap.totalFamilies} families · ${goalsSnap.totalCases} cases`, `${SITE}/api/globals/catalog?view=goals`],
  ['qubit-billing', ISO.iso4217, `${goalsSnap.billing.registerQubits} qubits/reg · ${goalsSnap.billing.currency}`, `${SITE}/api/globals/catalog?view=billing`],
  ['antigravity-actions', 'Agent Plugins 1.0', `${actionsSnap.total} actions · ${actionsSnap.suitesCount}/${actionsSnap.totalSkillsCovered} · ${actionsSnap.cadSuitesCount} CAD/${actionsSnap.totalCadTools} · ${agyGapSnap.totalGaps} gaps`, `${SITE}/api/globals/catalog?view=antigravity-audit`],
  ['payload-docs', ISO.iso12207, `${payloadDocsSnap.partsCount} · ${payloadDocsSnap.topicsCount} · ${payloadDocsSnap.pagesCount}`, `${SITE}/api/globals/catalog?view=payload-docs`],
  ['double-torus-64bit', 'textbook_double_torus', `${doubleTorusSnap.geometry.pyramids}×${doubleTorusSnap.geometry.facesPerPyramid} shards · ${doubleTorusSnap.geometry.totalBits} bits · 10 cf-ops`, `${SITE}/api/globals/catalog?view=double-torus`],
  ['clay-1000bit-fill-gaps', 'Thousand.thousand_div_zero_double_torus', `${fillGapsSnap.catalog.claimed}/${fillGapsSnap.catalog.total} claimed · ${fillGapsSnap.catalog.unclaimedRemaining} gaps · ${fillGapsSnap.unaccountedGaps} unaccounted · ${fillGapsSnap.divZeroPoleProof.singularities} singularities`, `${SITE}/api/globals/clay-1000bit?view=fill-gaps`],
  ['clay-1000bit-cmi-google', 'Thousand.double_torus_octant_div_mod', `${cmiGoogleSnap.productVariantOptions.totalProducts} products · ${cmiGoogleSnap.productVariantOptions.totalVariants} variants · ${cmiGoogleSnap.doubleTorus.octants} octants`, `${SITE}/api/globals/clay-1000bit?view=cmi-google`],
  ['earth-astronomy', 'IERS/Gaia/GWOSC/BIPM', `${earthAstroSnap.counts.earth} earth · ${earthAstroSnap.counts.astronomy} astro · ${earthAstroSnap.counts.metrology} metrology · ${earthAstroSnap.leads.length} leads`, `${SITE}/api/globals/catalog?view=earth-astronomy`],
    ['discovery-loop', 'textbook_capacity_conserved', [
    `${loopSnap.domainsDiscovered.length} domains`,
    `${loopSnap.discoveries.length} discoveries`,
    `${loopSnap.entropyRecycling.recycledCount} recycled`,
    `${loopSnap.qpuImprovements.length} improvements`,
    `${loopSnap.hiddenPerspectives.unlocked.length} perspectives`,
  ].join(' · '), `${SITE}/api/globals/catalog?view=discovery-loop`],
  ['css-crypto-animation', 'textbook_css_one_source', '--qpu-frames · CNSA 2.0/3.0', `${SITE}/api/globals/catalog?view=css-crypto`],
  ['quantum-singularity', 'textbook_unlimited_qubits', '20 · 21 · 24', `${SITE}/api/globals/catalog?view=singularity`],
  ['gov-institutional', 'Nist.global_cyber_frameworks_count', '12 sovereign/intergovernmental authorities', `${SITE}/api/globals/catalog?view=gov-institutional`],
  ['host-shadcn-create', 'textbook_create_hue', '8 · ui.shadcn.com/create', `${SITE}/api/globals/catalog?view=host-shadcn`],
  ['e2e-product-audits', 'textbook_physical_evidence', '20 E2E suites', `${SITE}/api/globals/catalog?view=e2e-audit`],
  ['nist-fips-all', 'Nist.fips140_3_security_areas_complete', '13 FIPS · 17 SP800-53', `${SITE}/api/globals/catalog?view=nist-fips`],
  ['nist-lab-projects', 'Nist.laboratories_count', '13 · 27 · 68p · 1683', `${SITE}/api/globals/catalog?view=nist-lab-projects`],
  ['swarm-teamwork-rbac', 'textbook_next_waves_ordered', '/swarm · /teamwork · RBAC', `${SITE}/api/globals/catalog?view=swarm`],
  ['thousand-bit-facts', 'textbook_impossible_trapdoor', '12 facts · 6 seams · 5 gaps · 1 boundary', `${SITE}/api/globals/catalog?view=thousand-bit-facts`],
]
const externalEvidenceRows: string[][] = [
  ['github-repo', 'source', `${REPO}/tree/${TAG}/lean`],
  ['github-release', 'release', `${REPO}/releases/tag/${TAG}`],
  ['zenodo-concept', 'doi', `https://doi.org/${UNIT_CONCEPT_DOI}`],
  ['npm-package', 'registry', `https://www.npmjs.com/package/${pkg.name}`],
  ['site-releases', 'web', `${SITE}/releases`],
  ['site-sitemap', 'seo', `${SITE}/sitemap.xml`],
  ['site-llms', 'ai-index', `${SITE}/llms.txt`],
  ['mcp-server-card', 'mcp', `${MCP}/server-card`],
  ['psg-tenant', 'commerce', 'https://qpu.psg.bg'],
  ...NIST_UUIDNA_MIRRORS.map((m) => [m.repo, m.role, m.url]),
  ...EARTH_ASTRONOMY_REGISTRIES.map((r) => [r.id, r.authority, r.url]),
]
const agencyChannelRows: string[][] = cnsaSnap.disclosure.institutions.map((i) => [
  i.name, i.region, i.law, `${i.slaHours}h`, i.endpoint, code(streamByInst.get(i.id) ?? streamsSnap.mailbox),
])
const pluginSuitesRows: string[][] = actionsSnap.suites.map((s) => [
  code(s.id), s.domain, s.standard, s.skills.map((k) => code(k)).join(', '), String(s.skillCount),
])
const cadSuitesRows: string[][] = actionsSnap.cadSuites.map((c) => [
  code(c.id), c.discipline, c.handoff.join(', '), c.tools.map((t) => code(t)).join(', '), String(c.toolCount),
])

const lead: IsoBlock[] = [
  // the abstract first: the register and its capacity, the author's thesis, and what this build proves beside what stays open
  { kind: 'h2', text: 'Abstract' },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_abstractRegister, digits, width, version, variant, qubits, uuidBytes, THEOREMS.length, SORRIED) },
  { kind: 'p', text: PROSE.scriptsDoiRecord_abstractThesis },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_abstractOpen, THEOREMS.length, EXAMPLES.length, factorState, merkleState, standing.stated, standing.proved, standing.verified, standing.computer, standing.both, publicExamplesCount, teamGatedCount, String(cnsa1000.verifiedTrueOrFalse)) },
  // every figure the abstract states, measured on this build beside the formula that yields it: what a sceptic checks first
  { kind: 'p', text: PROSE.scriptsDoiRecord_measured },
  { kind: 'table', head: ['figure', 'measured', 'formula', 'receipt'], rows: measured },
  // what the QPU verifies through, each source read through the door that asks it, with that answer's receipt
  { kind: 'table', head: ['verified through', 'what', 'measured', 'receipt'], rows: verifiedThrough },
  ...iso.identification,
  ...iso.legal,
  { kind: 'h2', text: proseFill(PROSE.scriptsDoiRecord_scopeHeading, LEAN_REGISTER) },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_summary, digits, width, version, variant, qubits, uuidBytes, programQubits, programs, qubits - programQubits, THEOREMS.length, KERNEL_THEOREMS, SORRIED, recomputed, MCP) },
  { kind: 'h3', text: '3.1 Quantum OS fractal pivot' },
  { kind: 'table', head: ['scale', 'entity', 'count', 'surface', 'endpoint'], rows: pivot.rows.map((r) => [r.scale, r.entity, r.count, code(r.surface), code(r.endpoint)]) },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_computer, computer.length, COMPUTER.length) },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_solved, EXAMPLES.filter((e) => e.made).length, THEOREMS.length - recomputed) },
  ...iso.capacity,
  ...iso.standards,
  { kind: 'h2', text: PROSE.scriptsDoiRecord_verificationHeading },
  { kind: 'h3', text: '6.1 Kernel ledger' },
  { kind: 'table', head: ['kernel', 'value'], rows: [['declared theorems', String(THEOREMS.length)], ['kernel theorems', String(KERNEL_THEOREMS)], ['generated lemmas', String(GENERATED_LEMMAS)], ['sorry', String(SORRIED)], ['recomputed by an example', String(recomputed)], ['source', `${REPO}/tree/${TAG}/lean`]] },
  { kind: 'h3', text: '6.2 Verified statements' },
  { kind: 'table', head: ['theorem', 'statement', 'lean', 'axioms', 'proof'], rows: stated.map((s) => [code(s.key), `$${s.tex}$`, code(TEXTBOOK_THEOREMS.find((t) => t.key === s.key)?.lean ?? kernelOf.get(s.key)!.statement), kernelOf.get(s.key)!.axioms.join(', ') || 'none', `${s.url}#L${lines.get(s.key)}`]) },
  { kind: 'h3', text: PROSE.scriptsDoiRecord_testCasesHeading },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_teleport, teleport.qubits, teleport.bits, teleport.corrections) },
  { kind: 'table', head: ['door', 'count', 'theorems', 'examples'], rows: doorSummaryRows(computer) },
  { kind: 'h3', text: '6.4 Use' },
  // what the server tells every client, said here in the same words: verify this text, then call, then improve through the author
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_welcomeInText, receiptOfText.uuid, receiptOfText.sha256, RECEIPT_RESOURCE) },
  { kind: 'p', text: PROSE.quantumProcessingMcp_use },
  { kind: 'table', head: ['client', 'connect'], rows: connect },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_auth, payloadKey) },
  { kind: 'code', text: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'metrics', arguments: {} } }) },
  { kind: 'table', head: ['surface', 'endpoint'], rows: [
    ['mcp', MCP],
    ['studio', `${SITE}/studio`],
    ['agencies', `${SITE}/agencies`],
    ['releases', `${SITE}/releases`],
    ['catalog-nist', `${SITE}/api/globals/catalog?view=nist`],
    ['catalog-global', `${SITE}/api/globals/catalog?view=global`],
    ['catalog-qfs', `${SITE}/api/globals/catalog?view=qfs`],
    ['catalog-cnsa-audit', `${SITE}/api/globals/catalog?view=cnsa-audit`],
    ['catalog-cnsa-self-audit', `${SITE}/api/globals/catalog?view=cnsa-self-audit`],
    ['clay-1000bit-fill-gaps', `${SITE}/api/globals/clay-1000bit?view=fill-gaps`],
    ['clay-1000bit-cmi-google', `${SITE}/api/globals/clay-1000bit?view=cmi-google`],
    ['catalog-security-scan', `${SITE}/api/globals/catalog?view=security-scan`],
    ['catalog-readme-todo', `${SITE}/api/globals/catalog?view=readme-todo`],
    ['catalog-crypto-cnsa2', `${SITE}/api/globals/catalog?view=crypto-cnsa2`],
    ['catalog-disclosure', `${SITE}/api/globals/catalog?view=disclosure`],
    ['catalog-streams', `${SITE}/api/globals/catalog?view=streams`],
    ['catalog-goals', `${SITE}/api/globals/catalog?view=goals`],
    ['catalog-billing', `${SITE}/api/globals/catalog?view=billing`],
    ['catalog-og-svg', `${SITE}/api/globals/catalog?view=og&format=svg`],
    ['catalog-actions', `${SITE}/api/globals/catalog?view=actions`],
    ['catalog-antigravity-audit', `${SITE}/api/globals/catalog?view=antigravity-audit`],
    ['catalog-cloudflare-ops', `${SITE}/api/globals/catalog?view=cloudflare-ops`],
    ['catalog-double-torus', `${SITE}/api/globals/catalog?view=double-torus`],
    ['catalog-earth-astronomy', `${SITE}/api/globals/catalog?view=earth-astronomy`],
    ['catalog-discovery-loop', `${SITE}/api/globals/catalog?view=discovery-loop`],
    ['catalog-css-crypto', `${SITE}/api/globals/catalog?view=css-crypto`],
    ['catalog-plugin-ports', `${SITE}/api/globals/catalog?view=plugin-ports`],
    ['catalog-singularity', `${SITE}/api/globals/catalog?view=singularity`],
    ['catalog-society', `${SITE}/api/globals/catalog?view=society`],
    ['catalog-gov-institutional', `${SITE}/api/globals/catalog?view=gov-institutional`],
    ['catalog-payload-features', `${SITE}/api/globals/catalog?view=payload-features`],
    ['catalog-seo-skills', `${SITE}/api/globals/catalog?view=seo-skills`],
    ['catalog-host-shadcn', `${SITE}/api/globals/catalog?view=host-shadcn`],
    ['catalog-e2e-audit', `${SITE}/api/globals/catalog?view=e2e-audit`],
    ['catalog-thousand-bit-facts', `${SITE}/api/globals/catalog?view=thousand-bit-facts`],
    ['free-ai-offload', `${SITE}/api/globals/mcp-tools?view=free-ai`],
    ['payload-ui', `${SITE}/api/globals/payload-ui`],
    ['pipeline', `${SITE}/api/globals/pipeline`],
    ['google', `${SITE}/api/globals/google`],
    ['github-release', `${REPO}/releases/tag/${TAG}`],
    ['zenodo-doi', `https://doi.org/${UNIT_CONCEPT_DOI}`],
    ['npm-package', `https://www.npmjs.com/package/${pkg.name}`],
  ] },
  { kind: 'p', text: proseFill(PROSE.quantumProcessingMcp_improve, SITE, LICENSE.spdx) },
  { kind: 'h3', text: '6.5 Toolboxes' },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_toolboxes, TOOLBOXES.length, TOOLBOXES.reduce((n, b) => n + b.tools.length, 0)) },
  { kind: 'table', head: ['toolbox', 'tools', 'what it serves'], rows: TOOLBOXES.map((b) => [code(b.name), b.tools.map((t) => code(typeof t === "string" ? t : t.name)).join(', '), b.idea]) },
  { kind: 'h3', text: '6.6 Agency readiness' },
  { kind: 'table', head: ['capability', 'standard', 'measured', 'endpoint'], rows: agencyRows },
  { kind: 'table', head: ['agency', 'region', 'law', 'sla', 'channel', 'stream'], rows: agencyChannelRows },
  { kind: 'table', head: ['suite', 'domain', 'standard', 'skills', 'count'], rows: pluginSuitesRows },
  { kind: 'table', head: ['suite', 'discipline', 'handoff', 'tools', 'count'], rows: cadSuitesRows },
  { kind: 'h3', text: '6.7 External evidence links' },
  { kind: 'table', head: ['entity', 'role', 'url'], rows: externalEvidenceRows },
  { kind: 'h2', text: '7. Cryptographic and quantum receipts' },
]
// the author's claims, below the mark beside the challenges: they name theorems the NIST and CERN doors do not both verify, so they stand
// outside the one text the verified rule reads, in every copy all the same. Each claim beside what the kernel proves for it and what the
// literature records of it; then every theorem whose precedence holds, claimed by name, with the claims door's own grounds and limits
// every kernel theorem by its module, in the order Lean lists them
const byModule = [...THEOREMS.reduce((m, t) => m.set(t.module, [...(m.get(t.module) ?? []), t.key]), new Map<string, string[]>())].sort(([a], [b]) => a.localeCompare(b))
// the module pivot: each module's theorems counted by what the literature search found and by the worked examples that recompute them
const statusOf = new Map(CLAIMS.map((c) => [c.theorem, c.status as string]))
const examplesOf = new Map<string, number>(); for (const e of EXAMPLES) if (e.theorem) examplesOf.set(e.theorem, (examplesOf.get(e.theorem) ?? 0) + 1)
// one row of counts for a set of theorems: how many, by what the search found, unsearched, and with a worked example
const pivotOf = (keys: readonly string[]) => { const count = (s: string) => keys.filter((k) => statusOf.get(k) === s).length; return [String(keys.length), String(count('own')), String(count('unrecognised')), String(count('candidate')), String(keys.filter((k) => !statusOf.has(k)).length), String(keys.filter((k) => examplesOf.has(k)).length)] }
const modulePivot = byModule.map(([module, keys]) => [code(module), ...pivotOf(keys), sourceOf(module)])
// the namespace pivot, a fold of the module pivot by the first two parts of each module's name
const namespacePivot = [...byModule.reduce((m, [module, keys]) => { const ns = module.split('.').slice(0, 2).join('.'); return m.set(ns, [...(m.get(ns) ?? []), ...keys]) }, new Map<string, string[]>())].sort(([a], [b]) => a.localeCompare(b)).map(([ns, keys]) => [code(ns), ...pivotOf(keys)])
const PIVOT_HEAD = ['theorems', 'own', 'unrecognised', 'candidate', 'unsearched', 'with examples']
// what a qubit is here, in the kernel's own definitions: a two-level state, n of them spanning 2^n basis states, the register's free bits
// naming exactly those states, and the physical qubits the tree models by formula; each theorem with its statement
const QUBIT_THEOREMS = ['Vocabulary.basis_orthonormal', 'Vocabulary.basis_length', 'Qpu.Verify.Uuid.free_is_122', 'Qpu.Verify.Uuid.card_128_eq_card_122_mul_fixed']
const physical = THEOREMS.filter((t) => t.module.includes('PhysicalQubit'))
const claimBlocks: IsoBlock[] = [
  { kind: 'h2', text: PROSE.scriptsDoiRecord_qubitsHeading },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_qubitsDefined, qubits, physical.length) },
  { kind: 'table', head: ['theorem', 'states'], rows: QUBIT_THEOREMS.map((k) => { const t = theoremOf(k); return [code(k), t ? '$' + t.tex + '$' : PROSE.scriptsDoiRecord_claimUnheld] }) },
  { kind: 'details', text: `${physical.length} theorems on physical qubits`, blocks: [{ kind: 'table', head: ['theorem', 'states'], rows: physical.map((t) => [code(t.key), '$' + t.tex + '$']) }] },
  { kind: 'h2', text: 'Claims and kernel proofs' },
  // the claims in the author's words, then every theorem each names with the formula it proves, both visible: the evidence is never folded
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_claimsIntro, AUTHOR_CLAIMS.length, claimTheorems.size, claimsRecognised) },
  { kind: 'table', head: ['claim', 'in the author’s words', 'theorems'], rows: AUTHOR_CLAIMS.map((c) => [code(c.name), c.claim, String(c.theorems.length)]) },
  { kind: 'table', head: ['claim', 'theorem', 'proves', 'literature (OpenAlex)'], rows: AUTHOR_CLAIMS.flatMap((c) => c.theorems.map((k) => { const t = theoremOf(k); return [code(c.name), code(k), t ? '$' + t.tex + '$' : PROSE.scriptsDoiRecord_claimUnheld, literatureOf.get(t?.key ?? k) ?? '—'] })) },
  // every theorem claimed: the module pivot in view, each theorem with its formula and precedence folded beneath it
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_claimsHeld, claimed.length, PRECEDENCE_GROUNDS.join(', '), AUTHORSHIP_GROUNDS.join(', '), DISCLOSURE_GROUNDS.join(', '), CLAIM_LIMITS.join(', ')) },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_authorship, THEOREMS.length, byModule.length, SORRIED, AUTHORSHIP_GROUNDS.join(', ')) },
  { kind: 'table', head: ['namespace', ...PIVOT_HEAD], rows: namespacePivot },
  { kind: 'details', text: proseFill(PROSE.scriptsDoiRecord_modulesDetails, byModule.length), blocks: [{ kind: 'table', head: ['module', ...PIVOT_HEAD, 'source'], rows: modulePivot }] },
  { kind: 'details', text: `${claimed.length} theorems claimed with precedence`, blocks: [{ kind: 'table', head: ['claimed', 'proves', 'literature (OpenAlex)', 'precedence'], rows: claimed.map((c) => { const t = theoremOf(c.theorem), p = c.precedence as { record?: string; date?: string }; return [code(c.theorem), t ? '$' + t.tex + '$' : PROSE.scriptsDoiRecord_claimUnheld, c.status, `${p.record ?? ''} (${p.date ?? ''})`] }) }] },
  { kind: 'details', text: `${THEOREMS.length} theorems by module`, blocks: [{ kind: 'table', head: ['module', 'theorems'], rows: byModule.map(([module, keys]) => [code(module), keys.map((k) => code(k)).join(', ')]) }] },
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
// the challenges solved, one row each before their receipts: the door that solves it, the theorem that makes it true, and whether it holds
const challengeSummary: IsoBlock[] = [
  { kind: 'h2', text: 'Challenges solved' },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_challengesSolved, solved.filter((c) => c.holds === true).length, solved.length) },
  { kind: 'table', head: ['challenge', 'door', 'theorem', 'holds'], rows: solved.map((c) => [code(String(c.id)), code(String((c.door as { tool?: string } | undefined)?.tool ?? '')), code(String(c.theorem)), String(c.holds)]) },
]
// the prizes and the funding, judged against this tree's evidence by the compete door: each competition's prize as its rules page states
// it, its entry, how many of its conditions hold, and every condition not yet met as an open lead with the act that meets it
const compete = await answered('compete', {})
const competitions = (compete.competitions ?? []) as { id: string; name: string; kind: string; prize: string; entry: string; satisfied: string; rules?: { rule: string; act?: string; status?: string }[] }[]
const prizeBlocks: IsoBlock[] = [
  { kind: 'h2', text: 'Prizes and funding' },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_prizes, competitions.length, ((compete.enterable ?? []) as unknown[]).length, String((compete.prizeTotals as { says?: string } | undefined)?.says ?? '')) },
  { kind: 'table', head: ['competition', 'kind', 'prize', 'entry', 'conditions held', 'open leads'], rows: competitions.map((c) => [c.name, c.kind, c.prize, c.entry, c.satisfied, (c.rules ?? []).filter((r) => r.status !== 'met' && r.status !== 'holds').map((r) => `${r.rule}: ${r.act ?? r.status ?? ''}`).join('; ')]) },
]
// what cannot be done yet and why, last: the leads the tree records blocked with their dated reasons, the partial ones with what remains,
// the open ones by the door that serves them, and the precedence searches still queued in the research pipeline
type LeadRow = { id: string; tool?: string; reason?: string }
// every lead of a status, page after page from the offset the last page ended at, until the summary's count is read: no cap
const leadsOf = async (status: string): Promise<LeadRow[]> => {
  const total = Number((await answered('leads', { status, summary: true })).matching ?? 0), rows: LeadRow[] = []
  while (rows.length < total) { const page = ((await answered('leads', { status, offset: rows.length })).leads ?? []) as LeadRow[]; if (!page.length) break; rows.push(...page) }
  return rows
}
const blocked = await leadsOf('blocked'), partial = await leadsOf('partial')
const openByTool = Object.entries(((await answered('leads', { status: 'open', summary: true })).matchingByTool ?? {}) as Record<string, number>).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1])
const searched = new Set(CLAIMS.map((c) => c.theorem)), unsearched = CLAIMABLE.filter((t) => !searched.has(t.key)).length
const doors = [...new Set([...blocked, ...partial].map((l) => l.tool ?? '').concat(openByTool.map(([t]) => t)))].sort()
const doorPivot = doors.map((d) => [d ? code(d) : '—', String(blocked.filter((l) => (l.tool ?? '') === d).length), String(partial.filter((l) => (l.tool ?? '') === d).length), String(openByTool.find(([t]) => t === d)?.[1] ?? 0)])
const priorityBlocks: IsoBlock[] = [
  { kind: 'h2', text: 'Next priorities' },
  { kind: 'p', text: proseFill(PROSE.scriptsDoiRecord_priorities, blocked.length, partial.length, openByTool.reduce((n, [, k]) => n + k, 0), unsearched) },
  // the pivot by door: how much waits at each, in view; the blocked with why in view, since each waits on an act; the rest folded
  { kind: 'table', head: ['door', 'blocked', 'partial', 'open'], rows: doorPivot },
  { kind: 'table', head: ['blocked', 'why'], rows: blocked.map((l) => [code(l.id), l.reason ?? '']) },
  { kind: 'details', text: proseFill(PROSE.scriptsDoiRecord_partialLeadsDetails, partial.length), blocks: [{ kind: 'table', head: ['partial', 'door', 'what remains'], rows: partial.map((l) => [code(l.id), l.tool ? code(l.tool) : '', l.reason ?? '']) }] },
]
const challengeBlocks = [...challengeSummary, { kind: 'details' as const, text: `the ${challenges.length} challenge receipts`, blocks: challenges.flatMap((r) => blocksOf(r)) }, ...prizeBlocks, ...priorityBlocks]
const register = (await answered('metrics', {})).quantumCapacity.register as { free: number; bits: number }
const lean = readFileSync('lean-toolchain', 'utf8').trim()
// every identifier the device holds, each pseudonymised as the SHA-256 of its value by the seal (ISO/IEC 20889; ISO/IEC 29100 names them
// personally identifiable): the receipt binds the machine that issued it, and only who holds a value can show it is that machine's
const committed = (v: string | null | undefined) => (v ? sealHex(sealSha256(sealUtf8(v))) : null)
const registry = (key: string) => { try { return os.platform() === 'darwin' ? new RegExp(`"${key}" = "([^"]+)"`).exec(execFileSync('ioreg', ['-rd1', '-c', 'IOPlatformExpertDevice'], { encoding: 'utf8' }))?.[1] ?? null : null } catch { return null } }
const machineId = () => { if (os.platform() === 'darwin') return registry('IOPlatformUUID'); try { return readFileSync('/etc/machine-id', 'utf8').trim() } catch { return null } }
const identifiers = {
  hostname: committed(os.hostname()), user: committed(os.userInfo().username), machine: committed(machineId()), serial: committed(registry('IOPlatformSerialNumber')),
  macs: [...new Set(Object.values(os.networkInterfaces()).flatMap((list) => (list ?? []).map((i) => i.mac)).filter((m) => m && m !== '00:00:00:00:00:00'))].sort().map((m) => committed(m)),
}
const memoryBytes = os.totalmem(), cpus = os.cpus(), used = process.memoryUsage(), spent = process.resourceUsage(), disk = statfsSync('.')
const registerQubits = Number(register.free), registerBytes = Number(register.bits) / 8
const registersInMemory = Math.floor(memoryBytes / registerBytes), registerQubitsInMemory = registersInMemory * registerQubits
const freeMemoryBytes = os.freemem(), freeMemoryRegisters = Math.floor(freeMemoryBytes / registerBytes), freeMemoryQubits = freeMemoryRegisters * registerQubits
const usedMemoryRegisters = registersInMemory - freeMemoryRegisters, usedMemoryQubits = usedMemoryRegisters * registerQubits
const memoryUtilisationPct = Number((((memoryBytes - freeMemoryBytes) / memoryBytes) * 100).toFixed(2))
const processRssRegisters = Math.floor(used.rss / registerBytes), processRssQubits = processRssRegisters * registerQubits
const issued = new Date().toISOString()
const sum = (of: (c: os.CpuInfo) => number) => cpus.reduce((n, c) => n + of(c), 0)
// the device's own sensors, read where the platform names them (the battery gauge on darwin): its temperature in kelvin, the system's power
// in watts, and the heat this build process is estimated to have made, its CPU seconds times the system's watts shared over the cores
const battery = (() => { try { return os.platform() === 'darwin' ? execFileSync('ioreg', ['-rn', 'AppleSmartBattery'], { encoding: 'utf8' }) : '' } catch { return '' } })()
const gauge = (key: string) => { const m = new RegExp(`"${key}" ?= ?(\\d+)`).exec(battery)?.[1]; if (!m) return null; const v = BigInt(m); return Number(v >= 1n << 63n ? v - (1n << 64n) : v) }
const centiCelsius = gauge('Temperature'), millivolts = gauge('Voltage'), milliamps = gauge('Amperage'), systemMilliwatts = gauge('SystemPowerIn')
// a sensor's reading where one reads; else, on a battery-powered Mac, the hottest its maker allows it to run (Apple's MacBook Pro technical
// specifications: an operating ambient of 10 °C to 35 °C), named as that bound and never as a reading; elsewhere nothing is known, so unmeasured
const APPLE_AMBIENT_MAX_K = 35 + 273.15, specBound = centiCelsius === null && battery !== '' && os.platform() === 'darwin'
const temperatureK = centiCelsius !== null ? Math.round((centiCelsius / 100 + 273.15) * 100) / 100 : specBound ? APPLE_AMBIENT_MAX_K : null
const temperatureSensor = centiCelsius !== null ? 'AppleSmartBattery.Temperature' : specBound ? 'spec-bound:apple-ambient-max-35C' : null
// the system's own power telemetry where it reports one; else the battery's voltage times its current while it discharges; a battery at rest
// carrying no current measures nothing about the system's draw, so that is unmeasured, never zero watts
const systemWatts = systemMilliwatts !== null && systemMilliwatts > 0 ? systemMilliwatts / 1000 : millivolts !== null && milliamps ? Math.abs(millivolts * milliamps) / 1000000 : null
const processCpuSeconds = (spent.userCPUTime + spent.systemCPUTime) / 1000000
const processJoulesEstimate = systemWatts === null ? null : Math.round(((processCpuSeconds * systemWatts) / cpus.length) * 1000) / 1000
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
  versions: { ...process.versions }, lean, identifiers,
  rssBytes: used.rss, heapTotalBytes: used.heapTotal, heapUsedBytes: used.heapUsed, externalBytes: used.external, arrayBuffersBytes: used.arrayBuffers,
  processUserMicros: spent.userCPUTime, processSystemMicros: spent.systemCPUTime, maxRssKb: spent.maxRSS, pageFaults: spent.majorPageFault + spent.minorPageFault, fsReads: spent.fsRead, fsWrites: spent.fsWrite, contextSwitches: spent.voluntaryContextSwitches + spent.involuntaryContextSwitches,
  challenges: challengeItems.map((i) => handleOf(i.address)), isoHardwareTerms: physicalEvidence().terms.map((t) => `${t.clause} ${t.name}`), quantumBehaviour: physicalEvidence().quantumBehaviour,
  buildMs: Math.round(performance.now() - started), at: issued,
  temperatureK, temperatureSensor, systemWatts, processCpuSeconds, processJoulesEstimate,
  // the commit the build stood on, so each receipt it issues names the process record that made it
  head: execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim(),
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
export const htmlWithDevice = (device: Json) => `${html}${HARDWARE_MARK}${blockHtml(issuedOf(device))}<details><summary>hardware</summary>${blocksOf(device, 'additionalProperty').map(blockHtml).join('')}</details>${claimBlocks.map(blockHtml).join('')}${challengeBlocks.map(blockHtml).join('')}`
/** The page every Markdown copy is with a device receipt: the title, the text, the receipt under a rule, and the device below the mark. */
export const pageWithDevice = (device: Json) => `${above}---\n\n${blockMarkdown(signed)}\n\n${HARDWARE_MARK}\n\n${blockMarkdown(issuedOf(device))}\n\n<details>\n<summary>hardware</summary>\n\n${blocksOf(device, 'additionalProperty').map(blockMarkdown).join('\n\n')}\n\n</details>\n\n${claimBlocks.map(blockMarkdown).join('\n\n')}\n\n${challengeBlocks.map(blockMarkdown).join('\n\n')}\n`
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
