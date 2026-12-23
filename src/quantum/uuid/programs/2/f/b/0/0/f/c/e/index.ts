// Former scripts/* work owned by Payload: pure doors that answer the file bodies and the invoke map. The thin clients under
// scripts/ only call these (or another MCP tool) and write what they return — no parallel logic world outside the CMS.
// Fused on the payload tool as payload { scripts: … }; never a new tools/list door (connect bill stays the existing catalogue).

import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { programReceipts } from '../../../../../../../../c/b/3/6/b/7/5/a/index.ts'
import { runClaims, runReferences } from '../../../../../../../../2/3/3/6/7/5/e/f/index.ts'
import { kernelBindingFor } from '../../../../../../../../2/4/6/5/f/6/3/f/index.ts'
import { VERSION } from '../../../../../../../../c/0/7/0/9/8/4/3/index.ts'
import { LICENSE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { RELEASE_REPOSITORY } from '../../../../../../../../6/6/5/9/1/f/5/8/index.ts'
import { AGENT_HOOKS, AGENT_SHELL_TOOLS, AGENT_SPAWN_TOOLS, AGENT_WRITE_TOOLS } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { HARDWARE_MARK, MACHINE_RUNNER } from '../../../../../../../../3/3/0/8/2/1/e/a/index.ts'
import { BACKEND_ORIGIN, FRONTEND_ORIGIN, WEBSITE_CLIENT, WEBSITE_ORIGIN } from '../../../../../../../../4/a/1/6/6/9/b/c/index.ts'
import QPU_PACKAGE from '../../../../../../../../../../package.json' with { type: 'json' }
type ClayRelation = { name: string; statement: string; families: string[] }
import { TEXTBOOK_THEOREMS, listReflections } from '../../../../../../../../3/4/7/e/0/c/e/0/index.ts'
import { QUANTUM_TERMS, quantumVocabulary } from '../../../../../../../../d/f/0/d/9/1/3/b/index.ts'
import { LEAN_REGISTER, answerDigest, canonicalText, handleOf, openGraphMediaUrl, seal, uuid, uuidQubits } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { hex, sha384, utf8 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { NOT_IDEMPOTENT } from '../../../../../../../../3/1/1/a/2/d/9/3/index.ts'
import { catalogDoc, prepareHarmonicPrompts } from '../../../../../../../../3/2/7/5/4/2/0/1/index.ts'
import { merkleTree } from '../../../../../../../../e/1/9/1/6/4/9/c/index.ts'
import { hexagonHandle } from '../../../../../../../../d/7/8/3/e/4/6/3/index.ts'
import { crossWitnesses, leanAlgebraSeed } from '../../../../../../../../3/1/0/2/7/5/b/a/index.ts'
import { utilisationOf } from '../../../../../../../../0/8/7/0/6/d/2/8/index.ts'
import { TOOLBOXES } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { AUTHOR_CLAIMS, GENERATED_LEMMAS, KERNEL_THEOREMS, NOVELTIES, THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { receiptOf } from '../../../../../../../../index.ts'
import { isProtectedTestInteger, listFactors, pollardPm1, pollardRho, testPrimality } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import { authorizeTeamTestIntegerFactoring, type TeamFactorAuthInput } from '../../../../../../../../sdk/payload/runtime/index.ts'
import { FACTOR_CHAIN, type ChainCase } from '../../../../../../../../8/9/c/8/3/2/5/c/index.ts'
import { LEAD_ROWS } from '../../../../../../../../f/3/5/3/8/2/1/2/index.ts'
import { gateProseLinks, nextUnlinked } from '../../../../../../7/1/0/4/b/e/index.ts'
import { PROSE_UNLINKED } from '../../../../../../../../3/7/2/f/3/1/1/5/index.ts'
import { RECEIPT } from '../../../../../../../../2/b/c/0/d/1/3/d/index.ts'
import { eslintRuleAddress, eslintRuleRows, validateEslintRules } from '../../../../../../../../2/2/3/5/f/b/e/d/index.ts'
import { SHADCN_DESIGN } from '../../../../../../../../3/3/f/b/b/6/0/1/index.ts'
import { shadcnStage, spaceSize } from '../../../../../../../../shadcn/create/index.ts'
import { isoDocument, type IsoBlock } from '../../../../../../../../0/b/7/1/f/2/4/6/index.ts'
import { quantumCapacity } from '../../../../../../../../0/8/7/0/6/d/2/8/index.ts'
import { theoremExampleLinks } from '../../../../../../../../3/2/7/5/4/2/0/1/index.ts'
import { leanPath, proofLines } from '../../../../../../../../e/1/c/6/d/e/b/3/index.ts'
import { TABLE_ESCAPES, escapeTable, hostIs } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'
import { PAYLOAD_DOCS, type PayloadDocs } from '../../../../../../../../1/5/0/9/4/2/4/4/index.ts'
import { witnessRelatedProducts } from '../../../../../../../../8/9/f/f/0/b/a/3/index.ts'
import { seoMetaFor, skillFromSeoMeta } from '../../../../../../../../seo/index.ts'
import { ISO } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'

/** Qpu/General/Textbook.lean is written in Lean. This door renders nothing: it names the file and counts what the index read from it. */
const textbookLean = () => {
  const path = 'lean/Qpu/General/Textbook.lean', theorems = TEXTBOOK_THEOREMS.length
  return { phase: 'scripts-textbook-lean' as const, path, theorems, says: proseFill(PROSE.quantumProcessingScriptDoors_says1, theorems, path) }
}

/** BLUEPRINT.md is written by Lean (tools/Blueprint.lean, run by `lake run index`) from the module docs and the theorems the
 *  author declared. This door renders nothing: it names the file and the command. */
const blueprint = () => {
  const path = 'src/quantum/BLUEPRINT.md', tool = 'lean/tools/Blueprint.lean'
  return { phase: 'scripts-blueprint' as const, path, tool, run: ['lake', 'run', 'index'] }
}

/** theorems-index.ts is written by Lean (tools/Theorems.lean, run by `lake run index`): Lean decides which theorems the author
 *  declared, by the place each has in a source. This door filters nothing and renders nothing: it names the file and the command. */
const theoremsIndex = () => {
  const path = 'src/quantum/uuid/programs/3/f/0/e/7/a/6/f/index.ts', tool = 'lean/tools/Theorems.lean'
  return { phase: 'scripts-theorems-index' as const, path, tool, run: ['lake', 'run', 'index'], kernel: KERNEL_THEOREMS, declared: THEOREMS.length, generated: GENERATED_LEMMAS, holds: THEOREMS.length > 0 && KERNEL_THEOREMS === THEOREMS.length + GENERATED_LEMMAS }
}


/** Clay.lean → CLAY_RELATIONS module text: every theorem relation_N, families from the doc comment (merging relation_7 into relation_rsa via 1000-bit logic so only 55 Clay cases stand). Formerly scripts/gen-clay.ts. */
const clayStatements = (lean: string) => {
  const lines = lean.split('\n'), rawRelations: ClayRelation[] = []
  for (let i = 0; i < lines.length; i++) {
    const m = /^theorem (relation_[0-9a-z_]+) : (.+?) :=/.exec(lines[i]!)
    if (!m) continue
    let docLine = lines[i - 1] ?? ''
    for (let j = i - 1; j >= Math.max(0, i - 6) && !docLine.includes('/--'); j--) {
      docLine = (lines[j - 1] ?? '') + ' ' + docLine
    }
    const opened = docLine.indexOf('/--'), met = opened >= 0 ? docLine.indexOf(' meet at', opened) : -1, doc = met > opened ? docLine.slice(opened + 3, met).trim() : null
    const families = doc ? doc.replace(/\s+/g, ' ').split(/, ?| and /).map((s) => s.trim()).filter(Boolean) : []
    rawRelations.push({ name: m[1]!, statement: m[2]!.trim(), families })
  }
  const r7 = rawRelations.find((r) => r.name === 'relation_7')
  const relations = rawRelations
    .filter((r) => r.name !== 'relation_7')
    .map((r) =>
      r.name === 'relation_rsa' && r7
        ? { ...r, families: [...new Set([...r.families, ...r7.families])] }
        : r,
    )
  const byFamily: Record<string, number> = {}
  for (const r of relations) for (const f of r.families) byFamily[f] = (byFamily[f] ?? 0) + 1
  const path = 'src/quantum/uuid/programs/1/f/2/7/c/5/1/c/index.ts'
  const text = `// GENERATED by payload { scripts: { clay: { lean } } } from lean/Qpu/General/Clay.lean. Do not edit.
// The ${relations.length} Clay relations as the Lean file states them; the kernel accepted each by rfl. Each names the families of formulas it fuses (its doc comment), so the relations index by family — the Payload index of relations is this module, read by the sync.
export const CLAY_RELATIONS: readonly { name: string; statement: string; families: readonly string[] }[] = ${JSON.stringify(relations, null, 2)}
`
  return { phase: 'scripts-clay' as const, path, text, relations: relations.length, byFamily, says: `${relations.length} relation(s); families ${Object.entries(byFamily).map(([f, n]) => `${f}:${n}`).join(', ') || 'none'}` }
}

// The QPU's own skills for agents, one per toolbox and one index, generated from the toolboxes themselves (idea, instructions, directions, tools,
// examples) in the shape the installed skills under .agents/skills take (frontmatter name and description, a SKILL.md, a link under .claude/skills).
// As ISO defines: the vocabulary of each skill is the set of ISO/IEC 4879:2024 terms its own text names; a term no skill names is a named gap. As
// the QPU computes: each skill is one UUID (ISO/IEC 9834-8) of its canonical text, sealed, a register of 122 qubits at hexbit width 4 (32 × 4 − 4 − 2);
// a changed toolbox is a different address. Formerly nothing: the tree had Payload's, Cloudflare's and shadcn's skills and none of its own.
type SkillBox = { name: string; idea: string; tools: readonly { name: string; description: string; inputSchema?: { properties?: Record<string, { description?: string }> } }[]; examples: readonly { id: string; shows?: string; tool?: string }[]; skill: { instructions: string; directions: readonly string[] } }
type CheckedTerm = { clause: string; name: string; holds: boolean; uuid: string; sealed: boolean }
// the skills live in skills/, the one tree every agent harness reads as real folders; the harnesses that read .claude/skills or .agents/skills reach them by a link
const SKILL_ROOT = 'skills', SKILL_LINK_ROOTS = ['.claude/skills', '.agents/skills'] as const, SKILL_LICENSE = 'CC-BY-NC-ND-4.0'
const skillLinks = (slug: string) => SKILL_LINK_ROOTS.map((root) => ({ path: `${root}/${slug}`, target: `../../${SKILL_ROOT}/${slug}` }))
const termRe = (name: string) => new RegExp(`\\b${name.replace(/, (adjective|noun)$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i')
const sentence = (s: string) => { const m = /^(.+?[.!?])(\s|$)/.exec(s.trim()); const one = (m ? m[1]! : s.trim()).replace(/\s+/g, ' '); return /[.!?]$/.test(one) ? one : one + '.' }
const cell = (s: string) => s.replace(TABLE_ESCAPES, escapeTable).replace(/\n+/g, ' ')
const frontmatter = (name: string, description: string) => ['---', `name: ${name}`, `description: ${description.replace(/\n+/g, ' ')}`, `license: ${SKILL_LICENSE}`, '---', '']
/** A part's coin sealed in the post-quantum witness ring: its fourteen witnesses each encrypted to the next (ML-KEM-768) and signed (ML-DSA-65), from
 *  the seed of the Lean algebra, so the ring is remade by anyone from the algebra and tells a changed part by comparison (textbook_tamper_detected). A
 *  ring costs about half a second, so the seeder seals each part once rather than every generation. */
export const skillRing = (part: { uuid: string }, theorems: readonly { key: string; statement: string }[]) => {
  const seed = leanAlgebraSeed(theorems), ring = crossWitnesses({ uuid: part.uuid, seed })
  return { uuid: part.uuid, seed, holds: ring.holds, closes: ring.closes, refused: ring.refused, faces: ring.faces, links: ring.links.map((l) => ({ from: l.from, to: l.to, kem: l.kem, signature: (l as { signature?: unknown }).signature })), cost: ring.cost }
}
/** The skills as Payload's ecommerce plugin holds a catalog, in its own collections and the order a seeder creates them, Payload itself unchanged: one
 *  variant type, the handle; an option for each part, its value the part's hexagon handle and its label what that handle names, read back through the
 *  index of handles; a product for each skill, carrying its UUID and the root over its parts; and a variant for each part, carrying its UUID, its handle,
 *  its hours on the two clocks and how much of its UUID's register its content fills. Each document sealed as catalogDoc seals the catalogue. */
export const handleCatalog = (catalogue: readonly { name: string; toolbox: string | null; uuid: string; root?: string; parts?: readonly { kind: string; name: string; text: string; uuid: string; handle: string; hour12: number; hour24: number }[] }[]) => {
  const skills = catalogue.filter((r) => r.toolbox !== null && r.parts)
  const named = new Map(skills.flatMap((s) => s.parts!.map((p) => [p.handle, p] as const)))
  const type = catalogDoc('variantTypes', { name: 'handle', label: 'Handle' })
  const options = new Map([...named.keys()].map((handle) => [handle, catalogDoc('variantOptions', { variantType: type.id, label: `${named.get(handle)!.kind} ${named.get(handle)!.name}`, value: handle })]))
  const products = skills.map((s) => catalogDoc('products', { title: s.name, slug: s.name, enableVariants: true, variantTypes: [type.id], _status: 'published', quantum: { receipt: s.uuid, program: { toolbox: s.toolbox, root: s.root, rfc: 6962 }, outcome: { parts: s.parts!.length } } }))
  const variants = skills.flatMap((s, i) => s.parts!.map((p) => catalogDoc('variants', { title: `${s.name} / ${p.handle}`, product: products[i]!.id, options: [options.get(p.handle)!.id], _status: 'published', quantum: { receipt: p.uuid, program: { handle: p.handle, kind: p.kind, name: p.name }, outcome: { hour12: p.hour12, hour24: p.hour24, ...utilisationOf(p.text) } } })))
  return { phase: 'seeds' as const, standard: '@payloadcms/plugin-ecommerce' as const, order: ['variantTypes', 'variantOptions', 'products', 'variants'] as const, collections: { variantTypes: [type], variantOptions: [...options.values()], products, variants }, handles: named.size, unique: named.size === skills.reduce((n, s) => n + s.parts!.length, 0) }
}
/** Where Payload publishes the index of its stable documentation for agents, and the table the index is kept in. */
export const PAYLOAD_DOCS_SOURCE = 'https://payloadcms.com/docs/v3/llms.txt'
const PAYLOAD_DOCS_FILE = 'src/quantum/uuid/programs/1/5/0/9/4/2/4/4/index.ts'
/** Payload's documentation index read line by line: its title, each part (##) and topic (###), and each page a link on payloadcms.com
 *  with Payload's own description; a link to any other host is not Payload's page and is left out. */
export const payloadDocsFrom = (text: string, source: string): PayloadDocs => {
  const docs: PayloadDocs = { title: null, source, parts: [] }
  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    if (trimmed.startsWith('# ')) docs.title = trimmed.slice(2).trim()
    else if (trimmed.startsWith('## ')) docs.parts.push({ part: trimmed.slice(3).trim(), topics: [] })
    else if (trimmed.startsWith('### ')) docs.parts.at(-1)?.topics.push({ topic: trimmed.slice(4).trim(), pages: [] })
    else if (trimmed.startsWith('- [') || trimmed.startsWith('* [')) {
      const close = trimmed.indexOf(']('), end = close >= 0 ? trimmed.indexOf(')', close) : -1
      if (close < 0 || end < 0) continue
      const title = trimmed.slice(3, close), url = trimmed.slice(close + 2, end)
      if (!hostIs(url, 'payloadcms.com')) continue
      if (docs.parts.length === 0) docs.parts.push({ part: docs.title ?? 'Documentation', topics: [] })
      const part = docs.parts.at(-1)!
      if (part.topics.length === 0) part.topics.push({ topic: part.part, pages: [] })
      part.topics.at(-1)!.pages.push({ title, url })
    }
  }
  return docs
}
const payloadDocsText = (docs: PayloadDocs) => [
  `// ${PROSE.quantumProcessingScriptDoors_payloadGenerated}`,
  `/** ${PROSE.quantumProcessingScriptDoors_payloadPageDoc} */`,
  'export type PayloadPage = { title: string; url: string }',
  `/** ${PROSE.quantumProcessingScriptDoors_payloadDocsDoc} */`,
  'export type PayloadDocs = { title: string | null; source: string | null; parts: { part: string; topics: { topic: string; pages: PayloadPage[] }[] }[] }',
  `export const PAYLOAD_DOCS: PayloadDocs = ${JSON.stringify(docs)}`,
  '',
].join('\n')
/** The Payload skill, rendered from Payload's own documentation index: every part, topic and page with Payload's description, and how
 *  this tree reaches Payload; none while the index has not been read. */
const payloadSkill = (docs: PayloadDocs) => {
  const pages = docs.parts.flatMap((p) => p.topics.flatMap((t) => t.pages))
  if (!pages.length || !docs.source) return null
  const address = uuid(canonicalText({ skill: 'payload', source: docs.source, pages: pages.map((p) => p.url) }))
  const seo = seoMetaFor({
    id: address,
    title: docs.title ?? 'Payload',
    description: proseFill(PROSE.quantumProcessingScriptDoors_payloadIntro, pages.length, docs.parts.length, docs.source),
    path: '/api/globals/catalog?view=payload-docs',
    schemaType: 'TechArticle',
    relatedLinks: [
      { id: address, title: 'qpu', href: '../qpu/SKILL.md', linkType: 'internal', external: false, relationTo: 'skills' },
      { id: uuid('payload-features'), title: 'payload-features', href: '/api/globals/catalog?view=payload-features', linkType: 'internal', external: false, relationTo: 'globals' },
      { id: uuid('payload-docs-source'), title: docs.title ?? 'Payload Docs', href: docs.source, linkType: 'custom', external: true },
    ],
  })
  const text = [
    ...frontmatter('payload', proseFill(PROSE.quantumProcessingScriptDoors_payloadSkill, docs.title ?? 'Payload')),
    `# ${docs.title ?? 'Payload'}`, '', proseFill(PROSE.quantumProcessingScriptDoors_payloadIntro, pages.length, docs.parts.length, docs.source), '',
    '## In this tree', '', PROSE.quantumProcessingScriptDoors_payloadHere, '',
    ...docs.parts.flatMap((p) => [`## ${p.part}`, '', ...p.topics.flatMap((t) => [`### ${t.topic}`, '', ...t.pages.map((g) => `- [${g.title}](${g.url})`), ''])]),
    '## SEO & Linked Relations', '',
    `- Canonical: ${seo.canonical}`,
    `- Internal QPU skill: [qpu](../qpu/SKILL.md)`,
    `- Payload feature matrix: \`/api/globals/catalog?view=payload-features\``,
    `- Quantum QR SVG: \`${seo.quantumQr.svgPath}\``,
    '',
    '## Licence', '', PROSE.quantumProcessingScriptDoors_payloadLicence, '',
  ].join('\n')
  return { name: 'payload', toolbox: null, path: `${SKILL_ROOT}/payload/SKILL.md`, links: skillLinks('payload'), uuid: address, sealed: seal(address).valid, complete: true, pages: pages.length, seo, text }
}
export const qpuSkills = (boxesIn: readonly SkillBox[], terms: readonly { clause: string; name: string }[] = QUANTUM_TERMS, allExamples: readonly { id: string; shows?: string; tool?: string }[] = [], checked: readonly CheckedTerm[] = quantumVocabulary()) => {
  const register = uuidQubits(4), qubits = register.effective, qubitsFormula = `32 × 4 − 4 − 2 = ${qubits}`
  // a toolbox that lists no examples of its own has the examples of the registry that call its tools; the toolbox holding the circuit gate is the one through which the QPU computed every term
  const boxes = boxesIn.map((b) => { const names = new Set(b.tools.map((t) => t.name)); return { ...b, examples: b.examples.length ? b.examples : allExamples.filter((e) => e.tool && names.has(e.tool)) } })
  const processor = boxes.find((b) => b.tools.some((t) => t.name === 'circuit'))?.name ?? null
  const boxCandidates = boxes.map((bx) => ({
    id: uuid(canonicalText({ toolbox: bx.name, tools: bx.tools.map((t) => t.name) })),
    title: `qpu-${bx.name}`,
    slug: `qpu-${bx.name}`,
    toolbox: bx.name,
  }))
  const rows = boxes.map((b, boxIdx) => {
    const text = [b.idea, b.skill.instructions, ...b.skill.directions, ...b.tools.map((t) => `${t.name} ${t.description}`), ...b.examples.map((e) => e.shows ?? '')].join('\n')
    const byText = terms.filter((t) => termRe(t.name).test(text)), checks = b.name === processor ? checked : []
    const named = b.name === processor ? terms.filter((t) => checked.some((c) => c.clause === t.clause) || byText.some((x) => x.clause === t.clause)) : byText
    const address = uuid(canonicalText({ skill: b.name, idea: b.idea, instructions: b.skill.instructions, directions: b.skill.directions, tools: b.tools.map((t) => t.name), terms: named.map((t) => t.clause) }))
    const complete = b.skill.instructions.trim().length > 0 && b.skill.directions.length > 0 && b.tools.length > 0 && b.examples.length > 0
    // the selftest a client runs first: clone, the one door of every toolbox's selftest, answering its checks
    const slug = `qpu-${b.name}`, selftestCall = `clone { toolbox: '${b.name}' }`, selftestAnswer = '{ passed, checks }'
    // each part of the skill sealed as the catalogue seals its documents, the address of its collection and canonical data, a register of 122 qubits,
    // whose hexbit handle is its hexagon's: the six rotations of its program run over its tail, so the handle is its own and reads its hour on the
    // 12- and 24-hour clocks; the skill is the RFC 6962 root over its parts, so a changed part changes it
    const parts = [
      { kind: 'idea', name: b.name, text: b.idea }, { kind: 'instructions', name: b.name, text: b.skill.instructions },
      ...b.tools.map((t) => ({ kind: 'tool', name: t.name, text: t.description })), ...b.examples.map((e) => ({ kind: 'example', name: e.id, text: e.shows ?? '' })),
      ...b.skill.directions.map((d, i) => ({ kind: 'direction', name: String(i + 1), text: d })),
    ].map((p) => { const h = hexagonHandle(catalogDoc('skillParts', { skill: slug, ...p }).id); return { ...p, uuid: h.uuid, handle: h.handle, hour12: h.clock.hour12, hour24: h.clock.hour24 } })
    const root = (merkleTree({ leaves: parts.map((p) => p.uuid.replace(/-/g, '')), hex: true }) as { root: string }).root
    const handleOf = (kind: string, name: string) => parts.find((p) => p.kind === kind && p.name === name)!.handle
    const boxId = boxCandidates[boxIdx]!.id
    const related = witnessRelatedProducts(boxId, boxCandidates, 4)
    const seo = seoMetaFor({
      id: address,
      title: slug,
      description: b.idea,
      path: `/api/globals/catalog?view=seo-skills&skill=${encodeURIComponent(slug)}`,
      schemaType: 'TechArticle',
      witnessPeers: related.map((r) => r.id),
      relatedLinks: [
        ...related.map((r) => ({ id: r.id, title: r.title, href: `../${r.title}/SKILL.md`, linkType: 'internal' as const, external: false as const, relationTo: 'skills', sharedWitnesses: r.sharedWitnesses, geodesicRad: r.geodesicRad })),
        ...parts.slice(0, 4).map((p) => ({ id: p.uuid, title: `${p.kind}:${p.name}`, href: `/catalog/${encodeURIComponent(p.uuid)}`, linkType: 'internal' as const, external: false as const, relationTo: 'skillParts' })),
      ],
    })
    const seoDerived = skillFromSeoMeta(seo, { toolbox: b.name, skillName: slug })
    const md = [
      ...frontmatter(slug, proseFill(PROSE.quantumProcessingScriptDoors_s9, b.name, sentence(b.idea), selftestCall)),
      `# QPU · ${b.name}`, '', b.idea, '', proseFill(PROSE.quantumProcessingScriptDoors_s10, b.tools.length, b.examples.length, b.skill.directions.length), '',
      '## How a client uses it', '', b.skill.instructions, '',
      '## Tools', '', '| Handle | Tool | Does | Arguments |', '| --- | --- | --- | --- |', ...b.tools.map((t) => `| \`${handleOf('tool', t.name)}\` | \`${t.name}\` | ${cell(sentence(t.description))} | ${Object.keys(t.inputSchema?.properties ?? {}).map((k) => `\`${k}\``).join(', ') || '—'} |`), '',
      '## Examples', '', ...b.examples.map((e) => `- \`${handleOf('example', e.id)}\` \`${e.id}\`${e.shows ? `: ${cell(sentence(e.shows))}` : ''}`), '',
      '## Directions it tests itself in', '', ...b.skill.directions.map((d) => `- ${d}`), '', proseFill(PROSE.quantumProcessingScriptDoors_s11, selftestCall, selftestAnswer), '',
      '## When a test fails', '', PROSE.quantumProcessingScriptDoors_skillFix, '',
      '## Vocabulary (ISO/IEC 4879:2024)', '', ...(checks.length ? [proseFill(PROSE.quantumProcessingScriptDoors_s12, checks.filter((c) => c.holds).length, checks.length), '', '| Clause | Term | Holds | UUID |', '| --- | --- | --- | --- |', ...checks.map((c) => `| ${c.clause} | ${c.name} | ${c.holds ? 'yes' : 'no'} | \`${c.uuid}\` |`)] : named.length ? ['| Clause | Term |', '| --- | --- |', ...named.map((t) => `| ${t.clause} | ${t.name} |`)] : [PROSE.quantumProcessingScriptDoors_s13]), '',
      '## SEO & Linked Relations', '',
      `- Canonical: ${seo.canonical}`,
      `- Internal Quantum QR: \`${seo.quantumQr.svgPath}\``,
      ...related.map((r) => `- Witnessed sibling [${r.title}](../${r.title}/SKILL.md) (shared=${r.sharedWitnesses}, S3=${r.geodesicRad})`),
      ...b.tools.map((t) => `- Tool \`${t.name}\`: \`/catalog/${encodeURIComponent(parts.find((p) => p.kind === 'tool' && p.name === t.name)!.uuid)}\``),
      '',
      '## Register', '', proseFill(PROSE.quantumProcessingScriptDoors_s14, address, qubits, qubitsFormula), '',
    ].join('\n')
    return { name: slug, toolbox: b.name, path: `${SKILL_ROOT}/${slug}/SKILL.md`, links: skillLinks(slug), uuid: address, sealed: seal(address).valid, qubits, parts, root, terms: named.map((t) => t.clause), byText: byText.length, checked: checks.filter((c) => c.holds).length, tools: b.tools.length, examples: b.examples.length, directions: b.skill.directions.length, complete, seo, seoDerived, text: md }
  })
  const namedClauses = new Set(rows.flatMap((r) => r.terms)), unnamed = terms.filter((t) => !namedClauses.has(t.clause)).map((t) => `${t.clause} ${t.name}`)
  const indexAddress = uuid(canonicalText({ skill: 'qpu', skills: rows.map((r) => r.uuid) }))
  const index = { name: 'qpu', toolbox: null, path: `${SKILL_ROOT}/qpu/SKILL.md`, links: skillLinks('qpu'), uuid: indexAddress, sealed: seal(indexAddress).valid, qubits, terms: [...namedClauses], tools: rows.reduce((n, r) => n + r.tools, 0), examples: rows.reduce((n, r) => n + r.examples, 0), directions: rows.reduce((n, r) => n + r.directions, 0), complete: rows.every((r) => r.complete), text: [
    ...frontmatter('qpu', proseFill(PROSE.quantumProcessingScriptDoors_s15, boxes.length)),
    '# QPU', '', PROSE.quantumProcessingScriptDoors_s16, '', PROSE.quantumProcessingScriptDoors_skillFix, '',
    '## Toolboxes', '', PROSE.quantumProcessingScriptDoors_s17, '| --- | --- | --- | --- | --- | --- |', ...rows.map((r) => `| \`${r.name}\` | ${cell(sentence(boxes.find((b) => b.name === r.toolbox)!.idea))} | ${r.tools} | ${r.examples} | ${r.terms.length} | \`${r.uuid}\` |`), '',
    '## Vocabulary coverage (ISO/IEC 4879:2024)', '', proseFill(PROSE.quantumProcessingScriptDoors_s18, namedClauses.size, terms.length, checked.filter((c) => c.holds).length, processor ? `qpu-${processor}` : 'no toolbox', rows.reduce((n, r) => n + r.byText, 0)), '', ...(unnamed.length ? [PROSE.quantumProcessingScriptDoors_s19, '', ...unnamed.map((u) => `- ${u}`)] : [PROSE.quantumProcessingScriptDoors_s24]), '',
    '## Register', '', proseFill(PROSE.quantumProcessingScriptDoors_s20, qubits, qubitsFormula, indexAddress, rows.length), '',
  ].join('\n') }
  const all = [index, ...rows]
  const plugin = qpuPlugin(all)
  const files = [...all.map((r) => ({ path: r.path, text: r.text })), ...plugin.files], links = all.flatMap((r) => r.links)
  const checkedHold = checked.filter((c) => c.holds).length
  return { phase: 'scripts-skills' as const, standard: ISO.iso4879, register: 'ISO/IEC 9834-8 UUID at hexbit width 4' as const, toolboxes: boxes.length, skills: all.length, files, links, catalogue: all.map(({ text: _t, ...r }) => r), complete: rows.length === boxes.length && rows.every((r) => r.complete) && checkedHold === terms.length, qubits, qubitsFormula, coverage: { terms: terms.length, named: namedClauses.size, unnamed, checked: checkedHold, checkedBy: processor ? `qpu-${processor}` : null, byText: rows.reduce((n, r) => n + r.byText, 0) }, theorems: ['textbook_skills_complete'], says: proseFill(PROSE.quantumProcessingScriptDoors_says21, all.length, boxes.length, rows.every((r) => r.complete) ? 'all complete' : `${rows.filter((r) => !r.complete).length} incomplete`, namedClauses.size, terms.length, checkedHold, qubits) }
}

type LeadRow = Record<string, unknown>
/** The factor chain: every incomplete factoring carried on each run from where it stopped, the σ-reflection from its centre, Pollard's rho and
 *  p − 1 from their states, by a fixed budget each, with what the run did per method (steps, milliseconds, rate) kept beside the state. Nothing
 *  restarts and nothing is searched twice; a factor found is kept only when it divides. Seeded from the worked examples left incomplete. */
export const CHAIN_BUDGET = { sigma: 1n << 21n, rho: 1n << 22n, pm1: 1n << 16n } as const
export const factorChain = (examples: readonly { id: string; arguments?: unknown }[], held: readonly ChainCase[] = FACTOR_CHAIN, budget = CHAIN_BUDGET, auth?: TeamFactorAuthInput) => {
  const seeds = examples.flatMap((e) => { const a = e.arguments as { name?: unknown; integer?: unknown } | undefined; return a?.name === 'factor' && typeof a.integer === 'string' && /^[0-9]{60,}$/.test(a.integer) && !testPrimality(BigInt(a.integer)).prime ? [a.integer] : [] })
  const known = new Map(held.map((c) => [c.integer, c]))
  for (const n of seeds) if (!known.has(n)) known.set(n, { integer: n, bits: BigInt(n).toString(2).length, from: null, rho: { x: '2', y: '2', c: '1', q: '1', done: '0' }, pm1: { k: '1', a: '2' }, factors: [], runs: 0, total: { sigma: '0', rho: '0', pm1: '0' }, last: null })
  const protectedCases = [...known.values()].filter((c) => isProtectedTestInteger(c.integer))
  if (protectedCases.length > 0 && !authorizeTeamTestIntegerFactoring({ ...(auth ?? {}), tool: 'textbook', args: { scripts: { factorChain: true }, integer: protectedCases[0]!.integer } }).allowed) {
    throw new Error('team-required-for-test-integer')
  }
  const timed = <T,>(f: () => T) => { const t = performance.now(); const r = f(); return { r, ms: Math.max(1, Math.round(performance.now() - t)) } }
  const rate = (steps: bigint, ms: number) => Math.round(Number(steps) / (ms / 1000))
  const cases = [...known.values()].map((c): ChainCase => {
    if (c.factors.length) return c
    const n = BigInt(c.integer)
    const sigma = timed(() => listFactors(n, budget.sigma, c.from === null ? undefined : BigInt(c.from)))
    const rho = timed(() => pollardRho(n, budget.rho, { x: BigInt(c.rho.x!), y: BigInt(c.rho.y!), c: BigInt(c.rho.c!), q: BigInt(c.rho.q!), done: BigInt(c.rho.done!) }))
    const k0 = BigInt(c.pm1.k!), pm1 = timed(() => pollardPm1(n, k0 + budget.pm1, { k: k0, a: BigInt(c.pm1.a!) }))
    const found = [...sigma.r.factors.filter((f) => f > 1n && f < n), ...(rho.r.factor ? [rho.r.factor] : []), ...(pm1.r.factor ? [pm1.r.factor] : [])].find((f) => n % f === 0n)
    const str = (o: Record<string, bigint>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.toString()]))
    return { integer: c.integer, bits: c.bits, from: sigma.r.reached === null ? c.from : sigma.r.reached.toString(), rho: str(rho.r.state), pm1: str(pm1.r.state), factors: found ? [found, n / found].map(String) : [], runs: c.runs + 1,
      total: { sigma: (BigInt(c.total.sigma) + sigma.r.searched).toString(), rho: rho.r.state.done.toString(), pm1: pm1.r.state.k.toString() },
      last: { sigma: { steps: sigma.r.searched.toString(), ms: sigma.ms, perS: rate(sigma.r.searched, sigma.ms) }, rho: { steps: (rho.r.state.done - BigInt(c.rho.done!)).toString(), ms: rho.ms, perS: rate(rho.r.state.done - BigInt(c.rho.done!), rho.ms) }, pm1: { steps: (pm1.r.state.k - k0).toString(), ms: pm1.ms, perS: rate(pm1.r.state.k - k0, pm1.ms) } } }
  })
  const text = `// GENERATED by textbook { scripts: { factorChain } }, each run carrying every incomplete factoring on from where it stopped. Do not edit: the search decides.\nexport type ChainCase = { integer: string; bits: number; from: string | null; rho: Record<string, string>; pm1: Record<string, string>; factors: string[]; runs: number; total: { sigma: string; rho: string; pm1: string }; last: { sigma: { steps: string; ms: number; perS: number }; rho: { steps: string; ms: number; perS: number }; pm1: { steps: string; ms: number; perS: number } } | null }\n// ${HARDWARE_MARK}\nexport const FACTOR_CHAIN: readonly ChainCase[] = ${JSON.stringify(cases)}\n`
  return { phase: 'scripts-factor-chain' as const, path: 'src/quantum/uuid/programs/8/9/c/8/3/2/5/c/index.ts', text, cases: cases.length, complete: cases.filter((c) => c.factors.length).length }
}
/** The kernel bindings, computed here at build time: for every kernel theorem, the first values meeting its premises (kernelBindingFor),
 *  so the examples registry reads them instead of computing them while a Worker starts (Cloudflare refuses a startup past its CPU limit). */
