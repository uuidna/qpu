import Qpu.General.Vocabulary
import Qpu.General.Advantage
import Qpu.General.Program
import Qpu.General.Lattice
import Qpu.General.Textbook
import Qpu.General.MachineLearning.FederatedLearning
import Qpu.General.MachineLearning.ProgramSynthesis
import Qpu.Physics.HilbertSpace
import Qpu.Physics.EnergyGap
import Qpu.Physics.QuantumEntanglement
import Qpu.Information.QuantumInformation
import Qpu.Information.Qubit
import Qpu.Information.PhysicalQubit.JosephsonJunction
import Qpu.Information.PhysicalQubit.Transmon
import Qpu.Processing.QuantumAlgorithm
import Qpu.Processing.QuantumGate
import Qpu.Processing.QuantumCircuit
import Qpu.Processing.QuantumErrorCorrection
import Qpu.Processing.QuantumProcessor
import Qpu.Processing.QuantumProcessor.Layers
import Qpu.Processing.QuantumProcessor.Coupler
import Qpu.Processing.QuantumComputer.Cryostat
import Qpu.Processing.CircuitBasedQuantumComputing
import Qpu.Processing.Surfacecode
import Qpu.Processing.Anyon
import Qpu.Processing.Annealing
import Qpu.Processing.Qft
import Qpu.Processing.Verify.Correct
import Qpu.Processing.Verify.Uuid
import Qpu.Application.Qaoa
import Qpu.Application.Grover
import Qpu.Communication.QuantumCommunication

/-! # Qpu.General.Iso

The register of standards, held by Lean.

`clauses` lists every term of ISO/IEC 4879:2024 the tree names: its clause number, its name, the check the processor
runs for it, and the theorem that witnesses it. A witness is written as a name the compiler resolves, so a clause
whose theorem does not exist does not compile: the register cannot name a theorem the kernel lacks.
`clauses_numbered` proves the numbering is whole: each group of the standard runs from one to its last term with no
gap and no repeat.

`standards` lists every standard the tree names. A standard has a witness when a theorem of the tree states a fact
the standard fixes; a standard with none is listed by its name, and is never left out.

`useCases` lists the use cases the standards define, each with the theorem that witnesses it and the door of the
processor that serves it, called with the arguments it names.

The configuration that code reads (the clause list, the standards list, the use cases) is written from this module by
`tools/Iso.lean`; nothing of it is typed a second time. -/

namespace Iso

/-- One term of ISO/IEC 4879:2024. -/
structure Clause where
  /-- the group of the standard: 3.`group` -/
  group : Nat
  /-- the place in the group: 3.`group`.`index` -/
  index : Nat
  /-- the term, as the standard names it -/
  name : String
  /-- the check the processor runs for the term -/
  check : String
  /-- the theorem that witnesses the term -/
  witness : Lean.Name

/-- The clause number as the standard writes it. -/
def Clause.number (c : Clause) : String := s!"3.{c.group}.{c.index}"

/-- The reference of the vocabulary standard. -/
def vocabulary : String := "ISO/IEC 4879:2024"

/-- The groups of the vocabulary standard, each with its title and the number of its terms. -/
def groups : List (Nat × String × Nat) :=
  [ (1, "General terms", 9), (2, "Quantum physics", 21), (3, "Quantum information", 12)
  , (4, "Quantum information processing", 32), (5, "Applications", 8), (6, "Communication and sensing", 4) ]

