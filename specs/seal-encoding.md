# Seal encoding

How a Lean kernel declaration becomes a **sealed UUID**: a 384-bit digest that depends on its algebra only, and the
**register** folded from it. `lean/Seal/Encode.lean` is the reference implementation; the `seal` door's `kernel`
mode (crypto toolbox `d/7/4/9/a/6/e/6`) is an independent second one, written from this page, that recomputes every seal from the exported nodes outside Lean.

Terms, as the Textbook uses them: the **register** is a UUID, 122 qubits at hexbit width 4; its **handle** is its first
8 hexbits; the **digest** is the witness the register names.

## 1. Principle

- A node's digest is `SHA-384(tag ‖ fields ‖ child digests)` (FIPS 180-4; the CNSA 2.0 hash, D6).
- No declaration name, binder name, binder annotation, docstring, source position or metadata enters a digest:
  they shape elaboration, not the logic.
- A constant occurrence's child is the **referenced declaration's own digest**: a reference is what it refers to.
- A declaration's digest covers its statement **and** its proof or value (Option B): two proofs of one statement are
  two seals; one statement and proof under two names is one seal (D1).
- Shared subterms are hashed once (a Merkle DAG, C1); the work is linear in distinct nodes.

## 2. Tags

| tag | kind | fields | children (in order) |
|---|---|---|---|
| `01` | `bvar` | `int(index)` (de Bruijn) | — |
| `02` | `sort` | — | level |
| `03` | `const` | — | declaration digest, then each universe level |
| `04` | `app` | — | function, argument |
| `05` | `lam` | — | binder type, body |
| `06` | `forallE` | — | binder type, body |
| `07` | `letE` | — | type, value, body |
| `08` | `litNat` | `bignat(value)` | — |
| `09` | `litStr` | `str(value)` | — |
| `0a` | `proj` | `int(field)` | structure's declaration digest, term |
| `0b` | `blockRef` | `int(member)` | each universe level |
| `10` | `levelZero` | — | — |
| `11` | `levelSucc` | — | level |
| `12` | `levelMax` | — | level, level |
| `13` | `levelIMax` | — | level, level |
| `14` | `levelParam` | `int(position)` in the declaration's parameter list | — |
| `20` | `theorem` | `int(levelParams)` | type, proof |
| `21` | `definition` | `int(levelParams)`, `safety` byte | type, value |
| `22` | `axiom` | `int(levelParams)`, `unsafe` byte | type |
| `23` | `opaque` | `int(levelParams)`, `unsafe` byte | type, value |
| `24` | `block` | `int(levelParams)`, `int(params)`, `int(types)`, `int(ctors)` per type, `unsafe` byte | each type's type, then its constructors' types, type by type |
| `25` | `inductive` | `int(member)` | block |
| `26` | `constructor` | `int(member)` | block |
| `27` | `recursor` | `int(levelParams)` | block, recursor type |
| `28` | `quot` | `int(levelParams)`, `quotKind` byte (0 type, 1 ctor, 2 lift, 3 ind) | type |

`safety` byte: `0` safe, `1` unsafe, `2` partial. `unsafe` byte: `0` safe, `1` unsafe. Metadata nodes are transparent
(the digest of what they wrap). Free variables and metavariables have no digest: a checked environment holds none; a
level metavariable takes the position one past the parameters.

## 3. Integers and strings

- `int(n)`: one length byte, then `n`'s minimal big-endian bytes; zero is the single byte `00`.
- `bignat(n)`: a 4-byte big-endian length, then `n`'s minimal big-endian bytes (literals of any size).
- `str(s)`: a 4-byte big-endian length, then the UTF-8 bytes.

## 4. Inductive blocks

