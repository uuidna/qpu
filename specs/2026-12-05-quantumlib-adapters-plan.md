# quantumlib adapters in uuidna/qpu — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put all 15 quantumlib adapters in `adapters/quantumlib/` inside the qpu repo as Apache-2.0 pass-throughs that hold no qpu logic.

**Architecture:** Each adapter is a transport (one MCP `tools/call`, answer returned untouched) plus one `run` function that serialises a native object with its library's own serialiser. The transport and the test stub are byte-identical copies in every adapter so each folder can be lifted into its upstream repo alone; a guard test keeps the copies identical and the folder free of qpu logic.

**Tech Stack:** Python 3.9 standard library (`urllib`, `unittest`, `http.server`); cirq-core, stim, openfermion for tests; C++17 with libcurl.

**Spec:** `specs/2026-12-05-quantumlib-adapters-design.md`

## Global Constraints

- Worktree: `<qpu worktree>`, branch `quantumlib-adapters`, from qpu's local `origin/main`. All paths below are relative to it.
- Test environment: virtualenv at `$SCRATCH/venv` (`SCRATCH=/private/tmp/claude-501/s/397511269394/scratchpad`), with `cirq-core`, `stim`, `openfermion`. `$PY` means `$SCRATCH/venv/bin/python`.
- **No commit and no push** in any task. qpu commits must name a GitHub issue; the user supplies it afterwards.
- The 15 folders in `<workspace>/` are read, never changed or deleted.
- Python code runs on 3.9: `from __future__ import annotations`, `typing.Optional` at runtime.
- Every `.py`, `.cpp`, `.hpp` file starts with a comment line containing `SPDX-License-Identifier: Apache-2.0`.
- Default endpoint, verbatim: `https://qpu.uuidna.com/api/mcp`. Endpoint precedence: explicit argument, then env `QPU_MCP_URL`, then the default.
- Adapter version stays `1.1.1`. User agent: `quantumlib-qpu-adapter`.
- Nothing under `adapters/quantumlib/` may contain: a TypeScript or JavaScript file, `package.json`, `tsconfig.json`, qpu operation literals (`"gate"`, `operations`), `assert_proof_receipt`, `quantumlib_metadata`, `list_tools`, `tools/list`, `kQpuVersion`.
- Deviation from the spec, recorded: an adapter imports the library that owns the type it serialises. ReCirq, OpenFermion-Cirq, qchack-2021-challenge and unitary pass `cirq.Circuit`, so they import cirq; FQE, Psi4 and PySCF import openfermion; chromobius imports stim.

## Review Focus

1. A caller passes a parameter with the native key's name (`run(circuit, cirq="x")`): the native serialisation must win. Test in Task 2.
2. A caller passes the wrong type (`run("H 0")`): `TypeError` before any request is sent. Test in Tasks 2, 4, 5.
3. qpu refuses at tool level (`isError: true`): returned unchanged, not raised; a JSON-RPC `error` raises `RuntimeError` with qpu's message. Test in Task 2.
4. The reply arrives SSE-framed (`data: {...}`) instead of plain JSON: both are read. Test in Task 2.
5. C++ circuit text containing newlines, quotes, backslashes and tabs: the request body must still be valid JSON that round-trips the text. Test in Task 6.

---

### Task 1: Worktree, environment, licence files, guard test

**Files:**
- Create: `adapters/quantumlib/LICENSE`, `adapters/quantumlib/NOTICE`, `adapters/quantumlib/tests/test_guard.py`
- Modify: `LICENSE` (root)

**Interfaces:**
- Produces: the worktree and `$PY`; `adapters/quantumlib/tests/test_guard.py` (run with `$PY -m unittest discover -s adapters/quantumlib/tests -v`).

