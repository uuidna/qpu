// SHA-256 and HMAC-SHA256 as pure functions over bytes, so the handler verifies a Stripe signature without the host's crypto
// and the same code runs in a test, a Worker and a browser. FIPS 180-4; RFC 2104.
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
/** FIPS 180-4 §4.2.2-3 and §5.3.3-5: the constants are the first 64 bits of the fractional parts of the cube roots of the first 80 primes, the
 *  initial hash those of the square roots of the first 8; SHA-256 keeps the first 64 constants and the first 32 bits of each; derived, never copied */
const PRIMES: number[] = []; for (let n = 2; PRIMES.length < 80; n++) if (PRIMES.every((p) => n % p)) PRIMES.push(n)
const root = (x: bigint, k: bigint) => { let r = 1n << BigInt(Math.ceil(x.toString(2).length / Number(k))), y; while ((y = ((k - 1n) * r + x / r ** (k - 1n)) / k) < r) r = y; return r }
const M64 = (1n << 64n) - 1n, K512 = PRIMES.map((p) => root(BigInt(p) << 192n, 3n) & M64), H512 = PRIMES.slice(0, 8).map((p) => root(BigInt(p) << 128n, 2n) & M64)
/** FIPS 180-4 §5.3.4: SHA-384's initial hash is the first 64 bits of the fractional parts of the square roots of the 9th through 16th primes; derived, never copied */
const H384 = PRIMES.slice(8, 16).map((p) => root(BigInt(p) << 128n, 2n) & M64)
const K = Int32Array.from(K512.slice(0, 64), (x) => Number(x >> 32n)) // no cap: SHA-256's fixed 64 round constants, structural — not a read or walk cap
const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n))
const ENCODER = new TextEncoder()
export const utf8 = (s: string): Uint8Array => ENCODER.encode(s)
export const hex = (b: Uint8Array): string => [...b].map((x) => x.toString(16).padStart(2, '0')).join('')
/** The bytes of a hex string (either case); throws on an odd length or a non-hex digit rather than reading a wrong byte. */
export const unhex = (s: string): Uint8Array => { if (s.length % 2 || /[^0-9a-f]/i.test(s)) throw new RangeError(PROSE.quantumProcessingHashes_unhex); return Uint8Array.from({ length: s.length / 2 }, (_, i) => parseInt(s.slice(2 * i, 2 * i + 2), 16)) }
/** A scheme's key pair: the half to publish and the half to keep. */
export type KeyPair = { publicKey: Uint8Array; secretKey: Uint8Array }
/** n bytes from the platform's cryptographic generator. */
export const randomBytes = (n: number): Uint8Array => crypto.getRandomValues(new Uint8Array(n))
/** Equal length and bytes, in time independent of where they differ. */
export const equalBytes = (a: Uint8Array, b: Uint8Array): boolean => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i += 1) d |= a[i]! ^ b[i]!; return d === 0 }
/** The Merkle–Damgård padding SHA-256, SHA-1 (big-endian) and MD5 (little-endian) share: the message, 0x80, zeros to a 64-byte block, its bit length last. */
const mdPad = (message: Uint8Array, le = false, bitLength = message.length * 8): DataView => {
  if (!Number.isSafeInteger(bitLength) || bitLength < 0 || bitLength > message.length * 8) throw new RangeError(PROSE.quantumProcessingHashes_bitLength)
  const used = Math.ceil(bitLength / 8), partial = bitLength & 7, padded = new Uint8Array(Math.ceil((bitLength + 65) / 512) * 64), dv = new DataView(padded.buffer)
  padded.set(message.subarray(0, used))
  if (partial) padded[used - 1] = (padded[used - 1]! & (0xff << (8 - partial))) | (0x80 >> partial); else padded[used] = 0x80
  dv.setUint32(padded.length - (le ? 4 : 8), Math.floor(bitLength / 0x100000000), le); dv.setUint32(padded.length - (le ? 8 : 4), bitLength >>> 0, le); return dv
}

/** SHA-256 of bytes (FIPS 180-4). O(n), all int32: Int32Arrays wrap mod 2^32 on store, so no word becomes a double. */
/** One SHA-256 compression (FIPS 180-4 §6.2.2) of the 64 bytes at off into h, w the 64-word schedule. */
const sha256Block = (h: Int32Array, dv: DataView, off: number, w: Int32Array): void => {
  for (let i = 0; i < 16; i++) w[i] = dv.getInt32(off + i * 4)
  for (let i = 16; i < 64; i++) { const x = w[i - 15]!, y = w[i - 2]!; w[i] = w[i - 16]! + (rotr(x, 7) ^ rotr(x, 18) ^ (x >>> 3)) + w[i - 7]! + (rotr(y, 17) ^ rotr(y, 19) ^ (y >>> 10)) }
  let a = h[0]!, b = h[1]!, c = h[2]!, d = h[3]!, e = h[4]!, f = h[5]!, g = h[6]!, hh = h[7]!
  for (let i = 0; i < 64; i++) {
    const t1 = (hh + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i]! + w[i]!) | 0
    const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0
    hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0
  }
  h[0] = h[0]! + a; h[1] = h[1]! + b; h[2] = h[2]! + c; h[3] = h[3]! + d; h[4] = h[4]! + e; h[5] = h[5]! + f; h[6] = h[6]! + g; h[7] = h[7]! + hh
}
const sha256Out = (h: Int32Array, bytesOut: number): Uint8Array => { const out = new Uint8Array(32), ov = new DataView(out.buffer); h.forEach((x, i) => ov.setInt32(i * 4, x)); return out.slice(0, bytesOut) }
/** SHA-256 of bytes (FIPS 180-4). O(n), all int32: Int32Arrays wrap mod 2^32 on store, so no word becomes a double. */
const sha256Family = (message: Uint8Array, initial: readonly number[], bytesOut: number, bitLength?: number): Uint8Array => {
  const h = Int32Array.from(initial), dv = mdPad(message, false, bitLength), w = new Int32Array(64)
  for (let off = 0; off < dv.byteLength; off += 64) sha256Block(h, dv, off, w)
  return sha256Out(h, bytesOut)
}
const IV256 = H512.map((x) => Number(x >> 32n))
/** FIPS 180-4 §5.3.2: SHA-224's initial hash is the second 32 bits of the fractional parts of the square roots of the 9th–16th primes. */
const IV224 = PRIMES.slice(8, 16).map((p) => Number((root(BigInt(p) << 128n, 2n) & M64) & 0xffffffffn))
export const sha256 = (message: Uint8Array, bitLength?: number): Uint8Array => sha256Family(message, IV256, 32, bitLength)
/** SHA-224 (FIPS 180-4 §6.3): SHA-256's compression from IV224, the digest its first 28 bytes; a pre-hash HashML-DSA admits. */
export const sha224 = (message: Uint8Array, bitLength?: number): Uint8Array => sha256Family(message, IV224, 28, bitLength)
const sha256StreamOf = (initial: readonly number[], bytesOut: number): Sha512Stream => {
  const h = Int32Array.from(initial), w = new Int32Array(64), buffer = new Uint8Array(64)
  let fill = 0, total = 0, done = false
  const stream: Sha512Stream = {
    update(bytes) {
      if (done) throw new Error(PROSE.quantumProcessingHashes_streamDone)
      let i = 0; total += bytes.length
      if (fill > 0) { const take = Math.min(64 - fill, bytes.length); buffer.set(bytes.subarray(0, take), fill); fill += take; i = take; if (fill === 64) { sha256Block(h, new DataView(buffer.buffer), 0, w); fill = 0 } }
      const whole = (bytes.length - i) & ~63
      if (whole > 0) { const dv = new DataView(bytes.buffer, bytes.byteOffset + i, whole); for (let off = 0; off < whole; off += 64) sha256Block(h, dv, off, w); i += whole }
      if (i < bytes.length) { buffer.set(bytes.subarray(i), 0); fill = bytes.length - i }
      return stream
    },
    digest() {
      if (done) throw new Error(PROSE.quantumProcessingHashes_streamDone)
      done = true
      const bitLength = total * 8, block = new Uint8Array((total % 64) + 9 <= 64 ? 64 : 128), dv = new DataView(block.buffer)
      block.set(buffer.subarray(0, fill)); block[fill] = 0x80
      dv.setUint32(block.length - 8, Math.floor(bitLength / TWO32)); dv.setUint32(block.length - 4, bitLength >>> 0)
      for (let off = 0; off < block.length; off += 64) sha256Block(h, dv, off, w)
      return sha256Out(h, bytesOut)
    },
  }
  return stream
}
export const sha256Stream = (): Sha512Stream => sha256StreamOf(IV256, 32)
export const sha224Stream = (): Sha512Stream => sha256StreamOf(IV224, 28)
export const hmacSha256 = (key: Uint8Array, message: Uint8Array): Uint8Array => {
  const k = key.length > 64 ? sha256(key) : key
  const padded = (x: number, rest: Uint8Array) => { const b = new Uint8Array(64 + rest.length); b.set(rest, 64); for (let i = 0; i < 64; i++) b[i] = (k[i] ?? 0) ^ x; return b }
  return sha256(padded(0x5c, sha256(padded(0x36, message))))
}
/** Equal in constant time, so a signature check leaks nothing by timing. */
export const sameHex = (a: string, b: string): boolean => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0 }

