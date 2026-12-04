# Algebraic Handles — Plan 1: the core Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A compiled Lean tool `lake exe qpu` that computes a SHA-384 handle for every `Qpu` declaration from its kernel term (never its name), folds it to CMYK channels and the 122-qubit register, and answers any product of parameter axes as cases — with the `handles` view as its first view and an independent TypeScript recomputation in `lake run check`.

**Architecture:** A new Lean library `Handle` (outside the `Qpu` module tree, so the Gate's Mathlib-meaning rule does not apply to SHA code) holds SHA-384, the canonical Merkle encoding, the CMYK fold, the handle table and the parametric case engine. One `lean_exe qpu` loads the environment once and runs every case its axes multiply into. `scripts/handles.ts` recomputes the same handles from exported node lists with node's built-in SHA-384.

**Tech Stack:** Lean `v4.33.0`, Mathlib `v4.33.0`, Lake; Node 26 (`node:crypto`), TypeScript run with `--experimental-strip-types`.

**Spec:** `specs/2026-12-04-algebraic-handles-design.md`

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

## Global Constraints

- Hash: SHA-384, FIPS 180-4. Digest 48 bytes.
- Handles are computed in Lean only (Approach A). TypeScript only re-checks.
- Encoding drops declaration names, binder names, binder info, `mdata`, positions, docstrings, attributes, hints; keeps term structure, de Bruijn indices, levels (params by position), literals, and each `const`'s referenced **digest** plus its level instantiation (C1: Merkle DAG over subterms).
- Option B: theorem and definition digests cover type **and** value; axiom/opaque cover type only.
- Fold: digest = C ‖ M ‖ Y (three 16-byte thirds); `K = C ⊕ M ⊕ Y`; register = K stamped exactly as `Qpu.Address.stamp` stamps (122 free qubits, 6 fixed).
- Hue: `hueMilli X = ((X mod 432) * 360000) / 432` (floor, X the 128-bit channel as a natural number), printed as `<n div 1000>.<n mod 1000, 3 digits>`.
- Hexbit distribution (D5): tasks go to 16 buckets by the first hex digit of their last register (round-robin when new), buckets ordered by trinity lane, run as Lean `Task`s in one process with one shared environment on a pool sized at run time from `System.Platform.Internal.getHardwareConcurrency` and `Std.IO.Process.availableMemory` (never configured by hand; a `workers` parameter only overrides one run); output identical for any pool size.
- Shared handles allowed (D1): one register may carry several names. Different digests with the same register is a build error.
- No generated file is edited by hand; generated files come from `lake run index`.
- `lake run verify` is green at every commit. `GateBaseline` is not touched by this plan.
- Commit messages: imperative first line ≤ 72 chars, blank line, body; no co-author or generator line.
- Docs live in `specs/` (not `docs/`, which is the published VitePress site).

## Review Focus

- Universe-polymorphic constants used at different levels (`List.{0}` vs `List.{1}`) must give different term digests — test in Task 3.
- Mutual and nested inductives (e.g. a structure with a `List` of itself) must hash as one block, terminate, and be stable under declaration order — test in Task 3.
- Heavily shared terms (a DAG whose tree size is 2^20) must hash in time linear in distinct subterms, not tree size — test in Task 3.
- Nat literals above 2^64 and non-ASCII string literals must encode unambiguously (length-prefixed big-endian, UTF-8) — test in Task 3.
- The library-leaf cache must be invalidated when the Mathlib revision in `lake-manifest.json` or `lean-toolchain` changes — test in Task 4.

---

## File Structure

| File | Responsibility |
| --- | --- |
| `lean/Handle/Sha384.lean` | FIPS 180-4 SHA-384 over `ByteArray` |
| `lean/Handle/Address.lean` | the UUID fold/stamp core, moved out of `lean/tools/Address.lean` so both the renderer and handles use one definition |
| `lean/Handle/Register.lean` | CMYK channels, register, hue |
| `lean/Handle/Encode.lean` | canonical Merkle encoding of levels, terms, declarations |
| `lean/Handle/Table.lean` | handles for a selection and its closure; rows, root, trinity records; library cache |
| `lean/Handle/Case.lean` | axes, their product as cases, case handles, view registry, case cache, lanes |
| `lean/Handle/Cases.lean` | the cases this repository renders, as data (`Handle.cases`) |
| `lean/Handle/Main.lean` | `lean_exe qpu` entry: parse parameters, load env, run cases |
| `lean/HandleTest.lean` | `#guard` tests, built by default |
| `scripts/handles.ts` | independent recomputation from exported nodes |
| `specs/handle-encoding.md` | the published, language-neutral encoding spec |
| `lakefile.lean` | `lean_lib Handle`, `lean_lib HandleTest`, `lean_exe qpu`, leanfiles allow-list, index/check steps |

---

### Task 1: SHA-384 in Lean, and the `Handle` library wired into the build

**Files:**
- Create: `lean/Handle/Sha384.lean`, `lean/HandleTest.lean`
- Modify: `lakefile.lean` (add libs; extend the `leanfiles` allow-list at the `unchecked` filter, ~line 298, with `file.startsWith "lean/Handle/" || file == "lean/HandleTest.lean"`)

**Interfaces:**
- Produces: `Handle.Sha384.digest : ByteArray → ByteArray` (48 bytes); `Handle.hex : ByteArray → String` (lowercase).

- [ ] **Step 1: Write the failing tests** in `lean/HandleTest.lean` (`import Handle.Sha384`):

```lean
open Handle
#guard hex (Sha384.digest "".toUTF8) == "38b060a751ac96384cd9327eb1b1e36a21fdb71114be07434c0cc7bf63f6e1da274edebfe76f65fbd51ad2f14898b95b"
#guard hex (Sha384.digest "abc".toUTF8) == "cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7"
#guard hex (Sha384.digest "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq".toUTF8) == "3391fdddfc8dc7393707a65b1b4709397cf8b1d162af05abfe8f450de5f36bc6b0455a8520bc4e6f5fe95b1fe3c8452b"
#guard hex (Sha384.digest "abcdefghbcdefghicdefghijdefghijkefghijklfghijklmghijklmnhijklmnoijklmnopjklmnopqklmnopqrlmnopqrsmnopqrstnopqrstu".toUTF8) == "09330c33f71147e83d192fc782cd1b4753111b173b3b05d22fa08086e3b0f712fcc7c71a557e2db966c3e9fa91746039"
#guard hex (Sha384.digest (ByteArray.mk (Array.replicate 1000000 97))) == "9d0e1809716474cb086e834e310a4a1ced149e9c00f248527972cec5704c2a5b07b8b3dc38ecc4ebae97ddd87f3d8985"
```

- [ ] **Step 2: Add `lean_lib Handle where globs := #[.andSubmodules `Handle]` and `@[default_target] lean_lib HandleTest where roots := #[`HandleTest]` to `lakefile.lean`; run `lake build HandleTest`.** Expected: FAIL, unknown `Handle.Sha384.digest`.

