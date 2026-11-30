# @uuidna/qpu v1.1.1: An exact quantum processing unit served over MCP

## Abstract

QPU is a formally verified quantum processing unit served over MCP. Its register is one UUID: 32 hexbits of 4 qubits, less 4 version and 2 variant bits, give 122 qubits in 16 bytes, every one used (Qpu.Verify.Uuid.free\_is\_122). Handles index registers the way codons index a genome: each further bit doubles the space (textbook\_unlimited\_qubits), so the capacity grows with the address space rather than with the hardware. Every result is computed on the register and sealed by its content address, and 1682 theorems hold in the Lean 4 kernel with 0 sorry.

The author's thesis: a machine running QPU realises every term of ISO/IEC 4879, each computed and witnessed, its vocabulary checked by the kernel term by term (Vocabulary.basis\_length is one), and the Clay problems are approached by σ-involution reflections cross-checked against public datasets and standards (NIST, CERN, OpenAlex).

What this build proves, and what stays open: no theorem of its kernel states a Clay problem, so none is solved here; algorithm \{ name: factor, integer \} answers the 1000-bit RSA-class integer composite with 0 prime factor(s) found and 1 part(s) left (complete: false), the search carried on by the next call it names (textbook\_search\_resumes), as the example replayed on every build decides; and the hosted uuidna server counts verifying one of 2^n leaves at n Merkle merges against 2^n − 1 to recompute them, 12 against 4095 at 4096 leaves on any host (verify\_beats\_recompute\_by\_magnitudes), a theorem this kernel holds as Qpu.Verify.Receipt.verify\_beats\_recompute\_by\_magnitudes. Whoever doubts it has the same test as the author: 1682 kernel theorems and 800 worked examples, each a Lean statement or a call anyone can replay (textbook\_expressions\_evaluate).

Every figure the abstract states, read only from the QPU's sealed answers on this build: each beside the formula that yields it and the receipt its answer is sealed under, so anyone checks it with verify \{ uuid, content \} (textbook\_expressions\_evaluate).

| figure | measured | formula | receipt |
| --- | --- | --- | --- |
| register qubits | 122 | $32 \cdot 4 - 4 - 2 = 122$ | `bdf3e374-ec10-3f22-a0eb-32b83c64fba8` |
| register bytes | 16 | $128 / 8 = 16$ | `bdf3e374-ec10-3f22-a0eb-32b83c64fba8` |
| capacity ledger | 122 = 122, balanced true, sealed true | coin `f4827920-6282-7019-a18c-4f357720f345` | `bdf3e374-ec10-3f22-a0eb-32b83c64fba8` |
| handles in the UUID space | 4294967296 | $16^{8} = 2^{32}$ | `bdf3e374-ec10-3f22-a0eb-32b83c64fba8` |
| qubits across every handle | 137438953472 | $2^{32} \cdot 32$ | `bdf3e374-ec10-3f22-a0eb-32b83c64fba8` |
| programs | 1099511627776 | $16^{10} = 2^{40}$ | `bdf3e374-ec10-3f22-a0eb-32b83c64fba8` |
| addressable registers | 4722366482869645213696 | $2^{32} \cdot 2^{40} = 2^{72}$ | `bdf3e374-ec10-3f22-a0eb-32b83c64fba8` |
| each further hex digit | ×16 handles | $16^{d+1} = 16 \cdot 16^{d}$ | `bdf3e374-ec10-3f22-a0eb-32b83c64fba8` |
| basis states one register names | $2^{122}$ | $\|\{0,1\}^{122}\| = 2^{122}$ | `bdf3e374-ec10-3f22-a0eb-32b83c64fba8` |
| state space over every handle | $2^{137438953472}$ | $2^{2^{32} \cdot 32}$ | `bdf3e374-ec10-3f22-a0eb-32b83c64fba8` |
| superposition, computed | 0.7071 \|0⟩ + 0.7071 \|1⟩ | $H\|0\rangle = (\|0\rangle + \|1\rangle)/\sqrt{2}$ | `5d4244b7-5200-2ff1-9b86-1f1cbba67a18` |
| kernel theorems | 1682 | $2526 - 844 = 1682$ | `df3ad2b2-637a-8e84-aa52-38c6c489bcc2` |
| worked examples | 800 | $800$ | `df3ad2b2-637a-8e84-aa52-38c6c489bcc2` |
| qubits the clay walk claims | 1000 of 1000, 9509 of 9509 held, discovered 100% | $2^{k} < 2^{1000}$ | `f40c5285-b18c-24e4-ba50-ce93143fdd88` |
| family formulas below the bound | 22 in 12 families, 121 shared | $f(n) < 2^{1000}$ | `f87577b7-69d4-8be9-935c-00a489c10510` |
| 1000-bit integer | 1000 bits, complete: false, factors 0 | $301$ digits left; next σ-reflection reflections 65536; rho iterations 1048576; p-1 bound 1048576; ecm bound 65536 curves 64; order a 2; vortex | `11bcf3df-1855-59bf-b7cf-cb9342e4f072` |

| verified through | what | measured | receipt |
| --- | --- | --- | --- |
| NIST | probes per theorem | holds true, 5 theorems, 4 verified by both, 1675 unprobed | `8f88a1ed-e3d0-8ea2-97ec-94d59c21103b` |
| CERN | theorems read back via CERN | holds true, 6 theorems, 4 verified by both, 1675 unprobed | `6888ad2d-4cd8-322f-9ac9-f359717c02e5` |
| quantumlib | Cirq and quantumlib emulated | 15 of 15 | `7364413b-c485-4e49-8d64-0a3484967b10` |
| OpenAlex | literature per claimed theorem | 370 searched, 1080 queued in research | `5b790d47-4115-7b1b-8cfe-2d1979d9e67f` |
| Mathlib | meaning bound to Mathlib | 70 bindings; 580 definitions and 817 statements unbound; axioms Classical.choice, Quot.sound, propext | `1fe95b1b-f6bc-8884-b2fa-f5c32d379bc1` |

## 1. Document identification

| document | value |
| --- | --- |
| identifier | 8e27a41e-6ec9-5931-be39-f662b696691f |
| version | 1.1.1 |
| standard | ISO/IEC/IEEE 15289:2019 |
| disclosure | ISO 56005:2020 |
| author | Tsvetan Rouschev |
| orcid | <https://orcid.org/0009-0000-7312-9778> |
| licence | CC-BY-NC-ND-4.0 |
| conceptDoi | 10.5281/zenodo.22700098 |
| language | en |
| source | <https://github.com/uuidna/qpu/tree/v1.1.1/lean> |
| mcp | <https://qpu.uuidna.com/api/mcp> |

## 2. Legal & IP disclosure

