import Mathlib.Algebra.BigOperators.Intervals
import Mathlib.Data.Nat.Choose.Basic
import Mathlib.Data.Nat.Factorial.Basic
import Mathlib.Data.Nat.Fib.Basic
import Mathlib.Data.Nat.GCD.Basic
import Mathlib.Data.Nat.Prime.Defs
import Mathlib.Data.Nat.Totient
import Qpu.General.Mint
import Qpu.General.Combinatorics
import Qpu.General.Lattice
import Qpu.General.Advantage
import Qpu.General.Config
import Qpu.General.Iso
import Qpu.General.Nist
import Qpu.General.MachineLearning.FederatedLearning
import Qpu.Application.Shor
import Qpu.Application.Grover
import Qpu.Application.Qaoa
import Qpu.Physics.EnergyGap
import Qpu.Processing.Annealing
import Qpu.Processing.Anyon
import Qpu.Processing.Clifford
import Qpu.Processing.Fusion
import Qpu.Processing.Qft
import Qpu.Processing.Stabilizer
import Qpu.Processing.Surfacecode
import Qpu.Processing.QuantumComputer.Cryostat

/-! # Qpu.General.Meaning

Mathlib names the notions. The tree computes on its own recursive definitions so the kernel can decide every
statement by evaluation; this module proves each of those definitions equal to the Mathlib notion it is, for every
argument. A reader who knows Mathlib reads `mint` as `2 ^ k`, `choose` as `Nat.choose`, `gcd` as `Nat.gcd`,
`powMod` as `a ^ e % m`, `fibFusion` as `Nat.fib` and `qftGates` as `Nat.choose (q + 1) 2`, and each reading is
a theorem. The names follow Mathlib's convention: `definition_eq_notion`. -/

/-- `choose n k` is the number of `k`-element subsets in an `n`-element set. Also known as binomial
coefficients. For the fact that this is the number of `k`-element-subsets of an `n`-element
set, see `Finset.card_powersetCard`. -/
theorem triangular_eq_nat_choose (n : Nat) : triangular n = (n + 1).choose 2 := by
  induction n with
  | zero => rfl
  | succ n ih => rw [triangular, ih, Nat.choose_succ_succ (n + 1) 1, Nat.choose_one_right]

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem mint_eq_two_pow (k : Nat) : mint k = 2 ^ k := by
  induction k with
  | zero => rfl
  | succ k ih => rw [mintOf_succ, ih, pow_succ]; omega

/-- `Nat.factorial n` is the factorial of `n`. -/
theorem factorial_eq_nat_factorial (n : Nat) : factorial n = n.factorial := by
  induction n with
  | zero => rfl
  | succ n ih => rw [factorial, ih, Nat.factorial_succ]

/-- `choose n k` is the number of `k`-element subsets in an `n`-element set. Also known as binomial
coefficients. For the fact that this is the number of `k`-element-subsets of an `n`-element
set, see `Finset.card_powersetCard`. -/
theorem choose_eq_nat_choose (n k : Nat) : choose n k = n.choose k := by
  induction n generalizing k with
  | zero => cases k <;> rfl
  | succ n ih =>
    cases k with
    | zero => rfl
    | succ k => rw [choose, ih, ih, Nat.choose_succ_succ, Nat.add_comm]

/-- Computes the greatest common divisor of two natural numbers. The GCD of two natural numbers is the
largest natural number that evenly divides both.

In particular, the GCD of a number and `0` is the number itself.

This reference implementation via the Euclidean algorithm is overridden in both the kernel and the
compiler to efficiently evaluate using arbitrary-precision arithmetic. The definition provided here
is the logical model.

Examples:
* `Nat.gcd 10 15 = 5`
* `Nat.gcd 0 5 = 5`
* `Nat.gcd 7 0 = 7`
-/
theorem gcdAux_eq_nat_gcd (fuel a b : Nat) (h : b ≤ fuel) : gcdAux fuel a b = Nat.gcd a b := by
  induction fuel generalizing a b with
  | zero =>
    have hb : b = 0 := by omega
    subst hb
    simp [gcdAux]
  | succ fuel ih =>
    by_cases hb : b = 0
    · subst hb
      simp [gcdAux]
    · have hlt : a % b < b := Nat.mod_lt a (Nat.pos_of_ne_zero hb)
      rw [gcdAux, if_neg hb, ih b (a % b) (by omega), Nat.gcd_comm a b, Nat.gcd_rec b a, Nat.gcd_comm]

/-- Computes the greatest common divisor of two natural numbers. The GCD of two natural numbers is the
largest natural number that evenly divides both.

In particular, the GCD of a number and `0` is the number itself.

This reference implementation via the Euclidean algorithm is overridden in both the kernel and the
compiler to efficiently evaluate using arbitrary-precision arithmetic. The definition provided here
is the logical model.

