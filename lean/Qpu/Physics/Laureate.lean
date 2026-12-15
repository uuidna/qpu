/-! # Qpu.Physics.Laureate
---
component: prize record, the naming source the author puts first
source: https://api.nobelprize.org/2.1/nobelPrizes?nobelPrizeCategory=phy&limit=200
data source: api.nobelprize.org, cited as its terms encourage; CC0, no key, one fetch, never polled
sha256: 160c6be3f27dd1fb7bcf81a6442f12998859d58ba513c153635fd6dd6ac45528
bytes: 163882
retrieved: 2026-12-12
holds: 126 physics prizes, 1901 to 2026, naming 230 laureates
records: 1918 17342..18243, 1945 41404..42226, 1973 75977..77950, 1985 96015..96794,
  2022 155056..157051, 2025 160331..162183; each record's `"awardYear"` slice at its first byte
slices: `"knownName"` at 17759 Planck, 41821 Pauli, 77344 Josephson, 96434 von Klitzing,
  155478 Aspect, 156003 Clauser, 156531 Zeilinger, 160753 Clarke, 161226 Devoret, 161711 Martinis
pin: vectors/nist/acvp.json nobel-2.1-physics, checked by attest { op: vectors }
---
Every `def` below is a byte-identical slice of the pinned response and every theorem is decided over its
UTF-8 bytes. A laureate slice runs from its `"knownName"` to the end of its English `"motivation"`, so the
name and the work it was awarded for are one slice; the record's span holds that slice and the
`"awardYear"` beside it, which is what joins a name to a year.

The names these rows authorise, each with the work as its row states it, and the theorem that takes it:
1918 Planck, "his discovery of energy quanta": ``PhysicalConstant.planck_constant_value``.
1945 Pauli, "the Exclusion Principle, also called the Pauli Principle": ``QuantumGate.paulis_unitary``.
1973 Josephson, "those phenomena which are generally known as the Josephson effects":
``PhysicalConstant.josephson_constant_value``, ``JosephsonJunction.flux_quantum_value``.
1985 von Klitzing, "the quantized Hall effect": no theorem of the tree takes it yet.
2022 Aspect, Clauser and Zeilinger, "experiments with entangled photons, establishing the violation of
Bell inequalities and  pioneering quantum information science": ``QuantumEntanglement.bell_state``.
2025 Clarke, Devoret and Martinis, "the discovery of macroscopic quantum mechanical tunnelling and energy
quantisation in an electric circuit": ``Transmon.sycamore``, ``JosephsonJunction.flux_quantum_definition``.

``Laureate.bell_named_but_not_a_laureate`` decides the case the source itself parts: the 2022 row names the
Bell inequalities as the work and names no laureate Bell. The work's name is in the rows; the person is not.

The reach of these rows over the tree's own names, measured over the whole pinned response, 230 laureate
names against every theorem name the index holds, and reported from that pin, not asserted here. Of the 377
textbook base names, 39 carry a person's name and these rows reach no one they name: Shor (5 names), Grover (2),
Hadamard (2), Steane (2), Reed (2), Euler (2), Clay (3), Knill (2), Hamming, Golay, Bose, Chaudhuri,
Hocquenghem, Muller, Solomon, Pascal, Gauss, Fermat, Fibonacci, Ising, Hartree, Fock, Tsirelson, Trotter,
Holevo, Gottesman, Eastin, Solovay, Kitaev, Deutsch, Jozsa, Bernstein, Vazirani, Simon, Rivest, Shamir,
Adleman, Queneau, Adler. Seven of the 377 are named for what NIST publishes instead: textbook_codata_g_ppb,
textbook_beacon_period, textbook_sha256_fips_180_4, textbook_sha3_fips_202, textbook_ml_dsa_fips_204,
textbook_pqc_standards_three, textbook_precommitment_is_sha512. Of the namespaced theorem names the rows
reach Josephson (5 names), Pauli (5), Planck (2) and, through the particle class, Fermi (4), and reach none
of Hilbert (8), Clifford (3), Galois, Boltzmann, Newton, Bell or Ramsey. Three names the rows do hold are a
different person and authorise nothing: Clifford G. Shull (1994) is not the Clifford of the algebra, Simon
van der Meer (1984) is not the Simon of the algorithm, and Norman F. Ramsey (1989) is not the Ramsey of
``ramsey_three_three``. The pinned query is the physics category alone, so a name these rows do not reach is
a question about where that thing is defined, and the rows reach four names the tree has yet to take: von
Klitzing, and Clarke, Devoret and Martinis. -/

namespace Laureate

/-- a slice's UTF-8 bytes (ISO/IEC 10646; every slice below is ASCII), read without `Classical.choice` -/
def bytes (slice : String) : List UInt8 := slice.toUTF8.data.toList
def quote : UInt8 := '"'.toUInt8
def space : UInt8 := ' '.toUInt8
def isDigit (b : UInt8) : Bool := '0'.toUInt8 ≤ b && b ≤ '9'.toUInt8
def digits (bs : List UInt8) : Nat :=
  bs.foldl (fun n b => if isDigit b then 10 * n + (b - '0'.toUInt8).toNat else n) 0
