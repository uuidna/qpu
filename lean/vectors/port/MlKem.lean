/-- the k big-endian bytes of n; each byte read from n at its own position, so none waits on another -/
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
  | k + 1, n => (n % 256) :: leOut k (n / 256)
def LANE : Nat := 0xFFFFFFFFFFFFFFFF
def rotl (x n : Nat) : Nat := Nat.land (Nat.lor (Nat.shiftLeft x n) (Nat.shiftRight x (Nat.sub 64 n))) LANE
/-- one round of Keccak-f[1600] on lanes x + 5y with round constant rc -/
def kround (st : List Nat) (rc : Nat) : List Nat :=
  match st with
  | [a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16, a17, a18, a19, a20, a21, a22, a23, a24] =>
    let c0 := Nat.xor (Nat.xor (Nat.xor (Nat.xor a0 a5) a10) a15) a20
    let c1 := Nat.xor (Nat.xor (Nat.xor (Nat.xor a1 a6) a11) a16) a21
    let c2 := Nat.xor (Nat.xor (Nat.xor (Nat.xor a2 a7) a12) a17) a22
    let c3 := Nat.xor (Nat.xor (Nat.xor (Nat.xor a3 a8) a13) a18) a23
    let c4 := Nat.xor (Nat.xor (Nat.xor (Nat.xor a4 a9) a14) a19) a24
    let d0 := Nat.xor c4 (rotl c1 1)
    let d1 := Nat.xor c0 (rotl c2 1)
    let d2 := Nat.xor c1 (rotl c3 1)
    let d3 := Nat.xor c2 (rotl c4 1)
    let d4 := Nat.xor c3 (rotl c0 1)
    let b0 := Nat.xor a0 d0
    let b10 := rotl (Nat.xor a1 d1) 1
    let b20 := rotl (Nat.xor a2 d2) 62
    let b5 := rotl (Nat.xor a3 d3) 28
    let b15 := rotl (Nat.xor a4 d4) 27
    let b16 := rotl (Nat.xor a5 d0) 36
    let b1 := rotl (Nat.xor a6 d1) 44
    let b11 := rotl (Nat.xor a7 d2) 6
    let b21 := rotl (Nat.xor a8 d3) 55
    let b6 := rotl (Nat.xor a9 d4) 20
    let b7 := rotl (Nat.xor a10 d0) 3
    let b17 := rotl (Nat.xor a11 d1) 10
    let b2 := rotl (Nat.xor a12 d2) 43
    let b12 := rotl (Nat.xor a13 d3) 25
    let b22 := rotl (Nat.xor a14 d4) 39
    let b23 := rotl (Nat.xor a15 d0) 41
    let b8 := rotl (Nat.xor a16 d1) 45
    let b18 := rotl (Nat.xor a17 d2) 15
    let b3 := rotl (Nat.xor a18 d3) 21
    let b13 := rotl (Nat.xor a19 d4) 8
    let b14 := rotl (Nat.xor a20 d0) 18
    let b24 := rotl (Nat.xor a21 d1) 2
    let b9 := rotl (Nat.xor a22 d2) 61
    let b19 := rotl (Nat.xor a23 d3) 56
    let b4 := rotl (Nat.xor a24 d4) 14
    [Nat.xor (Nat.xor b0 (Nat.land (Nat.sub LANE b1) b2)) rc,
     Nat.xor b1 (Nat.land (Nat.sub LANE b2) b3),
     Nat.xor b2 (Nat.land (Nat.sub LANE b3) b4),
     Nat.xor b3 (Nat.land (Nat.sub LANE b4) b0),
     Nat.xor b4 (Nat.land (Nat.sub LANE b0) b1),
     Nat.xor b5 (Nat.land (Nat.sub LANE b6) b7),
     Nat.xor b6 (Nat.land (Nat.sub LANE b7) b8),
     Nat.xor b7 (Nat.land (Nat.sub LANE b8) b9),
     Nat.xor b8 (Nat.land (Nat.sub LANE b9) b5),
     Nat.xor b9 (Nat.land (Nat.sub LANE b5) b6),
     Nat.xor b10 (Nat.land (Nat.sub LANE b11) b12),
     Nat.xor b11 (Nat.land (Nat.sub LANE b12) b13),
     Nat.xor b12 (Nat.land (Nat.sub LANE b13) b14),
     Nat.xor b13 (Nat.land (Nat.sub LANE b14) b10),
     Nat.xor b14 (Nat.land (Nat.sub LANE b10) b11),
     Nat.xor b15 (Nat.land (Nat.sub LANE b16) b17),
     Nat.xor b16 (Nat.land (Nat.sub LANE b17) b18),
     Nat.xor b17 (Nat.land (Nat.sub LANE b18) b19),
     Nat.xor b18 (Nat.land (Nat.sub LANE b19) b15),
     Nat.xor b19 (Nat.land (Nat.sub LANE b15) b16),
     Nat.xor b20 (Nat.land (Nat.sub LANE b21) b22),
     Nat.xor b21 (Nat.land (Nat.sub LANE b22) b23),
     Nat.xor b22 (Nat.land (Nat.sub LANE b23) b24),
     Nat.xor b23 (Nat.land (Nat.sub LANE b24) b20),
     Nat.xor b24 (Nat.land (Nat.sub LANE b20) b21)]
  | st => st
/-- the 24 round constants, FIPS 202 Algorithms 5–6 -/
def RC : List Nat := [0x0000000000000001, 0x0000000000008082, 0x800000000000808a, 0x8000000080008000, 0x000000000000808b, 0x0000000080000001, 0x8000000080008081, 0x8000000000008009, 
  0x000000000000008a, 0x0000000000000088, 0x0000000080008009, 0x000000008000000a, 0x000000008000808b, 0x800000000000008b, 0x8000000000008089, 0x8000000000008003, 
  0x8000000000008002, 0x8000000000000080, 0x000000000000800a, 0x800000008000000a, 0x8000000080008081, 0x8000000000008080, 0x0000000080000001, 0x8000000080008008]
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
def shake256 (len m n : Nat) : Nat := sponge 136 0x1F len m n
def Q : Nat := 3329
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
  | (k, ok) => (revB 32 k, ok)