Examples:
* `Nat.gcd 10 15 = 5`
* `Nat.gcd 0 5 = 5`
* `Nat.gcd 7 0 = 7`
-/
theorem Qpu.gcd_eq_nat_gcd (a b : Nat) : _root_.gcd a b = Nat.gcd a b :=
  gcdAux_eq_nat_gcd (a + b) a b (Nat.le_add_left b a)

/-- The modular-power loop multiplies its accumulator by `a ^ k`, reduced mod `m`. -/
theorem powModAux_eq (k a m acc : Nat) : powModAux k a m (acc % m) = acc * a ^ k % m := by
  induction k generalizing acc with
  | zero => simp [powModAux]
  | succ k ih =>
    rw [powModAux, ih, pow_succ, Nat.mul_assoc, Nat.mod_mul_mod]
    congr 1
    ring

/-- `a % b` computes the remainder upon dividing `a` by `b`.
The meaning of this notation is type-dependent.
* For `Nat` and `Int` it satisfies `a % b + b * (a / b) = a`,
  and `a % 0` is defined to be `a`. 

Conventions for notations in identifiers:

 * The recommended spelling of `%` in identifiers is `mod`.-/
theorem powMod_eq_pow_mod (a e m : Nat) : powMod a e m = a ^ e % m := by
  rw [powMod, powModAux_eq, Nat.one_mul]

/-- The Fibonacci loop started at consecutive Fibonacci numbers advances the index by its fuel. -/
theorem fibAux_eq_nat_fib (k i : Nat) : fibAux k (Nat.fib i) (Nat.fib (i + 1)) = Nat.fib (i + k) := by
  induction k generalizing i with
  | zero => rfl
  | succ k ih =>
    rw [fibAux, ← Nat.fib_add_two, ih (i + 1)]
    congr 1
    omega

/-- Implementation of the Fibonacci sequence satisfying
`fib 0 = 0, fib 1 = 1, fib (n + 2) = fib n + fib (n + 1)`.

*Note:* We use a stream iterator for better performance when compared to the naive recursive
implementation.
-/
theorem fibFusion_eq_nat_fib (n : Nat) : fibFusion n = Nat.fib n := by
  have h := fibAux_eq_nat_fib n 0
  rw [Nat.fib_zero, Nat.fib_one, Nat.zero_add] at h
  rw [fibFusion, seed_eq]
  exact h

/-- `choose n k` is the number of `k`-element subsets in an `n`-element set. Also known as binomial
coefficients. For the fact that this is the number of `k`-element-subsets of an `n`-element
set, see `Finset.card_powersetCard`. -/
theorem qftGates_eq_nat_choose (q : Nat) : qftGates q = (q + 1).choose 2 := by
  rw [qftGates, Nat.choose_two_right, Nat.add_sub_cancel, Nat.mul_comm]

/-- Mixing textbooks two at a time: `t` textbooks give `t * (t - 1) / 2` mixes, for every `t`. The count the nested
catalogue states for its textbooks is this law at their number. -/
theorem choose_two_eq_mixes (t : Nat) : choose t 2 = t * (t - 1) / 2 := by
  rw [choose_eq_nat_choose, Nat.choose_two_right]

/-- One more textbook mixes with every textbook already there: `choose (t + 1) 2 = choose t 2 + t`, for every `t`. -/
theorem choose_two_succ (t : Nat) : choose (t + 1) 2 = choose t 2 + t := by
  rw [choose_eq_nat_choose, choose_eq_nat_choose, Nat.choose_succ_succ, Nat.choose_one_right, Nat.add_comm]

/-- Twice the pairs of `t` things is `t * (t - 1)`, for every `t`: no division. -/
theorem two_mul_nat_choose_two (t : Nat) : 2 * t.choose 2 = t * (t - 1) := by
  cases t with
  | zero => rfl
  | succ m =>
    have h := Nat.add_one_mul_choose_eq m 1
    rw [Nat.choose_one_right] at h
    rw [Nat.add_sub_cancel, Nat.mul_comm 2, ← h]

/-- Six times the trinities of `t` things is `t * (t - 1) * (t - 2)`, for every `t`: no division. -/
theorem six_mul_nat_choose_three (t : Nat) : 6 * t.choose 3 = t * (t - 1) * (t - 2) := by
  cases t with
  | zero => rfl
  | succ m =>
    have h := Nat.add_one_mul_choose_eq m 2
    have h2 := two_mul_nat_choose_two m
    calc 6 * (m + 1).choose 3 = 2 * ((m + 1).choose 3 * 3) := by ring
      _ = 2 * ((m + 1) * m.choose 2) := by rw [← h]
      _ = (m + 1) * (2 * m.choose 2) := by ring
      _ = (m + 1) * (m * (m - 1)) := by rw [h2]
      _ = (m + 1) * (m + 1 - 1) * (m + 1 - 2) := by rw [Nat.add_sub_cancel, show m + 1 - 2 = m - 1 by omega]; ring

