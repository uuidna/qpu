/-! # Qpu.Physics.PhysicalConstant
---
component: physical constant (SI 2019, ISO 80000-1)
source: NIST CODATA 2022, https://physics.nist.gov/cuu/Constants/Table/allascii.txt
sha256: 77fb90e66c40db3e6eb16630bc9c88e4c7c8beddbe5e71be406f2f26e3f67e67
bytes: 40801
rows: 62 Boltzmann constant, 132 elementary charge, 178 Josephson constant, 205 mag. flux quantum,
  264 Newtonian constant of gravitation, 271 Planck constant, 330 speed of light in vacuum
pin: vectors/nist/acvp.json CODATA-2022-allascii, checked by attest { op: vectors }
---
CERN CNGS to Gran Sasso, measured against ``PhysicalConstant.speed_of_light_in_vacuum``:
OPERA, arXiv:1109.4897v4, doi:10.1007/JHEP10(2012)093.
ICARUS, arXiv:1203.3433, doi:10.1016/j.physletb.2012.05.033.

Decided by the kernel: ``JosephsonJunction.flux_quantum_definition``, ``JosephsonJunction.flux_quantum_value``,
``JosephsonJunction.josephson_constant_value``, ``JosephsonJunction.flux_quantum_josephson_reciprocal``, ``Transmon.sycamore``,
``Cryostat.qubit_cold_at_ten_millikelvin``, ``Cryostat.qubit_cold_below``, ``Cryostat.qubit_hot_at_room_temperature``,
``Cryostat.not_cold_at_room``, ``Coil.periodic``. -/

namespace PhysicalConstant

def boltzmann_constant_row : String :=
  "Boltzmann constant                                          1.380 649 e-23           (exact)                  J K^-1"
def elementary_charge_row : String :=
  "elementary charge                                           1.602 176 634 e-19       (exact)                  C"
def josephson_constant_row : String :=
  "Josephson constant                                          483 597.848 4... e9      (exact)                  Hz V^-1"
def magnetic_flux_quantum_row : String :=
  "mag. flux quantum                                           2.067 833 848... e-15    (exact)                  Wb"
def newtonian_constant_of_gravitation_row : String :=
  "Newtonian constant of gravitation                           6.674 30 e-11            0.000 15 e-11            m^3 kg^-1 s^-2"
def planck_constant_row : String :=
  "Planck constant                                             6.626 070 15 e-34        (exact)                  J Hz^-1"
def speed_of_light_in_vacuum_row : String :=
  "speed of light in vacuum                                    299 792 458              (exact)                  m s^-1"

/-- the row's UTF-8 bytes (ISO/IEC 10646; the table is ASCII), read without `Classical.choice` -/
def bytes (row : String) : List UInt8 := row.toUTF8.data.toList
def isDigit (b : UInt8) : Bool := '0'.toUInt8 ≤ b && b ≤ '9'.toUInt8
def digits (bs : List UInt8) : Nat :=
  bs.foldl (fun n b => if isDigit b then 10 * n + (b - '0'.toUInt8).toNat else n) 0
def value (row : String) : List UInt8 := ((bytes row).drop 60).takeWhile (· != '('.toUInt8)
def significand (row : String) : List UInt8 := (value row).takeWhile (· != 'e'.toUInt8)
def mantissa (row : String) : Nat := digits (significand row)
def fraction_digits (row : String) : Nat := (((significand row).dropWhile (· != '.'.toUInt8)).filter isDigit).length
def exponent (row : String) : Nat :=
  digits ((((value row).dropWhile (· != 'e'.toUInt8)).drop 1).takeWhile (· != ' '.toUInt8))
def scale (row : String) : Nat := fraction_digits row + exponent row
def uncertainty (row : String) : Nat :=
  digits ((((bytes row).drop 85).takeWhile (· != '('.toUInt8)).takeWhile (· != 'e'.toUInt8))

def boltzmann_constant : Nat := mantissa boltzmann_constant_row
def elementary_charge : Nat := mantissa elementary_charge_row
def planck_constant : Nat := mantissa planck_constant_row
def speed_of_light_in_vacuum : Nat := mantissa speed_of_light_in_vacuum_row
def josephson_constant : Nat := mantissa josephson_constant_row
def magnetic_flux_quantum : Nat := mantissa magnetic_flux_quantum_row
def newtonian_constant_of_gravitation : Nat := mantissa newtonian_constant_of_gravitation_row
def newtonian_constant_of_gravitation_uncertainty : Nat := uncertainty newtonian_constant_of_gravitation_row

/-- SI prefixes, https://www.nist.gov/pml/owm/metric-si-prefixes: micro 10⁻⁶, mega 10⁶, atto 10⁻¹⁸ -/
def micro : Nat := 6
def mega : Nat := 6
def atto : Nat := 18

theorem boltzmann_constant_value : boltzmann_constant = 1380649 ∧ scale boltzmann_constant_row = 29 := by decide +kernel
theorem elementary_charge_value : elementary_charge = 1602176634 ∧ scale elementary_charge_row = 28 := by decide +kernel
theorem planck_constant_value : planck_constant = 662607015 ∧ scale planck_constant_row = 42 := by decide +kernel
theorem speed_of_light_in_vacuum_value : speed_of_light_in_vacuum = 299792458 ∧ scale speed_of_light_in_vacuum_row = 0 := by
  decide +kernel
theorem magnetic_flux_quantum_value : magnetic_flux_quantum = 2067833848 ∧ scale magnetic_flux_quantum_row = 24 := by
  decide +kernel
theorem newtonian_constant_of_gravitation_value : newtonian_constant_of_gravitation = 667430 ∧
    newtonian_constant_of_gravitation_uncertainty = 15 ∧ scale newtonian_constant_of_gravitation_row = 16 ∧
    uncertainty planck_constant_row = 0 := by decide +kernel
theorem josephson_constant_value : josephson_constant = 4835978484 ∧ fraction_digits josephson_constant_row = 4 ∧
    exponent josephson_constant_row = 9 := by decide +kernel

end PhysicalConstant

/-- info: 'PhysicalConstant.boltzmann_constant_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.boltzmann_constant_value
/-- info: 'PhysicalConstant.elementary_charge_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.elementary_charge_value
/-- info: 'PhysicalConstant.planck_constant_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.planck_constant_value
/-- info: 'PhysicalConstant.speed_of_light_in_vacuum_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.speed_of_light_in_vacuum_value
/-- info: 'PhysicalConstant.magnetic_flux_quantum_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.magnetic_flux_quantum_value
/-- info: 'PhysicalConstant.newtonian_constant_of_gravitation_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.newtonian_constant_of_gravitation_value
/-- info: 'PhysicalConstant.josephson_constant_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.josephson_constant_value