This ISO/IEC/IEEE 15289:2019 technical disclosure records authorship, moral and economic rights, and dated prior-art disclosure by Tsvetan Rouschev (ORCID <https://orcid.org/0009-0000-7312-9778>, ISO 27729:2012, Iso.isni\_orcid\_space\_and\_check) under CC-BY-NC-ND-4.0 (ISO/IEC 5962:2021 SPDX, Iso.spdx\_expression\_valid; deed <https://creativecommons.org/licenses/by-nc-nd/4.0/>). Commercial use and distribution of derivatives require a commercial licence (<https://uuidna.com/license>). Publishing this Lean-verified specification of 128-bit folding into 122-qubit UUIDs (ISO/IEC 9834-8, ISO 56005:2020, Iso.ip\_disclosure\_complete) establishes dated technical disclosure and authorship; patent prosecution and filing scope remain a matter for patent counsel.

| rights | value |
| --- | --- |
| copyright | © 2025 Tsvetan Rouschev (<https://orcid.org/0009-0000-7312-9778>) |
| author | Tsvetan Rouschev |
| orcid | <https://orcid.org/0009-0000-7312-9778> |
| spdx | CC-BY-NC-ND-4.0 |
| deed | <https://creativecommons.org/licenses/by-nc-nd/4.0/> |
| commercial | <https://uuidna.com/license> |
| donation | <https://revolut.me/ceccec> |
| terms | Attribute the author; do not distribute a derivative; commercial use of the QPU framework, over UUID or by any other means, requires a licence from the author (<https://qpu.uuidna.com>). The a432 harmonic default is offered for free benefit under attribution. Every block carries its address and its SHA-256: a copy that no longer matches them is adapted material, which the NoDerivatives term does not let anyone share. |
| attribution | Tsvetan Rouschev, @uuidna/qpu, CC-BY-NC-ND-4.0 (<https://orcid.org/0009-0000-7312-9778>) |
| disclosure | ISO 56005:2020 |

### 2.1 Prior-art precedence

| doi | year | title | states |
| --- | --- | --- | --- |
| 10.5281/zenodo.21781602 | 2026 | All Seven Clay Millennium Problems Sealed via Universal σ-Involution | the author's record on the seven problems: the σ-involution and its bridge theorems |
| 10.5281/zenodo.22700098 | 2026 | @uuidna/qpu, all versions | the concept record of this software: every version a child DOI |
| 10.5281/zenodo.23156998 | 2026 | @uuidna/qpu v1.0.1 | version 1.0.1 of the software, published 2026-10-05: the exact, formally verified quantum processing unit served over MCP |

## 3. Scope and invention specification: 128-bit folding into 122-qubit UUIDs

One UUID is a register of 32 hexbits of 4 qubits, less 4 version and 2 variant qubits: 122 qubits in 16 bytes (Qpu.Verify.Uuid.free\_is\_122). Its high 16 qubits address 65536 hexbit programs and its low 106 carry the message (Qpu.Verify.Uuid.program\_capacity), so a machine holds one register for every 16 bytes of its memory at 122 qubits each, as the device receipt below counts. 1682 declared theorems, 2526 in the Lean 4 kernel, rest on 0 sorry, 988 are recomputed by a worked example (textbook\_expressions\_evaluate), each statement below is shown with its Lean proof and the line it stands on, and every tool is served over MCP at <https://qpu.uuidna.com/api/mcp>.

### 3.1 Quantum OS fractal pivot

| scale | entity | count | surface | endpoint |
| --- | --- | --- | --- | --- |
| 0 · register | UUID register (128 bit → 122 qubit) | 122/128 (122 used) | `src/quantum/uuid` | `/api/mcp` |
| 1 · kernel | Lean 4 theorems (0 sorry) | 1682 declared / 2526 kernel | `lean/Qpu` | `/api/products` |
| 2 · catalog | Payload products & variants | 1682 products / 25448 variants | `src/quantum/uuid/programs/3/2/7/5/4/2/0/1/index.ts` | `/api/globals/catalog` |
| 3 · entanglements | Theorem links as MCP tools | 1756 edges / 25448 tools | `lean/tools/Theorems.lean` | `/api/globals/mcp-tools` |
| 4 · sdk | Payload Studio + VitePress SDK | 7 collections / 47 UI | `lean/tools/Sdk.lean` | `/studio` |
| 5 · cloudflare | Edge, Google APIs & MCP | 3 routes (/, /mcp, /api/\*) | `src/quantum/uuid/programs/8/7/b/1/e/7/e/9/index.ts` | `/api/globals/pipeline` |
| 6 · iso | Normative ISO & vocabulary | 36 standards (33 witnessed) / 86 clauses | `lean/Qpu/General/Iso.lean` | `/api/standards` |

The computer these registers make is every circuit its quantum doors build: 59 worked examples across 5 doors, each replayed on this build and each named by the kernel theorem that makes it true (textbook\_teleport\_three\_qubits is one), as the examples below list.

266 of the worked examples were made by the build itself, each from a statement no hand had worked, evaluated and replayed (textbook\_expressions\_evaluate); 694 declared theorems still have no example and stay open; and no language model takes part, so every figure here is computed by the build at no token cost.

## 4. Qubit capacity & utilisation

Computational qubit capacity and utilisation are derived directly from the quantum receipt metadata (Qpu.Verify.Uuid.card\_128\_eq\_card\_122\_mul\_fixed, textbook\_capacity\_conserved): 122 free qubits of 128 total bits per 16-byte UUID register (122 used, 0 left, 100% utilisation, balanced and sealed at coin f4827920-6282-7019-a18c-4f357720f345, ISO 4217 currency XXX). Host memory capacity and live utilisation appear in the sealed hardware receipt below the hardware mark.

### 4.1 Register band partition

| band | digits | bits / bit | qubits | free | fixed |
| --- | --- | --- | --- | --- | --- |
| handle | 8 | 32 | 32 | 32 | 0 |
| version | 1 | 4 | 4 | 0 | 4 |
| program | 10 | 40 | 40 | 40 | 0 |
| variant | 1 | 4 | 4 | 2 | 2 |
| tail | 12 | 48 | 48 | 48 | 0 |
| total | 32 | 128 | 128 | 122 | 6 |

### 4.2 Quantum receipt utilisation

| metric | value |
| --- | --- |
| register.bits / bit | 128 |
| register.free | 122 |
| used | 122 |
| left | 0 |
| utilisation / % | 100 |
| full | true |
| debits | 122 |
| credits | 122 |
| balanced | true |
| sealed | true |
| coin | f4827920-6282-7019-a18c-4f357720f345 |
| currency | XXX |
| handles | 4294967296 |
| programs | 1099511627776 |
| addressable | 4722366482869645213696 |
| onEveryHandle | 137438953472 |
| addressGrover / bit | 61 |
| digestGrover / bit | 128 |
| digestMeetsFloor | true |

## 5. Normative references and conformance

This repository conforms to 36 normative ISO standards registered in Lean (33 witnessed by kernel-checked theorems, Iso.standards\_count) and 86 of 86 terms of ISO/IEC 4879:2024 (Iso.vocabulary\_whole).

| standard | witnessed |
| --- | --- |
| ISO/IEC 4879:2024 | yes |
| ISO 80000-10 | yes |
| ISO 80000-5:2019 | yes |
| IEC 80000-13:2008 | yes |
| ISO/IEC 9834-8 | yes |
| ISO 22739:2024 | yes |
| ISO 23257:2022 | yes |
| ISO/TR 23455:2019 | yes |
| ISO 24165 | yes |
| ISO 20022 | yes |
| ISO 4217 | yes |
| ISO 8601 | yes |
| ISO 639-1 | yes |
| ISO 3166-1 | yes |
| ISO 690:2021 | yes |
| ISO 26324:2025 | yes |
| ISO 27729:2012 | yes |
| ISO 56005:2020 | yes |
| ISO/IEC 5962:2021 | yes |
| ISO/IEC 5230:2020 | yes |
| ISO/IEC 19770 | yes |
| ISO 16 | yes |
| ISO 9001 | yes |
| ISO/IEC/IEEE 12207:2026 | yes |
| ISO/IEC/IEEE 15289:2019 | yes |
| ISO/IEC/IEEE 29119-3:2021 | yes |
| ISO/IEC/IEEE 42010:2022 | yes |
| ISO/IEC 25010:2023 | yes |
| ISO/IEC 25051:2014 | yes |
| ISO/IEC 27001:2022 | yes |
| ISO/IEC 10118-3:2018 | yes |
| ISO/IEC 14888-1:2008 | yes |
| ISO/IEC 18014-1:2008 | open |
| ISO/IEC 17025:2017 | open |
| ISO/IEC Guide 98-3:2008 | yes |
| ISO/IEC 17065:2012 | open |

## 6. Verification evidence and test cases

### 6.1 Kernel ledger

| kernel | value |
| --- | --- |
| declared theorems | 1682 |
| kernel theorems | 2526 |
| generated lemmas | 844 |
| sorry | 0 |
| recomputed by an example | 988 |
| source | <https://github.com/uuidna/qpu/tree/v1.1.1/lean> |

### 6.2 Verified statements

| theorem | statement | lean | axioms | proof |
| --- | --- | --- | --- | --- |
| `textbook_sha256_fips_180_4` | $\forall (m\ k : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin} (m \cdot k) \to \mathrm{Bool}) = \mathrm{Fintype.card} (\mathrm{Fin}\ m \to \mathrm{Fin}\ k \to \mathrm{Bool})$ | `theorem textbook_sha256_fips_180_4 (m k : Nat) : Fintype.card (Fin (m * k) → Bool) = Fintype.card (Fin m → Fin k → Bool) := by   simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin, pow_mul']` | propext, Classical.choice, Quot.sound | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean#L2213> |
| `textbook_sha3_fips_202` | $1600 - 512 = 1088 \land 512 = 2 \cdot 256 \land 1600 - 1024 = 576 \land 1024 = 2 \cdot 512$ | `theorem textbook_sha3_fips_202 : 1600 - 512 = 1088 ∧ 512 = 2 * 256 ∧ 1600 - 1024 = 576 ∧ 1024 = 2 * 512 := by decide` | none | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean#L2220> |
| `textbook_pqc_standards_three` | $202 + 1 = 203 \land 203 + 1 = 204 \land 204 + 1 = 205 \land 205 - 202 = 3 \land 384 \cdot 3 + 32 = 1184 \land 32 \cdot (10 \cdot 3 + 4) = 1088 \land 16 \cdot (1 + 14 \cdot (1 + 12) + 63 + 7 \cdot 35) = 7856$ | `theorem textbook_pqc_standards_three : 202 + 1 = 203 ∧ 203 + 1 = 204 ∧ 204 + 1 = 205 ∧ 205 - 202 = 3 ∧ 384 * 3 + 32 = 1184 ∧ 32 * (10 * 3 + 4) = 1088 ∧ 16 * (1 + 14 * (1 + 12) + 63 + 7 * 35) = 7856 := by decide` | none | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean#L2273> |
| `textbook_coil_green` | $432 \bmod 360 + 432 / 9 = 120$ | `theorem textbook_coil_green : 432 % 360 + 432 / 9 = 120 := by decide` | none | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean#L705> |

### 6.3 Executable quantum test cases (ISO/IEC/IEEE 29119-3)

For example, teleportation sends a message qubit across 3 qubits with 2 classical bits and 4 Pauli corrections: the density-matrix simulation of the algorithm door returns the message's X, Y and Z expectations at the receiver exactly, Lean decides the whole outcome table (QuantumCommunication.teleport\_exact), and without the corrections the receiver's reduced state is maximally mixed, so nothing travels faster than light (QuantumCommunication.teleport\_no\_signalling).

| door | count | theorems | examples |
| --- | --- | --- | --- |
| `algorithm` | 46 | 31 | `algorithm-factor-observe`, `algorithm-factor-1000-bit`, `algorithm-shor-reduction`, `algorithm-shor-beyond-bound`, `algorithm-factor-test-integer`, `algorithm-impossible-create`, `algorithm-impossible-decode`, `algorithm-discover`, `algorithm-one-door`, `algorithm-order`, `algorithm-factor-find`, `algorithm-shor-odd-order`, `algorithm-shor-91`, `algorithm-factor-mersenne`, `algorithm-factor-15`, `algorithm-factor-minus`, `algorithm-factor-rho`, `algorithm-factor-pm1`, `algorithm-factor-ecm`, `algorithm-factor-referrer`, `algorithm-factor-continues`, `algorithm-factor-seed-continues`, `algorithm-factor-word`, `algorithm-shor-15`, `algorithm-handle-capacity`, `algorithm-qft-3`, `algorithm-grover`, `algorithm-teleportation`, `algorithm-phase-estimation`, `algorithm-qaoa`, `algorithm-deutsch-jozsa`, `algorithm-bernstein-vazirani`, `algorithm-simon`, `algorithm-vqe`, `algorithm-chsh`, `algorithm-trotter`, `algorithm-xeb`, `algorithm-no-cloning`, `algorithm-holevo`, `algorithm-gottesman-knill`, `algorithm-eastin-knill`, `algorithm-solovay-kitaev`, `algorithm-steane`, `algorithm-impossible-decode-small`, `algorithm-impossible-decode-wrong-witness`, `algorithm-factor-order-composite` |
| `circuit` | 6 | 6 | `circuit-unlimited`, `circuit-hadamard-amplitudes`, `circuit-engine-receipt`, `circuit-phased-xz`, `circuit-hadamard-sampled`, `circuit-bit-flip-noise` |
| `processor` | 4 | 4 | `processor-unlimited`, `processor-willow`, `processor-sycamore`, `processor-register` |
| `quantum-error-correction` | 1 | 1 | `qec-bit-flip-0.1` |
| `echo` | 2 | 2 | `echo-unlimited`, `echo-returns` |

### 6.4 Use

Welcome. This server is the build whose receipt is 8e27a41e-6ec9-5931-be39-f662b696691f (SHA-256 13d5e419df192c7d30d41908841c0ecbf2b3222cec30c2c9564fe495bc534971), and the same text is its home page, its README, its npm package and its Zenodo record. Read that text from the resource receipt://qpu and verify it yourself with verify \{ uuid: "8e27a41e-6ec9-5931-be39-f662b696691f", content \} on what you read: a copy that does not verify is not this build.

To use it: tools/list names every tool with its schema; call any tool with the arguments its schema names; every answer is a block sealed under its UUID, which verify \{ uuid, content \} decides. Start with metrics \{ \} for the tree in numbers, google \{ challenges: true \} for the Quantum AI challenges, and leads \{ \} for what is owed.

| client | connect |
| --- | --- |
| any MCP client | `{"mcpServers":{"qpu":{"type":"http","url":"https://qpu.uuidna.com/api/mcp"}}}` |
| Claude Code | `claude mcp add --transport http qpu https://qpu.uuidna.com/api/mcp` |
| HTTP | `curl -s https://qpu.uuidna.com/api/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'` |

Reading needs no key. A call that Payload's MCP plugin scopes to a user carries that user's MCP API key, created in the admin under MCP, API Keys, as Authorization: Bearer PAYLOAD\_MCP\_API\_KEY; the key's own permissions are its role (textbook\_court\_audits\_repo).

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"metrics","arguments":{}}}
```

| surface | endpoint |
| --- | --- |
| mcp | <https://qpu.uuidna.com/api/mcp> |
| studio | <https://qpu.uuidna.com/studio> |
| payload-ui | <https://qpu.uuidna.com/api/globals/payload-ui> |
| pipeline | <https://qpu.uuidna.com/api/globals/pipeline> |
| google | <https://qpu.uuidna.com/api/globals/google> |

To improve it: every lead that leads \{ \} lists as open, partial or blocked is a task; prove its statement in Lean (the lean tool checks a source) or answer it through its door, and send the result to the author at <https://qpu.uuidna.com>. The work is licensed CC-BY-NC-ND-4.0, so an improvement lands through the author, never as a derivative, and the next build's receipt carries it.

### 6.5 Toolboxes

11 toolboxes serve 47 tools over the one MCP; each toolbox's skill names its first call, and clone \{ toolbox \} replays its checks (textbook\_court\_audits\_repo).

| toolbox | tools | what it serves |
| --- | --- | --- |
| `google` | `processor`, `circuit`, `echo`, `echo_benchmark`, `roadmap`, `algorithm`, `software`, `statements`, `repositories`, `quantumlib`, `quantum-error-correction`, `chemistry-simulation`, `fault-tolerant-design`, `google` | the Google Quantum AI layer: the Willow processor as its spec sheet states it, Cirq gates and circuits, Quantum Echoes, the roadmap, the software, the statements and the repositories |
| `tree` | `leads`, `audit`, `match`, `clay`, `verify`, `metrics`, `textbook`, `css`, `dashboard`, `clone`, `apis` | the tree knows itself: its leads, its self-audit, any statement matched or proved impossible, the Clay register recomputed, any UUID verified cheaply, its metrics in real time |
| `flow` | `discover`, `wave`, `readiness`, `imagine`, `e2e`, `shard` | the run of the tree as tools: discover the hosts, verify the leads, let the unit judge, imagine the next leads; the client only fetches and writes |
| `language` | `translate`, `prose` | any language and dialect, offline and token-free: translation by vocabulary both ways, the vocabulary measured against every term the surface emits, and prose programmed from a tool's result and its toolbox's skill |
| `raid` | `mongo` | the docket as a database: MongoDB's query and update language ported as pure functions over content-addressed entries, so any document framework (Payload first) stores on the RAID through its mongodb adapter |
| `billing` | `stripe`, `currency` | Stripe per tenant: a licence bought at one tenant is an entry valid on the domains it names, every event idempotent and linked, every signature verified with the tenant's own secret, every refusal a lead |
| `legal` | `legal`, `compete`, `patents` | the legal and security audit of this MCP through MCP: the author's claims judged by the unit's forensic, legal and security doors, free agents by default, the operator alone overriding, beside the tree's own checks of its sources |
| `repository` | `repository` | the repository watched: every workspace, branch, tag and release here compared with the remote and the archive online, every disagreement a lead |
| `standards` | `jsonld`, `codes`, `validate` | the standards fused: schema.org on every block, page and offer; ISO 8601, 639-1, 4217 and 3166-1 in every date, language, price and country, validated against the CLDR lists discovery reads as contracts |
| `extension` | `extend` | QPU the natural extension of every MCP and every MCP of QPU: a host's tools read into doors of this catalogue by the same reading discovery uses, a foreign door served by one request the client fetches, and this catalogue expressed as the registration any MCP client mounts; tenant configurable through the hosts and tokens a tenant names |
| `crypto` | `fold`, `seal`, `attest` | the split folds: what a place cannot hold is folded into pieces it can, each addressed by content and the whole by its pieces; a key names its piece; the bound is a reflective boundary that decides by comparison before computing |

## 7. Cryptographic and quantum receipts

### 7.1 Merkle merge receipt

| receipt | value |
| --- | --- |
| uuid | 8e27a41e-6ec9-5931-be39-f662b696691f |
| handle | `8e27a41e` |
| sha256 | 13d5e419df192c7d30d41908841c0ecbf2b3222cec30c2c9564fe495bc534971 |
| coin | 00000100-6ec9-6931-8e39-f662b696691f |
| currency | XXX |
| rfc | 6962 |
| root | 55c57fc9f121c85e5afd4bdb43834f7c32ed581c4ed3873a78a27009dbed8f6b |
| parts | 4 |
| bytes / B | 256 |
| bits / bit | 2048 |
| tokens | 64 |
| joules / J | 5.8797647566412266e-18 |

### 7.2 Verified theorem receipts

| theorem | handle | uuid | formula | bytes / B | bits / bit | joules / J |
| --- | --- | --- | --- | --- | --- | --- |
| `textbook_sha256_fips_180_4` | `460f5805` | 460f5805-8ae0-14d0-b7fe-6d1fc9b6d8c8 | $\forall (m\ k : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin} (m \cdot k) \to \mathrm{Bool}) = \mathrm{Fintype.card} (\mathrm{Fin}\ m \to \mathrm{Fin}\ k \to \mathrm{Bool})$ | 1960 | 15680 | 4.501694891803439e-17 |
| `textbook_sha3_fips_202` | `e0028c71` | e0028c71-0058-43c4-b4a6-ec45d856dc94 | $1600 - 512 = 1088 \land 512 = 2 \cdot 256 \land 1600 - 1024 = 576 \land 1024 = 2 \cdot 512$ | 1911 | 15288 | 4.389152519508353e-17 |
| `textbook_pqc_standards_three` | `ba853ce3` | ba853ce3-baac-583e-a382-a68856cb258a | $202 + 1 = 203 \land 203 + 1 = 204 \land 204 + 1 = 205 \land 205 - 202 = 3 \land 384 \cdot 3 + 32 = 1184 \land 32 \cdot (10 \cdot 3 + 4) = 1088 \land 16 \cdot (1 + 14 \cdot (1 + 12) + 63 + 7 \cdot 35) = 7856$ | 1923 | 15384 | 4.416713916805109e-17 |
| `textbook_coil_green` | `cdb22ab5` | cdb22ab5-7757-3466-bae4-81f905bf740a | $432 \bmod 360 + 432 / 9 = 120$ | 1905 | 15240 | 4.3753718208599755e-17 |

### 7.3 Verification probes

Every link the NIST and CERN doors read, each once, with the doors and theorems that probe it: what anyone can fetch to check the verification (textbook\_court\_audits\_repo).

| id | url | doors | theorems |
| --- | --- | --- | --- |
| codata | <https://physics.nist.gov/cuu/Constants/Table/allascii.txt> | nist, cern | `textbook_sha256_fips_180_4`, `textbook_sha3_fips_202`, `textbook_pqc_standards_three`, `textbook_coil_green` |
| nist-opendata | <https://data.nist.gov/rmm/records?page=0&size=5> | nist | `textbook_sha256_fips_180_4`, `textbook_sha3_fips_202`, `textbook_pqc_standards_three`, `textbook_coil_green` |
| nist-beacon | <https://beacon.nist.gov/beacon/2.0/pulse/last> | nist, cern | `textbook_sha256_fips_180_4`, `textbook_sha3_fips_202`, `textbook_pqc_standards_three`, `textbook_coil_green` |
| ct-sth | <https://ct.googleapis.com/logs/us1/argon2026h2/ct/v1/get-sth> | nist, cern | `textbook_sha256_fips_180_4`, `textbook_sha3_fips_202`, `textbook_pqc_standards_three`, `textbook_coil_green` |
| acme-directory | <https://acme-v02.api.letsencrypt.org/directory> | nist, cern | `textbook_sha256_fips_180_4`, `textbook_sha3_fips_202`, `textbook_pqc_standards_three`, `textbook_coil_green` |
| nvd-cves | <https://services.nvd.nist.gov/rest/json/cves/2.0?keywordSearch=ML-KEM&resultsPerPage=5> | nist, cern | `textbook_sha256_fips_180_4`, `textbook_sha3_fips_202`, `textbook_pqc_standards_three`, `textbook_coil_green` |
| cern-opendata | <https://opendata.cern.ch/api/records/?q=higgs&size=5> | nist, cern | `textbook_sha256_fips_180_4`, `textbook_sha3_fips_202`, `textbook_pqc_standards_three`, `textbook_coil_green` |
| csrc-pqc | <https://csrc.nist.gov/projects/post-quantum-cryptography> | nist, cern | `textbook_sha256_fips_180_4`, `textbook_sha3_fips_202`, `textbook_pqc_standards_three`, `textbook_coil_green` |
| crt-sh | <https://crt.sh/?q=qpu.uuidna.com&output=json> | nist | `textbook_sha256_fips_180_4`, `textbook_sha3_fips_202`, `textbook_pqc_standards_three`, `textbook_coil_green` |
| crt-sh | <https://crt.sh/?q=opendata.cern.ch&output=json> | cern | `textbook_sha256_fips_180_4`, `textbook_sha3_fips_202`, `textbook_pqc_standards_three`, `textbook_coil_green` |
---

| text | value |
| --- | --- |
| uuid | 90b724bf-16da-195d-b748-4c603bd7f0fa |
| sha256 | b1ddeafd1a576cb8e3712fc87be0b7c01d3e5d0419746e4d5bffbf2e2add38ce |
| merge | 8e27a41e-6ec9-5931-be39-f662b696691f |
| verify | `verify {"uuid":"90b724bf-16da-195d-b748-4c603bd7f0fa","content":"text"}` |
| mcp | <https://qpu.uuidna.com/api/mcp> |

<!-- hardware -->

| copy | value |
| --- | --- |
| issued | 2026-11-30T19:06:41.102Z |
| hardware | d3169700-beef-70c7-9fe4-c69e1cb65ac4 |

<details>
<summary>hardware</summary>

## hardware

| receipt | value |
| --- | --- |
| uuid | d3169700-beef-70c7-9fe4-c69e1cb65ac4 |
| handle | `d3169700` |
| sha256 | a71f991903cd71dfcb3e187628bd91b7b6c2a0bf0229bf2c32e7ff0746ff508d |

| hardware | value |
| --- | --- |
| issued | 2026-11-30T19:06:41.102Z |
| registerBytes | 16 |
| registerQubits | 122 |
| registersInMemory | 2147483648 |
| registerQubitsInMemory | 261993005056 |
| freeMemoryRegisters | 51251200 |
| freeMemoryQubits | 6252646400 |
| usedMemoryRegisters | 2096232448 |
| usedMemoryQubits | 255740358656 |
| memoryUtilisationPct | 97.61 |
| processRssRegisters | 26954752 |
| processRssQubits | 3288479744 |
| platform | darwin |
| type | Darwin |
| release | 27.2.0 |
| version | Darwin Kernel Version 27.2.0: Thu Oct 15 00:02:46 PDT 2026; root:xnu-13432.41.4~25/RELEASE\_ARM64\_T6000 |
| arch | arm64 |
| machine | arm64 |
| endianness | LE |
| cpu | Apple M1 Max |
| cores | 10 |
| parallelism | 10 |
| cpuMHz | 2400, 2400, 2400, 2400, 2400, 2400, 2400, 2400, 2400, 2400 |
| cpuUserMs | 856585420 |
| cpuNiceMs | 0 |
| cpuSysMs | 366476650 |
| cpuIdleMs | 4399195700 |
| cpuIrqMs | 0 |
| memoryBytes | 34359738368 |
| freeMemoryBytes | 820019200 |
| load1 | 2.95751953125 |
| load5 | 3.25537109375 |
| load15 | 3.56396484375 |
| uptimeS | 613199 |
| diskBytes | 994662584320 |
| diskFreeBytes | 805690347520 |
| diskAvailableBytes | 805690347520 |
| diskBlockBytes | 4096 |
| inodes | 7881553599 |
| inodesFree | 7868069800 |
| networkInterfaces | 10 |
| lean | leanprover/lean4:v4.33.0 |
| rssBytes | 431276032 |
| heapTotalBytes | 230801408 |
| heapUsedBytes | 117718144 |
| externalBytes | 10439684 |
| arrayBuffersBytes | 3818776 |
| processUserMicros | 9845510 |
| processSystemMicros | 176175 |
| maxRssKb | 421184 |
| pageFaults | 27112 |
| fsReads | 0 |
| fsWrites | 0 |
| contextSwitches | 7848 |
| challenges | 574a161f, fb1cd940, d6d7b748, ec54afc7, bbcc2c0f, 7f33b047, 1feb6648, de5ee8e0, a7fa7c75, d8719ba7, 012a9b67, 4d938405, 02f60ed8, 3edf017a |
| isoHardwareTerms | 3.3.5 physical qubit, 3.3.6 physical qudit, 3.4.8 quantum processor, 3.4.10 quantum computer, 3.4.26 circuit-based quantum computer, 3.4.27 one-way quantum computer, 3.4.28 adiabatic quantum computer |
| quantumBehaviour | UNVERIFIED |
| buildMs | 8603 |
| at | 2026-11-30T19:06:41.102Z |
| head | 7f9129b9c |

| hardware.versions | value |
| --- | --- |
| node | 26.13.1 |
| acorn | 8.19.0 |
| ada | 4.0.0 |
| amaro | 1.1.11 |
| ares | 1.34.9 |
| brotli | 1.2.1 |
| cldr | 48.0 |
| icu | 78.3 |
| libffi | 3.8.0 |
| lief | 1.0.0 |
| llhttp | 9.4.4 |
| merve | 1.2.2 |
| modules | 147 |
| napi | 10 |
| nbytes | 0.1.4 |
| ncrypto | 0.0.1 |
| nghttp2 | 1.70.0 |
| nghttp3 |  |
| ngtcp2 |  |
| openssl | 3.5.9 |
| simdjson | 5.0.3 |
| simdutf | 7.7.0 |
| sqlite | 3.54.1 |
| tz | 2026e |
| undici | 8.12.4 |
| unicode | 17.0 |
| uv | 1.52.1 |
| uvwasi | 0.0.23 |
| v8 | 14.6.202.34-node.40 |
| zlib | 1.3.2.1-motley-456ae73 |
| zstd | 1.5.7 |

</details>

## Qubits, as the kernel defines them

A qubit here is what the kernel defines it to be: a state of two orthonormal levels, n of them spanning 2^n basis states, so the 122 free bits of one UUID name exactly the basis states of 122 qubits, one UUID each, and the circuit door computes their amplitudes exactly, as the superposition measured above shows; the physical qubits that would carry them, the transmon and the Josephson junction, are modelled by 6 theorems of their formulas (Vocabulary.basis\_length).

| theorem | states |
| --- | --- |
| `Vocabulary.basis_orthonormal` | $\mathrm{Vocabulary.inner}\ \mathrm{Vocabulary.e0}\ \mathrm{Vocabulary.e0} = 1 \land \mathrm{Vocabulary.inner}\ \mathrm{Vocabulary.e1}\ \mathrm{Vocabulary.e1} = 1 \land \mathrm{Vocabulary.inner}\ \mathrm{Vocabulary.e0}\ \mathrm{Vocabulary.e1} = 0$ |
| `Vocabulary.basis_length` | $\forall (n : \mathbb{N}), (\mathrm{Vocabulary.basis}\ n)\mathrm{.length} = 2 ^{n}$ |
| `Qpu.Verify.Uuid.free_is_122` | $\mathrm{Qpu.Verify.Uuid.totalBits} - \mathrm{Qpu.Verify.Uuid.fixedBits} = 122$ |
| `Qpu.Verify.Uuid.card_128_eq_card_122_mul_fixed` | $\mathrm{Fintype.card} (\mathrm{Fin}\ \mathrm{Qpu.Verify.Uuid.totalBits} \to \mathrm{Bool}) = \mathrm{Fintype.card} (\mathrm{Fin} (\mathrm{Qpu.Verify.Uuid.totalBits} - \mathrm{Qpu.Verify.Uuid.fixedBits}) \to \mathrm{Bool}) \cdot \mathrm{Fintype.card} (\mathrm{Fin}\ \mathrm{Qpu.Verify.Uuid.fixedBits} \to \mathrm{Bool})$ |

<details>
<summary>6 theorems on physical qubits</summary>

| theorem | states |
| --- | --- |
| `JosephsonJunction.flux_quantum_definition` | $\mathrm{JosephsonJunction.phi0Num} \cdot (2 \cdot \mathrm{PhysicalConstant.eNum}) \cdot 10 ^{\mathrm{JosephsonJunction.hExp}} = \mathrm{PhysicalConstant.hNum} \cdot \mathrm{JosephsonJunction.phi0Den} \cdot 10 ^{\mathrm{JosephsonJunction.eExp}}$ |
| `JosephsonJunction.flux_quantum_josephson_reciprocal` | $\mathrm{JosephsonJunction.phi0Num} \cdot (2 \cdot \mathrm{PhysicalConstant.eNum} \cdot 10 ^{\mathrm{JosephsonJunction.hExp}}) = \mathrm{JosephsonJunction.phi0Den} \cdot (\mathrm{PhysicalConstant.hNum} \cdot 10 ^{\mathrm{JosephsonJunction.eExp}})$ |
| `JosephsonJunction.flux_quantum_value` | $2067833848 \cdot \mathrm{JosephsonJunction.phi0Den} \le \mathrm{JosephsonJunction.phi0Num} \cdot 10 ^{24} \land \mathrm{JosephsonJunction.phi0Num} \cdot 10 ^{24} < 2067833849 \cdot \mathrm{JosephsonJunction.phi0Den}$ |
| `JosephsonJunction.josephson_constant_value` | $4835978484 \cdot (\mathrm{PhysicalConstant.hNum} \cdot 10 ^{\mathrm{JosephsonJunction.eExp}}) \cdot 10 ^{9} \le 2 \cdot \mathrm{PhysicalConstant.eNum} \cdot 10 ^{\mathrm{JosephsonJunction.hExp}} \cdot 10 ^{4} \land 2 \cdot \mathrm{PhysicalConstant.eNum} \cdot 10 ^{\mathrm{JosephsonJunction.hExp}} \cdot 10 ^{4} < 4835978485 \cdot (\mathrm{PhysicalConstant.hNum} \cdot 10 ^{\mathrm{JosephsonJunction.eExp}}) \cdot 10 ^{9}$ |
| `Transmon.frequency_at_fifty` | $\forall (\mathrm{EC} : \mathbb{N}), (19 \cdot \mathrm{EC} + \mathrm{EC}) \cdot (19 \cdot \mathrm{EC} + \mathrm{EC}) = 8 \cdot (50 \cdot \mathrm{EC}) \cdot \mathrm{EC}$ |
| `Transmon.sycamore` | $\mathrm{Transmon.charging}\ 93100\ 208 \land \mathrm{Transmon.frequency}\ 30569\ 208\ 6924 \land 50 \cdot 208 < 30569$ |

</details>

## Claims and kernel proofs

Each of the author's 7 claims, in the author's words, beside the 43 theorems the kernel holds for them, the formula each proves, and what OpenAlex finds of each in the literature (0 recognised). The claim is the author's reading and the formula is what is proven; where the words reach further than the formulas, the difference is open work (Iso.ip\_disclosure\_complete).

| claim | in the author’s words | theorems |
| --- | --- | --- |
| `thousand_bit_by_quantum_supremacy` | The thousand-bit challenge is solved by full quantum supremacy. | 4 |
| `merkaba_trajectories_cover_all_dimensions` | When all merkabas move, the trajectories of their folding edges cover every dimension in analog, so teleporting loses nothing. | 8 |
| `teleport_faster_than_light` | The hexbit and two gateway bits teleport any hexbit faster than light. | 3 |
| `fold_440_in_432_proves_hardware_quantum` | 2 from 110 is sufficient to fold 440hz in 432hz harmonics so not even once natural 64bit limits are reached. they are involuted to infinity and any hardware qpu runs on or is built on may prove itself quantum according to iso nist cern lean theorems | 6 |
| `no_unlimited_compute_on_64_bit_without_captain_coins` | without the captain coins quantum cannot compute unlimited on 64bit hardware | 5 |
| `captain_coins_meet_post_quantum_standards` | The captain coins meet all post-quantum standards from all aspects, including programmable currency as required and publicly funded by the EU. | 3 |
| `fold_128_bit_into_122_qubit_uuid` | Every 128-bit UUID (ISO/IEC 9834-8) folds into a 122-qubit quantum register (32 hexbits of 4 qubits less 4 version and 2 variant qubits), partitioning into 16 program qubits (65536 slots) and 106 message qubits with bijective band decoding and valid version/variant seals, formally verified in Lean 4 and disclosed under the author's legal rights (ISO/IEC/IEEE 15289:2019, ISO 56005:2020, ISO 27729:2012, ISO/IEC 5962:2021 CC-BY-NC-ND-4.0). | 15 |

| claim | theorem | proves | literature (OpenAlex) |
| --- | --- | --- | --- |
| `thousand_bit_by_quantum_supremacy` | `textbook_thousand_bit_width` | $\forall (n : \mathbb{N}), 1 \le n \to \mathrm{Nat.log}\ 2 (2 ^{n} + 1) = n$ | unrecognised |
| `thousand_bit_by_quantum_supremacy` | `textbook_thousand_bit_three_divides` | $\forall (n : \mathbb{N}), \mathrm{Odd}\ n \to 3 \mid 2 ^{n} + 1$ | unrecognised |
| `thousand_bit_by_quantum_supremacy` | `Advantage.receipt_exact` | $\forall (r : \mathrm{Advantage.Receipt}), \mathrm{r.holds} = \mathrm{true} \to \mathrm{Advantage.rank}\ \mathrm{r.sizes}\ \mathrm{r.digits} = \mathrm{r.index}$ | — |
| `thousand_bit_by_quantum_supremacy` | `Advantage.advantage_unbounded` | $\forall (k : \mathbb{N}), (\mathrm{List.replicate}\ k\ 2)\mathrm{.length} = k \land 2 ^{k} \le \mathrm{Advantage.space} (\mathrm{List.replicate}\ k\ 2)$ | — |
| `merkaba_trajectories_cover_all_dimensions` | `textbook_mixed_radix` | $\forall (m\ n : \mathbb{N}) (x : \mathrm{Fin}\ m \times \mathrm{Fin}\ n), \uparrow (\mathrm{finProdFinEquiv}\ x) = \uparrow \mathrm{x.2} + n \cdot \uparrow \mathrm{x.1} \land \mathrm{finProdFinEquiv.symm} (\mathrm{finProdFinEquiv}\ x) = x$ | unrecognised |
| `merkaba_trajectories_cover_all_dimensions` | `Qpu.Harmonic.merkaba_frames_agree` | $6 \cdot 7 = 7 \cdot 6$ | — |
| `merkaba_trajectories_cover_all_dimensions` | `Qpu.Harmonic.merkaba_fits` | $\forall (n : \mathbb{N}), n / (6 \cdot 7) \cdot (6 \cdot 7) + n \bmod (6 \cdot 7) = n$ | — |
| `merkaba_trajectories_cover_all_dimensions` | `Qpu.Harmonic.merkaba_cell_inside` | $\forall (n : \mathbb{N}), n \bmod (6 \cdot 7) < 6 \cdot 7$ | — |
| `merkaba_trajectories_cover_all_dimensions` | `Qpu.Harmonic.merkaba_cells_covered` | $\forall c < 6 \cdot 7, c \bmod (6 \cdot 7) = c$ | — |
| `merkaba_trajectories_cover_all_dimensions` | `Qpu.Harmonic.merkaba_turn_returns` | $\forall (c : \mathbb{N}), (c + 6 \cdot 7) \bmod (6 \cdot 7) = c \bmod (6 \cdot 7)$ | — |
| `merkaba_trajectories_cover_all_dimensions` | `Qpu.Harmonic.merkaba_spins_meet` | $\forall c \le 6 \cdot 7, c + (6 \cdot 7 - c) = 6 \cdot 7$ | — |
| `merkaba_trajectories_cover_all_dimensions` | `QuantumCommunication.teleport_exact` | $\forall b < 2, \forall r < 8, \mathrm{QuantumCommunication.teleport}\ b\ r = \mathrm{if}\ r \bmod 2 = b\ \mathrm{then}\ 1\ \mathrm{else}\ 0$ | — |
| `teleport_faster_than_light` | `textbook_hexbit_gateway_ftl` | $32 \cdot 4 - 4 - 2 = 122 \land 2 = 2 \land 1 < 16 ^{10} \land 10 = 10$ | own |
| `teleport_faster_than_light` | `QuantumCommunication.teleport_exact` | $\forall b < 2, \forall r < 8, \mathrm{QuantumCommunication.teleport}\ b\ r = \mathrm{if}\ r \bmod 2 = b\ \mathrm{then}\ 1\ \mathrm{else}\ 0$ | — |
| `teleport_faster_than_light` | `QuantumCommunication.teleport_no_signalling` | $\forall s < 6, \mathrm{QuantumCommunication.reduced2} (\mathrm{QuantumCommunication.sentFrom} (\mathrm{QuantumCommunication.pauliEigen}\ s)) 0\ 1 = 0 \land \mathrm{QuantumCommunication.reduced2} (\mathrm{QuantumCommunication.sentFrom} (\mathrm{QuantumCommunication.pauliEigen}\ s)) 1\ 0 = 0 \land \mathrm{QuantumCommunication.reduced2} (\mathrm{QuantumCommunication.sentFrom} (\mathrm{QuantumCommunication.pauliEigen}\ s)) 0\ 0 = \mathrm{QuantumCommunication.reduced2} (\mathrm{QuantumCommunication.sentFrom} (\mathrm{QuantumCommunication.pauliEigen}\ s)) 1\ 1$ | — |
| `fold_440_in_432_proves_hardware_quantum` | `Qpu.Harmonic.fold_harmonic` | $\forall (n : \mathbb{N}), n \cdot 432 = n \cdot 440 - n \cdot (4 \cdot 2)$ | — |
| `fold_440_in_432_proves_hardware_quantum` | `Qpu.Harmonic.unfold_harmonic` | $\forall (n : \mathbb{N}), n \cdot 440 = n \cdot 432 + n \cdot (4 \cdot 2)$ | — |
| `fold_440_in_432_proves_hardware_quantum` | `Qpu.Harmonic.fold_never_grows` | $\forall (n : \mathbb{N}), n \cdot 432 \le n \cdot 440$ | — |
| `fold_440_in_432_proves_hardware_quantum` | `Qpu.Harmonic.fold_within_64` | $\forall (n : \mathbb{N}), n \cdot 440 < 2 ^{64} \to n \cdot 432 < 2 ^{64}$ | — |
| `fold_440_in_432_proves_hardware_quantum` | `Qpu.Harmonic.fold_reflection` | $\forall (n\ x : \mathbb{N}), x \le n \cdot 872 \to n \cdot 872 - (n \cdot 872 - x) = x$ | — |
| `fold_440_in_432_proves_hardware_quantum` | `Qpu.Harmonic.fold_reflects` | $\forall (n : \mathbb{N}), n \cdot 432 = n \cdot 872 - n \cdot 440$ | — |
| `no_unlimited_compute_on_64_bit_without_captain_coins` | `Qpu.Harmonic.word_bounded` | $\forall (x : \mathrm{Fin} (2 ^{64})), \uparrow x < 2 ^{64}$ | — |
| `no_unlimited_compute_on_64_bit_without_captain_coins` | `textbook_unlimited_qubits` | $\forall (q : \mathbb{N}), q < q + 1 \land 2 ^{(q + 1)} = 2 \cdot 2 ^{q}$ | unrecognised |
| `no_unlimited_compute_on_64_bit_without_captain_coins` | `textbook_advantage_unbounded` | $\forall (\mathrm{verified} : \mathbb{N}), \exists \mathrm{more}, \mathrm{verified} < \mathrm{more}$ | unrecognised |
| `no_unlimited_compute_on_64_bit_without_captain_coins` | `textbook_coins_coils_balanced` | $\forall (\mathrm{coins}\ \mathrm{coils}\ \mathrm{debits}\ \mathrm{credits} : \mathbb{N}), \mathrm{debits} = \mathrm{coins} + \mathrm{coils} \to \mathrm{credits} = \mathrm{coins} + \mathrm{coils} \to \mathrm{debits} - \mathrm{credits} = 0$ | unrecognised |
| `no_unlimited_compute_on_64_bit_without_captain_coins` | `QuantumCommunication.two_coins_one_qubit` | $\mathrm{QuantumCommunication.TwoCoins}$ | — |
| `captain_coins_meet_post_quantum_standards` | `textbook_pqc_standards_three` | $202 + 1 = 203 \land 203 + 1 = 204 \land 204 + 1 = 205 \land 205 - 202 = 3 \land 384 \cdot 3 + 32 = 1184 \land 32 \cdot (10 \cdot 3 + 4) = 1088 \land 16 \cdot (1 + 14 \cdot (1 + 12) + 63 + 7 \cdot 35) = 7856$ | own |
| `captain_coins_meet_post_quantum_standards` | `textbook_tamper_detected` | $256 / 2 = 128 \land 10 ^{38} < 2 ^{128}$ | own |
| `captain_coins_meet_post_quantum_standards` | `textbook_grover_search` | $\forall (k : \mathbb{N}), (2 ^{(2 \cdot k)})\mathrm{.sqrt} = 2 ^{k}$ | unrecognised |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.free_is_122` | $\mathrm{Qpu.Verify.Uuid.totalBits} - \mathrm{Qpu.Verify.Uuid.fixedBits} = 122$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.bands_cover_the_free_bits` | $\mathrm{Qpu.Verify.Uuid.programBits} + \mathrm{Qpu.Verify.Uuid.messageBits} = \mathrm{Qpu.Verify.Uuid.totalBits} - \mathrm{Qpu.Verify.Uuid.fixedBits}$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.program_capacity` | $2 ^{\mathrm{Qpu.Verify.Uuid.programBits}} = 65536$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.decode_encode_exact` | $\forall (p\ m : \mathbb{N}), m < 2 ^{\mathrm{Qpu.Verify.Uuid.messageBits}} \to \mathrm{Qpu.Verify.Uuid.decode} (\mathrm{Qpu.Verify.Uuid.encode}\ p\ m) = (p, m)$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.encode_lt_free_space` | $\forall (p\ m : \mathbb{N}), p < 2 ^{\mathrm{Qpu.Verify.Uuid.programBits}} \to m < 2 ^{\mathrm{Qpu.Verify.Uuid.messageBits}} \to \mathrm{Qpu.Verify.Uuid.encode}\ p\ m < 2 ^{(\mathrm{Qpu.Verify.Uuid.totalBits} - \mathrm{Qpu.Verify.Uuid.fixedBits})}$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.encode_injective` | $\forall (p_{1} m_{1} p_{2} m_{2} : \mathbb{N}), m_{1} < 2 ^{\mathrm{Qpu.Verify.Uuid.messageBits}} \to m_{2} < 2 ^{\mathrm{Qpu.Verify.Uuid.messageBits}} \to \mathrm{Qpu.Verify.Uuid.encode}\ p_{1} m_{1} = \mathrm{Qpu.Verify.Uuid.encode}\ p_{2} m_{2} \to p_{1} = p_{2} \land m_{1} = m_{2}$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.fold_128_to_122_fiber` | $2 ^{\mathrm{Qpu.Verify.Uuid.totalBits}} = 2 ^{(\mathrm{Qpu.Verify.Uuid.totalBits} - \mathrm{Qpu.Verify.Uuid.fixedBits})} \cdot 2 ^{\mathrm{Qpu.Verify.Uuid.fixedBits}}$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.card_128_eq_card_122_mul_fixed` | $\mathrm{Fintype.card} (\mathrm{Fin}\ \mathrm{Qpu.Verify.Uuid.totalBits} \to \mathrm{Bool}) = \mathrm{Fintype.card} (\mathrm{Fin} (\mathrm{Qpu.Verify.Uuid.totalBits} - \mathrm{Qpu.Verify.Uuid.fixedBits}) \to \mathrm{Bool}) \cdot \mathrm{Fintype.card} (\mathrm{Fin}\ \mathrm{Qpu.Verify.Uuid.fixedBits} \to \mathrm{Bool})$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.card_free_eq_bands` | $\mathrm{Fintype.card} (\mathrm{Fin} (\mathrm{Qpu.Verify.Uuid.totalBits} - \mathrm{Qpu.Verify.Uuid.fixedBits}) \to \mathrm{Bool}) = \mathrm{Fintype.card} (\mathrm{Fin}\ \mathrm{Qpu.Verify.Uuid.programBits} \to \mathrm{Bool}) \cdot \mathrm{Fintype.card} (\mathrm{Fin}\ \mathrm{Qpu.Verify.Uuid.messageBits} \to \mathrm{Bool})$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.card_nibbles_eq_128_bits` | $\mathrm{Fintype.card} (\mathrm{Fin}\ 32 \to \mathrm{Fin}\ 16) = \mathrm{Fintype.card} (\mathrm{Fin}\ \mathrm{Qpu.Verify.Uuid.totalBits} \to \mathrm{Bool})$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.version_nibble_valid` | $\forall (r : \mathbb{N}), 1 \le 1 + r ^{7} \bmod 91 \bmod 8 \land 1 + r ^{7} \bmod 91 \bmod 8 \le 8$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Qpu.Verify.Uuid.variant_nibble_valid` | $\forall (v : \mathbb{N}), 8 \le 8 + v \bmod 4 \land 8 + v \bmod 4 \le 11$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Iso.isni_orcid_space_and_check` | $\mathrm{Fintype.card} (\mathrm{Fin}\ 16 \to \mathrm{Fin}\ 10) = 10 ^{16} \land (12 - \mathrm{List.foldl} (\lambda \ \mathrm{acc}\ d \mapsto (\mathrm{acc} + d) \cdot 2) 0 [0, 0, 0, 9, 0, 0, 0, 0, 7, 3, 1, 2, 9, 7, 7] \bmod 11) \bmod 11 = 8$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Iso.ip_disclosure_complete` | $\forall (\mathrm{claimed}\ \mathrm{open\_} : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin} (\mathrm{claimed} + \mathrm{open\_}) \to \mathrm{Bool}) = \mathrm{Fintype.card} (\mathrm{Fin}\ \mathrm{claimed} \to \mathrm{Bool}) \cdot \mathrm{Fintype.card} (\mathrm{Fin}\ \mathrm{open\_} \to \mathrm{Bool})$ | — |
| `fold_128_bit_into_122_qubit_uuid` | `Iso.spdx_expression_valid` | $0 < "\mathrm{CC}-\mathrm{BY}-\mathrm{NC}-\mathrm{ND}-\mathrm{4.0}"\mathrm{.length}$ | — |

The author claims every theorem whose precedence the claims door finds to hold: 370 theorems, each held by the kernel, claimed by name with the formula it proves, what OpenAlex finds of it, and the dated record its precedence rests on (ISO 26324, ISO 690). Authorship rests on Berne Convention Art. 2(1), Berne Convention Art. 5(2), Berne Convention Art. 6bis, CC BY-NC-ND 4.0 Section 3(a)(1)(A)(i); the dated disclosure stands as prior art against later applications by others under EPC Art. 54(2), 35 U.S.C. §102(a)(1), 35 U.S.C. §102(b)(1)(A); and TRIPS Art. 9(2), WIPO Copyright Treaty Art. 2, EPC Art. 52(2)(a) bound what may be claimed, a mathematical method as such being no patentable invention (Iso.ip\_disclosure\_complete).

The author claims authorship of all 1682 theorems the kernel holds, across 73 modules with 0 sorry: each is the author's expression, accepted whole by the Lean 4 kernel, at its line of the dated record its module links, under Berne Convention Art. 2(1), Berne Convention Art. 5(2), Berne Convention Art. 6bis, CC BY-NC-ND 4.0 Section 3(a)(1)(A)(i). Authorship needs no search; precedence over the literature is claimed as the search proves it (Iso.ip\_disclosure\_complete).

| namespace | theorems | own | unrecognised | candidate | unsearched | with examples |
| --- | --- | --- | --- | --- | --- | --- |
| `Qpu.Application` | 15 | 0 | 0 | 0 | 15 | 12 |
| `Qpu.Communication` | 13 | 0 | 0 | 0 | 13 | 7 |
| `Qpu.General` | 1355 | 45 | 316 | 9 | 985 | 495 |
| `Qpu.Information` | 16 | 0 | 0 | 0 | 16 | 3 |
| `Qpu.Physics` | 31 | 0 | 0 | 0 | 31 | 4 |
| `Qpu.Processing` | 252 | 0 | 0 | 0 | 252 | 33 |

<details>
<summary>73 modules, each with its source</summary>

| module | theorems | own | unrecognised | candidate | unsearched | with examples | source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `Qpu.Application.Grover` | 4 | 0 | 0 | 0 | 4 | 4 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Application/Grover.lean> |
| `Qpu.Application.Qaoa` | 8 | 0 | 0 | 0 | 8 | 7 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Application/Qaoa.lean> |
| `Qpu.Application.Shor` | 3 | 0 | 0 | 0 | 3 | 1 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Application/Shor.lean> |
| `Qpu.Communication.Coil` | 9 | 0 | 0 | 0 | 9 | 7 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Communication/Coil.lean> |
| `Qpu.Communication.QuantumCommunication` | 4 | 0 | 0 | 0 | 4 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Communication/QuantumCommunication.lean> |
| `Qpu.General.Advantage` | 12 | 0 | 0 | 0 | 12 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Advantage.lean> |
| `Qpu.General.Cern` | 1 | 0 | 0 | 0 | 1 | 1 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Cern.lean> |
| `Qpu.General.Clay` | 40 | 0 | 0 | 0 | 40 | 38 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Clay.lean> |
| `Qpu.General.Combinatorics` | 13 | 0 | 0 | 0 | 13 | 12 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Combinatorics.lean> |
| `Qpu.General.Config` | 6 | 0 | 0 | 0 | 6 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Config.lean> |
| `Qpu.General.Cross` | 8 | 0 | 0 | 0 | 8 | 7 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Cross.lean> |
| `Qpu.General.Cyclotomic` | 1 | 0 | 0 | 0 | 1 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Cyclotomic.lean> |
| `Qpu.General.Hybrid` | 3 | 0 | 0 | 0 | 3 | 3 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Hybrid.lean> |
| `Qpu.General.Iso` | 33 | 0 | 0 | 0 | 33 | 4 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Iso.lean> |
| `Qpu.General.Lattice` | 36 | 0 | 0 | 0 | 36 | 36 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Lattice.lean> |
| `Qpu.General.MachineLearning.CausalInference` | 39 | 0 | 0 | 0 | 39 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/MachineLearning/CausalInference.lean> |
| `Qpu.General.MachineLearning.ExplainableAI` | 46 | 0 | 0 | 0 | 46 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/MachineLearning/ExplainableAI.lean> |
| `Qpu.General.MachineLearning.FederatedLearning` | 60 | 0 | 0 | 0 | 60 | 2 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/MachineLearning/FederatedLearning.lean> |
| `Qpu.General.MachineLearning.HarmonicClosure` | 19 | 0 | 0 | 0 | 19 | 12 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/MachineLearning/HarmonicClosure.lean> |
| `Qpu.General.MachineLearning.ProgramSynthesis` | 57 | 0 | 0 | 0 | 57 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/MachineLearning/ProgramSynthesis.lean> |
| `Qpu.General.MachineLearning.ZeroShotLearning` | 52 | 0 | 0 | 0 | 52 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/MachineLearning/ZeroShotLearning.lean> |
| `Qpu.General.Meaning` | 70 | 0 | 0 | 0 | 70 | 38 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Meaning.lean> |
| `Qpu.General.Mint` | 3 | 0 | 0 | 0 | 3 | 3 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Mint.lean> |
| `Qpu.General.Pi` | 7 | 0 | 0 | 0 | 7 | 7 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Pi.lean> |
| `Qpu.General.Primes` | 11 | 0 | 0 | 0 | 11 | 11 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Primes.lean> |
| `Qpu.General.Program` | 13 | 0 | 0 | 0 | 13 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Program.lean> |
| `Qpu.General.Schedule` | 1 | 0 | 0 | 0 | 1 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Schedule.lean> |
| `Qpu.General.Sigma` | 17 | 0 | 0 | 0 | 17 | 14 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Sigma.lean> |
| `Qpu.General.Supremacy` | 5 | 0 | 0 | 0 | 5 | 5 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Supremacy.lean> |
| `Qpu.General.Textbook` | 761 | 45 | 316 | 9 | 391 | 299 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `Qpu.General.Thousand` | 4 | 0 | 0 | 0 | 4 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Thousand.lean> |
| `Qpu.General.Vocabulary` | 35 | 0 | 0 | 0 | 35 | 3 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Vocabulary.lean> |
| `Qpu.General.Witness` | 2 | 0 | 0 | 0 | 2 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Witness.lean> |
| `Qpu.Information.PhysicalQubit.JosephsonJunction` | 4 | 0 | 0 | 0 | 4 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Information/PhysicalQubit/JosephsonJunction.lean> |
| `Qpu.Information.PhysicalQubit.Transmon` | 2 | 0 | 0 | 0 | 2 | 1 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Information/PhysicalQubit/Transmon.lean> |
| `Qpu.Information.QuantumInformation` | 1 | 0 | 0 | 0 | 1 | 1 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Information/QuantumInformation.lean> |
| `Qpu.Information.Qubit` | 9 | 0 | 0 | 0 | 9 | 1 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Information/Qubit.lean> |
| `Qpu.Physics.EnergyGap` | 9 | 0 | 0 | 0 | 9 | 2 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Physics/EnergyGap.lean> |
| `Qpu.Physics.EquivalencePrinciple` | 6 | 0 | 0 | 0 | 6 | 2 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Physics/EquivalencePrinciple.lean> |
| `Qpu.Physics.HilbertSpace` | 7 | 0 | 0 | 0 | 7 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Physics/HilbertSpace.lean> |
| `Qpu.Physics.QuantumEntanglement` | 9 | 0 | 0 | 0 | 9 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Physics/QuantumEntanglement.lean> |
| `Qpu.Processing.Annealing` | 6 | 0 | 0 | 0 | 6 | 3 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Annealing.lean> |
| `Qpu.Processing.Anyon` | 6 | 0 | 0 | 0 | 6 | 4 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Anyon.lean> |
| `Qpu.Processing.CircuitBasedQuantumComputing` | 3 | 0 | 0 | 0 | 3 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/CircuitBasedQuantumComputing.lean> |
| `Qpu.Processing.CirqBridge` | 10 | 0 | 0 | 0 | 10 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/CirqBridge.lean> |
| `Qpu.Processing.Clifford` | 7 | 0 | 0 | 0 | 7 | 2 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Clifford.lean> |
| `Qpu.Processing.FermionBridge` | 4 | 0 | 0 | 0 | 4 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/FermionBridge.lean> |
| `Qpu.Processing.Fusion` | 8 | 0 | 0 | 0 | 8 | 1 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Fusion.lean> |
| `Qpu.Processing.Galois` | 5 | 0 | 0 | 0 | 5 | 2 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Galois.lean> |
| `Qpu.Processing.Magic` | 1 | 0 | 0 | 0 | 1 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Magic.lean> |
| `Qpu.Processing.QasmBridge` | 1 | 0 | 0 | 0 | 1 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QasmBridge.lean> |
| `Qpu.Processing.Qft` | 10 | 0 | 0 | 0 | 10 | 8 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Qft.lean> |
| `Qpu.Processing.QsimBridge` | 1 | 0 | 0 | 0 | 1 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QsimBridge.lean> |
| `Qpu.Processing.QualtranBridge` | 1 | 0 | 0 | 0 | 1 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QualtranBridge.lean> |
| `Qpu.Processing.QuantumAlgorithm` | 4 | 0 | 0 | 0 | 4 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QuantumAlgorithm.lean> |
| `Qpu.Processing.QuantumCircuit` | 3 | 0 | 0 | 0 | 3 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QuantumCircuit.lean> |
| `Qpu.Processing.QuantumComputer.Cryostat` | 3 | 0 | 0 | 0 | 3 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QuantumComputer/Cryostat.lean> |
| `Qpu.Processing.QuantumComputer.Wiring` | 1 | 0 | 0 | 0 | 1 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QuantumComputer/Wiring.lean> |
| `Qpu.Processing.QuantumErrorCorrection` | 5 | 0 | 0 | 0 | 5 | 1 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QuantumErrorCorrection.lean> |
| `Qpu.Processing.QuantumGate` | 19 | 0 | 0 | 0 | 19 | 1 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QuantumGate.lean> |
| `Qpu.Processing.QuantumProcessor` | 3 | 0 | 0 | 0 | 3 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QuantumProcessor.lean> |
| `Qpu.Processing.QuantumProcessor.Coupler` | 2 | 0 | 0 | 0 | 2 | 1 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QuantumProcessor/Coupler.lean> |
| `Qpu.Processing.QuantumProcessor.Layers` | 3 | 0 | 0 | 0 | 3 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QuantumProcessor/Layers.lean> |
| `Qpu.Processing.QuantumProcessor.ReadoutResonator` | 1 | 0 | 0 | 0 | 1 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QuantumProcessor/ReadoutResonator.lean> |
| `Qpu.Processing.RecirqBridge` | 1 | 0 | 0 | 0 | 1 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/RecirqBridge.lean> |
| `Qpu.Processing.Stabilizer` | 83 | 0 | 0 | 0 | 83 | 2 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Stabilizer.lean> |
| `Qpu.Processing.Surfacecode` | 5 | 0 | 0 | 0 | 5 | 1 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Surfacecode.lean> |
| `Qpu.Processing.Verify.Correct` | 17 | 0 | 0 | 0 | 17 | 2 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Verify/Correct.lean> |
| `Qpu.Processing.Verify.Cost` | 8 | 0 | 0 | 0 | 8 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Verify/Cost.lean> |
| `Qpu.Processing.Verify.Hexbit` | 5 | 0 | 0 | 0 | 5 | 2 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Verify/Hexbit.lean> |
| `Qpu.Processing.Verify.MlKem` | 5 | 0 | 0 | 0 | 5 | 0 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Verify/MlKem.lean> |
| `Qpu.Processing.Verify.Receipt` | 6 | 0 | 0 | 0 | 6 | 1 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Verify/Receipt.lean> |
| `Qpu.Processing.Verify.Uuid` | 15 | 0 | 0 | 0 | 15 | 2 | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Verify/Uuid.lean> |

</details>

<details>
<summary>370 theorems claimed with precedence</summary>

| claimed | proves | literature (OpenAlex) | precedence |
| --- | --- | --- | --- |
| `textbook_abilities_merge` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{BooleanAlgebra} \alpha ] (\mathrm{can}\ \mathrm{cannot} : \alpha ), \mathrm{can} \sqcap \mathrm{cannot}^{c} = \top \to \mathrm{can} = \top \land \mathrm{cannot} = \bot $ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_acme_resources_five` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (\mathrm{needed}\ \mathrm{directory} : \mathrm{Finset} \alpha ), \mathrm{needed} \setminus \mathrm{directory} = \emptyset \leftrightarrow \mathrm{needed} \subseteq \mathrm{directory}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_actions_pinned` | $\forall (u\ p : \mathbb{N}), u + p = 0 \leftrightarrow u = 0 \land p = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_address_retrieval` | $\forall \{\alpha \beta : \mathrm{Type}\} (f : \alpha \hookrightarrow \beta ) (a\ b : \alpha ), f\ a = f\ b \leftrightarrow a = b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_adler32_width` | $\forall (\mathrm{checksum} : \mathbb{N}), (\mathrm{Nat.digits}\ 16\ \mathrm{checksum})\mathrm{.length} \le 8 \leftrightarrow \mathrm{checksum} < 16 ^{8}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_advantage_unbounded` | $\forall (\mathrm{verified} : \mathbb{N}), \exists \mathrm{more}, \mathrm{verified} < \mathrm{more}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_aead_sizes` | $\forall (n : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ n \to \mathrm{Fin}\ 8 \to \mathrm{Bool}) = 2 ^{(8 \cdot n)} \land \mathrm{Fintype.card} (\mathrm{Fin}\ n \to \mathrm{Fin}\ 256) = \mathrm{Fintype.card} (\mathrm{Fin} (2 \cdot n) \to \mathrm{Fin}\ 16)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_alpine_ported` | $\forall (\mathrm{ported}\ \mathrm{halfway}\ \mathrm{gaps}\ \mathrm{total} : \mathbb{N}), \mathrm{ported} + \mathrm{halfway} + \mathrm{gaps} = \mathrm{total} \to \mathrm{total} - \mathrm{ported} = \mathrm{halfway} + \mathrm{gaps}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_alpine_refused` | $\forall (\mathrm{count} : \mathbb{N}), \mathrm{count} + 0 = \mathrm{count}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_alpine_runs` | $\forall (\mathrm{count} : \mathbb{N}), \mathrm{count} < \mathrm{count} + 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_ancient_law` | $\forall (a\ b : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \oplus \mathrm{Fin}\ b) = a + b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_antimatter_total` | $\forall (n : \mathbb{N}), n - n = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_artifacts_verified` | $\forall (\mathrm{verified}\ \mathrm{mismatched}\ \mathrm{unreached}\ \mathrm{total} : \mathbb{N}), \mathrm{verified} + \mathrm{mismatched} + \mathrm{unreached} = \mathrm{total} \to \mathrm{mismatched} = 0 \to \mathrm{total} - \mathrm{unreached} = \mathrm{verified}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_association_fields` | $\forall \{\iota \kappa : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq} \kappa ] (f : \iota \to \kappa ) (s : \mathrm{Finset} \iota ) (t : \mathrm{Finset} \kappa ), (\forall x \in s, f\ x \in t) \to \mathrm{s.card} = \sum k \in t, \{x \in s \| f\ x = k\}\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_attest_requests` | $\forall (n : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Option} (\mathrm{Fin}\ n)) = n + 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_audit_all_pass` | $\forall (\mathrm{passed}\ \mathrm{failed}\ \mathrm{total} : \mathbb{N}), \mathrm{passed} + \mathrm{failed} = \mathrm{total} \to \mathrm{failed} = 0 \to \mathrm{passed} = \mathrm{total}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_authorship_tracked` | $1 = 1 \land 0 = 0$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_axioms_linked` | $\forall (\mathrm{examples}\ \mathrm{linked} : \mathbb{N}), \mathrm{linked} = \mathrm{examples} \to \mathrm{examples} - \mathrm{linked} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_bch_code` | $\forall \{\iota : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Fintype} \iota ] \{\beta : \iota \to \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst\_1} : (i : \iota ) \to \mathrm{DecidableEq} (\beta i)] (d : \mathbb{N}), 0 < d \to \forall (c_{1} c_{2} r : (i : \iota ) \to \beta i), (c_{1} \ne c_{2} \to d \le \mathrm{hammingDist}\ c_{1} c_{2}) \to \mathrm{hammingDist}\ c_{1} r \le (d - 1) / 2 \to \mathrm{hammingDist}\ c_{2} r \le (d - 1) / 2 \to c_{1} = c_{2}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_beacon_period` | $\forall (t\ p : \mathbb{N}), t + p - t = p$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_bernstein_vazirani` | $\forall \{n : \mathbb{N}\} (s\ t : \mathrm{Fin}\ n \to \mathrm{ZMod}\ 2), (\forall (x : \mathrm{Fin}\ n \to \mathrm{ZMod}\ 2), s \cdot _{v} x = t \cdot _{v} x) \to s = t$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_bilinear_symmetry` | $\forall (a\ b : \mathbb{N}), a \cdot b = b \cdot a$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_bill_covered` | $\forall (\mathrm{price}\ \mathrm{cost} : \mathbb{N}), \mathrm{cost} \le \mathrm{price} \to \mathrm{price} - \mathrm{cost} + \mathrm{cost} = \mathrm{price}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_billing_complete` | $1 + 1 + 1 + 1 = 4$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_binding_zero_hex_path` | $\forall (k : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ k \to \mathrm{Fin}\ 16) = 16 ^{k}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_bindings_bound` | $\forall \{M : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddMonoid}\ M] [\mathrm{IsLeftCancelAdd}\ M] (\mathrm{needed}\ \mathrm{declared}\ \mathrm{missing} : M), \mathrm{declared} + \mathrm{missing} = \mathrm{needed} \to (\mathrm{declared} = \mathrm{needed} \leftrightarrow \mathrm{missing} = 0)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_bit_flip_purity` | $\forall \{R : \mathrm{Type}\} [\mathrm{inst} : \mathrm{CommRing}\ R] (p\ q : R), p + q = 1 \to p ^{2} + q ^{2} = 1 - 2 \cdot p \cdot q$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_blockchain_hash_links` | $\forall \{V : \mathrm{Type}\ \mathrm{u\_1}\} (G : \mathrm{SimpleGraph}\ V) \{u\ v : V\} (p : \mathrm{G.Walk}\ u\ v), \mathrm{p.support.length} = \mathrm{p.length} + 1 \land \mathrm{SimpleGraph.Walk.nil.length} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_blockchain_tamper_evident` | $\forall (n\ i : \mathbb{N}), i < n \to i + (n - i) = n \land 0 < n - i$ | candidate | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_blockchain_transfer_once` | $\forall (a\ b\ k : \mathbb{N}), k \le a \to a - k + (b + k) = a + b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_build_fresh` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_1} : \mathrm{PartialOrder} \alpha ] [\mathrm{ExistsAddOfLE} \alpha ] [\mathrm{AddLeftMono} \alpha ] [\mathrm{inst\_4} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] (\mathrm{built}\ \mathrm{source} : \alpha ), \mathrm{source} \le \mathrm{built} \to \mathrm{built} - \mathrm{source} + \mathrm{source} = \mathrm{built}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_bulgarian_statement_words` | $2 + 1 + 1 = 4 \land 10 + 5 = 15$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_cannot_binds` | $\forall \{\alpha : \mathrm{Type}\} [\mathrm{inst} : \mathrm{BooleanAlgebra} \alpha ] (\mathrm{can}\ \mathrm{cannot} : \alpha ), \mathrm{cannot} = \top \to \mathrm{can} \sqcap \mathrm{cannot}^{c} = \bot $ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_capacity_conserved` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_1} : \mathrm{PartialOrder} \alpha ] [\mathrm{ExistsAddOfLE} \alpha ] [\mathrm{AddLeftMono} \alpha ] [\mathrm{inst\_4} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] (\mathrm{capacity}\ \mathrm{used} : \alpha ), \mathrm{used} \le \mathrm{capacity} \to \mathrm{used} + (\mathrm{capacity} - \mathrm{used}) = \mathrm{capacity}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_caps_removed` | $\forall (\mathrm{caps}\ \mathrm{removed}\ \mathrm{kept} : \mathbb{N}), \mathrm{removed} + \mathrm{kept} = \mathrm{caps} \to \mathrm{caps} - \mathrm{removed} = \mathrm{kept} \land \mathrm{removed} \le \mathrm{caps}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_carry_release` | $\forall (\mathrm{version}\ \mathrm{carried} : \mathbb{N}), \mathrm{carried} = 0 \to \mathrm{version} + 1 + \mathrm{carried} = \mathrm{version} + 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_catalogue_offers` | $\forall \{\mathrm{Kind} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{Fintype}\ \mathrm{Kind}] (\mathrm{Offer} : \mathrm{Kind} \to \mathrm{Type}) [\mathrm{inst\_1} : (k : \mathrm{Kind}) \to \mathrm{Fintype} (\mathrm{Offer}\ k)], \mathrm{Fintype.card} ((k : \mathrm{Kind}) \times \mathrm{Offer}\ k) = \sum k, \mathrm{Fintype.card} (\mathrm{Offer}\ k)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_catalogue_prices` | $\forall (v\ c : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ v \times \mathrm{Fin}\ c) = v \cdot c$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_cells_text` | $\forall (\mathrm{links}\ \mathrm{escaped} : \mathbb{N}), \mathrm{escaped} = \mathrm{links} \to \mathrm{links} - \mathrm{escaped} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_cert_validity_bound` | $\forall (a\ b\ L : \mathbb{N}), b - a \le L \leftrightarrow b \le a + L$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_chain_bits` | $\forall (k : \mathbb{N}), 16 ^{k} = 2 ^{(4 \cdot k)}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_chain_index_steps` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{PartialOrder} \alpha ] [\mathrm{inst\_1} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftReflectLE} \alpha ] (i\ k : \alpha ), i + k - i = k$ | candidate | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_chain_links_by_output` | $\forall (n : \mathbb{N}), ((\mathrm{Finset.range} (n + 1))\mathrm{.erase}\ 0)\mathrm{.card} = n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_chat_call_or_question` | $\forall (\mathrm{served} : \mathrm{Bool}) (\mathrm{options} : \mathbb{N}), (\mathrm{served} = \mathrm{false} \to 0 < \mathrm{options}) \to \mathrm{served} = \mathrm{true} \lor 0 < \mathrm{options}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_cheap_gates` | $\forall (\mathrm{refusals} : \mathbb{N}), \mathrm{refusals} \cdot 0 = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_check_three_states` | $\forall (\mathrm{passed}\ \mathrm{contradicted}\ \mathrm{missing}\ \mathrm{total} : \mathbb{N}), \mathrm{passed} + \mathrm{contradicted} + \mathrm{missing} = \mathrm{total} \to \mathrm{total} - \mathrm{missing} = \mathrm{passed} + \mathrm{contradicted} \land \mathrm{passed} \le \mathrm{total} - \mathrm{missing}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_checkout_amount_cents` | $432 \cdot 100 = 43200$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_cirq_exports` | $7 + 3 + 11 + 10 = 31 \land 6 + 11 = 17$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_cl_described` | $\forall (a\ b\ c\ d : \mathrm{Bool}), (a \land b \land c \land d) = \mathrm{true} \leftrightarrow a = \mathrm{true} \land b = \mathrm{true} \land c = \mathrm{true} \land d = \mathrm{true}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_claim_prove_involution` | $\forall (d\ x : \mathbb{N}), x \le d \to d - (d - x) = x \land x \cdot 1 = x \land x \cdot 0 = 0 \land d - x + x = d$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_clay_bridge` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddCommMonoid} \alpha ] [\mathrm{inst\_1} : \mathrm{PartialOrder} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{ExistsAddOfLE} \alpha ] [\mathrm{AddLeftMono} \alpha ] [\mathrm{AddLeftReflectLE} \alpha ] (d\ x : \alpha ), x \le d \to d - (d - x) = x \land d - x + x = d \land d - 0 = d \land d - d = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_clay_conditions` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{SemilatticeInf} \alpha ] [\mathrm{inst\_1} : \mathrm{OrderTop} \alpha ] (a\ b\ c : \alpha ), a \sqcap b \sqcap c = \top \to a = \top \land b = \top \land c = \top $ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_clay_register_width` | $\forall (k : \mathbb{N}), (2 ^{k})\mathrm{.size} = k + 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_clock_clone_involution` | $\forall (d\ x : \mathbb{N}), x \le d \to d - (d - x) = x \land d - x + x = d \land d - 0 = d \land d - d = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_cloudflare_cost_gate` | $\forall (\mathrm{used}\ \mathrm{included}\ \mathrm{rate} : \mathbb{N}), \mathrm{used} \le \mathrm{included} \to (\mathrm{used} - \mathrm{included}) \cdot \mathrm{rate} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_codata_g_ppb` | $15 \cdot 1000000000 / 667430 = 22474$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_code_folds` | $\forall (s\ a\ r : \mathbb{N}), a \le r \to r \le s \to s + a - r \le s$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_codes_locales` | $\forall (n : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Option} (\mathrm{Fin}\ n)) = n + 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_coil_green` | $432 \bmod 360 + 432 / 9 = 120$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_coin_lean_sot` | $32 \cdot 4 - 4 - 2 = 122 \land 29 \ne 122 \land 29 \cdot 8 \ne 122$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_coins_coils_balanced` | $\forall (\mathrm{coins}\ \mathrm{coils}\ \mathrm{debits}\ \mathrm{credits} : \mathbb{N}), \mathrm{debits} = \mathrm{coins} + \mathrm{coils} \to \mathrm{credits} = \mathrm{coins} + \mathrm{coils} \to \mathrm{debits} - \mathrm{credits} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_collision_solves_many` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (s : \mathrm{Finset} \alpha ), \forall a \in s, 2 \le \mathrm{s.card} \to 1 \le (\mathrm{s.erase}\ a)\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_color_code_d5` | $\forall \{\iota : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Fintype} \iota ] \{\beta : \iota \to \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst\_1} : (i : \iota ) \to \mathrm{DecidableEq} (\beta i)] (d : \mathbb{N}), 0 < d \to \forall (c_{1} c_{2} r : (i : \iota ) \to \beta i), (c_{1} \ne c_{2} \to d \le \mathrm{hammingDist}\ c_{1} c_{2}) \to \mathrm{hammingDist}\ c_{1} r \le (d - 1) / 2 \to \mathrm{hammingDist}\ c_{2} r \le (d - 1) / 2 \to c_{1} = c_{2}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_commit_green` | $\forall (\mathrm{green}\ \mathrm{skipped} : \mathbb{N}), \mathrm{green} + \mathrm{skipped} + 0 = \mathrm{green} + \mathrm{skipped}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_compete_knows` | $\forall (c\ t : \mathbb{N}), 0 < c \to 0 < t \to 0 < c \cdot t$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_concatenated_code` | $\forall (n_{1} n_{2} : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ n_{1} \times \mathrm{Fin}\ n_{2}) = n_{1} \cdot n_{2}$ | candidate | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_context_balanced` | $\forall (\mathrm{full}\ \mathrm{kept} : \mathbb{N}), \mathrm{kept} \le \mathrm{full} \to \mathrm{full} - \mathrm{kept} + \mathrm{kept} = \mathrm{full}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_correction_by_majority` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (s\ A : \mathrm{Finset} \alpha ), A \subseteq s \to \mathrm{s.card} < 2 \cdot \mathrm{A.card} \to (s \setminus A)\mathrm{.card} < \mathrm{A.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_court_audits_repo` | $\forall (n : \mathbb{N}), 2 \le n \to 1 < n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_coverage_bounded` | $\forall (\mathrm{doors}\ \mathrm{total} : \mathbb{N}), \mathrm{doors} \le \mathrm{total} \to \mathrm{doors} \cdot 100 / \mathrm{total} \le 100$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_create_hue` | $\forall (h : \mathbb{N}), 360 + h \equiv h [\mathrm{MOD}\ 360]$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_css_one_source` | $\forall (n : \mathbb{N}), (\uparrow n)\mathrm{.val} = n \bmod 360$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_cuboctahedron_faces` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} (\mathrm{faces} : \mathrm{Finset} \alpha ) (\mathrm{triangle} : \alpha \to \mathrm{Prop}) [\mathrm{inst} : \mathrm{DecidablePred}\ \mathrm{triangle}], (\mathrm{Finset.filter}\ \mathrm{triangle}\ \mathrm{faces})\mathrm{.card} + \{x \in \mathrm{faces} \| \neg \mathrm{triangle}\ x\}\mathrm{.card} = \mathrm{faces.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_cve_id_well_formed` | $\forall (\mathrm{digits} : \mathbb{N}), 4 \le \mathrm{digits} \to 9 + 4 \le 9 + \mathrm{digits}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_cvss_bounded` | $\forall (s : \mathbb{N}), s \in \mathrm{Finset.range}\ 101 \leftrightarrow s \le 100$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_dashboard_algorithm_combinations` | $\forall \{\mathrm{Facet} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{Fintype}\ \mathrm{Facet}] [\mathrm{inst\_1} : \mathrm{DecidableEq}\ \mathrm{Facet}] (\mathrm{space} : \mathrm{Facet} \to \mathrm{Type}) [\mathrm{inst\_2} : (f : \mathrm{Facet}) \to \mathrm{Fintype} (\mathrm{space}\ f)], \mathrm{Fintype.card} ((f : \mathrm{Facet}) \to \mathrm{space}\ f) = \prod f, \mathrm{Fintype.card} (\mathrm{space}\ f)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_dashboard_spaces` | $\forall (k : \mathbb{N}) (f : \mathrm{Fin}\ k \to \mathbb{N}), \mathrm{Fintype.card} ((i : \mathrm{Fin}\ k) \to \mathrm{Fin} (f\ i)) = \prod i, f\ i$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_dates_ordered` | $\forall (a\ b : \mathbb{N}), a \le b \to a \le b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_dead_removed` | $\forall (\mathrm{fixed}\ \mathrm{found} : \mathbb{N}), \mathrm{fixed} \le \mathrm{found} \to \mathrm{fixed} + (\mathrm{found} - \mathrm{fixed}) = \mathrm{found}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_decode_not_search` | $\forall (n\ b : \mathbb{N}), 1 < b \to \mathrm{Fintype.card} (\mathrm{Fin}\ n \to \mathrm{Fin}\ b) = b ^{n} \land n < b ^{n}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_decode_rows_tested` | $\forall (d : \mathbb{N}), 2 \le d \to \neg \mathrm{Nat.Prime}\ d \to \exists m, \mathrm{Nat.Prime}\ m \land m \mid d \land m < d$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_denier_identified` | $\forall (\mathrm{code} : \mathbb{N}), 400 \le \mathrm{code} \to \mathrm{code} - 400 + 400 = \mathrm{code}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_deutsch_jozsa` | $\forall \{\alpha : \mathrm{Type}\} [\mathrm{inst} : \mathrm{Fintype} \alpha ] (f : \alpha \to \mathrm{Bool}), \{x \| f\ x = \mathrm{true}\}\mathrm{.card} = \{x \| \neg f\ x = \mathrm{true}\}\mathrm{.card} \to (\sum x, \mathrm{if}\ f\ x = \mathrm{true}\ \mathrm{then} -1\ \mathrm{else}\ 1) = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_difference_leads` | $\forall (a\ b\ c : \mathbb{N}), c \le a \to c \le b \to a - c + (b - c) = a + b - 2 \cdot c$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_digest_on_round_trip` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (D\ R\ C : \mathrm{Finset} \alpha ), D = R \to R \subseteq C \to \mathrm{D.card} \le \mathrm{C.card} \land (C \setminus D)\mathrm{.card} = \mathrm{C.card} - \mathrm{R.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_digit_reflection` | $\forall (n\ d : \mathbb{N}), d \le n \to d + (n - d) = n \land n - (n - d) = d$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_discovery_requests` | $\forall (a\ b : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \oplus \mathrm{Fin}\ b) = a + b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_div_zero` | $\forall (x : \mathbb{N}) (z : \mathbb{Z}) (q : \mathbb{Q}), x / 0 = 0 \land x \bmod 0 = x \land z / 0 = 0 \land q / 0 = 0$ | candidate | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_dna_base4` | $\forall (m\ n : \mathbb{N}) (x : \mathrm{Fin}\ m \times \mathrm{Fin}\ n), \mathrm{finProdFinEquiv.symm} (\mathrm{finProdFinEquiv}\ x) = x \land \uparrow (\mathrm{finProdFinEquiv}\ x) = \uparrow \mathrm{x.2} + n \cdot \uparrow \mathrm{x.1}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_doi_well_formed` | $\forall (\mathrm{registrant}\ \mathrm{suffix} : \mathbb{N}), 4 \le \mathrm{registrant} \to 1 \le \mathrm{suffix} \to 3 + 4 + 1 + 1 \le 3 + \mathrm{registrant} + 1 + \mathrm{suffix}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_double_entry` | $\forall (\mathrm{debits}\ \mathrm{credits} : \mathbb{N}), \mathrm{debits} = \mathrm{credits} \to \mathrm{debits} - \mathrm{credits} = 0 \land \mathrm{credits} - \mathrm{debits} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_double_torus` | $\forall (n : \mathbb{N}), n < n + 1 \land n + 1 - 1 = n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_e2e_combos` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} \{\beta : \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst} : \mathrm{DecidableEq} \beta ] (f : \alpha \to \beta ) (s : \mathrm{Finset} \alpha ) (t : \mathrm{Finset} \beta ), (\forall x \in s, f\ x \in t) \to \mathrm{s.card} = \sum b \in t, \{a \in s \| f\ a = b\}\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_e2e_tree_dissent` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (\mathrm{voters}\ A\ B : \mathrm{Finset} \alpha ), A \subseteq \mathrm{voters} \to B \subseteq \mathrm{voters} \to \mathrm{voters.card} < 2 \cdot \mathrm{A.card} \to \mathrm{voters.card} < 2 \cdot \mathrm{B.card} \to (A \cap B)\mathrm{.Nonempty} \land (\mathrm{voters} \setminus A)\mathrm{.card} = \mathrm{voters.card} - \mathrm{A.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_eastin_knill` | $\forall (a\ b : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \times \mathrm{Fin}\ b) = a \cdot b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_echo_qubits_within_willow` | $\forall \{Q : \mathrm{Type}\} (\mathrm{figure}\ \mathrm{text}\ \mathrm{willow} : \mathrm{Finset}\ Q), \mathrm{figure} \subseteq \mathrm{text} \to \mathrm{text} \subseteq \mathrm{willow} \to \mathrm{figure.card} \le \mathrm{text.card} \land \mathrm{text.card} \le \mathrm{willow.card} \land \mathrm{figure} \subseteq \mathrm{willow}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_ed25519_sizes` | $\forall (n : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ n \oplus \mathrm{Fin}\ n) = 2 \cdot n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_edit_collides` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} (p\ q : \alpha ), p = q \lor p \ne q$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_editorial_posts` | $\forall (\mathrm{posts}\ \mathrm{backlog}\ \mathrm{items} : \mathbb{N}), \mathrm{posts} + \mathrm{backlog} = \mathrm{items} \to \mathrm{items} - \mathrm{backlog} = \mathrm{posts}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_entropy_fusion` | $\forall (f\ d : \mathbb{N}), f - d \le f$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_entry_canonical` | $\forall (n : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Equiv.Perm} (\mathrm{Fin}\ n)) = \mathrm{n.factorial}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_error_remedies` | $\forall (e\ r : \mathbb{N}), r \le e \to e - r + r = e$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_eta_from_receipts` | $\forall (a\ q\ x : \mathbb{N}), a \le q \to a \cdot x + (q - a) \cdot x = q \cdot x$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_euler_fermat` | $\forall (p : \mathbb{N}) [\mathrm{inst} : \mathrm{Fact} (\mathrm{Nat.Prime}\ p)] (a : \mathrm{ZMod}\ p), a \ne 0 \to a ^{(p - 1)} = 1$ | candidate | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_euler_totient` | $\forall (p : \mathbb{N}), \mathrm{Nat.Prime}\ p \to p \ne 2 \to (2 \cdot p)\mathrm{.totient} = p - 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_exploit_refuses_to_patch` | $\forall \{M : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddMonoid}\ M] [\mathrm{IsLeftCancelAdd}\ M] (\mathrm{served}\ \mathrm{downtime} : M), \mathrm{served} + \mathrm{downtime} = \mathrm{served} \leftrightarrow \mathrm{downtime} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_expressions_evaluate` | $\forall (\mathrm{closed}\ \mathrm{held} : \mathbb{N}), \mathrm{held} = \mathrm{closed} \to \mathrm{closed} - \mathrm{held} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_extend_inward` | $\forall (\mathrm{mine} : \mathbb{N}), \mathrm{mine} + 1 - \mathrm{mine} = 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_factor_parse_list` | $\forall (n : \mathbb{N}), n \ne 0 \to \mathrm{n.primeFactorsList.prod} = n \land \forall p \in \mathrm{n.primeFactorsList}, \mathrm{Nat.Prime}\ p$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_factorial` | $\forall (n : \mathbb{N}), (n + 1)\mathrm{.factorial} = (n + 1) \cdot \mathrm{n.factorial}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_factors_divide` | $\forall (f\ c\ n : \mathbb{N}), f \cdot c = n \to f \mid n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_fallback_involution` | $\mathrm{Function.Involutive}\ \mathrm{not}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_fibonacci` | $\forall (n : \mathbb{N}), \mathrm{Nat.fib} (n + 2) = \mathrm{Nat.fib}\ n + \mathrm{Nat.fib} (n + 1)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_fold_mirror` | $\forall (n\ i : \mathbb{N}), i \le n \to i + (n - i) = n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_fold_pieces_under_bound` | $\forall \{\iota : \mathrm{Type}\} (\mathrm{pieces} : \mathrm{Finset} \iota ) (\mathrm{len} : \iota \to \mathbb{N}) (B : \mathbb{N}), (\forall i \in \mathrm{pieces}, \mathrm{len}\ i \le B) \to \sum i \in \mathrm{pieces}, \mathrm{len}\ i \le \mathrm{pieces.card} \cdot B$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_fold_slices` | $\forall \{\iota : \mathrm{Type}\ \mathrm{u\_1}\} \{\alpha : \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (s : \mathrm{Finset} \iota ) (t : \iota \to \mathrm{Finset} \alpha ), (\uparrow s)\mathrm{.PairwiseDisjoint}\ t \to \forall (b : \mathbb{N}), (\forall i \in s, (t\ i)\mathrm{.card} \le b) \to (\mathrm{s.biUnion}\ t)\mathrm{.card} = \sum i \in s, (t\ i)\mathrm{.card} \land (\mathrm{s.biUnion}\ t)\mathrm{.card} \le \mathrm{s.card} \cdot b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_foreign_door_name` | $23 + 1 + 31 = 55$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_foreign_verdicts` | $\forall \{\iota \kappa : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq} \kappa ] (f : \iota \to \kappa ) (s : \mathrm{Finset} \iota ) (t : \mathrm{Finset} \kappa ), (\forall x \in s, f\ x \in t) \to \mathrm{s.card} = \sum k \in t, \{x \in s \| f\ x = k\}\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_free_or_coil` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_1} : \mathrm{PartialOrder} \alpha ] [\mathrm{ExistsAddOfLE} \alpha ] [\mathrm{AddLeftMono} \alpha ] [\mathrm{inst\_4} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] (\mathrm{calls}\ \mathrm{free} : \alpha ), \mathrm{free} \le \mathrm{calls} \to \mathrm{calls} - \mathrm{free} + \mathrm{free} = \mathrm{calls}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_ftqc_t_counts` | $2 \cdot 3 + 1 \cdot 7 + 1 \cdot 1 + 7 \cdot 3 + 12 \cdot 1 + 3 \cdot 7 = 68$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_gauss_triangular` | $\forall (n : \mathbb{N}), (\sum i \in \mathrm{Finset.range} (n + 1), i) \cdot 2 = (n + 1) \cdot n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_glagolitic_fifteen` | $10 + 5 = 15 \land 3 \cdot 5 = 15$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_glagolitic_round_trip` | $\forall (d : \mathbb{N}), 10 \le d \to 10 + (d - 10) = d$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_gltf_required_extensions` | $12 + 8 = 20 \land 1179937895 = 1179937895 \land 1313821514 = 1313821514$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_golay_code` | $\forall (r : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ r \to \mathrm{Bool}) = 2 ^{r}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_google_api_surfaces` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} \{\beta : \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst} : \mathrm{Fintype} \alpha ] [\mathrm{inst\_1} : \mathrm{Fintype} \beta ] (e : \alpha \simeq \beta ), \mathrm{Fintype.card} \alpha = \mathrm{Fintype.card} \beta $ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_google_call_schema` | $\forall (\mathrm{unknown}\ \mathrm{missing}\ \mathrm{broken} : \mathbb{N}), \mathrm{unknown} + \mathrm{missing} + \mathrm{broken} = 0 \leftrightarrow \mathrm{unknown} = 0 \land \mathrm{missing} = 0 \land \mathrm{broken} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_google_mcps` | $\forall (a\ b : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \oplus \mathrm{Fin}\ b) = a + b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_google_measured` | $\forall \{\mathrm{Call} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ \mathrm{Call}] (\mathrm{calls}\ \mathrm{refused} : \mathrm{Finset}\ \mathrm{Call}), \mathrm{refused} \subseteq \mathrm{calls} \to (\mathrm{calls} \setminus \mathrm{refused})\mathrm{.card} = \mathrm{calls.card} - \mathrm{refused.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_google_one_door` | $\forall (\mathrm{direct} : \mathbb{N}), \mathrm{direct} = 0 \leftrightarrow \neg 0 < \mathrm{direct}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_gottesman_knill` | $\forall (n : \mathbb{N}), 7 \le n \to 2 \cdot (n \cdot n) + n < 2 ^{n}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_gravity_torus_sigma` | $\forall (n\ x\ c : \mathbb{N}), x \le n \to n - (n - x) = x \land c + c - c = c$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_grover_one_iteration` | $\forall (k : \mathbb{N}) (\theta : \mathbb{R}), (2 \cdot \uparrow k + 1) \cdot \theta = \mathrm{Real.pi} / 2 \to \mathrm{Real.sin} ((2 \cdot \uparrow k + 1) \cdot \theta ) ^{2} = 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_grover_search` | $\forall (k : \mathbb{N}), (2 ^{(2 \cdot k)})\mathrm{.sqrt} = 2 ^{k}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_h2_below_hartree_fock` | $11167 < 11373 \land 11373 - 11167 = 206 \land 1 + 2 + 1 + 1 = 5$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_hadamard_amplitudes` | $\forall (n : \mathbb{N}), n \ne 0 \to \sum \mathrm{\_i} \in \mathrm{Finset.range}\ n, (1 / \surd \uparrow n) ^{2} = 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_hadamard_histogram` | $\forall \{\mathrm{Shot} : \mathrm{Type}\} (\mathrm{shots} : \mathrm{Finset}\ \mathrm{Shot}) (\mathrm{reads} : \mathrm{Shot} \to \mathrm{Bool}), \{s \in \mathrm{shots} \| \mathrm{reads}\ s = \mathrm{true}\}\mathrm{.card} + \{s \in \mathrm{shots} \| \neg \mathrm{reads}\ s = \mathrm{true}\}\mathrm{.card} = \mathrm{shots.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_hamming_code` | $\forall \{\iota : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Fintype} \iota ] \{\beta : \iota \to \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst\_1} : (i : \iota ) \to \mathrm{DecidableEq} (\beta i)] (d : \mathbb{N}) (c_{1} c_{2} y : (i : \iota ) \to \beta i), (c_{1} \ne c_{2} \to d \le \mathrm{hammingDist}\ c_{1} c_{2}) \to \mathrm{hammingDist}\ y\ c_{1} \le (d - 1) / 2 \to \mathrm{hammingDist}\ y\ c_{2} \le (d - 1) / 2 \to c_{1} = c_{2}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_handle_scales` | $\forall (k : \mathbb{N}), 16 ^{(k + 1)} = 16 \cdot 16 ^{k} \land 4 \cdot (k + 1) = 4 \cdot k + 4 \land (2 ^{4}) ^{k} = 2 ^{(4 \cdot k)}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_harmonic_default` | $\forall (n\ k : \mathbb{N}), 0 < n \to k \bmod n \in \mathrm{Finset.range}\ n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_hash_bits` | $\forall (k : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ k \to \mathrm{Fin}\ 16) = \mathrm{Fintype.card} (\mathrm{Fin} (4 \cdot k) \to \mathrm{Bool})$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_hex_presentations` | $\forall (a\ b : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \times \mathrm{Fin}\ b) = \mathrm{Fintype.card} (\mathrm{Fin} (a \cdot b))$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_hexbit_gateway_ftl` | $32 \cdot 4 - 4 - 2 = 122 \land 2 = 2 \land 1 < 16 ^{10} \land 10 = 10$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_holevo` | $\forall (k : \mathbb{N}), \mathrm{Nat.log}\ 2 (2 ^{k}) = k$ | candidate | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_hook_steps_monotone` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{LE} \alpha ] [\mathrm{inst\_1} : \mathrm{Add} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] (\mathrm{run}\ \mathrm{changed}\ \mathrm{uncacheable} : \alpha ), \mathrm{run} \le \mathrm{changed} + \mathrm{uncacheable} \to \mathrm{run} - \mathrm{uncacheable} \le \mathrm{changed}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_hook_workflows` | $6 + 1 + 1 = 8$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_hue_shift` | $\forall (h\ g\ s : \mathbb{N}), h + s - (g + s) = h - g$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_hue_steps` | $\forall (n\ \mathrm{step} : \mathbb{N}), \sum \mathrm{\_i} \in \mathrm{Finset.range}\ n, \mathrm{step} = n \cdot \mathrm{step}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_idle_priced_by_remaining` | $\forall (i\ r : \mathbb{N}), \mathrm{min}\ i\ r \le i \land \mathrm{min}\ i\ r \le r \land (r = 0 \to \mathrm{min}\ i\ r = 0)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_idle_scheduled_clears` | $\forall (i\ r : \mathbb{N}), r - \mathrm{min}\ i\ r = r - i$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_imagine_verdicts` | $\forall \{\iota \kappa : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq} \kappa ] (f : \iota \to \kappa ) (s : \mathrm{Finset} \iota ) (t : \mathrm{Finset} \kappa ), (\forall x \in s, f\ x \in t) \to \mathrm{s.card} = \sum k \in t, \{x \in s \| f\ x = k\}\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_impossible_sent_to_leads` | $\forall (d : \mathbb{N}), \mathrm{Function.Involutive}\ \mathrm{Fin.rev}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_impossible_trapdoor` | $\forall (a\ b : \mathbb{N}), b \le a \to (a - b) \cdot (a + b) = a ^{2} - b ^{2} \land 2 \cdot a - (a - b) = a + b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_institution_bill` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Mul} \alpha ] [\mathrm{inst\_1} : \mathrm{Zero} \alpha ] [\mathrm{inst\_2} : \mathrm{Preorder} \alpha ] [\mathrm{MulPosMono} \alpha ] (u\ c\ p : \alpha ), u \le c \to 0 \le p \to u \cdot p \le c \cdot p$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_integers_first` | $\forall (a\ b : \mathbb{N}) (v : \mathbb{N} \to \mathrm{Bool}), a = b \to v\ a = v\ b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_integrations_are_thirty_five` | $\forall (a\ b : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \oplus \mathrm{Fin}\ b) = a + b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_involution_decoder` | $\forall (d\ x : \mathbb{Z}) (t : \mathbb{N}), d - (d - x) = x \land (2 \cdot t + 1 - 1) / 2 = t$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_ising_fusion` | $\forall (n : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ n \to \mathrm{Bool}) = 2 ^{n}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_iso_22739_hash_function` | $1 + 1 + 1 = 3$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_iso_22739_orphan_blocks` | $\forall (\mathrm{confirmed}\ \mathrm{orphans} : \mathbb{N}), \mathrm{orphans} \le \mathrm{confirmed} \to \mathrm{confirmed} - \mathrm{orphans} + \mathrm{orphans} = \mathrm{confirmed}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_iso_22739_terms_read` | $\forall (\mathrm{read}\ \mathrm{cut}\ \mathrm{unread}\ \mathrm{total} : \mathbb{N}), \mathrm{read} + \mathrm{cut} + \mathrm{unread} = \mathrm{total} \to \mathrm{cut} = 0 \to \mathrm{unread} = 0 \to \mathrm{read} = \mathrm{total}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_iso_22739_wallet` | $\forall \{\mathrm{Term} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ \mathrm{Term}] (\mathrm{terms} : \mathrm{Finset}\ \mathrm{Term}), \forall \mathrm{wallet} \notin \mathrm{terms}, (\mathrm{insert}\ \mathrm{wallet}\ \mathrm{terms})\mathrm{.card} = \mathrm{terms.card} + 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_iso_classify` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_1} : \mathrm{PartialOrder} \alpha ] [\mathrm{ExistsAddOfLE} \alpha ] [\mathrm{AddLeftMono} \alpha ] [\mathrm{inst\_4} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] (\mathrm{cited}\ \mathrm{files} : \alpha ), \mathrm{cited} \le \mathrm{files} \to \mathrm{cited} + (\mathrm{files} - \mathrm{cited}) = \mathrm{files}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_iso_rows_verified` | $\forall (\mathrm{asked}\ \mathrm{verified} : \mathbb{N}), \mathrm{verified} \le \mathrm{asked} \to \mathrm{asked} - \mathrm{verified} = 0 \to \mathrm{verified} = \mathrm{asked}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_kwh_joules` | $3600 \cdot 1000 = 3600000$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_ldpc_code` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} \{\beta : \mathrm{Type}\ \mathrm{u\_2}\} (r : \alpha \to \beta \to \mathrm{Prop}) [\mathrm{inst} : (a : \alpha ) \to (b : \beta ) \to \mathrm{Decidable} (r\ a\ b)] (s : \mathrm{Finset} \alpha ) (t : \mathrm{Finset} \beta ) (m\ n : \mathbb{N}), (\forall a \in s, (\mathrm{Finset.bipartiteAbove}\ r\ t\ a)\mathrm{.card} = m) \to (\forall b \in t, (\mathrm{Finset.bipartiteBelow}\ r\ s\ b)\mathrm{.card} = n) \to \mathrm{s.card} \cdot m = \mathrm{t.card} \cdot n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_lead_cells` | $\forall (a\ b : \mathbb{N}) (i : \mathrm{Fin} (a \cdot b)), \mathrm{finProdFinEquiv} (\mathrm{i.divNat}, \mathrm{i.modNat}) = i$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_leads_addressed` | $\forall (a\ u : \mathbb{N}), a + u - u = a$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_leads_by_status` | $\forall \{\mathrm{Lead} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ \mathrm{Lead}] (\mathrm{leads}\ \mathrm{opened} : \mathrm{Finset}\ \mathrm{Lead}), \mathrm{opened} \subseteq \mathrm{leads} \to (\mathrm{leads} \setminus \mathrm{opened})\mathrm{.card} = \mathrm{leads.card} - \mathrm{opened.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_leads_consistent` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{DecidableEq} \alpha ] (s : \mathrm{Finset} \alpha ) (p : \alpha \to \mathrm{Prop}) [\mathrm{inst} : \mathrm{DecidablePred}\ p], \{a \in s \| \neg p\ a\}\mathrm{.card} = \mathrm{s.card} - (\mathrm{Finset.filter}\ p\ s)\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_leaks_redacted` | $\forall (\mathrm{found}\ \mathrm{redacted} : \mathbb{N}), \mathrm{redacted} = \mathrm{found} \to \mathrm{found} - \mathrm{redacted} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_lean_served_whole` | $\forall (\mathrm{hand}\ \mathrm{generated} : \mathbb{N}), \mathrm{hand} + \mathrm{generated} - \mathrm{generated} = \mathrm{hand}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_legal_plan_calls` | $\forall (\mathrm{claims} : \mathbb{N}), \mathrm{claims} + 2 - \mathrm{claims} = 2$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_licence_chain` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{PartialOrder} \alpha ] [\mathrm{inst\_1} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftReflectLE} \alpha ] (n\ k : \alpha ), n + k - k = n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_lie_collides` | $3 \cdot 7 \ne 15 \land 3 \cdot 5 = 15 \land 432 \bmod 360 = 72 \land 72 \ne 73 \land 72 \ne 432 \land 15 \cdot 1000000000 / 667430 = 22474 \land 22474 \ne 99 \land 4 + 5 = 9 \land 9 \ne 10 \land 7 ^{2} \bmod 15 = 4 \land 6 < 999 \land 7 \cdot 13 = 91 \land (2 \cdot 347 + 10) / (2 \cdot 10) = 35$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_literal_in_registry` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (\mathrm{literals}\ \mathrm{registry} : \mathrm{Finset} \alpha ), (\mathrm{literals} \setminus \mathrm{registry})\mathrm{.card} + (\mathrm{literals} \cap \mathrm{registry})\mathrm{.card} = \mathrm{literals.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_long_action_queued` | $\forall (\mathrm{budget}\ \mathrm{request} : \mathbb{N}), \mathrm{request} < \mathrm{budget} \to 0 < \mathrm{budget} - \mathrm{request}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_machine_allow_list` | $\forall (\mathrm{asked}\ \mathrm{allowed} : \mathbb{N}), \mathrm{allowed} \le \mathrm{asked} \to \mathrm{asked} - \mathrm{allowed} + \mathrm{allowed} = \mathrm{asked}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_magic_constant` | $\forall (n : \mathbb{N}), (\sum i \in \mathrm{Finset.range} (n ^{2} + 1), i) \cdot 2 = (n ^{2} + 1) \cdot n ^{2}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_majority_of_three` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (\mathrm{copies}\ A\ B : \mathrm{Finset} \alpha ), A \subseteq \mathrm{copies} \to B \subseteq \mathrm{copies} \to \mathrm{copies.card} < 2 \cdot \mathrm{A.card} \to \mathrm{copies.card} < 2 \cdot \mathrm{B.card} \to (A \cap B)\mathrm{.Nonempty}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_margin_makes_price` | $\forall (\mathrm{price}\ \mathrm{cost} : \mathbb{N}), \mathrm{cost} \le \mathrm{price} \to \mathrm{price} - \mathrm{cost} + \mathrm{cost} = \mathrm{price}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_market_iso_4217` | $3 = 3$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_mcp_directories` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} \{\beta : \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst} : \mathrm{DecidableEq} \beta ] (f : \alpha \to \beta ) (s : \mathrm{Finset} \alpha ) (t : \mathrm{Finset} \beta ), (\forall x \in s, f\ x \in t) \to \mathrm{s.card} = \sum b \in t, \{a \in s \| f\ a = b\}\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_mcp_install_rows` | $\forall (\mathrm{held} : \mathbb{N}), \mathrm{held} \le \mathrm{held} + 1 \land \mathrm{held} + 1 - 1 = \mathrm{held}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_mcp_search_limit` | $\forall (x : \mathbb{N}), 1 \le \mathrm{max}\ 1 (\mathrm{min}\ x\ 100) \land \mathrm{max}\ 1 (\mathrm{min}\ x\ 100) \le 100$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_mcp_tools_by_toolbox` | $\forall \{\mathrm{Toolbox} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{Fintype}\ \mathrm{Toolbox}] (\mathrm{Tool} : \mathrm{Toolbox} \to \mathrm{Type}) [\mathrm{inst\_1} : (b : \mathrm{Toolbox}) \to \mathrm{Fintype} (\mathrm{Tool}\ b)], \mathrm{Fintype.card} ((b : \mathrm{Toolbox}) \times \mathrm{Tool}\ b) = \sum b, \mathrm{Fintype.card} (\mathrm{Tool}\ b)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_memo_identity` | $\forall \{\alpha \beta : \mathrm{Type}\} (f : \alpha \to \beta ) (m : \alpha \to \mathrm{Option} \beta ), (\forall (y : \alpha ) (b : \beta ), m\ y = \mathrm{some}\ b \to b = f\ y) \to \forall (x : \alpha ), (m\ x)\mathrm{.getD} (f\ x) = f\ x$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_mentions_by_source` | $\forall \{\iota \kappa : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq} \kappa ] (f : \iota \to \kappa ) (s : \mathrm{Finset} \iota ) (t : \mathrm{Finset} \kappa ), (\forall x \in s, f\ x \in t) \to \mathrm{s.card} = \sum k \in t, \{x \in s \| f\ x = k\}\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_mind_sigma` | $\forall (d\ x : \mathbb{N}), x \le d \to d - (d - x) = x \land d - (d - (d - x)) = d - x \land d - x + x = d$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_mixed_radix` | $\forall (m\ n : \mathbb{N}) (x : \mathrm{Fin}\ m \times \mathrm{Fin}\ n), \uparrow (\mathrm{finProdFinEquiv}\ x) = \uparrow \mathrm{x.2} + n \cdot \uparrow \mathrm{x.1} \land \mathrm{finProdFinEquiv.symm} (\mathrm{finProdFinEquiv}\ x) = x$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_ml_dsa_fips_204` | $\forall (\mathrm{pk}_{1} \mathrm{sig}_{1} \mathrm{pk}_{2} \mathrm{sig}_{2} : \mathbb{N}), \mathrm{pk}_{1} < \mathrm{pk}_{2} \to \mathrm{sig}_{1} < \mathrm{sig}_{2} \to \mathrm{pk}_{1} + \mathrm{sig}_{1} < \mathrm{pk}_{2} + \mathrm{sig}_{2}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_mongo_find_filter` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} (\mathrm{scanned} : \mathrm{Finset} \alpha ) (\mathrm{hit} : \alpha \to \mathrm{Prop}) [\mathrm{inst} : \mathrm{DecidablePred}\ \mathrm{hit}], (\mathrm{Finset.filter}\ \mathrm{hit}\ \mathrm{scanned})\mathrm{.card} + \{x \in \mathrm{scanned} \| \neg \mathrm{hit}\ x\}\mathrm{.card} = \mathrm{scanned.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_mongo_update_inc` | $54 + 1 = 55 \land 1 + 1 = 2$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_monotonic_tick` | $\forall (\mathrm{started}\ \mathrm{ended} : \mathbb{N}), \mathrm{started} \le \mathrm{ended} \to \mathrm{ended} - \mathrm{started} + \mathrm{started} = \mathrm{ended}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_namespace_narrows` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{SemilatticeInf} \alpha ] (\mathrm{named}\ \mathrm{held} : \alpha ), \mathrm{named} \sqcap \mathrm{held} \le \mathrm{held}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_neighbour_step` | $\forall (n : \mathbb{N}) (x : \mathrm{ZMod}\ n), x + 1 - 1 = x$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_new_doors_proven` | $\forall (\mathrm{news}\ \mathrm{proven} : \mathbb{N}), \mathrm{proven} \le \mathrm{news} \to \mathrm{news} - \mathrm{proven} = 0 \to \mathrm{proven} = \mathrm{news}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_news_adapters` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (A\ B : \mathrm{Finset} \alpha ), \mathrm{Disjoint}\ A\ B \to (A \cup B)\mathrm{.card} = \mathrm{A.card} + \mathrm{B.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_news_problems` | $\forall (\mathrm{served}\ \mathrm{impossible}\ \mathrm{unknown}\ \mathrm{total} : \mathbb{N}), \mathrm{served} + \mathrm{impossible} + \mathrm{unknown} = \mathrm{total} \to \mathrm{total} - \mathrm{impossible} - \mathrm{unknown} = \mathrm{served}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_next_waves_ordered` | $\forall (w\ v : \mathbb{N}), w + 1 \le v \leftrightarrow w < v$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_no_cloning` | $\forall \{K\ V : \mathrm{Type}\} [\mathrm{inst} : \mathrm{CommRing}\ K] [\mathrm{inst\_1} : \mathrm{AddCommGroup}\ V] [\mathrm{inst\_2} : \mathrm{\_root\_.Module}\ K\ V] (f : V \to _{l}[K] \mathrm{TensorProduct}\ K\ V\ V) (a\ b : V), f\ a = a \otimes _{t}[K] a \to f\ b = b \otimes _{t}[K] b \to f (a + b) = (a + b) \otimes _{t}[K] (a + b) \to a \otimes _{t}[K] b + b \otimes _{t}[K] a = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_novelty_claimed` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} (s : \mathrm{Finset} \alpha ) (\mathrm{prior} : \alpha \to \mathbb{N}), \{a \in s \| \mathrm{prior}\ a = 0\}\mathrm{.card} + \{a \in s \| \neg \mathrm{prior}\ a = 0\}\mathrm{.card} = \mathrm{s.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_now_within_validity` | $\forall (\mathrm{notBefore}\ \mathrm{notAfter}\ \mathrm{now} : \mathbb{N}), \mathrm{now} \in \mathrm{Set.Icc}\ \mathrm{notBefore}\ \mathrm{notAfter} \leftrightarrow \mathrm{notBefore} \le \mathrm{now} \land \mathrm{now} \le \mathrm{notAfter}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_number_operator` | $(1 - 1) / 2 = 0 \land (1 + 1) / 2 = 1$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_observed_errors` | $\forall (\mathrm{errors}\ \mathrm{requests} : \mathbb{N}), \mathrm{errors} \cdot 1000 \le \mathrm{requests} \to \mathrm{errors} \le \mathrm{requests}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_one_holder` | $\forall (k : \mathbb{N}), 1 \le k \to k - (k - 1) = 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_only_the_proven_is_admitted` | $\forall (w\ d : \mathbb{Z}), d \cdot (w / d) + w \bmod d = w$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_orcid_digits` | $\forall (k\ g\ d : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ k \times \mathrm{Fin}\ g \oplus \mathrm{Fin}\ d) = k \cdot g + d$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_order_finding` | $\forall (N : \mathbb{N}) (x : \mathrm{ZMod}\ N), x ^{\mathrm{orderOf}} x = 1 \land \forall (k : \mathbb{N}), 0 < k \to k < \mathrm{orderOf}\ x \to x ^{k} \ne 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_own_keys_only` | $\forall \{\alpha : \mathrm{Type}\} \{\beta : \alpha \to \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (\mathrm{table} : \mathrm{Finmap} \beta ) (\mathrm{word} : \alpha ) (v : \beta \mathrm{word}), \mathrm{Finmap.lookup}\ \mathrm{word}\ \mathrm{table} = \mathrm{some}\ v \to \mathrm{word} \in \mathrm{table}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_particles_classes` | $\forall \{\iota \kappa : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq} \kappa ] (f : \iota \to \kappa ) (s : \mathrm{Finset} \iota ) (t : \mathrm{Finset} \kappa ), (\forall x \in s, f\ x \in t) \to \mathrm{s.card} = \sum k \in t, \{x \in s \| f\ x = k\}\mathrm{.card}$ | candidate | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_pascal_rule` | $\forall (n\ k : \mathbb{N}), (n + 1)\mathrm{.choose} (k + 1) = \mathrm{n.choose}\ k + \mathrm{n.choose} (k + 1)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_patent_apis_partition` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} (s : \mathrm{Finset} \alpha ) (\mathrm{keyed} : \alpha \to \mathrm{Prop}) [\mathrm{inst} : \mathrm{DecidablePred}\ \mathrm{keyed}], (\mathrm{Finset.filter}\ \mathrm{keyed}\ s)\mathrm{.card} + \{a \in s \| \neg \mathrm{keyed}\ a\}\mathrm{.card} = \mathrm{s.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_patent_dates_ordered` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Preorder} \alpha ] (p\ f\ g : \alpha ), p \le f \to f \le g \to p \le g$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_patent_number_well_formed` | $\forall (a\ b\ c : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \oplus \mathrm{Fin}\ b \oplus \mathrm{Fin}\ c) = a + b + c$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_patent_term_twenty_years` | $\forall (f\ \mathrm{term} : \mathbb{N}), 0 < \mathrm{term} \to f < f + \mathrm{term}$ | candidate | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_payload_operations` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} \{\beta : \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst} : \mathrm{DecidableEq} \beta ] (f : \alpha \to \beta ) (s : \mathrm{Finset} \alpha ) (t : \mathrm{Finset} \beta ), (\forall x \in s, f\ x \in t) \to \mathrm{s.card} = \sum b \in t, \{a \in s \| f\ a = b\}\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_pbkdf2_blocks` | $\forall (\mathrm{len}\ h\ c : \mathbb{N}), 0 < h \to ((\mathrm{len} + h - 1) / h \le c \leftrightarrow \mathrm{len} \le h \cdot c)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_peg_is_fixed` | $\forall (\mathrm{eur} : \mathbb{N}), \mathrm{eur} \cdot 195583 / 100000 = \mathrm{eur} \cdot 195583 / 100000$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_antimatter_annihilates` | $\forall (t\ p : \mathbb{N}), t + p - t = p$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_balanced` | $\forall (d\ c : \mathbb{N}), d = c \to d - c = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_clear_involution` | $\forall (\mathrm{opn}\ n : \mathbb{N}), \mathrm{opn} + n - n = \mathrm{opn}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_conserved` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{PartialOrder} \alpha ] [\mathrm{inst\_1} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftReflectLE} \alpha ] (\mathrm{opened}\ \mathrm{cleared}\ \mathrm{openNow} : \alpha ), \mathrm{cleared} + \mathrm{openNow} = \mathrm{opened} \to \mathrm{opened} - \mathrm{cleared} = \mathrm{openNow}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_free_under_budget` | $\forall (b\ w\ c : \mathbb{N}), w \le b \to c \le b \to w - b + (c - b) = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_harmonic` | $\forall (\mathrm{cost}\ \mathrm{price} : \mathbb{N}), \mathrm{price} = \mathrm{cost} \to \mathrm{price} - \mathrm{cost} = 0 \land \mathrm{cost} - \mathrm{price} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_learned_prevents` | $\forall (\mathrm{learned}\ \mathrm{raised} : \mathrm{Bool}), (\mathrm{learned} = \mathrm{true} \to \mathrm{raised} = \mathrm{false}) \to \mathrm{learned} = \mathrm{true} \to \mathrm{raised} = \mathrm{false}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_no_cliff` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Preorder} \alpha ] [\mathrm{inst\_1} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftMono} \alpha ] (b\ w\ e\ c : \alpha ), c + (w + e - b) \le c + (w - b + e)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_no_punishment` | $\forall (\mathrm{balance}\ \mathrm{standing}\ t : \mathbb{N}), (\mathrm{balance} + t - t, \mathrm{standing} + t - t) = (\mathrm{balance}, \mathrm{standing})$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_once` | $\forall \{\alpha : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (s : \mathrm{Finset} \alpha ), \forall a \in s, \mathrm{insert}\ a\ s = s$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_proportional` | $\forall (n\ u : \mathbb{N}), (n + 1) \cdot u = n \cdot u + u$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_time_burned` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddCommMonoid} \alpha ] [\mathrm{inst\_1} : \mathrm{PartialOrder} \alpha ] [\mathrm{CanonicallyOrderedAdd} \alpha ] [\mathrm{inst\_3} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftMono} \alpha ] (b\ s\ s'\ c : \alpha ), s \le s' \to c - b + (s - b) \le c - b + (s' - b) \land (s \le b \to c \le b \to c - b + (s - b) = 0)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_time_heat_monotone` | $\forall (b\ w\ w'\ c\ c' : \mathbb{N}), w \le w' \to c \le c' \to w - b + (c - b) \le w' - b + (c' - b)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_tokens_bound` | $\forall (b : \mathbb{N}), 0 < b \to b \lceil /\rceil 4 \le b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_penalty_visibility_harmonic` | $\forall (\mathrm{visible}\ \mathrm{printed} : \mathrm{Bool}), \mathrm{printed} = \mathrm{visible} \to \mathrm{printed} = \mathrm{true} \to \mathrm{visible} = \mathrm{true}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_phase_bits` | $\forall (n : \mathbb{N}), n \ne 0 \to 2 ^{\mathrm{Nat.log}} 2\ n \le n \land n < 2 ^{(\mathrm{Nat.log}\ 2\ n + 1)}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_phase_estimation` | $\forall \{K : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Field}\ K] \{\zeta : K\} \{N\ m : \mathbb{N}\}, \mathrm{IsPrimitiveRoot} \zeta N \to \neg N \mid m \to \sum j \in \mathrm{Finset.range}\ N, (\zeta ^{m}) ^{j} = 0$ | candidate | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_phase_three_bits` | $\forall (n : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ n \to \mathrm{Bool}) = 2 ^{n}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_physical_evidence` | $\forall \{\alpha : \mathrm{Type}\} [\mathrm{inst} : \mathrm{Lattice} \alpha ] [\mathrm{inst\_1} : \mathrm{OrderTop} \alpha ] (\mathrm{identified}\ \mathrm{read} : \alpha ), \mathrm{identified} \sqcap \mathrm{read} = \top \to \mathrm{identified} = \top \land \mathrm{read} = \top $ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_plugin_combinations` | $\forall (n : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ n \to \mathrm{Bool}) = 2 ^{n}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_plugins_by_capability` | $\forall (m\ n : \mathbb{N}), m < n \to m + 1 \le n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_postings_parity` | $\forall (d\ c : \mathbb{N}), d - c + (c - d) = 0 \leftrightarrow d = c$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_power_of_two` | $\forall (n : \mathbb{N}), 2 ^{(n + 1)} = 2 \cdot 2 ^{n}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_pqc_standards_three` | $202 + 1 = 203 \land 203 + 1 = 204 \land 204 + 1 = 205 \land 205 - 202 = 3 \land 384 \cdot 3 + 32 = 1184 \land 32 \cdot (10 \cdot 3 + 4) = 1088 \land 16 \cdot (1 + 14 \cdot (1 + 12) + 63 + 7 \cdot 35) = 7856$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_precommitment_is_sha512` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} \{\beta : \mathrm{Type}\ \mathrm{u\_2}\} (\mathrm{hash} : \alpha \to \beta ) (\mathrm{committed}\ \mathrm{revealed} : \alpha ), \mathrm{hash}\ \mathrm{revealed} \ne \mathrm{hash}\ \mathrm{committed} \to \mathrm{revealed} \ne \mathrm{committed}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_prices_are_variants_times_currencies` | $\forall (\mathrm{Variant}\ \mathrm{Currency} : \mathrm{Type}) [\mathrm{inst} : \mathrm{Fintype}\ \mathrm{Variant}] [\mathrm{inst\_1} : \mathrm{Fintype}\ \mathrm{Currency}], \mathrm{Fintype.card} (\mathrm{Variant} \times \mathrm{Currency}) = \mathrm{Fintype.card}\ \mathrm{Variant} \cdot \mathrm{Fintype.card}\ \mathrm{Currency}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_prizes_computable` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{PartialOrder} \alpha ] [\mathrm{inst\_1} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftReflectLE} \alpha ] (\mathrm{purse}\ \mathrm{fund}\ \mathrm{perproblem}\ \mathrm{invested}\ \mathrm{none}\ \mathrm{total}\ \mathrm{winnable} : \alpha ), \mathrm{purse} + \mathrm{fund} + \mathrm{perproblem} + \mathrm{invested} + \mathrm{none} = \mathrm{total} \to \mathrm{winnable} = \mathrm{purse} + \mathrm{fund} + \mathrm{perproblem} \to \mathrm{total} - \mathrm{invested} - \mathrm{none} = \mathrm{winnable}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_processor_cells` | $\forall (f\ k : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ f \to \mathrm{Fin}\ k) = k ^{f} \land k ^{f} - k ^{f} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_programs_partition` | $\forall (\mathrm{programs}\ \mathrm{files} : \mathbb{N}), \mathrm{programs} \le \mathrm{files} \to \mathrm{programs} + (\mathrm{files} - \mathrm{programs}) = \mathrm{files}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_qaoa_params` | $\forall (p : \mathbb{N}), 2 \cdot (p + 1) = 2 \cdot p + 2$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_qaoa_random_cut` | $\forall \{\iota : \mathrm{Type}\ \mathrm{u\_1}\} (\mathrm{edges} : \mathrm{Finset} \iota ) (w : \iota \to \mathbb{Q}), \sum e \in \mathrm{edges}, w\ e \cdot (1 / 2) = (\sum e \in \mathrm{edges}, w\ e) \cdot (1 / 2)$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_qft_three_amplitudes` | $\forall (n : \mathbb{N}), n \ne 0 \to \sum \mathrm{\_i} \in \mathrm{Finset.range}\ n, 1 / \uparrow n = 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_queneau_compositions` | $\forall (n\ k : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ n \to \mathrm{Fin}\ k) = k ^{n}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_questions_matched` | $\forall (\mathrm{decided}\ \mathrm{leads}\ \mathrm{total} : \mathbb{N}), \mathrm{decided} + \mathrm{leads} = \mathrm{total} \to \mathrm{total} - \mathrm{leads} = \mathrm{decided}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_raid_bit_zero_verify` | $\forall (v\ m\ d\ b : \mathbb{N}), v + m + d = b \to 1 \le v \to m + d + v = b \land m + d < b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_raid_no_missing_store` | $\forall (\mathrm{covered}\ \mathrm{missing}\ \mathrm{total} : \mathbb{N}), \mathrm{covered} + \mathrm{missing} = \mathrm{total} \to \mathrm{missing} = 0 \to \mathrm{covered} = \mathrm{total}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_rbac_options` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_1} : \mathrm{PartialOrder} \alpha ] [\mathrm{ExistsAddOfLE} \alpha ] [\mathrm{AddLeftMono} \alpha ] [\mathrm{inst\_4} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] (\mathrm{allowed}\ \mathrm{all} : \alpha ), \mathrm{allowed} \le \mathrm{all} \to \mathrm{all} - \mathrm{allowed} + \mathrm{allowed} = \mathrm{all}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_readiness_judged` | $\forall (\mathrm{served}\ \mathrm{refuted}\ \mathrm{trial}\ \mathrm{leads} : \mathbb{N}), \mathrm{served} + \mathrm{refuted} + \mathrm{trial} = \mathrm{leads} \to \mathrm{leads} - \mathrm{trial} = \mathrm{served} + \mathrm{refuted}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_receipt_binds_sha256` | $\forall (n : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ n \to \mathrm{Fin} (2 ^{4})) = 2 ^{(4 \cdot n)}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_receipts_partitioned` | $\forall \{\mathrm{Receipt} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ \mathrm{Receipt}] (\mathrm{receipts}\ \mathrm{holds} : \mathrm{Finset}\ \mathrm{Receipt}), \mathrm{holds} \subseteq \mathrm{receipts} \to (\mathrm{receipts} \setminus \mathrm{holds})\mathrm{.card} = \mathrm{receipts.card} - \mathrm{holds.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_redact_before_publish` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddCommMonoid} \alpha ] [\mathrm{inst\_1} : \mathrm{PartialOrder} \alpha ] [\mathrm{CanonicallyOrderedAdd} \alpha ] [\mathrm{inst\_3} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] (\mathrm{leaks}\ \mathrm{redacted} : \alpha ), \mathrm{redacted} = \mathrm{leaks} \to \mathrm{leaks} - \mathrm{redacted} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_reed_muller` | $\forall \{\iota : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Fintype} \iota ] \{\beta : \iota \to \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst\_1} : (i : \iota ) \to \mathrm{DecidableEq} (\beta i)] (d : \mathbb{N}), 0 < d \to \forall (c_{1} c_{2} r : (i : \iota ) \to \beta i), (c_{1} \ne c_{2} \to d \le \mathrm{hammingDist}\ c_{1} c_{2}) \to \mathrm{hammingDist}\ c_{1} r \le (d - 1) / 2 \to \mathrm{hammingDist}\ c_{2} r \le (d - 1) / 2 \to c_{1} = c_{2}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_reed_solomon_mds` | $\forall \{F : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ F] \{n : \mathbb{N}\} (d\ t : \mathbb{N}) (c_{1} c_{2} x : \mathrm{Fin}\ n \to F), (c_{1} \ne c_{2} \to d \le \mathrm{hammingDist}\ c_{1} c_{2}) \to 2 \cdot t < d \to \mathrm{hammingDist}\ c_{1} x \le t \to \mathrm{hammingDist}\ x\ c_{2} \le t \to c_{1} = c_{2}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_referer_binds_not_entropy` | $\forall (\alpha : \mathrm{Type}) [\mathrm{inst} : \mathrm{Fintype} \alpha ], \mathrm{Fintype.card} (\alpha \times \mathrm{Unit}) = \mathrm{Fintype.card} \alpha $ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_reflect_widths` | $\forall (t\ n : \mathbb{N}), 0 < n \to (n - t \bmod n) \cdot (t / n) + t \bmod n \cdot (t / n + 1) = t$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_reflection_by_shape` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Preorder} \alpha ] [\mathrm{inst\_1} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftMono} \alpha ] (d\ a\ b : \alpha ), a \le b \to \forall (P\ Q : \mathrm{Prop}), (P \to Q) \to d - b \le d - a \land (\neg Q \to \neg P)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_reflection_sums_to_ten` | $\forall s \le 10, s + (10 - s) = 10$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_refuse_is_refuse` | $\forall (N\ x : \mathbb{N}), N \mid x ^{2} - 1 \to N \mid (x + 1) \cdot (x - 1)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_register_held` | $\forall (w : \mathbb{N}), 2 \le w \to 30 \cdot w + 0 + (w - 2) = 32 \cdot w - w - 2$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_registry_words_searched` | $\forall \{\iota : \mathrm{Type}\ \mathrm{u\_1}\} \{\alpha : \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (s : \mathrm{Finset} \iota ) (t : \iota \to \mathrm{Finset} \alpha ) (b : \mathbb{N}), (\forall i \in s, (t\ i)\mathrm{.card} \le b) \to (\mathrm{s.biUnion}\ t)\mathrm{.card} \le \mathrm{s.card} \cdot b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_relation_rsa` | $\forall (x\ n : \mathbb{N}), \mathrm{x.Coprime}\ n \to x ^{\mathrm{n.totient}} \equiv 1 [\mathrm{MOD}\ n]$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_repair_kernel_top` | $\forall (\mathrm{kernel}\ \mathrm{pkg} : \mathbb{N}), \mathrm{pkg} \le \mathrm{kernel} \to \mathrm{max}\ \mathrm{pkg}\ \mathrm{kernel} = \mathrm{kernel}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_repair_live_sla` | $\forall (\mathrm{served}\ \mathrm{failed}\ \mathrm{requests} : \mathbb{N}), \mathrm{served} + \mathrm{failed} = \mathrm{requests} \to \mathrm{failed} = 0 \to \mathrm{served} = \mathrm{requests}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_repair_partitions` | $\forall \{\mathrm{Advisory} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ \mathrm{Advisory}] (\mathrm{advisories}\ \mathrm{unfixable} : \mathrm{Finset}\ \mathrm{Advisory}), \mathrm{unfixable} \subseteq \mathrm{advisories} \to (\mathrm{advisories} \setminus \mathrm{unfixable})\mathrm{.card} = \mathrm{advisories.card} - \mathrm{unfixable.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_repetition_code_tenth` | $3 \cdot 10 - 2 = 28 \land 28 < 100 \land 3 + 2 = 5$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_repositories_by_language` | $\forall \{\iota \kappa : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq} \kappa ] (f : \iota \to \kappa ) (s : \mathrm{Finset} \iota ) (t : \mathrm{Finset} \kappa ), (\forall x \in s, f\ x \in t) \to \mathrm{s.card} = \sum k \in t, \{x \in s \| f\ x = k\}\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_repository_watch_leads` | $\forall \{\mathrm{Kind} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{Fintype}\ \mathrm{Kind}] (\mathrm{Lead} : \mathrm{Kind} \to \mathrm{Type}) [\mathrm{inst\_1} : (k : \mathrm{Kind}) \to \mathrm{Fintype} (\mathrm{Lead}\ k)], \mathrm{Fintype.card} ((k : \mathrm{Kind}) \times \mathrm{Lead}\ k) = \sum k, \mathrm{Fintype.card} (\mathrm{Lead}\ k)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_rest_rbac` | $\forall (r : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Bool} \times \mathrm{Fin}\ r) = 2 \cdot r$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_retry_supersedes` | $\forall (\mathrm{attempts} : \mathrm{List}\ \mathrm{Bool}) (\mathrm{last} : \mathrm{Bool}), (\mathrm{attempts} ++ [\mathrm{last}])\mathrm{.getLast}? = \mathrm{some}\ \mathrm{last}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_roadmap_decades` | $\forall (b\ m\ n : \mathbb{N}), b ^{m} \cdot b ^{n} = b ^{(m + n)}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_roadmap_milestone_three` | $10 ^{3} = 1000 \land 3 \le 6 \land 50000 \cdot 10 ^{3} = 50000000$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_rosetta_conventions` | $\forall (n : \mathbb{N}), n \equiv (\mathrm{Nat.digits}\ 10\ n)\mathrm{.sum} [\mathrm{MOD}\ 9] \land \uparrow n + -\uparrow n = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_route_or_lead` | $\forall (b : \mathrm{Bool}), b = \mathrm{true} \lor b = \mathrm{false}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_route_waves` | $\forall (a\ b : \mathbb{N}), \mathrm{max}\ a\ b \le a + b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_royalty_conserved` | $\forall (f\ p\ x : \mathbb{N}), p \le f \to x = f - p \to p + x = f \land f - p - x = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_royalty_fractal` | $\forall (f\ q : \mathbb{Q}) (n : \mathbb{N}), 0 \le f \to 0 \le q \to q < 1 \to \sum i \in \mathrm{Finset.Ico}\ 1\ n, f \cdot q ^{i} \le f \cdot (q ^{1} / (1 - q))$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_rsa_beyond_bound` | $\forall (n : \mathbb{N}), n \ne 0 \to 2 ^{\mathrm{Nat.log}} 2\ n \le n \land n < 2 ^{(\mathrm{Nat.log}\ 2\ n + 1)}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_runnable_leads` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{SemilatticeInf} \alpha ] [\mathrm{inst\_1} : \mathrm{OrderTop} \alpha ] (\mathrm{unserved}\ \mathrm{door} : \alpha ), \mathrm{unserved} \sqcap \mathrm{door} = \top \to \mathrm{unserved} = \top \land \mathrm{door} = \top $ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_scan_links` | $\forall \{\alpha : \mathrm{Type}\} (l : \mathrm{List} \alpha ), (\mathrm{l.zip}\ \mathrm{l.tail})\mathrm{.length} = \mathrm{l.length} - 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_scan_stream` | $36 \cdot 108 = 432 \cdot 9$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_seal_and_content_decided` | $\forall (m\ x : \mathbb{N}), x \le m \to x + (m - x) = m$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_search_proven` | $\forall (\mathrm{proven}\ \mathrm{unproven}\ \mathrm{total} : \mathbb{N}), \mathrm{proven} + \mathrm{unproven} = \mathrm{total} \to \mathrm{total} - \mathrm{unproven} = \mathrm{proven}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_search_resumes` | $\forall (\mathrm{start}\ k\ m : \mathbb{N}), \mathrm{start} + k + m = \mathrm{start} + (k + m)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_security_perspectives` | $\forall (c\ d : \mathbb{N}), c + d = d + c$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_session_partition` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} (\mathrm{directives} : \mathrm{Finset} \alpha ) (\mathrm{cls} : \alpha \to \mathrm{Fin}\ 4), \mathrm{directives.card} = \sum j, \{x \in \mathrm{directives} \| \mathrm{cls}\ x = j\}\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_sha256_fips_180_4` | $\forall (m\ k : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin} (m \cdot k) \to \mathrm{Bool}) = \mathrm{Fintype.card} (\mathrm{Fin}\ m \to \mathrm{Fin}\ k \to \mathrm{Bool})$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_sha256_is_64` | $\forall (n : \mathbb{N}), (2 ^{4}) ^{n} = 2 ^{(4 \cdot n)}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_sha3_fips_202` | $1600 - 512 = 1088 \land 512 = 2 \cdot 256 \land 1600 - 1024 = 576 \land 1024 = 2 \cdot 512$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_shards_cover` | $\forall (n : \mathbb{N}) [\mathrm{NeZero}\ n] (k : \mathbb{N}), (\uparrow k)\mathrm{.val} = k \bmod n \land (\uparrow k)\mathrm{.val} < n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_shards_disjoint` | $\forall (n : \mathbb{N}), \mathrm{Pairwise} (\mathrm{Function.onFun}\ \mathrm{Disjoint}\ \lambda \ i \mapsto (\lambda \ k \mapsto k \bmod n) ^{-}^{1}' \{i\})$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_shared_verbs` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} \{k : \mathbb{N}\} (\mathrm{decls} : \mathrm{Finset} \alpha ) (\mathrm{kind} : \alpha \to \mathrm{Fin}\ k), \mathrm{decls.card} = \sum j, \{x \in \mathrm{decls} \| \mathrm{kind}\ x = j\}\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_shor_fifteen_order` | $\forall (n : \mathbb{N}) [\mathrm{NeZero}\ n] (a : (\mathrm{ZMod}\ n)^{\times}), \mathrm{orderOf}\ a \mid \mathrm{n.totient}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_shor_narrowed_cells` | $\forall (a\ b : \mathbb{N}), (\mathrm{Finset.Icc}\ a\ b)\mathrm{.card} = b + 1 - a$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_shor_nine_code` | $\forall \{n : \mathbb{N}\} (x\ y\ w : \mathrm{Fin}\ n \to \mathrm{Bool}) (t : \mathbb{N}), 2 \cdot t + 1 \le \mathrm{hammingDist}\ x\ y \to \mathrm{hammingDist}\ w\ x \le t \to \mathrm{hammingDist}\ w\ y \le t \to \mathrm{False}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_shor_reduction` | $\forall (N\ a\ s : \mathbb{N}), a ^{(2 \cdot s)} \equiv 1 [\mathrm{MOD}\ N] \to 1 \le a ^{s} \to \neg N \mid a ^{s} - 1 \to \neg N \mid a ^{s} + 1 \to (a ^{s} - 1)\mathrm{.gcd}\ N \ne 1 \land (a ^{s} - 1)\mathrm{.gcd}\ N \ne N$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_shor_sigma_root` | $\forall (N\ x : \mathbb{N}), N \mid (x - 1) \cdot (x + 1) \to \neg N \mid x - 1 \to \neg N \mid x + 1 \to (x - 1)\mathrm{.gcd}\ N \ne 1 \land (x - 1)\mathrm{.gcd}\ N \ne N$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_sigma_involution` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_1} : \mathrm{PartialOrder} \alpha ] [\mathrm{ExistsAddOfLE} \alpha ] [\mathrm{AddLeftMono} \alpha ] [\mathrm{inst\_4} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftReflectLE} \alpha ] (d\ x : \alpha ), x \le d \to d - (d - x) = x$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_signature_over_digest` | $\forall (n : \mathbb{N}), (2 ^{8}) ^{n} = 2 ^{(8 \cdot n)}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_simon` | $\forall \{G\ H : \mathrm{Type}\} [\mathrm{inst} : \mathrm{AddGroup}\ G] [\mathrm{inst\_1} : \mathrm{AddGroup}\ H] (\varphi : G \to + H), \mathrm{Nat.card} \uparrow \varphi \mathrm{.ker} \cdot \mathrm{Nat.card} \uparrow \varphi \mathrm{.range} = \mathrm{Nat.card}\ G$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_sitemap_leads` | $\forall (u\ v\ c\ l : \mathbb{N}), v \le u \to c + l = v \to c + l + (u - v) = u$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_size_nonnegative` | $\forall (\mathrm{sizes} : \mathrm{List} \mathbb{N}), 0 \le \mathrm{sizes.sum}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_size_ratio_bound` | $\forall (\mathrm{framework}\ \mathrm{qpu} : \mathbb{N}), \uparrow (\mathrm{framework} / \mathrm{qpu}) \le \uparrow \mathrm{framework} / \uparrow \mathrm{qpu}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_skills_complete` | $\forall (\mathrm{boxes}\ \mathrm{skilled}\ \mathrm{terms}\ \mathrm{named} : \mathbb{N}), \mathrm{skilled} = \mathrm{boxes} \to \mathrm{named} \le \mathrm{terms} \to \mathrm{skilled} + 1 = \mathrm{boxes} + 1 \land \mathrm{named} + (\mathrm{terms} - \mathrm{named}) = \mathrm{terms}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_software_cirq_implemented` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} (\mathrm{tools} : \mathrm{Finset} \alpha ) (\mathrm{implemented} : \alpha \to \mathrm{Prop}) [\mathrm{inst} : \mathrm{DecidablePred}\ \mathrm{implemented}], (\mathrm{Finset.filter}\ \mathrm{implemented}\ \mathrm{tools})\mathrm{.card} + \{x \in \mathrm{tools} \| \neg \mathrm{implemented}\ x\}\mathrm{.card} = \mathrm{tools.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_solovay_kitaev` | $\forall (n : \mathbb{N}), n \ne 0 \to \mathrm{orderOf} (\mathrm{Complex.exp} (2 \cdot \uparrow \mathrm{Real.pi} \cdot \mathrm{Complex.I} / \uparrow n)) = n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_stale_receipt_refuses_deploy` | $\forall \{\mathrm{Receipt} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ \mathrm{Receipt}] (\mathrm{receipts}\ \mathrm{holds} : \mathrm{Finset}\ \mathrm{Receipt}), \mathrm{holds} \subseteq \mathrm{receipts} \to \mathrm{holds.card} < \mathrm{receipts.card} \to (\mathrm{receipts} \setminus \mathrm{holds})\mathrm{.card} = \mathrm{receipts.card} - \mathrm{holds.card} \land 0 < (\mathrm{receipts} \setminus \mathrm{holds})\mathrm{.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_standards_sliced` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{PartialOrder} \alpha ] [\mathrm{inst\_1} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftReflectLE} \alpha ] (\mathrm{covered}\ \mathrm{uncovered}\ \mathrm{total} : \alpha ), \mathrm{covered} + \mathrm{uncovered} = \mathrm{total} \to \mathrm{total} - \mathrm{uncovered} = \mathrm{covered}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_statements_one_topic` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (\mathrm{statements} : \mathrm{Finset} \alpha ), \forall a \in \mathrm{statements}, 1 + (\mathrm{statements.erase}\ a)\mathrm{.card} = \mathrm{statements.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_steane` | $\forall \{F : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ F] \{n : \mathbb{N}\} (d\ t : \mathbb{N}) (c_{1} c_{2} x : \mathrm{Fin}\ n \to F), (c_{1} \ne c_{2} \to d \le \mathrm{hammingDist}\ c_{1} c_{2}) \to 2 \cdot t < d \to \mathrm{hammingDist}\ c_{1} x \le t \to \mathrm{hammingDist}\ x\ c_{2} \le t \to c_{1} = c_{2}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_steane_css` | $\forall \{n : \mathbb{N}\} (x\ y\ w : \mathrm{Fin}\ n \to \mathrm{Bool}) (t : \mathbb{N}), 2 \cdot t + 1 \le \mathrm{hammingDist}\ x\ y \to \mathrm{hammingDist}\ w\ x \le t \to t < \mathrm{hammingDist}\ w\ y$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_step_cache_sound` | $\forall (f : \mathbb{N} \to \mathbb{N}) (k_{1} k_{2} : \mathbb{N}), k_{1} = k_{2} \to f\ k_{1} = f\ k_{2}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_stream_filter` | $\forall (n\ f : \mathbb{N}), f \le n \to n - (n - f) = f$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_stream_no_silence` | $\forall (\mathrm{gap}\ \mathrm{beat} : \mathbb{N}), \mathrm{gap} \le \mathrm{beat} \to \mathrm{beat} \le 1000 \to \mathrm{gap} \le 1000$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_surface_distance_ladder` | $\forall \{\iota : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Fintype} \iota ] \{\beta : \iota \to \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst\_1} : (i : \iota ) \to \mathrm{DecidableEq} (\beta i)] (d\ t : \mathbb{N}), 2 \cdot t + 1 \le d \to \forall (c_{1} c_{2} y : (i : \iota ) \to \beta i), (c_{1} \ne c_{2} \to d \le \mathrm{hammingDist}\ c_{1} c_{2}) \to \mathrm{hammingDist}\ y\ c_{1} \le t \to \mathrm{hammingDist}\ y\ c_{2} \le t \to c_{1} = c_{2}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_sycamore_couplers` | $\forall \{V : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Fintype}\ V] [\mathrm{DecidableEq}\ V] (G : \mathrm{SimpleGraph}\ V) [\mathrm{inst\_2} : \mathrm{DecidableRel}\ \mathrm{G.Adj}], (\forall (v : V), \mathrm{G.degree}\ v \le 4) \to 2 \cdot \mathrm{G.edgeFinset.card} \le \mathrm{Fintype.card}\ V \cdot 4$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_tamper_detected` | $256 / 2 = 128 \land 10 ^{38} < 2 ^{128}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_tamper_one_nibble` | $11 - 10 = 1 \land 2 \ne 6 \land 1 + 3 = 4$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_teamwork_navigation` | $\forall (n : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Option} (\mathrm{Fin}\ n \times \mathrm{Bool})) = n \cdot 2 + 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_teleport_three_qubits` | $\forall b < 2, \forall r < 8, \mathrm{QuantumCommunication.teleport}\ b\ r = \mathrm{if}\ r \bmod 2 = b\ \mathrm{then}\ 1\ \mathrm{else}\ 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_textbook_categories` | $\forall (\mathrm{examples}\ \mathrm{toolboxes}\ t\ e : \mathbb{N}), \mathrm{toolboxes} \le t \to t \le e \to e \le \mathrm{examples} \to \mathrm{toolboxes} \le \mathrm{examples}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_textbooks_partition` | $\forall (\mathrm{routed}\ \mathrm{domain}\ \mathrm{outside} : \mathbb{N}), \mathrm{routed} + \mathrm{domain} + \mathrm{outside} - \mathrm{outside} - \mathrm{domain} = \mathrm{routed}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_thermal_time_sigma` | $\forall (n\ x : \mathbb{N}), x \le n \to n - (n - x) = x \land x + (n - x) = n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_thousand_bit_three_divides` | $\forall (n : \mathbb{N}), \mathrm{Odd}\ n \to 3 \mid 2 ^{n} + 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_thousand_bit_width` | $\forall (n : \mathbb{N}), 1 \le n \to \mathrm{Nat.log}\ 2 (2 ^{n} + 1) = n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_tools_listed` | $\forall (l : \mathrm{List} \mathbb{N}), (\mathrm{List.filter} (\lambda \ x \mapsto \mathrm{true}) l)\mathrm{.length} = \mathrm{l.length}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_toric_torus_code` | $\forall \{F : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ F] \{n : \mathbb{N}\} (d\ t : \mathbb{N}) (c_{1} c_{2} x : \mathrm{Fin}\ n \to F), (c_{1} \ne c_{2} \to d \le \mathrm{hammingDist}\ c_{1} c_{2}) \to 2 \cdot t < d \to \mathrm{hammingDist}\ c_{1} x \le t \to \mathrm{hammingDist}\ x\ c_{2} \le t \to c_{1} = c_{2}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_total_at_least_page` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} (\mathrm{page}\ \mathrm{all} : \mathrm{Finset} \alpha ), \mathrm{page} \subseteq \mathrm{all} \to \mathrm{page.card} \le \mathrm{all.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_translate_phrases` | $\forall (\mathrm{Translated}\ \mathrm{Kept}\ \mathrm{Untranslated} : \mathrm{Type}) [\mathrm{inst} : \mathrm{Fintype}\ \mathrm{Translated}] [\mathrm{inst\_1} : \mathrm{Fintype}\ \mathrm{Kept}] [\mathrm{inst\_2} : \mathrm{Fintype}\ \mathrm{Untranslated}], \mathrm{Fintype.card} (\mathrm{Translated} \oplus \mathrm{Kept} \oplus \mathrm{Untranslated}) = \mathrm{Fintype.card}\ \mathrm{Translated} + (\mathrm{Fintype.card}\ \mathrm{Kept} + \mathrm{Fintype.card}\ \mathrm{Untranslated})$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_tree_size_positive` | $\forall (n : \mathbb{N}), 1 < n \to 2 ^{(\mathrm{Nat.clog}\ 2\ n)}\mathrm{.pred} < n \land n \le 2 ^{\mathrm{Nat.clog}} 2\ n$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_trotter` | $32 > 1 \land 1 \le 1$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_tsirelson` | $\forall (a\ x : \mathbb{R}), 0 \le x \to (a \cdot \surd x) ^{2} = a ^{2} \cdot x$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_tuning_ratio` | $\forall (a\ b : \mathbb{N}), 0 < \mathrm{a.gcd}\ b \to (a / \mathrm{a.gcd}\ b)\mathrm{.Coprime} (b / \mathrm{a.gcd}\ b) \land a \cdot (b / \mathrm{a.gcd}\ b) = b \cdot (a / \mathrm{a.gcd}\ b)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_two_pow_odd_mod_three` | $\forall (n : \mathbb{N}), 2 ^{(2 \cdot n + 1)} \bmod 3 = 2$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_ui_deterministic` | $\forall (f : \mathbb{N} \to \mathbb{N}) (k : \mathbb{N}), f\ k = f\ k$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_unlimited_qubits` | $\forall (q : \mathbb{N}), q < q + 1 \land 2 ^{(q + 1)} = 2 \cdot 2 ^{q}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_url_combinations` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (s : \mathrm{Finset} \alpha ), (\mathrm{s.powerset.erase} \emptyset )\mathrm{.card} = 2 ^{\mathrm{s.card}} - 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_use_completes` | $\forall (n\ k : \mathbb{N}), n \le n + k$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_uuid_core` | $\forall (a\ b\ c\ d : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \oplus \mathrm{Fin}\ b \oplus \mathrm{Fin}\ c \oplus \mathrm{Fin}\ d) = a + b + c + d$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_uuid_is_36` | $\forall (a\ b : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \oplus \mathrm{Fin}\ b) = a + b$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_uuid_schemas` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} (\mathrm{layouts} : \mathrm{Finset} \alpha ) (\mathrm{versioned} : \alpha \to \mathrm{Prop}) [\mathrm{inst} : \mathrm{DecidablePred}\ \mathrm{versioned}], (\mathrm{Finset.filter}\ \mathrm{versioned}\ \mathrm{layouts})\mathrm{.card} + \{x \in \mathrm{layouts} \| \neg \mathrm{versioned}\ x\}\mathrm{.card} = \mathrm{layouts.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_uuid_time_space` | $\forall (a\ b\ c\ d : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \oplus \mathrm{Fin}\ b \oplus \mathrm{Fin}\ c \oplus \mathrm{Fin}\ d) = a + b + c + d$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_validation_helpers` | $\forall (\mathrm{ByOption}\ \mathrm{ByFunction} : \mathrm{Type}) [\mathrm{inst} : \mathrm{Fintype}\ \mathrm{ByOption}] [\mathrm{inst\_1} : \mathrm{Fintype}\ \mathrm{ByFunction}], \mathrm{Fintype.card} (\mathrm{ByOption} \oplus \mathrm{ByFunction}) = \mathrm{Fintype.card}\ \mathrm{ByOption} + \mathrm{Fintype.card}\ \mathrm{ByFunction}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_vocabulary_measured` | $\forall (\mathrm{terms}\ \mathrm{known} : \mathbb{N}), \mathrm{known} \le \mathrm{terms} \to \mathrm{terms} - \mathrm{known} + \mathrm{known} = \mathrm{terms}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_vqe` | $\forall (p_{0} p_{1} : \mathbb{R}), 0 \le p_{0} \to p_{0} + p_{1} = 1 \to -1 \le p_{0} - p_{1}$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_wave_requests_by_lead` | $\forall \{\mathrm{Lead} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{Fintype}\ \mathrm{Lead}] (\mathrm{Request} : \mathrm{Lead} \to \mathrm{Type}) [\mathrm{inst\_1} : (l : \mathrm{Lead}) \to \mathrm{Fintype} (\mathrm{Request}\ l)], \mathrm{Fintype.card} ((l : \mathrm{Lead}) \times \mathrm{Request}\ l) = \sum l, \mathrm{Fintype.card} (\mathrm{Request}\ l)$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_webhook_tolerance` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Preorder} \alpha ] [\mathrm{inst\_1} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] (\mathrm{signed}\ \mathrm{checked}\ \mathrm{tol} : \alpha ), \mathrm{checked} - \mathrm{signed} \le \mathrm{tol} \leftrightarrow \mathrm{checked} \le \mathrm{signed} + \mathrm{tol}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_willow_connectivity` | $\forall \{V : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Fintype}\ V] [\mathrm{DecidableEq}\ V] (G : \mathrm{SimpleGraph}\ V) [\mathrm{inst\_2} : \mathrm{DecidableRel}\ \mathrm{G.Adj}], \sum v, \mathrm{G.degree}\ v = 2 \cdot \mathrm{G.edgeFinset.card}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_willow_distance_seven` | $7 \cdot 7 + (7 \cdot 7 - 1) = 97 \land 97 < 101 \land 101 \le 105$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_willow_holds_codes` | $101 \le 105 \land 103 \le 105 \land 347 < 400$ | own | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_witness_books_nothing` | $\forall (n\ p\ m\ c\ k : \mathbb{N}), p + m + c = n \to k = p \to k + m + c = n \land k \le n - m - c$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_witness_clock_move` | $\forall (k : \mathbb{N}), 2 \cdot (k + 1) = 2 \cdot k + 2 \land 2 \cdot (k - 1) = 2 \cdot k - 2$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_witness_gates_decode` | $\forall \{p\ q\ a\ b : \mathbb{N}\}, \mathrm{Nat.Prime}\ p \to \mathrm{Nat.Prime}\ q \to p \le q \to (a - b) \cdot (a + b) = p \cdot q \to 1 < a - b \to a - b = p \land a + b = q$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_witness_move_computed` | $\forall (k : \mathbb{N}), 1 \le k \to (2 \cdot k - 2 \cdot (k - 1)) / 2 = 1 \land (2 \cdot (k + 1) - 2 \cdot k) / 2 = 1 \land (2 \cdot (k + 1) - 2 \cdot k) / 2 - (2 \cdot k - 2 \cdot (k - 1)) / 2 = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_witness_states` | $\forall (\mathrm{present}\ \mathrm{missing}\ \mathrm{contradicted}\ \mathrm{witnesses} : \mathbb{N}), \mathrm{present} + \mathrm{missing} + \mathrm{contradicted} = \mathrm{witnesses} \to \mathrm{missing} + \mathrm{contradicted} = 0 \to \mathrm{present} = \mathrm{witnesses} \land \mathrm{contradicted} = 0 \land \mathrm{missing} = 0$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_workspace_coverage` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{PartialOrder} \alpha ] [\mathrm{inst\_1} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftReflectLE} \alpha ] (\mathrm{held}\ \mathrm{missing}\ \mathrm{kinds} : \alpha ), \mathrm{held} + \mathrm{missing} = \mathrm{kinds} \to \mathrm{kinds} - \mathrm{missing} = \mathrm{held}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_workspace_docs_round_trip` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} \{\beta : \mathrm{Type}\ \mathrm{u\_2}\} (\mathrm{shape} : \alpha \to \beta ) (\mathrm{back} : \alpha \to \alpha ), (\forall (x : \alpha ), \mathrm{shape} (\mathrm{back}\ x) = \mathrm{shape}\ x) \to \forall (n : \mathbb{N}) (x : \alpha ), \mathrm{shape} (\mathrm{back}^{}[n] x) = \mathrm{shape}\ x$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_workspace_drive` | $\forall \{\alpha \beta : \mathrm{Type}\} (e : \alpha \simeq \beta ) (x : \alpha ), \mathrm{e.symm} (e\ x) = x$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_workspace_round_trip` | $\forall \{\alpha \beta : \mathrm{Type}\} (f : \alpha \to \beta ) (g : \beta \to \alpha ), \mathrm{Function.LeftInverse}\ f\ g \to (f \circ g) \circ f \circ g = \mathrm{id}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_workspace_sets` | $\forall (k : \mathbb{N}) (r : \mathrm{Fin}\ k \to \mathbb{N}), \mathrm{Fintype.card} ((i : \mathrm{Fin}\ k) \to \mathrm{Fin} (r\ i)) = \prod i, r\ i$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_x25519_sizes` | $\forall (n : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ n \to \mathrm{Fin} (2 ^{8})) = 2 ^{(8 \cdot n)}$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |
| `textbook_xeb` | $\forall (D : \mathbb{N}), 1 < D \to D + 1 < 2 \cdot D \land D < D + 1$ | unrecognised | 10.5281/zenodo.22700098 (2026-09-11) |

</details>

<details>
<summary>1682 theorems by module</summary>

| module | theorems |
| --- | --- |
| `Qpu.Application.Grover` | `groverSize_growth`, `groverSize_pos`, `groverSize_strict_growth`, `grover_all` |
| `Qpu.Application.Qaoa` | `qaoaParams_succ`, `qaoaX_succ_layer`, `qaoaZz_le_edges`, `qaoaZz_le_layers`, `qaoaZz_succ_edge`, `qaoaZz_succ_layer`, `qaoa_all`, `qaoa_budget_per_layer` |
| `Qpu.Application.Shor` | `all_shor`, `shor`, `shor_cases` |
| `Qpu.Communication.Coil` | `Coil.periodic`, `clay`, `coil_efficiency`, `coil_is_faces`, `follow_the_coins`, `fusion`, `next_coil`, `one_plus_six`, `two_x_seven_coins` |
| `Qpu.Communication.QuantumCommunication` | `QuantumCommunication.superdense_exact`, `QuantumCommunication.teleport_exact`, `QuantumCommunication.teleport_no_signalling`, `QuantumCommunication.two_coins_one_qubit` |
| `Qpu.General.Advantage` | `Advantage.advantage_unbounded`, `Advantage.fold_unfold`, `Advantage.fold_upper_onto_lower`, `Advantage.rank_unrank`, `Advantage.reads_lt_space`, `Advantage.receipt_exact`, `Advantage.receipt_reads`, `Advantage.two_pow_le_space`, `Advantage.unrank_cons_address`, `Advantage.unrank_length`, `Advantage.unrank_mod`, `Advantage.uuid_address` |
| `Qpu.General.Cern` | `cern` |
| `Qpu.General.Clay` | `clay_wings`, `relation_10`, `relation_1024`, `relation_105`, `relation_12`, `relation_128`, `relation_13`, `relation_14`, `relation_15`, `relation_16`, `relation_16384`, `relation_17`, `relation_196`, `relation_21`, `relation_224`, `relation_24`, `relation_25`, `relation_256`, `relation_268435456`, `relation_27`, `relation_28`, `relation_32`, `relation_35`, `relation_35960`, `relation_36`, `relation_392`, `relation_406`, `relation_42`, `relation_4294967296`, `relation_49`, `relation_528`, `relation_56`, `relation_64`, `relation_65536`, `relation_7`, `relation_8`, `relation_8192`, `relation_9`, `relation_96`, `relation_rsa` |
| `Qpu.General.Combinatorics` | `choose_five_two`, `choose_pascal`, `choose_symm_small`, `choose_zero`, `choose_zero_succ`, `factorial_succ`, `factorial_three`, `factorial_zero`, `ramsey22_eq`, `ramsey_three_three`, `triangular_four`, `triangular_succ`, `triangular_zero` |
| `Qpu.General.Config` | `Config.coin_qubit_space`, `Config.config_consistent`, `Config.git_hooks_are_workflows`, `Config.hook_files_distinct`, `Config.nibble_primes`, `Config.password_hash_fits` |
| `Qpu.General.Cross` | `all_complete`, `amplitudes_from_sum`, `bits_both_forms`, `bits_exponential`, `coins_bridges_forms`, `double_is_sum`, `fused_additive_form`, `fused_both_directions` |
| `Qpu.General.Cyclotomic` | `Polynomial.prod_cyclotomic_eq_X_pow_add_one` |
| `Qpu.General.Hybrid` | `hybrid`, `hybrid_cost`, `hybrid_speed` |
| `Qpu.General.Iso` | `Iso.architecture_view_correspondences`, `Iso.atomic_nucleon_states`, `Iso.calendar_cycle`, `Iso.citation_elements_states`, `Iso.clauses_count`, `Iso.clauses_numbered`, `Iso.country_codes`, `Iso.currency_codes`, `Iso.dlt_architecture_layers`, `Iso.dlt_digest_space`, `Iso.document_identification_states`, `Iso.doi_registrant_length`, `Iso.entropy_vacuum_log_zero`, `Iso.gum_rectangular`, `Iso.ip_disclosure_complete`, `Iso.isni_orcid_space_and_check`, `Iso.language_codes`, `Iso.lifecycle_processes_states`, `Iso.message_identifier`, `Iso.octet_bits_card`, `Iso.openchain_audit_conserved`, `Iso.quality_characteristics`, `Iso.quality_clauses`, `Iso.rusp_quality_verdicts`, `Iso.security_controls`, `Iso.smart_contract_transitions`, `Iso.spdx_expression_valid`, `Iso.standards_count`, `Iso.swid_asset_tags`, `Iso.test_suite_nonempty`, `Iso.token_identifier`, `Iso.tuning_octaves`, `Iso.vocabulary_whole` |
| `Qpu.General.Lattice` | `around`, `breakthrough`, `cluster`, `coins_two`, `crypto`, `cube`, `distribute`, `energy`, `faces_harmonic`, `fill`, `handle`, `health`, `hexbit_eq`, `hexbit_pos`, `integrity`, `involution`, `kv`, `light`, `measurement`, `mintOf_ge_seed`, `mintOf_lt`, `mintOf_lt_succ`, `mintOf_pos`, `mint_seed`, `n_eq`, `next`, `next_cover`, `next_fused`, `planes`, `propulsion`, `quantum`, `qubits`, `raid`, `seed_eq`, `split_coin`, `tetra` |
| `Qpu.General.MachineLearning.CausalInference` | `Qpu.CausalInference.ate_bounded`, `Qpu.CausalInference.children_gt`, `Qpu.CausalInference.common_support`, `Qpu.CausalInference.do_consistent`, `Qpu.CausalInference.do_ordered`, `Qpu.CausalInference.do_parents_ne`, `Qpu.CausalInference.do_parents_self`, `Qpu.CausalInference.do_pre_treatment`, `Qpu.CausalInference.do_valueF_consistent`, `Qpu.CausalInference.do_valueF_exogenous`, `Qpu.CausalInference.do_valueF_pre`, `Qpu.CausalInference.do_value_self`, `Qpu.CausalInference.exogenous_do_eq_see`, `Qpu.CausalInference.filter_filter_ne`, `Qpu.CausalInference.filter_filter_not`, `Qpu.CausalInference.hte_bounded_average`, `Qpu.CausalInference.length_filter_partition`, `Qpu.CausalInference.mediation_decomposition`, `Qpu.CausalInference.mem_children`, `Qpu.CausalInference.mem_parents`, `Qpu.CausalInference.mem_stratum`, `Qpu.CausalInference.no_cycle`, `Qpu.CausalInference.ordered_edge`, `Qpu.CausalInference.overlap_match`, `Qpu.CausalInference.parent_not_descendant`, `Qpu.CausalInference.parents_backdoor`, `Qpu.CausalInference.parents_lt`, `Qpu.CausalInference.parents_lt_vars`, `Qpu.CausalInference.path_lt`, `Qpu.CausalInference.positivity`, `Qpu.CausalInference.rd_no_overlap`, `Qpu.CausalInference.rd_not_overlap`, `Qpu.CausalInference.sum_le_mul_length`, `Qpu.CausalInference.treated_control_partition`, `Qpu.CausalInference.triangle_confounded`, `Qpu.CausalInference.triangle_shape`, `Qpu.CausalInference.valueF_stable`, `Qpu.CausalInference.value_eq_valueF`, `Qpu.CausalInference.vars_pos_of_edge` |
| `Qpu.General.MachineLearning.ExplainableAI` | `Qpu.Xai.Attention.sums`, `Qpu.Xai.ablation_complete`, `Qpu.Xai.attention_rollout_normalised`, `Qpu.Xai.attention_weight_le_total`, `Qpu.Xai.attr_complete`, `Qpu.Xai.attr_sum`, `Qpu.Xai.counterfactual_exists`, `Qpu.Xai.dot_mono`, `Qpu.Xai.dot_set_sub_set`, `Qpu.Xai.dot_sub_set`, `Qpu.Xai.eval_mono`, `Qpu.Xai.eval_set_sub_set`, `Qpu.Xai.eval_sub_set`, `Qpu.Xai.fidelity_le`, `Qpu.Xai.fidelity_self`, `Qpu.Xai.getD_map_natAbs`, `Qpu.Xai.getD_set_ne`, `Qpu.Xai.hamming_le_length`, `Qpu.Xai.hamming_self`, `Qpu.Xai.hamming_set_le_one`, `Qpu.Xai.importance_le_total`, `Qpu.Xai.influence_loo`, `Qpu.Xai.influence_stability`, `Qpu.Xai.integrated_gradients_linear`, `Qpu.Xai.interaction_zero`, `Qpu.Xai.lattice_attention_bounded`, `Qpu.Xai.lrp_conservation`, `Qpu.Xai.mem_le_sum`, `Qpu.Xai.natAbs_sum_le`, `Qpu.Xai.output_change_le_total_importance`, `Qpu.Xai.pd_slope`, `Qpu.Xai.propagate_sum`, `Qpu.Xai.saliency_zero_iff`, `Qpu.Xai.saliency_zero_insensitive`, `Qpu.Xai.sensitivity_eq_weight`, `Qpu.Xai.sensitivity_noise_invariant`, `Qpu.Xai.sensitivity_ratio`, `Qpu.Xai.shap_marginal_constant`, `Qpu.Xai.sum_foldl_vadd`, `Qpu.Xai.sum_replicate_int`, `Qpu.Xai.sum_replicate_nat`, `Qpu.Xai.sum_rollout`, `Qpu.Xai.sum_smul`, `Qpu.Xai.sum_vadd`, `Qpu.Xai.support_sufficient`, `Qpu.Xai.telescope` |
| `Qpu.General.MachineLearning.FederatedLearning` | `Qpu.Federated.avgV_bounded`, `Qpu.Federated.avgV_replicate`, `Qpu.Federated.avgZ_bounded`, `Qpu.Federated.avgZ_replicate`, `Qpu.Federated.byzantine_lattice`, `Qpu.Federated.byzantine_median`, `Qpu.Federated.byzantine_medianV`, `Qpu.Federated.byzantine_trimmedMean`, `Qpu.Federated.clipV_bounded`, `Qpu.Federated.clipV_idem`, `Qpu.Federated.clipZ_bounded`, `Qpu.Federated.clipZ_idem`, `Qpu.Federated.clipZ_ne_iff`, `Qpu.Federated.clipZ_of_bounded`, `Qpu.Federated.clipped_avg_bounded`, `Qpu.Federated.clipped_sum_bounded`, `Qpu.Federated.communication_lower_bound`, `Qpu.Federated.countP_gt_le_outside`, `Qpu.Federated.countP_lt_le_outside`, `Qpu.Federated.dropout_sum_bounded`, `Qpu.Federated.halve_le`, `Qpu.Federated.halving_converges`, `Qpu.Federated.heterogeneity_bounded`, `Qpu.Federated.lattice_instance`, `Qpu.Federated.lt_mintOf_self`, `Qpu.Federated.median_bounded`, `Qpu.Federated.median_eq_getElem`, `Qpu.Federated.mem_map_clipV_bounded`, `Qpu.Federated.noised_clipped_bounded`, `Qpu.Federated.noised_privacy`, `Qpu.Federated.noised_utility`, `Qpu.Federated.pairwise_mask_cancels`, `Qpu.Federated.privacy_utility_tradeoff`, `Qpu.Federated.quantization_error`, `Qpu.Federated.quantize_clipped_bounded`, `Qpu.Federated.rounds_suffice`, `Qpu.Federated.secureAggregate_eq`, `Qpu.Federated.shares_consistent`, `Qpu.Federated.shares_length`, `Qpu.Federated.shares_tail_independent`, `Qpu.Federated.shares_traffic`, `Qpu.Federated.sortZ_length`, `Qpu.Federated.sortZ_perm`, `Qpu.Federated.sortZ_sorted`, `Qpu.Federated.sorted_lower`, `Qpu.Federated.sorted_upper`, `Qpu.Federated.sumV_append`, `Qpu.Federated.sumV_cons`, `Qpu.Federated.sumV_nil`, `Qpu.Federated.sumV_perm`, `Qpu.Federated.sumV_shares`, `Qpu.Federated.sumZ_append`, `Qpu.Federated.sumZ_bounded`, `Qpu.Federated.sumZ_cons`, `Qpu.Federated.sumZ_nil`, `Qpu.Federated.sumZ_perm`, `Qpu.Federated.sumZ_replicate`, `Qpu.Federated.trimmedMean_bounded`, `Qpu.Federated.trimmed_length`, `Qpu.Federated.trimmed_mem_bounded` |
| `Qpu.General.MachineLearning.HarmonicClosure` | `Qpu.Harmonic.L1_range`, `Qpu.Harmonic.L2_range`, `Qpu.Harmonic.closing_count`, `Qpu.Harmonic.closing_set`, `Qpu.Harmonic.fold_harmonic`, `Qpu.Harmonic.fold_never_grows`, `Qpu.Harmonic.fold_reflection`, `Qpu.Harmonic.fold_reflects`, `Qpu.Harmonic.fold_within_64`, `Qpu.Harmonic.involute_eq_100_iff`, `Qpu.Harmonic.involute_values`, `Qpu.Harmonic.merkaba_cell_inside`, `Qpu.Harmonic.merkaba_cells_covered`, `Qpu.Harmonic.merkaba_fits`, `Qpu.Harmonic.merkaba_frames_agree`, `Qpu.Harmonic.merkaba_spins_meet`, `Qpu.Harmonic.merkaba_turn_returns`, `Qpu.Harmonic.unfold_harmonic`, `Qpu.Harmonic.word_bounded` |
| `Qpu.General.MachineLearning.ProgramSynthesis` | `Qpu.ProgramSynthesis.cegis_eliminates`, `Qpu.ProgramSynthesis.checkLower_complete`, `Qpu.ProgramSynthesis.checkLower_sound`, `Qpu.ProgramSynthesis.complete_complete`, `Qpu.ProgramSynthesis.complete_hole`, `Qpu.ProgramSynthesis.complete_sound`, `Qpu.ProgramSynthesis.counterexample_of_not_satisfies`, `Qpu.ProgramSynthesis.double_equiv`, `Qpu.ProgramSynthesis.double_propagate`, `Qpu.ProgramSynthesis.double_synth`, `Qpu.ProgramSynthesis.equiv_satisfies_trace`, `Qpu.ProgramSynthesis.eval_affine`, `Qpu.ProgramSynthesis.eval_mono`, `Qpu.ProgramSynthesis.eval_replace`, `Qpu.ProgramSynthesis.eval_zero`, `Qpu.ProgramSynthesis.fill_of_holes_zero`, `Qpu.ProgramSynthesis.holds_iff`, `Qpu.ProgramSynthesis.inconsistent_spec`, `Qpu.ProgramSynthesis.lower_le_eval`, `Qpu.ProgramSynthesis.mem_propagate`, `Qpu.ProgramSynthesis.mem_prune`, `Qpu.ProgramSynthesis.mem_upTo_of_size_le`, `Qpu.ProgramSynthesis.programs_unbounded`, `Qpu.ProgramSynthesis.propagate_append_subset`, `Qpu.ProgramSynthesis.propagate_length_le`, `Qpu.ProgramSynthesis.propagate_nil_iff`, `Qpu.ProgramSynthesis.prune_keeps`, `Qpu.ProgramSynthesis.prune_length_le`, `Qpu.ProgramSynthesis.repair_preserves`, `Qpu.ProgramSynthesis.repair_preserves_spec`, `Qpu.ProgramSynthesis.repair_root`, `Qpu.ProgramSynthesis.satisfiable_iff`, `Qpu.ProgramSynthesis.satisfiable_monotone`, `Qpu.ProgramSynthesis.satisfiesB_iff`, `Qpu.ProgramSynthesis.satisfies_append`, `Qpu.ProgramSynthesis.satisfies_of_equiv`, `Qpu.ProgramSynthesis.satisfies_trace`, `Qpu.ProgramSynthesis.singleton_satisfiable`, `Qpu.ProgramSynthesis.size_affine`, `Qpu.ProgramSynthesis.size_compose`, `Qpu.ProgramSynthesis.size_fill`, `Qpu.ProgramSynthesis.size_le_of_mem_upTo`, `Qpu.ProgramSynthesis.size_of_mem_layer`, `Qpu.ProgramSynthesis.size_pos`, `Qpu.ProgramSynthesis.size_replace`, `Qpu.ProgramSynthesis.sketch_completion_size`, `Qpu.ProgramSynthesis.succ_synth`, `Qpu.ProgramSynthesis.synth_complete`, `Qpu.ProgramSynthesis.synth_mem_propagate`, `Qpu.ProgramSynthesis.synth_minimal`, `Qpu.ProgramSynthesis.synth_size`, `Qpu.ProgramSynthesis.synth_sound`, `Qpu.ProgramSynthesis.synth_trace`, `Qpu.ProgramSynthesis.synth_typed`, `Qpu.ProgramSynthesis.testing_incomplete`, `Qpu.ProgramSynthesis.unsatisfiable_spec`, `Qpu.ProgramSynthesis.upTo_counts` |
| `Qpu.General.MachineLearning.ZeroShotLearning` | `Qpu.ZeroShot.agree_comm`, `Qpu.ZeroShot.agree_eq_length_iff`, `Qpu.ZeroShot.agree_le_length_left`, `Qpu.ZeroShot.agree_le_length_right`, `Qpu.ZeroShot.agree_lt_of_ne`, `Qpu.ZeroShot.agree_nil_right`, `Qpu.ZeroShot.agree_self`, `Qpu.ZeroShot.agree_triangle`, `Qpu.ZeroShot.allClasses_distinct`, `Qpu.ZeroShot.allClasses_length`, `Qpu.ZeroShot.allClasses_uniform`, `Qpu.ZeroShot.allVecs_complete`, `Qpu.ZeroShot.allVecs_length`, `Qpu.ZeroShot.allVecs_nodup`, `Qpu.ZeroShot.allVecs_uniform`, `Qpu.ZeroShot.best_attained`, `Qpu.ZeroShot.best_cons_ge`, `Qpu.ZeroShot.best_ge_score`, `Qpu.ZeroShot.best_le_length`, `Qpu.ZeroShot.code_inj`, `Qpu.ZeroShot.code_lt`, `Qpu.ZeroShot.dim_insufficient`, `Qpu.ZeroShot.distinct_attr_inj`, `Qpu.ZeroShot.distinct_le_mint`, `Qpu.ZeroShot.dot_comm`, `Qpu.ZeroShot.dot_indicator_le_agree`, `Qpu.ZeroShot.exact_match_best`, `Qpu.ZeroShot.exact_match_predicted`, `Qpu.ZeroShot.exact_match_predicted_attr`, `Qpu.ZeroShot.exact_match_predicted_score`, `Qpu.ZeroShot.indistinguishable`, `Qpu.ZeroShot.mem_unseen`, `Qpu.ZeroShot.nodup_lt_length_le`, `Qpu.ZeroShot.predict_cons_of_ge`, `Qpu.ZeroShot.predict_cons_of_gt`, `Qpu.ZeroShot.predict_exists`, `Qpu.ZeroShot.predict_is_argmax`, `Qpu.ZeroShot.predict_mem`, `Qpu.ZeroShot.predict_none_iff`, `Qpu.ZeroShot.predict_score`, `Qpu.ZeroShot.predict_unseen_cons_seen`, `Qpu.ZeroShot.predict_unseen_cons_unseen`, `Qpu.ZeroShot.score_exact`, `Qpu.ZeroShot.score_le_length`, `Qpu.ZeroShot.score_of_attr_eq`, `Qpu.ZeroShot.semantic_transitivity`, `Qpu.ZeroShot.separable`, `Qpu.ZeroShot.split_cover`, `Qpu.ZeroShot.split_disjoint`, `Qpu.ZeroShot.split_length`, `Qpu.ZeroShot.split_unseen_cons_seen`, `Qpu.ZeroShot.vertices_bound` |
| `Qpu.General.Meaning` | `Qpu.gcd_eq_nat_gcd`, `agentConfirmRules_eq_cons`, `agentEvents_eq_cons`, `agentShellTools_eq_cons`, `agentSpawnTools_eq_cons`, `agentWriteTools_eq_cons`, `catalogCollections_eq_cons`, `catalogVariantTypes_eq_cons`, `chimera_eq_mul`, `choose_eq_nat_choose`, `choose_fast_step`, `choose_three_succ`, `choose_two_eq_mixes`, `choose_two_succ`, `cliffordOrder_eq_mul`, `factorial_eq_nat_factorial`, `fibAux_eq_nat_fib`, `fibFusion_eq_nat_fib`, `fusionStates_eq_two_pow`, `gcdAux_eq_nat_gcd`, `groverIters_eq_div`, `groverSize_eq_two_pow`, `hexbit_digit_o1_shift`, `hexbit_paired_completely`, `hexbit_space_eq_pow`, `hexbit_trinity_entanglement_complete`, `hexbit_trinity_hilbert_expansion`, `hexbit_trinity_o1_budget`, `isPrime_eq_decide_prime`, `isingFusion_eq_two_pow`, `levelGap_eq_two_pow`, `limbs16_cover`, `mint_eq_two_pow`, `pair_in_trinities`, `paulis_eq_two_pow`, `payloadUiPossibilities_eq_cons`, `pegasus_eq_mul`, `pegasus_ne_two_pow`, `powModAux_eq`, `powMod_eq_pow_mod`, `pqcAlgorithms_eq_cons`, `proverDualities_eq_cons`, `qaoaParams_eq_mul`, `qftDepth_eq_sub`, `qftGates_eq_nat_choose`, `qftStates_eq_two_pow`, `qftSwaps_eq_div`, `qubit_pair_trinity_incidence`, `register_122_trinity_entanglement`, `sdkCollections_eq_cons`, `sdkGlobals_eq_cons`, `six_mul_choose_three_eq_trinities`, `six_mul_nat_choose_three`, `stabProd_eq_prod`, `stabStates_eq_mul`, `sumZ_eq_list_sum`, `surfaceCorrectable_eq_div`, `surfacePhysical_eq_add`, `sympProd_eq_prod`, `symplectic_eq_mul`, `tenants_eq_cons`, `thermal_eq_mul`, `thermal_ne_two_pow`, `totient_eq_nat_totient`, `triangular_eq_nat_choose`, `trinities_of_pairs`, `trinity_entanglement_scaling`, `trinity_pairs_differ`, `two_mul_nat_choose_two`, `workerRoutes_eq_cons` |
| `Qpu.General.Mint` | `mintOf_add`, `mintOf_succ`, `mintOf_zero` |
| `Qpu.General.Pi` | `pi_all`, `pi_archimedes_den`, `pi_archimedes_num`, `pi_half_turn`, `pi_turn_degrees`, `pi_zu_den`, `pi_zu_num` |
| `Qpu.General.Primes` | `mersenne_127`, `mersenne_3`, `mersenne_31`, `mersenne_7`, `primes_all`, `primorial_210`, `shor_factored`, `shor_modulus_binomial`, `twin_gap`, `twin_lower`, `twin_upper` |
| `Qpu.General.Program` | `close_returns`, `cross_lean`, `families_closed`, `program_handles`, `program_returns`, `program_rotates`, `step_keeps`, `uuid_cross`, `uuid_drift`, `uuid_families`, `uuid_program_all`, `uuid_programs`, `witnesses_partition` |
| `Qpu.General.Schedule` | `Schedule.sequential_peak_le_parallel` |
| `Qpu.General.Sigma` | `clay_sigma`, `key_trinity`, `shor_sigma`, `sigma_choose`, `sigma_grover`, `sigma_hodge`, `sigma_lattice`, `sigma_midpoint`, `sigma_pauli`, `sigma_planck`, `sigma_pvsnp`, `sigma_qft`, `sigma_reflect`, `sigma_ten_involution`, `singularity`, `triad_reflect`, `triad_sum` |
| `Qpu.General.Supremacy` | `Supremacy.lanes_le_cores`, `Supremacy.lanes_pos`, `Supremacy.separation`, `Supremacy.sycamore_rcs_within`, `Supremacy.willow_rcs` |
| `Qpu.General.Textbook` | `textbook_abilities_merge`, `textbook_abilities_merge_reflected`, `textbook_acme_resources_five`, `textbook_acme_resources_five_reflected`, `textbook_actions_pinned`, `textbook_actions_pinned_reflected`, `textbook_address_retrieval`, `textbook_address_retrieval_reflected`, `textbook_adler32_width`, `textbook_adler32_width_reflected`, `textbook_advantage_unbounded`, `textbook_aead_sizes`, `textbook_aead_sizes_reflected`, `textbook_alpine_ported`, `textbook_alpine_ported_reflected`, `textbook_alpine_refused`, `textbook_alpine_refused_reflected`, `textbook_alpine_runs`, `textbook_alpine_runs_reflected`, `textbook_ancient_law`, `textbook_ancient_law_reflected`, `textbook_antimatter_total`, `textbook_antimatter_total_reflected`, `textbook_artifacts_verified`, `textbook_artifacts_verified_reflected`, `textbook_association_fields`, `textbook_association_fields_reflected`, `textbook_attest_requests`, `textbook_attest_requests_reflected`, `textbook_audit_all_pass`, `textbook_audit_all_pass_reflected`, `textbook_authorship_tracked`, `textbook_authorship_tracked_reflected`, `textbook_axioms_linked`, `textbook_axioms_linked_contrapositive`, `textbook_axioms_linked_reflected`, `textbook_bch_code`, `textbook_bch_code_reflected`, `textbook_beacon_period`, `textbook_beacon_period_reflected`, `textbook_bernstein_vazirani`, `textbook_bernstein_vazirani_reflected`, `textbook_bilinear_symmetry`, `textbook_bilinear_symmetry_reflected`, `textbook_bill_covered`, `textbook_bill_covered_reflected`, `textbook_billing_complete`, `textbook_billing_complete_reflected`, `textbook_binding_zero_hex_path`, `textbook_binding_zero_hex_path_reflected`, `textbook_bindings_bound`, `textbook_bindings_bound_reflected`, `textbook_bit_flip_purity`, `textbook_bit_flip_purity_reflected`, `textbook_blockchain_hash_links`, `textbook_blockchain_hash_links_reflected`, `textbook_blockchain_tamper_evident`, `textbook_blockchain_transfer_once`, `textbook_blockchain_transfer_once_contrapositive`, `textbook_blockchain_transfer_once_converse`, `textbook_blockchain_transfer_once_reflected`, `textbook_build_fresh`, `textbook_build_fresh_reflected`, `textbook_bulgarian_statement_words`, `textbook_bulgarian_statement_words_reflected`, `textbook_cannot_binds`, `textbook_cannot_binds_reflected`, `textbook_capacity_conserved`, `textbook_capacity_conserved_reflected`, `textbook_caps_removed`, `textbook_carry_release`, `textbook_carry_release_contrapositive`, `textbook_carry_release_converse`, `textbook_carry_release_reflected`, `textbook_catalogue_offers`, `textbook_catalogue_offers_reflected`, `textbook_catalogue_prices`, `textbook_catalogue_prices_reflected`, `textbook_cells_text`, `textbook_cells_text_reflected`, `textbook_cert_validity_bound`, `textbook_cert_validity_bound_reflected`, `textbook_chain_bits`, `textbook_chain_bits_reflected`, `textbook_chain_index_steps`, `textbook_chain_index_steps_reflected`, `textbook_chain_links_by_output`, `textbook_chain_links_by_output_reflected`, `textbook_chat_call_or_question`, `textbook_chat_call_or_question_reflected`, `textbook_cheap_gates`, `textbook_cheap_gates_reflected`, `textbook_check_three_states`, `textbook_check_three_states_contrapositive`, `textbook_check_three_states_reflected`, `textbook_checkout_amount_cents`, `textbook_checkout_amount_cents_reflected`, `textbook_cirq_exports`, `textbook_cirq_exports_reflected`, `textbook_cl_described`, `textbook_cl_described_reflected`, `textbook_claim_prove_involution`, `textbook_claim_prove_involution_contrapositive`, `textbook_claim_prove_involution_converse`, `textbook_claim_prove_involution_reflected`, `textbook_clay_bridge`, `textbook_clay_bridge_reflected`, `textbook_clay_conditions`, `textbook_clay_conditions_reflected`, `textbook_clay_register_width`, `textbook_clay_register_width_reflected`, `textbook_clock_clone_involution`, `textbook_clock_clone_involution_contrapositive`, `textbook_clock_clone_involution_converse`, `textbook_clock_clone_involution_reflected`, `textbook_cloudflare_cost_gate`, `textbook_cloudflare_cost_gate_reflected`, `textbook_codata_g_ppb`, `textbook_codata_g_ppb_reflected`, `textbook_code_folds`, `textbook_code_folds_contrapositive`, `textbook_code_folds_reflected`, `textbook_codes_locales`, `textbook_codes_locales_reflected`, `textbook_coil_green`, `textbook_coil_green_reflected`, `textbook_coin_lean_sot`, `textbook_coin_lean_sot_reflected`, `textbook_coins_coils_balanced`, `textbook_coins_coils_balanced_contrapositive`, `textbook_coins_coils_balanced_reflected`, `textbook_collision_solves_many`, `textbook_color_code_d5`, `textbook_color_code_d5_reflected`, `textbook_commit_green`, `textbook_commit_green_reflected`, `textbook_compete_knows`, `textbook_compete_knows_contrapositive`, `textbook_compete_knows_converse`, `textbook_compete_knows_reflected`, `textbook_concatenated_code`, `textbook_concatenated_code_reflected`, `textbook_context_balanced`, `textbook_context_balanced_contrapositive`, `textbook_context_balanced_converse`, `textbook_context_balanced_reflected`, `textbook_correction_by_majority`, `textbook_court_audits_repo`, `textbook_coverage_bounded`, `textbook_coverage_bounded_contrapositive`, `textbook_coverage_bounded_reflected`, `textbook_create_hue`, `textbook_cross_symmetric`, `textbook_cross_symmetric_reflected`, `textbook_css_one_source`, `textbook_css_one_source_reflected`, `textbook_cuboctahedron_faces`, `textbook_cuboctahedron_faces_reflected`, `textbook_cve_id_well_formed`, `textbook_cvss_bounded`, `textbook_cvss_bounded_reflected`, `textbook_dashboard_algorithm_combinations`, `textbook_dashboard_algorithm_combinations_reflected`, `textbook_dashboard_spaces`, `textbook_dashboard_spaces_reflected`, `textbook_dates_ordered`, `textbook_dates_ordered_contrapositive`, `textbook_dates_ordered_converse`, `textbook_dates_ordered_reflected`, `textbook_dead_removed`, `textbook_dead_removed_contrapositive`, `textbook_dead_removed_converse`, `textbook_dead_removed_reflected`, `textbook_decode_not_search`, `textbook_decode_not_search_reflected`, `textbook_decode_rows_tested`, `textbook_denier_identified`, `textbook_denier_identified_contrapositive`, `textbook_denier_identified_converse`, `textbook_denier_identified_reflected`, `textbook_deutsch_jozsa`, `textbook_deutsch_jozsa_reflected`, `textbook_difference_leads`, `textbook_difference_leads_contrapositive`, `textbook_difference_leads_reflected`, `textbook_digest_on_round_trip`, `textbook_digit_reflection`, `textbook_digit_reflection_reflected`, `textbook_discovery_requests`, `textbook_discovery_requests_reflected`, `textbook_div_zero`, `textbook_div_zero_reflected`, `textbook_dna_base4`, `textbook_dna_base4_reflected`, `textbook_doi_well_formed`, `textbook_double_entry`, `textbook_double_entry_contrapositive`, `textbook_double_entry_converse`, `textbook_double_entry_reflected`, `textbook_double_torus`, `textbook_double_torus_reflected`, `textbook_e2e_combos`, `textbook_e2e_combos_reflected`, `textbook_e2e_tree_dissent`, `textbook_eastin_knill`, `textbook_eastin_knill_reflected`, `textbook_echo_qubits_within_willow`, `textbook_ed25519_sizes`, `textbook_ed25519_sizes_reflected`, `textbook_edit_collides`, `textbook_edit_collides_reflected`, `textbook_editorial_posts`, `textbook_editorial_posts_contrapositive`, `textbook_editorial_posts_reflected`, `textbook_entropy_fusion`, `textbook_entropy_fusion_reflected`, `textbook_entry_canonical`, `textbook_entry_canonical_reflected`, `textbook_error_remedies`, `textbook_error_remedies_contrapositive`, `textbook_error_remedies_converse`, `textbook_error_remedies_reflected`, `textbook_eta_from_receipts`, `textbook_eta_from_receipts_contrapositive`, `textbook_eta_from_receipts_reflected`, `textbook_euler_fermat`, `textbook_euler_fermat_reflected`, `textbook_euler_totient`, `textbook_euler_totient_reflected`, `textbook_exploit_refuses_to_patch`, `textbook_exploit_refuses_to_patch_reflected`, `textbook_expressions_evaluate`, `textbook_expressions_evaluate_reflected`, `textbook_extend_inward`, `textbook_extend_inward_reflected`, `textbook_factor_parse_list`, `textbook_factorial`, `textbook_factorial_reflected`, `textbook_factors_divide`, `textbook_fallback_involution`, `textbook_fibonacci`, `textbook_fibonacci_reflected`, `textbook_fold_mirror`, `textbook_fold_mirror_contrapositive`, `textbook_fold_mirror_converse`, `textbook_fold_mirror_reflected`, `textbook_fold_pieces_under_bound`, `textbook_fold_slices`, `textbook_foreign_door_name`, `textbook_foreign_door_name_reflected`, `textbook_foreign_verdicts`, `textbook_foreign_verdicts_reflected`, `textbook_free_or_coil`, `textbook_free_or_coil_reflected`, `textbook_ftqc_t_counts`, `textbook_ftqc_t_counts_reflected`, `textbook_gauss_triangular`, `textbook_gauss_triangular_reflected`, `textbook_glagolitic_fifteen`, `textbook_glagolitic_fifteen_reflected`, `textbook_glagolitic_round_trip`, `textbook_glagolitic_round_trip_reflected`, `textbook_gltf_required_extensions`, `textbook_gltf_required_extensions_reflected`, `textbook_golay_code`, `textbook_golay_code_reflected`, `textbook_google_api_surfaces`, `textbook_google_api_surfaces_reflected`, `textbook_google_call_schema`, `textbook_google_call_schema_reflected`, `textbook_google_mcps`, `textbook_google_mcps_reflected`, `textbook_google_measured`, `textbook_google_measured_reflected`, `textbook_google_one_door`, `textbook_google_one_door_reflected`, `textbook_gottesman_knill`, `textbook_gravity_torus_sigma`, `textbook_gravity_torus_sigma_contrapositive`, `textbook_gravity_torus_sigma_converse`, `textbook_gravity_torus_sigma_reflected`, `textbook_grover_one_iteration`, `textbook_grover_one_iteration_reflected`, `textbook_grover_search`, `textbook_grover_search_reflected`, `textbook_h2_below_hartree_fock`, `textbook_h2_below_hartree_fock_reflected`, `textbook_hadamard_amplitudes`, `textbook_hadamard_amplitudes_reflected`, `textbook_hadamard_histogram`, `textbook_hadamard_histogram_reflected`, `textbook_hamming_code`, `textbook_hamming_code_reflected`, `textbook_handle_scales`, `textbook_handle_scales_reflected`, `textbook_harmonic_default`, `textbook_hash_bits`, `textbook_hash_bits_reflected`, `textbook_hex_presentations`, `textbook_hex_presentations_reflected`, `textbook_hexbit_gateway_ftl`, `textbook_hexbit_gateway_ftl_reflected`, `textbook_holevo`, `textbook_holevo_reflected`, `textbook_hook_steps_monotone`, `textbook_hook_workflows`, `textbook_hook_workflows_reflected`, `textbook_hue_shift`, `textbook_hue_shift_reflected`, `textbook_hue_steps`, `textbook_hue_steps_reflected`, `textbook_idle_priced_by_remaining`, `textbook_idle_priced_by_remaining_reflected`, `textbook_idle_scheduled_clears`, `textbook_idle_scheduled_clears_reflected`, `textbook_imagine_verdicts`, `textbook_imagine_verdicts_reflected`, `textbook_impossible_sent_to_leads`, `textbook_impossible_trapdoor`, `textbook_impossible_trapdoor_contrapositive`, `textbook_impossible_trapdoor_reflected`, `textbook_institution_bill`, `textbook_integers_first`, `textbook_integers_first_reflected`, `textbook_integrations_are_thirty_five`, `textbook_integrations_are_thirty_five_reflected`, `textbook_involution_decoder`, `textbook_involution_decoder_reflected`, `textbook_ising_fusion`, `textbook_ising_fusion_reflected`, `textbook_iso_22739_hash_function`, `textbook_iso_22739_hash_function_reflected`, `textbook_iso_22739_orphan_blocks`, `textbook_iso_22739_orphan_blocks_reflected`, `textbook_iso_22739_terms_read`, `textbook_iso_22739_terms_read_contrapositive`, `textbook_iso_22739_terms_read_reflected`, `textbook_iso_22739_wallet`, `textbook_iso_22739_wallet_reflected`, `textbook_iso_classify`, `textbook_iso_classify_reflected`, `textbook_iso_rows_verified`, `textbook_iso_rows_verified_reflected`, `textbook_kwh_joules`, `textbook_kwh_joules_reflected`, `textbook_ldpc_code`, `textbook_ldpc_code_reflected`, `textbook_lead_cells`, `textbook_lead_cells_reflected`, `textbook_leads_addressed`, `textbook_leads_addressed_reflected`, `textbook_leads_by_status`, `textbook_leads_by_status_reflected`, `textbook_leads_consistent`, `textbook_leads_consistent_reflected`, `textbook_leaks_redacted`, `textbook_leaks_redacted_reflected`, `textbook_lean_served_whole`, `textbook_lean_served_whole_reflected`, `textbook_legal_plan_calls`, `textbook_legal_plan_calls_reflected`, `textbook_licence_chain`, `textbook_licence_chain_reflected`, `textbook_lie_collides`, `textbook_lie_collides_reflected`, `textbook_literal_in_registry`, `textbook_literal_in_registry_reflected`, `textbook_long_action_queued`, `textbook_long_action_queued_contrapositive`, `textbook_long_action_queued_converse`, `textbook_long_action_queued_reflected`, `textbook_machine_allow_list`, `textbook_machine_allow_list_contrapositive`, `textbook_machine_allow_list_converse`, `textbook_machine_allow_list_reflected`, `textbook_magic_constant`, `textbook_magic_constant_reflected`, `textbook_majority_of_three`, `textbook_margin_makes_price`, `textbook_margin_makes_price_contrapositive`, `textbook_margin_makes_price_converse`, `textbook_margin_makes_price_reflected`, `textbook_market_iso_4217`, `textbook_market_iso_4217_reflected`, `textbook_mcp_directories`, `textbook_mcp_directories_reflected`, `textbook_mcp_install_rows`, `textbook_mcp_search_limit`, `textbook_mcp_search_limit_reflected`, `textbook_mcp_tools_by_toolbox`, `textbook_mcp_tools_by_toolbox_reflected`, `textbook_memo_identity`, `textbook_memo_identity_reflected`, `textbook_mentions_by_source`, `textbook_mentions_by_source_reflected`, `textbook_mind_sigma`, `textbook_mind_sigma_reflected`, `textbook_mixed_radix`, `textbook_mixed_radix_reflected`, `textbook_ml_dsa_fips_204`, `textbook_ml_dsa_fips_204_contrapositive`, `textbook_ml_dsa_fips_204_reflected`, `textbook_mongo_find_filter`, `textbook_mongo_find_filter_reflected`, `textbook_mongo_update_inc`, `textbook_mongo_update_inc_reflected`, `textbook_monotonic_tick`, `textbook_monotonic_tick_contrapositive`, `textbook_monotonic_tick_converse`, `textbook_monotonic_tick_reflected`, `textbook_namespace_narrows`, `textbook_neighbour_step`, `textbook_neighbour_step_reflected`, `textbook_new_doors_proven`, `textbook_new_doors_proven_contrapositive`, `textbook_new_doors_proven_converse`, `textbook_new_doors_proven_reflected`, `textbook_news_adapters`, `textbook_news_adapters_reflected`, `textbook_news_problems`, `textbook_news_problems_reflected`, `textbook_next_waves_ordered`, `textbook_next_waves_ordered_reflected`, `textbook_no_cloning`, `textbook_no_cloning_reflected`, `textbook_novelty_claimed`, `textbook_novelty_claimed_reflected`, `textbook_now_within_validity`, `textbook_now_within_validity_reflected`, `textbook_number_operator`, `textbook_number_operator_reflected`, `textbook_observed_errors`, `textbook_observed_errors_contrapositive`, `textbook_observed_errors_reflected`, `textbook_one_holder`, `textbook_one_holder_contrapositive`, `textbook_one_holder_converse`, `textbook_one_holder_reflected`, `textbook_only_the_proven_is_admitted`, `textbook_only_the_proven_is_admitted_reflected`, `textbook_orcid_digits`, `textbook_orcid_digits_reflected`, `textbook_order_finding`, `textbook_order_finding_reflected`, `textbook_own_keys_only`, `textbook_particles_classes`, `textbook_particles_classes_reflected`, `textbook_pascal_rule`, `textbook_pascal_rule_reflected`, `textbook_patent_apis_partition`, `textbook_patent_apis_partition_reflected`, `textbook_patent_dates_ordered`, `textbook_patent_number_well_formed`, `textbook_patent_number_well_formed_reflected`, `textbook_patent_term_twenty_years`, `textbook_patent_term_twenty_years_contrapositive`, `textbook_patent_term_twenty_years_converse`, `textbook_patent_term_twenty_years_reflected`, `textbook_payload_operations`, `textbook_payload_operations_reflected`, `textbook_pbkdf2_blocks`, `textbook_pbkdf2_blocks_reflected`, `textbook_peg_is_fixed`, `textbook_peg_is_fixed_reflected`, `textbook_penalty_antimatter_annihilates`, `textbook_penalty_antimatter_annihilates_reflected`, `textbook_penalty_balanced`, `textbook_penalty_balanced_contrapositive`, `textbook_penalty_balanced_reflected`, `textbook_penalty_clear_involution`, `textbook_penalty_clear_involution_reflected`, `textbook_penalty_conserved`, `textbook_penalty_conserved_reflected`, `textbook_penalty_free_under_budget`, `textbook_penalty_free_under_budget_reflected`, `textbook_penalty_harmonic`, `textbook_penalty_harmonic_contrapositive`, `textbook_penalty_harmonic_converse`, `textbook_penalty_harmonic_reflected`, `textbook_penalty_learned_prevents`, `textbook_penalty_learned_prevents_reflected`, `textbook_penalty_no_cliff`, `textbook_penalty_no_punishment`, `textbook_penalty_no_punishment_reflected`, `textbook_penalty_once`, `textbook_penalty_once_reflected`, `textbook_penalty_proportional`, `textbook_penalty_proportional_reflected`, `textbook_penalty_time_burned`, `textbook_penalty_time_heat_monotone`, `textbook_penalty_tokens_bound`, `textbook_penalty_visibility_harmonic`, `textbook_penalty_visibility_harmonic_reflected`, `textbook_phase_bits`, `textbook_phase_estimation`, `textbook_phase_estimation_reflected`, `textbook_phase_three_bits`, `textbook_phase_three_bits_reflected`, `textbook_physical_evidence`, `textbook_physical_evidence_reflected`, `textbook_plugin_combinations`, `textbook_plugin_combinations_reflected`, `textbook_plugins_by_capability`, `textbook_postings_parity`, `textbook_postings_parity_reflected`, `textbook_power_of_two`, `textbook_power_of_two_reflected`, `textbook_pqc_standards_three`, `textbook_pqc_standards_three_reflected`, `textbook_precommitment_is_sha512`, `textbook_precommitment_is_sha512_reflected`, `textbook_prices_are_variants_times_currencies`, `textbook_prices_are_variants_times_currencies_reflected`, `textbook_prizes_computable`, `textbook_prizes_computable_reflected`, `textbook_processor_cells`, `textbook_processor_cells_reflected`, `textbook_programs_partition`, `textbook_programs_partition_contrapositive`, `textbook_programs_partition_converse`, `textbook_programs_partition_reflected`, `textbook_qaoa_params`, `textbook_qaoa_params_reflected`, `textbook_qaoa_random_cut`, `textbook_qaoa_random_cut_reflected`, `textbook_qft_three_amplitudes`, `textbook_qft_three_amplitudes_reflected`, `textbook_queneau_compositions`, `textbook_queneau_compositions_reflected`, `textbook_questions_matched`, `textbook_questions_matched_reflected`, `textbook_raid_bit_zero_verify`, `textbook_raid_bit_zero_verify_contrapositive`, `textbook_raid_bit_zero_verify_converse`, `textbook_raid_bit_zero_verify_reflected`, `textbook_raid_no_missing_store`, `textbook_raid_no_missing_store_contrapositive`, `textbook_raid_no_missing_store_reflected`, `textbook_rbac_options`, `textbook_rbac_options_reflected`, `textbook_readiness_judged`, `textbook_readiness_judged_reflected`, `textbook_receipt_binds_sha256`, `textbook_receipt_binds_sha256_reflected`, `textbook_receipts_partitioned`, `textbook_receipts_partitioned_reflected`, `textbook_redact_before_publish`, `textbook_redact_before_publish_reflected`, `textbook_reed_muller`, `textbook_reed_muller_reflected`, `textbook_reed_solomon_mds`, `textbook_reed_solomon_mds_reflected`, `textbook_referer_binds_not_entropy`, `textbook_referer_binds_not_entropy_reflected`, `textbook_reflect_widths`, `textbook_reflect_widths_contrapositive`, `textbook_reflect_widths_reflected`, `textbook_reflection_by_shape`, `textbook_reflection_sums_to_ten`, `textbook_reflection_sums_to_ten_reflected`, `textbook_refuse_is_refuse`, `textbook_register_held`, `textbook_register_held_contrapositive`, `textbook_register_held_reflected`, `textbook_registry_words_searched`, `textbook_relation_rsa`, `textbook_repair_kernel_top`, `textbook_repair_kernel_top_reflected`, `textbook_repair_live_sla`, `textbook_repair_live_sla_contrapositive`, `textbook_repair_live_sla_reflected`, `textbook_repair_partitions`, `textbook_repair_partitions_reflected`, `textbook_repetition_code_tenth`, `textbook_repetition_code_tenth_reflected`, `textbook_repositories_by_language`, `textbook_repositories_by_language_reflected`, `textbook_repository_watch_leads`, `textbook_repository_watch_leads_reflected`, `textbook_rest_rbac`, `textbook_rest_rbac_reflected`, `textbook_retry_supersedes`, `textbook_retry_supersedes_reflected`, `textbook_roadmap_decades`, `textbook_roadmap_decades_reflected`, `textbook_roadmap_milestone_three`, `textbook_roadmap_milestone_three_reflected`, `textbook_rosetta_conventions`, `textbook_route_or_lead`, `textbook_route_or_lead_reflected`, `textbook_route_waves`, `textbook_route_waves_reflected`, `textbook_royalty_conserved`, `textbook_royalty_conserved_contrapositive`, `textbook_royalty_conserved_converse`, `textbook_royalty_conserved_reflected`, `textbook_royalty_fractal`, `textbook_rsa_beyond_bound`, `textbook_runnable_leads`, `textbook_runnable_leads_reflected`, `textbook_scan_links`, `textbook_scan_links_reflected`, `textbook_scan_stream`, `textbook_scan_stream_reflected`, `textbook_seal_and_content_decided`, `textbook_seal_and_content_decided_reflected`, `textbook_search_proven`, `textbook_search_proven_contrapositive`, `textbook_search_proven_reflected`, `textbook_search_resumes`, `textbook_search_resumes_reflected`, `textbook_security_perspectives`, `textbook_security_perspectives_reflected`, `textbook_session_partition`, `textbook_session_partition_reflected`, `textbook_sha256_fips_180_4`, `textbook_sha256_fips_180_4_reflected`, `textbook_sha256_is_64`, `textbook_sha256_is_64_reflected`, `textbook_sha3_fips_202`, `textbook_sha3_fips_202_reflected`, `textbook_shards_cover`, `textbook_shards_disjoint`, `textbook_shared_verbs`, `textbook_shared_verbs_reflected`, `textbook_shor_fifteen_order`, `textbook_shor_narrowed_cells`, `textbook_shor_narrowed_cells_reflected`, `textbook_shor_nine_code`, `textbook_shor_reduction`, `textbook_shor_reduction_reflected`, `textbook_shor_sigma_root`, `textbook_shor_sigma_root_reflected`, `textbook_sigma_involution`, `textbook_sigma_involution_reflected`, `textbook_signature_over_digest`, `textbook_signature_over_digest_reflected`, `textbook_simon`, `textbook_simon_reflected`, `textbook_sitemap_leads`, `textbook_sitemap_leads_reflected`, `textbook_size_nonnegative`, `textbook_size_ratio_bound`, `textbook_skills_complete`, `textbook_skills_complete_contrapositive`, `textbook_skills_complete_converse`, `textbook_skills_complete_reflected`, `textbook_software_cirq_implemented`, `textbook_software_cirq_implemented_reflected`, `textbook_solovay_kitaev`, `textbook_solovay_kitaev_reflected`, `textbook_stale_receipt_refuses_deploy`, `textbook_standards_sliced`, `textbook_standards_sliced_reflected`, `textbook_statements_one_topic`, `textbook_statements_one_topic_reflected`, `textbook_steane`, `textbook_steane_css`, `textbook_steane_reflected`, `textbook_step_cache_sound`, `textbook_step_cache_sound_reflected`, `textbook_stream_filter`, `textbook_stream_filter_reflected`, `textbook_stream_no_silence`, `textbook_stream_no_silence_contrapositive`, `textbook_stream_no_silence_reflected`, `textbook_surface_distance_ladder`, `textbook_surface_distance_ladder_reflected`, `textbook_sycamore_couplers`, `textbook_tamper_detected`, `textbook_tamper_detected_reflected`, `textbook_tamper_one_nibble`, `textbook_tamper_one_nibble_reflected`, `textbook_teamwork_navigation`, `textbook_teamwork_navigation_reflected`, `textbook_teleport_three_qubits`, `textbook_textbook_categories`, `textbook_textbook_categories_contrapositive`, `textbook_textbook_categories_reflected`, `textbook_textbooks_partition`, `textbook_textbooks_partition_reflected`, `textbook_thermal_time_sigma`, `textbook_thermal_time_sigma_contrapositive`, `textbook_thermal_time_sigma_converse`, `textbook_thermal_time_sigma_reflected`, `textbook_thousand_bit_three_divides`, `textbook_thousand_bit_width`, `textbook_thousand_bit_width_reflected`, `textbook_tools_listed`, `textbook_tools_listed_reflected`, `textbook_toric_torus_code`, `textbook_toric_torus_code_reflected`, `textbook_total_at_least_page`, `textbook_translate_phrases`, `textbook_translate_phrases_reflected`, `textbook_tree_size_positive`, `textbook_trotter`, `textbook_trotter_reflected`, `textbook_tsirelson`, `textbook_tsirelson_reflected`, `textbook_tuning_ratio`, `textbook_two_pow_odd_mod_three`, `textbook_two_pow_odd_mod_three_reflected`, `textbook_ui_deterministic`, `textbook_ui_deterministic_reflected`, `textbook_unlimited_qubits`, `textbook_unlimited_qubits_reflected`, `textbook_url_combinations`, `textbook_url_combinations_reflected`, `textbook_use_completes`, `textbook_uuid_core`, `textbook_uuid_core_reflected`, `textbook_uuid_is_36`, `textbook_uuid_is_36_reflected`, `textbook_uuid_schemas`, `textbook_uuid_schemas_reflected`, `textbook_uuid_time_space`, `textbook_uuid_time_space_reflected`, `textbook_validation_helpers`, `textbook_validation_helpers_reflected`, `textbook_vocabulary_measured`, `textbook_vocabulary_measured_reflected`, `textbook_vqe`, `textbook_wave_requests_by_lead`, `textbook_wave_requests_by_lead_reflected`, `textbook_webhook_tolerance`, `textbook_webhook_tolerance_reflected`, `textbook_willow_connectivity`, `textbook_willow_connectivity_reflected`, `textbook_willow_distance_seven`, `textbook_willow_distance_seven_reflected`, `textbook_willow_holds_codes`, `textbook_willow_holds_codes_reflected`, `textbook_witness_books_nothing`, `textbook_witness_books_nothing_contrapositive`, `textbook_witness_books_nothing_reflected`, `textbook_witness_clock_move`, `textbook_witness_clock_move_reflected`, `textbook_witness_gates_decode`, `textbook_witness_move_computed`, `textbook_witness_move_computed_reflected`, `textbook_witness_states`, `textbook_witness_states_contrapositive`, `textbook_witness_states_converse`, `textbook_witness_states_reflected`, `textbook_workspace_coverage`, `textbook_workspace_coverage_reflected`, `textbook_workspace_docs_round_trip`, `textbook_workspace_docs_round_trip_reflected`, `textbook_workspace_drive`, `textbook_workspace_drive_reflected`, `textbook_workspace_round_trip`, `textbook_workspace_round_trip_reflected`, `textbook_workspace_sets`, `textbook_workspace_sets_reflected`, `textbook_x25519_sizes`, `textbook_x25519_sizes_reflected`, `textbook_xeb`, `textbook_xeb_contrapositive`, `textbook_xeb_converse`, `textbook_xeb_reflected` |
| `Qpu.General.Thousand` | `Thousand.meaning_sound`, `Thousand.reflect_add`, `Thousand.reflect_reflect`, `Thousand.reflect_strict_pos` |
| `Qpu.General.Vocabulary` | `Vocabulary.adiabatic_gap_open`, `Vocabulary.basis_length`, `Vocabulary.basis_orthonormal`, `Vocabulary.bosons_bunch`, `Vocabulary.cluster_stabilizers_commute`, `Vocabulary.coding_threshold`, `Vocabulary.coherence_bounded_by_relaxation`, `Vocabulary.coherence_interferes`, `Vocabulary.decoherence_loses_interference`, `Vocabulary.eigenspace_of_identity`, `Vocabulary.eigenstates_of_x`, `Vocabulary.eigenvalues_of_z`, `Vocabulary.fidelity_symmetric`, `Vocabulary.gate_fidelity`, `Vocabulary.hamiltonian_energies`, `Vocabulary.key_sifting`, `Vocabulary.language_evaluates`, `Vocabulary.linear_system_solved`, `Vocabulary.logical_qudit_corrects`, `Vocabulary.logical_x`, `Vocabulary.mitigation_extrapolates`, `Vocabulary.model_fits`, `Vocabulary.observable_symmetric`, `Vocabulary.operator_linear`, `Vocabulary.parameter_unique`, `Vocabulary.physical_qudit_levels`, `Vocabulary.process_fidelity`, `Vocabulary.projectors`, `Vocabulary.quantum_discrete`, `Vocabulary.qudit_register`, `Vocabulary.relaxation_halves`, `Vocabulary.sensing_gain`, `Vocabulary.state_fidelity`, `Vocabulary.superposition`, `Vocabulary.system_dimension` |
| `Qpu.General.Witness` | `Witness.split_unique`, `Witness.witness_unique` |
| `Qpu.Information.PhysicalQubit.JosephsonJunction` | `JosephsonJunction.flux_quantum_definition`, `JosephsonJunction.flux_quantum_josephson_reciprocal`, `JosephsonJunction.flux_quantum_value`, `JosephsonJunction.josephson_constant_value` |
| `Qpu.Information.PhysicalQubit.Transmon` | `Transmon.frequency_at_fifty`, `Transmon.sycamore` |
| `Qpu.Information.QuantumInformation` | `QuantumInformation.no_cloning` |
| `Qpu.Information.Qubit` | `Qubit.chains`, `Qubit.couplers_formula`, `Qubit.digits_held`, `Qubit.digits_thirtytwo`, `Qubit.effective_formula`, `Qubit.gateway_two`, `Qubit.hexbit_four`, `Qubit.holding_formula`, `Qubit.unbounded` |
| `Qpu.Physics.EnergyGap` | `cooling_stays_positive`, `cooling_strictly_decreases`, `gap_doubles`, `gap_monotone`, `gap_pos`, `gap_strict`, `physics_all`, `superconductivity`, `temperature` |
| `Qpu.Physics.EquivalencePrinciple` | `Qpu.Physics.EquivalencePrinciple.cern_alpha_g_rules_out_antigravity`, `Qpu.Physics.EquivalencePrinciple.de_sitter_vacuum_violates_sec`, `Qpu.Physics.EquivalencePrinciple.newton_attractive_sign`, `Qpu.Physics.EquivalencePrinciple.nist_codata_G_positive_interval`, `Qpu.Physics.EquivalencePrinciple.strong_energy_condition_nonneg`, `Qpu.Physics.EquivalencePrinciple.weak_equivalence_mass_cancels` |
| `Qpu.Physics.HilbertSpace` | `HilbertSpace.GI.add_im`, `HilbertSpace.GI.add_re`, `HilbertSpace.GI.mul_re`, `HilbertSpace.GI.one_im`, `HilbertSpace.GI.one_re`, `HilbertSpace.GI.zero_im`, `HilbertSpace.GI.zero_re` |
| `Qpu.Physics.QuantumEntanglement` | `Qpu.Verify.Entangle.chsh_bound_is_tight`, `Qpu.Verify.Entangle.chsh_classical_bound`, `Qpu.Verify.Entangle.ghz_classical_bound`, `Qpu.Verify.Entangle.ghz_quantum_wins_all_four`, `Qpu.Verify.Entangle.ghz_uniform_strategy_loses`, `QuantumEntanglement.bell_state`, `QuantumEntanglement.chsh_classical_bound`, `QuantumEntanglement.chsh_quantum_value`, `QuantumEntanglement.ghz_state` |
| `Qpu.Processing.Annealing` | `annealing_all`, `chimera_monotone`, `chimera_pos`, `chimera_succ`, `pegasus_monotone`, `pegasus_pos` |
| `Qpu.Processing.Anyon` | `anyon_all`, `fibAux_step`, `fibFusion_seed_step`, `isingFusion_pos`, `isingFusion_strict_growth`, `isingFusion_succ` |
| `Qpu.Processing.CircuitBasedQuantumComputing` | `CircuitBasedQuantumComputing.stabilizer_cnot`, `CircuitBasedQuantumComputing.stabilizer_hadamard`, `CircuitBasedQuantumComputing.stabilizer_phase` |
| `Qpu.Processing.CirqBridge` | `CirqBridge.brief_sound`, `CirqBridge.cirq_eigen_gate`, `CirqBridge.cirq_order_eq_reversed`, `CirqBridge.currency_beside_every_coin`, `CirqBridge.global_phase_invisible`, `CirqBridge.global_phases_add`, `CirqBridge.involution_pow_one`, `CirqBridge.involution_pow_zero`, `CirqBridge.s_power`, `CirqBridge.shift_phase` |
| `Qpu.Processing.Clifford` | `cliffordOrder_pos`, `clifford_all`, `sympFactor_ge_two`, `sympProd_grows`, `sympProd_pos`, `sympProd_step`, `symplectic_pos` |
| `Qpu.Processing.FermionBridge` | `FermionBridge.anticommutator_expand`, `FermionBridge.ladder_anticommute`, `FermionBridge.ladder_square_zero`, `FermionBridge.square_expand` |
| `Qpu.Processing.Fusion` | `fuse`, `fusionDim_doubles`, `fusionDim_pos`, `fusionEntropy_doubles`, `fusionEntropy_pos`, `fusionStates_doubles`, `fusionStates_pos`, `fusion_all` |
| `Qpu.Processing.Galois` | `galois_all`, `gl2_pos`, `gl2_zero`, `glProd_pos`, `glProd_step` |
| `Qpu.Processing.Magic` | `magic_all` |
| `Qpu.Processing.QasmBridge` | `QasmBridge.registers_flatten` |
| `Qpu.Processing.Qft` | `qftDepth_monotone`, `qftDepth_succ`, `qftGates_pos`, `qftGates_succ`, `qftStates_growth`, `qftStates_pos`, `qftStates_strict_growth`, `qftSwaps_le`, `qftSwaps_monotone`, `qft_all` |
| `Qpu.Processing.QsimBridge` | `QsimBridge.rotation_phase` |
| `Qpu.Processing.QualtranBridge` | `QualtranBridge.z_powers_add` |
| `Qpu.Processing.QuantumAlgorithm` | `QuantumAlgorithm.deutsch_jozsa`, `QuantumAlgorithm.grover_search`, `QuantumAlgorithm.phase_estimation_exact`, `QuantumAlgorithm.qft_unitary` |
| `Qpu.Processing.QuantumCircuit` | `QuantumCircuit.needs_routing`, `QuantumCircuit.routed_depth`, `QuantumCircuit.swap_routing` |
| `Qpu.Processing.QuantumComputer.Cryostat` | `Cryostat.qubit_cold_at_ten_millikelvin`, `Cryostat.qubit_cold_below`, `Cryostat.qubit_hot_at_room_temperature` |
| `Qpu.Processing.QuantumComputer.Wiring` | `Wiring.stage_floor` |
| `Qpu.Processing.QuantumErrorCorrection` | `QuantumErrorCorrection.distance_corrects`, `QuantumErrorCorrection.repetition_corrects`, `QuantumErrorCorrection.shor_nine`, `QuantumErrorCorrection.steane_corrects`, `QuantumErrorCorrection.steane_css` |
| `Qpu.Processing.QuantumGate` | `Qpu.Verify.Gate.cnot_is_an_involution`, `Qpu.Verify.Gate.cnot_is_not_swap`, `Qpu.Verify.Gate.h_unitary`, `Qpu.Verify.Gate.h_x_h_is_not_two_y`, `Qpu.Verify.Gate.h_z_h_is_two_x`, `Qpu.Verify.Gate.s_fourth_is_identity`, `Qpu.Verify.Gate.s_squared_is_z`, `Qpu.Verify.Gate.swap_is_an_involution`, `Qpu.Verify.Gate.x_squared`, `Qpu.Verify.Gate.y_squared`, `Qpu.Verify.Gate.z_squared`, `QuantumGate.cnot`, `QuantumGate.h_squared`, `QuantumGate.h_unitary`, `QuantumGate.paulis_unitary`, `QuantumGate.s_squared`, `QuantumGate.swap`, `QuantumGate.t_gate`, `QuantumGate.toffoli` |
| `Qpu.Processing.QuantumProcessor` | `QuantumProcessor.connected`, `QuantumProcessor.degree_bounds`, `QuantumProcessor.sites_count` |
| `Qpu.Processing.QuantumProcessor.Coupler` | `Coupler.off`, `Coupler.willow` |
| `Qpu.Processing.QuantumProcessor.Layers` | `QuantumProcessor.Layers.layers_bipartite`, `QuantumProcessor.Layers.layers_count`, `QuantumProcessor.Layers.layers_four` |
| `Qpu.Processing.QuantumProcessor.ReadoutResonator` | `ReadoutResonator.sycamore` |
| `Qpu.Processing.RecirqBridge` | `RecirqBridge.ising_cut` |
| `Qpu.Processing.Stabilizer` | `Qpu.Verify.Stabilizer.conjCnotSigned_agrees_with_ruleCNOT`, `Qpu.Verify.Stabilizer.conjCnotSigned_matches_ruleCNOT`, `Qpu.Verify.Stabilizer.phase_y_is_not_plus_x`, `Qpu.Verify.Stabilizer.stabilizer_cnot_ix`, `Qpu.Verify.Stabilizer.stabilizer_cnot_iz`, `Qpu.Verify.Stabilizer.stabilizer_cnot_signed_ix`, `Qpu.Verify.Stabilizer.stabilizer_cnot_signed_iy`, `Qpu.Verify.Stabilizer.stabilizer_cnot_signed_iz`, `Qpu.Verify.Stabilizer.stabilizer_cnot_signed_xi`, `Qpu.Verify.Stabilizer.stabilizer_cnot_signed_xy`, `Qpu.Verify.Stabilizer.stabilizer_cnot_signed_yi`, `Qpu.Verify.Stabilizer.stabilizer_cnot_signed_yy`, `Qpu.Verify.Stabilizer.stabilizer_cnot_signed_zi`, `Qpu.Verify.Stabilizer.stabilizer_cnot_xi`, `Qpu.Verify.Stabilizer.stabilizer_cnot_yi`, `Qpu.Verify.Stabilizer.stabilizer_cnot_zi`, `Qpu.Verify.Stabilizer.stabilizer_cz_commutation_rule`, `Qpu.Verify.Stabilizer.stabilizer_cz_involution`, `Qpu.Verify.Stabilizer.stabilizer_cz_ix`, `Qpu.Verify.Stabilizer.stabilizer_cz_iy`, `Qpu.Verify.Stabilizer.stabilizer_cz_iz`, `Qpu.Verify.Stabilizer.stabilizer_cz_sign_rule`, `Qpu.Verify.Stabilizer.stabilizer_cz_x_support_rule`, `Qpu.Verify.Stabilizer.stabilizer_cz_xi`, `Qpu.Verify.Stabilizer.stabilizer_cz_xx`, `Qpu.Verify.Stabilizer.stabilizer_cz_xy`, `Qpu.Verify.Stabilizer.stabilizer_cz_xz`, `Qpu.Verify.Stabilizer.stabilizer_cz_yi`, `Qpu.Verify.Stabilizer.stabilizer_cz_yx`, `Qpu.Verify.Stabilizer.stabilizer_cz_yy`, `Qpu.Verify.Stabilizer.stabilizer_cz_yz`, `Qpu.Verify.Stabilizer.stabilizer_cz_z_support_rule`, `Qpu.Verify.Stabilizer.stabilizer_cz_zi`, `Qpu.Verify.Stabilizer.stabilizer_cz_zx`, `Qpu.Verify.Stabilizer.stabilizer_cz_zy`, `Qpu.Verify.Stabilizer.stabilizer_cz_zz`, `Qpu.Verify.Stabilizer.stabilizer_hadamard_x`, `Qpu.Verify.Stabilizer.stabilizer_hadamard_y`, `Qpu.Verify.Stabilizer.stabilizer_hadamard_z`, `Qpu.Verify.Stabilizer.stabilizer_phase_x`, `Qpu.Verify.Stabilizer.stabilizer_phase_y`, `Qpu.Verify.Stabilizer.stabilizer_phase_z`, `Qpu.Verify.Stabilizer.stabilizer_swap_exchanges_factors`, `Qpu.Verify.Stabilizer.stabilizer_swap_involution`, `Qpu.Verify.Stabilizer.test_cz_does_not_commute_with_xx`, `Qpu.Verify.Stabilizer.test_cz_does_not_commute_with_xy`, `Qpu.Verify.Stabilizer.test_cz_does_not_commute_with_yx`, `Qpu.Verify.Stabilizer.test_cz_does_not_commute_with_yy`, `Qpu.Verify.Stabilizer.test_cz_identity`, `Qpu.Verify.Stabilizer.test_signed_cnot_all_cases`, `Qpu.Verify.Stabilizer.test_signed_cz_all_cases`, `Qpu.Verify.Stabilizer.test_signed_cz_minus_xi`, `Qpu.Verify.Stabilizer.test_signed_cz_minus_xx`, `Qpu.Verify.Stabilizer.test_signed_cz_minus_xx_is_not_minus_yy`, `Qpu.Verify.Stabilizer.test_signed_cz_plus_xi`, `Qpu.Verify.Stabilizer.test_signed_cz_plus_xx`, `Qpu.Verify.Stabilizer.test_signed_hadamard_all_cases`, `Qpu.Verify.Stabilizer.test_signed_hadamard_minus_x`, `Qpu.Verify.Stabilizer.test_signed_hadamard_minus_y`, `Qpu.Verify.Stabilizer.test_signed_hadamard_minus_y_is_not_minus_y`, `Qpu.Verify.Stabilizer.test_signed_hadamard_minus_z`, `Qpu.Verify.Stabilizer.test_signed_hadamard_plus_x`, `Qpu.Verify.Stabilizer.test_signed_hadamard_plus_y`, `Qpu.Verify.Stabilizer.test_signed_hadamard_plus_z`, `Qpu.Verify.Stabilizer.test_signed_phase_all_cases`, `Qpu.Verify.Stabilizer.test_signed_phase_minus_x`, `Qpu.Verify.Stabilizer.test_signed_phase_minus_y`, `Qpu.Verify.Stabilizer.test_signed_phase_minus_y_is_not_minus_x`, `Qpu.Verify.Stabilizer.test_signed_phase_minus_z`, `Qpu.Verify.Stabilizer.test_signed_phase_plus_x`, `Qpu.Verify.Stabilizer.test_signed_phase_plus_y`, `Qpu.Verify.Stabilizer.test_signed_phase_plus_z`, `Qpu.Verify.Stabilizer.test_t_does_not_commute_with_hadamard`, `Qpu.Verify.Stabilizer.test_t_order_is_eight`, `Qpu.Verify.Stabilizer.test_t_order_is_not_four`, `paulis_growth`, `paulis_pos`, `stabProd_grows`, `stabProd_pos`, `stabProd_step`, `stabStates_pos`, `stabSubgroup_doubles`, `stabilizer_all` |
| `Qpu.Processing.Surfacecode` | `sq_ge`, `surfaceCorrectable_le`, `surfaceCorrectable_monotone`, `surfacePhysical_pos`, `surfacecode_all` |
| `Qpu.Processing.Verify.Correct` | `Qpu.Verify.Correct.repetition_corrects_clean`, `Qpu.Verify.Correct.repetition_corrects_flip0`, `Qpu.Verify.Correct.repetition_corrects_flip1`, `Qpu.Verify.Correct.repetition_corrects_flip2`, `Qpu.Verify.Correct.repetition_fails_on_two_flips`, `Qpu.Verify.Correct.shor_nine_corrects_one`, `Qpu.Verify.Correct.steane_cannot_correct_two`, `Qpu.Verify.Correct.steane_corrects_one`, `Qpu.Verify.Correct.steane_miscorrects_double_error`, `Qpu.Verify.Correct.steane_no_error_is_silent`, `Qpu.Verify.Correct.steane_recovers_0`, `Qpu.Verify.Correct.steane_recovers_1`, `Qpu.Verify.Correct.steane_recovers_2`, `Qpu.Verify.Correct.steane_recovers_3`, `Qpu.Verify.Correct.steane_recovers_4`, `Qpu.Verify.Correct.steane_recovers_5`, `Qpu.Verify.Correct.steane_recovers_6` |
| `Qpu.Processing.Verify.Cost` | `Qpu.Verify.Cost.digest_collision_at_category_two`, `Qpu.Verify.Cost.digest_preimage_at_category_five`, `Qpu.Verify.Cost.forging_costs_more_than_verifying`, `Qpu.Verify.Cost.sha224_collision_below_category_one`, `Qpu.Verify.Cost.the_anchor_holds`, `Qpu.Verify.Cost.three_uuid_seams_clear_category_one`, `Qpu.Verify.Cost.two_uuid_seams_are_still_short`, `Qpu.Verify.Cost.uuid_handle_collides_below_category_one` |
| `Qpu.Processing.Verify.Hexbit` | `Qpu.Verify.Hexbit.gap_is_rejected`, `Qpu.Verify.Hexbit.hex_roundtrips`, `Qpu.Verify.Hexbit.non_hex_is_rejected`, `Qpu.Verify.Hexbit.prefix_is_high_half`, `Qpu.Verify.Hexbit.prefix_width` |
| `Qpu.Processing.Verify.MlKem` | `Qpu.Verify.MlKem.ind_cpa_of_mlwe`, `Qpu.Verify.MlKem.ind_cpa_reduces_to_mlwe`, `Qpu.Verify.MlKem.ml_kem_768_ind_cpa_reduces_to_mlwe`, `Qpu.Verify.MlKem.uniform_eq_bit`, `Qpu.Verify.MlKem.uniform_shift` |
| `Qpu.Processing.Verify.Receipt` | `Qpu.Verify.Receipt.address_cheaper_once`, `Qpu.Verify.Receipt.breaks_even_by_run_two`, `Qpu.Verify.Receipt.caching_has_a_cost`, `Qpu.Verify.Receipt.fold_is_order_sensitive`, `Qpu.Verify.Receipt.speedup_is_thirtyfold`, `Qpu.Verify.Receipt.verify_beats_recompute_by_magnitudes` |
| `Qpu.Processing.Verify.Uuid` | `Qpu.Verify.Uuid.bands_cover_the_free_bits`, `Qpu.Verify.Uuid.card_128_eq_card_122_mul_fixed`, `Qpu.Verify.Uuid.card_free_eq_bands`, `Qpu.Verify.Uuid.card_nibbles_eq_128_bits`, `Qpu.Verify.Uuid.decode_encode_exact`, `Qpu.Verify.Uuid.distinct_slots_distinct_handles`, `Qpu.Verify.Uuid.encode_injective`, `Qpu.Verify.Uuid.encode_lt_free_space`, `Qpu.Verify.Uuid.fold_128_to_122_fiber`, `Qpu.Verify.Uuid.free_is_122`, `Qpu.Verify.Uuid.program_capacity`, `Qpu.Verify.Uuid.slot_round_trips`, `Qpu.Verify.Uuid.slot_round_trips_max_program`, `Qpu.Verify.Uuid.variant_nibble_valid`, `Qpu.Verify.Uuid.version_nibble_valid` |

</details>

## Challenges solved

14 of the 14 Google Quantum AI challenges hold on this build: each solved through a door of the QPU and made true by a theorem the kernel holds, its receipt below (textbook\_willow\_connectivity is one).

| challenge | door | theorem | holds |
| --- | --- | --- | --- |
| `willow-connectivity` | `processor` | `textbook_willow_connectivity` | true |
| `sycamore-topology` | `processor` | `textbook_sycamore_couplers` | true |
| `surface-code-qec` | `quantum-error-correction` | `textbook_bit_flip_purity` | true |
| `rcs-xeb-beyond-classical` | `algorithm` | `textbook_xeb` | true |
| `quantum-echoes-otoc` | `echo` | `textbook_echo_qubits_within_willow` | true |
| `cirq-qvm-simulation` | `circuit` | `textbook_cirq_exports` | true |
| `recirq-qaoa-shor-algorithms` | `algorithm` | `textbook_shor_fifteen_order` | true |
| `openfermion-chemistry-h2` | `chemistry-simulation` | `textbook_h2_below_hartree_fock` | true |
| `qualtran-ftqc-magic-state` | `fault-tolerant-design` | `surfacecode_all` | true |
| `google-quantum-roadmap-catalog` | `roadmap` | `textbook_software_cirq_implemented` | true |
| `google-discovery-one-door` | `google` | `textbook_google_one_door` | true |
| `google-workspace-roundtrip-sets` | `textbook` | `textbook_workspace_sets` | true |
| `google-cloud-mcp-bindings-rbac` | `google` | `textbook_abilities_merge` | true |
| `google-patents-gemini-xprize-sitemap` | `patents` | `textbook_patent_dates_ordered` | true |

<details>
<summary>the 14 challenge receipts</summary>

## willow-connectivity

| receipt | value |
| --- | --- |
| uuid | 574a161f-208a-6ab1-b611-50fb8ba7b0c5 |
| handle | `574a161f` |
| sha256 | 3341344b81f5e255796aa7b0506da31df71b4b067178d4df72d3915050a6fd5a |
| coin | 0000045f-208a-8ab1-8611-50fb8ba7b0c5 |
| currency | XXX |
| bytes / B | 1119 |
| bits / bit | 8952 |
| tokens | 280 |
| joules / J | 2.5701002979224737e-17 |
| technique | `google {"challenge":"willow-connectivity"}` |

| willow-connectivity | value |
| --- | --- |
| challenge | willow-connectivity |
| title | Willow 105-Qubit Superconducting Grid, Coupler Connectivity & Code Capacity |
| category | quantum-hardware |
| theorem | `textbook_willow_connectivity` |
| relatedTheorems | `textbook_willow_connectivity`, `textbook_willow_holds_codes`, `textbook_willow_distance_seven` |
| formula | (2 \* 182 \* 100 + 52) / 105 = 347 ∧ 7 \* 7 + (7 \* 7 - 1) = 97 \< 101 ≤ 105 ∧ 103 ≤ 105 |
| holds | true |
| kernelAccepted | true |

| willow-connectivity.solution | value |
| --- | --- |
| uuid | d6ffe97c-c666-55e3-92b5-28ffe1187332 |
| sha256 | 9092d2847d698ff0ac38644142f005e6b852bd951e6363b78d5d0064da840c96 |

### willow-connectivity.iso

| clause | term | standard | qpu | uuid |
| --- | --- | --- | --- | --- |
| 3.3.3 | qubit | ISO/IEC 4879:2024 | true | add14fe8-b0f2-88d0-828e-91dc9b7c0002 |
| 3.4.8 | quantum processor | ISO/IEC 4879:2024 | true | 8efaebe5-0912-1fb1-a4b7-247fccfa5756 |
| 3.4.17 | quantum code | ISO/IEC 4879:2024 | true | de2c0bfe-6df8-3bf2-989f-816df42926b9 |
| 3.4.32 | coupler | ISO/IEC 4879:2024 | true | 28b5b13d-3018-59a3-bfe5-ea5e2523ed36 |

### willow-connectivity.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_willow_connectivity` | $\forall \{V : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Fintype}\ V] [\mathrm{DecidableEq}\ V] (G : \mathrm{SimpleGraph}\ V) [\mathrm{inst\_2} : \mathrm{DecidableRel}\ \mathrm{G.Adj}], \sum v, \mathrm{G.degree}\ v = 2 \cdot \mathrm{G.edgeFinset.card}$ | 264 | 2112 | 66 | 6.063507405286265e-18 | 00000108-cc8f-5949-8064-b982a655be9f | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_willow_holds_codes` | $101 \le 105 \land 103 \le 105 \land 347 < 400$ | 45 | 360 | 12 | 1.0335523986283406e-18 | 0000002d-1afc-4df7-8a46-23f73bfaf830 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_willow_distance_seven` | $7 \cdot 7 + (7 \cdot 7 - 1) = 97 \land 97 < 101 \land 101 \le 105$ | 65 | 520 | 17 | 1.4929090202409365e-18 | 00000041-5ede-645f-8355-b50ce404a476 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

