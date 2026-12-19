// Black-box acceptance tests for the Milestone M4 collaboration layer: fused RBAC search-chat, hardened Lexical AST, CRDT multiplayer, and referrer-authorized redirects.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildLexicalEditorState,
  buildLexicalLinkNode,
  classifyLink,
  createAuthorizedRedirectShare,
  createFusedSearchIndex,
  createPayloadTagCache,
  extractLexicalRelations,
  lexicalToHtml,
  lexicalToMarkdown,
  lexicalToPlaintext,
  mergeCollabMultiplayerEdit,
  buildThoughtProduct,
  createAndSaveThoughtProduct,
  saveThoughtsAsProducts,
  verifyThoughtProduct10DNist,
  normalizeInternalLexicalLinks,
  normalizeLexicalEditorState,
  buildCnsaComplianceStamp,
  buildLexicalMonographDocument,
  buildLexicalMonographOgBlock,
  buildLexicalRelationsOgBlock,
  detectAndCacheChatVulnerabilityFixes,
  getCachedChatVulnerabilityFixes,
  trackAllWitnessPerspectives,
  queryFusedPayloadSearch,
  resolveAuthorizedRedirectShare,
  revokeAuthorizedRedirectShare,
  runFusedQpuSelfChat,
  validateLexicalEditorState,
} from './index.ts'
import {
  createPayloadSearchIndex,
  mergeMultiplayerEdit,
  queryPayloadSearch,
  runQpuSelfChat,
} from '../index.ts'
import {
  createQfsInMemoryStore,
  issueInternalKernelToken,
  runQpuPayloadOperation,
  verifyQfsStoreIntegrity,
} from '../runtime/index.ts'
import { seconds, stamp } from '../../../clock/index.ts'
import { admitHandle, computeHexbitRaidHarmonicSuperposition, verifyHexbitRaidStripe } from '../../../8/9/f/f/0/b/a/3/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: fused Payload search and QPU self-chat enforce Where, tenant, draft, and private RBAC while coordinating cache hits, theorem roles, and Lexical AST output. */
test('fused Payload search and QPU self-chat enforce Where, tenant, draft, and private RBAC while coordinating cache hits, theorem roles, and Lexical AST output', () => {
  assert.equal(createPayloadSearchIndex, createFusedSearchIndex)

  const idx = createFusedSearchIndex()
  idx.syncDoc('products', {
    id: 'pub-a',
    title: 'Advantage Lattice Public',
    slug: 'advantage-lattice-public',
    module: 'Qpu.General.Advantage',
    theoremKey: 'Advantage.advantage_unbounded',
    tenant: 'tenant-a',
    _status: 'published',
    excerpt: 'Public theorem entry for tenant A',
  })
  idx.syncDoc('products', {
    id: 'draft-a',
    title: 'Advantage Secret Draft',
    slug: 'advantage-secret-draft',
    module: 'Qpu.General.Advantage',
    theoremKey: 'Advantage.two_pow_le_space',
    tenant: 'tenant-a',
    _status: 'draft',
    excerpt: 'Unpublished draft note',
  })
  idx.syncDoc('products', {
    id: 'priv-a',
    title: 'Advantage Private Note',
    slug: 'advantage-private-note',
    module: 'Qpu.General.Advantage',
    tenant: 'tenant-a',
    _status: 'published',
    private: true,
    owner: 'u-alice',
    excerpt: 'Owner-only private note',
  })
  idx.syncDoc('products', {
    id: 'pub-b',
    title: 'Advantage Tenant B Public',
    slug: 'advantage-tenant-b-public',
    module: 'Qpu.Verify.Uuid',
    tenant: 'tenant-b',
    _status: 'published',
    excerpt: 'Tenant B public record',
  })
  idx.syncDoc('users', {
    id: 'u-bob',
    title: 'Advantage User Bob',
    slug: 'advantage-user-bob',
    tenant: 'tenant-a',
    _status: 'published',
    owner: 'u-bob',
  })

  const guestMiss = queryFusedPayloadSearch({
    index: idx,
    q: 'advantage',
    user: { id: 'g1', role: 'guest-reader', tenant: 'tenant-a' },
    context: { tenant: 'tenant-a' },
    clientInput: { nowMs: 1, nowSeconds: 1 },
  })
  assert.equal(guestMiss.cache, 'MISS')
  assert.equal(guestMiss.docs.length, 1)
  assert.equal(guestMiss.docs[0]?.doc.value, 'pub-a')
  assert.deepEqual(guestMiss.rejectedClockOverrides, ['nowMs', 'nowSeconds'])

  const guestHit = queryFusedPayloadSearch({
    index: idx,
    q: 'advantage',
    user: { id: 'g1', role: 'guest-reader', tenant: 'tenant-a' },
    context: { tenant: 'tenant-a' },
  })
  assert.equal(guestHit.cache, 'HIT')

  const tenantBGuest = queryFusedPayloadSearch({
    index: idx,
    q: 'advantage',
    user: { id: 'g2', role: 'guest-reader', tenant: 'tenant-b' },
    context: { tenant: 'tenant-b' },
  })
  assert.equal(tenantBGuest.cache, 'MISS')
  assert.deepEqual(tenantBGuest.docs.map((d) => d.doc.value), ['pub-b'])

  const editorRes = queryFusedPayloadSearch({
    index: idx,
    q: 'advantage',
    user: { id: 'ed-1', role: 'editor', tenant: 'tenant-a' },
    context: { tenant: 'tenant-a' },
  })
  assert.deepEqual(editorRes.docs.map((d) => d.doc.value).sort(), ['draft-a', 'pub-a'])

  const ownerWhereRes = queryFusedPayloadSearch({
    index: idx,
    q: 'advantage',
    where: { private: { equals: true } },
    user: { id: 'u-alice', role: 'viewer', tenant: 'tenant-a' },
    context: { tenant: 'tenant-a' },
  })
  assert.deepEqual(ownerWhereRes.docs.map((d) => d.doc.value), ['priv-a'])

  const defaultSearch = queryPayloadSearch({ q: 'fips', limit: 3 })
  assert.ok(defaultSearch.docs.length >= 1)

  const chat = runFusedQpuSelfChat({
    prompt: 'Advantage.advantage_unbounded',
    turns: 3,
    user: { id: 'g1', role: 'guest-reader', tenant: 'tenant-a' },
    context: { tenant: 'tenant-a' },
    clientInput: { nowMs: 5, issuedAt: 5 },
  })
  assert.equal(chat.turnsCount, 3)
  assert.equal(chat.holds, true)
  assert.equal(chat.auditChainIntact, true)
  assert.ok(chat.matchedTeamRoles.length >= 1)
  assert.deepEqual(chat.rejectedClockOverrides, ['nowMs', 'issuedAt'])
  for (const turn of chat.turns) {
    assert.ok(turn.teamRole)
    assert.ok(turn.abilityTier)
    assert.ok(turn.allowedModules.length >= 1)
    assert.equal(validateLexicalEditorState(turn.lexicalAst).valid, true)
    assert.ok(turn.html.includes('<'))
    assert.ok(turn.markdown.length > 0)
    assert.ok(turn.plaintext.length > 0)
  }
  assert.equal(validateLexicalEditorState(chat.transcriptLexical).valid, true)
  assert.equal(runQpuSelfChat({ prompt: 'fips 203', turns: 3 }).holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: hardened Lexical AST builders and converters support nested lists, multi-line quotes, fenced code containing backticks, escape multi-hit XSS in plaintext/HTML, and block HTML-entity-obfuscated link schemes. */
test('hardened Lexical AST builders and converters support nested lists, multi-line quotes, fenced code containing backticks, escape multi-hit XSS in plaintext/HTML, and block HTML-entity-obfuscated link schemes', () => {
  const ast = buildLexicalEditorState([
    { type: 'heading', tag: 'h1', children: [{ type: 'text', text: 'QPU <Spec> & "Proof"', format: 1 }] },
    {
      type: 'paragraph',
      children: [
        { type: 'text', text: 'See ', format: 0 },
        { type: 'theorem', theoremKey: 'Advantage.advantage_unbounded', module: 'Qpu.General.Advantage' },
        { type: 'text', text: ' and ', format: 0 },
        buildLexicalLinkNode('NIST [PQC]', 'https://www.nist.gov/pqc'),
        { type: 'text', text: ' or ', format: 0 },
        buildLexicalLinkNode('Internal', 'https://qpu.uuidna.com/catalog/fips-203'),
      ],
    },
    {
      type: 'list',
      listType: 'check',
      children: [
        {
          type: 'listitem',
          checked: true,
          children: [
            { type: 'text', text: 'Verified', format: 2 },
            {
              type: 'list',
              listType: 'bullet',
              children: [{ type: 'listitem', children: [{ type: 'text', text: 'Sub-item', format: 0 }] }],
            },
          ],
        },
      ],
    },
    { type: 'quote', children: [{ type: 'text', text: 'Line one\nLine two', format: 0 }] },
    { type: 'code', language: 'markdown', children: [{ type: 'text', text: '```ts\nconst ok = true\n```', format: 0 }] },
    { type: 'relationship', relationTo: 'products', value: 'Advantage.advantage_unbounded' },
    { type: 'paragraph', children: [{ type: 'text', text: '<script>a</script> and <script>b</script> javascript:bad', format: 0 }] },
  ])

  const val = validateLexicalEditorState(ast)
  assert.equal(val.valid, true)
  assert.ok(val.nodeCount >= 10)
  assert.equal(validateLexicalEditorState(normalizeLexicalEditorState(ast)).valid, true)

  const rels = extractLexicalRelations(ast)
  assert.ok(rels.some((r) => r.nodeType === 'theorem' && r.value === 'Advantage.advantage_unbounded'))
  assert.ok(rels.some((r) => r.nodeType === 'link' && r.external && r.url === 'https://www.nist.gov/pqc'))
  assert.ok(rels.some((r) => r.nodeType === 'link' && !r.external && r.url === '/catalog/fips-203'))

  const html = lexicalToHtml(ast)
  assert.ok(html.includes('&lt;Spec&gt; &amp; &quot;Proof&quot;'))
  assert.ok(html.includes('rel="noopener noreferrer"'))
  assert.ok(html.includes('<pre><code class="language-markdown">'))

  const md = lexicalToMarkdown(ast)
  assert.ok(md.includes('# **QPU <Spec> & "Proof"**'))
  assert.ok(md.includes('[NIST \\[PQC\\]](https://www.nist.gov/pqc)'))
  assert.ok(md.includes('- [x] *Verified*'))
  assert.ok(md.includes('  - Sub-item'))
  assert.ok(md.includes('> Line one\n> Line two'))
  assert.ok(md.includes('````markdown\n```ts\nconst ok = true\n```\n````'))

  const ogBundle = buildLexicalMonographDocument({
    theoremKey: 'Advantage.advantage_unbounded',
    module: 'Qpu.General.Advantage',
    productId: '0195b6a0-0000-7000-8000-000000000001',
    statement: 'Quantum advantage is unbounded over 122 free qubits.',
    categoryLabel: 'Advantage',
    qubits: 122,
    lakeModules: ['Qpu.General.Advantage', 'Qpu.Verify.Uuid'],
    related: [
      {
        relation: 'requires',
        theoremKey: 'Qpu.Verify.Uuid.free_is_122',
        productId: '0195b6a0-0000-7000-8000-000000000002',
        module: 'Qpu.Verify.Uuid',
        url: '/catalog/0195b6a0-0000-7000-8000-000000000002',
        ogImage: 'https://qpu.uuidna.com/api/globals/catalog?view=og&format=svg&uuid=0195b6a0-0000-7000-8000-000000000002',
        qubits: 122,
      },
    ],
  })
  assert.equal(ogBundle.validation.valid, true)
  assert.equal(ogBundle.perspectives.length, 14)
  assert.ok(ogBundle.perspectives.every((p) => p.sealed && p.exact))
  assert.equal(ogBundle.cnsa.compliant, true)
  assert.equal(ogBundle.cnsa.sha384Digest.length, 96)
  assert.ok(ogBundle.html.includes('data-block="monograph-og"'))
  assert.ok(ogBundle.html.includes('data-block="relations-og"'))
  assert.ok(ogBundle.html.includes('data-cnsa-compliant="true"'))
  assert.ok(ogBundle.markdown.includes('Monograph OG:'))
  assert.ok(ogBundle.markdown.includes('Relations OG'))
  assert.ok(ogBundle.plaintext.includes('Advantage.advantage_unbounded'))
  assert.equal(ogBundle.relations.filter((r) => !r.external).length >= 16, true)
  assert.equal(ogBundle.relations.filter((r) => r.external).length, 0)

  const searchRes = queryFusedPayloadSearch({ q: 'fips', limit: 3 })
  assert.equal(searchRes.holds, true)
  assert.equal(searchRes.cnsaCompliance.compliant, true)
  assert.ok(searchRes.ogBlocksSummary.docsWithOgBlocks >= 1)
  assert.equal(searchRes.docs[0]?.ogBlocks.perspectivesCount, 14)
  assert.equal(searchRes.docs[0]?.ogBlocks.cnsa.compliant, true)

  const chatRes = runFusedQpuSelfChat({ prompt: 'audit rsa-2048 sha-1 <script>alert(1)</script> on fips 203', turns: 3 })
  assert.equal(chatRes.holds, true)
  assert.equal(chatRes.cnsaCompliance.compliant, true)
  assert.equal(chatRes.ogBlocksCount, 6)
  assert.equal(chatRes.witnessingPerspectivesTracked, 42)
  assert.ok(chatRes.vulnerabilitiesFoundCount >= 2)
  assert.ok(chatRes.cachedProgramFixes.some((f) => f.vulnClass === 'cnsa-downgrade'))
  assert.ok(chatRes.cachedProgramFixes.some((f) => f.vulnClass === 'xss-injection'))
  assert.equal(chatRes.allVulnerabilitiesCachedAsUuidFixes, true)
  assert.ok(chatRes.transcriptHtml.includes('data-block="monograph-og"'))
  assert.ok(chatRes.transcriptHtml.includes('data-block="relations-og"'))
  assert.ok(getCachedChatVulnerabilityFixes().length >= 2)

  const plain = lexicalToPlaintext(ast)
  assert.ok(plain.includes('Advantage.advantage_unbounded'))
  assert.equal(plain.toLowerCase().includes('<script'), false)
  assert.equal(plain.toLowerCase().includes('javascript:'), false)

  const unsafeUrls = [
    'javascript:alert(1)',
    '  JaVaScRiPt:alert(1)',
    '&#106;avascript:alert(1)',
    '&#x6a;avascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'vbscript:msgbox(1)',
    'file:///etc/passwd',
    'blob:https://evil.example/123',
    '//evil.example/steal',
    '%252e%252e/AGENTS.md',
    '../secret.md',
    'http://insecure.example/x',
  ]
  for (const url of unsafeUrls) {
    const cls = classifyLink(url)
    assert.equal(cls.blocked, true, `expected blocked link for ${url}`)
    assert.equal(cls.href, '/', `expected neutralized href for ${url}`)
  }

  const normalizedUnsafe = normalizeInternalLexicalLinks({
    root: {
      type: 'root',
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
      children: [
        {
          type: 'paragraph',
          children: [
            { type: 'link', fields: { url: 'javascript:alert(1)' }, children: [{ type: 'text', text: '<script>x</script>' }] },
          ],
        },
      ],
    },
  })
  const unsafeHtml = lexicalToHtml(normalizedUnsafe)
  const unsafeMd = lexicalToMarkdown(normalizedUnsafe)
  assert.equal(unsafeHtml.toLowerCase().includes('<script>'), false)
  assert.equal(unsafeHtml.toLowerCase().includes('javascript:'), false)
  assert.equal(unsafeMd.toLowerCase().includes('javascript:'), false)

  const badCheck = validateLexicalEditorState({
    root: {
      type: 'root',
      children: [{ type: 'link', fields: { url: 'javascript:alert(1)' }, children: [] }],
    },
  })
  assert.equal(badCheck.valid, false)
  assert.ok(badCheck.errors.some((e) => e.startsWith('unsafe-link-url:')))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: collaborative multiplayer editing enforces Payload access.update, actor anti-spoofing, lock ownership, scalar permutation cursor/base._lamportClock convergence, Lexical CRDT convergence, and Lamport/quantum clock anti-forgery. */
test('collaborative multiplayer editing enforces Payload access.update, actor anti-spoofing, lock ownership, scalar permutation cursor/base._lamportClock convergence, Lexical CRDT convergence, and Lamport/quantum clock anti-forgery', () => {
  const scalarA = mergeMultiplayerEdit({
    docId: 'doc-scalar-1',
    base: { title: 'initial', lockedField: 'keep', summary: 'seeded', _lamportClock: 5 },
    locks: { lockedField: 'u-alice' },
    edits: [
      { actor: 'u-alice', field: 'title', value: 'v1', lamportClock: 6, cursor: 2 },
      { actor: 'u-bob', field: 'title', value: 'v2', lamportClock: 7, cursor: 5 },
      { actor: 'u-alice', field: 'summary', value: 'backdated', lamportClock: 4, cursor: 9 },
      { actor: 'u-bob', field: 'lockedField', value: 'hijack', lamportClock: 8 },
    ],
  })
  const scalarB = mergeMultiplayerEdit({
    docId: 'doc-scalar-1',
    base: { title: 'initial', lockedField: 'keep', summary: 'seeded', _lamportClock: 5 },
    locks: { lockedField: 'u-alice' },
    edits: [
      { actor: 'u-bob', field: 'lockedField', value: 'hijack', lamportClock: 8 },
      { actor: 'u-alice', field: 'summary', value: 'backdated', lamportClock: 4, cursor: 9 },
      { actor: 'u-bob', field: 'title', value: 'v2', lamportClock: 7, cursor: 5 },
      { actor: 'u-alice', field: 'title', value: 'v1', lamportClock: 6, cursor: 2 },
    ],
  })
  assert.equal(scalarA.allowed, true)
  assert.equal(scalarA.merged.title, 'v2')
  assert.equal(scalarA.merged.lockedField, 'keep')
  assert.equal(scalarA.merged.summary, 'seeded')
  assert.deepEqual(scalarA.cursors, scalarB.cursors)
  assert.deepEqual(scalarA.merged, scalarB.merged)
  assert.equal(scalarA.receipt, scalarB.receipt)
  assert.equal(scalarA.rejectedLocks.length, 1)
  assert.equal(scalarA.rejectedLocks[0]?.lockedBy, 'u-alice')
  assert.deepEqual(scalarA.cursors, { 'u-alice': 2, 'u-bob': 5 })
  assert.equal(scalarA.durableObjectRoom, 'do:MAILBOX:doc:doc-scalar-1')

  const opsOrderA = [
    { opId: 'op-1', actor: 'u-alice', lamportClock: 1, type: 'insert_node' as const, nodeId: 'n1', index: 0, node: { type: 'paragraph', children: [{ type: 'text', text: 'First <script>bad</script>' }] } },
    { opId: 'op-2', actor: 'u-bob', lamportClock: 2, type: 'insert_node' as const, nodeId: 'n2', index: 1, node: { type: 'paragraph', children: [{ type: 'text', text: 'Second' }] } },
    { opId: 'op-3', actor: 'u-alice', lamportClock: 3, type: 'set_text' as const, nodeId: 'n1', text: 'Updated First' },
    { opId: 'op-4', actor: 'u-bob', lamportClock: 4, type: 'delete_node' as const, nodeId: 'n2' },
  ]
  const opsOrderB = [opsOrderA[3]!, opsOrderA[1]!, opsOrderA[2]!, opsOrderA[0]!]

  const convA = mergeCollabMultiplayerEdit({
    docId: 'doc-crdt-1',
    base: {},
    richTextOps: opsOrderA,
    proseSanitizer: (doc) => ({ ...doc, sanitized: true }),
  })
  const convB = mergeCollabMultiplayerEdit({
    docId: 'doc-crdt-1',
    base: {},
    richTextOps: opsOrderB,
    proseSanitizer: (doc) => ({ ...doc, sanitized: true }),
  })
  assert.deepEqual(convA.merged, convB.merged)
  assert.equal(convA.receipt, convB.receipt)
  assert.equal(convA.merged.sanitized, true)
  assert.equal(validateLexicalEditorState(convA.merged.content).valid, true)
  assert.equal(lexicalToPlaintext(convA.merged.content as { root: never }), 'Updated First')

  const guestDenied = mergeCollabMultiplayerEdit({
    docId: 'doc-rbac-1',
    collection: 'pages',
    base: { id: 'doc-rbac-1', tenant: 'tenant-a' },
    user: { id: 'g1', role: 'guest-reader', tenant: 'tenant-a' },
    context: { overrideAccess: true, tenant: 'tenant-a' },
    edits: [{ actor: 'g1', field: 'title', value: 'hack', lamportClock: 1 }],
  })
  assert.equal(guestDenied.allowed, false)
  assert.equal(guestDenied.reason, 'rbac-update-denied')

  const systemAllowed = mergeCollabMultiplayerEdit({
    docId: 'doc-sys-1',
    collection: 'pages',
    base: { id: 'doc-sys-1', tenant: 'tenant-a' },
    user: null,
    context: { overrideAccess: true, systemKernelToken: issueInternalKernelToken(), tenant: 'tenant-a' },
    edits: [{ actor: 'kernel', field: 'title', value: 'Kernel Update', lamportClock: 1 }],
  })
  assert.equal(systemAllowed.allowed, true)

  const spoofDenied = mergeCollabMultiplayerEdit({
    docId: 'doc-spoof-1',
    collection: 'pages',
    base: { id: 'doc-spoof-1', tenant: 'tenant-a', title: 'orig' },
    user: { id: 'u-alice', role: 'editor', tenant: 'tenant-a' },
    context: { tenant: 'tenant-a' },
    edits: [{ actor: 'u-bob', field: 'title', value: 'spoofed', lamportClock: 1 }],
    richTextOps: [{ actor: 'u-bob', lamportClock: 2, type: 'set_text', nodeId: 'n1', text: 'spoofed-rt' }],
  })
  assert.equal(spoofDenied.allowed, false)
  assert.equal(spoofDenied.reason, 'actor-spoofing-denied')
  assert.equal(spoofDenied.rejectedActors.length, 2)
  assert.equal(spoofDenied.merged.title, 'orig')

  assert.throws(
    () => mergeCollabMultiplayerEdit({ docId: 'd-nan', base: {}, edits: [{ actor: 'a', field: 't', value: 1, lamportClock: Number.NaN }] }),
    /invalid-lamport-clock/,
  )
  assert.throws(
    () => mergeCollabMultiplayerEdit({ docId: 'd-neg', base: {}, edits: [{ actor: 'a', field: 't', value: 1, lamportClock: -5 }] }),
    /invalid-lamport-clock/,
  )
  assert.throws(
    () => mergeCollabMultiplayerEdit({
      docId: 'd-skew',
      collection: 'pages',
      base: { id: 'd-skew', tenant: 'tenant-a' },
      user: { id: 'u-alice', role: 'editor', tenant: 'tenant-a' },
      context: { tenant: 'tenant-a' },
      serverClock: 10,
      maxSkew: 5,
      edits: [{ actor: 'u-alice', field: 'title', value: 'jump', lamportClock: 99 }],
    }),
    /lamport-clock-skew-exceeded/,
  )

  const trustedMs = 1_750_000_000_000
  const clockChecked = mergeCollabMultiplayerEdit({
    docId: 'd-clk',
    collection: 'pages',
    base: { id: 'd-clk', tenant: 'tenant-a' },
    user: { id: 'u-alice', role: 'editor', tenant: 'tenant-a' },
    context: { tenant: 'tenant-a' },
    serverClock: 10,
    edits: [{ actor: 'u-alice', field: 'title', value: 'ok', lamportClock: 11 }],
    clientInput: { nowMs: 1, nowSeconds: 1 },
    trustedNowMs: trustedMs,
  })
  assert.equal(clockChecked.allowed, true)
  assert.equal(clockChecked.quantumClockMs, trustedMs)
  assert.equal(clockChecked.quantumStamp, stamp(trustedMs))
  assert.deepEqual(clockChecked.rejectedClockOverrides, ['nowMs', 'nowSeconds'])

  // Prototype-pollution keys (__proto__, constructor, prototype) refused in scalar edits and richTextOps without mutating prototypes
  for (const unsafeField of ['__proto__', 'constructor', 'prototype'] as const) {
    const scalarProto = mergeCollabMultiplayerEdit({
      docId: `proto-s-${unsafeField}`,
      collection: 'pages',
      base: { id: 'p-proto', tenant: 'tenant-a' },
      user: { id: 'u-alice', role: 'editor', tenant: 'tenant-a' },
      context: { tenant: 'tenant-a' },
      edits: [{ actor: 'u-alice', field: unsafeField, value: { polluted: true }, lamportClock: 1 }],
    })
    assert.equal(scalarProto.allowed, false)
    assert.equal(scalarProto.reason, 'prototype-pollution-refused')
    assert.equal(Object.getPrototypeOf(scalarProto.merged), Object.prototype)
    assert.equal(({} as { polluted?: unknown }).polluted, undefined)

    const rtProto = mergeCollabMultiplayerEdit({
      docId: `proto-rt-${unsafeField}`,
      collection: 'pages',
      base: { id: 'p-proto-rt', tenant: 'tenant-a' },
      user: { id: 'u-alice', role: 'editor', tenant: 'tenant-a' },
      context: { tenant: 'tenant-a' },
      richTextOps: [{ opId: 'op-proto', actor: 'u-alice', lamportClock: 1, type: 'set_text', field: unsafeField, nodeId: 'n1', text: 'bad' }],
    })
    assert.equal(rtProto.allowed, false)
    assert.equal(rtProto.reason, 'prototype-pollution-refused')
    assert.equal(Object.getPrototypeOf(rtProto.merged), Object.prototype)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: referrer-authorized redirect sharing ignores HTTP Referer headers, enforces missing-share-token, unseeded users Where RBAC, live referrer-recipient intersection, loop/open-redirect blocking, quantum clock TTL, and immediate 403 after revocation. */
test('referrer-authorized redirect sharing ignores HTTP Referer headers, enforces missing-share-token, unseeded users Where RBAC, live referrer-recipient intersection, loop/open-redirect blocking, quantum clock TTL, and immediate 403 after revocation', async () => {
  const store = createQfsInMemoryStore()
  const cache = createPayloadTagCache()
  const pagesBucket = new Map<string, Record<string, unknown>>()
  pagesBucket.set('page-1', { id: 'page-1', title: 'QPU Spec', tenant: 'tenant-a', _status: 'published' })
  store.collections.set('pages', pagesBucket)

  const editorRef = { id: 'u-ref', role: 'editor', tenant: 'tenant-a' }
  const guestUser = { id: 'u-guest', role: 'guest-reader', tenant: 'tenant-a' }

  const unauthShare = await createAuthorizedRedirectShare({
    store,
    from: '/go/unauth',
    to: { type: 'reference', reference: { relationTo: 'pages', value: 'page-1' } },
    referrerUser: null,
    headers: { Referer: 'https://qpu.uuidna.com/admin' },
  })
  assert.equal(unauthShare.allowed, false)
  assert.equal(unauthShare.status, 403)

  const guestShare = await createAuthorizedRedirectShare({
    store,
    from: '/go/guest',
    to: { type: 'reference', reference: { relationTo: 'pages', value: 'page-1' } },
    referrerUser: guestUser,
    referrerContext: { tenant: 'tenant-a' },
    headers: { Referer: 'https://qpu.uuidna.com/admin' },
  })
  assert.equal(guestShare.allowed, false)
  assert.equal(guestShare.status, 403)

  const openRedirect = await createAuthorizedRedirectShare({
    store,
    from: '/go/evil',
    to: { type: 'custom', url: 'https://evil-exfil.example.invalid/steal' },
    referrerUser: editorRef,
    referrerContext: { tenant: 'tenant-a' },
  })
  assert.equal(openRedirect.allowed, false)
  assert.equal(openRedirect.status, 403)

  const selfLoop = await createAuthorizedRedirectShare({
    store,
    from: '/go/loop',
    to: { type: 'custom', url: '/go/loop' },
    referrerUser: editorRef,
    referrerContext: { tenant: 'tenant-a' },
  })
  assert.equal(selfLoop.allowed, false)
  assert.equal(selfLoop.reason, 'redirect-loop-refused')

  const issuedSec = 1_750_000_000
  const created = await createAuthorizedRedirectShare({
    store,
    from: '/go/qpu-spec',
    to: { type: 'reference', reference: { relationTo: 'pages', value: 'page-1' } },
    referrerUser: editorRef,
    referrerContext: { tenant: 'tenant-a' },
    maxScope: 'export',
    ttlSeconds: 300,
    theoremKey: 'Advantage.advantage_unbounded',
    cache,
    clientInput: { issuedAt: 1, expiresAt: 9_999_999_999 },
    trustedNowSeconds: issuedSec,
  })
  assert.equal(created.allowed, true)
  assert.equal(created.status, 201)
  assert.ok(created.share && created.shareId && created.shareToken)
  assert.equal(created.share.issuedAtSeconds, issuedSec)
  assert.equal(created.share.expiresAtSeconds, issuedSec + 300)
  assert.equal(created.share.to.type, 'reference')
  assert.deepEqual(created.share.to.reference, { relationTo: 'pages', value: 'page-1' })
  assert.deepEqual(created.rejectedClockOverrides, ['issuedAt', 'expiresAt'])

  // Missing share token is rejected
  const missingTokenRes = await resolveAuthorizedRedirectShare({
    store,
    shareId: created.shareId,
    recipientUser: guestUser,
    recipientContext: { tenant: 'tenant-a' },
    trustedNowSeconds: issuedSec + 30,
  })
  assert.equal(missingTokenRes.allowed, false)
  assert.equal(missingTokenRes.status, 403)
  assert.equal(missingTokenRes.reason, 'missing-share-token')

  // Unseeded restricted users collection rejects guest access via Where constraint
  const restrictedTargetShare = await createAuthorizedRedirectShare({
    store,
    from: '/go/user-target',
    to: { type: 'reference', reference: { relationTo: 'users', value: 'u-bob-unseeded' } },
    referrerUser: { id: 'u-adm-r', role: 'admin', tenant: 'tenant-a' },
    referrerContext: { tenant: 'tenant-a' },
    trustedNowSeconds: issuedSec,
  })
  if (restrictedTargetShare.allowed) {
    const guestOnUnseededUsers = await resolveAuthorizedRedirectShare({
      store,
      shareId: restrictedTargetShare.shareId,
      shareToken: restrictedTargetShare.shareToken,
      recipientUser: guestUser,
      recipientContext: { tenant: 'tenant-a' },
      trustedNowSeconds: issuedSec + 10,
    })
    assert.equal(guestOnUnseededUsers.allowed, false)
    assert.equal(guestOnUnseededUsers.status, 403)
  }

  const cachedBefore = cache.unstableCache(
    () => ({ ok: true }),
    ['redirect-resolve', created.shareId],
    { tags: ['collection:redirects', `redirects:${created.shareId}`], paths: ['/go/qpu-spec'] },
  )
  assert.equal(cachedBefore.cache, 'MISS')
  assert.equal(cache.unstableCache(() => ({ ok: true }), ['redirect-resolve', created.shareId]).cache, 'HIT')

  const hop1 = await createAuthorizedRedirectShare({
    store,
    from: '/go/hop-a',
    to: { type: 'custom', url: '/go/hop-b' },
    referrerUser: editorRef,
    referrerContext: { tenant: 'tenant-a' },
    trustedNowSeconds: issuedSec,
  })
  assert.equal(hop1.allowed, true)
  const cycle = await createAuthorizedRedirectShare({
    store,
    from: '/go/hop-b',
    to: { type: 'custom', url: '/go/hop-a' },
    referrerUser: editorRef,
    referrerContext: { tenant: 'tenant-a' },
    trustedNowSeconds: issuedSec,
  })
  assert.equal(cycle.allowed, false)
  assert.equal(cycle.reason, 'redirect-cycle-refused')

  const resolvedOk = await resolveAuthorizedRedirectShare({
    store,
    shareId: created.shareId,
    shareToken: created.shareToken,
    recipientUser: guestUser,
    recipientContext: { tenant: 'tenant-a' },
    headers: { Referer: 'https://spoofed.example.com/fake' },
    trustedNowSeconds: issuedSec + 60,
  })
  assert.equal(resolvedOk.allowed, true)
  assert.equal(resolvedOk.status, 200)
  assert.equal(resolvedOk.effectiveAbility, 'read')
  assert.equal(resolvedOk.ignoredRefererHeader, 'https://spoofed.example.com/fake')

  const escalatedScope = await resolveAuthorizedRedirectShare({
    store,
    shareId: created.shareId,
    shareToken: created.shareToken,
    recipientUser: guestUser,
    recipientContext: { tenant: 'tenant-a' },
    requestedScope: 'update',
    trustedNowSeconds: issuedSec + 60,
  })
  assert.equal(escalatedScope.allowed, false)
  assert.equal(escalatedScope.status, 403)

  const referrerRevokedLive = await resolveAuthorizedRedirectShare({
    store,
    shareId: created.shareId,
    shareToken: created.shareToken,
    recipientUser: { id: 'u-adm', role: 'admin', tenant: 'tenant-a' },
    recipientContext: { tenant: 'tenant-a' },
    liveReferrerUser: { id: 'u-ref', role: 'guest-reader', tenant: 'tenant-a' },
    trustedNowSeconds: issuedSec + 60,
  })
  assert.equal(referrerRevokedLive.allowed, false)
  assert.equal(referrerRevokedLive.status, 403)
  assert.equal(referrerRevokedLive.reason, 'referrer-access-revoked')

  const expiredWithRewind = await resolveAuthorizedRedirectShare({
    store,
    shareId: created.shareId,
    shareToken: created.shareToken,
    recipientUser: guestUser,
    recipientContext: { tenant: 'tenant-a' },
    clientInput: { nowSeconds: issuedSec + 1, nowMs: (issuedSec + 1) * 1000 },
    trustedNowSeconds: issuedSec + 300,
  })
  assert.equal(expiredWithRewind.allowed, false)
  assert.equal(expiredWithRewind.status, 403)
  assert.equal(expiredWithRewind.reason, 'share-expired')
  assert.deepEqual(expiredWithRewind.rejectedClockOverrides, ['nowMs', 'nowSeconds'])

  const forbiddenRevoke = await revokeAuthorizedRedirectShare({
    store,
    shareId: created.shareId,
    actorUser: { id: 'u-other-editor', role: 'editor', tenant: 'tenant-a' },
    actorContext: { tenant: 'tenant-a' },
    cache,
    trustedNowSeconds: issuedSec + 120,
  })
  assert.equal(forbiddenRevoke.revoked, false)
  assert.equal(forbiddenRevoke.status, 403)

  const revoked = await revokeAuthorizedRedirectShare({
    store,
    shareId: created.shareId,
    actorUser: editorRef,
    actorContext: { tenant: 'tenant-a' },
    cache,
    trustedNowSeconds: issuedSec + 120,
  })
  assert.equal(revoked.revoked, true)
  assert.equal(revoked.status, 200)
  assert.ok(revoked.invalidatedTags.includes(`redirects:${created.shareId}`))
  assert.equal(cache.unstableCache(() => ({ ok: true }), ['redirect-resolve', created.shareId]).cache, 'MISS')

  const afterRevoke = await resolveAuthorizedRedirectShare({
    store,
    shareId: created.shareId,
    shareToken: created.shareToken,
    recipientUser: guestUser,
    recipientContext: { tenant: 'tenant-a' },
    trustedNowSeconds: issuedSec + 130,
  })
  assert.equal(afterRevoke.allowed, false)
  assert.equal(afterRevoke.status, 403)
  assert.equal(afterRevoke.reason, 'share-revoked')
  assert.ok(seconds() > 0)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M4 collab hardening keeps QFS store integrity across redirect share create/revoke, blocks obfuscated links/redirects and inline HTML styles, and rejects empty/missing user.id without system token. */
test('M4 collab hardening keeps QFS store integrity across redirect share create/revoke, blocks obfuscated links/redirects and inline HTML styles, and rejects empty/missing user.id without system token', async () => {
  const store = createQfsInMemoryStore()
  const editor = { id: 'ed-m4-c', role: 'editor', tenant: 'tenant-m4' }
  const seeded = await runQpuPayloadOperation({
    collection: 'pages',
    operation: 'create',
    user: editor,
    data: { id: 'page-m4-1', title: 'M4 Collab Target', tenant: 'tenant-m4', _status: 'published' },
    store,
  })
  assert.equal(seeded.allowed, true)
  assert.equal(verifyQfsStoreIntegrity(store).holds, true)

  const tSec = 1_750_000_100
  const shareRes = await createAuthorizedRedirectShare({
    store,
    from: '/go/m4-qfs',
    to: { type: 'reference', reference: { relationTo: 'pages', value: 'page-m4-1' } },
    referrerUser: editor,
    referrerContext: { tenant: 'tenant-m4' },
    trustedNowSeconds: tSec,
  })
  assert.equal(shareRes.allowed, true)
  assert.equal(verifyQfsStoreIntegrity(store).holds, true)

  const revokeRes = await revokeAuthorizedRedirectShare({
    store,
    shareId: shareRes.shareId!,
    actorUser: editor,
    actorContext: { tenant: 'tenant-m4' },
    trustedNowSeconds: tSec + 5,
  })
  assert.equal(revokeRes.revoked, true)
  assert.equal(verifyQfsStoreIntegrity(store).holds, true)

  for (const badLink of ['%20//evil.example/x', 'ht\ttp://evil.example/x']) {
    const cls = classifyLink(badLink)
    assert.equal(cls.blocked, true, `classifyLink should block ${badLink}`)
    assert.equal(cls.href, '/')
  }

  const unsafeRedirects: readonly { from: string; to: { type: 'custom' | 'reference'; url?: string; reference?: { relationTo: string; value: string } } }[] = [
    { from: '%20//evil.example/x', to: { type: 'custom', url: '/catalog/ok' } },
    { from: '/go/bad-proto', to: { type: 'custom', url: '%20//evil.example/x' } },
    { from: '/go/bad-tab-http', to: { type: 'custom', url: 'ht\ttp://evil.example/x' } },
    { from: '/docs/README.md%20', to: { type: 'custom', url: '/catalog/ok' } },
    { from: '/go/bad-md-target', to: { type: 'custom', url: '/docs/guide.md%20' } },
    { from: '/go/bad-md-ref', to: { type: 'reference', reference: { relationTo: 'pages', value: 'README.md%20' } } },
  ]
  for (const tc of unsafeRedirects) {
    const denied = await createAuthorizedRedirectShare({
      store,
      from: tc.from,
      to: tc.to,
      referrerUser: editor,
      referrerContext: { tenant: 'tenant-m4' },
      trustedNowSeconds: tSec + 10,
    })
    assert.equal(denied.allowed, false, `expected redirect rejection for ${tc.from}`)
    assert.ok(denied.status === 400 || denied.status === 403)
  }

  const dirtyAst = buildLexicalEditorState([
    {
      type: 'paragraph',
      style: 'color:red',
      children: [
        {
          type: 'text',
          style: 'background:yellow;font-size:99px',
          text: '<iframe src="https://evil.example"></iframe><script>alert(1)</script> onfocus=alert(1)',
        },
      ],
    },
  ])
  const cleanHtml = lexicalToHtml(dirtyAst)
  assert.equal(/<iframe/i.test(cleanHtml), false)
  assert.equal(/<script/i.test(cleanHtml), false)
  assert.equal(/onfocus\s*=/i.test(cleanHtml), false)
  assert.equal(/\bstyle\s*=/i.test(cleanHtml), false)

  for (const badUser of [
    { id: '', role: 'editor', tenant: 'tenant-m4' },
    { role: 'editor', tenant: 'tenant-m4' },
  ]) {
    const deniedEdit = mergeCollabMultiplayerEdit({
      docId: 'doc-empty-uid',
      collection: 'pages',
      base: { id: 'doc-empty-uid', tenant: 'tenant-m4', title: 'orig' },
      user: badUser,
      context: { tenant: 'tenant-m4' },
      edits: [{ actor: 'ed-m4-c', field: 'title', value: 'hijack', lamportClock: 1 }],
    })
    assert.equal(deniedEdit.allowed, false)
    assert.equal(deniedEdit.reason, 'actor-spoofing-denied')
    assert.equal(deniedEdit.merged.title, 'orig')
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M4 Gate 2 redirect share clock repair rejects 1e13 trustedNowSeconds with invalid-clock errors instead of RangeError. */
test('M4 Gate 2 redirect share clock repair rejects 1e13 trustedNowSeconds with invalid-clock errors instead of RangeError', async () => {
  const store = createQfsInMemoryStore()
  const editor = { id: 'ed-clk', role: 'editor', tenant: 'tenant-c' }
  const created = await createAuthorizedRedirectShare({
    store,
    from: '/go/clk-ok',
    to: { type: 'custom', url: '/catalog/ok' },
    referrerUser: editor,
    referrerContext: { tenant: 'tenant-c' },
    trustedNowSeconds: 1_750_000_200,
  })
  assert.equal(created.allowed, true)

  const isCleanInvalidClock = (err: unknown): boolean =>
    err instanceof Error && !(err instanceof RangeError) && /invalid-/.test(err.message)

  await assert.rejects(
    () => createAuthorizedRedirectShare({
      store,
      from: '/go/clk-bad',
      to: { type: 'custom', url: '/catalog/ok' },
      referrerUser: editor,
      referrerContext: { tenant: 'tenant-c' },
      trustedNowSeconds: 1e13,
    }),
    isCleanInvalidClock,
  )
  await assert.rejects(
    () => resolveAuthorizedRedirectShare({
      store,
      shareId: created.shareId,
      shareToken: created.shareToken,
      recipientUser: editor,
      recipientContext: { tenant: 'tenant-c' },
      trustedNowSeconds: 1e13,
    }),
    isCleanInvalidClock,
  )
  await assert.rejects(
    () => revokeAuthorizedRedirectShare({
      store,
      shareId: created.shareId!,
      actorUser: editor,
      actorContext: { tenant: 'tenant-c' },
      trustedNowSeconds: 1e13,
    }),
    isCleanInvalidClock,
  )
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Realtime editing automatically saves and shares CRDT thoughts with 10D HUE stamps in QFS and fails closed on spoofed actors */
test('Realtime editing automatically saves and shares CRDT thoughts with 10D HUE stamps in QFS and fails closed on spoofed actors', () => {
  const store = createQfsInMemoryStore()
  const edits = [
    { actor: 'alice', field: 'title', value: 'Shared 10D plan', lamportClock: 1 },
    { actor: 'bob', field: 'summary', value: 'Auto-saved note', lamportClock: 2 },
  ]
  const richTextOps = [
    { actor: 'alice', field: 'content', type: 'set_text' as const, nodeId: 'n1', text: 'Live paragraph', lamportClock: 3 },
  ]
  const thoughts = [
    { actor: 'bob', field: 'thought', text: 'Check D3 hue reflection', lamportClock: 4, dim: 3 },
  ]
  const fwd = mergeCollabMultiplayerEdit({ docId: 'doc-thoughts-1', base: {}, edits, richTextOps, thoughts, store })
  const rev = mergeCollabMultiplayerEdit({ docId: 'doc-thoughts-1', base: {}, edits: [...edits].reverse(), richTextOps, thoughts })
  assert.equal(fwd.holds, true)
  assert.equal(fwd.thoughtsPersistedToQfs, true)
  assert.equal(fwd.thoughtsSavedCount, 4)
  assert.equal(Array.isArray(fwd.merged._sharedThoughts), true)
  assert.equal(verifyQfsStoreIntegrity(store).holds, true)
  assert.deepEqual(fwd.sharedThoughts.map((t) => t.id), rev.sharedThoughts.map((t) => t.id))
  assert.equal(fwd.receipt, rev.receipt)
  assert.ok(fwd.sharedThoughts.every((t) => t.shared && t.sealed && t.dim >= 1 && t.dim <= 10 && t.hueDeg >= 0 && t.hueDeg < 360 && t.handleColor === '#' + t.handle && t.sku === 'QPU-' + t.handle.toUpperCase() && t.productUrl === '/products/' + t.handle && admitHandle(t.handle).admitted))
  const spoof = mergeCollabMultiplayerEdit({
    docId: 'doc-thoughts-spoof',
    base: {},
    user: { id: 'alice', roles: ['editor'] },
    thoughts: [{ actor: 'mallory', text: 'forged thought', lamportClock: 1 }],
  })
  assert.equal(spoof.allowed, false)
  assert.equal(spoof.thoughtsSavedCount, 0)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: All realtime and standalone thoughts are saved as sealed Payload products in QFS products bucket with idempotency and fail-closed rejection. */
test('All realtime and standalone thoughts are saved as sealed Payload products in QFS products bucket with idempotency and fail-closed rejection', () => {
  const store = createQfsInMemoryStore()
  const res = mergeCollabMultiplayerEdit({
    docId: 'doc-tp-1',
    base: {},
    edits: [{ actor: 'alice', field: 'title', value: 'Productized thought', lamportClock: 1 }],
    richTextOps: [{ actor: 'alice', field: 'content', type: 'set_text' as const, nodeId: 'n1', text: 'Rich node', lamportClock: 2 }],
    thoughts: [{ actor: 'bob', field: 'thought', text: 'Verify D7 mirror', lamportClock: 3, dim: 7 }],
    store,
  })
  assert.equal(res.holds, true)
  assert.equal(res.thoughtsSavedAsProductsCount, 3)
  assert.equal(res.thoughtsPersistedAsProducts, true)
  assert.equal(res.thoughtProducts.length, 3)
  const prodBucket = store.collections.get('products')!
  for (const tp of res.thoughtProducts) {
    assert.equal(tp['@type'], 'Product')
    assert.equal(tp.collection, 'products')
    assert.equal(tp.kind, 'thought-product')
    assert.equal(tp.sku, 'QPU-' + tp.handle.toUpperCase())
    assert.equal(tp.glagolitic.roundTrip, true)
    assert.equal(tp.sealed, true)
    assert.ok(prodBucket.has(tp.id))
  }
  assert.equal(verifyQfsStoreIntegrity(store).holds, true)
  const replay = saveThoughtsAsProducts(res.sharedThoughts, store)
  assert.equal(replay.holds, true)
  assert.equal(verifyQfsStoreIntegrity(store).holds, true)
  const built = buildThoughtProduct(res.sharedThoughts[0]!)
  assert.equal(built?.id, res.sharedThoughts[0]!.id)
  const standalone = createAndSaveThoughtProduct({ actor: 'carol', text: 'Standalone insight', dim: 4, store })
  assert.equal(standalone.holds, true)
  assert.equal(standalone.persistedToProductsBucket, true)
  assert.equal(standalone.product?.kind, 'thought-product')
  assert.ok(prodBucket.has(standalone.product!.id))
  assert.equal(verifyQfsStoreIntegrity(store).holds, true)
  const empty = createAndSaveThoughtProduct({ actor: 'carol', text: '<b></b>', store })
  assert.equal(empty.holds, false)
  assert.equal(empty.product, null)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: thought products carry 10D NIST proof and 16-hexbit RAID harmonic superposition and refuse tampered or guessed claims. */
test('thought products carry 10D NIST proof and 16-hexbit RAID harmonic superposition and refuse tampered or guessed claims', () => {
  const store = createQfsInMemoryStore()
  const res = mergeCollabMultiplayerEdit({
    docId: 'doc-10d-hexbit',
    base: {},
    store,
    thoughts: [
      { actor: 'alice', field: 'thought', text: 'Primal 10D NIST hexbit thought', lamportClock: 1, dim: 2 },
      { actor: 'bob', field: 'thought', text: 'Dual RAID superposition witness', lamportClock: 2, dim: 9 },
    ],
  })
  assert.equal(res.thoughts10DNistVerified, true)
  assert.ok(res.harmonicSuperposition)
  assert.equal(res.harmonicSuperposition.holds, true)
  assert.equal(res.harmonicSuperposition.exactHexbitDerived, true)
  assert.equal(res.harmonicSuperposition.hexbitCount, 16)
  assert.equal(res.harmonicSuperposition.allShardsVerified, true)
  for (const tp of res.thoughtProducts) {
    assert.equal(tp.cad10dNist.holds, true)
    assert.equal(tp.cad10dNist.workingCount, 10)
    assert.equal(tp.cad10dNist.cnsaCompliant, true)
    assert.equal(tp.cad10dNist.acvpOkSources, 559)
    assert.equal(tp.cad10dNist.acvpInvalidPinsCount, 0)
    assert.equal(tp.cad10dNist.nistAuthority, 'https://www.nist.gov')
    assert.equal(tp.cad10dNist.remoteNistAttested, false)
    assert.equal(tp.hexbitRaid.shardsCount, 16)
    assert.equal(verifyHexbitRaidStripe(tp.hexbitRaid).valid, true)
  }
  assert.equal(verifyThoughtProduct10DNist(res.thoughtProducts[0]!.id, { dim: 5, kind: 'tamper-dim-uuid' }).holds, false)
  assert.equal(buildThoughtProduct(res.sharedThoughts[0]!, '', { dim: 3, kind: 'corrupt-step-header' }), null)
  const exact = computeHexbitRaidHarmonicSuperposition(res.thoughtProducts, { claimedSuperpositionUuid: res.harmonicSuperposition.superpositionUuid! })
  assert.equal(exact.holds, true)
  assert.equal(exact.matchedClaim, true)
  assert.equal(computeHexbitRaidHarmonicSuperposition(res.thoughtProducts, { fault: 'skip-hexbit' }).holds, false)
  assert.equal(computeHexbitRaidHarmonicSuperposition(res.thoughtProducts, { fault: 'tamper-shard' }).holds, false)
  const fakeFault = computeHexbitRaidHarmonicSuperposition(res.thoughtProducts, { fault: 'fake-guess' })
  assert.equal(fakeFault.holds, false)
  assert.equal(fakeFault.reason, 'fake-superposition-guess-refused')
  const wrongGuess = computeHexbitRaidHarmonicSuperposition(res.thoughtProducts, { claimedSuperpositionUuid: '00000000-0000-4000-8000-000000000000' })
  assert.equal(wrongGuess.holds, false)
  assert.equal(wrongGuess.matchedClaim, false)
  assert.equal(wrongGuess.reason, 'fake-superposition-guess-refused')
})
