import Mathlib.Data.Complex.Basic
import Mathlib.Data.Matrix.Basic
import Mathlib.Data.Fin.VecNotation
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Tactic.LinearCombination
import Mathlib.Tactic.FinCases
import Mathlib.LinearAlgebra.Matrix.Notation

/-! # Qpu.Physics.Teleportation
Quantum teleportation sends one qubit with a shared Bell pair and two classical bits. After Alice's Bell measurement Bob holds
one of four states, each with probability 1/4: the sent qubit a|0⟩ + b|1⟩ with X, Z or both applied. Until the two bits arrive he
cannot tell which, so his state is their average, and that average is the maximally mixed state I/2 whatever a and b are: nothing
of the sent qubit reaches Bob before the bits do, however fast the bits travel.

Sources, as Crossref records them: Bennett et al., "Teleporting an unknown quantum state via dual classical and
Einstein-Podolsky-Rosen channels", Physical Review Letters 70, 1895-1899 (1993), doi:10.1103/PhysRevLett.70.1895; Barrett et al.,
"Deterministic quantum teleportation of atomic qubits", Nature 429, 737-739 (2004), doi:10.1038/nature02608. -/

namespace Teleportation

open Matrix ComplexConjugate

/-- Bob's four states after Alice's Bell measurement, before any correction: the sent qubit, with X, with Z, with X and Z. -/
local notation "bob" a:max b:max => ![![a, b], ![b, a], ![a, -b], ![-b, a]]

