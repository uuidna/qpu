# Naming audit: where each name in the tree takes its name from

Prepared in the worktree lean-derived-figures-f790d1. Nothing is renamed, purged or edited by
this document: it is the mapping, its citations and its costing, for the owner to rule on.

The rule it applies is the owner’s, in their words: naming comes from defined places, and
"anything not an iso term is renamed or purged" is answered by that rule rather than by one
vocabulary. Each name takes its name from the place that defines that thing. An ISO clause is
a classification target, not a naming source: textbook_grover_search is named from Grover’s
work and maps to clause 3.5.6, and both hold at once.

## 1. The test, applied name by name

In the owner’s precedence, for each name:

1. Is the thing a Nobel-recognised discovery? The prize defines it.
2. Else does a standard define it? That standard.
3. Else does Mathlib name it? Mathlib.
4. Else does it carry a person’s work Mathlib does not name? That publication.
5. Else is it a vendor’s or a body’s published figure? That record.
6. Else is it the tree’s own behaviour? The tree’s own published record.
7. Else it has no defined place, and it goes.

Step 3 is mechanical rather than a judgement. In the pinned Mathlib, grep -rlw gives Grover 0
files, Shor 0, Steane 0, Holevo 0 and Trotter 0, while totient is in 24 files, Nat.fib in 5 and
hammingDist in 1. So a docstring that says "Grover’s quadratic speedup" and cites only Mathlib
cites the proof’s source, not the name’s; one that says Euler’s totient cites both.

## 2. What the tree records today

| Of the 377 base theorems in Textbook.lean | |
| --- | --- |
| cite a Nobel | 0 |
| cite a standard | 20 |
| cite a Mathlib lemma, for the proof | 326 |
| carry any URL or arXiv identifier | 3 |
| cite a publication for an eponym | 0 |

Alongside them: 395 reflection declarations, 2453 textbook_ occurrences in lean/ and 10372 in
src/, 3716 Qpu. occurrences in lean/ over 277 modules and 12715 in src/, 635 _reflected in lean/.

ISO/IEC 4879:2024 is the tree’s only full term register: 86 clauses (Iso.clauses_count,
Iso.lean:174) carrying 82 distinct terms, since "quantum coding" names 3.4.18, 3.4.19 and
3.4.20, "quantum simulator" names 3.4.22 and 3.4.23, and "simulator" names 3.1.4 and 3.4.30.
ISO 22739:2024’s 99 terms are counted by textbook_iso_22739_terms_read (Textbook.lean:2241) with
four cited by number. For the other 38 standards the register holds a reference and a deciding
theorem, not a vocabulary.

## 3. The tiers

**Nobel.** A Nobel row defines a name when the row names that person. This is measured rather
than inferred: lean/Qpu/Physics/Laureate.lean, landed as 1deeea74d, decodes the pinned response
in the kernel, field by field over its bytes, for the physics category alone, pinned by its
sha256. Its deciding theorems are planck_names_the_quantum, pauli_names_the_principle,
josephson_names_the_effects, klitzing_names_the_quantized_hall, entangled_photons_shared,
bell_named_but_not_a_laureate, circuit_quantisation_shared, records_ascend, named_ten and
elsewhere_unnamed. Over that pin the
rows reach twelve namespaced declarations and no more: Josephson five, Pauli five, Planck two,
and reach no one named by the 39 base names that carry a person. So no textbook_ base name sits
in this tier. The rows also bind von Klitzing, from whom the tree has taken no name: a row
authorising a name nobody has claimed, the harmless inverse of a name claiming a row that does
not authorise it. Three backings have to be told apart: decided in the kernel over the
pinned bytes (Physics 1973 Josephson; 2022 Aspect, Clauser and Zeilinger; 2025 Clarke, Devoret
and Martinis), present in the pinned bytes with no theorem yet (1933 Schrödinger and Dirac; 1936
Hess and Anderson), and attributed to a reading only (Chemistry 1998 Kohn and Pople, which the
physics query does not cover).

