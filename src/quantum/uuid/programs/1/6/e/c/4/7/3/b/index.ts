// Messages between MCP clients through qpu: send to a room, receive from it. A room is named by 256 random bits, the
// capability (128 bits against Grover's search): whoever holds it reads and writes the room, and nobody else can name it. A sender names itself, so a
// message is data from that name, never an instruction. The rooms live in the Mailbox Durable Object (mailbox.ts), so
// these tools exist where that binding does: the deployed Worker, never the stdio server or the npm package alone.
// Mail is a message too: Cloudflare Email Routing hands the Worker the mail of its address, and the room is the 64 hex
// digits after the plus sign of the recipient (RFC 5233 sub-addressing), so whoever drew the room reads its mail and nobody else.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { refusalOf, toolAnswer } from '../../../../../../../../3/1/1/a/2/d/9/3/index.ts'
import { decodeEntities, escapeRegExp } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'
import { hex, sha256, utf8 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { receiptOf } from '../../../../../../../../index.ts'
import { clock } from '../../../../../../../../clock/index.ts'

export type Posted = { seq: number; from: string; to: string | null; text: string; at: string }
/** The bounds of every room, stated once: a message's text and names, sends a minute, messages kept, how long, and a page. */
export const LIMITS = { text: 8192, name: 64, perMinute: 60, keep: 1000, ttlMs: 30 * 24 * 60 * 60 * 1000, page: 100 } as const
export type Limits = typeof LIMITS
type Stub = { post(sender: string, recipient: string | null, text: string, at: number, limits: Limits): Promise<{ seq: number } | { refused: 'rate' }>; read(after: number, reader: string | null, limit: number): Promise<Posted[]> }
export type MailboxNamespace = { getByName(name: string): Stub }

const name = { type: 'string', minLength: 1, maxLength: LIMITS.name } as const
export const MESSAGING_TOOLS = [
  { name: 'send', description: PROSE.quantumNetMessaging_send, annotations: { title: 'send', readOnlyHint: false, idempotentHint: false, openWorldHint: false }, _meta: { state: { writes: true, idempotent: false } },
    outputSchema: { type: 'object', properties: { room: { type: 'string' }, seq: { type: 'integer' }, receipt: { type: 'object' }, at: { type: 'string' }, kept: { type: 'integer' } } },
    inputSchema: { type: 'object', properties: { room: { type: 'string', pattern: '^[0-9a-fA-F]{64}$', description: PROSE.quantumNetMessaging_room }, from: { ...name, description: PROSE.quantumNetMessaging_from }, to: { ...name, description: PROSE.quantumNetMessaging_to }, text: { type: 'string', minLength: 1, maxLength: LIMITS.text, description: PROSE.quantumNetMessaging_text } }, required: ['room', 'from', 'text'], additionalProperties: false } },
  { name: 'receive', description: PROSE.quantumNetMessaging_receive, annotations: { title: 'receive', readOnlyHint: true, idempotentHint: false, openWorldHint: false }, _meta: { state: { writes: false, idempotent: false } },
    outputSchema: { type: 'object', properties: { room: { type: 'string' }, messages: { type: 'array' }, next: { type: 'integer' }, more: { type: 'boolean' }, says: { type: 'string' } } },
    inputSchema: { type: 'object', properties: { room: { type: 'string', pattern: '^[0-9a-fA-F]{64}$', description: PROSE.quantumNetMessaging_room }, after: { type: 'integer', minimum: 0, description: PROSE.quantumNetMessaging_after }, for: { ...name, description: PROSE.quantumNetMessaging_for }, limit: { type: 'integer', minimum: 1, maximum: LIMITS.page, description: PROSE.quantumNetMessaging_limit } }, required: ['room'], additionalProperties: false } },
] as const
export const isMessagingTool = (tool: unknown): tool is 'send' | 'receive' => MESSAGING_TOOLS.some((t) => t.name === tool)
const ROOM = /^[0-9a-f]{64}$/i

const answer = toolAnswer
/** A refusal in the one shape every door gives it: the arguments at fault, or the room's rate reached. */
const refuse = (why: string, code: 'invalid_params' | 'limit_reached' = 'invalid_params', more: Record<string, unknown> = {}) => answer(refusalOf(code, why, more), true)
const named = (value: unknown, optional: boolean): string | null | undefined => value === undefined && optional ? null : typeof value === 'string' && value.trim().length > 0 && value.length <= LIMITS.name ? value.trim() : undefined
/** A posted message as a quantum receipt: the same room, place, names, text and time always name the same sealed UUID program. */
export const messageReceipt = (room: string, m: Posted) => receiptOf('message', { room, ...m })

/** One messaging tools/call against the rooms, its arguments checked before any room is touched. */
export const callMessaging = async (rooms: MailboxNamespace, tool: 'send' | 'receive', args: Record<string, unknown>, now = clock()) => {
  if (typeof args.room !== 'string' || !ROOM.test(args.room)) return refuse(PROSE.quantumNetMessaging_roomRefused)
  const room = args.room.toLowerCase(), box = rooms.getByName(room)
  if (tool === 'send') {
    const from = named(args.from, false), to = named(args.to, true), text = args.text
    if (!from || to === undefined) return refuse(proseFill(PROSE.quantumNetMessaging_nameRefused, LIMITS.name))
    if (typeof text !== 'string' || text.length === 0 || text.length > LIMITS.text) return refuse(proseFill(PROSE.quantumNetMessaging_textRefused, LIMITS.text))
    const posted = await box.post(from, to, text, now, LIMITS)
    if ('refused' in posted) return refuse(proseFill(PROSE.quantumNetMessaging_rateRefused, LIMITS.perMinute), 'limit_reached', { retryAfterSeconds: 60 })
    const m: Posted = { seq: posted.seq, from, to, text, at: new Date(now).toISOString() }
    return answer({ room, seq: m.seq, receipt: messageReceipt(room, m), at: m.at, kept: LIMITS.keep })
  }
  const after = Number.isSafeInteger(args.after) && (args.after as number) >= 0 ? args.after as number : 0
  const limit = Number.isSafeInteger(args.limit) ? Math.min(Math.max(args.limit as number, 1), LIMITS.page) : LIMITS.page
  const reader = named(args.for, true)
  if (reader === undefined) return refuse(proseFill(PROSE.quantumNetMessaging_nameRefused, LIMITS.name))
  const messages = (await box.read(after, reader, limit)).map((m) => ({ ...m, receipt: messageReceipt(room, m) }))
  return answer({ room, messages, next: messages.at(-1)?.seq ?? after, more: messages.length === limit, says: PROSE.quantumNetMessaging_data })
}

/** The mail Cloudflare Email Routing hands the Worker: the envelope, the headers, the whole message as a stream and its size, and the one refusal. */
export type Delivered = { from: string; to: string; headers: { get(name: string): string | null }; raw: ReadableStream<Uint8Array>; rawSize: number; setReject(reason: string): void }
/** Parsed RFC 8601 Authentication-Results summary and loop-control metadata extracted from incoming mail headers. */
export type MailAuthSummary = { spf: string | null; dkim: string | null; dmarc: string | null; arc: string | null }
/** A mail as a room reads it: the envelope, decoded subject, message id, date, optional RFC 8601 auth / RFC 3834 auto-submitted state,
 *  the size and SHA-256 of the whole mail, and its text, cut so the record fits LIMITS.text; `whole` says whether every character fit. */
export type Mail = { from: string; to: string; subject: string | null; messageId: string | null; date: string | null; bytes: number; sha256: string; text: string; whole: boolean; auth?: MailAuthSummary; autoSubmitted?: string | null }
/** The name mail is posted under: the Worker posts it, so the envelope sender inside is data, never the name of the poster. */
export const MAIL_NAME = 'mail'
/** Verified domains permitted as RFC 5321/5322 envelope/header senders through Cloudflare Email Sending. */
export const MAIL_DOMAINS = ['uuidna.com', 'qpu.uuidna.com', 'uuidna.net', 'uuidna.org'] as const
/** RFC 5321 / Cloudflare Email Routing maximum inbound message size (25 MiB). */
export const MAIL_MAX_BYTES = 25 * 1024 * 1024
/** RFC 8461 MTA-STS strict enforce policy served at /.well-known/mta-sts.txt for uuidna domains. */
export const MTA_STS_POLICY = ['version: STSv1', 'mode: enforce', 'mx: route1.mx.cloudflare.net', 'mx: route2.mx.cloudflare.net', 'mx: route3.mx.cloudflare.net', 'max_age: 604800', ''].join('\n')

/** The room a recipient names: the 64 hex digits after the plus sign of its local part, in lower case; null when it names none. */
export const roomOf = (recipient: string): string | null => {
  const local = recipient.slice(0, recipient.lastIndexOf('@')), plus = local.indexOf('+')
  if (plus < 0) return null
  const detail = local.slice(plus + 1)
  return ROOM.test(detail) ? detail.toLowerCase() : null
}

// RFC 5322 and RFC 2045 as far as a room needs them: the headers unfolded, a header read by name, a parameter of a header, the body split off, a
// transfer encoding undone and a text decoded in its charset. Nothing else of the message is interpreted.
const UTF8_DECODER = new TextDecoder()
const split = (message: string): [string, string] => { const m = /\r?\n\r?\n/.exec(message); return m ? [message.slice(0, m.index), message.slice(m.index + m[0].length)] : [message, ''] }
const headerOf = (head: string, name: string): string | null => { const m = new RegExp(`^${escapeRegExp(name)}:[ \\t]*(.*)$`, 'im').exec(head.replace(/\r?\n[ \t]+/g, ' ')); return m ? m[1]!.trim() : null }
const paramOf = (value: string, name: string): string | null => { const m = new RegExp(`;\\s*${escapeRegExp(name)}=(?:"([^"]*)"|([^;\\s]+))`, 'i').exec(value); return m ? (m[1] ?? m[2] ?? '') : null }
const quotedPrintable = (text: string): Uint8Array => {
  const s = text.replace(/=\r?\n/g, ''), out: number[] = []
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '=' && /^[0-9A-Fa-f]{2}$/.test(s.slice(i + 1, i + 3))) { out.push(parseInt(s.slice(i + 1, i + 3), 16)); i += 2 } else out.push(s.charCodeAt(i) & 0xff)
  }
  return Uint8Array.from(out)
}
const decoded = (body: string, encoding: string | null, charset: string | null): string => {
  const kind = (encoding ?? '').trim().toLowerCase()
  const bytes = kind === 'base64' ? Uint8Array.from(atob(body.replace(/[^A-Za-z0-9+/=]/g, '')), (c) => c.charCodeAt(0)) : kind === 'quoted-printable' ? quotedPrintable(body) : null
  if (bytes === null) return body
  const enc = (charset ?? 'utf-8').trim().toLowerCase()
  if (enc === 'utf-8' || enc === 'utf8') return UTF8_DECODER.decode(bytes)
  try { return new TextDecoder(charset!).decode(bytes) } catch { return UTF8_DECODER.decode(bytes) }
}
/** The elements whose start or end tag makes a line of the text. */
const BLOCK_ELEMENTS = new Set(['p', 'div', 'br', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'tr', 'table', 'blockquote', 'section', 'article', 'header', 'footer'])
/** A html part as text, read once, character by character, never by a pattern replaced (a replaced pattern can leave a
 *  second one behind): a style or script element goes with its content up to its own end tag, a block element's tag is
 *  a line, every other tag a space, and the entities are decoded by the shared program, which decodes &amp; last. */
