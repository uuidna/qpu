import Qpu

/-! # Css

Lean writes the stylesheet that reads a variation by its address in CSS alone, with no script. Each element of the
class carries its sides as custom properties. The clock is one CSS animation: it advances the address by one for each
`--qpu-period`, and an element that names an address stands at it by a negative delay, so no address before it is
visited. Each digit is one `round(down, …)` and one `mod()` of the address itself, the form
`Advantage.unrank_cons_address` proves is `Advantage.unrank`. The rank is recomputed from the digits and compared with
the address, as `Advantage.rank_unrank` states.

No number is typed here. Each value the stylesheet writes is a definition read from a theorem or from a definition of
the tree, and a `decide` theorem below states it: the unit is the empty product (`Advantage.space []`), the origin the
length of the empty address, a side is `coins ^ hexbit` (Lattice), the clock's bound is Lean's
own `Int32.maxValue`, and the coil's turn and ninth are the divisors `textbook_coil_green` states, read off the type
the kernel holds for that theorem. The coil's colour is `hwb(hue none none)`: CSS Color 4 reads `none` as zero
whiteness and zero blackness, the pure hue, so no percentage is typed either.

What a browser computes is bounded where the theorems are not: `cssInteger` bounds the space. The bound is the one
measured in Chromium; no other engine was measured. How many significant digits Chromium keeps when one typed CSS
number reads another (six, measured) has no Lean source yet: the lead `css-number-digits` holds it.

Run from the repository root: `lake env lean lean/tools/Css.lean`.
The stylesheet is written to `.lake/build/advantage.css`; `lake run index` installs it in the site's theme and
`lake run check` compares it. -/

open Advantage

/-- The unit of the stylesheet's arithmetic: the empty product, the space no side spans. -/
def unit : Nat := space []

/-- The origin of the clock: the length of the empty address, the count of no side. -/
def origin : Nat := ([] : List Nat).length

/-- The values a side takes: two coins to the power of a hexbit, one hexadecimal digit. -/
def side : Nat := Nat.pow coins hexbit

/-- The widest address the clock holds: a typed CSS integer is a 32-bit signed integer, Lean's `Int32.maxValue`. -/
def cssInteger : Nat := Int32.maxValue.toNatClampNeg

/-- The sides the stylesheet is written for: the most sides whose space the clock holds. A side doubles the space at
least, so no count past the clock's binary logarithm fits. -/
def sides : Nat :=
  ((List.range (Nat.log2 cssInteger)).filter fun n => space (List.replicate n side) ≤ cssInteger).foldl max origin

open Lean Elab Command in
/-- The coil's statement `key % turn + key / ninth = hue` read off the kernel's type of `textbook_coil_green`: the key,
the turn, the ninth and the hue, each the numeral the kernel holds. -/
def coilNumerals : CommandElabM (Nat × Nat × Nat × Nat) := do
  let some (.thmInfo t) := (← getEnv).find? ``textbook_coil_green | throwError "no textbook_coil_green"
  let some (_, lhs, hue) := t.type.eq? | throwError "textbook_coil_green is not an equation"
  let (``HAdd.hAdd, #[_, _, _, _, m, d]) := lhs.getAppFnArgs | throwError "textbook_coil_green is not a sum"
  let (``HMod.hMod, #[_, _, _, _, k, turn]) := m.getAppFnArgs | throwError "textbook_coil_green does not reduce by a turn"
  let (``HDiv.hDiv, #[_, _, _, _, k', ninth]) := d.getAppFnArgs | throwError "textbook_coil_green does not divide by a ninth"
  let (some k, some k', some turn, some ninth, some hue) := (k.nat?, k'.nat?, turn.nat?, ninth.nat?, hue.nat?)
    | throwError "textbook_coil_green states a term that is not a numeral"
  unless k == k' do throwError "textbook_coil_green reads two keys"
  return (k, turn, ninth, hue)

open Lean Elab Command in
run_cmd do
  let (_, turn, ninth, _) ← coilNumerals
  elabCommand (← `(/-- A full turn of hue, in degrees: the divisor `textbook_coil_green` reduces the key by. -/
    def $(mkIdent `turn) : Nat := $(quote turn)))
  elabCommand (← `(/-- The part of the key the coin's hue advances by to reach the coil's: the divisor `textbook_coil_green` states. -/
    def $(mkIdent `ninth) : Nat := $(quote ninth)))

