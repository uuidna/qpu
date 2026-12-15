import Qpu.General.Lattice

/-! # Qpu.General.Hybrid
Hybrid storage: KV and R2 cost and speed, and their sums. -/

def kvCost : Nat := coins
def r2Cost : Nat := seed
def hybridCost : Nat := kvCost + r2Cost
def kvSpeed : Nat := rays
def r2Speed : Nat := seed
def hybridSpeed : Nat := kvSpeed + r2Speed
theorem hybrid_cost : coins + seed = n := by rw [coins_two, seed_eq, n_eq]
theorem hybrid_cost_sum : hybridCost = n := by decide
theorem hybrid_speed : rays + seed = mint n := by rw [rays, n_eq, coins_two, seed_eq]; rw [show mint 3 = 8 from rfl]
theorem hybrid : coins + seed = n ∧ rays + seed = mint n ∧ coins = seed + seed := ⟨hybrid_cost, hybrid_speed, coins_two⟩
