def M32 : Nat := 0xFFFFFFFF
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
  let t0 := sbox (Nat.land (Nat.shiftRight s 120) 255)
  let t1 := sbox (Nat.land (Nat.shiftRight s 80) 255)
  let t2 := sbox (Nat.land (Nat.shiftRight s 40) 255)
  let t3 := sbox (Nat.land (Nat.shiftRight s 0) 255)
  let t4 := sbox (Nat.land (Nat.shiftRight s 88) 255)
  let t5 := sbox (Nat.land (Nat.shiftRight s 48) 255)
  let t6 := sbox (Nat.land (Nat.shiftRight s 8) 255)
  let t7 := sbox (Nat.land (Nat.shiftRight s 96) 255)
  let t8 := sbox (Nat.land (Nat.shiftRight s 56) 255)
  let t9 := sbox (Nat.land (Nat.shiftRight s 16) 255)
  let t10 := sbox (Nat.land (Nat.shiftRight s 104) 255)
  let t11 := sbox (Nat.land (Nat.shiftRight s 64) 255)
  let t12 := sbox (Nat.land (Nat.shiftRight s 24) 255)
  let t13 := sbox (Nat.land (Nat.shiftRight s 112) 255)
  let t14 := sbox (Nat.land (Nat.shiftRight s 72) 255)
  let t15 := sbox (Nat.land (Nat.shiftRight s 32) 255)
  let o0 := Nat.xor (Nat.xor (Nat.xor (xtime t0) (Nat.xor t1 (xtime t1))) t2) t3
  let o1 := Nat.xor (Nat.xor (Nat.xor (xtime t1) (Nat.xor t2 (xtime t2))) t3) t0
  let o2 := Nat.xor (Nat.xor (Nat.xor (xtime t2) (Nat.xor t3 (xtime t3))) t0) t1
  let o3 := Nat.xor (Nat.xor (Nat.xor (xtime t3) (Nat.xor t0 (xtime t0))) t1) t2
  let o4 := Nat.xor (Nat.xor (Nat.xor (xtime t4) (Nat.xor t5 (xtime t5))) t6) t7
  let o5 := Nat.xor (Nat.xor (Nat.xor (xtime t5) (Nat.xor t6 (xtime t6))) t7) t4
  let o6 := Nat.xor (Nat.xor (Nat.xor (xtime t6) (Nat.xor t7 (xtime t7))) t4) t5
  let o7 := Nat.xor (Nat.xor (Nat.xor (xtime t7) (Nat.xor t4 (xtime t4))) t5) t6
  let o8 := Nat.xor (Nat.xor (Nat.xor (xtime t8) (Nat.xor t9 (xtime t9))) t10) t11
  let o9 := Nat.xor (Nat.xor (Nat.xor (xtime t9) (Nat.xor t10 (xtime t10))) t11) t8
  let o10 := Nat.xor (Nat.xor (Nat.xor (xtime t10) (Nat.xor t11 (xtime t11))) t8) t9
  let o11 := Nat.xor (Nat.xor (Nat.xor (xtime t11) (Nat.xor t8 (xtime t8))) t9) t10
  let o12 := Nat.xor (Nat.xor (Nat.xor (xtime t12) (Nat.xor t13 (xtime t13))) t14) t15
  let o13 := Nat.xor (Nat.xor (Nat.xor (xtime t13) (Nat.xor t14 (xtime t14))) t15) t12
  let o14 := Nat.xor (Nat.xor (Nat.xor (xtime t14) (Nat.xor t15 (xtime t15))) t12) t13
  let o15 := Nat.xor (Nat.xor (Nat.xor (xtime t15) (Nat.xor t12 (xtime t12))) t13) t14
  Nat.xor k (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.shiftLeft o0 120) (Nat.shiftLeft o1 112)) (Nat.shiftLeft o2 104)) (Nat.shiftLeft o3 96)) (Nat.shiftLeft o4 88)) (Nat.shiftLeft o5 80)) (Nat.shiftLeft o6 72)) (Nat.shiftLeft o7 64)) (Nat.shiftLeft o8 56)) (Nat.shiftLeft o9 48)) (Nat.shiftLeft o10 40)) (Nat.shiftLeft o11 32)) (Nat.shiftLeft o12 24)) (Nat.shiftLeft o13 16)) (Nat.shiftLeft o14 8)) (Nat.shiftLeft o15 0))
def aesFinal (k s : Nat) : Nat :=
  let t0 := sbox (Nat.land (Nat.shiftRight s 120) 255)
  let t1 := sbox (Nat.land (Nat.shiftRight s 80) 255)
  let t2 := sbox (Nat.land (Nat.shiftRight s 40) 255)
  let t3 := sbox (Nat.land (Nat.shiftRight s 0) 255)
  let t4 := sbox (Nat.land (Nat.shiftRight s 88) 255)
  let t5 := sbox (Nat.land (Nat.shiftRight s 48) 255)
  let t6 := sbox (Nat.land (Nat.shiftRight s 8) 255)
  let t7 := sbox (Nat.land (Nat.shiftRight s 96) 255)
  let t8 := sbox (Nat.land (Nat.shiftRight s 56) 255)
  let t9 := sbox (Nat.land (Nat.shiftRight s 16) 255)
  let t10 := sbox (Nat.land (Nat.shiftRight s 104) 255)
  let t11 := sbox (Nat.land (Nat.shiftRight s 64) 255)
  let t12 := sbox (Nat.land (Nat.shiftRight s 24) 255)
  let t13 := sbox (Nat.land (Nat.shiftRight s 112) 255)
  let t14 := sbox (Nat.land (Nat.shiftRight s 72) 255)
  let t15 := sbox (Nat.land (Nat.shiftRight s 32) 255)
  Nat.xor k (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.lor (Nat.shiftLeft t0 120) (Nat.shiftLeft t1 112)) (Nat.shiftLeft t2 104)) (Nat.shiftLeft t3 96)) (Nat.shiftLeft t4 88)) (Nat.shiftLeft t5 80)) (Nat.shiftLeft t6 72)) (Nat.shiftLeft t7 64)) (Nat.shiftLeft t8 56)) (Nat.shiftLeft t9 48)) (Nat.shiftLeft t10 40)) (Nat.shiftLeft t11 32)) (Nat.shiftLeft t12 24)) (Nat.shiftLeft t13 16)) (Nat.shiftLeft t14 8)) (Nat.shiftLeft t15 0))
def aesRounds : List Nat → Nat → Nat
  | [k], s => aesFinal k s
  | k :: ks, s => let s' := aesRound k s; if s' = s' then aesRounds ks s' else s
  | [], s => s
def aesEnc (rk : List Nat) (blk : Nat) : Nat :=
  match rk with
  | k0 :: ks => aesRounds ks (Nat.xor blk k0)
  | [] => blk
def R128 : Nat := Nat.shiftLeft 0xe1 120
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
  if gtag rk h j alen aad clen ct tbytes = tag then (true, gctr rk (inc32 j) clen ct) else (false, 0)
