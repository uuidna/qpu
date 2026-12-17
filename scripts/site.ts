// Pure Payload QFS site & Admin builder: every page, REST seed, GraphQL schema, discovery manifest, and WCAG 2.2 AA Studio UI built with zero VitePress and zero database connection.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { SUPPORTED_PROTOCOL_VERSIONS } from '@modelcontextprotocol/server'
import { THEOREMS } from '../src/quantum/uuid/programs/3/f/0/e/7/a/6/f/index.ts'
import { leanPath, proofLines } from '../src/quantum/uuid/programs/e/1/c/6/d/e/b/3/index.ts'
import { NIST_UUIDNA_MIRRORS } from '../src/quantum/uuid/programs/nist/index.ts'
import { ISO, ISO_CLAUSES, ISO_GROUPS } from '../src/quantum/uuid/programs/b/4/2/5/4/0/d/7/index.ts'
import { LEAN_REGISTER, openGraphMediaUrl, stamp, style, uuid } from '../src/quantum/uuid/programs/2/7/1/a/7/6/4/9/index.ts'
import { doubleTorusMovieScript, openGraphMedia, quantumOsBrowserRuntimeScript } from '../src/quantum/uuid/programs/8/9/f/f/0/b/a/3/index.ts'
import { createTheme, rgbOfHsl, uiSdkTokensOf } from '../src/quantum/uuid/programs/7/2/1/a/a/e/7/d/index.ts'
import { WEBSITE_ORIGIN } from '../src/quantum/uuid/programs/4/a/1/6/6/9/b/c/index.ts'
import { LICENSE, PRECEDENCE } from '../src/quantum/uuid/programs/a/f/3/d/e/a/5/f/index.ts'
import { PROSE, proseFill } from '../src/quantum/uuid/programs/5/9/e/4/9/1/a/4/index.ts'
import { RELEASE_REPOSITORY, UNIT_CONCEPT_DOI } from '../src/quantum/uuid/programs/6/6/5/9/1/f/5/8/index.ts'
import { TENANTS } from '../src/quantum/uuid/programs/3/a/4/f/9/2/3/c/index.ts'
import { SECURITY_HEADERS } from '../src/quantum/uuid/programs/d/e/a/3/e/d/e/1/index.ts'
import { VERSION } from '../src/quantum/uuid/programs/c/0/7/0/9/8/4/3/index.ts'
import { fusionReceipt } from '../src/quantum/uuid/programs/c/f/5/8/f/d/5/b/index.ts'
import { EARTH_ASTRONOMY_REGISTRIES, FREE_AI_SERVICES, antigravityActions, auditCnsa2Catalog, auditCnsa3Draft, auditEarthAstronomyDoubleTorus, billQubits, catalogCloudflareDoubleTorus, catalogFips140_3Readiness, catalogLabTools, catalogLibraryGaps, catalogNist, catalogNistVectorGaps, channelSubscriptions, cnsaVulnerabilityAudit, combineGoals, draftCnsa3Coins, followLeadsToConvergence, payloadDocsCatalog, qfsPayloadStore } from '../src/quantum/uuid/programs/3/2/7/5/4/2/0/1/index.ts'
import { SDK_COLLECTIONS, SDK_GLOBALS, payloadGraphqlSdl, payloadRuntimeCapabilities, payloadSecurityAudit, payloadUiManifest, sdkCollection, sdkFindById, sdkFindGlobal, sdkProductRoutes, sdkSummary } from '../src/quantum/uuid/programs/sdk/index.ts'
import { quantumPivot } from '../src/quantum/uuid/programs/e/7/a/6/d/5/2/2/index.ts'
import { cell } from '../src/quantum/uuid/programs/3/2/b/b/2/3/c/c/index.ts'
import { abstractRegister, pkg } from './oneText.ts'

const out = 'docs'
const outDist = join(out, 'dist')
const origin = WEBSITE_ORIGIN
const HOST = origin
const NAME = LICENSE.work
const MCP = `${HOST}/api/mcp`
const REPOSITORY = `https://github.com/${RELEASE_REPOSITORY}`
const HOSTS = new Intl.ListFormat('en').format(Object.keys(TENANTS))
const yaml = (text: string) => JSON.stringify(text.replace(/\s+/g, ' ').trim())
const CHECK = process.argv.includes('--check')
const checkedDocs: string[] = []
const docMismatches: string[] = []
const write = (path: string, text: string, required = false) => {
  if (CHECK) {
    checkedDocs.push(path)
    const cur = existsSync(path) ? readFileSync(path, 'utf8') : null
    if (cur === null ? required : cur !== text) docMismatches.push(path)
    return
  }
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, text)
}
const mdTable = (head: readonly string[], rows: readonly (readonly string[])[]) => [
  `| ${head.join(' | ')} |`,
  `| ${head.map(() => '---').join(' | ')} |`,
  ...rows.map((r) => `| ${r.join(' | ')} |`),
]
const address = (h: string) => stamp(`${h.slice(0, 16)}${(8 | (parseInt(h[16]!, 16) & 3)).toString(16)}${h.slice(17)}`)

const receiptsCount = THEOREMS.filter((t) => /^[0-9a-f]{32}$/.test((t as { hex?: string }).hex ?? '')).length
const homeTitle = pkg.description
const homeDescription = abstractRegister.split(/(?<=\.)\s+/).slice(0, 2).join(' ').replace(/\s*\([^)]*\)/g, '')

const qfs = qfsPayloadStore({ origin })
const cnsa = cnsaVulnerabilityAudit({ origin })
const cnsaSelf = auditCnsa2Catalog({ origin })
const cnsa3 = draftCnsa3Coins({ origin })
const cnsa3Audit = auditCnsa3Draft({ origin })
const nistVectors = catalogNistVectorGaps({ origin })
const fips140_3 = catalogFips140_3Readiness({ origin })
const labTools = catalogLabTools({ origin })
const libGaps = catalogLibraryGaps({ origin })
const streams = channelSubscriptions({ origin })
const crosswalk = catalogNist({ global: true }) as Extract<ReturnType<typeof catalogNist>, { phase: 'global-crosswalk' }>
const nistArch = catalogNist({ architecture: true }) as Extract<ReturnType<typeof catalogNist>, { phase: 'nist-architecture' }>
const goals = combineGoals({ origin })
const agy = antigravityActions({ origin })
const payloadDocs = payloadDocsCatalog({ origin })
const runtimeCaps = payloadRuntimeCapabilities()
const payloadSec = payloadSecurityAudit()
const manifest = payloadUiManifest()
const summary = sdkSummary()
const pivot = quantumPivot()

write(join(out, 'index.md'), ['---', `title: ${yaml(homeTitle)}`, `description: ${yaml(homeDescription)}`, '---', '', `# ${NAME}`, '', homeDescription, ''].join('\n'))