- [ ] **Step 3: Implement `Handle.Sha384.digest` and `Handle.hex`** — standard SHA-512 compression with the SHA-384 initial values and 384-bit truncation, `UInt64` words, big-endian.

- [ ] **Step 4: Run `lake build HandleTest`.** Expected: PASS (all five `#guard`s). Then `lake run leanfiles`: `0 skipped`.

- [ ] **Step 5: Commit** — `git add lakefile.lean lean/Handle/Sha384.lean lean/HandleTest.lean && git commit -m "Add SHA-384 in Lean for algebraic handles"` (with a body).

---

### Task 2: One address core, CMYK channels, register and hue

**Files:**
- Create: `lean/Handle/Address.lean`, `lean/Handle/Register.lean`
- Modify: `lean/tools/Address.lean` (keep only rendering; `import Handle.Address`), `lean/HandleTest.lean`

**Interfaces:**
- Consumes: `Handle.Sha384.digest`, `Handle.hex`.
- Produces: `Qpu.Address.stamp : String → String` and its helpers, now in module `Handle.Address` (namespace unchanged); `structure Handle.Channels where c m y k : ByteArray` (16 bytes each); `Handle.channels : ByteArray → Channels` (48-byte digest in); `Handle.register : Channels → String` (dashed UUID); `Handle.hueMilli : ByteArray → Nat`; `Handle.hueText : ByteArray → String`.

