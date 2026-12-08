// Writes the one text (scripts/oneText.ts) everywhere it is read from the repository: the README, the npm package's README, CITATION.cff, the
// receipt the MCP server welcomes every client with (receipt-index.ts) and the record Zenodo archives with every release, whose description is the release note. Zenodo's GitHub integration reads .zenodo.json at
// the tagged commit, so the record a version carries is the build that version is; the site writes the same text as its home page.
// Each copy ends with the hardware receipt of the build that wrote it, which differs from machine to machine. With --check nothing is
// written and nothing is ignored: every copy is rendered again with the committed device receipt and must equal the committed copy byte for
// byte, and the device receipt must verify by its own seal, so the public reads a build every part of which is recomputed or verified.
// A machine that does not hold the signer's seed writes with the committed device receipt too: it cannot sign the receipt of its own
// hardware, and an unsigned one is never written, so on a tree nothing else changed in it writes nothing.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { PROSE } from '../src/quantum/uuid/programs/5/9/e/4/9/1/a/4/index.ts'
import { TOOLBOXES, call } from '../src/quantum/uuid/programs/3/8/5/9/0/2/0/f/index.ts'
import { LICENSE, PRECEDENCE } from '../src/quantum/uuid/programs/a/f/3/d/e/a/5/f/index.ts'
import { RELEASE_REPOSITORY, UNIT_CONCEPT_DOI } from '../src/quantum/uuid/programs/6/6/5/9/1/f/5/8/index.ts'
import { HARDWARE_MARK, above, claimed, deviceVerifies, hardware, htmlWithDevice, pageWithDevice, pkg, receipt, receipts, title, verified } from './oneText.ts'
import { RECEIPT, RECEIPTS, RECEIPT_DEVICE } from '../src/quantum/uuid/programs/2/b/c/0/d/1/3/d/index.ts'
import { attestReceipt, measureDevice, observeDevice, receiptAttested, receiptEvidence, receiptSigned, receiptVerification, signReceipt } from '../src/quantum/uuid/programs/f/1/d/1/3/a/e/6/index.ts'
import { receiptBody } from '../src/quantum/uuid/programs/c/6/6/e/6/f/2/6/index.ts'
import type { Json } from '../src/quantum/uuid/programs/c/6/6/e/6/f/2/6/index.ts'
import { CLAIMS } from '../src/quantum/uuid/programs/7/2/b/f/9/7/c/c/index.ts'

// the literature OpenAlex matched to the theorems, each work once, from the committed claims search
const literature = [...new Map(CLAIMS.flatMap((c) => c.candidates).filter((w) => w.doi).map((w) => [w.doi, w] as const)).values()].sort((a, b) => a.doi.localeCompare(b.doi))

// the seed of the receipt signer's key, kept by the author outside the tree: a machine that holds it signs every receipt, one that does not
// carries the signatures already committed, each verified under the pinned key, so a check reproduces the copies without the seed
const seedFile = process.env.QPU_RECEIPT_SEED_FILE ?? join(homedir(), '.qpu', 'receipt-signing.seed')
const seed = existsSync(seedFile) ? readFileSync(seedFile, 'utf8').trim() : null
const committedSignatures = [RECEIPT, ...RECEIPTS, RECEIPT_DEVICE].map((r) => (r as Json).signature).filter((s) => s !== undefined)
const committedAttestations = [RECEIPT, ...RECEIPTS, RECEIPT_DEVICE].map((r) => (r as Json).attestation).filter((a) => a !== undefined)
// a receipt as the tree holds it: measured by the device that issued it, recorded by the step and commit that wrote it, and signed
const evidentOf = (device: Json) => {
  const facts = receiptBody(device.additionalProperty) as Record<string, unknown>, measurement = measureDevice({ uuid: deviceVerifies(device).uuid, facts }), observation = observeDevice({ uuid: deviceVerifies(device).uuid, facts })
  const record = { record: `next doi:gen ${String(facts.head ?? facts.at)}` }
  // what NIST and CERN publish, verified once by the attest door and carried by every receipt
  const verified = receiptVerification((name, args) => call(name, args).result?.structuredContent), verification = verified as unknown as Json
  // the verified quantum clock's pulse as every receipt's time-stamp token: its output is unpredictable before its instant, so a receipt that
  // carries it cannot precede that instant (ISO/IEC 18014-1, Iso.not_before); a clock that does not verify gives no token, and the element stays owed
  const clock = verified.nist.clock, timestamp: Json | undefined = clock.holds ? { authority: clock.authority, token: clock.outputValue, notBefore: clock.instant, uri: clock.uri } : undefined
  return (r: Json): Json => {
    const carried: Json = { ...r, measurement, observation, process: record, verification, ...(timestamp ? { timestamp } : {}) }
    const signature = seed ? signReceipt(carried, seed) : committedSignatures.find((s) => receiptSigned({ ...carried, signature: s }))
    const signed: Json = signature ? { ...carried, signature } : carried
    // attested only once every other element holds (Iso.declared_only_whole): the signer never declares a receipt that does not conform
    if (!receiptEvidence('', signed).elements.every((e) => e.holds || e.element === 'attestation')) return signed
    const attestation = seed ? attestReceipt(signed, seed) : committedAttestations.find((a) => receiptAttested({ ...signed, attestation: a }))
    return attestation ? { ...signed, attestation } : signed
  }
}