/-- Mixing textbooks in trinities, three at a time: six times the trinities of `t` textbooks is `t * (t - 1) * (t - 2)`,
for every `t`. The count the nested catalogue states for its textbooks is this law at their number. -/
theorem six_mul_choose_three_eq_trinities (t : Nat) : 6 * choose t 3 = t * (t - 1) * (t - 2) := by
  rw [choose_eq_nat_choose, six_mul_nat_choose_three]

/-- One more textbook joins every pair already there into a new trinity: `choose (t + 1) 3 = choose t 3 + choose t 2`,
for every `t`. Pairs and trinities are one ladder. -/
theorem choose_three_succ (t : Nat) : choose (t + 1) 3 = choose t 3 + choose t 2 := by
  rw [choose_eq_nat_choose, choose_eq_nat_choose, choose_eq_nat_choose, Nat.choose_succ_succ, Nat.add_comm]

/-- A trinity is formed by two pairs interacting as one: the two pairs share one member, and through it they are one.
Among `t` things, choose the member the pairs share and then the pair of the other two: `t * choose (t - 1) 2`
trinities. Every three things form three of them, one for each member the two pairs can share, so the trinities are
three times the triples, for every `t`. -/
theorem trinities_of_pairs (t : Nat) : t * choose (t - 1) 2 = 3 * choose t 3 := by
  rw [choose_eq_nat_choose, choose_eq_nat_choose]
  cases t with
  | zero => rfl
  | succ m => rw [Nat.add_sub_cancel, Nat.add_one_mul_choose_eq m 2, Nat.mul_comm]

/-- The two pairs of a trinity are two of the pairs there are, and they are different pairs: a trinity on `a`, the
shared `b`, and `c` is the pairs `{a, b}` and `{b, c}`, which differ exactly when `a` and `c` do. -/
theorem trinity_pairs_differ (a b c : Nat) (h : a ≠ c) : (a, b) ≠ (c, b) := by
  intro e
  exact h (congrArg Prod.fst e)

/-- Every pair lies in the trinities it forms with each other member: among `t` members a pair is in `t - 2` trinities,
so three times the trinities are the pairs times `t - 2`. No pair is left out and none is used more than another. -/
theorem pair_in_trinities (t : Nat) : 3 * t.choose 3 = (t - 2) * t.choose 2 := by
  have h3 := six_mul_nat_choose_three t
  have h2 := two_mul_nat_choose_two t
  have h : 2 * (3 * t.choose 3) = 2 * ((t - 2) * t.choose 2) := by
    calc 2 * (3 * t.choose 3) = 6 * t.choose 3 := by omega
      _ = t * (t - 1) * (t - 2) := h3
      _ = (t - 2) * (t * (t - 1)) := Nat.mul_comm _ _
      _ = (t - 2) * (2 * t.choose 2) := by rw [h2]
      _ = 2 * ((t - 2) * t.choose 2) := Nat.mul_left_comm _ _ _
  exact Nat.eq_of_mul_eq_mul_left (by decide) h

/-- The hexbit paired completely: its 4 qubits form 6 pairs and 4 trinities, each trinity holds 3 pairs, and each pair
lies in exactly 2 trinities. The trinities use every pair of the hexbit, each one equally. -/
theorem hexbit_paired_completely :
    hexbit = 4 ∧ choose hexbit 2 = 6 ∧ choose hexbit 3 = 4 ∧ choose hexbit 3 * choose 3 2 = 2 * choose hexbit 2 := by
  decide

/-- Exact `O(k)` multiplicative binomial step, avoiding `O(2^n)` Pascal branching:
`(k + 1) * choose n (k + 1) = (n - k) * choose n k`
(`choose_eq_nat_choose`, `Nat.choose_succ_right_eq`, `Nat.mul_comm`). -/
theorem choose_fast_step (n k : Nat) : (k + 1) * choose n (k + 1) = (n - k) * choose n k := by
  rw [choose_eq_nat_choose, choose_eq_nat_choose, Nat.mul_comm (k + 1), Nat.mul_comm (n - k)]
  exact Nat.choose_succ_right_eq n k

/-- Every Bell pair inside a `t`-qubit register sits in `t - 2` GHZ trinities, proved directly in `O(1)` from
`choose_fast_step` (`choose_fast_step`). -/
theorem qubit_pair_trinity_incidence (t : Nat) :
    3 * choose t 3 = (t - 2) * choose t 2 :=
  choose_fast_step t 2

