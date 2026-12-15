// ZFS object set. The object number is the handle: eight nibble levels, fanout 16, span 16^8.
// A birth is the whole UUID: eight groups of four hex, fanout 65536, 128 bits. The dnode bonus
// is the ten program nibbles and the three tail words. A rotation keeps the object and the bonus tail.
// QFS carries that port through: a dnode records the type of the data in its bonus buffer and that
// buffer length, so one reading of the same bytes is the one meant and no other is offered beside it.
// The design is ZFS own published on-disk format; no line of its source is in this tree.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { CATALOG_VARIANT_TYPES, DNODE_TYPES, DNODE_TYPE_BITS } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'

const INDIRECT_SHIFT = 4
const FANOUT = 1 << INDIRECT_SHIFT
const LEVELS = 8
const BITS = LEVELS * INDIRECT_SHIFT
export const SPAN = 16n ** BigInt(LEVELS)
const DATASET = 'src/quantum/uuid/programs'

/** A handle is eight hex digits, checked in this one place. */
export const assertHandle = (handle: string): void => { if (!/^[0-9a-f]{8}$/.test(handle)) throw new Error('a handle is 8 hex') }
/** The handle a byte count names: its low thirty-two bits as eight hex digits. */
export const handleOfBytes = (bytes: number): string => (BigInt(bytes) & 0xffffffffn).toString(16).padStart(8, '0')
/** The bonus types of a tail, after the ZFS fields dn_bonustype and dn_bonuslen: the same forty-eight bits
 *  read one declared way. bonuslen is the buffer length in bytes, as the on-disk format counts it, and width
 *  is one word of bits. The object stays agnostic and the variant declares the type, so two variants that
 *  share a tail never offer two meanings at once for one reading. */
export const BONUS_TYPES = {
  three16: { bonuslen: 6, words: 3, width: 16 },
  one48: { bonuslen: 6, words: 1, width: 48 },
  two24: { bonuslen: 6, words: 2, width: 24 },
  handle32: { bonuslen: 4, words: 1, width: 32 },
  rgb24: { bonuslen: 3, words: 1, width: 24 },
} as const
export type BonusType = keyof typeof BONUS_TYPES
/** The type a dnode carries where its own variant declares none: the three sixteen-bit words a birth reads. */
export const BONUS_DEFAULT: BonusType = 'three16'
/** THE DNODE TYPE FIELD, dn_type, which in ZFS is the FIRST field of dnode_phys_t and the one that selects how
 *  every other field of that object is read: one byte, so the published format addresses 256 object types and
 *  nothing of the UUID own reserved variant bits is touched by it. The objects this tree holds are the readings a
 *  theorem product carries, so those are its object types, and the catalogue variant types are this field read by
 *  name rather than a list typed beside it: the names arrive from Lean, where the dnode type table states them,
 *  and each type value is its place in that table counted from one, since zero is the type of an object with no
 *  type at all (textbook_qfs_dnode_type). A nibble would hold sixteen, and this tree own INDIRECT_SHIFT is four,
 *  but ZFS states one byte and its own enumeration passes sixteen entries, so the byte is what is ported. */
export { DNODE_TYPES, DNODE_TYPE_BITS }
export const DNODE_TYPE_NONE = 0
export type DnodeType = (typeof CATALOG_VARIANT_TYPES)[number]
const typeValueOf = (type: DnodeType) => DNODE_TYPES[type] ?? DNODE_TYPE_NONE
export const typeOf = (type: DnodeType | null) => ({ type, value: type === null ? DNODE_TYPE_NONE : typeValueOf(type), bits: DNODE_TYPE_BITS, first: true as const, types: CATALOG_VARIANT_TYPES.length, free: 2 ** DNODE_TYPE_BITS - CATALOG_VARIANT_TYPES.length - 1 })
/** A tail read under one declared type: its words, each of that type width, taken from the first bonuslen
 *  bytes of the buffer. A type that is not declared is refused by its name and never guessed, so no reading
 *  is ever taken for another, and the length alone says how far the buffer is read. */
export const bonusOf = (tail: string, bonustype: BonusType = BONUS_DEFAULT) => {
  if (!/^[0-9a-f]{12}$/.test(tail)) throw new Error(PROSE.quantumProcessingQfs_bonusBuffer)
  const spec = BONUS_TYPES[bonustype]
  if (!spec) throw new Error(proseFill(PROSE.quantumProcessingQfs_bonusUndeclared, String(bonustype), Object.keys(BONUS_TYPES).join(', ')))
  const digits = spec.width / 4
  const words = Array.from({ length: spec.words }, (_w, at) => Number.parseInt(tail.slice(at * digits, at * digits + digits), 16))
  return { bonustype, bonuslen: spec.bonuslen, width: spec.width, bits: spec.words * spec.width, words }
}
/** Every declared type measured against its own buffer: its bonuslen bytes are exactly the bits its words
 *  fill, so a length and a type can never disagree over how much of the tail is meant. */