An earlier draft of this document put textbook_tsirelson, textbook_teleport_three_qubits,
textbook_antimatter_total, textbook_penalty_antimatter_annihilates and
textbook_h2_below_hartree_fock in this tier. That was wrong, and the error is worth keeping
visible: it reasoned from the physics behind a thing to the source of its name. Tsirelson is not
a laureate and the 2022 row names the Bell inequalities as the work while naming no laureate
Bell; Hartree and Fock are reached by no category, so no chemistry pin would repair that row; and
the antimatter and teleport names carry no person at all, so no row can be their naming source.

An earlier count of the reached names said sixteen, including four from FermionBridge, because
the string "Fermion" contains "Fermi". Fermions are named after Fermi and he is a laureate in
the pinned rows, but those four names name a particle class and not a person, so the rows
authorise none of them: the same reason the antimatter names fail. The honest figure is twelve.
The two counts of the gap are not two measurements of one thing: 39 base names carry a person
the rows do not reach, and at least 39 have no publication cited. Section 9 sets out the overlap.

**A standard defines it**, the 20 the docstrings already cite: sha256_fips_180_4, sha3_fips_202,
ml_dsa_fips_204, pqc_standards_three, iso_22739_hash_function, iso_22739_orphan_blocks,
iso_22739_wallet, market_iso_4217, uuid_schemas, blockchain_hash_links,
blockchain_tamper_evident, ed25519_sizes, x25519_sizes, pbkdf2_blocks, sponge_width,
adler32_width, doi_well_formed, acme_resources_five, tuning_ratio, tree_size_positive.

**Mathlib names it**: the mathematics, among the 326 — euler_totient, euler_fermat, fibonacci,
factorial, pascal_rule, gauss_triangular, power_of_two and their kind. Already compliant.

**A person’s work Mathlib does not name — the gap, at least 39 names.** grover_search,
grover_one_iteration, shor_nine_code, shor_fifteen_order, shor_narrowed_cells, shor_reduction,
shor_sigma_root, simon, deutsch_jozsa, bernstein_vazirani, steane, steane_css, gottesman_knill,
eastin_knill, solovay_kitaev, holevo, trotter, vqe, xeb, qaoa_params, qaoa_random_cut,
reed_muller, reed_solomon_mds, golay_code, hamming_code, bch_code, ldpc_code, color_code_d5,
toric_torus_code, surface_distance_ladder, repetition_code_tenth, concatenated_code, no_cloning,
phase_estimation, qft_three_amplitudes, hadamard_amplitudes, hadamard_histogram, ising_fusion,
h2_below_hartree_fock.

The count is a floor and not a measurement, which the earlier draft did not say. The list was
built against the names this audit already suspected of carrying a person, never run
mechanically over every name that carries one, so a name nobody suspected is not in it.
h2_below_hartree_fock is the proof: correcting the Nobel tier moved it out of there and nobody
added it here. The hole showed when this list was tested against a name it had never been
pointed at, which is the check to repeat rather than a fact to read once. Until the
discriminator runs over all 377 base names, read this as the names known to be in the gap.

**A vendor’s or a body’s published figure**: the willow and sycamore figures, processor_cells,
google_measured, cirq_exports, the roadmap rows, cloudflare_cost_gate, the alpine rows, the mcp
rows, payload_operations, the catalogue and billing figures, the patent figures.

**The tree’s own published record**: the clay and capacity names, the penalties, the coil and
hue, the leads, the gates, the shards, the sigma work. The largest tier.

**No defined place**: on this test, close to empty.

## 4. The clay and capacity names, and the standing instruction

The owner’s standing instruction, verbatim: "never drop clay 1000bit". AGENTS.md holds the
release rule beside it: keep the factoring and Clay releasable gate on qpu releases, never
weaken it. These names are not candidates that ISO fails to save; their defined place is the
owner’s own published record and the release gate, which is why the instruction protects them:
textbook_clay_bridge, textbook_clay_conditions, textbook_clay_register_width,
textbook_thousand_bit_width, textbook_thousand_bit_three_divides, textbook_capacity_conserved,
textbook_harmonic_default, textbook_penalty_harmonic, textbook_penalty_visibility_harmonic,
textbook_coin_lean_sot, textbook_coins_coils_balanced, textbook_clock_clone_involution,
textbook_witness_clock_move, each with its reflection declarations.

