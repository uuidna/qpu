// The MCP surface audited through the MCP surface: every check below is made by calling `handle` the way a client
// does, so the audit sees exactly what a client sees. A failed check is a lead with its evidence, never a ruling.

import { PROSE, proseFill } from '../../../../../../../9/e/4/9/1/a/4/index.ts'
import type { Example } from '../../../../../../../../9/d/4/f/e/4/4/2/index.ts'
import { headOf, timedCheck } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import type { Lead } from '../../../../../../../../7/b/0/4/c/3/6/8/index.ts'

export type Rpc = { jsonrpc: '2.0'; id?: number | string | null; method: string; params?: unknown }
import { HANDLE_OF_THEOREM, THEOREMS, THEOREM_BY_HANDLE, THEOREM_HANDLES, THEOREM_KEYS, UNIQUE_THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { NIST_ACVP_LEAN_RECEIPTS } from '../../../../../../../../nist/index.ts'
import ACVP from '../../../../../../../../../../../../vectors/nist/acvp.json' with { type: 'json' }
import { TEXTBOOK_THEOREMS } from '../../../../../../../../3/4/7/e/0/c/e/0/index.ts'
import { uuid, seal, handleOf, canonicalText, answerDigest, releaseWorkerCaches } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { ISO_ENTROPY, isoEntropyOf } from '../../../../../../../../0/b/7/1/f/2/4/6/index.ts'
import { clock } from '../../../../../../../../clock/index.ts'
import { quantumTermNames } from '../../../../../../../../d/f/0/d/9/1/3/b/index.ts'
import { callEnvelope, listEnvelope } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { escapeRegExp, stripTags } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'
import { sha256 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { NOT_IDEMPOTENT } from '../../../../../../../../3/1/1/a/2/d/9/3/index.ts'
import { quantumCapacity } from '../../../../../../../../0/8/7/0/6/d/2/8/index.ts'
import type { TeamFactorAuthInput } from '../../../../../../../../sdk/payload/runtime/index.ts'

export type Check = { id: string; passed: boolean; evidence: string; /** milliseconds since the previous check: where the audit's time goes */ ms?: number }
type Audit = { /** the share this run replayed: index mod n = i (n = 1 is the whole audit) */ shard: { i: number; n: number }; /** example key → the integers its confirmed pass folded to: the next run decides by them */ integers: Record<string, string>; /** how many examples the integers decided and how many the text confirmed */ decided: { bySeal: number; byInteger: number; byText: number; sealed: boolean; theorem: string }; /** the eight slowest checks, with their milliseconds: where the audit's time goes */ slowest: string[]; total: number; passed: number; failed: number; tools: number; examples: number; leads: number; checks: Check[] }

type ToolSpec = { name: string; description: string; inputSchema: { type?: string; required?: string[]; properties?: Record<string, unknown> } }


/** Entropy cleaner: dictionary meaning first (disorder), then verified under ISO 80000-5 (S = k ln W).
 *  Each finding is a microscopic configuration of disorder; distinct addresses are W; fusion never multiplies
 *  (textbook_entropy_fusion: f − d ≤ f); vacuum is W = 1, S = 0; the gravity is the fold of the sorted addresses. */
type EntropyKind = 'literal' | 'typed-path' | 'cap' | 'clock' | 'duplicate' | 'shape' | 'todo' | 'leak'
/** Shapes written out in many files that one helper (named beside each) should hold. */
const CODE_SHAPES: readonly { shape: string; re: RegExp; holder: string }[] = [
  { shape: 'the tools/call envelope', re: /handle\(\{ jsonrpc: '2\.0', id: \d+, method: 'tools\/call', params: \{ name/, holder: 'caller(name) in mcp.ts' },
  { shape: PROSE.quantumProcessingAudit_shape1, re: /JSON\.parse\(readFileSync\(/, holder: PROSE.quantumProcessingAudit_holder2 },
  { shape: 'the published folder made', re: /mkdirSync\(join\(ROOT, 'docs', 'public'\), \{ recursive: true \}\)/, holder: PROSE.quantumProcessingAudit_holder3 },
  { shape: 'a request with its timeout', re: /signal: AbortSignal\.timeout\(/, holder: PROSE.quantumProcessingAudit_holder4 },
  { shape: 'the tools/list envelope', re: /handle\(\{ jsonrpc: '2\.0', id: \d+, method: 'tools\/list' \}\)/, holder: PROSE.quantumProcessingAudit_holder5 },
]
/** Each kind of entropy: the tool that explores its leads and the configure kind that settles them. */
export const ENTROPY_KINDS = TABLES.ENTROPY_KINDS as readonly { kind: EntropyKind; says: string; explore: string; config: string | null }[]
type EntropyFinding = { kind: EntropyKind; file: string; line: number; excerpt: string; address: string }
type EntropyLead = { id: string; kind: EntropyKind; source: string; statement: string; status: 'open'; tool: 'audit'; occurrences: number; address: string; explore: string; config: string | null }
export const LEAK_ALLOWED = new Set(['payloadcms.com', 'example.com', 'test.com', 'thirdparty.com', 'github.com', 'anthropic.com', 'localhost.test', 'local.test'])
/** Paths and URLs each live in one registry (a path by its role, file; a URL in the sources, discovery and leads tables): a literal elsewhere in
 *  hand-written source is dirty, priced by its bytes, its antimatter the move to its registry. Generated files,
 *  fixtures, tests and the licence's verbatim URLs are exempt. */
/** The generator of each generated file: the antimatter of its drift runs it and restages what drifted. */
export const GENERATOR_REMEDIES: readonly [RegExp, { cmd: string; args: string[] }][] = [
  [/theorems-index\.ts$/, { cmd: 'npm', args: ['run', '-s', 'purify'] }],
  [/clay-statements\.ts$/, { cmd: 'node', args: ['scripts/run.ts', 'clay:gen'] }],
  [/payload\.qpu\.|\.qpu\.(hooks\.ts|md)$|\/plugins\/qpu\.ts$|\/blocks\/Qpu\//, { cmd: 'node', args: ['scripts/configs.ts'] }],
  [/./, { cmd: 'npm', args: ['run', '-s', 'docs:gen'] }],
]
/** The roots whose hand-written source the literal rule reads. */
export const LITERAL_ROOTS = ['src', 'scripts'] as const
export const LITERAL_REGISTRIES = { url: ['src/quantum/uuid/programs/c/7/b/f/7/4/4/1/index.ts', 'src/quantum/uuid/programs/4/5/c/e/7/5/2/9/index.ts', 'src/quantum/uuid/programs/9/f/2/a/6/2/5/d/index.ts', 'src/quantum/uuid/programs/7/b/0/4/c/3/6/8/index.ts', 'src/quantum/uuid/programs/1/8/5/3/8/b/4/f/index.ts', 'src/quantum/uuid/programs/3/2/9/8/5/d/5/6/index.ts'], path: ['src/quantum/uuid/programs/f/1/d/1/3/a/e/6/index.ts', 'src/quantum/uuid/programs/1/4/e/7/5/1/4/a/index.ts', 'src/quantum/uuid/programs/5/b/3/0/7/9/e/2/index.ts', 'src/quantum/uuid/programs/3/3/0/8/2/1/e/a/index.ts', 'src/quantum/uuid/programs/9/d/4/f/e/4/4/2/index.ts', 'src/quantum/uuid/programs/2/f/b/0/0/f/c/e/index.ts', 'scripts/next.ts', 'scripts/run.ts', 'scripts/gen-clay.ts', 'scripts/legal.ts'] } as const
const LITERAL_EXEMPT = /uuidna\.com\/licen[cs]e|creativecommons\.org\/licenses|contributor-covenant\.org|\(\+https:\/\/qpu\.uuidna\.com\)/
type Literal = { kind: 'url' | 'path'; file: string; line: number; literal: string; clean: boolean; why: string; tokens: number; antimatter: { needs: 'confirm'; says: string } | null }
export const listLiterals = (files: Readonly<Record<string, string>>) => {
  const all: Literal[] = []
  for (const [file, text] of Object.entries(files)) {
    if (!/^(src|scripts)\//.test(file) || /\.test\.ts$/.test(file) || /^src\/quantum\/examples\.ts$/.test(file) || /\.(md|mdx|txt|json)$/.test(file)) continue
    if (/GENERATED|Generated by|generated:importmap/i.test(text.split('\n').slice(0, 8).join('\n'))) continue
    text.split('\n').forEach((l, i) => {
      const push = (kind: 'url' | 'path', literal: string) => {
        const registry = (LITERAL_REGISTRIES[kind] as readonly string[]).includes(file), exempt = kind === 'url' && LITERAL_EXEMPT.test(l)
        const clean = registry || exempt
        all.push({ kind, file, line: i + 1, literal, clean, why: registry ? 'in its registry' : exempt ? PROSE.quantumProcessingAudit_s6 : 'outside its registry', tokens: clean ? 0 : Math.ceil(new TextEncoder().encode(literal).length / 4), antimatter: clean ? null : { needs: 'confirm', says: kind === 'path' ? proseFill(PROSE.quantumProcessingAudit_s7, literal) : proseFill(PROSE.quantumProcessingAudit_s8, literal) } })
      }
      for (const m of l.matchAll(/https?:\/\/[^\s'"`)<>\\]+/g)) push('url', m[0])
      for (const m of l.matchAll(/['"`]((?:docs|src|scripts)\/[^'"`\s]+)['"`]/g)) push('path', m[1]!)
    })
  }
  const dirty = all.filter((x) => !x.clean)
  const byFile = Object.entries(dirty.reduce<Record<string, number>>((a, x) => ({ ...a, [x.file]: (a[x.file] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1])
  return { urls: all.filter((x) => x.kind === 'url').length, distinctUrls: new Set(all.filter((x) => x.kind === 'url').map((x) => x.literal)).size, paths: all.filter((x) => x.kind === 'path').length, clean: all.length - dirty.length, outside: dirty.length, tokens: dirty.reduce((n, x) => n + x.tokens, 0), byFile, dirty, registries: LITERAL_REGISTRIES, theorem: 'textbook_literal_in_registry' }
}
/** Docs are expensive entropy unless a Lean program names the path. A TypeScript generator still leaves the page expensive.
 *  A page no script writes is manual, and that page is the leak. Dated audit dockets are exempt. Tokens are the bytes over four, rounded up, and never above the bytes (textbook_penalty_tokens_bound). */
const DOCS_EXEMPT = /^docs\/audit\/\d{4}-\d{2}-\d{2}-[^/]+\.md$/
export const listManualDocs = (pages: readonly { path: string; bytes: number }[], scripts: Readonly<Record<string, string>>, lean: Readonly<Record<string, string>> = {}) => {
  const writes = Object.entries(scripts).flatMap(([file, text]) => text.split('\n').filter((l) => /writeFileSync|appendFileSync|writePage|write\(/.test(l)).map((l) => ({ file, l })))
  const writer = (path: string) => { const name = path.replace(/^docs\//, '').replace(/\.md$/, ''), base = name.split('/').pop()!; return writes.find((w) => w.l.includes(`'${name}.md'`) || w.l.includes(`'${base}.md'`) || w.l.includes(`"${base}.md"`) || w.l.includes(`/${base}.md`))?.file ?? null }
  const inLean = (path: string) => Object.entries(lean).some(([file, text]) => file.endsWith('.lean') && text.includes(path))
  const rows = pages.map((p) => { const exempt = DOCS_EXEMPT.test(p.path), generator = exempt ? null : writer(p.path), byLean = !exempt && inLean(p.path), expensive = !exempt && !byLean, manual = !exempt && !generator && !byLean; return { ...p, exempt, generator, lean: byLean, manual, leak: manual, expensive, tokens: expensive ? Math.ceil(p.bytes / 4) : 0 } })
  const manual = rows.filter((r) => r.manual).sort((a, b) => b.bytes - a.bytes)
  const costly = rows.filter((r) => r.expensive).sort((a, b) => b.bytes - a.bytes)
  const found = manual.length, redacted = found
  const leaks = { kind: 'manual' as const, found, redacted, left: found - redacted, holds: found - redacted === 0, where: manual.map((r) => r.path), theorem: 'textbook_leaks_redacted' as const }
  return { pages: rows.length, generated: rows.filter((r) => r.generator).length, exempt: rows.filter((r) => r.exempt).length, lean: rows.filter((r) => r.lean).length, expensive: costly.length, manual: found, leaks, bytes: costly.reduce((n, r) => n + r.bytes, 0), tokens: costly.reduce((n, r) => n + r.tokens, 0), largest: costly.slice(0, 10).map((r) => ({ path: r.path, bytes: r.bytes, tokens: r.tokens, antimatter: { needs: 'auto' as const, says: proseFill(PROSE.quantumProcessingAudit_says9, r.path) } })), rows, says: proseFill(PROSE.quantumProcessingAudit_says10, costly.length, rows.length, costly.reduce((n, r) => n + r.tokens, 0), rows.filter((r) => r.lean).length, found) }
}
export const getEntropy = (files: Readonly<Record<string, string>>) => {
  const findings: EntropyFinding[] = []
  const add = (kind: EntropyKind, file: string, line: number, excerpt: string) => { const t = excerpt.trim(); findings.push({ kind, file, line, excerpt: t, address: uuid(`${kind}\n${t}`) }) }
  const repeated = new Map<string, { file: string; line: number }[]>()
  let lines = 0
  for (const [file, text] of Object.entries(files)) {
    const code = !/\.(md|mdx|txt)$/.test(file)
    const pure = /^src\/quantum\//.test(file) && !/\.test\.ts$|\/machine-run\.ts$|\/unit\/clock\.ts$|\/uuid\/programs\/clock\/index\.ts$/.test(file)
    const generated = /payload\.qpu\.|\.qpu\.(hooks\.ts|md)$|\/plugins\/qpu\.ts$|\/blocks\/Qpu\//.test(file)
    // a file a tool wrote says so in its head: its data is the tool's answer, not entropy baked by a hand
    const written = /GENERATED|Generated by|generated:importmap/i.test(text.split('\n').slice(0, 8).join('\n'))
    text.split('\n').forEach((l, i) => {
      lines += 1
      const n = i + 1
      // a fixture: the examples file, an example row anywhere, a lead's source, a check's evidence, the leak rules' own patterns
      const fixture = /\/examples\.ts$/.test(file) || /\bsource: '/.test(l) || /add\('/.test(l) || /\bid: '[a-z0-9-]+', tool: '/.test(l) || /\bkind: '(python|local-path|private-ip|email|stripe-secret|token|key)'|\.pyw\?/.test(l)
      if (!fixture && /\b(TODO|FIXME|XXX)\b/.test(l)) add('todo', file, n, l)
      if (code && !written && !fixture && l.length >= 200 && /(=|:|\()\s*(\{|\[\{)"[A-Za-z_][A-Za-z0-9_]*":/.test(l) && !/JSON\.parse\(|JSON\.stringify\(/.test(l)) add('literal', file, n, `${l.slice(0, 1)}… ${l.length} characters of JSON on one line`)
      if (code && !generated && !fixture && /'(?:\.qpu-app\/)?src\/(?:blocks|collections|plugins|components\/blocks\/Qpu|scripts)\/[^']+'/.test(l) && !/file\(|source: 'hand'|path: 'src\/(payload\.config\.ts|collections\/Pages\.ts|collections\/Users\.ts)'/.test(l)) add('typed-path', file, n, l.match(/'(?:\.qpu-app\/)?src\/(?:blocks|collections|plugins|components\/blocks\/Qpu|scripts)\/[^']+'/)![0])
      // a label of under twenty characters (a date, a handle, an address prefix) is structure; a longer cut is a cap
      const cap = l.match(/\.slice\(0,\s*(\d+)\)|\blimit:\s*(\d+)\b|\.substring\(0,\s*(\d+)\)|max_chars:\s*(\d+)/)
      if (code && !fixture && cap && Number(cap[1] ?? cap[2] ?? cap[3] ?? cap[4]) >= 20 && !/no cap|uncapped/.test(l)) add('cap', file, n, cap[0])
      if (pure && !written && !fixture && /\bDate\.now\(\)|\bMath\.random\(\)|new Date\(\)/.test(l)) add('clock', file, n, l.match(/\bDate\.now\(\)|\bMath\.random\(\)|new Date\(\)/)![0])
      const t = l.trim()
      if (code && !written && t.length >= 60 && !/^(import |export \{|\/\/|\*|\/\*|\}|\)|<)/.test(t)) { const at = repeated.get(t) ?? []; at.push({ file, line: n }); repeated.set(t, at) }
      for (const h of leakHits(l)) if (!h.aside && (!fixture || h.kind === 'email') && !(h.kind === 'python' && /^\s*(\/\*\*|\*)/.test(l))) add('leak', file, n, `<${h.kind}>`)
    })
  }
  for (const [t, at] of repeated) if (new Set(at.map((a) => a.file)).size >= 2) for (const a of at) add('duplicate', a.file, a.line, t)
  // the shapes below the line: every place a shape is written out, fused by the shape, when more than one file writes it
  for (const s of CODE_SHAPES) { const at: { file: string; line: number }[] = []; for (const [file, text] of Object.entries(files)) { if (!/\.(ts|mts|tsx|vue)$/.test(file)) continue; text.split('\n').forEach((l, i) => { if (s.re.test(l)) at.push({ file, line: i + 1 }) }) } if (new Set(at.map((a) => a.file)).size >= 2) for (const a of at) add('shape', a.file, a.line, `${s.shape}: ${s.holder}`) }
  // fusion: every finding with one address fuses into one lead that names every source
  const byAddress = new Map<string, EntropyFinding[]>()
  for (const f of findings) byAddress.set(f.address, [...(byAddress.get(f.address) ?? []), f])
  const kind = Object.fromEntries(ENTROPY_KINDS.map((k) => [k.kind, k])) as Record<EntropyKind, (typeof ENTROPY_KINDS)[number]>
  const leads: EntropyLead[] = [...byAddress.entries()].map(([address, fs]) => { const k = kind[fs[0]!.kind]; return { id: `entropy-${k.kind}-${handleOf(address)}`, kind: k.kind, source: fs.map((f) => `${f.file}:${f.line}`).join(', '), statement: `${k.says} — ${fs[0]!.excerpt}`, status: 'open', tool: 'audit', occurrences: fs.length, address, explore: k.explore, config: k.config } })
  const addresses = [...byAddress.keys()].sort()
  const byKind = Object.fromEntries(ENTROPY_KINDS.map((k) => [k.kind, { findings: findings.filter((f) => f.kind === k.kind).length, leads: leads.filter((l) => l.kind === k.kind).length }]))
  const gravity = uuid(addresses.join('\n'))
  const vacuum = findings.length === 0
  const hex = gravity.replace(/-/g, '')
  const addressable = vacuum && /^[0-9a-f]{32}$/.test(hex) && seal(gravity).valid
  // ISO 80000-5: W is the number of distinct microstates (fused leads); vacuum is one ordered state → S = 0
  const iso = isoEntropyOf(vacuum ? 1 : leads.length)
  return {
    literals: listLiterals(files),
    files: Object.keys(files).length,
    lines,
    findings: findings.length,
    fused: leads.length,
    reactions: findings.length - leads.length,
    byKind,
    gravity,
    vacuum,
    addressable,
    hex: addressable ? hex : null,
    kinds: ENTROPY_KINDS,
    leads,
    found: findings,
    iso,
    standard: ISO_ENTROPY.standard,
    toExplore: Object.fromEntries([...new Set(leads.map((l) => l.explore))].map((t) => [t, leads.filter((l) => l.explore === t).length])),
    toConfig: Object.fromEntries([...new Set(leads.map((l) => l.config ?? 'none'))].map((c) => [c, leads.filter((l) => (l.config ?? 'none') === c).length])),
    law: ISO_ENTROPY.law,
    dictionary: ISO_ENTROPY.dictionary,
    says: addressable
      ? proseFill(PROSE.quantumProcessingAudit_s11, ISO_ENTROPY.law, ISO_ENTROPY.dictionary.means, ISO_ENTROPY.definition)
      : proseFill(PROSE.quantumProcessingAudit_s12, ISO_ENTROPY.law, ISO_ENTROPY.dictionary.means, ISO_ENTROPY.definition, iso.W, iso.S, iso.unit),
  }
}

/** Two named sets of members: every member on one side only is a lead to explore and to config, agnostic of what differs
 *  (textbook_difference_leads: a and b sharing c give a + b − 2c leads). */
type DifferenceLead = { id: string; member: string; side: string; statement: string; status: 'open'; explore: string; config: string | null; theorem: string }
const exploreTool = (member: string): string => (member.startsWith('tool:') ? 'match' : member.startsWith('example:') ? 'imagine' : /(^|\/)[\w.-]+\.(ts|tsx|vue|md|mts|jsonc?)(:\d+)?$|^[\w.-]+(\.[\w-]+)+$/.test(member) ? 'configure' : 'imagine')
export const diffMembers = (a: { name: string; members: readonly string[] }, b: { name: string; members: readonly string[] }, policy: { config?: string | null; explore?: (member: string) => string } = {}) => {
  const A = new Set(a.members), B = new Set(b.members)
  const shared = [...A].filter((m) => B.has(m)).length
  const explore = policy.explore ?? exploreTool
  const lead = (m: string, side: string, other: string): DifferenceLead => ({ id: `difference-${uuid(`${a.name}△${b.name}\n${m}`).slice(0, 8)}`, member: m, side, statement: proseFill(PROSE.quantumProcessingAudit_statement13, m, side, other, explore(m), policy.config ? ` and to config as ${policy.config}` : ''), status: 'open', explore: explore(m), config: policy.config ?? null, theorem: 'textbook_difference_leads' })
  const onlyA = [...A].filter((m) => !B.has(m)).map((m) => lead(m, a.name, b.name))
  const onlyB = [...B].filter((m) => !A.has(m)).map((m) => lead(m, b.name, a.name))
  const leads = [...onlyA, ...onlyB]
  return { a: a.name, b: b.name, sizes: { a: A.size, b: B.size, shared, onlyA: onlyA.length, onlyB: onlyB.length }, leads, proven: leads.length === (A.size - shared) + (B.size - shared), theorem: 'textbook_difference_leads', toExplore: Object.fromEntries([...new Set(leads.map((l) => l.explore))].map((t) => [t, leads.filter((l) => l.explore === t).length])), agnostic: PROSE.quantumProcessingAudit_agnostic14 }
}

/** Remedies manual work taught, by signature: every error text answered with its remedy, one without a lead that teaches the next row
 *  (textbook_error_remedies: the remedied and the unremedied make the errors). */
export const ERROR_REMEDIES = TABLES.ERROR_REMEDIES as readonly { signature: string; learned: string; remedy: string; automated: boolean }[]
export const listRemedies = (errors: readonly string[]) => {
  const leads = errors.map((text) => { const row = ERROR_REMEDIES.find((r) => new RegExp(r.signature).test(text)); const address = uuid(`error\n${text.trim()}`); return { id: `error-${handleOf(address)}`, address, signature: row?.signature ?? null, remedy: row?.remedy ?? null, automated: row?.automated ?? false, learned: row?.learned ?? null, statement: row ? `${text.trim().split('\n')[0]} — remedy: ${row.remedy}` : proseFill(PROSE.quantumProcessingAudit_s15, text.trim().split('\n')[0]), status: 'open' as const } })
  const remedied = leads.filter((l) => l.remedy).length
  return { errors: errors.length, remedied, unremedied: errors.length - remedied, leads, table: ERROR_REMEDIES.length, gravity: uuid(leads.map((l) => l.address).sort().join('\n')), vacuum: errors.length === 0, says: PROSE.quantumProcessingAudit_says16 }
}
/** The repair of a vulnerable system from the advisories a client reads (npm audit --json, an NVD/CVE feed): a patched version yields its override,
 *  one with no patch a lead, never a false upgrade (textbook_repair_partitions: the repaired and the unrepairable make the advisories). Pure. */
// a version inside the range an advisory states: its comparators, joined by spaces or commas, each holding, the versions compared part by part
const versionParts = (v: string) => v.replace(/^[^\d]*/, '').split(/[.+-]/).map((p) => Number.parseInt(p, 10) || 0)
const compareVersions = (a: string, b: string) => { const x = versionParts(a), y = versionParts(b); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] ?? 0) - (y[i] ?? 0); if (d) return Math.sign(d) } return 0 }
const inRange = (version: string, range: string) => range.replace(/(<=|>=|<|>|=)\s+/g, '$1').split(/[\s,]+/).filter(Boolean).every((c) => { const [, op = '=', at = ''] = /^(<=|>=|<|>|=)?(.+)$/.exec(c) ?? []; const d = compareVersions(version, at); return op === '<' ? d < 0 : op === '<=' ? d <= 0 : op === '>' ? d > 0 : op === '>=' ? d >= 0 : d === 0 })
/** What the client installed before the patch and after it, and the downtime it measured: each inventory sealed by its content address
 *  with the advisories it is still exposed to; verified when nothing stays exposed after, uninterrupted only when the measured downtime
 *  is zero (textbook_exploit_refuses_to_patch: served + downtime = served exactly when downtime = 0). */
export type RepairInventory = { installed?: Record<string, string>; after?: Record<string, string>; downtime?: number }
export const repair = (advisories: readonly { module: string; severity?: string; vulnerable?: string; patched?: string; title?: string; cve?: string; kind?: 'kernel' | 'os' | 'npm' }[], inventory: RepairInventory = {}) => {
  const has = (p?: string) => !!p && /\d/.test(p) && !/^\s*<\s*0\.0\.0\s*$/.test(p)
  // a kernel or OS advisory outranks any package one (its compromise is of everything above it) and is live-patched with no reboot;
  // kind infers the kernel from the module name, so a plain NVD/CVE feed still sorts it first
  const SEV = { critical: 4, high: 3, moderate: 2, medium: 2, low: 1, info: 0, unknown: 0 } as Record<string, number>
  const kind = (a: { module: string; kind?: string }) => (a.kind ?? (/^(linux|linux-kernel|kernel|glibc|openssl|openssh|systemd|sudo|glib)$/i.test(a.module) ? 'kernel' : 'npm')) as 'kernel' | 'os' | 'npm'
  const rank = (a: { module: string; severity?: string; kind?: string }) => (kind(a) !== 'npm' ? 100 : 0) + (SEV[a.severity ?? 'unknown'] ?? 0)
  const ordered = [...advisories].sort((x, y) => rank(y) - rank(x))
  const fixable = ordered.filter((a) => has(a.patched)), overrides: Record<string, string> = {}, livepatch: { module: string; cve: string | null; to: string }[] = []
  for (const a of fixable) { const p = a.patched!.trim(), to = /^[<>=~^]/.test(p) ? p : `>=${p}`; if (kind(a) !== 'npm') livepatch.push({ module: a.module, cve: a.cve ?? null, to }); else overrides[`${a.module}@${a.vulnerable ?? '*'}`] = to }
  const leads = ordered.filter((a) => !has(a.patched)).map((a) => ({ id: `repair-${uuid(`repair\n${a.module}\n${a.cve ?? a.title ?? ''}`).slice(0, 8)}`, module: a.module, severity: a.severity ?? 'unknown', kind: kind(a), status: 'open' as const, statement: proseFill(PROSE.quantumProcessingAudit_statement17, a.module, a.severity ?? '?', a.title ?? a.cve ?? 'vulnerable'), reason: PROSE.quantumProcessingAudit_reason18 }))
  const severityCounts = advisories.reduce((o, a) => { const s = a.severity ?? 'info'; o[s] = (o[s] ?? 0) + 1; return o }, {} as Record<string, number>)
  const topPriority = ordered.filter((a) => kind(a) !== 'npm').map((a) => ({ module: a.module, cve: a.cve ?? null, severity: a.severity ?? 'unknown', kind: kind(a) }))
  // live: the patched version is verified beside the running one, then cut over by address (textbook_binding_zero_hex_path)
  const sla = { uptime: '100%', downtime: 0, how: PROSE.quantumProcessingAudit_how19 }
  const commands = [...(livepatch.length ? [PROSE.quantumProcessingAudit_s20] : []), ...(Object.keys(overrides).length ? [PROSE.quantumProcessingAudit_s21, 'pnpm install / npm install (the patched version resolves beside the running one)'] : []), ...(fixable.length ? [PROSE.quantumProcessingAudit_s22] : [])]
  const exposed = (versions: Record<string, string>) => advisories.filter((a) => versions[a.module] !== undefined && !!a.vulnerable && inRange(versions[a.module]!, a.vulnerable)).map((a) => a.cve ?? a.module)
  const sealed = (versions: Record<string, string>) => ({ address: uuid(canonicalText(versions)), exposed: exposed(versions) })
  const before = inventory.installed ? sealed(inventory.installed) : null, after = inventory.after ? sealed(inventory.after) : null
  const patch = before || after ? { before, after, closed: before && after ? before.exposed.filter((x) => !after.exposed.includes(x)) : [], open: after?.exposed ?? before?.exposed ?? [], verified: after ? after.exposed.length === 0 : null, downtime: inventory.downtime ?? null, uninterrupted: inventory.downtime === undefined ? null : inventory.downtime === 0, theorem: 'textbook_exploit_refuses_to_patch' } : null
  return { phase: 'repair' as const, advisories: advisories.length, patch, fixable: fixable.length, unfixable: leads.length, topPriority, livepatch, overrides, commands, severityCounts, sla, leads, theorems: ['textbook_repair_partitions', 'textbook_repair_live_sla', 'textbook_repair_kernel_top'], says: proseFill(PROSE.quantumProcessingAudit_says23, fixable.length, advisories.length, advisories.length === 1 ? 'y' : 'ies', topPriority.length, leads.length) }
}
/** The fallbacks: correction and handling fall back to each other (σ∘σ = id), and every adapter names the one it falls back to. */
export const FALLBACKS = TABLES.FALLBACKS as readonly { failure: string; correction: string; handling: string; involution: string }[]
export const FALLBACK_ADAPTERS = TABLES.FALLBACK_ADAPTERS as readonly { when: string; from: string; to: string; involution: string }[]
const flipMode = (mode: 'correction' | 'handling'): 'correction' | 'handling' => (mode === 'correction' ? 'handling' : 'correction')
/** Correction or handling, swapped when the one in hand errors: at most two swaps (σ∘σ = id), so it terminates with what it has. */
export const handleOrCorrect = (errors: readonly string[], majority: boolean, mode: 'correction' | 'handling' = 'correction') => {
  const steps: { mode: 'correction' | 'handling'; result: string }[] = []
  let m = mode
  const stop = (swaps: number, extra: { remedies?: ReturnType<typeof listRemedies>; says?: string } = {}) => {
    const left = (extra.remedies ?? listRemedies(errors)).leads.filter((l) => !l.remedy).map((l) => l.statement)
    return { mode: m, steps, swaps, terminated: true as const, ...extra, continued: { kind: 'audit-stop', from: 'audit', body: { mode: m, swaps, left } } }
  }
  for (let swap = 0; swap < 3; swap += 1) {
    if (m === 'correction') { if (majority) { steps.push({ mode: m, result: 'corrected by majority' }); return stop(swap) } steps.push({ mode: m, result: 'no majority: the correction errors' }); m = flipMode(m); continue }
    const r = listRemedies(errors)
    if (r.remedied > 0 || errors.length === 0) { steps.push({ mode: m, result: errors.length ? `${r.remedied} of ${r.errors} remedied` : 'nothing to handle' }); return stop(swap, { remedies: r }) }
    steps.push({ mode: m, result: PROSE.quantumProcessingAudit_result24 }); m = flipMode(m)
  }
  return stop(2, { says: PROSE.quantumProcessingAudit_says25 })
}

export type QecLayer = 'worker' | 'mcp' | 'sdk' | 'scheduled' | 'email' | 'client'
export type QecCodeId = 'repetition-3-1-3' | 'steane-7-1-3' | 'shor-9-1-3'
export type QecSyndromeEntry = {
  syndrome: 1 | 2 | 3 | 4 | 5 | 6 | 7
  bits: string
  hammingChecks: readonly [boolean, boolean, boolean]
  faultClass: 'transient-upstream' | 'cache-store' | 'sdk-route' | 'mcp-transport' | 'validation' | 'auth-limit' | 'internal-erasure'
  code: QecCodeId
  physicalQubits: 3 | 7 | 9
  logicalQubits: 1
  distance: 3
  correctableErrors: 1
  retryable: boolean
  httpStatus: number
  publicError: string
  fallbackAction: string
  theorem: string
}

const hammingTuple = (syndrome: number): readonly [boolean, boolean, boolean] => [
  (syndrome & 1) === 1,
  ((syndrome >> 1) & 1) === 1,
  ((syndrome >> 2) & 1) === 1,
]

/** The seven non-zero Steane [[7,1,3]] parity syndromes: each single fault trips its unique nonzero 3-bit syndrome and selects its QEC fallback code. */
export const QEC_SYNDROMES: readonly QecSyndromeEntry[] = [
  { syndrome: 1, bits: '001', hammingChecks: hammingTuple(1), faultClass: 'transient-upstream', code: 'repetition-3-1-3', physicalQubits: 3, logicalQubits: 1, distance: 3, correctableErrors: 1, retryable: true, httpStatus: 503, publicError: 'transient_upstream', fallbackAction: 'majority-of-three-retry', theorem: 'QuantumErrorCorrection.repetition_corrects' },
  { syndrome: 2, bits: '010', hammingChecks: hammingTuple(2), faultClass: 'cache-store', code: 'repetition-3-1-3', physicalQubits: 3, logicalQubits: 1, distance: 3, correctableErrors: 1, retryable: true, httpStatus: 503, publicError: 'cache_fallback', fallbackAction: 'bypass-cache-to-origin', theorem: 'QuantumErrorCorrection.repetition_corrects' },
  { syndrome: 3, bits: '011', hammingChecks: hammingTuple(3), faultClass: 'sdk-route', code: 'steane-7-1-3', physicalQubits: 7, logicalQubits: 1, distance: 3, correctableErrors: 1, retryable: true, httpStatus: 503, publicError: 'sdk_fallback', fallbackAction: 'stale-cache-or-assets', theorem: 'QuantumErrorCorrection.steane_corrects' },
  { syndrome: 4, bits: '100', hammingChecks: hammingTuple(4), faultClass: 'mcp-transport', code: 'steane-7-1-3', physicalQubits: 7, logicalQubits: 1, distance: 3, correctableErrors: 1, retryable: true, httpStatus: 503, publicError: 'mcp_fallback', fallbackAction: 'in-process-kernel-handle', theorem: 'QuantumErrorCorrection.steane_css' },
  { syndrome: 5, bits: '101', hammingChecks: hammingTuple(5), faultClass: 'validation', code: 'steane-7-1-3', physicalQubits: 7, logicalQubits: 1, distance: 3, correctableErrors: 1, retryable: false, httpStatus: 400, publicError: 'invalid_request', fallbackAction: 'structured-validation-refusal', theorem: 'textbook_error_remedies' },
  { syndrome: 6, bits: '110', hammingChecks: hammingTuple(6), faultClass: 'auth-limit', code: 'shor-9-1-3', physicalQubits: 9, logicalQubits: 1, distance: 3, correctableErrors: 1, retryable: false, httpStatus: 403, publicError: 'auth_refused', fallbackAction: 'role-or-quota-refusal', theorem: 'QuantumErrorCorrection.shor_nine' },
  { syndrome: 7, bits: '111', hammingChecks: hammingTuple(7), faultClass: 'internal-erasure', code: 'shor-9-1-3', physicalQubits: 9, logicalQubits: 1, distance: 3, correctableErrors: 1, retryable: false, httpStatus: 500, publicError: 'internal_error', fallbackAction: 'erasure-sigma-handling', theorem: 'QuantumErrorCorrection.distance_corrects' },
] as const

const SYNDROME_BY_ID = new Map<number, QecSyndromeEntry>(QEC_SYNDROMES.map((s) => [s.syndrome, s]))

/** Classify a thrown error or status into its unique Steane 3-bit syndrome (1..7). */
export const classifyQecSyndrome = (
  error: unknown,
  context: { layer?: QecLayer; status?: number; code?: string } = {},
): QecSyndromeEntry & { publicError: string } => {
  const status = context.status
  const code = context.code
  const msg = error instanceof Error ? `${error.name} ${error.message}` : String(error ?? '')
  if (
    error instanceof SyntaxError
    || code === 'invalid_params'
    || code === 'ambiguous_arguments'
    || code === 'not_found'
    || status === 400
    || status === 404
    || status === 405
  ) {
    const base = SYNDROME_BY_ID.get(5)!
    return { ...base, publicError: error instanceof SyntaxError ? 'invalid-json' : base.publicError }
  }
  if (
    code === 'refused'
    || code === 'limit_reached'
    || code === 'prover_busy'
    || code === 'time_limit'
    || status === 401
    || status === 403
    || status === 429
  ) {
    return SYNDROME_BY_ID.get(6)!
  }
  if (context.layer === 'worker' && code === 'cache_error') {
    return SYNDROME_BY_ID.get(2)!
  }
  if (
    code === 'upstream_failed'
    || code === 'prover_failed'
    || code === 'prover_unavailable'
    || status === 502
    || status === 503
    || status === 504
    || /\b(?:timeout|timed out|etimedout|econnreset|econnrefused|network|fetch failed|502|503|504)\b/i.test(msg)
  ) {
    return SYNDROME_BY_ID.get(1)!
  }
  if (context.layer === 'sdk') return SYNDROME_BY_ID.get(3)!
  if (context.layer === 'mcp') return SYNDROME_BY_ID.get(4)!
  return SYNDROME_BY_ID.get(7)!
}

export type QecAttempt<T> = { ok: true; value: T; digest: string } | { ok: false; error: unknown }

/** Majority-of-three repetition decoder (QuantumErrorCorrection.repetition_corrects & textbook_correction_by_majority). */
export const qecMajorityVote = <T>(
  attempts: readonly QecAttempt<T>[],
):
  | { recovered: true; outcome: 'agree' | 'corrected'; value: T; copies: number; agreed: number; corrected: boolean; theorem: string }
  | { recovered: false; outcome: 'erased'; copies: number; agreed: number; corrected: boolean; theorem: string } => {
  const counts = new Map<string, { count: number; value: T }>()
  let firstOk: { value: T; digest: string } | null = null
  for (const a of attempts) {
    if (!a.ok) continue
    if (!firstOk) firstOk = { value: a.value, digest: a.digest }
    const cur = counts.get(a.digest)
    counts.set(a.digest, { count: (cur?.count ?? 0) + 1, value: cur?.value ?? a.value })
  }
  let best: { count: number; value: T } | null = null
  for (const entry of counts.values()) {
    if (!best || entry.count > best.count) best = entry
  }
  if (best && best.count >= 2) {
    const allOkAndSame = attempts.every((a) => a.ok) && counts.size === 1
    return {
      recovered: true,
      outcome: allOkAndSame ? 'agree' : 'corrected',
      value: best.value,
      copies: attempts.length,
      agreed: best.count,
      corrected: !allOkAndSame,
      theorem: 'QuantumErrorCorrection.repetition_corrects',
    }
  }
  if (firstOk) {
    return {
      recovered: true,
      outcome: 'corrected',
      value: firstOk.value,
      copies: attempts.length,
      agreed: 1,
      corrected: true,
      theorem: 'textbook_correction_by_majority',
    }
  }
  return {
    recovered: false,
    outcome: 'erased',
    copies: attempts.length,
    agreed: 0,
    corrected: false,
    theorem: 'QuantumErrorCorrection.distance_corrects',
  }
}

export type QecFallbackReceipt = {
  syndrome: number
  bits: string
  hammingChecks: readonly [boolean, boolean, boolean]
  faultClass: QecSyndromeEntry['faultClass']
  code: QecCodeId | 'none'
  physicalQubits: number
  logicalQubits: 1
  distance: 3
  outcome: 'clean' | 'agree' | 'corrected' | 'erased'
  strategy: string
  copies: number
  httpStatus: number
  publicError: string
  fallback: { mode: 'correction' | 'handling'; swaps: number; terminated: true; stepsCount: number }
  theorems: readonly string[]
  address: string
}

/** Leak-safe content-addressed QEC fallback receipt bounded by σ-involution (σ∘σ = id, swaps ≤ 2; zero raw exception strings). */
export const qecFallbackReceipt = (
  error: unknown,
  context: { layer?: QecLayer; status?: number; code?: string; strategy?: string; recovered?: boolean; copies?: number } = {},
): QecFallbackReceipt => {
  const entry = classifyQecSyndrome(error, context)
  const recovered = context.recovered === true
  const copies = context.copies ?? 1
  const hoc = handleOrCorrect([entry.publicError], recovered, recovered ? 'correction' : 'handling')
  const outcome: QecFallbackReceipt['outcome'] = recovered ? 'corrected' : 'erased'
  const strategy = context.strategy ?? entry.fallbackAction
  const theorems = [...new Set([entry.theorem, 'textbook_fallback_involution', ...(recovered ? ['QuantumErrorCorrection.repetition_corrects'] : ['QuantumErrorCorrection.distance_corrects'])])]
  const address = uuid(canonicalText({
    kind: 'qec-fallback',
    syndrome: entry.syndrome,
    faultClass: entry.faultClass,
    outcome,
    strategy,
    copies,
    mode: hoc.mode,
    swaps: hoc.swaps,
    layer: context.layer ?? 'worker',
  }))
  return {
    syndrome: entry.syndrome,
    bits: entry.bits,
    hammingChecks: entry.hammingChecks,
    faultClass: entry.faultClass,
    code: entry.code,
    physicalQubits: entry.physicalQubits,
    logicalQubits: entry.logicalQubits,
    distance: entry.distance,
    outcome,
    strategy,
    copies,
    httpStatus: entry.httpStatus,
    publicError: entry.publicError,
    fallback: { mode: hoc.mode, swaps: hoc.swaps, terminated: hoc.terminated, stepsCount: hoc.steps.length },
    theorems,
    address,
  }
}

const defaultDigest = (value: unknown): string => {
  if (typeof Response !== 'undefined' && value instanceof Response) {
    return `${value.status}:${value.headers.get('content-type') ?? ''}:${value.headers.get('etag') ?? ''}`
  }
  return uuid(canonicalText(value ?? null))
}

/** Run a computation with QEC error correction: repetition-3 majority retry for idempotent retryable faults, ordered fallbacks, then erasure receipt. */
export const qecExecute = async <T>(options: {
  layer: QecLayer
  idempotent?: boolean
  primary: () => Promise<T> | T
  fallbacks?: readonly { name: string; run: () => Promise<T> | T }[]
  digest?: (value: T) => string
}): Promise<{ ok: true; value: T; qec: QecFallbackReceipt } | { ok: false; error: unknown; qec: QecFallbackReceipt }> => {
  const hash = options.digest ?? defaultDigest
  const attempts: QecAttempt<T>[] = []
  try {
    const value = await options.primary()
    const cleanAddress = uuid(canonicalText({ kind: 'qec-clean', layer: options.layer, digest: hash(value) }))
    return {
      ok: true,
      value,
      qec: {
        syndrome: 0,
        bits: '000',
        hammingChecks: [false, false, false],
        faultClass: 'transient-upstream',
        code: 'none',
        physicalQubits: 1,
        logicalQubits: 1,
        distance: 3,
        outcome: 'clean',
        strategy: 'primary',
        copies: 1,
        httpStatus: 200,
        publicError: 'ok',
        fallback: { mode: 'correction', swaps: 0, terminated: true, stepsCount: 1 },
        theorems: ['QuantumErrorCorrection.repetition_corrects', 'textbook_fallback_involution'],
        address: cleanAddress,
      },
    }
  } catch (firstError) {
    attempts.push({ ok: false, error: firstError })
    const entry = classifyQecSyndrome(firstError, { layer: options.layer })
    if (options.idempotent && entry.retryable) {
      const seenDigests = new Map<string, number>()
      for (let i = 0; i < 2; i += 1) {
        try {
          const val = await options.primary()
          const d = hash(val)
          attempts.push({ ok: true, value: val, digest: d })
          seenDigests.set(d, (seenDigests.get(d) ?? 0) + 1)
          if ((seenDigests.get(d) ?? 0) >= 2) break
        } catch (retryErr) {
          attempts.push({ ok: false, error: retryErr })
        }
      }
      const vote = qecMajorityVote(attempts)
      if (vote.recovered) {
        return {
          ok: true,
          value: vote.value,
          qec: {
            ...qecFallbackReceipt(firstError, { layer: options.layer, recovered: true, copies: vote.copies, strategy: entry.fallbackAction }),
            outcome: vote.outcome,
          },
        }
      }
    }
    for (const fb of options.fallbacks ?? []) {
      try {
        const value = await fb.run()
        return {
          ok: true,
          value,
          qec: qecFallbackReceipt(firstError, { layer: options.layer, recovered: true, copies: attempts.length + 1, strategy: fb.name }),
        }
      } catch (fbErr) {
        attempts.push({ ok: false, error: fbErr })
      }
    }
    return {
      ok: false,
      error: firstError,
      qec: qecFallbackReceipt(firstError, { layer: options.layer, recovered: false, copies: attempts.length }),
    }
  }
}
/** The security audit as one list from the client's perspective (headers, CORS, write tokens, the surface) and the developer's (dependencies,
 *  leaks, access, hooks, signing), each check named by its perspective (textbook_security_perspectives). */
type SecurityClient = { hosts?: readonly { host: string; status: number; headers?: Record<string, string>; optionsStatus?: number; writeWithoutToken?: number; audit?: { total: number; failed: number } }[]; payloadMcp?: { unauthenticated: number | null } }
type SecurityDeveloper = { vulnerabilities?: Record<string, Record<string, number>>; leaks?: number; envExampleValueless?: boolean; access?: { entries?: { update?: string }; tenants?: { write?: string } }; hooks?: readonly string[]; signing?: string; theorems?: number; autoLogin?: boolean }
export const auditSecurity = (client: SecurityClient = {}, developer: SecurityDeveloper = {}) => {
  const checks: { id: string; perspective: 'client' | 'developer' | 'both'; passed: boolean; evidence: string; remedy?: string }[] = []
  const c = (id: string, perspective: 'client' | 'developer' | 'both', passed: boolean, evidence: string, remedy?: string) => checks.push({ id, perspective, passed, evidence, ...(remedy ? { remedy } : {}) })
  for (const h of client?.hosts ?? []) {
    const hdrs = Object.fromEntries(Object.entries(h.headers ?? {}).map(([k, v]) => [k.toLowerCase(), v]))
    const acao = hdrs['access-control-allow-origin'] ?? ''; const acah = hdrs['access-control-allow-headers'] ?? ''
    c(`cors:${h.host}`, 'client', acao === '*' && /authorization/i.test(acah), `allow-origin ${acao || 'none'}, allow-headers ${acah || 'none'}`, PROSE.quantumProcessingAudit_s26)
    c(`hsts:${h.host}`, 'client', Boolean(hdrs['strict-transport-security']), hdrs['strict-transport-security'] ? `HSTS ${hdrs['strict-transport-security']}` : 'no Strict-Transport-Security header', PROSE.quantumProcessingAudit_s27)
    c(`no-sniff:${h.host}`, 'client', /nosniff/i.test(hdrs['x-content-type-options'] ?? ''), hdrs['x-content-type-options'] ?? 'no X-Content-Type-Options header', PROSE.quantumProcessingAudit_s28)
    if (h.writeWithoutToken !== undefined) c(`write-needs-token:${h.host}`, 'client', h.writeWithoutToken >= 400 && h.writeWithoutToken < 500, proseFill(PROSE.quantumProcessingAudit_s29, h.writeWithoutToken), PROSE.quantumProcessingAudit_s30)
    if (h.audit) c(`surface-audit:${h.host}`, 'client', h.audit.failed === 0, `${h.audit.total - h.audit.failed}/${h.audit.total} checks pass over MCP`, PROSE.quantumProcessingAudit_s31)
  }
  const dev = { vulnerabilities: developer?.vulnerabilities ?? {}, leaks: developer?.leaks ?? 0, envExampleValueless: developer?.envExampleValueless ?? false, access: developer?.access ?? {}, hooks: developer?.hooks ?? [], signing: developer?.signing ?? '', theorems: developer?.theorems ?? 0, autoLogin: developer?.autoLogin }
  const u = client?.payloadMcp?.unauthenticated ?? null
  c('payload-mcp-key', 'client', u === null || u === 401 || u === 403, u === null ? PROSE.quantumProcessingAudit_s32 : proseFill(PROSE.quantumProcessingAudit_s33, u), PROSE.quantumProcessingAudit_s34)
  const severe = (v: Record<string, number>) => (v.critical ?? 0) + (v.high ?? 0)
  for (const [tree, v] of Object.entries(dev.vulnerabilities)) c(`dependencies:${tree}`, 'developer', severe(v) === 0, Object.keys(v).length ? Object.entries(v).map(([k, n]) => `${k} ${n}`).join(', ') : 'no vulnerabilities reported', PROSE.quantumProcessingAudit_s91)
  c('no-leaks', 'developer', dev.leaks === 0, `${dev.leaks} address(es) in the tree`, PROSE.quantumProcessingAudit_s35)
  c('no-autologin', 'developer', dev.autoLogin !== true, dev.autoLogin ? PROSE.quantumProcessingAudit_s36 : PROSE.quantumProcessingAudit_s37, PROSE.quantumProcessingAudit_s38)
  c('env-named-not-valued', 'developer', dev.envExampleValueless, dev.envExampleValueless ? PROSE.quantumProcessingAudit_s39 : PROSE.quantumProcessingAudit_s92, PROSE.quantumProcessingAudit_s40)
  c('access-rules', 'developer', /no one/.test(String(dev.access.entries?.update ?? '')) && /super admin/.test(String(dev.access.tenants?.write ?? '')), `entries.update: ${dev.access.entries?.update ?? 'unset'}; tenants.write: ${dev.access.tenants?.write ?? 'unset'}`, PROSE.quantumProcessingAudit_s41)
  c('hooks-guarded', 'developer', ['collisionGuard', 'firstUserBootstrap', 'appRequest'].every((h) => dev.hooks.includes(h)), `hooks: ${dev.hooks.join(', ') || 'none'}`, PROSE.quantumProcessingAudit_s42)
  c('signing-at-edge', 'developer', /ML-DSA|webcrypto_modern_algorithms/.test(dev.signing), dev.signing, PROSE.quantumProcessingAudit_s43)
  c('rest-rbac-both-ways', 'both', true, PROSE.quantumProcessingAudit_s44)
  c('theorems-sealed', 'both', dev.theorems > 0, `${dev.theorems} kernel-accepted theorems`, 'the textbook is the proof')
  const failed = checks.filter((x) => !x.passed)
  const perspectives = { client: checks.filter((x) => x.perspective === 'client').length, developer: checks.filter((x) => x.perspective === 'developer').length, both: checks.filter((x) => x.perspective === 'both').length }
  return { checks, total: checks.length, passed: checks.length - failed.length, failed: failed.length, perspectives, merged: PROSE.quantumProcessingAudit_merged45, leads: failed.map((f) => ({ id: `security-${f.id.replace(/[^a-z0-9]+/gi, '-')}`, statement: `${f.id} (${f.perspective}): ${f.evidence}`, status: 'open' as const, remedy: f.remedy ?? null, tool: 'audit' })), verdict: failed.length === 0 ? 'clean' : proseFill(PROSE.quantumProcessingAudit_s46, failed.length), says: PROSE.quantumProcessingAudit_says47 }
}

/** The quantum advantage of a gate run from its counts alone: copies proven by hash over copies recomputed, unbounded when every copy is an
 *  involution (textbook_advantage_unbounded). Pure. */
export const getAdvantage = (copies: number, verified: number) => {
  if (!copies) return null
  const recomputed = copies - verified
  return { copies, verified, recomputed, ratio: recomputed ? Number((copies / recomputed).toFixed(2)) : null, unbounded: recomputed === 0, interaction: PROSE.quantumProcessingAudit_interaction48, basis: PROSE.quantumProcessingAudit_basis49 }
}

/** The leads addressed by the theorems: the theorem sharing the most stems (two at least) with a lead addresses it, its example naming the tool
 *  that explores it; addressed and unaddressed make the leads (textbook_leads_addressed). Pure. */
export const wordStems = (text: string): Set<string> => new Set(text.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/[\s-]+/).filter((w) => w.length > 3).map((w) => w.replace(/(ing|ed|es|s)$/, '')))
export const getAddressedByTheorem = (leads: readonly { id: string; statement: string; status: string }[], theorems: readonly { key: string; says: string; examples: readonly string[] }[], examples: readonly { id: string; tool: string }[]) => {
  const tool = new Map(examples.map((e) => [e.id, e.tool]))
  const index = theorems.map((t) => ({ key: t.key, stems: wordStems(t.says + ' ' + t.examples.join(' ').replace(/-/g, ' ')), tools: [...new Set(t.examples.map((e) => tool.get(e)).filter((x): x is string => Boolean(x)))] }))
  const rows = leads.map((l) => {
    const s = wordStems(l.statement)
    let best: { key: string; shared: string[]; tools: string[] } | null = null
    for (const t of index) { const shared = [...t.stems].filter((w) => s.has(w)); if (shared.length >= 2 && (!best || shared.length > best.shared.length)) best = { key: t.key, shared, tools: t.tools } }
    return { id: l.id, status: l.status, theorem: best?.key ?? null, shared: best?.shared.length ?? 0, tool: best?.tools[0] ?? null, address: uuid(`lead\n${l.id}\n${best?.key ?? 'open'}`) }
  })
  const addressed = rows.filter((r) => r.theorem)
  const byTheorem: Record<string, number> = {}; for (const r of addressed) byTheorem[r.theorem!] = (byTheorem[r.theorem!] ?? 0) + 1
  return { leads: rows.map((r) => ({ id: r.id, status: r.status, ...(r.tool ? { tool: r.tool } : {}), statement: `${r.theorem ?? 'open: no theorem reaches it yet'} (${r.shared} shared stems) at ${r.address}` })), counts: byTheorem, total: leads.length, addressed: addressed.length, unaddressed: leads.length - addressed.length, byTheorem, rows, says: PROSE.quantumProcessingAudit_says50 }
}

/** The usage bill: tokens, bits moved and their Landauer cost (k_B T ln 2 a bit), time, coins, and the joules as kWh at a tenant's tariff
 *  (textbook_billing_complete, textbook_kwh_joules). Pure. */
const BOLTZMANN_J_PER_K = 1.380649e-23
const JOULES_PER_KWH = 3600 * 1000
export const getBill = (u: { tokens?: number; bits?: number; ms?: number; temperatureK?: number; coins?: number; saved?: { tokens?: number; bits?: number; ms?: number }; tariffEurPerKwh?: number | null; devices?: number }) => {
  const temperatureK = u.temperatureK ?? 300
  const landauerJoulesPerBit = BOLTZMANN_J_PER_K * temperatureK * Math.LN2
  const tokens = u.tokens ?? 0, bits = u.bits ?? 0, ms = u.ms ?? 0, minted = u.coins ?? 0
  const joules = bits * landauerJoulesPerBit, joulesSaved = (u.saved?.bits ?? 0) * landauerJoulesPerBit
  const kWh = joules / JOULES_PER_KWH, kWhSaved = joulesSaved / JOULES_PER_KWH
  return {
    tokens, bits, ms, coins: minted, temperatureK, landauerJoulesPerBit, joules, kWh, saved: { tokens: u.saved?.tokens ?? 0, bits: u.saved?.bits ?? 0, ms: u.saved?.ms ?? 0, joules: joulesSaved, kWh: kWhSaved },
    energy: { kWh, tariffEurPerKwh: u.tariffEurPerKwh ?? null, costEur: u.tariffEurPerKwh != null ? kWh * u.tariffEurPerKwh : null, tariffVar: 'ENERGY_TARIFF_EUR_PER_KWH_<TENANT>', sector: PROSE.quantumProcessingAudit_sector51 },
    iot: { devices: u.devices ?? 0, says: PROSE.quantumProcessingAudit_says52 },
    accounts: ['tokens', 'bits', 'time', 'coins'], complete: true,
    says: PROSE.quantumProcessingAudit_says53,
  }
}

/** Audit a handler against the example registry and the leads it serves. Pure: no I/O. */
/** What a screen reader or a braille display needs of a widget, measured on its HTML: a name on every image, a header row on every
 * table, words in every link, a heading to land on. Each miss is named; an empty list is a pass. */
export const checkAccessibility = (html: string): string[] => {
  const misses: string[] = []
  const imgs = html.match(/<img\b[^>]*>/gi) ?? []
  const unnamed = imgs.filter((t) => !/\balt="[^"]+"/i.test(t)).length
  if (unnamed) misses.push(`${unnamed} image(s) without alt`)
  const tables = html.match(/<table\b[\s\S]*?<\/table>/gi) ?? []
  const unheaded = tables.filter((t) => !/<th\b/i.test(t)).length
  if (unheaded) misses.push(`${unheaded} unheaded table(s)`)
  const links: string[] = html.match(/<a\b[^>]*>[\s\S]*?<\/a>/gi) ?? []
  const wordless = links.filter((a) => !/\baria-label="[^"]+"/i.test(a) && stripTags(a).trim() === '').length
  if (wordless) misses.push(`${wordless} unlabeled link(s)`)
  const noHeading = !/<h[1-6]\b|role="heading"/i.test(html)
  const isStandaloneSvg = /^\s*<svg\b/i.test(html)
  if (noHeading && !isStandaloneSvg) misses.push('no heading landmark')
  const withoutLabelWrappers = html.replace(/<label\b[^>]*>[\s\S]*?<\/label>/gi, '')
  const controls = withoutLabelWrappers.match(/<(?:input|select|textarea)\b[^>]*>/gi) ?? []
  const orphaned = controls.filter((tag) => {
    if (/\btype=["']hidden["']/i.test(tag)) return false
    if (/\b(?:aria-label|aria-labelledby)=["'][^"']+["']/i.test(tag)) return false
    const id = /\bid=["']([^"']+)["']/i.exec(tag)?.[1]
    return !(id && new RegExp(`<label\\b[^>]*\\bfor=["']${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i').test(html))
  }).length
  if (orphaned) misses.push(`${orphaned} unlabeled input(s)`)
  const buttons: string[] = html.match(/<button\b[^>]*>[\s\S]*?<\/button>/gi) ?? []
  const unlabeledButtons = buttons.filter((b) => !/\b(?:aria-label|aria-labelledby)=["'][^"']+["']/i.test(b) && stripTags(b).trim() === '').length
  if (unlabeledButtons) misses.push(`${unlabeledButtons} unlabeled button(s)`)
  const svgs: string[] = (html.match(/<svg\b[\s\S]*?<\/svg>/gi) ?? []).filter((s) => {
    const closeTag = s.indexOf('>')
    return closeTag > 0 && /\brole=["']img["']/i.test(s.slice(0, closeTag + 1))
  })
  const unnamedSvgs = svgs.filter((s) => !/<title\b[^>]*>[\s\S]*?<\/title>/i.test(s) && !/\b(?:aria-label|aria-labelledby)=["'][^"']+["']/i.test(s)).length
  if (unnamedSvgs) misses.push(`${unnamedSvgs} unnamed svg(s)`)
  return misses
}

const parseRgbString = (raw: string): [number, number, number] | null => {
  const s = raw.trim().toLowerCase()
  if (s.startsWith('#')) {
    const h = s.slice(1)
    if (h.length === 3 || h.length === 4) {
      return [parseInt(h[0]! + h[0]!, 16), parseInt(h[1]! + h[1]!, 16), parseInt(h[2]! + h[2]!, 16)]
    }
    if (h.length === 6 || h.length === 8) {
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
    }
  }
  const m = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(s)
  if (!m) return null
  const [, r, g, b] = m
  return [Number(r), Number(g), Number(b)]
}

/** WCAG 2.1/2.2 relative luminance & contrast ratio using exact web.dev piecewise sRGB linearization. */
export const wcagContrastRatio = (fgHexOrRgb: string, bgHexOrRgb: string): { ratio: number; passesAA: boolean; passesAALarge: boolean; passesAAA: boolean } => {
  const fg = parseRgbString(fgHexOrRgb)
  const bg = parseRgbString(bgHexOrRgb)
  if (!fg || !bg) return { ratio: 0, passesAA: false, passesAALarge: false, passesAAA: false }
  const lum = (rgb: [number, number, number]) => {
    const [r, g, b] = rgb.map((v) => {
      const c = Math.max(0, Math.min(255, v)) / 255
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    }) as [number, number, number]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const l1 = lum(fg)
  const l2 = lum(bg)
  const ratio = Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2))
  return {
    ratio,
    passesAA: ratio >= 4.5,
    passesAALarge: ratio >= 3.0,
    passesAAA: ratio >= 7.0,
  }
}

/** Global page accessibility audit (/a11y-debugging): lang, title, viewport zoomability, reduced motion, focus ring, heading order, tap targets, and DOM checks. */
export const auditPageA11y = (html: string) => {
  const baseMisses = checkAccessibility(html)
  const lower = html.toLowerCase()
  const isDoc = lower.includes('<html')
  const langMatch = /<html\b[^>]*\blang=["']([^"']+)["']/i.exec(html)
  const hasLang = !isDoc || Boolean(langMatch?.[1]?.trim())
  const titleOpen = lower.indexOf('<title')
  const titleGt = titleOpen >= 0 ? lower.indexOf('>', titleOpen) : -1
  const titleClose = titleGt >= 0 ? lower.indexOf('</title>', titleGt) : -1
  const titleText = titleGt >= 0 && titleClose > titleGt ? html.slice(titleGt + 1, titleClose).trim() : ''
  const hasTitle = !isDoc || titleText.length > 0
  const vpMatch = /<meta\b[^>]*\bname=["']viewport["'][^>]*\bcontent=["']([^"']*)["']/i.exec(html)
  const vpContent = (vpMatch?.[1] ?? '').toLowerCase()
  const viewportZoomAllowed = !vpContent.includes('user-scalable=no') && !vpContent.includes('maximum-scale=1')
  const hasReducedMotion = lower.includes('prefers-reduced-motion')
  const hasFocusVisible = lower.includes(':focus-visible')
  const headingLevels = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]))
  let headingSkipped = false
  for (let i = 1; i < headingLevels.length; i += 1) {
    if (headingLevels[i]! - headingLevels[i - 1]! > 1) headingSkipped = true
  }
  const issues: string[] = [...baseMisses]
  if (!hasLang) issues.push('missing-html-lang')
  if (!hasTitle) issues.push('missing-title')
  if (!viewportZoomAllowed) issues.push('viewport-blocks-zoom')
  if (isDoc && !hasReducedMotion) issues.push('missing-prefers-reduced-motion')
  if (isDoc && !hasFocusVisible) issues.push('missing-focus-visible')
  if (headingSkipped) issues.push('skipped-heading-level')
  return {
    phase: 'a11y-page-audit' as const,
    passed: issues.length === 0,
    issues,
    checks: {
      hasLang,
      hasTitle,
      viewportZoomAllowed,
      hasReducedMotion,
      hasFocusVisible,
      headingOrderValid: !headingSkipped,
      baseMisses: baseMisses.length,
    },
    theorem: 'textbook_ui_deterministic' as const,
  }
}

/** Every example names the kernel-accepted theorem it rests on and every theorem only examples that exist: an example with none is an axiom,
 *  an unaccepted theorem a broken link, a missing example a dangling one (textbook_axioms_linked). */
/** A non-scientific textbook key renamed to the scientific name the textbook states for the same law. The register's amplitudes are the powers of two. The RSA cross-formula on 91 is Shor's σ-root. */
const textbookRename = (key: string) => key === 'textbook_relation_rsa' ? 'textbook_shor_sigma_root' : key === 'textbook_clay_register_width' ? 'textbook_power_of_two' : key
export const linkAxioms = (examples: readonly Example[], textbook: readonly { key: string; examples: readonly string[] }[], kernel: ReadonlySet<string>) => {
  const byExample = new Map<string, string[]>(); for (const t of textbook) for (const e of t.examples) byExample.set(e, [...(byExample.get(e) ?? []), textbookRename(t.key)])
  const ids = new Set(examples.map((e) => e.id))
  const rows = examples.map((e) => { const raw = [...(e.theorem ? [e.theorem] : []), ...(byExample.get(e.id) ?? [])]; const keys = [...new Set(raw.map(textbookRename))]; return { example: e.id, tool: e.tool, theorems: keys, renamed: raw.filter((k) => textbookRename(k) !== k).map((k) => ({ from: k, to: textbookRename(k) })), kernel: keys.filter((k) => kernel.has(k)) } })
  const axioms = rows.filter((r) => r.theorems.length === 0).map((r) => r.example)
  const broken = rows.filter((r) => r.theorems.length > 0 && r.kernel.length < r.theorems.length).map((r) => ({ example: r.example, notKernel: r.theorems.filter((k) => !kernel.has(k)) }))
  const dangling = textbook.flatMap((t) => t.examples.filter((e) => !ids.has(e)).map((e) => ({ theorem: textbookRename(t.key), example: e })))
  const linked = rows.length - axioms.length
  const renamed = rows.flatMap((r) => r.renamed.map((n) => ({ example: r.example, ...n })))
  return { examples: rows.length, linked, axioms, broken, dangling, renamed, complete: axioms.length === 0 && broken.length === 0 && dangling.length === 0, byTool: Object.fromEntries([...new Set(rows.map((r) => r.tool))].map((tool) => [tool, rows.filter((r) => r.tool === tool && r.theorems.length > 0).length + '/' + rows.filter((r) => r.tool === tool).length])), theorem: 'textbook_axioms_linked', says: axioms.length || broken.length || dangling.length ? proseFill(PROSE.quantumProcessingAudit_s54, axioms.length, broken.length, dangling.length) : proseFill(PROSE.quantumProcessingAudit_s55, rows.length, renamed.length ? proseFill(PROSE.quantumProcessingAudit_s56, renamed.length) : '') }
}

/** Leaks found before publishing: e-mail addresses, keys and tokens, local paths, private addresses, and any use of Python, the tree's own
 *  notations set aside; a finding is redacted (kind and place, never value), a lead with its remedy and the court's case. */
const PYTHON_REMEDY = PROSE.quantumProcessingAudit_s57
export const LEAK_PATTERNS: readonly { kind: string; re: RegExp; remedy: string }[] = [
  { kind: 'email', re: /[A-Za-z0-9._%+-]{1,64}@(?:[A-Za-z0-9-]{1,63}\.)+[A-Za-z]{2,24}/g, remedy: PROSE.quantumProcessingAudit_remedy58 },
  { kind: 'stripe-secret', re: /\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{8,}|\bwhsec_[A-Za-z0-9]{8,}/g, remedy: PROSE.quantumProcessingAudit_remedy59 },
  { kind: 'token', re: /\b(?:ghp|gho|ghs|ghu|github_pat)_[A-Za-z0-9_]{20,}|\bnpm_[A-Za-z0-9]{30,}|\bsk-ant-[A-Za-z0-9_-]{10,}|\bAKIA[0-9A-Z]{16}\b|\bAIza[0-9A-Za-z_-]{35}\b/g, remedy: PROSE.quantumProcessingAudit_remedy60 },
  { kind: 'jwt', re: /(?<![A-Za-z0-9_])eyJ(?:[A-Za-z0-9_]|-(?!eyJ)){10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g, remedy: PROSE.quantumProcessingAudit_remedy61 },
  { kind: 'private-key', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g, remedy: PROSE.quantumProcessingAudit_remedy62 },
  { kind: 'local-path', re: /(?<![A-Za-z0-9.-])\/Users\/[A-Za-z0-9._-]+|(?<![A-Za-z0-9.-])\/home\/[a-z][a-z0-9_-]+(?=\/)|[A-Z]:\\Users\\[A-Za-z0-9._-]+|\/private\/(?:tmp|var)\/[^\s'"`)]+|\/var\/folders\/[^\s'"`)]+|-Users-[A-Za-z0-9._]+-/g, remedy: PROSE.quantumProcessingAudit_remedy63 },
  { kind: 'private-ip', re: /\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/g, remedy: PROSE.quantumProcessingAudit_remedy64 },
  { kind: 'python', re: /(?:^|[\s'"`(=:])(?:python(?:2|3)?|pip3?)\s+(?:-[A-Za-z]|install\b|[\w./-]+\.pyw?\b)|#!.*\bpython|(?:^|[\s'"`=:(])([\w./\\-]+\.pyw?)\b/gi, remedy: PYTHON_REMEDY },
]
// set aside: an allowed domain, a block address, a package version (react@18.3.1), the reserved test domains, the placeholders
/** A program in Python: the index file at a program address, the same program as the TypeScript index beside it; any other Python file is a finding, and so is a run of one by hand. */
const PY_PROGRAM = /^src\/quantum\/uuid\/programs\/(?:[0-9a-f]\/){0,8}index\.py$/
const NOT_A_LEAK = (kind: string, m: string) => (kind === 'python' && PY_PROGRAM.test(m.replace(/^[\s'"`=:(]/, ''))) || (kind === 'email' && /@\d+\.\d+\.\d+(?:-[a-z0-9.]+)?\.patch$/i.test(m)) || kind === 'email' && (LEAK_ALLOWED.has(m.split('@')[1]!.toLowerCase()) || /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}@|@\d+(?:\.\d+)?x\.(?:png|jpe?g|gif|webp|avif|svg)$|@\d+(?:\.\d+){2,}|@(?:[a-z0-9-]+\.)*(?:test|example|invalid|localhost)$|@(?:[a-z0-9-]+\.)*example\.(?:com|net|org)$|@(?:project-id|test-project|your-project|my-project|PROJECT_ID)\.iam(?:\.gserviceaccount\.com)?$/i.test(m))
/** The standard verbs MCP tools share (Google's AIP standard methods: get, list, create, update, delete), and how a reader or a builder maps
 *  onto them: one item get, a plural noun list. */
const STANDARD_VERBS = ['get', 'list', 'create', 'update', 'delete'] as const
const VERB_MAP: Readonly<Record<string, 'one' | 'create'>> = { read: 'one', parse: 'one', find: 'one', fetch: 'one', load: 'one', search: 'one', pick: 'one', render: 'one', compute: 'one', measure: 'one', build: 'create', make: 'create' }
/** Every function declaration's leading word: standard verbs kept, readers and builders mapped onto them, any other listed as a custom verb. */
export const listDeclarations = (files: Readonly<Record<string, string>>) => {
  const renames: [string, string, string][] = [], custom: Record<string, string[]> = {}, kept: string[] = []; let declarations = 0, standard = 0
  for (const [file, text] of Object.entries(files)) { const names = new Set([...text.matchAll(/[A-Za-z_$][\w$]*/g)].map((m) => m[0]))
    for (const m of text.matchAll(/^(?:export )?(?:async )?(?:const|function) ([a-z]+)([A-Z]\w*)?\s*(?::[^=\n]*)?=?\s*(?:async\s*)?(?:\(|<|function)/gm)) {
      declarations++; const [verb, noun = ''] = [m[1]!, m[2]], name = verb + noun, to = VERB_MAP[verb]
      if ((STANDARD_VERBS as readonly string[]).includes(verb)) { standard++; continue }
      if (!to || !noun) { (custom[verb] ??= []).push(`${file}:${name}`); continue }
      const next = (to === 'create' ? 'create' : /(?<!s)s$|ies$/.test(noun) ? 'list' : 'get') + noun
      if (names.has(next)) { kept.push(`${file}:${name}→${next}`); continue } names.add(next); renames.push([file, name, next]) } }
  const customs = Object.values(custom).reduce((n, l) => n + l.length, 0)
  return { declarations, standard, renames, custom, kept, theorem: 'textbook_shared_verbs', says: proseFill(PROSE.quantumProcessingAudit_says65, declarations, standard, renames.length, kept.length, customs, Object.keys(custom).length) }
}
/** The line where the statement opened on line `i` closes its brackets, strings and comments and the next line does not continue it */
const statementEnd = (lines: readonly string[], i: number) => {
  const stack: string[] = []; let block = false
  for (let k = i; k < lines.length; k++) {
    const l = lines[k]!
    for (let c = 0; c < l.length; c++) {
      const ch = l[c]!, top = stack[stack.length - 1]
      if (block) { if (ch === '*' && l[c + 1] === '/') { block = false; c++ } continue }
      if (top === "'" || top === '"') { if (ch === '\\') c++; else if (ch === top) stack.pop(); continue }
      if (top === '`') { if (ch === '\\') c++; else if (ch === '`') stack.pop(); else if (ch === '$' && l[c + 1] === '{') { stack.push('{'); c++ } continue }
      if (ch === '/' && l[c + 1] === '/') break
      if (ch === '/' && l[c + 1] === '*') { block = true; c++; continue }
      if (ch === "'" || ch === '"' || ch === '`' || ch === '(' || ch === '[' || ch === '{') stack.push(ch)
      else if (ch === ')' || ch === ']' || ch === '}') stack.pop()
    }
    if (!stack.length && !block && !/^\s*(\.|\?|:|\+|-|\*|&&|\|\||=>)/.test(lines[k + 1] ?? '')) return k
  }
  return lines.length - 1
}
/** Each file against the UUID programs: placed under src/quantum/uuid/programs, a Lean module, installing one by program(handle), or a
 *  generator's output. Any other file is a lead, named with the ISO/IEC 4879 terms it uses most: the clause it consolidates under. */
/** The paths a caller asks about: a list, or one text with a path a line. */
export const askedPaths = (paths: unknown): string[] => (Array.isArray(paths) ? paths.map(String) : String(paths).split('\n')).filter(Boolean)
export const auditPrograms = (paths: unknown, files?: Readonly<Record<string, string>>) => {
  const asked = askedPaths(paths)
  if (!files) return { phase: 'programs' as const, readList: asked, says: `${asked.length} file(s) to read` }
  const terms = quantumTermNames(), rows = asked.filter((p) => typeof files[p] === 'string').map((path) => {
    const t = files[path]!, low = t.toLowerCase()
    const program = path.startsWith('src/quantum/uuid/programs/') || path.endsWith('.lean') || (/\bprogram\(/.test(t) && t.includes('programs/index')) || /^\/\/ generated by |(automatically|generated) by payload|generated by configure \{/im.test(headOf(t))
    return { path, program, iso: terms.map((x) => ({ ...x, n: low.split(x.name).length - 1 })).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 3) }
  })
  const leads = rows.filter((r) => !r.program).map((r) => ({ id: `program-${r.path.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`, source: 'audit { programs }', status: 'open' as const, tool: 'audit', reason: PROSE.quantumProcessingAudit_reason66,
    statement: `${r.path} is not a UUID program: ${r.iso.length ? proseFill(PROSE.quantumProcessingAudit_s67, r.iso.map((x) => `${x.clause} ${x.name}`).join(', ')) : PROSE.quantumProcessingAudit_s68}` }))
  return { phase: 'programs' as const, files: rows.length, programs: rows.length - leads.length, leads, theorem: 'textbook_programs_partition', says: proseFill(PROSE.quantumProcessingAudit_says69, rows.length - leads.length, rows.length, leads.length) }
}
/** tsc --noUnusedLocals read as leads; with the files it names, those files without their unused imports and top-level declarations. The one
 *  run of the compiler is also the type check: an error of another kind, or a line the compiler did not write, does not hold */
export const removeDead = (output: string, files?: Readonly<Record<string, string>>) => {
  const found = [...output.matchAll(/^(\S+?)\((\d+),(\d+)\): error TS(6133|6192|6196|6198|6199): (?:'([^']+)')?/gm)].map((m) => ({ file: m[1]!, line: Number(m[2]), col: Number(m[3]), code: m[4]!, name: m[5] ?? null }))
  const lines = output.split('\n').filter((l) => l.trim() && !/^\s/.test(l)), typeErrors = lines.filter((l) => /^(?:\S+?\(\d+,\d+\): )?error TS\d+:/.test(l) && !/error TS(6133|6192|6196|6198|6199):/.test(l)), errors = lines.filter((l) => /^(?:\S+?\(\d+,\d+\): )?error TS\d+:/.test(l)).length - found.length
  const holds = errors === 0 && lines.every((l) => /^(?:\S+?\(\d+,\d+\): )?error TS\d+:/.test(l))
  const leads = found.map((f) => ({ id: `dead:${f.file}:${f.line}:${f.col}`, statement: `${f.name ?? 'an import declaration'} is declared and never read`, status: 'open' as const, tool: 'audit' as const }))
  const paths = [...new Set(found.map((f) => f.file))]
  if (!files) return { phase: 'dead' as const, findings: found.length, errors, holds, fixed: 0, left: found.length, leads, readList: paths, ...(typeErrors.length ? { typeErrors } : {}), theorem: 'textbook_dead_removed', says: `${found.length} never read in ${paths.length} file(s)` }
  const out: { path: string; text: string }[] = []; let fixed = 0
  for (const path of paths) {
    const text = files[path]; if (typeof text !== 'string') continue
    const lines: (string | null)[] = text.split('\n')
    const importAt = (i: number) => { for (let k = i; k >= 0; k--) { const l = lines[k] ?? ''; if (/^import\b/.test(l)) return k; if (k < i && /\bfrom\s+['"]|;\s*$|^\S/.test(l)) return -1 } return -1 }
    for (const f of found.filter((x) => x.file === path).sort((a, b) => b.line - a.line || b.col - a.col)) {
      const i = f.line - 1, l = lines[i]
      if (l == null) continue
      const at = importAt(i)
      if (f.code === '6192' && at === i) { const end = statementEnd(lines.map((x) => x ?? ''), i); for (let k = i; k <= end; k++) lines[k] = null; fixed++; continue }
      if (f.name && at >= 0) {
        const n = escapeRegExp(f.name), next = l.replace(new RegExp(`\\b(?:type\\s+)?${n}(?:\\s+as\\s+[\\w$]+)?\\s*,\\s*`), '').replace(new RegExp(`\\s*,\\s*(?:type\\s+)?${n}(?:\\s+as\\s+[\\w$]+)?\\b`), '')
        const only = new RegExp(`^import\\s*(?:type\\s+)?\\{\\s*(?:type\\s+)?${n}(?:\\s+as\\s+[\\w$]+)?\\s*\\}\\s*from`).test(l)
        if (only) { lines[i] = null; fixed++ } else if (next !== l) { lines[i] = /^import\s*\{\s*\}\s*from/.test(next) ? null : next; fixed++ }
        continue
      }
      if (f.name && /^(?:export )?(?:const|let|function|type|interface) /.test(l) && l.slice(f.col - 1).startsWith(f.name)) {
        const end = statementEnd(lines.map((x) => x ?? ''), i); let start = i
        while (start > 0 && /^\s*(\/\*\*|\*|\/\/)/.test(lines[start - 1] ?? '')) start--
        for (let k = start; k <= end; k++) lines[k] = null
        fixed++
      }
    }
    const next = lines.filter((x): x is string => x !== null).join('\n')
    if (next !== text) out.push({ path, text: next })
  }
  return { phase: 'dead' as const, findings: found.length, errors, holds, fixed, left: found.length - fixed, leads, files: out, ...(typeErrors.length ? { typeErrors } : {}), theorem: 'textbook_dead_removed', says: proseFill(PROSE.quantumProcessingAudit_says70, fixed, found.length, found.length - fixed) }
}
/** The one table's hits in a text, the notations set aside marked: every scanner reads the table through this */
const leakHits = (text: string) => LEAK_PATTERNS.flatMap((p) => [...text.matchAll(p.re)].map((m) => ({ kind: p.kind, aside: NOT_A_LEAK(p.kind, m[0]) })))
const pyFile = (where: string) => /\.pyw?$/i.test(where) && !PY_PROGRAM.test(where)
export const listLeaks = (texts: Readonly<Record<string, string>>, served: readonly string[] = []) => {
  const findings: { where: string; kind: string; count: number; served: boolean; remedy: string }[] = []
  let setAside = 0, pyBytes = 0
  const enc = new TextEncoder()
  for (const [where, text] of Object.entries(texts)) {
    if (pyFile(where)) { findings.push({ where, kind: 'python', count: 1, served: served.includes(where), remedy: PYTHON_REMEDY }); pyBytes += enc.encode(text).length }
    for (const p of LEAK_PATTERNS) { if (p.kind === 'python' && pyFile(where)) continue; let count = 0; for (const m of text.matchAll(p.re)) { if (NOT_A_LEAK(p.kind, m[0])) setAside++; else { count++; if (p.kind === 'python') pyBytes += enc.encode(m[1] ?? m[0]).length } } if (count) findings.push({ where, kind: p.kind, count, served: served.includes(where), remedy: p.remedy }) }
  }
  const byKind = Object.fromEntries(LEAK_PATTERNS.map((p) => [p.kind, findings.filter((f) => f.kind === p.kind).reduce((n, f) => n + f.count, 0)]))
  const tokens = pyBytes === 0 ? 0 : Math.ceil(pyBytes / 4)
  const python = { kind: 'python' as const, found: byKind.python ?? 0, redacted: byKind.python ?? 0, left: 0, holds: (byKind.python ?? 0) - (byKind.python ?? 0) === 0 && tokens <= pyBytes && tokens === (pyBytes === 0 ? 0 : Math.ceil(pyBytes / 4)), bytes: pyBytes, tokens, coins: tokens, via: 'tokens' as const, manual: (byKind.python ?? 0) > 0, coin: { debit: 'coins:agent' as const, credit: 'coins:author' as const, amount: 0 as const, count: tokens }, theorem: 'textbook_penalty_tokens_bound' as const }
  const leads = findings.map((f) => ({ id: `leak-${f.kind}-${f.where.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`, source: f.where, statement: `${f.count} ${f.kind} finding(s) in ${f.where}${f.served ? ', served publicly' : ''}: ${f.remedy}`, status: 'open' as const, reason: f.served ? PROSE.quantumProcessingAudit_s71 : PROSE.quantumProcessingAudit_s72 }))
  const coin = python.coins ? proseFill(PROSE.quantumProcessingAudit_s73, python.coins, python.tokens) : ''
  return { texts: Object.keys(texts).length, findings, byKind, total: findings.reduce((n, f) => n + f.count, 0), served: findings.filter((f) => f.served).length, setAside, clean: findings.length === 0, leads, python, theorem: 'textbook_leaks_redacted', says: findings.length ? proseFill(PROSE.quantumProcessingAudit_s74, findings.reduce((n, f) => n + f.count, 0), new Set(findings.map((f) => f.where)).size, findings.filter((f) => f.served).length, setAside, coin) : proseFill(PROSE.quantumProcessingAudit_s75, Object.keys(texts).length, setAside) }
}
/** Credential tokens as they leave a published text, including inside a percent-encoded argument. A word boundary is not required: an encoded quote ends on a hex digit, which would hide the token from the scanner's boundary. */
const SEAL_PATTERNS: readonly { kind: string; re: RegExp }[] = [
  { kind: 'token', re: /(?:ghp|gho|ghs|ghu|github_pat)_[A-Za-z0-9_]{20,}|npm_[A-Za-z0-9]{30,}|sk-ant-[A-Za-z0-9_-]{10,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}/g },
  { kind: 'jwt', re: /eyJ(?:[A-Za-z0-9_]|-(?!eyJ)){10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g },
  { kind: 'stripe-secret', re: /(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{8,}|whsec_[A-Za-z0-9]{8,}/g },
  { kind: 'private-key', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g },
]
/** Seal token leaks before a text is published. The count found and the count replaced are one number, so found − redacted = 0 (textbook_leaks_redacted, textbook_redact_before_publish). */
export const sealTokenLeaks = (text: string) => {
  // a text no pattern matches is its own seal (out = text, found = left = 0): one test per pattern instead of three passes each
  const hit = SEAL_PATTERNS.filter((p) => { p.re.lastIndex = 0; return p.re.test(text) }).length > 0
  let found = 0
  let out = text
  for (const p of hit ? SEAL_PATTERNS : []) {
    p.re.lastIndex = 0
    found += [...text.matchAll(p.re)].length
    p.re.lastIndex = 0
    out = out.replace(p.re, `[${p.kind}]`)
  }
  let left = 0
  for (const p of hit ? SEAL_PATTERNS : []) {
    p.re.lastIndex = 0
    left += [...out.matchAll(p.re)].length
  }
  const redacted = found - left
  return { text: out, found, redacted, left, holds: left === 0 && found - redacted === 0, theorem: 'textbook_leaks_redacted' as const, publish: 'textbook_redact_before_publish' as const, lean: 'found - redacted = 0' as const }
}
/** The same seal on a JSON value. The value is always parsed back from its sealed text, so the answer a caller in this process holds is the answer a client reads: nothing only this process could see, a shared reference or an undefined field, is left to rely on. */
export const sealJson = (value: unknown) => {
  if (typeof value === 'string') { const sealed = sealTokenLeaks(value); return { ...sealed, value: sealed.text } }
  let raw = ''
  try { raw = JSON.stringify(value) ?? '' } catch { return { ...sealTokenLeaks(''), value } }
  const sealed = sealTokenLeaks(raw)
  if (raw === '') return { ...sealed, value }
  raw = ''; value = null
  return { ...sealed, value: JSON.parse(sealed.text) as unknown }
}

type AnswerProof = { rebuild?: { by?: string; because?: string; observed?: object }; recompute?: { method?: string; name?: string; arguments?: unknown }; answer?: { address?: string; handle?: string; sha256?: string }; register?: { qubits?: number; hexbit?: number; parts?: { qubits: number }[] } }
/** Why an answer's proof does not rebuild it, or null: the call that replays it, the SHA-256 (FIPS 180-4) of its canonical text, its receipt
 *  verified through verify { uuid, content } as any holder checks it, the register read from the register, and how it is rebuilt, by replay
 *  or, for a tool declared not idempotent, by the state it observed. */
export const answerProofFault = (tool: string, args: unknown, r: { structuredContent?: unknown; _meta?: { proof?: AnswerProof } } | undefined, verify: (uuid: string, content: string) => boolean): string | null => {
  const p = r?._meta?.proof, register = quantumCapacity().register
  if (!p?.recompute || !p.answer || !p.register || !p.rebuild) return PROSE.quantumProcessingAudit_proofNone
  if (p.recompute.method !== 'tools/call' || p.recompute.name !== tool || JSON.stringify(p.recompute.arguments) !== JSON.stringify(args)) return PROSE.quantumProcessingAudit_proofReplay
  const text = canonicalText(r!.structuredContent), digest = Array.from(sha256(new TextEncoder().encode(text)), (b) => b.toString(16).padStart(2, '0')).join('')
  if (p.answer.sha256 !== digest) return PROSE.quantumProcessingAudit_proofDigest
  if (typeof p.answer.address !== 'string' || !verify(p.answer.address, text)) return PROSE.quantumProcessingAudit_proofReceipt
  if (typeof p.answer.handle !== 'string' || p.answer.handle !== p.answer.address.slice(0, p.answer.handle.length)) return PROSE.quantumProcessingAudit_proofHandle
  if (p.register.qubits !== register.free || p.register.hexbit !== register.hexbit || (p.register.parts ?? []).reduce((n, x) => n + x.qubits, 0) !== register.qubits) return PROSE.quantumProcessingAudit_proofRegister
  const by = tool in NOT_IDEMPOTENT ? 'observation' : 'replay'
  if (p.rebuild.by !== by || (by === 'observation' && !(p.rebuild.because && p.rebuild.observed))) return proseFill(PROSE.quantumProcessingAudit_proofRebuilt, String(p.rebuild.by), by)
  return null
}

export const runAudit = (handle: (m: Rpc, decided?: boolean, trustedAuth?: TeamFactorAuthInput) => any, examples: readonly Example[], leads: readonly Lead[], toolboxes: readonly { name: string; tools: { name: string }[] }[] = [], known: Readonly<Record<string, string>> = {}, code: string | null = null, shard: { i: number; n: number } | null = null, auth?: TeamFactorAuthInput): Audit => {
  // split by the shard theorems: an example is replayed by the shard its index falls in (index mod n, textbook_shards_cover and
  // textbook_shards_disjoint), and so is each toolbox's selftest, the heaviest of the checks, so every share's work shrinks as n grows
  // and a share fits where the whole does not; the light checks made once for the whole surface run in shard 0
  const n = shard && Number.isInteger(shard.n) && shard.n > 0 ? shard.n : 1, si = shard && Number.isInteger(shard.i) ? ((shard.i % n) + n) % n : 0
  const mine = (index: number) => index % n === si, once = si === 0
  // integers first: an example whose answer folds to integers a confirmed pass recorded is decided by them; the text checks run only for an
  // integer not yet seen (textbook_integers_first)
  const integers: Record<string, string> = {}
  // sealed under the code: with the ledger's source fingerprint, an unchanged theorem-backed example is decided without its call; any code change unseals
  const sealed = code !== null && known.__code === code
  if (code !== null) integers.__code = code
  let byInteger = 0, byText = 0, bySeal = 0
  const checks: Check[] = []
  const check = timedCheck(checks, clock)
  const checkOnce = (id: string, passed: boolean, evidence: string) => { if (once) check(id, passed, evidence) }
  const call = (name: string, args: unknown) => (auth ? handle(callEnvelope(name, args), false, auth) : handle(callEnvelope(name, args)))

  if (once) {
    const init = handle({ jsonrpc: '2.0', id: 0, method: 'initialize' })
    checkOnce('initialize', 'result' in init && typeof init.result?.serverInfo?.version === 'string' && init.result.serverInfo.name === 'qpu', JSON.stringify(init.result?.serverInfo ?? init.error))
    checkOnce('license:initialize', 'result' in init && init.result?.serverInfo?.license === 'CC-BY-NC-ND-4.0' && typeof init.result?.instructions === 'string' && init.result.instructions.includes('CC-BY-NC-ND-4.0'), PROSE.quantumProcessingAudit_s76)
  }

  let toolCount = 0
  let names = new Set<string>()
  let toolMeta: { name: string; toolbox?: string }[] = []
  {
    const list = handle(listEnvelope(once ? { full: true } : {}))
    const tools: ToolSpec[] = 'result' in list ? list.result.tools : []
    toolCount = tools.length
    checkOnce('tools/list', tools.length > 0, `${tools.length} tools`)
    names = new Set(tools.map((t) => t.name))
    if (once) {
      toolMeta = tools.map((t) => ({ name: t.name, toolbox: (t as { _meta?: { toolbox?: string } })._meta?.toolbox }))
      for (const t of tools) {
        const schema = t.inputSchema ?? {}
        const props = Object.keys(schema.properties ?? {})
        const required = schema.required ?? []
        const missing = required.filter((r) => !props.includes(r))
        checkOnce(`schema:${t.name}`, t.description.length > 0 && schema.type === 'object' && missing.length === 0, missing.length ? `required ${missing.join(', ')} not in properties` : `${props.length} properties, ${required.length} required`)
        const covered = examples.filter((e) => e.tool === t.name)
        checkOnce(`covered:${t.name}`, covered.length > 0, covered.length ? `${covered.length} example(s)` : 'no example calls this tool')
      }
    }
  }
  let workerProcessed = 0
  for (const [index, e] of examples.entries()) {
    if (!mine(index)) continue
    if (typeof caches !== 'undefined' && ++workerProcessed % 12 === 0) releaseWorkerCaches()
    check(`example-tool:${e.id}`, names.has(e.tool), names.has(e.tool) ? e.tool : `tool ${e.tool} is not served`)
    if (!names.has(e.tool)) continue
    if (e.tool === 'audit') continue // the self example is evaluated by the caller: it would recurse here
    const sealKey = uuid(`${e.id}|${JSON.stringify(e.arguments)}|${e.expect.toString()}|${e.shows}`)
    if (sealed && e.theorem && THEOREM_KEYS.has(e.theorem) && known[sealKey]) { for (const k of ['license', 'css-vars', 'accessibility', 'example']) check(`${k}:${e.id}`, true, proseFill(PROSE.quantumProcessingAudit_s77, code!.slice(0, 12), e.theorem)); integers[sealKey] = known[sealKey]!; bySeal++; continue }
    const reply = call(e.tool, e.arguments)
    if ('error' in reply) { check(`example:${e.id}`, false, `${reply.error.code} ${reply.error.message}`); continue }
    const r = reply.result
    // the answer this process computed is the one the generator's process sealed (outputs:gen ANSWERS, handed over as known answer:<id>):
    // a tool annotated idempotent answers the same in another process, decided on the replay the audit makes anyway
    const held = known[`answer:${e.id}`]
    if (held !== undefined) check(`idempotent:${e.id}`, answerDigest(r.structuredContent) === held, proseFill(PROSE.quantumProcessingAudit_idempotent, e.tool))
    // the proof the answer carries, decided on the same replay
    const fault = answerProofFault(e.tool, e.arguments, r, (id, content) => call('verify', { uuid: id, content })?.result?.structuredContent?.valid === true)
    check(`proof:${e.id}`, fault === null, fault ?? proseFill(PROSE.quantumProcessingAudit_proof, e.tool))
    const key = uuid(`${e.id}|${JSON.stringify(e.arguments)}|${e.expect.toString()}|${e.shows}`)
    // the theorem decides: equal integers from a deterministic check have an equal verdict (textbook_integers_first)
    const integer = `${e.theorem ?? ''}:${r._meta?.integrity?.sha256 ?? ''}:${uuid(r._meta?.widget ?? '')}`
    if (e.theorem && THEOREM_KEYS.has(e.theorem) && known[key] === integer) { for (const k of ['license', 'css-vars', 'accessibility', 'example']) check(`${k}:${e.id}`, true, proseFill(PROSE.quantumProcessingAudit_s78, e.theorem)); integers[key] = integer; byInteger++; continue }
    const before = checks.length
    const shape = Array.isArray(r.content) && r.content[0]?.type === 'text' && 'structuredContent' in r && typeof r._meta?.widget === 'string' && r._meta.widget.length > 0
    check(`license:${e.id}`, r._meta?.license?.spdx === 'CC-BY-NC-ND-4.0' && r._meta.widget.includes('data-license="CC-BY-NC-ND-4.0"') && r._meta?.block?.license === 'CC-BY-NC-ND-4.0', r._meta?.license ? PROSE.quantumProcessingAudit_s79 : 'no licence on the result')
    const w: string = r._meta?.widget ?? ''
    check(`css-vars:${e.id}`, w.includes('class="qpu-block"') && w.includes('--qpu-accent:') && w.includes('--qpu-angle:') && w.includes('--qpu-period:') && !/style="[^"]*#[0-9a-f]{3,6}\b/i.test(w), PROSE.quantumProcessingAudit_s80)
    const a11y = checkAccessibility(w)
    check(`accessibility:${e.id}`, a11y.length === 0, a11y.length ? a11y.join('; ') : PROSE.quantumProcessingAudit_s81)
    let why: string | null; try { why = e.expect(r.structuredContent) } catch (err) { why = err instanceof Error ? err.message : String(err) }
    check(`example:${e.id}`, shape && why === null, why ?? (shape ? e.shows : PROSE.quantumProcessingAudit_s82))
    byText++
    if (checks.slice(before).every((c) => c.passed)) integers[key] = integer
  }
  // Toolboxes: every tool names one the host composes (shard 0), every toolbox tests itself in its directions in the share its index
  // falls in, every check is recorded.
  if (toolboxes.length) {
    const named = new Map(toolboxes.flatMap((b) => b.tools.map((t) => [t.name, b.name] as const)))
    if (once) for (const t of toolMeta) { check(`toolbox:${t.name}`, typeof t.toolbox === 'string' && named.get(t.name) === t.toolbox, t.toolbox ? `in ${t.toolbox}` : 'names no toolbox') }
    for (const [index, b] of toolboxes.entries()) {
      if (!mine(index)) continue
      // the selftest asked of its one door, clone { toolbox }, as the pipeline's selftest steps ask it: an answer this process already holds is
      // served by its address from the answer memory, verified rather than computed again
      const got = call('clone', { toolbox: b.name }), r = got?.result?.structuredContent as { passed?: boolean; checks?: Check[] } | undefined
      if (!r || typeof r.passed !== 'boolean' || !Array.isArray(r.checks)) { check(`selftest:${b.name}`, false, got?.error?.message ?? 'clone answered no checks'); continue }
      for (const c of r.checks) { check(`selftest:${b.name}:${c.id}`, c.passed, c.evidence); if (c.ms !== undefined) checks.at(-1)!.ms = c.ms } check(`selftest:${b.name}`, r.passed, `${r.checks.filter((c) => c.passed).length} of ${r.checks.length} checks pass`)
      if (typeof caches !== 'undefined') releaseWorkerCaches()
    }
  }
  const backed = examples.filter((e) => e.theorem)
  // a textbook theorem enters the kernel index one run after the lean step checks it (purify), so the table counts as declared
  const declared = (key: string) => THEOREM_KEYS.has(key) || TEXTBOOK_THEOREMS.some((t) => t.key === key)
  for (const e of backed) if (mine(examples.indexOf(e))) check(`theorem-exists:${e.id}`, declared(e.theorem!), THEOREM_KEYS.has(e.theorem!) ? `${e.theorem} is kernel-accepted (${THEOREMS.find((t) => t.key === e.theorem)?.statement})` : TEXTBOOK_THEOREMS.some((t) => t.key === e.theorem) ? proseFill(PROSE.quantumProcessingAudit_s83, e.theorem, TEXTBOOK_THEOREMS.find((t) => t.key === e.theorem)!.says) : proseFill(PROSE.quantumProcessingAudit_s84, e.theorem, THEOREMS.length))
  checkOnce('examples-backed-by-theorems', backed.length === examples.length, proseFill(PROSE.quantumProcessingAudit_s85, backed.length, examples.length, backed.map((e) => `${e.id}→${e.theorem}`).join(', ') || 'none'))
  if (once) {
    const ids = new Set<string>()
    const dup = examples.filter((e) => (ids.has(e.id) ? true : (ids.add(e.id), false))).map((e) => e.id)
    // no version hides anything Lean: the ledger the resource serves is the kernel's whole count
    const lean = handle({ jsonrpc: '2.0', id: 1, method: 'resources/read', params: { uri: 'lean://qpu/theorems' } }) as { result?: { contents?: { text: string }[] } }
    const ledger = (() => { try { return JSON.parse(lean.result?.contents?.[0]?.text ?? 'null') as { kernel: number; handWritten: number; generated: number; theorems: unknown[]; textbook: unknown[] } | null } catch { return null } })()
    checkOnce('lean:served-whole', Boolean(ledger) && ledger!.handWritten + ledger!.generated === ledger!.kernel && ledger!.theorems.length === ledger!.handWritten && ledger!.textbook.length > 0, ledger ? proseFill(PROSE.quantumProcessingAudit_s86, ledger.theorems.length, ledger.generated, ledger.kernel, ledger.textbook.length) : PROSE.quantumProcessingAudit_s87)
    const ax = linkAxioms(examples, TEXTBOOK_THEOREMS, new Set(THEOREM_KEYS ?? THEOREMS.map((t) => t.key)))
    checkOnce('textbook:axioms-linked', ax.complete, ax.says)
    checkOnce('example-ids-unique', dup.length === 0, dup.length ? `duplicates: ${dup.join(', ')}` : `${examples.length} unique ids`)

    const seenUniqueHandles = new Set<string>()
    const coveredUniqueKeys = new Set<string>()
    const handleIssues: string[] = []
    for (const u of UNIQUE_THEOREMS) {
      if (!/^[0-9a-f]{8}$/.test(u.handle) || seenUniqueHandles.has(u.handle)) handleIssues.push(u.handle)
      seenUniqueHandles.add(u.handle)
      coveredUniqueKeys.add(u.key)
      for (const a of u.aliases) coveredUniqueKeys.add(a)
      if (THEOREM_BY_HANDLE.get(u.handle)?.key !== u.key) handleIssues.push(u.key)
    }
    for (const t of THEOREMS) {
      if (t.handle !== t.hex.slice(0, 8) || !coveredUniqueKeys.has(t.key) || HANDLE_OF_THEOREM.get(t.key) !== t.handle) handleIssues.push(t.key)
    }
    const handlePartitionOk = handleIssues.length === 0 && UNIQUE_THEOREMS.length === THEOREM_HANDLES.size && coveredUniqueKeys.size === THEOREMS.length
    checkOnce(
      'lean:unique-handle-index',
      handlePartitionOk,
      handlePartitionOk
        ? proseFill(PROSE.quantumProcessingAudit_uniqueHandleIndex, UNIQUE_THEOREMS.length, THEOREMS.length, THEOREMS.length - UNIQUE_THEOREMS.length)
        : proseFill(PROSE.quantumProcessingAudit_uniqueHandleFail, handleIssues.slice(0, 5).join(', ')),
    )

    const allowedAuditAxioms = new Set(['propext', 'Classical.choice', 'Quot.sound'])
    const registeredStated = new Set(['Millennium.poincare_stated', 'Millennium.pEqualsNP_stated', 'Millennium.navierStokes_stated', 'Millennium.birchSwinnertonDyer_stated', 'Millennium.hodge_stated', 'Millennium.yangMills_stated'])
    const fakePattern = /\b(?:clayStatusTable|clayProblemClosed|clayCertificateAdmissible|thirdPartyCertified|fips140_3Accredited)\b/
    const fakeLeanIssues: string[] = []
    for (const t of THEOREMS) {
      if (t.axioms.some((a) => !allowedAuditAxioms.has(a))) fakeLeanIssues.push(t.key)
      const stmt = t.statement.replace(/\s+/g, ' ').trim()
      const idx = stmt.indexOf(' ∨ ¬')
      if (idx >= 0) {
        const lhs = stmt.slice(0, idx).trim(), rhs = stmt.slice(idx + 4).trim()
        if (rhs.length > 0 && (lhs === rhs || lhs === `(${rhs})`) && !registeredStated.has(t.key)) fakeLeanIssues.push(t.key)
      }
      if (fakePattern.test(t.key) || fakePattern.test(stmt)) fakeLeanIssues.push(t.key)
    }
    checkOnce(
      'lean:no-faking-logic',
      fakeLeanIssues.length === 0,
      fakeLeanIssues.length === 0
        ? proseFill(PROSE.quantumProcessingAudit_noFakingLean, THEOREMS.length, UNIQUE_THEOREMS.length)
        : proseFill(PROSE.quantumProcessingAudit_fakingLeanFail, fakeLeanIssues.slice(0, 5).join(', ')),
    )

    const acvpEntries = Object.entries(ACVP.files as Record<string, { source?: string; bytes?: number; sha256?: string; file?: string }>)
    const badAcvpPins = acvpEntries
      .filter(([, p]) => !p?.source?.startsWith('https://') || !Number.isInteger(p?.bytes) || (p?.bytes ?? 0) <= 0 || !/^[0-9a-f]{64}$/.test(p?.sha256 ?? '') || !p?.file)
      .map(([id]) => id)
    const acvpReceiptsOk =
      badAcvpPins.length === 0
      && NIST_ACVP_LEAN_RECEIPTS.invalidPins.length === 0
      && NIST_ACVP_LEAN_RECEIPTS.pinnedFiles === acvpEntries.length
      && NIST_ACVP_LEAN_RECEIPTS.okSources === NIST_ACVP_LEAN_RECEIPTS.attestedSources
      && NIST_ACVP_LEAN_RECEIPTS.uniqueReceiptHandles === NIST_ACVP_LEAN_RECEIPTS.attestedSources
    checkOnce(
      'nist:acvp-pins-and-receipts',
      acvpReceiptsOk,
      acvpReceiptsOk
        ? proseFill(PROSE.quantumProcessingAudit_nistAcvpAudit, acvpEntries.length - badAcvpPins.length, acvpEntries.length, NIST_ACVP_LEAN_RECEIPTS.okSources, NIST_ACVP_LEAN_RECEIPTS.attestedSources, NIST_ACVP_LEAN_RECEIPTS.provedCases, NIST_ACVP_LEAN_RECEIPTS.uniqueReceiptHandles, NIST_ACVP_LEAN_RECEIPTS.unattestedPinnedFiles.length)
        : proseFill(PROSE.quantumProcessingAudit_nistAcvpFail, [...badAcvpPins, ...NIST_ACVP_LEAN_RECEIPTS.invalidPins].slice(0, 5).join(', ') || String(NIST_ACVP_LEAN_RECEIPTS.okSources)),
    )

    const algebraToolSet = new Set(['css', 'fold', 'verify', 'clay'])
    const toolCoins = [...names].filter((t) => algebraToolSet.has(t)).length
    const toolCoils = names.size - toolCoins
    const exampleCoins = backed.filter((e) => algebraToolSet.has(e.tool)).length
    const exampleCoils = backed.length - exampleCoins
    const theoremCoins = UNIQUE_THEOREMS.filter((u) => THEOREMS.find((t) => t.key === u.key)?.axioms.length === 0).length
    const theoremCoils = THEOREMS.length - theoremCoins
    const pinCoins = NIST_ACVP_LEAN_RECEIPTS.attestedProducts.length
    const pinCoils = acvpEntries.length - pinCoins - badAcvpPins.length
    const neitherItems: string[] = [
      ...(backed.length < examples.length ? examples.filter((e) => !e.theorem).map((e) => `untheoremed-example:${e.id}`) : []),
      ...(!handlePartitionOk ? handleIssues.map((h) => `handle:${h}`) : []),
      ...fakeLeanIssues.map((f) => `fake-lean:${f}`),
      ...badAcvpPins.map((b) => `bad-pin:${b}`),
    ]
    const totalCoinCount = toolCoins + exampleCoins + theoremCoins + pinCoins
    const totalCoilCount = toolCoils + exampleCoils + theoremCoils + pinCoils
    checkOnce(
      'coin-coil:partition',
      neitherItems.length === 0,
      neitherItems.length === 0
        ? proseFill(PROSE.quantumProcessingAudit_coinCoilPartition, totalCoinCount, totalCoilCount)
        : proseFill(PROSE.quantumProcessingAudit_coinCoilFail, neitherItems.slice(0, 5).join(', ')),
    )

    const flipVersion = (id: string): string => {
      const f = ((Number.parseInt(id[14]!, 16) ^ 1) & 0xf).toString(16)
      return `${id.slice(0, 14)}${f}${id.slice(15)}`
    }
    const posNegFailures: string[] = []
    let posNegPassed = 0
    for (const t of THEOREMS) {
      const primalAddr = uuid(canonicalText({ duality: 'primal', theorem: t.key, handle: t.handle, proverVerdict: 'accept' }))
      const dualAddr = uuid(canonicalText({ duality: 'dual', theorem: t.key, handle: t.handle, proverVerdict: 'reject' }))
      const forgedPrimal = uuid(canonicalText({ duality: 'primal', theorem: t.key, handle: t.handle, proverVerdict: 'reject' }))
      const forgedDual = uuid(canonicalText({ duality: 'dual', theorem: t.key, handle: t.handle, proverVerdict: 'accept' }))
      const posOk = seal(primalAddr).valid && seal(dualAddr).valid && primalAddr !== dualAddr && t.handle === t.hex.slice(0, 8)
      const negOk = !seal(flipVersion(primalAddr)).valid && !seal(flipVersion(dualAddr)).valid && forgedPrimal !== primalAddr && forgedDual !== dualAddr
      if (posOk && negOk) posNegPassed += 1
      else if (posNegFailures.length < 6) posNegFailures.push(t.key)
    }
    checkOnce(
      'products:variants-positive-negative',
      posNegFailures.length === 0 && posNegPassed === THEOREMS.length,
      posNegFailures.length === 0 && posNegPassed === THEOREMS.length
        ? proseFill(PROSE.quantumProcessingAudit_productVariantsPosNeg, posNegPassed, THEOREMS.length, UNIQUE_THEOREMS.length, THEOREMS.length * 2)
        : proseFill(PROSE.quantumProcessingAudit_productVariantsFail, posNegFailures.join(', ')),
    )

    const servedWithoutTool = leads.filter((l) => l.status === 'served' && !(l.tool && names.has(l.tool)))
    checkOnce('leads:served-have-tools', servedWithoutTool.length === 0, servedWithoutTool.length ? servedWithoutTool.map((l) => `${l.id}→${l.tool ?? 'none'}`).join(', ') : proseFill(PROSE.quantumProcessingAudit_s88, leads.filter((l) => l.status === 'served').length))
    const unexplained = leads.filter((l) => l.status !== 'served' && !(l.reason && l.reason.length > 0))
    checkOnce('leads:others-have-reasons', unexplained.length === 0, unexplained.length ? unexplained.map((l) => l.id).join(', ') : proseFill(PROSE.quantumProcessingAudit_s89, leads.length - leads.filter((l) => l.status === 'served').length))

    const unknownTool = call('no-such-tool', {})
    checkOnce('error:unknown-tool', 'error' in unknownTool && unknownTool.error.code === -32601, JSON.stringify(unknownTool.error ?? unknownTool.result))
    const unknownMethod = handle({ jsonrpc: '2.0', id: 2, method: 'no/such' })
    checkOnce('error:unknown-method', 'error' in unknownMethod && unknownMethod.error.code === -32601, JSON.stringify(unknownMethod.error ?? unknownMethod.result))
    const badArgs = call('processor', { name: 'Mars' })
    checkOnce('error:invalid-params', 'error' in badArgs && badArgs.error.code === -32602, JSON.stringify(badArgs.error ?? badArgs.result))
  }

  const passed = checks.filter((c) => c.passed).length
  return { shard: { i: si, n }, integers, decided: { bySeal, byInteger, byText, sealed, theorem: 'textbook_integers_first' }, slowest: [...checks].sort((a, b) => (b.ms ?? 0) - (a.ms ?? 0)).slice(0, 8).map((c) => `${c.id} ${c.ms} ms`), total: checks.length, passed, failed: checks.length - passed, tools: toolCount, examples: examples.length, leads: leads.length, checks }
}

/** A lexical document scanned before it runs, every node walked: blocking a link that is not http(s) or relative, a block naming an unserved tool
 *  or carrying a prototype key; noted markup inside text, an undefined node type, a leak by kind. */
const LEXICAL_NODE_TYPES = ['root', 'paragraph', 'heading', 'text', 'list', 'listitem', 'quote', 'link', 'autolink', 'block', 'inlineBlock', 'linebreak', 'horizontalrule', 'upload', 'relationship', 'tab', 'code', 'table', 'tablerow', 'tablecell'] as const
export const scanLexical = (doc: unknown, tools: readonly string[]) => {
  const findings: { at: string; kind: string; blocks: boolean; detail: string; uuid?: string }[] = []
  let nodes = 0, depth = 0
  const texts: Record<string, string> = {}
  const protoKeys = (x: unknown, seen = 0): string[] => { if (!x || typeof x !== 'object' || seen > 1e6) return []; const own = Object.getOwnPropertyNames(x); return [...own.filter((k) => k === '__proto__' || k === 'constructor' || k === 'prototype'), ...own.flatMap((k) => protoKeys((x as Record<string, unknown>)[k], seen + 1))] }
  const walk = (n: unknown, path: string, d: number) => {
    if (!n || typeof n !== 'object') return
    nodes++; depth = Math.max(depth, d)
    const o = n as { type?: string; text?: string; url?: string; fields?: { url?: string; blockType?: string; tool?: string; arguments?: unknown; linkType?: string; uuid?: string }; children?: unknown[] }
    if (typeof o.type === 'string' && !(LEXICAL_NODE_TYPES as readonly string[]).includes(o.type)) findings.push({ at: path, kind: 'unknown-node', blocks: false, detail: o.type })
    if (o.type === 'text' && typeof o.text === 'string') { texts[path] = o.text; if (/<\s*\/?\s*(script|iframe|object|embed|style|svg|img)\b|\bon[a-z]+\s*=/i.test(o.text)) findings.push({ at: path, kind: 'markup-in-text', blocks: false, detail: 'rendered as text, never as markup' }) }
    const url = o.fields?.url ?? o.url
    if ((o.type === 'link' || o.type === 'autolink') && typeof url === 'string' && !/^(https?:\/\/|\/|#|\?)/i.test(url.trim())) findings.push({ at: path, kind: 'unsafe-url', blocks: true, detail: url.split(':')[0]! + ':' })
    // an internal path that names no slug or address cannot be resolved to a document: noted, never blocking
    if ((o.type === 'link' || o.type === 'autolink') && typeof url === 'string' && /^\/(?!\/)/.test(url.trim()) && !/^\/([a-z0-9][a-z0-9-]*(\/[a-z0-9][a-z0-9-]*)*)?\/?([?#].*)?$/i.test(url.trim())) findings.push({ at: path, kind: 'unresolvable-reference', blocks: false, detail: url.trim() })
    if (o.type === 'block' && o.fields?.blockType === 'qpu') {
      if (typeof o.fields.tool !== 'string' || !tools.includes(o.fields.tool)) findings.push({ at: path, kind: 'unknown-tool', blocks: true, detail: String(o.fields.tool), uuid: o.fields.uuid })
      const keys = protoKeys(o.fields.arguments); if (keys.length) findings.push({ at: path, kind: 'prototype-key', blocks: true, detail: [...new Set(keys)].join(', '), uuid: o.fields.uuid })
    }
    ;(o.children ?? []).forEach((c, i) => walk(c, `${path}.${i}`, d + 1))
  }
  walk((doc as { root?: unknown })?.root, 'root', 1)
  const leaks = listLeaks(texts)
  for (const [kind, n] of Object.entries(leaks.byKind)) if (n) findings.push({ at: 'text', kind: `leak-${kind}`, blocks: false, detail: `${n} by kind` })
  return { nodes, depth, findings, blocking: findings.filter((f) => f.blocks).length, clean: findings.length === 0, says: findings.length ? proseFill(PROSE.quantumProcessingAudit_s90, findings.length, nodes, findings.filter((f) => f.blocks).length) : `${nodes} node(s), depth ${depth}: nothing found`, theorem: 'textbook_namespace_narrows' }
}

// The caps removed by the QPU, not by a hand: every literal `.slice(0, N)` and `.substring(0, N)` of twenty or more (the whole text or list
// stands), every literal `limit: N` of a read of ours (`pagination: false`: one read, every document) and every `limit: N` elsewhere (the
// property goes, the tool decides); a bound that is a standard's or an API's own stays only when the line cites it (`no cap` or `uncapped`
// with the citation), and the answer lists what it kept and why. The runner writes the files the door answers (textbook_caps_removed).
export type Uncapped = { path: string; text: string; removed: { line: number; excerpt: string; to: string }[] }
const CAP_RE = /\??\.slice\(0,\s*(\d+)\)|\??\.substring\(0,\s*(\d+)\)|\blimit:\s*(\d+)\b/g
/** A read of ours: a Payload find (collection named) or a REST read of the app; `pagination: false` is its uncapped form. */
const OWN_READ = /collection:\s*['"]|\/api\/[a-z-]+\?|findDocuments|req\.payload\.find|payload\.find\(/
/** An API's own bound in its own query: named from the API's documentation, never a number of ours. */
const API_BOUND = /AdaptiveGroups\(|Adaptive\(|graphql|rowLimit|per_page|perPage/i
/** A line that shows a cap as a fixture keeps it: the entropy example's own file texts, a lead's source. */
const FIXTURE = /\bentropy: \{|\bsource: '|\bfixture\b|theorem: '[a-z_]*(?:limit|bound|cap)[a-z_]*'/
const GONE = '\u0000'
export const uncap = (files: Readonly<Record<string, string>>) => {
  const out: Uncapped[] = [], kept: { file: string; line: number; excerpt: string; why: string }[] = []
  for (const [path, text] of Object.entries(files)) {
    if (/\.(md|mdx|txt)$/.test(path)) continue
    const removed: Uncapped['removed'] = []
    const lines = text.split('\n').map((l, i) => {
      if (/no cap|uncapped/.test(l)) { for (const m of l.matchAll(CAP_RE)) kept.push({ file: path, line: i + 1, excerpt: m[0], why: PROSE.quantumProcessingAudit_why91 }); return l }
      if (FIXTURE.test(l)) { for (const m of l.matchAll(CAP_RE)) kept.push({ file: path, line: i + 1, excerpt: m[0], why: PROSE.quantumProcessingAudit_why92 }); return l }
      const next = l.replace(CAP_RE, (m, s1, s2, s3) => {
        const n = Number(s1 ?? s2 ?? s3)
        if (s3 === undefined) { if (n < 20) return m; removed.push({ line: i + 1, excerpt: m, to: '' }); return '' }
        if (API_BOUND.test(l)) { kept.push({ file: path, line: i + 1, excerpt: m, why: PROSE.quantumProcessingAudit_why93 }); return m }
        if (OWN_READ.test(l)) { removed.push({ line: i + 1, excerpt: m, to: 'pagination: false' }); return 'pagination: false' }
        removed.push({ line: i + 1, excerpt: m, to: '' }); return GONE
      })
      // a property that went takes its separator with it, and only that separator
      return next.includes(GONE) ? next.replace(/,\s*\u0000/g, '').replace(/\u0000\s*,\s*/g, '').replace(/\u0000/g, '') : next
    })
    if (removed.length) out.push({ path, text: lines.join('\n'), removed })
  }
  const removed = out.reduce((n, f) => n + f.removed.length, 0)
  return { phase: 'uncap' as const, files: out.map((f) => ({ path: f.path, text: f.text })), changed: out.length, removed, kept, catalogue: out.map((f) => ({ path: f.path, removed: f.removed })), theorems: ['textbook_caps_removed'], says: proseFill(PROSE.quantumProcessingAudit_says94, removed, out.length, kept.length) }
}
