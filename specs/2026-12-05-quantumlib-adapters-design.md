# Design: quantumlib adapters inside uuidna/qpu

Date: 2026-12-05. Status: awaiting approval. Nothing is built yet.

## Intent

Put the 15 quantumlib adapters in one place, inside `uuidna/qpu`, under the quantumlib licence (Apache-2.0), so qpu
can contribute them upstream. Each adapter is a pass-through: it takes a native object from its library, hands the
parameters to qpu, and returns qpu's answer unchanged. qpu stays CC-BY-NC-ND-4.0; whoever calls it accepts that.

## Goals, non-goals, anti-goals

- **Goals.** One `adapters/quantumlib/` folder in qpu holding all 15. Apache-2.0 on that folder only. No qpu logic in any adapter.
  Every adapter imports its own library and sends what that library itself serialises.
- **Non-goals.** Opening pull requests on quantumlib (each is a separate, outward step that needs your go-ahead and
  Google's contributor agreement). Changing qpu's tools. Deleting the 15 folders in the workspace root.
- **Anti-goals.** An adapter that works without its library installed. An adapter that builds circuits, checks
  receipts, or knows qpu's own operation format. Any qpu source ending up under Apache-2.0.

## Constraints found

- qpu already reads native formats, so no translation code is needed: `circuit` takes `cirq.to_json` output, Stim
  text, qsim text and OpenQASM; `chemistry-simulation` takes an OpenFermion operator as printed, or a bond length;
  `fault-tolerant-design` takes Cirq JSON.
- qpu's `circuit` refuses Stim noise and annotations today (`X_ERROR`, `DETECTOR` answer `invalid_params`).
- qpu's `LICENSE` covers all its source, so the Apache folder needs a written exception.
- qpu's TypeScript build and tests only look at `src/quantum`, `scripts` and `alpine`; `adapters/quantumlib/` does not touch them.
- qpu commits must name a GitHub issue, and GitHub is unreachable from this machine today.
- This machine has Python 3.9.6 only, no cmake, and none of the quantum libraries installed.

## Approaches

1. **One `adapters/quantumlib/` folder in qpu, each adapter self-contained (chosen).** Matches your instruction. Each adapter can
   be lifted into its upstream repo as-is. Cost: the small transport file is repeated in every adapter.
2. **A separate `uuidna/qpu-adapters` repo.** One licence per repo is the cleanest boundary, but you asked for them
   under `uuidna/qpu`.
3. **Generate the adapters from qpu's repository table.** Keeps 15 in step automatically, but a generator cannot know
   each library's own serialiser, so it would produce generic wrappers again.

## Design

**Changed while building (2026-12-05).** The folder is `adapters/quantumlib/`, not `adapters/` as first approved:
qpu's main already holds `adapters/classical/` under MIT, so the Apache-2.0 exception names the one folder it covers.
The Qualtran adapter needs `qualtran>=0.7` and Python 3.10 or newer, as does TypedUnits.

**Layout.** `adapters/quantumlib/<Repo>/` with the library's own language: a package (Python) or `include/` + `src/` (C++),
`tests/`, `README.md`, and `pyproject.toml` or `CMakeLists.txt`. `adapters/quantumlib/LICENSE` is the Apache-2.0 text and
`adapters/quantumlib/NOTICE` states the boundary. Every source file carries `SPDX-License-Identifier: Apache-2.0`.

**The pass-through rule.** An adapter has two files of code:
- *transport*: POST one MCP `tools/call` to the endpoint (default `https://qpu.uuidna.com/api/mcp`, overridable) and
  return the result untouched. It raises only on HTTP or JSON-RPC failure.
- *adapter*: one function that takes a native object, serialises it with the library's own serialiser, and calls the
  transport. Extra keyword arguments are forwarded as qpu parameters without inspection.

**Removed from today's adapters.** The TypeScript clients, hard-coded circuits (`bell_state`, `echo_probe`,
`hydrogen_*`, `steane_correction`, the algorithm wrappers), `quantumlib_metadata`, receipt validation, tool listing,
and the pinned qpu version.

