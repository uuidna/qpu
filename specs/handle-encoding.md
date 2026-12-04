# Handle encoding

How a Lean kernel declaration becomes a 384-bit digest that depends on its algebra only. `lean/Handle/Encode.lean` is
the reference implementation; anyone can recompute a handle from this page and the exported nodes, outside Lean.

## 1. Principle

- A node's digest is `SHA-384(tag ‖ fields ‖ child digests)` (FIPS 180-4; the CNSA 2.0 hash, D6).
- No declaration name, binder name, docstring, source position or metadata enters a digest.
- A constant occurrence's child is the **referenced declaration's own digest**: a reference is what it refers to.
- A declaration's digest covers its statement **and** its proof or value (Option B): two proofs of one statement are
  two handles; one statement and proof under two names is one handle (D1).
- Shared subterms are hashed once (a Merkle DAG, C1); the work is linear in distinct nodes.

## 2. Tags

| tag | node | fields | children (in order) |
|---|---|---|---|
| `01` | bound variable | `int(index)` (de Bruijn) | — |
| `02` | sort | — | level |
| `03` | constant | — | declaration digest, then each universe level |
| `04` | application | — | function, argument |
| `05` | lambda | binder byte | binder type, body |
| `06` | pi (∀) | binder byte | binder type, body |
| `07` | let | — | type, value, body |
| `08` | nat literal | `bignat(n)` | — |
| `09` | string literal | `str(s)` | — |
| `0a` | projection | `int(field index)` | structure's declaration digest, term |
| `0b` | block reference | `int(member position)` | each universe level |
| `10` | level zero | — | — |
| `11` | level succ | — | level |
| `12` | level max | — | level, level |
| `13` | level imax | — | level, level |
| `14` | level parameter | `int(position in the declaration's parameter list)` | — |
| `20` | theorem | `int(level-param count)` | type, proof |
| `21` | definition | `int(level-param count)`, safety byte (0 safe, 1 otherwise) | type, value |
| `22` | axiom | `int(level-param count)`, unsafe byte | type |
| `23` | opaque | `int(level-param count)` | type, value |
| `24` | inductive block | `int(level params)`, `int(params)`, `int(types)`, `int(ctors)` per type | each type's type, then its constructors' types, type by type |
| `25` | inductive type | `int(member position)` | block |
| `26` | constructor | `int(member position)` | block |
| `27` | recursor | `int(level-param count)` | block, recursor type |
| `28` | quotient builtin | `int(level-param count)`, kind byte (0 type, 1 ctor, 2 lift, 3 ind) | type |

Binder byte: `0` default, `1` implicit, `2` strict implicit, `3` instance implicit. Metadata nodes are transparent (the
digest of what they wrap). Free variables and metavariables have no digest: a checked environment holds none.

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

The 48-byte digest is three 16-byte channels C, M, Y; `K = C ⊕ M ⊕ Y`; the register is K's 32 hex digits stamped by
`Qpu.Address.stamp` (an ISO/IEC 9834-8 UUID, 122 free qubits). The register is a name for lookup; the digest is the
witness (2^122 registers give about 2^61 collision work).

## 6. Worked examples

Computed by `Handle.declDigest` / `Handle.exprDigest` on Lean v4.33.0 (a core constant's digest changes only when the
core changes its statement or proof); `Ev`/`Od` and the theorem are the ones in `lean/HandleTest.lean`. Digests in hex:

- `Nat.zero` (constructor 1 of the `Nat` block): `2db37b42cb51213d6eaceb163081354b512297ad379827f30e1d9f35f64f435ae9933ceb6a1120023ee0d5d8736aefd4` — register `9502d004-96d8-36cc-5e51-a1fbb5a499c5`
- `Nat` (its block, through the inductive type): `b901f922253e4a24ebb16702fb48558a20a14a9f78daf3a6cdb6dbd7fede3e3b767cb7d70cffde06a61c55dddab7a433` — register `efdc046a-511b-3784-801b-e908df21cf82`
- `id`: `c2a6f29f8e6957ea1bdee03881f41eff8e867f597521a8da9b06503acc1a17ad944df555611db93518365cc80fc7f854` — register `d86d7893-9a55-6605-98ee-ecca4229f106`
- `List.cons.{0}` (a constant node at level 0): `d23a59c82322cd843d8e5bd50b6854cb9ea1ec8d436c84dbb039e363e937ed5e4e2ab8b455a04e34a0ab7f454f302829` — register `02b10df1-35ee-576b-2d1c-c7f3ad6f91bc`
- theorem `∀ n : Nat, n = n := fun n => rfl`: `f8d8fef418a75eea966cde7bc09f87a90829e53bb64a4fe662cb11daf28f5ac0dd5d272203d99a9960a8970ae0b34f70` — register `2dac3ced-ad34-5b95-940f-58abd2a39219`
- `Ev` (type 0 of the mutual block `Ev`/`Od`): `6097f87ca6be24dfef28bfce42041f5eb9ccf62e145b6953e5520a5f0836af5bb3ce4f158c05746be118976edba40179` — register `6a954147-3ee0-49e7-eb62-22ff9196b17c`
- `Od` (type 1 of the same block): `8da09ba0b4692853a0988f8f4edc1334e13cba5468e7393d16f06e6eebad35f7991e76f684d259cec332834b15fec3e7` — register `f5825702-585c-78a0-755a-62aab08fe524`

The theorem's digest is the same under any name, binder names or docstring, and differs for the proof `fun n => Eq.refl n`
(`lean/HandleTest.lean`). Timing on the machine that generated this page: 2^20 shared tree: 234 ms; List.foldl_cons with all its dependencies: 449 ms.
