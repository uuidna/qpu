# Algebraic handles — design

Status: draft for approval · 2026-12-04 · branch `algebraic-handles`

## Terminology and formats, as built

The code uses the Textbook's own terms and published standards (`specs/seal-encoding.md` is the authority):

| this document says | as built |
|---|---|
| handle (the 384-bit digest of a declaration) | **digest**; the declaration is a **sealed UUID** |
| handle (the 122-qubit name) | **register**, `Qpu.Address.register` (variant bits, then the stamp) |
| — | **handle**: the register's first 8 hexbits, as for every program path |
| `Handle` library, `lean/Handle/*`, `HandleTest` | `Seal` library, `lean/Seal/*`, `SealTest` |
| `handles` view, `.lake/build/handles.json` | `seals` view, `.lake/build/seals/seals.json` (RFC 8259) |
| exported node lists (JSON lines) | `nodes` view, `.lake/build/seals/nodes.json-seq` (RFC 7464), nodes in neutral form |
| register / digest strings | RFC 9562 `urn:uuid:…` / RFC 6920 `ni:///sha-384;…` (RFC 4648 §5 base64url) |
| `scripts/handles.ts`, `specs/handle-encoding.md` | the `seal` door's `kernel` mode (crypto toolbox `d/7/4/9/a/6/e/6`), run as a step of the machine runner; `specs/seal-encoding.md` |
| root handle | **root**, a register as a URN |
| binder info in the digest | dropped, as §1 of the encoding states |

## Intent

Every declaration of the `Qpu` tree is referred to by a **handle computed from its kernel term**, never by its name.
References between declarations are handles; integers that stand in for references (theorem counts, `#L` line links)
become handles too. A witness is then checked **by cryptography, not by prose**: anyone — the Lean build, the MCP
server, `uuidna/verify`, a reader with any SHA-384 library — recomputes the handle from the published term and gets
the same answer. And Lake **reuses instead of recomputes**: work keyed by a handle is redone only when that handle
changes.

