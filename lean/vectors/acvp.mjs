#!/usr/bin/env node
// lean/vectors/acvp.mjs — qpu's ACVP vector families as Lean products, each vector a theorem (uuidna/uuidna#26).
//
// A product is one ACVP file in vectors/nist; its port is core Lean (no imports), written here once and copied word for
// word into every source of the product and into lean/vectors/port/<Port>.lean; each case of the file is one theorem
// stating that the port maps the case's inputs to the file's published outputs (or verdict). Constants a standard
// defines by a rule (SHA-2's K and H, Keccak's ρ offsets and round constants, ML-KEM's ζ powers and 128⁻¹, Ed25519's d,
// √−1 and base point) are derived, never typed. Each case is a source of its own, opening with the NIST file it is read
// from and that file's pinned SHA-256, so every source of every product is checked at once, each on the prover instance
// its address names, and qpu's `lean` attests every requisite of its receipt (6/a/b/e/3/a/d/f requisitesOf).
//
// THE TACTIC IS CHOSEN AND PINNED: `decide +kernel` where the kernel's own evaluation fits the budget (its axioms are
// the port's), `native_decide` above it, which Lean v4.33 records as an axiom per theorem. qpu's `lean` tool drops info
// messages, so each theorem's axioms are asserted in the source with `#guard_msgs (whitespace := lax) in #print axioms`:
// a wrong pin is an error, and errors come back — the receipt carries which theorems the kernel checked.
//
//   node lean/vectors/acvp.mjs ports                 write lean/vectors/port/*.lean
//   node lean/vectors/acvp.mjs plan [stem…]          list each product's sources and the seconds its slowest one takes
//   node lean/vectors/acvp.mjs prove [stem…]         send every source of every product named at once through qpu `lean`;
//                                                    a receipt is kept only when its attestation holds
//   node lean/vectors/acvp.mjs verify [stem…]        confirm every stored receipt and attestation through qpu `verify`
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
// qpu's own canonicalText and uuid (Lean proves uuid in lean/tools/Address.lean): receipts and catalogue addresses are its
import { canonicalText, uuid } from '../../src/quantum/uuid/programs/1/6/4/f/0/6/2/1/index.ts'
import { PROVER_LIMITS, packHolds, packOf } from '../../src/quantum/uuid/programs/6/a/b/e/3/a/d/f/index.ts'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '..', '..')
const DOOR = 'https://qpu.uuidna.com/api/mcp'
/** the toolchain every source is checked under, as lean-toolchain pins it: qpu `lean` attests the prover ran it */
const TOOLCHAIN = readFileSync(join(ROOT, 'lean-toolchain'), 'utf8').trim()
/** estimated prover seconds per unit of a case's cost (compressions, permutations, scalar multiplications) where a port
 *  names none of its own (P.kernelSeconds), and the prover's seconds for a source before its first theorem */
const SECONDS = { kernel: 3, native: 0.002 }
const SOURCE_OVERHEAD = 3
/** the compile cost of one native_decide theorem, measured per source and folded into the estimate */
const NATIVE_OVERHEAD = 0.25

// ── DERIVED CONSTANTS (FIPS 180-4 §4.2.3, §5.3.4–5.3.5): the first 64 bits of the fractional parts of the cube roots of
// the first 80 primes, and of the square roots of the first eight (SHA-512) and the ninth to sixteenth (SHA-384) ─────
const primes = (n) => { const out = []; for (let k = 2; out.length < n; k++) if (out.every((q) => k % q)) out.push(k); return out }
function iroot(x, k) {
  if (x < 2n) return x
  let r = 1n << (BigInt(x.toString(2).length) / k + 1n)
  for (;;) { const n = ((k - 1n) * r + x / r ** (k - 1n)) / k; if (n >= r) return r; r = n }
}
const frac64 = (p, k) => iroot(BigInt(p) << BigInt(64 * k), BigInt(k)) & ((1n << 64n) - 1n)
const P80 = primes(80)
// ── DERIVED CONSTANTS (FIPS 202 §3.2.2, Algorithms 5–6): the ρ offset of lane x + 5y is (t+1)(t+2)/2 mod 64 at the step t
// the walk (x, y) ← (y, 2x + 3y mod 5) from (1, 0) reaches it; round ir's constant has bit 2^j − 1 set to bit 0 of the LFSR
// x^8 + x^6 + x^5 + x^4 + 1 after (j + 7 ir) mod 255 steps from 1 ─────────────────────────────────────────────────────────
const RHO = (() => { const r = Array(25).fill(0); let x = 1, y = 0; for (let t = 0; t < 24; t++) { r[x + 5 * y] = ((t + 1) * (t + 2) / 2) % 64; [x, y] = [y, (2 * x + 3 * y) % 5] } return r })()
const rcBit = (t) => { let r = 1; for (let i = 0; i < t % 255; i++) r = ((r << 1) ^ ((r >> 7) * 0x71)) & 0xFF; return r & 1 }
const KECCAK_RC = Array.from({ length: 24 }, (_, ir) => { let rc = 0n; for (let j = 0; j < 7; j++) if (rcBit(j + 7 * ir)) rc |= 1n << BigInt(2 ** j - 1); return rc })
const hexList = (ws) => `[${ws.map((w, i) => `${i && i % 8 === 0 ? '\n  ' : ''}0x${w.toString(16).padStart(16, '0')}`).join(', ')}]`

const aesSh = (i) => 8 * (15 - i)
const aesIdx = (r, c) => r + 4 * c
const aesSrc = (r, c) => r + 4 * ((c + r) % 4)
const AES_SUB = Array.from({ length: 16 }, (_, j) => { const r = j % 4, c = (j - r) / 4; return `  let t${j} := sbox (Nat.land (Nat.shiftRight s ${aesSh(aesSrc(r, c))}) 255)` }).join('\n')
const AES_MIX = Array.from({ length: 16 }, (_, j) => {
  const r = j % 4, c = (j - r) / 4, t = (k) => `t${aesIdx((r + k) % 4, c)}`
  return `  let o${j} := Nat.xor (Nat.xor (Nat.xor (xtime ${t(0)}) (Nat.xor ${t(1)} (xtime ${t(1)}))) ${t(2)}) ${t(3)}`
}).join('\n')
const aesPack = (v) => Array.from({ length: 16 }, (_, j) => j).reduce((acc, j) => (acc ? `Nat.lor (${acc}) (Nat.shiftLeft ${v}${j} ${aesSh(j)})` : `Nat.shiftLeft ${v}${j} ${aesSh(j)}`), '')