/** RFC 6962 Merkle tree over SHA-256: the Certificate Transparency log the attest tool reads a tree head of IS this tree; a client verifies an
 *  entry's inclusion here. Empty = SHA-256(); leaf = SHA-256(0x00 ‖ d); node = SHA-256(0x01 ‖ left ‖ right); the split is the largest power of two below n. */
/** The bytes of each part in order, in one new array. */
export const concatBytes = (...a: Uint8Array[]): Uint8Array => { const n = a.reduce((s, x) => s + x.length, 0), o = new Uint8Array(n); let p = 0; for (const x of a) { o.set(x, p); p += x.length } return o }
const LEAF = new Uint8Array([0]), NODE = new Uint8Array([1])
const splitPow2 = (n: number): number => { let k = 1; while (k * 2 < n) k *= 2; return k }
export const merkleLeafHash = (d: Uint8Array): Uint8Array => sha256(concatBytes(LEAF, d))
export const merkleRoot = (leaves: readonly Uint8Array[]): Uint8Array => {
  if (leaves.length === 0) return sha256(new Uint8Array(0))
  if (leaves.length === 1) return merkleLeafHash(leaves[0]!)
  const k = splitPow2(leaves.length)
  return sha256(concatBytes(NODE, merkleRoot(leaves.slice(0, k)), merkleRoot(leaves.slice(k))))
}
/** The audit path proving leaf m is in the tree of n: each sibling hash bottom-up with its side (right: the sibling is to the right of us). */
export const merkleProof = (leaves: readonly Uint8Array[], m: number): { hash: Uint8Array; right: boolean }[] => {
  const n = leaves.length
  if (n <= 1) return []
  const k = splitPow2(n)
  return m < k
    ? [...merkleProof(leaves.slice(0, k), m), { hash: merkleRoot(leaves.slice(k)), right: true }]
    : [...merkleProof(leaves.slice(k), m - k), { hash: merkleRoot(leaves.slice(0, k)), right: false }]
}
/** Verify an entry's inclusion: fold the leaf up its audit path and compare to the tree head — O(log n), the whole tree never read. */
export const merkleVerify = (leaf: Uint8Array, proof: readonly { hash: Uint8Array; right: boolean }[], root: Uint8Array): boolean => {
  let r = merkleLeafHash(leaf)
  for (const s of proof) r = sha256(concatBytes(NODE, s.right ? r : s.hash, s.right ? s.hash : r))
  return equalBytes(r, root)
}

/** PBKDF2-HMAC over any PRF (RFC 8018 / NIST SP 800-132): a password stretched to a derived key by `iterations` rounds of HMAC. */
export const pbkdf2 = (prf: (key: Uint8Array, msg: Uint8Array) => Uint8Array, password: Uint8Array, salt: Uint8Array, iterations: number, dkLen: number): Uint8Array => {
  const out = new Uint8Array(dkLen)
  let hLen = 0, offset = 0
  for (let i = 1; offset < dkLen; i++) {
    const idx = new Uint8Array([(i >>> 24) & 255, (i >>> 16) & 255, (i >>> 8) & 255, i & 255])
    let u = prf(password, concatBytes(salt, idx))
    hLen ||= u.length
    const t = u.slice()
    for (let j = 1; j < iterations; j++) { u = prf(password, u); for (let k = 0; k < hLen; k++) t[k]! ^= u[k]! }
    const take = Math.min(hLen, dkLen - offset)
    out.set(t.subarray(0, take), offset); offset += take
  }
  return out
}
export const pbkdf2Sha256 = (password: Uint8Array, salt: Uint8Array, iterations: number, dkLen: number): Uint8Array =>
  pbkdf2(hmacSha256, password, salt, iterations, dkLen)
/** HKDF-SHA256 (RFC 5869): extract a pseudorandom key from input keying material (a salt and the IKM), then expand it to any length under a context label; pure, so seeds derive the same in a test, a Worker and a browser. */
export const hkdfExtract = (salt: Uint8Array, ikm: Uint8Array): Uint8Array => hmacSha256(salt.length ? salt : new Uint8Array(32), ikm)
export const hkdfExpand = (prk: Uint8Array, info: Uint8Array, length: number): Uint8Array => {
  const out = new Uint8Array(length); let t: Uint8Array = new Uint8Array(0); const n = Math.ceil(length / 32)
  for (let i = 1; i <= n; i++) { t = hmacSha256(prk, concatBytes(t, info, new Uint8Array([i]))); out.set(t.subarray(0, Math.min(32, length - (i - 1) * 32)), (i - 1) * 32) }
  return out
}

/** SHA-512, pure (FIPS 180-4), each 64-bit word a pair of 32-bit halves so a block costs no allocation: the NIST beacon's precommitment
 *  (SHA-512 of the next pulse's local random value) is verified here, and SHA-384 and SHA-512/t share the same compression. */
