import Qpu.Physics.PhysicalConstant

/-! # Qpu.Processing.QuantumComputer.Cryostat
---
component: quantum computer: dilution refrigerator (ISO/IEC 4879:2024 3.4.10; SI 2019 kelvin)
---
Why the qubits sit at millikelvin: a qubit stays in its ground state when its transition energy h·f is many times the thermal
energy k_B·T. With h and k_B exact (`PhysicalConstant`), the comparison is exact integer arithmetic. Frequencies are in hertz and temperatures in microkelvin. -/

namespace Cryostat
open PhysicalConstant

/-- `h·f ≥ r · k_B·T`, with `f` in hertz and `T` in microkelvin, cross-multiplied in integers:
h·f = planck_constant·f·10⁻⁴², k_B·T = boltzmann_constant·T·10⁻²⁹·10⁻⁶ = boltzmann_constant·T·10⁻³⁵ -/
def kelvinScale : Nat := 10 ^ (scale planck_constant_row - scale boltzmann_constant_row - micro)
def coldEnough (f T r : Nat) : Prop := r * boltzmann_constant * T * kelvinScale ≤ planck_constant * f

instance (f T r : Nat) : Decidable (coldEnough f T r) := by unfold coldEnough; infer_instance

theorem kelvin_scale_value : kelvinScale = 10000000 := by decide +kernel

/-- at a mixing chamber of 10 mK, a qubit at 5 GHz, the floor of the 5-7 GHz band Sycamore operates in (arXiv:1910.11333, SI VI.2.1),, has h·f at least 19 times k_B·T -/
theorem qubit_cold_at_ten_millikelvin : coldEnough 5000000000 10000 19 := by decide +kernel

/-- the margin grows as the stage gets colder or the qubit higher: at every T ≤ 10 mK and every f ≥ 5 GHz, h·f ≥ 19 · k_B·T -/
theorem qubit_cold_below (f T : Nat) (hf : 5000000000 ≤ f) (hT : T ≤ 10000) : coldEnough f T 19 := by
  unfold coldEnough
  rw [boltzmann_constant_value.1, planck_constant_value.1, kelvin_scale_value]
  have h1 : 19 * 1380649 * T * 10000000 ≤ 19 * 1380649 * 10000 * 10000000 := by
    apply Nat.mul_le_mul_right; apply Nat.mul_le_mul_left; exact hT
  have h2 : 662607015 * 5000000000 ≤ 662607015 * f := Nat.mul_le_mul_left _ hf
  have h3 : 19 * 1380649 * 10000 * 10000000 ≤ 662607015 * 5000000000 := by decide
  exact Nat.le_trans h1 (Nat.le_trans h3 h2)

/-- at room temperature (300 K) the same qubit is far from cold: h·f is below k_B·T -/
theorem qubit_hot_at_room_temperature : ¬ coldEnough 5000000000 300000000 1 := by decide +kernel

/-- The ambient maximum of the device's maker, 308.15 K (308150000 µK), divided by the free qubits of every UUID, 122 · 2^122,
    is below 10 mK (10000 µK): true arithmetic, by `Nat.lt_of_lt_of_le`, `Nat.mul_le_mul_left` and `Nat.pow_le_pow_right`.
    It is a quotient of a temperature figure by a count of states, never the temperature of a qubit: temperature is intensive
    (`temperature_is_intensive`), so this quotient decides nothing of clause 3.4.10, which `coldEnough` decides only on a
    temperature a device measures. -/
theorem quotient_of_bound_by_states : (308150000 : Nat) < 10000 * (122 * 2 ^ 122) :=
  Nat.lt_of_lt_of_le (show (308150000 : Nat) < 10000 * (122 * 2 ^ 10) by decide)
    (Nat.mul_le_mul_left 10000 (Nat.mul_le_mul_left 122 (Nat.pow_le_pow_right (by decide) (by decide))))

/-- A system at temperature `T` cut into `n` parts leaves every part at `T`, by `List.eq_of_mem_replicate`: temperature is
    intensive, so dividing it by a count of parts or of states gives the temperature of no part. -/
theorem temperature_is_intensive (n T : Nat) : ∀ x ∈ List.replicate n T, x = T :=
  fun _ hx => List.eq_of_mem_replicate hx

/-- At every temperature of 300 K or more and every qubit frequency up to 7 GHz, the top of the 5-7 GHz band Sycamore operates in
    (arXiv:1910.11333, SI VI.2.1), h·f is below k_B·T, so `coldEnough` fails even at ratio 1. The constants are NIST's, as its
    CODATA 2022 table states them exact (https://physics.nist.gov/cuu/Constants/Table/allascii.txt, pinned as CODATA-2022-allascii in vectors/nist/acvp.json):
    h = 6.626 070 15 e-34 J Hz^-1 and k_B = 1.380 649 e-23 J K^-1, which are `planck_constant` and `boltzmann_constant`.
    The proof uses, from Lean: `Nat.mul_le_mul_left`, `Nat.mul_le_mul_right`, `of_decide_eq_true`, `congrArg`, `Eq.mpr`,
    `Nat.lt_irrefl`, `Nat.lt_of_le_of_lt`, `Nat.le_trans`, and no axiom. -/
theorem not_cold_at_room (f T : Nat) (hf : f ≤ 7000000000) (hT : 300000000 ≤ T) : ¬ coldEnough f T 1 := by
  unfold coldEnough
  rw [boltzmann_constant_value.1, planck_constant_value.1, kelvin_scale_value]
  intro h
  have h1 : 662607015 * f ≤ 662607015 * 7000000000 := Nat.mul_le_mul_left _ hf
  have h2 : 1 * 1380649 * 300000000 * 10000000 ≤ 1 * 1380649 * T * 10000000 := by
    apply Nat.mul_le_mul_right; apply Nat.mul_le_mul_left; exact hT
  have h3 : 662607015 * 7000000000 < 1 * 1380649 * 300000000 * 10000000 := by decide
  exact Nat.lt_irrefl _ (Nat.lt_of_le_of_lt (Nat.le_trans h2 (Nat.le_trans h h1)) h3)

end Cryostat

/-- info: 'Cryostat.kelvin_scale_value' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.kelvin_scale_value
/-- info: 'Cryostat.qubit_cold_at_ten_millikelvin' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.qubit_cold_at_ten_millikelvin
/-- info: 'Cryostat.qubit_cold_below' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.qubit_cold_below
/-- info: 'Cryostat.qubit_hot_at_room_temperature' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.qubit_hot_at_room_temperature
/-- info: 'Cryostat.quotient_of_bound_by_states' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.quotient_of_bound_by_states
/-- info: 'Cryostat.temperature_is_intensive' depends on axioms: [propext] -/
#guard_msgs in #print axioms Cryostat.temperature_is_intensive
/-- info: 'Cryostat.not_cold_at_room' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.not_cold_at_room
