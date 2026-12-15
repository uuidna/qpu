// The QFS object set and the QFS product: a dnode bonus buffer read only under the type and the length it declares, the payload a
// handle names with its bytes and its digest, the reachability that refuses a file its parent does not name, the ported ZFS
// features, and the one product whose variants carry them. ZFS published design is the origin; no line of its source is here.
import test from 'node:test'
import assert from 'node:assert/strict'
import zfs, { BONUS_DEFAULT, BONUS_TYPES, NIL, RECORD_WIDTHS, SPACEMAP_SPAN, bonusOf, bonusTyped, cloneOf, dittoOf, improve, namedPayload, nextTxg, quotaOf, reachable, sendStream, snapshotOf, spacemapOf } from './index.ts'
import { qfsCatalogue } from '../../../../../../../../3/2/7/5/4/2/0/1/index.ts'
import { canonicalText, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { ARC_COST_WEIGHTED, CHECKSUMS, CHECKSUM_DEFAULT, CNSA_DIGEST_FLOOR, COMPRESSORS, arcCost, arcFacts, arcOf, arcRead, arcWrite, checksumOf, compressionOf, txgOf } from './index.ts'
import { DNODE_TYPES, DNODE_TYPE_BITS, DNODE_TYPE_NONE, typeOf } from './index.ts'
import { CATALOG_VARIANT_TYPES } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import { QOS_PARTS, qosCatalogue, qosPorted } from '../../../../../../../../3/2/7/5/4/2/0/1/index.ts'

const tail = NIL.slice(24)
const digest = '0'.repeat(64)

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the pool improves, so object 0 is the nil handle, every declared bonus type agrees with its own length, and a folder holding a file its parent does not name is refused. */
test('the pool improves', () => {
  const pool = improve()
  assert.deepEqual([pool.pkg, pool.placed, pool.zero, pool.typed, pool.kept, pool.copied, pool.holds], ['zfs', true, true, true, true, true, true])
  assert.deepEqual([pool.span, pool.spacemapSpan, pool.bonusTypes, pool.widths], [(16n ** 8n).toString(), SPACEMAP_SPAN.toString(), Object.keys(BONUS_TYPES).length, RECORD_WIDTHS.length])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a bonus buffer is read only under the type its dnode declares, so the same forty-eight bits of a tail are read one declared way, the dnode carrying the type beside the length, and an undeclared type is not read at all. */
test('a bonus buffer is read only under the type its dnode declares', () => {
  for (const t of bonusTyped()) {
    const read = bonusOf(tail, t.bonustype as keyof typeof BONUS_TYPES)
    assert.deepEqual([read.bonuslen * 8, read.bits, read.words.length], [read.bits, t.bits, BONUS_TYPES[t.bonustype as keyof typeof BONUS_TYPES].words], t.bonustype)
    assert.ok(t.holds, t.bonustype)
  }
  assert.equal(bonusOf(tail).bonustype, BONUS_DEFAULT)
  assert.throws(() => bonusOf(tail, 'znode' as keyof typeof BONUS_TYPES))
  assert.throws(() => bonusOf('not a tail'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a handle folder holds no payload its own object does not name, since a block checksum lives in its parent: a handle names each payload file with its byte length and its digest, and a file its object does not name refuses the folder. */
test('a handle folder holds no payload its own object does not name', () => {
  const named = namedPayload('3859020f', [{ file: 'cirq.json', bytes: 1, sha256: digest }])
  assert.deepEqual([named.files, named.bytes, named.payload[0]?.path], [1, 1, 'src/quantum/uuid/programs/3/8/5/9/0/2/0/f/cirq.json'])
  assert.equal(reachable('3859020f', [{ file: 'cirq.json', bytes: 1, sha256: digest }], { 'cirq.json': { bytes: 1, sha256: digest } }).holds, true)
  assert.deepEqual(reachable('3859020f', [], { 'cirq.json': { bytes: 1, sha256: digest } }).unnamed, ['cirq.json'])
  assert.deepEqual(reachable('3859020f', [{ file: 'cirq.json', bytes: 1, sha256: digest }], {}).missing, ['cirq.json'])
  assert.deepEqual(reachable('3859020f', [{ file: 'cirq.json', bytes: 1, sha256: digest }], { 'cirq.json': { bytes: 2, sha256: digest } }).corrupt, ['cirq.json'])
  assert.equal(reachable('3859020f', [], { 'index.test.ts': { bytes: 1, sha256: digest } }).holds, true)
  assert.throws(() => namedPayload('3859020f', [{ file: 'index.ts', bytes: 1, sha256: digest }]))
  assert.throws(() => namedPayload('3859020f', [{ file: 'cirq.json', bytes: 1, sha256: 'short' }]))
  assert.throws(() => namedPayload('3859020f', [{ file: 'cirq.json', bytes: 1, sha256: digest }, { file: 'cirq.json', bytes: 1, sha256: digest }]))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every ported feature answers in the object set itself: the mirror is the exact complement and the resilver does not draw on it, the pointer is the atomic thing, the spacemap is an append-only log and never a bitmap, and a quota is not the reachability rule. */
test('every ported feature answers in the object set', () => {
  const mirror = dittoOf(NIL)
  assert.deepEqual([mirror.copies, mirror.mirror, mirror.distinct, mirror.resilverDrawsOn], [2, 'f'.repeat(32), true, false])
  const group = nextTxg(0, NIL, NIL)
  assert.deepEqual([group.txg, group.atomic, group.frees], [1, 'pointer', [NIL]])
  const log = spacemapOf([{ tail, alloc: true }, { tail, alloc: false }])
  assert.deepEqual([log.entries, log.allocated, log.appendOnly, log.bitmap, log.span], [2, 0, true, false, SPACEMAP_SPAN.toString()])
  const limit = quotaOf(2, 3, 4, 2)
  assert.deepEqual([limit.whole, limit.overQuota, limit.overRefquota, limit.reversible], [5, true, false, true])
  const image = snapshotOf(1, [NIL])
  assert.deepEqual([image.keeps, image.readOnly, sendStream(0, 1, [NIL]).incremental, sendStream(1, 2, [NIL]).after, cloneOf(image, NIL).txg], [0, true, false, 1, 2])
  assert.deepEqual([...RECORD_WIDTHS], [48, 32, 24, 16])
  assert.equal(zfs.pkg, 'zfs')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the QFS product carries every reading and every feature as a variant: one product, agnostic about its bonus reading, each variant naming the bonus type and the bonus length it is read under. */
test('the QFS product carries every reading and every feature as a variant', () => {
  const c = qfsCatalogue()
  assert.equal(c.products.length, 1)
  assert.deepEqual([c.products[0]?.data.title, c.products[0]?.data.pkg, c.tally.holds], ['QFS', 'zfs', true])
  assert.deepEqual([c.tally.readings, c.variants.length], [bonusTyped().length, c.tally.features])
  assert.deepEqual([...new Set(c.variants.map((v) => v.data.feature))].sort(), ['bonus', 'clone', 'ditto', 'payload', 'quota', 'reachability', 'recordsize', 'scrub', 'send', 'snapshot', 'spacemap', 'txg'])
  const typeName = new Map(c.variantTypes.map((t) => [t.id, t.data.name]))
  const optionType = new Map(c.variantOptions.map((o) => [o.id, typeName.get(o.data.variantType)]))
  for (const v of c.variants) {
    assert.equal(v.id, uuid('variants;' + canonicalText(v.data)), v.data.title)
    assert.equal(v.data.product, c.products[0]?.id, v.data.title)
    assert.equal(v.data.bonuslen, BONUS_TYPES[v.data.bonustype as keyof typeof BONUS_TYPES].bonuslen, v.data.title)
    const named = v.data.options.map((o) => optionType.get(o))
    assert.ok(named.includes('feature') && named.includes('bonustype') && named.includes('bonuslen'), v.data.title)
    assert.equal(new Set(v.data.options).size, v.data.options.length, v.data.title)
    assert.ok(v.data.theorem.startsWith('textbook_qfs_'), v.data.title)
  }
  for (const t of c.variantTypes) assert.equal(t.id, uuid('variantTypes;' + canonicalText(t.data)), t.data.name)
  assert.ok(c.variants.some((v) => v.data.params.tool === 'mongo' && v.data.params.op === 'scrub'))
})
/** ISO/IEC/IEEE 29119-3 test case. Identifier: the cache is an ARC: a ghost says what was held before and what recomputing it costs. */
test('the cache is an ARC: a ghost says what was held before and what recomputing it costs', () => {
  const dear = { address: 'a'.repeat(32), bytes: 10, ms: 3274 }, plain = { address: 'b'.repeat(32), bytes: 10, ms: 3 }
  const cheap = { address: 'c'.repeat(32), bytes: 10, ms: 5 }, newer = { address: 'd'.repeat(32), bytes: 10, ms: 7 }
  const first = arcWrite(arcOf(30), dear)
  assert.equal(first.was, null, 'a first computation is not an eviction')
  assert.equal(first.cost, null, 'and it carries no earlier cost')
  assert.equal(arcRead(arcOf(1), NIL).hit, null, 'an empty cache answers nothing')
  const warm = arcWrite(first.arc, plain).arc, promoted = arcRead(warm, dear.address)
  assert.equal(promoted.hit, 'recent', 'what was written once and read again is held by recency, then by frequency')
  const pushed = arcWrite(arcWrite(promoted.arc, cheap).arc, newer)
  assert.deepEqual(pushed.evicted.map((e) => e.address), [plain.address], 'the bound forgets the oldest of the recency list')
  assert.equal(arcFacts(pushed.arc).ghostRecent, 1, 'what it forgot is remembered in the ghost beside that list')
  const asked = arcWrite(pushed.arc, plain)
  assert.equal(asked.was, 'recent', 'an address its ghost holds was held before, so this is a recomputation')
  assert.equal(asked.cost, plain.ms, 'the ghost carries what recomputing the answer costs')
  assert.ok(asked.p > 0 && asked.p <= 30, 'the target moves toward the ghost that answered and stays inside the bound')
  assert.equal(arcFacts(asked.arc).frequent, 2, 'a second reference enters the frequency list')
  assert.equal(arcFacts(arcCost(asked.arc, plain.address, 42)).held, arcFacts(asked.arc).held, 'a cost is told, not stored twice')
  assert.equal(ARC_COST_WEIGHTED, false, 'the cost term is this tree own addition and stays off')
})
/** ISO/IEC/IEEE 29119-3 test case. Identifier: the checksum is a dataset property beside the address, and compression sits under it. */
test('the checksum is a dataset property beside the address, and compression sits under it', () => {
  assert.equal(checksumOf().checksum, CHECKSUM_DEFAULT)
  assert.equal(checksumOf().names, false, 'the checksum never names an object; the address does')
  assert.equal(checksumOf().cnsa, false, 'sha256 is below the floor CNSA_CORE asks for')
  assert.ok(checksumOf('sha512').cnsa && checksumOf('sha384').bits === CNSA_DIGEST_FLOOR)
  for (const name of Object.keys(CHECKSUMS)) assert.equal(checksumOf(name as keyof typeof CHECKSUMS).digits * 4, CHECKSUMS[name as keyof typeof CHECKSUMS].bits)
  assert.equal(compressionOf().digests, 'stored', 'ZFS checksums what it stores, so compression is under the digest')
  assert.deepEqual(compressionOf('gzip').specifications, ['RFC 1951', 'RFC 1952'], 'gzip in ZFS is DEFLATE, ported from its own specification')
  assert.ok(COMPRESSORS.every((codec) => compressionOf(codec).ported === false), 'no codec is claimed before it is written')
})
/** ISO/IEC/IEEE 29119-3 test case. Identifier: a record names the transaction group it was imprinted at. */
test('a record names the transaction group it was imprinted at', () => {
  assert.ok(txgOf(2, 2).current && !txgOf(2, 2).stale && !txgOf(2, 2).ahead)
  assert.ok(txgOf(1, 2).stale && !txgOf(1, 2).current, 'a receipt may be valid and still describe an older tree')
  assert.ok(txgOf(3, 2).ahead && !txgOf(3, 2).current)
  assert.equal(txgOf(1, 2).refuses, false, 'this measures and refuses nothing')
})
/** ISO/IEC/IEEE 29119-3 test case. Identifier: QOS names each part of the system this tree already runs. */
test('QOS names each part of the system this tree already runs', () => {
  const c = qosCatalogue()
  assert.ok(c.tally.holds && c.tally.parts === QOS_PARTS.length && c.variants.length === QOS_PARTS.length)
  assert.equal(c.products[0]!.data.title, 'QOS')
  for (const v of c.variants) {
    assert.equal(v.id, uuid('variants;' + canonicalText(v.data)), v.data.part)
    assert.ok(v.data.program.length === 8 && v.data.theorem.startsWith('textbook_'), v.data.part)
  }
  assert.ok(c.variants.every((v) => v.data.ported === qosPorted(v.data.theorem)), 'no part declares whether it was ported; the theorem it names decides it')
  assert.equal(c.tally.ported, QOS_PARTS.filter((p) => qosPorted(p.theorem)).length, 'and the tally counts the same measurement')
  assert.ok(qosPorted('textbook_qfs_reachable') && !qosPorted('textbook_google_one_door'), 'a theorem this port added carries its prefix; one the tree already held does not')
  assert.ok(QOS_PARTS.every((p) => !Object.keys(p).includes('ported')), 'and no row in the table holds a hand-set boolean at all')
})
/** ISO/IEC/IEEE 29119-3 test case. Identifier: the dnode carries its type, and the catalogue variant types are that field read by name. */
test('the dnode carries its type, and the catalogue variant types are that field read by name', () => {
  assert.equal(DNODE_TYPE_BITS, 8, 'the published format gives dn_type one byte')
  assert.equal(DNODE_TYPE_NONE, 0, 'and zero is the type of an object that declares none')
  assert.deepEqual([...CATALOG_VARIANT_TYPES], Object.keys(DNODE_TYPES), 'the object types are the types the catalogue serves, in that order')
  assert.deepEqual(Object.values(DNODE_TYPES), CATALOG_VARIANT_TYPES.map((_name, at) => at + 1), 'each value is its place in the table counted from one')
  assert.ok(CATALOG_VARIANT_TYPES.length < 2 ** DNODE_TYPE_BITS, 'and every one of them fits the byte')
  assert.equal(typeOf(null).value, DNODE_TYPE_NONE)
  assert.equal(typeOf(null).free, 2 ** DNODE_TYPE_BITS - CATALOG_VARIANT_TYPES.length - 1, 'with the rest of the byte free')
  assert.ok(typeOf(CATALOG_VARIANT_TYPES[0]).first, 'dn_type is the first field of the dnode')
  const none = zfs.object(NIL.slice(0, 8)), typed = zfs.birth(NIL, 0, CATALOG_VARIANT_TYPES[0])
  assert.equal(none.dnode.type, null, 'an object placed by its handle alone declares no type')
  assert.equal(none.dnode.typeValue, DNODE_TYPE_NONE)
  assert.equal(typed.dnode.type, CATALOG_VARIANT_TYPES[0])
  assert.equal(typed.dnode.typeValue, 1, 'and a birth told its type carries that type value')
  assert.equal(typed.birth.txg, 0, 'beside the transaction group the birth was taken at')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the product policy variants hold what no theorem decides, so a reclaim reports every unnamed byte and removes nothing, and a spacemap keeps its entries rather than a bit per place. */
test('the product policy variants hold what no theorem decides, so a reclaim reports every unnamed byte and removes nothing, and a spacemap keeps its entries rather than a bit per place', () => {
  // a reclaim reports: the unnamed file is counted and its bytes measured, which is the whole of reports
  const held = { 'stray.json': { bytes: 7, sha256: digest }, 'cirq.json': { bytes: 1, sha256: digest } }
  const before = JSON.stringify(held)
  const seen = reachable('3859020f', [{ file: 'cirq.json', bytes: 1, sha256: digest }], held)
  assert.deepEqual([seen.reclaim.unreachable, seen.reclaim.bytes], [1, 7], 'the report names the unnamed file and its bytes')
  assert.equal(seen.holds, false, 'a handle holding a file its parent does not name does not hold')
  // and removes nothing, which is the whole of deletes: what it was handed is what it leaves
  assert.equal(JSON.stringify(held), before, 'the set it was given is unchanged, so nothing was removed')
  assert.deepEqual(Object.keys(held).sort(), ['cirq.json', 'stray.json'])
  // a spacemap is a log folded, not a bitmap: a free is another entry rather than a rewrite of a place
  const log = [{ tail: 'a', alloc: true }, { tail: 'b', alloc: true }, { tail: 'c', alloc: true }, { tail: 'b', alloc: false }]
  const map = spacemapOf(log)
  assert.deepEqual([map.entries, map.allocated], [4, 2], 'every entry is kept and what is in use is the fold of them')
  assert.equal(BigInt(map.free) + BigInt(map.allocated), SPACEMAP_SPAN, 'the free count is the span less what is held')
  assert.equal(map.span, SPACEMAP_SPAN.toString())
  assert.ok(map.entries < 8, 'four entries describe a span of sixteen to the twelfth, which a bit for each place could not')
  assert.equal(spacemapOf([]).allocated, 0, 'an empty log allocates nothing')
})