export const kernelBindingsIndex = () => {
  const rows = Object.fromEntries(THEOREMS.flatMap((t) => { const v = kernelBindingFor(t.key); return v ? [[t.key, v]] : [] }))
  const text = `// GENERATED by textbook { scripts: { kernelBindings } } from the kernel's theorems. Do not edit: the kernel decides.\n/** The first values meeting each kernel theorem's premises, computed once at build time by kernelBindingFor so a Worker never computes them at startup. */\nexport const KERNEL_BINDINGS: Readonly<Record<string, Readonly<Record<string, string>>>> = ${JSON.stringify(rows)}\n`
  return { phase: 'scripts-kernel-bindings' as const, path: 'src/quantum/uuid/programs/f/6/9/8/0/c/0/0/index.ts', text, bindings: Object.keys(rows).length }
}
/** New leads merged into the record this build holds; a lead already recorded is kept as it is, since a lead changes only by its own row. */
const addLeads = (add: readonly LeadRow[]) => {
  const known = new Set(LEAD_ROWS.map((l) => l.id)), fresh = add.filter((l) => typeof l.id === 'string' && typeof l.statement === 'string' && typeof l.status === 'string' && !known.has(l.id) && known.add(l.id))
  return { ...leadsIndex([...LEAD_ROWS, ...fresh]), added: fresh.map((l) => String(l.id)), kept: add.length - fresh.length }
}
/** Leads decided by a verdict, each replacing its own row in the record this build holds; every other lead is kept as it is. */
const decideLeads = (decided: readonly LeadRow[]) => {
  const by = new Map(decided.map((l) => [l.id, l]))
  return { ...leadsIndex(LEAD_ROWS.map((l) => by.get(l.id) ?? l)), decided: decided.map((l) => String(l.id)) }
}
/** The door a lead row names, as the Lead type holds it: its tool and, when it carries them, its arguments; a run naming no tool is none. */
const leadRun = (run: unknown): { tool: string; arguments?: Record<string, unknown> } | undefined => {
  if (!run || typeof run !== 'object' || Array.isArray(run)) return undefined
  const named = run as { tool?: unknown; arguments?: unknown }
  if (typeof named.tool !== 'string' || !named.tool) return undefined
  return named.arguments && typeof named.arguments === 'object' && !Array.isArray(named.arguments) ? { tool: named.tool, arguments: named.arguments as Record<string, unknown> } : { tool: named.tool }
}
/** Lead records Payload holds → leads-index.ts. Formerly node scripts/mcp.ts leads-sync (the write-back half). A key is written when the
 *  index lists it and the row carries it (textbook_lead_row_keys_kept); run is listed, so a recorded lead keeps the door it names and
 *  listRunnableLeads can take it for one that runs itself. */