export const bonusTyped = () => Object.entries(BONUS_TYPES).map(([bonustype, s]) => ({ bonustype, holds: s.bonuslen * 8 === s.words * s.width, bonuslen: s.bonuslen, bits: s.words * s.width }))

const objectOf = (handle: string) => {
  assertHandle(handle)
  const folders = [...handle]
  const levels = folders.map((hex, at) => ({ level: LEVELS - 1 - at, hex, index: Number.parseInt(hex, 16), shift: (LEVELS - 1 - at) * INDIRECT_SHIFT }))
  const own = `${DATASET}/${folders.join('/')}`
  return {
    pkg: 'zfs' as const,
    dataset: DATASET,
    object: BigInt(`0x${handle}`).toString(),
    handle,
    levels,
    count: LEVELS,
    fanout: FANOUT,
    bits: BITS,
    span: SPAN.toString(),
    depth: LEVELS - 1 as 7,
    folders,
    own,
    path: `${own}/index.ts`,
    dnode: { type: null, typeValue: DNODE_TYPE_NONE, level: 0 as const, bonustype: null, bonuslen: 0, bonus: { program: null, tail: null } },
  }
}

/** One UUID is one birth. The object stays the handle. The bonus is the program and the three tail words. The
 *  checksum is the UUID, eight groups of four hex. The birth also carries the transaction group it was taken at,
 *  after the group a ZFS uberblock names, so a record can say which state of the tree it describes rather than
 *  leave it to be assumed (textbook_qfs_txg_current). The group defaults to zero: nothing refuses on it yet. */
const birthOf = (id: string, txg = 0, type: DnodeType | null = null) => {
  const hex = id.toLowerCase().replace(/-/g, '')
  if (!/^[0-9a-f]{32}$/.test(hex)) throw new Error('a birth is one uuid')
  const handle = hex.slice(0, 8)
  const middle = hex.slice(8, 20)
  const tail = hex.slice(20, 32)
  const program = [...middle].filter((_c, i) => i !== 4 && i !== 8).map((c) => Number.parseInt(c, 16))
  const words = [0, 4, 8].map((at) => Number.parseInt(tail.slice(at, at + 4), 16))
  const groups = [0, 4, 8, 12, 16, 20, 24, 28].map((at) => hex.slice(at, at + 4))
  const object = objectOf(handle)
  return {
    ...object,
    checksum: `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`,
    dnode: { type, typeValue: typeOf(type).value, level: 0 as const, bonustype: BONUS_DEFAULT, bonuslen: BONUS_TYPES[BONUS_DEFAULT].bonuslen, bonus: { program, tail: words } },
    birth: { folders: groups, path: groups.join('/'), fanout: 65536 as const, bits: 128 as const, levels: 8 as const, depth: 7 as const, txg },
  }
}

/** A handle payload as its own object names it, after the ZFS rule that a block checksum lives in the block
 *  pointer that reaches it and never beside the block: each file of the handle folder is named by that handle
 *  own index.ts with its byte length and its SHA-256. A file that is swapped is then a file the parent no
 *  longer names, so a fixture cannot quietly become the oracle it is measured against. */
export type Payload = { file: string; bytes: number; sha256: string }
const PAYLOAD_FILE = /^[a-z0-9][a-z0-9._-]*$/
/** The object own files, never its payload: the dnode and the lanes that test that same object. */
const OBJECT_FILE = /^index([.][a-z][a-z0-9]*)?[.]ts$/
/** Every payload one handle names, checked as a set: a name that is not a plain file of that folder, a digest
 *  that is not a SHA-256, a byte length that is not a count, or a file named twice, is refused here. */
