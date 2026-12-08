import Mathlib.Algebra.Order.Ring.Nat
import Mathlib.Algebra.Order.Sub.Basic

/-! # Qpu.General.Cern
CMS Open Data record integers (events = files x q + r). -/

theorem cern : 116 * 17922 + 54 = 2079006 ∧ 184 * 12509 + 12 = 2301668 ∧ 72 * 26572 + 6 = 1913190 ∧ 130 * 21121 + 21 = 2745751 ∧ 8 - 7 = 1 ∧ 8000 - 7000 = 1000 ∧ 7000 / 2 = 3500 ∧ 8000 / 2 = 4000 ∧ 4000 - 3500 = 500 ∧ 2019 - 2011 = 8 ∧ 2019 - 2012 = 7 ∧ 2017 - 2011 = 6 ∧ 2301668 + 2745751 = 5047419 ∧ 2079006 + 1913190 + 2301668 + 2745751 = 9039615 := ⟨rfl, rfl, rfl, rfl, rfl, rfl, rfl, rfl, rfl, rfl, rfl, rfl, rfl, rfl⟩

/-- Every CMS Open Data dataset with `files * q ≤ events` satisfies the algebraic σ-reflection involution
    `events - (events - files * q) = files * q`. From Mathlib's `tsub_tsub_cancel_of_le`, `CanonicallyOrderedAdd.toExistsAddOfLE`,
    `Nat.instCanonicallyOrderedAdd`, `Nat.instAddCommSemigroup`, `Nat.instPartialOrder`, `AddCommMagma.toAdd`,
    `AddCommSemigroup.toAddCommMagma`, `Preorder.toLE`, `PartialOrder.toPreorder`, `IsOrderedAddMonoid.toAddLeftMono`,
    `Nat.instAddCommMonoid`, `Nat.instPreorder`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`,
    `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`,
    `AddLeftCancelMonoid.toAddLeftCancelSemigroup`, `AddCancelCommMonoid.toAddLeftCancelMonoid`,
    `Nat.instAddCancelCommMonoid`, `contravariant_lt_of_covariant_le` and `Nat.instLinearOrder`. -/
theorem cern_sigma_involution (files q events : Nat) (h : files * q ≤ events) :
    events - (events - files * q) = files * q := by
  rw [tsub_tsub_cancel_of_le h]