const KH = Uint32Array.from(K512, (x) => Number(x >> 32n)), KL = Uint32Array.from(K512, (x) => Number(x & 0xffffffffn))
const TWO32 = 4294967296
const halves = (words: readonly bigint[]): Uint32Array => Uint32Array.from(words.flatMap((x) => [Number(x >> 32n), Number(x & 0xffffffffn)]))
/** FIPS 180-4 §6.4.2: compress every whole 128-byte block of data[0, end) into H (16 halves), W the 160-half schedule. */
const sha512Blocks = (H: Uint32Array, data: Uint8Array, end: number, W: Uint32Array): void => {
  for (let o = 0; o + 128 <= end; o += 128) {
    for (let t = 0; t < 32; t += 1) { const i = o + t * 4; W[t] = (data[i]! << 24) | (data[i + 1]! << 16) | (data[i + 2]! << 8) | data[i + 3]! }
    for (let t = 16; t < 80; t += 1) {
      let h = W[2 * (t - 15)]!, l = W[2 * (t - 15) + 1]!
      const s0h = (((h >>> 1) | (l << 31)) ^ ((h >>> 8) | (l << 24)) ^ (h >>> 7)) >>> 0
      const s0l = (((l >>> 1) | (h << 31)) ^ ((l >>> 8) | (h << 24)) ^ ((l >>> 7) | (h << 25))) >>> 0
      h = W[2 * (t - 2)]!; l = W[2 * (t - 2) + 1]!
      const s1h = (((h >>> 19) | (l << 13)) ^ ((l >>> 29) | (h << 3)) ^ (h >>> 6)) >>> 0
      const s1l = (((l >>> 19) | (h << 13)) ^ ((h >>> 29) | (l << 3)) ^ ((l >>> 6) | (h << 26))) >>> 0
      const lo = s0l + s1l + W[2 * (t - 7) + 1]! + W[2 * (t - 16) + 1]!
      W[2 * t + 1] = lo; W[2 * t] = s0h + s1h + W[2 * (t - 7)]! + W[2 * (t - 16)]! + Math.floor(lo / TWO32)
    }
    let ah = H[0]!, al = H[1]!, bh = H[2]!, bl = H[3]!, ch = H[4]!, cl = H[5]!, dh = H[6]!, dl = H[7]!
    let eh = H[8]!, el = H[9]!, fh = H[10]!, fl = H[11]!, gh = H[12]!, gl = H[13]!, hh = H[14]!, hl = H[15]!
    for (let t = 0; t < 80; t += 1) {
      const S1h = (((eh >>> 14) | (el << 18)) ^ ((eh >>> 18) | (el << 14)) ^ ((el >>> 9) | (eh << 23))) >>> 0
      const S1l = (((el >>> 14) | (eh << 18)) ^ ((el >>> 18) | (eh << 14)) ^ ((eh >>> 9) | (el << 23))) >>> 0
      const chh = ((eh & fh) ^ (~eh & gh)) >>> 0, chl = ((el & fl) ^ (~el & gl)) >>> 0
      const t1l = hl + S1l + chl + KL[t]! + W[2 * t + 1]!, t1h = (hh + S1h + chh + KH[t]! + W[2 * t]! + Math.floor(t1l / TWO32)) >>> 0
      const S0h = (((ah >>> 28) | (al << 4)) ^ ((al >>> 2) | (ah << 30)) ^ ((al >>> 7) | (ah << 25))) >>> 0
      const S0l = (((al >>> 28) | (ah << 4)) ^ ((ah >>> 2) | (al << 30)) ^ ((ah >>> 7) | (al << 25))) >>> 0
      const mjh = ((ah & bh) ^ (ah & ch) ^ (bh & ch)) >>> 0, mjl = ((al & bl) ^ (al & cl) ^ (bl & cl)) >>> 0
      const t1lo = t1l >>> 0, t2l = S0l + mjl, t2h = S0h + mjh + Math.floor(t2l / TWO32)
      hh = gh; hl = gl; gh = fh; gl = fl; fh = eh; fl = el
      const el2 = dl + t1lo; eh = (dh + t1h + Math.floor(el2 / TWO32)) >>> 0; el = el2 >>> 0
      dh = ch; dl = cl; ch = bh; cl = bl; bh = ah; bl = al
      const al2 = t1lo + (t2l >>> 0); ah = (t1h + t2h + Math.floor(al2 / TWO32)) >>> 0; al = al2 >>> 0
    }
    const v = [ah, al, bh, bl, ch, cl, dh, dl, eh, el, fh, fl, gh, gl, hh, hl]
    for (let i = 0; i < 16; i += 2) { const lo = H[i + 1]! + v[i + 1]!; H[i] = H[i]! + v[i]! + Math.floor(lo / TWO32); H[i + 1] = lo }
  }
}
/** A SHA-512-family hash fed in pieces: update(bytes) any number of times, then digest() once; for messages too large to hold (ACVP's LDT). */
export interface Sha512Stream { update(bytes: Uint8Array): Sha512Stream; digest(): Uint8Array }
const sha512StreamOf = (initial: Uint32Array, bytesOut: number): Sha512Stream => {
  const H = Uint32Array.from(initial), W = new Uint32Array(160), buffer = new Uint8Array(128)
  let fill = 0, total = 0, done = false
  const stream: Sha512Stream = {
    update(bytes) {
      if (done) throw new Error(PROSE.quantumProcessingHashes_streamDone)
      let i = 0; total += bytes.length
      if (fill > 0) { const take = Math.min(128 - fill, bytes.length); buffer.set(bytes.subarray(0, take), fill); fill += take; i = take; if (fill === 128) { sha512Blocks(H, buffer, 128, W); fill = 0 } }
      const whole = (bytes.length - i) & ~127
      if (whole > 0) { sha512Blocks(H, bytes.subarray(i, i + whole), whole, W); i += whole }
      if (i < bytes.length) { buffer.set(bytes.subarray(i), 0); fill = bytes.length - i }
      return stream
    },
    digest() { if (done) throw new Error(PROSE.quantumProcessingHashes_streamDone); done = true; return finish(H, W, buffer.subarray(0, fill), total * 8, bytesOut) },
  }
  return stream
}
/** FIPS 180-4 §5.1.2 and §6.4: pad the tail (whose last byte may hold only bitLength mod 8 leading bits) and output the first bytesOut bytes. */
const finish = (H: Uint32Array, W: Uint32Array, tail: Uint8Array, bitLength: number, bytesOut: number): Uint8Array => {
  const used = Math.ceil((bitLength % 1024) / 8), block = new Uint8Array((bitLength % 1024) + 1 + 128 <= 1024 ? 128 : 256)
  block.set(tail.subarray(0, used)); const partial = bitLength & 7
  if (partial) block[used - 1] = (block[used - 1]! & (0xff << (8 - partial))) | (0x80 >> partial); else block[used] = 0x80
  const view = new DataView(block.buffer); view.setUint32(block.length - 8, Math.floor(bitLength / TWO32)); view.setUint32(block.length - 4, bitLength >>> 0)
  sha512Blocks(H, block, block.length, W)
  const out = new Uint8Array(bytesOut), all = new DataView(new ArrayBuffer(64)); H.forEach((x, i) => all.setUint32(i * 4, x))
  out.set(new Uint8Array(all.buffer, 0, bytesOut)); return out
}
const sha512Family = (message: Uint8Array, initial: Uint32Array, bytesOut: number, bitLength = message.length * 8): Uint8Array => {
  if (!Number.isSafeInteger(bitLength) || bitLength < 0 || bitLength > message.length * 8) throw new RangeError(PROSE.quantumProcessingHashes_bitLength)
  const H = Uint32Array.from(initial), W = new Uint32Array(160), whole = Math.floor(bitLength / 1024) * 128
  sha512Blocks(H, message, whole, W)
  return finish(H, W, message.subarray(whole), bitLength, bytesOut)
}
const IV512 = halves(H512), IV384 = halves(H384)
/** FIPS 180-4 §5.3.6: SHA-512/t's initial hash is SHA-512 of "SHA-512/t" from H512 with every byte XORed by 0xa5. */
const ivOf512t = (t: number): Uint32Array => {
  const H = sha512Family(utf8(`SHA-512/${t}`), IV512.map((x) => (x ^ 0xa5a5a5a5) >>> 0), 64), v = new DataView(H.buffer)
  return Uint32Array.from({ length: 16 }, (_, i) => v.getUint32(i * 4))
}
const IV512_224 = ivOf512t(224), IV512_256 = ivOf512t(256)
export const sha512 = (message: Uint8Array, bitLength?: number): Uint8Array => sha512Family(message, IV512, 64, bitLength)
/** SHA-384, pure (FIPS 180-4 §6.5): SHA-512's compression from H384, the digest its first six words; CNSA 2.0's hash beside SHA-512. */
export const sha384 = (message: Uint8Array, bitLength?: number): Uint8Array => sha512Family(message, IV384, 48, bitLength)
/** SHA-512/224 and SHA-512/256 (FIPS 180-4 §6.6-7): the pre-hashes ML-DSA's HashML-DSA admits beside the CNSA hashes. */
export const sha512_224 = (message: Uint8Array, bitLength?: number): Uint8Array => sha512Family(message, IV512_224, 28, bitLength)
export const sha512_256 = (message: Uint8Array, bitLength?: number): Uint8Array => sha512Family(message, IV512_256, 32, bitLength)
export const sha512Stream = (): Sha512Stream => sha512StreamOf(IV512, 64)
export const sha384Stream = (): Sha512Stream => sha512StreamOf(IV384, 48)
export const sha512_224Stream = (): Sha512Stream => sha512StreamOf(IV512_224, 28)
export const sha512_256Stream = (): Sha512Stream => sha512StreamOf(IV512_256, 32)
/** SHA-256 of block ‖ rest for a fixed 64-byte first block, whose state is compressed once: each call costs only rest's blocks. SLH-DSA's
 *  F, H, T and PRF all begin with PK.seed padded to one block (FIPS 205 §11.2), so its millions of calls each pay one compression. */
export const sha256Seeded = (block: Uint8Array): ((rest: Uint8Array) => Uint8Array) => {
  const h0 = Int32Array.from(IV256), w = new Int32Array(64), h = new Int32Array(8)
  const pad1 = new Uint8Array(64), dv1 = new DataView(pad1.buffer)
  const pad2 = new Uint8Array(128), dv2 = new DataView(pad2.buffer)
  sha256Block(h0, new DataView(block.buffer, block.byteOffset, 64), 0, w)
  return (rest) => {
    const rlen = rest.length, bits = (rlen + 64) * 8
    h.set(h0)
    if (rlen <= 55) {
      pad1.fill(0, rlen + 1, 56); pad1.set(rest); pad1[rlen] = 0x80
      dv1.setUint32(56, Math.floor(bits / TWO32)); dv1.setUint32(60, bits >>> 0)
      sha256Block(h, dv1, 0, w)
    } else if (rlen <= 119) {
      pad2.fill(0, rlen + 1, 120); pad2.set(rest); pad2[rlen] = 0x80
      dv2.setUint32(120, Math.floor(bits / TWO32)); dv2.setUint32(124, bits >>> 0)
      sha256Block(h, dv2, 0, w); sha256Block(h, dv2, 64, w)
    } else {
      const padded = new Uint8Array(Math.ceil((rlen + 9) / 64) * 64), dv = new DataView(padded.buffer)
      padded.set(rest); padded[rlen] = 0x80; dv.setUint32(padded.length - 8, Math.floor(bits / TWO32)); dv.setUint32(padded.length - 4, bits >>> 0)
      for (let off = 0; off < padded.length; off += 64) sha256Block(h, dv, off, w)
    }
    return sha256Out(h, 32)
  }
}
/** SHA-512 of block ‖ rest for a fixed 128-byte first block, compressed once (SLH-DSA's H and T at security categories 3 and 5). */
export const sha512Seeded = (block: Uint8Array): ((rest: Uint8Array) => Uint8Array) => {
  const H0 = Uint32Array.from(IV512), W = new Uint32Array(160)
  sha512Blocks(H0, block, 128, W)
  return (rest) => { const H = H0.slice(), whole = rest.length - (rest.length % 128); sha512Blocks(H, rest, whole, W); return finish(H, W, rest.subarray(whole), (rest.length + 128) * 8, 64) }
}
/** HMAC (FIPS 198-1) over any of these hashes, its block size in bytes: SLH-DSA's PRF_msg is HMAC-SHA-256 or HMAC-SHA-512. */
export const hmacOf = (hash: (m: Uint8Array) => Uint8Array, blockBytes: number) => (key: Uint8Array, message: Uint8Array): Uint8Array => {
  const k = key.length > blockBytes ? hash(key) : key, inner = new Uint8Array(blockBytes + message.length), outer = new Uint8Array(blockBytes)
  for (let i = 0; i < blockBytes; i++) { inner[i] = (k[i] ?? 0) ^ 0x36; outer[i] = (k[i] ?? 0) ^ 0x5c }
  inner.set(message, blockBytes); return hash(concatBytes(outer, hash(inner)))
}