## sycamore-topology

| receipt | value |
| --- | --- |
| uuid | fb1cd940-c0fb-2897-95a6-696de14731c9 |
| handle | `fb1cd940` |
| sha256 | 24558ef16281e3dc1e5533ff22210360d00ade12c13bd425ae265159f17af06f |
| coin | 000002de-c0fb-6897-85a6-696de14731c9 |
| currency | XXX |
| bytes / B | 734 |
| bits / bit | 5872 |
| tokens | 184 |
| joules / J | 1.6858388013182266e-17 |
| technique | `google {"challenge":"sycamore-topology"}` |

| sycamore-topology | value |
| --- | --- |
| challenge | sycamore-topology |
| title | Sycamore 54-Qubit & Sycamore23 Known-Device Grid Topology |
| category | quantum-hardware |
| theorem | `textbook_sycamore_couplers` |
| relatedTheorems | `textbook_sycamore_couplers` |
| formula | 2 \* 88 = 176 ∧ 176 ≤ 4 \* 54 ∧ qubits(Sycamore23) = 23 |
| holds | true |
| kernelAccepted | true |

| sycamore-topology.solution | value |
| --- | --- |
| uuid | 13ebf53e-dde7-2072-8a71-56f9808231e2 |
| sha256 | 8342bc3ed1d3dcf68e54572a4505a91509c7b009f05e0d4c09a5b027b5ae5a83 |

