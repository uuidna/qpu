---
title: "Defensive publication"
description: "Every novelty, its proof of concept and the work, disclosed in full"
kind: defensive-publication
---

# Defensive publication

> Disclosed in full so that the disclosure itself protects the author's rights: it puts every novelty below into the state of the art on the
> date of the release that carries it, which Zenodo archives under a DOI. It is laid out as an application is (EPC Art. 78 to 85,
> PCT Rules 5 to 8). It is not a filed application, claims no patent and is not legal advice. The author and the DOI are the release's own
> citation record (CITATION.cff, .zenodo.json).

## Title

An exact quantum processing unit served over MCP, its theorems and its novelties

## Technical field

- flux-bias coil (IEC 60050-151 coil; Krantz et al. 2019, doi:10.1063/1.5089550)
- quantum communication, superdense coding and teleportation (ISO/IEC 4879:2024 3.6.1)
- physical qubit: Josephson junction (ISO/IEC 4879:2024 3.3.5; IEC 60050-815)
- physical qubit, transmon (ISO/IEC 4879:2024 3.3.5; Koch et al. 2007, doi:10.1103/PhysRevA.76.042319)
- quantum information (ISO/IEC 4879:2024 3.3.1)
- quantum register architecture
- gravitational equivalence and empirical antigravity bounds (CERN ALPHA-g 2023, NIST CODATA 2022)
- Hilbert space (ISO/IEC 4879:2024 3.2.1)
- operator (ISO/IEC 4879:2024 3.2.2)
- physical constant (SI 2019, ISO 80000-1)
- quantum entanglement (ISO/IEC 4879:2024 3.2.10)
- circuit-based quantum computing (ISO/IEC 4879:2024 3.4.13)
- quantum algorithm (ISO/IEC 4879:2024 3.4.9)
- quantum circuit (ISO/IEC 4879:2024 3.4.5)
- quantum computer design (ISO/IEC 4879:2024 3.4.10)
- quantum computer: dilution refrigerator (ISO/IEC 4879:2024 3.4.10; SI 2019 kelvin)
- control wiring (IEC 60050-131 attenuator; Krinner et al. 2019, doi:10.1140/epjqt/s40507-019-0072-0)
- quantum error correction (ISO/IEC 4879:2024 3.4.6)
- quantum gate (ISO/IEC 4879:2024 3.4.2, 3.4.3 unitary gate)
- quantum processor (ISO/IEC 4879:2024 3.4.8)
- tunable coupler (ISO/IEC 4879:2024 3.4.32; Yan et al. 2018, doi:10.1103/PhysRevApplied.10.054062)
- quantum processor, parallel layers (ISO/IEC 4879:2024 3.4.8)
- readout resonator (ISO/IEC 4879:2024 3.3.15 measurement; Koch et al. 2007, doi:10.1103/PhysRevA.76.042319)

## Background art

Each novelty below was searched against the published art before it was claimed as one; its dossier is the address it cites.

- `Polynomial.prod_cyclotomic_eq_X_pow_add_one`: prior art 8f1972b9-da78-721e-9d7e-cf6e117067ed

## Summary

A formally verified quantum processing unit served over the Model Context Protocol is disclosed: 23 theoretical uses, 1731 theorems the Lean kernel accepted on the standard axioms, and 1 statements with no Mathlib equivalent, each with its prior-art dossier. Every statement is disclosed in full with the source that proves it, so the disclosure enables a person skilled in the art to carry it out and fixes its date of publication by the DOI of the release that carries it.

## Brief description of the drawings

No drawings: the statements below, each with the source that proves it, are the disclosure.

## Detailed description

### flux-bias coil (IEC 60050-151 coil; Krantz et al. 2019, doi:10.1063/1.5089550)

Module `Qpu.Communication.Coil`, its draft: [communication-coil](./communication-coil.md).

### quantum communication, superdense coding and teleportation (ISO/IEC 4879:2024 3.6.1)

Module `Qpu.Communication.QuantumCommunication`, its draft: [communication-quantumcommunication](./communication-quantumcommunication.md).

### physical qubit: Josephson junction (ISO/IEC 4879:2024 3.3.5; IEC 60050-815)

Module `Qpu.Information.PhysicalQubit.JosephsonJunction`, its draft: [information-physicalqubit-josephsonjunction](./information-physicalqubit-josephsonjunction.md).

### physical qubit, transmon (ISO/IEC 4879:2024 3.3.5; Koch et al. 2007, doi:10.1103/PhysRevA.76.042319)

Module `Qpu.Information.PhysicalQubit.Transmon`, its draft: [information-physicalqubit-transmon](./information-physicalqubit-transmon.md).

### quantum information (ISO/IEC 4879:2024 3.3.1)

Module `Qpu.Information.QuantumInformation`, its draft: [information-quantuminformation](./information-quantuminformation.md).

### Address-defined qubit register layout

Module `Qpu.Information.Qubit`, its draft: [information-qubit](./information-qubit.md).

Problem: A quantum register needs a deterministic qubit layout with bounded local connectivity.

Solution: Arrange qubits in address-defined rows, couple adjacent qubits within each row, and couple corresponding qubits between consecutive rows.

Technical effect: The register has computable qubit and coupler counts for every supported width.

### gravitational equivalence and empirical antigravity bounds (CERN ALPHA-g 2023, NIST CODATA 2022)