// the citation GitHub and Zenodo read (CFF 1.2.0), written from the record .zenodo.json is written from: one title, version, author, licence,
// keyword list and set of identifiers, held once; the release date is the version tag's, stated once the release exists
const citationOf = (record: { title: string; version: string; keywords: string[] }) => {
  const names = LICENSE.author.split(' '), family = names.pop()!, q = (s: string) => JSON.stringify(s)
  // the release date is the date of the version's tag, once the release exists; before then there is none to state
  const released = spawnSync('git', ['log', '-1', '--format=%cs', `refs/tags/v${record.version}`], { encoding: 'utf8' }).stdout.trim()
  return [
    'cff-version: 1.2.0', `message: ${q(PROSE.scriptsDoiRecord_citationMessage)}`, 'type: software',
    `title: ${q(record.title)}`, `version: ${record.version}`, ...(/^\d{4}-\d{2}-\d{2}$/.test(released) ? [`date-released: ${q(released)}`] : []), `doi: ${UNIT_CONCEPT_DOI}`, `url: ${q(new URL(receipt.mcp).origin)}`,
    `repository-code: ${q(`https://github.com/${RELEASE_REPOSITORY}`)}`, `license: ${LICENSE.spdx}`, `license-url: ${q(`${LICENSE.deed}legalcode`)}`,
    'authors:', `  - family-names: ${family}`, `    given-names: ${names.join(' ')}`, `    orcid: ${q(LICENSE.orcid)}`,
    'keywords:', ...record.keywords.map((k) => `  - ${k}`),
    'identifiers:', `  - type: doi`, `    value: ${UNIT_CONCEPT_DOI}`, `    description: ${q(PROSE.scriptsDoiRecord_citationConcept)}`,
    ...PRECEDENCE.filter((p) => p.doi !== UNIT_CONCEPT_DOI).flatMap((p) => ['  - type: doi', `    value: ${p.doi}`, `    description: ${q(PROSE.scriptsDoiRecord_citationPrecedence)}`]),
    '',
  ].join('\n')
}

