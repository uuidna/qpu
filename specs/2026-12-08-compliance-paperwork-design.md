# Compliance paperwork — design

Status: design · 2026-12-08 · not built. Shown to the owner with the four proposals below; the owner answered "next", which this document reads as going ahead with them. The reading is the author's.

## Intent, in the owner's words

- 2026-12-07: "imagine the compliance also as papaerwork so design everything via schema.org so it may be used from any perspective of compliance to catch the grants"
- 2026-12-07: "use google quantum ai challenges in fact"
- 2026-12-08: "this is mandatory iso compliance and is gated as such in detail to catch all grants and claim all claimable by novelty disclosure"
- 2026-12-08: "the code is the paperwork as the paperwork comes via code only and is only approved by the operator"
- 2026-12-08, on where the records live: "C, Payload collection"

Read together, as this document takes them: every document a grant asks for is a record. Code computes each record, Payload holds it, the operator alone approves it, and a gate refuses when a grant's paperwork is incomplete.

## What exists today, as read on 2026-12-08

| thing | where | state |
|---|---|---|
| competitions | table `COMPETITIONS`, door `compete` | 40 rows (5 open, 12 rolling, 12 closed, 11 unknown); 107 `requires` entries, each `{ rule, needs, act }` |
| the Kaggle competition of Google Quantum AI | 8 lead rows, `kaggle-google-quantum-ai-*` | read rendered in a browser, not sealed; not a `COMPETITIONS` row yet; entry deadline 2027-01-13 |
| a Google Quantum AI challenge module | `programs/gqai`, table `GQAI_CHALLENGES`, in the tree since pull request 108 | names three benchmarks of the same competition, each `unverified`; it differs from the competition's pages as read, and names no source (lead `gqai-challenge-matrix-differs-from-the-kaggle-page`). Found after this document was first written |
| the kickmix format | `quantumlib/Qualtran`, `docs/kickmix` | three documents read through the runner and sealed (lead `kickmix-format-read-in-the-qualtran-documents`); no qpu door reads kickmix text |
| schema.org JSON-LD | door `jsonld` | answers a block, a page or an offer; nothing for a grant |
| the ISO gate | rule `iso`, rule `gated`, tables `ISO_OWED`, `ISO_OPEN_DEFINITIONS` | 30 gates, each decided by a kernel theorem and auditing a registered standard; 5 standards owed |
| novelties | `NOVELTIES`, theorem `textbook_novelty_claimed`, `lean/dossiers` | one novelty, with its prior-art dossier |
| the Payload app | repository `uuidna/uuidna`, folder `web/` (Payload 4.0.0-beta.11, D1, multi-tenant) | collections of the ecommerce template plus `tenants`; roles `admin` and `customer` |
| documents stated by code and held by Payload | `web/src/utilities/seedHold.ts`, `POST /api/seed/hold` | a request signed with `PAYLOAD_SECRET` holds one document: found and agreeing it is left, else created or updated |
| a Payload host named in qpu's tree | leads `payload-cms-host`, `rbac-payload-mcp` | none is named: the tree reads no record back from Payload today |

schema.org, read through the runner and sealed (20 pages; the lead `schema-org-read-for-a-grant-a-certification-and-a-permit-no-requirement-type-read` holds the first twelve):

- `Grant`, `MonetaryGrant` (`funder`, `sponsor`, `fundedItem`, `amount`), `FundingAgency`, `FundingScheme`.
- `Certification` (`about`, `issuedBy`, `validFrom`, `expires`, `auditDate`, `certificationIdentification`, `certificationStatus`), `DeclarationOfConformity`, `Permit`, `Credential`.
- `Claim`, `Statement`, `DigitalDocument`, `TextDigitalDocument`, `DefinedTerm`.
- The full list names 1484 types. None is a general type for a requirement of eligibility; `OccupationalExperienceRequirements` is about employment.

## Goals

1. One record per document a grant asks for, typed by a schema.org type whose page was read.
2. A record is created and changed by code only. No person and no agent writes one by hand.
3. Only the operator approves a record, and an approval is tied to the exact content approved.
4. A gate refuses when an open grant has a requirement with no document.
5. A claim of novelty enters the paperwork only from the novelty register, with its dossier.

## Non-goals