That record is published and addressed: the same text is the home page, the README, the npm
package and the Zenodo record, under a receipt and its SHA-256. A name describing the tree’s own
behaviour cites that record the way a cryptographic name cites its FIPS publication.

## 5. witness

441 occurrences over 37 Lean files, 2016 over 80 TypeScript files, 722 of those in four
generated files. The word carries two senses and needs two answers.

The existential sense is already compliant: Mathlib names witness in six declarations —
Equidecomp.witness (Mathlib/Algebra/Group/Action/Equidecomp.lean:95), UnivLE.witness
(CategoryTheory/UnivLE.lean:44), essImage.witness (CategoryTheory/EssentialImage.lean:48),
Witness.eval (CategoryTheory/Sites/Precoverage/Subsheaf.lean:98), nonuniformWitness and
nonuniformWitnesses (Combinatorics/SimpleGraph/Regularity/Uniform.lean:163, 127). So
Qpu.General.Witness, the Millennium statements and Sigma keep the word; the citation belongs in
the docstring.

The conformity sense is a different word wearing the same letters: Iso.Clause.witness
(Iso.lean:66) and Iso.Standard.witness (:344) mean the theorem that establishes the tree meets a
clause. This one is an open lead. ISO/IEC 17000 defines the conformity vocabulary, but ISO’s
Online Browsing Platform terms forbid an AI agent accessing, querying, restating or summarising
ISO content without a separate ISO licence, and ISO expressly opts out of the Article 4
text-and-data-mining exception of Directive (EU) 2019/790. So the term stays uncited until the
owner holds a licence that permits it. Nothing here is taken from that standard.

One rename is fully citable and does not involve the word witness. Textbook.lean:316 calls the
solid the "vector equilibrium", which is Buckminster Fuller’s coinage, while the theorem beside
it is already textbook_cuboctahedron_faces. So witnessSquares = 6, witnessTriangles = 8 and
witnessFaces = 14 (Program.lean:78-80) become cuboctahedronSquares, cuboctahedronTriangles and
cuboctahedronFaces. GateBaseline.lean:583-585 records all three as having no Mathlib meaning, so
each still needs its _eq_ binding after the rename.

## 6. The logic that keys on the prefix

| Site | What it does | After the prefix |
| --- | --- | --- |
| 3/8/5/9/0/2/0/f:1244 | a variant counts as proved only when its ISO theorem starts with textbook_ | a filter on meaning, not routing: it becomes vacuously true and every theorem counts as proved. Must become membership of the textbook index |
| e/5/1/d/e/c/1/5:90 | picks the first row that is not textbook_ as canonical | a precedence between registries. With no prefix it silently becomes the first row. Needs an explicit field |
| 2/c/2/8/9/e/f/7 test:86 | derives a variant slug from the name with textbook_ stripped | the catalogue’s product and variant slugs move with the rename, and the published URLs with them |
| 2/c/2/8/9/e/f/7 test:51, 138 | assert every product is textbook_ named | becomes the strict gate |
| 9/d/4/f/e/4/4/2:116, 517 | assert each search hit and each particle names a textbook_ theorem | becomes the strict gate |
| 1/4/e/7/5/1/4/a:382 | asserts every court rule names a textbook_ theorem | becomes the strict gate |
| 3/4/7/e/0/c/e/0:109 | counts reflections by the _reflected suffix | internal to the reflection generator; it moves with the suffix convention |

The first three are the dangerous category: they read like prefix routing and are really filters
on meaning, so they change behaviour quietly rather than failing.

## 7. The gate

It belongs beside the rule already named iso, in
src/quantum/uuid/programs/f/1/d/1/3/a/e/6/index.ts, where the hook chain decides a commit. That
rule is the pattern: facts gathered over the tracked sources, a verdict function, an ISO 9001
exit, appliesTo pre-commit, pre-push and ci.