// ── THE PORTS ────────────────────────────────────────────────────────────────────────────────────────────────────────
const BLOCKS = {
  Bytes: `/-- the k big-endian bytes of n; each byte read from n at its own position, so none waits on another -/
def bytesAt (n k : Nat) : Nat → List Nat → List Nat
  | 0, acc => acc
  | f + 1, acc => bytesAt n k f (Nat.land (Nat.shiftRight n (Nat.mul 8 (Nat.sub (Nat.sub k 1) f))) 255 :: acc)
def bytesOf (k n : Nat) : List Nat := bytesAt n k k []
/-- the big-endian number of a byte list, each partial value decided before the next byte -/
def wordAcc : List Nat → Nat → Nat
  | [], acc => acc
  | x :: xs, acc => let a := Nat.add (Nat.mul acc 256) x; if a = a then wordAcc xs a else acc
def word (b : List Nat) : Nat := wordAcc b 0
def chunk (k : Nat) : Nat → List Nat → List (List Nat)
  | 0, _ => []
  | f + 1, l => if l.isEmpty then [] else l.take k :: chunk k f (l.drop k)
def leN (b : List Nat) : Nat := b.foldr (fun x acc => acc * 256 + x) 0
def leOut : Nat → Nat → List Nat
  | 0, _ => []
  | k + 1, n => (n % 256) :: leOut k (n / 256)`,

  /** SHA-384 and SHA-512, FIPS 180-4 §6.4, over Nat words, for messages of any bit length (§5.1.2), shaped for the
   *  kernel's evaluation (measured on qpu, 2026-12-09: about 0.1 s a compression by decide +kernel, against 0.25 s for
   *  the round as a recursion over lists and 10 s for the lazy list port): the message is one number and its blocks are
   *  read from it by shifts; the schedule's sixty-four words and the eighty rounds are each one short let, a round a
   *  small function of the state; each block's state is decided before the next block is read */
  Sha512: `def M64 : Nat := 0xFFFFFFFFFFFFFFFF
def M1024 : Nat := Nat.sub (Nat.shiftLeft 1 1024) 1
def add64 (a b : Nat) : Nat := Nat.mod (Nat.add a b) 0x10000000000000000
def rotr64 (x n : Nat) : Nat := Nat.land (Nat.lor (Nat.shiftRight x n) (Nat.shiftLeft x (Nat.sub 64 n))) M64
def bsig0' (x : Nat) : Nat := Nat.xor (Nat.xor (rotr64 x 28) (rotr64 x 34)) (rotr64 x 39)
def bsig1' (x : Nat) : Nat := Nat.xor (Nat.xor (rotr64 x 14) (rotr64 x 18)) (rotr64 x 41)
def ssig0' (x : Nat) : Nat := Nat.xor (Nat.xor (rotr64 x 1) (rotr64 x 8)) (Nat.shiftRight x 7)
def ssig1' (x : Nat) : Nat := Nat.xor (Nat.xor (rotr64 x 19) (rotr64 x 61)) (Nat.shiftRight x 6)
def ch' (x y z : Nat) : Nat := Nat.xor (Nat.land x y) (Nat.land (Nat.sub M64 x) z)
def maj' (x y z : Nat) : Nat := Nat.xor (Nat.xor (Nat.land x y) (Nat.land x z)) (Nat.land y z)
def H512 : List Nat := ${hexList(P80.slice(0, 8).map((p) => frac64(p, 2)))}
def H384 : List Nat := ${hexList(P80.slice(8, 16).map((p) => frac64(p, 2)))}
/-- the working variables a … h of §6.4.2 -/
structure St512 where
  a : Nat
  b : Nat
  c : Nat
  d : Nat
  e : Nat
  f : Nat
  g : Nat
  h : Nat
/-- one round of §6.4.2 step 3 with its constant k and schedule word w -/
def round512 (s : St512) (k w : Nat) : St512 :=
  let t1 := add64 (add64 (add64 (add64 s.h (bsig1' s.e)) (ch' s.e s.f s.g)) k) w
  let t2 := add64 (bsig0' s.a) (maj' s.a s.b s.c)
  ⟨add64 t1 t2, s.a, s.b, s.c, add64 s.d t1, s.e, s.f, s.g⟩
/-- word q of a 1024-bit block, q = 0 the most significant -/
def wordAt (blk q : Nat) : Nat := Nat.land (Nat.shiftRight blk (Nat.mul 64 (Nat.sub 15 q))) M64
set_option maxRecDepth 4000 in
/-- §6.4.2 for one block: the schedule (step 1), the rounds over K (steps 2–3), the sum (step 4) -/
def compress512 (hs : List Nat) (blk : Nat) : List Nat :=
  match hs with
  | [h0, h1, h2, h3, h4, h5, h6, h7] =>
${Array.from({ length: 16 }, (_, q) => `    let w${q} := wordAt blk ${q}`).join('\n')}
${Array.from({ length: 64 }, (_, i) => `    let w${i + 16} := add64 (add64 (add64 (ssig1' w${i + 14}) w${i + 9}) (ssig0' w${i + 1})) w${i}`).join('\n')}
    let s0 : St512 := ⟨h0, h1, h2, h3, h4, h5, h6, h7⟩
${P80.map((p, i) => `    let s${i + 1} := round512 s${i} 0x${frac64(p, 3).toString(16).padStart(16, '0')} w${i}`).join('\n')}
    [add64 h0 s80.a, add64 h1 s80.b, add64 h2 s80.c, add64 h3 s80.d, add64 h4 s80.e, add64 h5 s80.f, add64 h6 s80.g, add64 h7 s80.h]
  | hs => hs
/-- §5.1.2 over a number: the bits-long message left-aligned in the (bits + 7) / 8 bytes of n, a 1 bit, zeros to 896 mod
1024, and bits as 128 bits -/
def padded512 (bits n : Nat) : Nat :=
  Nat.lor (Nat.shiftLeft (Nat.add (Nat.mul (Nat.shiftRight n (Nat.sub (Nat.mul 8 (Nat.div (Nat.add bits 7) 8)) bits)) 2) 1)
    (Nat.add (Nat.mod (Nat.sub 1024 (Nat.mod (Nat.add bits 129) 1024)) 1024) 128)) bits
/-- the remaining k + 1 … blocks of the padded message p, most significant first, each state decided before the next -/
def blocks512 : Nat → Nat → List Nat → List Nat
  | 0, _, h => h
  | k + 1, p, h =>
    let h' := compress512 h (Nat.land (Nat.shiftRight p (Nat.mul 1024 k)) M1024)
    if h' = h' then blocks512 k p h' else h
/-- the state's eight words as one 512-bit number -/
def stateN (h : List Nat) : Nat := h.foldl (fun acc x => Nat.lor (Nat.shiftLeft acc 64) x) 0
/-- the first olen bytes of the digest from h0 of the bits-long message held in the (bits + 7) / 8 bytes of n -/
def shaT (h0 : List Nat) (bits n olen : Nat) : Nat :=
  Nat.shiftRight (stateN (blocks512 (Nat.div (Nat.add bits 1152) 1024) (padded512 bits n) h0)) (Nat.mul 8 (Nat.sub 64 olen))
/-- SHA-512 of a byte list, as bytes -/
def sha512 (m : List Nat) : List Nat := bytesOf 64 (shaT H512 (Nat.mul 8 m.length) (word m) 64)
/-- ACVP SHA-2 Monte Carlo (standard), k rounds from (A, B, C): MD = SHA(A ‖ B ‖ C) cut to olen bytes, then
(A, B, C) ← (B, C, MD); each MD decided before the next round -/
def mctRun (h0 : List Nat) (olen : Nat) : Nat → Nat × Nat × Nat → Nat × Nat × Nat
  | 0, s => s
  | k + 1, (a, b, c) =>
    let md := shaT h0 (Nat.mul 24 olen) (Nat.lor (Nat.lor (Nat.shiftLeft a (Nat.mul 16 olen)) (Nat.shiftLeft b (Nat.mul 8 olen))) c) olen
    if md = md then mctRun h0 olen k (b, c, md) else (a, b, c)
/-- the checkpoint after 1000 standard rounds from A = B = C = seed -/
def mctT (h0 : List Nat) (olen seed : Nat) : Nat := (mctRun h0 olen 1000 (seed, seed, seed)).2.2`,

  /** ACVP's alternate SHA-2 Monte Carlo, apart from the SHA-512 block so ports that only hash (Ed25519) keep their text */
  Sha2Alt: `/-- ACVP SHA-2 Monte Carlo (alternate), k rounds from (|A|, A, |B|, B, |C|, C), lengths in bytes: as standard, but each
A ‖ B ‖ C is cut, or padded with zero bytes, to the initial seed's mlen bytes before it is hashed -/
def mctAltRun (h0 : List Nat) (olen mlen : Nat) : Nat → Nat × Nat × Nat × Nat × Nat × Nat → Nat × Nat × Nat × Nat × Nat × Nat
  | 0, s => s
  | k + 1, (la, a, lb, b, lc, c) =>
    let abc := Nat.lor (Nat.lor (Nat.shiftLeft a (Nat.mul 8 (Nat.add lb lc))) (Nat.shiftLeft b (Nat.mul 8 lc))) c
    let md := shaT h0 (Nat.mul 8 mlen) (Nat.shiftRight (Nat.shiftLeft abc (Nat.mul 8 mlen)) (Nat.mul 8 (Nat.add la (Nat.add lb lc)))) olen
    if md = md then mctAltRun h0 olen mlen k (lb, b, lc, c, olen, md) else (la, a, lb, b, lc, c)
/-- the checkpoint after 1000 alternate rounds from the slen-byte seed, messages fitted to mlen bytes -/
def mctAltT (h0 : List Nat) (olen mlen slen seed : Nat) : Nat := (mctAltRun h0 olen mlen 1000 (slen, seed, slen, seed, slen, seed)).2.2.2.2.2`,

  /** Keccak-f[1600] and its sponges, FIPS 202, shaped for the kernel: a lane is a Nat below 2^64, a round is one function
   *  of the 25 lanes written out (θ, ρ and π, χ, ι of §3.2.1–3.2.5) with the ρ offsets and round constants derived from
   *  §3.2.2 and Algorithms 5–6 here and written into it; each round's state is decided before the next. A byte string is
   *  its length and its little-endian number, so absorbing reads lanes by shifts and squeezing writes them the same way */
  Keccak: `def LANE : Nat := 0xFFFFFFFFFFFFFFFF
def rotl (x n : Nat) : Nat := Nat.land (Nat.lor (Nat.shiftLeft x n) (Nat.shiftRight x (Nat.sub 64 n))) LANE
/-- one round of Keccak-f[1600] on lanes x + 5y with round constant rc -/
def kround (st : List Nat) (rc : Nat) : List Nat :=
  match st with
  | [${Array.from({ length: 25 }, (_, i) => `a${i}`).join(', ')}] =>
${[0, 1, 2, 3, 4].map((x) => `    let c${x} := Nat.xor (Nat.xor (Nat.xor (Nat.xor a${x} a${x + 5}) a${x + 10}) a${x + 15}) a${x + 20}`).join('\n')}
${[0, 1, 2, 3, 4].map((x) => `    let d${x} := Nat.xor c${(x + 4) % 5} (rotl c${(x + 1) % 5} 1)`).join('\n')}
${Array.from({ length: 25 }, (_, i) => { const x = i % 5, y = (i - x) / 5; return `    let b${y + 5 * ((2 * x + 3 * y) % 5)} := ${RHO[i] ? `rotl (Nat.xor a${i} d${x}) ${RHO[i]}` : `Nat.xor a${i} d${x}`}` }).join('\n')}
    [${Array.from({ length: 25 }, (_, i) => { const x = i % 5, y = (i - x) / 5, e = `Nat.xor b${i} (Nat.land (Nat.sub LANE b${(x + 1) % 5 + 5 * y}) b${(x + 2) % 5 + 5 * y})`; return i ? e : `Nat.xor (${e}) rc` }).join(',\n     ')}]
  | st => st
/-- the 24 round constants, FIPS 202 Algorithms 5–6 -/
def RC : List Nat := ${hexList(KECCAK_RC)}
def kperm : List Nat → List Nat → List Nat
  | rc :: rcs, st => let st' := kround st rc; if st' = st' then kperm rcs st' else st
  | [], st => st
def keccakF (st : List Nat) : List Nat := kperm RC st
/-- lanes f, f − 1, … 0 of a block (its bytes as one little-endian number) put before acc; lanes from nl on are zero -/
def lanesAt (blk nl : Nat) : Nat → List Nat → List Nat
  | 0, acc => acc
  | f + 1, acc => lanesAt blk nl f ((if f < nl then Nat.land (Nat.shiftRight blk (Nat.mul 64 f)) LANE else 0) :: acc)
def absorbGo (r p nb : Nat) : Nat → List Nat → List Nat
  | 0, st => st
  | k + 1, st =>
    let blk := Nat.land (Nat.shiftRight p (Nat.mul (Nat.mul 8 r) (Nat.sub nb (k + 1)))) (Nat.sub (Nat.shiftLeft 1 (Nat.mul 8 r)) 1)
    let st' := keccakF (List.zipWith Nat.xor st (lanesAt blk (Nat.div r 8) 25 []))
    if st' = st' then absorbGo r p nb k st' else st
/-- §5.1 pad10*1 after the domain bits (which share the first pad byte), then every rate-r block absorbed -/
def absorbed (r dom len m : Nat) : List Nat :=
  let q := Nat.sub r (Nat.mod len r)
  let p := Nat.lor (Nat.lor m (Nat.shiftLeft dom (Nat.mul 8 len))) (Nat.shiftLeft 0x80 (Nat.mul 8 (Nat.sub (Nat.add len q) 1)))
  absorbGo r p (Nat.div (Nat.add len q) r) (Nat.div (Nat.add len q) r) (List.replicate 25 0)
/-- the first k lanes as one little-endian number -/
def lanesN : Nat → List Nat → Nat
  | k + 1, x :: xs => Nat.lor x (Nat.shiftLeft (lanesN k xs) 64)
  | _, _ => 0
def squeezeGo (r : Nat) : Nat → List Nat → Nat → Nat → Nat
  | 0, _, _, acc => acc
  | k + 1, st, t, acc =>
    let acc' := Nat.lor acc (Nat.shiftLeft (lanesN (Nat.div r 8) st) (Nat.mul (Nat.mul 8 r) t))
    match k with
    | 0 => acc'
    | _ => squeezeGo r k (keccakF st) (Nat.add t 1) acc'
/-- the sponge's first n bytes of the len-byte message m (little-endian), rate r bytes, domain bits dom -/
def sponge (r dom len m n : Nat) : Nat :=
  Nat.land (squeezeGo r (Nat.div (Nat.add n (Nat.sub r 1)) r) (absorbed r dom len m) 0 0) (Nat.sub (Nat.shiftLeft 1 (Nat.mul 8 n)) 1)
def sha3_256 (len m : Nat) : Nat := sponge 136 0x06 len m 32
def sha3_512 (len m : Nat) : Nat := sponge 72 0x06 len m 64
def shake256 (len m n : Nat) : Nat := sponge 136 0x1F len m n`,

  /** ML-KEM, FIPS 203, at the three parameter sets of Table 2: q = 3329, ζ = 17; the NTT zetas and base-case gammas from
   *  ζ and BitRev7 (§4.3), 128⁻¹ and ⌈q/2⌋ from q. Algorithms 7–18 in the spec's order, and the §7.2–7.3 input checks.
   *  Shaped for the kernel: a byte string is a little-endian number, so ByteEncode and ByteDecode (Algorithms 5–6) are
   *  shifts; a polynomial is a list of 256 coefficients; each NTT layer, each partial sum and each sampled block is decided
   *  before the next. The statements keep ACVP's byte order: inputs and outputs are reversed at the edge (revB) */
  MlKem: `def Q : Nat := 3329
def M256 : Nat := Nat.sub (Nat.shiftLeft 1 256) 1
structure Params where
  k : Nat
  eta1 : Nat
  du : Nat
  dv : Nat
def P512 : Params := ⟨2, 3, 10, 4⟩
def P768 : Params := ⟨3, 2, 10, 4⟩
def P1024 : Params := ⟨4, 2, 11, 5⟩
/-- the len-byte string n read in the other byte order, each partial value decided before the next byte -/
def revGo (n len : Nat) : Nat → Nat → Nat
  | 0, acc => acc
  | f + 1, acc =>
    let a := Nat.lor (Nat.shiftLeft acc 8) (Nat.land (Nat.shiftRight n (Nat.mul 8 (Nat.sub (Nat.sub len 1) f))) 255)
    if a = a then revGo n len f a else acc
def revB (len n : Nat) : Nat := revGo n len len 0
def brv7 (i : Nat) : Nat := (List.range 7).foldl (fun acc j => acc * 2 + (i >>> j) % 2) 0
def ZETA : List Nat := (List.range 128).map (fun i => 17 ^ brv7 i % Q)
def GAMMA : List Nat := (List.range 128).map (fun i => 17 ^ (2 * brv7 i + 1) % Q)
/-- 128⁻¹ mod q, by Fermat -/
def INV128 : Nat := 128 ^ (Q - 2) % Q
def zetas (a n : Nat) : List Nat := (ZETA.drop a).take n
/-- Algorithms 5–6 on a little-endian number: the 256 d-bit coefficients f, f − 1, … 0 put before acc -/
def unpack (d x : Nat) : Nat → List Nat → List Nat
  | 0, acc => acc
  | f + 1, acc => unpack d x f (Nat.land (Nat.shiftRight x (Nat.mul d f)) (Nat.sub (Nat.shiftLeft 1 d) 1) :: acc)
def decodeD (d x : Nat) : List Nat := unpack d x 256 []
def packGo (d : Nat) : List Nat → Nat → Nat → Nat
  | [], _, acc => acc
  | c :: cs, i, acc => let a := Nat.lor acc (Nat.shiftLeft c (Nat.mul d i)); if a = a then packGo d cs (Nat.add i 1) a else acc
def encodeD (d : Nat) (f : List Nat) : Nat := packGo d f 0 0
/-- numbers of per bytes each, one after another -/
def catV (per : Nat) : List Nat → Nat → Nat → Nat
  | [], _, acc => acc
  | x :: xs, i, acc => catV per xs (Nat.add i 1) (Nat.lor acc (Nat.shiftLeft x (Nat.mul (Nat.mul 8 per) i)))
def compress (d x : Nat) : Nat := Nat.mod (Nat.div (Nat.add (Nat.mul (Nat.shiftLeft 1 (Nat.add d 1)) x) Q) (Nat.mul 2 Q)) (Nat.shiftLeft 1 d)
def decompress (d y : Nat) : Nat := Nat.div (Nat.add (Nat.mul Q y) (Nat.shiftLeft 1 (Nat.sub d 1))) (Nat.shiftLeft 1 d)
def polyAdd (a b : List Nat) : List Nat := List.zipWith (fun x y => Nat.mod (Nat.add x y) Q) a b
def polySub (a b : List Nat) : List Nat := List.zipWith (fun x y => Nat.mod (Nat.sub (Nat.add x Q) y) Q) a b
def ZERO : List Nat := List.replicate 256 0
/-- Algorithm 9, one layer: the blocks of 2·len, block b by its zeta: (a + ζb, a − ζb) -/
def nttLayer (len : Nat) : List Nat → List Nat → List Nat
  | z :: zs, f =>
    let a := f.take len
    let t := ((f.drop len).take len).map (fun x => Nat.mod (Nat.mul z x) Q)
    List.zipWith (fun x y => Nat.mod (Nat.add x y) Q) a t ++ (List.zipWith (fun x y => Nat.mod (Nat.sub (Nat.add x Q) y) Q) a t ++ nttLayer len zs (f.drop (Nat.mul 2 len)))
  | [], _ => []
/-- Algorithm 10, one layer: (a + b, ζ(b − a)) -/
def invLayer (len : Nat) : List Nat → List Nat → List Nat
  | z :: zs, f =>
    let a := f.take len
    let b := (f.drop len).take len
    List.zipWith (fun x y => Nat.mod (Nat.add x y) Q) a b ++ (List.zipWith (fun x y => Nat.mod (Nat.mul z (Nat.mod (Nat.sub (Nat.add y Q) x) Q)) Q) a b ++ invLayer len zs (f.drop (Nat.mul 2 len)))
  | [], _ => []
def layers (layer : Nat → List Nat → List Nat → List Nat) : List (Nat × List Nat) → List Nat → List Nat
  | (len, zs) :: rest, f => let f' := layer len zs f; if f' = f' then layers layer rest f' else f
  | [], f => f
def ntt (f : List Nat) : List Nat :=
  layers nttLayer [(128, zetas 1 1), (64, zetas 2 2), (32, zetas 4 4), (16, zetas 8 8), (8, zetas 16 16), (4, zetas 32 32), (2, zetas 64 64)] f
def invNtt (f : List Nat) : List Nat :=
  (layers invLayer [(2, (zetas 64 64).reverse), (4, (zetas 32 32).reverse), (8, (zetas 16 16).reverse), (16, (zetas 8 8).reverse),
    (32, (zetas 4 4).reverse), (64, (zetas 2 2).reverse), (128, zetas 1 1)] f).map (fun x => Nat.mod (Nat.mul x INV128) Q)
/-- Algorithms 11–12, MultiplyNTTs by BaseCaseMultiply over the gammas -/
def mulPairs : List Nat → List Nat → List Nat → List Nat
  | g :: gs, a0 :: a1 :: as, b0 :: b1 :: bs =>
    Nat.mod (Nat.add (Nat.mul a0 b0) (Nat.mul (Nat.mod (Nat.mul a1 b1) Q) g)) Q :: Nat.mod (Nat.add (Nat.mul a0 b1) (Nat.mul a1 b0)) Q :: mulPairs gs as bs
  | _, _, _ => []
/-- Σ aᵢ ∘ bᵢ in the NTT domain, each partial sum decided before the next -/
def dotNtt : List (List Nat) → List (List Nat) → List Nat → List Nat
  | a :: as, b :: bs, acc => let acc' := polyAdd acc (mulPairs GAMMA a b); if acc' = acc' then dotNtt as bs acc' else acc
  | _, _, acc => acc
/-- Algorithm 7's loop over one 168-byte block b, triple 55 − k first: candidates d₁, d₂ below q kept (newest first in acc) until 256 -/
def parseBlk (b : Nat) : Nat → List Nat → Nat → List Nat × Nat
  | 0, acc, n => (acc, n)
  | k + 1, acc, n =>
    let x := Nat.land (Nat.shiftRight b (Nat.mul 24 (Nat.sub 55 k))) 0xFFFFFF
    let d1 := Nat.land x 0xFFF
    let d2 := Nat.shiftRight x 12
    if d1 < Q ∧ n < 256 then
      (if d2 < Q ∧ n + 1 < 256 then parseBlk b k (d2 :: d1 :: acc) (n + 2) else parseBlk b k (d1 :: acc) (n + 1))
    else (if d2 < Q ∧ n < 256 then parseBlk b k (d2 :: acc) (n + 1) else parseBlk b k acc n)
def sampleGo : Nat → List Nat → List Nat → Nat → List Nat
  | 0, _, acc, _ => acc
  | f + 1, st, acc, n =>
    match parseBlk (lanesN 21 st) 56 acc n with
    | (acc', n') => if 256 ≤ n' then acc' else sampleGo f (keccakF st) acc' n'
/-- Algorithm 7, SampleNTT(ρ ‖ b₀ ‖ b₁): SHAKE128 read block by block -/
def sampleNTT (rho b0 b1 : Nat) : List Nat :=
  (sampleGo 32 (absorbed 168 0x1F 34 (Nat.lor rho (Nat.shiftLeft (Nat.lor b0 (Nat.shiftLeft b1 8)) 256))) [] 0).reverse
/-- Algorithm 8, SamplePolyCBD_η of the 64η-byte b: coefficient i is the sum of η bits less the sum of the next η -/
def bit3 (y : Nat) : Nat := Nat.add (Nat.add (Nat.land y 1) (Nat.land (Nat.shiftRight y 1) 1)) (Nat.land (Nat.shiftRight y 2) 1)
def cbdGo (eta b : Nat) : Nat → List Nat → List Nat
  | 0, acc => acc
  | f + 1, acc =>
    let x := Nat.land (Nat.shiftRight b (Nat.mul (Nat.mul 2 eta) f)) (Nat.sub (Nat.shiftLeft 1 (Nat.mul 2 eta)) 1)
    cbdGo eta b f (Nat.mod (Nat.sub (Nat.add (bit3 (Nat.land x (Nat.sub (Nat.shiftLeft 1 eta) 1))) Q) (bit3 (Nat.shiftRight x eta))) Q :: acc)
def cbd (eta b : Nat) : List Nat := cbdGo eta b 256 []
/-- §4.1: PRF_η(s, b) = SHAKE256(s ‖ b, 64η bytes) -/
def prf (eta s b : Nat) : Nat := shake256 33 (Nat.lor s (Nat.shiftLeft b 256)) (Nat.mul 64 eta)
def ekLen (ps : Params) : Nat := Nat.add (Nat.mul 384 ps.k) 32
def dkLen (ps : Params) : Nat := Nat.add (Nat.mul 768 ps.k) 96
def cLen (ps : Params) : Nat := Nat.mul 32 (Nat.add (Nat.mul ps.du ps.k) ps.dv)
def polys (ps : Params) (x : Nat) : List (List Nat) := (List.range ps.k).map (fun i => (decodeD 12 (Nat.shiftRight x (Nat.mul 3072 i))).map (fun c => Nat.mod c Q))
/-- Algorithm 13, K-PKE.KeyGen: (ek, dk_PKE) -/
def kpkeKeygen (ps : Params) (d : Nat) : Nat × Nat :=
  let g := sha3_512 33 (Nat.lor d (Nat.shiftLeft ps.k 256))
  let rho := Nat.land g M256
  let sigma := Nat.shiftRight g 256
  let s := (List.range ps.k).map (fun i => ntt (cbd ps.eta1 (prf ps.eta1 sigma i)))
  let e := (List.range ps.k).map (fun i => ntt (cbd ps.eta1 (prf ps.eta1 sigma (Nat.add ps.k i))))
  let t := (List.range ps.k).map (fun i => polyAdd (dotNtt ((List.range ps.k).map (fun j => sampleNTT rho j i)) s ZERO) (e.getD i ZERO))
  (Nat.lor (catV 384 (t.map (encodeD 12)) 0 0) (Nat.shiftLeft rho (Nat.mul 3072 ps.k)), catV 384 (s.map (encodeD 12)) 0 0)
/-- Algorithm 14, K-PKE.Encrypt -/
def kpkeEncrypt (ps : Params) (ek m r : Nat) : Nat :=
  let t := polys ps ek
  let rho := Nat.land (Nat.shiftRight ek (Nat.mul 3072 ps.k)) M256
  let y := (List.range ps.k).map (fun i => ntt (cbd ps.eta1 (prf ps.eta1 r i)))
  let e1 := (List.range ps.k).map (fun i => cbd 2 (prf 2 r (Nat.add ps.k i)))
  let e2 := cbd 2 (prf 2 r (Nat.mul 2 ps.k))
  let u := (List.range ps.k).map (fun i => polyAdd (invNtt (dotNtt ((List.range ps.k).map (fun j => sampleNTT rho i j)) y ZERO)) (e1.getD i ZERO))
  let mu := (decodeD 1 m).map (fun b => Nat.mul b 1665)
  let v := polyAdd (polyAdd (invNtt (dotNtt t y ZERO)) e2) mu
  Nat.lor (catV (Nat.mul 32 ps.du) (u.map (fun w => encodeD ps.du (w.map (compress ps.du)))) 0 0)
    (Nat.shiftLeft (encodeD ps.dv (v.map (compress ps.dv))) (Nat.mul (Nat.mul 256 ps.du) ps.k))
/-- Algorithm 15, K-PKE.Decrypt -/
def kpkeDecrypt (ps : Params) (dkp c : Nat) : Nat :=
  let u := (List.range ps.k).map (fun i => (decodeD ps.du (Nat.shiftRight c (Nat.mul (Nat.mul 256 ps.du) i))).map (decompress ps.du))
  let v := (decodeD ps.dv (Nat.shiftRight c (Nat.mul (Nat.mul 256 ps.du) ps.k))).map (decompress ps.dv)
  let w := polySub v (invNtt (dotNtt (polys ps dkp) (u.map ntt) ZERO))
  encodeD 1 (w.map (compress 1))
/-- Algorithm 16, ML-KEM.KeyGen_internal: (ek, dk = dk_PKE ‖ ek ‖ H(ek) ‖ z) -/
def mlkemKeygen (ps : Params) (d z : Nat) : Nat × Nat :=
  match kpkeKeygen ps d with
  | (ek, dkp) =>
    (ek, Nat.lor (Nat.lor (Nat.lor dkp (Nat.shiftLeft ek (Nat.mul 3072 ps.k))) (Nat.shiftLeft (sha3_256 (ekLen ps) ek) (Nat.mul 8 (Nat.add (Nat.mul 768 ps.k) 32))))
      (Nat.shiftLeft z (Nat.mul 8 (Nat.add (Nat.mul 768 ps.k) 64))))
/-- Algorithm 17, ML-KEM.Encaps_internal: (c, K) -/
def mlkemEncaps (ps : Params) (ek m : Nat) : Nat × Nat :=
  let g := sha3_512 64 (Nat.lor m (Nat.shiftLeft (sha3_256 (ekLen ps) ek) 256))
  (kpkeEncrypt ps ek m (Nat.shiftRight g 256), Nat.land g M256)
/-- Algorithm 18, ML-KEM.Decaps_internal: (K', whether the re-encryption matched c) — implicit rejection otherwise -/
def mlkemDecaps (ps : Params) (dk c : Nat) : Nat × Bool :=
  let dkp := Nat.land dk (Nat.sub (Nat.shiftLeft 1 (Nat.mul 3072 ps.k)) 1)
  let ek := Nat.land (Nat.shiftRight dk (Nat.mul 3072 ps.k)) (Nat.sub (Nat.shiftLeft 1 (Nat.mul 8 (ekLen ps))) 1)
  let h := Nat.land (Nat.shiftRight dk (Nat.mul 8 (Nat.add (Nat.mul 768 ps.k) 32))) M256
  let z := Nat.land (Nat.shiftRight dk (Nat.mul 8 (Nat.add (Nat.mul 768 ps.k) 64))) M256
  let m' := kpkeDecrypt ps dkp c
  let g := sha3_512 64 (Nat.lor m' (Nat.shiftLeft h 256))
  if kpkeEncrypt ps ek m' (Nat.shiftRight g 256) = c then (Nat.land g M256, true) else (shake256 (Nat.add 32 (cLen ps)) (Nat.lor z (Nat.shiftLeft c 256)) 32, false)
def allBelowQ : List Nat → Bool
  | [] => true
  | x :: xs => Nat.blt x Q && allBelowQ xs
/-- §7.2 encapsulation key check: its length, and ByteEncode_12(ByteDecode_12(ek)) = ek (every coefficient below q) -/
def ekCheckT (ps : Params) (len ek : Nat) : Bool :=
  Nat.beq len (ekLen ps) && (List.range ps.k).all (fun i => allBelowQ (decodeD 12 (Nat.shiftRight (revB len ek) (Nat.mul 3072 i))))
/-- §7.3 decapsulation key check: its length, and H(ek) = the h it holds -/
def dkCheckT (ps : Params) (len dk : Nat) : Bool :=
  Nat.beq len (dkLen ps) &&
    Nat.beq (sha3_256 (ekLen ps) (Nat.land (Nat.shiftRight (revB len dk) (Nat.mul 3072 ps.k)) (Nat.sub (Nat.shiftLeft 1 (Nat.mul 8 (ekLen ps))) 1)))
      (Nat.land (Nat.shiftRight (revB len dk) (Nat.mul 8 (Nat.add (Nat.mul 768 ps.k) 32))) M256)
/-- (ek, dk) of the 32-byte seeds d and z, in ACVP's byte order -/
def keygenT (ps : Params) (d z : Nat) : Nat × Nat :=
  match mlkemKeygen ps (revB 32 d) (revB 32 z) with
  | (ek, dk) => (revB (ekLen ps) ek, revB (dkLen ps) dk)
/-- (c, K) of the encapsulation key ek under the 32-byte m -/
def encapsT (ps : Params) (ek m : Nat) : Nat × Nat :=
  match mlkemEncaps ps (revB (ekLen ps) ek) (revB 32 m) with
  | (c, k) => (revB (cLen ps) c, revB 32 k)
/-- (K', whether c re-encrypted to itself) of the decapsulation key dk and ciphertext c -/
def decapsT (ps : Params) (dk c : Nat) : Nat × Bool :=
  match mlkemDecaps ps (revB (dkLen ps) dk) (revB (cLen ps) c) with
  | (k, ok) => (revB 32 k, ok)`,

  /** GF(2^255 − 19) */
  Field25519: `def P : Nat := Nat.sub (Nat.shiftLeft 1 255) 19
def fadd (a b : Nat) : Nat := Nat.mod (Nat.add a b) P
def fsub (a b : Nat) : Nat := Nat.mod (Nat.sub (Nat.add a P) b) P
def fmul (a b : Nat) : Nat := Nat.mod (Nat.mul a b) P
/-- b^e over the low n bits of e, from the top bit down, each partial power decided before the next -/
def fpowGo (b e : Nat) : Nat → Nat → Nat
  | 0, acc => acc
  | f + 1, acc =>
    let sq := fmul acc acc
    let a := if Nat.land (Nat.shiftRight e f) 1 = 1 then fmul sq b else sq
    if a = a then fpowGo b e f a else acc
def fpow (n b e : Nat) : Nat := fpowGo b e n 1
def finv (a : Nat) : Nat := fpow 256 a (Nat.sub P 2)
def clamp (k : Nat) : Nat := Nat.lor (Nat.land k (Nat.sub (Nat.shiftLeft 1 255) 8)) (Nat.shiftLeft 1 254)`,

  /** Ed25519, Ed25519ctx and Ed25519ph, RFC 8032 §5.1 / FIPS 186-5 §7: d, √−1 and the base point derived from their
   *  definitions; point decoding (§5.1.3) refuses y ≥ p, a non-square x², and x = 0 with the sign bit set; verification
   *  checks the cofactored equation [8][S]B = [8]R + [8][k]A with S < L. Shaped for the kernel: each doubling and each
   *  sum of the scalar multiplication is decided before the next */
  Ed25519: `def D : Nat := fmul (Nat.sub P 121665) (finv 121666)
def sqrtM1 : Nat := fpow 256 2 (Nat.div (Nat.sub P 1) 4)
def recoverX (y sign : Nat) : Nat :=
  let x2 := fmul (fsub (fmul y y) 1) (finv (fadd (fmul D (fmul y y)) 1))
  let x0 := fpow 256 x2 ((P + 3) / 8)
  let x := if fmul x0 x0 = x2 then x0 else fmul x0 sqrtM1
  if x % 2 = sign then x else P - x
def By : Nat := fmul 4 (finv 5)
def Bx : Nat := recoverX By 0
def L : Nat := 2 ^ 252 + 27742317777372353535851937790883648493
def padd (p q : Nat × Nat × Nat × Nat) : Nat × Nat × Nat × Nat :=
  match p, q with
  | (x1, y1, z1, t1), (x2, y2, z2, t2) =>
    let a := fmul (fsub y1 x1) (fsub y2 x2)
    let b := fmul (fadd y1 x1) (fadd y2 x2)
    let c := fmul (fmul t1 (fmul 2 D)) t2
    let d := fmul (fmul z1 2) z2
    (fmul (fsub b a) (fsub d c), fmul (fadd d c) (fadd b a), fmul (fsub d c) (fadd d c), fmul (fsub b a) (fadd b a))
def smul : Nat → Nat → Nat × Nat × Nat × Nat → Nat × Nat × Nat × Nat → Nat × Nat × Nat × Nat
  | 0, _, _, acc => acc
  | f + 1, s, q, acc =>
    let acc' := if Nat.land s 1 = 1 then padd acc q else acc
    let q' := padd q q
    if acc' = acc' then (if q' = q' then smul f (Nat.shiftRight s 1) q' acc' else acc) else acc
def encode (p : Nat × Nat × Nat × Nat) : List Nat :=
  match p with
  | (x, y, z, _) => leOut 32 (fmul y (finv z) ||| ((fmul x (finv z) % 2) <<< 255))
def base : Nat × Nat × Nat × Nat := (Bx, By, 1, fmul Bx By)
def zero : Nat × Nat × Nat × Nat := (0, 1, 1, 0)
/-- RFC 8032 §5.1.3: the point a 32-byte string encodes, or none -/
def decodePt (b : List Nat) : Option (Nat × Nat × Nat × Nat) :=
  let n := leN b
  let y := n % 2 ^ 255
  let sign := n / 2 ^ 255
  let x2 := fmul (fsub (fmul y y) 1) (finv (fadd (fmul D (fmul y y)) 1))
  let x0 := fpow 256 x2 ((P + 3) / 8)
  let x := if fmul x0 x0 = x2 then x0 else fmul x0 sqrtM1
  if P ≤ y || fmul x x != x2 || (x == 0 && sign == 1) then none
  else
    let x := if x % 2 = sign then x else P - x
    some (x, y, 1, fmul x y)
/-- RFC 8032 §5.1: the octets of the string "SigEd25519 no Ed25519 collisions" that open dom2 -/
def DOM2 : List Nat := [${[...Buffer.from('SigEd25519 no Ed25519 collisions')].join(', ')}]
/-- RFC 8032 §5.1: dom2(phflag, ctx), empty for plain Ed25519 -/
def dom (ph : Bool) (ctx : List Nat) : List Nat :=
  if ph || !ctx.isEmpty then DOM2 ++ [if ph then 1 else 0, ctx.length] ++ ctx else []
def pubkey (seed : List Nat) : List Nat := encode (smul 256 (clamp (leN ((sha512 seed).take 32))) base zero)
/-- RFC 8032 §5.1.6: the signature of m under seed, with ph (Ed25519ph: m is hashed first) and context ctx -/
def signX (seed m : List Nat) (ph : Bool) (ctx : List Nat) : List Nat :=
  let h := sha512 seed
  let s := clamp (leN (h.take 32))
  let a := encode (smul 256 s base zero)
  let mm := if ph then sha512 m else m
  let r := leN (sha512 (dom ph ctx ++ h.drop 32 ++ mm)) % L
  let rr := encode (smul 256 r base zero)
  let k := leN (sha512 (dom ph ctx ++ rr ++ a ++ mm)) % L
  rr ++ leOut 32 ((r + k * s) % L)
/-- RFC 8032 §5.1.7: whether sig is a signature of m under the public key pk -/
def verifyX (pk m sig : List Nat) (ph : Bool) (ctx : List Nat) : Bool :=
  match decodePt pk, decodePt (sig.take 32) with
  | some a, some r =>
    let s := leN (sig.drop 32)
    let mm := if ph then sha512 m else m
    let k := leN (sha512 (dom ph ctx ++ sig.take 32 ++ pk ++ mm)) % L
    s < L && encode (smul 256 (8 * s) base zero) == encode (smul 4 8 (padd r (smul 256 k a zero)) zero)
  | _, _ => false
/-- the public key of the 32-byte seed k, as one number -/
def pkT (k : Nat) : Nat := word (pubkey (bytesOf 32 k))
/-- whether the 32 bytes of q encode a point -/
def keyVerT (q : Nat) : Bool := (decodePt (bytesOf 32 q)).isSome
/-- the signature under the 32-byte seed k of the mlen-byte message m, Ed25519ph when ph, with the clen-byte context c -/
def sigT (k mlen m : Nat) (ph : Bool) (clen c : Nat) : Nat := word (signX (bytesOf 32 k) (bytesOf mlen m) ph (bytesOf clen c))
/-- whether the 64 bytes of sig sign the mlen-byte message m under the 32-byte public key q, Ed25519ph when ph -/
def verT (q mlen m sig : Nat) (ph : Bool) : Bool := verifyX (bytesOf 32 q) (bytesOf mlen m) (bytesOf 64 sig) ph []`,
  Ed448: `def P448 : Nat := Nat.sub (Nat.sub (Nat.shiftLeft 1 448) (Nat.shiftLeft 1 224)) 1
def gadd (a b : Nat) : Nat := Nat.mod (Nat.add a b) P448
def gsub (a b : Nat) : Nat := Nat.mod (Nat.sub (Nat.add a P448) (Nat.mod b P448)) P448
def gmul (a b : Nat) : Nat := Nat.mod (Nat.mul a b) P448
def gpowGo (b e : Nat) : Nat → Nat → Nat
  | 0, acc => acc
  | f + 1, acc =>
    let sq := gmul acc acc
    let a := if Nat.land (Nat.shiftRight e f) 1 = 1 then gmul sq b else sq
    if a = a then gpowGo b e f a else acc
def gpow (n b e : Nat) : Nat := gpowGo b e n 1
def ginv (a : Nat) : Nat := gpow 448 a (Nat.sub P448 2)
def D448 : Nat := Nat.sub P448 39081
def L448 : Nat := Nat.sub (Nat.shiftLeft 1 446) 13818066809895115352007386748515426880336692474882178609894547503885
def recover448 (y x0 : Nat) : Option Nat :=
  let u := gsub (gmul y y) 1
  let v := gsub (gmul D448 (gmul y y)) 1
  let x := gpow 448 (gmul u (ginv v)) (Nat.div (Nat.add P448 1) 4)
  if gmul v (gmul x x) != u then none
  else if x == 0 && x0 == 1 then none
  else some (if Nat.mod x 2 = x0 then x else Nat.sub P448 x)
def By448 : Nat := 298819210078481492676017930443930673437544040154080242095928241372331506189835876003536878655418784733982303233503462500531545062832660
def Bx448 : Nat := (recover448 By448 0).getD 0
def add448 (p q : Nat × Nat × Nat) : Nat × Nat × Nat :=
  match p, q with
  | (x1, y1, z1), (x2, y2, z2) =>
    let a := gmul z1 z2
    let b := gmul a a
    let c := gmul x1 x2
    let d := gmul y1 y2
    let e := gmul (gmul D448 c) d
    let f := gsub b e
    let g := gadd b e
    let h := gmul (gadd x1 y1) (gadd x2 y2)
    (gmul (gmul a f) (gsub (gsub h c) d), gmul (gmul a g) (gsub d c), gmul f g)
def mul448 : Nat → Nat → Nat × Nat × Nat → Nat × Nat × Nat → Nat × Nat × Nat
  | 0, _, _, acc => acc
  | f + 1, s, q, acc =>
    let acc' := if Nat.land s 1 = 1 then add448 acc q else acc
    let q' := add448 q q
    if acc' = acc' then (if q' = q' then mul448 f (Nat.shiftRight s 1) q' acc' else acc) else acc
def B448 : Nat × Nat × Nat := (Bx448, By448, 1)
def O448 : Nat × Nat × Nat := (0, 1, 1)
def enc448 (p : Nat × Nat × Nat) : List Nat :=
  match p with
  | (x, y, z) => let zi := ginv z; leOut 57 (Nat.lor (gmul y zi) (Nat.shiftLeft (Nat.mod (gmul x zi) 2) 455))
def dec448 (b : List Nat) : Option (Nat × Nat × Nat) :=
  let n := leN b
  let y := Nat.land n (Nat.sub (Nat.shiftLeft 1 455) 1)
  if b.length != 57 || P448 ≤ y then none
  else match recover448 y (Nat.land (Nat.shiftRight n 455) 1) with
    | some x => some (x, y, 1)
    | none => none
def shakeB (n : Nat) (b : List Nat) : List Nat := leOut n (shake256 b.length (leN b) n)
def DOM4 : List Nat := [83, 105, 103, 69, 100, 52, 52, 56]
def dom4 (ph : Bool) (ctx : List Nat) : List Nat := DOM4 ++ [if ph then 1 else 0, ctx.length] ++ ctx
def clamp448 (h : List Nat) : Nat := Nat.lor (Nat.land (leN (h.take 56)) (Nat.sub (Nat.shiftLeft 1 448) 4)) (Nat.shiftLeft 1 447)
def pubkey448 (seed : List Nat) : List Nat := enc448 (mul448 448 (clamp448 (shakeB 114 seed)) B448 O448)
def sign448 (seed m : List Nat) (ph : Bool) (ctx : List Nat) : List Nat :=
  let h := shakeB 114 seed
  let s := clamp448 h
  let a := enc448 (mul448 448 s B448 O448)
  let mm := if ph then shakeB 64 m else m
  let r := Nat.mod (leN (shakeB 114 (dom4 ph ctx ++ h.drop 57 ++ mm))) L448
  let rr := enc448 (mul448 446 r B448 O448)
  let k := Nat.mod (leN (shakeB 114 (dom4 ph ctx ++ rr ++ a ++ mm))) L448
  rr ++ leOut 57 (Nat.mod (Nat.add r (Nat.mul k s)) L448)
def verify448 (pk m sig : List Nat) (ph : Bool) (ctx : List Nat) : Bool :=
  match dec448 pk, dec448 (sig.take 57) with
  | some a, some r =>
    let s := leN (sig.drop 57)
    let mm := if ph then shakeB 64 m else m
    let k := Nat.mod (leN (shakeB 114 (dom4 ph ctx ++ sig.take 57 ++ pk ++ mm))) L448
    sig.length == 114 && Nat.blt s L448 &&
      enc448 (mul448 448 (Nat.mul 4 s) B448 O448) == enc448 (mul448 3 4 (add448 r (mul448 446 k a O448)) O448)
  | _, _ => false
def pkT (k : Nat) : Nat := word (pubkey448 (bytesOf 57 k))
def keyVerT (q : Nat) : Bool := (dec448 (bytesOf 57 q)).isSome
def sigT (k mlen m : Nat) (ph : Bool) (clen c : Nat) : Nat := word (sign448 (bytesOf 57 k) (bytesOf mlen m) ph (bytesOf clen c))
def verT (q mlen m sig : Nat) (ph : Bool) : Bool := verify448 (bytesOf 57 q) (bytesOf mlen m) (bytesOf 114 sig) ph []`,
  Sha256: `def M32 : Nat := 0xFFFFFFFF
def M512 : Nat := Nat.sub (Nat.shiftLeft 1 512) 1
def add32 (a b : Nat) : Nat := Nat.mod (Nat.add a b) 0x100000000
def rotr32 (x n : Nat) : Nat := Nat.land (Nat.lor (Nat.shiftRight x n) (Nat.shiftLeft x (Nat.sub 32 n))) M32
def bsig0 (x : Nat) : Nat := Nat.xor (Nat.xor (rotr32 x 2) (rotr32 x 13)) (rotr32 x 22)
def bsig1 (x : Nat) : Nat := Nat.xor (Nat.xor (rotr32 x 6) (rotr32 x 11)) (rotr32 x 25)
def ssig0 (x : Nat) : Nat := Nat.xor (Nat.xor (rotr32 x 7) (rotr32 x 18)) (Nat.shiftRight x 3)
def ssig1 (x : Nat) : Nat := Nat.xor (Nat.xor (rotr32 x 17) (rotr32 x 19)) (Nat.shiftRight x 10)
def ch32 (x y z : Nat) : Nat := Nat.xor (Nat.land x y) (Nat.land (Nat.sub M32 x) z)
def K256 : List Nat := ${hexList(P80.slice(0, 64).map((p) => frac64(p, 3) >> 32n))}
def H256 : List Nat := H512.map (fun h => Nat.shiftRight h 32)
def H224 : List Nat := H384.map (fun h => Nat.land h M32)
def sched256Go : Nat → List Nat → List Nat
  | 0, acc => acc
  | f + 1, acc =>
    let w := add32 (add32 (add32 (ssig1 (acc.getD 1 0)) (acc.getD 6 0)) (ssig0 (acc.getD 14 0))) (acc.getD 15 0)
    if w = w then sched256Go f (w :: acc) else acc
def round256 (s : St512) (k w : Nat) : St512 :=
  let t1 := add32 (add32 (add32 (add32 s.h (bsig1 s.e)) (ch32 s.e s.f s.g)) k) w
  let t2 := add32 (bsig0 s.a) (maj' s.a s.b s.c)
  ⟨add32 t1 t2, s.a, s.b, s.c, add32 s.d t1, s.e, s.f, s.g⟩
def rounds256 : List Nat → List Nat → St512 → St512
  | k :: ks, w :: ws, s => let s' := round256 s k w; if s'.a = s'.a ∧ s'.e = s'.e then rounds256 ks ws s' else s
  | _, _, s => s
def compress256 (hs : List Nat) (blk : Nat) : List Nat :=
  match hs with
  | [h0, h1, h2, h3, h4, h5, h6, h7] =>
    let s := rounds256 K256 (sched256Go 48 ((List.range 16).map (fun q => Nat.land (Nat.shiftRight blk (Nat.mul 32 q)) M32))).reverse
      ⟨h0, h1, h2, h3, h4, h5, h6, h7⟩
    [add32 h0 s.a, add32 h1 s.b, add32 h2 s.c, add32 h3 s.d, add32 h4 s.e, add32 h5 s.f, add32 h6 s.g, add32 h7 s.h]
  | hs => hs
def padded256 (bits n : Nat) : Nat :=
  Nat.lor (Nat.shiftLeft (Nat.add (Nat.mul (Nat.shiftRight n (Nat.sub (Nat.mul 8 (Nat.div (Nat.add bits 7) 8)) bits)) 2) 1)
    (Nat.add (Nat.mod (Nat.sub 512 (Nat.mod (Nat.add bits 65) 512)) 512) 64)) bits
def blocks256 : Nat → Nat → List Nat → List Nat
  | 0, _, h => h
  | k + 1, p, h =>
    let h' := compress256 h (Nat.land (Nat.shiftRight p (Nat.mul 512 k)) M512)
    if h' = h' then blocks256 k p h' else h
def sha256T (h0 : List Nat) (bits n olen : Nat) : Nat :=
  Nat.shiftRight ((blocks256 (Nat.div (Nat.add bits 576) 512) (padded256 bits n) h0).foldl (fun acc x => Nat.lor (Nat.shiftLeft acc 32) x) 0)
    (Nat.mul 8 (Nat.sub 32 olen))
def ivT (s slen : Nat) : List Nat := blocks512 1 (padded512 (Nat.mul 8 slen) s) (H512.map (fun h => Nat.xor h 0xa5a5a5a5a5a5a5a5))
def H512_224 : List Nat := ivT 0x${Buffer.from('SHA-512/224').toString('hex')} 11
def H512_256 : List Nat := ivT 0x${Buffer.from('SHA-512/256').toString('hex')} 11`,
  EcHash: `def revDGo (n len : Nat) : Nat → Nat → Nat
  | 0, acc => acc
  | f + 1, acc =>
    let a := Nat.lor (Nat.shiftLeft acc 8) (Nat.land (Nat.shiftRight n (Nat.mul 8 (Nat.sub (Nat.sub len 1) f))) 255)
    if a = a then revDGo n len f a else acc
def revD (len n : Nat) : Nat := revDGo n len len 0
def spongeBits (r dom dl bits m n : Nat) : Nat :=
  let nb := (bits + dl + 8 * r) / (8 * r)
  squeezeGo r ((n + r - 1) / r) (absorbGo r (m ||| (dom <<< bits) ||| (1 <<< (8 * r * nb - 1))) nb nb (List.replicate 25 0)) 0 0 % 2 ^ (8 * n)
def toLE (bits m : Nat) : Nat := revD (bits / 8) (m >>> (bits % 8)) ||| ((m % 2 ^ (bits % 8)) <<< (8 * (bits / 8)))
def hashLen (code : Nat) : Nat :=
  match code with | 1 => 32 | 2 => 48 | 3 => 64 | 4 => 28 | 5 => 28 | 6 => 32 | 7 => 28 | 8 => 32 | 9 => 48 | 10 => 64 | 11 => 32 | _ => 64
def hashBlock (code : Nat) : Nat :=
  match code with | 1 => 64 | 2 => 128 | 3 => 128 | 4 => 64 | 5 => 128 | 6 => 128 | 7 => 144 | 8 => 136 | 9 => 104 | 10 => 72 | 11 => 168 | _ => 136
def hashBits (code bits m : Nat) : Nat :=
  let la := m <<< ((8 - bits % 8) % 8)
  match code with
  | 1 => sha256T H256 bits la 32
  | 2 => shaT H384 bits la 48
  | 3 => shaT H512 bits la 64
  | 4 => sha256T H224 bits la 28
  | 5 => shaT H512_224 bits la 28
  | 6 => shaT H512_256 bits la 32
  | _ => revD (hashLen code) (spongeBits (hashBlock code) (if code ≤ 10 then 6 else 0x1F) (if code ≤ 10 then 3 else 5) bits (toLE bits m) (hashLen code))
def hashBE (code len m : Nat) : Nat := hashBits code (8 * len) m
def rep (b n : Nat) : Nat := b * ((2 ^ (8 * n) - 1) / 255)
def hmac (code klen k mlen m : Nat) : Nat :=
  let bl := hashBlock code
  let k0 := k <<< (8 * (bl - klen))
  let inner := hashBE code (bl + mlen) (((k0 ^^^ rep 0x36 bl) <<< (8 * mlen)) ||| m)
  hashBE code (bl + hashLen code) (((k0 ^^^ rep 0x5c bl) <<< (8 * hashLen code)) ||| inner)
def rmx (rvl rv mbits m : Nat) : Nat × Nat :=
  let plen := if rvl ≤ mbits + 1 then 1 else rvl - mbits
  let mb := mbits + plen
  let c := mb / rvl
  let rem := mb % rvl
  let x := ((m <<< plen) ||| (1 <<< (plen - 1))) ^^^ (((rv * ((2 ^ (rvl * c) - 1) / (2 ^ rvl - 1))) <<< rem) ||| (rv % 2 ^ rem))
  (rvl + mb + 16, (((rv <<< mb) ||| x) <<< 16) ||| rvl)`,
  Ecdsa: `structure PCurve where
  p : Nat
  b : Nat
  n : Nat
  gx : Nat
  gy : Nat
def P224 : PCurve := ⟨2 ^ 224 - 2 ^ 96 + 1, 0xb4050a850c04b3abf54132565044b0b7d7bfd8ba270b39432355ffb4,
  0xffffffffffffffffffffffffffff16a2e0b8f03e13dd29455c5c2a3d,
  0xb70e0cbd6bb4bf7f321390b94a03c1d356c21122343280d6115c1d21, 0xbd376388b5f723fb4c22dfe6cd4375a05a07476444d5819985007e34⟩
def P256 : PCurve := ⟨2 ^ 256 - 2 ^ 224 + 2 ^ 192 + 2 ^ 96 - 1, 0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b,
  0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551,
  0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296, 0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5⟩
def P384 : PCurve := ⟨2 ^ 384 - 2 ^ 128 - 2 ^ 96 + 2 ^ 32 - 1,
  0xb3312fa7e23ee7e4988e056be3f82d19181d9c6efe8141120314088f5013875ac656398d8a2ed19d2a85c8edd3ec2aef,
  0xffffffffffffffffffffffffffffffffffffffffffffffffc7634d81f4372ddf581a0db248b0a77aecec196accc52973,
  0xaa87ca22be8b05378eb1c71ef320ad746e1d3b628ba79b9859f741e082542a385502f25dbf55296c3a545e3872760ab7,
  0x3617de4a96262c6f5d9e98bf9292dc29f8f41dbd289a147ce9da3113b5f0b8c00a60b1ce1d7e819d7a431d7c90ea0e5f⟩
def P521 : PCurve := ⟨2 ^ 521 - 1,
  0x0051953eb9618e1c9a1f929a21a0b68540eea2da725b99b315f3b8b489918ef109e156193951ec7e937b1652c0bd3bb1bf073573df883d2c34f1ef451fd46b503f00,
  0x01fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffa51868783bf2f966b7fcc0148f709a5d03bb5c9b8899c47aebb6fb71e91386409,
  0x00c6858e06b70404e9cd9e3ecb662395b4429c648139053fb521f828af606b4d3dbaa14b5e77efe75928fe1dc127a2ffa8de3348b3c1856a429bf97e7e31c2e5bd66,
  0x011839296a789a3bc0045c8a5fb42c7d1bd998f54449579b446817afbd17273e662c97ee72995ef42640c550b9013fad0761353c7086a272c24088be94769fd16650⟩
def msub (p a b : Nat) : Nat := (a + p - b) % p
def mpowGo (m b e : Nat) : Nat → Nat → Nat
  | 0, acc => acc
  | f + 1, acc =>
    let sq := acc * acc % m
    let a := if (e >>> f) % 2 = 1 then sq * b % m else sq
    if a = a then mpowGo m b e f a else acc
def minv (m a : Nat) : Nat := mpowGo m (a % m) (m - 2) (Nat.log2 m + 1) 1
def jdbl (p : Nat) (q : Nat × Nat × Nat) : Nat × Nat × Nat :=
  match q with
  | (x, y, z) =>
    let d := z * z % p
    let g := y * y % p
    let be := x * g % p
    let al := 3 * ((x + p - d) * (x + d) % p) % p
    let x3 := msub p (al * al % p) (8 * be % p)
    (x3, msub p (al * msub p (4 * be % p) x3 % p) (8 * (g * g % p) % p), msub p (msub p ((y + z) * (y + z) % p) g) d)
def jadd (p : Nat) (q1 q2 : Nat × Nat × Nat) : Nat × Nat × Nat :=
  match q1, q2 with
  | (x1, y1, z1), (x2, y2, z2) =>
    if z1 = 0 then (x2, y2, z2) else if z2 = 0 then (x1, y1, z1) else
    let z1s := z1 * z1 % p
    let z2s := z2 * z2 % p
    let u1 := x1 * z2s % p
    let s1 := y1 * (z2 * z2s % p) % p
    let h := msub p (x2 * z1s % p) u1
    let r := msub p (y2 * (z1 * z1s % p) % p) s1
    if h = 0 then (if r = 0 then jdbl p (x1, y1, z1) else (1, 1, 0)) else
    let h2 := h * h % p
    let h3 := h * h2 % p
    let v := u1 * h2 % p
    let x3 := msub p (msub p (r * r % p) h3) (2 * v % p)
    (x3, msub p (r * msub p v x3 % p) (s1 * h3 % p), z1 * z2 % p * h % p)
def jmulGo (p k : Nat) (pt : Nat × Nat × Nat) : Nat → Nat × Nat × Nat → Nat × Nat × Nat
  | 0, acc => acc
  | f + 1, acc =>
    let d := jdbl p acc
    let a := if (k >>> f) % 2 = 1 then jadd p d pt else d
    if a = a then jmulGo p k pt f a else acc
def jmul (p k : Nat) (pt : Nat × Nat × Nat) : Nat × Nat × Nat := jmulGo p k pt (Nat.log2 k + 1) (1, 1, 0)
def affine (p : Nat) (q : Nat × Nat × Nat) : Option (Nat × Nat) :=
  match q with
  | (x, y, z) => if z = 0 then none else
    let zi := minv p z
    let zi2 := zi * zi % p
    some (x * zi2 % p, y * (zi2 * zi % p) % p)
def onCurve (C : PCurve) (x y : Nat) : Bool :=
  Nat.blt x C.p && Nat.blt y C.p && y * y % C.p == (x * x % C.p * x + C.b + 3 * (C.p - x)) % C.p
def bits2int (C : PCurve) (hlen h : Nat) : Nat :=
  let nb := Nat.log2 C.n + 1
  if nb < 8 * hlen then h >>> (8 * hlen - nb) else h
def ecSign (C : PCurve) (e d k : Nat) : Nat × Nat :=
  match affine C.p (jmul C.p k (C.gx, C.gy, 1)) with
  | some (x, _) => let r := x % C.n; (r, minv C.n k * ((e + r * d) % C.n) % C.n)
  | none => (0, 0)
def ecVerify (C : PCurve) (e qx qy r s : Nat) : Bool :=
  if r == 0 || Nat.ble C.n r || s == 0 || Nat.ble C.n s || !onCurve C qx qy then false else
  let w := minv C.n s
  match affine C.p (jadd C.p (jmul C.p (e * w % C.n) (C.gx, C.gy, 1)) (jmul C.p (r * w % C.n) (qx, qy, 1))) with
  | some (x, _) => x % C.n == r
  | none => false
def pubT (C : PCurve) (d : Nat) : Nat × Nat :=
  if 1 ≤ d ∧ d < C.n then (affine C.p (jmul C.p d (C.gx, C.gy, 1))).getD (0, 0) else (0, 0)
def keyVerT (C : PCurve) (qx qy : Nat) : Bool := onCurve C qx qy && (jmul C.p C.n (qx, qy, 1)).2.2 == 0
def ecSig (C : PCurve) (code bits m d k : Nat) : Nat × Nat := ecSign C (bits2int C (hashLen code) (hashBits code bits m)) d k
def ecSigT (C : PCurve) (code mlen m d k : Nat) : Nat × Nat := ecSig C code (8 * mlen) m d k
def ecSigRT (C : PCurve) (code rvl rv mlen m d k : Nat) : Nat × Nat :=
  match rmx rvl rv (8 * mlen) m with
  | (b, mm) => ecSig C code b mm d k
def ecVerT (C : PCurve) (code mlen m qx qy r s : Nat) : Bool := ecVerify C (bits2int C (hashLen code) (hashBE code mlen m)) qx qy r s
def genT (code hl kk ql : Nat) : Nat → Nat → Nat → Nat → Nat × Nat × Nat
  | 0, v, t, tl => (v, t, tl)
  | f + 1, v, t, tl =>
    if ql ≤ tl then (v, t, tl) else
    let v' := hmac code hl kk hl v
    if v' = v' then genT code hl kk ql f v' ((t <<< (8 * hl)) ||| v') (tl + 8 * hl) else (v, t, tl)
def detLoop (C : PCurve) (code hl ql : Nat) : Nat → Nat → Nat → Nat
  | 0, _, _ => 0
  | f + 1, kk, v =>
    match genT code hl kk ql 10 v 0 0 with
    | (v', t, tl) =>
      let k := t >>> (tl - ql)
      if 1 ≤ k ∧ k < C.n then k else
      let kk' := hmac code hl kk (hl + 1) (v' <<< 8)
      detLoop C code hl ql f kk' (hmac code hl kk' hl v')
def detK (C : PCurve) (code hl h d : Nat) : Nat :=
  let ql := Nat.log2 C.n + 1
  let rl := (ql + 7) / 8
  let seed := (d <<< (8 * rl)) ||| (bits2int C hl h % C.n)
  let sl := hl + 1 + 2 * rl
  let v0 := rep 1 hl
  let k1 := hmac code hl 0 sl ((v0 <<< (8 + 16 * rl)) ||| seed)
  let v1 := hmac code hl k1 hl v0
  let k2 := hmac code hl k1 sl ((((v1 <<< 8) ||| 1) <<< (16 * rl)) ||| seed)
  detLoop C code hl ql 8 k2 (hmac code hl k2 hl v1)
def detSig (C : PCurve) (code bits m d : Nat) : Nat × Nat × Nat :=
  let hl := hashLen code
  let h := hashBits code bits m
  let k := detK C code hl h d
  (k, ecSign C (bits2int C hl h) d k)
def detSigT (C : PCurve) (code mlen m d : Nat) : Nat × Nat × Nat := detSig C code (8 * mlen) m d
def detSigRT (C : PCurve) (code rvl rv mlen m d : Nat) : Nat × Nat × Nat :=
  match rmx rvl rv (8 * mlen) m with
  | (b, mm) => detSig C code b mm d`,
  MlDsa: `def QD : Nat := 2 ^ 23 - 2 ^ 13 + 1
def dadd (a b : Nat) : Nat := (a + b) % QD
def dsub (a b : Nat) : Nat := (a + QD - b) % QD
def dmul (a b : Nat) : Nat := a * b % QD
def dpowGo (b e : Nat) : Nat → Nat → Nat
  | 0, acc => acc
  | f + 1, acc =>
    let sq := dmul acc acc
    let a := if (e >>> f) % 2 = 1 then dmul sq b else sq
    if a = a then dpowGo b e f a else acc
def dpow (b e : Nat) : Nat := dpowGo b e 23 1
def DZERO : List Nat := List.replicate 256 0
def pAdd (a b : List Nat) : List Nat := List.zipWith dadd a b
def pSub (a b : List Nat) : List Nat := List.zipWith dsub a b
def pMul (a b : List Nat) : List Nat := List.zipWith dmul a b
def brv8 (i : Nat) : Nat := (List.range 8).foldl (fun acc j => acc * 2 + (i >>> j) % 2) 0
def DZETA : List Nat := (List.range 256).map (fun i => dpow 1753 (brv8 i))
def DINV256 : Nat := dpow 256 (QD - 2)
def dzetas (a n : Nat) : List Nat := (DZETA.drop a).take n
def dNttLayer (len : Nat) : List Nat → List Nat → List Nat
  | z :: zs, f =>
    let a := f.take len
    let t := ((f.drop len).take len).map (fun x => dmul z x)
    List.zipWith dadd a t ++ (List.zipWith dsub a t ++ dNttLayer len zs (f.drop (2 * len)))
  | [], _ => []
def dInvLayer (len : Nat) : List Nat → List Nat → List Nat
  | z :: zs, f =>
    let a := f.take len
    let b := (f.drop len).take len
    List.zipWith dadd a b ++ (List.zipWith (fun x y => dmul z (dsub y x)) a b ++ dInvLayer len zs (f.drop (2 * len)))
  | [], _ => []
def dLayers (layer : Nat → List Nat → List Nat → List Nat) : List (Nat × List Nat) → List Nat → List Nat
  | (len, zs) :: rest, f => let f' := layer len zs f; if f' = f' then dLayers layer rest f' else f
  | [], f => f
def dntt (f : List Nat) : List Nat :=
  dLayers dNttLayer [(128, dzetas 1 1), (64, dzetas 2 2), (32, dzetas 4 4), (16, dzetas 8 8), (8, dzetas 16 16), (4, dzetas 32 32), (2, dzetas 64 64), (1, dzetas 128 128)] f
def dinvNtt (f : List Nat) : List Nat :=
  (dLayers dInvLayer [(1, (dzetas 128 128).reverse), (2, (dzetas 64 64).reverse), (4, (dzetas 32 32).reverse), (8, (dzetas 16 16).reverse),
    (16, (dzetas 8 8).reverse), (32, (dzetas 4 4).reverse), (64, (dzetas 2 2).reverse), (128, dzetas 1 1)] f).map (fun x => dmul x DINV256)
def dDot : List (List Nat) → List (List Nat) → List Nat → List Nat
  | a :: as, b :: bs, acc => let acc' := pAdd acc (pMul a b); if acc' = acc' then dDot as bs acc' else acc
  | _, _, acc => acc
def matVec (A : List (List (List Nat))) (v : List (List Nat)) : List (List Nat) := A.map (fun row => dDot row v DZERO)
structure DParams where
  k : Nat
  l : Nat
  eta : Nat
  tau : Nat
  beta : Nat
  g1 : Nat
  g2 : Nat
  omega : Nat
  lam : Nat
def D44 : DParams := ⟨4, 4, 2, 39, 78, 2 ^ 17, (QD - 1) / 88, 80, 128⟩
def D65 : DParams := ⟨6, 5, 4, 49, 196, 2 ^ 19, (QD - 1) / 32, 55, 192⟩
def D87 : DParams := ⟨8, 7, 2, 60, 120, 2 ^ 19, (QD - 1) / 32, 75, 256⟩
def zBits (ps : DParams) : Nat := Nat.log2 ps.g1 + 1
def eBits (ps : DParams) : Nat := Nat.log2 (2 * ps.eta) + 1
def wBits (ps : DParams) : Nat := Nat.log2 ((QD - 1) / (2 * ps.g2) - 1) + 1
def pkLen (ps : DParams) : Nat := 32 + 320 * ps.k
def skLen (ps : DParams) : Nat := 128 + 32 * (ps.l + ps.k) * eBits ps + 416 * ps.k
def sigLen (ps : DParams) : Nat := ps.lam / 4 + 32 * ps.l * zBits ps + ps.omega + ps.k
def lowB (n x : Nat) : Nat := x % 2 ^ (8 * n)
def dpackGo (b : Nat) : List Nat → Nat → Nat → Nat
  | [], _, acc => acc
  | c :: cs, i, acc => let a := acc ||| (c <<< (b * i)); if a = a then dpackGo b cs (i + 1) a else acc
def dpack (b : Nat) (f : List Nat) : Nat := dpackGo b f 0 0
def dunpackGo (b x : Nat) : Nat → List Nat → List Nat
  | 0, acc => acc
  | f + 1, acc => dunpackGo b x f (((x >>> (b * f)) % 2 ^ b) :: acc)
def dunpack (b x : Nat) : List Nat := dunpackGo b x 256 []
def packV (b : Nat) : List (List Nat) → Nat
  | [] => 0
  | p :: ps => dpack b p ||| (packV b ps <<< (256 * b))
def unpackV (b n x : Nat) : List (List Nat) := (List.range n).map (fun i => dunpack b (x >>> (256 * b * i)))
def offs (b : Nat) (v : List (List Nat)) : List (List Nat) := v.map (fun p => p.map (fun c => (b + QD - c) % QD))
def rejBlk (b : Nat) : Nat → List Nat → Nat → List Nat × Nat
  | 0, acc, n => (acc, n)
  | k + 1, acc, n =>
    let z := (b >>> (24 * (55 - k))) &&& 0x7FFFFF
    if z < QD ∧ n < 256 then rejBlk b k (z :: acc) (n + 1) else rejBlk b k acc n
def rejGo : Nat → List Nat → List Nat → Nat → List Nat
  | 0, _, acc, _ => acc
  | f + 1, st, acc, n =>
    match rejBlk (lanesN 21 st) 56 acc n with
    | (acc', n') => if 256 ≤ n' then acc' else rejGo f (keccakF st) acc' n'
def rejNTT (seed : Nat) : List Nat := (rejGo 64 (absorbed 168 0x1F 34 seed) [] 0).reverse
def expandA (ps : DParams) (rho : Nat) : List (List (List Nat)) :=
  (List.range ps.k).map (fun r => (List.range ps.l).map (fun s => rejNTT (rho ||| ((s ||| (r <<< 8)) <<< 256))))
def nextB (s : List Nat × Nat × Nat) : Nat × (List Nat × Nat × Nat) :=
  match s with
  | (st, blk, pos) =>
    if pos < 136 then ((blk >>> (8 * pos)) &&& 255, (st, blk, pos + 1))
    else let st' := keccakF st; (lanesN 17 st' &&& 255, (st', lanesN 17 st', 1))
def halfB (eta b : Nat) (acc : List Nat) (n : Nat) : List Nat × Nat :=
  if n < 256 ∧ (if eta = 2 then b < 15 else b < 9) then ((if eta = 2 then dsub 2 (b % 5) else dsub 4 b) :: acc, n + 1) else (acc, n)
def boundGo (eta : Nat) : Nat → List Nat → Nat → List Nat × Nat × Nat → List Nat
  | 0, acc, _, _ => acc
  | f + 1, acc, n, s =>
    if 256 ≤ n then acc else
    match nextB s with
    | (z, s') =>
      match halfB eta (z % 16) acc n with
      | (a1, n1) =>
        match halfB eta (z / 16) a1 n1 with
        | (a2, n2) => if n2 = n2 then boundGo eta f a2 n2 s' else acc
def rejBounded (eta seed : Nat) : List Nat :=
  let st := absorbed 136 0x1F 66 seed
  (boundGo eta 1024 [] 0 (st, lanesN 17 st, 0)).reverse
def p2r (r : Nat) : Nat × Nat :=
  let m := r % 8192
  if 4096 < m then (r / 8192 + 1, QD - (8192 - m)) else (r / 8192, m)
def kgOut (ps : DParams) (rho kk : Nat) (s1 s2 t : List (List Nat)) : Nat × Nat :=
  let pk := rho ||| (packV 10 (t.map (fun p => p.map (fun c => (p2r c).1))) <<< 256)
  let eb := eBits ps
  if pk = pk then
    (pk, rho ||| (kk <<< 256) ||| (shake256 (pkLen ps) pk 64 <<< 512) ||| (packV eb (offs ps.eta s1) <<< 1024)
      ||| (packV eb (offs ps.eta s2) <<< (1024 + 256 * eb * ps.l)) ||| (packV 13 (offs 4096 (t.map (fun p => p.map (fun c => (p2r c).2)))) <<< (1024 + 256 * eb * (ps.l + ps.k))))
  else (0, 0)
def kgT (ps : DParams) (rho kk : Nat) (s1 s2 : List (List Nat)) : Nat × Nat :=
  let t := List.zipWith pAdd ((matVec (expandA ps rho) (s1.map dntt)).map dinvNtt) s2
  if t = t then kgOut ps rho kk s1 s2 t else (0, 0)
def kgS (ps : DParams) (h : Nat) : Nat × Nat :=
  let s1 := (List.range ps.l).map (fun r => rejBounded ps.eta (lowB 64 (h >>> 256) ||| (r <<< 512)))
  let s2 := (List.range ps.k).map (fun r => rejBounded ps.eta (lowB 64 (h >>> 256) ||| ((r + ps.l) <<< 512)))
  if s1 = s1 ∧ s2 = s2 then kgT ps (lowB 32 h) (lowB 32 (h >>> 768)) s1 s2 else (0, 0)
def keygenX (ps : DParams) (xi : Nat) : Nat × Nat :=
  let h := shake256 34 (xi ||| (ps.k <<< 256) ||| (ps.l <<< 264)) 128
  if h = h then kgS ps h else (0, 0)
def keygenT (ps : DParams) (seed : Nat) : Nat × Nat :=
  match keygenX ps (revD 32 seed) with
  | (pk, sk) => (revD (pkLen ps) pk, revD (skLen ps) sk)
def decomp (g2 r : Nat) : Nat × Int :=
  let r0 := r % (2 * g2)
  let r0i : Int := if r0 ≤ g2 then Int.ofNat r0 else Int.ofNat r0 - Int.ofNat (2 * g2)
  let d : Int := Int.ofNat r - r0i
  if d = Int.ofNat (QD - 1) then (0, r0i - 1) else (Int.toNat (d / Int.ofNat (2 * g2)), r0i)
def absQ (c : Nat) : Nat := if c ≤ (QD - 1) / 2 then c else QD - c
def normLt (b : Nat) (v : List (List Nat)) : Bool := v.all (fun p => p.all (fun c => Nat.blt (absQ c) b))
def drawLE (i : Nat) : Nat → List Nat × Nat × Nat → Nat × (List Nat × Nat × Nat)
  | 0, s => (0, s)
  | f + 1, s => match nextB s with
    | (j, s') => if j ≤ i then (j, s') else drawLE i f s'
def ballGo (signs tau : Nat) : Nat → Nat → List Nat → List Nat × Nat × Nat → List Nat
  | 0, _, c, _ => c
  | f + 1, i, c, s =>
    match drawLE i 4096 s with
    | (j, s') =>
      let sgn := if (signs >>> (i + tau - 256)) % 2 = 1 then QD - 1 else 1
      let c' := (c.set i (c.getD j 0)).set j sgn
      if c' = c' then ballGo signs tau f (i + 1) c' s' else c
def sampleInBall (ps : DParams) (rho : Nat) : List Nat :=
  let st := absorbed 136 0x1F (ps.lam / 4) rho
  let blk := lanesN 17 st
  ballGo (blk &&& LANE) ps.tau ps.tau (256 - ps.tau) DZERO (st, blk, 8)
def w1Hash (ps : DParams) (mu : Nat) (w1 : List (List Nat)) : Nat :=
  shake256 (64 + 32 * ps.k * wBits ps) (mu ||| (packV (wBits ps) w1 <<< 512)) (ps.lam / 4)
def muOf (tr len mp : Nat) : Nat := shake256 (64 + len) (tr ||| (mp <<< 512)) 64
def useHint (g2 h r : Nat) : Nat :=
  let m := (QD - 1) / (2 * g2)
  match decomp g2 r with
  | (r1, r0) => if h = 1 then (if r0 > 0 then (r1 + 1) % m else (r1 + m - 1) % m) else r1
def hintUnpack (ps : DParams) (y : Nat) : Option (List (List Nat)) :=
  let b := fun i => (y >>> (8 * i)) &&& 255
  let ends := (List.range ps.k).map (fun i => b (ps.omega + i))
  let spans := List.zip (0 :: ends.take (ps.k - 1)) ends
  let last := ends.getD (ps.k - 1) 0
  if spans.all (fun se => Nat.ble se.1 se.2 && Nat.ble se.2 ps.omega)
    && spans.all (fun se => (List.range (se.2 - se.1)).all (fun t => t = 0 || Nat.blt (b (se.1 + t - 1)) (b (se.1 + t))))
    && (List.range ps.omega).all (fun i => Nat.blt i last || b i = 0)
  then some (spans.map (fun se =>
    let idx := (List.range (se.2 - se.1)).map (fun t => b (se.1 + t))
    (List.range 256).map (fun j => if idx.contains j then 1 else 0)))
  else none
def verifyMu (ps : DParams) (pk mu sig : Nat) : Bool :=
  let cl := ps.lam / 4
  let ct := lowB cl sig
  let z := offs ps.g1 (unpackV (zBits ps) ps.l (sig >>> (8 * cl)))
  match hintUnpack ps (sig >>> (8 * cl + 256 * zBits ps * ps.l)) with
  | none => false
  | some h =>
    let ch := dntt (sampleInBall ps ct)
    let az := matVec (expandA ps (lowB 32 pk)) (z.map dntt)
    let ct1 := (unpackV 10 ps.k (pk >>> 256)).map (fun p => pMul ch (dntt (p.map (fun c => dmul c 8192))))
    let w := (List.zipWith pSub az ct1).map dinvNtt
    normLt (ps.g1 - ps.beta) z && w1Hash ps mu (List.zipWith (fun hp wp => List.zipWith (useHint ps.g2) hp wp) h w) == ct
def verM (ps : DParams) (pk : Nat) (mp : Nat × Nat) (sig : Nat) : Bool := verifyMu ps pk (muOf (shake256 (pkLen ps) pk 64) mp.1 mp.2) sig
def mPure (mlen m clen c : Nat) : Nat × Nat := (2 + clen + mlen, (clen <<< 8) ||| (c <<< 16) ||| (m <<< (8 * (2 + clen))))
def mPre (code mlen m clen c : Nat) : Nat × Nat :=
  (13 + clen + hashLen code, 1 ||| (clen <<< 8) ||| (c <<< 16) ||| (revD 11 (0x0609608648016503040200 ||| code) <<< (8 * (2 + clen)))
    ||| (revD (hashLen code) (hashBE code mlen m) <<< (8 * (13 + clen))))
def expandMask (ps : DParams) (rho kappa : Nat) : List (List Nat) :=
  offs ps.g1 ((List.range ps.l).map (fun r => dunpack (zBits ps) (shake256 66 (rho ||| ((kappa + r) <<< 512)) (32 * zBits ps))))
def onesAt (p : List Nat) : List Nat := ((List.range 256).zip p).filterMap (fun x => if x.2 = 1 then some x.1 else none)
def hintPack (omega : Nat) (h : List (List Nat)) : Nat :=
  (h.flatMap onesAt).foldr (fun x acc => acc * 256 + x) 0
    ||| ((List.range h.length).map (fun i => ((h.take (i + 1)).flatMap onesAt).length)).foldr (fun x acc => acc * 256 + x) 0 <<< (8 * omega)
def sigEnc (ps : DParams) (ct : Nat) (z h : List (List Nat)) : Nat :=
  ct ||| (packV (zBits ps) (offs ps.g1 z) <<< (2 * ps.lam)) ||| (hintPack ps.omega h <<< (2 * ps.lam + 256 * zBits ps * ps.l))
def hintOf (g2 : Nat) (r ct0 : List (List Nat)) : List (List Nat) :=
  List.zipWith (fun rp cp => List.zipWith (fun a b => if (decomp g2 (dadd a b)).1 = (decomp g2 a).1 then 0 else 1) rp cp) r ct0
def sgH (ps : DParams) (ct : Nat) (z r ct0 : List (List Nat)) : Option Nat :=
  let h := hintOf ps.g2 r ct0
  if normLt ps.g2 ct0 && Nat.ble (h.foldl (fun acc p => acc + p.foldl (· + ·) 0) 0) ps.omega then some (sigEnc ps ct z h) else none
def sgZ (ps : DParams) (t0h : List (List Nat)) (ct : Nat) (ch : List Nat) (z r : List (List Nat)) : Option Nat :=
  if normLt (ps.g1 - ps.beta) z && r.all (fun p => p.all (fun c => Nat.blt (decomp ps.g2 c).2.natAbs (ps.g2 - ps.beta))) then
    let ct0 := t0h.map (fun s => dinvNtt (pMul ch s))
    if ct0 = ct0 then sgH ps ct z r ct0 else none
  else none
def sgC (ps : DParams) (s1h s2h t0h : List (List Nat)) (ct : Nat) (y w : List (List Nat)) : Option Nat :=
  let ch := dntt (sampleInBall ps ct)
  if ch = ch then
    let z := List.zipWith pAdd y (s1h.map (fun s => dinvNtt (pMul ch s)))
    let r := List.zipWith pSub w (s2h.map (fun s => dinvNtt (pMul ch s)))
    if z = z ∧ r = r then sgZ ps t0h ct ch z r else none
  else none
def sgW (ps : DParams) (A : List (List (List Nat))) (s1h s2h t0h : List (List Nat)) (mu : Nat) (y : List (List Nat)) : Option Nat :=
  let w := (matVec A (y.map dntt)).map dinvNtt
  if w = w then
    let ct := w1Hash ps mu (w.map (fun p => p.map (fun r => (decomp ps.g2 r).1)))
    if ct = ct then sgC ps s1h s2h t0h ct y w else none
  else none
def signLoop (ps : DParams) (A : List (List (List Nat))) (s1h s2h t0h : List (List Nat)) (mu rpp : Nat) : Nat → Nat → Nat
  | 0, _ => 0
  | f + 1, kappa =>
    let y := expandMask ps rpp kappa
    match (if y = y then sgW ps A s1h s2h t0h mu y else none) with
    | some s => s
    | none => signLoop ps A s1h s2h t0h mu rpp f (kappa + ps.l)
def signMu (ps : DParams) (sk mu rnd : Nat) : Nat :=
  let eb := eBits ps
  let s1h := (offs ps.eta (unpackV eb ps.l (sk >>> 1024))).map dntt
  let s2h := (offs ps.eta (unpackV eb ps.k (sk >>> (1024 + 256 * eb * ps.l)))).map dntt
  let t0h := (offs 4096 (unpackV 13 ps.k (sk >>> (1024 + 256 * eb * (ps.l + ps.k))))).map dntt
  let A := expandA ps (lowB 32 sk)
  let rpp := shake256 128 (lowB 32 (sk >>> 256) ||| (rnd <<< 256) ||| (mu <<< 512)) 64
  if A = A ∧ s1h = s1h ∧ s2h = s2h ∧ t0h = t0h ∧ rpp = rpp then signLoop ps A s1h s2h t0h mu rpp 1000 0 else 0
def signM (ps : DParams) (sk : Nat) (mp : Nat × Nat) (rnd : Nat) : Nat := signMu ps sk (muOf (lowB 64 (sk >>> 512)) mp.1 mp.2) rnd
def verIntT (ps : DParams) (pk mlen m sig : Nat) : Bool := verM ps (revD (pkLen ps) pk) (mlen, revD mlen m) (revD (sigLen ps) sig)
def verMuT (ps : DParams) (pk mu sig : Nat) : Bool := verifyMu ps (revD (pkLen ps) pk) (revD 64 mu) (revD (sigLen ps) sig)
def verExtT (ps : DParams) (pk mlen m clen c sig : Nat) : Bool := verM ps (revD (pkLen ps) pk) (mPure mlen (revD mlen m) clen (revD clen c)) (revD (sigLen ps) sig)
def verPreT (ps : DParams) (code pk mlen m clen c sig : Nat) : Bool := verM ps (revD (pkLen ps) pk) (mPre code mlen m clen (revD clen c)) (revD (sigLen ps) sig)
def sigIntT (ps : DParams) (sk mlen m rnd : Nat) : Nat := revD (sigLen ps) (signM ps (revD (skLen ps) sk) (mlen, revD mlen m) (revD 32 rnd))
def sigMuT (ps : DParams) (sk mu rnd : Nat) : Nat := revD (sigLen ps) (signMu ps (revD (skLen ps) sk) (revD 64 mu) (revD 32 rnd))
def sigExtT (ps : DParams) (sk mlen m clen c rnd : Nat) : Nat := revD (sigLen ps) (signM ps (revD (skLen ps) sk) (mPure mlen (revD mlen m) clen (revD clen c)) (revD 32 rnd))
def sigPreT (ps : DParams) (code sk mlen m clen c rnd : Nat) : Nat := revD (sigLen ps) (signM ps (revD (skLen ps) sk) (mPre code mlen m clen (revD clen c)) (revD 32 rnd))`,
  Aes: `def M32 : Nat := 0xFFFFFFFF
def M128 : Nat := Nat.sub (Nat.shiftLeft 1 128) 1
def xtime (b : Nat) : Nat := Nat.xor (Nat.land (Nat.shiftLeft b 1) 255) (if Nat.blt b 128 then 0 else 0x1b)
def rotl8 (b n : Nat) : Nat := Nat.land (Nat.lor (Nat.shiftLeft b n) (Nat.shiftRight b (Nat.sub 8 n))) 255
def affine (b : Nat) : Nat := Nat.xor (Nat.xor (Nat.xor (Nat.xor (Nat.xor b (rotl8 b 1)) (rotl8 b 2)) (rotl8 b 3)) (rotl8 b 4)) 0x63
def pows3 : Nat → Nat → List Nat → List Nat
  | 0, _, acc => acc
  | f + 1, x, acc => let y := Nat.xor x (xtime x); if y = y then pows3 f y (x :: acc) else acc
def P3 : List Nat := pows3 255 1 []
def SBOX : Nat := (List.zip P3.reverse (1 :: P3.take 254)).foldl (fun acc pq => Nat.lor acc (Nat.shiftLeft (affine pq.2) (Nat.mul 8 pq.1))) 0x63
def sbox (x : Nat) : Nat := Nat.land (Nat.shiftRight SBOX (Nat.mul 8 x)) 255
def subWord (w : Nat) : Nat :=
  Nat.lor (Nat.lor (Nat.shiftLeft (sbox (Nat.shiftRight w 24)) 24) (Nat.shiftLeft (sbox (Nat.land (Nat.shiftRight w 16) 255)) 16))
    (Nat.lor (Nat.shiftLeft (sbox (Nat.land (Nat.shiftRight w 8) 255)) 8) (sbox (Nat.land w 255)))
def rotWord (w : Nat) : Nat := Nat.lor (Nat.land (Nat.shiftLeft w 8) M32) (Nat.shiftRight w 24)
def expandGo (nk : Nat) : Nat → Nat → Nat → List Nat → List Nat
  | 0, _, _, acc => acc
  | f + 1, i, rc, acc =>
    let prev := acc.headD 0
    let t := if Nat.mod i nk = 0 then Nat.xor (subWord (rotWord prev)) (Nat.shiftLeft rc 24)
      else if nk = 8 ∧ Nat.mod i nk = 4 then subWord prev else prev
    let w := Nat.xor (acc.getD (Nat.sub nk 1) 0) t
    if w = w then expandGo nk f (Nat.add i 1) (if Nat.mod i nk = 0 then xtime rc else rc) (w :: acc) else acc
def roundKeys : List Nat → List Nat
  | a :: b :: c :: d :: ws => Nat.lor (Nat.lor (Nat.shiftLeft a 96) (Nat.shiftLeft b 64)) (Nat.lor (Nat.shiftLeft c 32) d) :: roundKeys ws
  | _ => []
def keySchedule (klen key : Nat) : List Nat :=
  let nk := Nat.div klen 4
  roundKeys (expandGo nk (Nat.sub (Nat.mul 4 (Nat.add nk 7)) nk) nk 1
    ((List.range nk).map (fun j => Nat.land (Nat.shiftRight key (Nat.mul 32 j)) M32))).reverse
def aesRound (k s : Nat) : Nat :=
${AES_SUB}
${AES_MIX}
  Nat.xor k (${aesPack('o')})
def aesFinal (k s : Nat) : Nat :=
${AES_SUB}
  Nat.xor k (${aesPack('t')})
def aesRounds : List Nat → Nat → Nat
  | [k], s => aesFinal k s
  | k :: ks, s => let s' := aesRound k s; if s' = s' then aesRounds ks s' else s
  | [], s => s
def aesEnc (rk : List Nat) (blk : Nat) : Nat :=
  match rk with
  | k0 :: ks => aesRounds ks (Nat.xor blk k0)
  | [] => blk`,
  Gcm: `def R128 : Nat := Nat.shiftLeft 0xe1 120
def gfGo (x : Nat) : Nat → Nat → Nat → Nat
  | 0, z, _ => z
  | f + 1, z, v =>
    let z' := if Nat.land (Nat.shiftRight x f) 1 = 1 then Nat.xor z v else z
    let v' := if Nat.land v 1 = 1 then Nat.xor (Nat.shiftRight v 1) R128 else Nat.shiftRight v 1
    if z' = z' ∧ v' = v' then gfGo x f z' v' else z
def gfmul (x y : Nat) : Nat := gfGo x 128 0 y
def ghashGo (h d : Nat) : Nat → Nat → Nat
  | 0, y => y
  | k + 1, y => let y' := gfmul (Nat.xor y (Nat.land (Nat.shiftRight d (Nat.mul 128 k)) M128)) h; if y' = y' then ghashGo h d k y' else y
def ghash (h nb d : Nat) : Nat := ghashGo h d nb 0
def nblk (len : Nat) : Nat := Nat.div (Nat.add len 15) 16
def pad16 (len x : Nat) : Nat := Nat.shiftLeft x (Nat.mul 8 (Nat.sub (Nat.mul 16 (nblk len)) len))
def inc32 (cb : Nat) : Nat := Nat.lor (Nat.sub cb (Nat.land cb M32)) (Nat.land (Nat.add (Nat.land cb M32) 1) M32)
def ksGo (rk : List Nat) : Nat → Nat → Nat → Nat
  | 0, _, acc => acc
  | k + 1, cb, acc => let a := Nat.lor (Nat.shiftLeft acc 128) (aesEnc rk cb); if a = a then ksGo rk k (inc32 cb) a else acc
def gctr (rk : List Nat) (icb len x : Nat) : Nat :=
  Nat.xor x (Nat.shiftRight (ksGo rk (nblk len) icb 0) (Nat.mul 8 (Nat.sub (Nat.mul 16 (nblk len)) len)))
def j0 (h ivlen iv : Nat) : Nat :=
  if ivlen = 12 then Nat.lor (Nat.shiftLeft iv 32) 1
  else ghash h (Nat.add (nblk ivlen) 1) (Nat.lor (Nat.shiftLeft (pad16 ivlen iv) 128) (Nat.mul 8 ivlen))
def gtag (rk : List Nat) (h j alen aad clen c tbytes : Nat) : Nat :=
  let s := ghash h (Nat.add (Nat.add (nblk alen) (nblk clen)) 1)
    (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft (pad16 alen aad) (Nat.mul 128 (nblk clen))) (pad16 clen c)) 128)
      (Nat.lor (Nat.shiftLeft (Nat.mul 8 alen) 64) (Nat.mul 8 clen)))
  Nat.shiftRight (Nat.xor (aesEnc rk j) s) (Nat.mul 8 (Nat.sub 16 tbytes))
def gcmEncT (klen key ivlen iv plen pt alen aad tbytes : Nat) : Nat × Nat :=
  let rk := keySchedule klen key
  let h := aesEnc rk 0
  let j := j0 h ivlen iv
  let c := gctr rk (inc32 j) plen pt
  (c, gtag rk h j alen aad plen c tbytes)
def gcmDecT (klen key ivlen iv clen ct alen aad tbytes tag : Nat) : Bool × Nat :=
  let rk := keySchedule klen key
  let h := aesEnc rk 0
  let j := j0 h ivlen iv
  if gtag rk h j alen aad clen ct tbytes = tag then (true, gctr rk (inc32 j) clen ct) else (false, 0)`,
  Lms: `def M192 : Nat := Nat.sub (Nat.shiftLeft 1 192) 1
def h24 (len n : Nat) : Nat := sha256T H256 (Nat.mul 8 len) n 24
def otsW (t : Nat) : Nat := Nat.shiftLeft 1 (Nat.sub t 5)
def lmsHt (t : Nat) : Nat := Nat.mul 5 (Nat.sub t 9)
def lg : Nat → Nat → Nat
  | 0, _ => 0
  | f + 1, x => if Nat.blt x 2 then 0 else Nat.add 1 (lg f (Nat.div x 2))
def otsU (w : Nat) : Nat := Nat.div (Nat.add 192 (Nat.sub w 1)) w
def otsV (w : Nat) : Nat := Nat.div (Nat.add (Nat.add (lg 64 (Nat.mul (Nat.sub (Nat.shiftLeft 1 w) 1) (otsU w))) 1) (Nat.sub w 1)) w
def otsP (w : Nat) : Nat := Nat.add (otsU w) (otsV w)
def otsLs (w : Nat) : Nat := Nat.sub 16 (Nat.mul (otsV w) w)
def cksmGo (q w : Nat) : Nat → Nat → Nat
  | 0, acc => acc
  | f + 1, acc =>
    cksmGo q w f (Nat.add acc (Nat.sub (Nat.sub (Nat.shiftLeft 1 w) 1) (Nat.land (Nat.shiftRight q (Nat.mul w f)) (Nat.sub (Nat.shiftLeft 1 w) 1))))
def chainGo (pre i : Nat) : Nat → Nat → Nat → Nat
  | 0, _, t => t
  | f + 1, j, t =>
    let t' := h24 47 (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft pre 16) i) 8) j) 192) t)
    if t' = t' then chainGo pre i f (Nat.add j 1) t' else t
def zsGo (pre w p s ys : Nat) : Nat → Nat → Nat
  | 0, acc => acc
  | f + 1, acc =>
    let i := Nat.sub (Nat.sub p 1) f
    let a := Nat.land (Nat.shiftRight s (Nat.sub 208 (Nat.mul w (Nat.add i 1)))) (Nat.sub (Nat.shiftLeft 1 w) 1)
    let acc' := Nat.lor (Nat.shiftLeft acc 192)
      (chainGo pre i (Nat.sub (Nat.sub (Nat.shiftLeft 1 w) 1) a) a (Nat.land (Nat.shiftRight ys (Nat.mul 192 f)) M192))
    if acc' = acc' then zsGo pre w p s ys f acc' else acc
def otsKc (i q w mlen msg c ys : Nat) : Nat :=
  let p := otsP w
  let pre := Nat.lor (Nat.shiftLeft i 32) q
  let qh := h24 (Nat.add 46 mlen) (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft pre 16) 0x8181) 192) c) (Nat.mul 8 mlen)) msg)
  let s := Nat.lor (Nat.shiftLeft qh 16) (Nat.shiftLeft (cksmGo qh w (otsU w) 0) (otsLs w))
  h24 (Nat.add 22 (Nat.mul 24 p)) (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft pre 16) 0x8080) (Nat.mul 192 p)) (zsGo pre w p s ys p 0))
def climbGo (i : Nat) : Nat → Nat → Nat → Nat → Nat
  | 0, _, t, _ => t
  | f + 1, r, t, path =>
    let sib := Nat.land (Nat.shiftRight path (Nat.mul 192 f)) M192
    let up := if Nat.land r 1 = 1 then Nat.lor (Nat.shiftLeft sib 192) t else Nat.lor (Nat.shiftLeft t 192) sib
    let t' := h24 70 (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft i 32) (Nat.div r 2)) 16) 0x8383) 384) up)
    if t' = t' then climbGo i f (Nat.div r 2) t' path else t
def field (slen x o len : Nat) : Nat := Nat.land (Nat.shiftRight x (Nat.mul 8 (Nat.sub (Nat.sub slen o) len))) (Nat.sub (Nat.shiftLeft 1 (Nat.mul 8 len)) 1)
def lmsVerifyT (pub mlen msg slen sig : Nat) : Bool :=
  let lt := Nat.shiftRight pub 352
  let ot := Nat.land (Nat.shiftRight pub 320) M32
  let i := Nat.land (Nat.shiftRight pub 192) (Nat.sub (Nat.shiftLeft 1 128) 1)
  let w := otsW ot
  let h := lmsHt lt
  let p := otsP w
  let q := field slen sig 0 4
  if Nat.ble 5 ot && Nat.ble ot 8 && Nat.ble 10 lt && Nat.ble lt 14 && Nat.beq slen (Nat.add 36 (Nat.mul 24 (Nat.add p h)))
      && Nat.beq (field slen sig 4 4) ot && Nat.beq (field slen sig (Nat.add 32 (Nat.mul 24 p)) 4) lt && Nat.blt q (Nat.shiftLeft 1 h) then
    let kc := otsKc i q w mlen msg (field slen sig 8 24) (field slen sig 32 (Nat.mul 24 p))
    let leaf := h24 46 (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft i 32) (Nat.add (Nat.shiftLeft 1 h) q)) 16) 0x8282) 192) kc)
    Nat.beq (climbGo i h (Nat.add (Nat.shiftLeft 1 h) q) leaf (field slen sig (Nat.add 36 (Nat.mul 24 p)) (Nat.mul 24 h))) (Nat.land pub M192)
  else false
def ysGo (pre w seed : Nat) : Nat → Nat → Nat → Nat
  | 0, _, acc => acc
  | f + 1, i, acc =>
    let x := h24 47 (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft pre 16) i) 8) 0xff) 192) seed)
    let acc' := Nat.lor (Nat.shiftLeft acc 192) (chainGo pre i (Nat.sub (Nat.shiftLeft 1 w) 1) 0 x)
    if acc' = acc' then ysGo pre w seed f (Nat.add i 1) acc' else acc
def otsPub (i q w seed : Nat) : Nat :=
  let pre := Nat.lor (Nat.shiftLeft i 32) q
  h24 (Nat.add 22 (Nat.mul 24 (otsP w))) (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft pre 16) 0x8080) (Nat.mul 192 (otsP w))) (ysGo pre w seed (otsP w) 0 0))
def lmsLeaf (i seed w h r : Nat) : Nat :=
  h24 46 (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft i 32) r) 16) 0x8282) 192) (otsPub i (Nat.sub r (Nat.shiftLeft 1 h)) w seed))
def lmsInner (i r l rr : Nat) : Nat :=
  h24 70 (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft i 32) r) 16) 0x8383) 384) (Nat.lor (Nat.shiftLeft l 192) rr))
def treeMerge (i : Nat) : Nat → List (Nat × Nat) → Nat × Nat → List (Nat × Nat)
  | 0, st, x => x :: st
  | f + 1, st, (r, v) =>
    match st with
    | (r', v') :: rest =>
      if Nat.beq (Nat.add r' 1) r && Nat.beq (Nat.mod r 2) 1 then
        let u := lmsInner i (Nat.div r 2) v' v
        if u = u then treeMerge i f rest (Nat.div r 2, u) else st
      else (r, v) :: st
    | [] => [(r, v)]
def treeSteps (lt ot i seed : Nat) : Nat → Nat → List (Nat × Nat) → List (Nat × Nat)
  | 0, _, st => st
  | k + 1, q, st =>
    let r := Nat.add (Nat.shiftLeft 1 (lmsHt lt)) q
    let st' := treeMerge i (Nat.add (lmsHt lt) 1) st (r, lmsLeaf i seed (otsW ot) (lmsHt lt) r)
    if st' = st' then treeSteps lt ot i seed k (Nat.add q 1) st' else st
def lmsPubOfSt (lt ot i : Nat) : List (Nat × Nat) → Nat
  | [(1, t)] => Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft (Nat.lor (Nat.shiftLeft lt 32) ot) 128) i) 192) t
  | _ => 0`,
  X25519: `def MA : Nat := fmul 2 (fmul (fsub 1 D) (finv (fadd 1 D)))
def A24 : Nat := Nat.div (Nat.sub MA 2) 4
def U9 : Nat := fmul (fadd 1 By) (finv (fsub 1 By))
def ladGo (k x1 : Nat) : Nat → Nat → Nat → Nat → Nat → Nat × Nat
  | 0, x2, z2, _, _ => (x2, z2)
  | f + 1, x2, z2, x3, z3 =>
    let bit := Nat.land (Nat.shiftRight k f) 1
    let xa := if bit = 1 then x3 else x2
    let za := if bit = 1 then z3 else z2
    let xb := if bit = 1 then x2 else x3
    let zb := if bit = 1 then z2 else z3
    let a := fadd xa za
    let aa := fmul a a
    let b := fsub xa za
    let bb := fmul b b
    let e := fsub aa bb
    let da := fmul (fsub xb zb) a
    let cb := fmul (fadd xb zb) b
    let xp := fmul (fadd da cb) (fadd da cb)
    let zp := fmul x1 (fmul (fsub da cb) (fsub da cb))
    let xd := fmul aa bb
    let zd := fmul e (fadd aa (fmul A24 e))
    if xp = xp ∧ zp = zp ∧ xd = xd ∧ zd = zd then
      (if bit = 1 then ladGo k x1 f xp zp xd zd else ladGo k x1 f xd zd xp zp)
    else (x2, z2)
def x25519 (k u : Nat) : Nat :=
  match ladGo (clamp k) (Nat.mod (Nat.land u (Nat.sub (Nat.shiftLeft 1 255) 1)) P) 255 1 0 (Nat.mod (Nat.land u (Nat.sub (Nat.shiftLeft 1 255) 1)) P) 1 with
  | (x, z) => fmul x (finv z)`,
  XWing: `def XLABEL : List Nat := [${[...Buffer.from('\\.//^\\')].join(', ')}]
def xwingPk (seed : Nat) : Nat :=
  let ex := shake256 32 seed 96
  Nat.lor (kpkeKeygen P768 (Nat.land ex M256)).1 (Nat.shiftLeft (x25519 (Nat.shiftRight ex 512) U9) (Nat.mul 8 (ekLen P768)))
def xwingEncaps (pk eseed : Nat) : Nat × Nat :=
  let pkM := Nat.land pk (Nat.sub (Nat.shiftLeft 1 (Nat.mul 8 (ekLen P768))) 1)
  let pkX := Nat.shiftRight pk (Nat.mul 8 (ekLen P768))
  let ekX := Nat.shiftRight eseed 256
  let ctX := x25519 ekX U9
  let ssX := x25519 ekX pkX
  match mlkemEncaps P768 pkM (Nat.land eseed M256) with
  | (ctM, ssM) =>
    (Nat.lor ctM (Nat.shiftLeft ctX (Nat.mul 8 (cLen P768))),
      sha3_256 (Nat.add 128 XLABEL.length) (Nat.lor (Nat.lor (Nat.lor (Nat.lor ssM (Nat.shiftLeft ssX 256)) (Nat.shiftLeft ctX 512)) (Nat.shiftLeft pkX 768)) (Nat.shiftLeft (leN XLABEL) 1024)))
def xwingPkT (seed : Nat) : Nat := revB (Nat.add (ekLen P768) 32) (xwingPk (revB 32 seed))
def xwingSkT (seed : Nat) : Nat := seed
def xwingCtT (pk eseed : Nat) : Nat := revB (Nat.add (cLen P768) 32) (xwingEncaps (revB (Nat.add (ekLen P768) 32) pk) (revB 64 eseed)).1
def xwingSsT (pk eseed : Nat) : Nat := revB 32 (xwingEncaps (revB (Nat.add (ekLen P768) 32) pk) (revB 64 eseed)).2`,
}

/** each port file and the blocks it is, in order */
const PORTS = {
  Sha512: ['Bytes', 'Sha512', 'Sha2Alt'],
  MlKem: ['Bytes', 'Keccak', 'MlKem'],
  Ed25519: ['Bytes', 'Sha512', 'Field25519', 'Ed25519'],
  Ed448: ['Bytes', 'Keccak', 'Ed448'],
  Ecdsa: ['Bytes', 'Sha512', 'Keccak', 'Sha256', 'EcHash', 'Ecdsa'],
  MlDsa: ['Bytes', 'Sha512', 'Keccak', 'Sha256', 'EcHash', 'MlDsa'],
  AesGcm: ['Aes', 'Gcm'],
  Lms: ['Bytes', 'Sha512', 'Sha256', 'Lms'],
  XWing: ['Bytes', 'Sha512', 'Keccak', 'MlKem', 'Field25519', 'Ed25519', 'X25519', 'XWing'],
}
const portText = (port) => PORTS[port].map((b) => BLOCKS[b]).join('\n')

// ── THE PRODUCTS: one per ACVP file (ED-25519 groups only for EDDSA; ED-448 is the FIPS session's) ──────────────────
const lit = (h) => (h && /[1-9a-f]/i.test(h) ? `0x${h.toLowerCase()}` : '0')
const nbytes = (h) => (h ?? '').length / 2
const bool = (b) => (b ? 'true' : 'false')
const sha512Blocks = (bits) => Math.floor((Math.floor(bits / 8) + 17 + 127) / 128)
const KEM = { 'ML-KEM-512': 'P512', 'ML-KEM-768': 'P768', 'ML-KEM-1024': 'P1024' }
/** relative native cost of an ML-KEM operation, in Keccak-f permutations at k (key generation ~ k² + 2k + 2) */
const kemCost = (k, op) => ({ keygen: k * k * 4 + 4 * k + 4, encaps: k * k * 4 + 4 * k + 6, decaps: 2 * (k * k * 4 + 4 * k + 6), check: 2 }[op])

/** rounds of an ACVP SHA-2 Monte Carlo checkpoint a step proves: 1000 / 8 */
const MCT_STEP = 125
/** mctWalk(digest, alt, mlen, seed) → the Monte Carlo state after every MCT_STEP rounds of a checkpoint, from A = B = C =
 *  seed, by node:crypto: proposals each step's theorem checks, never trusted by themselves */
function mctWalk(digest, alt, mlen, seed) {
  let st = { a: seed, b: seed, c: seed }
  const out = [st]
  for (let n = 1; n <= 1000; n++) {
    const abc = Buffer.concat([st.a, st.b, st.c])
    const m = !alt ? abc : abc.length >= mlen ? abc.subarray(0, mlen) : Buffer.concat([abc, Buffer.alloc(mlen - abc.length)])
    st = { a: st.b, b: st.c, c: createHash(`sha${digest}`).update(m).digest() }
    if (n % MCT_STEP === 0) out.push(st)
  }
  return out
}
/** a Monte Carlo state as the port's tuple: (A, B, C), or with each length in bytes first for the alternate */
const mctState = (st, alt) => (alt ? `(${st.a.length}, ${lit(st.a.toString('hex'))}, ${st.b.length}, ${lit(st.b.toString('hex'))}, ${st.c.length}, ${lit(st.c.toString('hex'))})` : `(${lit(st.a.toString('hex'))}, ${lit(st.b.toString('hex'))}, ${lit(st.c.toString('hex'))})`)

function sha2Product(digest) {
  const stem = `Sha2_${digest}`, olen = digest / 8
  return {
    stem, product: `SHA2-${digest}-1.0`, port: 'Sha512', standard: 'FIPS 180-4 §5.1.2, §6.4; ACVP SHA-2 (AFT, MCT standard and alternate)', kernelAt: 1, kernelSeconds: 0.12,
    cases(j) {
      const cases = [], held = []
      for (const g of j.testGroups) for (const t of g.tests) {
        if (g.testType === 'AFT') {
          if (t.msg.length !== 2 * Math.ceil(t.len / 8)) throw new Error(`${stem} tc${t.tcId}: msg holds ${t.msg.length / 2} bytes for ${t.len} bits`)
          cases.push({ name: `v_tc${t.tcId}`, doc: `tcId ${t.tcId} · tgId ${g.tgId} · AFT · len ${t.len} bits`, statement: `shaT H${digest} ${t.len} ${lit(t.msg)} ${olen} = ${lit(t.md)}`, cost: sha512Blocks(t.len) + 1 })
        } else if (g.testType === 'MCT') {
          // a checkpoint is 1000 rounds, past one kernel check: it is chained in steps of MCT_STEP rounds, each a theorem
          // that the port takes the step's state to the next; node:crypto proposes the states, Lean checks each, and the
          // last step reaches the published checkpoint (the owner on uuidna/uuidna#26, 2026-12-08: "Split, chain receipts")
          const alt = g.mctVersion === 'alternate'
          if (alt && t.len % 8) throw new Error(`${stem} tc${t.tcId}: alternate MCT over a ${t.len}-bit seed is not byte-aligned`)
          const mlen = t.len / 8, per = sha512Blocks(alt ? t.len : 3 * digest)
          // in the case's chain a step runs from its state to the next; a checkpoint's ends are named by their seeds, the published
          // md each one starts from and reaches, so the last step of one checkpoint links to the first of the next
          t.resultsArray.forEach((r, i) => {
            const seedHex = i ? t.resultsArray[i - 1].md : t.msg, seed = Buffer.from(seedHex, 'hex')
            const walk = mctWalk(digest, alt, mlen, seed)
            if (walk.at(-1).c.toString('hex') !== r.md.toLowerCase()) throw new Error(`${stem} tc${t.tcId} checkpoint ${i}: the walk ends at ${walk.at(-1).c.toString('hex')}, not the published ${r.md}`)
            const of = walk.length - 1
            for (let k = 0; k < of; k++) {
              const run = alt ? `mctAltRun H${digest} ${olen} ${mlen} ${MCT_STEP}` : `mctRun H${digest} ${olen} ${MCT_STEP}`
              const from = mctState(walk[k], alt), last = k === of - 1
              const statement = last ? `(${run} ${from}).2.2${alt ? '.2.2.2' : ''} = ${lit(r.md)}` : `${run} ${from} = ${mctState(walk[k + 1], alt)}`
              const link = { index: i * of + k, of: t.resultsArray.length * of, from: k ? from : lit(seedHex), to: last ? lit(r.md) : mctState(walk[k + 1], alt), start: lit(t.msg), end: lit(t.resultsArray.at(-1).md) }
              cases.push({ name: `v_tc${t.tcId}_j${i}_s${k}`, doc: `tcId ${t.tcId} · tgId ${g.tgId} · MCT (${g.mctVersion}) checkpoint ${i} of ${t.resultsArray.length} · step ${k + 1} of ${of}`, statement, cost: MCT_STEP * per, link })
            }
          })
        } else {
          const gib = t.largeMsg.fullLength / 8 / 2 ** 30
          held.push({ name: `v_tc${t.tcId}`, testType: g.testType, reason: `${t.largeMsg.fullLength} bits (${gib} GiB, ${t.largeMsg.contentLength}-bit content ${t.largeMsg.expansionTechnique}): about ${Math.round(t.largeMsg.fullLength / 1024 / 1e6)}M compressions, past the prover's 300 s; the owner's decision (raise the limit, or chain midstate sources)` })
        }
      }
      return { cases, held }
    },
  }
}

function kemProduct(stem, product) {
  return {
    stem, product, port: 'MlKem', standard: 'FIPS 203 Algorithms 13–18, §7.2–7.3', kernelAt: 0, kernelSeconds: 1,
    cases(j) {
      const cases = []
      for (const g of j.testGroups) {
        const P = KEM[g.parameterSet], k = { P512: 2, P768: 3, P1024: 4 }[P]
        for (const t of g.tests) {
          const doc = `tcId ${t.tcId} · tgId ${g.tgId} · ${g.parameterSet} · ${g.function ?? 'keyGen'}${t.reason ? ` · ${t.reason}` : ''}`
          const fn = g.function ?? 'keyGen'
          const statement = {
            keyGen: () => `keygenT ${P} ${lit(t.d)} ${lit(t.z)} = (${lit(t.ek)}, ${lit(t.dk)})`,
            encapsulation: () => `encapsT ${P} ${lit(t.ek)} ${lit(t.m)} = (${lit(t.c)}, ${lit(t.k)})`,
            decapsulation: () => `decapsT ${P} ${lit(t.dk)} ${lit(t.c)} = (${lit(t.k)}, ${bool(t.testPassed)})`,
            encapsulationKeyCheck: () => `ekCheckT ${P} ${nbytes(t.ek)} ${lit(t.ek)} = ${bool(t.testPassed)}`,
            decapsulationKeyCheck: () => `dkCheckT ${P} ${nbytes(t.dk)} ${lit(t.dk)} = ${bool(t.testPassed)}`,
          }[fn]
          if (!statement) throw new Error(`${stem}: no statement for function ${fn}`)
          const op = { keyGen: 'keygen', encapsulation: 'encaps', decapsulation: 'decaps' }[fn] ?? 'check'
          cases.push({ name: `v_tc${t.tcId}`, doc, statement: statement(), cost: kemCost(k, op) })
        }
      }
      return { cases, held: [] }
    },
  }
}

function eddsaProduct(stem, product, kind, curve = 'ED-25519') {
  return {
    stem, product, port: curve === 'ED-448' ? 'Ed448' : 'Ed25519', standard: curve === 'ED-448' ? 'RFC 8032 §5.2, FIPS 186-5 §7 (ED-448 groups)' : 'RFC 8032 §5.1, FIPS 186-5 §7 (ED-25519 groups)', kernelAt: 0, kernelSeconds: 3,
    cases(j) {
      const cases = []
      for (const g of j.testGroups.filter((x) => x.curve === curve)) {
        if (kind === 'SigGen') cases.push({ name: `v_tg${g.tgId}_q`, doc: `tgId ${g.tgId} · ${g.testType} · the group's q is the public key of its d`, statement: `pkT ${lit(g.d)} = ${lit(g.q)}`, cost: 1 })
        for (const t of g.tests) {
          const doc = `tcId ${t.tcId} · tgId ${g.tgId} · ${g.testType}${g.preHash !== undefined ? ` · preHash ${g.preHash}` : ''}${t.reason && t.reason !== 'none' ? ` · ${t.reason}` : ''}`
          const statement = {
            KeyGen: () => `pkT ${lit(t.d)} = ${lit(t.q)}`,
            KeyVer: () => `keyVerT ${lit(t.q)} = ${bool(t.testPassed)}`,
            SigGen: () => `sigT ${lit(g.d)} ${nbytes(t.message)} ${lit(t.message)} ${bool(g.preHash)} ${nbytes(t.context)} ${lit(t.context)} = ${lit(t.signature)}`,
            SigVer: () => `verT ${lit(t.q)} ${nbytes(t.message)} ${lit(t.message)} ${lit(t.signature)} ${bool(g.preHash)} = ${bool(t.testPassed)}`,
          }[kind]
          cases.push({ name: `v_tc${t.tcId}`, doc, statement: statement(), cost: { KeyGen: 1, KeyVer: 1, SigGen: 2, SigVer: 3 }[kind] })
        }
      }
      return { cases, held: [] }
    },
  }
}

const EC_CURVE = { 'P-224': 'P224', 'P-256': 'P256', 'P-384': 'P384', 'P-521': 'P521' }
/** the hash's code: its arc under NIST's 2.16.840.1.101.3.4.2 */
const EC_HASH = { 'SHA2-256': 1, 'SHA2-384': 2, 'SHA2-512': 3, 'SHA2-224': 4, 'SHA2-512/224': 5, 'SHA2-512/256': 6, 'SHA3-224': 7, 'SHA3-256': 8, 'SHA3-384': 9, 'SHA3-512': 10, 'SHAKE-128': 11, 'SHAKE-256': 12 }
function ecdsaProduct(stem, product, kind) {
  return {
    stem, product, port: 'Ecdsa', standard: 'FIPS 186-5 §6.2–6.4, SP 800-186 §3.2.1, RFC 6979 §3.2, SP 800-106 §3 (prime-curve groups)', kernelAt: 0, kernelSeconds: 3,
    cases(j) {
      const cases = [], held = []
      for (const g of j.testGroups) {
        const C = EC_CURVE[g.curve], code = EC_HASH[g.hashAlg]
        if (!C) {
          for (const t of g.tests) held.push({ name: `v_tc${t.tcId}`, testType: g.testType, reason: `${g.curve}: the binary curves (SP 800-186 §3.2.2–3.2.3) are not yet ported` })
          continue
        }
        if (g.hashAlg && !code) throw new Error(`${stem} tg${g.tgId}: no hash code for ${g.hashAlg}`)
        const rnd = g.conformance === 'SP800-106'
        if ((kind === 'SigGen' || kind === 'DetSigGen') && g.d) cases.push({ name: `v_tg${g.tgId}_q`, doc: `tgId ${g.tgId} · ${g.curve} · d · qx · qy`, statement: `pubT ${C} ${lit(g.d)} = (${lit(g.qx)}, ${lit(g.qy)})`, cost: 1 })
        for (const t of g.tests) {
          const doc = `tcId ${t.tcId} · tgId ${g.tgId} · ${g.curve}${g.hashAlg ? ` · ${g.hashAlg}` : ''}${rnd ? ' · SP800-106' : ''}${t.reason && t.reason !== 'none' ? ` · ${t.reason}` : ''}`
          const m = `${nbytes(t.message)} ${lit(t.message)}`, rv = rnd ? `${t.randomValueLen} ${lit(t.randomValue)} ` : ''
          const statement = {
            KeyGen: () => `pubT ${C} ${lit(t.d)} = (${lit(t.qx)}, ${lit(t.qy)})`,
            KeyVer: () => `keyVerT ${C} ${lit(t.qx)} ${lit(t.qy)} = ${bool(t.testPassed)}`,
            SigGen: () => `${rnd ? 'ecSigRT' : 'ecSigT'} ${C} ${code} ${rv}${m} ${lit(g.d)} ${lit(t.k)} = (${lit(t.r)}, ${lit(t.s)})`,
            DetSigGen: () => `${rnd ? 'detSigRT' : 'detSigT'} ${C} ${code} ${rv}${m} ${lit(g.d)} = (${lit(t.k)}, ${lit(t.r)}, ${lit(t.s)})`,
            SigVer: () => `ecVerT ${C} ${code} ${m} ${lit(t.qx)} ${lit(t.qy)} ${lit(t.r)} ${lit(t.s)} = ${bool(t.testPassed)}`,
          }[kind]
          cases.push({ name: `v_tc${t.tcId}`, doc, statement: statement(), cost: { KeyGen: 1, KeyVer: 1, SigGen: 2, DetSigGen: 3, SigVer: 3 }[kind] })
        }
      }
      return { cases, held }
    },
  }
}

const DSA = { 'ML-DSA-44': ['D44', 1], 'ML-DSA-65': ['D65', 2], 'ML-DSA-87': ['D87', 3.5] }
function mldsaProduct(stem, product, kind) {
  return {
    stem, product, port: 'MlDsa', standard: 'FIPS 204 Algorithms 1–8', kernelAt: 0, kernelSeconds: 50,
    cases(j) {
      const cases = []
      for (const g of j.testGroups) {
        const [P, scale] = DSA[g.parameterSet] ?? (() => { throw new Error(`${stem} tg${g.tgId}: no parameter set ${g.parameterSet}`) })()
        const ext = g.signatureInterface === 'external', pre = g.preHash === 'preHash', mu = g.externalMu === true
        for (const t of g.tests) {
          const doc = `tcId ${t.tcId} · tgId ${g.tgId} · ${g.parameterSet}${kind === 'keyGen' ? '' : ` · ${g.signatureInterface}${ext ? ` · ${g.preHash}` : ''}${mu ? ' · externalMu' : ''}${pre ? ` · ${t.hashAlg}` : ''}${g.deterministic ? ' · deterministic' : ''}`}${t.reason ? ` · ${t.reason}` : ''}`
          let statement
          if (kind === 'keyGen') statement = `keygenT ${P} ${lit(t.seed)} = (${lit(t.pk)}, ${lit(t.sk)})`
          else {
            const code = pre ? EC_HASH[t.hashAlg] : 0
            if (pre && !code) throw new Error(`${stem} tc${t.tcId}: no hash code for ${t.hashAlg}`)
            const head = mu ? 'MuT' : !ext ? 'IntT' : pre ? 'PreT' : 'ExtT'
            const c = pre ? ` ${code}` : ''
            const m = mu ? lit(t.mu) : `${nbytes(t.message)} ${lit(t.message)}`
            const ctx = ext ? ` ${nbytes(t.context)} ${lit(t.context)}` : ''
            statement = kind === 'sigGen'
              ? `sig${head} ${P}${c} ${lit(t.sk)} ${m}${ctx} ${lit(t.rnd)} = ${lit(t.signature)}`
              : `ver${head} ${P}${c} ${lit(t.pk)} ${m}${ctx} ${lit(t.signature)} = ${bool(t.testPassed)}`
          }
          cases.push({ name: `v_tc${t.tcId}`, doc, statement, cost: scale * (kind === 'sigGen' ? 4 : 1) })
        }
      }
      return { cases, held: [] }
    },
  }
}

function aesGcmProduct(stem, product) {
  return {
    stem, product, port: 'AesGcm', standard: 'FIPS 197 §5.1–5.2; NIST SP 800-38D §6–7', kernelAt: 0, kernelSeconds: 0.1,
    cases(j) {
      const cases = []
      for (const g of j.testGroups) {
        if (g.ivGen !== 'external') throw new Error(`${stem} tg${g.tgId}: ivGen ${g.ivGen}`)
        for (const len of ['keyLen', 'ivLen', 'payloadLen', 'aadLen', 'tagLen']) if (g[len] % 8) throw new Error(`${stem} tg${g.tgId}: ${len} ${g[len]} is not whole bytes`)
        for (const t of g.tests) {
          const doc = `tcId ${t.tcId} · tgId ${g.tgId} · ${g.testType} · ${g.direction} · keyLen ${g.keyLen} · ivLen ${g.ivLen} · payloadLen ${g.payloadLen} · aadLen ${g.aadLen} · tagLen ${g.tagLen}${g.direction === 'decrypt' ? ` · testPassed ${t.testPassed}` : ''}`
          const head = `${g.keyLen / 8} ${lit(t.key)} ${g.ivLen / 8} ${lit(t.iv)}`
          const statement = g.direction === 'encrypt'
            ? `gcmEncT ${head} ${g.payloadLen / 8} ${lit(t.pt)} ${g.aadLen / 8} ${lit(t.aad)} ${g.tagLen / 8} = (${lit(t.ct)}, ${lit(t.tag)})`
            : `gcmDecT ${head} ${g.payloadLen / 8} ${lit(t.ct)} ${g.aadLen / 8} ${lit(t.aad)} ${g.tagLen / 8} ${lit(t.tag)} = (${t.testPassed ? `true, ${lit(t.pt)}` : 'false, 0'})`
          cases.push({ name: `v_tc${t.tcId}`, doc, statement, cost: 2 + Math.ceil(g.payloadLen / 128) })
        }
      }
      return { cases, held: [] }
    },
  }
}

const LMS_TYPE = { LMS_SHA256_M24_H5: 10, LMS_SHA256_M24_H10: 11, LMS_SHA256_M24_H15: 12, LMS_SHA256_M24_H20: 13, LMS_SHA256_M24_H25: 14 }
const OTS_TYPE = { LMOTS_SHA256_N24_W1: 5, LMOTS_SHA256_N24_W2: 6, LMOTS_SHA256_N24_W4: 7, LMOTS_SHA256_N24_W8: 8 }
const otsP = (w) => { const u = Math.ceil(192 / w); return u + Math.ceil((Math.floor(Math.log2((2 ** w - 1) * u)) + 1) / w) }
const sha256Blocks = (len) => Math.floor((len + 9 + 63) / 64)
const LMS_STEP = 1
function treeWalk(I, seed, w, h) {
  const H = (...parts) => createHash('sha256').update(Buffer.concat(parts)).digest().subarray(0, 24)
  const u32 = (n) => { const b = Buffer.alloc(4); b.writeUInt32BE(n); return b }
  const u16 = (n) => { const b = Buffer.alloc(2); b.writeUInt16BE(n); return b }
  const leaf = (r) => {
    const pre = Buffer.concat([I, u32(r - 2 ** h)]), ys = []
    for (let i = 0; i < otsP(w); i++) {
      let t = H(pre, u16(i), Buffer.from([0xff]), seed)
      for (let j = 0; j < 2 ** w - 1; j++) t = H(pre, u16(i), Buffer.from([j]), t)
      ys.push(t)
    }
    return H(I, u32(r), Buffer.from([0x82, 0x82]), H(pre, Buffer.from([0x80, 0x80]), ...ys))
  }
  let st = []
  const out = [st]
  for (let q = 0; q < 2 ** h; q++) {
    let x = [2 ** h + q, leaf(2 ** h + q)]
    st = [...st]
    while (st.length && st[0][0] + 1 === x[0] && x[0] % 2 === 1) { const [l] = st.splice(0, 1); x = [x[0] >> 1, H(I, u32(x[0] >> 1), Buffer.from([0x83, 0x83]), l[1], x[1])] }
    st = [x, ...st]
    if ((q + 1) % LMS_STEP === 0) out.push(st)
  }
  return out
}
const stackLit = (st) => `[${st.map(([r, v]) => `(${r}, ${lit(v.toString('hex'))})`).join(', ')}]`

function lmsProduct(stem, product, mode) {
  return {
    stem, product, port: 'Lms', standard: 'RFC 8554 §4–5, Appendices A and C; NIST SP 800-208 §4 (SHA-256/192)', kernelAt: 0, kernelSeconds: 0.15,
    cases(j) {
      const cases = [], held = []
      for (const g of j.testGroups) {
        const lt = LMS_TYPE[g.lmsMode], ot = OTS_TYPE[g.lmOtsMode]
        if (!lt || !ot) { for (const t of g.tests) held.push({ name: `v_tc${t.tcId}`, testType: g.testType, reason: `${g.lmsMode} / ${g.lmOtsMode}: not a SHA-256/192 set` }); continue }
        const w = 2 ** (ot - 5), h = 5 * (lt - 9), p = otsP(w)
        for (const t of g.tests) {
          const doc = `tcId ${t.tcId} · tgId ${g.tgId} · ${g.testType} · ${g.lmsMode} · ${g.lmOtsMode}${t.testPassed !== undefined ? ` · testPassed ${t.testPassed}` : ''}${t.reason ? ` · ${t.reason}` : ''}`
          if (mode !== 'keyGen') {
            cases.push({ name: `v_tc${t.tcId}`, doc, statement: `lmsVerifyT ${lit(g.publicKey)} ${nbytes(t.message)} ${lit(t.message)} ${nbytes(t.signature)} ${lit(t.signature)} = ${bool(mode === 'sigGen' ? true : t.testPassed)}`, cost: (p * (2 ** w - 1)) / 2 + sha256Blocks(46 + nbytes(t.message)) + sha256Blocks(22 + 24 * p) + h + 1 })
            continue
          }
          const walk = treeWalk(Buffer.from(t.i, 'hex'), Buffer.from(t.seed, 'hex'), w, h)
          const root = walk.at(-1)
          if (root.length !== 1 || root[0][0] !== 1 || root[0][1].toString('hex') !== t.publicKey.slice(48).toLowerCase()) throw new Error(`${stem} tc${t.tcId}: the walk ends at ${stackLit(root)}, not the published ${t.publicKey}`)
          const of = walk.length - 1, leafCost = p * 2 ** w + sha256Blocks(22 + 24 * p) + 1
          for (let k = 0; k < of; k++) {
            const run = `treeSteps ${lt} ${ot} ${lit(t.i)} ${lit(t.seed)} ${LMS_STEP} ${k * LMS_STEP}`, from = stackLit(walk[k]), last = k === of - 1
            const statement = last ? `lmsPubOfSt ${lt} ${ot} ${lit(t.i)} (${run} ${from}) = ${lit(t.publicKey)}` : `${run} ${from} = ${stackLit(walk[k + 1])}`
            const link = { index: k, of, from, to: last ? lit(t.publicKey) : stackLit(walk[k + 1]), start: stackLit([]), end: lit(t.publicKey) }
            cases.push({ name: `v_tc${t.tcId}_s${k}`, doc: `${doc} · leaves ${k * LMS_STEP} to ${(k + 1) * LMS_STEP - 1} of ${2 ** h}`, statement, cost: LMS_STEP * leafCost + h, link })
          }
        }
      }
      return { cases, held }
    },
  }
}

function xwingProduct(stem, product) {
  return {
    stem, product, port: 'XWing', standard: 'draft-connolly-cfrg-xwing-kem §5; FIPS 203 Algorithms 13–17; RFC 7748 §5', kernelAt: 0, kernelSeconds: 3,
    cases(j) {
      const cases = []
      j.forEach((v, n) => {
        const doc = (part) => `vector ${n} of ${j.length} · ${part}`
        cases.push({ name: `v_vector_${n}_public_key`, doc: doc('seed → pk'), statement: `xwingPkT ${lit(v.seed)} = ${lit(v.pk)}`, cost: 5 })
        cases.push({ name: `v_vector_${n}_secret_key`, doc: doc('seed → sk'), statement: `xwingSkT ${lit(v.seed)} = ${lit(v.sk)}`, cost: 0 })
        cases.push({ name: `v_vector_${n}_ciphertext`, doc: doc('pk, eseed → ct'), statement: `xwingCtT ${lit(v.pk)} ${lit(v.eseed)} = ${lit(v.ct)}`, cost: 5 })
        cases.push({ name: `v_vector_${n}_shared_secret`, doc: doc('pk, eseed → ss'), statement: `xwingSsT ${lit(v.pk)} ${lit(v.eseed)} = ${lit(v.ss)}`, cost: 5 })
      })
      return { cases, held: [] }
    },
  }
}

const PRODUCTS = [
  sha2Product(384), sha2Product(512),
  kemProduct('MlKemKeyGen', 'ML-KEM-keyGen-FIPS203'), kemProduct('MlKemEncapDecap', 'ML-KEM-encapDecap-FIPS203'),
  eddsaProduct('Ed25519KeyGen', 'EDDSA-KeyGen-1.0', 'KeyGen'), eddsaProduct('Ed25519KeyVer', 'EDDSA-KeyVer-1.0', 'KeyVer'),
  eddsaProduct('Ed25519SigGen', 'EDDSA-SigGen-1.0', 'SigGen'), eddsaProduct('Ed25519SigVer', 'EDDSA-SigVer-1.0', 'SigVer'),
  eddsaProduct('Ed448KeyGen', 'EDDSA-KeyGen-1.0', 'KeyGen', 'ED-448'), eddsaProduct('Ed448KeyVer', 'EDDSA-KeyVer-1.0', 'KeyVer', 'ED-448'),
  eddsaProduct('Ed448SigGen', 'EDDSA-SigGen-1.0', 'SigGen', 'ED-448'), eddsaProduct('Ed448SigVer', 'EDDSA-SigVer-1.0', 'SigVer', 'ED-448'),
  ecdsaProduct('EcdsaKeyGen', 'ECDSA-KeyGen-FIPS186-5', 'KeyGen'), ecdsaProduct('EcdsaKeyVer', 'ECDSA-KeyVer-FIPS186-5', 'KeyVer'),
  ecdsaProduct('EcdsaSigGen', 'ECDSA-SigGen-FIPS186-5', 'SigGen'), ecdsaProduct('EcdsaSigVer', 'ECDSA-SigVer-FIPS186-5', 'SigVer'),
  ecdsaProduct('DetEcdsaSigGen', 'DetECDSA-SigGen-FIPS186-5', 'DetSigGen'),
  mldsaProduct('MlDsaKeyGen', 'ML-DSA-keyGen-FIPS204', 'keyGen'), mldsaProduct('MlDsaSigGen', 'ML-DSA-sigGen-FIPS204', 'sigGen'),
  mldsaProduct('MlDsaSigVer', 'ML-DSA-sigVer-FIPS204', 'sigVer'),
  aesGcmProduct('AesGcm', 'ACVP-AES-GCM-1.0'),
  lmsProduct('LmsKeyGen', 'LMS-keyGen-1.0', 'keyGen'),
  lmsProduct('LmsSigGen', 'LMS-sigGen-1.0', 'sigGen'),
  lmsProduct('LmsSigVer', 'LMS-sigVer-1.0', 'sigVer'),
  xwingProduct('XWing', 'xwing-test-vectors'),
]

/** each port's axioms per proof, as Lean's own #print axioms reports them; the native_decide axiom is added per theorem */
const AXIOMS = {
  Sha512: { kernel: ['propext'], native: ['propext'] },
  MlKem: { kernel: ['propext'], native: ['propext', 'Quot.sound'] },
  Ed25519: { kernel: ['propext'], native: ['propext'] },
  Ed448: { kernel: ['propext'], native: ['propext'] },
  Ecdsa: { kernel: ['propext'], native: ['propext'] },
  MlDsa: { kernel: ['propext'], native: ['propext'] },
  AesGcm: { kernel: ['propext'] },
  Lms: { kernel: ['propext'] },
  XWing: { kernel: ['propext'] },
}

// ── SOURCES ──────────────────────────────────────────────────────────────────────────────────────────────────────────
/** every case by decide +kernel: the owner's ruling, 2026-12-09, "No, kernel only" (native_decide receipts do not count) */
const KERNEL_ONLY = true
/** --maxRecDepth=N: the kernel's recursion limit for each theorem (deep List recursion in a kernel reduction) */
const MAX_REC = Number(process.argv.find((a) => a.startsWith('--maxRecDepth='))?.slice(14) ?? 0)
const proofOf = (P, c) => (KERNEL_ONLY || c.cost <= P.kernelAt ? 'kernel' : 'native')
/** secondsOf(P, c, rate) → a case's estimated prover seconds, at the rates rateOf measured when it has them */
const secondsOf = (P, c, rate) => (proofOf(P, c) === 'kernel' ? c.cost * (rate?.k ?? P.kernelSeconds ?? SECONDS.kernel) : rate?.fitted ? c.cost * rate.b : c.cost * SECONDS.native + NATIVE_OVERHEAD)
const NIST = join(ROOT, 'vectors', 'nist')
const casesOf = (P) => {
  const j = JSON.parse(readFileSync(join(NIST, `${P.product}.json`), 'utf8'))
  return { ...P.cases(j), meta: { algorithm: j.algorithm, mode: j.mode ?? null, revision: j.revision } }
}

// ── AXIOM PINS ARE LEAN'S OWN ANSWER: a theorem's axioms follow from its statement's head and its proof, so one answer
// of Lean's #print axioms covers every theorem of that kind. A source rejected only for pins records the axioms Lean
// printed, per port/head/proof, in lean/vectors/axioms.json; the next source states them and Lean's acceptance holds it
const PINS_PATH = join(HERE, 'axioms.json')
const pins = existsSync(PINS_PATH) ? JSON.parse(readFileSync(PINS_PATH, 'utf8')) : {}
const kindOf = (P, c) => `${P.port}/${c.statement.split(' ')[0]}/${proofOf(P, c)}`
const NATIVE_AX = '._native.native_decide.ax_1_1'
/** learnPins(P, cases, messages) → whether every error was a pin mismatch; if so the printed axioms are recorded */
function learnPins(P, cases, messages) {
  const errors = messages.filter((m) => m.severity === 'error')
  if (!errors.length) return false
  const learned = {}
  for (const m of errors) {
    if (!m.text.includes('does not match generated message')) return false
    const got = m.text.split('\n').filter((l) => l.startsWith('+')).map((l) => l.slice(1).trim()).join(' ')
    const mm = got.match(/info: '([^']+)' (?:depends on axioms: \[([^\]]*)\]|does not depend on any axioms)/)
    const c = mm && cases.find((x) => `Vectors.${P.stem}.${x.name}` === mm[1])
    if (!c) return false
    learned[kindOf(P, c)] = (mm[2] ?? '').split(',').map((s) => s.trim()).filter((a) => a && !a.endsWith(NATIVE_AX))
  }
  Object.assign(pins, learned)
  writeFileSync(PINS_PATH, JSON.stringify(Object.fromEntries(Object.entries(pins).sort()), null, 1) + '\n')
  return true
}