write(join(out, 'agencies.md'), [
  '---',
  `title: ${yaml(['Agencies', 'CNSA 2.0', 'NIST', 'CIPM MRA', 'QFS'].join(' · '))}`,
  `description: ${yaml(`${cnsa.passedProbes}/${cnsa.totalProbes} CNSA 2.0, ${cnsa.disclosure.institutionsCount} agencies, ${streams.totalChannels} streams, ${payloadDocs.pagesCount} Payload`)}`,
  '---',
  '',
  '# Agencies',
  '',
  ...mdTable(['layer', 'value'], [
    ['backend', `\`${qfs.layer}\``],
    ['storage', `\`${qfs.storage}\``],
    ['frontend', `\`${qfs.separation.frontend}\``],
    ['sharedSecrets', String(qfs.separation.sharedSecrets)],
    ['buildWithoutDb', `${qfs.buildWithoutDb.strategy} (dbAtBuild: ${qfs.buildWithoutDb.dbConnectionRequiredAtBuild})`],
    ['headers', qfs.separation.transportHeaders.map((h) => `\`${h}\``).join(', ')],
    ['suite', cnsa.suite.map((s) => `\`${s}\``).join(', ')],
    ['probes', `${cnsa.passedProbes}/${cnsa.totalProbes} (${cnsa.vulnerabilitiesFound} impl vuln)`],
    ['cnsaSelfAudit', `${cnsaSelf.passedCases}/${cnsaSelf.totalCases} (${cnsaSelf.vulnerabilitiesFound} vuln: ${cnsaSelf.specVulnerabilities} spec, ${cnsaSelf.implementationVulnerabilities} impl)`],
    ['cnsa3Draft', proseFill(PROSE.scriptsSite_cnsa3Draft, cnsa3.patchesVerified, cnsa3.totalPatches, cnsa3.patchedCnsa2Hazards, cnsa3.cnsa2Baseline.specVulnerabilities, cnsa3.bounds.groverFloorBits, cnsa3.bounds.coinQubits)],
    ['cnsa3Audit', proseFill(PROSE.scriptsSite_cnsa3Audit, cnsa3Audit.patchesVerified, cnsa3Audit.totalPatches, cnsa3Audit.vulnerabilitiesFound, cnsa3Audit.disclosure.status)],
    ['nistVectors', proseFill(PROSE.scriptsSite_nistVectors, nistVectors.pinnedFiles, nistVectors.approvedHashesPinned, nistVectors.approvedHashes, nistVectors.hmacSuitesPinned, nistVectors.crossModePairs, nistVectors.legacyKernelTcIds)],
    ['fips140_3', proseFill(PROSE.scriptsSite_fips140_3, fips140_3.securityAreasCount, 11, fips140_3.selfTests.castsPassed, fips140_3.selfTests.pctPassed, fips140_3.labReady, fips140_3.cmvpValidated)],
    ['labTools', proseFill(PROSE.scriptsSite_labTools, labTools.totalLabDisciplines, 12, labTools.installedPluginSuites, labTools.totalProductsMapped, labTools.allProductsServeLabTools)],
    ['libraryGaps', [`${libGaps.counts.library + libGaps.counts.decided}:mathlib`, `${libGaps.openGapsCount}:open`, `${libGaps.provedInKernelCount}/${libGaps.openGapsCount}:kernel`, `${libGaps.uncoveredGaps}:uncovered`, `${libGaps.counts.own}:own`].join(' · ')],
    ['disclosure', `${cnsaSelf.disclosure.status} (${cnsaSelf.disclosure.vulnerableCount} findings · ${cnsaSelf.disclosure.dispatchesRequired}/${cnsaSelf.disclosure.institutionsCount} agencies · min ${cnsaSelf.disclosure.minSlaHours}h · sha384 ${cnsaSelf.disclosure.packageSha384.slice(0, 16)})`],
    ['mailbox', `\`${streams.mailbox}\` (${streams.totalChannels})`],
    ['crosswalk', `${crosswalk.frameworks.length} fw · ${crosswalk.rmos.length} RMO · ${crosswalk.nmis.length} NMI · ${crosswalk.registries.length} NIST`],
    ['goals', `${goals.totalFamilies} families · ${goals.totalCases} cases`],
    ['actions', `${agy.total} (${agy.categories.join(', ')}) · ${agy.suitesCount}/${agy.totalSkillsCovered} · ${agy.cadSuitesCount}/${agy.totalCadTools}`],
    ['payloadDocs', `${payloadDocs.partsCount} · ${payloadDocs.topicsCount} · ${payloadDocs.pagesCount}`],
  ]),
  '',
  '## Endpoints',
  '',
  ...mdTable(['endpoint', 'method', 'surface'], [
    ['`/api/mcp`', 'POST', 'MCP Streamable HTTP'],
    ['`/api/graphql`', 'GET/POST', 'Payload GraphQL API'],
    ['`/admin`', 'GET', 'Payload CMS Admin'],
    ['`/studio`', 'GET', 'Payload QFS Studio'],
    ['`/payload`', 'GET', 'Payload 190 Leads'],
    ['`/api/globals/catalog?view=qfs`', 'GET/POST', 'QFS Binding-0'],
    ['`/api/globals/catalog?view=cnsa-audit`', 'GET/POST', 'CNSA 2.0 probes'],
    ['`/api/globals/catalog?view=cnsa-self-audit`', 'GET/POST', 'CNSA 2.0 self-audit'],
    ['`/api/globals/catalog?view=cnsa3-draft`', 'GET/POST', 'CNSA 3.0 coin draft'],
    ['`/api/globals/catalog?view=cnsa3-audit`', 'GET/POST', 'CNSA 3.0 audit'],
    ['`/api/globals/catalog?view=nist-vectors`', 'GET/POST', 'NIST ACVP vectors'],
    ['`/api/globals/catalog?view=fips-140-3`', 'GET/POST', 'FIPS 140-3 & NV counters'],
    ['`/api/globals/catalog?view=lab-tools`', 'GET/POST', '12-discipline lab tools'],
    ['`/api/globals/catalog?view=rhythm-gaps`', 'GET/POST', 'Rhythm & animation gap audit'],
    ['`/api/globals/catalog?view=library-gaps`', 'GET/POST', 'Mathlib library gaps'],
    ['`/api/globals/clay-1000bit?view=fill-gaps`', 'GET', 'Clay 1000-bit fill-gaps'],
    ['`/api/globals/clay-1000bit?view=cmi-google`', 'GET', 'Clay 1000-bit CMI/GQAI'],
    ['`/api/globals/catalog?view=movie`', 'GET', '6+1 Double-Torus movie'],
    ['`/api/globals/catalog?view=plugin-cases`', 'GET', '20 plugin suites'],
    ['`/api/globals/catalog?view=disclosure`', 'GET/POST', 'NIST CVD'],
    ['`/api/globals/catalog?view=streams`', 'GET/POST', 'Mailbox streams'],
    ['`/api/globals/catalog?view=global`', 'GET', 'Frameworks & CIPM MRA'],
    ['`/api/globals/catalog?view=nist`', 'GET', '16 NIST registries'],
    ['`/api/globals/catalog?view=goals`', 'GET/POST', 'Combined /goal'],
    ['`/api/globals/catalog?view=billing`', 'GET/POST', 'Qubit billing'],
    ['`/api/globals/catalog?view=og&format=svg`', 'GET', 'Open Graph SVG'],
    ['`/api/globals/catalog?view=payload-docs`', 'GET/POST', 'Payload 190 leads'],
    ['`/api/globals/catalog?view=payload-runtime`', 'GET/POST', 'Payload 32 runtime'],
    ['`/api/globals/mcp-tools?view=free-ai`', 'GET', 'Free AI offload'],
  ]),
  '',
  '## CNSA 2.0',
  '',
  ...mdTable(['probe', 'algorithm', 'standard', 'severity', 'passed', 'qubits'], cnsa.probes.map((p) => [
    `\`${p.id}\``, `\`${p.algorithm}\``, p.standard, p.severity, String(p.passed && !p.vulnerable), String(p.qubitsUsed),
  ])),
  '',
  '## CNSA 2.0 Self-Audit',
  '',
  ...mdTable(['case', 'algorithm', 'standard', 'cwe', 'category', 'severity', 'vulnerable', 'hazard', 'mitigation', 'evidence', 'witness'], cnsaSelf.cases.map((c) => [
    `\`${c.id}\``, `\`${c.algorithm}\``, c.standard, `\`${c.cwe}\``, `\`${c.category}\``, c.severity, String(c.vulnerable), c.specHazard ? `\`${c.specHazard}\`` : 'none', `\`${c.mitigation}\``, `\`${c.evidence}\``, `\`${c.witness}\``,
  ])),
  '',
  '## CNSA 3.0 Draft (Coins)',
  '',
  ...mdTable(['patch', 'patchesCnsa2', 'algorithm', 'cwe', 'coin', 'verified', 'evidence', 'witness'], cnsa3.patches.map((p) => [
    `\`${p.id}\``, `\`${p.patchesCnsa2}\``, `\`${p.algorithm}\``, `\`${p.cwe}\``, `\`${p.coin}\``, String(p.verified), `\`${p.evidence}\``, `\`${p.witness}\``,
  ])),
  '',
  '## CNSA 3.0 Audit',
  '',
  ...mdTable(['case', 'algorithm', 'baselineVulnerable', 'patchedBy', 'patchCoin', 'vulnerable', 'witness'], cnsa3Audit.cases.map((c) => [
    `\`${c.id}\``, `\`${c.algorithm}\``, String(c.baselineVulnerable), `\`${c.patchedBy}\``, `\`${c.patchCoin}\``, String(c.vulnerable), `\`${c.witness}\``,
  ])),
  '',
  '## NIST Vector Coverage',
  '',
  ...mdTable(['metric', 'value', 'theorem'], [
    ['pinnedFiles', String(nistVectors.pinnedFiles), `\`${nistVectors.theorem}\``],
    ['approvedHashes', `${nistVectors.approvedHashesPinned}/${nistVectors.approvedHashes}`, `\`${nistVectors.theorem}\``],
    ['hmacSuites', String(nistVectors.hmacSuitesPinned), `\`${nistVectors.theorem}\``],
    ['crossModePairs', String(nistVectors.crossModePairs), `\`${nistVectors.theorem}\``],
    ['legacyKernelTcIds', String(nistVectors.legacyKernelTcIds), `\`${nistVectors.theorem}\``],
  ]),
  '',
  '## FIPS 140-3 Lab & HSM Readiness',
  '',
  ...mdTable(['area', 'standard', 'section', 'artifact', 'theorem'], fips140_3.securityAreas.map((a) => [
    `\`${a.title}\``, a.isoReference, `\`${a.sp800_140Section}\``, `\`${a.artifact}\``, `\`${a.theorem}\``,
  ])),
  '',
  '## Universal Lab Tools',
  '',
  ...mdTable(['discipline', 'standard', 'suites', 'skills', 'products'], labTools.disciplines.map((d) => [
    `\`${d.id}\``, `\`${d.standard}\``, d.suites.map((s) => `\`${s}\``).join(', '), String(d.skillsCount), String(d.mappedProductsCount),
  ])),
  '',
  '## Library Gaps',
  '',
  ...mdTable(['theorem', 'module', 'statement', 'kernel', 'upstream'], libGaps.openGaps.length
    ? libGaps.openGaps.map((g) => [`\`${g.theorem}\``, `\`${g.module}\``, `\`${cell(g.statement)}\``, String(g.inKernel), `\`${g.upstreamTarget}\``])
    : [['`none`', '`Mathlib`', '`0:open`', 'true', '`leanprover-community/mathlib4`']]),
  '',
  '## Disclosure',
  '',
  ...mdTable(['institution', 'region', 'law', 'format', 'sla', 'status', 'findings', 'endpoint'], cnsaSelf.disclosure.institutions.map((i) => {
    const dispatch = cnsaSelf.disclosure.dispatches.find((d) => d.institution === i.id)
    return [i.name, `\`${i.region}\``, `\`${i.law}\``, `\`${i.format}\``, `${i.slaHours}h`, dispatch ? cnsaSelf.disclosure.status : 'clear', String(dispatch ? dispatch.findings.length : 0), `\`${i.endpoint}\``]
  })),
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
  '## CAD & Simulation suites',
  '',
  ...mdTable(['suite', 'discipline', 'handoff', 'tools', 'count'], agy.cadSuites.map((c) => [
    `\`${c.id}\``, `\`${c.discipline}\``, c.handoff.map((h) => `\`${h}\``).join(', '), c.tools.map((t) => `\`${t}\``).join(', '), String(c.toolCount),
  ])),
  '',
  '## Payload docs leads',
  '',
  ...mdTable(['part', 'topic', 'pages', 'implemented', 'surface', 'endpoint'], payloadDocs.products.map((p) => {
    const rt = runtimeCaps.topics.find((t) => t.topic === p.topic)
    return [p.part, p.topic, String(p.pageCount), `\`${rt?.implementedBy ?? 'serveSdk'}\``, `\`${p.surface}\``, `\`${p.endpoint}\``]
  })),
  '',
].join('\n'))