/** A NIST ACVP file's test groups, as fetched from its source and admitted as its pin. Every group is returned; none is filtered out. */
export type AcvpFixture<G extends { tests: readonly unknown[] }> = { readonly testGroups: readonly G[] }
export const acvpGroups = <G extends { tests: readonly unknown[] }>(fixture: AcvpFixture<G>): readonly G[] => fixture.testGroups
/** The fixture's group and case counts, which a test compares with the cases it ran, so a skipped group or case fails the run. */
export const acvpTally = <G extends { tests: readonly unknown[] }>(fixture: AcvpFixture<G>): { groups: number; tests: number } =>
  ({ groups: fixture.testGroups.length, tests: fixture.testGroups.reduce((n, g) => n + g.tests.length, 0) })
/** A file NIST publishes, pinned in vectors/nist/acvp.json by its source, size and SHA-256 and held by nobody: whoever tests fetches it online. */
export type AcvpPin = { readonly source: string; readonly bytes: number; readonly sha256: string; readonly file: string }
/** Whether fetched bytes are the pinned file: its size and its SHA-256 both match the pin. */
export const acvpPinHolds = (pin: AcvpPin, bytes: Uint8Array): { bytes: number; sha256: string; holds: boolean } => {
  const digest = hex(sha256(bytes))
  return { bytes: bytes.length, sha256: digest, holds: bytes.length === pin.bytes && digest === pin.sha256 }
}
/** A pinned file fetched from its source with the caller's fetch, refused unless its bytes are the pinned ones. */
export const acvpFetched = async (name: string, pin: AcvpPin, fetcher: typeof fetch = fetch): Promise<Uint8Array> => {
  const bytes = new Uint8Array(await (await fetcher(pin.source)).arrayBuffer()), held = acvpPinHolds(pin, bytes)
  if (!held.holds) throw new Error(`${name}: ${held.bytes} bytes, SHA-256 ${held.sha256}; pinned ${pin.bytes} bytes, ${pin.sha256}`)
  return bytes
}
/** A slim adapter from one ACVP case to the product that answers it: asserts the product's answer is NIST's. */
export type AcvpPort = (group: never, test: never) => void
/** A slim adapter from a pinned file that is not ACVP (an archive, a draft's vectors) to the product it checks: asserts on the bytes. */
export type PinPort = (bytes: Uint8Array) => void

/** SHA-3 and SHAKE (FIPS 202), pure Keccak-f[1600] over 64-bit lanes held as 32-bit halves: the sponge hash family beside SHA-2, for domains that require Keccak; KAT-verified, never a stub. */
const KECCAK_RC: readonly bigint[] = [0x1n, 0x8082n, 0x800000000000808an, 0x8000000080008000n, 0x808bn, 0x80000001n, 0x8000000080008081n, 0x8000000000008009n, 0x8an, 0x88n, 0x80008009n, 0x8000000an, 0x8000808bn, 0x800000000000008bn, 0x8000000000008089n, 0x8000000000008003n, 0x8000000000008002n, 0x8000000000000080n, 0x800an, 0x800000008000000an, 0x8000000080008081n, 0x8000000000008080n, 0x80000001n, 0x8000000080008008n]
/** Keccak-f[1600] on 32-bit halves (lane i is s[2i] low, s[2i+1] high), its ρ offsets and π positions walked from (1, 0) by
 *  (x, y) → (y, 2x + 3y) as FIPS 202 §3.2.2-3 define them, so a permutation allocates nothing. */
const KECCAK_PI: number[] = [], KECCAK_RHO: number[] = []
for (let t = 0, x = 1, y = 0; t < 24; t += 1) { const X = y, Y = (2 * x + 3 * y) % 5; KECCAK_PI.push(X + 5 * Y); KECCAK_RHO.push((((t + 1) * (t + 2)) / 2) % 64); x = X; y = Y }
const RC_LO = Uint32Array.from(KECCAK_RC, (r) => Number(r & 0xffffffffn)), RC_HI = Uint32Array.from(KECCAK_RC, (r) => Number(r >> 32n))
const KECCAK_C = new Uint32Array(10)
const keccakF = (s: Uint32Array): void => {
  for (let round = 0; round < 24; round += 1) {
    for (let x = 0; x < 10; x += 1) KECCAK_C[x] = s[x]! ^ s[x + 10]! ^ s[x + 20]! ^ s[x + 30]! ^ s[x + 40]!
    for (let x = 0; x < 10; x += 2) {
      const p = (x + 8) % 10, n = (x + 2) % 10, lo = KECCAK_C[n]!, hi = KECCAK_C[n + 1]!
      const dLo = KECCAK_C[p]! ^ ((lo << 1) | (hi >>> 31)), dHi = KECCAK_C[p + 1]! ^ ((hi << 1) | (lo >>> 31))
      s[x]! ^= dLo; s[x + 1]! ^= dHi; s[x + 10]! ^= dLo; s[x + 11]! ^= dHi; s[x + 20]! ^= dLo; s[x + 21]! ^= dHi; s[x + 30]! ^= dLo; s[x + 31]! ^= dHi; s[x + 40]! ^= dLo; s[x + 41]! ^= dHi
    }
    let curLo = s[2]!, curHi = s[3]!
    for (let t = 0; t < 24; t += 1) {
      const r = KECCAK_RHO[t]!, i = 2 * KECCAK_PI[t]!, nextLo = s[i]!, nextHi = s[i + 1]!
      if (r < 32) { s[i] = (curLo << r) | (curHi >>> (32 - r)); s[i + 1] = (curHi << r) | (curLo >>> (32 - r)) }
      else { const q = r - 32; s[i] = (curHi << q) | (curLo >>> (32 - q)); s[i + 1] = (curLo << q) | (curHi >>> (32 - q)) }
      curLo = nextLo; curHi = nextHi
    }
    // χ on each plane of five lanes (ten halves): a[x] ^= ¬a[x+1] ∧ a[x+2], held in locals so no lane is read after it is written.
    for (let y = 0; y < 50; y += 10) {
      const a0 = s[y]!, a1 = s[y + 1]!, a2 = s[y + 2]!, a3 = s[y + 3]!, a4 = s[y + 4]!, a5 = s[y + 5]!, a6 = s[y + 6]!, a7 = s[y + 7]!, a8 = s[y + 8]!, a9 = s[y + 9]!
      s[y] = a0 ^ (~a2 & a4); s[y + 1] = a1 ^ (~a3 & a5); s[y + 2] = a2 ^ (~a4 & a6); s[y + 3] = a3 ^ (~a5 & a7); s[y + 4] = a4 ^ (~a6 & a8)
      s[y + 5] = a5 ^ (~a7 & a9); s[y + 6] = a6 ^ (~a8 & a0); s[y + 7] = a7 ^ (~a9 & a1); s[y + 8] = a8 ^ (~a0 & a2); s[y + 9] = a9 ^ (~a1 & a3)
    }
    s[0]! ^= RC_LO[round]!; s[1]! ^= RC_HI[round]!
  }
}
const KECCAK_S = new Uint32Array(50), KECCAK_PAD = new Uint8Array(200)
/** The sponge over the first bitLength bits of msg (FIPS 202 Appendix B trailing bits), then pad's domain bits and pad10*1. */
const keccak = (rateBits: number, pad: number, outLen: number, msg: Uint8Array, bitLength = msg.length * 8): Uint8Array => {
  if (!Number.isSafeInteger(bitLength) || bitLength < 0 || bitLength > msg.length * 8) throw new RangeError(PROSE.quantumProcessingHashes_bitLength)
  const rate = rateBits / 8, full = bitLength >> 3, partial = bitLength & 7
  const tail = partial ? ((msg[full]! >> (8 - partial)) & ((1 << partial) - 1)) : 0
  const padBits = 32 - Math.clz32(pad), trailing = tail | (pad << partial), needByte = partial + padBits >= 8 ? 1 : 0
  const s = full + 1 + needByte <= rate ? (KECCAK_S.fill(0), KECCAK_S) : new Uint32Array(50)
  if (s === KECCAK_S) {
    KECCAK_PAD.fill(0, full + 1, rate)
    if (full > 0) KECCAK_PAD.set(msg.subarray(0, full))
    KECCAK_PAD[full] = trailing & 0xff; if (trailing > 0xff) KECCAK_PAD[full + 1] = trailing >> 8
    KECCAK_PAD[rate - 1] = KECCAK_PAD[rate - 1]! | 0x80
    for (let i = 0; i < rate; i += 1) s[i >> 2]! ^= KECCAK_PAD[i]! << (8 * (i & 3))
    keccakF(s)
  } else {
    const padded = new Uint8Array(Math.ceil((full + 1 + needByte) / rate) * rate); padded.set(msg.subarray(0, full))
    padded[full] = trailing & 0xff; if (trailing > 0xff) padded[full + 1] = trailing >> 8
    padded[padded.length - 1] = padded[padded.length - 1]! | 0x80
    for (let off = 0; off < padded.length; off += rate) { for (let i = 0; i < rate; i += 1) s[i >> 2]! ^= padded[off + i]! << (8 * (i & 3)); keccakF(s) }
  }
  const out = new Uint8Array(outLen); let got = 0
  while (got < outLen) { for (let i = 0; i < rate && got < outLen; i += 1) out[got++] = (s[i >> 2]! >>> (8 * (i & 3))) & 0xff; if (got < outLen) keccakF(s) }
  return out
}
/** A streaming FIPS 202 sponge fed in chunks via update() then finalized in digest(), for SHA-3 LDT messages. */
export const sha3Stream = (rateBits: number, pad: number, outLen: number): Sha512Stream => {
  const s = new Uint32Array(50), rate = rateBits / 8, buf = new Uint8Array(rate)
  let fill = 0, done = false
  const absorb = (block: Uint8Array, off: number) => {
    for (let i = 0; i < rate; i += 1) s[i >> 2]! ^= block[off + i]! << (8 * (i & 3))
    keccakF(s)
  }
  const stream: Sha512Stream = {
    update(bytes) {
      if (done) throw new Error(PROSE.quantumProcessingHashes_streamDone)
      let i = 0
      if (fill > 0) { const take = Math.min(rate - fill, bytes.length); buf.set(bytes.subarray(0, take), fill); fill += take; i = take; if (fill === rate) { absorb(buf, 0); fill = 0 } }
      while (i + rate <= bytes.length) { absorb(bytes, i); i += rate }
      if (i < bytes.length) { buf.set(bytes.subarray(i), 0); fill = bytes.length - i }
      return stream
    },
    digest() {
      if (done) throw new Error(PROSE.quantumProcessingHashes_streamDone)
      done = true; buf.fill(0, fill); buf[fill] = pad; buf[rate - 1] = (buf[rate - 1]! | 0x80) & 0xff; absorb(buf, 0)
      const out = new Uint8Array(outLen); for (let i = 0; i < outLen; i += 1) out[i] = (s[i >> 2]! >>> (8 * (i & 3))) & 0xff
      return out
    },
  }
  return stream
}
/** The six FIPS 202 sponges as their table names them: the rate the 1600-bit state less the capacity, the pad byte the domain suffix's bits
 *  then the first 1 of pad10*1, least significant first (textbook_sponge_width). */