- [ ] **Step 1:** Create the worktree with superpowers:using-git-worktrees: `git -C <qpu checkout> worktree add ../qpu-adapters -b quantumlib-adapters origin/main`. If a qpu hook refuses, stop and report its message.
- [ ] **Step 2:** `python3 -m venv $SCRATCH/venv && $SCRATCH/venv/bin/pip install cirq-core stim openfermion`. Then try `pip install typedunits qualtran` and record whether each installs on Python 3.9.
- [ ] **Step 3:** Write `adapters/quantumlib/tests/test_guard.py` (stdlib `unittest`). Constants: `PYTHON = {"Cirq": "cirq_qpu", "ReCirq": "recirq_qpu", "OpenFermion-Cirq": "openfermion_cirq_qpu", "qchack-2021-challenge": "qchack_2021_challenge_qpu", "unitary": "unitary_qpu", "Qualtran": "qualtran_qpu", "OpenFermion": "openfermion_qpu", "OpenFermion-FQE": "openfermion_fqe_qpu", "OpenFermion-Psi4": "openfermion_psi4_qpu", "OpenFermion-PySCF": "openfermion_pyscf_qpu", "TypedUnits": "typedunits_qpu", "chromobius": "chromobius_qpu"}`, `CPP = ["Stim", "qsim", "tesseract-decoder"]`, `IMPORTS = {"Cirq": "cirq", "ReCirq": "cirq", "OpenFermion-Cirq": "cirq", "qchack-2021-challenge": "cirq", "unitary": "cirq", "Qualtran": "qualtran", "OpenFermion": "openfermion", "OpenFermion-FQE": "openfermion", "OpenFermion-Psi4": "openfermion", "OpenFermion-PySCF": "openfermion", "TypedUnits": "tunits", "chromobius": "stim"}`. Tests:
  - `test_all_fifteen_adapters_exist`: each name is a directory holding `README.md`.
  - `test_shared_files_are_identical`: `<pkg>/transport.py` equal across the 12; `tests/_stub.py` equal across all 15; `include/qpu_transport.hpp` and `src/qpu_transport.cpp` equal across the 3.
  - `test_no_qpu_logic_in_sources`: no `.py/.cpp/.hpp` file other than the guard itself contains any forbidden token from Global Constraints.
  - `test_no_typescript_client`: no `*.ts`, `*.js`, `package.json`, `tsconfig.json` anywhere under `adapters/quantumlib/`.
  - `test_every_source_carries_the_licence_tag`: the SPDX string is in the first three lines of every `.py/.cpp/.hpp`.
  - `test_each_python_adapter_imports_its_library`: `<pkg>/adapter.py` contains a line `import <IMPORTS[name]>`.
  - `test_licence_boundary_is_written`: `adapters/quantumlib/LICENSE` starts with `Apache License` (after whitespace), `adapters/quantumlib/NOTICE` contains `CC-BY-NC-ND-4.0`, root `LICENSE` contains ``Exception: the contents of the `adapters/quantumlib/` directory``.
- [ ] **Step 4:** Run the guard. Expected: FAIL (no adapters, no licence files).
- [ ] **Step 5:** Create `adapters/quantumlib/LICENSE` from the unmodified Apache-2.0 text (source: `node_modules/typescript/LICENSE.txt`; first confirm it begins `Apache License` / `Version 2.0, January 2004` and carries no added copyright line). Create `adapters/quantumlib/NOTICE` and insert the root `LICENSE` exception as its own paragraph directly after the sentence ending `International License.`, both with the exact wording in the spec's "Licence boundary" section.
- [ ] **Step 6:** Run the guard. Expected: only `test_licence_boundary_is_written` and `test_no_typescript_client` pass.

### Task 2: Python transport, test stub, Cirq adapter

**Files:**
- Create: `adapters/quantumlib/Cirq/cirq_qpu/__init__.py`, `adapters/quantumlib/Cirq/cirq_qpu/transport.py`, `adapters/quantumlib/Cirq/cirq_qpu/adapter.py`, `adapters/quantumlib/Cirq/tests/_stub.py`, `adapters/quantumlib/Cirq/tests/test_transport.py`, `adapters/quantumlib/Cirq/tests/test_adapter.py`, `adapters/quantumlib/Cirq/pyproject.toml`

**Interfaces:**
- Produces (copied verbatim by Tasks 3–5):
  - `transport.py`: `DEFAULT_ENDPOINT: str`; `call(tool: str, arguments: dict, *, endpoint: Optional[str] = None, timeout: float = 30.0) -> dict`. Posts `{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": tool, "arguments": arguments}}` with `content-type: application/json`, `accept: application/json, text/event-stream`. Returns the envelope's `result` unchanged. Raises `RuntimeError` on HTTP status ≥ 400 (message holds the status) and on a JSON-RPC `error` (message holds its `message`). Reads the first `data: ` line when present, else the whole body.
  - `tests/_stub.py`: `class Stub` — context manager; `Stub(reply: Optional[dict] = None, *, status: int = 200, sse: bool = False, rpc_error: Optional[dict] = None)`; `.url` (`http://127.0.0.1:<port>/api/mcp`); `.requests` (parsed JSON bodies, in order); `.headers` (lower-cased header dicts). It answers `{"jsonrpc": "2.0", "id": 1, "result": reply}` or, with `rpc_error`, `{"jsonrpc": "2.0", "id": 1, "error": rpc_error}`.
  - `adapter.py`: `run(circuit: cirq.Circuit, *, endpoint: Optional[str] = None, **params) -> dict` = `call("circuit", {**params, "cirq": cirq.to_json(circuit)}, endpoint=endpoint)`; `TypeError` unless `isinstance(circuit, cirq.Circuit)`.
  - `__init__.py` exports `run`. `pyproject.toml`: name `cirq-qpu`, version `1.1.1`, `license = { text = "Apache-2.0" }`, `requires-python = ">=3.9"`, `dependencies = ["cirq-core"]`, setuptools `packages = ["cirq_qpu"]`.

