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
def M64 : Nat := 0xFFFFFFFFFFFFFFFF
def M1024 : Nat := Nat.sub (Nat.shiftLeft 1 1024) 1
def add64 (a b : Nat) : Nat := Nat.mod (Nat.add a b) 0x10000000000000000
def rotr64 (x n : Nat) : Nat := Nat.land (Nat.lor (Nat.shiftRight x n) (Nat.shiftLeft x (Nat.sub 64 n))) M64
def bsig0' (x : Nat) : Nat := Nat.xor (Nat.xor (rotr64 x 28) (rotr64 x 34)) (rotr64 x 39)
def bsig1' (x : Nat) : Nat := Nat.xor (Nat.xor (rotr64 x 14) (rotr64 x 18)) (rotr64 x 41)
def ssig0' (x : Nat) : Nat := Nat.xor (Nat.xor (rotr64 x 1) (rotr64 x 8)) (Nat.shiftRight x 7)
def ssig1' (x : Nat) : Nat := Nat.xor (Nat.xor (rotr64 x 19) (rotr64 x 61)) (Nat.shiftRight x 6)
def ch' (x y z : Nat) : Nat := Nat.xor (Nat.land x y) (Nat.land (Nat.sub M64 x) z)
def maj' (x y z : Nat) : Nat := Nat.xor (Nat.xor (Nat.land x y) (Nat.land x z)) (Nat.land y z)
def H512 : List Nat := [0x6a09e667f3bcc908, 0xbb67ae8584caa73b, 0x3c6ef372fe94f82b, 0xa54ff53a5f1d36f1, 0x510e527fade682d1, 0x9b05688c2b3e6c1f, 0x1f83d9abfb41bd6b, 0x5be0cd19137e2179]
def H384 : List Nat := [0xcbbb9d5dc1059ed8, 0x629a292a367cd507, 0x9159015a3070dd17, 0x152fecd8f70e5939, 0x67332667ffc00b31, 0x8eb44a8768581511, 0xdb0c2e0d64f98fa7, 0x47b5481dbefa4fa4]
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
    let w0 := wordAt blk 0
    let w1 := wordAt blk 1
    let w2 := wordAt blk 2
    let w3 := wordAt blk 3
    let w4 := wordAt blk 4
    let w5 := wordAt blk 5
    let w6 := wordAt blk 6
    let w7 := wordAt blk 7
    let w8 := wordAt blk 8
    let w9 := wordAt blk 9
    let w10 := wordAt blk 10
    let w11 := wordAt blk 11
    let w12 := wordAt blk 12
    let w13 := wordAt blk 13
    let w14 := wordAt blk 14
    let w15 := wordAt blk 15
    let w16 := add64 (add64 (add64 (ssig1' w14) w9) (ssig0' w1)) w0
    let w17 := add64 (add64 (add64 (ssig1' w15) w10) (ssig0' w2)) w1
    let w18 := add64 (add64 (add64 (ssig1' w16) w11) (ssig0' w3)) w2
    let w19 := add64 (add64 (add64 (ssig1' w17) w12) (ssig0' w4)) w3
    let w20 := add64 (add64 (add64 (ssig1' w18) w13) (ssig0' w5)) w4
    let w21 := add64 (add64 (add64 (ssig1' w19) w14) (ssig0' w6)) w5
    let w22 := add64 (add64 (add64 (ssig1' w20) w15) (ssig0' w7)) w6
    let w23 := add64 (add64 (add64 (ssig1' w21) w16) (ssig0' w8)) w7
    let w24 := add64 (add64 (add64 (ssig1' w22) w17) (ssig0' w9)) w8
    let w25 := add64 (add64 (add64 (ssig1' w23) w18) (ssig0' w10)) w9
    let w26 := add64 (add64 (add64 (ssig1' w24) w19) (ssig0' w11)) w10
    let w27 := add64 (add64 (add64 (ssig1' w25) w20) (ssig0' w12)) w11
    let w28 := add64 (add64 (add64 (ssig1' w26) w21) (ssig0' w13)) w12
    let w29 := add64 (add64 (add64 (ssig1' w27) w22) (ssig0' w14)) w13
    let w30 := add64 (add64 (add64 (ssig1' w28) w23) (ssig0' w15)) w14
    let w31 := add64 (add64 (add64 (ssig1' w29) w24) (ssig0' w16)) w15
    let w32 := add64 (add64 (add64 (ssig1' w30) w25) (ssig0' w17)) w16
    let w33 := add64 (add64 (add64 (ssig1' w31) w26) (ssig0' w18)) w17
    let w34 := add64 (add64 (add64 (ssig1' w32) w27) (ssig0' w19)) w18
    let w35 := add64 (add64 (add64 (ssig1' w33) w28) (ssig0' w20)) w19
    let w36 := add64 (add64 (add64 (ssig1' w34) w29) (ssig0' w21)) w20
    let w37 := add64 (add64 (add64 (ssig1' w35) w30) (ssig0' w22)) w21
    let w38 := add64 (add64 (add64 (ssig1' w36) w31) (ssig0' w23)) w22
    let w39 := add64 (add64 (add64 (ssig1' w37) w32) (ssig0' w24)) w23
    let w40 := add64 (add64 (add64 (ssig1' w38) w33) (ssig0' w25)) w24
    let w41 := add64 (add64 (add64 (ssig1' w39) w34) (ssig0' w26)) w25
    let w42 := add64 (add64 (add64 (ssig1' w40) w35) (ssig0' w27)) w26
    let w43 := add64 (add64 (add64 (ssig1' w41) w36) (ssig0' w28)) w27
    let w44 := add64 (add64 (add64 (ssig1' w42) w37) (ssig0' w29)) w28
    let w45 := add64 (add64 (add64 (ssig1' w43) w38) (ssig0' w30)) w29
    let w46 := add64 (add64 (add64 (ssig1' w44) w39) (ssig0' w31)) w30
    let w47 := add64 (add64 (add64 (ssig1' w45) w40) (ssig0' w32)) w31
    let w48 := add64 (add64 (add64 (ssig1' w46) w41) (ssig0' w33)) w32
    let w49 := add64 (add64 (add64 (ssig1' w47) w42) (ssig0' w34)) w33
    let w50 := add64 (add64 (add64 (ssig1' w48) w43) (ssig0' w35)) w34
    let w51 := add64 (add64 (add64 (ssig1' w49) w44) (ssig0' w36)) w35
    let w52 := add64 (add64 (add64 (ssig1' w50) w45) (ssig0' w37)) w36
    let w53 := add64 (add64 (add64 (ssig1' w51) w46) (ssig0' w38)) w37
    let w54 := add64 (add64 (add64 (ssig1' w52) w47) (ssig0' w39)) w38
    let w55 := add64 (add64 (add64 (ssig1' w53) w48) (ssig0' w40)) w39
    let w56 := add64 (add64 (add64 (ssig1' w54) w49) (ssig0' w41)) w40
    let w57 := add64 (add64 (add64 (ssig1' w55) w50) (ssig0' w42)) w41
    let w58 := add64 (add64 (add64 (ssig1' w56) w51) (ssig0' w43)) w42
    let w59 := add64 (add64 (add64 (ssig1' w57) w52) (ssig0' w44)) w43
    let w60 := add64 (add64 (add64 (ssig1' w58) w53) (ssig0' w45)) w44
    let w61 := add64 (add64 (add64 (ssig1' w59) w54) (ssig0' w46)) w45
    let w62 := add64 (add64 (add64 (ssig1' w60) w55) (ssig0' w47)) w46
    let w63 := add64 (add64 (add64 (ssig1' w61) w56) (ssig0' w48)) w47
    let w64 := add64 (add64 (add64 (ssig1' w62) w57) (ssig0' w49)) w48
    let w65 := add64 (add64 (add64 (ssig1' w63) w58) (ssig0' w50)) w49
    let w66 := add64 (add64 (add64 (ssig1' w64) w59) (ssig0' w51)) w50
    let w67 := add64 (add64 (add64 (ssig1' w65) w60) (ssig0' w52)) w51
    let w68 := add64 (add64 (add64 (ssig1' w66) w61) (ssig0' w53)) w52
    let w69 := add64 (add64 (add64 (ssig1' w67) w62) (ssig0' w54)) w53
    let w70 := add64 (add64 (add64 (ssig1' w68) w63) (ssig0' w55)) w54
    let w71 := add64 (add64 (add64 (ssig1' w69) w64) (ssig0' w56)) w55
    let w72 := add64 (add64 (add64 (ssig1' w70) w65) (ssig0' w57)) w56
    let w73 := add64 (add64 (add64 (ssig1' w71) w66) (ssig0' w58)) w57
    let w74 := add64 (add64 (add64 (ssig1' w72) w67) (ssig0' w59)) w58
    let w75 := add64 (add64 (add64 (ssig1' w73) w68) (ssig0' w60)) w59
    let w76 := add64 (add64 (add64 (ssig1' w74) w69) (ssig0' w61)) w60
    let w77 := add64 (add64 (add64 (ssig1' w75) w70) (ssig0' w62)) w61
    let w78 := add64 (add64 (add64 (ssig1' w76) w71) (ssig0' w63)) w62
    let w79 := add64 (add64 (add64 (ssig1' w77) w72) (ssig0' w64)) w63
    let s0 : St512 := ⟨h0, h1, h2, h3, h4, h5, h6, h7⟩
    let s1 := round512 s0 0x428a2f98d728ae22 w0
    let s2 := round512 s1 0x7137449123ef65cd w1
    let s3 := round512 s2 0xb5c0fbcfec4d3b2f w2
    let s4 := round512 s3 0xe9b5dba58189dbbc w3
    let s5 := round512 s4 0x3956c25bf348b538 w4
    let s6 := round512 s5 0x59f111f1b605d019 w5
    let s7 := round512 s6 0x923f82a4af194f9b w6
    let s8 := round512 s7 0xab1c5ed5da6d8118 w7
    let s9 := round512 s8 0xd807aa98a3030242 w8
    let s10 := round512 s9 0x12835b0145706fbe w9
    let s11 := round512 s10 0x243185be4ee4b28c w10
    let s12 := round512 s11 0x550c7dc3d5ffb4e2 w11
    let s13 := round512 s12 0x72be5d74f27b896f w12
    let s14 := round512 s13 0x80deb1fe3b1696b1 w13
    let s15 := round512 s14 0x9bdc06a725c71235 w14
    let s16 := round512 s15 0xc19bf174cf692694 w15
    let s17 := round512 s16 0xe49b69c19ef14ad2 w16
    let s18 := round512 s17 0xefbe4786384f25e3 w17
    let s19 := round512 s18 0x0fc19dc68b8cd5b5 w18
    let s20 := round512 s19 0x240ca1cc77ac9c65 w19
    let s21 := round512 s20 0x2de92c6f592b0275 w20
    let s22 := round512 s21 0x4a7484aa6ea6e483 w21
    let s23 := round512 s22 0x5cb0a9dcbd41fbd4 w22
    let s24 := round512 s23 0x76f988da831153b5 w23
    let s25 := round512 s24 0x983e5152ee66dfab w24
    let s26 := round512 s25 0xa831c66d2db43210 w25
    let s27 := round512 s26 0xb00327c898fb213f w26
    let s28 := round512 s27 0xbf597fc7beef0ee4 w27
    let s29 := round512 s28 0xc6e00bf33da88fc2 w28
    let s30 := round512 s29 0xd5a79147930aa725 w29
    let s31 := round512 s30 0x06ca6351e003826f w30
    let s32 := round512 s31 0x142929670a0e6e70 w31
    let s33 := round512 s32 0x27b70a8546d22ffc w32
    let s34 := round512 s33 0x2e1b21385c26c926 w33
    let s35 := round512 s34 0x4d2c6dfc5ac42aed w34
    let s36 := round512 s35 0x53380d139d95b3df w35
    let s37 := round512 s36 0x650a73548baf63de w36
    let s38 := round512 s37 0x766a0abb3c77b2a8 w37
    let s39 := round512 s38 0x81c2c92e47edaee6 w38
    let s40 := round512 s39 0x92722c851482353b w39
    let s41 := round512 s40 0xa2bfe8a14cf10364 w40
    let s42 := round512 s41 0xa81a664bbc423001 w41
    let s43 := round512 s42 0xc24b8b70d0f89791 w42
    let s44 := round512 s43 0xc76c51a30654be30 w43
    let s45 := round512 s44 0xd192e819d6ef5218 w44
    let s46 := round512 s45 0xd69906245565a910 w45
    let s47 := round512 s46 0xf40e35855771202a w46
    let s48 := round512 s47 0x106aa07032bbd1b8 w47
    let s49 := round512 s48 0x19a4c116b8d2d0c8 w48
    let s50 := round512 s49 0x1e376c085141ab53 w49
    let s51 := round512 s50 0x2748774cdf8eeb99 w50
    let s52 := round512 s51 0x34b0bcb5e19b48a8 w51
    let s53 := round512 s52 0x391c0cb3c5c95a63 w52
    let s54 := round512 s53 0x4ed8aa4ae3418acb w53
    let s55 := round512 s54 0x5b9cca4f7763e373 w54
    let s56 := round512 s55 0x682e6ff3d6b2b8a3 w55
    let s57 := round512 s56 0x748f82ee5defb2fc w56
    let s58 := round512 s57 0x78a5636f43172f60 w57
    let s59 := round512 s58 0x84c87814a1f0ab72 w58
    let s60 := round512 s59 0x8cc702081a6439ec w59
    let s61 := round512 s60 0x90befffa23631e28 w60
    let s62 := round512 s61 0xa4506cebde82bde9 w61
    let s63 := round512 s62 0xbef9a3f7b2c67915 w62
    let s64 := round512 s63 0xc67178f2e372532b w63
    let s65 := round512 s64 0xca273eceea26619c w64
    let s66 := round512 s65 0xd186b8c721c0c207 w65
    let s67 := round512 s66 0xeada7dd6cde0eb1e w66
    let s68 := round512 s67 0xf57d4f7fee6ed178 w67
    let s69 := round512 s68 0x06f067aa72176fba w68
    let s70 := round512 s69 0x0a637dc5a2c898a6 w69
    let s71 := round512 s70 0x113f9804bef90dae w70
    let s72 := round512 s71 0x1b710b35131c471b w71
    let s73 := round512 s72 0x28db77f523047d84 w72
    let s74 := round512 s73 0x32caab7b40c72493 w73
    let s75 := round512 s74 0x3c9ebe0a15c9bebc w74
    let s76 := round512 s75 0x431d67c49c100d4c w75
    let s77 := round512 s76 0x4cc5d4becb3e42b6 w76
    let s78 := round512 s77 0x597f299cfc657e2a w77
    let s79 := round512 s78 0x5fcb6fab3ad6faec w78
    let s80 := round512 s79 0x6c44198c4a475817 w79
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
def mctT (h0 : List Nat) (olen seed : Nat) : Nat := (mctRun h0 olen 1000 (seed, seed, seed)).2.2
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
def M32 : Nat := 0xFFFFFFFF
def M512 : Nat := Nat.sub (Nat.shiftLeft 1 512) 1
def add32 (a b : Nat) : Nat := Nat.mod (Nat.add a b) 0x100000000
def rotr32 (x n : Nat) : Nat := Nat.land (Nat.lor (Nat.shiftRight x n) (Nat.shiftLeft x (Nat.sub 32 n))) M32
def bsig0 (x : Nat) : Nat := Nat.xor (Nat.xor (rotr32 x 2) (rotr32 x 13)) (rotr32 x 22)
def bsig1 (x : Nat) : Nat := Nat.xor (Nat.xor (rotr32 x 6) (rotr32 x 11)) (rotr32 x 25)
def ssig0 (x : Nat) : Nat := Nat.xor (Nat.xor (rotr32 x 7) (rotr32 x 18)) (Nat.shiftRight x 3)
def ssig1 (x : Nat) : Nat := Nat.xor (Nat.xor (rotr32 x 17) (rotr32 x 19)) (Nat.shiftRight x 10)
def ch32 (x y z : Nat) : Nat := Nat.xor (Nat.land x y) (Nat.land (Nat.sub M32 x) z)
def K256 : List Nat := [0x00000000428a2f98, 0x0000000071374491, 0x00000000b5c0fbcf, 0x00000000e9b5dba5, 0x000000003956c25b, 0x0000000059f111f1, 0x00000000923f82a4, 0x00000000ab1c5ed5, 
  0x00000000d807aa98, 0x0000000012835b01, 0x00000000243185be, 0x00000000550c7dc3, 0x0000000072be5d74, 0x0000000080deb1fe, 0x000000009bdc06a7, 0x00000000c19bf174, 
  0x00000000e49b69c1, 0x00000000efbe4786, 0x000000000fc19dc6, 0x00000000240ca1cc, 0x000000002de92c6f, 0x000000004a7484aa, 0x000000005cb0a9dc, 0x0000000076f988da, 
  0x00000000983e5152, 0x00000000a831c66d, 0x00000000b00327c8, 0x00000000bf597fc7, 0x00000000c6e00bf3, 0x00000000d5a79147, 0x0000000006ca6351, 0x0000000014292967, 
  0x0000000027b70a85, 0x000000002e1b2138, 0x000000004d2c6dfc, 0x0000000053380d13, 0x00000000650a7354, 0x00000000766a0abb, 0x0000000081c2c92e, 0x0000000092722c85, 
  0x00000000a2bfe8a1, 0x00000000a81a664b, 0x00000000c24b8b70, 0x00000000c76c51a3, 0x00000000d192e819, 0x00000000d6990624, 0x00000000f40e3585, 0x00000000106aa070, 
  0x0000000019a4c116, 0x000000001e376c08, 0x000000002748774c, 0x0000000034b0bcb5, 0x00000000391c0cb3, 0x000000004ed8aa4a, 0x000000005b9cca4f, 0x00000000682e6ff3, 
  0x00000000748f82ee, 0x0000000078a5636f, 0x0000000084c87814, 0x000000008cc70208, 0x0000000090befffa, 0x00000000a4506ceb, 0x00000000bef9a3f7, 0x00000000c67178f2]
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
def H512_224 : List Nat := ivT 0x5348412d3531322f323234 11
def H512_256 : List Nat := ivT 0x5348412d3531322f323536 11
def revDGo (n len : Nat) : Nat → Nat → Nat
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
  (rvl + mb + 16, (((rv <<< mb) ||| x) <<< 16) ||| rvl)
structure PCurve where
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
  | (b, mm) => detSig C code b mm d
