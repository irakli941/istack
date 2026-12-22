# Architecture decision records

One short file per lasting technical choice. Every decision, small or large, is also logged in [decisions.md](../decisions.md) in the order it was made. Why both exist: [0001](0001-record-decisions-twice.md).

## Index
| # | Decision | Status |
|---|---|---|
| [0001](0001-record-decisions-twice.md) | A log of every decision, and a record for each lasting one | Accepted |
| [0002](0002-one-workflow-pack-and-indexed-docs.md) | pstack is the one workflow pack; `docs/` is an indexed wiki with checks | Accepted |
| [0003](0003-guardrails-as-checks.md) | Strict linting always; a repeated correction becomes a lint rule or a test | Accepted |
| [0004](0004-checks-run-on-the-owners-mac.md) | Checks run on the owner's Mac, two at a time | Accepted |
| [0005](0005-unproven-features-ship-off.md) | Unproven features merge switched off | Accepted |
| [0006](0006-one-way-to-merge.md) | `istack merge` is the one way to `main` | Accepted |

0001 to 0006 came with istack.

## When to write one
When a choice shapes how other code is built and would be easy to undo by accident without knowing why: a new outside service, a new kind of data, a rule every feature must follow. A setting, a field name or a timeout goes in `decisions.md` only.

## How
1. Copy the template to the next number, `NNNN-short-title.md`, and add a row above.
2. Log the decision in `decisions.md` too, ending with "(ADR NNNN)".
3. When a later decision changes a record, edit it: new status, and a dated line under "Changes". One that no longer holds is marked "Replaced by NNNN" and kept.

```
# NNNN. Title in plain words

## Status
Proposed | Accepted, <date> | Replaced by NNNN.

## Context
What we faced, and what made it a choice.

## Decision
What we chose, as short statements.

## Not done, and why

## Changes
- <date>: <what is different now>.

## Consequences
What it costs, and what it makes easy or hard.
```