A mutual block's members are its types in declaration order, then each type's constructors in order. Inside the block
(its types' and constructors' types, and a recursor's type) a member is a **block reference** by position, so a
recursive or mutual block is hashed without a cycle. A type, constructor or recursor outside the block is referred to
by its own digest, which carries the block digest and its position.

## 5. Register

The 48-byte digest is three 16-byte channels C, M, Y; `K = C ⊕ M ⊕ Y`. The register is `Qpu.Address.register` of K's
32 hex digits: the RFC 9562 variant bits `10` at digit 16, then `Qpu.Address.stamp`'s version nibble at digit 12,
leaving 32 × 4 − 2 − 4 = 122 free qubits (`textbook_coin_lean_sot`). The register is a name for lookup; the digest is
the witness (2^122 registers give about 2^61 collision work).

The **root** of a table is the register of `SHA-384` over the concatenated digests of its authored theorems, sorted by
hex. Compiler-generated lemmas (`eq_def`, `eq_unfold`, `injEq`, `inj`, `sizeOf_spec`, internal and private-detail
names) are tabled but stay out of the root: they change with the compiler, not with the author.

## 6. Published forms

| what | standard | form |
|---|---|---|
| register | RFC 9562 UUID URN | `urn:uuid:07f2fcab-ae8e-2198-a0b7-ab87282c6487` |
| digest | RFC 6920 Named Information, IANA hash name `sha-384`, RFC 4648 §5 base64url without padding | `ni:///sha-384;esGpTjERfhrDz4awIKjB4iEZjd93pSEpc9Sfq8JvYJ1cKtg66Dr-q1CsspzK68X4` |
| seal table (`seals` view) | RFC 8259 JSON | `{ root, rows: [{ uuid, handle, digest, kind, authored, deps, names }], trinities }` |
| nodes (`nodes` view) | RFC 7464 JSON text sequence | one record per node: RS (`0x1E`), a JSON object, newline |

A node record is the node's **neutral form**: `digest` and `children` (hex), `kind` (§2), and the values its fields
encode under the names §2 gives them (`index`, `value` as a decimal string for `litNat`, `field`, `member`, `position`,
`levelParams`, `safety`, `unsafe`, `quotKind`, and for a block `params`, `types` and `ctors` as an array). It carries no
tag or field bytes: an outside implementation encodes them itself from §2 and §3, so agreeing digests are two
implementations agreeing, not one copied. Every child must be a node of the stream except a declaration reference (the
first child of `const` and `proj`) to a library constant, which is taken as given.

`lake exe qpu` writes both views to `.lake/build/seals/` (`seals.json`, `nodes.json-seq`);
`seal { kernel: { seals, nodes } }`, which `lake run check` asks through the machine runner, recomputes every node, checks each row's register is the fold of
its digest, that the declaration nodes and the rows are the same set, and the root, and answers `holds: false`
with the first disagreement as `refused` (the runner then exits 1).

## 7. Worked examples

Computed by `Seal.declDigest` / `Seal.exprDigest` on Lean v4.33.0 (a core constant's seal changes only when the core
changes its statement or proof); `tA`, `Ev`/`Od` are the ones in `lean/SealTest.lean`, which pins every line below.

| declaration | digest | register |
|---|---|---|
| `Nat.zero` (constructor 1 of the `Nat` block) | `ni:///sha-384;esGpTjERfhrDz4awIKjB4iEZjd93pSEpc9Sfq8JvYJ1cKtg66Dr-q1CsspzK68X4` | `urn:uuid:07f2fcab-ae8e-2198-a0b7-ab87282c6487` |
| `Nat` (its block, through the inductive type) | `ni:///sha-384;4LZwMbUlhPggwrwIAtsGxrlJ-8BTj4KfBB2K59VMpYW_vi-PfazSbSnx0fjblZq4` | `urn:uuid:e641a47e-9b06-740a-8d2e-e7170c0239fb` |
| `id` | `ni:///sha-384;Bk3RgJlnEWt8bCFh9tacDxvrkR450u1bfQKwrzJAfCB0D3M1yCHiLp36kXuRk4hP` | `urn:uuid:69a933ab-6894-1e1e-9c94-00b555056860` |
| `List.cons.{0}` (a `const` node at level 0) | `ni:///sha-384;fzdTIEJmMdgmBldsj85t9DTH64nGB6_XV3UXMuSzaKfNZhlzPmaX4Rylm88i0Mn2` | `urn:uuid:8696a1da-ba07-39ee-add6-db9149adcca5` |
| `tA : ∀ n : Nat, n = n := fun n => rfl` | `ni:///sha-384;lgfH00Q-lle2BaZQsg3maeiTW_cMgXDhPyFAHmyPgl80aohNsGC2E8avHAarp64I` | `urn:uuid:4afe1469-f8df-80a5-8f8b-fa487525ca3e` |
| `Ev` (type 0 of the mutual block `Ev`/`Od`) | `ni:///sha-384;TJUPbucuy3kc1DhYxjxLqx2gAx9zRzrNofrLNbn6OJXuQgnCc4kh7ItLAXm7_aPc` | `urn:uuid:bf7705b3-e7e0-2058-b665-f214c43bd0e2` |
| `Od` (type 1 of the same block) | `ni:///sha-384;PtchsdeIVVdMuNXsFZhoVccVKV214bVVxfuTt9CiXghxxWgGoJY0z8jcuebqMhXX` | `urn:uuid:880760ea-c2ff-14cd-819f-ffbd2f08238a` |

`tA`'s seal is the same under any name, binder names, binder annotations or docstring, and differs for the proof
`fun n => Eq.refl n` (`lean/SealTest.lean`).