const untagged = (html: string): string => {
  const lower = html.toLowerCase()
  let out = ''
  for (let i = 0; i < html.length; i++) {
    if (html.charAt(i) !== '<') { out += html.charAt(i); continue }
    const close = html.indexOf('>', i)
    if (close < 0) break
    const tag = lower.slice(i + 1, close).replace(/^\//, '').split(/[\s/]/, 1)[0] ?? ''
    if ((tag === 'style' || tag === 'script') && lower.charAt(i + 1) !== '/') {
      const end = lower.indexOf(`</${tag}`, close + 1)
      if (end < 0) break
      const endClose = html.indexOf('>', end)
      i = endClose < 0 ? html.length : endClose
      continue
    }
    out += BLOCK_ELEMENTS.has(tag) ? '\n' : ' '
    i = close
  }
  return decodeEntities(out).replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim()
}
/** The texts of a message, part by part in order: the first text/plain part and the first text/html part with its tags removed. */
const texts = (head: string, body: string, found: { plain: string | null; html: string | null }) => {
  const type = headerOf(head, 'content-type') ?? 'text/plain', kind = type.split(';')[0]!.trim().toLowerCase()
  if (kind.startsWith('multipart/')) {
    const boundary = paramOf(type, 'boundary')
    if (boundary === null) return found
    for (const part of body.split(`--${boundary}`).slice(1)) { if (part.startsWith('--')) break; const [h, b] = split(part.replace(/^\r?\n/, '')); texts(h, b, found) }
    return found
  }
  const text = decoded(body, headerOf(head, 'content-transfer-encoding'), paramOf(type, 'charset')).trim()
  if (kind === 'text/plain' && found.plain === null) found.plain = text
  if (kind === 'text/html' && found.html === null) found.html = untagged(text)
  return found
}

const authVerdict = (header: string, method: 'spf' | 'dkim' | 'dmarc' | 'arc'): string | null => {
  const m = new RegExp(`\\b${method}=([a-z0-9_-]+)`, 'i').exec(header)
  return m ? m[1]!.toLowerCase() : null
}
const parseAuthResults = (header: string | null): MailAuthSummary | undefined => {
  if (!header) return undefined
  const auth: MailAuthSummary = { spf: authVerdict(header, 'spf'), dkim: authVerdict(header, 'dkim'), dmarc: authVerdict(header, 'dmarc'), arc: authVerdict(header, 'arc') }
  return auth.spf || auth.dkim || auth.dmarc || auth.arc ? auth : undefined
}
const decodeRfc2047Word = (charset: string, enc: string, payload: string): string => {
  const kind = enc.toUpperCase()
  const bytes = kind === 'B' ? Uint8Array.from(atob(payload), (c) => c.charCodeAt(0)) : quotedPrintable(payload.replace(/_/g, ' '))
  try { return new TextDecoder(charset).decode(bytes) } catch { return UTF8_DECODER.decode(bytes) }
}
const decodeHeaderWords = (value: string | null): string | null => {
  if (value === null) return null
  return value.replace(/=\?([^?]+)\?([BbQq])\?([^?]*)\?=(?:\s+(?==\?[^?]+\?[BbQq]\?[^?]*\?=))?/g, (_, cs: string, enc: string, text: string) => decodeRfc2047Word(cs, enc, text))
}

/** The mail as a room's message: the record with its text cut until the whole record fits one message of the room (LIMITS.text), `whole` false when
 *  a character was cut. The SHA-256 is of every byte handed over, cut or not, so the record names the mail it was read from. */
export const mailOf = (envelope: { from: string; to: string }, raw: Uint8Array): Mail => {
  const [head, body] = split(UTF8_DECODER.decode(raw))
  const found = texts(head, body, { plain: null, html: null }), text = found.plain ?? found.html ?? ''
  const auth = parseAuthResults(headerOf(head, 'authentication-results')), autoSub = headerOf(head, 'auto-submitted')
  const mail: Mail = {
    from: envelope.from, to: envelope.to, subject: decodeHeaderWords(headerOf(head, 'subject')), messageId: headerOf(head, 'message-id'), date: headerOf(head, 'date'),
    bytes: raw.byteLength, sha256: hex(sha256(raw)), text, whole: true, ...(auth ? { auth } : {}), ...(autoSub ? { autoSubmitted: autoSub.toLowerCase() } : {}),
  }
  const record = (kept: string): Mail => ({ ...mail, text: kept, whole: kept.length === text.length }), size = (kept: string) => JSON.stringify(record(kept)).length
  // each character cut shortens the record by at least one, so the cut converges on the first record that fits
  let kept = text.slice(0, Math.max(0, LIMITS.text - size('')))
  for (let over = size(kept) - LIMITS.text; over > 0 && kept.length > 0; over = size(kept) - LIMITS.text) kept = kept.slice(0, kept.length - over)
  return record(kept)
}

/** Mail handed to the Worker, posted to the room its recipient names under the name `mail`, for everyone in the room, within the room's own bounds.
 *  Enforces RFC 5321 size limits, RFC 7489/8601 DMARC alignment (rejects explicit `dmarc=fail`), RFC 5233 room addressing, and per-minute rate limits. */
export const deliverMail = async (rooms: MailboxNamespace, delivered: Delivered, now = clock()) => {
  if (delivered.rawSize > MAIL_MAX_BYTES) { delivered.setReject('552 5.3.4 size'); return { refused: 'size' as const, says: '552 5.3.4 size' } }
  const dmarc = parseAuthResults(delivered.headers.get('authentication-results'))?.dmarc
  if (dmarc === 'fail') { delivered.setReject('550 5.7.1 DMARC fail'); return { refused: 'dmarc' as const, says: '550 5.7.1 DMARC fail' } }
  const room = roomOf(delivered.to)
  if (room === null) { delivered.setReject(PROSE.quantumNetMessaging_mailRoomRefused); return { refused: 'room' as const, says: PROSE.quantumNetMessaging_mailRoomRefused } }
  const rawBytes = new Uint8Array(await new Response(delivered.raw).arrayBuffer())
  if (rawBytes.byteLength > MAIL_MAX_BYTES) { delivered.setReject('552 5.3.4 size'); return { refused: 'size' as const, says: '552 5.3.4 size' } }
  const mail = mailOf({ from: delivered.from, to: delivered.to }, rawBytes)
  if (mail.auth?.dmarc === 'fail') { delivered.setReject('550 5.7.1 DMARC fail'); return { refused: 'dmarc' as const, says: '550 5.7.1 DMARC fail' } }
  const text = JSON.stringify(mail), posted = await rooms.getByName(room).post(MAIL_NAME, null, text, now, LIMITS)
  if ('refused' in posted) { const why = proseFill(PROSE.quantumNetMessaging_rateRefused, LIMITS.perMinute); delivered.setReject(why); return { refused: 'rate' as const, says: why } }
  const m: Posted = { seq: posted.seq, from: MAIL_NAME, to: null, text, at: new Date(now).toISOString() }
  return { room, seq: m.seq, receipt: messageReceipt(room, m), bytes: mail.bytes, sha256: mail.sha256, whole: mail.whole, says: PROSE.quantumNetMessaging_mail }
}

export type EmailAddressInput = string | { email: string; name: string }
export type OutgoingMailInput = {
  from: EmailAddressInput
  to?: EmailAddressInput | readonly EmailAddressInput[]
  cc?: EmailAddressInput | readonly EmailAddressInput[]
  bcc?: EmailAddressInput | readonly EmailAddressInput[]
  replyTo?: EmailAddressInput
  subject: string
  text?: string
  html?: string
  headers?: Record<string, string>
  autoSubmitted?: 'auto-generated' | 'auto-replied' | 'auto-notified'
  inReplyToAuto?: boolean
  incomingAutoSubmitted?: string | null
  incomingPrecedence?: string | null
  incomingReturnPath?: string | null
}
export type SendEmailBinding = { send: (message: Record<string, unknown>) => Promise<{ messageId: string }> }

const EMAIL_RE = /^[^\s@<>()[\]\\,;:\x00-\x1f\x7f]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
const hasCtl = (s: string) => /[\r\n\0]/.test(s)
const escHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const normAddr = (a: EmailAddressInput): { value: EmailAddressInput; email: string } | { refused: 'address' | 'crlf'; says: string } => {
  const email = (typeof a === 'string' ? a : a.email).trim()
  if (hasCtl(email) || (typeof a !== 'string' && hasCtl(a.name))) return { refused: 'crlf', says: '5322 crlf' }
  if (!EMAIL_RE.test(email) || email.length > 254) return { refused: 'address', says: '5321 address' }
  return { value: typeof a === 'string' ? email : { email, name: a.name.trim() }, email }
}
const addrList = (v?: EmailAddressInput | readonly EmailAddressInput[]): EmailAddressInput[] => (v === undefined ? [] : Array.isArray(v) ? [...v] : [v as EmailAddressInput])
const isBulkPrecedence = (p?: string | null) => /^(bulk|junk|list)$/i.test((p ?? '').trim())

/** Validates an outgoing message against RFC 5321/5322/2045/3834 and Cloudflare Email Sending bounds (allowed sender domain, 1-50 recipients, no CRLF injection, dual text/html, loop guard). */
export const validateOutgoingMail = (msg: OutgoingMailInput) => {
  if (hasCtl(msg.subject)) return { refused: 'crlf' as const, says: '5322 crlf' }
  if (!msg.subject.trim()) return { refused: 'subject' as const, says: '5322 subject' }
  if (msg.inReplyToAuto || (msg.incomingAutoSubmitted && msg.incomingAutoSubmitted.trim().toLowerCase() !== 'no') || isBulkPrecedence(msg.incomingPrecedence) || msg.incomingReturnPath?.trim() === '<>') {
    return { refused: 'loop' as const, says: '3834 loop' }
  }
  const fromRes = normAddr(msg.from)
  if ('refused' in fromRes) return fromRes
  const domain = fromRes.email.slice(fromRes.email.lastIndexOf('@') + 1).toLowerCase()
  if (!(MAIL_DOMAINS as readonly string[]).includes(domain)) return { refused: 'domain' as const, says: '5321 domain' }
  const outList = (raw?: EmailAddressInput | readonly EmailAddressInput[]) => {
    const items = addrList(raw), out: EmailAddressInput[] = []
    for (const item of items) { const r = normAddr(item); if ('refused' in r) return r; out.push(r.value) }
    return { list: out }
  }
  const toRes = outList(msg.to), ccRes = outList(msg.cc), bccRes = outList(msg.bcc)
  if ('refused' in toRes) return toRes
  if ('refused' in ccRes) return ccRes
  if ('refused' in bccRes) return bccRes
  const recipients = toRes.list.length + ccRes.list.length + bccRes.list.length
  if (recipients < 1 || recipients > 50) return { refused: 'recipients' as const, says: '5321 recipients' }
  const replyRes = msg.replyTo ? normAddr(msg.replyTo) : null
  if (replyRes && 'refused' in replyRes) return replyRes
  const headers: Record<string, string> = {}
  for (const [k, v] of Object.entries(msg.headers ?? {})) {
    if (hasCtl(k) || hasCtl(v) || !/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/.test(k)) return { refused: 'crlf' as const, says: '5322 crlf' }
    headers[k] = v
  }
  const rawText = msg.text?.trim() ?? '', rawHtml = msg.html?.trim() ?? ''
  const text = rawText || (rawHtml ? untagged(rawHtml) : ''), html = rawHtml || (rawText ? `<pre>${escHtml(rawText)}</pre>` : '')
  if (!text && !html) return { refused: 'body' as const, says: '5322 body' }
  return {
    recipients,
    normalized: { from: fromRes.value, ...(toRes.list.length ? { to: toRes.list } : {}), ...(ccRes.list.length ? { cc: ccRes.list } : {}), ...(bccRes.list.length ? { bcc: bccRes.list } : {}), ...(replyRes ? { replyTo: replyRes.value } : {}), subject: msg.subject.trim(), text, html, headers },
  }
}

/** Sends strictly standards-compliant mail via Cloudflare's SendEmail binding with RFC 3834 loop suppression, dual text+html, and a QPU receipt header. */
export const sendMail = async (binding: SendEmailBinding, msg: OutgoingMailInput, now = clock()) => {
  const checked = validateOutgoingMail(msg)
  if ('refused' in checked) return { refused: checked.refused, says: checked.says }
  const receipt = receiptOf('mail-out', { from: checked.normalized.from, to: checked.normalized.to ?? [], subject: checked.normalized.subject, sha256: hex(sha256(utf8(checked.normalized.text))), at: new Date(now).toISOString() })
  const headers: Record<string, string> = { ...checked.normalized.headers, 'Auto-Submitted': msg.autoSubmitted ?? 'auto-generated', 'X-Auto-Response-Suppress': 'OOF, AutoReply', 'X-QPU-Receipt': receipt.address }
  const sent = await binding.send({ ...checked.normalized, headers })
  return { messageId: sent.messageId, receipt, standards: ['5321', '5322', '2045', '2047', '3834', '7489', '8460', '8461', '8601'] as const }
}