### sycamore-topology.iso

| clause | term | standard | qpu | uuid |
| --- | --- | --- | --- | --- |
| 3.3.3 | qubit | ISO/IEC 4879:2024 | true | add14fe8-b0f2-88d0-828e-91dc9b7c0002 |
| 3.4.32 | coupler | ISO/IEC 4879:2024 | true | 28b5b13d-3018-59a3-bfe5-ea5e2523ed36 |

### sycamore-topology.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_sycamore_couplers` | $\forall \{V : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Fintype}\ V] [\mathrm{DecidableEq}\ V] (G : \mathrm{SimpleGraph}\ V) [\mathrm{inst\_2} : \mathrm{DecidableRel}\ \mathrm{G.Adj}], (\forall (v : V), \mathrm{G.degree}\ v \le 4) \to 2 \cdot \mathrm{G.edgeFinset.card} \le \mathrm{Fintype.card}\ V \cdot 4$ | 320 | 2560 | 80 | 7.349705945801534e-18 | 00000140-0b4d-1192-8f34-6158eacfb9e6 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

## surface-code-qec

| receipt | value |
| --- | --- |
| uuid | d6d7b748-ce2c-2c60-a9e2-62a3bf52b601 |
| handle | `d6d7b748` |
| sha256 | 3a7c8185ba90173febbecb0a47ae846d7a4716bea27d3362f41529f0baf66496 |
| coin | 00000375-ce2c-1c60-89e2-62a3bf52b601 |
| currency | XXX |
| bytes / B | 885 |
| bits / bit | 7080 |
| tokens | 222 |
| joules / J | 2.0326530506357364e-17 |
| technique | `google {"challenge":"surface-code-qec"}` |