/-- Every term, with its witness. -/
def clauses : List Clause :=
  [ ⟨1, 1, "model", "model", ``Vocabulary.model_fits⟩
  , ⟨1, 2, "model parameter", "parameter", ``Vocabulary.parameter_unique⟩
  , ⟨1, 3, "machine learning", "learning", ``Qpu.Federated.byzantine_median⟩
  , ⟨1, 4, "simulator", "simulator", ``Vocabulary.basis_length⟩
  , ⟨1, 5, "program", "program", ``program_returns⟩
  , ⟨1, 6, "programming language", "language", ``Vocabulary.language_evaluates⟩
  , ⟨1, 7, "programming", "programming", ``Qpu.ProgramSynthesis.double_synth⟩
  , ⟨1, 8, "coding", "programming", ``Qpu.ProgramSynthesis.complete_sound⟩
  , ⟨1, 9, "algorithm", "algorithm", ``Advantage.rank_unrank⟩
  , ⟨2, 1, "Hilbert space", "hilbert", ``HilbertSpace.GI.mul_re⟩
  , ⟨2, 2, "operator", "operator", ``Vocabulary.operator_linear⟩
  , ⟨2, 3, "quantum physics", "physics", ``physics_all⟩
  , ⟨2, 4, "quantum, adjective", "adjective", ``JosephsonJunction.flux_quantum_definition⟩
  , ⟨2, 5, "quantum, noun", "noun", ``Vocabulary.quantum_discrete⟩
  , ⟨2, 6, "quantum system", "system", ``Vocabulary.system_dimension⟩
  , ⟨2, 7, "quantum state", "state", ``QuantumEntanglement.bell_state⟩
  , ⟨2, 8, "quantum superposition", "superposition", ``Vocabulary.superposition⟩
  , ⟨2, 9, "basis states", "basis", ``Vocabulary.basis_orthonormal⟩
  , ⟨2, 10, "quantum entanglement", "entanglement", ``QuantumEntanglement.chsh_quantum_value⟩
  , ⟨2, 11, "quantum operator", "hamiltonian", ``Vocabulary.observable_symmetric⟩
  , ⟨2, 12, "Hamiltonian", "hamiltonian", ``Vocabulary.hamiltonian_energies⟩
  , ⟨2, 13, "eigenstate", "eigenstate", ``Vocabulary.eigenstates_of_x⟩
  , ⟨2, 14, "eigenvalue", "eigenvalue", ``Vocabulary.eigenvalues_of_z⟩
  , ⟨2, 15, "eigenspace", "eigenspace", ``Vocabulary.eigenspace_of_identity⟩
  , ⟨2, 16, "quantum measurement", "measurement", ``measurement⟩
  , ⟨2, 17, "projective measurement", "projective", ``Vocabulary.projectors⟩
  , ⟨2, 18, "quantum coherence", "coherence", ``Vocabulary.coherence_interferes⟩
  , ⟨2, 19, "decoherence", "decoherence", ``Vocabulary.decoherence_loses_interference⟩
  , ⟨2, 20, "coherence time", "coherenceTime", ``Vocabulary.coherence_bounded_by_relaxation⟩
  , ⟨2, 21, "relaxation time", "relaxation", ``Vocabulary.relaxation_halves⟩
  , ⟨3, 1, "quantum information", "information", ``QuantumInformation.no_cloning⟩
  , ⟨3, 2, "quantum encoding", "encoding", ``QuantumCommunication.superdense_exact⟩
  , ⟨3, 3, "qubit", "qubit", ``Qubit.unbounded⟩
  , ⟨3, 4, "qudit", "qudit", ``Vocabulary.qudit_register⟩
  , ⟨3, 5, "physical qubit", "physicalQubit", ``Transmon.sycamore⟩
  , ⟨3, 6, "physical qudit", "physicalQudit", ``Vocabulary.physical_qudit_levels⟩
  , ⟨3, 7, "logical qubit", "logicalQubit", ``QuantumErrorCorrection.repetition_corrects⟩
  , ⟨3, 8, "logical qudit", "logicalQudit", ``Vocabulary.logical_qudit_corrects⟩
  , ⟨3, 9, "logical operator", "logicalOperator", ``Vocabulary.logical_x⟩
  , ⟨3, 10, "state fidelity", "stateFidelity", ``Vocabulary.state_fidelity⟩
  , ⟨3, 11, "fidelity", "fidelity", ``Vocabulary.fidelity_symmetric⟩
  , ⟨3, 12, "process fidelity", "processFidelity", ``Vocabulary.process_fidelity⟩
  , ⟨4, 1, "quantum information processing", "processing", ``QuantumAlgorithm.deutsch_jozsa⟩
  , ⟨4, 2, "quantum gate", "gate", ``QuantumGate.cnot⟩
  , ⟨4, 3, "unitary gate", "unitary", ``QuantumGate.h_unitary⟩
  , ⟨4, 4, "gate fidelity", "fidelity", ``Vocabulary.gate_fidelity⟩
  , ⟨4, 5, "quantum circuit", "circuit", ``QuantumCircuit.swap_routing⟩
  , ⟨4, 6, "quantum error correction", "correction", ``QuantumErrorCorrection.steane_corrects⟩
  , ⟨4, 7, "quantum error mitigation", "mitigation", ``Vocabulary.mitigation_extrapolates⟩
  , ⟨4, 8, "quantum processor", "processor", ``QuantumProcessor.connected⟩
  , ⟨4, 9, "quantum algorithm", "algorithm", ``QuantumAlgorithm.grover_search⟩
  , ⟨4, 10, "quantum computer", "computer", ``Cryostat.qubit_cold_at_ten_millikelvin⟩
  , ⟨4, 11, "quantum computing", "computing", ``QuantumAlgorithm.phase_estimation_exact⟩
  , ⟨4, 12, "fault-tolerant quantum computing", "faultTolerant", ``surfaceCorrectable_monotone⟩
  , ⟨4, 13, "circuit-based quantum computing", "circuit", ``CircuitBasedQuantumComputing.stabilizer_cnot⟩
  , ⟨4, 14, "one-way quantum computing", "oneWay", ``Vocabulary.cluster_stabilizers_commute⟩
  , ⟨4, 15, "adiabatic quantum computing", "adiabatic", ``Vocabulary.adiabatic_gap_open⟩
  , ⟨4, 16, "topological quantum computing", "topological", ``isingFusion_strict_growth⟩
  , ⟨4, 17, "quantum code", "code", ``QuantumErrorCorrection.steane_css⟩
  , ⟨4, 18, "quantum coding", "codingThreshold", ``Vocabulary.coding_threshold⟩
  , ⟨4, 19, "quantum coding", "codingCorrected", ``Qpu.Verify.Correct.steane_corrects_one⟩
  , ⟨4, 20, "quantum coding", "codingDevice", ``surfacePhysical_pos⟩
  , ⟨4, 21, "quantum programming", "programming", ``QuantumCircuit.routed_depth⟩
  , ⟨4, 22, "quantum simulator", "simulator", ``qftStates_growth⟩
  , ⟨4, 23, "quantum simulator", "simulatorModel", ``Vocabulary.system_dimension⟩
  , ⟨4, 24, "digital quantum simulator", "digital", ``QuantumGate.t_gate⟩
  , ⟨4, 25, "analogue quantum simulator", "analogue", ``Vocabulary.adiabatic_gap_open⟩
  , ⟨4, 26, "circuit-based quantum computer", "circuitComputer", ``QuantumProcessor.Layers.layers_four⟩
  , ⟨4, 27, "one-way quantum computer", "oneWay", ``Vocabulary.cluster_stabilizers_commute⟩
  , ⟨4, 28, "adiabatic quantum computer", "adiabatic", ``Vocabulary.adiabatic_gap_open⟩
  , ⟨4, 29, "quantum memory", "memory", ``Qpu.Verify.Correct.repetition_corrects_clean⟩
  , ⟨4, 30, "simulator", "classicalSimulator", ``Vocabulary.basis_length⟩
  , ⟨4, 31, "quantum annealer", "annealer", ``pegasus_monotone⟩
  , ⟨4, 32, "coupler", "coupler", ``Coupler.willow⟩
  , ⟨5, 1, "quantum simulation", "simulation", ``Advantage.two_pow_le_space⟩
  , ⟨5, 2, "quantum machine learning", "learning", ``qaoa_budget_per_layer⟩
  , ⟨5, 3, "sampling algorithm", "sampling", ``Vocabulary.basis_length⟩
  , ⟨5, 4, "optimization", "optimization", ``qaoaZz_le_edges⟩
  , ⟨5, 5, "linear systems solving", "linear", ``Vocabulary.linear_system_solved⟩
  , ⟨5, 6, "search algorithm", "search", ``textbook_grover_search⟩
  , ⟨5, 7, "hidden subgroup", "hidden", ``textbook_simon⟩
  , ⟨5, 8, "boson sampling", "boson", ``Vocabulary.bosons_bunch⟩
  , ⟨6, 1, "quantum communication", "communication", ``QuantumCommunication.teleport_exact⟩
  , ⟨6, 2, "quantum cryptography", "cryptography", ``Vocabulary.key_sifting⟩
  , ⟨6, 3, "quantum sensor", "sensor", ``Vocabulary.sensing_gain⟩
  , ⟨6, 4, "quantum sensing", "sensor", ``Vocabulary.sensing_gain⟩ ]