export const SPONGES = TABLES.SPONGES.map((s) => ({ ...s, rate: 1600 - s.capacity, pad: [...s.suffix, '1'].reduce((n, b, i) => n | (Number(b) << i), 0) }))
const sponge = (name: string) => { const s = SPONGES.find((x) => x.name === name)!; return (m: Uint8Array, bitLength?: number, outBytes = s.bytes ?? 0) => keccak(s.rate, s.pad, outBytes, m, bitLength) }
const spongeStream = (name: string) => { const s = SPONGES.find((x) => x.name === name)!; return () => sha3Stream(s.rate, s.pad, s.bytes ?? 0) }
const [s224, s256, s384, s512, x128, x256] = ['SHA3-224', 'SHA3-256', 'SHA3-384', 'SHA3-512', 'SHAKE128', 'SHAKE256'].map(sponge) as ReturnType<typeof sponge>[]
export const sha3_224 = (m: Uint8Array, bitLength?: number): Uint8Array => s224!(m, bitLength)
export const sha3_256 = (m: Uint8Array, bitLength?: number): Uint8Array => s256!(m, bitLength)
export const sha3_384 = (m: Uint8Array, bitLength?: number): Uint8Array => s384!(m, bitLength)
export const sha3_512 = (m: Uint8Array, bitLength?: number): Uint8Array => s512!(m, bitLength)
export const sha3_224Stream = spongeStream('SHA3-224')
export const sha3_256Stream = spongeStream('SHA3-256')
export const sha3_384Stream = spongeStream('SHA3-384')
export const sha3_512Stream = spongeStream('SHA3-512')
export const shake128 = (m: Uint8Array, outBytes: number, bitLength?: number): Uint8Array => x128!(m, bitLength, outBytes)
export const shake256 = (m: Uint8Array, outBytes: number, bitLength?: number): Uint8Array => x256!(m, bitLength, outBytes)
/** The twelve approved hashes by their ACVP names, each over the first bitLength bits of its input. */
export type HashName = 'SHA2-224' | 'SHA2-256' | 'SHA2-384' | 'SHA2-512' | 'SHA2-512/224' | 'SHA2-512/256' | 'SHA3-224' | 'SHA3-256' | 'SHA3-384' | 'SHA3-512' | 'SHAKE-128' | 'SHAKE-256'
/** With the last arc of each OID 2.16.840.1.101.3.4.2.x; SHAKE128 at 256 bits and SHAKE256 at 512, as FIPS 186-5, 204 and 205 fix them. */
export const APPROVED_HASHES: Record<HashName, { oid: number; hash: (m: Uint8Array, bitLength?: number) => Uint8Array }> = {
  'SHA2-256': { oid: 1, hash: (m, n) => sha256(m, n) }, 'SHA2-384': { oid: 2, hash: (m, n) => sha384(m, n) }, 'SHA2-512': { oid: 3, hash: (m, n) => sha512(m, n) }, 'SHA2-224': { oid: 4, hash: (m, n) => sha224(m, n) },
  'SHA2-512/224': { oid: 5, hash: (m, n) => sha512_224(m, n) }, 'SHA2-512/256': { oid: 6, hash: (m, n) => sha512_256(m, n) },
  'SHA3-224': { oid: 7, hash: (m, n) => sha3_224(m, n) }, 'SHA3-256': { oid: 8, hash: (m, n) => sha3_256(m, n) }, 'SHA3-384': { oid: 9, hash: (m, n) => sha3_384(m, n) }, 'SHA3-512': { oid: 10, hash: (m, n) => sha3_512(m, n) },
  'SHAKE-128': { oid: 11, hash: (m, n) => shake128(m, 32, n) }, 'SHAKE-256': { oid: 12, hash: (m, n) => shake256(m, 64, n) },
}

