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
def P448 : Nat := Nat.sub (Nat.sub (Nat.shiftLeft 1 448) (Nat.shiftLeft 1 224)) 1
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
def verT (q mlen m sig : Nat) (ph : Bool) : Bool := verify448 (bytesOf 57 q) (bytesOf mlen m) (bytesOf 114 sig) ph []