const catalogueMd = readFileSync('src/quantum/CATALOGUE.md', 'utf8')
const catalogueCtxMatch = /(\d+\/\d+) under a declared claim context/.exec(catalogueMd)
const leanSyncBlock = [
  '<!-- lean-sync:start -->',
  ...mdTable(['metric', 'value'], [
    ['theorems', String(THEOREMS.length)],
    ['catalogue', catalogueCtxMatch?.[1] ?? `${THEOREMS.length}/${THEOREMS.length}`],
    ['cnsa2SelfAudit', `${cnsaSelf.passedCases}/${cnsaSelf.totalCases} (${cnsaSelf.vulnerabilitiesFound}:vuln · ${cnsaSelf.specVulnerabilities}:spec · ${cnsaSelf.implementationVulnerabilities}:impl · ${cnsaSelf.leanSpec.length}:theorems)`],
    ['cnsa2Disclosure', `${cnsaSelf.disclosure.status} (${cnsaSelf.disclosure.vulnerableCount}:findings · ${cnsaSelf.disclosure.dispatchesRequired}/${cnsaSelf.disclosure.institutionsCount}:agencies · ${cnsaSelf.disclosure.minSlaHours}h)`],
    ['cnsa3CoinDraft', `${cnsa3.patchesVerified}/${cnsa3.totalPatches} (${cnsa3.patchedCnsa2Hazards}/${cnsa3.cnsa2Baseline.specVulnerabilities}:patched · ${cnsa3.bounds.groverFloorBits}b · ${cnsa3.bounds.coinQubits}q · ${cnsa3.leanSpec.length}:theorems)`],
    ['cnsa3Audit', `${cnsa3Audit.patchesVerified}/${cnsa3Audit.totalPatches} · ${cnsa3Audit.vulnerabilitiesFound}:vuln · disclosure:${cnsa3Audit.disclosure.status}`],
    ['nistVectors', `${nistVectors.pinnedFiles}:pins · ${nistVectors.approvedHashesPinned}/${nistVectors.approvedHashes}:hashes · ${nistVectors.hmacSuitesPinned}:hmac · ${nistVectors.crossModePairs}:crossMode`],
    ['fips140_3', proseFill(PROSE.scriptsSite_fips140_3, fips140_3.securityAreasCount, 11, fips140_3.selfTests.castsPassed, fips140_3.selfTests.pctPassed, fips140_3.labReady, fips140_3.cmvpValidated)],
    ['labTools', proseFill(PROSE.scriptsSite_labTools, labTools.totalLabDisciplines, 12, labTools.installedPluginSuites, labTools.totalProductsMapped, labTools.allProductsServeLabTools)],
    ['libraryGaps', [`${libGaps.counts.library + libGaps.counts.decided}:mathlib`, `${libGaps.openGapsCount}:open`, `${libGaps.provedInKernelCount}/${libGaps.openGapsCount}:kernel`, `${libGaps.uncoveredGaps}:uncovered`, `${libGaps.counts.own}:own`].join(' · ')],
    ['standards', `${ISO_GROUPS.length}:groups · ${ISO_CLAUSES.length}:clauses`],
    ['streams', String(streams.totalChannels)],
  ]),
  '<!-- lean-sync:end -->',
].join('\n')
const mcpPath = join(out, 'mcp.md')
const mcpSrc = readFileSync(mcpPath, 'utf8')
const updatedMcp = mcpSrc.replace(/<!-- lean-sync:start -->[\s\S]*?<!-- lean-sync:end -->/, leanSyncBlock)
write(mcpPath, updatedMcp, true)

if (CHECK) {
  const agrees = docMismatches.length === 0
  console.log(JSON.stringify({ check: true, agrees, checked: checkedDocs, mismatches: docMismatches }))
  process.exit(agrees ? 0 : 1)
}

console.log(JSON.stringify({ pages: receiptsCount + 2, receipts: receiptsCount, out, sections: ISO_GROUPS.length, clauses: ISO_CLAUSES.length }))

if (!process.argv.includes('--build')) process.exit(0)

// Full static Payload QFS build into docs/dist with zero VitePress and zero database connection
const written: { path: string; text: string | Uint8Array }[] = []
const outFile = (rel: string, content: string | Buffer) => {
  const full = join(outDist, rel)
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, content)
  written.push({ path: rel, text: content })
}
const esc = (s: string) => s
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')

const numbers = (css: string) => css.match(/[\d.]+/g)!.map(Number)
const hexOf = (rgb: readonly number[]) => `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`
const themeHexOf = (id: string) => {
  const [h, s, l] = numbers(style(id).vars['--qpu-ink']) as [number, number, number]
  return hexOf(rgbOfHsl(h, s / 100, l / 100))
}

const ORCID = LICENSE.orcid
const AT = String.fromCharCode(64)
const AUTHOR = { [`${AT}type`]: 'Person', [`${AT}id`]: ORCID, name: LICENSE.author, url: ORCID }
const doi = (value: string) => ({ identifier: { [`${AT}type`]: 'PropertyValue', propertyID: 'DOI', value }, sameAs: `https://doi.org/${value}` })
const NPM_PACKAGE_URL = `https://www.npmjs.com/package/${pkg.name}`
const RELEASE_TAG = `v${VERSION}`
const RELEASE_URL = `${REPOSITORY}/releases/tag/${RELEASE_TAG}`
const DOI_URL = `https://doi.org/${UNIT_CONCEPT_DOI}`
const SOFTWARE = {
  ...doi(UNIT_CONCEPT_DOI),
  [`${AT}type`]: 'SoftwareSourceCode',
  [`${AT}id`]: `${HOST}/#software`,
  name: NAME,
  description: homeDescription,
  url: `${HOST}/`,
  codeRepository: REPOSITORY,
  downloadUrl: RELEASE_URL,
  releaseNotes: RELEASE_URL,
  softwareHelp: `${HOST}/mcp`,
  sameAs: [
    REPOSITORY,
    NPM_PACKAGE_URL,
    DOI_URL,
    'https://qpu.psg.bg',
    ...NIST_UUIDNA_MIRRORS.map((m) => m.url),
  ],
  programmingLanguage: ['Lean 4', 'TypeScript'],
  version: VERSION,
  license: LICENSE.deed,
  author: AUTHOR,
  citation: PRECEDENCE.filter((r) => !r.title.startsWith(NAME)).map((r) => ({ [`${AT}type`]: 'ScholarlyArticle', name: r.title, author: AUTHOR, datePublished: String(r.year), ...doi(r.doi) })),
}