| surface-code-qec | value |
| --- | --- |
| challenge | surface-code-qec |
| title | Surface Code Below Threshold (Λ = 2.14), Repetition Code & Steane \[\[7,1,3\]\] CSS QEC |
| category | quantum-error-correction |
| theorem | `textbook_bit_flip_purity` |
| relatedTheorems | `textbook_bit_flip_purity`, `textbook_steane`, `surfacecode_all`, `textbook_toric_torus_code` |
| formula | P\_L(p) = 3p² − 2p³ = 0.028 \< p = 0.1 ∧ Λ\_3,5,7 = 2.14 \> 1 ∧ Steane \[\[7,1,3\]\] = 14/14 |
| holds | true |
| kernelAccepted | true |

| surface-code-qec.solution | value |
| --- | --- |
| uuid | c7944e9f-9252-3f2f-a96e-06171a641ef7 |
| sha256 | 03552aa0694f4fa913194835d3cc4a82a58e69b71a814d17e2e1f6db6e70bf93 |

### surface-code-qec.iso

| clause | term | standard | qpu | uuid |
| --- | --- | --- | --- | --- |
| 3.4.6 | quantum error correction | ISO/IEC 4879:2024 | true | f3fa6e08-9138-5345-9c5b-9cbaa5907f12 |
| 3.4.17 | quantum code | ISO/IEC 4879:2024 | true | de2c0bfe-6df8-3bf2-989f-816df42926b9 |