function sourceOf(P, cases) {
  const ns = `Vectors.${P.stem}`
  const theorems = cases.map((c) => `/-- ${c.doc} -/\n${MAX_REC ? `set_option maxRecDepth ${MAX_REC} in\n` : ''}theorem ${c.name} : ${c.statement} := by ${proofOf(P, c) === 'kernel' ? 'decide +kernel' : 'native_decide'}`)
  const guards = cases.map((c) => {
    const name = `${ns}.${c.name}`
    const base = pins[kindOf(P, c)] ?? AXIOMS[P.port][proofOf(P, c)]
    const ax = proofOf(P, c) === 'kernel' ? base : [...base, `${name}${NATIVE_AX}`]
    const said = ax.length ? `depends on axioms: [${ax.join(', ')}]` : 'does not depend on any axioms'
    return `/-- info: '${name}' ${said} -/\n#guard_msgs (whitespace := lax) in #print axioms ${name}`
  })
  return [
    `-- vectors: ${P.product} · sha256 ${pinOf(P).sha256} · ${P.standard}`,
    '-- generated by lean/vectors/acvp.mjs; never edited by hand',
    `namespace ${ns}`,
    portText(P.port),
    ...theorems,
    `end ${ns}`,
    ...guards,
    '',
  ].join('\n')
}

