# 0004. Checks run on the owner's Mac, two at a time

## Status
Accepted, with istack.

## Context
Free GitHub Actions minutes for private repos run out, and nothing here may be billed. Several sessions build on one laptop at once. GitHub's free plan also has no branch protection for a private repo.

## Decision
- `harness/check --pr <n>` runs everything a merge needs, and its summary in the PR body is the proof. What it runs is a list of plain commands in `harness/checks`, so any language fits.
- The harness is written in `sh` and Perl because both are already on macOS, and on Linux wherever git is. It installs nothing and depends on nothing the project chooses. `harness/selftest` proves its guards.
- At most two runs at a time on the Mac. A place is a local port the run holds, which the system frees when the run ends. Every project that uses the same two ports shares the limit.
- `.githooks/pre-push` refuses a push to `main`. Every Claude session (a hook in `.claude/settings.json`) and every `harness/check` run switches it on, worktrees included.

## Consequences
- GitHub itself doesn't stop a merge with failing checks. The summary in the PR shows whether the rule was followed.
- The git hook stops slips, not intent.
- With paid or new free minutes, a workflow only has to call `harness/check`.