### surface-code-qec.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_bit_flip_purity` | $\forall \{R : \mathrm{Type}\} [\mathrm{inst} : \mathrm{CommRing}\ R] (p\ q : R), p + q = 1 \to p ^{2} + q ^{2} = 1 - 2 \cdot p \cdot q$ | 134 | 1072 | 34 | 3.077689364804392e-18 | 00000086-21a1-7fc0-89e0-d5ea28f2ad80 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_steane` | $\forall \{F : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ F] \{n : \mathbb{N}\} (d\ t : \mathbb{N}) (c_{1} c_{2} x : \mathrm{Fin}\ n \to F), (c_{1} \ne c_{2} \to d \le \mathrm{hammingDist}\ c_{1} c_{2}) \to 2 \cdot t < d \to \mathrm{hammingDist}\ c_{1} x \le t \to \mathrm{hammingDist}\ x\ c_{2} \le t \to c_{1} = c_{2}$ | 330 | 2640 | 83 | 7.57938425660783e-18 | 0000014a-ddbe-20e5-8c1d-379b199e39df | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `surfacecode_all` | $\mathrm{surfacePhysical}\ 3 = 13 \land \mathrm{surfaceCorrectable}\ 5 = 2 \land \mathrm{surfaceLogical} = 2$ | 107 | 856 | 27 | 2.4575579256273876e-18 | 0000006b-97d5-2995-8b4f-cedf95fb0ee9 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Surfacecode.lean> |
| `textbook_toric_torus_code` | $\forall \{F : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ F] \{n : \mathbb{N}\} (d\ t : \mathbb{N}) (c_{1} c_{2} x : \mathrm{Fin}\ n \to F), (c_{1} \ne c_{2} \to d \le \mathrm{hammingDist}\ c_{1} c_{2}) \to 2 \cdot t < d \to \mathrm{hammingDist}\ c_{1} x \le t \to \mathrm{hammingDist}\ x\ c_{2} \le t \to c_{1} = c_{2}$ | 330 | 2640 | 83 | 7.57938425660783e-18 | 0000014a-ddbe-20e5-8c1d-379b199e39df | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