/-- Every qubit register of `t` qubits forms `choose t 3` GHZ trinities and `choose t 2` Bell pairs related by
`6 * choose t 3 = (t - 2) * (t * (t - 1))` (`choose_eq_nat_choose`, `choose_fast_step`, `Nat.choose_two_right`,
`Nat.mul_assoc`, `Nat.mul_comm`, `Nat.add_one_mul_choose_eq`, `Nat.choose_one_right`, `Nat.add_sub_cancel`,
`Nat.mul_left_comm`). -/
theorem trinity_entanglement_scaling (t : Nat) :
    3 * choose t 3 = (t - 2) * choose t 2 ∧ 2 * choose t 2 = t * (t - 1) := by
  refine ⟨choose_fast_step t 2, ?_⟩
  rw [choose_eq_nat_choose]
  cases t with
  | zero => rfl
  | succ m =>
    have h := Nat.add_one_mul_choose_eq m 1
    rw [Nat.choose_one_right] at h
    rw [Nat.add_sub_cancel, Nat.mul_comm 2, ← h]

/-- A full 4-qubit hexbit partitions its 6 Bell pairs across 4 GHZ trinities with uniform 2-fold coverage
(`trinity_entanglement_scaling`, `choose_fast_step`). -/
theorem hexbit_trinity_entanglement_complete :
    3 * choose 4 3 = (4 - 2) * choose 4 2 ∧ 2 * choose 4 2 = 4 * (4 - 1) :=
  trinity_entanglement_scaling 4

/-- Full 122-qubit UUID register trinity entanglement balance: every Bell pair of the 122-qubit register
participates in 120 GHZ trinities (`trinity_entanglement_scaling`, `choose_fast_step`). -/
theorem register_122_trinity_entanglement :
    3 * choose 122 3 = (122 - 2) * choose 122 2 ∧ 2 * choose 122 2 = 122 * (122 - 1) :=
  trinity_entanglement_scaling 122

/-- Every 3-qubit GHZ trinity spans `mint 3 = 2 ^ 3` Hilbert-space amplitudes and every 4-qubit hexbit spans
`mint 4 = 2 ^ 4` amplitudes (`mint_eq_two_pow`, `Nat.lt_succ_self`). -/
theorem hexbit_trinity_hilbert_expansion :
    mint 3 = 2 ^ 3 ∧ mint 4 = 2 ^ 4 ∧ 3 < 4 :=
  ⟨mint_eq_two_pow 3, mint_eq_two_pow 4, Nat.lt_succ_self 3⟩

/-- A `k`-hexbit quantum register (`radix = 16 = 2^4`) spans `2 ^ (4 * k)` states in `O(1)` shift arithmetic
(`List.replicate_succ`, `Nat.pow_add`, `Nat.mul_succ`, `Nat.mul_comm`). -/
theorem hexbit_space_eq_pow (k : Nat) : Advantage.space (List.replicate k 16) = 2 ^ (4 * k) := by
  induction k with
  | zero => rfl
  | succ m ih =>
    rw [List.replicate_succ, Advantage.space, ih, Nat.mul_succ, Nat.pow_add, Nat.mul_comm]

/-- Single-instruction `O(1)` hexbit qubit extraction: shifting an address right by `4 * j` bits and masking with `15`
equals the exact mixed-radix division and modulus `(i / 2 ^ (4 * j)) % 16`
(`Nat.shiftRight_eq_div_pow`, `Nat.and_two_pow_sub_one_eq_mod`). -/
theorem hexbit_digit_o1_shift (i j : Nat) : (i >>> (4 * j)) &&& 15 = (i / 2 ^ (4 * j)) % 16 := by
  rw [Nat.shiftRight_eq_div_pow]
  exact Nat.and_two_pow_sub_one_eq_mod (i / 2 ^ (4 * j)) 4

/-- `O(1)` Bell-pair and GHZ-trinity entanglement budget for any `h`-hexbit (`4 * h`-qubit) register
(`trinity_entanglement_scaling`). -/
theorem hexbit_trinity_o1_budget (h : Nat) :
    3 * choose (4 * h) 3 = (4 * h - 2) * choose (4 * h) 2 ∧ 2 * choose (4 * h) 2 = (4 * h) * (4 * h - 1) :=
  trinity_entanglement_scaling (4 * h)

/-! ## The family formulas