/** rateOf(P) → { a, k, fitted }: the prover's seconds per source (a) and per unit of kernel cost (k), fitted by least
 *  squares to the ms qpu measured for the accepted sources of every product on P's port. A source that ran out of time
 *  (300 s, no verdict) took at least that long, so it raises k to what its cost implies. Before two sources of different
 *  cost exist there is no fit, and the port's own estimate (P.kernelSeconds) holds. */
function rateOf(P) {
  const pts = [], floors = []
  for (const Q of PRODUCTS.filter((q) => q.port === P.port && existsSync(storePath(q)))) {
    const byName = new Map(casesOf(Q).cases.map((c) => [c.name, c]))
    for (const e of loadStore(Q).sources) {
      const cs = (e.cases ?? []).map((n) => byName.get(n))
      if (!cs.length || cs.some((c) => !c) || typeof e.ms !== 'number') continue
      const pt = [cs.reduce((t, c) => t + c.cost, 0), e.ms / 1000]
      if (e.ok) pts.push(pt)
      else if (e.timedOut) floors.push(pt)
    }
  }
  let a = SOURCE_OVERHEAD, k = P.kernelSeconds ?? SECONDS.kernel
  const xs = new Set(pts.map(([x]) => x))
  if (xs.size >= 2) {
    const n = pts.length, mx = pts.reduce((t, [x]) => t + x, 0) / n, my = pts.reduce((t, [, y]) => t + y, 0) / n
    const b = pts.reduce((t, [x, y]) => t + (x - mx) * (y - my), 0) / pts.reduce((t, [x]) => t + (x - mx) ** 2, 0)
    a = Math.max(0, my - b * mx)
    k = Math.max(b, (P.kernelSeconds ?? SECONDS.kernel) / 4)
  }
  for (const [x, y] of floors) k = Math.max(k, (y - a) / x)
  return { a, b: SECONDS.native, k, fitted: xs.size >= 2 }
}