- [ ] **Step 1: Move `OFFSET` … `uuid` from `lean/tools/Address.lean` into `lean/Handle/Address.lean` unchanged; run `lake run index` then `lake run check`.** Expected: `address-core.ts` byte-identical (check passes, no diff in `src/quantum/uuid/programs/7/b/5/e/2/f/f/f/index.ts`).

- [ ] **Step 2: Write the failing tests:**

```lean
open Handle
def d := Sha384.digest "abc".toUTF8
#guard (channels d).k == ByteArray.zipWith (· ^^^ ·) ((channels d).c) (ByteArray.zipWith (· ^^^ ·) (channels d).m (channels d).y)
-- each channel is recomputable from the other three
#guard (channels d).c == ByteArray.zipWith (· ^^^ ·) (channels d).k (ByteArray.zipWith (· ^^^ ·) (channels d).m (channels d).y)
#guard (register (channels d)).length == 36
#guard register (channels d) == Qpu.Address.stamp (hex (channels d).k)
#guard hueMilli (ByteArray.mk #[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,175]) == 359166   -- 431 → 359.166
#guard hueText (ByteArray.mk #[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,176]) == "0.000"  -- 432 → 0
```

(`ByteArray.zipWith` is a local helper defined in `Register.lean` if core lacks it.)

- [ ] **Step 3: Run `lake build HandleTest`.** Expected: FAIL, unknown `Handle.channels`.
- [ ] **Step 4: Implement `Register.lean`** per Global Constraints (fold, stamp, hue).
- [ ] **Step 5: Run `lake build HandleTest` and `lake run check`.** Expected: PASS; check clean.
- [ ] **Step 6: Commit** — "Fold handle digests into CMYK channels and registers".

---

### Task 3: Canonical Merkle encoding, and the published spec

**Files:**
- Create: `lean/Handle/Encode.lean`, `specs/handle-encoding.md`
- Modify: `lean/HandleTest.lean`

**Interfaces:**
- Consumes: `Handle.Sha384.digest`.
- Produces:
  - `abbrev Handle.Memo := Std.HashMap Lean.Name ByteArray` (a cache keyed by name; never a reference);
  - `Handle.levelDigest (params : List Lean.Name) : Lean.Level → ByteArray`;
  - `Handle.exprDigest (env : Lean.Environment) (params : List Lean.Name) : Lean.Expr → StateT Memo (Except String) ByteArray`;
  - `Handle.declDigest (env : Lean.Environment) : Lean.Name → StateT Memo (Except String) ByteArray`;
  - `Handle.Node` (one exported Merkle node: `tag : UInt8`, `fields : ByteArray`, `children : Array ByteArray`) and `Handle.nodesOf : … → Array Node` for export.