/** AES-256-GCM (FIPS 197 + NIST SP 800-38D), pure: the S-box derived in GF(2^8) (multiplicative inverse + affine, never a copied table), the key schedule, the block cipher, and GCM (CTR + GHASH in GF(2^128)); authenticated symmetric encryption, KAT-verified. */
const gmul8 = (a: number, b: number): number => { let p = 0; for (let i = 0; i < 8; i++) { if (b & 1) p ^= a; const hi = a & 0x80; a = (a << 1) & 0xff; if (hi) a ^= 0x1b; b >>= 1 } return p & 0xff }
const AES_INV = (() => { const inv = new Uint8Array(256); for (let i = 1; i < 256; i++) for (let j = 1; j < 256; j++) if (gmul8(i, j) === 1) { inv[i] = j; break } return inv })()
const AES_SBOX = (() => { const s = new Uint8Array(256); for (let i = 0; i < 256; i++) { const x = AES_INV[i]!; let r = x; for (let k = 1; k < 5; k++) r ^= ((x << k) | (x >> (8 - k))) & 0xff; s[i] = r ^ 0x63 } return s })()
/** FIPS 197 §5.2: the round keys of a 16-, 24- or 32-byte key (AES-128, -192, -256: Nk 4, 6, 8 words, Nr = Nk + 6 rounds). */
const aesExpandKey = (key: Uint8Array): Uint8Array[] => {
  if (key.length !== 16 && key.length !== 24 && key.length !== 32) throw new RangeError(proseFill(PROSE.quantumProcessingHashes_aesKey, key.length))
  const Nk = key.length / 4, Nr = Nk + 6, w: number[][] = []
  for (let i = 0; i < Nk; i++) w.push([key[4 * i]!, key[4 * i + 1]!, key[4 * i + 2]!, key[4 * i + 3]!])
  let rcon = 1
  for (let i = Nk; i < 4 * (Nr + 1); i++) {
    let t = [...w[i - 1]!]
    if (i % Nk === 0) { t = [t[1]!, t[2]!, t[3]!, t[0]!].map((b) => AES_SBOX[b]!); t[0]! ^= rcon; rcon = gmul8(rcon, 2) }
    else if (Nk > 6 && i % Nk === 4) t = t.map((b) => AES_SBOX[b]!)
    w.push(w[i - Nk]!.map((b, j) => b ^ t[j]!))
  }
  const rk: Uint8Array[] = []
  for (let r = 0; r <= Nr; r++) { const b = new Uint8Array(16); for (let c = 0; c < 4; c++) for (let j = 0; j < 4; j++) b[c * 4 + j] = w[r * 4 + c]![j]!; rk.push(b) }
  return rk
}
const aesEncBlock = (rk: Uint8Array[], input: Uint8Array): Uint8Array => {
  let s = Uint8Array.from(input)
  for (let i = 0; i < 16; i++) s[i]! ^= rk[0]![i]!
  const Nr = rk.length - 1
  for (let round = 1; round <= Nr; round++) {
    const sub = new Uint8Array(16); for (let i = 0; i < 16; i++) sub[i] = AES_SBOX[s[i]!]!
    const sh = new Uint8Array(16); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) sh[c * 4 + r] = sub[((c + r) % 4) * 4 + r]!
    if (round < Nr) { const m = new Uint8Array(16); for (let c = 0; c < 4; c++) { const a0 = sh[c * 4]!, a1 = sh[c * 4 + 1]!, a2 = sh[c * 4 + 2]!, a3 = sh[c * 4 + 3]!; m[c * 4] = gmul8(a0, 2) ^ gmul8(a1, 3) ^ a2 ^ a3; m[c * 4 + 1] = a0 ^ gmul8(a1, 2) ^ gmul8(a2, 3) ^ a3; m[c * 4 + 2] = a0 ^ a1 ^ gmul8(a2, 2) ^ gmul8(a3, 3); m[c * 4 + 3] = gmul8(a0, 3) ^ a1 ^ a2 ^ gmul8(a3, 2) } s = m } else s = sh
    for (let i = 0; i < 16; i++) s[i]! ^= rk[round]![i]!
  }
  return s
}
const gmul128 = (x: Uint8Array, y: Uint8Array): Uint8Array => {
  const z = new Uint8Array(16), v = Uint8Array.from(y)
  for (let i = 0; i < 128; i++) {
    if ((x[i >> 3]! >> (7 - (i & 7))) & 1) for (let j = 0; j < 16; j++) z[j]! ^= v[j]!
    const lsb = v[15]! & 1
    for (let j = 15; j > 0; j--) v[j] = ((v[j]! >> 1) | ((v[j - 1]! & 1) << 7)) & 0xff
    v[0] = v[0]! >> 1; if (lsb) v[0]! ^= 0xe1
  }
  return z
}
const ghash = (h: Uint8Array, data: Uint8Array): Uint8Array => { let y: Uint8Array = new Uint8Array(16); for (let off = 0; off < data.length; off += 16) { const blk = new Uint8Array(16); blk.set(data.subarray(off, off + 16)); for (let j = 0; j < 16; j++) y[j]! ^= blk[j]!; y = gmul128(y, h) } return y }
/** The two halves of GCM both directions share, under the key and the IV: the counter-mode keystream XORed over the input, and the tag GHASH(aad ‖ ct ‖ lengths) ⊕ E(J0). */
const pad16 = (n: number) => (16 - (n % 16)) % 16
/** SP 800-38D §7.1: J0 is IV ‖ 0³¹ ‖ 1 for a 96-bit IV, otherwise GHASH(IV ‖ 0-pad ‖ 0⁶⁴ ‖ [len(IV)]₆₄); the IV is at least one byte. */
const gcm = (key: Uint8Array, iv: Uint8Array) => {
  if (iv.length < 1) throw new RangeError(PROSE.quantumProcessingHashes_gcmIv)
  const rk = aesExpandKey(key), h = aesEncBlock(rk, new Uint8Array(16))
  let j0: Uint8Array = new Uint8Array(16)
  if (iv.length === 12) { j0.set(iv); j0[15] = 1 }
  else { const g = new Uint8Array(iv.length + pad16(iv.length) + 16); g.set(iv); new DataView(g.buffer).setBigUint64(g.length - 8, BigInt(iv.length) * 8n); j0 = ghash(h, g) }
  const ctr = (input: Uint8Array) => { const out = new Uint8Array(input.length), c = Uint8Array.from(j0); for (let off = 0; off < input.length; off += 16) { for (let i = 15; i >= 12; i--) { c[i] = (c[i]! + 1) & 0xff; if (c[i]) break } const ks = aesEncBlock(rk, c); for (let i = 0; i < 16 && off + i < input.length; i++) out[off + i] = input[off + i]! ^ ks[i]! } return out }
  const tag = (aad: Uint8Array, ct: Uint8Array) => {
    const g = new Uint8Array(aad.length + pad16(aad.length) + ct.length + pad16(ct.length) + 16), p = g.length - 16; g.set(aad, 0); g.set(ct, aad.length + pad16(aad.length))
    new DataView(g.buffer).setBigUint64(p, BigInt(aad.length * 8)); new DataView(g.buffer).setBigUint64(p + 8, BigInt(ct.length * 8))
    const s = ghash(h, g), ej0 = aesEncBlock(rk, j0); return s.map((x, i) => x ^ ej0[i]!)
  }
  return { ctr, tag }
}
/** SP 800-38D §5.2.1.2: the tag lengths GCM admits, in bytes (128, 120, 112, 104, 96 bits, and 64 or 32 for the uses its Appendix C allows). */
const GCM_TAG_BYTES = new Set([16, 15, 14, 13, 12, 8, 4])
/** AES-GCM encrypt with any AES key size, any IV length and an admitted tag length (16 bytes unless asked). */
export const aesGcmEncrypt = (key: Uint8Array, iv: Uint8Array, plaintext: Uint8Array, aad: Uint8Array = new Uint8Array(0), tagBytes = 16): { ciphertext: Uint8Array; tag: Uint8Array } => {
  if (!GCM_TAG_BYTES.has(tagBytes)) throw new RangeError(proseFill(PROSE.quantumProcessingHashes_gcmTag, tagBytes))
  const box = gcm(key, iv), ct = box.ctr(plaintext)
  return { ciphertext: ct, tag: box.tag(aad, ct).subarray(0, tagBytes) }
}
/** AES-GCM decrypt: the tag recomputed to the given tag's length and compared in constant time before any plaintext is returned; a forged,
 *  altered or wrong-length tag yields null, never plaintext. */
export const aesGcmDecrypt = (key: Uint8Array, iv: Uint8Array, ciphertext: Uint8Array, tag: Uint8Array, aad: Uint8Array = new Uint8Array(0)): Uint8Array | null => {
  if (!GCM_TAG_BYTES.has(tag.length)) return null
  const box = gcm(key, iv)
  return equalBytes(box.tag(aad, ciphertext).subarray(0, tag.length), tag) ? box.ctr(ciphertext) : null
}
/** AES-256-GCM as CNSA 2.0 fixes it: a 32-byte key, a 12-byte IV and a 16-byte tag; anything else is refused. */
export const aes256gcmEncrypt = (key: Uint8Array, iv: Uint8Array, plaintext: Uint8Array, aad: Uint8Array = new Uint8Array(0)): { ciphertext: Uint8Array; tag: Uint8Array } => {
  if (key.length !== 32) throw new Error('AES-256-GCM key is 32 bytes')
  if (iv.length !== 12) throw new Error('AES-256-GCM iv is 12 bytes')
  return aesGcmEncrypt(key, iv, plaintext, aad, 16)
}
/** AES-256-GCM decrypt: the inverse — the tag recomputed and compared in constant time before any plaintext is returned, so a forged or altered ciphertext yields null, never plaintext. */
export const aes256gcmDecrypt = (key: Uint8Array, iv: Uint8Array, ciphertext: Uint8Array, tag: Uint8Array, aad: Uint8Array = new Uint8Array(0)): Uint8Array | null => {
  if (key.length !== 32) throw new Error('AES-256-GCM key is 32 bytes')
  if (iv.length !== 12) throw new Error('AES-256-GCM iv is 12 bytes')
  return tag.length === 16 ? aesGcmDecrypt(key, iv, ciphertext, tag, aad) : null
}

