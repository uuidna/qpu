/-! # Qpu.Physics.PhysicalConstant
---
component: physical constant (SI 2019, ISO 80000-1)
---
The defining constants the hardware reads, exact since the 2019 SI, each an integer mantissa: h = hNum × 10⁻⁴² J s,
e = eNum × 10⁻²⁸ C, k_B = kNum × 10⁻²⁹ J/K, c in m/s, and ΔνCs in Hz, the caesium-133 hyperfine transition whose periods define the
SI second. Every module states its identities cross-multiplied in integers.

NIST, CODATA 2022 adjustment, https://physics.nist.gov/cuu/Constants/Table/allascii.txt, read 2026-12-02, rows as written:

    Boltzmann constant                          1.380 649 e-23     (exact)   J K^-1
    elementary charge                           1.602 176 634 e-19 (exact)   C
    hyperfine transition frequency of Cs-133    9 192 631 770      (exact)   Hz
    Planck constant                             6.626 070 15 e-34  (exact)   J Hz^-1
    speed of light in vacuum                    299 792 458        (exact)   m s^-1

Each row is `kNum`, `eNum`, `deltaNuCs`, `hNum` and `c` below, digit for digit.

CERN, the CNGS neutrino beam to Gran Sasso, measured against `c` (records as arXiv and the journals give them):
OPERA, arXiv:1109.4897v4, doi:10.1007/JHEP10(2012)093: early arrival (6.5 ± 7.4 stat +8.3 −8.0 sys) ns over about 730 km,
(v − c)/c = (2.7 ± 3.1 stat +3.4 −3.3 sys) × 10⁻⁶, which is within its uncertainty of zero.
ICARUS, arXiv:1203.3433, doi:10.1016/j.physletb.2012.05.033: 7 events, arrival compatible with the speed of light.
Neither measures a speed above `c`. -/

namespace PhysicalConstant
def hNum : Nat := 662607015
def eNum : Nat := 1602176634
def kNum : Nat := 1380649
def c : Nat := 299792458
def deltaNuCs : Nat := 9192631770
end PhysicalConstant
