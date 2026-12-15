# Receipts and the commit clock

A proposal for the owner. Nothing here is applied. The release gate is not
weakened by any option below: what changes is what the gate hashes, or how
one field is derived, never the conditions it checks.

## The symptom, measured

Three commits on claude/lean-derived-figures-f790d1, each timed by the door:

| attempt | outcome | ms |
| --- | --- | --- |
| first | refused on the message format | 246011 |
| second | refused on the message format | 399016 |
| third | committed as ca3dc0af4 | 367546 |

Every one ran the full next pass inside the commit: generators, typecheck,
dead-code and the whole test suite.

## The mechanism

WORKFLOW_RULES in src/quantum/uuid/programs/f/1/d/1/3/a/e/6/index.ts:449
states the green rule:

    { rule: 'green', theorem: 'textbook_commit_green', standard: ISO.iso29119_3,
      repair: 'next', appliesTo: ['pre-commit', 'pre-push', 'ci', 'pre-deploy'] }

On pre-commit, green with no receipt does not refuse. It repairs, and the
repair is the next action. That is the cost.

## Why no receipt is ever found

The generated receipts carry a wall-clock stamp. Immediately after the door
committed them, the same files were dirty again, and the only changes were:

    -| issued | 2026-12-13T14:07:54.526Z |
    +| issued | 2026-12-13T14:17:34.153Z |
    -| hardware | 95f1a5b3-7a96-52ea-9825-2a51795a7428 |
    +| hardware | 0abd0b20-1f6e-1e56-aa46-e85c270337fb |

The hardware address is derived from that stamp, so one clock reading moves
two fields. A receipt keyed to the tree cannot match the tree it was taken
from, because generating it changes the tree.

Tested directly: a full next ran to completion, 138 green and 0 red, and the
commit begun immediately after still reported

    refused: green unknown (no receipt)

so the cost cannot be paid in advance. The fast and offline flags are not
the reason: they skip nine steps, but the stamp moves either way.

## The second consequence

The tree cannot be clean after a door commit. The commit re-imprints the
receipts, dirtying the files it has just written. Committing that churn
produces identical fresh churn: ca3dc0af4 did exactly that. Any gate or
session waiting for a clean tree on this branch waits for a state the
commit itself removes.

## Options

1. Exclude the telemetry block from what the green receipt covers. The
   narrowest change: the gate keeps its hold over sources and over
   generated content and stops hashing the clock. Supporting reading:
   textbook_physical_evidence requires a device to be identified and read,
   and names no time in its predicate.

2. Derive issued from the content or the commit rather than the clock, for
   instance from the build receipt sha256 carried beside it. The receipt
   becomes reproducible: issued stops measuring when and starts addressing
   what. A larger change, and it alters the meaning of a published field.

3. Change nothing and accept the cost. No gate is touched, every commit
   pays about five minutes, and the tree never cleans.

## The question this turns on

Is issued meant as evidence of when the build happened, or as an address of
which build it is? If the first, option 1 keeps it and stops hashing it. If
the second, option 2 makes it honest. This file asserts neither.