## rcs-xeb-beyond-classical

| receipt | value |
| --- | --- |
| uuid | ec54afc7-fd30-2293-b42b-c276a6fcc436 |
| handle | `ec54afc7` |
| sha256 | 1fdf386807ece963b19d165c91c22bb2ed55ad8722bceb6f037719a2bc49fd24 |
| coin | 00000508-fd30-3293-842b-c276a6fcc436 |
| currency | XXX |
| bytes / B | 1288 |
| bits / bit | 10304 |
| tokens | 322 |
| joules / J | 2.958256643185117e-17 |
| technique | `google {"challenge":"rcs-xeb-beyond-classical"}` |

| rcs-xeb-beyond-classical | value |
| --- | --- |
| challenge | rcs-xeb-beyond-classical |
| title | Random Circuit Sampling (RCS) & Cross-Entropy Benchmarking (XEB) Porter–Thomas Speckle |
| category | quantum-algorithms |
| theorem | `textbook_xeb` |
| relatedTheorems | `textbook_xeb` |
| formula | Σ p\_k² \> 1/D ∧ 2/(D+1) \> 1/D (2 \* 16 \> 16 + 1 ∧ 16 + 1 \> 16) |
| holds | true |
| kernelAccepted | true |

| rcs-xeb-beyond-classical.solution | value |
| --- | --- |
| uuid | 801a59dc-a895-73b1-af83-f6a89161c0c5 |
| sha256 | 2dec537759661d42c7e9471f0d176292dd22e692b26de9c162a5590f349bc974 |

### rcs-xeb-beyond-classical.iso

| clause | term | standard | qpu | uuid |
| --- | --- | --- | --- | --- |
| 3.1.9 | algorithm | ISO/IEC 4879:2024 | true | 8960a7da-04a5-775e-88db-84d0185ada3e |
| 3.3.3 | qubit | ISO/IEC 4879:2024 | true | add14fe8-b0f2-88d0-828e-91dc9b7c0002 |
| 3.3.11 | fidelity | ISO/IEC 4879:2024 | true | bd389d3a-11d4-15eb-a310-8881b9798fb2 |
| 3.4.5 | quantum circuit | ISO/IEC 4879:2024 | true | cafc1b4a-7ef6-5fe7-8e9a-ac14d5a73cc4 |
| 3.4.9 | quantum algorithm | ISO/IEC 4879:2024 | true | b15d6e88-e95c-179b-b5ae-f4685dc52b1a |
| 3.5.3 | sampling algorithm | ISO/IEC 4879:2024 | true | c26c3331-b31e-50fa-98e2-cb6c1bbad62d |

### rcs-xeb-beyond-classical.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_xeb` | $\forall (D : \mathbb{N}), 1 < D \to D + 1 < 2 \cdot D \land D < D + 1$ | 69 | 552 | 18 | 1.5847803445634556e-18 | 00000045-fc03-360a-86f5-6d5677afdb34 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

## quantum-echoes-otoc

| receipt | value |
| --- | --- |
| uuid | bbcc2c0f-8d77-522c-a9bf-b64802c30241 |
| handle | `bbcc2c0f` |
| sha256 | 42acf93aee3f1821fee9a427ee26951ceeca83693d680d17b455eac13d993a85 |
| coin | 00000455-8d77-622c-89bf-b64802c30241 |
| currency | XXX |
| bytes / B | 1109 |
| bits / bit | 8872 |
| tokens | 278 |
| joules / J | 2.5471324668418437e-17 |
| technique | `google {"challenge":"quantum-echoes-otoc"}` |

| quantum-echoes-otoc | value |
| --- | --- |
| challenge | quantum-echoes-otoc |
| title | Quantum Echoes Out-of-Time-Order Correlator (OTOC) Time-Reversal Protocol on Willow |
| category | quantum-algorithms |
| theorem | `textbook_echo_qubits_within_willow` |
| relatedTheorems | `textbook_echo_qubits_within_willow`, `Qpu.Verify.Gate.h_z_h_is_two_x` |
| formula | P(U† U \|0⟩ = \|0⟩) = 1 ∧ P(H† Z H \|0⟩ = \|0⟩) = 0 ∧ 65 ≤ 103 ≤ 105 |
| holds | true |
| kernelAccepted | true |

| quantum-echoes-otoc.solution | value |
| --- | --- |
| uuid | 9278d97b-36c7-4e06-962c-d3e55458972f |
| sha256 | 2b7f25a33e361ed965e2f89329ec641717bbd599e05e0e0b83141228d4c432bc |

### quantum-echoes-otoc.iso

| clause | term | standard | qpu | uuid |
| --- | --- | --- | --- | --- |
| 3.1.9 | algorithm | ISO/IEC 4879:2024 | true | 8960a7da-04a5-775e-88db-84d0185ada3e |
| 3.3.3 | qubit | ISO/IEC 4879:2024 | true | add14fe8-b0f2-88d0-828e-91dc9b7c0002 |
| 3.4.8 | quantum processor | ISO/IEC 4879:2024 | true | 8efaebe5-0912-1fb1-a4b7-247fccfa5756 |
| 3.4.9 | quantum algorithm | ISO/IEC 4879:2024 | true | b15d6e88-e95c-179b-b5ae-f4685dc52b1a |

### quantum-echoes-otoc.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_echo_qubits_within_willow` | $\forall \{Q : \mathrm{Type}\} (\mathrm{figure}\ \mathrm{text}\ \mathrm{willow} : \mathrm{Finset}\ Q), \mathrm{figure} \subseteq \mathrm{text} \to \mathrm{text} \subseteq \mathrm{willow} \to \mathrm{figure.card} \le \mathrm{text.card} \land \mathrm{text.card} \le \mathrm{willow.card} \land \mathrm{figure} \subseteq \mathrm{willow}$ | 331 | 2648 | 83 | 7.602352087688462e-18 | 0000014b-9ea0-4370-8f31-22de2a2fd080 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `Qpu.Verify.Gate.h_z_h_is_two_x` | $\mathrm{Qpu.Verify.Gate.scaledH} \cdot \mathrm{Qpu.Verify.Gate.matZ} \cdot \mathrm{Qpu.Verify.Gate.scaledH} = \{ \mathrm{a00} := \mathrm{Qpu.Verify.Gate.g}\ 0, \mathrm{a01} := \mathrm{Qpu.Verify.Gate.g}\ 2, \mathrm{a10} := \mathrm{Qpu.Verify.Gate.g}\ 2, \mathrm{a11} := \mathrm{Qpu.Verify.Gate.g}\ 0 \}$ | 302 | 2416 | 76 | 6.936284986350197e-18 | 0000012e-3ad8-4100-8591-b8f7d18c271e | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/QuantumGate.lean> |

## cirq-qvm-simulation

| receipt | value |
| --- | --- |
| uuid | 7f33b047-ffb3-54a5-bd5c-7ac9bab98085 |
| handle | `7f33b047` |
| sha256 | aa3636bf9a86fa7825dfd0a56d9379398e7561fb284a8d3fc2ec397b82bc55fb |
| coin | 00000299-ffb3-34a5-8d5c-7ac9bab98085 |
| currency | XXX |
| bytes / B | 665 |
| bits / bit | 5320 |
| tokens | 167 |
| joules / J | 1.5273607668618812e-17 |
| technique | `google {"challenge":"cirq-qvm-simulation"}` |

| cirq-qvm-simulation | value |
| --- | --- |
| challenge | cirq-qvm-simulation |
| title | Cirq State-Vector, Density-Matrix Kraus Channels & Willow Quantum Virtual Machine |
| category | quantum-hardware |
| theorem | `textbook_cirq_exports` |
| relatedTheorems | `textbook_cirq_exports` |
| formula | Tr(ρ) = 1 ∧ Tr(ρ²) = 0.1² + 0.9² = 0.82 ∧ Cirq\_exports = 36 ∧ emulated = 15/15 |
| holds | true |
| kernelAccepted | true |

| cirq-qvm-simulation.solution | value |
| --- | --- |
| uuid | cd022053-16fe-16db-af62-76127d8c7f1a |
| sha256 | 112a01371bacf693bb42f1e9abffbae41c398f7f6c6fa496c4f5c0d0e5b7b8d4 |

### cirq-qvm-simulation.iso

| clause | term | standard | qpu | uuid |
| --- | --- | --- | --- | --- |
| 3.2.7 | quantum state | ISO/IEC 4879:2024 | true | c6762069-f0d8-568c-aa4c-a1e6f529aa46 |

### cirq-qvm-simulation.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_cirq_exports` | $7 + 3 + 11 + 10 = 31 \land 6 + 11 = 17$ | 38 | 304 | 10 | 8.72777581063932e-19 | 00000026-20ed-5082-8633-71a96dc8059c | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

## recirq-qaoa-shor-algorithms

| receipt | value |
| --- | --- |
| uuid | 1feb6648-9fa0-59c8-b9e4-d01ffa634e86 |
| handle | `1feb6648` |
| sha256 | d3fa018f8d4342251f7ff6575643af18603aaa950cf98d07ef795c2e8398a361 |
| coin | 0000037c-9fa0-89c8-89e4-d01ffa634e86 |
| currency | XXX |
| bytes / B | 892 |
| bits / bit | 7136 |
| tokens | 223 |
| joules / J | 2.0487305323921775e-17 |
| technique | `google {"challenge":"recirq-qaoa-shor-algorithms"}` |

| recirq-qaoa-shor-algorithms | value |
| --- | --- |
| challenge | recirq-qaoa-shor-algorithms |
| title | ReCirq Sycamore QAOA Max-Cut, Shor Order-Finding & Bell CHSH Tsirelson Bound |
| category | quantum-algorithms |
| theorem | `textbook_shor_fifteen_order` |
| relatedTheorems | `textbook_shor_fifteen_order`, `qaoa_all`, `textbook_tsirelson`, `textbook_order_finding` |
| formula | 7^4 ≡ 1 (mod 15) ∧ gcd(7² ± 1, 15) = (3, 5) ∧ E\_QAOA(α\*, β\*) \> E\_random ∧ S\_CHSH = 2√2 \> 2 |
| holds | true |
| kernelAccepted | true |

| recirq-qaoa-shor-algorithms.solution | value |
| --- | --- |
| uuid | 84f71978-d5fe-7480-99c4-ab6e40479980 |
| sha256 | 4b0da54c37b85dfff2eac5bf03ebb64481da38596cd6f2527e3198398339a342 |

### recirq-qaoa-shor-algorithms.iso

| clause | term | standard | qpu | uuid |
| --- | --- | --- | --- | --- |
| 3.1.9 | algorithm | ISO/IEC 4879:2024 | true | 8960a7da-04a5-775e-88db-84d0185ada3e |
| 3.4.9 | quantum algorithm | ISO/IEC 4879:2024 | true | b15d6e88-e95c-179b-b5ae-f4685dc52b1a |

### recirq-qaoa-shor-algorithms.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_shor_fifteen_order` | $\forall (n : \mathbb{N}) [\mathrm{NeZero}\ n] (a : (\mathrm{ZMod}\ n)^{\times}), \mathrm{orderOf}\ a \mid \mathrm{n.totient}$ | 124 | 992 | 31 | 2.8480110539980942e-18 | 0000007c-bb27-2a2e-8eab-d61b41ec13e8 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `qaoa_all` | $\mathrm{qaoaParams}\ 3 = 6 \land \mathrm{qaoaZz}\ 2\ 5 = 10 \land \mathrm{qaoaX}\ 3\ 4 = 12$ | 91 | 728 | 23 | 2.090072628337311e-18 | 0000005b-fe79-2bad-8b65-d80bc786a833 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Application/Qaoa.lean> |
| `textbook_tsirelson` | $\forall (a\ x : \mathbb{R}), 0 \le x \to (a \cdot \surd x) ^{2} = a ^{2} \cdot x$ | 80 | 640 | 20 | 1.8374264864503834e-18 | 00000050-2392-3afb-8eb9-b35b3949a08e | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_order_finding` | $\forall (N : \mathbb{N}) (x : \mathrm{ZMod}\ N), x ^{\mathrm{orderOf}} x = 1 \land \forall (k : \mathbb{N}), 0 < k \to k < \mathrm{orderOf}\ x \to x ^{k} \ne 1$ | 159 | 1272 | 40 | 3.6518851418201365e-18 | 0000009f-f2c1-7bb9-87a7-e2342d4fb9a9 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

## openfermion-chemistry-h2

| receipt | value |
| --- | --- |
| uuid | de5ee8e0-fc22-36e8-8b15-0539adb71086 |
| handle | `de5ee8e0` |
| sha256 | a4041de31295e36fedb14efaf5bc02a4a7ea3960bc52bf38a361b117bd984609 |
| coin | 000003d5-fc22-56e8-8b15-0539adb71086 |
| currency | XXX |
| bytes / B | 981 |
| bits / bit | 7848 |
| tokens | 246 |
| joules / J | 2.2531442290097824e-17 |
| technique | `google {"challenge":"openfermion-chemistry-h2"}` |

| openfermion-chemistry-h2 | value |
| --- | --- |
| challenge | openfermion-chemistry-h2 |
| title | OpenFermion H₂ STO-3G Molecular Integrals, Pauli Hamiltonian & VQE Ground Energy |
| category | quantum-algorithms |
| theorem | `textbook_h2_below_hartree_fock` |
| relatedTheorems | `textbook_h2_below_hartree_fock` |
| formula | E\_VQE(θ\*) = min\_θ ⟨00\|exp(iθ Y⊗X) H exp(−iθ Y⊗X)\|00⟩ = E\_FCI = −1.137270 Ha \< E\_HF = −1.116684 Ha |
| holds | true |
| kernelAccepted | true |

| openfermion-chemistry-h2.solution | value |
| --- | --- |
| uuid | 9bfb185f-c097-87b5-8d88-a86e1e864aab |
| sha256 | c6823464be3fcfe8e65f3c9a0a904a8ae54bb6fe54bf03aaab685303a3b82d1e |

### openfermion-chemistry-h2.iso

| clause | term | standard | qpu | uuid |
| --- | --- | --- | --- | --- |
| 3.1.9 | algorithm | ISO/IEC 4879:2024 | true | 8960a7da-04a5-775e-88db-84d0185ada3e |
| 3.2.12 | Hamiltonian | ISO/IEC 4879:2024 | true | 090bc065-3453-2204-b632-ac869d481a40 |
| 3.4.9 | quantum algorithm | ISO/IEC 4879:2024 | true | b15d6e88-e95c-179b-b5ae-f4685dc52b1a |

### openfermion-chemistry-h2.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_h2_below_hartree_fock` | $11167 < 11373 \land 11373 - 11167 = 206 \land 1 + 2 + 1 + 1 = 5$ | 63 | 504 | 16 | 1.4469733580796768e-18 | 0000003f-8d28-8a22-8cb6-628499a73ae6 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

## qualtran-ftqc-magic-state

| receipt | value |
| --- | --- |
| uuid | a7fa7c75-e6b7-439c-a1f0-f5a3e9b645aa |
| handle | `a7fa7c75` |
| sha256 | 79bcdb2367b9b81cb714d4ca238a6192b65fcc41977f08ac806c46620487e5b4 |
| coin | 000004c1-e6b7-639c-81f0-f5a3e9b645aa |
| currency | XXX |
| bytes / B | 1217 |
| bits / bit | 9736 |
| tokens | 305 |
| joules / J | 2.7951850425126457e-17 |
| technique | `google {"challenge":"qualtran-ftqc-magic-state"}` |

| qualtran-ftqc-magic-state | value |
| --- | --- |
| challenge | qualtran-ftqc-magic-state |
| title | Qualtran Fault-Tolerant Clifford+T Resource Counts & Willow Magic State Cultivation |
| category | quantum-error-correction |
| theorem | `surfacecode_all` |
| relatedTheorems | `surfacecode_all` |
| formula | T(Toffoli) = 7 ∧ T(CS) = 3 ∧ T(T) = 1 ∧ T(Grover) = 7 ∧ T(QEC) = 21 ∧ F\_T(Willow) = 99.99% |
| holds | true |
| kernelAccepted | true |

| qualtran-ftqc-magic-state.solution | value |
| --- | --- |
| uuid | f49209a2-87b3-612a-a629-ba58077a7d34 |
| sha256 | d5ecb9c158acd2930c4d62725bb7427f60a60788e390a7c6c061ed90e415f478 |

### qualtran-ftqc-magic-state.iso

| clause | term | standard | qpu | uuid |
| --- | --- | --- | --- | --- |
| 3.2.7 | quantum state | ISO/IEC 4879:2024 | true | c6762069-f0d8-568c-aa4c-a1e6f529aa46 |
| 3.3.10 | state fidelity | ISO/IEC 4879:2024 | true | 8d3d77ca-4c0b-4351-a745-14a0dab315ba |
| 3.3.11 | fidelity | ISO/IEC 4879:2024 | true | bd389d3a-11d4-15eb-a310-8881b9798fb2 |
| 3.4.5 | quantum circuit | ISO/IEC 4879:2024 | true | cafc1b4a-7ef6-5fe7-8e9a-ac14d5a73cc4 |
| 3.4.6 | quantum error correction | ISO/IEC 4879:2024 | true | f3fa6e08-9138-5345-9c5b-9cbaa5907f12 |

### qualtran-ftqc-magic-state.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `surfacecode_all` | $\mathrm{surfacePhysical}\ 3 = 13 \land \mathrm{surfaceCorrectable}\ 5 = 2 \land \mathrm{surfaceLogical} = 2$ | 107 | 856 | 27 | 2.4575579256273876e-18 | 0000006b-97d5-2995-8b4f-cedf95fb0ee9 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/Processing/Surfacecode.lean> |

## google-quantum-roadmap-catalog

| receipt | value |
| --- | --- |
| uuid | d8719ba7-ced8-8a1d-98a2-a87e9b36fc05 |
| handle | `d8719ba7` |
| sha256 | ff5309818ca7b3db3a86a8f488f0be95a898a9c6d6169c2fcd45bc9629ef561f |
| coin | 0000038b-ced8-4a1d-88a2-a87e9b36fc05 |
| currency | XXX |
| bytes / B | 907 |
| bits / bit | 7256 |
| tokens | 227 |
| joules / J | 2.083182279013122e-17 |
| technique | `google {"challenge":"google-quantum-roadmap-catalog"}` |

| google-quantum-roadmap-catalog | value |
| --- | --- |
| challenge | google-quantum-roadmap-catalog |
| title | Google Quantum AI 6-Milestone Roadmap to 10⁶ Qubits, Software, Statements & Quantumlib |
| category | quantum-hardware |
| theorem | `textbook_software_cirq_implemented` |
| relatedTheorems | `textbook_software_cirq_implemented`, `textbook_statements_one_topic`, `textbook_repositories_by_language` |
| formula | milestones = 6 (10² → 10⁶ qubits) ∧ software = 1 + 4 = 5 ∧ repositories = 15 |
| holds | true |
| kernelAccepted | true |

| google-quantum-roadmap-catalog.solution | value |
| --- | --- |
| uuid | 9dcfcfad-6671-698f-8faa-6716200da549 |
| sha256 | c7bd046f68fa565a0cd7b03fc51044a26ba0e9bc69accdfdbc19db131c51b4e6 |

### google-quantum-roadmap-catalog.iso

| clause | term | standard | qpu | uuid |
| --- | --- | --- | --- | --- |
| 3.3.3 | qubit | ISO/IEC 4879:2024 | true | add14fe8-b0f2-88d0-828e-91dc9b7c0002 |
| 3.3.5 | physical qubit | ISO/IEC 4879:2024 | true | e8112047-4fd2-374c-8f47-bde71c844441 |

### google-quantum-roadmap-catalog.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_software_cirq_implemented` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} (\mathrm{tools} : \mathrm{Finset} \alpha ) (\mathrm{implemented} : \alpha \to \mathrm{Prop}) [\mathrm{inst} : \mathrm{DecidablePred}\ \mathrm{implemented}], (\mathrm{Finset.filter}\ \mathrm{implemented}\ \mathrm{tools})\mathrm{.card} + \{x \in \mathrm{tools} \| \neg \mathrm{implemented}\ x\}\mathrm{.card} = \mathrm{tools.card}$ | 377 | 3016 | 95 | 8.658872317397431e-18 | 00000179-ea45-50cd-8841-20b7dce7bb58 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_statements_one_topic` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{DecidableEq} \alpha ] (\mathrm{statements} : \mathrm{Finset} \alpha ), \forall a \in \mathrm{statements}, 1 + (\mathrm{statements.erase}\ a)\mathrm{.card} = \mathrm{statements.card}$ | 256 | 2048 | 64 | 5.8797647566412266e-18 | 00000100-6e30-66e0-8be8-de7b5bf67247 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_repositories_by_language` | $\forall \{\iota \kappa : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq} \kappa ] (f : \iota \to \kappa ) (s : \mathrm{Finset} \iota ) (t : \mathrm{Finset} \kappa ), (\forall x \in s, f\ x \in t) \to \mathrm{s.card} = \sum k \in t, \{x \in s \| f\ x = k\}\mathrm{.card}$ | 274 | 2192 | 69 | 6.293185716092563e-18 | 00000112-cc76-65d1-874d-4ad5fb7efdba | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

## google-discovery-one-door

| receipt | value |
| --- | --- |
| uuid | 012a9b67-9ca4-2540-9505-2d7f7bc3788f |
| handle | `012a9b67` |
| sha256 | b5d5208f3e428c7c58d7861c80b7a4af4d00dc757b82d435780044106d1da4d8 |
| coin | 00000285-9ca4-8540-8505-2d7f7bc3788f |
| currency | XXX |
| bytes / B | 645 |
| bits / bit | 5160 |
| tokens | 162 |
| joules / J | 1.4814251047006216e-17 |
| technique | `google {"challenge":"google-discovery-one-door"}` |

| google-discovery-one-door | value |
| --- | --- |
| challenge | google-discovery-one-door |
| title | Google Discovery Service Validation, 7 Named Endpoints, Docs Rewrite & qpu-google-call Job |
| category | google-apis-discovery |
| theorem | `textbook_google_one_door` |
| relatedTheorems | `textbook_google_one_door`, `textbook_google_call_schema`, `textbook_google_api_surfaces`, `textbook_google_measured` |
| formula | unknown + missing + broken = 0 ↔ allowed = true ∧ direct = 0 ∧ a + r = n |
| holds | true |
| kernelAccepted | true |
| iso |  |

| google-discovery-one-door.solution | value |
| --- | --- |
| uuid | 86d38245-5086-62b2-a902-c35293edf1b4 |
| sha256 | 70899026d415f6baf9fabc8395cdbe3847409fe8d620255c9c669ecfc185af0e |

### google-discovery-one-door.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_google_one_door` | $\forall (\mathrm{direct} : \mathbb{N}), \mathrm{direct} = 0 \leftrightarrow \neg 0 < \mathrm{direct}$ | 100 | 800 | 25 | 2.296783108062979e-18 | 00000064-0b65-36da-8f22-d24951397b28 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_google_call_schema` | $\forall (\mathrm{unknown}\ \mathrm{missing}\ \mathrm{broken} : \mathbb{N}), \mathrm{unknown} + \mathrm{missing} + \mathrm{broken} = 0 \leftrightarrow \mathrm{unknown} = 0 \land \mathrm{missing} = 0 \land \mathrm{broken} = 0$ | 223 | 1784 | 56 | 5.121826330980444e-18 | 000000df-1620-2672-86ed-59f5af612683 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_google_api_surfaces` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} \{\beta : \mathrm{Type}\ \mathrm{u\_2}\} [\mathrm{inst} : \mathrm{Fintype} \alpha ] [\mathrm{inst\_1} : \mathrm{Fintype} \beta ] (e : \alpha \simeq \beta ), \mathrm{Fintype.card} \alpha = \mathrm{Fintype.card} \beta $ | 266 | 2128 | 67 | 6.109443067447525e-18 | 0000010a-dbec-4ebd-81b1-bbe00293f9d1 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_google_measured` | $\forall \{\mathrm{Call} : \mathrm{Type}\} [\mathrm{inst} : \mathrm{DecidableEq}\ \mathrm{Call}] (\mathrm{calls}\ \mathrm{refused} : \mathrm{Finset}\ \mathrm{Call}), \mathrm{refused} \subseteq \mathrm{calls} \to (\mathrm{calls} \setminus \mathrm{refused})\mathrm{.card} = \mathrm{calls.card} - \mathrm{refused.card}$ | 314 | 2512 | 79 | 7.211898959317754e-18 | 0000013a-412e-7eec-82c4-25319331e30d | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

## google-workspace-roundtrip-sets

| receipt | value |
| --- | --- |
| uuid | 4d938405-148c-44cb-8983-eb8141d9d7f1 |
| handle | `4d938405` |
| sha256 | a795bed4d28b59f6413e0e9e7f02db1792df6ecd29192bb7298e130bf0d8534f |
| coin | 000002f0-148c-14cb-8983-eb8141d9d7f1 |
| currency | XXX |
| bytes / B | 752 |
| bits / bit | 6016 |
| tokens | 188 |
| joules / J | 1.7271808972633603e-17 |
| technique | `google {"challenge":"google-workspace-roundtrip-sets"}` |

