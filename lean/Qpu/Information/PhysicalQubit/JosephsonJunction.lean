import Qpu.Physics.PhysicalConstant

/-! # Qpu.Information.PhysicalQubit.JosephsonJunction
---
component: physical qubit: Josephson junction (ISO/IEC 4879:2024 3.3.5; IEC 60050-815)
---
The nonlinear element of every superconducting qubit. With h and e exact (`PhysicalConstant`), the flux quantum Φ₀ = h / 2e
and the Josephson constant K_J = 2e / h are exact rationals, every identity stated cross-multiplied in integers. -/

namespace JosephsonJunction
open PhysicalConstant

def hExp : Nat := scale planck_constant_row
def eExp : Nat := scale elementary_charge_row

/-- the flux quantum Φ₀ = h / 2e, as a fraction: numerator h·10^eExp, denominator 2e·10^hExp (in webers) -/
def phi0Num : Nat := planck_constant * 10 ^ eExp
def phi0Den : Nat := 2 * elementary_charge * 10 ^ hExp

/-- Φ₀ · 2e = h, exactly: the flux quantum is the Planck constant over twice the elementary charge -/
theorem flux_quantum_definition : phi0Num * (2 * elementary_charge) * 10 ^ hExp = planck_constant * phi0Den * 10 ^ eExp := by
  unfold phi0Num phi0Den; decide +kernel

/-- Φ₀ = 2.067 833 848 … × 10⁻¹⁵ Wb: it lies in [2 067 833 848, 2 067 833 849] × 10⁻²⁴ -/
theorem flux_quantum_value :
    magnetic_flux_quantum * phi0Den ≤ phi0Num * 10 ^ scale magnetic_flux_quantum_row ∧
    phi0Num * 10 ^ scale magnetic_flux_quantum_row < (magnetic_flux_quantum + 1) * phi0Den := by
  unfold phi0Num phi0Den; decide +kernel

/-- the Josephson constant K_J = 2e / h = 483 597.848 4 … GHz/V: 2e·10^hExp / (h·10^eExp) in [483 597 848 4, 483 597 848 5] × 10⁻⁴ GHz/V -/
theorem josephson_constant_value :
    josephson_constant * (planck_constant * 10 ^ eExp) * 10 ^ exponent josephson_constant_row ≤
      2 * elementary_charge * 10 ^ hExp * 10 ^ fraction_digits josephson_constant_row ∧
    2 * elementary_charge * 10 ^ hExp * 10 ^ fraction_digits josephson_constant_row <
      (josephson_constant + 1) * (planck_constant * 10 ^ eExp) * 10 ^ exponent josephson_constant_row := by decide +kernel

/-- the Josephson relations are reciprocal: Φ₀ · K_J = 1 -/
theorem flux_quantum_josephson_reciprocal : phi0Num * (2 * elementary_charge * 10 ^ hExp) = phi0Den * (planck_constant * 10 ^ eExp) := by
  unfold phi0Num phi0Den; decide +kernel

end JosephsonJunction

/-- info: 'JosephsonJunction.flux_quantum_definition' does not depend on any axioms -/
#guard_msgs in #print axioms JosephsonJunction.flux_quantum_definition
/-- info: 'JosephsonJunction.flux_quantum_value' does not depend on any axioms -/
#guard_msgs in #print axioms JosephsonJunction.flux_quantum_value
/-- info: 'JosephsonJunction.josephson_constant_value' does not depend on any axioms -/
#guard_msgs in #print axioms JosephsonJunction.josephson_constant_value
/-- info: 'JosephsonJunction.flux_quantum_josephson_reciprocal' does not depend on any axioms -/
#guard_msgs in #print axioms JosephsonJunction.flux_quantum_josephson_reciprocal