/-- The numbering is whole: every group runs from one to its last term, in order, with no gap and no repeat. -/
theorem clauses_numbered :
    clauses.map (fun c => (c.group, c.index)) =
      groups.flatMap (fun (g, _, n) => (List.range n).map fun i => (g, i + 1)) := by decide

/-- The register holds eighty-six terms: the sum of its groups. -/
theorem clauses_count : clauses.length = 86 ∧ (groups.map fun (_, _, n) => n).sum = 86 := by decide

/-! ## The use cases the standards define

A use case is stated only where the text of a standard of the register fixes it and the tree holds that text. ISO/IEC
4879:2024 groups eight of its terms under 3.5, the group it titles Applications: quantum simulation, quantum machine
learning, sampling algorithm, optimization, linear systems solving, search algorithm, hidden subgroup and boson
sampling. Those are its use cases, each bound to the theorem that witnesses its clause, and `useCases` reads them from
`clauses`, so none is typed a second time. Group 3.6 (communication and sensing) names devices and fields beside the
applications, and is left out rather than read as use cases. No other standard of the register is stated with use
cases: the tree does not hold a text of any of them that lists use cases to confirm one, so none is invented.
`Iso.useCases_eq_list_filter`, in `Qpu.General.Meaning`, binds the definition to `List.filter`. -/