/** RFC 7748 Montgomery ladder X-function parameterized for X25519 (GF(2^255-19)) and X448 (GF(2^448-2^224-1)). */
const P25519 = (1n << 255n) - 19n
const P448 = (1n << 448n) - (1n << 224n) - 1n
const montgomeryDh = (
  p: bigint, bits: number, a24: bigint, maskTopBit: boolean,
  clamp: (k: Uint8Array) => void, scalar: Uint8Array, point: Uint8Array,
): Uint8Array => {
  const bytes = Math.ceil(bits / 8), k = Uint8Array.from(scalar)
  clamp(k)
  const le = (b: Uint8Array) => { let n = 0n; for (let i = bytes - 1; i >= 0; i--) n = (n << 8n) | BigInt(b[i]!); return n }
  const mod = (a: bigint) => ((a % p) + p) % p
  const s = le(k), x1 = mod(maskTopBit ? le(point) & ((1n << BigInt(bits)) - 1n) : le(point))
  let x2 = 1n, z2 = 0n, x3 = x1, z3 = 1n, swap = 0n
  for (let t = bits - 1; t >= 0; t--) {
    const kt = (s >> BigInt(t)) & 1n; swap ^= kt
    if (swap) { [x2, x3] = [x3, x2]; [z2, z3] = [z3, z2] }
    swap = kt
    const A = mod(x2 + z2), AA = mod(A * A), B = mod(x2 - z2), BB = mod(B * B), E = mod(AA - BB), C = mod(x3 + z3), D = mod(x3 - z3), DA = mod(D * A), CB = mod(C * B)
    const dapcb = mod(DA + CB), damcb = mod(DA - CB)
    x3 = mod(dapcb * dapcb); z3 = mod(x1 * mod(damcb * damcb)); x2 = mod(AA * BB); z2 = mod(E * mod(AA + mod(a24 * E)))
  }
  if (swap) { [x2, x3] = [x3, x2]; [z2, z3] = [z3, z2] }
  const res = mod(x2 * rsaModPow(z2, p - 2n, p)); const out = new Uint8Array(bytes); let n = res
  for (let i = 0; i < bytes; i++) { out[i] = Number(n & 0xffn); n >>= 8n }
  return out
}
export const X448_BASE: Uint8Array = (() => { const u = new Uint8Array(56); u[0] = 5; return u })()
export const x25519 = (scalar: Uint8Array, point: Uint8Array): Uint8Array =>
  montgomeryDh(P25519, 255, 121665n, true, (k) => { k[0]! &= 248; k[31]! = (k[31]! & 127) | 64 }, scalar, point)
export const x448 = (scalar: Uint8Array, point: Uint8Array): Uint8Array =>
  montgomeryDh(P448, 448, 39081n, false, (k) => { k[0]! &= 252; k[55]! |= 128 }, scalar, point)
export const x25519KeyVer = (point: Uint8Array): boolean => point.length === 32
export const x448KeyVer = (point: Uint8Array): boolean => point.length === 56 && leBig(point) < P448

/** ChaCha20-Poly1305 AEAD (RFC 8439), pure: the other modern authenticated cipher beside AES-GCM; ChaCha20 (the quarter-round, 20 rounds, counter mode) with the Poly1305 one-time MAC over GF(2^130-5). KAT-verified. */
const rotl32 = (x: number, n: number): number => ((x << n) | (x >>> (32 - n))) >>> 0
const le32 = (b: Uint8Array, o: number): number => (b[o]! | (b[o + 1]! << 8) | (b[o + 2]! << 16) | (b[o + 3]! << 24)) >>> 0
const chachaBlock = (key: Uint8Array, counter: number, nonce: Uint8Array): Uint8Array => {
  const s = new Uint32Array(16); s[0] = 0x61707865; s[1] = 0x3320646e; s[2] = 0x79622d32; s[3] = 0x6b206574
  for (let i = 0; i < 8; i++) s[4 + i] = le32(key, i * 4)
  s[12] = counter >>> 0; for (let i = 0; i < 3; i++) s[13 + i] = le32(nonce, i * 4)
  const w = Uint32Array.from(s)
  const QR = (a: number, b: number, c: number, d: number) => { w[a] = (w[a]! + w[b]!) >>> 0; w[d] = rotl32(w[d]! ^ w[a]!, 16); w[c] = (w[c]! + w[d]!) >>> 0; w[b] = rotl32(w[b]! ^ w[c]!, 12); w[a] = (w[a]! + w[b]!) >>> 0; w[d] = rotl32(w[d]! ^ w[a]!, 8); w[c] = (w[c]! + w[d]!) >>> 0; w[b] = rotl32(w[b]! ^ w[c]!, 7) }
  for (let i = 0; i < 10; i++) { QR(0, 4, 8, 12); QR(1, 5, 9, 13); QR(2, 6, 10, 14); QR(3, 7, 11, 15); QR(0, 5, 10, 15); QR(1, 6, 11, 12); QR(2, 7, 8, 13); QR(3, 4, 9, 14) }
  const out = new Uint8Array(64); for (let i = 0; i < 16; i++) { const v = (w[i]! + s[i]!) >>> 0; out[i * 4] = v & 0xff; out[i * 4 + 1] = (v >>> 8) & 0xff; out[i * 4 + 2] = (v >>> 16) & 0xff; out[i * 4 + 3] = (v >>> 24) & 0xff } return out
}
const chacha20 = (key: Uint8Array, nonce: Uint8Array, data: Uint8Array, counter: number): Uint8Array => { const out = new Uint8Array(data.length); for (let off = 0; off < data.length; off += 64) { const ks = chachaBlock(key, counter + (off >> 6), nonce); for (let i = 0; i < 64 && off + i < data.length; i++) out[off + i] = data[off + i]! ^ ks[i]! } return out }
const leBig = (b: Uint8Array): bigint => { let n = 0n; for (let i = b.length - 1; i >= 0; i--) n = (n << 8n) | BigInt(b[i]!); return n }
const poly1305 = (otk: Uint8Array, msg: Uint8Array): Uint8Array => {
  const r = leBig(otk.subarray(0, 16)) & 0x0ffffffc0ffffffc0ffffffc0fffffffn, s = leBig(otk.subarray(16, 32)), p = (1n << 130n) - 5n
  let acc = 0n
  for (let i = 0; i < msg.length; i += 16) { const blk = msg.subarray(i, i + 16); acc = ((acc + (leBig(blk) + (1n << BigInt(8 * blk.length)))) * r) % p }
  acc = (acc + s) & ((1n << 128n) - 1n)
  const out = new Uint8Array(16); for (let i = 0; i < 16; i++) { out[i] = Number(acc & 0xffn); acc >>= 8n } return out
}
const chachaLengths = (key: Uint8Array, nonce: Uint8Array) => {
  if (key.length !== 32) throw new Error('ChaCha20-Poly1305 key is 32 bytes')
  if (nonce.length !== 12) throw new Error('ChaCha20-Poly1305 nonce is 12 bytes')
}
const chachaTag = (key: Uint8Array, nonce: Uint8Array, aad: Uint8Array, ct: Uint8Array): Uint8Array => {
  const otk = chachaBlock(key, 0, nonce).subarray(0, 32)
  const mac = new Uint8Array(aad.length + pad16(aad.length) + ct.length + pad16(ct.length) + 16), o = mac.length - 16
  mac.set(aad, 0); mac.set(ct, aad.length + pad16(aad.length))
  const dv = new DataView(mac.buffer); dv.setBigUint64(o, BigInt(aad.length), true); dv.setBigUint64(o + 8, BigInt(ct.length), true)
  return poly1305(otk, mac)
}
export const chacha20poly1305Encrypt = (key: Uint8Array, nonce: Uint8Array, plaintext: Uint8Array, aad: Uint8Array = new Uint8Array(0)): { ciphertext: Uint8Array; tag: Uint8Array } => {
  chachaLengths(key, nonce)
  const ciphertext = chacha20(key, nonce, plaintext, 1)
  return { ciphertext, tag: chachaTag(key, nonce, aad, ciphertext) }
}
/** ChaCha20-Poly1305 decrypt: the tag recomputed and compared before any plaintext is returned. A forged or altered ciphertext yields null. */
export const chacha20poly1305Decrypt = (key: Uint8Array, nonce: Uint8Array, ciphertext: Uint8Array, tag: Uint8Array, aad: Uint8Array = new Uint8Array(0)): Uint8Array | null => {
  chachaLengths(key, nonce)
  if (tag.length !== 16) return null
  return equalBytes(chachaTag(key, nonce, aad, ciphertext), tag) ? chacha20(key, nonce, ciphertext, 1) : null
}

