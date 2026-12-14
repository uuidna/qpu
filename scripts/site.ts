// The site from the quantum tree: every page is a receipt. The home page is the Lean feed, and every other page is one receipt at its Lean
// address; both are built in the browser from the JSON-LD the Quantum OS Worker serves (/api/feed), so the site holds no copy of a receipt.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { THEOREMS } from '../src/quantum/uuid/programs/3/f/0/e/7/a/6/f/index.ts'
import { ISO_CLAUSES, ISO_GROUPS } from '../src/quantum/uuid/programs/b/4/2/5/4/0/d/7/index.ts'
import { stamp } from '../src/quantum/uuid/programs/2/7/1/a/7/6/4/9/index.ts'
import { WEBSITE_ORIGIN } from '../src/quantum/uuid/programs/4/a/1/6/6/9/b/c/index.ts'
import { antigravityActions, catalogNist, channelSubscriptions, cnsaVulnerabilityAudit, combineGoals, qfsPayloadStore } from '../src/quantum/uuid/programs/3/2/7/5/4/2/0/1/index.ts'
import { abstractRegister, pkg } from './oneText.ts'

const out = 'docs'
const yaml = (text: string) => JSON.stringify(text.replace(/\s+/g, ' ').trim())
const write = (path: string, text: string) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text) }
const mdTable = (head: readonly string[], rows: readonly (readonly string[])[]) => [
  `| ${head.join(' | ')} |`,
  `| ${head.map(() => '---').join(' | ')} |`,
  ...rows.map((r) => `| ${r.join(' | ')} |`),
]
const receipts = THEOREMS.filter((t) => /^[0-9a-f]{32}$/.test((t as { hex?: string }).hex ?? '')).length
// the home page's title is the package's description and its search description the abstract's first two sentences, without citations
const homeTitle = pkg.description
const homeDescription = abstractRegister.split(/(?<=\.)\s+/).slice(0, 2).join(' ').replace(/\s*\([^)]*\)/g, '')
write(join(out, 'index.md'), ['---', `title: ${yaml(homeTitle)}`, `description: ${yaml(homeDescription)}`, '---', '', '<ReceiptStream />', ''].join('\n'))