/-- No signalling in teleportation: averaged over Alice's four outcomes, each of probability 1/4, Bob's density matrix is I/2 for
every normalised qubit a|0⟩ + b|1⟩, so before the two classical bits arrive Bob holds nothing of it. The proof uses, from Mathlib
and Lean: `Matrix.ext`, `Fin.sum_univ_four`, `Fintype.complete`, `Finset.sum_congr`, `Matrix.one_apply_eq`, `Matrix.one_apply_ne`,
`Matrix.cons_val_fin_one`, `star_neg`, `neg_neg`, `neg_mul`, `mul_neg`, `mul_one`, `one_div`, `zero_add`, `add_neg_cancel`,
`add_neg_cancel_comm`, `MulZeroClass.mul_zero`, `Nat.cast_zero`, `Nat.cast_one`, `Nat.le_refl`, `Nat.le_of_lt`,
`Nat.instAtLeastTwoHAddOfNat`, `Nat.instNeZeroSucc`, `Nat.instCharZero`, `Complex.instCharZero`, `instNeZeroNatHAdd_1`,
`noConfusion_of_Nat`, `AddRightCancelSemigroup.toIsRightCancelAdd`, `Fin.zero_eq_one_iff._simp_1`, `Fin.one_eq_zero_iff._simp_1`,
`OfNat.ofNat_ne_one._simp_1`, `not_false_eq_true`, `eq_self`, `of_eq_true`, `eq_of_heq`, `congr`, `congrArg`, `congrFun'`,
`Eq.symm`, `Eq.trans`, `Mathlib.Tactic.LinearCombination.eq_of_eq`, `Mathlib.Tactic.LinearCombination.eq_rearrange`,
`Mathlib.Tactic.LinearCombination.mul_const_eq`, `Mathlib.Tactic.Ring.of_eq`, `Mathlib.Tactic.Ring.cast_zero`,
`Mathlib.Tactic.Ring.cast_pos`, `Mathlib.Tactic.Ring.Common.add_congr`, `Mathlib.Tactic.Ring.Common.sub_congr`,
`Mathlib.Tactic.Ring.Common.mul_congr`, `Mathlib.Tactic.Ring.Common.div_congr`, `Mathlib.Tactic.Ring.Common.inv_congr`,
`Mathlib.Tactic.Ring.Common.inv_single`, `Mathlib.Tactic.Ring.Common.div_pf`, `Mathlib.Tactic.Ring.Common.sub_pf`,
`Mathlib.Tactic.Ring.Common.atom_pf`, `Mathlib.Tactic.Ring.Common.mul_pf_left`, `Mathlib.Tactic.Ring.Common.mul_pf_right`,
`Mathlib.Tactic.Ring.Common.mul_add`, `Mathlib.Tactic.Ring.Common.add_mul`, `Mathlib.Tactic.Ring.Common.mul_zero`,
`Mathlib.Tactic.Ring.Common.zero_mul`, `Mathlib.Tactic.Ring.Common.neg_zero`, `Mathlib.Tactic.Ring.Common.neg_mul`,
`Mathlib.Tactic.Ring.Common.neg_add`, `Mathlib.Tactic.Ring.Common.add_pf_add_overlap`,
`Mathlib.Tactic.Ring.Common.add_pf_add_overlap_zero`, `Mathlib.Tactic.Ring.Common.add_pf_add_gt`,
`Mathlib.Tactic.Ring.Common.add_pf_add_lt`, `Mathlib.Tactic.Ring.Common.add_pf_add_zero`,
`Mathlib.Tactic.Ring.Common.add_pf_zero_add`, `Mathlib.Tactic.Ring.Common.add_overlap_pf`,
`Mathlib.Tactic.Ring.Common.add_overlap_pf_zero`, `Mathlib.Meta.NormNum.isNat_add`, `Mathlib.Meta.NormNum.isNat_mul`,
`Mathlib.Meta.NormNum.isNat_ofNat`, `Mathlib.Meta.NormNum.isRat_add`, `Mathlib.Meta.NormNum.isRat_neg`,
`Mathlib.Meta.NormNum.isNNRat_mul`, `Mathlib.Meta.NormNum.isNNRat_inv_pos`, `Mathlib.Meta.NormNum.instAtLeastTwo`,
`Mathlib.Meta.NormNum.IsNat.of_raw`, `Mathlib.Meta.NormNum.IsNat.to_raw_eq`, `Mathlib.Meta.NormNum.IsNat.to_isNNRat`,
`Mathlib.Meta.NormNum.IsInt.to_isNat`, `Mathlib.Meta.NormNum.IsRat.of_raw`, `Mathlib.Meta.NormNum.IsRat.to_raw_eq`,
`Mathlib.Meta.NormNum.IsRat.to_isInt`, `Mathlib.Meta.NormNum.IsRat.den_nz`, `Mathlib.Meta.NormNum.IsNNRat.of_raw`,
`Mathlib.Meta.NormNum.IsNNRat.to_raw_eq`, `Mathlib.Meta.NormNum.IsNNRat.to_isRat`, `Mathlib.Meta.NormNum.IsNNRat.den_nz`, `funext` and `Matrix.cons_val'`. -/
theorem no_signalling_without_bits (a b : ℂ) (h : a * conj a + b * conj b = 1) :
    (1 / 4 : ℂ) • ∑ k : Fin 4, vecMulVec ((bob a b) k) (star ((bob a b) k)) = (1 / 2 : ℂ) • (1 : Matrix (Fin 2) (Fin 2) ℂ) := by
  ext i j
  fin_cases i <;> fin_cases j <;>
    simp only [Fin.sum_univ_four, Matrix.smul_apply, Matrix.add_apply, vecMulVec_apply] <;>
    simp <;>
    linear_combination (1 / 2 : ℂ) * h

/-- The four Bell states of Alice's two qubits, unnormalised (each of norm √2), indexed by the two bits she sends:
Φ⁺ = |00⟩ + |11⟩, Ψ⁺ = |01⟩ + |10⟩, Φ⁻ = |00⟩ − |11⟩, Ψ⁻ = |01⟩ − |10⟩. -/
local notation "bell" => (![![![1, 0], ![0, 1]], ![![0, 1], ![1, 0]], ![![1, 0], ![0, -1]], ![![0, 1], ![-1, 0]]] :
  Fin 4 → Fin 2 → Fin 2 → ℂ)

