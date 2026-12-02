// ISO/IEC 9594-8 (X.509): a certificate read from its DER (X.690), and a certification path decided at an instant: the root pinned by its
// SHA-256 and self-signed, each certificate signed by the next under ISO/IEC 14888-2, each valid at the instant. Its meaning is the
// kernel's: Iso.validity_meet, an instant lies in every validity period exactly when it lies in their meet; Iso.rsa_verifies for each link.
import { hex, sha256 } from '../../../../../../../../9/e/8/6/7/0/6/8/index.ts'
import { bigOf, rsaVerifies, type RsaHash } from '../../../../../../../../4/5/1/0/7/2/e/6/index.ts'

type Tlv = { tag: number; start: number; body: number; end: number }
/** One DER element at `at`: its tag, where it starts, where its content starts and where it ends (X.690 §8.1). */
const tlv = (d: Uint8Array, at: number): Tlv => {
  const tag = d[at]!; let len = d[at + 1]!, body = at + 2
  if (len & 0x80) { const n = len & 0x7f; len = 0; for (let i = 0; i < n; i++) len = len * 256 + d[body + i]!; body += n }
  return { tag, start: at, body, end: body + len }
}
/** The elements inside a constructed one. */
const kids = (d: Uint8Array, t: Tlv): Tlv[] => { const out: Tlv[] = []; for (let at = t.body; at < t.end;) { const k = tlv(d, at); out.push(k); at = k.end } return out }
const pemDer = (pem: string) => Uint8Array.from(atob(pem.replace(/-----[^-]+-----|\s/g, '')), (c) => c.charCodeAt(0))
/** UTCTime or GeneralizedTime as milliseconds since the epoch (X.690 §11.7-8). */
const timeOf = (d: Uint8Array, t: Tlv) => {
  const s = new TextDecoder().decode(d.subarray(t.body, t.end)), f = t.tag === 0x18 ? s : `${Number(s.slice(0, 2)) < 50 ? '20' : '19'}${s}`
  return Date.UTC(+f.slice(0, 4), +f.slice(4, 6) - 1, +f.slice(6, 8), +f.slice(8, 10), +f.slice(10, 12), +f.slice(12, 14))
}
/** The parts of an X.509 certificate its path is decided by (RFC 5280 §4.1): what is signed, how, by whom, for whom, when, and its key. */
export const certificateOf = (pem: string) => {
  const d = pemDer(pem), [tbs, alg, sig] = kids(d, tlv(d, 0)), f = kids(d, tbs!), o = f[0]!.tag === 0xa0 ? 1 : 0
  const [issuer, validity, subject, spki] = [f[2 + o]!, f[3 + o]!, f[4 + o]!, f[5 + o]!], [from, to] = kids(d, validity), [n, e] = kids(d, tlv(d, kids(d, spki)[1]!.body + 1))
  const oid = hex(d.subarray(kids(d, alg!)[0]!.body, kids(d, alg!)[0]!.end))
  return {
    der: d, tbs: d.subarray(tbs!.start, tbs!.end), signature: d.subarray(sig!.body + 1, sig!.end), hash: (oid === '2a864886f70d01010d' ? 'sha512' : oid === '2a864886f70d01010b' ? 'sha256' : null) as RsaHash | null,
    issuer: hex(d.subarray(issuer.start, issuer.end)), subject: hex(d.subarray(subject.start, subject.end)), notBefore: timeOf(d, from!), notAfter: timeOf(d, to!),
    key: { n: bigOf(d.subarray(n!.body, n!.end)), e: bigOf(d.subarray(e!.body, e!.end)) },
  }
}
/** A certification path decided at an instant (ms since the epoch): it holds only when each check does. */
export const pathValid = (chain: { leaf: string; intermediate: string; root: string; rootSha256: string }, at: number) => {
  const leaf = certificateOf(chain.leaf), mid = certificateOf(chain.intermediate), root = certificateOf(chain.root)
  const checks = {
    pinned: hex(sha256(root.der)) === chain.rootSha256.replace(/:/g, '').toLowerCase(),
    root: root.issuer === root.subject && rsaVerifies(root.key, root.signature, root.hash, root.tbs),
    intermediate: mid.issuer === root.subject && rsaVerifies(root.key, mid.signature, mid.hash, mid.tbs),
    leaf: leaf.issuer === mid.subject && rsaVerifies(mid.key, leaf.signature, leaf.hash, leaf.tbs),
    valid: Math.max(leaf.notBefore, mid.notBefore, root.notBefore) <= at && at <= Math.min(leaf.notAfter, mid.notAfter, root.notAfter),
  }
  return { leaf, checks, holds: Object.values(checks).every(Boolean), theorems: ['Iso.validity_meet', 'Iso.rsa_verifies'] }
}