- [ ] **Step 1: Write `specs/handle-encoding.md`**: one tag byte per node kind (bvar, sort, const, app, lam, forallE, letE, lit-nat, lit-str, proj, level zero/succ/max/imax/param; decl kinds theorem/definition/axiom/opaque/inductive-block/ctor/rec/quot-builtin), integers as unsigned big-endian with a 1-byte length prefix (nat literals arbitrary length with a 4-byte length prefix), strings UTF-8 with a 4-byte length prefix, node digest = SHA-384(tag ‖ fields ‖ child digests), and five worked examples (`Nat.zero`'s block, `id`, `List.cons` at `.{0}`, a theorem `∀ n : Nat, n = n := fun n => rfl`, a 2-member mutual inductive) with their node digests, generated by Step 5 and pasted in.

- [ ] **Step 2: Write the failing tests** — each pair defined in `HandleTest.lean`, digests compared through `declDigest`:

```lean
theorem tA : ∀ n : Nat, n = n := fun n => rfl
theorem tB : ∀ k : Nat, k = k := fun k => rfl            -- other names, same algebra
/-- a docstring -/ theorem tC : ∀ n : Nat, n = n := fun n => rfl
theorem tD : ∀ n : Nat, n = n := fun n => Eq.refl n       -- other proof term
#guard digestOf ``tA == digestOf ``tB
#guard digestOf ``tA == digestOf ``tC
#guard digestOf ``tA != digestOf ``tD                      -- Option B
#guard digestOf ``List.nil != (digestOfAt ``List.nil [.succ .zero])   -- level instantiation counts
mutual
  inductive Ev : Nat → Prop | z : Ev 0 | s {n : Nat} : Od n → Ev (n+1)
  inductive Od : Nat → Prop | s {n : Nat} : Ev n → Od (n+1)
end
#guard (digestOf ``Ev).size == 48                          -- block terminates
#guard bigNatLitDigest (2^70) != bigNatLitDigest (2^70 + 1)
#guard strLitDigest "ü" != strLitDigest "u"
#guard sharedTreeDigestMs 20 < 2000                        -- 2^20 tree, linear in distinct nodes
```

(`digestOf`, `digestOfAt`, `bigNatLitDigest`, `strLitDigest`, `sharedTreeDigestMs` are small `#eval`-able helpers defined in `HandleTest.lean` over `declDigest`/`exprDigest`.)

- [ ] **Step 3: Run `lake build HandleTest`.** Expected: FAIL, unknown `Handle.declDigest`.
- [ ] **Step 4: Implement `Encode.lean`** exactly as the spec of Step 1 states; memoise per declaration (`Memo`) and per subterm within a declaration (structural cache) so shared subterms hash once.
- [ ] **Step 5: Run `lake build HandleTest`; paste the five worked-example digests into the spec.** Expected: PASS.
- [ ] **Step 6: Commit** — "Encode kernel terms as a name-free Merkle DAG".

---

### Task 4: The handle table, trinity records and the library cache

**Files:**
- Create: `lean/Handle/Table.lean`
- Modify: `lean/HandleTest.lean`

**Interfaces:**
- Consumes: `Handle.declDigest`, `Handle.channels`, `Handle.register`.
- Produces:
  - `structure Handle.Row where register : String; digest : String; kind : String; deps : Array String; names : Array String` (deps are registers);
  - `structure Handle.Trinity where referrer middle destination : String`;
  - `Handle.table (env : Lean.Environment) (roots : Array Lean.Name) : Except String (Array Row × Array Trinity × String)` — rows keyed by register (names merged for shared handles), trinity records, root register (handle of the sorted list of authored-theorem digests);
  - `Handle.checkRegisters : Array Row → Option String` — `some "two digests share register"` on a true collision;
  - `Handle.libraryCacheKey (mathlibRev toolchain : String) : String` — the register of SHA-384(rev ‖ toolchain);
  - `Handle.bucketOf (previous : Option String) (index : Nat) : Fin 16` — first hex digit of the previous register, else `index % 16`;
  - `Handle.poolSize (taskPeakBytes : Nat) : IO Nat` — `max 1 (min hardwareThreads (availableMemory / taskPeakBytes))`, `hardwareThreads` from `getHardwareConcurrency` (0 read as 1);
  - `Handle.distribute {α β} (workers : Nat) (items : Array (Fin 16 × α)) (f : α → β) : IO (Array β)` — runs the 16 buckets as `Task`s in trinity-lane order on `workers` threads, results in input order;
  - `Handle.libraryCachePath : IO System.FilePath` — `.lake/build/handles/library-<libraryCacheKey>.bin`.

- [ ] **Step 1: Write the failing tests:**

```lean
#guard (tableOf #[``tA, ``tB]).1.size == 1                       -- shared handle, one row
#guard (tableOf #[``tA, ``tB]).1[0]!.names == #["tA", "tB"]
#guard (tableOf #[``tA, ``tD]).1.size == 2
#guard checkRegisters forgedRows == some "two digests share register"   -- D1 true collision (forgedRows: two Rows, same register, different digest)
theorem useOfTB : (0 : Nat) = 0 := tB 0
theorem useOfUse : (0 : Nat) = 0 := useOfTB
#guard (trinitiesOf #[``useOfUse]).any (·.middle == registerOf ``useOfTB)
#guard bucketOf (some "c0ffee00-0000-1000-8000-000000000000") 7 == 12
#guard bucketOf none 21 == 5
#eval do assert! ((← poolSize 1) ≥ 1); assert! ((← poolSize (2^62)) == 1)   -- sized from this machine, at least 1, memory-capped
#eval do assert! ((← tableWith 1 #[``useOfUse]) == (← tableWith 10 #[``useOfUse]))   -- same table for 1 and 10 workers
#guard libraryCacheKey "rev1" "v4.33.0" != libraryCacheKey "rev2" "v4.33.0"
#guard libraryCacheKey "rev1" "v4.33.0" != libraryCacheKey "rev1" "v4.34.0"
```

- [ ] **Step 2: Run `lake build HandleTest`.** Expected: FAIL, unknown `Handle.table`.
- [ ] **Step 3: Implement `Table.lean`** — closure walk from roots in dependency layers, each layer's declarations hashed through `distribute`, library digests read from / written to `libraryCachePath`, trinity record for every (dep → decl → dependent) chain within the selection.
- [ ] **Step 4: Run `lake build HandleTest`.** Expected: PASS.
- [ ] **Step 5: Commit** — "Build the handle table with trinity records".

---

### Task 5: The parametric tool `lake exe qpu`

**Files:**
- Create: `lean/Handle/Case.lean`, `lean/Handle/Cases.lean`, `lean/Handle/Main.lean`
- Modify: `lakefile.lean` (`lean_exe qpu where root := `Handle.Main; supportInterpreter := true`), `lean/HandleTest.lean`

**Interfaces:**
- Consumes: `Handle.table`, `Handle.register`, `Handle.Sha384.digest`.
- Produces:
  - `structure Handle.Axes where select view format direction out lanes workers : List String` (`workers` empty by default: the pool is then sized by `Handle.poolSize`) (every axis open-ended; no defaults baked into the engine beyond `direction := ["write"]`, `lanes := ["3"]` when absent);
  - `structure Handle.Case where select view format direction out : String; lanes : Nat`;
  - `Handle.Axes.cases : Axes → List Case` — the cartesian product, deterministic order;
  - `Handle.laneOf (digit : Nat) : Nat` — the trinity lane of a hex digit by its digital root: `0` for 0, else the lane's least member `3`, `1` or `2`;
  - `Handle.Case.handle (c : Case) (selectionRoot toolDigest : ByteArray) : ByteArray` — SHA-384 of canonical case JSON ‖ selection root ‖ tool digest;
  - `abbrev Handle.View := Lean.Environment → Array Lean.Name → (format : String) → IO String`; `Handle.views : List (String × View)` with one entry `("handles", …)` writing `{ rows, trinities, root }` as JSON;
  - `Handle.run (env : Lean.Environment) (c : Case) : IO UInt32` — `write` renders to `out` (skips when `out ++ ".case"` holds the same case register), `check` compares with `out`, `read` parses `out` and recomputes its handles;
  - `Handle.cases : Axes` in `Cases.lean` — this repository's cases: `select := ["all"], view := ["handles"], format := ["json"], out := [".lake/build/handles.json"]`;
  - `main (args : List String) : IO UInt32` — `--<axis> v1,v2,…` repeated, or `--params <file.json>`, or no arguments = `Handle.cases`.

- [ ] **Step 1: Write the failing tests:**

```lean
#guard (Axes.cases ⟨["all"], ["handles", "x"], ["json", "tsv"], ["write"], ["-"], ["3"]⟩).length == 4   -- product
#guard (Axes.cases ⟨["a","b"], ["handles"], ["json"], ["write","check"], ["-"], ["3","5"]⟩).length == 8
#guard Case.handle c1 r t != Case.handle { c1 with format := "tsv" } r t
#guard Case.handle c1 r t == Case.handle c1 r t
#guard laneOf 0x3 == laneOf 0xc      -- 12 has digital root 3: both in the {3,6,9} lane
#guard laneOf 0x1 != laneOf 0x3
#guard laneOf 0x0 == 0               -- 0 stays 0 (hex_trinities_cover)
```

- [ ] **Step 2: Run `lake build HandleTest`.** Expected: FAIL, unknown `Handle.Axes`.
- [ ] **Step 3: Implement `Case.lean`, `Cases.lean`, `Main.lean`** — `Main` calls `Lean.initSearchPath (← Lean.findSysroot)`, `Lean.enableInitializersExecution`, `Lean.importModules #[{ module := `Qpu }] {}` once, then runs the changed cases through `Handle.distribute` (hexbit buckets by case register, trinity-lane order: digital root 0 / {3,6,9} / {1,4,7} / {2,5,8}).
- [ ] **Step 4: Run `lake build HandleTest`, then `lake exe qpu` twice.** Expected: tests PASS; first run writes `.lake/build/handles.json` with ~1,703 authored rows and prints the root register; second run prints the case as kept (`= handles json …`) and recomputes nothing.
- [ ] **Step 5: Run `lake exe qpu --select Qpu.General.Config --view handles --format json --out -`.** Expected: JSON on stdout containing a row whose `names` includes `Config.cnsa2Algorithms` once the CNSA 2.0 branch is merged, else `Config.pqcAlgorithms`.
- [ ] **Step 6: Commit** — "Add the parametric qpu tool with the handles view".

---

### Task 6: Independent TypeScript recomputation in `lake run check`

**Files:**
- Create: `scripts/handles.ts`
- Modify: `lean/Handle/Case.lean` (add view `("nodes", …)` exporting every authored declaration's `Handle.Node`s as JSON lines), `lean/Handle/Cases.lean` (add the `nodes` case to `.lake/build/handles/nodes.jsonl`), `lakefile.lean` (`check` script: after `renderHooks`, run `lake exe qpu --direction check` and `node scripts/handles.ts --check .lake/build/handles`)

**Interfaces:**
- Consumes: `handles.json` (Task 5), `nodes.jsonl` (this task), `specs/handle-encoding.md`.
- Produces: `recompute(nodes: Iterable<Node>): Map<string /*register*/, string /*digest hex*/>` exported from `scripts/handles.ts`; CLI `--check <dir>` exits 1 on any mismatch, naming the first differing register.

- [ ] **Step 1: Add the `nodes` view and case; run `lake exe qpu`.** Expected: `.lake/build/handles/nodes.jsonl` written.
- [ ] **Step 2: Run `node scripts/handles.ts --check .lake/build/handles` before implementing.** Expected: FAIL (script missing).
- [ ] **Step 3: Implement `scripts/handles.ts`** with `node:crypto` `createHash('sha384')`, the C/M/Y/K fold and the stamp exactly as the spec states; library digests taken as given leaves from `handles.json` (C5).
- [ ] **Step 4: Run the check, then corrupt one byte of one node line and run it again.** Expected: first run `ok: N registers agree`; corrupted run exits 1 naming that register. Restore the file.
- [ ] **Step 5: Run `lake run verify`.** Expected: green end to end.
- [ ] **Step 6: Commit** — "Recompute every handle outside Lean in lake run check".

---

## Later plans (each written after the previous lands)

- **Plan 2 — renderers become views:** the 16 `lean/tools/*.lean` scripts become views of `qpu`, registered in `Handle.views`, with today's outputs byte-identical first; `renderProse`/`rendered`/`gapsShards` in `lakefile.lean` give way to `Handle.cases`; per-entry output cached by register; docstrings as a separate prose input.
- **Plan 3 — references replace names and integers:** theorem index keyed by register with `names` (D1); `deps` as registers; witness fields hold the theorem itself (C4: `Config.Formula`, `Iso.Clause`, `Iso.Standard`, `AuthorClaims.theorems`); `.tex` links `/h/<register>` (C6); README counts replaced by the root register.
- **Plan 4 — the Gate by handle:** same positions, identified by handle, docstring equality dropped (C2); baseline entries keep names with registers beside (C3); the Gate becomes a target depending on `handles`.
- **Plan 5 — CMYK on the site and outside adopters:** `Css.lean` renders the four hue swatches from `hueText`; site route `/h/<register>`; `scripts/handles.ts` adopted by the MCP server and `uuidna/verify`.
- **Plan 6 — standards-complete MCP SDK (D6):** CNSA 2.0 suite only (ML-DSA-87, ML-KEM-1024, AES-256, SHA-384; LMS/XMSS for code signing); signed `handles.json` + SBOM per release; MCP authorization (OAuth 2.1, RFC 8707, RFC 9728) on the endpoint; every handle tool served as a parameterised MCP tool; code-checkable ISO/IEC 27002 and SP 800-53 controls witnessed by handle.
