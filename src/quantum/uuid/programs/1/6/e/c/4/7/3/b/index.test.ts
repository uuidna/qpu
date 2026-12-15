// The messaging tools against an in-memory room with the Mailbox's contract: ordered sequence numbers, a reader's view,
// the per-minute share and the retention. The Durable Object's SQL itself answers in the Worker (wrangler dev e2e).
import test from 'node:test'
import assert from 'node:assert/strict'
import { LIMITS, MAIL_DOMAINS, MAIL_MAX_BYTES, MAIL_NAME, MESSAGING_TOOLS, MTA_STS_POLICY, callMessaging, deliverMail, mailOf, roomOf, sendMail, validateOutgoingMail, type Delivered, type Limits, type Mail, type MailboxNamespace, type Posted } from './index.ts'
import { hex, sha256 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'

const memory = (): MailboxNamespace => {
  const rooms = new Map<string, { seq: number; rows: (Posted & { t: number })[] }>()
  return { getByName: (name) => {
    const room = rooms.get(name) ?? rooms.set(name, { seq: 0, rows: [] }).get(name)!
    return {
      post: async (from: string, to: string | null, text: string, at: number, limits: Limits) => {
        if (room.rows.filter((r) => r.t > at - 60_000).length >= limits.perMinute) return { refused: 'rate' as const }
        room.rows.push({ seq: ++room.seq, from, to, text, at: new Date(at).toISOString(), t: at })
        room.rows = room.rows.filter((r) => r.seq > room.seq - limits.keep && r.t >= at - limits.ttlMs)
        return { seq: room.seq }
      },
      read: async (after: number, reader: string | null, limit: number) => room.rows.filter((r) => r.seq > after && (reader === null || r.to === null || r.to === reader || r.from === reader)).slice(0, limit).map(({ t: _t, ...m }) => m),
    }
  } }
}
const room = '6f1c2a3e8b4d4c5e9f60718293a4b5c6'.repeat(2)
const s = (r: { structuredContent: Record<string, unknown> }) => r.structuredContent as any

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a room carries messages in order, a reader resumes after its last sequence number, and a message to a name reaches that name only. */
test('a room carries messages in order, a reader resumes after its last sequence number, and a message to a name reaches that name only', async () => {
  const rooms = memory()
  const a = s(await callMessaging(rooms, 'send', { room, from: 'qpu-readme', text: 'merge my branch first' }, 1_000))
  const b = s(await callMessaging(rooms, 'send', { room, from: 'blissful', to: 'qpu-readme', text: 'agreed' }, 2_000))
  await callMessaging(rooms, 'send', { room, from: 'blissful', to: 'someone-else', text: 'not for you' }, 3_000)
  assert.deepEqual([a.seq, b.seq], [1, 2])
  assert.match(a.receipt.address, /^[0-9a-f]{8}-/)
  assert.equal(a.receipt.sealed, true)
  const all = s(await callMessaging(rooms, 'receive', { room }))
  assert.deepEqual(all.messages.map((m: Posted) => m.text), ['merge my branch first', 'agreed', 'not for you'])
  assert.equal(all.next, 3)
  const mine = s(await callMessaging(rooms, 'receive', { room, for: 'qpu-readme' }))
  assert.deepEqual(mine.messages.map((m: Posted) => m.seq), [1, 2])
  const after = s(await callMessaging(rooms, 'receive', { room, after: 2 }))
  assert.deepEqual(after.messages.map((m: Posted) => m.seq), [3])
  assert.equal(all.messages[0].receipt.address, a.receipt.address, 'the address a send answers is the address the message is read under')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a room is 256 bits, names and text are bounded, and a room takes its share a minute and no more. */
test('a room is 256 bits, names and text are bounded, and a room takes its share a minute and no more', async () => {
  const rooms = memory()
  assert.equal((await callMessaging(rooms, 'send', { room: 'general', from: 'a', text: 'x' })).isError, true)
  assert.equal((await callMessaging(rooms, 'send', { room: '6f1c2a3e-8b4d-4c5e-9f60-718293a4b5c6', from: 'a', text: 'x' })).isError, true, 'a UUID is 122 bits: too few for a room')
  assert.equal((await callMessaging(rooms, 'send', { room, from: '', text: 'x' })).isError, true)
  assert.equal((await callMessaging(rooms, 'send', { room, from: 'a', text: 'x'.repeat(LIMITS.text + 1) })).isError, true)
  for (let i = 0; i < LIMITS.perMinute; i++) assert.equal((await callMessaging(rooms, 'send', { room, from: 'a', text: `${i}` }, 10_000 + i)).isError, false)
  const over = await callMessaging(rooms, 'send', { room, from: 'a', text: 'one too many' }, 10_000 + LIMITS.perMinute)
  assert.equal(over.isError, true)
  assert.equal((await callMessaging(rooms, 'send', { room, from: 'a', text: 'a minute later' }, 80_000)).isError, false)
  assert.deepEqual(MESSAGING_TOOLS.map((t) => t.name), ['send', 'receive'])
})

const utf8 = (s: string) => new TextEncoder().encode(s)
/** A mail as Email Routing hands it: the envelope, the headers read from the raw message, the raw as a stream, and a refusal that is remembered. */
const delivered = (from: string, to: string, raw: string): Delivered & { rejected: string | null } => {
  const bytes = utf8(raw), head = raw.split(/\r?\n\r?\n/)[0]!
  const mail: Delivered & { rejected: string | null } = {
    from, to, rawSize: bytes.byteLength, rejected: null,
    headers: { get: (name) => new RegExp(`^${name}:[ \\t]*(.*)$`, 'im').exec(head)?.[1]?.trim() ?? null },
    raw: new Blob([bytes]).stream(),
    setReject: (reason) => { mail.rejected = reason },
  }
  return mail
}
const parsed = (m: Posted): Mail => JSON.parse(m.text)
const NEWS = [
  'From: News <news@example.com>', `To: qpu+${room}@example.com`, 'Subject: Topic updated', 'Message-ID: <42@example.com>', 'Date: Sat, 13 Dec 2026 10:00:00 +0000',
  'MIME-Version: 1.0', 'Content-Type: multipart/alternative; boundary="b1"', '', 'preamble', '--b1', 'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: quoted-printable', '',
  'Cryptography was updated =E2=80=94 read it at https://example.com/topic=', 's', '--b1', 'Content-Type: text/html; charset=utf-8', '', '<html><body><p>Cryptography was <b>updated</b></p></body></html>', '--b1--', '',
].join('\r\n')

/** ISO/IEC/IEEE 29119-3 test case. Identifier: mail names its room after the plus sign, is posted under the name mail with the hash of the whole, and reads back as a message of that room. */
test('mail names its room after the plus sign, is posted under the name mail with the hash of the whole, and reads back as a message of that room', async () => {
  const rooms = memory(), mail = delivered('news@example.com', `qpu+${room.toUpperCase()}@example.com`, NEWS)
  const r = await deliverMail(rooms, mail, 5_000)
  assert.equal(mail.rejected, null)
  if (!('seq' in r)) assert.fail(`refused: ${r.says}`)
  assert.equal(r.room, room, 'the room is read in lower case')
  assert.deepEqual([r.seq, r.whole, r.bytes, r.sha256], [1, true, utf8(NEWS).byteLength, hex(sha256(utf8(NEWS)))])
  assert.equal(r.receipt.sealed, true)
  const read = s(await callMessaging(rooms, 'receive', { room, for: MAIL_NAME }))
  assert.equal(read.messages.length, 1)
  const m = parsed(read.messages[0])
  assert.deepEqual([m.from, m.subject, m.messageId, m.date, m.whole], ['news@example.com', 'Topic updated', '<42@example.com>', 'Sat, 13 Dec 2026 10:00:00 +0000', true])
  assert.equal(m.text, 'Cryptography was updated — read it at https://example.com/topics', 'the text/plain part, its quoted-printable undone and its soft break joined')
  assert.equal(read.messages[0].receipt.address, r.receipt.address, 'the receipt the delivery answers is the receipt the mail is read under')
  assert.equal(roomOf('qpu+6f1c2a3e-8b4d-4c5e-9f60-718293a4b5c6@example.com'), null, 'a UUID is 122 bits: too few for a room')
  assert.equal(roomOf('qpu@example.com'), null)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: mail that names no room is refused with the reason and nothing is posted; a room that took its share refuses the next mail the same way. */
test('mail that names no room is refused with the reason and nothing is posted; a room that took its share refuses the next mail the same way', async () => {
  const rooms = memory(), none = delivered('news@example.com', 'qpu@example.com', NEWS)
  const r = await deliverMail(rooms, none, 5_000)
  assert.deepEqual([('refused' in r) ? r.refused : null, none.rejected === r.says, typeof none.rejected], ['room', true, 'string'])
  for (let i = 0; i < LIMITS.perMinute; i++) assert.equal('seq' in (await deliverMail(rooms, delivered('news@example.com', `qpu+${room}@example.com`, NEWS), 10_000 + i)), true)
  const over = delivered('news@example.com', `qpu+${room}@example.com`, NEWS), refused = await deliverMail(rooms, over, 10_000 + LIMITS.perMinute)
  assert.deepEqual([('refused' in refused) ? refused.refused : null, over.rejected === refused.says], ['rate', true])
  assert.equal(s(await callMessaging(rooms, 'receive', { room })).messages.length, LIMITS.perMinute)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a mail longer than a message is cut to fit one message and says so, a html-only mail is read without its tags, and base64 is undone. */
test('a mail longer than a message is cut to fit one message and says so, a html-only mail is read without its tags, and base64 is undone', () => {
  const long = ['Subject: long', 'Content-Type: text/plain', '', 'x'.repeat(LIMITS.text * 2)].join('\n')
  const cut = mailOf({ from: 'a@example.com', to: `qpu+${room}@example.com` }, utf8(long))
  assert.deepEqual([cut.whole, JSON.stringify(cut).length <= LIMITS.text, cut.text.length > LIMITS.text / 2, cut.bytes], [false, true, true, utf8(long).byteLength])
  const html = ['Subject: html', 'Content-Type: text/html; charset=utf-8', 'Content-Transfer-Encoding: base64', '', btoa('<html><style>p{}</style><body><h1>News</h1><p>A &amp; B</p></body></html>')].join('\r\n')
  assert.equal(mailOf({ from: 'a@example.com', to: 'b@example.com' }, utf8(html)).text, 'News\nA & B')
  // a script's content holds a tag of its own and goes with it; an entity spelled out (&amp;lt;) is decoded once, not twice
  const nested = ['Subject: html', 'Content-Type: text/html', '', '<div>x<script>var a = "<b>";</script>y</div><p>&amp;lt;b&amp;gt; stays literal</p>'].join('\r\n')
  assert.equal(mailOf({ from: 'a@example.com', to: 'b@example.com' }, utf8(nested)).text, 'xy\n&lt;b&gt; stays literal')
  const bare = mailOf({ from: 'a@example.com', to: 'b@example.com' }, utf8('no headers at all'))
  assert.deepEqual([bare.subject, bare.messageId, bare.text, bare.whole], [null, null, '', true])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: incoming and outgoing mail enforce DMARC, RFC 2047, RFC 3834 loop suppression, CRLF protection, and QPU receipts */
test('incoming and outgoing mail enforce DMARC, RFC 2047, RFC 3834 loop suppression, CRLF protection, and QPU receipts', async () => {
  const rooms = memory()
  const rfc2047Raw = [
    'From: sender@example.com',
    `To: qpu+${room}@uuidna.com`,
    'Subject: =?UTF-8?B?U1RBUiDwn5Kv?= =?UTF-8?Q?_check?=',
    'Authentication-Results: mx.cloudflare.net; spf=pass; dkim=pass; dmarc=pass; arc=none',
    'Auto-Submitted: auto-replied',
    '',
    'ok',
  ].join('\r\n')
  const decoded = mailOf({ from: 'sender@example.com', to: `qpu+${room}@uuidna.com` }, utf8(rfc2047Raw))
  assert.equal(decoded.subject, 'STAR 💯 check')
  assert.deepEqual(decoded.auth, { spf: 'pass', dkim: 'pass', dmarc: 'pass', arc: 'none' })
  assert.equal(decoded.autoSubmitted, 'auto-replied')

  const spoofed = delivered('spoof@example.com', `qpu+${room}@uuidna.com`, [
    'From: spoof@example.com',
    'Authentication-Results: mx.cloudflare.net; spf=fail; dkim=fail; dmarc=fail',
    '',
    'spoofed',
  ].join('\r\n'))
  const dmarcRes = await deliverMail(rooms, spoofed, 9_000)
  assert.equal('refused' in dmarcRes ? dmarcRes.refused : null, 'dmarc')
  assert.equal(spoofed.rejected, '550 5.7.1 DMARC fail')

  const big = delivered('big@example.com', `qpu+${room}@uuidna.com`, 'Subject: big\r\n\r\nhi')
  big.rawSize = MAIL_MAX_BYTES + 1
  const sizeRes = await deliverMail(rooms, big, 9_001)
  assert.equal('refused' in sizeRes ? sizeRes.refused : null, 'size')
  assert.match(MTA_STS_POLICY, /^version: STSv1\nmode: enforce\n/)
  assert.ok(MAIL_DOMAINS.some((d) => d === 'uuidna.com'))

  const d = validateOutgoingMail({ from: 'x@evil.example', to: 'u@example.com', subject: 'hi', text: 'body' })
  assert.equal('refused' in d ? d.refused : null, 'domain')
  const crlf = validateOutgoingMail({ from: 'qpu@uuidna.com', to: 'u@example.com', subject: 'hi\r\nBcc: z@example.com', text: 'body' })
  assert.equal('refused' in crlf ? crlf.refused : null, 'crlf')
  const loopAuto = validateOutgoingMail({ from: 'qpu@uuidna.com', to: 'u@example.com', subject: 're', text: 'body', incomingAutoSubmitted: 'auto-generated' })
  assert.equal('refused' in loopAuto ? loopAuto.refused : null, 'loop')
  const loopBounce = validateOutgoingMail({ from: 'qpu@uuidna.com', to: 'u@example.com', subject: 're', text: 'body', incomingReturnPath: '<>' })
  assert.equal('refused' in loopBounce ? loopBounce.refused : null, 'loop')

  const sentPayloads: Record<string, unknown>[] = []
  const binding = { send: async (m: Record<string, unknown>) => { sentPayloads.push(m); return { messageId: '<out-1@uuidna.com>' } } }
  const out = await sendMail(binding, { from: { email: 'qpu@uuidna.com', name: 'QPU' }, to: 'user@example.com', subject: 'Status report', text: 'All gates hold <100%>' }, 12_000)
  assert.equal('refused' in out, false)
  if ('messageId' in out) {
    assert.equal(out.messageId, '<out-1@uuidna.com>')
    assert.equal(out.receipt.sealed, true)
    assert.equal(sentPayloads[0]?.html, '<pre>All gates hold &lt;100%&gt;</pre>')
    const hdrs = sentPayloads[0]?.headers as Record<string, string>
    assert.equal(hdrs['Auto-Submitted'], 'auto-generated')
    assert.equal(hdrs['X-Auto-Response-Suppress'], 'OOF, AutoReply')
    assert.equal(hdrs['X-QPU-Receipt'], out.receipt.address)
  }
})