**What each adapter passes.**

| Adapter | Language | Native input | Sent to qpu |
|---|---|---|---|
| Cirq | Python | `cirq.Circuit` | `circuit {cirq: cirq.to_json(circuit)}` |
| ReCirq | Python | `cirq.Circuit` from a ReCirq experiment | same |
| OpenFermion-Cirq | Python | `cirq.Circuit` | same |
| qchack-2021-challenge | Python | `cirq.Circuit` (a challenge solution) | same |
| unitary | Python | the `cirq.Circuit` of a `QuantumWorld` | same |
| Qualtran | Python | a `Bloq`, as its Cirq circuit | `fault-tolerant-design {cirq}` |
| OpenFermion | Python | `FermionOperator` | `chemistry-simulation {fermion: str(operator)}` |
| OpenFermion-FQE | Python | `FermionOperator` | same |
| OpenFermion-Psi4 | Python | `MolecularData`, as its fermion operator | same |
| OpenFermion-PySCF | Python | `MolecularData`, as its fermion operator | same |
| TypedUnits | Python | a length as `tunits.Value` | `chemistry-simulation {bond_length}` in ångström |
| Stim | C++ | `stim::Circuit` (its `str()`) | `circuit {stim}` |
| qsim | C++ | circuit text as qsim reads it | `circuit {qsim}` |
| tesseract-decoder | C++ | `stim::Circuit` (its `str()`) | `circuit {stim}` |
| chromobius | Python | `stim.Circuit` | `circuit {stim}` |

Of the three you asked to keep, TypedUnits turned out to have something real to pass (a length). The two decoders,
tesseract-decoder and chromobius, are stubs: a decoder's circuits carry noise and detectors, which qpu refuses today,
so they will answer `invalid_params` for real decoder inputs until qpu gains a door for them.

**Licence boundary, exact wording.**

Added to qpu's root `LICENSE`:

> Exception: the contents of the `adapters/quantumlib/` directory are licensed under the Apache License, Version 2.0
> (see `adapters/quantumlib/LICENSE`). They contain no qpu source. This exception covers nothing outside that directory.

`adapters/quantumlib/NOTICE`:

> Copyright 2026 Tsvetan Rouschev. These adapters are licensed under the Apache License, Version 2.0. They only pass
> parameters to the qpu service. The service at qpu.uuidna.com, its source, and everything it returns are licensed
> CC-BY-NC-ND-4.0; calling the service means accepting that licence.

**Tests.**
- Offline, per adapter, with the real library: a local stub server records the request; the test asserts the
  argument equals the library's own serialisation and that the reply comes back unchanged.
- A live smoke test per adapter, skipped unless `QPU_LIVE=1`.
- One guard test over the folder: fails if an adapter source contains qpu operation literals, a receipt check, or a
  TypeScript client, or if the repeated transport files differ.

**Where the work happens.** A new worktree `qpu-adapters` on a new branch from `origin/main`, like the other
`qpu-*` folders. The adapters' current state, uncommitted edits included, is the starting point. Nothing is committed
or pushed until you give the issue number.

## Calls I made (correct any)

- Apache-2.0 is the quantumlib licence (from memory; GitHub was unreachable to confirm).
- C++ adapters stay C++ and keep libcurl; they take the circuit as the string the library's own `str()` returns, so
  they compile without the upstream headers.
- Five adapters send the same `cirq.to_json` payload; they stay separate folders so each maps to its upstream repo.
- No CI workflow is added yet; qpu's workflows are driven by its own runner.

## Needs from you

1. Approval of this design, including the two licence paragraphs.
2. Permission to install test libraries from PyPI into a throwaway virtualenv: `cirq-core`, `stim`, `openfermion`.
   Qualtran and TypedUnits need a newer Python than the 3.9.6 installed here; without one, their tests are written
   but not run on this machine.
3. Later, the qpu issue number to name in the commit.