- Entering any competition, accepting any rules, signing or submitting anything. Those are the operator's acts.
- Storing personal data. No nationality, tax number, birth date, address or signed form enters the tree or the collection.
- Naming an ISO clause that requires a given document. None was read; the gate is registered as the other 30 are, and the clause is added when it is read at its source.
- Changing qpu's licence. The adapter decision (Apache 2.0 for adapters only) stands apart.

## Anti-goals

- A record that says a document exists when only its description does.
- An approval that survives a change of the content it approved.
- A claim of novelty, conformity or eligibility that no verdict of the tree backs.

## Approaches considered

- **A. One door, computed on every run.** `jsonld` answers the paperwork and a rule checks it. No new store; approval would reuse rule waivers. Smallest, and the code stays the only source.
- **B. Paperwork as leads.** Each document a lead the operator closes. Cheapest, but a lead is a task, not a document.
- **C. A Payload collection.** One record per document, approved in Payload's admin. Strongest approval trail; heaviest; needs the tree to read Payload.

The owner picked **C** on 2026-12-08. The design keeps A's computing: code computes each document exactly as A would, and C adds where it is held and approved.

## The design

### 1. What a record is

Collection `paperwork`, in the Payload app (`uuidna/uuidna`, `web/`), added through `web/src/plugins/extensions.ts` as the installation's other additions are, under the multi-tenant plugin.

A grant has one record for the grant itself and one record for each entry of its `requires`. The rule a document answers is carried inside that document's body, not as a record of its own.

| field | type | written by | meaning |
|---|---|---|---|
| `grant` | text, indexed | code | the id of the `COMPETITIONS` row |
| `requirement` | text | code | the rule the document answers, as the row's `requires` states it |
| `kind` | select | code | the schema.org type the document is framed as (table below) |
| `producer` | select: `computed`, `operator` | code | who makes the document itself |
| `body` | json | code | the JSON-LD of the document, or for an operator's document only what is asked |
| `address` | text, unique, indexed | code | the content address of `body`, from the `seal` door |
| `source` | text | code | the commit and the receipt the body was computed at |
| `approval.status` | select: `pending`, `approved`, `refused` | operator | the operator's decision |
| `approval.address` | text, read-only | hook | the `address` that was approved |
| `approval.by`, `approval.at` | user, date, read-only | hook | who approved and when |
| `approval.note` | textarea | operator | the operator's words |

How each kind of document is framed. The pairing is this design's reading of the pages, not something a page states:

| a grant asks for | schema.org type | producer |
|---|---|---|
| the grant itself, its funder and amount | `MonetaryGrant`, with `funder` | computed, from the `COMPETITIONS` row |
| a rule of the grant, inside the body of the document that answers it | `DefinedTerm` | computed, from `requires` |
| the licence of the submission | `TextDigitalDocument` with `license` | computed, from the `LICENSE` table or the adapter's own licence |
| reproducible code, its environment and method | `TextDigitalDocument` | computed, from the commit, the lock file and the Lean prose |
| a claim of novelty | `Claim` | computed, from `NOVELTIES` and its dossier only |
| conformity to a standard | `Certification`, `issuedBy` naming who decided | computed, from the `iso` rule's receipt |
| eligibility, a signed acceptance, a tax form, a licence grant by signature | `Certification` naming only what is asked | operator |

`DeclarationOfConformity` is not used: its page says it is issued by a manufacturer about a product, which is not what the `iso` rule's receipt is.

### 2. Who may do what

- **Create, and change anything but the approval:** no user, through REST, GraphQL or MCP. Only the seed door, which already trusts a request signed with `PAYLOAD_SECRET` and writes with the local API.
- **Approve or refuse:** a user with the role `admin`. This document reads "the operator" as that role, since the app's users have only `admin` and `customer`. Field access lets an admin change `approval.status` and `approval.note` and nothing else.
- **Delete:** no one. A document that changes gets a new address; the record is updated and the approval reset.
- **Read:** an admin, and the tenant's own users.

Two hooks on the collection:

- *before change, from the seed door* (a write with no user): when `address` changes, `approval.status` returns to `pending` and `approval.address` is cleared.
- *before change, from an admin* (a write that carries its user): an approval is stored with the record's current `address`, the user and the time. A request that changes any other field is refused.