/-- Bob's correction for each pair of bits: nothing, X, Z, and X then Z (the matrix ZX). -/
local notation "correction" => (![1, !![0, 1; 1, 0], !![1, 0; 0, -1], !![1, 0; 0, -1] * !![0, 1; 1, 0]] :
  Fin 4 → Matrix (Fin 2) (Fin 2) ℂ)

/-- The teleportation identity: the sent qubit a|0⟩ + b|1⟩ beside the shared pair Φ⁺ (Alice's half j, Bob's half k) is one half
the sum, over Alice's four Bell outcomes, of that Bell state times Bob's state for it. The proof uses, from Mathlib and Lean:
`add_neg_cancel`, `add_zero`, `zero_add`, `one_mul`, `mul_one`, `neg_neg`, `neg_mul`, `mul_neg`, `neg_zero`, `one_div`,
`MulZeroClass.zero_mul`, `MulZeroClass.mul_zero`, `Finset.sum_congr`, `Fin.sum_univ_four`, `Fintype.complete`, `Matrix.cons_val'`,
`Matrix.cons_val_fin_one`, `Fin.zero_eq_one_iff._simp_1`, `Fin.one_eq_zero_iff._simp_1`, `OfNat.ofNat_ne_one._simp_1`,
`ite_cond_eq_true`, `ite_cond_eq_false`, `instNeZeroNatHAdd_1`, `Nat.instAtLeastTwoHAddOfNat`, `Nat.instNeZeroSucc`,
`Nat.instCharZero`, `Complex.instCharZero`, `Nat.le_refl`, `Nat.le_of_lt`, `noConfusion_of_Nat`, `eq_self`, `of_eq_true`,
`eq_of_heq`, `congr`, `congrArg`, `congrFun`, `congrFun'`, `funext`, `Eq.symm`, `Eq.trans`, `Mathlib.Tactic.Ring.of_eq`,
`Mathlib.Tactic.Ring.cast_pos`, `Mathlib.Tactic.Ring.Common.add_congr`, `Mathlib.Tactic.Ring.Common.mul_congr`,
`Mathlib.Tactic.Ring.Common.inv_congr`, `Mathlib.Tactic.Ring.Common.inv_single`, `Mathlib.Tactic.Ring.Common.atom_pf`,
`Mathlib.Tactic.Ring.Common.mul_pf_right`, `Mathlib.Tactic.Ring.Common.mul_add`, `Mathlib.Tactic.Ring.Common.add_mul`,
`Mathlib.Tactic.Ring.Common.mul_zero`, `Mathlib.Tactic.Ring.Common.zero_mul`, `Mathlib.Tactic.Ring.Common.add_overlap_pf`,
`Mathlib.Tactic.Ring.Common.add_pf_add_overlap`, `Mathlib.Tactic.Ring.Common.add_pf_add_zero`,
`Mathlib.Tactic.Ring.Common.add_pf_zero_add`, `Mathlib.Meta.NormNum.isNat_add`, `Mathlib.Meta.NormNum.isNat_ofNat`,
`Mathlib.Meta.NormNum.isNNRat_mul`, `Mathlib.Meta.NormNum.isNNRat_inv_pos`, `Mathlib.Meta.NormNum.instAtLeastTwo`,
`Mathlib.Meta.NormNum.IsNat.of_raw`, `Mathlib.Meta.NormNum.IsNat.to_raw_eq`, `Mathlib.Meta.NormNum.IsNat.to_isNNRat`,
`Mathlib.Meta.NormNum.IsNNRat.of_raw`, `Mathlib.Meta.NormNum.IsNNRat.den_nz`, `Mathlib.Meta.NormNum.IsNNRat.to_isNat` and
`Mathlib.Meta.NormNum.IsNNRat.to_raw_eq`. -/
theorem decomposition (a b : ℂ) (i j k : Fin 2) :
    ![a, b] i * (if j = k then 1 else 0) = (1 / 2 : ℂ) * ∑ m : Fin 4, bell m i j * (bob a b) m k := by
  fin_cases i <;> fin_cases j <;> fin_cases k <;> simp [Fin.sum_univ_four] <;> ring