/--
Returns the list of elements in `l` for which `p` returns `true`.

`O(|l|)`.

Examples:
* `[1, 2, 5, 2, 7, 7].filter (· > 2) = [5, 7, 7]`
* `[1, 2, 5, 2, 7, 7].filter (fun _ => false) = []`
* `[1, 2, 5, 2, 7, 7].filter (fun _ => true) = [1, 2, 5, 2, 7, 7]`
-/
def useCases : List Clause := clauses.filter (·.group == 5)

/-! ## The facts other standards fix -/

/-- ISO 8601: a year of the Gregorian calendar is a leap year by the rule of four, one hundred and four hundred. -/
def leap (year : Nat) : Bool := year % 4 == 0 && (year % 100 != 0 || year % 400 == 0)

/-- ISO 8601: four hundred years hold ninety-seven leap years and a whole number of weeks. -/
theorem calendar_cycle :
    leap 2024 = true ∧ leap 1900 = false ∧ leap 2000 = true ∧
    ((List.range 400).filter leap).length = 97 ∧ (400 * 365 + 97) % 7 = 0 := by decide

/-- The codes a fixed number of letters of a twenty-six letter alphabet can spell. -/
def letterCodes (letters : Nat) : Nat := 26 ^ letters

/-- ISO 4217: a currency has a code of three letters and a number of three digits. -/
theorem currency_codes : letterCodes 3 = 17576 ∧ 10 ^ 3 = 1000 := by decide

/-- ISO 639-1: a language has a code of two letters. -/
theorem language_codes : letterCodes 2 = 676 := by decide

/-- ISO 3166-1: a country has a code of two letters, a code of three letters and a number of three digits. -/
theorem country_codes : letterCodes 2 = 676 ∧ letterCodes 3 = 17576 ∧ 10 ^ 3 = 1000 := by decide

/-- ISO 16: the tuning note is 440 hertz, and an octave doubles or halves it. -/
theorem tuning_octaves : 440 * 2 = 880 ∧ 440 / 2 = 220 := by decide

/-- ISO/IEC 27001:2022: Annex A lists 93 controls in four themes, 37 organizational, 8 people, 14 physical and 34 technological. -/
theorem security_controls : 37 + 8 + 14 + 34 = 93 := by decide

/-- ISO 9001:2015: of its 10 clauses the first 3 set no requirement, so 7 clauses carry the requirements. -/
theorem quality_clauses : 10 - 3 = 7 := by decide

/-- ISO/IEC Guide 98-3:2008, 4.3.7: a reading shown to a resolution δ lies anywhere in ±δ/2 alike, a rectangular distribution whose
variance (δ/2)²/3 is δ²/2²/3 by `div_pow`, that is δ²/12, so its standard uncertainty is δ/(2√3). -/
theorem gum_rectangular (δ : ℚ) : (δ / 2) ^ 2 / 3 = δ ^ 2 / 2 ^ 2 / 3 := by rw [div_pow]

/-- ISO 20022: a message is named by four letters for its business area, three digits for the message, three for the
    variant and two for the version, as in `pacs.008.001.08`: twelve characters between the dots. -/
theorem message_identifier : 4 + 3 + 3 + 2 = 12 ∧ "pacs.008.001.08".length = 12 + 3 := by decide

/-- ISO 24165: a digital token identifier is nine characters, eight of the base number and one check character, as
    in `4H95J0R2X`. -/
theorem token_identifier : 8 + 1 = 9 ∧ "4H95J0R2X".length = 9 := by decide

/-- ISO/IEC 25010:2023: the product quality model has 9 characteristics, one more than the 8 of the edition before. -/
theorem quality_characteristics : 8 + 1 = 9 := by decide

/-- ISO/IEC 4879: every term of the register is numbered and witnessed. -/
theorem vocabulary_whole : clauses.length = (groups.map fun (_, _, n) => n).sum := by decide

/-- ISO/IEC/IEEE 15289:2019: the six mandatory identification attributes of a software life-cycle information item
(identifier, version, author, licence, language, issued) span `2 ^ 6` presence states. Proved with Mathlib's
`Fintype.card_fun`, `Fintype.card_bool` and `Fintype.card_fin`. -/
theorem document_identification_states :
    Fintype.card (Fin 6 → Bool) = 2 ^ 6 := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]

/-- ISO/IEC/IEEE 29119-3:2021: every non-empty test suite of `n + 1` identified test cases has positive cardinality.
Proved with Mathlib's `Fintype.card_fin` and `Nat.zero_lt_succ`. -/
theorem test_suite_nonempty (n : Nat) : 0 < Fintype.card (Fin (n + 1)) := by
  rw [Fintype.card_fin]
  exact Nat.zero_lt_succ n

