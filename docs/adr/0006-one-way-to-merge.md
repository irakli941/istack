# 0006. `istack merge` is the one way to `main`

## Status
Accepted, with istack.

## Context
A rule said to run the checks before a merge and paste the result into the PR. Nothing held it. A commit could be added after the checks, or nobody ran them. A branch could also pass on an old `main` and break the new one.

Teams that publish how their agents work put these steps in code and not in instructions. The list is in [istack-cli's research page](https://github.com/irakli941/istack-cli/blob/main/docs/research.md).

## Decision
- **`istack merge <n>` merges, and nothing else does.** The deny list refuses `gh pr merge` and the same call through the API.
- It merges the newest `main` into the branch, runs every check on the result and merges that commit only. Merges of one repository wait for each other, on every machine. The turn is kept in the branch `istack-ledger` on GitHub, with the files that passed.
- **Finished PRs that wait can go in together:** `istack merge <n> <n> ...` joins them in one branch, checks that once and merges it. Each is still held to its own rules, and code that is in none of them is refused.
- **The PR's own rules come first,** because they take seconds: the review is answered, a bug fix is proven, a feature has a test and was tried, a spec was grilled, a loosened check has a reason, a changed screen is shown.
- **The PR says what it is,** in a `Kind:` line: feature, fix or other. The rules for a fix and a feature follow from it, not from the words in the title. Each rule has one way out: a written reason.
- It writes what passed into the PR, so the proof is never typed by hand.
- **A review ends.** At most two rounds, and a finding can be fixed, written down for later or dismissed with a reason. Without an end, each round finds something smaller and the change grows.

- **A spec needs a counted run of the `grilling` skill that named it.** The spec's own words can't show it: "Settled while grilling" is filled in just as well without a grilling. The hooks that count skills can. A draft can be merged on its own without a run, and a spec that was past `draft` before is left alone.

## Not done, and why
- **Checks each time Claude stops.** They slow every step, and a half-done change fails them for no reason.
- **A second agent that must approve.** It costs tokens on every PR. `/code-review` is there, and the rule makes sure it was run.
- **GitHub's merge queue.** It isn't there for private repositories on the free plan.

## Consequences
- A merge takes as long as the checks, unless they already passed on exactly the same files, on any machine.
- The review is as honest as whoever writes it. istack sees that each finding has an answer, not that the answer is right. The same goes for the kind and the "Tried:" line: they turn forgetting into a false statement someone can check.
- Skills are counted on one machine. A spec grilled in the cloud or on another computer needs the line that says so.

## Changes
- 30 Dec 2026: merging works on a cloud machine, one turn for all machines, a pass counts everywhere, and several PRs can be tested and merged together.
- 29 Dec 2026: rules level 5: docs, one task per session, and a shorter way for light changes. `istack prove` looks at why the test failed.
- 23 Dec 2026: the rule for specs, with rules level 4.