/** partsOf(P) → the product's sources: one case each, so every case is checked at once on the instance its address names */
function partsOf(P) {
  return casesOf(P).cases.map((c) => ({ file: `lean/vectors/${P.stem}.${c.name}.lean`, cases: [c] }))
}

// ── QPU ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** call(tool, args) → the door's answer; a dropped connection (no answer at all, e.g. EHOSTUNREACH mid-proof) is sent again
 *  after a pause, five times at most: the receipt address is the content's, so a resent source seals the same receipt */
async function call(tool, args, tries = 0) {
  try { return await callOnce(tool, args) } catch (e) {
    const net = e?.name === 'TypeError' || e?.name === 'TimeoutError' || e?.name === 'SyntaxError' || e?.cause?.code
    if (!net || tries >= 5) throw e
    console.log(`${tool}: no answer (${e.cause?.code ?? e.message}); again in ${30 * (tries + 1)} s`)
    await new Promise((ok) => setTimeout(ok, 30_000 * (tries + 1)))
    return call(tool, args, tries + 1)
  }
}
async function callOnce(tool, args) {
  const wait = ((Number.isInteger(args.seconds) ? args.seconds : 300) + 120) * 1000
  const res = await fetch(DOOR, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: tool, arguments: args } }),
    signal: AbortSignal.timeout(wait),
  })
  let text = await res.text()
  if (/^(event|data|:)/m.test(text)) {
    const data = text.split('\n').filter((l) => l.startsWith('data:')).map((l) => l.slice(5)).pop()
    // a stream of keepalives alone closed before the answer: no answer at all, so call() sends it again
    if (data === undefined) throw Object.assign(new SyntaxError(`${tool}: the stream closed before an answer`), { cause: { code: 'STREAM_CLOSED' } })
    text = data
  }
  const msg = JSON.parse(text)
  if (msg.error) throw new Error(`${tool}: ${JSON.stringify(msg.error)}`)
  const r = msg.result
  // a rejected source is an answer (isError with the verdict as its text), not a failure of the call
  const answer = r?.structuredContent ?? (() => { try { return JSON.parse(r?.content?.[0]?.text ?? 'null') } catch { return null } })()
  if (!answer) throw new Error(`${tool}: ${JSON.stringify(r?.content ?? r).slice(0, 2000)}`)
  return answer
}