export const namedPayload = (handle: string, named: readonly Payload[]) => {
  assertHandle(handle)
  const own = `${DATASET}/${[...handle].join('/')}`
  const seen = new Set<string>()
  for (const p of named) {
    if (!PAYLOAD_FILE.test(p.file) || OBJECT_FILE.test(p.file)) throw new Error(proseFill(PROSE.quantumProcessingQfs_payloadNotFile, p.file))
    if (!/^[0-9a-f]{64}$/.test(p.sha256)) throw new Error(proseFill(PROSE.quantumProcessingQfs_payloadNoDigest, p.file))
    if (!Number.isInteger(p.bytes) || p.bytes < 0) throw new Error(proseFill(PROSE.quantumProcessingQfs_payloadNoBytes, p.file))
    if (seen.has(p.file)) throw new Error(proseFill(PROSE.quantumProcessingQfs_payloadNamedTwice, p.file, handle))
    seen.add(p.file)
  }
  return { handle, own, payload: named.map((p) => ({ ...p, path: `${own}/${p.file}` })), files: named.length, bytes: named.reduce((n, p) => n + p.bytes, 0) }
}
/** The folder weighed against what its object names: a file held and not named is unreachable, the corruption
 *  the reachability rule refuses; a file named and not held is missing; a file whose bytes or digest differ from
 *  what the parent names is corrupt. Reachability, never a quota: a byte limit is a separate measure with a
 *  source of its own, and the two fail differently. Pure: the caller reads the folder and hands over what it read. */
export const reachable = (handle: string, named: readonly Payload[], held: Readonly<Record<string, { bytes: number; sha256: string }>>) => {
  const { own, payload } = namedPayload(handle, named)
  const by = new Map(payload.map((p) => [p.file, p]))
  const unnamed = Object.keys(held).filter((file) => !OBJECT_FILE.test(file) && !by.has(file)).sort()
  const missing = payload.filter((p) => !(p.file in held)).map((p) => p.file)
  const corrupt = payload.filter((p) => { const h = held[p.file]; return h !== undefined && (h.bytes !== p.bytes || h.sha256 !== p.sha256) }).map((p) => p.file)
  const bytesOf = (files: readonly string[]) => files.reduce((n, file) => n + (held[file]?.bytes ?? 0), 0)
  const reach = payload.filter((p) => p.file in held).map((p) => p.file)
  // what a parent names against what is present and unnamed: the accounting a reclaim reports and never acts on,
  // since nothing here is removed on the strength of a measurement alone (textbook_qfs_reclaim)
  const bytes = { named: bytesOf(reach), unnamed: bytesOf(unnamed), present: bytesOf(Object.keys(held).filter((file) => !OBJECT_FILE.test(file))) }
  const reclaim = { unreachable: unnamed.length, bytes: bytes.unnamed, reports: true as const, deletes: false as const }
  return { handle, own, named: payload.length, unnamed, missing, corrupt, bytes, reclaim, holds: unnamed.length + missing.length + corrupt.length === 0 }
}
/** The ditto copy of an address, after the ZFS copies property, which keeps two or three copies of data and, with
 *  redundant_metadata, an extra copy of metadata, because losing metadata loses everything under it. Here a second
 *  address costs nothing: the reflection mirror of a UUID is its exact bitwise complement, each nibble fifteen less
 *  itself, and that map has no fixed point, so the pair is always two distinct states (textbook_qfs_ditto). Whether
 *  a resilver may draw on the mirror is the author call, so this states the pair and leaves it switched off. */
export const dittoOf = (id: string) => {
  const hex = id.toLowerCase().replace(/-/g, '')
  const mirror = [...hex].map((c) => (15 - Number.parseInt(c, 16)).toString(16)).join('')
  return { copies: 2 as const, id: hex, mirror, distinct: mirror !== hex, resilverDrawsOn: false as const }
}
/** A transaction group, after the ZFS rule that nothing is overwritten in place: the next state is written beside
 *  the old one, a single pointer is flipped, and only then is the old state freed. The atomic thing is the pointer
 *  and never the migration, and the group number is the receipt of that flip (textbook_qfs_txg). */
export const nextTxg = (txg: number, from: string, to: string) => ({ txg: txg + 1, from, to, pointer: to, frees: [from], atomic: 'pointer' as const })
/** A spacemap: one handle tail addresses sixteen to the twelfth variants (textbook_qfs_spacemap_span), which no
 *  bitmap of that space could hold, so what is taken is logged the way ZFS logs a metaslab, append only, each
 *  entry an allocation or a free, and what is in use is that log folded, never a bit for each variant. */
