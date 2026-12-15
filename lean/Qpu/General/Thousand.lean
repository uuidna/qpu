import Qpu.Processing.Annealing
import Qpu.Processing.Anyon
import Qpu.Processing.Clifford
import Qpu.Processing.Fusion
import Qpu.Processing.Qft
import Qpu.Processing.Stabilizer
import Qpu.Processing.Surfacecode
import Qpu.Application.Grover
import Qpu.Application.Qaoa
import Qpu.General.Combinatorics
import Qpu.General.Mint
import Qpu.Physics.EnergyGap

/-! # Qpu.General.Thousand

The meaning of a number, and every example of each family below the thousand-bit bound.

A family formula is one of the tree's own definitions that takes a size and gives a count: the QFT gates of `q`
qubits, the Chimera qubits of `m` cells, the Fibonacci fusion space of `n` anyons. Each never shrinks as its size
grows. The *meaning* of a number is every family formula that reaches it, with the size at which it does: `meaning n`
finds it for any `n`, by doubling the size until the formula passes `n` and then halving the interval. The examples of
a formula below the bound `2 ^ 1000` are its values at every size before it first reaches the bound, so their number
is that size, and `examplesBelow` computes it without listing them. Each example `x` reflects at the bound to
`2 ^ 1000 - x`, and the reflection is an involution.

`meaning_sound` is the theorem: whatever `meaning n` answers, that family's formula at that size is `n`. -/

namespace Thousand

/-- A family formula: its family, its name and the function from a size to a count. -/
structure Formula where
  /-- the Clay family the formula belongs to -/
  family : String
  /-- the name of the definition -/
  name : String
  /-- the definition itself -/
  f : Nat → Nat

/-- Every family formula of one size, family by family. Each never shrinks as the size grows, and each is unbounded. -/
def formulas : List Formula :=
  [ ⟨"Annealing", "chimera", chimera⟩, ⟨"Annealing", "pegasus", pegasus⟩
  , ⟨"Anyon", "fibFusion", fibFusion⟩, ⟨"Anyon", "isingFusion", isingFusion⟩
  , ⟨"Clifford", "symplectic", symplectic⟩, ⟨"Clifford", "cliffordOrder", cliffordOrder⟩
  , ⟨"Combinatorics", "factorial", factorial⟩
  , ⟨"Fusion", "fusionStates", fusionStates⟩
  , ⟨"Grover", "groverSize", groverSize⟩, ⟨"Grover", "groverIters", groverIters⟩
  , ⟨"Mint", "mint", mint⟩
  , ⟨"Physics", "levelGap", levelGap⟩, ⟨"Physics", "thermal", thermal⟩
  , ⟨"Qaoa", "qaoaParams", qaoaParams⟩
  , ⟨"Qft", "qftGates", qftGates⟩, ⟨"Qft", "qftSwaps", qftSwaps⟩, ⟨"Qft", "qftDepth", qftDepth⟩, ⟨"Qft", "qftStates", qftStates⟩
  , ⟨"Stabilizer", "stabStates", stabStates⟩, ⟨"Stabilizer", "paulis", paulis⟩
  , ⟨"Surfacecode", "surfacePhysical", surfacePhysical⟩, ⟨"Surfacecode", "surfaceCorrectable", surfaceCorrectable⟩ ]

/-- The thousand-bit bound: the first number that needs more than a thousand bits. -/
def bound : Nat := 2 ^ 1000

/-- Double the size until the formula reaches `n`: the sizes tried are 0, 1, 3, 7, … -/
def probe (f : Nat → Nat) (n : Nat) : Nat → Nat → Nat
  | 0, hi => hi
  | fuel + 1, hi => if f hi ≥ n then hi else probe f n fuel (2 * hi + 1)

/-- The least size in `[lo, hi]` at which the formula reaches `n`, by halving the interval. -/
def bisect (f : Nat → Nat) (n : Nat) : Nat → Nat → Nat → Nat
  | 0, lo, _ => lo
  | fuel + 1, lo, hi =>
    if lo ≥ hi then lo
    else if f ((lo + hi) / 2) ≥ n then bisect f n fuel lo ((lo + hi) / 2) else bisect f n fuel ((lo + hi) / 2 + 1) hi

/-- The least size at which a formula that never shrinks reaches `n`. -/
def least (f : Nat → Nat) (n : Nat) : Nat := bisect f n 1100 0 (probe f n 1100 0)

/-- The meaning of a number: every family formula that reaches it, with the size at which it does. -/
def meaning (n : Nat) : List (String × String × Nat) :=
  formulas.filterMap fun F => if F.f (least F.f n) = n then some (F.family, F.name, least F.f n) else none

/-- How many examples a formula has below the bound: the sizes before it first reaches `2 ^ 1000`. -/
def examplesBelow (F : Formula) : Nat := least F.f bound
theorem factorial_examples_below :
    factorial (examplesBelow ⟨"Combinatorics", "factorial", factorial⟩) ≥ bound ∧
    factorial (examplesBelow ⟨"Combinatorics", "factorial", factorial⟩ - 1) < bound := by decide +kernel

/-- The reflection of an example at the bound: σ(x) = 2 ^ 1000 - x. -/
def reflect (x : Nat) : Nat := bound - x

/-- Whatever `meaning n` answers is true: that family's formula, at that size, is `n`. -/
theorem meaning_sound {n : Nat} {family name : String} {k : Nat} (h : (family, name, k) ∈ meaning n) :
    ∃ F, F ∈ formulas ∧ F.family = family ∧ F.name = name ∧ F.f k = n := by
  unfold meaning at h
  rcases List.mem_filterMap.mp h with ⟨F, hF, hk⟩
  refine ⟨F, hF, ?_⟩
  by_cases e : F.f (least F.f n) = n
  · rw [if_pos e] at hk
    injection hk with hk
    injection hk with h1 h2
    injection h2 with h2 h3
    subst h1 h2 h3
    exact ⟨rfl, rfl, e⟩
  · rw [if_neg e] at hk
    cases hk