const storePath = (P) => join(HERE, 'receipts', `${P.stem}.json`)
const loadStore = (P) => (existsSync(storePath(P)) ? JSON.parse(readFileSync(storePath(P), 'utf8')) : { product: P.product, vectors: `vectors/nist/${P.product}.json`, port: `lean/vectors/port/${P.port}.lean`, held: [], sources: [] })
const INDEX_PATH = join(HERE, 'receipts.json')
/** attested(e) → whether a stored receipt's attestation holds: every requisite qpu `lean` raised, and the capacity of its handle full */
const attested = (e) => e?.ok === true && e.attestation?.holds === true && e.attestation.requisites?.capacity?.holds === true && (e.attestation.leads ?? []).length === 0
/** writeIndex() → every attested receipt, and per product the RFC 6962 root qpu `seal` computes over its receipts in file order */
const writeIndex = () => {
  const products = PRODUCTS.filter((P) => existsSync(storePath(P))).map((P) => {
    const sources = loadStore(P).sources.filter(attested)
    return { stem: P.stem, product: P.product, cases: sources.reduce((n, e) => n + e.cases.length, 0), root: sources.length ? doors.seal({ merkle: { leaves: sources.map((e) => e.receipt) } }).root : null,
      sources: sources.map((e) => ({ file: e.file, cases: e.cases, receipt: e.receipt, attestation: e.attestation.seal.address, address: e.attestation.requisites.source.address, sha256: e.attestation.requisites.source.sha256, vectors: e.attestation.requisites.vectors, toolchain: e.toolchain, variants: e.variants })) }
  })
  const index = { toolchain: TOOLCHAIN, products, root: doors.seal({ merkle: { leaves: products.filter((p) => p.root).map((p) => p.root) } }).root ?? null }
  writeFileSync(INDEX_PATH, JSON.stringify(index, null, 1) + '\n')
  return index
}
const saveStore = (P, s) => { mkdirSync(dirname(storePath(P)), { recursive: true }); writeFileSync(storePath(P), JSON.stringify(s, null, 1) + '\n') }

