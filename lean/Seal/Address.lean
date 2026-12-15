/-! # Address core

The pure fold, stamp and uuid core of the tree's UUIDs, in 16-bit limbs that mirror the JavaScript bit-for-bit. It lives in
the `Seal` library so a seal's register (`Seal.register`) stamps exactly as every other address does;
`lean/tools/Address.lean` renders it as TypeScript. -/

namespace Qpu.Address

/-- The seed limbs the fold starts from (low limb first). -/
def OFFSET : List Nat := [0x2325, 0x8422, 0x9ce4, 0xcbf2]
/-- The odd multiplier that mixes each limb. -/
def MUL : Nat := 0x1b3

/-- One character folded into the four 16-bit limbs, exactly as the JavaScript does it. -/
def step (s : List Nat) (c : Nat) : List Nat :=
  match s with
  | [h0, h1, h2, h3] =>
    let a := h0 ^^^ c
    let t0 := a * MUL
    let t1 := h1 * MUL + t0 / 65536
    let t2 := h2 * MUL + a * 256 + t1 / 65536
    let d := (h3 * MUL + h1 * 256 + t2 / 65536) % 65536
    [t0 % 65536, t1 % 65536, t2 % 65536, d]
  | other => other

/-- Fold a string's code units into the limbs. -/
def foldFrom (s : List Nat) (text : String) : List Nat :=
  text.toList.foldl (fun st ch => step st ch.toNat) s

/-- The recursion as a theorem, not a depth limit: folding a concatenation is folding one part after the other.
    Every property of the fold over a long string reduces, by induction through this law, to the step on one character. -/
theorem foldFrom_append (s : List Nat) (a b : String) :
    foldFrom s (a ++ b) = foldFrom (foldFrom s a) b := by
  simp only [foldFrom, String.toList_append, List.foldl_append]

/-- The empty fold is the identity — the base case the law recurses to. -/
theorem foldFrom_nil (s : List Nat) : foldFrom s "" = s := rfl

/-- A single lowercase hex digit. -/
def hex1 (n : Nat) : String := String.ofList ["0123456789abcdef".toList.getD (n % 16) '0']

/-- One limb as four lowercase hex digits. -/
def hex4 (n : Nat) : String := hex1 (n / 4096) ++ hex1 (n / 256) ++ hex1 (n / 16) ++ hex1 n

/-- The limbs as hex, high limb first (the list is reversed, like the JS `.reverse()`). -/
def hex (limbs : List Nat) : String := String.join (limbs.reverse.map hex4)

/-- A hex digit's value. -/
def hv (c : Char) : Nat := "0123456789abcdef".toList.idxOf c

/-- A slice of a hex string by character positions. -/
def sl (s : String) (a b : Nat) : String := String.ofList (s.toList.drop a |>.take (b - a))

/-- The version nibble the stamp carries: a digest of the other digits, mapped into 1..8. -/
def version (digits : String) : String :=
  let r := (digits.toList.foldl
      (fun acc c => (if acc.2 == 12 then acc.1 else (acc.1 * 16 + hv c) % 91, acc.2 + 1))
      ((0 : Nat), (0 : Nat))).1
  hex1 (1 + ((r ^ 7) % 91) % 8)

/-- The dashed 8-4-4-4-12 shape. -/
def dashed (h : String) : String :=
  sl h 0 8 ++ "-" ++ sl h 8 12 ++ "-" ++ sl h 12 16 ++ "-" ++ sl h 16 20 ++ "-" ++ sl h 20 32

/-- The stamp: the digits with the version nibble spliced in at position 12. -/
def stamp (digits : String) : String := dashed (sl digits 0 12 ++ version digits ++ String.ofList (digits.toList.drop 13))

/-- The variant nibble (RFC 9562 `10xx`): the two low bits of a digit, the two high bits fixed. -/
def variant (digit : Char) : String := hex1 ((hv digit % 4) + 8)

/-- A register: 32 digits with the variant nibble at position 16, then stamped — 128 bits, 6 of them fixed, 122 free. -/
def register (digits : String) : String :=
  stamp (sl digits 0 16 ++ variant (digits.toList.getD 16 '0') ++ String.ofList (digits.toList.drop 17))

/-- The UUID of a text: fold, a second fold for the low half, the variant nibble, then stamp. -/
def uuid (text : String) : String :=
  let state := foldFrom OFFSET text
  let high := hex state
  let low := hex (foldFrom state "\u0000shape")
  stamp (sl high 0 12 ++ sl high 15 16 ++ sl high 12 15 ++ variant (low.toList.getD 0 '0') ++ sl low 1 4 ++ sl low 4 16)

/-- A step keeps the four limbs four. -/
theorem step_len (s : List Nat) (c : Nat) (h : s.length = 4) : (step s c).length = 4 := by
  match s, h with
  | [_, _, _, _], _ => rfl

/-- The fold keeps the four limbs four — proved by induction through the recursion, with no depth limit. -/
theorem foldFrom_len (s : List Nat) (t : String) (h : s.length = 4) : (foldFrom s t).length = 4 := by
  simp only [foldFrom]
  induction t.toList generalizing s with
  | nil => exact h
  | cons c _ ih => exact ih _ (step_len s c.toNat h)

/-- Hex of four limbs is sixteen characters. -/
theorem hex_len (limbs : List Nat) (h : limbs.length = 4) : (hex limbs).length = 16 := by
  match limbs, h with
  | [a, b, c, d], _ => simp [hex, hex4, hex1, String.join]

/-- The witness the generated TypeScript is checked against, decided by the kernel itself (no compiler trusted). -/
theorem uuid_x : uuid "x" = "af63f54c-8602-8170-8331-b95a7d569506" := by decide +kernel

end Qpu.Address