- [ ] **Step 1:** Write `tests/_stub.py`, then `tests/test_transport.py` with, against a `Stub`:
  - `test_posts_one_tools_call`: `stub.requests == [{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "circuit", "arguments": {"stim": "H 0"}}}]`; the accept header contains `application/json` and `text/event-stream`.
  - `test_returns_result_unchanged`: reply `{"content": [{"type": "text", "text": "{}"}], "structuredContent": {"qubits": 2}, "_meta": {"proof": {"answer": {"address": "a"}}}}` comes back equal.
  - `test_tool_refusal_is_returned_not_raised`: reply `{"isError": True, "structuredContent": {"error": "no", "code": "invalid_params"}}` comes back equal.
  - `test_rpc_error_raises_with_qpus_message`: `rpc_error={"code": -32602, "message": "gate DETECTOR is not one of X"}` → `RuntimeError` whose text contains `gate DETECTOR is not one of X`.
  - `test_http_error_raises_with_status`: `status=500` → `RuntimeError` containing `500`.
  - `test_reads_sse_framed_reply`: `sse=True` → same result as plain.
  - `test_explicit_endpoint_beats_environment`: with `QPU_MCP_URL` set to stub A and `endpoint=` stub B, only B receives; with no argument, A receives.
- [ ] **Step 2:** Write `tests/test_adapter.py`: circuit `cirq.Circuit(cirq.H(q0), cirq.CNOT(q0, q1))` on `cirq.LineQubit.range(2)`.
  - `test_sends_cirq_to_json_and_returns_reply_unchanged`: `run(circuit, endpoint=stub.url, repetitions=5)`; `stub.requests[0]["params"] == {"name": "circuit", "arguments": {"repetitions": 5, "cirq": cirq.to_json(circuit)}}`; `json.loads(sent)["cirq_type"] == "Circuit"`; return equals the stub's reply.
  - `test_native_argument_wins_over_param_of_same_name`: `run(circuit, endpoint=stub.url, cirq="other")` sends `cirq.to_json(circuit)`.
  - `test_rejects_non_circuit_before_any_request`: `run("H 0", endpoint=stub.url)` raises `TypeError`; `stub.requests == []`.
  - `test_live` (`skipUnless(os.environ.get("QPU_LIVE") == "1")`): `run(circuit)` returns a dict with `structuredContent`.
- [ ] **Step 3:** `cd adapters/quantumlib/Cirq && $PY -m unittest discover -s tests -v`. Expected: FAIL, `No module named 'cirq_qpu'`.
- [ ] **Step 4:** Implement `transport.py`, `adapter.py`, `__init__.py`, `pyproject.toml` to the interfaces above.
- [ ] **Step 5:** Re-run. Expected: all pass, `test_live` skipped.

### Task 3: The other four Cirq-circuit adapters

**Files (each `<Repo>` / `<pkg>`):** `adapters/quantumlib/<Repo>/<pkg>/{__init__,transport,adapter}.py`, `adapters/quantumlib/<Repo>/tests/{_stub,test_adapter}.py`, `adapters/quantumlib/<Repo>/pyproject.toml` for ReCirq / `recirq_qpu`, OpenFermion-Cirq / `openfermion_cirq_qpu`, qchack-2021-challenge / `qchack_2021_challenge_qpu`, unitary / `unitary_qpu`.

**Interfaces:**
- Consumes: `transport.py` and `_stub.py` from Task 2, copied byte-for-byte.
- Produces: ReCirq, OpenFermion-Cirq, qchack: `run(circuit: cirq.Circuit, *, endpoint=None, **params)` exactly as Cirq's. unitary: `run(world, *, endpoint=None, **params)` sending `cirq.to_json(world.circuit)`; `TypeError` unless `world.circuit` is a `cirq.Circuit`. pyproject names `recirq-qpu`, `openfermion-cirq-qpu`, `qchack-2021-challenge-qpu`, `unitary-qpu`; `dependencies = ["cirq-core"]`.