/** variantsOf(P, cases) → each variant's key as the tactics ledger keys it (<algorithm>/<mode or ->/<tcId>) and the tactic
 *  that proved it, by its syntax name in Lean (lean-lang.org/doc/api/tactics.html): decide (+kernel) or native_decide */
function variantsOf(P, cases) {
  const { meta } = casesOf(P)
  return cases.map((c) => {
    const tc = /^v_tc(\d+)/.exec(c.name)?.[1]
    const kernel = proofOf(P, c) === 'kernel'
    return { case: c.name, key: tc ? `${meta.algorithm}/${meta.mode ?? '-'}/${tc}` : null, tactic: kernel ? 'Lean.Parser.Tactic.decide' : 'Lean.Parser.Tactic.nativeDecide', config: kernel ? '+kernel' : null }
  })
}

/** capacityOf(r) → which of the prover's capacities refused a call: 'rate' (too many containers started a second) or 'instances'
 *  (every container instance running), or null when the answer is a verdict or any other no-verdict. Neither says anything about
 *  the source: the same source is sent again once the prover starts it. */
const capacityOf = (r) => {
  if (r?.ok !== undefined || r?.retryable === false) return null
  const said = JSON.stringify(r)
  return /containers per second/i.test(said) ? 'rate' : /number of running container instances/i.test(said) ? 'instances' : null
}