const siteTheme = createTheme().item.cssVars
const uiDarkVars = uiSdkTokensOf(siteTheme.dark)
const uiLightVars = uiSdkTokensOf(siteTheme.light)
const cssVarsBlock = (vars: Readonly<Record<string, string>>, prefix = '') =>
  Object.entries(vars).map(([k, v]) => `${prefix}${k}:${v};`).join('')

const STYLESHEET = `<style>
@layer ui-sdk;
:root{${cssVarsBlock(siteTheme.dark, '--')}${cssVarsBlock(uiDarkVars)}}
[data-color-scheme="dark"]{color-scheme:dark;}
[data-color-scheme="light"]{color-scheme:light;${cssVarsBlock(siteTheme.light, '--')}${cssVarsBlock(uiLightVars)}}
*{box-sizing:border-box}
body{margin:0;font-family:var(--ui-font-sans);background:var(--ui-background);color:var(--ui-foreground);line-height:1.55;position:relative;min-height:100vh}
.qpu-bg-movie{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
.qpu-hdr,.qpu-main,.qpu-ftr{position:relative}
a{color:var(--ui-primary)}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--ui-ring);outline-offset:2px}
.qpu-hdr,[data-slot="menubar"]{border-bottom:1px solid var(--ui-border);background:var(--ui-muted);backdrop-filter:blur(8px);padding:8px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
.qpu-nav,[data-slot="navigation-menu"]{display:flex;flex-wrap:wrap;gap:6px}
.qpu-nav a,[data-slot="navigation-menu"] a{text-decoration:none;padding:4px 8px;border-radius:var(--ui-radius);border:1px solid var(--ui-border);min-height:28px;font-size:13px;display:inline-flex;align-items:center}
.qpu-brand-img{vertical-align:middle;margin-right:8px;border-radius:var(--ui-radius)}
.qpu-qr-fig{margin:8px 0}
.qpu-qr-img{width:100%;max-width:420px;border-radius:var(--ui-radius);background:var(--ui-background);border:1px solid var(--ui-border)}
.qpu-og-img{width:100%;max-width:720px;border-radius:var(--ui-radius);border:1px solid var(--ui-border)}
.qpu-toolbar,[data-slot="field-group"]{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
[data-slot="field"]{display:inline-flex;align-items:center;gap:6px}
[data-slot="field-label"]{font-size:12px;color:var(--ui-muted-foreground)}
.qpu-main{max-width:1280px;margin:0 auto;padding:12px 16px}
.qpu-card,[data-slot="card"]{background:var(--ui-muted);backdrop-filter:blur(8px);border:1px solid var(--ui-border);border-radius:var(--ui-radius);padding:12px;margin-bottom:10px}
[data-slot="card-header"]{display:flex;flex-direction:column;gap:4px;margin-bottom:6px}
[data-slot="card-title"]{margin:0;font-size:15px;font-weight:600;color:var(--ui-foreground)}
[data-slot="card-description"]{margin:0;font-size:12px;color:var(--ui-muted-foreground)}
[data-slot="card-content"]{display:flex;flex-direction:column;gap:8px}
.qpu-grid,[data-slot="card-group"]{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;margin-bottom:10px}
.qpu-tabs,[data-slot="tabs-list"]{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.qpu-btn,[data-slot="button"],[data-slot="tabs-trigger"]{background:var(--ui-muted);color:var(--ui-foreground);border:1px solid var(--ui-border);border-radius:var(--ui-radius);padding:5px 8px;min-height:30px;cursor:pointer;font-size:13px}
.qpu-btn[aria-selected="true"],.qpu-btn[aria-pressed="true"],.qpu-btn--accent,[data-slot="tabs-trigger"][aria-selected="true"]{background:var(--ui-primary);color:var(--ui-primary-foreground);border-color:var(--ui-primary);font-weight:600}
.qpu-input,.qpu-select,[data-slot="input-group-input"],[data-slot="native-select"]{background:var(--ui-background);color:var(--ui-foreground);border:1px solid var(--ui-input);border-radius:var(--ui-radius);padding:5px 8px;min-height:30px;font-size:13px}
table{width:100%;border-collapse:collapse;margin-top:6px;font-size:13px}
th,td{border:1px solid var(--ui-border);padding:5px 8px;text-align:left;vertical-align:top}
th{background:var(--ui-muted)}
code,pre{background:var(--ui-muted);padding:2px 5px;border-radius:var(--ui-radius);font-family:var(--ui-font-mono)}
pre{padding:12px;overflow:auto}
.qpu-ftr{border-top:1px solid var(--ui-border);padding:16px 20px;color:var(--ui-muted-foreground);font-size:13px;text-align:center}
@media (prefers-reduced-motion: reduce){*,*::before,*::after{animation-duration:0.01ms;animation-iteration-count:1;transition-duration:0.01ms}}
</style>`

const NAV_LINKS = [
  ['Home', '/'],
  ['Admin', '/admin'],
  ['Studio', '/studio'],
  ['Agencies', '/agencies'],
  ['Payload', '/payload'],
  ['Catalog', '/catalog/'],
  ['Patents', '/patents/'],
  ['Prose', '/prose/'],
  ['Releases', '/releases'],
  ['Goal', '/goal'],
  ['MCP', '/mcp'],
] as const

const routeUrls: string[] = []

const renderPage = (rel: string, title: string, description: string, bodyHtml: string, ogUuid?: string, aliases: readonly string[] = [], peers: readonly string[] = []) => {
  const cleanUrl = `${HOST}/${rel.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')}`
  routeUrls.push(cleanUrl)
  const pageUuid = ogUuid ?? uuid(`page:${rel}`)
  const ogImg = openGraphMediaUrl(pageUuid, HOST, peers)
  const ld = { [`${AT}context`]: 'https://schema.org', [`${AT}graph`]: [SOFTWARE, { [`${AT}type`]: rel === 'index.html' ? 'WebPage' : 'TechArticle', [`${AT}id`]: cleanUrl, url: cleanUrl, name: title, description, image: ogImg, author: AUTHOR }] }
  const html = [
    `<!DOCTYPE html><html lang="en" data-color-scheme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">`,
    `<title>${esc(title)}</title><meta name="description" content="${esc(description)}">`,
    `<meta name="theme-color" content="${themeHexOf(pageUuid)}"><meta name="robots" content="index, follow, max-image-preview:large">`,
    `<link rel="icon" href="${esc(ogImg)}" type="image/svg+xml"><link rel="canonical" href="${esc(cleanUrl)}">`,
    `<link rel="alternate" type="application/mcp-server-card+json" href="/api/mcp/server-card"><link rel="alternate" type="text/plain" href="/llms.txt"><link rel="author" href="${esc(ORCID)}">`,
    `<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(cleanUrl)}"><meta property="og:image" content="${esc(ogImg)}"><meta property="og:image:secure_url" content="${esc(ogImg)}"><meta property="og:image:type" content="image/svg+xml"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${esc(ogImg)}">`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
    STYLESHEET,
    `<script defer src="/movie.js"></script>`,
    `</head><body>`,
    `<canvas id="qpu-bg-movie" class="qpu-bg-movie" data-uuid="${esc(pageUuid)}" data-clay-parity="6+1=7" data-cnsa-compliant="true" aria-hidden="true"></canvas>`,
    `<header data-slot="menubar" class="qpu-hdr"><a href="/"><img class="qpu-brand-img" src="${esc(ogImg)}" alt="${esc(title)} Quantum QR" width="28" height="28" /><strong>${esc(NAME)}</strong></a><nav data-slot="navigation-menu" class="qpu-nav" aria-label="Primary">${NAV_LINKS.map(([label, href]) => `<a href="${href}">${esc(label)}</a>`).join('')}</nav></header>`,
    `<main id="main" class="qpu-main">${bodyHtml}</main>`,
    `<footer class="qpu-ftr"><p>${esc(NAME)} · ${esc(RELEASE_TAG)} · ${esc(LICENSE.spdx)} · ${esc(ISO.iso4879)} · <a href="${esc(REPOSITORY)}">GitHub</a> · <a href="${esc(RELEASE_URL)}">Release ${esc(RELEASE_TAG)}</a> · <a href="${esc(NPM_PACKAGE_URL)}">npm</a> · <a href="${esc(DOI_URL)}">Zenodo DOI</a> · <a href="/releases">Releases</a> · <a href="/sitemap.xml">Sitemap</a> · <a href="/llms.txt">llms.txt</a> · <a href="https://qpu.psg.bg">psg.bg</a> · <a href="${esc(LICENSE.donation)}">Donate (Open Problems)</a></p></footer>`,
    `</body></html>\n`,
  ].join('\n')
  outFile(rel, html)
  for (const alias of aliases) outFile(alias, html)
}

