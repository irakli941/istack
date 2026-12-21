# 0004. Checks run on the owner's Mac, two at a time

## Status
Accepted, with istack.

## Context
Free GitHub Actions minutes for private repos run out, and nothing here may be billed. Several sessions build on one laptop at once. GitHub's free plan also has no branch protection for a private repo.

## Decision
- `istack check --pr <n>` runs everything a merge needs, and its summary in the PR body is the proof. What it runs is a list of plain commands in `harness/checks`, so any language fits.
- The harness is one program, [`istack`](https://github.com/irakli941/istack-cli), written in Go and installed once per machine as a single file. It depends on nothing the project chooses. `istack doctor` proves the project's guards on every check run.
- `harness/checks` names the rules level the project is checked by (`istack: 1`). A newer istack checks an older project the same way; stricter rules come only as a new level, which a project moves to in a PR of its own.
- At most two runs at a time on the Mac. A place is a local port the run holds, which the system frees when the run ends. Every project that uses the same two ports shares the limit.
- `.githooks/pre-push` refuses a push to `main`. It decides in plain `sh`, so it refuses on a machine without istack too. Only after refusing does it ask istack, when there, to log the push. Every Claude session (a hook in `.claude/settings.json`) and every `istack check` run switches it on, worktrees included.
- Where GitHub's plan allows it, a ruleset on `main` refuses the same pushes on GitHub's side. Setup tries to add it.

## Changes
- 21 Dec 2026: the harness moved out of the project. The `sh` and Perl scripts in `harness/` became the `istack` program, with the rules level in `harness/checks` and a ruleset on `main` where the plan allows one.

## Consequences
- On a free private repo GitHub itself doesn't stop a merge with failing checks. The summary in the PR shows whether the rule was followed.
- The git hook stops slips, not intent.
- A new machine needs istack installed once. Until then `istack check` is a command that isn't found, and Claude Code's formatter hook reports a blocking error after every edit, naming the missing command (Claude Code 2.1.295 or later).
- With paid or new free minutes, a workflow only has to install istack and call `istack check`.