Why: today the Gate decides meaning by comparing docstrings word for word (which is why `Config.pqcAlgorithms`
carries `List.cons`'s docstring), theorem addresses come from Lean's non-cryptographic 64-bit `Expr.hash` (which
includes constant names), and `lake run index` reruns every renderer over all 1,703 theorems when any imported file
changes — even a docstring.

## Decisions taken with the user

1. A handle is computed from the kernel term, never from a name. References use handles.
2. Handles are checkable **outside Lean**, so the encoding is a published, language-neutral spec with a standard hash.
3. **Option B:** one handle commits to the statement **and** the proof. A proof change changes the handle and every
   handle downstream of it.
4. **Approach A — everything in Lean.** Lean encodes, hashes (SHA-384 implemented in Lean) and folds. TypeScript only
   re-checks.
5. **All via qubits in hexbit trinity pairs**, on all three layers:
   - *form*: the handle is written as the 122-qubit register (128 bits, 6 paid for the fold:
     `Qpu.Verify.Uuid.fold_128_to_122_fiber`, `card_128_eq_card_122_mul_fixed`), in the existing
     handle / version / program / variant / tail bands;
   - *links*: references combine as trinities — two pairs sharing the middle declaration,
     (dependency, declaration) and (declaration, dependent) — the same shape as `(referrer, destination)` in
     ceccec/millennium-solutions#14;
   - *schedule*: recomputation runs in the three digit trinity lanes of `Sigma.hex_trinities_cover`
     ({3,6,9}, {1,4,7}, {2,5,8}; 6/5/5 hex digits), chosen by the handle's first hexbit.
6. The 122-qubit register is the reference; the **full SHA-384 digest is kept beside it** as the cryptographic witness
   (Claude's call, open to the user's correction: 2^122 distinct registers allow a collision in ~2^61 work — the
   repo's own `grover: 61, meetsFloor: false` — below the ≥384-bit integrity floor of ceccec/millennium-solutions#3).

## Goals

- G1. A published spec, `specs/seal-encoding.md`, precise enough to reimplement without reading Lean.
- G2. `Handle` for every authored `Qpu` declaration and every library constant it reaches, computed in Lean.
- G3. Handles replace names in `deps`, `Formula.witness`, `Meaning.tex` links and the theorem index; counts become a
  root handle.
- G4. The Gate checks meaning by handle reachability; the verbatim-docstring rules are retired.
- G5. Renderers and the Gate reuse per-entry results keyed by handle; a docstring-only edit recomputes nothing
  algebraic.
- G6. `lake run check` proves an independent TypeScript implementation reproduces every handle.

## Non-goals

- Changing how Lake rebuilds `.olean` files. Module builds stay file-based (Lake's own trace); reuse is added in the
  index/render layer and the Gate, where the 1,703-theorem recompute happens.
- Proving correctness by hash. A handle proves *which* term was checked; correctness still comes from a Lean kernel
  replaying the term (`lean4checker` or equivalent). The spec says so.
- Rewriting `uuidna/verify` or the MCP server in this change. They get the spec and the reference implementation;
  wiring them is follow-up work.

## Anti-goals (failure even if it "works")

- A handle that changes when only a name, binder name, docstring or source position changes.
- A handle Lean did not author (computed by node, C or any FFI) — violates the #7 rule that Lean is the sole source.
- Any generated artifact edited by hand.
- A Gate that gets weaker: every rule it drops must be replaced by a handle rule that rejects at least what the old
  rule rejected for the same declarations, or the drop is listed in the design as deliberate (see Gate below).

## Constraints

- Lean `v4.33.0`, Mathlib as pinned in `lake-manifest.json`. Lean core has no SHA; it is written here.
- `lake run verify` (build, claims, leanfiles, check, applications) stays green at every commit.
- `GateBaseline` only shrinks.
- Governance (#7): Lean is the source of truth; generated files come from `lake run index`; a dedicated GitHub issue
  per Lean case in `uuidna/qpu` before merge.

## Approaches considered

| | Where the hash runs | Trade-off | |
| --- | --- | --- | --- |
| **A** | SHA-384 in Lean, compiled `lean_exe` | Lean authors every handle; ~200 lines of SHA to write and test | **picked** |
| B | Lean writes bytes, the TS seal door hashes | No SHA in Lean, but the handle is authored outside Lean and the Gate shells out to node mid-build | rejected |
| C | Lean calls a vendored C SHA-384 | Fastest, but unverifiable C in the trusted path and fragile FFI wiring | rejected |

## Design

### 1. Canonical encoding (the published spec)

A declaration is encoded as bytes; the bytes are hashed with SHA-384 (FIPS 180-4). The encoding is a tagged,
length-prefixed, big-endian byte stream:

- **Dropped:** declaration names, binder names, `mdata`, source positions, docstrings, attributes, reducibility
  hints. Binder info (implicit/explicit) is dropped (it affects elaboration, not the logic).
- **Kept:** term structure (`bvar` de Bruijn index, `sort` level, `app`, `lam`, `forallE`, `letE`, `lit` nat/string
  bytes, `proj` as (structure handle, field index, term)), universe levels by structure with level parameters by
  position, and for each `const` the **handle of the constant referred to** plus its universe instantiation.
- **Declaration kinds:**
  - theorem → kind tag ‖ level-param count ‖ encode(type) ‖ encode(value) — Option B;
  - definition → kind tag ‖ level-param count ‖ encode(type) ‖ encode(value);
  - axiom / opaque → kind tag ‖ level-param count ‖ encode(type) (an opaque's value is not part of its logic);
  - inductive block → one handle for the mutual block (parameters, indices, constructor types in order); a
    constructor is (block handle, inductive index, constructor index); a recursor is (block handle, inductive index,
    `rec`); `casesOn`/`brecOn` etc. are ordinary definitions;
  - `Quot`, `Quot.mk`, `Quot.lift`, `Quot.ind` → fixed builtin tags.
- Kernel terms are acyclic apart from mutual inductive blocks (handled as one unit), so handles form a Merkle DAG.

`specs/seal-encoding.md` fixes every tag byte, the integer width, the level encoding and five worked examples with
their expected bytes and digests.

### 2. Hash, fold and register

- `Qpu.Handle.sha384 : ByteArray → ByteArray` — FIPS 180-4, in Lean.
- **Fold to 128 bits (Claude's call):** the 384-bit digest is three 128-bit thirds — a trinity of registers — and the
  fold is their XOR. Then the 6 fixed bits are stamped as `Qpu.Address.stamp` already does (version nibble from the
  other digits, variant bits), giving the 122-qubit register.
- A `Handle` is `{ register : UUID (122 free qubits), digest : 48 bytes }`. References inside the encoding use the full
  **digest** (so the Merkle chain is 384-bit strong end to end); indexes and readers see the **register**, with the
  digest published beside it.

### 3. Trinity links

- A declaration's encoding already contains each dependency's digest at every `const` occurrence: the pair
  (dependency → declaration) is intrinsic.
- The theorem index publishes, for every dependency edge, a **trinity record**
  `{ referrer, middle, destination }` of registers wherever a declaration is both depended on and depending:
  (dependency, declaration) and (declaration, dependent) sharing the middle. An outside checker confirms the
  direction by checking that `middle`'s preimage contains `referrer`'s digest and `destination`'s preimage contains
  `middle`'s digest. This is the oriented `(referrer, destination)` check of #14, made cryptographic.

### 4. Library leaves

Every Mathlib / Batteries / Std / Init constant reachable from a `Qpu` declaration gets a handle by the same rule
(statement and proof). The table is cached in `.lake/build/seals/library-<key>.tsv`, keyed by the Mathlib
revision in `lake-manifest.json` and the toolchain; it is recomputed only when either changes. Only the closure
reachable from `Qpu` is hashed.

### 5. One parametric tool, many cases (D4)

Today there are 16 tool files under `lean/tools/`, each an `#eval` script with its selection, format, output path and
limits written into it (and `gapsShards = 3` in the lakefile). Each one loads the environment again and walks the
declarations on its own. They are replaced by **one compiled tool that works only from the parameters passed to it**.

- **`lean_exe qpu`** (compiled, so SHA-384 runs natively). It loads the environment once, computes handles bottom-up
  with memoisation, and answers whatever cases its parameters ask for. It has no built-in selection, format, path,
  count or limit.
- **Parameters are axes; cases are their product**, the way a catalogue product's variant types and options multiply
  into variants. One invocation passes a set of axes, each with any number of values, and the tool computes every
  combination as one case in the same run:
  - `select` — which declarations: all, handles, registers, module prefixes, kinds, a trinity lane, or the closure
    of any of these;
  - `view` — what to compute for them: theorem index, textbook index, prose, blueprint, nested catalogue, catalogue,
    thousand-bit table, ISO register, config, SDK, CSS, fold plan, address core, gaps, applications, pages, and the
    `handles.json` table itself (today's 16 tools become 16 views, plus `handles`);
  - `format` — TS module, JSON, Markdown, TeX, CSS, TSV;
  - `direction` — `write` (render), `check` (compare with what is committed), `read` (parse a published output and
    recompute its handles: the reverse direction, used by outside checkers);
  - `out` — a path, a directory pattern, or stdout;
  - `lanes` / `shards` — any count; nothing is fixed at 3.
  Axes and values are open: adding a view, format or selector is adding a case function, never a new tool or script.
- **Agnostic in every direction, unlimited.** The same tool, with the same parameters, is what `lake run index`,
  `lake run check`, CI, the MCP server and `uuidna/verify` call. No list of cases lives in the tool. The cases the
  repository renders are data in Lean (`Qpu.Tool.cases`), so Lean stays their author, and `lake run index` is one
  invocation with them. Selections stream, so no size cap is needed.
- **Every case has a handle**: SHA-384 of (the case's canonical parameters ‖ the root handle of the declarations it
  selects ‖ the tool's own handle), folded the same way. A case whose handle is unchanged beside its output is not
  recomputed. This replaces both today's per-file `depHash` skip and the per-renderer Lake targets.
- Docstrings a view prints are a separate prose input to the case handle, so a docstring edit recomputes only the
  prose part of the cases that print it.
- **Hexbit distribution for minimum computing time (D5).** Every computing task — each declaration's digest within
  one dependency layer, and each case — is assigned to one of the 16 hexbit buckets by the first hex digit of its
  register (from the last run's table; new work is spread round-robin). The buckets are ordered by their three trinity
  lanes (`hex_trinities_cover`: 6, 5 and 5 digits) and run as Lean `Task`s on a pool of `workers` threads in **one
  process**, which loads the environment once and shares it, so memory stays one environment
  (`Schedule.sequential_peak_le_parallel`) while every core works. Nothing about the hardware is configured by hand:
  at every run the tool reads the machine's hardware threads (`System.Platform.Internal.getHardwareConcurrency`) and
  its available memory (`Std.IO.Process.availableMemory`), and sizes the pool to the smaller of the threads and
  how many tasks' measured peak memory fit in what is free, re-measured as the run goes. A `workers` value passed as
  a parameter only overrides that for one run. The result is identical for any worker count. This is classical parallelism on CPU
  cores: no quantum hardware runs here, and no quantum speedup is claimed.
- The `handles` view writes `.lake/build/handles.json`: per declaration `{ register, digest, kind, deps, names }`
  plus the **root handle**, the handle of the sorted list of all authored-theorem digests.

### 6. References replace names and integers

- `deps` in the theorem index: registers, not names. Names stay as a display field (`key`), never as a reference.
- `Config.Formula.witness : Lean.Name` becomes a handle, checked at build against `handles.json`.
- `Meaning.tex` and other `blob/<tag>/…#L<n>` links: link by register to the theorem's entry; no line numbers.
- `KERNEL_THEOREMS`, `GENERATED_LEMMAS`, `THEOREMS.length` and the README tables that print them: the stored integer
  is replaced by the root handle; a count may be displayed, computed at read time from the handle set. Adding a
  theorem changes one root, not 134 README lines.

### 7. The Gate by handle

| Today (prose) | After (handle) |
| --- | --- |
| A definition is meaningful when an `_eq_` binding proves it equal to a library notion **and both carry the notion's docstring verbatim** | …when an `_eq_` binding's handle exists and its encoding reaches the library notion's handle. Docstring equality is dropped. |
| A theorem is meaningful when its proof head is a Mathlib theorem **and it carries that theorem's docstring** | …when its proof's encoding reaches a non-machinery Mathlib theorem's handle. |
| A composed proof passes when its **prose names** every Mathlib and `Qpu` theorem it uses | …when every handle it reaches is a library handle or a clean `Qpu` handle, and it reaches a Mathlib handle. The naming-in-prose rule is dropped. |
| Novelty: standard axioms, prose cites `Prior art: <address>` | Unchanged except the dossier address is a register. |

`GateBaseline` entries keep the declaration name as their identity, with the register printed beside it (C3); lines
describing prose rules that no longer exist are removed (the list shrinks). Docstrings are no longer required to copy a library notion's; rewriting the existing copies is follow-up
work (D2).

### 8. Outside verification

- The `seal` door's `kernel` mode (crypto toolbox `d/7/4/9/a/6/e/6`): an independent TypeScript implementation of `specs/seal-encoding.md` using the
  tree's own FIPS 180-4 SHA-384. `lake run check` exports every authored declaration's kernel term in a neutral JSON form, runs the
  script, and fails unless every register and digest matches `handles.json`.
- The same script is what `uuidna/verify` and the MCP server will adopt (follow-up).

### 9. Tests

- SHA-384: FIPS 180-4 / NIST CAVP vectors (empty, "abc", 448-bit, 896-bit, one-million-`a`), run in `lake run check`.
- Encoding: the five worked examples of the spec, byte for byte.
- Invariance: renaming a declaration, a binder or editing a docstring leaves its handle unchanged; changing a proof
  changes it and its dependents' handles.
- Reuse: a docstring-only edit reruns no algebraic renderer step; a one-theorem proof edit recomputes only that
  theorem's lane entries and its dependents.
- Cross-check: TS and Lean agree on every handle.

## Decided by the user after the builder check

- **D1. Shared handles are allowed.** Two declarations with the same statement and proof get one register carrying
  several names. The theorem index is keyed by register, with a `names` list; `deps`, witnesses and trinity records
  point to the register. A *true* collision — two different digests folding to the same register — stays a build
  error (the check in `lean/tools/Theorems.lean` becomes a digest comparison).
- **D2. Rewriting the copied docstrings is follow-up work.** This change only stops the Gate from requiring copies;
  the existing copied text (e.g. `List.cons`'s, 102 occurrences in 15 files) stays until a separate change rewrites
  it in the author's voice.
- **D3. Harmonic handles in CMYK, hues from the 432 key.** The 384-bit digest is three 128-bit thirds named
  **C, M, Y**; the fold of §2 is their XOR, named **K**, the key channel: `K = C ⊕ M ⊕ Y`, and K stamped is the
  122-qubit register. The four witness each other: any one is recomputed from the other three, so a reader holding the
  register and two thirds checks the third. K adds no entropy of its own (`textbook_referer_binds_not_entropy`), so
  the cryptographic witness is still the full digest. Each channel is shown as a hue computed from the 432 key, the
  same key the theme's coin and coil hues come from (`textbook_coil_green`): the channel's value modulo the key, laid
  on the turn — `hue(X) = (X mod 432) · 360 / 432` degrees (Claude's formula, open to correction). The site draws every
  handle as four swatches C, M, Y, K; the formula is stated in Lean and rendered into the stylesheet by
  `lean/tools/Css.lean`, like the existing hues.

- **D4. Tools work from parameters.** One tool, agnostic in every direction and unlimited, computes many cases in
  one run, as a product's variant types multiply into variants (§5).

- **D5. Lake uses every core through hexbit distribution.** Each computing task is placed in one of 16 hexbit
  buckets and the buckets run in parallel on all cores in one process, for minimum wall time (§5). The pool is sized from the
  machine's own threads and free memory at every run, never by hand: each machine gets its own.

- **D6. Everything the handles touch meets what NSA, NIST and ISO require, through to a full-featured MCP SDK.**
  No NSA, NIST or ISO document names an MCP SDK; the requirement is met by the documents that bind its parts:
  - *Algorithms (NSA CNSA 2.0):* hashing SHA-384 only (FIPS 180-4, ISO/IEC 10118-3); signatures ML-DSA-87
    (FIPS 204, ISO/IEC 14888-4) and LMS/XMSS for code signing (SP 800-208); key establishment ML-KEM-1024
    (FIPS 203); symmetric AES-256 (FIPS 197). Nothing weaker is offered as a choice; classical algorithms appear only
    as the second half of a hybrid. Plan 1 meets the hash line; the rest reuse the crypto toolbox
    (`4/3/a/3/9/a/e/6`) and Cloudflare's `webcrypto_modern_algorithms`.
  - *Identifiers (ISO/IEC 9834-8):* registers stay RFC 9562 UUIDs; the 2^61 collision bound is stated, and the
    digest, never the register, is the witness.
  - *Provenance (NIST SP 800-218 SSDF, SP 800-204D):* every release carries the exported encodings, an SBOM and an
    ML-DSA-87 signature over `handles.json`; `lake run check` verifies them outside Lean.
  - *MCP SDK:* the endpoint (`7/6/a/e/5/0/3/9`) serves every handle tool as a parameterised MCP tool (D4), with the
    specification's authorization (OAuth 2.1, RFC 8707 resource indicators, RFC 9728 protected-resource metadata),
    TLS 1.3 with the hybrid ML-KEM group, and each tool answer carrying its case handle.
  - *Controls (ISO/IEC 27001/27002, NIST SP 800-53):* each control that code can satisfy is a `#guard` or theorem
    witnessed by handle; organisational controls are named, not claimed.
  Plan 1 delivers the hash and identifier lines. The SDK lines are Plan 6, after Plan 5, with its own spec section
  before code. FIPS 140-3 module validation is a laboratory certificate that code cannot grant itself, so it is never
  claimed: the SDK states which validated module it relies on.

## Calls made after the builder check (Claude's, open to correction)

- **C1. Encoding is a Merkle DAG over subterms, not one flat stream.** Each term node's digest is
  SHA-384(tag ‖ fields ‖ child digests); a declaration's digest is SHA-384(kind ‖ level-param count ‖ type digest ‖
  value digest). Shared subterms are hashed once (reuse, linear size). §1 is read in this light; the spec's worked
  examples show node-by-node digests.
- **C2. The Gate keeps today's positions and gets stricter, not looser.** "Reaches" means the same direct position the
  old rule checked: a theorem's *proof head*, a binding's *right-side head* with the definition applied to bare
  variables on the left (`allVars`, `notionOf` stay). The only change is that the notion is identified by its handle
  and docstring equality is no longer required. Transitive reachability is not accepted. The Gate becomes a Lake
  target that depends on the `handles` target and reads `handles.json`.
- **C3. Baseline entries keep the declaration name as their identity**, with the register printed beside it.
  `GateBaseline` is a list of violations for the ratchet, not a reference between declarations; keying it by register
  would rename hundreds of entries on every upstream proof edit and break "the list only shrinks".
- **C4. Witness fields hold the theorem itself, not a name or a literal.** `Config.Formula.witness`,
  `Iso.Clause.witness`, `Iso.Standard.witness` and `AuthorClaims.theorems` become references to the proof term
  (e.g. `⟨T, proof⟩ : Σ' P : Prop, P`), so the `const` occurrence carries the digest and no name or hand-written
  handle sits in source.
- **C5. Outside-check scope.** The `seal` door's `kernel` mode (crypto toolbox `d/7/4/9/a/6/e/6`) recomputes every authored `Qpu` handle from exported encodings;
  library digests are taken as given leaves from `handles.json` (anyone with the pinned Mathlib can recompute them
  with the Lean tool). Exported encodings live under `.lake/build/seals/` for `lake run check` and are attached to
  each release (Zenodo) so readers can recompute; they are not committed.
- **C6. Links and dossiers.** A register link resolves through a new site route `/h/<register>` that redirects to the
  theorem's entry; the TypeScript `.tex` writer (`src/quantum/uuid/programs/2/f/b/0/0/f/c/e/index.ts`) emits these
  instead of `blob/<tag>/…#L<n>`. A dossier's register is SHA-384 of its file bytes, folded the same way.

## Left to the builder

- Module layout under `lean/Qpu/Handle/`, the exact tag byte values, and the neutral JSON shape of exported terms.
- Memoisation and memory strategy of the `handles` exe (one environment load, sequential, as the lakefile already
  requires: `Schedule.sequential_peak_le_parallel`).
- The order of migration commits, provided `lake run verify` is green at each.
- The per-Lean-case GitHub issues in `uuidna/qpu` required by #7.
