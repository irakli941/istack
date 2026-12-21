---
name: start-project
description: Turn this fresh copy of istack into a real project. Use when the owner says to set up or start the project, or when CLAUDE.md still has {{BLANKS}}.
---

# Start the project

Run once, on a branch, ending in the project's first PR.

1. **Get the idea.** You need a name, what the product does and who it is for. Take them from the owner's message and the Claude project's instructions; ask one short question only for what is missing.
2. **Check the ground.** Run `istack check`: the harness passes and the unfilled checks are skipped. If `istack` isn't found but `~/.local/bin/istack` exists, its folder is missing from the `PATH`: add `export PATH="$HOME/.local/bin:$PATH"` to the owner's shell profile and ask them to start a new session. If it isn't there either, ask the owner to install it (https://github.com/irakli941/istack-cli#install) and carry on when it is there. pstack is enabled in `.claude/settings.json`; if its skills are missing in this session, ask the owner to run `claude plugin install pstack --marketplace michael-denyer/pstack-claude` and start a new session.
3. **Write the scope.** Fill `docs/product.md` with the smallest v1 that is useful, and `docs/roadmap.md`. Research the outside platforms v1 depends on, one page each in `docs/platforms/`. Run the `grilling` skill on the result and settle the questions yourself. One question is always "which hard blocks does this product need?" (real customer data, production databases, paid APIs, messages to real people); keep the answer for step 5. Then show the owner `docs/product.md` in a few plain lines and wait for their yes: it is the one approval the project starts from, and a no after the next steps would waste them.
4. **Pick the stack.** Prefer the platform's own recommended path and what has a free tier. Record it in ADR 0006, with what you turned down and why. The kit assumes no language, so nothing in it is a hint.
5. **Set up the guardrails** (ADR 0003) before any feature: the language's strictest linter with warnings as errors, type checking where there is any, a test runner, and the starting rules from the ADR, each proven on a bad and an allowed sample. Add the hard blocks from step 3 to `permissions.deny` in `.claude/settings.json` (or a `PreToolUse` hook where a pattern can't say it), beside the general ones, and record why in an ADR; "none" is recorded too. Put the commands in `harness/checks`, the formatter under `format:` with its check as `check format`, the folders people see under `screens:`, and what the tools download or build in `.gitignore`. Break one rule on purpose and watch `istack check` fail.
6. **Fill the blanks.** `grep -rnE '\{\{[A-Z_]+\}\}' . --exclude-dir=.git --exclude-dir=harness --exclude-dir=skills` lists them, and `harness/checks` has its own. Replace `README.md` with the project's own, delete `assets/` (the kit's pictures) and `.github/workflows/selftest.yml` (the kit's own public self-test; your checks run on this machine, ADR 0004), move `LICENSE` to `harness/LICENSE` (it covers the kit, not the product), remove the setup comment in `CLAUDE.md`, and add to `CLAUDE.md` any rule this product must never break. Write the first `docs/hot.md`.
7. **List what needs the owner** in `docs/owner-todo.md`: accounts and approvals first, since they take longest.
8. **Guard `main` on GitHub.** `gh api repos/{owner}/{repo}/rulesets --input .claude/skills/start-project/main-ruleset.json` makes `main` change only through a pull request, with no force push and no deletion. GitHub refuses it for a private repository on the free plan, and without `gh` there is no way to ask; then the pre-push hook is the guard (ADR 0004), so go on.
9. **Open the PR** and run the walk test from the `docs-checkup` skill, without the questions about finished work.
10. **Delete this skill's folder** in the last commit, then run `istack check --pr <n>`. From now on `istack docs` fails on any blank left behind. Merge, and build phase 1.

Done when the walk test passes, the PR is merged, `istack check` passes without this folder with no check skipped, and the owner has the to-do list.