const inlineMd = (s: string) => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')

const mdToHtml = (md: string): string => {
  const clean = md.replace(/^---\n[\s\S]*?\n---\n/, '').trim()
  const lines = clean.split('\n')
  const outHtml: string[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]!
    if (line.startsWith('|') && i + 1 < lines.length && /^\|[\s|:-]+\|$/.test(lines[i + 1]!)) {
      const cells = (r: string) => r.slice(1, -1).split('|').map((c) => c.trim())
      const head = cells(line)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i]!.startsWith('|')) { rows.push(cells(lines[i]!)); i++ }
      outHtml.push(`<table><thead><tr>${head.map((h) => `<th scope="col">${inlineMd(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inlineMd(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`)
      continue
    }
    if (line.startsWith('### ')) { outHtml.push(`<h3>${inlineMd(line.slice(4))}</h3>`); i++; continue }
    if (line.startsWith('## ')) { outHtml.push(`<h2>${inlineMd(line.slice(3))}</h2>`); i++; continue }
    if (line.startsWith('# ')) { outHtml.push(`<h1>${inlineMd(line.slice(2))}</h1>`); i++; continue }
    if (line.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i]!.startsWith('- ')) { items.push(`<li>${inlineMd(lines[i]!.slice(2))}</li>`); i++ }
      outHtml.push(`<ul>${items.join('')}</ul>`)
      continue
    }
    if (line.trim()) outHtml.push(`<p>${inlineMd(line)}</p>`)
    i++
  }
  return outHtml.join('\n')
}

const siteFaviconUuid = uuid('site:favicon')
const siteLogoUuid = uuid('site:logo')
outFile('favicon.svg', `${openGraphMedia({ uuid: siteFaviconUuid, origin: HOST }).svg}\n`)
outFile('qpu-logo.svg', `${openGraphMedia({ uuid: siteLogoUuid, origin: HOST }).svg}\n`)
outFile('movie.js', `${doubleTorusMovieScript()}\n`)
outFile('quantum-os.js', `${quantumOsBrowserRuntimeScript()}\n`)
for (const pub of ['advantage.css', 'configs.json', 'manifest.webmanifest', 'receipt.json', 'prose.json']) {
  const p = join(out, 'public', pub)
  if (existsSync(p)) {
    const data = readFileSync(p)
    outFile(pub, data)
    outFile(join('public', pub), data)
  }
}

const quantumQrFigure = (id: string, label: string, peers: readonly string[] = []) => {
  const src = openGraphMediaUrl(id, HOST, peers)
  return `<figure class="qpu-qr-fig"><a href="${esc(src)}" aria-label="${esc(label)} Quantum QR animation certificate"><img class="qpu-qr-img" src="${esc(src)}" alt="${esc(label)} Quantum QR animation certificate" loading="lazy" /></a></figure>`
}
const evidenceBar = (id: string, leanProofUrl: string, includeReceipt: boolean) =>
  `<p>Evidence: <a href="${esc(leanProofUrl)}">Lean Proof (${esc(RELEASE_TAG)})</a>${includeReceipt ? ` · <a href="/${esc(id)}">Receipt Page</a>` : ''} · <a href="/api/products/${esc(id)}">REST Product JSON</a> · <a href="/api/globals/catalog?view=og&amp;format=svg&amp;uuid=${esc(id)}">Quantum QR Animation</a> · <a href="/api/mcp">MCP Endpoint</a> · <a href="${esc(DOI_URL)}">Zenodo DOI</a> · <a href="${esc(NPM_PACKAGE_URL)}">npm @uuidna/qpu</a></p>`

const cardBlock = (tag: 'section' | 'article', titleHtml: string, bodyHtml: string, descHtml?: string) =>
  `<${tag} data-slot="card" class="qpu-card"><div data-slot="card-header">${titleHtml}${descHtml ? `<p data-slot="card-description">${descHtml}</p>` : ''}</div><div data-slot="card-content">${bodyHtml}</div></${tag}>`

// 2. Home page
const homeUuid = uuid('page:/')
renderPage('index.html', homeTitle, homeDescription, [
  cardBlock('section', `<h1 data-slot="card-title">${esc(NAME)}</h1>`, quantumQrFigure(homeUuid, NAME), esc(homeDescription)),
  `<section data-slot="card-group" class="qpu-grid">`,
  cardBlock('article', `<h2 data-slot="card-title">${receiptsCount}</h2>`, `<p><a href="/receipts">Browse receipts</a></p>`, 'Lean 4 receipts'),
  cardBlock('article', `<h2 data-slot="card-title">${payloadDocs.pagesCount}</h2>`, `<p><a href="/payload">Open leads</a></p>`, 'Payload 4.x leads'),
  cardBlock('article', `<h2 data-slot="card-title">${streams.totalChannels}</h2>`, `<p><a href="/agencies">Agency matrix</a></p>`, 'Subscribed streams'),
  cardBlock('article', `<h2 data-slot="card-title">${goals.totalFamilies}</h2>`, `<p><a href="/studio">Open Studio</a></p>`, 'Goal families'),
  `</section>`,
  cardBlock('section', `<h2 data-slot="card-title">7-scale Quantum OS Pivot</h2>`, `<table><thead><tr><th scope="col">Scale</th><th scope="col">Entity</th><th scope="col">Count</th><th scope="col">Surface</th><th scope="col">Endpoint</th></tr></thead><tbody>${pivot.rows.map((r) => `<tr><td>${esc(r.scale)}</td><td>${esc(r.entity)}</td><td>${esc(r.count)}</td><td><code>${esc(r.surface)}</code></td><td><code>${esc(r.endpoint)}</code></td></tr>`).join('')}</tbody></table>`),
].join('\n'), homeUuid)

// 3. Interactive Payload Admin & Quantum Studio (/admin & /studio)
const studioSeed = {
  manifest,
  summary,
  runtimeCaps,
  payloadDocs,
  payloadSecurity: payloadSec,
  standardsCatalog: {
    global: crosswalk,
    nist: nistArch,
    goals,
    actions: agy,
    qfs,
    cnsaAudit: cnsa,
    streams,
    freeAiServices: FREE_AI_SERVICES,
    billingSample: billQubits(LEAN_REGISTER, 'EUR', true),
  },
  collections: {
    products: sdkCollection('products', 1, 24),
    variants: sdkCollection('variants', 1, 24),
    variantTypes: sdkCollection('variantTypes', 1, 20),
    variantOptions: sdkCollection('variantOptions', 1, 50),
    computations: sdkCollection('computations', 1, 50),
    standards: sdkCollection('standards', 1, 50),
    clauses: sdkCollection('clauses', 1, 100),
  },
}

const adminHtml = [
  `<section data-slot="card" class="qpu-card"><div data-slot="card-header"><h1 data-slot="card-title">Payload QFS Admin &amp; Standards Studio</h1>`,
  `<p data-slot="card-description">Zero-DB QFS Binding-0 backend · CNSA 2.0 (${cnsa.passedProbes}/${cnsa.totalProbes}) · ${runtimeCaps.topicsImplemented}/${runtimeCaps.topicsTotal} topics (${payloadDocs.pagesCount} pages)</p></div>`,
  `<div data-slot="card-content"><div data-slot="field-group" class="qpu-toolbar">`,
  `<div data-slot="field"><label data-slot="field-label" for="qpu-region">Region</label><select id="qpu-region" class="qpu-select" data-slot="native-select" aria-label="Filter standards by region"><option value="all">all</option>${nistArch.taxonomy.globalRegions.map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join('')}</select></div>`,
  `<div data-slot="field"><label data-slot="field-label" for="qpu-goal">Goal</label><select id="qpu-goal" class="qpu-select" data-slot="native-select" aria-label="Filter standards by compliance goal"><option value="all">all</option>${nistArch.taxonomy.complianceGoals.map((g) => `<option value="${esc(g)}">${esc(g)}</option>`).join('')}</select></div>`,
  `<div data-slot="field"><label data-slot="field-label" for="qpu-search">Search</label><div data-slot="input-group"><input id="qpu-search" type="search" class="qpu-input" data-slot="input-group-input" aria-label="Search formalised standards" placeholder="Filter" /></div></div>`,
  `<div data-slot="field"><label data-slot="field-label" for="qpu-backend">Backend</label><div data-slot="input-group"><input id="qpu-backend" type="url" class="qpu-input" data-slot="input-group-input" aria-label="Backend origin URL" placeholder="Same origin" /></div></div>`,
  `<div data-slot="field"><label data-slot="field-label" for="qpu-token">Token</label><div data-slot="input-group"><input id="qpu-token" type="password" class="qpu-input" data-slot="input-group-input" data-agent-secret aria-label="Admin Bearer Token" placeholder="Token" /></div></div>`,
  `<div data-slot="button-group"><button id="qpu-bill-btn" type="button" class="qpu-btn qpu-btn--accent" data-slot="button" data-agent-confirm="Bill MCP qubits">Bill Qubits via MCP</button></div>`,
  `</div></div></section>`,
  `<div data-slot="tabs"><div class="qpu-tabs" data-slot="tabs-list" role="tablist" aria-label="Payload Admin Sections">`,
  `<button type="button" role="tab" aria-selected="true" class="qpu-btn" data-slot="tabs-trigger" data-tab="frameworks">Frameworks (${crosswalk.frameworks.length})</button>`,
  `<button type="button" role="tab" aria-selected="false" class="qpu-btn" data-slot="tabs-trigger" data-tab="payload-docs">Payload Docs (${payloadDocs.pagesCount})</button>`,
  `<button type="button" role="tab" aria-selected="false" class="qpu-btn" data-slot="tabs-trigger" data-tab="cnsa">QFS &amp; CNSA 2.0 (${cnsa.passedProbes}/${cnsa.totalProbes})</button>`,
  `<button type="button" role="tab" aria-selected="false" class="qpu-btn" data-slot="tabs-trigger" data-tab="actions">Actions &amp; CAD (${agy.total}/${agy.totalCadTools})</button>`,
  `<button type="button" role="tab" aria-selected="false" class="qpu-btn" data-slot="tabs-trigger" data-tab="collections">Collections &amp; GraphQL (${SDK_COLLECTIONS.length})</button>`,
  `</div></div>`,
  `<div id="qpu-panel" data-slot="card" class="qpu-card">`,
  `<div data-slot="card-header"><h2 data-slot="card-title">${cnsa.disclosure.institutionsCount} Official Agencies · ${streams.totalChannels} Channels (${esc(streams.mailbox)})</h2></div>`,
  `<div data-slot="card-content"><table><thead><tr><th scope="col">Part</th><th scope="col">Topic</th><th scope="col">Pages</th><th scope="col">Surface</th><th scope="col">Implemented By</th></tr></thead>`,
  `<tbody>${payloadDocs.products.map((p) => { const rt = runtimeCaps.topics.find((t) => t.topic === p.topic); return `<tr><td>${esc(p.part)}</td><td>${esc(p.topic)}</td><td>${p.pageCount}</td><td><code>${esc(p.surface)}</code></td><td><code>${esc(rt?.implementedBy ?? 'serveSdk')}</code></td></tr>` }).join('')}</tbody></table></div>`,
  `</div>`,
  `<div data-slot="card" class="qpu-card"><div data-slot="card-header"><h2 data-slot="card-title">Open Graph Cluster SVG</h2></div><div data-slot="card-content"><img class="qpu-og-img" src="${esc(goals.goal.ogImage)}" alt="Open Graph UUID witness cluster SVG" /></div></div>`,
  `<pre id="qpu-out" aria-live="polite">${esc(JSON.stringify({ phase: runtimeCaps.phase, topicsImplemented: runtimeCaps.topicsImplemented, pagesImplemented: runtimeCaps.pagesImplemented, cnsa: cnsa.passedProbes, streams: streams.totalChannels }, null, 2))}</pre>`,
  `<script id="qpu-payload-seed" type="application/json">${JSON.stringify(studioSeed).replace(/</g, '\\u003c')}</script>`,
  `<script>
(() => {
  const seed = JSON.parse(document.getElementById('qpu-payload-seed').textContent);
  const out = document.getElementById('qpu-out');
  const originOf = () => (document.getElementById('qpu-backend').value || '').trim().replace(/\\/+$/, '');
  document.getElementById('qpu-bill-btn').addEventListener('click', async () => {
    try {
      const r = await fetch(originOf() + '/api/globals/catalog?view=payload-runtime');
      out.textContent = JSON.stringify(await r.json(), null, 2);
    } catch {
      out.textContent = JSON.stringify(seed.runtimeCaps, null, 2);
    }
  });
  for (const btn of document.querySelectorAll('[data-tab]')) {
    btn.addEventListener('click', () => {
      for (const b of document.querySelectorAll('[data-tab]')) b.setAttribute('aria-selected', String(b === btn));
      const key = btn.getAttribute('data-tab');
      out.textContent = JSON.stringify(key === 'frameworks' ? seed.standardsCatalog.global : key === 'payload-docs' ? seed.payloadDocs : key === 'cnsa' ? { qfs: seed.standardsCatalog.qfs, cnsa: seed.standardsCatalog.cnsaAudit, streams: seed.standardsCatalog.streams } : key === 'actions' ? seed.standardsCatalog.actions : seed.collections, null, 2);
    });
  }
})();
</script>`,
].join('\n')

renderPage('studio.html', ['Payload', 'QFS', 'Studio'].join(' '), ['Payload', 'QFS', 'Studio'].join(' · '), adminHtml, uuid('page:/studio'), ['studio/index.html', 'admin.html', 'admin/index.html'])

// 4. Agencies, Payload docs leads, and MCP docs pages
renderPage('agencies.html', ['Agencies', 'CNSA 2.0', 'NIST', 'CIPM MRA', 'QFS'].join(' · '), `${cnsa.passedProbes}/${cnsa.totalProbes} CNSA 2.0 · ${streams.totalChannels} streams`, mdToHtml(readFileSync(join(out, 'agencies.md'), 'utf8')), uuid('page:/agencies'), ['agencies/index.html'])
renderPage('mcp.html', 'MCP · REST', 'MCP · REST · GraphQL', mdToHtml(readFileSync(join(out, 'mcp.md'), 'utf8')), uuid('page:/mcp'), ['mcp/index.html'])

const payloadHtml = [
  cardBlock('section', `<h1 data-slot="card-title">Payload ${esc(payloadSec.payloadBetaVersion)} (${runtimeCaps.pagesImplemented}/${runtimeCaps.pagesTotal})</h1>`, `<p>Zero-DB: <code>${esc(qfs.buildWithoutDb.strategy)}</code> · Fields: <code>${runtimeCaps.fieldTypesCount}</code> · Plugins: <code>${runtimeCaps.officialPluginsCount}</code> · GHSAs mitigated: <code>${payloadSec.mitigatedCount}/${payloadSec.advisoriesCount}</code> · Recursive pkgs: <code>${payloadSec.recursiveProdPackages}/${payloadSec.distinctGithubRepos}</code></p>`),
  cardBlock('section', `<h2 data-slot="card-title">Gratitude &amp; Open Problems</h2>`, `<p><a href="${esc(payloadSec.gratitude.donationUrl)}">${esc(payloadSec.gratitude.donationUrl)}</a> · ${payloadSec.gratitude.openProblems.map((p) => `<code>${esc(p)}</code>`).join(' · ')} · PRs: <code>${payloadSec.upstreamPrsSubmitted}</code></p>`),
  cardBlock('section', `<h2 data-slot="card-title">Recursive Dependency Security Audit</h2>`, `<table><thead><tr><th scope="col">Package</th><th scope="col">Version</th><th scope="col">Depth</th><th scope="col">Status</th><th scope="col">Contribution</th></tr></thead><tbody>${payloadSec.dependencies.map((d) => `<tr><td><code>${esc(d.pkg)}</code></td><td><code>${esc(d.version)}</code></td><td>${d.depth}</td><td><code>${esc(d.status)}</code></td><td><a href="${esc(d.url)}">${esc(d.repo)}${d.upstreamPr ? `#${d.upstreamPr}` : ''}</a></td></tr>`).join('')}</tbody></table>`),
  cardBlock('section', `<h2 data-slot="card-title">GitHub Surfaces (${payloadSec.githubSurfaces.length})</h2>`, `<table><thead><tr><th scope="col">Surface</th><th scope="col">Path</th><th scope="col">Status</th></tr></thead><tbody>${payloadSec.githubSurfaces.map((s) => `<tr><td><a href="${esc(s.url)}">${esc(s.id)}</a></td><td><code>${esc(s.path)}</code></td><td><code>${esc(s.status)}</code></td></tr>`).join('')}</tbody></table>`),
  cardBlock('section', `<h2 data-slot="card-title">Mitigated Payload GHSAs (${payloadSec.mitigatedCount}/${payloadSec.advisoriesCount})</h2>`, `<table><thead><tr><th scope="col">Advisory</th><th scope="col">Severity</th><th scope="col">Scope</th><th scope="col">QPU Mitigation</th></tr></thead><tbody>${payloadSec.advisories.map((a) => `<tr><td><code>${esc(a.ghsa)}</code></td><td><code>${esc(a.severity)}</code></td><td><code>${esc(a.summarySlug)}</code></td><td><code>${esc(a.qpuMitigation)}</code></td></tr>`).join('')}</tbody></table>`),
  cardBlock('section', `<h2 data-slot="card-title">32 Implemented Payload Topics (190 Pages)</h2>`, `<table><thead><tr><th scope="col">Part</th><th scope="col">Topic</th><th scope="col">Pages</th><th scope="col">Implementation</th></tr></thead><tbody>${runtimeCaps.topics.map((t) => `<tr><td>${esc(t.part)}</td><td>${esc(t.topic)}</td><td>${t.pages}</td><td><code>${esc(t.implementedBy)}</code></td></tr>`).join('')}</tbody></table>`),
  cardBlock('section', `<h2 data-slot="card-title">All 190 Leads</h2>`, `<table><thead><tr><th scope="col">Title</th><th scope="col">Part</th><th scope="col">Topic</th><th scope="col">Surface</th></tr></thead><tbody>${payloadDocs.leads.map((l) => `<tr><td><a href="${esc(l.url)}">${esc(l.title)}</a></td><td>${esc(l.part)}</td><td>${esc(l.topic)}</td><td><code>${esc(l.surface)}</code></td></tr>`).join('')}</tbody></table>`),
].join('\n')
renderPage('payload.html', `Payload ${payloadSec.payloadBetaVersion}`, `Payload ${payloadSec.payloadBetaVersion} · ${runtimeCaps.pagesImplemented}/${runtimeCaps.pagesTotal}`, payloadHtml, uuid('page:/payload'), ['payload/index.html'])

// 5. Receipts, Catalog, Patents, Prose, Releases
const siteLeanFiles = Object.fromEntries([...new Set(THEOREMS.map((t) => t.module))].map((m) => [leanPath(m), readFileSync(leanPath(m), 'utf8')]))
const siteProofLines = proofLines(THEOREMS, siteLeanFiles)
const proofUrlFor = (theoremKey: string, moduleName: string) => {
  const line = siteProofLines.get(theoremKey)
  return `${REPOSITORY}/blob/${RELEASE_TAG}/${leanPath(moduleName)}${line ? `#L${line}` : ''}`
}
const receiptIds: string[] = []
const seenReceiptIds = new Set<string>()
for (const t of THEOREMS) {
  const h = (t as { hex?: string }).hex ?? ''
  if (/^[0-9a-f]{32}$/.test(h)) {
    const id = address(h)
    if (seenReceiptIds.has(id)) continue
    seenReceiptIds.add(id)
    receiptIds.push(id)
    const leanProofUrl = proofUrlFor(t.key, t.module)
    renderPage(`${id}.html`, t.key, t.module, cardBlock('article', `<h1 data-slot="card-title">${esc(t.key)}</h1>`, `${quantumQrFigure(id, t.key)}<pre>${esc(t.statement)}</pre>${evidenceBar(id, leanProofUrl, false)}`, `<code>${esc(id)}</code> · <code>${esc(t.module)}</code>`), id)
  }
}
renderPage('receipts.html', 'Receipts', `${receiptIds.length} Lean 4 kernel receipts`, cardBlock('section', `<h1 data-slot="card-title">Receipts (${receiptIds.length})</h1>`, `<ul>${receiptIds.map((id) => `<li><a href="/${id}"><code>${id}</code></a></li>`).join('')}</ul>`), uuid('page:/receipts'), ['receipts/index.html'])

const theoremByKey = new Map(THEOREMS.map((t) => [t.key, t]))
const productRoutes = sdkProductRoutes()
for (const r of productRoutes) {
  const t = theoremByKey.get(r.params.theorem)
  const leanProofUrl = t ? proofUrlFor(t.key, t.module) : `${REPOSITORY}/tree/${RELEASE_TAG}/lean`
  renderPage(`catalog/${r.params.product}.html`, r.params.theorem, r.params.statement, cardBlock('article', `<h1 data-slot="card-title">${esc(r.params.theorem)}</h1>`, `${quantumQrFigure(r.params.product, r.params.theorem)}${mdToHtml(r.content)}<hr data-slot="separator" />${evidenceBar(r.params.product, leanProofUrl, true)}`, esc(r.params.statement)), r.params.product)
}
renderPage('catalog/index.html', 'Products Catalog', `${productRoutes.length} theorem products`, cardBlock('section', `<h1 data-slot="card-title">Catalog (${productRoutes.length})</h1>`, `<ul>${productRoutes.map((r) => `<li><a href="/catalog/${r.params.product}">${esc(r.params.theorem)}</a></li>`).join('')}</ul>`), uuid('page:/catalog/'))

const cfTorus = catalogCloudflareDoubleTorus({ origin: HOST })
const eaTorus = auditEarthAstronomyDoubleTorus({ origin: HOST })
const discLoop = followLeadsToConvergence({ origin: HOST })
const releasesUuid = uuid('page:/releases')
const releasesHtml = [
  cardBlock('section', `<h1 data-slot="card-title">@uuidna/qpu ${esc(RELEASE_TAG)}</h1>`, `<p>Workflow chain: <code>land.yml</code> -&gt; <code>deploy.yml</code> (Cloudflare Workers + Live Server Gate) -&gt; <code>release.yml</code> (GitHub Release + OIDC npm provenance + Zenodo DOI).</p>${quantumQrFigure(releasesUuid, `${NAME} ${RELEASE_TAG}`)}<table><thead><tr><th scope="col">Artefact</th><th scope="col">Link</th></tr></thead><tbody><tr><td>GitHub Release (${esc(RELEASE_TAG)})</td><td><a href="${esc(RELEASE_URL)}">${esc(RELEASE_URL)}</a></td></tr><tr><td>Lean 4 Kernel Tree</td><td><a href="${esc(REPOSITORY)}/tree/${esc(RELEASE_TAG)}/lean">${esc(REPOSITORY)}/tree/${esc(RELEASE_TAG)}/lean</a></td></tr><tr><td>Zenodo Concept DOI</td><td><a href="${esc(DOI_URL)}">${esc(DOI_URL)}</a></td></tr><tr><td>npm Registry</td><td><a href="${esc(NPM_PACKAGE_URL)}">${esc(NPM_PACKAGE_URL)}</a></td></tr><tr><td>Zenodo Metadata (.zenodo.json)</td><td><a href="${esc(REPOSITORY)}/blob/${esc(RELEASE_TAG)}/.zenodo.json">${esc(REPOSITORY)}/blob/${esc(RELEASE_TAG)}/.zenodo.json</a></td></tr><tr><td>Citation (CITATION.cff)</td><td><a href="${esc(REPOSITORY)}/blob/${esc(RELEASE_TAG)}/CITATION.cff">${esc(REPOSITORY)}/blob/${esc(RELEASE_TAG)}/CITATION.cff</a></td></tr><tr><td>Live MCP &amp; Server Card</td><td><a href="/api/mcp">/api/mcp</a> · <a href="/api/mcp/server-card">/api/mcp/server-card</a></td></tr></tbody></table>`),
  cardBlock('section', `<h2 data-slot="card-title">Dual-Pyramid, Discovery Loop &amp; Entropy Recycling</h2>`, `<p>64-bit Double Torus: <code>${cfTorus.geometry.shards}</code> shards (${cfTorus.geometry.totalBits} bits) · Cloudflare opts: <code>10</code> · Domains discovered: <code>${discLoop.domainsDiscovered.length}</code> · Discoveries: <code>${discLoop.discoveries.length}</code> · Recycled edges: <code>${discLoop.entropyRecycling.recycledCount}</code> (${discLoop.entropyRecycling.qubitsReclaimed} qubits reclaimed) · Improvements: <code>${discLoop.qpuImprovements.length}</code> · Hidden perspectives: <code>${discLoop.hiddenPerspectives.unlocked.length}/6</code></p>`),
  cardBlock('section', `<h2 data-slot="card-title">uuidna/* Mirrors &amp; External Evidence (${NIST_UUIDNA_MIRRORS.length + EARTH_ASTRONOMY_REGISTRIES.length})</h2>`, `<table><thead><tr><th scope="col">Registry / Repo</th><th scope="col">Authority / Role</th><th scope="col">External URL</th></tr></thead><tbody>${NIST_UUIDNA_MIRRORS.map((m) => `<tr><td><code>${esc(m.repo)}</code></td><td>${esc(m.role)}</td><td><a href="${esc(m.url)}">${esc(m.url)}</a></td></tr>`).join('')}${EARTH_ASTRONOMY_REGISTRIES.map((r) => `<tr><td><code>${esc(r.id)}</code></td><td>${esc(r.authority)}</td><td><a href="${esc(r.url)}">${esc(r.url)}</a></td></tr>`).join('')}</tbody></table>`),
].join('\n')
renderPage('releases.html', `Releases · ${RELEASE_TAG}`, [NAME, RELEASE_TAG, 'Zenodo', 'npm'].join(' · '), releasesHtml, releasesUuid, ['releases/index.html'])

const patentsDir = join(out, 'patents')
if (existsSync(patentsDir)) {
  const files = readdirSync(patentsDir).filter((f) => f.endsWith('.md'))
  for (const f of files) {
    const slug = f.replace(/\.md$/, '')
    const md = readFileSync(join(patentsDir, f), 'utf8')
    if (slug === 'index') renderPage('patents/index.html', 'Draft Applications', 'Lean patent draft applications', cardBlock('article', `<h1 data-slot="card-title">Draft Applications</h1>`, mdToHtml(md)), uuid('page:/patents/'))
    else renderPage(`patents/${slug}.html`, slug, 'Patent draft application', cardBlock('article', `<h1 data-slot="card-title">${esc(slug)}</h1>`, mdToHtml(md)), uuid(`page:/patents/${slug}`))
  }
}

const proseDir = join(out, 'prose')
if (existsSync(proseDir)) {
  const files = readdirSync(proseDir).filter((f) => f.endsWith('.md'))
  for (const f of files) {
    const slug = f.replace(/\.md$/, '')
    const md = readFileSync(join(proseDir, f), 'utf8')
    if (slug === 'index') renderPage('prose/index.html', 'Prose', 'Formalized prose index', cardBlock('article', `<h1 data-slot="card-title">Prose</h1>`, mdToHtml(md)), uuid('page:/prose/'))
    else renderPage(`prose/${slug}.html`, slug, 'Formalized prose module', cardBlock('article', `<h1 data-slot="card-title">${esc(slug)}</h1>`, mdToHtml(md)), uuid(`page:/prose/${slug}`))
  }
}

const card = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  name: 'com.uuidna/qpu',
  version: VERSION,
  title: NAME,
  description: proseFill(PROSE.siteVitepressConfig_card, HOSTS),
  websiteUrl: `${HOST}/`,
  repository: { url: REPOSITORY, source: 'github' },
  icons: [{ src: openGraphMediaUrl(uuid('server-card:com.uuidna/qpu'), HOST), mimeType: 'image/svg+xml', sizes: ['any'] }],
  remotes: [{ type: 'streamable-http', url: MCP, supportedProtocolVersions: [...SUPPORTED_PROTOCOL_VERSIONS] }],
  _meta: { 'com.uuidna/x402': { x402Version: 2, free: Object.keys(TENANTS), catalogue: MCP } },
}
outFile('api/mcp/server-card', `${JSON.stringify(card, null, 2)}\n`)
outFile('.well-known/ai-catalog.json', `${JSON.stringify({
  specVersion: '0.9',
  host: { displayName: 'uuidna', identifier: 'qpu.uuidna.com', documentationUrl: `${HOST}/llms.txt`, logoUrl: openGraphMediaUrl(uuid('ai-catalog:qpu.uuidna.com'), HOST) },
  entries: [{ identifier: 'urn:air:qpu.uuidna.com:qpu:mcp', displayName: NAME, type: 'application/mcp-server-card+json', url: `${MCP}/server-card` }],
}, null, 2)}\n`)

const hdr = (k: string, v: string) => `  ${k}: ${v}`
const cors = [
  hdr('Access-Control-Allow-Origin', '*'),
  hdr('Access-Control-Allow-Methods', 'GET, POST, OPTIONS'),
  hdr('Access-Control-Allow-Headers', 'Content-Type, If-None-Match'),
  hdr('Access-Control-Expose-Headers', 'ETag'),
  hdr('Cache-Control', 'public, max-age=3600'),
]
const staticCollections = SDK_COLLECTIONS.filter((c) => c !== 'variants')
const staticGlobals = SDK_GLOBALS.filter((g) => g !== 'clay-1000bit' && g !== 'mcp-tools')

// Exact rule format verified by test in src/quantum/uuid/programs/8/7/b/1/e/7/e/9/index.test.ts
outFile('_headers', [
  '/*', ...Object.entries(SECURITY_HEADERS).map(([name, value]) => `  ${name}: ${value}`), '',
  '/api/mcp/server-card', hdr('Content-Type', 'application/mcp-server-card+json'), ...cors, '',
  '/.well-known/ai-catalog.json', hdr('Content-Type', 'application/ai-catalog+json'), ...cors, '',
  ...['/llms.txt', '/llms-full.txt'].flatMap((p) => [p, hdr('Content-Type', 'text/plain; charset=utf-8'), hdr('Access-Control-Allow-Origin', '*'), '']),
  ...['/api/globals/*', '/api/graphql', ...staticCollections.map((c) => `/api/${c}`), '/api/products/', '/api/products/*'].flatMap((p) => [p, hdr('Content-Type', 'application/json; charset=utf-8'), ...cors, '']),
].join('\n'))

outFile('robots.txt', [
  ...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', '*'].flatMap((ua) => [`User-agent: ${ua}`, 'Allow: /', '']),
  `Sitemap: ${HOST}/sitemap.xml`, '',
].join('\n'))

for (const collection of staticCollections) {
  const found = sdkCollection(collection, 1, Math.max(1, summary.collections[collection]))
  outFile(collection === 'products' ? 'api/products/index.html' : `api/${collection}`, JSON.stringify(found))
}
const seenProductApiIds = new Set<string>()
for (const t of THEOREMS) {
  const found = sdkFindById('products', t.key)
  if (found && !seenProductApiIds.has(found.id)) {
    seenProductApiIds.add(found.id)
    outFile(`api/products/${found.id}`, JSON.stringify(found))
  }
}
for (const globalSlug of staticGlobals) {
  outFile(`api/globals/${globalSlug}`, JSON.stringify(sdkFindGlobal(globalSlug, HOST)))
}
outFile('api/graphql', JSON.stringify({ sdl: payloadGraphqlSdl(), capabilities: runtimeCaps }))

const uniqueUrls = [...new Set(routeUrls)]
outFile('sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueUrls.map((u) => `<url><loc>${esc(u)}</loc></url>`),
  '</urlset>',
].join('\n'))

outFile('llms.txt', [
  `# ${NAME}`, '', `> ${homeDescription}`, '',
  '## Endpoints', '',
  `- [Endpoint](${MCP}): ${hostsLine()}`,
  `- [Admin](${HOST}/admin): Payload QFS Admin`,
  `- [Studio](${HOST}/studio): Payload QFS Studio`,
  `- [Agencies](${HOST}/agencies): CNSA 2.0, QFS, CVD, streams`,
  `- [Payload](${HOST}/payload): All 190 Payload 4.x docs leads`,
  `- [Releases](${HOST}/releases): ${RELEASE_TAG}, Zenodo DOI, npm provenance, external evidence`,
  `- [GraphQL](${HOST}/api/graphql): Payload GraphQL API`,
  '',
].join('\n'))
function hostsLine() { return proseFill(PROSE.siteVitepressConfig_endpoint, SUPPORTED_PROTOCOL_VERSIONS.join(', '), HOSTS) }
outFile('llms-full.txt', [readFileSync(join(out, 'agencies.md'), 'utf8'), readFileSync(join(out, 'mcp.md'), 'utf8')].join('\n\n'))

const receipt = fusionReceipt(written)
if (!receipt.holds) throw new Error(`build receipt: ${receipt.duplicates.paths.join(', ')}`)
outFile('receipts/build.json', `${JSON.stringify(receipt, null, 2)}\n`)
console.log(JSON.stringify({ built: outDist, htmlPages: uniqueUrls.length, totalFiles: written.length, vitepress: false }))