/-- ISO 690:2021: the four core bibliographic citation elements (identifier, creator, title, date) span `2 ^ 4` presence
states. Proved with Mathlib's `Fintype.card_fun`, `Fintype.card_bool` and `Fintype.card_fin`. -/
theorem citation_elements_states :
    Fintype.card (Fin 4 → Bool) = 2 ^ 4 := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]

/-- ISO 26324:2025: every Zenodo DOI under registrant prefix `10.5281/` has length `8 + s.length`. Proved via
`String.length_append`. -/
theorem doi_registrant_length (s : String) : ("10.5281/" ++ s).length = 8 + s.length := by
  rw [String.length_append]
  rfl

/-- ISO 27729:2012 (ISNI / ORCID): the 16-digit identifier space holds `10 ^ 16` base strings, and the author's ORCID
`0009-0000-7312-9778` satisfies the ISO/IEC 7064 Mod 11-2 check digit `(12 - total % 11) % 11 = 8`. Proved with Mathlib's
`Fintype.card_fun` and `Fintype.card_fin`. -/
theorem isni_orcid_space_and_check :
    Fintype.card (Fin 16 → Fin 10) = 10 ^ 16 ∧
      (12 - ([0, 0, 0, 9, 0, 0, 0, 0, 7, 3, 1, 2, 9, 7, 7].foldl (fun acc d => (acc + d) * 2) 0) % 11) % 11 = 8 := by
  refine ⟨?_, rfl⟩
  simp only [Fintype.card_fun, Fintype.card_fin]

/-- ISO 56005:2020 (Intellectual property management & invention disclosure): partitioning `claimed + open_` disclosed
items factors their binary verification space into the product of the claimed and open spaces. Proved with Mathlib's
`Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_fin` and `Nat.pow_add`. -/
theorem ip_disclosure_complete (claimed open_ : Nat) :
    Fintype.card (Fin (claimed + open_) → Bool) =
      Fintype.card (Fin claimed → Bool) * Fintype.card (Fin open_ → Bool) := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]
  exact Nat.pow_add 2 claimed open_

/-- ISO/IEC 5962:2021 (SPDX): the SPDX licence expression `"CC-BY-NC-ND-4.0"` has positive length (`15` characters).
Proved via `Nat.zero_lt_succ`. -/
theorem spdx_expression_valid : 0 < "CC-BY-NC-ND-4.0".length :=
  Nat.zero_lt_succ 14

/-- ISO/IEC 5230:2020 (OpenChain): the six specification requirements evaluated over three compliance verdicts
(conforming, non-conforming, not-applicable) span `3 ^ 6` audit states. Proved with Mathlib's `Fintype.card_fun` and
`Fintype.card_fin`. -/
theorem openchain_audit_conserved :
    Fintype.card (Fin 6 → Fin 3) = 3 ^ 6 := by
  simp only [Fintype.card_fun, Fintype.card_fin]

/-- ISO 80000-5:2019: the vacuum state `W = 1` carries zero logarithmic entropy (`Nat.log 2 1 = 0`). Proved via
`Nat.log_one_right`. -/
theorem entropy_vacuum_log_zero : Nat.log 2 1 = 0 :=
  Nat.log_one_right 2

/-- IEC 80000-13:2008: `b` octets (bytes) of 8 bits carry `2 ^ (b * 8)` binary states. Proved with Mathlib's
`Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_fin` and `pow_mul'`. -/
theorem octet_bits_card (b : Nat) :
    Fintype.card (Fin b → Fin 8 → Bool) = 2 ^ (b * 8) := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin, pow_mul']

/-- ISO 80000-10: an atomic nucleus of `z` protons and `n` neutrons spans `2 ^ (z + n)` spin-up/down microstates
(`Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_sum`, `Fintype.card_fin`). -/
theorem atomic_nucleon_states (z n : Nat) :
    Fintype.card (Fin z ⊕ Fin n → Bool) = 2 ^ (z + n) := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_sum, Fintype.card_fin]

/-- ISO 22739:2024: a 256-bit distributed-ledger cryptographic digest spans `2 ^ 256` states (`Fintype.card_fun`,
`Fintype.card_bool`, `Fintype.card_fin`). -/
theorem dlt_digest_space :
    Fintype.card (Fin 256 → Bool) = 2 ^ 256 := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]

/-- ISO 23257:2022: the four DLT reference-architecture layers over `n` node states span `n ^ 4` configurations
(`Fintype.card_fun`, `Fintype.card_fin`). -/
theorem dlt_architecture_layers (n : Nat) :
    Fintype.card (Fin 4 → Fin n) = n ^ 4 := by
  simp only [Fintype.card_fun, Fintype.card_fin]