export const SPACEMAP_SPAN = 16n ** 12n
export const spacemapOf = (log: readonly { tail: string; alloc: boolean }[]) => {
  const held = new Set<string>()
  for (const entry of log) { if (entry.alloc) held.add(entry.tail); else held.delete(entry.tail) }
  return { span: SPACEMAP_SPAN.toString(), entries: log.length, allocated: held.size, free: (SPACEMAP_SPAN - BigInt(held.size)).toString(), appendOnly: true as const, bitmap: false as const }
}
/** Recordsize and ashift: a tail already has fixed-width views of it, forty-eight bits whole, thirty-two for a
 *  referrer handle, twenty-four for a colour, sixteen for one word, so the port names those widths and invents no
 *  second sizing notion. The ZFS recordsize is a suggested block size rather than a fixed one; these are exact
 *  widths, which is the one place this port departs from it, and it says so here rather than quietly. */
export const RECORD_WIDTHS = [48, 32, 24, 16] as const
/** A quota, kept apart from reachability because the two fail differently: a reachability break is silent and
 *  unrecoverable, while a quota breach is loud and reversible. After ZFS, a quota limits a dataset and everything
 *  under it, snapshots included, and a refquota limits the dataset alone (textbook_qfs_quota); neither is the
 *  reachability rule, and neither is derived from it. */
export const quotaOf = (own: number, below: number, quota: number | null, refquota: number | null) => ({
  own, below, whole: own + below, quota, refquota,
  overQuota: quota !== null && own + below > quota,
  overRefquota: refquota !== null && own > refquota,
  reversible: true as const,
  // the quota in the terms the ledger already keeps: what a dataset and its descendants consume is the debit, what
  // the quota allows is the credit, and the books balance exactly while nothing is over its limit, so no second
  // counter is kept beside them (textbook_qfs_quota_ledger)
  ledger: { lines: 2 as const, debits: own + below, credits: quota ?? own + below, net: (quota ?? own + below) - (own + below), parity: 0 as const, syndrome: quota !== null && own + below > quota ? 1 : 0, balanced: !(quota !== null && own + below > quota) },
})
/** Snapshot, clone, send and receive. A snapshot is a consistent image of a dataset at one point in time, created
 *  atomically; here every entry is already content-addressed and immutable, so a snapshot keeps nothing new and
 *  only names, under one txg, what the pool already holds. An incremental send is the stream from one snapshot to
 *  a later one, and the tree already runs that discipline: a messaging room is read after a sequence number and
 *  answers only what is new, so the send and receive doors stay the mailbox they are and this names the same
 *  shape in txg terms, adding no second door for it. A clone is a snapshot written on, which here is the next
 *  group taken from that snapshot rather than from the pool head. */
export const snapshotOf = (txg: number, ids: readonly string[]) => ({ txg, held: ids.length, ids: [...ids].sort(), readOnly: true as const, keeps: 0 as const })
export const sendStream = (fromTxg: number, toTxg: number, ids: readonly string[]) => ({ from: fromTxg, to: toTxg, incremental: fromTxg > 0, after: fromTxg, entries: ids.length, ids: [...ids].sort() })
export const cloneOf = (snapshot: { txg: number }, at: string) => ({ origin: snapshot.txg, txg: snapshot.txg + 1, at, writable: true as const })

/** The nil UUID built from the grouping RFC 9562 states, eight digits then four, four, four and twelve, so the
 *  object set derives it rather than keeping a second typed copy of what the tree already names. */
export const NIL = [8, 4, 4, 4, 12].map((digits) => '0'.repeat(digits)).join('-')

/** The pool improves when object 0 is the nil handle and its birth is the nil UUID, when every declared bonus
 *  type agrees with its own length, and when a folder that names nothing while holding nothing is reachable
 *  while one that holds a file its parent does not name is refused. */