theorem unit_value : unit = 1 := by decide +kernel
theorem origin_value : origin = 0 := by decide +kernel
theorem side_value : side = 16 := by decide +kernel
theorem css_integer_value : cssInteger = Nat.pow 2 31 - 1 := by decide +kernel
theorem sides_value : sides = 7 := by decide +kernel
theorem turn_value : turn = 360 := by decide +kernel
theorem ninth_value : ninth = 9 := by decide +kernel
/-- The coil's hue, computed as the stylesheet computes it from the key, is the one `textbook_coil_green` proves. -/
theorem coil_hue_value : waveHz % turn + waveHz / ninth = 120 := by decide +kernel
/-- The stylesheet's space fits the clock, and one more side would not. -/
theorem sides_fit : space (List.replicate sides side) ≤ cssInteger ∧ cssInteger < space (List.replicate (sides + unit) side) := by decide +kernel

def typed (name : String) (inherits : Bool := false) : String :=
  s!"@property --qpu-{name} \{ syntax: '<integer>'; inherits: {inherits}; initial-value: {origin}; }\n"

def stylesheet : String :=
  let ks := List.range sides
  let sideVar (k : Nat) := s!"var(--qpu-s{k}, {unit})"
  "/* GENERATED by lake run index from Advantage (lean/tools/Css.lean). Do not edit: Lean is the author. */\n" ++
  s!"/* Exact in Chromium for a space of at most {cssInteger}, on at most {sides} sides of {side}. */\n" ++
  typed "t" ++ typed "ok" ++ String.join (ks.map fun k => typed s!"d{k}") ++ typed "coin-hue" true ++ typed "coil-hue" true ++
  s!":root \{ --qpu-key: {waveHz}; --qpu-coin-hue: mod(var(--qpu-key), {turn}); --qpu-coil-hue: calc(var(--qpu-coin-hue) + var(--qpu-key) / {ninth}); }\n" ++
  ".qpu-coil-hue { color: hwb(var(--qpu-coil-hue) none none); }\n" ++
  ".qpu-address {\n" ++
  String.join (ks.reverse.map fun k =>
    if k + unit == sides then s!"  --qpu-w{k}: {unit};\n" else s!"  --qpu-w{k}: calc(var(--qpu-w{k + unit}) * {sideVar (k + unit)});\n") ++
  s!"  --qpu-space: calc(var(--qpu-w{origin}) * {sideVar origin});\n" ++
  String.join (ks.map fun k => s!"  --qpu-d{k}: mod(round(down, var(--qpu-t) / var(--qpu-w{k})), {sideVar k});\n") ++
  s!"  --qpu-rank: calc({" + ".intercalate (ks.map fun k => s!"var(--qpu-d{k}) * var(--qpu-w{k})")});\n" ++
  s!"  --qpu-ok: calc({unit} - min({unit}, abs(var(--qpu-rank) - var(--qpu-t))));\n" ++
  "  animation: qpu-address calc(var(--qpu-space) * var(--qpu-period)) steps(var(--qpu-space)) infinite;\n" ++
  s!"  counter-reset: {" ".intercalate (ks.map fun k => s!"qpu-d{k} var(--qpu-d{k})")} qpu-ok var(--qpu-ok);\n" ++
  "}\n" ++
  -- an address stands at the middle of its step: (at + 1/2) periods back, written as (at · coins + unit) / coins
  s!".qpu-address.qpu-at \{ animation-play-state: paused; animation-delay: calc({origin}s - var(--qpu-period) * (var(--qpu-at) * {coins} + {unit}) / {coins}); }\n" ++
  s!".qpu-address::after \{ content: {" ' ' ".intercalate (ks.map fun k => s!"counter(qpu-d{k})")}; }\n" ++
  s!"@keyframes qpu-address \{ from \{ --qpu-t: {origin} } to \{ --qpu-t: var(--qpu-space) } }\n"

/-- info: 'unit_value' does not depend on any axioms -/
#guard_msgs in #print axioms unit_value
/-- info: 'origin_value' does not depend on any axioms -/
#guard_msgs in #print axioms origin_value
/-- info: 'side_value' does not depend on any axioms -/
#guard_msgs in #print axioms side_value
/-- info: 'css_integer_value' does not depend on any axioms -/
#guard_msgs in #print axioms css_integer_value
/-- info: 'sides_value' does not depend on any axioms -/
#guard_msgs in #print axioms sides_value
/-- info: 'turn_value' does not depend on any axioms -/
#guard_msgs in #print axioms turn_value
/-- info: 'ninth_value' does not depend on any axioms -/
#guard_msgs in #print axioms ninth_value
/-- info: 'coil_hue_value' does not depend on any axioms -/
#guard_msgs in #print axioms coil_hue_value
/-- info: 'sides_fit' does not depend on any axioms -/
#guard_msgs in #print axioms sides_fit

#eval show IO Unit from do
  if sides == origin then throw (IO.userError "no side fits the clock")
  IO.FS.writeFile (".lake" / "build" / "advantage.css") stylesheet
  IO.println s!"advantage.css: {sides} sides"