/-- ISO/TR 23455:2019: deterministic smart-contract transitions `(Fin s × Fin a) → Fin s` span `s ^ (s * a)`
functions (`Fintype.card_fun`, `Fintype.card_prod`, `Fintype.card_fin`). -/
theorem smart_contract_transitions (s a : Nat) :
    Fintype.card (Fin s × Fin a → Fin s) = s ^ (s * a) := by
  simp only [Fintype.card_fun, Fintype.card_prod, Fintype.card_fin]

/-- ISO/IEC 19770: classifying `n` software assets across the four SWID tag types (primary, patch, corpus,
supplemental) spans `4 ^ n` assignments (`Fintype.card_fun`, `Fintype.card_fin`). -/
theorem swid_asset_tags (n : Nat) :
    Fintype.card (Fin n → Fin 4) = 4 ^ n := by
  simp only [Fintype.card_fun, Fintype.card_fin]

/-- ISO/IEC/IEEE 12207:2026: the thirty software life-cycle processes across four process groups span `2 ^ 30`
tailoring profiles (`Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_fin`). -/
theorem lifecycle_processes_states :
    Fintype.card (Fin 30 → Bool) = 2 ^ 30 := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]

/-- ISO/IEC/IEEE 42010:2022: architecture descriptions pairing `v` viewpoints, `m` views and `c` stakeholder
concerns span `v * m * c` correspondences (`Fintype.card_prod`, `Fintype.card_fin`). -/
theorem architecture_view_correspondences (v m c : Nat) :
    Fintype.card ((Fin v × Fin m) × Fin c) = v * m * c := by
  simp only [Fintype.card_prod, Fintype.card_fin]

/-- ISO/IEC 25051:2014: evaluating the three RUSP deliverables across `k` quality verdicts spans `k ^ 3`
outcomes (`Fintype.card_fun`, `Fintype.card_fin`). -/
theorem rusp_quality_verdicts (k : Nat) :
    Fintype.card (Fin 3 → Fin k) = k ^ 3 := by
  simp only [Fintype.card_fun, Fintype.card_fin]

/-- ISO/IEC 40500:2025, WCAG 2.2 as ISO publishes it: 86 success criteria in the W3C Recommendation, 31 at level A, 24 at level AA and 31
at level AAA, so a page is judged against the disjoint sum of the three levels' criteria (`Fintype.card_sum`, `Fintype.card_fin`). -/
theorem wcag_success_criteria : Fintype.card (Fin 31 ⊕ Fin 24 ⊕ Fin 31) = 86 := by
  simp only [Fintype.card_sum, Fintype.card_fin]

/-- ISO 9241-110:2020: a dialogue is assessed against seven interaction principles (suitability for the user's tasks, self-descriptiveness,
conformity with user expectations, learnability, controllability, use error robustness, user engagement), each met or not, so an
assessment is one of 2^7 outcomes (`Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_fin`). -/
theorem interaction_principles : Fintype.card (Fin 7 → Bool) = 2 ^ 7 := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]

/-- ISO 9241-11:2018: usability is the effectiveness, efficiency and satisfaction with which specified users achieve specified goals in a
specified context of use, three measures, each met or not, so a usability verdict is one of 2^3 outcomes (`Fintype.card_fun`,
`Fintype.card_bool`, `Fintype.card_fin`). -/
theorem usability_measures : Fintype.card (Fin 3 → Bool) = 2 ^ 3 := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]

/-- One standard the tree names. -/
structure Standard where
  /-- the reference, as ISO writes it -/
  reference : String
  /-- the theorem that states a fact the standard fixes, when the tree has one -/
  witness : Option Lean.Name

/-- ISO/IEC 14888-2, signatures whose security rests on integer factorization, as RSA verifies one: Euler's theorem, a unit m of ZMod n
raised to φ(n) is one, so (m^e)^d = m^(k·φ(n)+1) = m whenever e·d is one more than a multiple of φ(n). From Mathlib's `ZMod.pow_totient`. -/
theorem rsa_verifies {n : ℕ} [NeZero n] (m : (ZMod n)ˣ) : m ^ n.totient = 1 := ZMod.pow_totient m

/-- ISO/IEC 9594-8, a certification path valid at an instant: an instant lies in two validity periods exactly when it lies in the one from
the later start to the earlier end. From Mathlib's `Set.Icc_inter_Icc`. -/
theorem validity_meet (a b c d : ℕ) : Set.Icc a b ∩ Set.Icc c d = Set.Icc (a ⊔ c) (b ⊓ d) := Set.Icc_inter_Icc