/** admit(jobs, run) → every job run, with as many in flight as the prover starts. Two limits are learned from its answers, never
 *  set: the starts a second, halved when it refuses for rate and raised by one every second a start is answered; and the calls in
 *  flight, cut to three quarters of those flying when it refuses for instances and raised by one per answer, never above the
 *  checks the lean door's instances run at once (PROVER_LIMITS.instances × PROVER_LIMITS.cores). run(job) returns 'refused' for a capacity refusal, and the job
 *  waits its turn again; the capacity is filled, never exceeded. */
async function admit(jobs, run) {
  const ceiling = PROVER_LIMITS.instances * PROVER_LIMITS.cores, queue = [...jobs]
  let window = ceiling, rate = 16, tokens = rate, flying = 0, answered = 0, refused = 0, lastCut = { rate: 0, instances: 0 }
  const cut = (kind) => {
    const now = Date.now()
    if (now - lastCut[kind] < 2000) return
    lastCut[kind] = now
    if (kind === 'rate') rate = Math.max(1, rate / 2)
    else window = Math.max(1, Math.floor((flying * 3) / 4))
  }
  await new Promise((done) => {
    const tick = setInterval(() => {
      tokens = Math.min(rate, tokens + rate / 10)
      while (flying < window && queue.length && tokens >= 1) {
        const job = queue.shift()
        tokens--; flying++
        run(job).then((outcome) => {
          flying--
          if (outcome === 'rate' || outcome === 'instances') { refused++; cut(outcome); queue.push(job) }
          else { answered++; window = Math.min(ceiling, window + 1); rate += 1 / rate }
        }, (e) => { flying--; console.log(`admit: ${e?.message ?? e}`); answered++ })
      }
      if (!queue.length && !flying) { clearInterval(tick); clearInterval(report); done() }
    }, 100)
    const report = setInterval(() => console.log(`admit: ${flying} in flight (window ${window}, ${rate.toFixed(1)} starts/s), ${queue.length} waiting, ${answered} answered, ${refused} refused for capacity`), 30_000)
  })
}

/** proveAll(Ps) → every source of every product sent at once. A source whose kinds' axiom pins Lean corrected is sent again with
 *  them, four times at most; a receipt whose attestation does not hold is stored with it and counted red. */
async function proveAll(Ps) {
  const stores = new Map(Ps.map((P) => [P, loadStore(P)])), byFile = new Map()
  for (const [P, s] of stores) { s.held = casesOf(P).held; for (const e of s.sources) byFile.set(e.file, e) }
  let jobs = Ps.flatMap((P) => partsOf(P).map((part) => ({ P, part })))
  let red = 0, kept = 0, sent = 0
  const dirty = new Set(), flush = () => { for (const P of dirty) { const s = stores.get(P), files = new Set(partsOf(P).map((p) => p.file)); s.sources = [...byFile.values()].filter((e) => e.product === P.product && files.has(e.file)).sort((a, b) => a.file.localeCompare(b.file, 'en', { numeric: true })); saveStore(P, s) } dirty.clear() }
  const timer = setInterval(flush, 10_000)
  for (let wave = 0; jobs.length && wave < 5; wave++) {
    const again = []
    // a source whose receipt is attested at its address is kept; the rest are packed over the instances by their seconds (packOf),
    // and a plan that leaves an instance it starts under-filled is refused before a source is sent (packHolds)
    const owed = jobs.map((j) => ({ ...j, text: sourceOf(j.P, j.part.cases) })).filter((j) => {
      const prev = byFile.get(j.part.file), held = attested(prev) && prev.attestation.requisites.source.address === uuid(j.text)
      if (held) kept++
      return !held
    })
    const at = packOf(owed.map((j) => j.part.cases.reduce((t, c) => t + secondsOf(j.P, c, rateFor(j.P)), SOURCE_OVERHEAD)))
    if (!packHolds(at)) throw new Error(`wave ${wave + 1}: the plan of ${owed.length} sources leaves an instance it starts under-filled`)
    owed.forEach((j, k) => { j.instance = at[k] })
    console.log(`wave ${wave + 1}: ${owed.length} sources packed over ${new Set(at).size} instances of ${PROVER_LIMITS.cores} cores, admitted as the prover starts them`)
    await admit(owed, async ({ P, part, text, instance }) => {
      writeFileSync(join(ROOT, part.file), text)
      const seconds = Math.max(300, Math.ceil(4 * part.cases.reduce((t, c) => t + secondsOf(P, c, rateFor(P)), SOURCE_OVERHEAD)))
      const t0 = Date.now()
      let r = await call('lean', { source: text, seconds, toolchain: TOOLCHAIN, instance })
      const refusal = capacityOf(r)
      if (refusal) return refusal
      for (let tries = 0; r.ok === undefined && r.retryable !== false && !r.timedOut && tries < 20; tries++) {
        const pause = Math.min(60 * (tries + 1), 300)
        console.log(`${part.file}: no verdict (${JSON.stringify(r).slice(0, 300)}); again in ${pause} s`)
        await new Promise((ok) => setTimeout(ok, pause * 1000))
        r = await call('lean', { source: text, seconds, toolchain: TOOLCHAIN, instance })
        if (capacityOf(r)) return capacityOf(r)
      }
      sent++
      if (!r.ok && learnPins(P, part.cases, r.messages ?? [])) { again.push({ P, part }); return }
      const entry = { file: part.file, product: P.product, vectors: `vectors/nist/${P.product}.json`, cases: part.cases.map((c) => c.name), variants: variantsOf(P, part.cases), ok: r.ok ?? false, ...(r.timedOut ? { timedOut: true } : {}), code: r.code ?? null, messages: r.messages, toolchain: r.toolchain, receipt: r.receipt?.address ?? null, handle: r.receipt?.handle ?? null, attestation: r.attestation ?? null, seconds, ms: r.ms, wall: Date.now() - t0, chars: text.length }
      byFile.set(part.file, entry); dirty.add(P)
      if (attested(entry)) kept++
      else { red++; const failed = Object.entries(r.attestation?.requisites ?? {}).filter(([, q]) => q.holds === false).map(([k]) => k); console.log(`${part.file}: ${r.verdict ?? r.code ?? r.ok} · attestation ${r.attestation?.holds ?? 'none'}${failed.length ? ` · failed ${failed.join(', ')}` : ''}${(r.attestation?.leads ?? []).length ? ` · leads ${JSON.stringify(r.attestation.leads)}` : ''}`) }
    })
    jobs = again
  }
  clearInterval(timer); flush()
  const index = writeIndex()
  for (const P of Ps) {
    const s = stores.get(P), all = casesOf(P).cases.length, good = s.sources.filter(attested).reduce((n, e) => n + e.cases.length, 0)
    console.log(`${P.stem}: ${good}/${all} cases attested, held ${s.held.length}${good + s.held.length === all ? ' · complete' : ' · INCOMPLETE'}`)
  }
  console.log(`sent ${sent}, kept ${kept}, red ${red}; ${index.products.reduce((n, p) => n + p.cases, 0)} cases attested in all, root ${index.root}`)
  if (red || jobs.length) process.exitCode = 1
}

/** qpu's own doors, run here as the UUID programs they are: attest plans and admits the NIST files, seal computes RFC 6962 roots */
const doors = await (async () => {
  const door = (at) => import(join(ROOT, 'src', 'quantum', 'uuid', 'programs', ...at.split('/'), 'index.ts'))
  const { call: local } = await door('3/8/5/9/0/2/0/f')
  await door('d/7/4/9/a/6/e/6')
  const run = (tool) => (args) => { const r = local(tool, args); if (r.error) throw new Error(`${tool}: ${r.error.message}`); return r.result.structuredContent }
  return { attest: run('attest'), seal: run('seal') }
})()
const PINS = new Map(doors.attest({ op: 'vectors' }).requests.map((r) => [r.id, r]))
/** pinOf(P) → the NIST file's pin as acvp.json holds it, through the attest door: its url, length and SHA-256 */
const pinOf = (P) => PINS.get(P.product) ?? (() => { throw new Error(`${P.stem}: acvp.json pins no ${P.product}`) })()
const RATES = new Map()
/** rateFor(P) → rateOf(P), measured once a run, after the NIST files are fetched */
const rateFor = (P) => { if (!RATES.has(P)) RATES.set(P, rateOf(P)); return RATES.get(P) }

async function fetchPinned(Ps) {
  const want = new Set(Ps.map((P) => P.product).filter((id) => !existsSync(join(NIST, `${id}.json`))))
  if (!want.size) return
  const attest = doors.attest
  const got = []
  // the response carries what the origin asserts about the file beside the file itself: its etag and last-modified go to the door with the bytes
  for (const r of attest({ op: 'vectors' }).requests.filter((r) => want.has(r.id))) {
    const res = await fetch(r.url)
    got.push({ id: r.id, bytes: Buffer.from(await res.arrayBuffer()), etag: res.headers.get('etag') ?? undefined, lastModified: res.headers.get('last-modified') ?? undefined })
  }
  const unplanned = [...want].filter((id) => !got.some((g) => g.id === id))
  if (unplanned.length) throw new Error(`attest plans no ${unplanned.join(', ')}`)
  const admitted = attest({ op: 'vectors', answers: got.map((g) => ({ id: g.id, base64: g.bytes.toString('base64'), etag: g.etag, lastModified: g.lastModified })) })
  const refused = admitted.checked.filter((c) => !c.holds)
  if (!admitted.holds || admitted.unpinned.length || refused.length) throw new Error(`attest refused ${JSON.stringify({ unpinned: admitted.unpinned, refused }).slice(0, 600)}`)
  mkdirSync(NIST, { recursive: true })
  for (const g of got) writeFileSync(join(NIST, `${g.id}.json`), g.bytes)
}

function sourceAgain(P, e) {
  const byName = new Map(casesOf(P).cases.map((c) => [c.name, c]))
  return sourceOf(P, e.cases.map((n) => byName.get(n) ?? (() => { throw new Error(`${P.stem} ${e.file}: no case ${n}`) })()))
}

/** verifyAll(Ps) → every stored receipt, at once: the source regenerated from the pinned file, its address the attested one, the receipt
 *  confirmed by qpu `verify`, and with --kernel the source sent to qpu `lean` again for the same receipt and an attestation that holds */
async function verifyAll(Ps) {
  const kernel = argv.includes('--kernel')
  const rows = Ps.flatMap((P) => loadStore(P).sources.map((e) => ({ P, e, source: sourceAgain(P, e), why: [] })))
  await Promise.all(rows.map(async (row) => {
    const { e, source, why } = row
    if (!attested(e)) why.push('attestation')
    if (uuid(source) !== e.attestation?.requisites?.source?.address) why.push('source')
    const v = await call('verify', { uuid: e.receipt, content: 'lean;' + canonicalText({ messages: e.messages, ok: e.ok, source, toolchain: e.toolchain }) })
    if (!v.valid) why.push('receipt')
  }))
  // with --kernel every source goes to qpu `lean` again as one wave, packed and admitted like prove's
  if (kernel) {
    const at = packOf(rows.map((r) => r.e.seconds ?? 300))
    if (!packHolds(at)) throw new Error(`verify: the plan of ${rows.length} sources leaves an instance it starts under-filled`)
    rows.forEach((r, k) => { r.instance = at[k] })
    await admit(rows, async (row) => {
      const again = await call('lean', { source: row.source, seconds: row.e.seconds ?? 300, toolchain: TOOLCHAIN, instance: row.instance })
      const refusal = capacityOf(again)
      if (refusal) return refusal
      if (!(again.ok && again.receipt?.address === row.e.receipt && again.attestation?.holds)) row.why.push('kernel')
    })
  }
  for (const r of rows) { r.good = !r.why.length; if (r.why.length) console.log(`${r.e.file}: ${r.why.join(', ')}`) }
  for (const P of Ps) { const mine = rows.filter((r) => r.P === P), good = mine.filter((r) => r.good); console.log(`${P.stem}: ${good.length}/${mine.length} receipts hold, ${good.reduce((n, r) => n + r.e.cases.length, 0)} cases`) }
  if (rows.some((r) => !r.good)) process.exitCode = 1
}

// ── COMMANDS ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const [cmd, ...argv] = process.argv.slice(2)
const stems = argv.filter((a) => !a.startsWith('--'))
const pick = (xs) => (xs.length ? xs.map((s) => PRODUCTS.find((p) => p.stem === s) ?? (() => { throw new Error(`no product ${s}: ${PRODUCTS.map((p) => p.stem).join(', ')}`) })()) : PRODUCTS)
if (cmd === 'probe') await fetchPinned(pick(stems.slice(0, 1)))
else if (['parts', 'plan', 'prove', 'catalog', 'verify'].includes(cmd)) await fetchPinned(pick(stems))
if (cmd === 'ports') {
  mkdirSync(join(HERE, 'port'), { recursive: true })
  for (const port of Object.keys(PORTS)) writeFileSync(join(HERE, 'port', `${port}.lean`), portText(port) + '\n')
  console.log(`wrote ${Object.keys(PORTS).map((p) => `lean/vectors/port/${p}.lean`).join(', ')}`)
} else if (cmd === 'probe') {
  // probe <Stem> <case>… [--kernel] [--out=<dir>]: one source of the named cases, sent once and stored nowhere but --out,
  // to measure what a proof kind costs on the prover before a product is split for it
  const [stem, ...names] = stems, P = pick([stem])[0]
  const all = casesOf(P).cases, cases = names.map((n) => all.find((c) => c.name === n) ?? (() => { throw new Error(`${stem}: no case ${n}`) })())
  const out = argv.find((a) => a.startsWith('--out='))?.slice(6)
  const text = sourceOf(P, cases)
  if (out) { mkdirSync(out, { recursive: true }); writeFileSync(join(out, `${stem}-${names.join('-')}.lean`), text) }
  const t0 = Date.now(), r = await call('lean', { source: text, toolchain: TOOLCHAIN, instance: packOf([1])[0] })
  const errs = (r.messages ?? []).filter((m) => m.severity === 'error').map((m) => (m.data ?? m.text ?? JSON.stringify(m)).slice(0, 300))
  console.log(JSON.stringify({ stem, cases: names, cost: cases.map((c) => c.cost), proof: cases.map((c) => proofOf(P, c)), ok: r.ok ?? null, verdict: r.verdict ?? r.code ?? null, ms: r.ms ?? null, wall: Date.now() - t0, chars: text.length, errors: errs.slice(0, 3), receipt: r.receipt?.address ?? null, attestation: r.attestation ?? null }))
} else if (cmd === 'parts') {
  // each source's case names, as JSON, for one product (what prove would send, without sending it)
  console.log(JSON.stringify(partsOf(pick(stems)[0]).map((p) => p.cases.map((c) => c.name))))
} else if (cmd === 'plan') {
  // every source runs at once, so a product takes as long as its slowest source, and all of them as long as the slowest of all
  let slowest = 0
  for (const P of pick(stems)) {
    const parts = partsOf(P), { held } = casesOf(P), rate = rateFor(P)
    const secs = parts.map((p) => p.cases.reduce((t, c) => t + secondsOf(P, c, rate), rate.a))
    const top = Math.max(0, ...secs); slowest = Math.max(slowest, top)
    console.log(`${P.stem} (${P.product}): ${parts.length} sources at once, slowest ~${Math.round(top)} s; held ${held.length}`)
  }
  console.log(`all at once: ~${Math.round(slowest)} s`)
} else if (cmd === 'prove') {
  await proveAll(pick(stems))
} else if (cmd === 'catalog') {
  // catalog [stem…]: every accepted case as qpu's ACVP catalogue reads it (catalogVectors, uuidna/uuidna#26), keyed by the
  // case's address uuid(canonicalText({ algorithm, mode, revision, tgId, tcId })): one case, its source's receipt; a case
  // split into steps, the chain { start, end, steps: [{ receipt, index, of, from, to }] } of the receipts that hold its steps
  const out = {}
  let whole = 0, chained = 0
  for (const P of pick(stems)) {
    const { cases, meta } = casesOf(P), store = loadStore(P), receiptOf = new Map()
    for (const e of store.sources) if (attested(e)) for (const name of e.cases) receiptOf.set(name, e.receipt)
    for (const c of cases) {
      const receipt = receiptOf.get(c.name)
      if (!receipt) continue
      // a group's own check (SigGen's q of d) is no case of the file: the catalogue keys cases by tcId
      const m = /^tcId (\d+) · tgId (\d+)/.exec(c.doc)
      if (!m) continue
      const [, tcId, tgId] = m.map(Number)
      const address = uuid(canonicalText({ algorithm: meta.algorithm, mode: meta.mode, revision: meta.revision, tgId, tcId }))
      if (!c.link) { out[address] = receipt; whole++; continue }
      const chain = (out[address] ??= { start: c.link.start, end: c.link.end, steps: [] })
      chain.steps.push({ receipt, index: c.link.index, of: c.link.of, from: c.link.from, to: c.link.to })
      chained++
    }
  }
  for (const r of Object.values(out)) if (typeof r !== 'string') r.steps.sort((a, b) => a.index - b.index)
  const file = join(HERE, 'receipts', 'catalog.json')
  mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, JSON.stringify(out, null, 1) + '\n')
  const linked = Object.values(out).filter((r) => typeof r === 'string' || (r.steps.length === r.steps[0].of && r.steps.at(-1).to === r.end && r.steps.every((s, i) => s.index === i && s.from === (i ? r.steps[i - 1].to : r.start)))).length
  console.log(`wrote lean/vectors/receipts/catalog.json: ${Object.keys(out).length} cases (${whole} whole, ${chained} steps), ${linked} linked whole`)
} else if (cmd === 'index') {
  const index = writeIndex()
  console.log(`wrote lean/vectors/receipts.json: ${index.products.reduce((n, p) => n + p.sources.length, 0)} attested sources, ${index.products.reduce((n, p) => n + p.cases, 0)} cases, root ${index.root}`)
} else if (cmd === 'verify') {
  await verifyAll(pick(stems))
} else {
  console.log('usage: node lean/vectors/acvp.mjs ports | plan [stem…] | prove [stem…] | verify [stem…] | catalog [stem…] | index')
  process.exitCode = 2
}