export const leadsIndex = (rows: readonly LeadRow[]) => {
  const keys = ['id', 'source', 'statement', 'status', 'tool', 'reason', 'lastmod', 'run'] as const
  const slim = rows.map((l) => { const row: LeadRow = { ...l, run: leadRun(l.run) }; return Object.fromEntries(keys.filter((k) => row[k] !== undefined).map((k) => [k, row[k]])) })
  const path = 'src/quantum/uuid/programs/f/3/5/3/8/2/1/2/index.ts'
  const header = "// GENERATED by payload { scripts: { leadsIndex: { rows } } } from the lead records Payload holds. Do not edit: Payload decides.\nimport type { Lead } from '../../../../../../../../7/b/0/4/c/3/6/8/index.ts'\n"
  let body: string
  if (slim.length <= 250) {
    body = `export const LEAD_ROWS: readonly Lead[] = ${JSON.stringify(slim)}\n`
  } else {
    const chunkDecls: string[] = []
    const spreads: string[] = []
    for (let i = 0; i < slim.length; i += 200) {
      chunkDecls.push(`const _LEAD_CHUNK_${i}: readonly Lead[] = ${JSON.stringify(slim.slice(i, i + 200))};`)
      spreads.push(`..._LEAD_CHUNK_${i}`)
    }
    body = `${chunkDecls.join('\n')}\nexport const LEAD_ROWS: readonly Lead[] = [${spreads.join(', ')}]\n`
  }
  const text = `${header}${body}`
  return { phase: 'scripts-leads-index' as const, path, text, rows: slim.length, says: `${slim.length} lead(s) indexed from Payload` }
}

type IsoTables = Record<string, unknown>
type StandardRow = { id: string; name: string; contract: string; kind: string }
type AttestRow = { id: string; name: string; url: string; open: boolean; measured: string }

/**
 * Dry fold for tablesIndex: CODATA → ATTEST_APIS `nist-codata` (fetch URL) and optionally STANDARDS (contract mirror);
 * WEBCRYPTO → POST_QUANTUM.workers.flag; CRYPTO_HOSTS dropped (hosts are TENANTS + ATTEST_APIS URLs).
 */
const dryTables = (tables: IsoTables) => {
  const next: IsoTables = { ...tables }
  const dropped: string[] = []
  const added: string[] = []

  const codata = next.CODATA as { id?: string; name?: string; url?: string; open?: boolean; measured?: string } | undefined
  const webcrypto = next.WEBCRYPTO as { flag?: string; changelog?: string; read?: string } | undefined

  const attest = [...((next.ATTEST_APIS as AttestRow[] | undefined) ?? [])]
  if (codata?.url && !attest.some((a) => a.id === 'nist-codata')) {
    attest.push({
      id: String(codata.id ?? 'nist-codata'),
      name: String(codata.name ?? 'NIST CODATA'),
      url: String(codata.url),
      open: codata.open !== false,
      measured: String(codata.measured ?? ''),
    })
    added.push('ATTEST_APIS.nist-codata')
  }
  next.ATTEST_APIS = attest

  const standards = [...((next.STANDARDS as StandardRow[] | undefined) ?? [])]
  if (codata?.url && !standards.some((s) => s.id === 'nist-codata')) {
    standards.push({ id: 'nist-codata', name: String(codata.name ?? 'NIST CODATA'), contract: String(codata.url), kind: 'reference' })
    added.push('STANDARDS.nist-codata')
  }
  next.STANDARDS = standards

  if (next.POST_QUANTUM && typeof next.POST_QUANTUM === 'object') {
    const pq = { ...(next.POST_QUANTUM as Record<string, unknown>) }
    const workers = { ...((pq.workers as Record<string, unknown> | undefined) ?? {}) }
    if (webcrypto?.flag && !workers.flag) {
      workers.flag = webcrypto.flag
      added.push('POST_QUANTUM.workers.flag')
    }
    if (webcrypto?.changelog && !workers.changelog) workers.changelog = webcrypto.changelog
    if (webcrypto?.read && !workers.read) workers.read = webcrypto.read
    pq.workers = workers
    next.POST_QUANTUM = pq
  }

  for (const key of ['CODATA', 'CRYPTO_HOSTS', 'WEBCRYPTO'] as const) {
    if (key in next) {
      delete next[key]
      dropped.push(key)
    }
  }

  return { tables: next, dropped, added }
}

/** Tables from Payload page blocks → tables-index.ts. Formerly node scripts/mcp.ts tables-sync. With dry: true, folds ad-hoc crypto constants into ATTEST_APIS / STANDARDS / POST_QUANTUM first. */
/** Each Clay formalisation's algebraic content, read from the Lean sources that state it: the statement with every name the tree chose
 *  replaced by the address of its body, the Riemann hypothesis as Mathlib states it; written into CLAY_PROBLEMS through the tables index,
 *  so the release gate addresses each formalisation by its algebra and witnesses it by that address, never by its name. */