export const improve = () => {
  const object = objectOf('00000000')
  const born = birthOf(NIL)
  const placed = object.path === `${DATASET}/0/0/0/0/0/0/0/0/index.ts` && object.span === SPAN.toString() && object.count === LEVELS && object.depth === 7 && object.fanout === FANOUT && object.bits === BITS
  const zero = born.path === object.path && born.checksum === NIL && born.dnode.bonus.program.length === 10 && born.dnode.bonus.program.every((n) => n === 0) && born.dnode.bonus.tail.length === 3 && born.dnode.bonus.tail.every((n) => n === 0) && born.birth.bits === 128 && born.birth.fanout === 65536 && born.birth.folders.length === 8 && born.birth.folders.every((group) => group === '0000') && born.birth.depth === 7
  const typed = bonusTyped().every((t) => t.holds) && born.dnode.bonustype === BONUS_DEFAULT && born.dnode.bonuslen === BONUS_TYPES[BONUS_DEFAULT].bonuslen && object.dnode.bonustype === null && object.dnode.bonuslen === 0 && bonusOf(NIL.slice(24)).words.every((w) => w === 0) && bonusOf(NIL.slice(24), 'rgb24').bits === 24 && bonusOf(NIL.slice(24), 'one48').words.length === 1
  const kept = reachable('00000000', [], {}).holds && reachable('00000000', [], { 'cirq.json': { bytes: 1, sha256: '0'.repeat(64) } }).unnamed.length === 1 && reachable('00000000', [], { 'index.test.ts': { bytes: 1, sha256: '0'.repeat(64) } }).holds
  const copied = dittoOf(NIL).distinct && dittoOf(NIL).mirror === 'f'.repeat(32) && dittoOf('6e31f4dd-aa9e-606f-ba88-0ea44f9471da').mirror.startsWith('91ce0b22') && nextTxg(0, NIL, NIL).txg === 1 && spacemapOf([{ tail: NIL.slice(24), alloc: true }]).allocated === 1 && spacemapOf([{ tail: NIL.slice(24), alloc: true }, { tail: NIL.slice(24), alloc: false }]).allocated === 0 && spacemapOf([]).span === SPACEMAP_SPAN.toString() && quotaOf(2, 3, 4, 2).overQuota && !quotaOf(2, 3, 4, 2).overRefquota && snapshotOf(1, [NIL]).keeps === 0 && sendStream(0, 1, [NIL]).incremental === false && sendStream(1, 2, [NIL]).incremental && cloneOf(snapshotOf(1, []), NIL).txg === 2 && RECORD_WIDTHS[0] === 48
  // the cache ported, walked as the audit was walked: an answer held, pushed out by cheaper newer ones, and asked
  // for again, where the ghost says it was held before and what recomputing it costs. A ghost outlives its own
  // eviction only while the recency list is under the bound, which is the paper own invariant, not a cost of this.
  const dear = { address: 'a'.repeat(32), bytes: 10, ms: 3274 }, plain = { address: 'b'.repeat(32), bytes: 10, ms: 3 }
  const cheap = { address: 'c'.repeat(32), bytes: 10, ms: 5 }, newer = { address: 'd'.repeat(32), bytes: 10, ms: 7 }
  const warm = arcWrite(arcWrite(arcOf(30), dear).arc, plain).arc
  const promoted = arcRead(warm, dear.address)
  const brim = arcWrite(promoted.arc, cheap).arc
  const pushed = arcWrite(brim, newer)
  const asked = arcWrite(pushed.arc, plain)
  const arced = arcRead(arcOf(1), NIL).hit === null && promoted.hit === 'recent' && pushed.evicted[0]?.address === plain.address && arcFacts(pushed.arc).ghostRecent === 1 && asked.was === 'recent' && asked.cost === plain.ms && asked.p > 0 && asked.p <= 30 && arcFacts(asked.arc).frequent === 2 && arcFacts(arcCost(asked.arc, plain.address, 42)).held === arcFacts(asked.arc).held && ARC_COST_WEIGHTED === false
  const stated = txgOf(1, 2).stale && txgOf(2, 2).current && txgOf(3, 2).ahead && !txgOf(2, 2).refuses && checksumOf().bits === 256 && !checksumOf().cnsa && checksumOf('sha512').cnsa && checksumOf('sha384').bits === CNSA_DIGEST_FLOOR && compressionOf().ported === false && compressionOf().digests === 'stored' && compressionOf('gzip').specifications.length === 2
  return { pkg: 'zfs' as const, placed, zero, typed, kept, copied, arced, stated, holds: placed && zero && typed && kept && copied && arced && stated, span: object.span, fanout: object.fanout, birthFanout: born.birth.fanout, bits: born.birth.bits, depth: object.depth, bonusTypes: Object.keys(BONUS_TYPES).length, spacemapSpan: SPACEMAP_SPAN.toString(), widths: RECORD_WIDTHS.length, checksums: Object.keys(CHECKSUMS).length, compressors: COMPRESSORS.length }
}