/** SHA-1 (FIPS 180-4), pure: deprecated for signatures but still required to read legacy systems (Git object ids, old TLS, HMAC-SHA1); provided for interop, KAT-verified — a gap, not a skip. */
export const sha1 = (message: Uint8Array): Uint8Array => {
  const h = new Int32Array([0x67452301, 0xefcdab89 | 0, 0x98badcfe | 0, 0x10325476, 0xc3d2e1f0 | 0])
  const dv = mdPad(message), w = new Int32Array(80)
  for (let off = 0; off < dv.byteLength; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getInt32(off + i * 4)
    for (let i = 16; i < 80; i++) { const x = w[i - 3]! ^ w[i - 8]! ^ w[i - 14]! ^ w[i - 16]!; w[i] = (x << 1) | (x >>> 31) }
    let a = h[0]!, b = h[1]!, c = h[2]!, d = h[3]!, e = h[4]!
    for (let i = 0; i < 80; i++) { const f = i < 20 ? (b & c) | (~b & d) : i < 40 ? b ^ c ^ d : i < 60 ? (b & c) | (b & d) | (c & d) : b ^ c ^ d; const k = i < 20 ? 0x5a827999 : i < 40 ? 0x6ed9eba1 : i < 60 ? 0x8f1bbcdc | 0 : 0xca62c1d6 | 0; const t = (((a << 5) | (a >>> 27)) + f + e + k + w[i]!) | 0; e = d; d = c; c = ((b << 30) | (b >>> 2)) | 0; b = a; a = t }
    h[0] = (h[0]! + a) | 0; h[1] = (h[1]! + b) | 0; h[2] = (h[2]! + c) | 0; h[3] = (h[3]! + d) | 0; h[4] = (h[4]! + e) | 0
  }
  const out = new Uint8Array(20), ov = new DataView(out.buffer); for (let i = 0; i < 5; i++) ov.setInt32(i * 4, h[i]!); return out
}
/** MD5 (RFC 1321), pure: broken for collisions but still needed to read legacy checksums and protocols; interop only, KAT-verified. */
const MD5_S = Uint8Array.of(7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21)
let md5KCache: Int32Array | null = null
const getMd5K = (): Int32Array => (md5KCache ??= Int32Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) | 0))
export const md5 = (message: Uint8Array): Uint8Array => {
  const S = MD5_S, K = getMd5K()
  let a0 = 0x67452301, b0 = 0xefcdab89 | 0, c0 = 0x98badcfe | 0, d0 = 0x10325476
  const dv = mdPad(message, true)
  for (let off = 0; off < dv.byteLength; off += 64) {
    const M = new Int32Array(16); for (let i = 0; i < 16; i++) M[i] = dv.getInt32(off + i * 4, true)
    let A = a0, B = b0, C = c0, D = d0
    for (let i = 0; i < 64; i++) { let F: number, g: number; if (i < 16) { F = (B & C) | (~B & D); g = i } else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16 } else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16 } else { F = C ^ (B | ~D); g = (7 * i) % 16 } F = (F + A + K[i]! + M[g]!) | 0; A = D; D = C; C = B; B = (B + (((F << S[i]!) | (F >>> (32 - S[i]!))) | 0)) | 0 }
    a0 = (a0 + A) | 0; b0 = (b0 + B) | 0; c0 = (c0 + C) | 0; d0 = (d0 + D) | 0
  }
  const out = new Uint8Array(16), ov = new DataView(out.buffer); ov.setInt32(0, a0, true); ov.setInt32(4, b0, true); ov.setInt32(8, c0, true); ov.setInt32(12, d0, true); return out
}
/** RSA primitive (PKCS#1, FIPS 186): modular exponentiation c = m^e mod n and back; the classical public-key operation, still widely deployed. Pure BigInt, KAT-verified. */
export const rsaModPow = (base: bigint, exp: bigint, mod: bigint): bigint => { let r = 1n, b = base % mod; while (exp > 0n) { if (exp & 1n) r = (r * b) % mod; b = (b * b) % mod; exp >>= 1n } return r }

/** Zeroize Critical Security Parameter (CSP) byte storage in place and confirm every byte reads zero (ISO/IEC 19790 SSP zeroization). */
export const zeroizeBytes = (buf: Uint8Array): { zeroized: boolean; bytesCleared: number } => {
  buf.fill(0)
  let acc = 0
  for (let i = 0; i < buf.length; i += 1) acc |= buf[i]!
  return { zeroized: acc === 0, bytesCleared: buf.length }
}

/** Constant-time byte slice equality check avoiding early exits. */
export const ctEqualBytes = (a: Uint8Array, b: Uint8Array): boolean => equalBytes(a, b)

/** NIST SP 800-90B §4.4.1 Repetition Count Test over integer/byte noise samples. */
export const sp800_90bRctCheck = (
  samples: readonly number[] | Uint8Array,
  cutoff: number,
): { passed: boolean; maxRun: number; cutoff: number; failureAt: number | null } => {
  const validInput = Number.isInteger(cutoff) && cutoff >= 1 && samples.length > 0
  if (!validInput) {
    return { passed: validInput, maxRun: 0, cutoff, failureAt: 0 }
  }
  let a = samples[0]!, b = 1, maxRun = 1, failureAt: number | null = b >= cutoff ? 0 : null
  for (let i = 1; i < samples.length; i += 1) {
    const x = samples[i]!
    if (x === a) {
      b += 1
      if (b > maxRun) maxRun = b
      if (b >= cutoff && failureAt === null) failureAt = i
    } else {
      a = x
      b = 1
    }
  }
  return { passed: failureAt === null, maxRun, cutoff, failureAt }
}

/** NIST SP 800-90B §4.4.2 Adaptive Proportion Test over non-overlapping fixed windows. */
export const sp800_90bAptCheck = (
  samples: readonly number[] | Uint8Array,
  windowSize: number,
  cutoff: number,
): { passed: boolean; maxCount: number; windowSize: number; cutoff: number; failureAt: number | null } => {
  const validInput = Number.isInteger(windowSize) && windowSize >= 2 && Number.isInteger(cutoff) && cutoff >= 2 && samples.length >= windowSize
  if (!validInput) {
    return { passed: validInput, maxCount: 0, windowSize, cutoff, failureAt: 0 }
  }
  let maxCount = 1, failureAt: number | null = null
  for (let start = 0; start + windowSize <= samples.length; start += windowSize) {
    const first = samples[start]!
    let b = 1
    for (let i = 1; i < windowSize; i += 1) if (samples[start + i]! === first) b += 1
    if (b > maxCount) maxCount = b
    if (b >= cutoff && failureAt === null) failureAt = start + windowSize - 1
  }
  return { passed: failureAt === null, maxCount, windowSize, cutoff, failureAt }
}

export type HmacDrbgHash = 'SHA-256' | 'SHA-384' | 'SHA-512'
const DRBG_SPECS: Readonly<Record<HmacDrbgHash, { outLen: number; blockBytes: number; hash: (m: Uint8Array) => Uint8Array }>> = {
  'SHA-256': { outLen: 32, blockBytes: 64, hash: sha256 },
  'SHA-384': { outLen: 48, blockBytes: 128, hash: sha384 },
  'SHA-512': { outLen: 64, blockBytes: 128, hash: sha512 },
}
const DRBG_RESEED_LIMIT = 281474976710656 // 2^48 (SP 800-90A Table 2)

/** NIST SP 800-90A Rev. 1 §10.1.2 HMAC_DRBG with explicit uninstantiate CSP zeroization. */
export class HmacDrbg {
  readonly hashName: HmacDrbgHash
  private readonly outLen: number
  private readonly mac: (key: Uint8Array, msg: Uint8Array) => Uint8Array
  private K: Uint8Array
  private V: Uint8Array
  private reseedCounter: number
  private zeroized = false

  constructor(hash: HmacDrbgHash = 'SHA-384', entropy: Uint8Array, nonce: Uint8Array, personalization: Uint8Array = new Uint8Array(0)) {
    const spec = DRBG_SPECS[hash]
    this.hashName = hash
    this.outLen = spec.outLen
    this.mac = hmacOf(spec.hash, spec.blockBytes)
    this.K = new Uint8Array(this.outLen)
    this.V = new Uint8Array(this.outLen).fill(1)
    this.update(concatBytes(entropy, nonce, personalization))
    this.reseedCounter = 1
  }

  private assertActive(): void {
    if (this.zeroized) throw new Error('DRBG_ZEROIZED')
  }

  private update(provided: Uint8Array = new Uint8Array(0)): void {
    this.K = this.mac(this.K, concatBytes(this.V, new Uint8Array([0x00]), provided))
    this.V = this.mac(this.K, this.V)
    if (provided.length > 0) {
      this.K = this.mac(this.K, concatBytes(this.V, new Uint8Array([0x01]), provided))
      this.V = this.mac(this.K, this.V)
    }
  }

  reseed(entropy: Uint8Array, additionalInput: Uint8Array = new Uint8Array(0)): void {
    this.assertActive()
    this.update(concatBytes(entropy, additionalInput))
    this.reseedCounter = 1
  }

  generate(length: number, additionalInput: Uint8Array = new Uint8Array(0)): Uint8Array {
    this.assertActive()
    if (!Number.isInteger(length) || length < 0 || length > 65536) throw new RangeError('DRBG_LENGTH_EXCEEDED')
    if (this.reseedCounter > DRBG_RESEED_LIMIT) throw new Error('DRBG_RESEED_REQUIRED')
    if (additionalInput.length > 0) this.update(additionalInput)
    const chunks: Uint8Array[] = []
    let remaining = length
    while (remaining > 0) {
      this.V = this.mac(this.K, this.V)
      const take = Math.min(remaining, this.V.length)
      chunks.push(this.V.subarray(0, take))
      remaining -= take
    }
    const out = concatBytes(...chunks)
    this.update(additionalInput)
    this.reseedCounter += 1
    return out
  }

  uninstantiate(): { zeroized: boolean; bytesCleared: number } {
    const zK = zeroizeBytes(this.K)
    const zV = zeroizeBytes(this.V)
    this.zeroized = true
    this.reseedCounter = 0
    return { zeroized: zK.zeroized && zV.zeroized, bytesCleared: zK.bytesCleared + zV.bytesCleared }
  }

  state(): { hash: HmacDrbgHash; reseedCounter: number; zeroized: boolean } {
    return { hash: this.hashName, reseedCounter: this.reseedCounter, zeroized: this.zeroized }
  }
}