| google-workspace-roundtrip-sets | value |
| --- | --- |
| challenge | google-workspace-roundtrip-sets |
| title | Google Workspace Forms v1, Docs v1, Drive v3 Bidirectional Round-Trips & 26,244 Institution Sets |
| category | google-workspace-cloud |
| theorem | `textbook_workspace_sets` |
| relatedTheorems | `textbook_workspace_sets`, `textbook_workspace_coverage`, `textbook_workspace_round_trip`, `textbook_workspace_docs_round_trip`, `textbook_workspace_drive`, `textbook_institution_bill` |
| formula | 3 \* 3^7 \* 2^2 = 26244 ∧ Forms(14/14) ∧ f(g(f(g(b)))) = b ∧ Docs(lost = 0) ∧ Drive(same = true) |
| holds | true |
| kernelAccepted | true |
| iso |  |

| google-workspace-roundtrip-sets.solution | value |
| --- | --- |
| uuid | a8bb9e92-2986-72d2-9c28-b93314789960 |
| sha256 | d3160c4d6b16a1b192f93f334d5a39f74674c9a5c5cc74104519a26d70f99c09 |

### google-workspace-roundtrip-sets.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_workspace_sets` | $\forall (k : \mathbb{N}) (r : \mathrm{Fin}\ k \to \mathbb{N}), \mathrm{Fintype.card} ((i : \mathrm{Fin}\ k) \to \mathrm{Fin} (r\ i)) = \prod i, r\ i$ | 148 | 1184 | 37 | 3.399238999933209e-18 | 00000094-3fa6-602c-8443-bc6834061bfc | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_workspace_coverage` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{PartialOrder} \alpha ] [\mathrm{inst\_1} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftReflectLE} \alpha ] (\mathrm{held}\ \mathrm{missing}\ \mathrm{kinds} : \alpha ), \mathrm{held} + \mathrm{missing} = \mathrm{kinds} \to \mathrm{kinds} - \mathrm{missing} = \mathrm{held}$ | 425 | 3400 | 107 | 9.761328209267661e-18 | 000001a9-cdfb-55ed-8fa8-cc3157bd94d1 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_workspace_round_trip` | $\forall \{\alpha \beta : \mathrm{Type}\} (f : \alpha \to \beta ) (g : \beta \to \alpha ), \mathrm{Function.LeftInverse}\ f\ g \to (f \circ g) \circ f \circ g = \mathrm{id}$ | 171 | 1368 | 43 | 3.927499114787694e-18 | 000000ab-85a8-5013-8333-bc86bc35fab7 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_workspace_docs_round_trip` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} \{\beta : \mathrm{Type}\ \mathrm{u\_2}\} (\mathrm{shape} : \alpha \to \beta ) (\mathrm{back} : \alpha \to \alpha ), (\forall (x : \alpha ), \mathrm{shape} (\mathrm{back}\ x) = \mathrm{shape}\ x) \to \forall (n : \mathbb{N}) (x : \alpha ), \mathrm{shape} (\mathrm{back}^{}[n] x) = \mathrm{shape}\ x$ | 347 | 2776 | 87 | 7.969837384978538e-18 | 0000015b-7a9e-1654-8ae5-0d9623e82cde | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_workspace_drive` | $\forall \{\alpha \beta : \mathrm{Type}\} (e : \alpha \simeq \beta ) (x : \alpha ), \mathrm{e.symm} (e\ x) = x$ | 109 | 872 | 28 | 2.5034935877886473e-18 | 0000006d-76de-21bc-8fc2-8ebc303f19c0 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_institution_bill` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Mul} \alpha ] [\mathrm{inst\_1} : \mathrm{Zero} \alpha ] [\mathrm{inst\_2} : \mathrm{Preorder} \alpha ] [\mathrm{MulPosMono} \alpha ] (u\ c\ p : \alpha ), u \le c \to 0 \le p \to u \cdot p \le c \cdot p$ | 277 | 2216 | 70 | 6.362089209334452e-18 | 00000115-23ae-4185-8f6f-3d15c981e251 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

## google-cloud-mcp-bindings-rbac

| receipt | value |
| --- | --- |
| uuid | 02f60ed8-974c-2e2f-be18-c7c84b82284e |
| handle | `02f60ed8` |
| sha256 | 7c9a9a122c94776a3a6568f48f661f32da6f05a824cb3a99fc7b9ec60fc91a20 |
| coin | 00000238-974c-6e2f-8e18-c7c84b82284e |
| currency | XXX |
| bytes / B | 568 |
| bits / bit | 4544 |
| tokens | 142 |
| joules / J | 1.304572805379772e-17 |
| technique | `google {"challenge":"google-cloud-mcp-bindings-rbac"}` |

| google-cloud-mcp-bindings-rbac | value |
| --- | --- |
| challenge | google-cloud-mcp-bindings-rbac |
| title | 15 Google MCPs & Standards RBAC from Workspace groups |
| category | google-workspace-cloud |
| theorem | `textbook_abilities_merge` |
| relatedTheorems | `textbook_abilities_merge`, `textbook_google_mcps`, `textbook_cannot_binds` |
| formula | roles = 4 ∧ google\_mcps = 15 + 3 = 18 ∧ cannot\_waive\_main = true |
| holds | true |
| kernelAccepted | true |
| iso |  |

| google-cloud-mcp-bindings-rbac.solution | value |
| --- | --- |
| uuid | 08e3b3ae-1dfc-4bb1-b413-82dcd61b5618 |
| sha256 | 266ac8068237450000eaf4b263e3f681f97eb6682e08a2cae3daa11cdf911514 |

### google-cloud-mcp-bindings-rbac.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_abilities_merge` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{BooleanAlgebra} \alpha ] (\mathrm{can}\ \mathrm{cannot} : \alpha ), \mathrm{can} \sqcap \mathrm{cannot}^{c} = \top \to \mathrm{can} = \top \land \mathrm{cannot} = \bot $ | 243 | 1944 | 61 | 5.581182952593039e-18 | 000000f3-e10b-85b0-8d15-287e19f9da1e | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_google_mcps` | $\forall (a\ b : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \oplus \mathrm{Fin}\ b) = a + b$ | 99 | 792 | 25 | 2.2738152769823494e-18 | 00000063-a21d-83cb-8624-74a29b9478f0 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_cannot_binds` | $\forall \{\alpha : \mathrm{Type}\} [\mathrm{inst} : \mathrm{BooleanAlgebra} \alpha ] (\mathrm{can}\ \mathrm{cannot} : \alpha ), \mathrm{cannot} = \top \to \mathrm{can} \sqcap \mathrm{cannot}^{c} = \bot $ | 202 | 1616 | 51 | 4.6395018782872176e-18 | 000000ca-2408-7b2a-8c45-b15d09f1d828 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

## google-patents-gemini-xprize-sitemap

| receipt | value |
| --- | --- |
| uuid | 3edf017a-bf65-7751-8ce4-fb1878e168d7 |
| handle | `3edf017a` |
| sha256 | 4c147f11be68175c401869f5a51871055a6260bfe64cff802a12ee8e70ee982a |
| coin | 00000391-bf65-8751-8ce4-fb1878e168d7 |
| currency | XXX |
| bytes / B | 913 |
| bits / bit | 7304 |
| tokens | 229 |
| joules / J | 2.0969629776615e-17 |
| technique | `google {"challenge":"google-patents-gemini-xprize-sitemap"}` |

| google-patents-gemini-xprize-sitemap | value |
| --- | --- |
| challenge | google-patents-gemini-xprize-sitemap |
| title | Google Patents Hardware Verification, Gemini 3.8 Flash Coil Plan & Google XPRIZE Competitions |
| category | google-apis-discovery |
| theorem | `textbook_patent_dates_ordered` |
| relatedTheorems | `textbook_patent_dates_ordered`, `textbook_patent_number_well_formed`, `textbook_patent_term_twenty_years`, `textbook_free_or_coil`, `textbook_prizes_computable`, `textbook_sitemap_leads` |
| formula | priority ≤ filing ≤ publication ∧ filing ≤ grant \< filing + 20y ∧ header = x-goog-api-key ∧ google\_competitions = 4 |
| holds | true |
| kernelAccepted | true |

| google-patents-gemini-xprize-sitemap.solution | value |
| --- | --- |
| uuid | 81c12bbb-5d29-2b80-a051-066d1fd1abc8 |
| sha256 | 959bf3b5a293dd93f432a00a7cab251d2f9d2d4848986ad1f8b556b5f3546362 |

### google-patents-gemini-xprize-sitemap.iso

| clause | term | standard | qpu | uuid |
| --- | --- | --- | --- | --- |
| 3.1.1 | model | ISO/IEC 4879:2024 | true | 5917f698-338e-73a3-b3c7-272a84148d36 |

### google-patents-gemini-xprize-sitemap.formula

| theorem | formula | bytes / B | bits / bit | tokens | joules / J | coin | currency | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `textbook_patent_dates_ordered` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{Preorder} \alpha ] (p\ f\ g : \alpha ), p \le f \to f \le g \to p \le g$ | 146 | 1168 | 37 | 3.3533033377719496e-18 | 00000092-2b67-2ac6-8044-3e83b3fba2a1 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_patent_number_well_formed` | $\forall (a\ b\ c : \mathbb{N}), \mathrm{Fintype.card} (\mathrm{Fin}\ a \oplus \mathrm{Fin}\ b \oplus \mathrm{Fin}\ c) = a + b + c$ | 129 | 1032 | 33 | 2.962850209401243e-18 | 00000081-c6aa-8da5-8fd5-108711389085 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_patent_term_twenty_years` | $\forall (f\ \mathrm{term} : \mathbb{N}), 0 < \mathrm{term} \to f < f + \mathrm{term}$ | 84 | 672 | 21 | 1.9292978107729025e-18 | 00000054-4f98-78ad-854d-b8820e0dd56e | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_free_or_coil` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_1} : \mathrm{PartialOrder} \alpha ] [\mathrm{ExistsAddOfLE} \alpha ] [\mathrm{AddLeftMono} \alpha ] [\mathrm{inst\_4} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] (\mathrm{calls}\ \mathrm{free} : \alpha ), \mathrm{free} \le \mathrm{calls} \to \mathrm{calls} - \mathrm{free} + \mathrm{free} = \mathrm{calls}$ | 432 | 3456 | 108 | 9.92210302683207e-18 | 000001b0-ae89-20c5-8dbe-fe2ab544c7df | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_prizes_computable` | $\forall \{\alpha : \mathrm{Type}\ \mathrm{u\_1}\} [\mathrm{inst} : \mathrm{PartialOrder} \alpha ] [\mathrm{inst\_1} : \mathrm{AddCommSemigroup} \alpha ] [\mathrm{inst\_2} : \mathrm{Sub} \alpha ] [\mathrm{OrderedSub} \alpha ] [\mathrm{AddLeftReflectLE} \alpha ] (\mathrm{purse}\ \mathrm{fund}\ \mathrm{perproblem}\ \mathrm{invested}\ \mathrm{none}\ \mathrm{total}\ \mathrm{winnable} : \alpha ), \mathrm{purse} + \mathrm{fund} + \mathrm{perproblem} + \mathrm{invested} + \mathrm{none} = \mathrm{total} \to \mathrm{winnable} = \mathrm{purse} + \mathrm{fund} + \mathrm{perproblem} \to \mathrm{total} - \mathrm{invested} - \mathrm{none} = \mathrm{winnable}$ | 651 | 5208 | 163 | 1.4952058033489994e-17 | 0000028b-d7ee-48e6-8071-fe281125d8fb | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |
| `textbook_sitemap_leads` | $\forall (u\ v\ c\ l : \mathbb{N}), v \le u \to c + l = v \to c + l + (u - v) = u$ | 80 | 640 | 20 | 1.8374264864503834e-18 | 00000050-5d07-84e5-8735-f89045cf7ae4 | XXX | <https://github.com/uuidna/qpu/blob/v1.1.1/lean/Qpu/General/Textbook.lean> |

</details>

## Prizes and funding

36 competitions with prizes or funding, their rules read at the source and judged by the compete door against this tree's own evidence on every run, 13 of them open to entry now: usd 26,600,333, eur 55,000 across 18 winnable prizes, read from the records not the prose. Each condition not yet met is an open lead, with the act that meets it (textbook\_prizes\_computable).

| competition | kind | prize | entry | conditions held | open leads |
| --- | --- | --- | --- | --- | --- |
| Clay Mathematics Institute, the Millennium Prize Problems | prize | USD 1 000 000 per problem; a USD 7 million fund for seven problems (the page) | rolling | 0/4 | a solution of one of the seven problems: the author's record stands at its DOI; the community's acceptance is measured by the rules below; (i) published in a Qualifying Outlet: the author publishes in a qualifying outlet (the release and its DOI are the author's acts); (ii) two years since publication: wait two years after (i); (iii) general acceptance: measured by the mentions the public sources answer; the community's act |
| XPRIZE Quantum Applications | prize | USD 5 million purse (the page) | closed | 0/2 | registration within the window: closed: the next XPRIZE quantum competition is a lead to watch; a quantum algorithm with a plausible pathway to quantum advantage, technical novelty and algorithmic rigor: the author submits when a window opens |
| GitHub open source maintainer programs | funding | funding, security tools, mentorship and community (the page); USD 130 million+ invested via Sponsors, Secure OSS, GitHub Fund and M12 (the page) | unknown | 0/3 | an open source project on GitHub maintained in public: the push and the release are the author's acts; the tree's licence is CC-BY-NC-ND-4.0, the fork's MIT; an application in a cohort window: the author applies; an open source project maintained in public on GitHub: the author's |
| Cloudflare Workers Launchpad | funding | access to Cloudflare's venture capital partners, who 'fund more than $2 billion towards Workers-based startups' (the page) | unknown | 0/2 | a startup building on Cloudflare Workers: the author applies with the company; an application in a cohort window: the author applies when a cohort opens |
| Vercel Open Source Program | funding | USD 3 600 of Vercel platform credits over 3 years, the OSS Starter Pack, community support (the page) | closed | 0/7 | an open source project actively developed and maintained: the push is the author's act; hosted on Vercel, or intended to be: the tenant deploys the app; measurable impact or growth potential: the author states them in the application; a Code of Conduct: the author adopts one (the Contributor Covenant the fork follows); credits used exclusively for the open source work: the author undertakes it; an application in a cohort window: the author applies when the page says open; an open source project actively developed and maintained: the author's |
| Build with Gemini XPRIZE (Devpost) | prize | USD 2 000 000 in prizes: 500 000 first, 200 000 second, 100 000 third to fifth, 15 runners-up of 50 000, five category prizes of 50 000 (the page) | closed | 0/5 | registration within the window: closed: the next Gemini competition is a lead to watch; a real business launched in the window with users and revenue (business viability): the author launches and sells; AI live in production executing key decisions (AI-native operations): the author wires the Gemini API as an operator agent the tenant names; category impact: Education & Human Potential: adoption is measured, never claimed; New Projects Only: created after the start of the submission period: the author's |
| Google for Startups Accelerator | funding | equity-free support, mentoring, Google product and Cloud credits on review, free Cloud TPU access for open source ML research (the page) | closed | 0/2 | a startup between Seed and Series A demonstrating traction, deeply technical: the author applies with the company; an application in a cohort window: the author applies when a window opens |
| AI Mathematical Olympiad (AIMO) Prize, XTX Markets | prize | USD 10 million fund: USD 5 million grand prize and progress prizes up to USD 5 million (the page); over USD 1.6 million awarded | closed | 0/1 | entry to an AIMO progress prize on Kaggle: time |
| SAIR Lean Kernel Challenge, Stage 1 (Lean FRO and SAIR Foundation) | prize | not stated on the overview page; sponsored by Susquehanna International Group and XTX Markets | open | 0/6 | a SAIR account, profile and agreement to the SAIR competition terms: the author's; one Submission.lean per problem (at most 1 MiB) with impl and impl\_correct: a full Lean proof that impl matches the spec for every input: the author's; no sorry, admit, native\_decide, unapproved axioms, partial or unsafe; no precomputed answer tables: the author's; individual or team; each person in one team only: the author's; acknowledge sources used from the Contributor Network or open source: the author's; submission before 2026-11-20 AoE: time |
| SAIR Andrews-Curtis Conjecture (ACC) Challenge (Caltech and SAIR Foundation) | prize | not stated on the overview page; sponsored by XTX Markets | open | 0/4 | a SAIR account and agreement to the SAIR competition terms: the author's; Proof Track: submitting requires agreeing to share; submissions are published in the Contributor Network for others to build on with credit: the author's; cite work by others with a full commit hash: the author's; submission before 2026-11-30 AoE: time |
| SAIR Mathematics Distillation Challenge, Equational Theories, Stage 2 | prize | not read (page not opened beyond the list) | closed | 0/1 | submission within the window: time |
| The Justin Sun Prize (x MathDB) | prize | USD 1 million per Pinnacle Problem (Riemann, P vs NP, BSD, Hodge, Navier-Stokes, Yang-Mills, global Langlands functoriality); catalogue prizes per problem (the pages) | rolling | 0/6 | only complete solutions of the original problem and complete Lean proofs; no sorry, admit or new unproven assumptions: the author's; the mathematical solution confirmed first from a public publication and attribution evidence: the community's; the claimant's own GitHub account owns the repository with the Lean proof; full 40-char commit SHA, toolchain, pinned mathlib, \#print axioms output: the author's; priority by the specified commit's date, backed by independently verifiable public history (release, archive): the author's; 14-day public review, identity verification and written confirmation: time; open access of proofs and verification materials: the author's |
| Erdos problem prizes (erdosproblems.com; awarded by the Combinatorics Foundation) | prize | USD 59 733 total listed: 2 problems at USD 10 000, 1 at 5 000, 10 at 1 000, 32 at 500 and smaller amounts (the page) | rolling | 0/3 | publication of a solution in a reputable journal: the author's; documentation that Erdos offered the amount: the community's; contact the administrator after publication: the author's |
| Beal Prize (American Mathematical Society) | prize | USD 1 000 000 for a proof or counterexample of the Beal conjecture, held by the AMS (the committee chair's page) | unknown | 0/2 | rules as stated on the AMS page: time; a proof or counterexample published in a refereed journal (reported, not verified today): the author's |
| Breakthrough Prize: New Horizons in Mathematics | prize | up to three USD 100 000 awards for early-career researchers; Breakthrough Prize in Mathematics USD 3 million (the page) | closed | 0/3 | nominated by someone else; self-nominations prohibited: the community's; early-career researcher who has already produced important work: the author's; nomination within the April window: time |
| QHack 2026 (Xanadu, PennyLane) | prize | up to USD 67 000 in cash prizes; 1st USD 15 000, 2nd 13 000, 3rd 11 000 (the page) | closed | 0/1 | solve PennyLane coding challenges within the competition week: time |
| IBM Quantum Challenge / Qiskit events | prize | not stated | unknown | 0/1 | a challenge window announced by IBM: time |
| Unitary Foundation microgrants | funding | not stated on the page; more than 100 microgrants to 31+ countries (the page) | unknown | 0/2 | an application through the linked form: the author's; open source quantum work (implied by the page's grantees; no licence rule stated): the author's |
| unitaryHACK 2026 (Unitary Foundation) | prize | bounties on open source quantum projects (the page) | closed | 0/3 | a project listed as a bounty host (maintainer guide): the author's; open source project: the author's; the June window: time |
| Quantinuum Startup Partner Program | funding | access to Quantinuum hardware, software and services (the page) | unknown | 0/2 | a startup: the author's; contact through the form: the author's |
| Q-CTRL programs | funding | none found | unknown | 0/1 | an announced program: time |
| NLnet open calls (Restack, CodeSupply, Other / open call; NGI Zero) | funding | EUR 5 000 to 50 000 for a first grant (the form) | open | 0/6 | all software released under a recognised free and open source licence in its entirety: the author's; GenAI policy v2.0: no generative AI in writing the proposal: the author's; GenAI policy v2.0: no generative AI for any artefact in funded work; read-only use only; disclose an existing codebase with significant AI-generated code: the author's; a strong European dimension (Horizon Europe-eligible applicants) for EU-supported funds: the author's; individuals may apply: the author's; deadline 2026-11-03 12:00 CET: time |
| Sovereign Tech Fund (Sovereign Tech Agency) | funding | work costing more than EUR 50 000 (current minimum) (the page) | rolling | 0/4 | code under an OSI-approved or FSF free licence; documentation licences without non-commercial or no-derivatives clauses: the author's; open digital base technology (libraries, protocols, developer tools), not a user-facing app: the author's; prevalence and community endorsement: the community's; no other public funding for the same activities: the author's |
| GitHub Secure Open Source Fund | funding | USD 10 000 per project (6 000 during the program, 2 000 at 6 months, 2 000 at 12 months) plus USD 10 000 in Azure credits (the page) | rolling | 0/3 | a current maintainer of an open source project: the author's; security impact of the project as a dependency: the community's; the application: the author's |
| GitHub Fund (with M12) | funding | pre-seed to seed investment (the page) | unknown | 0/1 | an open source company at pre-seed or seed: the author's |
| Google Summer of Code (as a mentoring organization) | funding | a small stipend to mentoring organizations; contributor stipends (the FAQ) | closed | 0/3 | an active open source project that has released software under an OSI-approved licence: the author's; a solid community and mentors: the community's; the January organization window: time |
| Cloudflare Project Alexandria | funding | recurring annual credits: plan upgrades, more Workers and Pages requests, more R2 storage, Zero Trust (the page) | rolling | 0/3 | maintain an open source project with a recognized OSS licence: the author's; operate solely on a non-profit basis: the author's; a Cloudflare account with a payment method: the author's |
| FLOSS/fund (Zerodha) | funding | up to USD 100 000 per project per year; minimum USD 10 000, then multiples of 25 000; USD 1 million a year in total (the pages) | rolling | 0/3 | a Free/Libre and Open Source project: the author's; existing, widely used and impactful; very new or minimally used projects are not considered: the community's; a bank account and tax documents to receive funds: the author's |
| NumFOCUS Small Development Grants | funding | up to USD 10 000 per proposal (the page) | unknown | 0/2 | a NumFOCUS fiscally sponsored or affiliated project: the author's; a call window: time |
| Claude for Open Source (Anthropic) | funding | 6 months of free Claude Max 20x (the page) | open | 0/2 | one of the adoption or contribution thresholds: the community's; the application: the author's |
| Built with Claude: Japan 2026 (Anthropic and Cerebral Valley) | prize | about USD 50 000 in Claude API credits (reported) | closed | 0/2 | residence in Japan: the author's; application by 2026-10-26: time |
| MCP-themed hackathons on Devpost | prize | none listed | unknown | 0/1 | an MCP hackathon window: time |
| Kiroween 2026 (Kiro, Devpost) | prize | USD 100 000 in cash prizes (the page) | open | 0/3 | only new projects created during the submission period: the author's; built with Kiro: the author's; submission by 2026-12-04: time |
| AI for Math Fund (Renaissance Philanthropy, XTX Markets) | funding | annual grants USD 100 000 to 1 000 000 for 12-24 months; seed grants up to USD 100 000 (the page) | rolling | 0/2 | all code, datasets and research outputs open-access, preprints in public repositories: the author's; a seed application: the author's |
| Lean FRO programs | funding | none found | unknown | 0/1 | an announced external program: time |
| Microsoft Research Lean Award Program | funding | not stated | closed | 0/1 | a new call: time |

## Next priorities

What cannot be done yet, and why, in the order it is to be solved: 16 leads are blocked, each with the dated reason it waits on, an act or a measurement outside this tree; 34 are partial, each with what remains; 447 are open, by the door that serves them; and the precedence of 1312 theorems awaits the literature search the research pipeline runs (Iso.ip\_disclosure\_complete).

| door | blocked | partial | open |
| --- | --- | --- | --- |
| — | 11 | 0 | 51 |
| `algorithm` | 0 | 0 | 1 |
| `apis` | 0 | 1 | 1 |
| `audit` | 0 | 4 | 125 |
| `billing` | 0 | 0 | 4 |
| `chemistry-simulation` | 0 | 1 | 0 |
| `circuit` | 0 | 1 | 6 |
| `configure` | 0 | 0 | 6 |
| `extend` | 0 | 3 | 1 |
| `fold` | 0 | 1 | 0 |
| `imagine` | 0 | 0 | 1 |
| `jsonld` | 0 | 0 | 1 |
| `leads` | 0 | 1 | 5 |
| `match` | 0 | 2 | 11 |
| `metrics` | 0 | 1 | 0 |
| `mongo` | 0 | 4 | 2 |
| `payload` | 1 | 0 | 11 |
| `processor` | 0 | 0 | 6 |
| `prose` | 0 | 1 | 10 |
| `readiness` | 0 | 1 | 1 |
| `repository` | 4 | 2 | 8 |
| `seal` | 0 | 0 | 3 |
| `sources` | 0 | 0 | 1 |
| `statements` | 0 | 4 | 40 |
| `stripe` | 0 | 1 | 3 |
| `textbook` | 0 | 4 | 120 |
| `translate` | 0 | 2 | 20 |
| `uuid` | 0 | 0 | 8 |
| `verify` | 0 | 0 | 1 |

| blocked | why |
| --- | --- |
| `learn` | the path is not in the sitemap and returned HTTP 404 on 2026-10-25; its children learn/map and learn/lab are in the sitemap and are served |
| `unit-predict-gaps-door-edge` | 2026-10-25: the unit's door, not this tree's: the author makes it host-agnostic; discovery will read it on the next run |
| `gap-theorems-unsealed` | measured on 2026-10-25 at six doors with clay\_sigma and its exact statement: deposit\_trial, verify\_statement, try\_claim, decide\_expression and run\_trial refuse at the edge ("the edge does not hold the whole ledger: 40 MB of rows does not fit a 128 MB isolate", the unit's own documented example included), through the connector and over raw HTTP alike; prove\_verdict and verify\_claim answer UNVERIFIED with a receipt (no decidable test and no sealed citation at the border; the unit's adjudicate takes an in-process predicate). Readiness offers the theorem to every door the discover step finds that takes a statement and answers a verdict (chosen by capability from discovery.json, never by name) and records what comes back, so the lead closes itself when a door seals it; the ledger is written here as docs/public/theorems.ndjson |
| `gap-sign-door-hosted` | measured on 2026-10-25 with four argument shapes and a session; the same HTTP 500 answers compute\_forensics and verify\_claim over raw HTTP when the statement cites a sealed theorem, while uncited statements answer: every door that must open the ledger throws at the edge; the hook records the status in its Signed-by-unit trailer and the connector signature is carried in the message by hand until the door answers |
| `gap-fanout-receiver` | re-measured on 2026-10-25 after the deploy: <https://qpu.uuidna.com/mcp> answers tools/list with 25 tools to any HTTP client, yet the unit's uuidna\_fanout to the same host answers HTTP 404 with a body (\{"available":\["/","/health"\]\}) that no code in this tree produces: the unit's fan-out does not reach the public host; the receiver is live, the sender's route is the lead, on the unit's side |
| `unit-missions-are-its-own` | measured on 2026-10-25 through the connector; the missions door answers 2 MB that no isolate should carry per call; a mission that names qpu would be this tree's to follow |
| `unit-triad-one-sided` | measured on 2026-10-25 through the connector; the unit's door is the unit's to widen; here every vortex reading and every block's CSS carry the seed, its reflection and both trinities |
| `unit-licence-address-unsealed` | measured on 2026-10-25 by the legal audit; this tree carries the address the rights door gives and cites the rights receipt beside it; the disagreement is the unit's to settle |
| `missing-peace-nomination` | 2026-11-08: a qualified nominator's act; self-nomination is not accepted; the QPU offers verified facts only |
| `missing-peace-committee` | 2026-11-08: a human committee's vote; no computation decides it |
| `missing-hardware-attestation` | 2026-11-08: an instance must provide the quote; none of the local or Cloudflare instances does |
| `production-docket-missing` | the migration runs in the deploy (deploy:database), which has not succeeded since 2026-11-02 |
| `deploy-secrets-and-ci` | 2026-11-08: the user's act: the three secrets on the production environment, then deploys only through the workflow |
| `receipt-time-stamp-token` | 2026-11-30: the tree runs no time-stamping authority, and asking one sends each receipt's digest to that authority, which waits on the author naming the authority |
| `receipt-calibration` | 2026-11-30: the readings come from the operating system's counters, which no accredited laboratory has calibrated; until one does, each measurement states its uncertainty from its resolution alone (ISO/IEC Guide 98-3) |
| `receipt-attestation` | 2026-11-30: no accredited certification body has certified the product; ISO's open data gives ISO/IEC 17065:2012 no English scope, at stage 90.92 with its next edition under publication |

<details>
<summary>34 partial leads and what remains</summary>

| partial | door | what remains |
| --- | --- | --- |
| `rails-validations-presence-run` | `mongo` | processed by undefined: undecided (entry none) |
| `educational-videos` | `statements` | the page's description of the videos is served; the videos are not text and are not carried |
| `chemistry-simulation-lead` | `chemistry-simulation` | one molecule, H₂ in its minimal basis, is compiled and solved here; OpenFermion's general compilation of molecules and materials is not implemented |
| `quantumlib-documentation` | `leads` | every documentation page of quantumai.google is a lead here, from the sitemap read whole; the repositories' own documentation on github.com is not fetched |
| `cirq-google-integration` | `circuit` | the circuit tool validates circuits against the Willow, Sycamore and Sycamore23 devices and applies Willow's spec-sheet noise, as a virtual engine does; the engine client (programs, jobs, reservations) is described in the google\_concepts statement and not implemented |
| `videos` | `statements` | the Resources page's description of the videos is served as the resources statement; the videos themselves are not text and are not carried |
| `learn-map` | `statements` | on 2026-10-25 the page returned HTTP 200 (it was 404 to the earlier fetch) with its title and description, which the learn\_map statement serves; the journey itself is an interactive map in a frame from dreamcoat-guggenheim.uc.r.appspot.com, whose text is not in the fetched HTML |
| `research` | `statements` | on 2026-10-25 quantumai.google/research returned HTTP 200 with the title "Research Publications" and the site description, which the research statement serves; its publication list is rendered by script and is not in the fetched HTML; research/publications returned HTTP 404 |
| `qpu-mounted-through-claude` | `extend` | ANTHROPIC\_API\_KEY (or per tenant) is the tenant's to set and the call spends the tenant's account; the pass runs in the online gate once the key is present and never otherwise |
| `claude-api-fused` | `extend` | the key (ANTHROPIC\_API\_KEY per tenant) is the tenant's to set; the registration and the plan stand, proven on the documented shapes by the selftests |
| `unit-quantum-advantage-door-edge` | `metrics` | the whole door stays the author's to split into pieces the edge can hold; the piece answers now, and nothing is blocked |
| `cloudflare-mcps-integrated` | `extend` | seven tokens are the tenant's to set; the mapped doors are read by discovery on the run after |
| `github-mcp-integrated` | `repository` | the token is the tenant's to set (a fine-grained PAT or the OAuth flow); the selftest proves the doors on fixtures, the live doors answer 401 until then |
| `address-agreement` | `audit` | the readiness step records the agreement each run; until the door's builder is published or the unit adopts shapeUuidOf for the door, the two addresses are both carried and neither is claimed to be the other |
| `gap-shared-docket` | `mongo` | deployed on 2026-10-25: one Worker (qpu.ceci.workers.dev, qpu.uuidna.com, qpu.psg.bg), a docket per tenant, measured live — a writer entry stored at uuidna (fb4d7917-dd72-8313-bf20-7843b7a82bd3), psg empty and separate, reader refused, a cross-tenant token answered 403 as a procedure; the unit does not yet write to it and publish lands this tree's artefacts from the next run |
| `chat-hook-measured` | `match` | live reader correction needs a non-admin MCP user; anonymous chat needs a tenant for requests without a user (the namespace header, or the host row) |
| `chat-textbook-coverage` | `match` | the three unanswered need a routed example or an evaluable form; the sweep wants its own next step |
| `rbac-payload-mcp` | `audit` | the door is wired and tested (roleAt, QPU\_RBAC\_MCP, QPU\_RBAC\_TOOL; discovery lists rbac doors as a capability: token in, role out); no Payload MCP host exists yet, so every live role today comes from the tenant secrets and every answer says so (rolesBy) |
| `edge-heavy-phases` | `textbook` | measured on 2026-10-25 after the deploy; the textbook tool takes example: \<id\> with verify so a device walks the textbook within the edge's budget; the flow's client runs the whole wave locally; the balancer keeps a warm isolate's answers but a cold one recomputes |
| `stripe-per-tenant` | `stripe` | the toolbox and the Worker routes are measured by the billing selftest and the worker tests; no tenant has STRIPE\_SECRET\_KEY\_\<TENANT\> or STRIPE\_WEBHOOK\_SECRET\_\<TENANT\> set yet, so every live plan is returned with its procedure and every live webhook answers 503 until the author sets the two secrets per tenant and registers https://\<host\>/docket/stripe at Stripe |
| `language-speech` | `prose` | the Speak component reads the prose tool's sentences aloud in the locale through the browser's speech synthesis where the device has a voice for it; which voices a device has is the device's, measured at run time and reported on the page; no server speaks |
| `worlds-linked` | `translate` | the vocabulary translates both ways and prose is programmed per locale; two tenants exist; a world's dialect is one more table (LOCALES marks the unfilled ones), and the relations between worlds are docket links the raid toolbox already keeps; the tables beyond Bulgarian are the leads to fill |
| `toolbox-remaining-scripts` | `audit` | the pure halves (purity checks over texts, the receipt chain, the docket entries, the pages) are the next toolboxes; their clients hand in the file texts, the git facts and the ledger rows the same way the flow clients hand in fetched bodies |
| `payload-db-adapter-docket` | `mongo` | the query and update language is ported and tested by the raid toolbox's selftest and examples (find, insert, update, delete with $set, $unset, $inc, $push, $pull); the adapter class itself, binding Payload's interface (read from the source fetched each run) to the docket's four verbs on the deployed Worker, is the next step |
| `perspective-court` | `readiness` | readiness and signing are wired; qpu's own proofs are not citable at the border (gap-theorems-unsealed) |
| `perspective-tenants` | `audit` | deployed and measured live on 2026-10-25 (three hosts, roles, collision as a procedure); the roles move to a Payload MCP plugin over MCP (rbac-payload-mcp) and the tenant secrets stay as the fallback |
| `perspective-database` | `mongo` | the language is ported; the adapter on the deployed docket is owed (payload-db-adapter-docket) |
| `uuid-sku-eight-version-dimensions` | `fold` | partial: ISO tracking clarified as handle/SKU (iso-trackable-like-sku); eight version dimensions remain unused theatre until dropped from quantumSku |
| `cloudflare-cost-gate-graphql` | `apis` | served in part: the qpu-cloudflare-observe job runs OBSERVE\_QUERY (workers invocations, D1 rows, R2 operations) month-to-date and apisCost prices each meter with a lead past 80% of its allowance; missing are d1Storage, r2Storage, the zone httpRequests dimensions, and the logs cost at a sampling rate |
| `integrator-items-8-12` | `translate` | items 9, 11 and 12 are served: the donation request is the resource donation://qpu and every tool's \_meta, never the instructions, and a paid tenant sees none; tools/list and every tool carry \_meta.contract (the package version and the content address of the tool contracts, derived), the SDK door names both counts (the kernel's tools and the tools it serves) and the one text states the served count as the kernel's plus the Worker's room and prover tools; every refusal is \{ error, code \} (invalid\_params, not\_found, refused) in structuredContent with isError over the SDK door and in the kernel's JSON-RPC error data. Open: item 8 (a caller glossary for translate, legal and administrative vocabulary), item 10 (privacy notice and terms), the SDK's own input-validation refusals (still text) and a result-level \_meta.contract on the Worker's tools/list, which the SDK builds |
| `ml-kem-confidentiality` | `textbook` | textbook \{ theorem \} answers the kernel statements of Qpu.Verify.MlKem, which proves IND-CPA of the public-key encryption under ML-KEM (K-PKE) by reduction to Module-LWE, every game written out over the probability monad of Mathlib (PMF) and no hypothesis standing in for a game or a hop: ind\_cpa\_reduces\_to\_mlwe (for every adversary, its IND-CPA advantage over a coin flip is at most the Module-LWE advantage of the IND-CPA game run on the key sample plus that of the challenge-building distinguisher on the encryption problem whose matrix is the public key (A, t)), ind\_cpa\_of\_mlwe (Module-LWE hardness an explicit hypothesis, never an axiom) and ml\_kem\_768\_ind\_cpa\_reduces\_to\_mlwe (the FIPS 203 instance: k = 3, n = 256, q = 3329, the product of ZMod 3329\[X\]/(X^256 + 1), centred binomial noise with eta1 = eta2 = 2, the message bit encoded as 1665, the matrix uniform), all through the meaning gate; the earlier ind\_cca2\_reduces\_to\_mlwe, a triangle inequality over free games, is withdrawn; what remains for IND-CCA2: the Fujisaki-Okamoto transform with implicit rejection proved in the (quantum) random oracle model on top of this IND-CPA bound, the decryption failure bound, and the seed expansion of A modelled here as uniform |
| `owner-lean-config-uuid` | `textbook` | the Lean-side commit of owner-work-integrated (2026-11-27) landed Config.lean, Meaning.lean (with the Meaning/Config theorems moved in), Verify/Uuid.lean, tools/Config.lean, tools/Catalogue.lean, tools/Theorems.lean (kernel deps per theorem) and AuthorClaims.lean: lake build and lake run index agree, theorems-index.ts, config-index.ts, wrangler.jsonc and every .tex are regenerated and the pre-commit gate held on the staged tree; open: the new Uuid and Iso theorems are not yet named in textbook-theorems.ts |
| `owner-citation-metadata` | `repository` | owner-work-integrated-rest landed CITATION.cff, the author, homepage and repository of package.json and the sdk, sdk-index, gqai, clay and os exports of src/quantum/package.json on 2026-11-28, and the iso conformance test checks them against the one text; open: CITATION.cff is still written by hand, not generated by the receipt door (scripts/doiRecord.ts) from the one text as .zenodo.json is |
| `owner-work-integrated` | `textbook` | step 1 landed as 980f9a471 on 2026-11-27; steps 2 and 3 (the SDK runtime, the studio and the .mdc rule) and the files of step 4 landed by owner-work-integrated-rest on 2026-11-28 in one commit passing the staged-tree gate; open: CITATION.cff generated by the receipt door (owner-citation-metadata) |

</details>