const CLAY_SOURCES = { millennium: 'lean/Qpu/General/Millennium.lean', riemann: '.lake/packages/mathlib/Mathlib/NumberTheory/LSeries/RiemannZeta.lean' } as const
const CLAY_DEFS: Readonly<Record<string, string>> = { 'p-vs-np': 'PEqualsNP', 'navier-stokes': 'NavierStokesExistenceSmoothness', 'birch-swinnerton-dyer': 'BirchSwinnertonDyer', poincare: 'PoincareConjecture', hodge: 'HodgeConjectureFor', 'yang-mills': 'YangMillsMassGapFor' }
/** Lean doc comments removed by one linear scan (a lazy regex over the source backtracks polynomially, CodeQL js/polynomial-redos). */
const stripDocComments = (s: string) => { let out = '', i = 0; for (;;) { const a = s.indexOf('/--', i); if (a < 0) return out + s.slice(i); const b = s.indexOf('-/', a + 3); if (b < 0) return out + s.slice(i); out += s.slice(i, a); i = b + 2 } }
/** The text after the first `open` up to the next `close`, or undefined: two indexOf scans, linear in the source. */
const between = (s: string, open: string, close: string) => { const a = s.indexOf(open); if (a < 0) return undefined; const b = s.indexOf(close, a + open.length); return b < 0 ? undefined : s.slice(a + open.length, b) }
export const clayContent = (files?: Readonly<Record<string, string>>) => {
  if (!files) return { phase: 'clay-content-read' as const, readList: Object.values(CLAY_SOURCES) }
  const src = stripDocComments(files[CLAY_SOURCES.millennium] ?? '')
  // each statement (a local notation, so no definition) read line by line through its indented lines, a linear scan (CodeQL js/polynomial-redos)
  const head = /^local notation "([A-Za-z]+)" =>/, blocks: { name: string; text: string }[] = []
  let inBlock = false
  for (const line of src.split('\n')) { if (line.startsWith('end Millennium')) break; const h = head.exec(line); if (h) { blocks.push({ name: h[1]!, text: line.slice(h[0].length) }); inBlock = true } else if (/^\S/.test(line)) inBlock = false; else if (inBlock) blocks[blocks.length - 1]!.text += `\n${line}` }
  for (const b of blocks) b.text = b.text.replace(/\s+/g, ' ').trim()
  const names = blocks.map((b) => b.name), resolved = new Map<string, string>()
  const resolve = (n: string): string => { const held = resolved.get(n); if (held !== undefined) return held; let t = blocks.find((x) => x.name === n)?.text ?? ''; for (const o of names) if (o !== n) t = t.replace(new RegExp(`\\b${o}\\b`, 'g'), () => uuid(resolve(o))); resolved.set(n, t); return t }
  const riemann = between(files[CLAY_SOURCES.riemann] ?? '', 'def RiemannHypothesis', '\n\n')?.replace(/\s+/g, ' ').trim() ?? ''
  const content = (id: string) => (id === 'riemann' ? riemann : CLAY_DEFS[id] ? resolve(CLAY_DEFS[id]!) : '')
  // each stated problem's `_stated` witness in Qpu.General.Millennium, read from this source: the notation it states → the theorem's key.
  // the witness proves `S ∨ ¬S` by `em _` and decides nothing; the gate reads S from it and counts only a kernel proof of S (or of ¬S where
  // Clay accepts either), never the problem's name. A problem with no such witness carries none, so the gate has nothing to read for it.
  const statedKey = new Map<string, string>()
  for (const line of src.split('\n')) { const m = /^theorem\s+(\w+_stated)\s*:\s*([A-Za-z]+)\s*∨/.exec(line); if (m) statedKey.set(m[2]!, `Millennium.${m[1]!}`) }
  const witnessOf = (id: string) => { const key = CLAY_DEFS[id] ? statedKey.get(CLAY_DEFS[id]!) : undefined; return key && THEOREMS.some((t) => t.key === key) ? key : undefined }
  const rows = (TABLES.CLAY_PROBLEMS as readonly Record<string, unknown>[]).map((p) => { const c = content(String(p.id)); const w = p.statement !== null ? witnessOf(String(p.id)) : undefined; return { ...p, ...(c ? { content: c } : {}), ...(w ? { witness: w } : {}) } })
  const written = tablesIndex({ CLAY_PROBLEMS: rows as unknown as Record<string, unknown>[] }, TABLES as Record<string, unknown>)
  return { ...written, phase: 'scripts-clay-content' as const, contents: rows.filter((r) => typeof r.content === 'string').length }
}
const programIndex = (hex: string) => `src/quantum/uuid/programs/${[...hex].join('/')}/index.ts`
export const SHADCN_DESIGN_HANDLE = handleOf(uuid('shadcn design'))
export const shadcnRegistryHandle = (style: string) => handleOf(uuid(`shadcn registry ${style}`))
export const tablesIndex = (
  tables: Record<string, unknown[] | Record<string, unknown>>,
  prior: Record<string, unknown> = {},
  dry = false,
) => {
  const merged: IsoTables = { ...prior, ...tables }
  const folded = dry ? dryTables(merged) : { tables: merged, dropped: [] as string[], added: [] as string[] }
  const rawNext = folded.tables
  const shadcnExclusions = [
    `:!${programIndex(SHADCN_DESIGN_HANDLE)}`,
    ...SHADCN_DESIGN.values.base.flatMap((b) => SHADCN_DESIGN.values.style.map((s) => `:!${programIndex(shadcnRegistryHandle(`${b}-${s}`))}`)),
  ]
  const LEADS_EXCLUSION = ':!src/quantum/uuid/programs/f/3/5/3/8/2/1/2/index.ts'
  const VERIFIED_EXCLUSION = ':!src/quantum/uuid/programs/b/2/7/3/e/a/e/6/index.ts'
  const next: IsoTables = Array.isArray(rawNext.FAKES)
    ? {
        ...rawNext,
        FAKES: (rawNext.FAKES as readonly { fake?: string; paths?: readonly string[] }[]).map((row) => {
          if (!Array.isArray(row?.paths)) return row
          const paths = [
            ...row.paths,
            ...(row.paths.includes(LEADS_EXCLUSION) ? [VERIFIED_EXCLUSION] : []),
            ...(row.fake === 'a sentence typed in code' ? shadcnExclusions : []),
          ]
          return paths.length === row.paths.length ? row : { ...row, paths: [...new Set(paths)] }
        }),
      }
    : rawNext
  const path = 'src/quantum/uuid/programs/1/2/a/4/3/2/a/8/index.ts'
  const text = '// GENERATED by textbook { scripts: { tablesIndex: { tables, prior } } }: the tables handed to the door, merged over the prior ones. Do not edit: the door decides.\nexport const TABLES = ' + JSON.stringify(next) + ' as const\n'
  const rows = Object.values(next).reduce<number>((n, x) => n + (Array.isArray(x) ? x.length : Object.keys(x as object).length), 0)
  const holds = dry
    ? !('CODATA' in next) && !('CRYPTO_HOSTS' in next) && !('WEBCRYPTO' in next)
      && (next.ATTEST_APIS as AttestRow[]).some((a) => a.id === 'nist-codata')
      && Boolean((next.POST_QUANTUM as { workers?: { flag?: string } } | undefined)?.workers?.flag)
    : true
  return {
    phase: 'scripts-tables-index' as const,
    path,
    text,
    tables: Object.keys(next).length,
    rows,
    dry: dry || undefined,
    dropped: dry ? folded.dropped : undefined,
    added: dry ? folded.added : undefined,
    holds: dry ? holds : undefined,
    says: dry
      ? proseFill(PROSE.quantumProcessingScriptDoors_s22, folded.dropped.join(',') || 'none', folded.added.join(',') || 'none', Object.keys(next).length, rows)
      : proseFill(PROSE.quantumProcessingScriptDoors_s23, Object.keys(next).length, rows),
  }
}

/** How each former npm script / scripts/*.ts is invoked through MCP — no new list doors. */

const SCRIPT_INVOKE = {
  audit: { tool: 'audit', via: 'mcp tools/call audit', npm: 'npm run audit → node scripts/run.ts audit' },
  verify: { tool: 'wave', via: PROSE.quantumProcessingScriptDoors_via24, npm: 'npm run verify' },
  discover: { tool: 'discover', via: 'scripts/discover.ts', npm: 'next step discover' },
  readiness: { tool: 'readiness', via: 'scripts/readiness.ts', npm: 'npm run readiness' },
  imagine: { tool: 'imagine', via: 'scripts/imagine.ts', npm: 'npm run imagine' },
  e2e: { tool: 'e2e', via: 'scripts/e2e.ts', npm: 'npm run test:e2e' },
  metrics: { tool: 'metrics', via: 'scripts/metrics.ts', npm: 'next step metrics' },
  repository: { tool: 'repository', via: 'scripts/repository.ts', npm: 'next step repository' },
  legal: { tool: 'legal', via: 'scripts/legal.ts', npm: 'next step legal' },
  compete: { tool: 'compete', via: 'scripts/compete.ts', npm: 'next step compete' },
  patents: { tool: 'patents', via: 'scripts/patents.ts', npm: 'next step patents' },
  currency: { tool: 'currency', via: 'scripts/currency.ts', npm: 'next step currency' },
  attest: { tool: 'attest', via: 'scripts/attest.ts', npm: 'next step attest' },
  seal: { tool: 'seal', via: 'scripts/constants.ts | pqc-verify.ts', npm: 'next step constants' },
  workspace: { tool: 'google', args: '{ workspace }', via: 'scripts/workspace.ts', npm: 'next step workspace' },
  scripts_clay: { tool: 'textbook', args: '{ scripts: { clay: { lean } } }', via: 'scripts/gen-clay.ts', npm: 'npm run clay:gen' },
  scripts_leads: { tool: 'textbook', args: '{ scripts: { leadsIndex } }', via: PROSE.quantumProcessingScriptDoors_via26, npm: 'npm run leads' },
  scripts_tables: { tool: 'textbook', args: '{ scripts: { tablesIndex } }', via: PROSE.quantumProcessingScriptDoors_via27, npm: 'npm run clean' },
  scripts_textbook_lean: { tool: 'textbook', args: '{ scripts: { textbookLean } }', via: PROSE.quantumProcessingScriptDoors_via28, npm: 'next step docs:gen' },
  scripts_skills: { tool: 'textbook', args: '{ scripts: { skills } }', via: PROSE.quantumProcessingScriptDoors_via29, npm: 'next step skills:gen' },
  scripts_program_receipts: { tool: 'textbook', args: '{ scripts: { programReceipts: { list } } }', via: 'docs/public/receipts/programs', npm: 'next step receipts:gen' },
  scripts_prose_links: { tool: 'textbook', args: '{ scripts: { proseLinks } }', via: 'src/quantum/uuid/programs/3/7/2/f/3/1/1/5/index.ts', npm: 'next step prose:links' },
  scripts_claims: { tool: 'textbook', args: '{ scripts: { claims } }', via: 'src/quantum/uuid/programs/2/3/3/6/7/5/e/f/index.ts', npm: 'next step claims:gen' },
  scripts_outputs: { tool: 'textbook', args: '{ scripts: { outputs } }', via: 'src/quantum/uuid/programs/f/e/e/2/8/4/4/7/index.ts', npm: 'next step outputs:gen' },
  scripts_module_tex: { tool: 'textbook', args: '{ scripts: { moduleTex: { lean } } }', via: 'lean/**/*.tex', npm: 'next step tex:gen' },
  scripts_disclosure: { tool: 'textbook', args: '{ scripts: { disclosure: { lean } } }', via: '.disclosure/disclosure.md', npm: 'step textbook' },
  scripts_theorems_index: { tool: 'textbook', args: '{ scripts: { theoremsIndex: { output } } }', via: PROSE.quantumProcessingScriptDoors_via30, npm: 'next step theorems:index' },
  leads: { tool: 'leads', via: PROSE.quantumProcessingScriptDoors_via31, npm: 'next steps' },
  clay: { tool: 'clay', via: PROSE.quantumProcessingScriptDoors_via32, npm: 'npm run clay:gen' },
  machine: { tool: 'payload machine (plugin)', via: 'scripts/machine.ts allow-list', npm: PROSE.quantumProcessingScriptDoors_npm33 },
  next: { tool: 'qpuMcpPlugin tools/call', via: PROSE.quantumProcessingScriptDoors_via34, npm: 'no shell next — MCP only' },
  hook: { tool: 'repository { workflow }', via: PROSE.quantumProcessingScriptDoors_via35, npm: '.githooks/<name>' },
  purify: { tool: 'audit + leads + metrics', via: PROSE.quantumProcessingScriptDoors_via36, npm: 'npm run purify' },
  publish: { tool: 'docket entries', via: 'scripts/publish.ts', npm: 'npm run publish' },
  stdio: { tool: 'mcpServer (serveStdio)', via: 'scripts/stdio.ts', npm: 'MCP stdio transport' },
} as const

type StatusContext = { examples: readonly { id: string; tool?: string; arguments?: unknown }[]; call: (name: string, args?: Record<string, unknown>, auth?: TeamFactorAuthInput) => any; auth?: TeamFactorAuthInput }
/** The tree's status, every value read from its own doors: the Google challenges, the Clay register, the factoring examples
 *  and the claims no theorem proves. A regression answers holds false, so the generator step turns the gate red. */
const status = (ctx: StatusContext) => {
  const g = ctx.call('google', { challenges: true }), c = ctx.call('clay', {}), yes = (b: unknown) => (b === true ? '✓' : '✗'), code = (t: unknown) => `\`${t}\``
  const factored = ['algorithm-factor-1000-bit', 'algorithm-factor-test-integer'].map((id) => {
    const e = ctx.examples.find((x) => x.id === id)!
    if ((id === 'algorithm-factor-test-integer' || isProtectedTestInteger(e.arguments)) && !authorizeTeamTestIntegerFactoring({ ...(ctx.auth ?? {}), tool: e.tool, args: e.arguments as Record<string, unknown> }).allowed) {
      throw new Error('team-required-for-test-integer')
    }
    return { id, s: ctx.call(e.tool!, e.arguments as Record<string, unknown>, ctx.auth) }
  })
  const table = (columns: string, body: unknown[][]) => { const head = columns.split(' · '); return [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...body.map((r) => `| ${r.join(' | ')} |`), ''] }
  const text = [PROSE.quantumProcessingScriptDoors_status39, '', '# Status', '',
    `## ${proseFill(PROSE.quantumProcessingScriptDoors_google40, g.holding, g.total, g.allHold, g.sealed)}`, '', ...table(PROSE.quantumProcessingScriptDoors_columns45, g.challenges.map((x: Record<string, unknown>) => [x.title, yes(x.holds), yes(x.kernelAccepted), yes(x.sealed), code(x.theorem)])),
    `## ${proseFill(PROSE.quantumProcessingScriptDoors_clay41, c.holding, c.total)}`, '',
    `## ${PROSE.quantumProcessingScriptDoors_factor42}`, '', ...table(PROSE.quantumProcessingScriptDoors_columns46, factored.map(({ id, s }) => [code(id), s.bits, s.factors.length, s.left.length, s.complete, s.verified, code(s.theorem), code(receiptOf('factor', { id, factors: s.factors, left: s.left, complete: s.complete }).handle)])),
    `## ${PROSE.quantumProcessingScriptDoors_novelties48}`, '', ...table(PROSE.quantumProcessingScriptDoors_columns49, NOVELTIES.length ? NOVELTIES.map((n) => [code(n.key), n.doc.split('Prior art: ')[1] ?? '—', code(receiptOf('novelty', n).handle)]) : [[PROSE.quantumProcessingScriptDoors_none50, '—', '—']]),
    `## ${PROSE.quantumProcessingScriptDoors_open43}`, '', ...table(PROSE.quantumProcessingScriptDoors_columns47, AUTHOR_CLAIMS.map((o) => [`${code(o.name)}: ${o.claim}`, o.theorems.map(code).join(', ')]))].join('\n')
  const holds = g.allHold === true && g.sealed === true && c.holding === c.total && factored.every(({ s }) => s.verified === true) && factored[0]!.s.complete === true
  return { phase: 'scripts-status' as const, path: 'src/quantum/STATUS.md', text, holds, receipt: receiptOf('status', text), says: proseFill(PROSE.quantumProcessingScriptDoors_says44, g.holding, g.total, c.holding, c.total, factored.length, AUTHOR_CLAIMS.length, holds) }
}

