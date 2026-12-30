# 0004. Checks run on the owner's Mac, two at a time

## Status
Accepted, with istack.

## Context
Free GitHub Actions minutes for private repos run out, and nothing here may be billed. Several sessions build on one laptop at once. GitHub's free plan also has no branch protection for a private repo.

## Decision
- `istack check` runs everything a merge needs, and `istack merge` writes its summary into the PR as the proof (ADR 0006). What it runs is a list of plain commands in `harness/checks`, so any language fits.
- The harness is one program, [`istack`](https://github.com/irakli941/istack-cli), written in Go and installed once per machine as a single file. It depends on nothing the project chooses. `istack doctor` proves the project's guards on every check run.
- `harness/checks` names the rules level the project is checked by (`istack: 2`). A newer istack checks an older project the same way; stricter rules come only as a new level, which a project moves to in a PR of its own.
- At most two runs at a time on the Mac. A place is a local port the run holds, which the system frees when the run ends. Every project that uses the same two ports shares the limit.
- `.githooks/pre-push` refuses a push to `main`. It decides in plain `sh`, so it refuses on a machine without istack too. Only after refusing does it ask istack, when there, to log the push. Every Claude session (a hook in `.claude/settings.json`) and every `istack check` run switches it on, worktrees included.
- Where GitHub's plan allows it, a ruleset on `main` refuses the same pushes on GitHub's side. Setup tries to add it.

## Changes
- 30 Dec 2026: a ready cloud thread may merge too, with `istack merge`. A full check that passed on exactly the same files counts on every machine, so the Mac doesn't run it again (ADR 0006).
- 30 Dec 2026: a cloud thread may run the checks and build, once `harness/cloud.sh` ends with "cloud: ready". What merges was still checked on the Mac then.
- 29 Dec 2026: nothing runs on GitHub Actions, the kit's own self-test included. The owner asked for it.
- 22 Dec 2026: rules level 2. The proof is written by `istack merge` instead of pasted.
- 21 Dec 2026: the harness moved out of the project. The `sh` and Perl scripts in `harness/` became the `istack` program, with the rules level in `harness/checks` and a ruleset on `main` where the plan allows one.

## Consequences
- On a free private repo GitHub itself doesn't stop a merge with failing checks. For Claude the deny list does; someone who merges on GitHub's page can still skip them.
- The git hooks stop slips, not intent.
- A new machine needs istack installed once. Until then `istack check` is a command that isn't found, and Claude Code reports an error each time a skill runs, naming the missing command (Claude Code 2.1.295 or later). The commit hook says that nothing was formatted.
- The tests run on Linux too when a cloud thread builds. A test can fail there alone, and is slower. A fault that only a Mac shows can reach `main`.