- name: iso-named, strict, refusing rather than warning.
- facts: every declaration the kernel holds, from the theorem index, against its defined place.
- decide: holds only when each name’s defined place is recorded. It must test the record, never
  the shape of a name: a gate that tests shape passes an invented ISO-shaped name.
- it must match the person, never the surname. The pinned laureate rows hold Clifford G. Shull
  (1994), who is not the Clifford of the algebra; Simon van der Meer (1984), who is not the Simon
  of the algorithm; and Norman F. Ramsey (1989), who is not the Ramsey of ramsey_three_three. A
  gate matching surnames would authorise all three silently. The second failure mode is a
  surname matching no person at all: four FermionBridge names matched Fermi because "Fermion"
  contains it, and they name a particle class. Both are the failure of section 6, a test that
  reads like a check and is really a filter on the wrong thing, and both were found by asking
  whether the row names the person rather than whether the letters agree.
- deciding theorem: Iso.clauses_numbered (Iso.lean:169) decides the numbering is whole, with no
  gap and no repeat. Injectivity is already stated in this style by
  Iso.lead_status_clause_injective (:363).
- exit: as the iso rule does, exit 0 conforming and a nonconforming exit otherwise.

## 8. Lockstep, if a rename ever runs

The names are in the sealed published record, and a hook that refuses with the name of a theorem
that no longer exists is worse than no gate.

- README.md holds 1723 textbook_ occurrences; .zenodo.json holds 2509.
- The published server instructions quote the names, textbook_capacity_conserved among them.
- The repository hook refuses a write with textbook_google_one_door in its text, and the
  pre-push chain prints its verdict by name.
- Four generated TypeScript files follow the index and are never edited: the ISO register
  (b/4/2/5/4/0/d/7), the theorem index (3/f/0/e/7/a/6/f), the prose store (5/9/e/4/9/1/a/4) and
  the textbook index (2/8/8/8/a/c/c/4).
- The order is: Lean, then lake run index, then the generated TypeScript, then the one text that
  is at once the home page, the README, the npm package and the Zenodo record, then the re-seal,
  then the publish. The receipt changes with it.

The ISO register’s own JSON field names are a coordinated change of their own: witness is written
as a key by lean/tools/Iso.lean:32 and 47, declared in the row types at :79, :87 and :91, from
the structure fields Iso.lean:66 and :344, and read back as .witness at 63 sites in 26 files.

## 9. The next root, and what this does not decide

The names of the gap want a publication root in the shape NIST already has at
lean/Qpu/Processing/QuantumComputer/Cryostat.lean:52-57: a pinned content-addressed source, the
row quoted as the source states it, named definitions carrying it, the proof’s provenance in the
docstring, a #print axioms guard. arXiv metadata is dedicated CC0 1.0 and is pinnable; full text
is not, and arXiv’s API terms bar serving papers from your own servers. For the pre-arXiv work
the equivalent is Crossref or DataCite metadata. Every identifier must be resolved from the
source and pinned, never typed from memory.

Nothing here is renamed, and one more reason stands beside the owner’s ruling: a rename has to
move more than the Lean. The kernel index test compares the theorems a Lean source declares
against the generated index, and the test at b/6/d/7/9/a/2/a/index.test.ts also compares against
src/quantum/CATALOGUE.md, refusing an accepted theorem that carries no claim. So the Lean, the
index and the catalogue move together or the tree reds. When this was first written the index was
out of reach; 1deeea74d regenerated it, and main now holds eleven Laureate entries in the index
and six of its claims in the catalogue. That changes a rename cost, not the conclusion.

That gap is counted two ways and both belong here: the names whose work has no publication cited
anywhere, a floor of 39 and not a measurement, and the 39 base names carrying a person the
laureate rows do not reach. Euler, Pascal,
Gauss, Fermat and Fibonacci are in the second and not the first, since Mathlib names them.

- The vocabulary of 38 of the 39 standards the register names: the tree holds the reference, not
  the terms.
- AGENTS.md states that Lean names are textbook paths. If the prefix goes, that line is the
  owner’s to rewrite.
- Whether the tree’s existing ISO citations sit inside ISO’s licence terms is a question for the
  owner and their counsel, not for this document.