- [ ] **Step 1:** Write each `tests/test_adapter.py` with the same four tests as Task 2 Step 2. For unitary the native input is an object with a `.circuit` attribute; use `unitary.alpha.QuantumWorld` when `unitary` imports, else `types.SimpleNamespace(circuit=circuit)`, and the rejection test passes `types.SimpleNamespace(circuit="H 0")`.
- [ ] **Step 2:** Run each. Expected: FAIL, module missing.
- [ ] **Step 3:** Implement the four adapters.
- [ ] **Step 4:** Run each. Expected: pass, `test_live` skipped.

### Task 4: Fermion adapters

**Files:** same shape for OpenFermion / `openfermion_qpu`, OpenFermion-FQE / `openfermion_fqe_qpu`, OpenFermion-Psi4 / `openfermion_psi4_qpu`, OpenFermion-PySCF / `openfermion_pyscf_qpu`.

**Interfaces:**
- Produces: OpenFermion, FQE: `run(operator: openfermion.FermionOperator, *, endpoint=None, **params)` = `call("chemistry-simulation", {**params, "fermion": str(operator)}, endpoint=endpoint)`; `TypeError` otherwise. Psi4, PySCF: `run(molecule: openfermion.MolecularData, *, endpoint=None, **params)` sending `str(openfermion.get_fermion_operator(molecule.get_molecular_hamiltonian()))`; `TypeError` otherwise. `dependencies = ["openfermion"]`.

- [ ] **Step 1:** Tests. OpenFermion/FQE: `operator = FermionOperator("0^ 0", 1.0) + FermionOperator("1^ 1", 0.5)`; assert arguments `{"fermion": str(operator)}` and that the sent text contains the literals `[0^ 0]` and `[1^ 1]`; native-wins; `run("0^ 0")` → `TypeError`, no request; `test_live`. Psi4/PySCF: `molecule = MolecularData(filename=os.path.join(openfermion.config.DATA_DIRECTORY, "H2_sto-3g_singlet_0.7414"))`; `molecule.load()`; assert the sent text equals `str(get_fermion_operator(molecule.get_molecular_hamiltonian()))` and contains `[0^ 0]`; rejection of a `FermionOperator`; `test_live`.
- [ ] **Step 2:** Run. Expected: FAIL, module missing.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run. Expected: pass.

### Task 5: chromobius, TypedUnits, Qualtran

**Files:** same shape for chromobius / `chromobius_qpu`, TypedUnits / `typedunits_qpu`, Qualtran / `qualtran_qpu`.

**Interfaces:**
- chromobius: `run(circuit: stim.Circuit, *, endpoint=None, **params)` = `call("circuit", {**params, "stim": str(circuit)}, ...)`. `dependencies = ["stim"]`.
- TypedUnits: `run(bond_length: tunits.Value, *, endpoint=None, **params)` = `call("chemistry-simulation", {**params, "bond_length": bond_length[tunits.angstrom]}, ...)`. `dependencies = ["typedunits"]`. If `tunits` has no `angstrom`, use `bond_length[tunits.nm] * 10` and say so in the README.
- Qualtran: `run(bloq: qualtran.Bloq, *, endpoint=None, **params)` = `call("fault-tolerant-design", {**params, "cirq": cirq.to_json(bloq.as_composite_bloq().to_cirq_circuit())}, ...)`. `dependencies = ["qualtran", "cirq-core"]`.

- [ ] **Step 1:** Tests. chromobius: `stim.Circuit("H 0\nCNOT 0 1\nM 0 1")`; arguments `{"stim": str(circuit)}`; the sent text contains `CX 0 1` or `CNOT 0 1`; native-wins; `run("H 0")` → `TypeError`; `test_live`. TypedUnits and Qualtran: the same four tests on `0.7414 * tunits.angstrom` (sent number within 1e-9 of `0.7414`) and `qualtran.bloqs.basic_gates.Hadamard()`; the whole test class is `skipUnless` the library imports, with the reason naming the library.
- [ ] **Step 2:** Run. Expected: chromobius FAIL (module missing); the other two FAIL or skip.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run. Expected: chromobius passes; record by name which of TypedUnits/Qualtran ran and which were skipped.

### Task 6: C++ transport and the three C++ adapters

**Files (each of Stim, qsim, tesseract-decoder):** `adapters/quantumlib/<Repo>/include/qpu_transport.hpp`, `adapters/quantumlib/<Repo>/src/qpu_transport.cpp`, `adapters/quantumlib/<Repo>/include/qpu_adapter.hpp`, `adapters/quantumlib/<Repo>/tests/passthrough_main.cpp`, `adapters/quantumlib/<Repo>/tests/_stub.py`, `adapters/quantumlib/<Repo>/tests/test_adapter.py`, `adapters/quantumlib/<Repo>/CMakeLists.txt`, `adapters/quantumlib/<Repo>/Makefile`