/-- the bytes after the first occurrence of `marker`, and none when the slice does not hold it -/
def after (marker : List UInt8) : List UInt8 → List UInt8
  | [] => []
  | b :: bs => if marker.isPrefixOf (b :: bs) then (b :: bs).drop marker.length else after marker bs
/-- whether `needle` occurs in `hay` -/
def holds (needle : List UInt8) : List UInt8 → Bool
  | [] => needle.isEmpty
  | b :: bs => needle.isPrefixOf (b :: bs) || holds needle bs
/-- a field's value: the bytes from its marker to the closing quote -/
def field (marker slice : String) : List UInt8 := (after (bytes marker) (bytes slice)).takeWhile (· != quote)
def year (slice : String) : Nat := digits (field "\"awardYear\":\"" slice)
def knownName (slice : String) : List UInt8 := field "\"knownName\":{\"en\":\"" slice
def portion (slice : String) : List UInt8 := field "\"portion\":\"" slice
def sortOrder (slice : String) : Nat := digits (field "\"sortOrder\":\"" slice)
def work (slice : String) : List UInt8 := field "\"motivation\":{\"en\":\"" slice
/-- the word a theorem takes its name from: the last word of the laureate's known name -/
def surname (slice : String) : List UInt8 := ((knownName slice).reverse.takeWhile (· != space)).reverse
/-- strictly ascending, decided by one comparison per step -/
def ascending : List Nat → Bool
  | [] => true
  | [_] => true
  | a :: b :: rest => decide (a < b) && ascending (b :: rest)

def year_1918 : String := "\"awardYear\":\"1918\""
def year_1945 : String := "\"awardYear\":\"1945\""
def year_1973 : String := "\"awardYear\":\"1973\""
def year_1985 : String := "\"awardYear\":\"1985\""
def year_2022 : String := "\"awardYear\":\"2022\""
def year_2025 : String := "\"awardYear\":\"2025\""

def planck : String :=
  "\"knownName\":{\"en\":\"Max Planck\"},\"fullName\":{\"en\":\"Max Karl Ernst Ludwig Planck\"},\"portion\":\"1\",\"sortOrder\":\"1\",\"motivation\":{\"en\":\"in recognition of the services he rendered to the advancement of Physics by his discovery of energy quanta\""
def pauli : String :=
  "\"knownName\":{\"en\":\"Wolfgang Pauli\"},\"fullName\":{\"en\":\"Wolfgang Pauli\"},\"portion\":\"1\",\"sortOrder\":\"1\",\"motivation\":{\"en\":\"for the discovery of the Exclusion Principle, also called the Pauli Principle\""
def josephson : String :=
  "\"knownName\":{\"en\":\"Brian D. Josephson\"},\"fullName\":{\"en\":\"Brian David Josephson\"},\"portion\":\"1/2\",\"sortOrder\":\"3\",\"motivation\":{\"en\":\"for his theoretical predictions of the properties of a supercurrent through a tunnel barrier, in particular those phenomena which are generally known as the Josephson effects\""
def von_klitzing : String :=
  "\"knownName\":{\"en\":\"Klaus von Klitzing\"},\"fullName\":{\"en\":\"Klaus von Klitzing\"},\"portion\":\"1\",\"sortOrder\":\"1\",\"motivation\":{\"en\":\"for the discovery of the quantized Hall effect\""
def aspect : String :=
  "\"knownName\":{\"en\":\"Alain Aspect\"},\"fullName\":{\"en\":\"Alain Aspect\"},\"portion\":\"1/3\",\"sortOrder\":\"1\",\"motivation\":{\"en\":\"for experiments with entangled photons, establishing the violation of Bell inequalities and  pioneering quantum information science\""
def clauser : String :=
  "\"knownName\":{\"en\":\"John Clauser\"},\"fullName\":{\"en\":\"John F. Clauser\"},\"portion\":\"1/3\",\"sortOrder\":\"2\",\"motivation\":{\"en\":\"for experiments with entangled photons, establishing the violation of Bell inequalities and  pioneering quantum information science\""
def zeilinger : String :=
  "\"knownName\":{\"en\":\"Anton Zeilinger\"},\"fullName\":{\"en\":\"Anton Zeilinger\"},\"portion\":\"1/3\",\"sortOrder\":\"3\",\"motivation\":{\"en\":\"for experiments with entangled photons, establishing the violation of Bell inequalities and  pioneering quantum information science\""
def clarke : String :=
  "\"knownName\":{\"en\":\"John Clarke\"},\"fullName\":{\"en\":\"John Clarke\"},\"portion\":\"1/3\",\"sortOrder\":\"1\",\"motivation\":{\"en\":\"for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit\""