/-- Each of Alice's four outcomes occurs with probability 1/4: its amplitude is 1/2 (the norms √2 of the Bell state and of the pair
cancel) and Bob's state for it keeps the norm of the sent qubit. The proof uses, from Mathlib and Lean:
`Fin.sum_univ_two`, `Finset.sum_congr`, `Fintype.complete`, `Matrix.cons_val'`, `Matrix.cons_val_fin_one`, `map_neg`, `neg_neg`,
`neg_mul`, `mul_neg`, `one_div`, `inv_eq_zero._simp_1`, `mul_eq_left₀._simp_1`, `OfNat.ofNat_ne_zero._simp_1`, `Nat.cast_zero`,
`Nat.cast_one`, `RingHom.instRingHomClass`, `RingHomClass.toAddMonoidHomClass`, `Field.isDomain`, `IsDomain.toIsCancelMulZero`,
`IsCancelMulZero.toIsLeftCancelMulZero`, `AddRightCancelSemigroup.toIsRightCancelAdd`, `Complex.instCharZero`,
`instNeZeroNatHAdd_1`, `Nat.instAtLeastTwoHAddOfNat`, `Nat.instNeZeroSucc`, `Nat.le_refl`, `Nat.le_of_lt`, `noConfusion_of_Nat`,
`not_false_eq_true`, `of_eq_true`, `eq_of_heq`, `congr`, `congrArg`, `congrFun'`, `funext`, `Eq.symm`, `Eq.trans`,
`Mathlib.Tactic.LinearCombination.eq_of_eq`, `Mathlib.Tactic.LinearCombination.eq_rearrange`, `Mathlib.Tactic.Ring.of_eq`,
`Mathlib.Tactic.Ring.cast_zero`, `Mathlib.Tactic.Ring.cast_pos`, `Mathlib.Tactic.Ring.Common.add_congr`,
`Mathlib.Tactic.Ring.Common.sub_congr`, `Mathlib.Tactic.Ring.Common.mul_congr`, `Mathlib.Tactic.Ring.Common.sub_pf`,
`Mathlib.Tactic.Ring.Common.atom_pf`, `Mathlib.Tactic.Ring.Common.mul_pf_left`, `Mathlib.Tactic.Ring.Common.mul_pf_right`,
`Mathlib.Tactic.Ring.Common.mul_add`, `Mathlib.Tactic.Ring.Common.add_mul`, `Mathlib.Tactic.Ring.Common.mul_zero`,
`Mathlib.Tactic.Ring.Common.zero_mul`, `Mathlib.Tactic.Ring.Common.neg_zero`, `Mathlib.Tactic.Ring.Common.neg_mul`,
`Mathlib.Tactic.Ring.Common.neg_add`, `Mathlib.Tactic.Ring.Common.add_pf_add_gt`, `Mathlib.Tactic.Ring.Common.add_pf_add_lt`,
`Mathlib.Tactic.Ring.Common.add_pf_add_zero`, `Mathlib.Tactic.Ring.Common.add_pf_zero_add`,
`Mathlib.Tactic.Ring.Common.add_overlap_pf_zero`, `Mathlib.Tactic.Ring.Common.add_pf_add_overlap_zero`,
`Mathlib.Meta.NormNum.isNat_ofNat`, `Mathlib.Meta.NormNum.isNat_mul`, `Mathlib.Meta.NormNum.isInt_neg`,
`Mathlib.Meta.NormNum.isInt_add`, `Mathlib.Meta.NormNum.IsNat.of_raw`, `Mathlib.Meta.NormNum.IsNat.to_raw_eq`,
`Mathlib.Meta.NormNum.IsNat.to_isInt`, `Mathlib.Meta.NormNum.IsInt.of_raw`, `Mathlib.Meta.NormNum.IsInt.to_raw_eq` and
`Mathlib.Meta.NormNum.IsInt.to_isNat`. -/
theorem outcome_probability (a b : ℂ) (h : a * conj a + b * conj b = 1) (m : Fin 4) :
    (1 / 4 : ℂ) * ∑ k : Fin 2, (bob a b) m k * conj ((bob a b) m k) = 1 / 4 := by
  fin_cases m <;> simp [Fin.sum_univ_two] <;> linear_combination h