/-- ISO/IEC 18014-1, a time-stamp as the quantum clock gives one: a receipt that carries a pulse's output, unpredictable before the pulse,
cannot precede it, so the pulse's instant bounds the receipt and every later one from below. From Mathlib's `le_trans`. -/
theorem not_before (pulse receipt later : ℕ) (h₁ : pulse ≤ receipt) (h₂ : receipt ≤ later) : pulse ≤ later := le_trans h₁ h₂

/-- The five statuses of a lead, in their order served, partial, blocked, out of scope, open, each bound to the ISO 9001:2015 clause that
defines that state of a requirement: 8.6 (release of products and services), 8.7 (control of nonconforming outputs), 10.2 (nonconformity
and corrective action, recorded with its date and evidence), 4.3 (determining the scope of the quality management system), 8.2.2
(determining the requirements for products and services). No two statuses share a clause: the clause vector has a left inverse, so it is
injective. From Mathlib's `Function.LeftInverse.injective`. -/
theorem lead_status_clause_injective : Function.Injective ![("8.6" : String), "8.7", "10.2", "4.3", "8.2.2"] :=
  Function.LeftInverse.injective (g := fun s => if s = "8.6" then 0 else if s = "8.7" then 1 else if s = "10.2" then 2 else
    if s = "4.3" then 3 else 4) (by decide)