def devoret : String :=
  "\"knownName\":{\"en\":\"Michel H. Devoret\"},\"fullName\":{\"en\":\"Michel H. Devoret\"},\"portion\":\"1/3\",\"sortOrder\":\"2\",\"motivation\":{\"en\":\"for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit\""
def martinis : String :=
  "\"knownName\":{\"en\":\"John M. Martinis\"},\"fullName\":{\"en\":\"John M. Martinis\"},\"portion\":\"1/3\",\"sortOrder\":\"3\",\"motivation\":{\"en\":\"for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit\""

/-- the years of the pinned records, read from their `"awardYear"` slices -/
def years : List Nat :=
  [year year_1918, year year_1945, year year_1973, year year_1985, year year_2022, year year_2025]
/-- the surnames these rows authorise, in the order their records stand in the response -/
def named : List (List UInt8) :=
  [surname planck, surname pauli, surname josephson, surname von_klitzing, surname aspect, surname clauser,
    surname zeilinger, surname clarke, surname devoret, surname martinis]
/-- names the tree takes from elsewhere, tested against the rows above -/
def elsewhere : List (List UInt8) :=
  [bytes "Shor", bytes "Grover", bytes "Hadamard", bytes "Steane", bytes "Reed", bytes "Hamming",
    bytes "Golay", bytes "Clay", bytes "Euler", bytes "Gauss", bytes "Hilbert", bytes "Clifford",
    bytes "Boltzmann"]

theorem planck_names_the_quantum : year year_1918 = 1918 ∧ surname planck = bytes "Planck" ∧
    holds (bytes "his discovery of energy quanta") (work planck) := by decide +kernel
theorem pauli_names_the_principle : year year_1945 = 1945 ∧ surname pauli = bytes "Pauli" ∧
    holds (bytes "also called the Pauli Principle") (work pauli) := by decide +kernel
theorem josephson_names_the_effects : year year_1973 = 1973 ∧ surname josephson = bytes "Josephson" ∧
    sortOrder josephson = 3 ∧ portion josephson = bytes "1/2" ∧
    holds (bytes "generally known as the Josephson effects") (work josephson) := by decide +kernel
theorem klitzing_names_the_quantized_hall : year year_1985 = 1985 ∧
    knownName von_klitzing = bytes "Klaus von Klitzing" ∧ surname von_klitzing = bytes "Klitzing" ∧
    holds (bytes "the quantized Hall effect") (work von_klitzing) := by decide +kernel
theorem entangled_photons_shared : year year_2022 = 2022 ∧
    [surname aspect, surname clauser, surname zeilinger] = [bytes "Aspect", bytes "Clauser", bytes "Zeilinger"] ∧
    work aspect = work clauser ∧ work clauser = work zeilinger ∧
    holds (bytes "pioneering quantum information science") (work aspect) := by decide +kernel
theorem bell_named_but_not_a_laureate : holds (bytes "violation of Bell inequalities") (work aspect) ∧
    holds (bytes "Bell") (knownName aspect) = false ∧ holds (bytes "Bell") (knownName clauser) = false ∧
    holds (bytes "Bell") (knownName zeilinger) = false := by decide +kernel
theorem circuit_quantisation_shared : year year_2025 = 2025 ∧
    [surname clarke, surname devoret, surname martinis] = [bytes "Clarke", bytes "Devoret", bytes "Martinis"] ∧
    work clarke = work martinis ∧
    holds (bytes "energy quantisation in an electric circuit") (work clarke) := by decide +kernel
theorem records_ascend : ascending years = true ∧ years.length = 6 := by decide +kernel
theorem named_ten : named.length = 10 ∧ named = [bytes "Planck", bytes "Pauli", bytes "Josephson",
    bytes "Klitzing", bytes "Aspect", bytes "Clauser", bytes "Zeilinger", bytes "Clarke", bytes "Devoret",
    bytes "Martinis"] := by decide +kernel
theorem elsewhere_unnamed : elsewhere.all (fun name => !named.contains name) = true ∧
    elsewhere.length = 13 := by decide +kernel

end Laureate

/-- info: 'Laureate.planck_names_the_quantum' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.planck_names_the_quantum
/-- info: 'Laureate.pauli_names_the_principle' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.pauli_names_the_principle
/-- info: 'Laureate.josephson_names_the_effects' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.josephson_names_the_effects
/-- info: 'Laureate.klitzing_names_the_quantized_hall' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.klitzing_names_the_quantized_hall
/-- info: 'Laureate.entangled_photons_shared' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.entangled_photons_shared
/-- info: 'Laureate.bell_named_but_not_a_laureate' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.bell_named_but_not_a_laureate
/-- info: 'Laureate.circuit_quantisation_shared' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.circuit_quantisation_shared
/-- info: 'Laureate.records_ascend' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.records_ascend
/-- info: 'Laureate.named_ten' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.named_ten
/-- info: 'Laureate.elsewhere_unnamed' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.elsewhere_unnamed