// QOS parts ported from ZFS below: the ARC, the checksum property, compression and the group a record names.
/** THE ARC, ported because ZFS does not cache by recency, and the reason is the fault this tree measured: the
 *  audit answered in 3 ms while it was held and in 3,274 ms once a stream of cheaper, newer answers had pushed it
 *  out, with 74 answers forgotten and the memory at 16,772,313 of its 16,777,216 bytes. That is recency failure as
 *  the textbooks state it, and the adaptive replacement cache is what ZFS uses in its place. The algorithm is
 *  Nimrod Megiddo and Dharmendra S. Modha's, published at USENIX FAST 2003, and it is ported from that paper and
 *  from ZFS own published design, never from OpenZFS source. The patents door read US6996676B2 (International
 *  Business Machines, Megiddo), filed and given priority 2002-11-14, granted 2006-02-07, under the rule
 *  textbook_patent_term_twenty_years; twenty years from that filing is 2022-11-14. No legal conclusion is drawn
 *  here and this port draws none. US8612689B2 of the same assignee, stable adaptive replacement cache processing,
 *  was filed 2012-07-03 and counts twenty years to 2032-07-03, so that later refinement is named here, not ported.
 *  Four lists: what is held by recency and what is held by frequency, and beside each a ghost of what it forgot.
 *  The ghosts are the reason the cache can tell a recomputation from a first computation, which no recency cache
 *  can. The target between the two moves toward whichever ghost answers, so the cache tunes itself rather than
 *  being told whether this tree reads by recency or by frequency. ZFS counts its own ARC in bytes rather than in
 *  pages of one size, and this port counts bytes with it, since an answer here is one text of its own length. */
export type ArcEntry = { address: string; bytes: number; ms: number }
export type Arc = { bound: number; p: number; recent: ArcEntry[]; frequent: ArcEntry[]; ghostRecent: ArcEntry[]; ghostFrequent: ArcEntry[] }
/** A qpu ADDITION beyond the ARC, designed and left off: an eviction weighted by what recomputing an answer costs,
 *  so that at equal bytes the 3 ms answer goes before the 3,274 ms one. Megiddo and Modha weigh recency against
 *  frequency and not cost, so this is this tree own and no part of the port, and it stays off until the author says. */
export const ARC_COST_WEIGHTED = false as const
export const arcOf = (bound: number): Arc => ({ bound, p: 0, recent: [], frequent: [], ghostRecent: [], ghostFrequent: [] })
const arcBytes = (list: readonly ArcEntry[]) => list.reduce((n, e) => n + e.bytes, 0)
const arcHolds = (list: readonly ArcEntry[], address: string) => list.find((e) => e.address === address)
const arcDrop = (list: readonly ArcEntry[], address: string) => list.filter((e) => e.address !== address)
/** A read: an answer held moves to the frequent list, since a second reference is what frequency means here. */
export const arcRead = (arc: Arc, address: string) => {
  const inRecent = arcHolds(arc.recent, address), held = inRecent ?? arcHolds(arc.frequent, address)
  if (held === undefined) return { arc, hit: null }
  return { arc: { ...arc, recent: arcDrop(arc.recent, address), frequent: [...arcDrop(arc.frequent, address), held] }, hit: inRecent === undefined ? 'frequent' as const : 'recent' as const }
}
/** The replacement the ARC makes room with: the recent list gives up its oldest while it holds more than the
 *  target, else the frequent list does, and what leaves a held list is remembered in that list ghost. */
const arcReplace = (arc: Arc, fromFrequentGhost: boolean, need: number) => {
  let a = arc; const evicted: ArcEntry[] = []
  while (arcBytes(a.recent) + arcBytes(a.frequent) + need > a.bound && a.recent.length + a.frequent.length > 0) {
    const takeRecent = a.recent.length > 0 && (arcBytes(a.recent) > a.p || (fromFrequentGhost && arcBytes(a.recent) === a.p) || a.frequent.length === 0)
    const gone = (takeRecent ? a.recent : a.frequent)[0]!
    evicted.push(gone)
    a = takeRecent ? { ...a, recent: a.recent.slice(1), ghostRecent: [...a.ghostRecent, gone] } : { ...a, frequent: a.frequent.slice(1), ghostFrequent: [...a.ghostFrequent, gone] }
  }
  return { arc: a, evicted }
}
/** The ghosts bounded as the paper bounds them: the recent list and its ghost never pass the bound together, and
 *  the four lists never pass twice it, so a ghost records what was held and is never a second cache. */
const arcTrim = (arc: Arc): Arc => {
  let a = arc
  while (a.ghostRecent.length > 0 && arcBytes(a.recent) + arcBytes(a.ghostRecent) > a.bound) a = { ...a, ghostRecent: a.ghostRecent.slice(1) }
  while (a.ghostFrequent.length > 0 && arcBytes(a.recent) + arcBytes(a.frequent) + arcBytes(a.ghostRecent) + arcBytes(a.ghostFrequent) > 2 * a.bound) a = { ...a, ghostFrequent: a.ghostFrequent.slice(1) }
  return a
}
/** A write after a read that missed. The ghosts answer what no recency cache can: was this answer held and
 *  forgotten, which is an eviction and carries what it cost last time, or never held, which is a first
 *  computation. The target moves by the bytes written, scaled by the ratio of the other ghost to the one that
 *  answered, as ZFS scales it, and stays between zero and the bound (textbook_qfs_arc_target). */