/** eslint-options: the rule set the browser OS lints with, validated by ESLint itself here, where its option schemas may compile to
 *  functions, and sealed under the address of every rule's schema, default options and configured options; the Worker recomputes
 *  that address from the rules it holds and lints on the sealed verdict, never without it. */
export const ESLINT_OPTIONS_FILE = 'src/quantum/uuid/programs/7/7/3/0/8/4/e/5/index.ts'
const eslintOptions = () => {
  const rows = eslintRuleRows(), address = eslintRuleAddress(), verdict = validateEslintRules()
  const sealed = { address, valid: verdict.valid && rows.every((r) => r.core), error: verdict.error, rules: rows.map((r) => r.rule) }
  const text = `// ${PROSE.quantumProcessingScriptDoors_eslintHeader}\nexport const ESLINT_OPTIONS = ${JSON.stringify(sealed)} as const\n`
  return { phase: 'scripts-eslint-options' as const, path: ESLINT_OPTIONS_FILE, text, address, valid: sealed.valid, rules: rows.length }
}

/** shadcn's design system and registry, learnt from shadcn's own answers stage by stage (shadcnStage) into the tables every case's design is
 *  composed from: the design at the handle of its name, each base and style's registry at the handle of its own, and every folder between
 *  holding its prefix and depth, as the programs tree asks. */
const shadcnTables = (answers: readonly { url: string; status?: number; text?: string }[]) => {
  const s = shadcnStage(answers)
  if (s.stage !== 'done') return { phase: 'scripts-shadcn' as const, ...s }
  const types = "'../../../../../../../../shadcn/create/index.ts'"
  const tables = [
    { handle: SHADCN_DESIGN_HANDLE, text: `// ${PROSE.quantumProcessingScriptDoors_shadcnDesignHeader}\nimport type { ShadcnDesign } from ${types}\nexport const SHADCN_DESIGN: ShadcnDesign = ${JSON.stringify(s.design)}\n` },
    ...Object.entries(s.registry).map(([style, items]) => ({ handle: shadcnRegistryHandle(style), text: `// ${PROSE.quantumProcessingScriptDoors_shadcnRegistryHeader}\nimport type { ShadcnItem } from ${types}\nexport const SHADCN_STYLE = ${JSON.stringify(style)}\nexport const SHADCN_REGISTRY: readonly ShadcnItem[] = ${JSON.stringify(items)}\n` })),
  ]
  const folders = new Map(tables.flatMap((t) => [...t.handle].slice(0, -1).map((_, k) => { const prefix = t.handle.slice(0, k + 1); return [programIndex(prefix), `export const prefix = '${prefix}'\nexport const depth = ${k + 1}\nexport default { prefix, depth }\n`] as const })))
  return {
    phase: 'scripts-shadcn' as const, stage: 'done' as const,
    files: [...[...folders].map(([path, text]) => ({ path, text })), ...tables.map((t) => ({ path: programIndex(t.handle), text: t.text }))],
    space: spaceSize(s.design).toString(), styles: Object.keys(s.registry).length, items: Object.values(s.registry).reduce((n, list) => n + list.length, 0),
    verified: s.design.verified.length, holds: s.design.verified.every((x) => x.holds),
  }
}

/** factors-index.ts: the complete prime list of each integer a factoring example names, factored once and held, so a later process checks
 *  the product and each prime in milliseconds where the curves took seconds; listFactors factors afresh any row that no longer checks. */
const factorsIndex = (examples: readonly { theorem?: string; arguments?: unknown }[], auth?: TeamFactorAuthInput) => {
  const integers = examples.filter((e) => e.theorem === 'textbook_factors_divide').flatMap((e) => Object.values(e.arguments ?? {}).filter((v): v is string => typeof v === 'string' && /^\d+$/.test(v)))
  const protectedInt = integers.find((v) => isProtectedTestInteger(v))
  if (protectedInt && !authorizeTeamTestIntegerFactoring({ ...(auth ?? {}), tool: 'textbook', args: { scripts: { factors: true }, integer: protectedInt } }).allowed) {
    throw new Error('team-required-for-test-integer')
  }
  const rows = Object.fromEntries(integers.map((v) => [v, listFactors(BigInt(v), 1n << 12n)] as const).filter(([, f]) => f.left.length === 0).map(([v, f]) => [v, { factors: f.factors.map(String), reached: f.reached === null ? null : `${f.reached}`, searched: `${f.searched}` }]))
  const path = 'src/quantum/uuid/programs/4/a/2/2/a/f/5/e/index.ts'
  const text = `// GENERATED by textbook { scripts: { factors: true } } from the integers the factoring examples name. Do not edit: listFactors takes a row only while its product is the integer and each factor is prime.\nexport const HELD_FACTORS: Readonly<Record<string, { factors: readonly string[]; reached: string | null; searched: string }>> = ${JSON.stringify(rows, null, 2)}\n`
  return { phase: 'scripts-factors' as const, path, text, held: Object.keys(rows).length, of: integers.length }
}

/** The contract the worked examples witness, written as outputs-index.ts: for each tool the keys its examples answer with and the JSON types
 *  seen for each (the tool's outputSchema), and for each input the smallest argument an example passes (the input's example). Nothing is
 *  typed here: a key is listed because an example answered it. */
/** JSON Schema primitive kind of a runtime value (shared across output schema inference and contract tests). */
export const jsonKind = (v: unknown) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v === 'number' ? (Number.isInteger(v) ? 'integer' : 'number') : typeof v)

const outputs = (ctx: StatusContext) => {
  const seen: Record<string, { examples: number; keys: Record<string, Set<string>> }> = {}, inputs: Record<string, Record<string, unknown>> = {}, answers: Record<string, string> = {}
  for (const e of ctx.examples) {
    // a tool or argument named for Object's own properties is no record of its own: writing it would write onto every object
    if (!e.tool || e.tool === '__proto__' || e.tool === 'constructor' || e.tool === 'prototype') continue
    if ((e.id === 'algorithm-factor-test-integer' || isProtectedTestInteger(e.arguments)) && !authorizeTeamTestIntegerFactoring({ ...(ctx.auth ?? {}), tool: e.tool, args: e.arguments as Record<string, unknown> }).allowed) {
      throw new Error('team-required-for-test-integer')
    }
    const s = ctx.call(e.tool, e.arguments as Record<string, unknown>, ctx.auth) as unknown
    // the one replay: an idempotent tool's answer sealed by its address, so the audit's process compares its own answer with it
    if (!(e.tool in NOT_IDEMPOTENT)) answers[e.id] = answerDigest(s)
    if (s !== null && typeof s === 'object' && !Array.isArray(s)) { const row = (seen[e.tool] ??= { examples: 0, keys: {} }); row.examples += 1; for (const [k, v] of Object.entries(s)) if (v !== undefined) (row.keys[k] ??= new Set()).add(jsonKind(v)) }
    for (const [k, v] of Object.entries((e.arguments ?? {}) as Record<string, unknown>)) { const text = JSON.stringify(v); if (text === undefined || text.length > 200 || k === '__proto__' || k === 'constructor' || k === 'prototype') continue; const held = (inputs[e.tool] ??= {}); if (!(k in held) || text.length < JSON.stringify(held[k]).length) held[k] = v }
  }
  const sorted = <T>(o: Record<string, T>) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]!]))
  // integer beside number is number; one type is written alone, several as a list
  const types = (set: Set<string>) => { const t = [...set].filter((x) => !(x === 'integer' && set.has('number'))).sort(); return t.length === 1 ? t[0]! : t }
  const OUTPUTS = sorted(Object.fromEntries(Object.entries(seen).map(([tool, row]) => [tool, { examples: row.examples, properties: sorted(Object.fromEntries(Object.entries(row.keys).map(([k, set]) => [k, { type: types(set) }]))) }])))
  const INPUT_EXAMPLES = sorted(Object.fromEntries(Object.entries(inputs).map(([tool, held]) => [tool, sorted(held)])))
  const text = [PROSE.quantumProcessingScriptDoors_outputsHead,
    PROSE.quantumProcessingScriptDoors_outputsDoc,
    `export const OUTPUTS: Readonly<Record<string, { examples: number; properties: Record<string, { type: string | string[] }> }>> = ${JSON.stringify(OUTPUTS)}`,
    PROSE.quantumProcessingScriptDoors_inputsDoc,
    `export const INPUT_EXAMPLES: Readonly<Record<string, Record<string, unknown>>> = ${JSON.stringify(INPUT_EXAMPLES)}`,
    PROSE.quantumProcessingScriptDoors_answersDoc,
    `export const ANSWERS: Readonly<Record<string, string>> = ${JSON.stringify(sorted(answers))}`, ''].join('\n')
  return { phase: 'scripts-outputs' as const, path: 'src/quantum/uuid/programs/f/e/e/2/8/4/4/7/index.ts', text, tools: Object.keys(OUTPUTS).length, keys: Object.values(OUTPUTS).reduce((n, o) => n + Object.keys(o.properties).length, 0), inputs: Object.values(INPUT_EXAMPLES).reduce((n, o) => n + Object.keys(o).length, 0) }
}

const scriptsCatalog = () => ({
  phase: 'scripts-catalog' as const,
  count: Object.keys(SCRIPT_INVOKE).length,
  invoke: SCRIPT_INVOKE,
  says: proseFill(PROSE.quantumProcessingScriptDoors_says37, Object.keys(SCRIPT_INVOKE).length),
})


