// Pure Payload QFS site & Admin builder: every page, REST seed, GraphQL schema, discovery manifest, and WCAG 2.2 AA Studio UI built with zero VitePress and zero database connection.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { SUPPORTED_PROTOCOL_VERSIONS } from '@modelcontextprotocol/server'
import { THEOREMS } from '../src/quantum/uuid/programs/3/f/0/e/7/a/6/f/index.ts'
import { leanPath, proofLines } from '../src/quantum/uuid/programs/e/1/c/6/d/e/b/3/index.ts'
import { NIST_UUIDNA_MIRRORS } from '../src/quantum/uuid/programs/nist/index.ts'
import { ISO, ISO_CLAUSES, ISO_GROUPS } from '../src/quantum/uuid/programs/b/4/2/5/4/0/d/7/index.ts'
import { LEAN_REGISTER, openGraphMediaUrl, stamp, style, uuid } from '../src/quantum/uuid/programs/2/7/1/a/7/6/4/9/index.ts'
import { buildQuantumOsCadModel, doubleTorusMovieScript, enforceStrictCadSvg, handleToGlagoliticSpeech, openGraphMedia, purgeNonCadSvgs, qpuCoreLogoSvg, quantumOsBrowserRuntimeScript } from '../src/quantum/uuid/programs/8/9/f/f/0/b/a/3/index.ts'
import { createTheme, rgbOfHsl, uiSdkTokensOf } from '../src/quantum/uuid/programs/7/2/1/a/a/e/7/d/index.ts'
import { BACKEND_ORIGIN, FRONTEND_ORIGIN, GITHUB_FORENSICS_FALLBACK, WEBSITE_ORIGIN } from '../src/quantum/uuid/programs/4/a/1/6/6/9/b/c/index.ts'
import { PSG_COMMERCIAL_ORIGIN } from '../src/quantum/uuid/programs/4/a/1/6/6/9/b/c/index.ts'
import { PARTNERING_TYPES, getAllAgenciesScope } from '../src/quantum/uuid/programs/3/2/7/5/4/2/0/1/index.ts'
import { evaluateChallengeCheckoutOrder } from '../src/quantum/uuid/programs/sdk/index.ts'
import { LICENSE, PRECEDENCE } from '../src/quantum/uuid/programs/a/f/3/d/e/a/5/f/index.ts'
import { PROSE, proseFill } from '../src/quantum/uuid/programs/5/9/e/4/9/1/a/4/index.ts'
import { RELEASE_REPOSITORY, UNIT_CONCEPT_DOI } from '../src/quantum/uuid/programs/6/6/5/9/1/f/5/8/index.ts'
import { TENANTS } from '../src/quantum/uuid/programs/3/a/4/f/9/2/3/c/index.ts'
import { SECURITY_HEADERS } from '../src/quantum/uuid/programs/d/e/a/3/e/d/e/1/index.ts'
import { VERSION } from '../src/quantum/uuid/programs/c/0/7/0/9/8/4/3/index.ts'
import { fusionReceipt } from '../src/quantum/uuid/programs/c/f/5/8/f/d/5/b/index.ts'
import { AGENCY_FORMAT_COMBINATIONS_3X4, AGENCY_FORMAT_FAMILIES_3_PLUS_4, AGENCY_REPORT_FORMAT_SPECS, AUTHOR_IP_RIGHTS_POLICY, AUTHOR_LEGAL_PROTECTION_ENVELOPE, BANKING_CERTIFICATE_PROBLEMS_SOLVED, EARTH_ASTRONOMY_REGISTRIES, FREE_AI_SERVICES, MODERN_WEB_ATTACK_VECTORS, POST_QUANTUM_NATURE_ENERGY_BILL, antigravityActions, auditCnsa2Catalog, auditCnsa3Draft, billQubits, buildCombinedLawReportingGraph, buildCompleteAgencyReport, buildGlobalCooperationGrantsEngine, catalogAuthorAchievements, catalogCloudflareDoubleTorus, catalogFips140_3Readiness, catalogLabTools, catalogLibraryGaps, catalogMonographApiContexts, catalogNist, catalogNistVectorGaps, catalogOrganicSeoCombinatorics, catalogStorefront, channelSubscriptions, cnsaVulnerabilityAudit, collideGlobalGovernmentToQuantumSelfGovernance, collideToBitAndFuseInPlasma, combineGoals, draftCnsa3Coins, evaluateForensicEntropyAndAgencyReports, evaluateGoalBasedPriorityViaDuality, evaluateIoTEnergyBenchmark, evaluateLegalProtection, evaluateMovieCoinCoilEntanglement, evaluateQpuOriginSplit, evaluateRealtimeOgPresence, evaluateSeoExternalExperienceCoverage, evaluateWebAttackSanityProtection, followLeadsToConvergence, humaniseBenchmarksViaCad, manageOsAgnosticallyViaCatalogMarketplace, monitorTerminalPatternsAndExposeGaps, monographOfProduct, partnerAgenciesViaCombinatorics, payloadDocsCatalog, qfsPayloadStore, resolveIndividualTruthPath } from '../src/quantum/uuid/programs/3/2/7/5/4/2/0/1/index.ts'
import { gateStrictShadcnRealtime, toStrictNestedSlug, validateStrictNestedSlug, resolveStrictNestedAnswers, renderNestedAnswersCardHtml, validateSeoAndContentOverSlugMeaning, invokeGhCloudflareTool, evaluateUtilityEntropyBill, evaluateFrontendUserSanityViaMcp, renderGhCloudflarePanelHtml, renderFrontendSanityMcpWidgetHtml, compactAgentContextViaPayloadHooks, renderAgentContextCompactionPanelHtml, deriveSiteNavLinks, renderAutomatedSiteLink, rewriteHtmlLinksToInternalIds, evaluateSiteContentAutomation, renderSiteContentAutomationPanelHtml } from '../src/quantum/uuid/programs/3/2/7/5/4/2/0/1/index.ts'
import { observePresentNext } from '../src/quantum/uuid/programs/3/3/0/8/2/1/e/a/index.ts'
import { SDK_COLLECTIONS, SDK_GLOBALS, buildLexicalMonographDocument, payloadGraphqlSdl, payloadRuntimeCapabilities, payloadSecurityAudit, payloadUiManifest, sdkCollection, sdkFindById, sdkFindGlobal, sdkProductRoutes, sdkSummary } from '../src/quantum/uuid/programs/sdk/index.ts'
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
let totalPurgedNonCadSvgs = 0
const outFile = (rel: string, content: string | Buffer) => {
  let finalContent: string | Buffer = content
  if (typeof finalContent === 'string' && rel.endsWith('.svg')) {
    const cadOk = enforceStrictCadSvg(finalContent)
    if (!cadOk.holds) throw new Error(`non-cad-svg:${rel}:${cadOk.reasons.join(',')}`)
  }
  if (typeof finalContent === 'string' && rel.endsWith('.html')) {
    const purged = purgeNonCadSvgs(finalContent)
    totalPurgedNonCadSvgs += purged.purged
    if (purged.purged > 0) throw new Error(`non-cad-svg-in-html:${rel}:${purged.purged}:${purged.reasons.join(',')}`)
    finalContent = purged.html
  }
  const full = join(outDist, rel)
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, finalContent)
  written.push({ path: rel, text: finalContent })
}
const esc = (s: string) => s
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')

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
[data-color-scheme="dark"]{color-scheme:light dark;}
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
.qpu-hero-og{width:100%;aspect-ratio:1200/630;border-radius:var(--ui-radius);background:var(--ui-background);border:1px solid var(--ui-border);display:block;object-fit:cover}
.qpu-og-img{width:100%;max-width:720px;border-radius:var(--ui-radius);border:1px solid var(--ui-border)}
.qpu-toolbar,[data-slot="field-group"]{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
[data-slot="field"]{display:inline-flex;align-items:center;gap:6px}
[data-slot="field-label"]{font-size:12px;color:var(--ui-muted-foreground)}
.qpu-main{max-width:1280px;margin:0 auto;padding:12px 16px}
.qpu-card,[data-slot="card"]{background:color-mix(in oklch,var(--ui-background) 94%,var(--ui-foreground) 6%);border:1px solid var(--ui-border);border-radius:var(--ui-radius);padding:14px;margin-bottom:12px;content-visibility:auto;contain-intrinsic-size:auto 340px;contain:layout style paint}
.qpu-blog-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;margin-bottom:14px}
.qpu-og-chip{margin:0 0 8px;display:inline-flex;align-items:center;gap:8px}
.qpu-og-thumb{width:100%;aspect-ratio:1200/630;border-radius:var(--ui-radius);border:1px solid var(--ui-border);display:block;object-fit:cover}
.qpu-cad-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin-bottom:14px}
.qpu-cad-card{background:color-mix(in oklch,var(--ui-background) 94%,var(--ui-foreground) 6%);border:1px solid var(--ui-border);border-radius:var(--ui-radius);padding:10px;display:flex;flex-direction:column;gap:6px;content-visibility:auto;contain-intrinsic-size:auto 280px;contain:layout style paint}
.qpu-cad-stage{display:flex;justify-content:center;align-items:center;padding:8px;border:1px solid var(--ui-border);border-radius:var(--ui-radius);background:var(--ui-background)}
.qpu-cad-stage svg{width:100%;max-width:240px;height:auto;display:block}
.qpu-cad-thumb{width:100%;aspect-ratio:1200/630;border-radius:var(--ui-radius);border:1px solid var(--ui-border);display:block;object-fit:cover;background:var(--ui-background)}
.qpu-cad-thumb-sm{width:96px;height:50px;border-radius:var(--ui-radius);border:1px solid var(--ui-border);display:block;object-fit:cover;background:var(--ui-background)}
.qpu-cad-swatch{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--ui-border);vertical-align:middle;margin-right:4px;background:var(--qpu-sw,var(--ui-primary))}
.qpu-cad-witnesses{display:flex;flex-wrap:wrap;gap:6px;font-size:12px}
.qpu-table-wrap{overflow-x:auto;max-width:100%}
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
@keyframes qpu-rx-pulse{0%{opacity:.92;transform:translate3d(0,0,0) scale(1)}40%{opacity:1;transform:translate3d(0,-1px,0) scale(1.006)}100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}
[data-qpu-rx-pulse="1"]{animation:qpu-rx-pulse 320ms cubic-bezier(.22,1,.36,1) 1;will-change:transform,opacity}
[data-qpu-battery-save="true"] [data-qpu-rx-pulse="1"]{animation:none}
@media (prefers-reduced-motion: reduce){*,*::before,*::after,[data-qpu-rx-pulse="1"]{animation-duration:0.01ms;animation-iteration-count:1;transition-duration:0.01ms;animation:none}}
</style>`

const NAV_LINKS = deriveSiteNavLinks(HOST)

const routeUrls: string[] = []

const renderPage = (rel: string, title: string, description: string, bodyHtml: string, ogUuid?: string, aliases: readonly string[] = [], peers: readonly string[] = [], extraLdNodes: readonly Record<string, unknown>[] = []) => {
  const cleanUrl = `${HOST}/${rel.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')}`
  routeUrls.push(cleanUrl)
  const pageUuid = ogUuid ?? uuid(`page:${rel}`)
  const ogImg = openGraphMediaUrl(pageUuid, HOST, peers)
  const nestedSlug = toStrictNestedSlug(rel)
  if (!validateStrictNestedSlug(nestedSlug).valid) throw new Error(`non-strict nested slug: ${rel}`)
  const nestedAnswers = resolveStrictNestedAnswers({ slug: nestedSlug, origin: HOST, title })
  const nestedCardHtml = renderNestedAnswersCardHtml(nestedAnswers)
  const userCase = rel.replace(/\/index\.html$/, '').replace(/\.html$/, '') || 'home'
  const rawShellHtml = [
    `<div data-payload-template="website" data-payload-design="payloadcms.com" data-user-case="${esc(userCase)}" data-qpu-og-reactive="true" data-qpu-og-uuid="${esc(pageUuid)}" data-qpu-og-image="${esc(ogImg)}" data-cad-plugin="@[plugin:cad]" data-cad-engine="quantum-os-cad" data-cad-standard="ISO-10303-21-AP242" data-cad-program-uuid="${esc(pageUuid)}">`,
    `<header data-payload-global="header" data-payload-ui-element="Header" data-slot="menubar" class="qpu-hdr"><a href="/"><img data-qpu-og-img="true" class="qpu-brand-img" src="${esc(ogImg)}" alt="${esc(title)} Quantum QR" width="28" height="28" /><strong data-qpu-host-brand-label="true">${esc(NAME)}</strong></a><nav data-slot="navigation-menu" class="qpu-nav" aria-label="Primary">${NAV_LINKS.map((nav) => renderAutomatedSiteLink(nav.label, nav.href, { origin: HOST, relationTo: nav.relationTo, id: nav.id })).join('')}</nav></header>`,
    `<main id="main" class="qpu-main"><section data-payload-template="website" data-payload-block="hero" data-payload-design="payloadcms.com" data-user-case="${esc(userCase)}" class="qpu-card"><p data-slot="card-description"><code>qpu.psg.bg</code> · <code>${esc(userCase)}</code> · <a href="${esc(PSG_COMMERCIAL_ORIGIN)}">psg.bg</a></p></section>${bodyHtml}${nestedCardHtml}</main>`,
    `<footer data-payload-global="footer" data-payload-ui-element="Footer" class="qpu-ftr"><p>${esc(NAME)} · ${esc(RELEASE_TAG)} · ${esc(LICENSE.spdx)} · ${esc(ISO.iso4879)} · <a href="${esc(REPOSITORY)}">GitHub</a> · <a href="${esc(RELEASE_URL)}">Release ${esc(RELEASE_TAG)}</a> · <a href="${esc(NPM_PACKAGE_URL)}">npm</a> · <a href="${esc(DOI_URL)}">Zenodo DOI</a> · <a href="/releases">Releases</a> · <a href="/sitemap.xml">Sitemap</a> · <a href="/llms.txt">llms.txt</a> · <a href="https://qpu.psg.bg">qpu.psg.bg</a> · <a href="${esc(PSG_COMMERCIAL_ORIGIN)}">psg.bg</a> · <a href="${esc(LICENSE.donation)}">Donate (Open Problems)</a></p></footer>`,
    '</div>',
  ].join('\n')
  const automatedShell = rewriteHtmlLinksToInternalIds(rawShellHtml, { origin: HOST })
  if (automatedShell.unresolvedLinks > 0 || automatedShell.rawExternalAnchorCount > 0) throw new Error(`unresolved-site-links:${rel}:${automatedShell.unresolvedLinks}:${automatedShell.rawExternalAnchorCount}`)
  const seoCheck = validateSeoAndContentOverSlugMeaning({ slug: nestedSlug, origin: HOST, title: title.trim().length >= 3 ? title : `QPU · ${title}`, description: description.trim().length >= 10 ? description : `${description} · ${nestedAnswers.standardMeaning.standard}`, canonical: HOST + nestedSlug, ogImage: ogImg, content: automatedShell.html, jsonLdTypes: ['BreadcrumbList', 'FAQPage', rel === 'index.html' ? 'WebPage' : 'TechArticle'] })
  const crumbLd = { [`${AT}type`]: 'BreadcrumbList', itemListElement: nestedAnswers.breadcrumbs.map((b, i) => ({ [`${AT}type`]: 'ListItem', position: i + 1, name: b.segment, item: b.url })) }
  const ld = { [`${AT}context`]: 'https://schema.org', [`${AT}graph`]: [SOFTWARE, crumbLd, { [`${AT}type`]: rel === 'index.html' ? 'WebPage' : 'TechArticle', [`${AT}id`]: cleanUrl, url: cleanUrl, name: title, description, image: ogImg, author: AUTHOR }, ...extraLdNodes] }
  const html = [
    `<!DOCTYPE html><html lang="en" data-color-scheme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">`,
    `<title>${esc(title)}</title><meta name="description" content="${esc(description)}">`,
    `<meta name="theme-color" content="${themeHexOf(pageUuid)}"><meta name="robots" content="index, follow, max-image-preview:large">`,
    `<link rel="icon" href="${esc(ogImg)}" type="image/svg+xml"><link rel="canonical" href="${esc(cleanUrl)}">`,
    `<link rel="alternate" type="application/mcp-server-card+json" href="/api/mcp/server-card"><link rel="alternate" type="text/plain" href="/llms.txt"><link rel="author" href="${esc(ORCID)}">`,
    `<meta property="og:title" content="${esc(title)}"><meta property="og:type" content="book"><meta property="book:author" content="${esc(ORCID)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(cleanUrl)}"><meta property="og:image" content="${esc(ogImg)}"><meta property="og:image:secure_url" content="${esc(ogImg)}"><meta property="og:image:type" content="image/svg+xml"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(title)}">`,
    `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${esc(ogImg)}">`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
    STYLESHEET,
    `<script defer src="/movie.js"></script>`,
    `</head><body>`,
    `<canvas id="qpu-bg-movie" class="qpu-bg-movie" data-uuid="${esc(pageUuid)}" data-cad-plugin="@[plugin:cad]" data-cad-engine="quantum-os-cad" data-cad-standard="ISO-10303-21-AP242" data-cad-program-uuid="${esc(pageUuid)}" data-clay-parity="6+1=7" data-cnsa-compliant="true" aria-hidden="true"></canvas>`,
    automatedShell.html,
    `<script>(() => { const h = typeof location !== 'undefined' && location.host ? location.host : ''; const root = document.documentElement; root.dataset.brandSource = 'natural-host-behavior'; if (h) { root.dataset.hostBrand = h; let x = 2166136261; for (let i = 0; i < h.length; i++) x = Math.imul(x ^ h.charCodeAt(i), 16777619) >>> 0; root.style.setProperty('--a432-host-hue', String(x % 360)); const l = document.querySelector('[data-qpu-host-brand-label]'); if (l) l.textContent = h; } const lng = typeof navigator !== 'undefined' && navigator.language ? navigator.language.toLowerCase().split(/[-_]/)[0] : 'en'; if (/^(ar|he|fa|ur|ps|sd|yi|ug|dv|ku|ckb|syr)$/.test(lng)) root.dir = 'rtl'; if (typeof matchMedia === 'function') { root.dataset.colorScheme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'; if (matchMedia('(prefers-reduced-motion: reduce)').matches) root.dataset.reducedMotion = 'reduce'; } })();</script>`,
    `<script>(() => { if (typeof document === 'undefined') return; var root = document.documentElement; var vis = new Set(); var es = null; var save = Boolean(navigator.connection && navigator.connection.saveData); var setSave = function(on) { root.dataset.qpuBatterySave = on ? 'true' : 'false'; if (on && es) { es.close(); es = null } }; if (navigator.getBattery) { navigator.getBattery().then(function(b) { var chk = function() { var harv = globalThis.QPU_FIELD_ENERGY_HARVESTER; if (harv && typeof harv.report === 'function') window.dispatchEvent(new CustomEvent('qpu:field-energy-harvest', { detail: { hardwarePowerMeterMeasured: false, level: b.level, charging: b.charging } })); setSave(save || (!b.charging && b.level <= 0.2)) }; chk(); if (b.addEventListener) { b.addEventListener('levelchange', chk); b.addEventListener('chargingchange', chk) } }).catch(function(){}) }; if (typeof IntersectionObserver === 'function') { var io = new IntersectionObserver(function(ents) { ents.forEach(function(e) { if (e.isIntersecting) vis.add(e.target); else vis.delete(e.target) }) }); document.querySelectorAll('[data-qpu-og-reactive="true"]').forEach(function(el) { io.observe(el) }) }; var openSse = function() { if (es || document.hidden || root.dataset.qpuBatterySave === 'true' || typeof EventSource !== 'function') return; es = new EventSource((window.QPU_ORIGINS && window.QPU_ORIGINS.backend ? window.QPU_ORIGINS.backend : '') + '/api/receipts'); es.onmessage = function(ev) { try { var d = JSON.parse(ev.data || '{}'); var id = d.address || d.uuid; if (!id) return; vis.forEach(function(el) { if (el.getAttribute('data-qpu-og-uuid') === id && root.dataset.reducedMotion !== 'reduce') { el.removeAttribute('data-qpu-rx-pulse'); el.setAttribute('data-qpu-rx-pulse', '1') } }) } catch {} }; }; document.addEventListener('visibilitychange', function() { if (document.hidden && es) { es.close(); es = null } else { openSse() } }); openSse() })();</script>`,
    `</body></html>\n`,
  ].join('\n')
  const dq = String.fromCharCode(34)
  const fallbackInject = '<meta name=' + dq + 'qpu-backend-origin' + dq + ' content=' + dq + esc(BACKEND_ORIGIN) + dq + '>'
    + '<meta name=' + dq + 'qpu-frontend-origin' + dq + ' content=' + dq + esc(FRONTEND_ORIGIN) + dq + '>'
    + '<meta name=' + dq + 'qpu-backend-fallback' + dq + ' content=' + dq + esc(GITHUB_FORENSICS_FALLBACK.rawOrigin) + dq + '>'
    + '<meta name=' + dq + 'qpu-shadcn-gate' + dq + ' content=' + dq + 'strict' + dq + '>'
    + '<meta name=' + dq + 'qpu-nested-slug' + dq + ' content=' + dq + esc(nestedAnswers.slug) + dq + '>'
    + '<meta name=' + dq + 'qpu-nested-answers' + dq + ' content=' + dq + String(nestedAnswers.answersCount) + dq + '>'
    + '<meta name=' + dq + 'qpu-slug-standard' + dq + ' content=' + dq + esc(seoCheck.standardMeaning.standard) + dq + '>'
    + '<meta name=' + dq + 'qpu-seo-meaning' + dq + ' content=' + dq + esc(seoCheck.header) + dq + '>'
    + '<meta name=' + dq + 'qpu-gh-cf' + dq + ' content=' + dq + 'synced' + dq + '>'
    + '<meta name=' + dq + 'qpu-entropy-bill' + dq + ' content=' + dq + 'metered' + dq + '>'
    + '<meta name=' + dq + 'qpu-sanity-mcp' + dq + ' content=' + dq + 'agent-confirm' + dq + '>'
    + '<meta name=' + dq + 'qpu-context-compact' + dq + ' content=' + dq + 'zero-token' + dq + '>'
    + '<meta name=' + dq + 'qpu-surrounding-superpositions' + dq + ' content=' + dq + '14' + dq + '>'
    + '<meta name=' + dq + 'qpu-site-automation' + dq + ' content=' + dq + 'zero-manual-internal-ids' + dq + '>'
    + '<meta name=' + dq + 'qpu-internal-links' + dq + ' content=' + dq + String(automatedShell.internalIdLinks) + dq + '>'
    + '<meta name=' + dq + 'qpu-monetisation-origin' + dq + ' content=' + dq + esc(PSG_COMMERCIAL_ORIGIN) + dq + '>'
    + '<meta name=' + dq + 'qpu-technical-origin' + dq + ' content=' + dq + esc(FRONTEND_ORIGIN) + dq + '>'
    + '<meta name=' + dq + 'qpu-payload-website' + dq + ' content=' + dq + 'payloadcms.com' + dq + '>'
    + '<script>window.QPU_ORIGINS={backend:' + JSON.stringify(BACKEND_ORIGIN) + ',frontend:' + JSON.stringify(FRONTEND_ORIGIN) + ',business:' + JSON.stringify(PSG_COMMERCIAL_ORIGIN) + ',raw:' + JSON.stringify(GITHUB_FORENSICS_FALLBACK.rawOrigin) + ',routes:' + JSON.stringify(GITHUB_FORENSICS_FALLBACK.routes) + '};'
    + 'window.QPU_FETCH=async function(p){var u=String(p||\'/api/feed\');var t=[window.QPU_ORIGINS.backend+u,u];var k=u.split(\'?\')[0];var r=window.QPU_ORIGINS.routes[k];if(r)t.push(window.QPU_ORIGINS.raw+\'/\'+r);for(var i=0;i<t.length;i++){try{var x=await fetch(t[i]);if(x.ok)return await x.json()}catch{}}throw new Error(\'fallback-exhausted\')};</script>'
  const finalHtml = html.replace('</head>', fallbackInject + '</head>')
  outFile(rel, finalHtml)
  for (const alias of aliases) outFile(alias, finalHtml)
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

const quantumQrFigure = (id: string, label: string, peers: readonly string[] = [], hero = false) => {
  const src = openGraphMediaUrl(id, HOST, peers)
  return hero
    ? `<figure class="qpu-qr-fig" data-qpu-hero-og="true"><a href="${esc(src)}" aria-label="${esc(label)} Hero Open Graph"><img class="qpu-hero-og" width="1200" height="630" src="${esc(src)}" alt="${esc(label)} Hero Open Graph" loading="lazy" /></a><figcaption>@[plugin:cad] ISO-10303-21-AP242 · <a href="/api/globals/catalog?view=cad-og&amp;format=step&amp;uuid=${esc(id)}">STEP</a> · <a href="/api/globals/catalog?view=cad-og-sanity&amp;product=${esc(id)}">CAD Sanity</a></figcaption></figure>`
    : `<figure class="qpu-qr-fig"><a href="${esc(src)}" aria-label="${esc(label)} Quantum QR animation certificate"><img class="qpu-qr-img" src="${esc(src)}" alt="${esc(label)} Quantum QR animation certificate" loading="lazy" /></a></figure>`
}
const tableWrap = (html: string) => html.replace(/<table>/g, '<div class="qpu-table-wrap" tabindex="0"><table>').replace(/<\/table>/g, '<\/table><\/div>')
const evidenceBar = (id: string, leanProofUrl: string, includeReceipt: boolean, formulaLabel?: string) =>
  `<p>Evidence: <a href="${esc(leanProofUrl)}">Lean (${esc(RELEASE_TAG)})</a>${includeReceipt ? ` · <a href="/${esc(id)}">${esc(formulaLabel || id)}</a>` : ''} · <a href="/api/products/${esc(id)}">REST</a> · <a href="/api/globals/catalog?view=cad-og&amp;format=step&amp;uuid=${esc(id)}">STEP</a> · <a href="/api/globals/catalog?view=og&amp;format=svg&amp;uuid=${esc(id)}">CAD OG</a> · <a href="/api/mcp">MCP</a> · <a href="${esc(DOI_URL)}">DOI</a> · <a href="${esc(NPM_PACKAGE_URL)}">npm</a></p>`
const renderProductCadCardHtml = (productId: string, label: string) => {
  const cadModel = buildQuantumOsCadModel(productId)
  const cadIcon = qpuCoreLogoSvg({ variant: 'icon', uuid: productId, program: label })
  const glag = handleToGlagoliticSpeech(cadModel.subjectProduct.handle)
  const encId = encodeURIComponent(productId)
  const witnessHtml = cadModel.witnessColors.map((wc) =>
    `<a href="/api/globals/catalog?view=cad-og&amp;format=svg&amp;uuid=${esc(wc.uuid)}"><span class="qpu-cad-swatch" style="--qpu-sw:${esc(wc.color.hex6)}"></span><code>${esc(wc.handle)}</code></a>`,
  ).join('')
  const html = [
    `<section data-slot="card" class="qpu-card" data-qpu-product-cad="true" data-cad-plugin="@[plugin:cad]" data-cad-standard="ISO-10303-21-AP242" data-cad-dimensions="10" data-cad-program-uuid="${esc(productId)}" data-cad-step-sha256="${esc(cadModel.stepSha256)}">`,
    `<div data-slot="card-header"><h2 data-slot="card-title">10D CAD · ${esc(label)}</h2>`,
    `<p data-slot="card-description"><span class="qpu-cad-swatch" style="--qpu-sw:${esc(cadModel.subjectProduct.color.hex6)}"></span><code>${esc(cadModel.subjectProduct.sku)}</code> · <code>${esc(cadModel.subjectProduct.handle)}</code> · <span>${esc(glag.glagolitic ?? '')}</span></p></div>`,
    `<div data-slot="card-content">`,
    `<div class="qpu-cad-stage">${cadIcon.svg}</div>`,
    `<p><code>ISO-10303-21-AP242</code> · <code>10D</code> · solids: <code>${cadModel.solids}</code> · shells: <code>${cadModel.closedShells}</code> · faces: <code>${cadModel.advancedFaces}</code> · edges: <code>${cadModel.edges.length}</code> · step: <code>${esc(cadModel.stepSha256.slice(0, 16))}</code></p>`,
    `<p>R: <code>${cadModel.parameters.majorRadiusMm}mm</code> · r: <code>${cadModel.parameters.tubeRadiusMm}mm</code> · edge: <code>${cadModel.parameters.cuboctahedronEdgeMm}mm</code> · wall: <code>${cadModel.parameters.wallThicknessMm}mm</code></p>`,
    `<div class="qpu-cad-witnesses">${witnessHtml}</div>`,
    `<p><a href="/api/globals/catalog?view=cad-og&amp;format=step&amp;uuid=${encId}">STEP AP242</a> · <a href="/api/globals/catalog?view=cad-og&amp;format=svg&amp;uuid=${encId}">CAD SVG</a> · <a href="/api/globals/catalog?view=cad-10d&amp;subject=${encId}">10D JSON</a> · <a href="/api/globals/catalog?view=unreal-cad&amp;subject=${encId}">Unreal glTF</a></p>`,
    `</div></section>`,
  ].join('\n')
  return { html, handle: cadModel.subjectProduct.handle, cadModel }
}

const cardBlock = (tag: 'section' | 'article', titleHtml: string, bodyHtml: string, descHtml?: string, opts?: { block?: string; uuid?: string }) => {
  const cId = opts?.uuid ?? uuid(`card:${titleHtml}`)
  const cOg = openGraphMediaUrl(cId, HOST)
  return `<${tag} data-payload-template="website" data-payload-block="${esc(opts?.block ?? 'content')}" data-payload-design="payloadcms.com" data-payload-ui-element="Card" data-slot="card" class="qpu-card" data-qpu-og-reactive="true" data-qpu-og-uuid="${esc(cId)}" data-qpu-og-image="${esc(cOg)}" data-cad-plugin="@[plugin:cad]" data-cad-program-uuid="${esc(cId)}"><div data-slot="card-header"><figure class="qpu-og-chip" data-qpu-component-og="true"><img data-qpu-og-img="true" src="${esc(cOg)}" alt="OG" width="96" height="50" loading="lazy" decoding="async" /></figure>${titleHtml}${descHtml ? `<p data-slot="card-description">${descHtml}</p>` : ''}</div><div data-slot="card-content">${tableWrap(bodyHtml)}</div></${tag}>`
}

// 2. Home page & Qubit Storefront (most expensive in qubits first, categorised via taxonomy, exposing recipes + monographs + context APIs)
const homeUuid = uuid('page:/')
const storefront = catalogStorefront({ origin: HOST, currency: 'EUR', commercial: true })
const monographContexts = catalogMonographApiContexts({ origin: HOST })
const organicSeo = catalogOrganicSeoCombinatorics({ origin: HOST, currency: 'EUR', commercial: true })
const partnerships = partnerAgenciesViaCombinatorics({ origin: HOST, limit: 12 })
const globalCoopGrants = buildGlobalCooperationGrantsEngine({ origin: HOST, currency: 'EUR', commercial: true })
const combinedLawGraph = buildCombinedLawReportingGraph({ origin: HOST })
const webSanityShield = evaluateWebAttackSanityProtection({ origin: HOST, currency: 'EUR', commercial: true })
const truthWalkView = resolveIndividualTruthPath({ origin: HOST, currency: 'EUR', commercial: true })
const selfGovCollision = collideGlobalGovernmentToQuantumSelfGovernance({ origin: HOST, currency: 'EUR', commercial: true })
const osMarketplaceView = manageOsAgnosticallyViaCatalogMarketplace({ origin: HOST, currency: 'EUR', commercial: true })
const cadBenchView = humaniseBenchmarksViaCad({ origin: HOST, currency: 'EUR', commercial: true })
const legalProtView = evaluateLegalProtection({ origin: HOST, currency: 'EUR', commercial: true })
const seoExtView = evaluateSeoExternalExperienceCoverage({ origin: HOST, currency: 'EUR', commercial: true })
const movieCoinCoilView = evaluateMovieCoinCoilEntanglement({ origin: HOST, currency: 'EUR', commercial: true })
const goalPrioView = evaluateGoalBasedPriorityViaDuality({ origin: HOST, currency: 'EUR', commercial: true })
const realtimeOgView = evaluateRealtimeOgPresence({ origin: HOST })
const forensicsView = evaluateForensicEntropyAndAgencyReports({ origin: HOST })
const energyView = evaluateIoTEnergyBenchmark({ origin: HOST, currency: 'EUR', commercial: true })
const bitPlasmaView = collideToBitAndFuseInPlasma({ origin: HOST, currency: 'EUR', commercial: true })
const completeAgencyView = buildCompleteAgencyReport({ origin: HOST })
const splitArchView = evaluateQpuOriginSplit({ currency: 'EUR', commercial: true })
const terminalGapsView = monitorTerminalPatternsAndExposeGaps({ origin: HOST })
const partnerChatFormHtml = (ptId: string, label: string) => {
  const inputId = `qpu-pt-ask-${ptId}`
  const outId = `qpu-pt-out-${ptId}`
  return [
    `<form role="search" data-qpu-partner-chat="${esc(ptId)}" method="get" action="/api/globals/catalog" class="qpu-toolbar">`,
    `<input type="hidden" name="view" value="auto-answer" data-slot="input" />`,
    `<input type="hidden" name="partnerType" value="${esc(ptId)}" data-slot="input" />`,
    `<div data-slot="field"><label data-slot="field-label" for="${esc(inputId)}">Auto-Answer (${esc(label)} · A1 Validated)</label><div data-slot="input-group"><input id="${esc(inputId)}" name="q" type="search" class="qpu-input" data-slot="input-group-input" aria-label="A1 query ${esc(label)}" placeholder="A1 query" /></div></div>`,
    `<button type="submit" class="qpu-btn qpu-btn--accent" data-slot="button">Resolve A1 Answer</button>`,
    `</form>`,
    `<pre id="${esc(outId)}" data-qpu-partner-chat-out="${esc(ptId)}" aria-live="polite">A1 auto-answer ready: /api/globals/catalog?view=auto-answer&amp;partnerType=${esc(ptId)}</pre>`,
    `<script>(()=>{const f=document.querySelector('[data-qpu-partner-chat="${esc(ptId)}"]');const o=document.getElementById('${esc(outId)}');const inp=document.getElementById('${esc(inputId)}');if(!f||!o||!inp)return;f.addEventListener('submit',async(e)=>{e.preventDefault();const q=(inp.value||'').trim()||'How does QPU guarantee 100% SLA?';try{const r=await fetch('/api/globals/catalog?view=auto-answer&partnerType=${encodeURIComponent(ptId)}&q='+encodeURIComponent(q));o.textContent=JSON.stringify(await r.json(),null,2);}catch{o.textContent=JSON.stringify({partnerType:'${esc(ptId)}',question:q,endpoint:'/api/globals/catalog?view=auto-answer'});}});})();</script>`,
  ].join('\n')
}
const partneringTypesCardsHtml = partnerships.partneringTypes.map((pt) =>
  `<article data-slot="card" class="qpu-card" data-partner-type="${esc(pt.id)}">`
  + `<div data-slot="card-header"><h3 data-slot="card-title"><a href="/partnerships#${esc(pt.id)}">${esc(pt.label)}</a></h3>`
  + `<p data-slot="card-description">${pt.agenciesCount} agencies · ${pt.bilateralPairsCount} corridors · strictest SLA <strong>${pt.strictestSlaHours}h</strong> · <code>${esc(pt.authorIpSpdx)}</code></p></div>`
  + `<div data-slot="card-content"><p>${esc(pt.summary)}</p>`
  + `<p>RBAC Role Namespace: <code>${esc(pt.rbacSection.roleNamespace)}:*</code></p>`
  + `<p>Surfaces: <a href="${esc(pt.rbacSection.surfaces.nestedPages.slug)}">Nested Page</a> · <a href="${esc(pt.rbacSection.surfaces.blog.slug)}">Blog</a> · <a href="${esc(pt.rbacSection.surfaces.catalog.slug)}">Catalog</a> · <a href="${esc(pt.rbacSection.surfaces.admin.viewUrl)}">Admin Capabilities</a></p>`
  + `<div class="qpu-toolbar"><a class="qpu-btn" href="${esc(pt.apiUrl)}">Combinatorics API</a><a class="qpu-btn" href="/api/globals/catalog?view=auto-answer&amp;partnerType=${esc(pt.id)}">A1 Auto-Answer</a></div>`
  + `</div></article>`,
).join('')
const partneringTypesHubHtml = [
  `<section data-slot="card" class="qpu-card" data-qpu-partnering-types="true">`,
  `<div data-slot="card-header"><h2 data-slot="card-title">Partnering Types RBAC Hub (${partnerships.partneringTypes.length} types · ${partnerships.combinatorics.totalAgencies} agencies · ${partnerships.combinatorics.bilateralPairsTotal} corridors)</h2>`,
  `<p data-slot="card-description">100% SLA Certificate Agency replacing photon QKD · 0 omitted agencies · ${esc(AUTHOR_IP_RIGHTS_POLICY.spdx)} + commercial partner licence · Admiralty A1 zero-prompt auto-answer</p></div>`,
  `<div data-slot="card-content">`,
  `<div class="qpu-tabs" data-slot="tabs-list" role="tablist" aria-label="Partnering types">`,
  `<button type="button" role="tab" aria-selected="true" class="qpu-btn" data-slot="tabs-trigger" data-pt-filter="all">All Types (${partnerships.partneringTypes.length})</button>`,
  partnerships.partneringTypes.map((pt) => `<button type="button" role="tab" aria-selected="false" class="qpu-btn" data-slot="tabs-trigger" data-pt-filter="${esc(pt.id)}">${esc(pt.label)} (${pt.agenciesCount})</button>`).join(''),
  `</div>`,
  `</div></section>`,
  `<section id="qpu-pt-grid" data-slot="card-group" class="qpu-grid">${partneringTypesCardsHtml}</section>`,
  `<script>(()=>{const tabs=document.querySelectorAll('[data-pt-filter]');const cards=document.querySelectorAll('#qpu-pt-grid [data-partner-type]');for(const t of tabs){t.addEventListener('click',()=>{const k=t.getAttribute('data-pt-filter');for(const b of tabs)b.setAttribute('aria-selected',String(b===t));for(const c of cards){c.hidden=Boolean(k&&k!=='all'&&c.getAttribute('data-partner-type')!==k);}});}})();</script>`,
].join('\n')
const authorAchievements = catalogAuthorAchievements({ origin: HOST, currency: 'EUR', commercial: true })
const thousandBitPrimesHtml = authorAchievements.thousandBit.primes
  .map((p) => `<code>${esc(p.prime)}${p.exp > 1 ? `^${p.exp}` : ''}</code> (${p.bits}b)`)
  .join(' · ')
const achievementRowsHtml = authorAchievements.achievements.map((a) =>
  `<li>#${a.rank} <strong>${esc(a.title)}</strong> · <strong>${a.costQubits} qubits</strong> [<code>${esc(a.qubitCostCategory)}</code>] · <strong>${a.speedupFactor}x</strong> / ${a.capacity.totalAvailableCapacityQubits}q (${a.speedupOutOfCapacity}x/q, 1+${a.capacity.witnessCount} programs, <code>${esc(a.speedupCategory)}</code>) · <code>${esc(a.handle)}</code></li>`,
).join('')
const achievementsCardHtml = cardBlock(
  'section',
  `<h2 data-slot="card-title">Achievements · 1000-bit 2^999+1 ${authorAchievements.thousandBit.solved ? 'SOLVED' : 'OPEN'}</h2>`,
  `<p data-qpu-achievements="true"><strong>#1 2^999+1 (${authorAchievements.thousandBit.bits}b, ${authorAchievements.thousandBit.distinctPrimes} primes, ${authorAchievements.thousandBit.totalDivisorProducts}x):</strong> ${thousandBitPrimesHtml}</p><ul>${achievementRowsHtml}</ul>`,
  `<span>${authorAchievements.totalAchievements} · ${authorAchievements.totalQubits}q · ${authorAchievements.totalAvailableCapacityQubits}q · <a href="/api/globals/catalog?view=achievements">/api/globals/catalog?view=achievements</a></span>`,
)
const compactRel = (xs: readonly { productId: string; theorem: string; categoryLabel: string; qubits: number; url: string; ogImage: string }[]) =>
  xs.slice(0, 3).map((x) => ({ productId: x.productId, theorem: x.theorem, categoryLabel: x.categoryLabel, qubits: x.qubits, url: x.url, ogImage: x.ogImage }))
const sfSeed = {
  sort: storefront.sort,
  totalProducts: storefront.totalProducts,
  totalQubits: storefront.totalQubits,
  maxQubits: storefront.maxQubits,
  taxonomy: storefront.taxonomy,
  items: storefront.items.map((it) => ({
    productId: it.productId,
    theorem: it.theorem,
    handle: it.handle,
    module: it.module,
    category: it.category,
    categoryLabel: it.categoryLabel,
    qubits: it.qubits,
    rank: it.rank,
    variantsCount: it.variantsCount,
    entanglementsCount: it.entanglementsCount,
    billing: it.billing,
    url: it.url,
    apiUrl: it.apiUrl,
    guidesUrl: it.guidesUrl,
    ogImage: it.ogImage,
    peers: it.monograph.peers,
    contextCategory: it.monograph.context?.category ?? '',
    autoLive: it.monograph.onlineApis?.autonomousLiveEndpoint ?? '/api/globals/catalog?view=monograph-context',
    recipe: {
      totalRelated: it.recipe.totalRelated,
      requires: compactRel(it.recipe.requires),
      enables: compactRel(it.recipe.enables),
      witnessPeers: compactRel(it.recipe.witnessPeers),
      sameTaxonomy: compactRel(it.recipe.sameTaxonomy),
    },
  })),
}
const relLinksHtml = (label: string, xs: readonly { theorem: string; qubits: number; url: string; categoryLabel: string }[]) =>
  xs.length ? `<p><strong>${esc(label)}:</strong> ${xs.slice(0, 3).map((x) => `<a href="${esc(x.url)}">${esc(x.theorem)}</a> (${x.qubits}q · ${esc(x.categoryLabel)})`).join(', ')}</p>` : ''
const storefrontCardsHtml = storefront.items.map((it) =>
  `<article data-slot="card" class="qpu-card" data-category="${esc(it.category)}" data-qubits="${it.qubits}">`
  + `<div data-slot="card-header"><h3 data-slot="card-title"><a href="${esc(it.url)}">${esc(it.theorem)}</a></h3>`
  + `<p data-slot="card-description">#${it.rank} · <strong>${it.qubits} qubits</strong> · <a href="/storefront#${esc(it.category)}">${esc(it.categoryLabel)}</a> · <code>${esc(it.handle)}</code></p></div>`
  + `<div data-slot="card-content">${quantumQrFigure(it.productId, it.theorem, it.monograph.peers, true)}`
  + `<p><code>${esc(it.module)}</code> · ${it.variantsCount} variants · ${it.entanglementsCount} entanglements · ${it.billing.billableAmount} ${esc(it.billing.currency)}</p>`
  + `<details data-qpu-recipe="true"><summary>Recipe &amp; Related Monographs (${it.recipe.totalRelated})</summary>`
  + relLinksHtml('Requires', it.recipe.requires)
  + relLinksHtml('Enables', it.recipe.enables)
  + relLinksHtml('Witness', it.recipe.witnessPeers)
  + relLinksHtml('Taxonomy', it.recipe.sameTaxonomy)
  + `</details>`
  + `<div class="qpu-toolbar"><a href="${esc(it.url)}">Monograph</a> · <a href="${esc(it.apiUrl)}">REST</a> · <a href="${esc(it.guidesUrl)}">Guides</a> · <a href="${esc(it.monograph.onlineApis?.autonomousLiveEndpoint ?? '/api/globals/catalog?view=monograph-context')}">Context API</a> <button type="button" class="qpu-btn" data-slot="button" data-sf-auto-sync="${esc(it.category)}">Sync Context</button></div></div>`
  + `</article>`,
).join('')

const CATALOG_VIEW_LINKS = [['All Products CAD', '/products'], ['Lake & Lean CAD', '/lake'], ['Taxonomy & Recipes', '/storefront'], ['Context APIs', '/api/globals/catalog?view=monograph-context'], ['Harmonic Audit', '/api/globals/catalog?view=harmonic-audit'], ['A432/A440 Duality', '/api/globals/catalog?view=a432-a440'], ['CAD OG Sanity', '/api/globals/catalog?view=cad-og-sanity'], ['Self-Healing', '/api/globals/catalog?view=heal-insane'], ['Achievements (1000-bit)', '/api/globals/catalog?view=achievements'], ['Program Patterns', '/api/globals/catalog?view=program-patterns'], ['Harmonic Prompts', '/api/globals/catalog?view=harmonic-prompts'], ['Lean Gate', '/api/globals/catalog?view=lean-decide-gate'], ['Host Brand', '/api/globals/catalog?view=host-brand'], ['Organic SEO (14x)', '/api/globals/catalog?view=organic-seo'], ['Agency Reports', '/api/globals/catalog?view=agency-reports'], ['Agency Teams (All)', '/api/globals/catalog?view=agency-teams'], ['Agency Partnerships', '/api/globals/catalog?view=agency-partnerships'], ['100% SLA Cert Agency', '/api/globals/catalog?view=sla-audit'], ['Auto-Answer (A1)', '/api/globals/catalog?view=auto-answer'], ['Law Enforcement Mail', '/api/globals/catalog?view=law-enforcement'], ['Global Cooperation Grants (Payload)', '/api/globals/catalog?view=global-cooperation-grants'], ['Web Attack Sanity Shield (18/18)', '/api/globals/catalog?view=web-attack-sanity'], ['Walk the Truth Path', '/truth-walk'], ['OS Marketplace', '/os-marketplace'], ['Quantum Self-Governance', '/api/globals/catalog?view=quantum-self-governance'], ['Goal Priority', '/api/globals/catalog?view=goal-priority'], ['Context Compact', '/api/globals/catalog?view=context-compact'], ['Site Automation', '/api/globals/catalog?view=site-automation'], ['Next Params & Primes', '/api/globals/catalog?view=next'], ['Partnering Types', '/partnerships'], ['Nested Pages', '/pages'], ['Blog', '/blog']] as const
const homeStorefrontSection = [
  `<section data-slot="card" class="qpu-card" data-qpu-storefront="true" data-sort="${esc(storefront.sort)}">`,
  `<div data-slot="card-header"><h1 data-slot="card-title">${esc(NAME)} Storefront</h1>`,
  `<p data-slot="card-description">${storefront.totalProducts} monographs · Max ${storefront.maxQubits} qubits · ${monographContexts.totalEndpoints} online APIs · Most expensive first</p></div>`,
  `<div data-slot="card-content">`,
  `<div data-slot="field-group" class="qpu-toolbar">`,
  `<button type="button" class="qpu-btn" popovertarget="qpu-home-cad" data-slot="button">CAD Identity</button>`,
  `<button type="button" class="qpu-btn" data-qpu-motion-toggle="pause" data-slot="button">Pause</button>`,
  ...CATALOG_VIEW_LINKS.map(([label, href]) => renderAutomatedSiteLink(label, href, { className: 'qpu-btn', origin: HOST })),
  `</div>`,
  `<form role="search" data-qpu-everyday-ai="true" method="get" action="/api/globals/catalog?view=everyday-frontend" class="qpu-toolbar">`,
  `<div data-slot="field"><label data-slot="field-label" for="qpu-home-ask">Ask QPU</label><div data-slot="input-group"><input id="qpu-home-ask" name="q" type="search" class="qpu-input" data-slot="input-group-input" aria-label="Ask QPU" placeholder="Ask QPU" /></div></div>`,
  `<button type="submit" class="qpu-btn qpu-btn--accent" data-slot="button">Send prompt</button>`,
  `<div data-slot="field"><label data-slot="field-label" for="qpu-sf-q">Filter</label><div data-slot="input-group"><input id="qpu-sf-q" type="search" class="qpu-input" data-slot="input-group-input" aria-label="Filter storefront" placeholder="Theorem or handle" /></div></div>`,
  `<div data-slot="field"><label data-slot="field-label" for="qpu-sf-sort">Sort</label><select id="qpu-sf-sort" class="qpu-select" data-slot="native-select" aria-label="Sort products"><option value="qubits-desc" selected>Most expensive in qubits first</option><option value="variants-desc">Most variants</option><option value="qubits-asc">Lowest qubits</option></select></div>`,
  `</form>`,
  `<div class="qpu-tabs" data-slot="tabs-list" role="tablist" aria-label="Taxonomy categories">`,
  `<button type="button" role="tab" aria-selected="true" class="qpu-btn" data-slot="tabs-trigger" data-sf-cat="all">All (${storefront.totalProducts})</button>`,
  storefront.taxonomy.categories.map((c) => `<button type="button" role="tab" aria-selected="false" class="qpu-btn" data-slot="tabs-trigger" data-sf-cat="${esc(c.id)}">${esc(c.label)} (${c.count} · max ${c.maxQubits}q)</button>`).join(''),
  `</div>`,
  `<pre id="qpu-home-ai-out" aria-live="polite">${esc(JSON.stringify({ phase: storefront.phase, monographProtocol: storefront.monographProtocol, sort: storefront.sort, maxQubits: storefront.maxQubits, categories: storefront.taxonomy.categories.length, onlineApis: monographContexts.totalEndpoints }))}</pre>`,
  `</div></section>`,
  `<div id="qpu-home-cad" popover="auto" data-slot="card" class="qpu-card"><div data-slot="card-header"><h2 data-slot="card-title">@[plugin:cad] ISO-10303-21-AP242</h2></div><div data-slot="card-content"><p><a href="/api/globals/catalog?view=human-speaker">Identity JSON</a> · <a href="/api/globals/catalog?view=cad-og&amp;format=step">CAD STEP</a> · <a href="/api/globals/catalog?view=movie-harmonics">Movie Harmonics</a></p></div></div>`,
  `<section id="qpu-sf-grid" data-slot="card-group" class="qpu-grid">${storefrontCardsHtml}</section>`,
  partneringTypesHubHtml,
  organicSeo.frontend.combinedHtml,
  achievementsCardHtml,
  `<script id="qpu-sf-seed" type="application/json">${JSON.stringify(sfSeed).replace(/</g, '\\u003c')}</script>`,
  `<script>
(() => {
  const seed = JSON.parse(document.getElementById('qpu-sf-seed').textContent);
  const grid = document.getElementById('qpu-sf-grid');
  const qIn = document.getElementById('qpu-sf-q');
  const sortSel = document.getElementById('qpu-sf-sort');
  const aiOut = document.getElementById('qpu-home-ai-out');
  const aiForm = document.querySelector('[data-qpu-everyday-ai]');
  let activeCat = 'all';
  const escH = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const relRow = (label, xs) => xs && xs.length ? '<p><strong>' + label + ':</strong> ' + xs.slice(0, 3).map((x) => '<a data-link-type="internal" data-relation-to="products" data-internal-id="' + escH(x.productId) + '" href="' + escH(x.url) + '">' + escH(x.theorem) + '</a> (' + x.qubits + 'q)</p>' : '';
  const draw = () => {
    const q = (qIn.value || '').trim().toLowerCase();
    const list = seed.items.filter((it) => (activeCat === 'all' || it.category === activeCat) && (!q || (it.theorem + ' ' + it.handle + ' ' + it.module + ' ' + it.categoryLabel).toLowerCase().includes(q)));
    const mode = sortSel.value;
    list.sort((a, b) => mode === 'qubits-asc' ? a.qubits - b.qubits : mode === 'variants-desc' ? b.variantsCount - a.variantsCount : b.qubits - a.qubits || b.variantsCount - a.variantsCount);
    grid.innerHTML = list.map((it) => '<article data-slot="card" class="qpu-card" data-category="' + escH(it.category) + '" data-qubits="' + it.qubits + '"><div data-slot="card-header"><a aria-label="' + escH(it.theorem) + ' CAD" data-link-type="internal" data-relation-to="products" data-internal-id="' + escH(it.productId) + '" href="' + escH(it.url) + '"><img class="qpu-cad-thumb" loading="lazy" decoding="async" width="240" height="126" src="/api/globals/catalog?view=cad-og&amp;format=svg&amp;uuid=' + escH(it.productId) + '" alt="' + escH(it.theorem) + ' CAD" /></a><h3 data-slot="card-title"><a data-link-type="internal" data-relation-to="products" data-internal-id="' + escH(it.productId) + '" href="' + escH(it.url) + '">' + escH(it.theorem) + '</a></h3><p data-slot="card-description">#' + it.rank + ' · <strong>' + it.qubits + ' qubits</strong> · <a data-link-type="internal" data-relation-to="pages" data-internal-id="' + escH(it.productId) + '" href="/storefront#' + escH(it.category) + '">' + escH(it.categoryLabel) + '</a> · <code>' + escH(it.handle) + '</code></p></div><div data-slot="card-content"><p><code>' + escH(it.module) + '</code> · ' + it.variantsCount + ' variants</p><details data-qpu-recipe="true"><summary>Recipe &amp; Related Monographs (' + it.recipe.totalRelated + ')</summary>' + relRow('Requires', it.recipe.requires) + relRow('Enables', it.recipe.enables) + relRow('Witness', it.recipe.witnessPeers) + relRow('Taxonomy', it.recipe.sameTaxonomy) + '</details><div class="qpu-toolbar"><a data-link-type="internal" data-relation-to="products" data-internal-id="' + escH(it.productId) + '" href="' + escH(it.url) + '">Monograph</a> · <a data-link-type="internal" data-relation-to="products" data-internal-id="' + escH(it.productId) + '" href="/api/globals/catalog?view=cad-og&amp;format=step&amp;uuid=' + escH(it.productId) + '">STEP</a> · <a data-link-type="internal" data-relation-to="products" data-internal-id="' + escH(it.productId) + '" href="' + escH(it.apiUrl) + '">REST</a> · <a data-link-type="internal" data-relation-to="globals" data-internal-id="' + escH(it.productId) + '" href="' + escH(it.autoLive) + '">Context API</a> <button type="button" class="qpu-btn" data-slot="button" data-sf-auto-sync="' + escH(it.category) + '">Sync Context</button></div></div></article>').join('');
  };
  for (const b of document.querySelectorAll('[data-sf-cat]')) {
    b.addEventListener('click', () => {
      activeCat = b.getAttribute('data-sf-cat') || 'all';
      for (const x of document.querySelectorAll('[data-sf-cat]')) x.setAttribute('aria-selected', String(x === b));
      draw();
    });
  }
  grid.addEventListener('click', async (ev) => {
    const btn = ev.target && ev.target.closest ? ev.target.closest('[data-sf-auto-sync]') : null;
    if (!btn) return;
    const cat = btn.getAttribute('data-sf-auto-sync') || '';
    try {
      const res = await fetch('/api/globals/catalog?view=monograph-context&type=' + encodeURIComponent(cat) + '&live=true');
      aiOut.textContent = JSON.stringify(await res.json(), null, 2);
    } catch {
      aiOut.textContent = JSON.stringify({ type: cat, endpoint: '/api/globals/catalog?view=monograph-context&type=' + cat });
    }
  });
  qIn.addEventListener('input', draw);
  sortSel.addEventListener('change', draw);
  if (aiForm) {
    aiForm.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const qVal = (document.getElementById('qpu-home-ask').value || '').trim();
      try {
        const res = await fetch('/api/globals/catalog?view=everyday-frontend&q=' + encodeURIComponent(qVal));
        aiOut.textContent = JSON.stringify(await res.json(), null, 2);
      } catch {
        aiOut.textContent = JSON.stringify({ prompt: qVal, endpoint: '/api/globals/catalog?view=everyday-frontend' });
      }
    });
  }
  if (globalThis.QuantumOS && globalThis.QuantumOS.humanFrontend && globalThis.QuantumOS.humanFrontend.registerWebMcpTools) {
    globalThis.QuantumOS.humanFrontend.registerWebMcpTools();
  }
})();
</script>`,
].join('\n')

const challengeCheckoutSeed = evaluateChallengeCheckoutOrder({ origin: HOST })
const homeScorecardHtml = cardBlock('section', '<h2 data-slot="card-title">qpu.psg.bg · Reliability</h2>', `<p>CNSA: <code>${cnsa.passedProbes}/${cnsa.totalProbes}</code> · Receipts: <code>${receiptsCount}</code> · SLA: <code>${GITHUB_FORENSICS_FALLBACK.slaTargetPercent}%</code> · Secrets: <code>0</code> · <a href="/forensics">Forensics</a></p>`, 'qpu.psg.bg tools', { block: 'banner', uuid: uuid('home:reliability') })
const psgBusinessCtaHtml = cardBlock('section', '<h2 data-slot="card-title">psg.bg · Per-Challenge Checkout</h2>', `<p><a href="${esc(PSG_COMMERCIAL_ORIGIN)}">psg.bg</a> · <code>${challengeCheckoutSeed.order.amount} ${esc(challengeCheckoutSeed.order.currency)}</code> · <code>${esc(challengeCheckoutSeed.solvedProduct?.handle ?? '')}</code> · <a href="/api/globals/catalog?view=challenge-checkout">Checkout</a> · <a href="${esc(LICENSE.url)}">Contract</a></p>`, 'Stripe confirmed · CC BY-NC-ND 4.0', { block: 'callToAction', uuid: challengeCheckoutSeed.address })
renderPage('index.html', homeTitle, homeDescription, [
  homeStorefrontSection,
  homeScorecardHtml,
  psgBusinessCtaHtml,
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
const receiptEntries: Array<{ id: string; key: string; module: string; statement: string }> = []
for (const t of THEOREMS) {
  const h = (t as { hex?: string }).hex ?? ''
  if (/^[0-9a-f]{32}$/.test(h)) {
    const id = address(h)
    if (seenReceiptIds.has(id)) continue
    seenReceiptIds.add(id)
    receiptIds.push(id)
    const leanProofUrl = proofUrlFor(t.key, t.module)
    receiptEntries.push({ id, key: t.key, module: t.module, statement: t.statement })
    renderPage(`${id}.html`, t.key, t.module, cardBlock('article', `<h1 data-slot="card-title">${esc(t.key)}</h1>`, `${quantumQrFigure(id, t.key)}<pre>${esc(t.statement)}</pre>${evidenceBar(id, leanProofUrl, false, t.statement)}`, `<code>${esc(id)}</code> · <code>${esc(t.module)}</code>`), id)
  }
}
const receiptCardsHtml = receiptEntries.map((e) => {
  const ogUrl = openGraphMediaUrl(e.id, HOST)
  const stepHref = `/api/globals/catalog?view=cad-og&format=step&uuid=${encodeURIComponent(e.id)}`
  return `<article data-payload-template="website" data-payload-block="archive" data-payload-design="payloadcms.com" data-slot="card" class="qpu-card" data-qpu-og-reactive="true" data-qpu-og-uuid="${esc(e.id)}" data-qpu-og-image="${esc(ogUrl)}" data-cad-plugin="@[plugin:cad]" data-cad-program-uuid="${esc(e.id)}"><div data-slot="card-header"><a href="/${esc(e.id)}"><img data-qpu-og-img="true" class="qpu-og-thumb" src="${esc(ogUrl)}" alt="${esc(e.key)}" width="1200" height="630" loading="lazy" decoding="async" /></a><h2 data-slot="card-title"><a href="/${esc(e.id)}">${esc(e.statement)}</a></h2><p data-slot="card-description"><code>${esc(e.key)}</code> · <code>${esc(e.module)}</code></p></div><div data-slot="card-content"><p><a href="/${esc(e.id)}"><code>${esc(e.id)}</code></a> · <a href="${esc(stepHref)}">STEP</a> · <a href="${esc(ogUrl)}">CAD OG</a></p></div></article>`
}).join('')
const receiptsFilterHtml = `<details data-slot="card" class="qpu-card"><summary data-slot="card-header"><strong>Receipts (${receiptEntries.length})</strong></summary><div data-slot="card-content"><p><code>${esc(HOST)}/api/receipts</code> · <a href="/api/globals/catalog?view=receipts">Catalog</a></p></div></details>`
const receiptsBodyHtml = receiptsFilterHtml + `<section data-payload-template="website" data-payload-block="archive" data-payload-design="payloadcms.com" data-slot="card-group" class="qpu-blog-grid" data-qpu-receipts-blog="true">${receiptCardsHtml}</section>`
const receiptsBlogLd = { [`${AT}type`]: 'Blog', [`${AT}id`]: `${HOST}/receipts#blog`, name: 'QPU Receipts', url: `${HOST}/receipts`, blogPost: receiptEntries.map((e) => ({ [`${AT}type`]: 'BlogPosting', headline: e.statement, url: `${HOST}/${e.id}`, image: openGraphMediaUrl(e.id, HOST) })) }
const receiptsListLd = { [`${AT}type`]: 'ItemList', [`${AT}id`]: `${HOST}/receipts#list`, numberOfItems: receiptEntries.length, itemListElement: receiptEntries.map((e, i) => ({ [`${AT}type`]: 'ListItem', position: i + 1, name: e.statement, url: `${HOST}/${e.id}` })) }
renderPage('receipts.html', 'Receipts', `${receiptIds.length} · Receipts`, receiptsBodyHtml, uuid('page:/receipts'), ['receipts/index.html'], [], [receiptsBlogLd, receiptsListLd])

const theoremByKey = new Map(THEOREMS.map((t) => [t.key, t]))
const productRoutes = sdkProductRoutes()
const relMonographsBlock = (heading: string, xs: readonly { productId: string; theorem: string; categoryLabel: string; qubits: number; url: string; ogImage: string }[]) => xs.length
  ? `<h3>${esc(heading)} (${xs.length})</h3><ul>${xs.map((x) => `<li><img loading="lazy" width="40" height="21" src="${esc(x.ogImage)}" alt="${esc(x.theorem)} Open Graph monograph" /> <a href="${esc(x.url)}">${esc(x.theorem)}</a> · <strong>${x.qubits}q</strong> · ${esc(x.categoryLabel)}</li>`).join('')}</ul>`
  : ''
const productHandleAliases: Array<{ handle: string; id: string }> = []
const seenProductHandles = new Set<string>()
for (const r of productRoutes) {
  const t = theoremByKey.get(r.params.theorem)
  const mono = monographOfProduct(r.params.theorem, { origin: HOST, currency: 'EUR', commercial: true })
  const leanProofUrl = t ? proofUrlFor(t.key, t.module) : `${REPOSITORY}/tree/${RELEASE_TAG}/lean`
  const pageOgBlocks = buildLexicalMonographDocument({
    theoremKey: r.params.theorem,
    module: t?.module ?? mono.item.module,
    productId: r.params.product,
    statement: r.params.statement,
    categoryLabel: mono.item.categoryLabel,
    qubits: mono.item.qubits,
    lakeModules: [mono.item.module, ...mono.recipe.requires.slice(0, 2).map((x) => x.module), ...mono.recipe.enables.slice(0, 2).map((x) => x.module)],
    related: [
      ...mono.recipe.requires.slice(0, 3).map((x) => ({ relation: 'requires' as const, theoremKey: x.theorem, productId: x.productId, module: x.module, url: x.url, ogImage: x.ogImage, qubits: x.qubits })),
      ...mono.recipe.enables.slice(0, 3).map((x) => ({ relation: 'enables' as const, theoremKey: x.theorem, productId: x.productId, module: x.module, url: x.url, ogImage: x.ogImage, qubits: x.qubits })),
      ...mono.recipe.witnessPeers.slice(0, 3).map((x) => ({ relation: 'witness' as const, theoremKey: x.theorem, productId: x.productId, module: x.module, url: x.url, ogImage: x.ogImage, qubits: x.qubits })),
    ],
    origin: HOST,
  })
  const recipeSection = [
    pageOgBlocks.html,
    `<section data-slot="card" class="qpu-card" data-qpu-recipe="true">`,
    `<div data-slot="card-header"><h2 data-slot="card-title">Monograph, Recipe &amp; Context APIs</h2>`,
    `<p data-slot="card-description">Rank #${mono.rank}/${mono.totalProducts} · <strong>${mono.item.qubits} qubits</strong> · <a href="/storefront#${esc(mono.item.category)}">${esc(mono.item.categoryLabel)}</a> · <code>og:type=book</code></p></div>`,
    `<div data-slot="card-content">`,
    `<p>Context: <code>${esc(mono.contextBinding.contextCategory)}</code> · <a href="/api/globals/catalog?view=monograph-context&amp;product=${encodeURIComponent(r.params.theorem)}&amp;live=true">Autonomous Sync</a> · ${mono.contextBinding.endpoints.slice(0, 4).map((e) => `<a href="${esc(e.url)}">${esc(e.id)}</a>`).join(' · ')}</p>`,
    relMonographsBlock('Requires', mono.recipe.requires),
    relMonographsBlock('Enables', mono.recipe.enables),
    relMonographsBlock('Witness Peers', mono.recipe.witnessPeers),
    relMonographsBlock('Same Taxonomy', mono.recipe.sameTaxonomy),
    `<h3>By Category (${mono.recipe.byCategory.length})</h3><ul>${mono.recipe.byCategory.map((g) => `<li><a href="${esc(g.url)}">${esc(g.categoryLabel)}</a> (${g.count} · <code>${esc(g.relations.join('+'))}</code>): ${g.items.slice(0, 4).map((x) => `<a href="${esc(x.url)}">${esc(x.theorem)}</a>`).join(', ')}</li>`).join('')}</ul>`,
    `</div></section>`,
  ].join('\n')
  const prodCad = renderProductCadCardHtml(r.params.product, r.params.theorem)
  if (!seenProductHandles.has(prodCad.handle)) { seenProductHandles.add(prodCad.handle); productHandleAliases.push({ handle: prodCad.handle, id: r.params.product }) }
  renderPage(
    `catalog/${r.params.product}.html`,
    r.params.theorem,
    r.params.statement,
    cardBlock('article', `<h1 data-slot="card-title">${esc(r.params.theorem)}</h1>`, `${quantumQrFigure(r.params.product, r.params.theorem, mono.monograph.peers, true)}${mdToHtml(r.content)}<hr data-slot="separator" />${evidenceBar(r.params.product, leanProofUrl, true, theoremByKey.get(r.params.theorem)?.statement ?? r.params.statement)}`, esc(r.params.statement)) + '\n' + prodCad.html + '\n' + recipeSection,
    r.params.product,
    [],
    mono.monograph.peers,
  )
}
// All available Lean & Lake products (manifest packages, lakefile targets/scripts, and every .lean module) rendered with real 10D CAD graphics
const lakeProducts: Array<{ id: string; kind: 'lake-package' | 'lake-target' | 'lake-script' | 'lean-module'; name: string; source: string; rev?: string; url?: string; handle: string; sku: string; stepSha256: string }> = []
const seenLakeProductIds = new Set<string>()
const addLakeProduct = (kind: 'lake-package' | 'lake-target' | 'lake-script' | 'lean-module', name: string, source: string, extra: { rev?: string; url?: string } = {}) => {
  const id = uuid(`lake-product:${kind}:${name}`)
  if (seenLakeProductIds.has(id)) return
  seenLakeProductIds.add(id)
  const prodCad = renderProductCadCardHtml(id, `${kind}:${name}`)
  lakeProducts.push({ id, kind, name, source, ...extra, handle: prodCad.handle, sku: prodCad.cadModel.subjectProduct.sku, stepSha256: prodCad.cadModel.stepSha256 })
  const metaRows = [[`kind`, kind], [`name`, name], [`source`, source], ...(extra.rev ? [[`rev`, extra.rev]] : []), ...(extra.url ? [[`url`, extra.url]] : [])]
  const metaHtml = `<table><thead><tr><th scope="col">Field</th><th scope="col">Value</th></tr></thead><tbody>${metaRows.map(([k, v]) => `<tr><td>${esc(k!)}</td><td><code>${esc(v!)}</code></td></tr>`).join('')}</tbody></table>`
  const lakeNav = [renderAutomatedSiteLink('Lake', '/lake', { origin: HOST }), renderAutomatedSiteLink('Products', '/products', { origin: HOST })].join(' · ')
  renderPage(`lake/${id}.html`, `${kind}: ${name}`, `${kind} ${name} from ${source}`, cardBlock('article', `<h1 data-slot="card-title">${esc(name)}</h1>`, `${metaHtml}<p>${lakeNav}</p>`, esc(`${kind} · ${source}`)) + '\n' + prodCad.html, id)
}
if (existsSync('lake-manifest.json')) {
  const lmText = readFileSync('lake-manifest.json', 'utf8')
  const lm = JSON.parse(lmText) as { name?: string; packages?: Array<{ name: string; rev?: string; url?: string; inputRev?: string }> }
  addLakeProduct('lake-package', lm.name ?? 'qpu', 'lake-manifest.json', { url: REPOSITORY, rev: RELEASE_TAG })
  for (const pkgEntry of lm.packages ?? []) addLakeProduct('lake-package', pkgEntry.name, 'lake-manifest.json', { rev: pkgEntry.rev, url: pkgEntry.url })
}
if (existsSync('lakefile.lean')) {
  const lf = readFileSync('lakefile.lean', 'utf8')
  addLakeProduct('lean-module', 'lakefile.lean', 'lakefile.lean')
  for (const m of lf.matchAll(/^(?:lean_lib|lean_exe)\s+([A-Za-z0-9_]+)/gm)) addLakeProduct('lake-target', m[1]!, 'lakefile.lean')
  for (const m of lf.matchAll(/^script\s+([A-Za-z0-9_]+)/gm)) addLakeProduct('lake-script', m[1]!, 'lakefile.lean')
}
const walkLeanDir = (dir: string) => {
  if (!existsSync(dir)) return
  for (const ent of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const full = `${dir}/${ent.name}`
    if (ent.isDirectory()) walkLeanDir(full)
    else if (ent.isFile() && ent.name.endsWith('.lean')) addLakeProduct('lean-module', full, 'lean/')
  }
}
walkLeanDir('lean')
const lakeCountsByKind: Record<string, number> = {}
for (const lp of lakeProducts) lakeCountsByKind[lp.kind] = (lakeCountsByKind[lp.kind] ?? 0) + 1
outFile('api/lake-products/index.json', JSON.stringify({ total: lakeProducts.length, countsByKind: lakeCountsByKind, items: lakeProducts }))
const lakeHeaderCad = qpuCoreLogoSvg({ variant: 'icon', uuid: uuid('page:/lake/'), program: 'qpu-lake-10d' }).svg
const lakeCardsHtml = lakeProducts.map((lp) => {
  const enc = encodeURIComponent(lp.id)
  return `<article class="qpu-cad-card" data-lake-kind="${esc(lp.kind)}"><a aria-label="${esc(lp.name)} CAD" href="/lake/${esc(lp.id)}"><img class="qpu-cad-thumb" loading="lazy" decoding="async" width="240" height="126" src="/api/globals/catalog?view=cad-og&amp;format=svg&amp;uuid=${enc}" alt="${esc(lp.name)} CAD" /></a><h3 data-slot="card-title"><span class="qpu-cad-swatch" style="--qpu-sw:#${esc(lp.handle.slice(0, 6))}"></span><a href="/lake/${esc(lp.id)}">${esc(lp.name)}</a></h3><p data-slot="card-description"><code>${esc(lp.kind)}</code> · <code>${esc(lp.handle)}</code></p><p><a href="/lake/${esc(lp.id)}">10D CAD</a> · <a href="/api/globals/catalog?view=cad-og&amp;format=step&amp;uuid=${enc}">STEP</a> · <a href="/api/globals/catalog?view=cad-og&amp;format=svg&amp;uuid=${enc}">SVG</a></p></article>`
}).join('')
renderPage('lake/index.html', 'Lake & Lean Products CAD', `${lakeProducts.length} · Lake/Lean 10D CAD`, [
  cardBlock('section', `<h1 data-slot="card-title">Lake &amp; Lean Products CAD (${lakeProducts.length})</h1>`, `<div class="qpu-cad-stage">${lakeHeaderCad}</div><p><code>${esc(JSON.stringify(lakeCountsByKind))}</code> · <a href="/api/lake-products/index.json">JSON</a> · <a href="/products">All Products CAD (${productRoutes.length})</a></p>`),
  `<section class="qpu-cad-grid" data-qpu-lake-products-cad="true" data-qpu-lake-product-count="${lakeProducts.length}">${lakeCardsHtml}</section>`,
].join('\n'), uuid('page:/lake/'))
const storefrontByCatHtml = storefront.taxonomy.categories.map((cat) => {
  const catView = catalogStorefront({ category: cat.id, limit: 12, origin: HOST, currency: 'EUR', commercial: true })
  const crossRows = cat.relatedCategories.map((rc) =>
    `<tr><td><a href="${esc(rc.url)}">${esc(rc.categoryLabel)}</a></td><td>${rc.requiresCount}</td><td>${rc.enablesCount}</td><td>${rc.witnessCount}</td><td>${rc.sampleRecipes.slice(0, 2).map((p) => `<a href="/catalog/${esc(p.fromProductId)}">${esc(p.from)}</a> -&gt; <a href="/catalog/${esc(p.toProductId)}">${esc(p.to)}</a>`).join(' · ')}</td></tr>`,
  ).join('')
  return [
    `<section id="${esc(cat.id)}" data-slot="card" class="qpu-card" data-qpu-recipe="true">`,
    `<div data-slot="card-header"><h2 data-slot="card-title">${esc(cat.label)} (${cat.count} · max ${cat.maxQubits} qubits)</h2>`,
    `<p data-slot="card-description">Pillar: ${esc(cat.pillar)} · Total ${cat.totalQubits} qubits · Context: <code>${esc(cat.contextLink.contextCategory)}</code></p></div>`,
    `<div data-slot="card-content">`,
    quantumQrFigure(cat.uuid, `${cat.label} Monograph`, cat.monograph.peers),
    `<p>Online APIs (${cat.contextLink.endpointsCount}): <a href="${esc(cat.contextLink.autonomousLiveEndpoint)}">Autonomous Live Sync</a> · ${cat.contextLink.endpoints.slice(0, 4).map((e) => `<a href="${esc(e.url)}">${esc(e.id)}</a>`).join(' · ')}</p>`,
    crossRows ? `<h3>Cross-Taxonomy Recipes</h3><table><thead><tr><th scope="col">Category</th><th scope="col">Requires</th><th scope="col">Enables</th><th scope="col">Witness</th><th scope="col">Sample</th></tr></thead><tbody>${crossRows}</tbody></table>` : '',
    `<h3>Top Monographs</h3><table><thead><tr><th scope="col">CAD</th><th scope="col">Rank</th><th scope="col">Monograph</th><th scope="col">Qubits</th><th scope="col">Variants</th><th scope="col">Recipe</th></tr></thead><tbody>${catView.items.map((it) => `<tr><td><a aria-label="${esc(it.theorem)} CAD" href="${esc(it.url)}"><img class="qpu-cad-thumb-sm" loading="lazy" width="96" height="50" src="/api/globals/catalog?view=cad-og&amp;format=svg&amp;uuid=${esc(it.productId)}" alt="${esc(it.theorem)} CAD" /></a></td><td>#${it.rank}</td><td><a href="${esc(it.url)}">${esc(it.theorem)}</a> · <a href="/api/globals/catalog?view=cad-og&amp;format=step&amp;uuid=${esc(it.productId)}">STEP</a></td><td><strong>${it.qubits}</strong></td><td>${it.variantsCount}</td><td>${it.recipe.requires.slice(0, 2).map((x) => `<a href="${esc(x.url)}">req:${esc(x.theorem)}</a>`).join(' ')} ${it.recipe.enables.slice(0, 2).map((x) => `<a href="${esc(x.url)}">out:${esc(x.theorem)}</a>`).join(' ')}</td></tr>`).join('')}</tbody></table>`,
    `</div></section>`,
  ].join('\n')
}).join('\n')
renderPage('storefront.html', 'Qubit Storefront', `${storefront.totalProducts} · qubits desc`, [
  cardBlock('section', `<h1 data-slot="card-title">QPU Qubit Storefront (${storefront.totalProducts} · ${storefront.taxonomy.categories.length} taxonomy monographs)</h1>`, `<p>${[...CATALOG_VIEW_LINKS, ['Storefront API', '/api/globals/catalog?view=storefront'], ['OS API', '/api/globals/catalog?view=os-management'], ['CAD QPU SDK', '/api/globals/catalog?view=cad-benchmarks'], ['Realtime OG', '/api/globals/catalog?view=realtime-og'], ['Realtime OG SVG', '/api/globals/catalog?view=realtime-og&format=svg']].map(([label, href]) => renderAutomatedSiteLink(label, href, { origin: HOST })).join(' · ')} · Online APIs: ${monographContexts.totalEndpoints} · OS: ${osMarketplaceView.productsCount} · Realtime OG: ${realtimeOgView.presence.activeUsersBand} · Max: <strong>${storefront.maxQubits} qubits</strong> · Total: <strong>${storefront.totalQubits} qubits</strong></p>`),
  partneringTypesHubHtml,
  organicSeo.frontend.combinedHtml,
  achievementsCardHtml,
  storefrontByCatHtml,
].join('\n'), storefront.uuid, ['storefront/index.html'], storefront.monograph.peers)

const sfBatchSize = LEAN_REGISTER - 22
const fullCatalogFirst = catalogStorefront({ page: 1, limit: sfBatchSize, origin: HOST, currency: 'EUR', commercial: true })
const fullCatalogItems = [...fullCatalogFirst.items]
for (let p = 2; p <= fullCatalogFirst.totalPages; p += 1) fullCatalogItems.push(...catalogStorefront({ page: p, limit: sfBatchSize, origin: HOST, currency: 'EUR', commercial: true }).items)
const catalogHeaderCad = qpuCoreLogoSvg({ variant: 'icon', uuid: uuid('page:/catalog/'), program: 'qpu-catalog-10d' }).svg
const catalogCadCardsHtml = fullCatalogItems.map((it) => {
  const enc = encodeURIComponent(it.productId)
  const searchKey = `${it.theorem} ${it.handle} ${it.module} ${it.categoryLabel}`.toLowerCase()
  return `<article class="qpu-cad-card" data-cat="${esc(it.category)}" data-q="${esc(searchKey)}" data-qubits="${it.qubits}" data-rank="${it.rank}"><a aria-label="${esc(it.theorem)} CAD" href="/catalog/${esc(it.productId)}"><img class="qpu-cad-thumb" loading="lazy" decoding="async" width="240" height="126" src="/api/globals/catalog?view=cad-og&amp;format=svg&amp;uuid=${enc}" alt="${esc(it.theorem)} CAD" /></a><h3 data-slot="card-title"><span class="qpu-cad-swatch" style="--qpu-sw:#${esc(it.handle.slice(0, 6))}"></span><a href="/catalog/${esc(it.productId)}">${esc(it.theorem)}</a></h3><p data-slot="card-description">#${it.rank} · <strong>${it.qubits}q</strong> · ${esc(it.categoryLabel)} · <code>${esc(it.handle)}</code> · ${it.variantsCount}v</p><p><a href="/catalog/${esc(it.productId)}">10D CAD</a> · <a href="/api/globals/catalog?view=cad-og&amp;format=step&amp;uuid=${enc}">STEP</a> · <a href="/api/globals/catalog?view=cad-og&amp;format=svg&amp;uuid=${enc}">SVG</a></p></article>`
}).join('')
const catalogFilterHtml = `<div data-slot="field-group" class="qpu-toolbar"><div data-slot="field"><label data-slot="field-label" for="qpu-cat-q">Filter</label><div data-slot="input-group"><input id="qpu-cat-q" type="search" class="qpu-input" data-slot="input-group-input" placeholder="Filter" aria-label="Filter products" /></div></div><div data-slot="field"><label data-slot="field-label" for="qpu-cat-sel">Category</label><select id="qpu-cat-sel" class="qpu-select" data-slot="native-select" aria-label="Category"><option value="all">All (${fullCatalogItems.length})</option>${storefront.taxonomy.categories.map((c) => `<option value="${esc(c.id)}">${esc(c.label)} (${c.count})</option>`).join('')}</select></div><div data-slot="field"><label data-slot="field-label" for="qpu-cat-sort">Sort</label><select id="qpu-cat-sort" class="qpu-select" data-slot="native-select" aria-label="Sort"><option value="rank">Rank</option><option value="qubits-asc">Qubits asc</option></select></div><span id="qpu-cat-count">${fullCatalogItems.length}</span></div>`
const catalogFilterScript = `<script>(()=>{const g=document.querySelector('[data-qpu-all-products-cad]');const q=document.getElementById('qpu-cat-q');const s=document.getElementById('qpu-cat-sel');const o=document.getElementById('qpu-cat-sort');const c=document.getElementById('qpu-cat-count');if(!g||!q||!s||!o)return;const cards=[...g.querySelectorAll('.qpu-cad-card')];const run=()=>{const t=(q.value||'').trim().toLowerCase();const cat=s.value;let n=0;for(const el of cards){const ok=(cat==='all'||el.dataset.cat===cat)&&(!t||(el.dataset.q||'').includes(t));el.hidden=!ok;if(ok)n++;}const sorted=[...cards].sort((a,b)=>o.value==='qubits-asc'?Number(a.dataset.qubits)-Number(b.dataset.qubits):Number(a.dataset.rank)-Number(b.dataset.rank));for(const el of sorted)g.appendChild(el);if(c)c.textContent=String(n);};q.addEventListener('input',run);s.addEventListener('change',run);o.addEventListener('change',run);})();</script>`
renderPage('catalog/index.html', 'Products Catalog', `${fullCatalogItems.length} · ${lakeProducts.length} · 10D CAD`, [
  cardBlock('section', `<h1 data-slot="card-title">All QPU Products CAD (${fullCatalogItems.length} theorems · ${lakeProducts.length} Lake/Lean)</h1>`, `<div class="qpu-cad-stage">${catalogHeaderCad}</div><p><a href="/lake">Lake &amp; Lean CAD (${lakeProducts.length})</a> · <a href="/api/lake-products/index.json">Lake JSON</a> · <a href="/storefront">Storefront</a></p>${catalogFilterHtml}`),
  `<section class="qpu-cad-grid" data-qpu-all-products-cad="true" data-qpu-product-count="${fullCatalogItems.length}">${catalogCadCardsHtml}</section>`,
  catalogFilterScript,
  cardBlock('section', `<h2 data-slot="card-title">Lake &amp; Lean Products (${lakeProducts.length})</h2>`, `<p><a href="/lake">Open Lake &amp; Lean CAD gallery (${lakeProducts.length})</a> · <a href="/api/lake-products/index.json">API JSON</a></p>`),
  partneringTypesHubHtml,
].join('\n'), uuid('page:/catalog/'), ['products/index.html'])

const bankingProblemsTableHtml = `<table><thead><tr><th scope="col">Problem</th><th scope="col">Legacy Bottleneck</th><th scope="col">QPU Certificate Agency Solution</th><th scope="col">Strictest SLA</th></tr></thead><tbody>${BANKING_CERTIFICATE_PROBLEMS_SOLVED.map((p) => `<tr><td><strong>${esc(p.problem)}</strong></td><td>${esc(p.legacyBottleneck)}</td><td>${esc(p.qpuCertificateAgencySolution)}</td><td>${p.strictestSlaHours}h</td></tr>`).join('')}</tbody></table>`
const authorIpHtml = `<p><strong>Author:</strong> <a href="${esc(AUTHOR_IP_RIGHTS_POLICY.orcid)}">${esc(AUTHOR_IP_RIGHTS_POLICY.author)}</a> · <strong>Licence:</strong> <a href="${esc(AUTHOR_IP_RIGHTS_POLICY.licenseUrl)}">${esc(AUTHOR_IP_RIGHTS_POLICY.spdx)}</a> (${esc(AUTHOR_IP_RIGHTS_POLICY.terms)}) · <strong>Prior Art DOIs:</strong> ${AUTHOR_IP_RIGHTS_POLICY.priorArtDois.map((d) => `<code>${esc(d)}</code>`).join(' · ')}</p>`
const globalCoopGrantsTableHtml = `<table><thead><tr><th scope="col">Grant Track</th><th scope="col">Institution</th><th scope="col">Regions</th><th scope="col">Readiness</th><th scope="col">Sanity Shield &amp; Tamper Barrier</th><th scope="col">Payload Surface</th></tr></thead><tbody>${globalCoopGrants.consortia.map((c) => `<tr><td><code>${esc(c.trackId)}</code></td><td>${esc(c.institution)} (${esc(c.leadRegion)})</td><td>${c.partnerRegions.length} regions · ${c.bilateralPairsCount} pairs</td><td><strong>${c.readinessScore}/100</strong></td><td>${c.winningEvidence.webAttackSanityProof.vectorsBlocked}/${c.winningEvidence.webAttackSanityProof.vectorsTested} (${c.winningEvidence.webAttackSanityProof.providerTokensPerCheck}t vs 2^${c.winningEvidence.webAttackSanityProof.tamperGroverExponent})</td><td><a href="${esc(c.payloadRecord.globalUrl)}">Payload Catalog</a></td></tr>`).join('')}</tbody></table>`
const lawEnforcementTableHtml = `<table><thead><tr><th scope="col">Bureau</th><th scope="col">Statute / Mandate</th><th scope="col">Jurisdiction</th><th scope="col">SLA</th><th scope="col">Channel</th></tr></thead><tbody>${combinedLawGraph.lawEnforcementBureaus.map((b) => `<tr><td><strong>${esc(b.name)}</strong> (<code>${esc(b.id)}</code>)</td><td><code>${esc(b.law)}</code></td><td>${esc(b.region)}</td><td>${b.slaHours}h</td><td>Payload Mail · TLP:AMBER+STRICT · Author BCC</td></tr>`).join('')}</tbody></table>`
const webSanityMatrixHtml = `<table><thead><tr><th scope="col">Attack Vector</th><th scope="col">OWASP</th><th scope="col">Sanity Layer</th><th scope="col">Defense Control</th><th scope="col">Result</th></tr></thead><tbody>${webSanityShield.results.map((r, idx) => `<tr><td><code>${esc(r.id)}</code> (${esc(r.name)})</td><td><code>${esc(r.owaspCategory)}</code></td><td><code>${esc(r.sanityToolLayer)}</code></td><td>${esc(MODERN_WEB_ATTACK_VECTORS[idx]?.defenseControl ?? r.defenseControl)}</td><td>${r.blocked ? 'BLOCKED (0 tokens / 2^192)' : 'UNBLOCKED'}</td></tr>`).join('')}</tbody></table>`
const unsolvableClaimsTableHtml = `<table><thead><tr><th scope="col">Open / Unsolvable Subject</th><th scope="col">Status</th><th scope="col">Honest Boundary</th><th scope="col">Public Questioning Statement</th></tr></thead><tbody>${truthWalkView.harmonicContributorAndPublicQuestioning.unsolvableExposedToPublicQuestioning.openClaims.map((c) => `<tr><td><code>${esc(c.id)}</code></td><td><code>${esc(c.status)}</code></td><td><code>${esc(c.honestFlag)}</code></td><td>${esc(c.statement)}</td></tr>`).join('')}</tbody></table>`
const selfGovCollisionTableHtml = `<table><thead><tr><th scope="col">Axis</th><th scope="col">Legacy Global Government</th><th scope="col">Quantum Self-Governance</th><th scope="col">Involution / Theorem</th><th scope="col">Verify</th></tr></thead><tbody>${selfGovCollision.collisionAxes.map((ax) => `<tr><td><strong>${esc(ax.axisId)}</strong> (#${ax.witnessFace})</td><td><code>${esc(ax.legacyGlobalGovernment)}</code></td><td><code>${esc(ax.quantumSelfGovernance)}</code></td><td><code>${esc(ax.theorem)}</code></td><td><a href="${esc(ax.verifiableEndpoint)}">API</a></td></tr>`).join('')}</tbody></table>`

renderPage('partnerships.html', ['Partnering Types', '100% SLA Certificate Agency'].join(' & '), `${partnerships.partneringTypes.length} partnering types · ${partnerships.combinatorics.bilateralPairsTotal} corridors`, [
  cardBlock('section', `<h1 data-slot="card-title">Partnering Types &amp; Combinatorial Corridors (${partnerships.combinatorics.totalAgencies} agencies · ${partnerships.combinatorics.bilateralPairsTotal} pairs)</h1>`, `<p>Every partnering type receives an isolated RBAC section across <a href="/pages/partnerships">Nested Pages</a>, <a href="/blog">Blog</a>, <a href="/catalog/partnerships">Catalog</a>, and <a href="/api/globals/catalog?view=admin">Admin Capabilities</a>.</p>${authorIpHtml}`),
  partneringTypesHubHtml,
  cardBlock('section', `<h2 data-slot="card-title">Global Government -&gt; Quantum Self-Governance Collision (${selfGovCollision.collisionAxesCount} axes)</h2>`, `<p>Managed via Payload hooks (<code>${esc(selfGovCollision.payloadHooksStages.join(' -> '))}</code> · <code>externalPoliticalAuthorityHeld: false</code> · <a href="/api/globals/catalog?view=quantum-self-governance">API View</a>).</p>${selfGovCollisionTableHtml}`),
  cardBlock('section', `<h2 data-slot="card-title">Payload-Managed Global Cooperation Grant Consortia (${globalCoopGrants.grantTracksCoveredCount} tracks · ${globalCoopGrants.crossGrantBridgesCount} bridges)</h2>`, `<p>Managed via Payload hooks (<code>${esc(globalCoopGrants.payloadManagement.hookStagesExecuted.join(' -> '))}</code>) and Payload Mail (Author BCC always · <code>grantAwardedExternally: false</code>).</p>${globalCoopGrantsTableHtml}`),
  cardBlock('section', `<h2 data-slot="card-title">Combined Laws &amp; Law Enforcement Payload Mail Hierarchy (${combinedLawGraph.combinedLawsCount} statutes · ${combinedLawGraph.lawEnforcementBureaus.length} cybercrime bureaus)</h2>`, `<p>Who reports to whom is defined by law across Universal, Human/Ancient, Statutory Sector, and Law Enforcement escalation layers (<a href="/api/globals/catalog?view=law-enforcement">API View</a> · <code>externalPoliceAuthorityHeld: false</code>).</p>${lawEnforcementTableHtml}`),
  cardBlock('section', `<h2 data-slot="card-title">Sanity Tools Web Attack Shield (${webSanityShield.blockedCount}/${webSanityShield.testedCount} blocked · ${webSanityShield.falsePositivesCount} false positives)</h2>`, `<p>Provider cost minimised (<code>${webSanityShield.costAsymmetry.providerCost.llmTokensPerCheck}</code> LLM tokens, <code>${webSanityShield.costAsymmetry.providerCost.dbQueriesPerBlockedAttack}</code> DB hits on block) vs Tamper cost maximised (<code>2^${webSanityShield.costAsymmetry.tamperCost.digestGroverExponent}</code> Grover SHA-384 + 14-witness seal).</p>${webSanityMatrixHtml}`),
  cardBlock('section', `<h2 data-slot="card-title">Banking Certificate &amp; Photon QKD Replacement (${BANKING_CERTIFICATE_PROBLEMS_SOLVED.length} problems solved)</h2>`, bankingProblemsTableHtml),
].join('\n'), partnerships.address, ['partnerships/index.html'])

const nestedPagesIndexHtml = cardBlock('section', `<h1 data-slot="card-title">Nested Pages · Partnering RBAC Tree</h1>`, `<p>Hierarchical nested pages with per-partnering-type RBAC sections and A1 validated auto-answer:</p><ul><li><a href="/pages/partnerships">/pages/partnerships</a> (Parent Partnerships Node)</li>${partnerships.partneringTypes.map((pt) => `<li><a href="${esc(pt.rbacSection.surfaces.nestedPages.slug)}">${esc(pt.label)}</a> · Role <code>${esc(pt.rbacSection.roleNamespace)}:*</code></li>`).join('')}</ul>${authorIpHtml}`)
renderPage('pages/index.html', 'Nested Pages Index', 'Nested pages · partnering RBAC', nestedPagesIndexHtml, uuid('page:/pages'))
renderPage('pages/partnerships/index.html', 'Nested Partnerships Pages', 'Partnerships · nested RBAC', nestedPagesIndexHtml, uuid('page:/pages/partnerships'))

const blogIndexHtml = cardBlock('section', `<h1 data-slot="card-title">Blog · Partnering Types &amp; Security Briefs</h1>`, `<p>CNSA 2.0 &amp; Prose-Gated posts organized by partnering type with per-type RBAC sections:</p><ul>${partnerships.partneringTypes.map((pt) => `<li><a href="${esc(pt.rbacSection.surfaces.blog.slug)}">${esc(pt.label)} Brief</a> (${pt.agenciesCount} agencies · strictest SLA ${pt.strictestSlaHours}h)</li>`).join('')}</ul>${authorIpHtml}`)
renderPage('blog/index.html', 'QPU Partnering Blog', 'Blog · partnering RBAC', blogIndexHtml, uuid('page:/blog'))

const catalogPartnershipsIndexHtml = cardBlock('section', `<h1 data-slot="card-title">Catalog Partnering RBAC Sections</h1>`, `<p>Theorem catalog and agency reporting corridors partitioned by partnering type:</p><ul>${partnerships.partneringTypes.map((pt) => `<li><a href="${esc(pt.rbacSection.surfaces.catalog.slug)}">${esc(pt.label)} Catalog RBAC</a> · <a href="${esc(pt.rbacSection.surfaces.admin.viewUrl)}">Admin Capabilities</a></li>`).join('')}</ul>${authorIpHtml}`)
renderPage('catalog/partnerships/index.html', 'Catalog Partnerships Index', 'Catalog partnering RBAC sections', catalogPartnershipsIndexHtml, uuid('page:/catalog/partnerships'))

const allAgencies = getAllAgenciesScope()
for (const pt of partnerships.partneringTypes) {
  const rbacMetaHtml = (surfaceName: 'nested-pages' | 'blog' | 'catalog', breadcrumbs: readonly string[], policyObj: Record<string, unknown>) => [
    `<section data-slot="card" class="qpu-card" data-qpu-rbac-section="${surfaceName}" data-partner-type="${esc(pt.id)}">`,
    `<div data-slot="card-header"><h2 data-slot="card-title">RBAC Section (${surfaceName} · ${esc(pt.rbacSection.roleNamespace)})</h2>`,
    `<p data-slot="card-description">Breadcrumbs: ${breadcrumbs.map((b) => esc(b)).join(' / ')} · Cross-Type Isolated: <code>true</code></p></div>`,
    `<div data-slot="card-content">`,
    `<p><strong>Required Roles:</strong> ${pt.rbacSection.requiredRoles.map((r) => `<code>${esc(r)}</code>`).join(' · ')}</p>`,
    `<p><strong>Policy:</strong> <code>${esc(JSON.stringify(policyObj))}</code></p>`,
    `<p><strong>Admin Capabilities:</strong> ${pt.rbacSection.surfaces.admin.capabilities.map((c) => `<code>${esc(c)}</code>`).join(' · ')} · <a href="${esc(pt.rbacSection.surfaces.admin.viewUrl)}">Admin Capabilities API</a></p>`,
    `<p><strong>All Surfaces:</strong> <a href="${esc(pt.rbacSection.surfaces.nestedPages.slug)}">Nested Page</a> · <a href="${esc(pt.rbacSection.surfaces.blog.slug)}">Blog</a> · <a href="${esc(pt.rbacSection.surfaces.catalog.slug)}">Catalog</a> · <a href="${esc(pt.apiUrl)}">Combinatorics JSON</a></p>`,
    authorIpHtml,
    `</div></section>`,
  ].join('\n')

  const ptDef = PARTNERING_TYPES.find((x) => x.id === pt.id)
  const fullMembers = ptDef ? allAgencies.filter(ptDef.predicate) : pt.sampleAgencies.map((a) => ({ ...a, format: '' }))
  const formatChips = AGENCY_REPORT_FORMAT_SPECS.slice(0, 12).map((f) => `<code>${esc(f.id)}</code>`).join(' · ')
  const agenciesTable = `<p><strong>${fullMembers.length}</strong> · ${formatChips} · <a href="/api/globals/catalog?view=cad-og&amp;format=step">STEP</a></p><table><thead><tr><th scope="col">Agency</th><th scope="col">Region</th><th scope="col">Law</th><th scope="col">Format</th><th scope="col">SLA</th></tr></thead><tbody>${fullMembers.map((a) => `<tr><td><code>${esc(a.id)}</code> (${esc(a.name)})</td><td>${esc(a.region)}</td><td>${esc(a.law)}</td><td><code>${esc(a.format)}</code></td><td>${a.slaHours}h</td></tr>`).join('')}</tbody></table>`
  const chatCard = cardBlock('section', `<h2 data-slot="card-title">QPU Auto-Answer Chat (${esc(pt.label)})</h2>`, partnerChatFormHtml(pt.id, pt.label))

  const agencyGovLd = { [`${AT}type`]: 'GovernmentService', [`${AT}id`]: `${HOST}${pt.rbacSection.surfaces.nestedPages.slug}#service`, name: pt.label, serviceType: pt.id, areaServed: fullMembers.map((a) => a.region) }
  const agencyListLd = { [`${AT}type`]: 'ItemList', [`${AT}id`]: `${HOST}${pt.rbacSection.surfaces.nestedPages.slug}#list`, numberOfItems: fullMembers.length, itemListElement: fullMembers.map((a, i) => ({ [`${AT}type`]: 'ListItem', position: i + 1, name: `${a.id} (${a.name})` })) }
  renderPage(`pages/partnerships/${pt.id}/index.html`, `${pt.label} · Nested Page RBAC`, [pt.label, 'nested page with', 'RBAC section and', 'A1 auto-answer'].join(' '), [
    cardBlock('article', `<h1 data-slot="card-title">${esc(pt.label)} (Nested Page)</h1>`, `<p>${esc(pt.summary)}</p>` + (pt.id === 'institutional-grant-ecosystem' ? globalCoopGrantsTableHtml : '') + agenciesTable),
    rbacMetaHtml('nested-pages', pt.rbacSection.surfaces.nestedPages.breadcrumbs, pt.rbacSection.surfaces.nestedPages.rbacPolicy),
    chatCard,
  ].join('\n'), uuid(`page:${pt.rbacSection.surfaces.nestedPages.slug}`), [], [], [agencyGovLd, agencyListLd])

  renderPage(`blog/${pt.id}/index.html`, `${pt.label} · Blog Brief`, [pt.label, 'blog brief with', 'RBAC section and', 'CNSA 2.0 verification'].join(' '), [
    cardBlock('article', `<h1 data-slot="card-title">${esc(pt.label)} (Blog Brief)</h1>`, `<p>${esc(pt.summary)}</p>${pt.id === 'banking-certificate-agency' ? bankingProblemsTableHtml : agenciesTable}`),
    rbacMetaHtml('blog', pt.rbacSection.surfaces.blog.breadcrumbs, pt.rbacSection.surfaces.blog.rbacPolicy),
    chatCard,
  ].join('\n'), uuid(`page:${pt.rbacSection.surfaces.blog.slug}`))

  renderPage(`catalog/partnerships/${pt.id}/index.html`, `${pt.label} · Catalog RBAC`, [pt.label, 'catalog RBAC section', 'and 100% SLA', 'Certificate Agency links'].join(' '), [
    cardBlock('article', `<h1 data-slot="card-title">${esc(pt.label)} (Catalog RBAC)</h1>`, `<p>${esc(pt.summary)} · <strong>${pt.agenciesCount} agencies</strong> · <strong>${pt.bilateralPairsCount} combinatorial corridors</strong> · <a href="/api/globals/catalog?view=sla-audit">100% SLA Cert Agency</a></p>${agenciesTable}`),
    rbacMetaHtml('catalog', pt.rbacSection.surfaces.catalog.breadcrumbs, pt.rbacSection.surfaces.catalog.rbacPolicy),
    chatCard,
  ].join('\n'), uuid(`page:${pt.rbacSection.surfaces.catalog.slug}`))
}

const cfTorus = catalogCloudflareDoubleTorus({ origin: HOST })
const discLoop = followLeadsToConvergence({ origin: HOST })
const releasesUuid = uuid('page:/releases')
const releasesHtml = [
  cardBlock('section', `<h1 data-slot="card-title">@uuidna/qpu ${esc(RELEASE_TAG)}</h1>`, `<p>Workflow chain: <code>land.yml</code> -&gt; <code>deploy.yml</code> (Cloudflare Workers + Live Server Gate) -&gt; <code>release.yml</code> (GitHub Release + OIDC npm provenance + Zenodo DOI).</p>${quantumQrFigure(releasesUuid, `${NAME} ${RELEASE_TAG}`)}<table><thead><tr><th scope="col">Artefact</th><th scope="col">Link</th></tr></thead><tbody><tr><td>GitHub Release (${esc(RELEASE_TAG)})</td><td><a href="${esc(RELEASE_URL)}">${esc(RELEASE_URL)}</a></td></tr><tr><td>Lean 4 Kernel Tree</td><td><a href="${esc(REPOSITORY)}/tree/${esc(RELEASE_TAG)}/lean">${esc(REPOSITORY)}/tree/${esc(RELEASE_TAG)}/lean</a></td></tr><tr><td>Zenodo Concept DOI</td><td><a href="${esc(DOI_URL)}">${esc(DOI_URL)}</a></td></tr><tr><td>npm Registry</td><td><a href="${esc(NPM_PACKAGE_URL)}">${esc(NPM_PACKAGE_URL)}</a></td></tr><tr><td>Zenodo Metadata (.zenodo.json)</td><td><a href="${esc(REPOSITORY)}/blob/${esc(RELEASE_TAG)}/.zenodo.json">${esc(REPOSITORY)}/blob/${esc(RELEASE_TAG)}/.zenodo.json</a></td></tr><tr><td>Citation (CITATION.cff)</td><td><a href="${esc(REPOSITORY)}/blob/${esc(RELEASE_TAG)}/CITATION.cff">${esc(REPOSITORY)}/blob/${esc(RELEASE_TAG)}/CITATION.cff</a></td></tr><tr><td>Live MCP &amp; Server Card</td><td><a href="/api/mcp">/api/mcp</a> · <a href="/api/mcp/server-card">/api/mcp/server-card</a></td></tr></tbody></table>`),
  cardBlock('section', `<h2 data-slot="card-title">Dual-Pyramid, Discovery Loop &amp; Entropy Recycling</h2>`, `<p>64-bit Double Torus: <code>${cfTorus.geometry.shards}</code> shards (${cfTorus.geometry.totalBits} bits) · Cloudflare opts: <code>10</code> · Domains discovered: <code>${discLoop.domainsDiscovered.length}</code> · Discoveries: <code>${discLoop.discoveries.length}</code> · Recycled edges: <code>${discLoop.entropyRecycling.recycledCount}</code> (${discLoop.entropyRecycling.qubitsReclaimed} qubits reclaimed) · Improvements: <code>${discLoop.qpuImprovements.length}</code> · Hidden perspectives: <code>${discLoop.hiddenPerspectives.unlocked.length}/6</code></p>`),
  cardBlock('section', `<h2 data-slot="card-title">uuidna/* Mirrors &amp; External Evidence (${NIST_UUIDNA_MIRRORS.length + EARTH_ASTRONOMY_REGISTRIES.length})</h2>`, `<table><thead><tr><th scope="col">Registry / Repo</th><th scope="col">Authority / Role</th><th scope="col">External URL</th></tr></thead><tbody>${NIST_UUIDNA_MIRRORS.map((m) => `<tr><td><code>${esc(m.repo)}</code></td><td>${esc(m.role)}</td><td><a href="${esc(m.url)}">${esc(m.url)}</a></td></tr>`).join('')}${EARTH_ASTRONOMY_REGISTRIES.map((r) => `<tr><td><code>${esc(r.id)}</code></td><td>${esc(r.authority)}</td><td><a href="${esc(r.url)}">${esc(r.url)}</a></td></tr>`).join('')}</tbody></table>`),
].join('\n')
renderPage('releases.html', `Releases · ${RELEASE_TAG}`, [NAME, RELEASE_TAG, 'Zenodo', 'npm'].join(' · '), releasesHtml, releasesUuid, ['releases/index.html'])

const truthWalkCardsHtml = truthWalkView.steps.map((s) =>
  `<article data-slot="card" class="qpu-card" data-qpu-truth-step="${s.stepNumber}">`
  + `<div data-slot="card-header"><h2 data-slot="card-title">Step ${s.stepNumber}: ${esc(s.title)}</h2>`
  + `<p data-slot="card-description">Theorem <code>${esc(s.theorem)}</code> · Witness Face #${s.witnessFace} · <a href="${esc(s.restUrl)}">Verify API</a></p></div>`
  + `<div data-slot="card-content"><p><strong>Feel:</strong> ${esc(s.feelCue)}</p><p><strong>Walk:</strong> ${esc(s.actionToWalk)}</p><p><strong>Verified Truth:</strong> ${esc(s.verifiedTruth)}</p></div></article>`,
).join('')

const truthWalkClaimFormHtml = [
  `<form data-qpu-truth-walk-form="true" method="get" action="/api/globals/catalog" class="qpu-toolbar">`,
  `<input type="hidden" name="view" value="truth-walk" data-slot="input" />`,
  `<div data-slot="field"><label data-slot="field-label" for="qpu-tw-participant">Participant / Contributor</label><div data-slot="input-group"><input id="qpu-tw-participant" name="participant" type="text" class="qpu-input" data-slot="input-group-input" placeholder="Participant" /></div></div>`,
  `<div data-slot="field"><label data-slot="field-label" for="qpu-tw-intent">Path Intent</label><div data-slot="input-group"><input id="qpu-tw-intent" name="intent" type="text" class="qpu-input" data-slot="input-group-input" placeholder="Truth path intent" /></div></div>`,
  `<button type="submit" class="qpu-btn qpu-btn--accent" data-slot="button">Claim Sealed Individual Achievement</button>`,
  `</form>`,
  `<pre id="qpu-tw-out" aria-live="polite">Achievement handle ${esc(truthWalkView.individualAchievement.handle)} · ${esc(truthWalkView.authorArt.spdx)} · zeroCoercion=${truthWalkView.honestBoundaries.zeroCoercion}</pre>`,
  `<script>(()=>{const f=document.querySelector('[data-qpu-truth-walk-form="true"]');const o=document.getElementById('qpu-tw-out');if(!f||!o)return;f.addEventListener('submit',async(e)=>{e.preventDefault();const p=(document.getElementById('qpu-tw-participant')?.value||'').trim()||'individual-truth-walker';const i=(document.getElementById('qpu-tw-intent')?.value||'').trim()||'Walk the 7-step truth path';try{const r=await fetch('/api/globals/catalog?view=truth-walk&participant='+encodeURIComponent(p)+'&intent='+encodeURIComponent(i));o.textContent=JSON.stringify(await r.json(),null,2);}catch{o.textContent=JSON.stringify({participant:p,intent:i,endpoint:'/api/globals/catalog?view=truth-walk'});}});})();</script>`,
].join('\n')

renderPage('truth-walk.html', ['Individual Truth Walk', 'Author Art Achievements'].join(' & '), 'Truth Walk · A432 · Author Art', [
  cardBlock('section', `<h1 data-slot="card-title">Walk the Path to Experience Truth &amp; Win Your Own Achievement via Author Art</h1>`, `<p>${esc(truthWalkView.harmonicContributorAndPublicQuestioning.gratefulContributorEthos)}</p>${quantumQrFigure(truthWalkView.individualAchievement.achievementUuid, `Author Art Achievement ${truthWalkView.individualAchievement.handle}`, [truthWalkView.address])}<p><strong>Author Art:</strong> <a href="${esc(truthWalkView.authorArt.geometricLogoSvgUrl)}">Geometric SVG</a> · <a href="${esc(truthWalkView.authorArt.cadStepCertificateUrl)}">CAD STEP AP242</a> · <a href="${esc(truthWalkView.authorArt.harmonicMovieUrl)}">A432 Movie Harmonics</a> · <code>${esc(truthWalkView.authorArt.spdx)}</code> (free under attribution · <code>clinicalClaim: false</code> · <code>zeroCoercion: true</code>)</p>${truthWalkClaimFormHtml}`),
  `<section data-slot="card-group" class="qpu-grid">${truthWalkCardsHtml}</section>`,
  cardBlock('section', `<h2 data-slot="card-title">Global Government -&gt; Quantum Self-Governance (${selfGovCollision.collisionAxesCount} axes)</h2>`, selfGovCollisionTableHtml),
  cardBlock('section', `<h2 data-slot="card-title">Open &amp; Unsolvable Claims Exposed to Public Questioning</h2>`, `<p>Every open or unproved subject stays transparently exposed: <a href="/api/globals/catalog?view=claims">Author Claims Audit</a> · <a href="/api/globals/catalog?view=open-problems">Public Open Problems</a> · <a href="/api/globals/catalog?view=standards-duality">Standards Duality</a></p>${unsolvableClaimsTableHtml}`),
  webSanityMatrixHtml,
].join('\n'), truthWalkView.address, ['truth-walk/index.html'])

renderPage('os-marketplace.html', 'OS-Agnostic Marketplace', ['OS-Agnostic', 'QPU SDK', 'Legal', 'SEO', 'Movie', 'Goal Priority'].join(' · '), [
  cardBlock('section', `<h1 data-slot="card-title">OS-Agnostic Marketplace · QPU SDK · Goal Priority</h1>`, `<p><code>${osMarketplaceView.address}</code> · OS Products: <strong>${osMarketplaceView.productsCount}</strong> · noHacks: <strong>${osMarketplaceView.settingsZeroHackAudit.noHacks}</strong> · CAD Schema Unchanged: <strong>${cadBenchView.nestedQuantumSites.defaultPayloadSchemaUnchanged}</strong> · Grant Multiplier: <strong>${cadBenchView.grantMultiplierEvidence.multiplierFactor}x</strong> · Legal Shield: <strong>${legalProtView.blockedCount}/${legalProtView.testedCount}</strong> · Grover SHA-384: <strong>2^${legalProtView.costAsymmetry.tamperCost.digestGroverExponent}</strong> · SEO External: <strong>${seoExtView.completeness.externalLinksComplete}</strong> · Movie Battery: <strong>${movieCoinCoilView.batterySaving.batterySavingVerified}</strong> · Coin/Coil Balanced: <strong>${movieCoinCoilView.coinCoilBalance.balanced}</strong> · Goal Priority: <strong>${goalPrioView.priorityMode}</strong> · Double-Torus Next Known: <strong>${goalPrioView.doubleTorusNextGoal.alwaysKnown}</strong></p>`),
  `<section class="qpu-grid">`,
  cardBlock('article', `<h2 data-slot="card-title">OS Catalog (${osMarketplaceView.productsCount})</h2>`, `<p>API: <a href="/api/globals/catalog?view=os-management">/api/globals/catalog?view=os-management</a> · noHacks=${osMarketplaceView.settingsZeroHackAudit.noHacks}</p>`),
  cardBlock('article', `<h2 data-slot="card-title">QPU SDK Benchmarks</h2>`, `<p>API: <a href="/api/globals/catalog?view=cad-benchmarks">/api/globals/catalog?view=cad-benchmarks</a> · schemaUnchanged=${cadBenchView.nestedQuantumSites.defaultPayloadSchemaUnchanged} · x${cadBenchView.grantMultiplierEvidence.multiplierFactor}</p>`),
  cardBlock('article', `<h2 data-slot="card-title">Legal Shield (${legalProtView.blockedCount}/${legalProtView.testedCount})</h2>`, `<p>API: <a href="/api/globals/catalog?view=legal-protection">/api/globals/catalog?view=legal-protection</a> · Grover=2^${legalProtView.costAsymmetry.tamperCost.digestGroverExponent}</p>`),
  cardBlock('article', `<h2 data-slot="card-title">SEO External Completeness</h2>`, `<p>API: <a href="/api/globals/catalog?view=seo-external-coverage">/api/globals/catalog?view=seo-external-coverage</a> · complete=${seoExtView.completeness.externalLinksComplete}</p>`),
  cardBlock('article', `<h2 data-slot="card-title">Movie Coin-Coil Battery</h2>`, `<p>API: <a href="/api/globals/catalog?view=movie-coin-coil">/api/globals/catalog?view=movie-coin-coil</a> · balanced=${movieCoinCoilView.coinCoilBalance.balanced} · battery=${movieCoinCoilView.batterySaving.batterySavingVerified}</p>`),
  cardBlock('article', `<h2 data-slot="card-title">Goal Priority</h2>`, `<p>API: <a href="/api/globals/catalog?view=goal-priority">/api/globals/catalog?view=goal-priority</a> · mode=${goalPrioView.priorityMode} · nextKnown=${goalPrioView.doubleTorusNextGoal.alwaysKnown}</p>`),
  cardBlock('article', `<h2 data-slot="card-title">Realtime OG (${realtimeOgView.presence.activeUsersBand} · k>=${realtimeOgView.presence.kMin})</h2>`, `<p><a href="/api/globals/catalog?view=realtime-og">JSON</a> · <a href="/api/globals/catalog?view=realtime-og&amp;format=svg">SVG</a> · privacyClean=${realtimeOgView.privacyClean} · entropyImproved=${realtimeOgView.presence.entropyMixing.improvedOverStaticSeed} · HNDL=${realtimeOgView.presence.hndlTimeCostDefense.postQuantumKem}+${realtimeOgView.presence.hndlTimeCostDefense.aeadCipher}</p>`),
  `</section>`,
].join('\n'), osMarketplaceView.address, ['os-marketplace/index.html'])

outFile('forensics-og.svg', forensicsView.og.svg)
outFile('api/globals/forensics.json', JSON.stringify(forensicsView))
outFile('api/globals/energy-benchmark.json', JSON.stringify(energyView))
outFile('api/globals/bit-plasma.json', JSON.stringify(bitPlasmaView))
outFile('api/globals/shadcn-gate.json', JSON.stringify(gateStrictShadcnRealtime({ mode: 'html', path: '/api/globals/shadcn-gate.json' })))
outFile('api/globals/nested-answers.json', JSON.stringify(resolveStrictNestedAnswers({ slug: '/', origin: HOST })))
outFile('api/globals/seo-slug-meaning.json', JSON.stringify(validateSeoAndContentOverSlugMeaning({ slug: '/', origin: HOST })))
const ghCfSiteView = invokeGhCloudflareTool({ origin: HOST, perspective: 'both' })
const utilityEntropySiteView = evaluateUtilityEntropyBill({ origin: HOST })
const sanityMcpSiteView = evaluateFrontendUserSanityViaMcp({ origin: HOST, agentId: 'qpu-site-builder', slug: '/sanity', question: 'utility-entropy-1000bit-plasma' })
const contextCompactSiteView = compactAgentContextViaPayloadHooks({ origin: HOST })
const siteAutoSiteView = evaluateSiteContentAutomation({ origin: HOST })
outFile('api/globals/gh-cloudflare.json', JSON.stringify(ghCfSiteView))
outFile('api/globals/utility-entropy-bill.json', JSON.stringify(utilityEntropySiteView))
outFile('api/globals/frontend-sanity.json', JSON.stringify(sanityMcpSiteView))
outFile('api/globals/context-compact.json', JSON.stringify(contextCompactSiteView))
outFile('api/globals/site-automation.json', JSON.stringify(siteAutoSiteView))
outFile('api/globals/next.json', JSON.stringify(observePresentNext({ changedFiles: [], origin: HOST, referrer: HOST })))
outFile('api/globals/challenge-checkout.json', JSON.stringify(challengeCheckoutSeed))
outFile('api/globals/modern-web-guidance.json', JSON.stringify(gateStrictShadcnRealtime({ mode: 'html', path: '/api/globals/modern-web-guidance.json' })))
renderPage('sanity.html', 'QPU Sanity · MCP', 'QPU-Sanity-MCP', [renderFrontendSanityMcpWidgetHtml(sanityMcpSiteView), renderSiteContentAutomationPanelHtml(siteAutoSiteView), renderAgentContextCompactionPanelHtml(contextCompactSiteView), renderGhCloudflarePanelHtml(ghCfSiteView)].join("\n"), sanityMcpSiteView.address, ['sanity/index.html'])
const forensicsClusterCardsHtml = forensicsView.clusters.map((c) =>
  '<article data-slot=\'card\' class=\'qpu-card\' data-forensic-cluster=\'' + esc(c.id) + '\'>'
  + '<div data-slot=\'card-header\'><h2 data-slot=\'card-title\'>' + esc(c.label) + ' (' + c.hz + ' Hz)</h2>'
  + '<p data-slot=\'card-description\'>' + esc(c.meaning) + ' · W=' + c.microstatesW + ' · S=' + c.entropyS.toFixed(4) + ' · status=' + esc(c.status) + '</p></div>'
  + '<div data-slot=\'card-content\'><p>Theorem: <code>' + esc(c.theorem) + '</code></p></div></article>'
).join('')
const bitPlaneRowsHtml = bitPlasmaView.bitPlanes.map((bp) =>
  '<tr><td>Plane b' + bp.plane + '</td><td>' + bp.coinsUsedBits + '</td><td>' + bp.coilsUsedBits + '</td><td>' + bp.bits + '</td></tr>'
).join('')
const energyRowsHtml = energyView.profiles.map((p) =>
  '<tr><td>' + esc(p.label) + '</td><td>' + p.activeMilliwatts + ' mW</td><td>' + p.qpuOpMicrojoules + ' uJ</td><td>' + p.legacyTlsRsaOpMicrojoules + ' uJ</td><td><strong>' + p.energySavedRatio + 'x</strong></td><td>' + p.opsPerCr2032Cell.toLocaleString() + '</td><td>' + p.heatPriceEur + ' EUR</td></tr>'
).join('')
const authorPowersHtml = AUTHOR_LEGAL_PROTECTION_ENVELOPE.symmetricEmpowerments.map((ep) =>
  '<li><strong>' + esc(ep.id) + '</strong>: ' + esc(ep.mechanism) + ' (parity=' + String(ep.agencyParity) + ' · <code>' + esc(ep.basis) + '</code>)</li>'
).join('')
const formats34Html = AGENCY_REPORT_FORMAT_SPECS.map((f) =>
  '<tr><td><code>' + esc(f.id) + '</code></td><td><code>' + esc(f.family3Plus4) + '</code></td><td><code>' + esc(f.combination3x4) + '</code></td><td>' + esc(f.specStandard) + '</td></tr>'
).join('')
const forensicsExplorerHtml = [
  cardBlock('section', '<h1 data-slot=\'card-title\'>QPU Forensics · GitHub 100% Worker-Dead SLA · Bit Plasma &amp; 34-Format Agency Reports</h1>',
    '<p>Backend: <code>' + esc(splitArchView.backend.origin) + '</code> · Frontend: <code>' + esc(splitArchView.frontend.origin) + '</code> · Fallback SLA: <strong>' + GITHUB_FORENSICS_FALLBACK.forensics.workerDeadForensicsSlaPercent + '%</strong> · <code>claimsAbsoluteUnhacked: ' + String(completeAgencyView.claimsAbsoluteUnhacked) + '</code> (verify on demand only) · <a href=\'' + esc(GITHUB_FORENSICS_FALLBACK.forensics.webCommitsUrl) + '\'>GitHub Commits</a></p>'
    + '<figure class=\'qpu-qr-fig\'><a href=\'/forensics-og.svg\'><img class=\'qpu-hero-og\' width=\'1200\' height=\'630\' src=\'/forensics-og.svg\' alt=\'QPU Harmonic Entropy Cluster OG\' /></a></figure>'),
  '<section class=\'qpu-grid\' data-forensic-clusters=\'true\'>' + forensicsClusterCardsHtml + '</section>',
  cardBlock('section', '<h2 data-slot=\'card-title\'>Literal Bit-Level Plasma Coin/Coil Accounting &amp; Heat Price (' + bitPlasmaView.totalBits + ' bits)</h2>',
    '<p><strong>coinsUsedBits:</strong> ' + bitPlasmaView.coinsUsedBits + ' · <strong>coilsUsedBits:</strong> ' + bitPlasmaView.coilsUsedBits + ' · <strong>accountedBits:</strong> ' + bitPlasmaView.accountedBits + ' · <strong>unaccountedBits:</strong> ' + bitPlasmaView.unaccountedBits + ' · <strong>neitherBits:</strong> ' + bitPlasmaView.neitherBits + ' · <strong>heatHasAPrice:</strong> ' + String(bitPlasmaView.heatHasAPrice) + ' (' + bitPlasmaView.heatPrice.eurReferenceHeatPrice + ' EUR · Landauer 300K=' + POST_QUANTUM_NATURE_ENERGY_BILL.landauer300KJoulesPerBit + ' J/bit)</p>'
    + '<table><thead><tr><th>Bit Plane</th><th>Coins (1s)</th><th>Coils (0s)</th><th>Total Bits</th></tr></thead><tbody>' + bitPlaneRowsHtml + '</tbody></table>'),
  cardBlock('section', '<h2 data-slot=\'card-title\'>Post-Quantum Energy &amp; IoT Optimization Benchmark (hardwarePowerMeterMeasured=' + String(energyView.honestBoundaries.hardwarePowerMeterMeasured) + ')</h2>',
    '<table><thead><tr><th>Device Profile</th><th>Active Power</th><th>QPU Op</th><th>Legacy RSA/TLS</th><th>Saved Ratio</th><th>CR2032 Ops</th><th>Heat Price</th></tr></thead><tbody>' + energyRowsHtml + '</tbody></table>'),
  cardBlock('section', '<h2 data-slot=\'card-title\'>Live GitHub Forensic History &amp; Terminal Pattern Gap Monitor (' + terminalGapsView.patternsMonitoredCount + ' signatures · ' + terminalGapsView.gapsExposedCount + ' exposed)</h2>',
    '<button type=\'button\' data-slot=\'button\' class=\'qpu-btn qpu-btn--accent\' id=\'qpu-load-gh-forensics\'>Load GitHub Commits (Works With Worker Dead)</button><pre id=\'qpu-gh-commits-out\'>' + esc(GITHUB_FORENSICS_FALLBACK.forensics.apiCommitsUrl) + '</pre>'
    + '<script>(()=>{var b=document.getElementById("qpu-load-gh-forensics");var o=document.getElementById("qpu-gh-commits-out");if(!b||!o)return;var u=o.textContent;b.addEventListener("click",async()=>{try{var r=await fetch(u);var j=await r.json();o.textContent=JSON.stringify(j.slice(0,10),null,2)}catch(e){o.textContent=String(e)}})})();</script>'),
  cardBlock('section', '<h2 data-slot=\'card-title\'>Complete Agency Reports (' + completeAgencyView.agenciesCovered + ' agencies · ' + AGENCY_REPORT_FORMAT_SPECS.length + ' formats in ' + AGENCY_FORMAT_FAMILIES_3_PLUS_4.count3Plus4 + ' [3+4] families &amp; ' + AGENCY_FORMAT_COMBINATIONS_3X4.length + ' [3x4] combinations) + Symmetric Author Defense (' + AUTHOR_LEGAL_PROTECTION_ENVELOPE.symmetricEmpowermentCount + ' powers)</h2>',
    '<ul>' + authorPowersHtml + '</ul><table><thead><tr><th>Format</th><th>3+4 Family</th><th>3x4 Combination</th><th>Standard</th></tr></thead><tbody>' + formats34Html + '</tbody></table>'),
].join('\n')
renderPage('forensics.html', ['QPU Forensics', 'Bit Plasma', '34 Agency Formats'].join(' · '), ['GitHub 100% Worker-Dead Forensics,', 'Bit Plasma &', 'Agency Reports'].join(' '), forensicsExplorerHtml, forensicsView.uuid, ['forensics/index.html'])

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
    else { const strictLeaf = toStrictNestedSlug(slug).slice(1); renderPage(`prose/${strictLeaf}.html`, slug, 'Formalized prose module', cardBlock('article', `<h1 data-slot="card-title">${esc(slug)}</h1>`, mdToHtml(md)), uuid(`page:/prose/${strictLeaf}`), strictLeaf !== slug ? [`prose/${slug}.html`] : []) }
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
  ...['/api/globals/*', '/api/graphql', ...staticCollections.map((c) => `/api/${c}`), '/api/products/', '/api/products/*', '/api/lake-products/*'].flatMap((p) => [p, hdr('Content-Type', 'application/json; charset=utf-8'), ...cors, '']),
].join('\n'))

outFile('robots.txt', [
  ...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', '*'].flatMap((ua) => [`User-agent: ${ua}`, 'Allow: /', '']),
  `Sitemap: ${HOST}/sitemap-index.xml`, `Sitemap: ${HOST}/sitemap-agencies.xml`, `Sitemap: ${HOST}/sitemap.xml`, '',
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
const XML_HDR = '<?xml version="1.0" encoding="UTF-8"?>'
const URLSET_OPEN = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
const urlLoc = (u: string) => `<url><loc>${esc(u)}</loc></url>`
const isAgencyRoute = (u: string) => u.includes('/pages/partnerships/') || u.includes('/agencies') || u.includes('/partnerships')
const agencyUrls = uniqueUrls.filter(isAgencyRoute)
const orderedUrls = [...agencyUrls, ...uniqueUrls.filter((u) => !isAgencyRoute(u))]
outFile('sitemap-agencies.xml', [XML_HDR, URLSET_OPEN, ...agencyUrls.map(urlLoc), '</urlset>'].join('\n'))
outFile('sitemap-index.xml', [XML_HDR, '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', `<sitemap><loc>${esc(HOST)}/sitemap-agencies.xml</loc></sitemap>`, `<sitemap><loc>${esc(HOST)}/sitemap.xml</loc></sitemap>`, '</sitemapindex>'].join('\n'))
outFile('sitemap.xml', [XML_HDR, URLSET_OPEN, ...orderedUrls.map(urlLoc), '</urlset>'].join('\n'))

outFile('llms.txt', [
  `# ${NAME}`, '', `> ${homeDescription}`, '',
  '## Endpoints', '',
  `- [Endpoint](${MCP}): ${hostsLine()}`,
  `- [Backend](${BACKEND_ORIGIN}): Lean 4 kernel & MCP`,
  `- [Frontend](${FRONTEND_ORIGIN}): Tools & proofs`,
  `- [Business](${PSG_COMMERCIAL_ORIGIN}): Stripe per-challenge checkout`,
  `- [Admin](${HOST}/admin): Payload QFS Admin`,
  `- [Studio](${HOST}/studio): Payload QFS Studio`,
  `- [Receipts](${HOST}/receipts): ${receiptIds.length} receipts (OG)`,
  `- [Agencies](${HOST}/agencies): CNSA 2.0, QFS, CVD, streams`,
  ...partnerships.partneringTypes.map((pt) => `- [${pt.label}](${HOST}${pt.rbacSection.surfaces.nestedPages.slug}): ${pt.agenciesCount} agencies`),
  `- [Payload](${HOST}/payload): All 190 Payload 4.x docs leads`,
  `- [Releases](${HOST}/releases): ${RELEASE_TAG}, Zenodo DOI, npm provenance, external evidence`,
  `- [GraphQL](${HOST}/api/graphql): Payload GraphQL API`,
  '',
].join('\n'))
function hostsLine() { return proseFill(PROSE.siteVitepressConfig_endpoint, SUPPORTED_PROTOCOL_VERSIONS.join(', '), HOSTS) }
outFile('llms-full.txt', [readFileSync(join(out, 'agencies.md'), 'utf8'), readFileSync(join(out, 'mcp.md'), 'utf8')].join('\n\n'))

let productHandleAliasesWritten = 0
if (written.length + productHandleAliases.length < 18500) {
  const byPath = new Map(written.map((w) => [w.path, w.text]))
  for (const a of productHandleAliases) {
    const src = byPath.get(`catalog/${a.id}.html`)
    if (typeof src === 'string') { outFile(`products/${a.handle}.html`, src); productHandleAliasesWritten += 1 }
  }
}

const receipt = fusionReceipt(written)
if (!receipt.holds) throw new Error(`build receipt: ${receipt.duplicates.paths.join(', ')}`)
outFile('receipts/build.json', `${JSON.stringify(receipt, null, 2)}\n`)
console.log(JSON.stringify({ built: outDist, htmlPages: uniqueUrls.length, totalFiles: written.length, productsWithCad: productRoutes.length, lakeProductsWithCad: lakeProducts.length, productHandleAliases: productHandleAliasesWritten, purgedNonCadSvgs: totalPurgedNonCadSvgs, vitepress: false }))
