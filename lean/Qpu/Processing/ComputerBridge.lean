import Mathlib

/-!
# The computers bridge, proved

The core computes Cirq's gates: powers `Z^t = diag(1, e^{iπt})`, the rotations `R_X`, `R_Y` and `R_Z` as phased powers
(`CirqBridge.shift_phase`), and `CNOT`. Each other machine is read onto them by three identities, stated here over Mathlib's
matrices with every gate written out as its matrix:

* IBM's OpenQASM 2.0 primitive `U(θ,φ,λ)` is `Z^{φ/π} R_Y(θ) Z^{λ/π}` exactly, with no phase left over (`u_exact`);
* the rotation about an axis turned by `φ` in the XY plane, Quantinuum's `U1q(θ,φ)` and IonQ's `gpi2`, is `R_Z(φ) R_X(θ) R_Z(-φ)`
  exactly (`axis_exact`);
* `e^{-iθ ZZ/2}`, Quantinuum's `RZZ(θ)` and the core of IonQ's `ms` and `zz` and Rigetti's `XY`, `ISWAP` and `PSWAP`, is
  `CNOT (1 ⊗ R_Z(θ)) CNOT` exactly (`zz_exact`).
-/

namespace ComputerBridge

open Complex Matrix

/-- IBM's primitive is three of the core's gates: `diag(1, e^{iφ}) R_Y(θ) diag(1, e^{iλ})` is OpenQASM 2.0's `U(θ,φ,λ)`. Uses `Complex.exp_add`, `Complex.ofReal_cos`, `Complex.ofReal_div`, `Complex.ofReal_sin`, `Distrib.rightDistribClass`, `Equiv.symm_apply_apply`, `Fin.sum_univ_two`, `Finset.sum_congr`, `Fintype.complete`, `Mathlib.Meta.NormNum.IsNat.of_raw`, `Mathlib.Meta.NormNum.IsNat.to_raw_eq`, `Mathlib.Meta.NormNum.isNat_mul`, `Mathlib.Tactic.Ring.Common.add_mul`, `Mathlib.Tactic.Ring.Common.add_pf_add_zero`, `Mathlib.Tactic.Ring.Common.atom_pf`, `Mathlib.Tactic.Ring.Common.mul_add`, `Mathlib.Tactic.Ring.Common.mul_congr`, `Mathlib.Tactic.Ring.Common.mul_pf_left`, `Mathlib.Tactic.Ring.Common.mul_pf_right`, `Mathlib.Tactic.Ring.Common.mul_zero`, `Mathlib.Tactic.Ring.Common.zero_mul`, `Mathlib.Tactic.Ring.of_eq`, `Matrix.cons_mul`, `Matrix.cons_val'`, `Matrix.cons_val_fin_one`, `Matrix.empty_mul`, `Matrix.ext`, `Matrix.smul_cons`, `Matrix.smul_empty`, `Matrix.tail_cons`, `Matrix.vecMul_cons`, `MulZeroClass.mul_zero`, `Nat.instAtLeastTwoHAddOfNat`, `add_mul`, `add_zero`, `mul_one`, `neg_inj._simp_1`, `neg_mul`, `one_smul`, `zero_add`, `zero_smul`. -/
theorem u_exact (θ φ l : ℝ) :
    !![1, 0; 0, cexp (φ * I)] * !![(Real.cos (θ / 2) : ℂ), -(Real.sin (θ / 2) : ℂ); (Real.sin (θ / 2) : ℂ), (Real.cos (θ / 2) : ℂ)]
        * !![1, 0; 0, cexp (l * I)]
      = !![(Real.cos (θ / 2) : ℂ), -(cexp (l * I) * (Real.sin (θ / 2) : ℂ));
           cexp (φ * I) * (Real.sin (θ / 2) : ℂ), cexp ((φ + l) * I) * (Real.cos (θ / 2) : ℂ)] := by
  ext i j
  fin_cases i <;> fin_cases j <;> simp [Matrix.mul_apply, Fin.sum_univ_two, add_mul, Complex.exp_add] <;> ring

/-- An axis turned by `φ` is `X` conjugated by a `Z` rotation: `R_Z(φ) R_X(θ) R_Z(-φ)` is the rotation by `θ` about
`cos φ X + sin φ Y`. Uses `AddRightCancelSemigroup.toIsRightCancelAdd`, `Complex.exp_add`, `Complex.exp_zero`, `Complex.instCharZero`, `Complex.ofReal_cos`, `Complex.ofReal_div`, `Complex.ofReal_sin`, `Equiv.symm_apply_apply`, `Fin.sum_univ_two`, `Finset.sum_congr`, `Fintype.complete`, `Mathlib.Meta.NormNum.IsInt.of_raw`, `Mathlib.Meta.NormNum.IsInt.to_isNat`, `Mathlib.Meta.NormNum.IsInt.to_isRat`, `Mathlib.Meta.NormNum.IsInt.to_raw_eq`, `Mathlib.Meta.NormNum.IsNNRat.den_nz`, `Mathlib.Meta.NormNum.IsNNRat.of_raw`, `Mathlib.Meta.NormNum.IsNNRat.to_isNat`, `Mathlib.Meta.NormNum.IsNNRat.to_isRat`, `Mathlib.Meta.NormNum.IsNNRat.to_raw_eq`, `Mathlib.Meta.NormNum.IsNat.of_raw`, `Mathlib.Meta.NormNum.IsNat.to_isInt`, `Mathlib.Meta.NormNum.IsNat.to_isNNRat`, `Mathlib.Meta.NormNum.IsNat.to_raw_eq`, `Mathlib.Meta.NormNum.IsRat.den_nz`, `Mathlib.Meta.NormNum.IsRat.of_raw`, `Mathlib.Meta.NormNum.IsRat.to_isInt`, `Mathlib.Meta.NormNum.IsRat.to_isNNRat`, `Mathlib.Meta.NormNum.IsRat.to_raw_eq`, `Mathlib.Meta.NormNum.instAtLeastTwo`, `Mathlib.Meta.NormNum.isInt_add`, `Mathlib.Meta.NormNum.isInt_neg`, `Mathlib.Meta.NormNum.isNNRat_add`, `Mathlib.Meta.NormNum.isNNRat_inv_pos`, `Mathlib.Meta.NormNum.isNNRat_mul`, `Mathlib.Meta.NormNum.isNat_mul`, `Mathlib.Meta.NormNum.isNat_ofNat`, `Mathlib.Meta.NormNum.isRat_add`, `Mathlib.Meta.NormNum.isRat_mul`, `Mathlib.Meta.NormNum.isRat_neg`, `Mathlib.Tactic.LinearCombination.eq_of_eq`, `Mathlib.Tactic.LinearCombination.eq_rearrange`, `Mathlib.Tactic.LinearCombination.mul_const_eq`, `Mathlib.Tactic.Ring.Common.add_congr`, `Mathlib.Tactic.Ring.Common.add_mul`, `Mathlib.Tactic.Ring.Common.add_overlap_pf`, `Mathlib.Tactic.Ring.Common.add_overlap_pf_zero`, `Mathlib.Tactic.Ring.Common.add_pf_add_gt`, `Mathlib.Tactic.Ring.Common.add_pf_add_lt`, `Mathlib.Tactic.Ring.Common.add_pf_add_overlap`, `Mathlib.Tactic.Ring.Common.add_pf_add_overlap_zero`, `Mathlib.Tactic.Ring.Common.add_pf_add_zero`, `Mathlib.Tactic.Ring.Common.add_pf_zero_add`, `Mathlib.Tactic.Ring.Common.atom_pf`, `Mathlib.Tactic.Ring.Common.div_congr`, `Mathlib.Tactic.Ring.Common.div_pf`, `Mathlib.Tactic.Ring.Common.inv_single`, `Mathlib.Tactic.Ring.Common.mul_add`, `Mathlib.Tactic.Ring.Common.mul_congr`, `Mathlib.Tactic.Ring.Common.mul_pf_left`, `Mathlib.Tactic.Ring.Common.mul_pf_right`, `Mathlib.Tactic.Ring.Common.mul_zero`, `Mathlib.Tactic.Ring.Common.neg_add`, `Mathlib.Tactic.Ring.Common.neg_congr`, `Mathlib.Tactic.Ring.Common.neg_mul`, `Mathlib.Tactic.Ring.Common.neg_zero`, `Mathlib.Tactic.Ring.Common.sub_congr`, `Mathlib.Tactic.Ring.Common.sub_pf`, `Mathlib.Tactic.Ring.Common.zero_mul`, `Mathlib.Tactic.Ring.cast_pos`, `Mathlib.Tactic.Ring.cast_zero`, `Mathlib.Tactic.Ring.of_eq`, `Matrix.cons_mul`, `Matrix.cons_val'`, `Matrix.cons_val_fin_one`, `Matrix.empty_mul`, `Matrix.ext`, `Matrix.smul_cons`, `Matrix.smul_empty`, `Matrix.tail_cons`, `Matrix.vecMul_cons`, `MulZeroClass.mul_zero`, `Nat.cast_one`, `Nat.cast_zero`, `Nat.instAtLeastTwoHAddOfNat`, `add_zero`, `mul_neg`, `neg_inj._simp_1`, `neg_mul`, `zero_add`, `zero_smul`. -/
theorem axis_exact (θ φ : ℝ) :
    !![cexp (-(↑φ / 2 * I)), 0; 0, cexp (↑φ / 2 * I)]
        * !![(Real.cos (θ / 2) : ℂ), -I * (Real.sin (θ / 2) : ℂ); -I * (Real.sin (θ / 2) : ℂ), (Real.cos (θ / 2) : ℂ)]
        * !![cexp (-(-↑φ / 2 * I)), 0; 0, cexp (-↑φ / 2 * I)]
      = !![(Real.cos (θ / 2) : ℂ), -I * cexp (-(↑φ * I)) * (Real.sin (θ / 2) : ℂ);
           -I * cexp (↑φ * I) * (Real.sin (θ / 2) : ℂ), (Real.cos (θ / 2) : ℂ)] := by
  have l00 : cexp (-(↑φ / 2 * I)) * cexp (-(-↑φ / 2 * I)) = 1 := by
    rw [← Complex.exp_add, ← Complex.exp_zero]; congr 1; ring
  have l01 : cexp (-(↑φ / 2 * I)) * cexp (-↑φ / 2 * I) = cexp (-(↑φ * I)) := by
    rw [← Complex.exp_add]; congr 1; ring
  have l10 : cexp (↑φ / 2 * I) * cexp (-(-↑φ / 2 * I)) = cexp (↑φ * I) := by
    rw [← Complex.exp_add]; congr 1; ring
  have l11 : cexp (↑φ / 2 * I) * cexp (-↑φ / 2 * I) = 1 := by
    rw [← Complex.exp_add, ← Complex.exp_zero]; congr 1; ring
  ext i j
  fin_cases i <;> fin_cases j <;> simp [Matrix.mul_apply, Fin.sum_univ_two]
  · linear_combination (Complex.cos (↑θ / 2)) * l00
  · linear_combination (I * Complex.sin (↑θ / 2)) * l01
  · linear_combination (I * Complex.sin (↑θ / 2)) * l10
  · linear_combination (Complex.cos (↑θ / 2)) * l11