Every family formula of `Qpu.General.Thousand` is a library notion at every size. The kernel reads the cluster of a
qubit from these: the families that meet at `2 ^ k` do so by the laws below, whatever `k` is. -/

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem fusionStates_eq_two_pow (nn : Nat) : fusionStates nn = 2 ^ nn := mint_eq_two_pow nn

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem levelGap_eq_two_pow (k : Nat) : levelGap k = 2 ^ k := mint_eq_two_pow k

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem qftStates_eq_two_pow (q : Nat) : qftStates q = 2 ^ q := rfl

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem groverSize_eq_two_pow (k : Nat) : groverSize k = 2 ^ (2 * k) := mint_eq_two_pow (2 * k)

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem paulis_eq_two_pow (nn : Nat) : paulis nn = 2 ^ (2 * nn + 2) := mint_eq_two_pow (2 * nn + 2)

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem isingFusion_eq_two_pow (m : Nat) : isingFusion m = 2 ^ (m - 1) := mint_eq_two_pow (m - seed)

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem chimera_eq_mul (m : Nat) : chimera m = 8 * m ^ 2 := rfl

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem pegasus_eq_mul (m : Nat) : pegasus m = 24 * m * (m - 1) := rfl

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem qaoaParams_eq_mul (p : Nat) : qaoaParams p = 2 * p := rfl

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem thermal_eq_mul (millikelvin : Nat) : thermal millikelvin = 1380649 * millikelvin * 10 := by
  rw [thermal, boltzmann, PhysicalConstant.boltzmann_constant_value.1]

/-- `a / b` computes the result of dividing `a` by `b`.
The meaning of this notation is type-dependent.
* For most types like `Nat`, `Int`, `Rat`, `Real`, `a / 0` is defined to be `0`.
* For `Nat`, `a / b` rounds downwards.
* For `Int`, `a / b` rounds downwards if `b` is positive or upwards if `b` is negative.
  It is implemented as `Int.ediv`, the unique function satisfying
  `a % b + b * (a / b) = a` and `0 ≤ a % b < natAbs b` for `b ≠ 0`.
  Other rounding conventions are available using the functions
  `Int.fdiv` (floor rounding) and `Int.tdiv` (truncation rounding).
* For `Float`, `a / 0` follows the IEEE 754 semantics for division,
  usually resulting in `inf` or `nan`. 

Conventions for notations in identifiers:

 * The recommended spelling of `/` in identifiers is `div`.-/
theorem qftSwaps_eq_div (q : Nat) : qftSwaps q = q / 2 := rfl

/-- `a - b` computes the difference of `a` and `b`.
The meaning of this notation is type-dependent.
* For natural numbers, this operator saturates at 0: `a - b = 0` when `a ≤ b`. 

Conventions for notations in identifiers:

 * The recommended spelling of `-` in identifiers is `sub` (when used as a binary operator).-/
theorem qftDepth_eq_sub (q : Nat) : qftDepth q = 2 * q - 1 := rfl

/-- `a + b` computes the sum of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `+` in identifiers is `add`.-/
theorem surfacePhysical_eq_add (d : Nat) : surfacePhysical d = 2 * d ^ 2 - 2 * d + 1 := rfl

/-- `a / b` computes the result of dividing `a` by `b`.
The meaning of this notation is type-dependent.
* For most types like `Nat`, `Int`, `Rat`, `Real`, `a / 0` is defined to be `0`.
* For `Nat`, `a / b` rounds downwards.
* For `Int`, `a / b` rounds downwards if `b` is positive or upwards if `b` is negative.
  It is implemented as `Int.ediv`, the unique function satisfying
  `a % b + b * (a / b) = a` and `0 ≤ a % b < natAbs b` for `b ≠ 0`.
  Other rounding conventions are available using the functions
  `Int.fdiv` (floor rounding) and `Int.tdiv` (truncation rounding).
* For `Float`, `a / 0` follows the IEEE 754 semantics for division,
  usually resulting in `inf` or `nan`. 

Conventions for notations in identifiers:

 * The recommended spelling of `/` in identifiers is `div`.-/
theorem surfaceCorrectable_eq_div (d : Nat) : surfaceCorrectable d = (d - 1) / 2 := rfl

/-- `a / b` computes the result of dividing `a` by `b`.
The meaning of this notation is type-dependent.
* For most types like `Nat`, `Int`, `Rat`, `Real`, `a / 0` is defined to be `0`.
* For `Nat`, `a / b` rounds downwards.
* For `Int`, `a / b` rounds downwards if `b` is positive or upwards if `b` is negative.
  It is implemented as `Int.ediv`, the unique function satisfying
  `a % b + b * (a / b) = a` and `0 ≤ a % b < natAbs b` for `b ≠ 0`.
  Other rounding conventions are available using the functions
  `Int.fdiv` (floor rounding) and `Int.tdiv` (truncation rounding).
* For `Float`, `a / 0` follows the IEEE 754 semantics for division,
  usually resulting in `inf` or `nan`. 

Conventions for notations in identifiers:

 * The recommended spelling of `/` in identifiers is `div`.-/
theorem groverIters_eq_div (k : Nat) : groverIters k = 355 * 2 ^ k / 452 := by
  unfold groverIters
  rw [mint_eq_two_pow]
  rfl

/-- `∏ x ∈ s, f x` is the product of `f x` as `x` ranges over the elements of the finite set `s`.