export const arcWrite = (arc: Arc, entry: ArcEntry) => {
  const ghostRecent = arcHolds(arc.ghostRecent, entry.address), ghostFrequent = arcHolds(arc.ghostFrequent, entry.address)
  const was = ghostRecent !== undefined ? 'recent' as const : ghostFrequent !== undefined ? 'frequent' as const : null
  const second = was !== null || arcHolds(arc.recent, entry.address) !== undefined || arcHolds(arc.frequent, entry.address) !== undefined
  const step = (answered: number, other: number) => entry.bytes * Math.max(Math.round(other / Math.max(answered, 1)), 1)
  const p = ghostRecent !== undefined ? Math.min(arc.p + step(arcBytes(arc.ghostRecent), arcBytes(arc.ghostFrequent)), arc.bound)
    : ghostFrequent !== undefined ? Math.max(arc.p - step(arcBytes(arc.ghostFrequent), arcBytes(arc.ghostRecent)), 0) : arc.p
  const cost = (ghostRecent ?? ghostFrequent)?.ms ?? null
  const base: Arc = { bound: arc.bound, p, recent: arcDrop(arc.recent, entry.address), frequent: arcDrop(arc.frequent, entry.address), ghostRecent: arcDrop(arc.ghostRecent, entry.address), ghostFrequent: arcDrop(arc.ghostFrequent, entry.address) }
  if (entry.bytes > arc.bound) return { arc: base, evicted: [] as ArcEntry[], was, cost, p }
  const made = arcReplace(base, ghostFrequent !== undefined, entry.bytes)
  const placed: Arc = second ? { ...made.arc, frequent: [...made.arc.frequent, entry] } : { ...made.arc, recent: [...made.arc.recent, entry] }
  return { arc: arcTrim(placed), evicted: made.evicted, was, cost, p }
}
/** What an answer cost to compute, written onto the entry the cache holds, so that when the bound forgets it the
 *  ghost still carries what recomputing it will cost: the exclusive milliseconds the door already measures. */
export const arcCost = (arc: Arc, address: string, ms: number): Arc => {
  const put = (list: ArcEntry[]) => list.map((e) => (e.address === address ? { ...e, ms } : e))
  return { ...arc, recent: put(arc.recent), frequent: put(arc.frequent) }
}
/** The cache as figures, for a reader that needs to know why a call cost what it cost: what is held against the
 *  bound, the target between recency and frequency, and every answer the bound forgot with what recomputing it
 *  costs, dearest first. */
export const arcFacts = (arc: Arc) => ({
  bound: arc.bound, p: arc.p, held: arc.recent.length + arc.frequent.length, bytes: arcBytes(arc.recent) + arcBytes(arc.frequent),
  recent: arc.recent.length, frequent: arc.frequent.length, recentBytes: arcBytes(arc.recent), frequentBytes: arcBytes(arc.frequent),
  ghostRecent: arc.ghostRecent.length, ghostFrequent: arc.ghostFrequent.length, costWeighted: ARC_COST_WEIGHTED,
  ghosts: [...arc.ghostRecent, ...arc.ghostFrequent].map((e) => ({ address: e.address, bytes: e.bytes, ms: e.ms })).sort((one, two) => two.ms - one.ms),
})
/** THE CHECKSUM AS A DATASET PROPERTY, which is how ZFS states it: fletcher4 by default, with sha256, sha512,
 *  skein and edonr selectable, and a cryptographic one required where blocks are deduplicated. Two quantities are
 *  at work in this tree and a reader cannot tell them apart today, because one value plays both parts. The ADDRESS
 *  is the name: the fold that says where an object lives, load-bearing for naming, and changing it would rename
 *  every object in the tree. The CHECKSUM is the integrity control carried beside the address, and it is the one a
 *  profile may strengthen. CNSA_CORE of the crypto door asks for SHA-384 or SHA-512, so sha256 sits below that
 *  floor (textbook_qfs_checksum_property) and a CNSA profile selects sha512 by property rather than by redesign.
 *  The default is not moved here: which the tree runs is the author choice. */