### 3. How a record comes from code

- qpu gains a paperwork phase on the `compete` door: for a `COMPETITIONS` row it answers the documents above, each with its `kind`, `producer`, `body` and `address`. Pure, the same at every host.
- The answers are exported as one more seed wave of `@uuidna/qpu`, beside the page waves. The app's seed script holds each through `holdDocument`, found by `grant` and `requirement` and agreeing when `address` is equal: a record found with the same `address` is left; otherwise it is created or updated, and hook 1 resets its approval.
- An operator's document carries no personal data. Its body says what the rules ask and that the act is the operator's. Approving it records that the operator has done it; the signed form itself never enters Payload or the tree.

### 4. How the tree reads Payload back

The tree holds no approval by hand. A door asks the app for the collection through the runner, one sealed answer, and writes a generated table of `{ grant, requirement, address, approval.status, approval.address }`.

Three things this needs, none of which exists yet:

- The Payload host named in the tree. The open lead `payload-cms-host` records that none is.
- The route. The app's `/api/mcp` serves qpu's own tools through the package transport, so whether Payload's document doors are reachable there was not established. Payload's own REST route for a collection is the route this design assumes until that is read.
- A key. The operator creates an API key for a user that can only read `paperwork` and places it where the runner reads host keys. No agent creates or handles it.

### 5. The gates

- **Complete (pre-commit and pre-push), rule `papered`.** For every `COMPETITIONS` row whose entry is open or rolling: each `requires` entry has exactly one document, and each document has a kind and a producer. Decided by a kernel theorem that the requirements number the computed documents plus the operator's documents, in the form of `textbook_novelty_claimed`. Registered with the 30 gates, auditing the registered standard `schema-org`.
- **Current (pre-push).** A record's `address` in the read-back table equals the address the door computes now. A stale record refuses the push and names the seed wave to run.
- **Enterable (the door's answer, not a commit gate).** `compete { paperwork }` answers `enterable: true` for a grant only when every one of its records is approved at its current address and its entry deadline has not passed. Nothing enters a competition on this answer; it tells the operator the paperwork is whole.

An approval is never a condition of a commit: the operator approves after the code lands, not before.

### 6. Claims by novelty disclosure

A `Claim` record is computed for a grant only from a row of `NOVELTIES` that carries its prior-art dossier. Today that is one row. No record states that a Clay problem is solved or that NIST or CERN verified a theorem; the tree's own verdicts decide what a record may say, as they do for the release gate.

## Order of work, and what it waits on

1. The Kaggle competition becomes a `COMPETITIONS` row with its `requires`, from the leads. Its text was read in a browser and is not sealed; the row says so. `GQAI_CHALLENGES` states the same competition differently; whether its rows are rewritten from the pages is the owner's decision and is not part of this step.
2. qpu: the paperwork phase of `compete`, the kernel theorem, the rule `papered`. No Payload needed.
3. `uuidna/uuidna`, `web/`: the collection, its access and hooks, the seed wave. Coordinated by a GitHub issue, opened by a lead with its `run`. Pull request 185, which lets a lead keep its `run`, landed on main on 2026-12-08; this branch has not merged main since.
4. qpu: the Payload host named, the read-back door, the gate *current*, the answer *enterable*.

Steps 1 and 2 give a working, gated result on their own. Steps 3 and 4 add Payload.

## For the owner to decide

1. **The operator's role.** `admin` of the Payload app, as written above, or a new role for the operator alone?
2. **The first grant.** The Kaggle competition, entry deadline 2027-01-13. Who enters is not decided (lead `not-decided-who-enters-the-kaggle-competition`).
3. **Signed forms.** Proposed: never stored; only the operator's approval that the act was done.
4. **The registered standard the gate audits.** Proposed: `schema-org`. An ISO standard is added when a clause is read at its source.

## Calls made in this document, for review

- The record's field names and the pairing of documents to schema.org types.
- `DeclarationOfConformity` left out.
- Approval is not a commit gate.
- Payload's API is taken from the app's own collections and hooks as they stand; each call is checked against Payload 4's documentation when the plan is written.
- Which tenant holds the records is left to the builder: the tenant that holds the qpu pages today.
- The read-back route is assumed, not read (section 4).
- No reviewer other than its author read this document.