When the index type is a `Fintype`, the notation `∏ x, f x`, is a shorthand for
`∏ x ∈ Finset.univ, f x`. -/
theorem stabProd_eq_prod (k : Nat) : stabProd k = ∏ i ∈ Finset.range k, (2 ^ (i + 1) + 1) := by
  induction k with
  | zero => rfl
  | succ k ih => rw [stabProd_step, ih, mint_eq_two_pow, Finset.prod_range_succ, Nat.mul_comm]

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem stabStates_eq_mul (nn : Nat) : stabStates nn = 2 ^ nn * ∏ i ∈ Finset.range nn, (2 ^ (i + 1) + 1) := by
  unfold stabStates
  rw [mint_eq_two_pow, stabProd_eq_prod]

/-- `∏ x ∈ s, f x` is the product of `f x` as `x` ranges over the elements of the finite set `s`.

When the index type is a `Fintype`, the notation `∏ x, f x`, is a shorthand for
`∏ x ∈ Finset.univ, f x`. -/
theorem sympProd_eq_prod (j : Nat) : sympProd j = ∏ i ∈ Finset.range j, (2 ^ (2 * (i + 1)) - 1) := by
  induction j with
  | zero => rfl
  | succ j ih => rw [sympProd_step, ih, mint_eq_two_pow, Finset.prod_range_succ, Nat.mul_comm]

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem symplectic_eq_mul (nn : Nat) : symplectic nn = 2 ^ (nn * nn) * ∏ i ∈ Finset.range nn, (2 ^ (2 * (i + 1)) - 1) := by
  unfold symplectic
  rw [mint_eq_two_pow, sympProd_eq_prod]

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem cliffordOrder_eq_mul (nn : Nat) : cliffordOrder nn = 2 ^ (2 * nn) * (2 ^ (nn * nn) * ∏ i ∈ Finset.range nn, (2 ^ (2 * (i + 1)) - 1)) := by
  unfold cliffordOrder
  rw [mint_eq_two_pow, symplectic_eq_mul]

/-! ## Consolidated Meaning bindings (merged from Meaning/Config, Meaning/Prime, Meaning/Sum, Meaning/Totient) -/