Module `Qpu.Physics.EquivalencePrinciple`, its draft: [physics-equivalenceprinciple](./physics-equivalenceprinciple.md).

### Hilbert space (ISO/IEC 4879:2024 3.2.1)

Module `Qpu.Physics.HilbertSpace`, its draft: [physics-hilbertspace](./physics-hilbertspace.md).

### operator (ISO/IEC 4879:2024 3.2.2)

Module `Qpu.Physics.Operator`, its draft: [physics-operator](./physics-operator.md).

### physical constant (SI 2019, ISO 80000-1)

Module `Qpu.Physics.PhysicalConstant`, its draft: [physics-physicalconstant](./physics-physicalconstant.md).

### quantum entanglement (ISO/IEC 4879:2024 3.2.10)

Module `Qpu.Physics.QuantumEntanglement`, its draft: [physics-quantumentanglement](./physics-quantumentanglement.md).

### circuit-based quantum computing (ISO/IEC 4879:2024 3.4.13)

Module `Qpu.Processing.CircuitBasedQuantumComputing`, its draft: [processing-circuitbasedquantumcomputing](./processing-circuitbasedquantumcomputing.md).

### quantum algorithm (ISO/IEC 4879:2024 3.4.9)

Module `Qpu.Processing.QuantumAlgorithm`, its draft: [processing-quantumalgorithm](./processing-quantumalgorithm.md).

### quantum circuit (ISO/IEC 4879:2024 3.4.5)

Module `Qpu.Processing.QuantumCircuit`, its draft: [processing-quantumcircuit](./processing-quantumcircuit.md).

### quantum computer design (ISO/IEC 4879:2024 3.4.10)

Module `Qpu.Processing.QuantumComputer`, its draft: [processing-quantumcomputer](./processing-quantumcomputer.md).

### quantum computer: dilution refrigerator (ISO/IEC 4879:2024 3.4.10; SI 2019 kelvin)

Module `Qpu.Processing.QuantumComputer.Cryostat`, its draft: [processing-quantumcomputer-cryostat](./processing-quantumcomputer-cryostat.md).

### control wiring (IEC 60050-131 attenuator; Krinner et al. 2019, doi:10.1140/epjqt/s40507-019-0072-0)

Module `Qpu.Processing.QuantumComputer.Wiring`, its draft: [processing-quantumcomputer-wiring](./processing-quantumcomputer-wiring.md).

### quantum error correction (ISO/IEC 4879:2024 3.4.6)

Module `Qpu.Processing.QuantumErrorCorrection`, its draft: [processing-quantumerrorcorrection](./processing-quantumerrorcorrection.md).

### quantum gate (ISO/IEC 4879:2024 3.4.2, 3.4.3 unitary gate)

Module `Qpu.Processing.QuantumGate`, its draft: [processing-quantumgate](./processing-quantumgate.md).

### quantum processor (ISO/IEC 4879:2024 3.4.8)

Module `Qpu.Processing.QuantumProcessor`, its draft: [processing-quantumprocessor](./processing-quantumprocessor.md).

### tunable coupler (ISO/IEC 4879:2024 3.4.32; Yan et al. 2018, doi:10.1103/PhysRevApplied.10.054062)

Module `Qpu.Processing.QuantumProcessor.Coupler`, its draft: [processing-quantumprocessor-coupler](./processing-quantumprocessor-coupler.md).

### quantum processor, parallel layers (ISO/IEC 4879:2024 3.4.8)

Module `Qpu.Processing.QuantumProcessor.Layers`, its draft: [processing-quantumprocessor-layers](./processing-quantumprocessor-layers.md).

### readout resonator (ISO/IEC 4879:2024 3.3.15 measurement; Koch et al. 2007, doi:10.1103/PhysRevA.76.042319)

Module `Qpu.Processing.QuantumProcessor.ReadoutResonator`, its draft: [processing-quantumprocessor-readoutresonator](./processing-quantumprocessor-readoutresonator.md).

## Disclosed novelties

### 1. `Polynomial.prod_cyclotomic_eq_X_pow_add_one`

`X ^ n + 1` is the product of the cyclotomic polynomials `Φ_d` over the divisors `d` of `2 n` that do not divide
`n`, for `0 &lt; n` over any commutative ring. Proposed for Mathlib beside `prod_cyclotomic_eq_X_pow_sub_one`.
Prior art: 8f1972b9-da78-721e-9d7e-cf6e117067ed (lean/dossiers/Polynomial.prod_cyclotomic_eq_X_pow_add_one.md)

```lean
∀ {n : ℕ},
  0 < n →
    ∀ (R : Type u_1) [inst : CommRing R],
      ∏ d ∈ (2 * n).divisors \ n.divisors, Polynomial.cyclotomic d R = Polynomial.X ^ n + 1
```

## Industrial applicability

- The register has computable qubit and coupler counts for every supported width.

## Abstract

A formally verified quantum processing unit served over the Model Context Protocol is disclosed: 23 theoretical uses, 1731 theorems the Lean kernel accepted on the standard axioms, and 1 statements with no Mathlib equivalent, each with its prior-art dossier. Every statement is disclosed in full with the source that proves it, so the disclosure enables a person skilled in the art to carry it out and fixes its date of publication by the DOI of the release that carries it.