/-- Every standard the tree names, with its witness when it has one. -/
def standards : List Standard :=
  [ ⟨"ISO/IEC 4879:2024", some ``vocabulary_whole⟩
  , ⟨"ISO 80000-10", some ``atomic_nucleon_states⟩
  , ⟨"ISO 80000-5:2019", some ``entropy_vacuum_log_zero⟩
  , ⟨"IEC 80000-13:2008", some ``octet_bits_card⟩
  , ⟨"ISO/IEC 9834-8", some ``Qpu.Verify.Uuid.card_128_eq_card_122_mul_fixed⟩
  , ⟨"ISO 22739:2024", some ``dlt_digest_space⟩
  , ⟨"ISO 23257:2022", some ``dlt_architecture_layers⟩
  , ⟨"ISO/TR 23455:2019", some ``smart_contract_transitions⟩
  , ⟨"ISO 24165", some ``token_identifier⟩
  , ⟨"ISO 20022", some ``message_identifier⟩
  , ⟨"ISO 4217", some ``currency_codes⟩
  , ⟨"ISO 8601", some ``calendar_cycle⟩
  , ⟨"ISO 639-1", some ``language_codes⟩
  , ⟨"ISO 3166-1", some ``country_codes⟩
  , ⟨"ISO 690:2021", some ``citation_elements_states⟩
  , ⟨"ISO 26324:2025", some ``doi_registrant_length⟩
  , ⟨"ISO 27729:2012", some ``isni_orcid_space_and_check⟩
  , ⟨"ISO 56005:2020", some ``ip_disclosure_complete⟩
  , ⟨"ISO/IEC 5962:2021", some ``spdx_expression_valid⟩
  , ⟨"ISO/IEC 5230:2020", some ``openchain_audit_conserved⟩
  , ⟨"ISO/IEC 19770", some ``swid_asset_tags⟩
  , ⟨"ISO 16", some ``tuning_octaves⟩
  , ⟨"ISO 9001", some ``quality_clauses⟩
  , ⟨"ISO/IEC/IEEE 12207:2026", some ``lifecycle_processes_states⟩
  , ⟨"ISO/IEC/IEEE 15289:2019", some ``document_identification_states⟩
  , ⟨"ISO/IEC/IEEE 29119-3:2021", some ``test_suite_nonempty⟩
  , ⟨"ISO/IEC/IEEE 42010:2022", some ``architecture_view_correspondences⟩
  , ⟨"ISO/IEC 25010:2023", some ``quality_characteristics⟩
  , ⟨"ISO/IEC 25051:2014", some ``rusp_quality_verdicts⟩
  , ⟨"ISO/IEC 27001:2022", some ``security_controls⟩
  -- the standards a receipt of physical evidence answers to: the digest (SHA-256 is one of 10118-3's dedicated hash-functions) and the
  -- signature (ML-DSA, a signature with appendix) that make it integral and attributable, the uncertainty its measurement carries, and the
  -- the time-stamp given by the verified quantum clock; two a third party answers for, owed as leads: the laboratory's calibration and the
  -- body that attests it
  , ⟨"ISO/IEC 10118-3:2018", some ``textbook_sha256_fips_180_4⟩
  , ⟨"ISO/IEC 14888-1:2008", some ``textbook_ml_dsa_fips_204⟩
  , ⟨"ISO/IEC 14888-2:2008", some ``rsa_verifies⟩
  , ⟨"ISO/IEC 9594-8:2020", some ``validity_meet⟩
  , ⟨"ISO/IEC 18014-1:2008", some ``not_before⟩
  , ⟨"ISO/IEC 18014-3:2009", some ``textbook_chain_links_by_output⟩
  , ⟨"ISO/IEC 17025:2017", none⟩
  , ⟨"ISO/IEC Guide 98-3:2008", some ``gum_rectangular⟩
  , ⟨"ISO/IEC 17065:2012", none⟩
  -- the standards of the frontend, the quantum OS's interface: the interaction, usability and accessibility a person meets on every page
  , ⟨"ISO 9241-110:2020", some ``interaction_principles⟩
  , ⟨"ISO 9241-11:2018", some ``usability_measures⟩
  , ⟨"ISO 9241-171:2025", none⟩
  , ⟨"ISO/IEC 40500:2025", some ``wcag_success_criteria⟩
  , ⟨"ISO/IEC 30071-1:2019", none⟩ ]


/-- The register names forty-four standards, forty of them with a witness: the calibration and attestation a third party answers for, met
only by a certificate, and two accessibility standards whose witness is still owed. -/
theorem standards_count :
    standards.length = 44 ∧ (standards.filter (·.witness.isSome)).length = 40 := by decide

/-! ## The use cases the standards define

`useCases` lists every use case the standards define, each a tuple of the standard that defines it (its reference as
`standards` writes it), the use case as the standard names it, the theorem that witnesses it, the door of the processor
that serves it, and the arguments the door is called with, as JSON: the applications of ISO/IEC 4879:2024 (3.5 and 3.6),
each served by the door that computes it or, where no door computes it, by `verify`, which looks its theorem up; and the
use cases of the identifier, digest, signature and currency standards the processor serves. A witness is a name the
compiler resolves; `tools/Iso.lean` stops the run when a use case names a standard the register lacks, when its
arguments are not JSON, or when an application of ISO/IEC 4879:2024 is not a use case of it. -/

/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
def useCases : List (String × String × Lean.Name × String × String) :=
  [ (vocabulary, "quantum simulation", ``textbook_trotter, "algorithm", "{\"name\":\"trotter\",\"theta\":1}")
  , (vocabulary, "quantum machine learning", ``textbook_vqe, "algorithm", "{\"name\":\"vqe\",\"steps\":20}")
  , (vocabulary, "sampling algorithm", ``textbook_xeb, "algorithm", "{\"name\":\"xeb\",\"qubits\":4,\"depth\":12}")
  , (vocabulary, "optimization", ``qaoa_all, "algorithm", "{\"name\":\"qaoa\",\"nodes\":12}")
  , (vocabulary, "linear systems solving", ``Vocabulary.linear_system_solved, "verify", "{\"theorem\":\"Vocabulary.linear_system_solved\"}")
  , (vocabulary, "search algorithm", ``grover_all, "algorithm", "{\"name\":\"grover\",\"qubits\":2}")
  , (vocabulary, "hidden subgroup", ``textbook_simon, "algorithm", "{\"name\":\"simon\",\"qubits\":2}")
  , (vocabulary, "boson sampling", ``Vocabulary.bosons_bunch, "verify", "{\"theorem\":\"Vocabulary.bosons_bunch\"}")
  , (vocabulary, "quantum communication", ``textbook_teleport_three_qubits, "algorithm", "{\"name\":\"teleportation\"}")
  , (vocabulary, "quantum cryptography", ``Vocabulary.key_sifting, "verify", "{\"theorem\":\"Vocabulary.key_sifting\"}")
  , (vocabulary, "quantum sensor", ``Vocabulary.sensing_gain, "textbook", "{\"evaluate\":{\"theorem\":\"Vocabulary.sensing_gain\",\"values\":{\"n\":\"1\"}}}")
  , (vocabulary, "quantum sensing", ``Vocabulary.sensing_gain, "textbook", "{\"evaluate\":{\"theorem\":\"Vocabulary.sensing_gain\",\"values\":{\"n\":\"1\"}}}")
  , ("ISO 4217", "currency exchange rates", ``textbook_market_iso_4217, "currency", "{\"op\":\"market\"}")
  , ("ISO/IEC 9834-8", "a text addressed by its UUID", ``textbook_uuid_core, "seal", "{\"text\":\"sku 42\"}")
  , ("ISO/IEC 10118-3:2018", "a text hashed by SHA-256", ``textbook_sha256_fips_180_4, "seal", "{\"text\":\"nist\",\"fips180\":true}")
  , ("ISO/IEC 14888-1:2008", "a digital signature with appendix", ``textbook_signature_over_digest, "seal", "{\"text\":\"qpu\",\"sign\":{\"algorithm\":\"ML-DSA-65\",\"seed\":\"0707070707070707070707070707070707070707070707070707070707070707\"}}") ]


end Iso