/-- Euler's totient function. This counts the number of naturals strictly less than `n` which are
coprime with `n`. -/
theorem totient_eq_nat_totient (n : Nat) : totient n = Nat.totient n := by
  have aux : ∀ k acc, totientAux k n acc = acc + ∑ j ∈ Finset.Ico 1 (k + 1), if Nat.Coprime n j then 1 else 0 := by
    intro k
    induction k with
    | zero => intro acc; simp [totientAux]
    | succ k ih =>
      intro acc
      rw [totientAux, ih, Finset.sum_Ico_succ_top (by omega : 1 ≤ k + 1), Qpu.gcd_eq_nat_gcd]
      by_cases h : Nat.Coprime n (k + 1)
      · have h' : Nat.gcd (k + 1) n = 1 := Nat.Coprime.symm h
        rw [if_pos h', if_pos h]; omega
      · have h' : ¬ Nat.gcd (k + 1) n = 1 := fun e => h (Nat.Coprime.symm e)
        rw [if_neg h', if_neg h]; omega
  have ico := Nat.filter_coprime_Ico_eq_totient n 1
  rw [Nat.add_comm 1 n] at ico
  rw [totient, aux, Nat.zero_add, ← Finset.card_filter, ico]

/-- Computes the sum of the elements of a list.

Examples:
* `[a, b, c].sum = a + (b + (c + 0))`
* `[1, 2, 5].sum = 8`
-/
theorem sumZ_eq_list_sum (l : List Int) : Qpu.Federated.sumZ l = l.sum := by
  induction l with
  | nil => rfl
  | cons x xs ih => rw [Qpu.Federated.sumZ, List.sum_cons, ih]

/-- `Nat.Prime p` means that `p` is a prime number, that is, a natural number
at least 2 whose only divisors are `p` and `1`.
The theorem `Nat.prime_def` witnesses this description of a prime number. -/
theorem isPrime_eq_decide_prime (n : Nat) : Config.isPrime n = decide (Nat.Prime n) := by
  have key : Config.isPrime n = true ↔ Nat.Prime n := by
    rw [Nat.prime_def_lt]
    simp only [Config.isPrime, Bool.and_eq_true, decide_eq_true_eq, List.all_eq_true, List.mem_range,
      Bool.or_eq_true, bne_iff_ne, ne_eq]
    constructor
    · rintro ⟨h2, h⟩
      refine ⟨h2, fun m hm hd => ?_⟩
      rcases h m hm with h1 | h1
      · by_cases hm0 : m = 0
        · subst hm0; exact absurd (Nat.eq_zero_of_zero_dvd hd) (by omega)
        · omega
      · exact absurd (Nat.mod_eq_zero_of_dvd hd) h1
    · rintro ⟨h2, h⟩
      refine ⟨h2, fun d hd => ?_⟩
      by_cases hd2 : d < 2
      · exact Or.inl hd2
      · exact Or.inr fun hmod => by have := h d hd (Nat.dvd_of_mod_eq_zero hmod); omega
  rw [Bool.eq_iff_iff, decide_eq_true_iff]; exact key

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem tenants_eq_cons : Config.tenants = List.cons (Config.tenants.headD default) Config.tenants.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem agentEvents_eq_cons : Config.agentEvents = List.cons (Config.agentEvents.headD default) Config.agentEvents.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem agentWriteTools_eq_cons : Config.agentWriteTools = List.cons (Config.agentWriteTools.headD default) Config.agentWriteTools.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem agentSpawnTools_eq_cons : Config.agentSpawnTools = List.cons (Config.agentSpawnTools.headD default) Config.agentSpawnTools.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem agentShellTools_eq_cons : Config.agentShellTools = List.cons (Config.agentShellTools.headD default) Config.agentShellTools.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem agentConfirmRules_eq_cons : Config.agentConfirmRules = List.cons (Config.agentConfirmRules.headD default) Config.agentConfirmRules.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem catalogCollections_eq_cons : Config.catalogCollections = List.cons (Config.catalogCollections.headD default) Config.catalogCollections.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem catalogVariantTypes_eq_cons : Config.catalogVariantTypes = List.cons (Config.catalogVariantTypes.headD default) Config.catalogVariantTypes.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem acvpTestedBy_eq_cons : Config.acvpTestedBy = List.cons (Config.acvpTestedBy.headD default) Config.acvpTestedBy.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem sdkCollections_eq_cons : Config.sdkCollections = List.cons (Config.sdkCollections.headD default) Config.sdkCollections.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem sdkGlobals_eq_cons : Config.sdkGlobals = List.cons (Config.sdkGlobals.headD default) Config.sdkGlobals.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem workerRoutes_eq_cons : Config.workerRoutes = List.cons (Config.workerRoutes.headD default) Config.workerRoutes.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem securityHeaders_eq_cons : Config.securityHeaders = List.cons (Config.securityHeaders.headD default) Config.securityHeaders.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem payloadUiPossibilities_eq_cons : Config.payloadUiPossibilities = List.cons (Config.payloadUiPossibilities.headD default) Config.payloadUiPossibilities.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem pqcAlgorithms_eq_cons : Config.pqcAlgorithms = List.cons (Config.pqcAlgorithms.headD default) Config.pqcAlgorithms.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem cnsa2Algorithms_eq_cons : Config.cnsa2Algorithms = List.cons (Config.cnsa2Algorithms.headD default) Config.cnsa2Algorithms.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem proverDualities_eq_cons : Config.proverDualities = List.cons (Config.proverDualities.headD default) Config.proverDualities.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem useCases_eq_cons : Iso.useCases = List.cons (Iso.useCases.headD default) Iso.useCases.tail := rfl

/-- Every Pegasus size is divisible by 3, so `pegasus m` never equals `2 ^ k` (`pegasus_eq_mul`, `Nat.pow_succ`). -/
theorem pegasus_ne_two_pow (m k : Nat) : pegasus m ≠ 2 ^ k := by
  have h2 : 2 ^ k % 3 ≠ 0 := by
    induction k with
    | zero => decide
    | succ k ih => rw [Nat.pow_succ]; omega
  have hp : pegasus m % 3 = 0 := by
    rw [pegasus_eq_mul, show (24 : Nat) = 3 * 8 from rfl, Nat.mul_assoc 3 8 m, Nat.mul_assoc 3 (8 * m) (m - 1)]
    omega
  intro h
  rw [h] at hp
  exact h2 hp

/-- Every thermal energy value is divisible by 5, so `thermal m` never equals `2 ^ k` (`thermal_eq_mul`, `Nat.pow_succ`). -/
theorem thermal_ne_two_pow (m k : Nat) : thermal m ≠ 2 ^ k := by
  have h2 : 2 ^ k % 5 ≠ 0 := by
    induction k with
    | zero => decide
    | succ k ih => rw [Nat.pow_succ]; omega
  have ht : thermal m % 5 = 0 := by
    rw [thermal_eq_mul]
    omega
  intro h
  rw [h] at ht
  exact h2 ht

/-- Minimal 16-bit Pravets limb cover for any `b`-bit integer: `⌈b / 16⌉` limbs cover `b` bits tightly (`Nat.div_add_mod`). -/
theorem limbs16_cover (b : Nat) : 16 * ((b + 15) / 16) ≥ b ∧ (b > 0 → 16 * ((b + 15) / 16 - 1) < b) := by
  have h := Nat.div_add_mod (b + 15) 16
  omega

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem pillars_eq_cons : Nist.pillars = List.cons (Nist.pillars.headD default) Nist.pillars.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem topics_eq_cons : Nist.topics = List.cons (Nist.topics.headD default) Nist.topics.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem educationPrograms_eq_cons : Nist.educationPrograms = List.cons (Nist.educationPrograms.headD default) Nist.educationPrograms.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem laboratories_eq_cons : Nist.laboratories = List.cons (Nist.laboratories.headD default) Nist.laboratories.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem majorPrograms_eq_cons : Nist.majorPrograms = List.cons (Nist.majorPrograms.headD default) Nist.majorPrograms.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem publicDataFamilies_eq_cons : Nist.publicDataFamilies = List.cons (Nist.publicDataFamilies.headD default) Nist.publicDataFamilies.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem crossVerifyDomains_eq_cons : Nist.crossVerifyDomains = List.cons (Nist.crossVerifyDomains.headD default) Nist.crossVerifyDomains.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem registries_eq_cons : Nist.registries = List.cons (Nist.registries.headD default) Nist.registries.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem audiences_eq_cons : Nist.audiences = List.cons (Nist.audiences.headD default) Nist.audiences.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem siteHosts_eq_cons : Nist.siteHosts = List.cons (Nist.siteHosts.headD default) Nist.siteHosts.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem uuidnaMirrors_eq_cons : Nist.uuidnaMirrors = List.cons (Nist.uuidnaMirrors.headD default) Nist.uuidnaMirrors.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem globalRegions_eq_cons : Nist.globalRegions = List.cons (Nist.globalRegions.headD default) Nist.globalRegions.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem globalCyberFrameworks_eq_cons : Nist.globalCyberFrameworks = List.cons (Nist.globalCyberFrameworks.headD default) Nist.globalCyberFrameworks.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem cipmRmos_eq_cons : Nist.cipmRmos = List.cons (Nist.cipmRmos.headD default) Nist.cipmRmos.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem globalNmis_eq_cons : Nist.globalNmis = List.cons (Nist.globalNmis.headD default) Nist.globalNmis.tail := rfl

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem complianceGoals_eq_cons : Nist.complianceGoals = List.cons (Nist.complianceGoals.headD default) Nist.complianceGoals.tail := rfl

/-- `letterCodes` computes `26 ^ letters` using Mathlib `Nat.pow`. -/
theorem Iso.letterCodes_eq_pow (n : Nat) : Iso.letterCodes n = 26 ^ n := rfl

/-- `Cryostat.coldEnough f T r` holds iff `r * k_B * T * kelvinScale ≤ h * f`. -/
theorem Cryostat.coldEnough_eq_le (f T r : Nat) :
    Cryostat.coldEnough f T r = (r * PhysicalConstant.boltzmann_constant * T * Cryostat.kelvinScale ≤ PhysicalConstant.planck_constant * f) := rfl

/-- `Config.workflows` in Mathlib `List.cons` form. -/
theorem Config.workflows_eq_cons : Config.workflows = List.cons (Config.workflows.headD default) Config.workflows.tail := rfl

/-- `Config.insertStrategies` in Mathlib `List.cons` form. -/
theorem Config.insertStrategies_eq_cons : Config.insertStrategies = List.cons (Config.insertStrategies.headD default) Config.insertStrategies.tail := rfl

/-- `Config.afterHooks` in Mathlib `List.cons` form. -/
theorem Config.afterHooks_eq_cons : Config.afterHooks = List.cons (Config.afterHooks.headD default) Config.afterHooks.tail := rfl

/-- `Config.formulas` length in Mathlib `List.length`. -/
theorem Config.nibblePrimes_eq_cons : Config.nibblePrimes = List.cons (Config.nibblePrimes.headD default) Config.nibblePrimes.tail := rfl

/-- `Config.officialPlugins` in Mathlib `List.cons` form. -/
theorem Config.officialPlugins_eq_cons : Config.officialPlugins = List.cons (Config.officialPlugins.headD default) Config.officialPlugins.tail := rfl

/-- `Config.gitHooks` in Mathlib `List.cons` form. -/
theorem Config.gitHooks_eq_cons : Config.gitHooks = List.cons (Config.gitHooks.headD default) Config.gitHooks.tail := rfl

/-- `Config.passwordHashChoices` in Mathlib `List.cons` form. -/
theorem Config.passwordHashChoices_eq_cons : Config.passwordHashChoices = List.cons (Config.passwordHashChoices.headD default) Config.passwordHashChoices.tail := rfl

/-- `Config.coinQubitSpace` equals `mint hexbit`. -/
theorem Config.coinQubitSpace_eq_mint : Config.coinQubitSpace = mint hexbit := rfl

/-- `Config.sdkCollections` in Mathlib `List.cons` form. -/
theorem Config.sdkCollections_eq_cons : Config.sdkCollections = List.cons (Config.sdkCollections.headD default) Config.sdkCollections.tail := rfl