**Interfaces (namespace `qpu_adapter`):**
- `qpu_transport.hpp` / `.cpp`, identical ×3: `struct Reply { long http_status; std::string body; };` (`body` is the JSON-RPC envelope with SSE framing removed); `std::string json_string(const std::string& text);` (a JSON string literal, quotes included; escapes `"`, `\`, and every byte below 0x20); `Reply call(const std::string& tool, const std::string& arguments_json, const std::string& endpoint = "");`. Throws `std::runtime_error` on a curl failure or a status outside 2xx.
- `qpu_adapter.hpp`, header-only. Stim and tesseract-decoder: `Reply run_text(const std::string& stim_text, const std::string& params_json = "{}", const std::string& endpoint = "");` and `template <class Circuit> Reply run(const Circuit& circuit, const std::string& params_json = "{}", const std::string& endpoint = "")` calling `run_text(circuit.str(), ...)`. qsim: `run_text(const std::string& qsim_text, ...)` and `Reply run(std::istream& circuit, ...)` sending the stream's whole content. The request arguments are the members of `params_json` followed by the native member (`"stim"` or `"qsim"`) last, so the native member wins.
- `tests/passthrough_main.cpp`: `argv[1]` endpoint, `argv[2]` params JSON, circuit text on stdin; calls `run` (Stim/tesseract through a local `struct Text { std::string s; std::string str() const { return s; } };`, qsim through `std::cin`); prints `reply.body`; exit 1 with the message on an exception.

- [ ] **Step 1:** Write `tests/test_adapter.py` (Python `unittest`): `setUpClass` builds with `c++ -std=c++17 -Wall -Wextra -Iinclude src/qpu_transport.cpp tests/passthrough_main.cpp -o <tmpdir>/passthrough -lcurl`. Tests, against a `Stub`:
  - `test_sends_circuit_text_and_prints_reply`: stdin `H 0\nCNOT 0 1\nM 0 1` (qsim: `2\n0 h 0\n1 cnot 0 1`), params `{"repetitions":5}`; `stub.requests[0]["params"] == {"name": "circuit", "arguments": {"repetitions": 5, "stim": <text>}}` (qsim: `"qsim"`); stdout parses to the stub's envelope.
  - `test_text_with_quotes_backslashes_and_tabs_round_trips`: stdin `H 0 # "a\\b"\tend\nM 0`; the received text equals it exactly.
  - `test_native_member_wins`: params `{"stim":"other"}` → received text is the stdin text.
  - `test_http_error_exits_nonzero`: `status=500` → exit code 1, stderr contains `500`.
- [ ] **Step 2:** Run in each folder with `$PY -m unittest discover -s tests -v`. Expected: FAIL at compile, files missing.
- [ ] **Step 3:** Implement transport, header and driver; `CMakeLists.txt` and `Makefile` build the same three files.
- [ ] **Step 4:** Run. Expected: pass in all three.

### Task 7: READMEs, guard green, whole-folder verification

**Files:**
- Create: `adapters/quantumlib/README.md`, `adapters/quantumlib/<Repo>/README.md` ×15

- [ ] **Step 1:** Write each adapter README: one sentence on what it passes and to which qpu tool, a five-line usage example, how to run its tests, and the licence boundary (adapter Apache-2.0; the service and its answers CC-BY-NC-ND-4.0). chromobius and tesseract-decoder say plainly that qpu refuses Stim noise and detectors today. `adapters/quantumlib/README.md` lists the 15 with the table from the spec.
- [ ] **Step 2:** Run every adapter's tests and the guard. Expected: guard fully green; every adapter passes; skips listed by name.
- [ ] **Step 3:** Contract check against the local qpu kernel (not a repo file): print each adapter's real payload from `$PY`, feed it to `handle` from `src/quantum/uuid/programs/3/8/5/9/0/2/0/f/index.ts`. Expected: an answer for the Cirq, Stim-text, qsim-text, fermion and bond-length payloads; `invalid_params` for a Stim circuit with `X_ERROR`.
- [ ] **Step 4:** qpu side: `git status --short` shows only `adapters/quantumlib/` and `LICENSE`; find qpu tests that read `LICENSE` or inventory the tree and run them.
- [ ] **Step 5:** Stop. Report what ran, what was skipped, and wait for the issue number before any commit.