// every copy with a device receipt below its mark: this build's when writing, the committed one when checking
const copiesOf = (device: Json): readonly [string, string][] => {
  const { uuid: deviceUuid, sha256: deviceSha256 } = deviceVerifies(device), evident = evidentOf(device)
  const record = {
    title,
    version: pkg.version,
    upload_type: 'software',
    access_right: 'open',
    license: LICENSE.spdx.toLowerCase(),
    creators: [{ name: LICENSE.author, orcid: LICENSE.orcid.slice(LICENSE.orcid.lastIndexOf('/') + 1) }],
    description: htmlWithDevice(device),
    // the build receipt that generated this release, line by line, and the device that minted it after the hardware mark
    notes: [
      `receipt ${receipt.uuid}`, `sha256 ${receipt.sha256}`, `merge ${receipt.merge.uuid}`, `root ${receipt.merge.root}`, `rfc ${receipt.merge.rfc}`,
      ...receipt.parts.map((p) => `part ${p.kind} ${p.uuid}`), `verify ${JSON.stringify({ uuid: receipt.uuid, content: 'text' })}`, `mcp ${receipt.mcp}`,
      // every theorem the author claims, its precedence holding: the theorem, the dated record it rests on, and its date
      ...claimed.map((c) => { const p = c.precedence as { record?: string; date?: string }; return `claim ${c.theorem} ${p.record ?? ''} ${p.date ?? ''}` }),
      HARDWARE_MARK, `hardware ${deviceUuid}`, `hardware.sha256 ${deviceSha256}`,
    ].join('\n'),
    // what a search for the work asks for, then the toolboxes it is served by
    keywords: ['lean4', 'formal-verification', 'theorem-proving', 'mcp', 'model-context-protocol', 'sha-3', 'post-quantum-cryptography', 'uuid', ...TOOLBOXES.map((b) => b.name)],
    related_identifiers: [
      { identifier: `urn:uuid:${receipt.uuid}`, relation: 'isIdenticalTo', scheme: 'urn' },
      { identifier: UNIT_CONCEPT_DOI, relation: 'isVersionOf', scheme: 'doi' },
      ...PRECEDENCE.filter((p) => p.doi !== UNIT_CONCEPT_DOI).map((p) => ({ identifier: p.doi, relation: 'references', scheme: 'doi' })),
      { identifier: `https://github.com/${RELEASE_REPOSITORY}`, relation: 'isSupplementTo', scheme: 'url' },
      // the literature OpenAlex matched to the theorems by meaning: works the record is compared with, referenced (DataCite References),
      // not cited, since no theorem's literature is recognised as its source
      ...literature.map((w) => ({ identifier: w.doi, relation: 'references', scheme: 'doi', resource_type: 'publication' })),
    ],
    // the same works as ISO 690 references: the author's dated records first, whose dates are the precedence, then the matched literature
    references: [
      ...PRECEDENCE.map((p) => `${LICENSE.author} (${p.year}). ${p.title}. Zenodo. https://doi.org/${p.doi}`),
      ...literature.map((w) => `${w.title} (${w.date.slice(0, 4)}). https://doi.org/${w.doi}`),
    ],
    language: 'eng',
  }
  // the receipt as the server reads it at run time, so initialize welcomes every client with the same receipt and serves the text it addresses
  const runtime = [
    `// ${PROSE.scriptsDoiRecord_generated}`,
    `/** ${PROSE.scriptsDoiRecord_receiptDoc} */`,
    `export const RECEIPT = ${JSON.stringify(evident({ uuid: receipt.uuid, sha256: receipt.sha256, title, version: pkg.version, mcp: receipt.mcp, merge: receipt.merge, parts: receipt.parts }))} as const`,
    `/** ${PROSE.scriptsDoiRecord_textDoc} */`,
    `export const RECEIPT_TEXT: string = ${JSON.stringify(above)}`,
    `export const RECEIPTS: readonly Record<string, unknown>[] = ${JSON.stringify(receipts.map(evident))}`,
    `// ${HARDWARE_MARK}`,
    `export const RECEIPT_DEVICE: Record<string, unknown> = ${JSON.stringify(evident(device))}`,
    '',
  ].join('\n')
  return [
    ['src/quantum/uuid/programs/2/b/c/0/d/1/3/d/index.ts', runtime],
    ['.zenodo.json', JSON.stringify(record, null, 2) + '\n'],
    ['CITATION.cff', citationOf(record)],
    ['README.md', pageWithDevice(device)],
    ['src/quantum/README.md', pageWithDevice(device)],
  ]
}

const check = process.argv.includes('--check')
const committedDevice = RECEIPT_DEVICE as Json, sealed = deviceVerifies(committedDevice)
// the device receipt the copies carry: this build's own where the seed signs it, the committed one on a check and on a machine without the seed
const carried = check || !seed
let drift = check && !sealed.holds ? 1 : 0
for (const [path, text] of copiesOf(carried ? committedDevice : hardware.jsonLd)) {
  let committed = ''
  try { committed = readFileSync(path, 'utf8') } catch { committed = '' }
  const agrees = committed === text
  if (!check && committed !== text) writeFileSync(path, text)
  if (check && !agrees) drift += 1
  console.log(JSON.stringify({ check, agrees, written: !check && committed !== text, path }))
}
console.log(JSON.stringify({ receipt: receipt.uuid, merge: receipt.merge.uuid, parts: receipt.parts.length, verified: verified.length, hardware: carried ? sealed.uuid : hardware.uuid, sealed: sealed.holds }))
if (drift > 0) {
  console.error(PROSE.scriptsDoiRecord_s2)
  process.exit(1)
}
