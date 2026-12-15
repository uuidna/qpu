# AI Agent

Skills: `.agents/skills/`, written by `textbook { scripts: { skills: true } }` over MCP tools/call.

## Work through GitHub issues

GitHub is the memory and Cloudflare the manifestation. Every agent and team takes work from the issues of uuidna/qpu, so all work is shared:

- Each lead still owed is an issue labelled `lead`, opened, rewritten, reopened and closed by the `github` workflow (`runGithub` in `src/quantum/uuid/programs/7/b/0/4/c/3/6/8`). Read the issue before starting, and name it in every commit and pull request (`Closes #N` or `Part of #N`).
- Anything found outside the issue in hand is recorded as a lead, never kept in a session: the workflow opens its issue for whoever takes it.
- An agent runs no gh write itself. A tag, release, issue, label, comment, security alert or workflow run is a lead with `run: { tool: 'gh', arguments: { args, unless } }`; the workflow runs it once the lead has landed on main. Merges stay with land, secrets and deleting the repository are refused by code (`ghOperations`).

## Architecture doctrine

Author rules every agent (any model) obeys here. The theorem-backed form of each lands as a toolbox direction or a `lead`; until then these are the binding prose.

### Truth and meaning

- Lean and the kernel hold all truth and all compute. TypeScript, Python and every other language are thin adapters: they emit Lean, call the kernel over MCP, and shape receipts — they carry no result of their own.
- The meaning layer lives in Lean's inline docstrings and each theorem's frontmatter (textbook name + `#print axioms` map + metadata). The model only emits that prose; it holds no meaning. This is the theorem↔axiom mapping of the meaning.
- Every value is backed by a kernel theorem (`decide` / `decide +kernel` only — `#guard`, runners and `native_decide` do not count) or a live-connector probe; otherwise it is attributed to its source, never asserted.
- Do not debate the meaning or phrasing of the author's claims in chat: attribute them to the author and report the repos' own true / false / null verdicts.

### Lean port

- Port natively as theorems, not caps: a large vector is chained per-step theorems plus a proven fold lemma; a cap is never a reason to skip.
- No typed or pasted constants (curve params, IVs, round keys): use an existing theorem or derive from the defining formula, else record a lead.
- Lean names are textbook paths — no `Qpu` prefix, no duplicates; a purge recycles into leads and issues, it never drops a decidable, deciding or API-verifiable fact.
- Lean is verified online; skipped online verification is a violation. Each pass does all doable work and asks every public API; only duplicate names are removed.
- Pinned Lean deps (Curve25519Dalek, Aeneas) are port sources and kernel checks: use their theorems, keep no index, consolidate into existing files.

### Vectors

- One NIST-vector catalogue, in qpu; the repo stays slim — datasets are not vendored. The MCP `vectors` tool fetches pinned `usnistgov/ACVP-Server` raw, content-addressed and verified by sha256 + byte length (proven identical to the vendored copy).
- Each theorem is a Payload product (its Lean in metadata); each ACVP vector is a variant (its params); a test group is a product that processes its case-variants. File→theorem links live in Lean as double-backtick names.
- Address each job by its own UUID (122 qubits): one task per core, no nibble buckets, no sequential brute runs. Heaviest cases are clusters of cheap primitives already fast in the kernel; the lever is not oversubscribing, not an in-kernel precompute table (measured slower).

### Release and working rules

- Always consult README.md first when fixing or improving QPU: README.md is the kernel-derived TODO ledger (including the namespace and module pivot table `namespace | theorems | own | unrecognised | candidate | unsearched | with examples`, the `verified through` NIST/CERN/OpenAlex/Mathlib coverage table, and open ISO standards).
- Keep the factoring + Clay releasable gate on qpu releases; never weaken it.
- Always improve self (uuidna/qpu) first before contributing upstream: pass QPU's own CNSA 2.0, QEC fallback, strict shadcn, typecheck, and pre-commit gates with zero open vulnerabilities and zero self-gaps before opening or dispatching external PRs or issues.
- Learn from every target repository and improve both ways: harvest reviewer feedback, security patterns, signing rules, and runtime idioms from upstream targets back into uuidna/qpu first, then contribute QPU's proven theorems, CNSA 2.0 hardening, and patches upstream.
- Follow the strict 4-stage CNSA 2.0 contribution pipeline (**scan -> follow -> self-patch -> patch-upstream**) across `uuidna/qpu`, `github`, `quantumlib`, and `leanprover` (`catalogUpstreamEcosystem`, `planCnsaContributionCycle`); earn institutional grants and adoption (`catalogInstitutionalGrants`) through verifiable post-quantum security and runtime efficiency contributions.
- Providers have limits agents abuse: no polling loops, no second fetchers; lean on the sealed host-lane runner.
- List the open PRs touching a module before building in it; retire only what git holds.
- Commits carry no `Co-Authored-By` trailer; pull requests carry no generated-by line.
- Push is the hook chain's step after deploy, never by hand; `--no-verify` is never used.
- One licence, stated the same way everywhere it is stated — CC BY-NC-ND 4.0 plus a commercial licence for partners; third-party licences are kept; `verify:licence` gates it.
- Every repo is served by the Payload SDK (Next.js).
- **Payload does all via hooks** (author, 2026-12-11, in each repo that uses Payload or serves MCP to Payload): "let payload do all via hooks to meet the standards as https://payloadcms.com/docs/getting-started/what-is-payload intoduction explains and links to all needed to achieve any goal is a rule to strictly follow via llm mcp wired to payload itself" — "so every widget is served from payload itself".

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