// Dedicated /agencies onboarding page: QFS separation, CNSA 2.0 audit, CVD institutions, streams, global crosswalk & qubit billing
const origin = WEBSITE_ORIGIN
const qfs = qfsPayloadStore({ origin }), cnsa = cnsaVulnerabilityAudit({ origin }), streams = channelSubscriptions({ origin })
const crosswalk = catalogNist({ global: true }) as Extract<ReturnType<typeof catalogNist>, { phase: 'global-crosswalk' }>
const goals = combineGoals({ origin }), agy = antigravityActions({ origin })
write(join(out, 'agencies.md'), [
  '---',
  `title: ${yaml(['Agencies', 'CNSA 2.0', 'NIST', 'CIPM MRA', 'QFS'].join(' · '))}`,
  `description: ${yaml(`${cnsa.passedProbes}/${cnsa.totalProbes} CNSA 2.0 probes, ${cnsa.disclosure.institutionsCount} institutions, ${streams.totalChannels} streams`)}`,
  '---',
  '',
  '# Agencies',
  '',
  ...mdTable(['layer', 'value'], [
    ['backend', `\`${qfs.layer}\``],
    ['storage', `\`${qfs.storage}\``],
    ['frontend', `\`${qfs.separation.frontend}\``],
    ['sharedSecrets', String(qfs.separation.sharedSecrets)],
    ['headers', qfs.separation.transportHeaders.map((h) => `\`${h}\``).join(', ')],
    ['suite', cnsa.suite.map((s) => `\`${s}\``).join(', ')],
    ['probes', `${cnsa.passedProbes}/${cnsa.totalProbes} (${cnsa.vulnerabilitiesFound} vuln)`],
    ['disclosure', `${cnsa.disclosure.status} (${cnsa.disclosure.institutionsCount})`],
    ['mailbox', `\`${streams.mailbox}\` (${streams.totalChannels})`],
    ['crosswalk', `${crosswalk.frameworks.length} fw · ${crosswalk.rmos.length} RMO · ${crosswalk.nmis.length} NMI · ${crosswalk.registries.length} NIST`],
    ['goals', `${goals.totalFamilies} families · ${goals.totalCases} cases`],
    ['actions', `${agy.total} (${agy.categories.join(', ')}) · ${agy.suitesCount} suites · ${agy.totalSkillsCovered} skills`],
  ]),
  '',
  '## Endpoints',
  '',
  ...mdTable(['endpoint', 'method', 'surface'], [
    ['`/api/mcp`', 'POST', 'MCP Streamable HTTP'],
    ['`/studio`', 'GET', 'Payload QFS Studio'],
    ['`/api/globals/catalog?view=qfs`', 'GET/POST', 'QFS Binding-0'],
    ['`/api/globals/catalog?view=cnsa-audit`', 'GET/POST', 'CNSA 2.0 probes'],
    ['`/api/globals/catalog?view=disclosure`', 'GET/POST', 'NIST CVD'],
    ['`/api/globals/catalog?view=streams`', 'GET/POST', 'Mailbox streams'],
    ['`/api/globals/catalog?view=global`', 'GET', 'Frameworks & CIPM MRA'],
    ['`/api/globals/catalog?view=nist`', 'GET', '16 NIST registries'],
    ['`/api/globals/catalog?view=goals`', 'GET/POST', 'Combined /goal'],
    ['`/api/globals/catalog?view=billing`', 'GET/POST', 'Qubit billing'],
    ['`/api/globals/catalog?view=og&format=svg`', 'GET', 'Open Graph SVG'],
    ['`/api/globals/mcp-tools?view=free-ai`', 'GET', 'Free AI offload'],
  ]),
  '',
  '## CNSA 2.0',
  '',
  ...mdTable(['probe', 'algorithm', 'standard', 'severity', 'passed', 'qubits'], cnsa.probes.map((p) => [
    `\`${p.id}\``, `\`${p.algorithm}\``, p.standard, p.severity, String(p.passed && !p.vulnerable), String(p.qubitsUsed),
  ])),
  '',
  '## Disclosure',
  '',
  ...mdTable(['institution', 'region', 'law', 'format', 'sla', 'endpoint'], cnsa.disclosure.institutions.map((i) => [
    i.name, `\`${i.region}\``, `\`${i.law}\``, `\`${i.format}\``, `${i.slaHours}h`, `\`${i.endpoint}\``,
  ])),
  '',
  '## Streams',
  '',
  ...mdTable(['channel', 'kind', 'cadence', 'address', 'source'], streams.channels.map((c) => [
    c.name, `\`${c.kind}\``, c.cadence, `\`${c.recipient}\``, `\`${c.sourceUrl}\``,
  ])),
  '',
  '## Plugin suites',
  '',
  ...mdTable(['suite', 'domain', 'standard', 'skills', 'count'], agy.suites.map((s) => [
    `\`${s.id}\``, `\`${s.domain}\``, `\`${s.standard}\``, s.skills.map((k) => `\`${k}\``).join(', '), String(s.skillCount),
  ])),
  '',
].join('\n'))
// every other page is the one template, its address the route's parameter, one page for each receipt the kernel's index addresses
write(join(out, '[id].md'), ['---', `title: ${yaml('receipt')}`, '---', '', '<ReceiptStream :id="$params.id" />', ''].join('\n'))
write(join(out, '[id].paths.ts'), [
  '// GENERATED by scripts/site.ts',
  "import { THEOREMS } from '../src/quantum/uuid/programs/3/f/0/e/7/a/6/f/index.ts'",
  "import { stamp } from '../src/quantum/uuid/programs/2/7/1/a/7/6/4/9/index.ts'",
  "const address = (h: string) => stamp(`${h.slice(0, 16)}${(8 | (parseInt(h[16]!, 16) & 3)).toString(16)}${h.slice(17)}`)",
  "export default { paths: () => THEOREMS.flatMap((t) => { const h = (t as { hex?: string }).hex ?? ''; return /^[0-9a-f]{32}$/.test(h) ? [{ params: { id: address(h) } }] : [] }) }",
  '',
].join('\n'))
// the sidebar is ISO/IEC 4879's own order: its sections as Lean lists them (Iso.lean, ISO_GROUPS), each clause under its section and
// linked to the receipt of the theorem that witnesses it (ISO_CLAUSES), a clause whose witness has no receipt address left out
const address = (h: string) => stamp(`${h.slice(0, 16)}${(8 | (parseInt(h[16]!, 16) & 3)).toString(16)}${h.slice(17)}`)
const hexOf = new Map(THEOREMS.map((t) => [t.key, (t as { hex?: string }).hex ?? '']))
const byClause = (a: string, b: string) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); return x.map((n, i) => n - (y[i] ?? 0)).find((d) => d !== 0) ?? x.length - y.length }
const sidebar = ISO_GROUPS.map((g) => ({ text: `${g.group} ${g.title}`, collapsed: true, items: ISO_CLAUSES.filter((c) => c.clause.startsWith(`${g.group}.`))
  .sort((a, b) => byClause(a.clause, b.clause))
  .flatMap((c) => { const h = hexOf.get(c.witness) ?? ''; return /^[0-9a-f]{32}$/.test(h) ? [{ text: `${c.clause} ${c.name}`, link: `/${address(h)}` }] : [] }) }))
write(join(out, '.vitepress', 'sidebar.json'), JSON.stringify(sidebar, null, 2))
console.log(JSON.stringify({ pages: receipts + 2, receipts, out, sections: sidebar.length, clauses: sidebar.reduce((n, g) => n + g.items.length, 0) }))