/-- With the two bits Bob recovers the qubit exactly: for every outcome his correction turns his state into a|0⟩ + b|1⟩. The
proof uses, from Mathlib and Lean: `Matrix.cons_mul`, `Matrix.vecMul_cons`, `Matrix.empty_mul`, `Matrix.neg_cons`, `Matrix.neg_empty`,
`Matrix.tail_cons`, `Matrix.cons_val'`, `Matrix.cons_val_fin_one`, `Matrix.one_apply_eq`, `Matrix.one_apply_ne`, `Fin.sum_univ_two`,
`Finset.sum_congr`, `Fintype.complete`, `Equiv.symm_apply_apply`, `neg_smul`, `one_smul`, `zero_smul`, `neg_neg`, `neg_mul`,
`mul_neg`, `neg_zero`, `one_mul`, `zero_add`, `add_zero`, `MulZeroClass.zero_mul`, `Fin.zero_eq_one_iff._simp_1`,
`Fin.one_eq_zero_iff._simp_1`, `OfNat.ofNat_ne_one._simp_1`, `instNeZeroNatHAdd_1`, `Nat.instAtLeastTwoHAddOfNat`,
`Nat.instNeZeroSucc`, `Nat.instCharZero`, `Nat.le_refl`, `Nat.le_of_lt`, `noConfusion_of_Nat`, `not_false_eq_true`, `eq_self`,
`of_eq_true`, `eq_of_heq`, `congr`, `congrArg`, `congrFun'`, `funext` and `Eq.trans`. -/
theorem recovery (a b : ℂ) (m : Fin 4) : correction m *ᵥ (bob a b) m = ![a, b] := by
  fin_cases m <;> ext k <;> fin_cases k <;> simp [mulVec, dotProduct, Fin.sum_univ_two]

/-- The payload is not at the destination before the bits arrive: no function of Bob's state before the two classical bits returns
the sent qubit, since by `Teleportation.no_signalling_without_bits` that state is I/2 for |0⟩ and for |1⟩ alike, and a function
cannot return both. The proof uses, from Mathlib and Lean: `Teleportation.no_signalling_without_bits`, `map_zero`, `map_one`,
`RingHom.instRingHomClass`, `RingHomClass.toMonoidWithZeroHomClass`, `MonoidWithZeroHomClass.toMonoidHomClass`,
`MonoidWithZeroHomClass.toZeroHomClass`, `MonoidHomClass.toOneHomClass`, `one_ne_zero._simp_1`, `NeZero.charZero_one`,
`Complex.instCharZero`, `Nat.instAtLeastTwoHAddOfNat`, `Nat.instNeZeroSucc`, `zero_add`, `add_zero`, `mul_one`,
`MulZeroClass.mul_zero`, `eq_self`, `of_eq_true`, `congr`, `congrArg`, `congrFun`, `congrFun'`, `Eq.symm` and `Eq.trans`. -/
theorem payload_not_at_destination :
    ¬ ∃ f : Matrix (Fin 2) (Fin 2) ℂ → Fin 2 → ℂ, ∀ a b : ℂ, a * conj a + b * conj b = 1 →
      f ((1 / 4 : ℂ) • ∑ k : Fin 4, vecMulVec ((bob a b) k) (star ((bob a b) k))) = ![a, b] := by
  rintro ⟨f, hf⟩
  have h1 := hf 1 0 (by simp)
  have h2 := hf 0 1 (by simp)
  rw [no_signalling_without_bits 1 0 (by simp)] at h1
  rw [no_signalling_without_bits 0 1 (by simp)] at h2
  have h := congrFun (h1.symm.trans h2) 0
  simp at h

end Teleportation
