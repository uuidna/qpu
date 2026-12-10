# quantumlib adapters for the qpu service

Fifteen thin adapters, one for each quantumlib repository. Each one takes a native object from its library, lets the
library serialise it, sends it to one tool of the qpu service in a single MCP `tools/call`, and returns the answer
unchanged. No adapter builds a circuit, checks a receipt, or knows the service's own formats.

| Adapter | Language | Native input | Sent to qpu |
|---|---|---|---|
| [Cirq](Cirq) | Python | `cirq.Circuit` | `circuit {cirq: cirq.to_json(circuit)}` |
| [ReCirq](ReCirq) | Python | `cirq.Circuit` of a ReCirq experiment | same |
| [OpenFermion-Cirq](OpenFermion-Cirq) | Python | `cirq.Circuit` | same |
| [qchack-2021-challenge](qchack-2021-challenge) | Python | `cirq.Circuit` of a challenge solution | same |
| [unitary](unitary) | Python | the `cirq.Circuit` of a `QuantumWorld` | same |
| [Qualtran](Qualtran) | Python | a `Bloq`, as its Cirq circuit | `fault-tolerant-design {cirq}` |
| [OpenFermion](OpenFermion) | Python | `FermionOperator` | `chemistry-simulation {fermion: str(operator)}` |
| [OpenFermion-FQE](OpenFermion-FQE) | Python | `FermionOperator` | same |
| [OpenFermion-Psi4](OpenFermion-Psi4) | Python | `MolecularData`, as its fermion operator | same |
| [OpenFermion-PySCF](OpenFermion-PySCF) | Python | `MolecularData`, as its fermion operator | same |
| [TypedUnits](TypedUnits) | Python | a length as `tunits.Value` | `chemistry-simulation {bond_length}` in ångström |
| [chromobius](chromobius) | Python | `stim.Circuit` | `circuit {stim: str(circuit)}` |
| [Stim](Stim) | C++ | `stim::Circuit` (its `str()`) | `circuit {stim}` |
| [tesseract-decoder](tesseract-decoder) | C++ | `stim::Circuit` (its `str()`) | `circuit {stim}` |
| [qsim](qsim) | C++ | circuit text as qsim reads it | `circuit {qsim}` |

## Layout

Each folder stands alone, so it can be lifted into its upstream repository as it is. That is why the small transport
file and the test stub are repeated in every folder. `tests/test_guard.py` fails when the copies differ.

- Python: `<package>/adapter.py` holds the one function, `run`; `<package>/transport.py` makes the one HTTP request.
- C++: `include/qpu_adapter.hpp` holds `run` and `run_text`; `src/qpu_transport.cpp` makes the request with libcurl.

## Tests

Each adapter's tests run from its own folder against a local stub, and need that adapter's library installed:

```bash
python -m unittest discover -s tests
```

Run the same command from this folder to check the folder's own rules: fifteen adapters, identical shared files, no
qpu logic in any source, a licence tag on every source, and the licence boundary written down.

## What the service refuses today

The adapters send everything untouched, so these come back as `invalid_params`:

- Stim noise and detector instructions. Real chromobius and tesseract-decoder circuits carry both.
- Cirq gates outside the set the service names in its refusal: X, Y, Z, H, S, T, CZ, CNOT, SWAP, TOFFOLI and PhasedXZ.
  Most OpenFermion-Cirq circuits carry others.

## Licence

Everything in this folder is licensed under Apache-2.0 ([LICENSE](LICENSE)), the licence of the quantumlib
repositories. It contains no qpu source. The qpu service, its source and everything it returns are licensed
CC-BY-NC-ND-4.0; calling the service means accepting that licence ([NOTICE](NOTICE)).
