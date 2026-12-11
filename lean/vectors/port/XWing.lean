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
def P : Nat := Nat.sub (Nat.shiftLeft 1 255) 19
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
def clamp (k : Nat) : Nat := Nat.lor (Nat.land k (Nat.sub (Nat.shiftLeft 1 255) 8)) (Nat.shiftLeft 1 254)
def D : Nat := fmul (Nat.sub P 121665) (finv 121666)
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
def DOM2 : List Nat := [83, 105, 103, 69, 100, 50, 53, 53, 49, 57, 32, 110, 111, 32, 69, 100, 50, 53, 53, 49, 57, 32, 99, 111, 108, 108, 105, 115, 105, 111, 110, 115]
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
def verT (q mlen m sig : Nat) (ph : Bool) : Bool := verifyX (bytesOf 32 q) (bytesOf mlen m) (bytesOf 64 sig) ph []
def MA : Nat := fmul 2 (fmul (fsub 1 D) (finv (fadd 1 D)))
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
  | (x, z) => fmul x (finv z)
def XLABEL : List Nat := [92, 46, 47, 47, 94, 92]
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
def xwingSsT (pk eseed : Nat) : Nat := revB 32 (xwingEncaps (revB (Nat.add (ekLen P768) 32) pk) (revB 64 eseed)).2