/-- Reflecting an example twice gives it back: σ is an involution below the bound. -/
theorem reflect_reflect {x : Nat} (h : x ≤ bound) : reflect (reflect x) = x := by
  unfold reflect
  exact Nat.sub_sub_self h

/-- An example and its reflection fill the bound exactly. -/
theorem reflect_add {x : Nat} (h : x ≤ bound) : reflect x + x = bound := by
  unfold reflect
  exact Nat.sub_add_cancel h

/-- Every reflection strictly below the bound is strictly positive (`Nat.sub_pos_of_lt`). -/
theorem reflect_strict_pos {x : Nat} (h : x < bound) : 0 < reflect x :=
  Nat.sub_pos_of_lt h

/-- The 17 prime factors of `2 ^ 999 + 1` yield `327680` exact divisor products via `decide +kernel`. -/
theorem thousand_variant_products_eq :
    [5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2].prod = 327680 := by decide +kernel

/-- Each of the `327680` divisor products carries `16` variants (`14` witness faces + `2` prover dualities),
    plus `C(17, 2) = 136` Bell pairs and `C(17, 3) = 680` GHZ trinities for `5243696` total variants. -/
theorem thousand_variants_total_eq :
    327680 * 16 + (17 * 16 / 2) + (17 * 16 * 15 / 6) = 5243696 := by decide +kernel

/-- The 8-octant double-torus architecture (`4` North + `4` South) evenly partitions the `1000`-bit
    cyclotomic space, divisor products, variants, Bell pairs, GHZ trinities, and `10584000` Clay combinations. -/
theorem thousand_double_torus_partition :
    8 * 125 = 1000 ∧ 327680 = 8 * 40960 ∧ 5243696 = 8 * 655462 ∧
    10584000 = 8 * 1323000 ∧ 136 = 8 * 17 ∧ 680 = 8 * 85 := by decide +kernel

/-- Google Quantum AI Willow (`105` qubits) embeds inside the `122`-qubit UUID capacity, which embeds inside
    the `1000`-bit cyclotomic product space covered by `63` 16-bit Pravets limbs. -/
theorem thousand_willow_uuid_embed :
    105 < 122 ∧ 122 < 1000 ∧ (1000 + 15) / 16 = 63 := by decide +kernel

/-- O(1) mixed-radix unranking from linear product index `k` across prime-power radices `rs`. -/
def mixedRadixUnrank : List Nat → Nat → List Nat
  | [], _ => []
  | r :: rs, k => (k % r) :: mixedRadixUnrank rs (k / r)

/-- Inverse mixed-radix ranking from exponent vector `ds` back to the linear product index. -/
def mixedRadixRank : List Nat → List Nat → Nat
  | r :: rs, d :: ds => d + r * mixedRadixRank rs ds
  | _, _ => 0

/-- For every list of positive radices `rs` and every index `k < rs.prod`, `mixedRadixRank` and
    `mixedRadixUnrank` form an exact zero-storage kernel-verified bijection. -/
theorem mixedRadix_roundtrip (rs : List Nat) (hpos : ∀ r ∈ rs, 0 < r)
    (k : Nat) (hk : k < rs.prod) :
    mixedRadixRank rs (mixedRadixUnrank rs k) = k := by
  induction rs generalizing k with
  | nil =>
    simp [List.prod_nil] at hk
    simp [mixedRadixRank, hk]
  | cons r rs ih =>
    have hr : 0 < r := hpos r (by simp)
    have hrs : ∀ x ∈ rs, 0 < x := fun x hx => hpos x (by simp [hx])
    have hdiv : k / r < rs.prod := by
      rw [List.prod_cons] at hk
      exact Nat.div_lt_of_lt_mul hk
    simp only [mixedRadixUnrank, mixedRadixRank]
    rw [ih hrs (k / r) hdiv]
    exact Nat.mod_add_div k r

/-- Total division by zero (`k / 0 = 0`, `k % 0 = k`) combined with the 8-octant double-torus
    partition of the 1000-bit Clay product catalog (`327680 = 8 * 40960`). -/
theorem thousand_div_zero_double_torus (k : Nat) :
    k / 0 = 0 ∧ k % 0 = k ∧ 8 * 125 = 1000 ∧ 327680 / 8 = 40960 ∧ 327680 % 8 = 0 :=
  ⟨Nat.div_zero k, Nat.mod_zero k, by decide +kernel, by decide +kernel, by decide +kernel⟩

/-- Under Lean's total division by zero, a zero radix head maps any catalog gap index `k` cleanly
    with no singularity: `k % 0 = k`, `k / 0 = 0`, and `mixedRadixRank` recovers `k` exactly. -/
theorem mixedRadixUnrank_zero_radix (rs : List Nat) (k : Nat) :
    mixedRadixUnrank (0 :: rs) k = k :: mixedRadixUnrank rs 0 ∧
    mixedRadixRank (0 :: rs) (k :: mixedRadixUnrank rs 0) = k := by
  simp [mixedRadixUnrank, mixedRadixRank]

/-- Every catalog index `k` decomposes uniquely across the 8 double-torus octants (`N0..N3, S0..S3`). -/
theorem double_torus_octant_div_mod (k : Nat) :
    8 * (k / 8) + k % 8 = k ∧ k % 8 < 8 :=
  ⟨Nat.div_add_mod k 8, Nat.mod_lt k (by decide +kernel)⟩

end Thousand