// Each Lean module's theorems as a LaTeX document beside its source (lean/<Module/Path>.tex): every statement the TeX Lean wrote, with the
// axioms the kernel says it rests on, its inline doc and the line of its proof at the release tag. Pure: the Lean texts come in ($lean).
const TAG = `v${RECEIPT.version}`, REPO = `https://github.com/${RELEASE_REPOSITORY}`
const latex = (s: string) => s.replace(/[\\{}$&#^_%~]/g, (c) => (c === '\\' ? '\\textbackslash{}' : c === '^' ? '\\^{}' : c === '~' ? '\\~{}' : `\\${c}`))
const moduleTex = (lean: Readonly<Record<string, string>>) => {
  const lines = proofLines(THEOREMS, lean), modules = Map.groupBy(THEOREMS, (t) => t.module)
  const files = [...modules.keys()].sort().map((module) => ({ path: leanPath(module).replace(/\.lean$/, '.tex'), text: [
    '\\documentclass[11pt]{article}', '\\usepackage[a4paper,margin=2cm]{geometry}', '\\usepackage{amsmath,amssymb}', '\\usepackage[hidelinks]{hyperref}', '\\allowdisplaybreaks',
    `\\title{${latex(module)}}`, `\\author{${latex(LICENSE.author)}}`, `\\date{${latex(`${RECEIPT.title.split(':')[0]}, ${LICENSE.spdx}`)}}`,
    '\\begin{document}', '\\maketitle', `\\noindent\\url{${REPO}/blob/${TAG}/${leanPath(module)}}`,
    ...modules.get(module)!.flatMap((t) => ['', `\\paragraph{\\texttt{${latex(t.key)}}}`, ...(t.doc ? [latex(t.doc)] : []), `\\[ ${t.tex} \\]`,
      [`\\noindent axioms: ${t.axioms.length ? t.axioms.map((a) => `\\texttt{${latex(a)}}`).join(', ') : 'none'}`, `proof: \\url{${REPO}/blob/${TAG}/${leanPath(module)}\\#L${lines.get(t.key)}}`].join('; ')]),
    '\\end{document}', '',
  ].join('\n') }))
  return { phase: 'scripts-module-tex' as const, files, modules: files.length, theorems: THEOREMS.length, holds: files.length === modules.size }
}

// The disclosure: every declared theorem by module, with its TeX, axioms, the worked examples that recompute it and its proof line, then every
// lead still open; written to .disclosure/, which git ignores, and never part of the README, the Zenodo record, the site or a release.
const disclosure = (lean: Readonly<Record<string, string>>, examples: readonly { id: string; theorem?: string }[]) => {
  const lines = proofLines(THEOREMS, lean), linked = theoremExampleLinks(examples)
  const rows = THEOREMS.map((t) => ({ t, line: lines.get(t.key)!, examples: [...(linked.get(t.key) ?? [])].sort() }))
  const byName = <T>(entries: Iterable<[string, T]>) => [...entries].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
  const modules = Map.groupBy(rows, (r) => r.t.module), open = LEAD_ROWS.filter((l) => l.status !== 'served' && l.status !== 'out_of_scope'), status = Map.groupBy(LEAD_ROWS, (l) => l.status)
  const claimed = rows.filter((r) => r.examples.length).length
  const iso = isoDocument({ identifier: RECEIPT.uuid, version: TAG, source: `${REPO}/tree/${TAG}/lean`, mcp: RECEIPT.mcp, capacity: quantumCapacity(), extraId: [['receipt', RECEIPT.uuid], ['sha256', RECEIPT.sha256], ['publication', 'unpublished']] })
  const blocks: IsoBlock[] = [
    { kind: 'h1', text: `${RECEIPT.title.split(':')[0]} disclosure` },
    ...iso.identification,
    ...iso.legal,
    { kind: 'h2', text: '3. Scope' },
    { kind: 'table', head: ['scope', ''], rows: [['kernel theorems', String(KERNEL_THEOREMS)], ['declared theorems', String(THEOREMS.length)], ['generated lemmas', String(GENERATED_LEMMAS)], ['modules', String(modules.size)], ['recomputed', String(claimed)], ['not recomputed', String(THEOREMS.length - claimed)], ['leads', String(LEAD_ROWS.length)], ...byName(status).map(([s, ls]) => [`leads ${s}`, String(ls.length)])] },
    ...iso.capacity,
    ...iso.standards,
    { kind: 'h2', text: '6. Declared Lean theorems' },
    ...byName(modules).flatMap(([module, rs]): IsoBlock[] => [{ kind: 'h3', text: module }, { kind: 'table', head: ['theorem', 'statement', 'axioms', 'example', 'proof'], rows: rs.map((r) => [`\`${r.t.key}\``, `$${r.t.tex}$`, r.t.axioms.join(', ') || 'none', r.examples.map((id) => `\`${id}\``).join(', ') || 'none', `${REPO}/blob/${TAG}/${leanPath(module)}#L${r.line}`]) }]),
    { kind: 'h2', text: '7. Open leads' },
    { kind: 'table', head: ['lead', 'status', 'statement', 'reason'], rows: open.map((l) => [`\`${l.id}\``, l.status, l.statement, l.reason ?? '']) },
  ]
  const bar = (s: string) => s.replace(/(?<!\\)(\\*)\|/g, (_, b: string) => `${b}${b}\\|`).replace(/\n/g, ' '), esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  const md = (b: IsoBlock) => b.kind === 'p' ? b.text! : b.kind === 'code' ? `\`\`\`json\n${b.text!}\n\`\`\`` : b.kind === 'table' ? [`| ${b.head!.join(' | ')} |`, `|${b.head!.map(() => ' --- ').join('|')}|`, ...b.rows!.map((r) => `| ${r.map(bar).join(' | ')} |`)].join('\n') : `${'#'.repeat(Number(b.kind[1]))} ${b.text}`
  const cell = (s: string) => /^\$.*\$$/.test(s) ? `<code class="tex">${esc(s.slice(1, -1))}</code>` : /^https:\/\/\S+$/.test(s) ? `<a href="${esc(s)}">${esc(s)}</a>` : esc(s).replace(/`([^`]+)`/g, '<code>$1</code>')
  const html = (b: IsoBlock) => b.kind === 'p' ? `<p>${esc(b.text!)}</p>` : b.kind === 'code' ? `<pre><code>${esc(b.text!)}</code></pre>` : b.kind === 'table' ? `<table><thead><tr>${b.head!.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows!.map((r) => `<tr>${r.map((c) => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : `<${b.kind}>${esc(b.text!)}</${b.kind}>`
  const files = [{ path: '.disclosure/disclosure.md', text: blocks.map(md).join('\n\n') + '\n' }, { path: '.disclosure/disclosure.html', text: `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(blocks[0]!.text!)}</title></head><body>${blocks.map(html).join('')}</body></html>\n` }]
  return { phase: 'scripts-disclosure' as const, files, blocks, theorems: THEOREMS.length, kernel: KERNEL_THEOREMS, modules: modules.size, claimed, open: open.length, holds: rows.length === THEOREMS.length }
}

// The QPU as an agent plugin for every harness, from one source: one name, version, description, author, licence, repository, the skills the
// generator writes and the hosted MCP server, each written in the form its vendor documents. Agent Plugins 1.0 (agent-plugins.org: plugin.json and
// mcp.json at the plugin's root, skills/), which OpenAI Codex, Cursor, VS Code and the Copilot CLI read; Claude Code (.claude-plugin/plugin.json and its marketplace);
// Gemini CLI (gemini-extension.json, httpUrl for Streamable HTTP); Antigravity (.antigravity-plugin/plugin.json, mcp_config.json with serverUrl); the
// marketplaces of Codex (.agents/plugins/marketplace.json) and Cursor (.cursor-plugin/marketplace.json); and the MCP Registry's server.json. Every harness
// reads the skills from skills/. Claude Code alone loads the .mcp.json at a plugin's root, merged with what its manifest declares and with no way to
// leave it out, and the root of this repository holds the developers' own stdio server there; so the plugin has a root of its own, plugins/qpu,
// holding every harness's manifest that installs from a folder and the same skills, and every marketplace names that root. Gemini's extension and
// the registry's server.json stay at the repository's root, where those harnesses read them. Nothing is typed here.
export const PLUGIN_STANDARDS = {
  agentPlugins: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json', agentPluginsMcp: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json',
  registry: 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json',
} as const
export const qpuPlugin = (skills: readonly { name: string; path: string; text: string }[]) => {
  const name = 'qpu', claudeRoot = `plugins/${name}`, displayName = 'QPU', logo = openGraphMediaUrl(uuid('qpu:plugin:logo'), WEBSITE_ORIGIN)
  const author = { name: LICENSE.author, url: LICENSE.orcid }, repository = `https://github.com/${RELEASE_REPOSITORY}`, owner = RELEASE_REPOSITORY.split('/')[0]!
  const suggestedPrompts = prepareHarmonicPrompts({ limit: 3, origin: WEBSITE_ORIGIN }).prompts.map((p) => p.prompt)
  const cheapGate = {
    policy: 'cheap-to-gate-expensive-to-fake',
    theorem: 'textbook_cheap_gates',
    natureCompliance: 'insane-experience-self-healing-token-uuid-cache',
    thousandBitSurface: '2^999+1-solved-prime-factors-qubits-speedup',
    registerQubits: LEAN_REGISTER,
    digestBits: 384,
    groverFloorBits: 128,
    digestGroverBits: 192,
    auditMode: 'harmonic',
    nextMode: 'slim',
    noHacks: true,
    allowOfflineSkip: false,
    allowFastSkip: false,
    allowNoVerify: false,
    zeroCracksSwapTrash: true,
    thousandBitLogicOnly: true,
    authorBccMandatory: true,
    osAgnosticMarketplace: true,
    cadHumanisedBenchmarks: true,
    modernWebGuidanceBenchmarks: true,
    antigravityQpuSdkSiteBuilder: true,
    nestedQuantumSitesZeroSchemaChange: true,
    legalProtectionSymmetry: true,
    seoExternalCoversAllInternal: true,
    movieCoinCoilEntanglement: true,
    movieBatterySavingVerified: true,
    goalDiscoveryImmediateAchievement: true,
    goalSlash: '/goal',
    goalDispatchMode: 'immediate-each-discovered',
    goalPriority: 'goal-based',
    goalDualityTesting: true,
    goalPriorityMethod: 'primal-dual-goal-duality',
    goalPriorityOrder: ['active-user-goal', 'discovered-subgoal-immediate', 'blocking-gate-defect', 'release-harmony'],
    goalTheorem: 'textbook_next_waves_ordered',
    explainFailingTestChanges: true,
    doubleTorusNextGoalAlwaysKnown: true,
    goalAfterGoalNextPublishesReleases: true,
    securityBreachAuditEnforced: true,
    endpoints: {
      harmonicAudit: `${WEBSITE_ORIGIN}/api/globals/catalog?view=harmonic-audit`,
      monographContext: `${WEBSITE_ORIGIN}/api/globals/catalog?view=monograph-context`,
      storefront: `${WEBSITE_ORIGIN}/api/globals/catalog?view=storefront`,
      slimNext: `${WEBSITE_ORIGIN}/api/globals/catalog?view=next`,
      a432A440: `${WEBSITE_ORIGIN}/api/globals/catalog?view=a432-a440`,
      cadOgSanity: `${WEBSITE_ORIGIN}/api/globals/catalog?view=cad-og-sanity`,
      healInsane: `${WEBSITE_ORIGIN}/api/globals/catalog?view=heal-insane`,
      achievements: `${WEBSITE_ORIGIN}/api/globals/catalog?view=achievements`,
      programPatterns: `${WEBSITE_ORIGIN}/api/globals/catalog?view=program-patterns`,
      harmonicPrompts: `${WEBSITE_ORIGIN}/api/globals/catalog?view=harmonic-prompts`,
      leanDecideGate: `${WEBSITE_ORIGIN}/api/globals/catalog?view=lean-decide-gate`,
      osManagement: `${WEBSITE_ORIGIN}/api/globals/catalog?view=os-management`,
      cadBenchmarks: `${WEBSITE_ORIGIN}/api/globals/catalog?view=cad-benchmarks`,
      legalProtection: `${WEBSITE_ORIGIN}/api/globals/catalog?view=legal-protection`,
      seoExternalCoverage: `${WEBSITE_ORIGIN}/api/globals/catalog?view=seo-external-coverage`,
      movieCoinCoil: `${WEBSITE_ORIGIN}/api/globals/catalog?view=movie-coin-coil`,
      goals: `${WEBSITE_ORIGIN}/api/globals/catalog?view=goals`,
      goalSlashUrl: `${WEBSITE_ORIGIN}/goal`,
      goalPriority: `${WEBSITE_ORIGIN}/api/globals/catalog?view=goal-priority`,
      realtimeOg: `${WEBSITE_ORIGIN}/api/globals/catalog?view=realtime-og`,
      realtimeOgSvg: `${WEBSITE_ORIGIN}/api/globals/catalog?view=realtime-og&format=svg`,
    },
  } as const
  const about = { version: VERSION, description: QPU_PACKAGE.description, author, homepage: WEBSITE_ORIGIN, repository, license: LICENSE.spdx, keywords: [...skills.map((s) => s.name), 'gate-cheap-expensive-to-fake', 'harmonic-audit', 'monograph-context'] }
  const json = (o: unknown) => `${JSON.stringify(o, null, 2)}\n`
  const marketplaceRows: readonly [string, string][] = [
    ['antigravity', `${claudeRoot}/.antigravity-plugin/plugin.json`],
    ['claude-code', '.claude-plugin/marketplace.json'],
    ['cursor', '.cursor-plugin/marketplace.json'],
    ['openai-codex', '.agents/plugins/marketplace.json'],
    ['gemini-cli', 'gemini-extension.json'],
    ['vscode-copilot', '.vscode/mcp.json'],
    ['mcp-registry', 'server.json'],
  ]
  const readmeMd = [
    '# QPU Plugin',
    '',
    `- MCP endpoint: \`${WEBSITE_CLIENT}\``,
    `- License: \`${LICENSE.spdx}\``,
    `- Author ORCID: ${LICENSE.orcid}`,
    `- Toolboxes & skills: ${skills.length}`,
    `- Gate: \`${cheapGate.policy}\` (\`${cheapGate.theorem}\`, \`SHA-${cheapGate.digestBits}\`, \`Grover>=${cheapGate.groverFloorBits}b\`)`,
    '',
    '| platform | manifest |',
    '| --- | --- |',
    ...marketplaceRows.map(([platform, manifest]) => `| ${platform} | \`${manifest}\` |`),
    '',
  ].join('\n')
  const rulesMd = [
    '# QPU Always-On Rules',
    '',
    '- Call QPU MCP doors (`clone`, `match`, `verify`, `processor`, `circuit`, `imagine`, `legal`, `compete`) rather than fabricating answers',
    '- Run `clone` for the active toolbox before invoking toolbox doors',
    '- Resolve theorem-axiom-witness deep meaning relations via `match` and `/api/globals/catalog?view=deep-meaning`',
    '- Claim all kernel-verified breakthroughs with ORCID `0009-0000-7312-9778` and 9-DOI Zenodo precedence while refusing unproved overclaims',
    '- Keep Clay Millennium proofs (`0/5` proved), blind 1000-bit RSA factoring (`complete: false`), and external accredited lab status honest',
    `- ${PROSE.quantumProcessingAudit_agentDualityRule}`,
    '- Gate cheap (`textbook_cheap_gates`, `costToFake`, `SHA-384`, `Grover>=128b`): `imagine { catalog: { harmonicAudit: true } }`, `/api/globals/catalog?view=harmonic-audit`, `/api/globals/catalog?view=monograph-context`, `next --observe`',
    '- Nature gate & 1000-bit ledger (`healInsane`, `a432A440`, `cadOgSanity`, `achievements`): `2^999+1` primes (`view=achievements`), `view=heal-insane`',
    '- `/goal` immediate achievement with `goal-based` priority via primal-vs-dual goal duality testing: `/api/globals/catalog?view=goals`, `/api/globals/catalog?view=goal-priority` (`textbook_next_waves_ordered`)',
    '- Failing test changes must include `Test-Failure-Explanation:` with root cause and proof no assertion or coverage was weakened (`explainFailingTestChanges`)',
    '',
  ].join('\n')
  const auditorAgentMd = [
    '---',
    'name: qpu-auditor',
    `description: ${QPU_PACKAGE.description}`,
    '---',
    '',
    '# QPU Auditor',
    '',
    '- Connect to hosted MCP server `https://qpu.uuidna.com/api/mcp`',
    '- Audit kernel theorems, `#print axioms`, S3 witness relations, NIST coverage, and QPU speedup benchmarks',
    '- Never fabricate unproved theorems or unverified external certifications',
    `- ${PROSE.quantumProcessingAudit_agentDualityRule}`,
    '- Gate cheap (`textbook_cheap_gates`, `costToFake`, `SHA-384`, `Grover>=128b`): `imagine { catalog: { harmonicAudit: true } }`, `/api/globals/catalog?view=harmonic-audit`, `/api/globals/catalog?view=monograph-context`, `next --observe`',
    '- Nature gate & 1000-bit ledger (`healInsane`, `a432A440`, `cadOgSanity`, `achievements`): `2^999+1` primes (`view=achievements`), `view=heal-insane`',
    '- Prioritize work by `/goal` (`goal-based` via `goalPriority` primal/dual duality) and immediately achieve each discovered `/goal` (`/api/globals/catalog?view=goal-priority`)',
    '- Explain every failing test modification via `Test-Failure-Explanation:` (root cause + preserved assertions) and never skip/weaken failing checks',
    '',
  ].join('\n')
  const files = [
    { path: `${claudeRoot}/plugin.json`, text: json({ $schema: PLUGIN_STANDARDS.agentPlugins, name, displayName, logo, suggestedPrompts, gate: cheapGate, ...about }) },
    { path: `${claudeRoot}/mcp.json`, text: json({ $schema: PLUGIN_STANDARDS.agentPluginsMcp, mcpServers: { [name]: { type: 'streamable-http', url: WEBSITE_CLIENT } } }) },
    { path: `${claudeRoot}/README.md`, text: readmeMd },
    { path: `${claudeRoot}/rules/AGENTS.md`, text: rulesMd },
    { path: `${claudeRoot}/agents/qpu-auditor.md`, text: auditorAgentMd },
    { path: `${claudeRoot}/.claude-plugin/plugin.json`, text: json({ name, displayName, logo, gate: cheapGate, ...about, mcpServers: { [name]: { type: 'http', url: WEBSITE_CLIENT } }, network: { hosts: [new URL(WEBSITE_CLIENT).host] } }) },
    { path: '.claude-plugin/marketplace.json', text: json({ name: owner, owner: author, description: about.description, plugins: [{ name, displayName, source: `./${claudeRoot}`, category: 'developer-tools', homepage: WEBSITE_ORIGIN, repository, license: LICENSE.spdx, keywords: about.keywords, description: about.description, version: VERSION, gate: cheapGate }] }) },
    ...skills.map((s) => ({ path: `${claudeRoot}/${s.path}`, text: s.text })),
    { path: 'gemini-extension.json', text: json({ name, version: VERSION, description: about.description, contextFileName: `${claudeRoot}/rules/AGENTS.md`, mcpServers: { [name]: { httpUrl: WEBSITE_CLIENT } } }) },
    { path: `${claudeRoot}/.antigravity-plugin/plugin.json`, text: json({ name, displayName, logo, suggestedPrompts, gate: cheapGate, ...about }) },
    { path: `${claudeRoot}/mcp_config.json`, text: json({ mcpServers: { [name]: { serverUrl: WEBSITE_CLIENT } } }) },
    { path: `${claudeRoot}/.cursor-plugin/plugin.json`, text: json({ name, displayName, logo, gate: cheapGate, ...about, mcpServers: { [name]: { type: 'streamable-http', url: WEBSITE_CLIENT } } }) },
    { path: '.agents/plugins/marketplace.json', text: json({ name: owner, interface: { displayName: owner }, plugins: [{ name, displayName, description: about.description, version: VERSION, logo, source: { source: 'local', path: `./${claudeRoot}` }, policy: { installation: 'AVAILABLE', gate: cheapGate } }] }) },
    { path: '.cursor-plugin/marketplace.json', text: json({ name: owner, owner: { name: author.name }, plugins: [{ name, displayName, description: about.description, version: VERSION, logo, homepage: WEBSITE_ORIGIN, source: `./${claudeRoot}`, gate: cheapGate }] }) },
    { path: '.vscode/mcp.json', text: json({ servers: { [name]: { type: 'http', url: WEBSITE_CLIENT } } }) },
    { path: 'server.json', text: json({ $schema: PLUGIN_STANDARDS.registry, name: `com.${owner}/${name}`, title: displayName, description: about.description, version: VERSION, websiteUrl: WEBSITE_ORIGIN, repository: { url: repository, source: 'github' }, packages: [{ registryType: 'npm', identifier: QPU_PACKAGE.name, version: VERSION, transport: { type: 'stdio' } }], remotes: [{ type: 'streamable-http', url: WEBSITE_CLIENT }], _meta: { 'com.uuidna/gate': cheapGate } }) },
    // THE PLUGIN INSTALLS ITSELF. Claude Code reads a project's .claude/settings.json: extraKnownMarketplaces registers this
    // repository as a marketplace and enabledPlugins enables the plugin it lists, so opening the repository offers the
    // plugin with no command typed. The hooks beside them are the harness gate, built from the Config constants (the
    // hooks, and the write, spawn and shell tools a pre-tool hook reviews) and run by the machine runner.
    { path: '.claude/settings.json', text: json(claudeSettings(name, owner)) },
    { path: `${claudeRoot}/hooks.json`, text: json(antigravityHooks(`../../${MACHINE_RUNNER}`)) },
    { path: '.agents/hooks.json', text: json(antigravityHooks(`../${MACHINE_RUNNER}`)) },
  ]
  return { files }
}
const antigravityHooks = (runner: string) => ({
  'qpu-session': {
    SessionStart: [{ type: 'command', command: `node "${runner}" hook session-start --antigravity` }],
  },
  'qpu-gate': {
    enabled: true,
    PreToolUse: [{
      matcher: 'write_file|edit_file|run_command|invoke_subagent|run_workflow',
      hooks: [{ type: 'command', command: `node "${runner}" hook pre-tool --antigravity` }],
    }],
  },
})
/** Claude Code's own names for the events the agent hooks answer (its documented hook events) */
const CLAUDE_HOOK_EVENTS = { 'session-start': 'SessionStart', 'pre-tool': 'PreToolUse' } as const satisfies Record<(typeof AGENT_HOOKS)[number], string>
const OUTPUTS_CMD = `node ${MACHINE_RUNNER} step textbook ${JSON.stringify({ scripts: { outputs: true } })} --write`
const SEALED_SETTINGS_NEXT_STEPS = [
  { id: 'observe-slim-next', order: 1, action: 'observe:slim-next-delta', command: `node ${MACHINE_RUNNER} next --observe`, cost: 'O(1)' as const },
  { id: 'achieve-double-torus-goal', order: 2, action: 'evaluate:double-torus-goal-priority', command: `${WEBSITE_ORIGIN}/api/globals/catalog?view=goal-priority`, cost: 'O(1)' as const },
  { id: 'inspect-realtime-og-hndl', order: 3, action: 'inspect:realtime-og-hndl', command: `${WEBSITE_ORIGIN}/api/globals/catalog?view=realtime-og&format=svg`, cost: 'O(1)' as const },
  { id: 'verify-on-demand', order: 4, action: 'verify:on-demand-hack-or-exposure', command: `node ${MACHINE_RUNNER} next --full`, cost: 'O(n)' as const },
] as const

const claudeSettings = (name: string, owner: string) => {
  const matcher = [...AGENT_WRITE_TOOLS, ...AGENT_SPAWN_TOOLS, ...AGENT_SHELL_TOOLS].join('|')
  const hooks = Object.fromEntries(AGENT_HOOKS.map((hook) => [CLAUDE_HOOK_EVENTS[hook], [{
    ...(hook === 'pre-tool' ? { matcher } : {}),
    hooks: [{ type: 'command', command: `node "$CLAUDE_PROJECT_DIR/${MACHINE_RUNNER}" hook ${hook}` }],
  }]]))
  const base = {
    env: {
      QPU_GATE_POLICY: 'cheap-to-gate-expensive-to-fake',
      QPU_GATE_THEOREM: 'textbook_cheap_gates',
      QPU_GATE_REGISTER_QUBITS: String(LEAN_REGISTER),
      QPU_GATE_DIGEST_BITS: '384',
      QPU_GATE_GROVER_FLOOR: '128',
      QPU_AUDIT_MODE: 'harmonic',
      QPU_NEXT_MODE: 'slim',
      QPU_NATURE_GATE: 'enabled',
      QPU_EXPERIENCE_TOKEN_CACHE: 'uuid-programs',
      QPU_ACHIEVEMENTS_SORT: 'qubits-desc-speedup-capacity',
      QPU_LEAN_DECIDE_GATE: 'harmonic-cheap-tests',
      QPU_ALLOW_OFFLINE_SKIP: 'false',
      QPU_ALLOW_FAST_SKIP: 'false',
      QPU_ALLOW_NO_VERIFY: 'false',
      QPU_NO_CRACKS_SWAP_TRASH: 'strict',
      QPU_1000BIT_LOGIC_ONLY: 'true',
      QPU_MAIL_BCC_AUTHOR: 'mandatory',
      QPU_WEB_ATTACK_SANITY_SHIELD: 'strict',
      QPU_LEGAL_PROTECTION_SHIELD: 'strict',
      QPU_OS_MANAGEMENT: 'agnostic-product-catalog-marketplace',
      QPU_CAD_HUMANISED_BENCHMARKS: 'enabled',
      QPU_MODERN_WEB_GUIDANCE_BENCHMARKS: 'enabled',
      QPU_ANTIGRAVITY_QPU_SDK_SITE_BUILDER: 'enabled',
      QPU_DEFAULT_PAYLOAD_SCHEMA_IMMUTABLE: 'true',
      QPU_SEO_EXTERNAL_COMPLETENESS: 'exponential-covers-all-internal',
      QPU_MOVIE_COIN_COIL_ENTANGLEMENT: 'bg-fg-coil-linked',
      QPU_MOVIE_BATTERY_SAVING: 'verified',
      QPU_GOAL_SLASH: '/goal',
      QPU_GOAL_DISCOVERY_MODE: 'immediate-achievement',
      QPU_GOAL_IMMEDIATE_ACHIEVE: 'each-discovered-goal',
      QPU_GOAL_PRIORITY: 'goal-based',
      QPU_GOAL_DUALITY_TESTING: 'primal-vs-dual',
      QPU_GOAL_DISCOVERY_ENDPOINT: `${WEBSITE_ORIGIN}/api/globals/catalog?view=goals`,
      QPU_GOAL_THEOREM: 'textbook_next_waves_ordered',
      QPU_EXPLAIN_FAILING_TEST_CHANGES: 'mandatory',
      QPU_DOUBLE_TORUS_NEXT_GOAL: 'always-known',
      QPU_GOAL_RELEASE_CHAIN: 'goal-next-land-deploy-release',
      QPU_SETTINGS_SEAL_METHOD: 'cheap-o1-seal-sha384',
      QPU_SETTINGS_PROTECT_SEALED: 'true',
      QPU_REALTIME_OG_PRIVACY: 'zero-pii-k-anonymous-iso-20889',
      QPU_OBSERVER_BACKACTION: 'strict-by-law',
      QPU_CNSA_VERSION_DUALITY: '2.0->3.0-draft',
      QPU_BACKEND_ORIGIN: BACKEND_ORIGIN,
      QPU_FRONTEND_ORIGIN: FRONTEND_ORIGIN,
      QPU_ORIGIN_SPLIT: 'backend:qpu.uuidna.com|frontend:qpu.psg.bg',
      QPU_PSG_BG_AUTHOR_GRANTS: 'eu-bg-commercial-host-expansion',
      QPU_GATES_SERVE: 'universal-laws-only',
      QPU_PLASMA_FUSION: 'params-not-affixes',
      QPU_FILENAME_ADDRESSING: 'uuid-8hex-only',
      QPU_SINGULARITY_SELF_FOLD: 'enabled',
      QPU_HACK_VERIFICATION: 'on-demand-hacked-or-may-be-hacked',
      QPU_README_DUALITY_TEST: 'primal-vs-dual',
      QPU_PRE_PURCHASE_VERIFIABLE: 'strict-unauthenticated-client',
      QPU_CNSA_1000BIT_CROSS_VERIFY: 'nist-cern-metrology-true-or-false',
      QPU_FACTOR_STEP_NIST_CERN_GREEN: 'mandatory-each-case',
      QPU_CNSA2_CMI_SUPERPOSITION_SAFE: 'no-1000bit-prime-exposure-uuid-coins-coils',
      QPU_BEACON_EXPONENTIAL_PRICING: 'beacon-and-cnsa-version-exponential-drop',
      QPU_CONSORTIUM_FULL_PACKAGE_DUTY: 'nist-choice-qpu-delivers-for-psg-bg',
      QPU_VULNERABILITY_REPORT_VIA_PSG_BG: 'private-psg-bg-embargo-zero-advance-exposure',
    },
    params: {
      backend: BACKEND_ORIGIN,
      frontend: FRONTEND_ORIGIN,
      commercial: 'https://psg.bg',
      fallback: 'https://raw.githubusercontent.com/uuidna/qpu/main',
      gates: 'universal-laws-only',
      fusion: 'plasma-stream',
      filenames: 'uuid-8hex-only',
      verification: 'on-demand-hacked-or-may-be-hacked',
      prePurchaseVerifiable: true,
      readmeProductDuality: 'primal-vs-dual',
      cnsa1000BitCrossVerify: 'nist-cern-metrology-true-or-false',
      factorStepCrossVerify: ['nist', 'cern'],
      cnsa2CmiSuperpositionSafe: 'no-1000bit-prime-exposure-uuid-coins-coils',
      beaconExponentialPricing: 'beacon-and-cnsa-version-exponential-drop',
      consortiumFrameworkDuty: 'nist-choice-qpu-delivers-for-psg-bg',
      vulnerabilityReportingViaPsgBg: 'private-psg-bg-embargo-zero-advance-exposure',
      selfFold: ['psg', 'qpu'],
      universalLaws: [
        'sigma-involution',
        'conservation-of-balance',
        'cuboctahedron-superposition',
        'superposition-direction',
        'information-register-bound',
        'physical-evidence-nature',
      ],
    },
    goal: {
      slash: '/goal',
      mode: 'immediate-each-discovered',
      priority: 'goal-based',
      priorityMethod: 'primal-dual-goal-duality',
      dualityTesting: {
        primal: 'accept-and-achieve',
        dual: 'refute-and-expose-gaps',
      },
      priorityOrder: ['active-user-goal', 'discovered-subgoal-immediate', 'blocking-gate-defect', 'release-harmony'],
      achieveOnDiscovery: true,
      noHacks: true,
      verifyBeforeComplete: true,
      endpoint: `${WEBSITE_ORIGIN}/api/globals/catalog?view=goals`,
      priorityEndpoint: `${WEBSITE_ORIGIN}/api/globals/catalog?view=goal-priority`,
      mcp: { tool: 'imagine', arguments: { catalog: { goalPriority: true } } },
      theorem: 'textbook_next_waves_ordered',
    },
    permissions: {
      deny: [
        'Bash(*--offline*)',
        'Bash(*--fast*)',
        'Bash(*--no-verify*)',
        'Bash(*--force*)',
        'Bash(git push*)',
        'Bash(git tag*)',
        'Bash(npm publish*)',
        'Bash(node -e*)',
        'Bash(rm -rf*)',
        'Bash(*--amend*)',
        'Bash(*-s ours*)',
        'Bash(*HUSKY=0*)',
        'Bash(*QPU_HOLD=*)',
      ],
    },
    hooks,
    extraKnownMarketplaces: { [owner]: { source: { source: 'github', repo: RELEASE_REPOSITORY } } },
    enabledPlugins: { [`${name}@${owner}`]: true },
  }
  const canonical = canonicalText(base)
  const address = uuid(canonical)
  const digest = hex(sha384(utf8(canonical)))
  return {
    ...base,
    protection: {
      mission: 'serve-and-protect' as const,
      method: 'cheap-o1-seal-sha384' as const,
      theorem: 'textbook_cheap_gates' as const,
      registerQubits: LEAN_REGISTER,
      address,
      handle: handleOf(address),
      sealed: seal(address).valid,
      sha384: digest,
      groverBits: 192 as const,
      defenderLlmTokens: 0 as const,
      defenderDbQueries: 0 as const,
      verifyOrder: ['shape-o1', 'rfc9562-seal-o1', 'deny-list-o1', 'sha384-digest-o1'] as const,
      tamperRefused: true as const,
      nextPossibleSteps: SEALED_SETTINGS_NEXT_STEPS,
    },
  }
}

const REMEDIATION_BY_VIOLATION: Record<string, { action: string; command: string }> = {
  'missing-required-settings-shape': { action: 'regenerate:sealed-settings', command: OUTPUTS_CMD },
  'invalid-rfc9562-settings-seal': { action: 'reseal:rfc9562-settings', command: OUTPUTS_CMD },
  'weakened-deny-list-or-hack-env': { action: 'restore:zero-hack-deny-rules', command: OUTPUTS_CMD },
  'settings-sha384-digest-mismatch': { action: 'reconcile:settings-sha384', command: OUTPUTS_CMD },
}

export const verifySealedSettingsViaCheapGate = (
  settings: Record<string, unknown>,
  opts?: {
    localSettingsContent?: string
    preToolImportsFullBarrel?: boolean
    cwdSubpathUnnormalized?: boolean
    unverifiedSurfaces?: readonly string[]
  },
) => {
  const violations: string[] = []
  const env = settings.env as Record<string, unknown> | undefined
  const goal = settings.goal as Record<string, unknown> | undefined
  const perms = settings.permissions as { deny?: unknown } | undefined
  const hooks = settings.hooks as Record<string, unknown> | undefined
  const prot = settings.protection as Record<string, unknown> | undefined
  const shape = Boolean(env && goal && perms && Array.isArray(perms.deny) && hooks && prot)
  if (!shape) violations.push('missing-required-settings-shape')
  const addr = typeof prot?.address === 'string' ? prot.address : ''
  const rfc9562Seal = Boolean(addr && seal(addr).valid && prot?.sealed === true)
  if (!rfc9562Seal) violations.push('invalid-rfc9562-settings-seal')
  const deny = Array.isArray(perms?.deny) ? perms.deny.map(String) : []
  const requiredDeny = ['Bash(*--offline*)', 'Bash(*--fast*)', 'Bash(*--no-verify*)', 'Bash(*--force*)', 'Bash(*--amend*)']
  const denyList =
    requiredDeny.every((r) => deny.includes(r)) &&
    env?.QPU_ALLOW_OFFLINE_SKIP === 'false' &&
    env?.QPU_ALLOW_FAST_SKIP === 'false' &&
    env?.QPU_ALLOW_NO_VERIFY === 'false' &&
    env?.QPU_README_DUALITY_TEST === 'primal-vs-dual' &&
    env?.QPU_PRE_PURCHASE_VERIFIABLE === 'strict-unauthenticated-client' &&
    env?.QPU_CNSA_1000BIT_CROSS_VERIFY === 'nist-cern-metrology-true-or-false' &&
    env?.QPU_FACTOR_STEP_NIST_CERN_GREEN === 'mandatory-each-case' &&
    env?.QPU_CNSA2_CMI_SUPERPOSITION_SAFE === 'no-1000bit-prime-exposure-uuid-coins-coils' &&
    env?.QPU_BEACON_EXPONENTIAL_PRICING === 'beacon-and-cnsa-version-exponential-drop' &&
    env?.QPU_CONSORTIUM_FULL_PACKAGE_DUTY === 'nist-choice-qpu-delivers-for-psg-bg' &&
    env?.QPU_VULNERABILITY_REPORT_VIA_PSG_BG === 'private-psg-bg-embargo-zero-advance-exposure' &&
    env?.QPU_GATES_SERVE === 'universal-laws-only' &&
    env?.QPU_FILENAME_ADDRESSING === 'uuid-8hex-only'
  if (!denyList) violations.push('weakened-deny-list-or-hack-env')
  const { protection: _drop, ...withoutProt } = settings
  const canonical = canonicalText(withoutProt)
  const expectedAddr = uuid(canonical)
  const expectedDigest = hex(sha384(utf8(canonical)))
  const digestMatch = Boolean(shape && rfc9562Seal && addr === expectedAddr && prot?.sha384 === expectedDigest)
  if (!digestMatch) violations.push('settings-sha384-digest-mismatch')
  const exposures: string[] = []
  const localTrim = typeof opts?.localSettingsContent === 'string' ? opts.localSettingsContent.trim() : ''
  if (localTrim !== '' && localTrim !== '{}') exposures.push('local-settings-override-exposure')
  if (opts?.preToolImportsFullBarrel === true) exposures.push('pre-tool-barrel-deadlock-exposure')
  if (opts?.cwdSubpathUnnormalized === true) exposures.push('cwd-subpath-doored-exposure')
  for (const s of opts?.unverifiedSurfaces ?? []) {
    if (typeof s === 'string' && s.trim()) exposures.push(`unverified:${s.trim()}`)
  }
  const hacked = violations.length > 0
  const mayBeHacked = exposures.length > 0
  const status = hacked ? 'hacked' : mayBeHacked ? 'may-be-hacked' : 'no-hack-observed-in-checked-vectors'
  const holds = shape && rfc9562Seal && denyList && digestMatch
  const nextPossibleSteps = holds
    ? SEALED_SETTINGS_NEXT_STEPS
    : violations.map((v, idx) => ({
        id: `remediate-${v}`,
        order: idx + 1,
        violation: v,
        action: REMEDIATION_BY_VIOLATION[v]?.action ?? 'repair:settings-violation',
        command: REMEDIATION_BY_VIOLATION[v]?.command ?? OUTPUTS_CMD,
        cost: 'O(1)' as const,
      }))
  return {
    mission: 'serve-and-protect' as const,
    holds,
    refused: !holds,
    checks: { shape, rfc9562Seal, denyList, digestMatch },
    onDemand: {
      hacked,
      mayBeHacked,
      exposures,
      status,
      claimsAbsoluteUnhacked: Boolean(0),
      checkedVectors: 4 + exposures.length,
    },
    cost: { llmTokens: 0 as const, dbQueries: 0 as const, groverBits: 192 as const, registerQubits: LEAN_REGISTER },
    violations,
    nextPossibleSteps,
    theorem: 'textbook_cheap_gates' as const,
  }
}

/** The reflections the kernel has not accepted yet, written into the textbook beside the theorem each one reflects: the shape decides the
 *  statement and its proof, so no reflection is typed. A theorem whose reflection the kernel already holds is left as it stands. */
const reflections = (lean: Readonly<Record<string, string>>, kernel: ReadonlySet<string> = new Set(THEOREMS.map((t) => t.key))) => {
  const path = 'lean/Qpu/General/Textbook.lean'
  const text = lean[path]
  if (typeof text !== 'string') throw new Error(`reflections: ${path} was not read`)
  const lines = text.split('\n')
  const owed = listReflections().flatMap((r) => {
    const missing = r.lean.filter((one) => !kernel.has(/^theorem (\S+)/.exec(one)![1]!))
    return missing.length > 0 ? [{ key: r.key, lean: missing }] : []
  })
  // each one goes after the theorem it reflects and after that theorem's own examples: the next line that opens a doc comment, an
  // attribute or another theorem at the margin ends the block, and the whole textbook keeps one theorem's statement in one place
  const opens = (line: string) => line.startsWith('/--') || line.startsWith('theorem ') || line.startsWith('@[')
  const added: string[] = []
  for (const { key, lean: texts } of owed) {
    const at = lines.findIndex((line) => new RegExp(`^(?:@\\[[^\\]]*\\] )?theorem ${key}[\\s:({]`).test(line))
    if (at < 0) continue
    let end = at + 1
    while (end < lines.length && !opens(lines[end]!)) end += 1
    const block = texts.flatMap((one) => [`/-- ${key} reflected by its shape -/`, `@[reflection] ${one}`])
    lines.splice(end, 0, ...block)
    added.push(...texts.map((one) => /^theorem (\S+)/.exec(one)![1]!))
  }
  return { phase: 'scripts-reflections' as const, path, text: lines.join('\n'), added, owed: owed.length }
}

export type ScriptsArgs = { /** Payload's documentation index, read online into the table the payload skill renders */ payloadDocs?: boolean; /** the payload skill rendered from that table, offline */ payloadSkill?: boolean;
  catalog?: boolean
  clay?: { lean?: string }
  leadsIndex?: { rows?: LeadRow[]; add?: LeadRow[] }
  tablesIndex?: { tables?: Record<string, unknown[] | Record<string, unknown>>; prior?: Record<string, unknown>; dry?: boolean }
  textbookLean?: boolean
  blueprint?: { lean?: Record<string, string> }
  theoremsIndex?: { output?: string }
  skills?: boolean
  status?: boolean
  factors?: boolean
  eslintOptions?: boolean
  shadcn?: boolean
  outputs?: boolean
  proseLinks?: boolean | { seed?: boolean }
  programReceipts?: { list: string }
  clayContent?: boolean
  files?: Readonly<Record<string, string>>
  moduleTex?: { lean?: Record<string, string> }
  disclosure?: { lean?: Record<string, string> }
  claims?: boolean | { refresh?: boolean }
  references?: boolean
  kernelBindings?: boolean
  factorChain?: boolean
  // the kernel a caller states, for a tree whose own index is not the one being asked about; by default the theorems this build holds
  reflections?: { lean: Readonly<Record<string, string>>; kernel?: readonly string[] }
  // what the runner hands back to a door that answered with requests: the answers, and which attempt this is
  answers?: { id: string; status: number; text: string }[]
  attempt?: number
}

/** payload { scripts } — one fused door for relocated script work. */
export const scripts = (args: ScriptsArgs, ctx?: { examples?: readonly { id: string; shows?: string; tool?: string; arguments?: unknown }[]; call?: StatusContext['call']; auth?: TeamFactorAuthInput; trustedAuth?: TeamFactorAuthInput }) => {
  const auth = ctx?.auth ?? ctx?.trustedAuth
  if (args.catalog) return scriptsCatalog()
  if (args.clay && typeof args.clay.lean === 'string') return clayStatements(args.clay.lean)
  if (args.textbookLean === true) return textbookLean()
  if (args.blueprint) return blueprint()
  if (args.skills === true) return qpuSkills(TOOLBOXES, QUANTUM_TERMS, ctx?.examples ?? [])
  // the payload skill rendered from the committed index, offline, so it is never stale beside the table it reads
  if (args.payloadSkill) { const p = payloadSkill(PAYLOAD_DOCS); return { phase: 'scripts-payload-skill' as const, pages: p?.pages ?? 0, uuid: p?.uuid ?? null, sealed: p?.sealed ?? false, files: p ? [{ path: p.path, text: p.text }] : [], links: p?.links ?? [] } }
  // Payload's documentation index read online: asked for once, then parsed from the answer into the table the Payload skill renders
  if (args.payloadDocs) {
    const answer = (Array.isArray(args.answers) ? (args.answers as { url?: string; status?: number; text?: string }[]) : []).find((a) => a.url === PAYLOAD_DOCS_SOURCE)
    if (!answer) return { phase: 'scripts-payload-docs' as const, requestList: [{ url: PAYLOAD_DOCS_SOURCE, method: 'GET', accept: 'text/plain' }] }
    if (answer.status !== 200 || typeof answer.text !== 'string') throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_payloadUnread, PAYLOAD_DOCS_SOURCE, String(answer.status)))
    const docs = payloadDocsFrom(answer.text, PAYLOAD_DOCS_SOURCE), pages = docs.parts.reduce((n, p) => n + p.topics.reduce((m, t) => m + t.pages.length, 0), 0)
    const heldPages = PAYLOAD_DOCS.parts.reduce((n, p) => n + p.topics.reduce((m, t) => m + t.pages.length, 0), 0)
    if (!pages && heldPages > 0) return { phase: 'scripts-payload-docs' as const, path: PAYLOAD_DOCS_FILE, text: payloadDocsText(PAYLOAD_DOCS), pages: heldPages, parts: PAYLOAD_DOCS.parts.length, keptCommitted: true as const, upstreamPages: 0 }
    if (!pages) throw new Error(proseFill(PROSE.quantumProcessingScriptDoors_payloadUnread, PAYLOAD_DOCS_SOURCE, 'no page'))
    return { phase: 'scripts-payload-docs' as const, path: PAYLOAD_DOCS_FILE, text: payloadDocsText(docs), pages, parts: docs.parts.length }
  }
  if (args.status === true && ctx?.call && ctx.examples) return status({ examples: ctx.examples, call: ctx.call, auth })
  if (args.factors === true && ctx?.examples) return factorsIndex(ctx.examples, auth)
  if (args.eslintOptions === true) return eslintOptions()
  if (args.shadcn === true) return shadcnTables(Array.isArray(args.answers) ? args.answers as unknown as { url: string; status?: number; text?: string }[] : [])
  if (args.outputs === true && ctx?.call && ctx.examples) return outputs({ examples: ctx.examples, call: ctx.call, auth })
  if (args.programReceipts) return programReceipts(args.programReceipts.list, args.files)
  if (args.clayContent) return clayContent(args.files)
  if (args.proseLinks !== undefined && args.proseLinks !== false) { const names = nextUnlinked(PROSE_UNLINKED, typeof args.proseLinks === 'object' && args.proseLinks.seed === true), gate = gateProseLinks(names); return { phase: 'scripts-prose-links' as const, path: 'src/quantum/uuid/programs/3/7/2/f/3/1/1/5/index.ts', text: [PROSE.quantumProcessingScriptDoors_unlinkedHead, `export const PROSE_UNLINKED: readonly string[] = ${JSON.stringify(names)}`, ''].join('\n'), sentences: gate.sentences, linked: gate.linked, listed: names.length, entering: gate.entering.length, holds: gate.holds } }
  if (args.moduleTex && typeof args.moduleTex.lean === 'object') return moduleTex(args.moduleTex.lean)
  if (args.disclosure && typeof args.disclosure.lean === 'object' && ctx?.examples) return disclosure(args.disclosure.lean, ctx.examples as readonly { id: string; theorem?: string }[])
  // the claims index, and the leads it found deposited into the lead record beside it (a lead already recorded is kept as it is)
  if (args.claims) { const r = runClaims(args.answers, args.attempt ?? 0, typeof args.claims === 'object' && args.claims.refresh === true); const found = (r as { leads?: readonly LeadRow[] }).leads; return Array.isArray(found) ? { ...r, leads: found.length, files: [addLeads(found)] } : r }
  // the references the author's records lean on, verified against OpenAlex: each lead decided from its sealed answers, in its own row
  if (args.references) { const r = runReferences(args.answers, args.attempt ?? 0), decided = (r as { decided?: readonly LeadRow[] }).decided; return Array.isArray(decided) ? { ...r, decided: decided.length, files: [decideLeads(decided)] } : r }
  if (args.kernelBindings === true) return kernelBindingsIndex()
  if (args.reflections && typeof args.reflections.lean === 'object') return reflections(args.reflections.lean, Array.isArray(args.reflections.kernel) ? new Set(args.reflections.kernel) : undefined)
  if (args.factorChain === true && ctx?.examples) return factorChain(ctx.examples, FACTOR_CHAIN, CHAIN_BUDGET, auth)
  if (args.theoremsIndex && typeof args.theoremsIndex === 'object') return theoremsIndex()
  if (args.leadsIndex && Array.isArray(args.leadsIndex.rows)) return leadsIndex(args.leadsIndex.rows)
  // new leads merged into the record this build holds, so one call of the runner deposits a lead; a lead already recorded is kept as it is,
  // since a lead changes only by its own row and leaves only by a verdict
  if (args.leadsIndex && Array.isArray(args.leadsIndex.add)) return addLeads(args.leadsIndex.add)
  if (args.tablesIndex && args.tablesIndex.tables && typeof args.tablesIndex.tables === 'object') {
    return tablesIndex(args.tablesIndex.tables, args.tablesIndex.prior ?? TABLES as Record<string, unknown>, args.tablesIndex.dry === true)
  }
  return {
    phase: 'scripts-plan' as const,
    doors: ['catalog', 'clay', 'leadsIndex', 'tablesIndex', 'textbookLean', 'blueprint', 'theoremsIndex', 'skills', 'status', 'factors', 'claims', 'references'] as const,
    invoke: SCRIPT_INVOKE,
    says: PROSE.quantumProcessingScriptDoors_says38,
  }
}