/-- The two-qubit `ZZ` rotation is a `Z` rotation between two `CNOT`s: `CNOT (1 ⊗ R_Z(θ)) CNOT` is
`diag(e^{-iθ/2}, e^{iθ/2}, e^{iθ/2}, e^{-iθ/2})`. Uses `Complex.ofReal_div`, `Equiv.symm_apply_apply`, `Fin.sum_univ_four`, `Finset.sum_congr`, `Fintype.complete`, `Matrix.cons_mul`, `Matrix.cons_val'`, `Matrix.cons_val_fin_one`, `Matrix.empty_mul`, `Matrix.ext`, `Matrix.tail_cons`, `Matrix.vecMul_cons`, `MulZeroClass.mul_zero`, `Nat.instAtLeastTwoHAddOfNat`, `add_zero`, `mul_one`, `neg_mul`, `one_smul`, `zero_add`, `zero_smul`. -/
theorem zz_exact (θ : ℝ) :
    !![1, 0, 0, 0; 0, 1, 0, 0; 0, 0, 0, 1; 0, 0, 1, 0]
        * !![cexp (-(θ / 2 : ℝ) * I), 0, 0, 0; 0, cexp ((θ / 2 : ℝ) * I), 0, 0; 0, 0, cexp (-(θ / 2 : ℝ) * I), 0;
             0, 0, 0, cexp ((θ / 2 : ℝ) * I)]
        * !![1, 0, 0, 0; 0, 1, 0, 0; 0, 0, 0, 1; 0, 0, 1, (0 : ℂ)]
      = !![cexp (-(θ / 2 : ℝ) * I), 0, 0, 0; 0, cexp ((θ / 2 : ℝ) * I), 0, 0; 0, 0, cexp ((θ / 2 : ℝ) * I), 0;
           0, 0, 0, cexp (-(θ / 2 : ℝ) * I)] := by
  ext i j
  fin_cases i <;> fin_cases j <;> simp [Matrix.mul_apply, Fin.sum_univ_four]

end ComputerBridge