export const CHECKSUMS = { sha256: { bits: 256 }, sha384: { bits: 384 }, sha512: { bits: 512 } } as const
export type Checksum = keyof typeof CHECKSUMS
export const CHECKSUM_DEFAULT: Checksum = 'sha256'
export const CNSA_DIGEST_FLOOR = 384
export const checksumOf = (checksum: Checksum = CHECKSUM_DEFAULT) => {
  const spec = CHECKSUMS[checksum]
  if (!spec) throw new Error(proseFill(PROSE.quantumProcessingQfs_checksumUndeclared, String(checksum), Object.keys(CHECKSUMS).join(', ')))
  return { checksum, bits: spec.bits, digits: spec.bits / 4, cnsa: spec.bits >= CNSA_DIGEST_FLOOR, role: 'integrity' as const, beside: 'address' as const, names: false as const }
}
/** COMPRESSION, under the checksum and not over it. ZFS compresses a block and then checksums what it stores, so
 *  the digest a parent holds is the digest of the stored bytes; the order is what lets a parent check what it
 *  reads back without decompressing it first, which is why the parent-held digest above depends on this answer.
 *  ZFS offers lz4, lzjb, zle, gzip at levels one to nine and zstd, and its gzip is DEFLATE. This port names them
 *  and ports none yet: a codec is to be written from RFC 1951 and RFC 1952 rather than from OpenZFS source, and
 *  an unwritten codec is named here rather than claimed (textbook_qfs_compress_under_checksum). */
export const COMPRESSORS = ['off', 'lz4', 'lzjb', 'zle', 'gzip', 'zstd'] as const
export const COMPRESS_DEFAULT = 'off' as const
/** The codecs this port has written, each from its own specification. Membership of this set is what a record reads
 *  for ported, so the day DEFLATE lands from RFC 1951 the answer changes with the implementation and not with a
 *  flag anybody typed; while it is empty every codec answers false by measurement rather than by assertion. */
export const PORTED_COMPRESSORS: readonly (typeof COMPRESSORS)[number][] = []
export const compressionOf = (compression: (typeof COMPRESSORS)[number] = COMPRESS_DEFAULT) => ({ compression, ported: PORTED_COMPRESSORS.includes(compression), digests: 'stored' as const, specifications: compression === 'gzip' ? ['RFC 1951', 'RFC 1952'] : [] })
/** THE TRANSACTION GROUP A RECORD NAMES. A ZFS uberblock carries the group it describes and the pool takes the
 *  highest valid one, so that a record describes a state becomes a number rather than an assumption. This tree has
 *  the defect that invites it: a receipt can be correctly imprinted, verify against its own content, and still
 *  describe a different tree from the one it ships beside. Giving a birth a group and a record that birth makes
 *  the difference decidable (textbook_qfs_txg_current). This MEASURES and refuses nothing: whether a commit or a
 *  deploy may stop on a stale record is the author call, and it would be the first refusing probe in the tree. */
export const txgOf = (named: number, head: number) => ({ named, head, current: named === head, stale: named < head, ahead: named > head, refuses: false as const })
const zfs = { pkg: 'zfs' as const, dataset: DATASET, fanout: FANOUT, levels: LEVELS, bits: BITS, span: SPAN.toString(), object: objectOf, birth: birthOf, bonus: bonusOf, bonusTypes: BONUS_TYPES, bonusTyped, named: namedPayload, reachable, ditto: dittoOf, txg: nextTxg, spacemap: spacemapOf, widths: RECORD_WIDTHS, quota: quotaOf, snapshot: snapshotOf, send: sendStream, clone: cloneOf, improve }
export default zfs
/** THE CLAIM-TO-THEOREM MAP OF THIS PORT: every claim it makes, by name, against the theorem that decides it in the
 *  kernel. A record reads its verdict here rather than carrying a boolean somebody typed, and a claim whose theorem
 *  is absent is a claim this port does not make. The names are textbook paths, and the kernel accepting them is
 *  what makes an entry true. */
export const QFS_THEOREMS = {
  dnodeType: 'textbook_qfs_dnode_type',
  dnodeTypeFirst: 'textbook_qfs_dnode_type_first',
  reclaim: 'textbook_qfs_reclaim',
  quotaLedger: 'textbook_qfs_quota_ledger',
  txgCurrent: 'textbook_qfs_txg_current',
  txgReversible: 'textbook_qfs_txg_reversible',
  snapshotClone: 'textbook_qfs_snapshot_clone',
  checksumProperty: 'textbook_qfs_checksum_property',
  checksumBeside: 'textbook_qfs_checksum_beside',
  compressUnderChecksum: 'textbook_qfs_compress_under_checksum',
  arcEviction: 'textbook_qfs_arc_eviction',
} as const
