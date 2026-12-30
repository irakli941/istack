# {{PROJECT}}

{{ONE_LINE}}

<!-- Until this project is set up, run the `start-project` skill first. It fills the blanks and deletes this line. -->

@docs/hot.md

## Read first
`docs/hot.md`, above, is where work stands. `docs/README.md` is the index to everything we know. Every task:
1. Open `docs/README.md`, then `docs/architecture/README.md` and `docs/adr/README.md`.
2. Open the pages the index names for your task, including `docs/platforms/` for any outside platform it touches, plus every ADR in its area.
3. Search `docs/decisions.md` for your subject (`grep -rn -i <word> docs/decisions.md docs/decisions/`). It is the log, and it grows too long to read whole.

`docs/product.md` is the scope. A task outside it needs the owner's yes first.

## How we work
- **Claude builds and decides; the owner sets direction.** They don't write code or review PRs. Research, decide, log the decision with its reason in `docs/decisions.md`, and go on. Anything already in the plan needs no yes.
- **What needs the owner's hands** (passwords, codes, payments, legal terms, a phone) goes in `docs/owner-todo.md` with the exact steps. Then carry on with whatever isn't blocked. Work stops only when everything left is on that list.
- **Ask before** deleting real data or messaging real customers.
- **One task per session,** to save tokens. After its merge, a new task goes to a fresh session; `istack merge` asks for a reason when it doesn't.
- **A light change** touches only the `light:` paths in `harness/checks`, such as wording. It needs a look at the screen and `istack merge`: no spec, pstack or review.
- **Spec first.** Every feature starts with a short spec in `docs/specs/`.
- **Grill every spec, plan, roadmap or scope change** before the owner sees it: call the `grilling` skill with the file's path, which `istack merge` looks for. Play both sides, with facts from `docs/` and the official docs. Name any conflict with `docs/architecture/` or `docs/adr/`. Always ask "which hard blocks does this need?" (ADR 0003).
- **In the cloud, run `sh harness/cloud.sh` first.** Write code, and merge with `istack merge`, only when it ends with `cloud: ready`. No `istack` or `poteto-mode`, there or anywhere? Tell the owner in one line, and write no code.
- **Say exactly how far a thing got,** in the words of `docs/product.md`: planned, built, on, tested live. "Built" is never reported as "works".
- **Done means tested live:** run against the real service or device, end to end, with the date and how it was checked written down.
- **Say what a PR is:** `Kind: feature`, `Kind: fix` or `Kind: other` in its body. An honest "No test: <why>" is better than a wrong kind.
- **Try every change in the running app** before the PR's review, with the project's `verify` skill: as a person does, a web page by clicking and typing in a real browser, with test accounts and made-up data. Then where faults hide: read the browser console, leave the page open while something happens outside, and repeat it on the lowest plan and with the connection dropped. Once per PR, and again when a review fix changes what the app does. Write after "Tried:" what you did and saw. A PR that adds or changes a feature updates its page in the skill too.
- **No `verify` skill yet?** Make it with `create-verification-skill` as soon as `main` has a feature that runs, in a PR of its own, before the next feature.
- **Every PR keeps the docs true.** What the owner decides in chat goes into its page before you build on it. The PR updates its line in `docs/hot.md`, and `docs/architecture/`, `docs/product.md` and `docs/runbooks/` where it changes what they say, and adds or edits an ADR for a lasting technical choice (`docs/adr/README.md` says when). Outside research goes in `docs/research/`, a platform's rules in `docs/platforms/`.
- **Trunk-based.** Branch from `main`; merge back as soon as your own review is answered. Stacks are at most 3 PRs deep, each branch already in a PR. They merge from the bottom, each next one moved to `main` first (`gh api -X PATCH repos/{owner}/{repo}/pulls/<n> -f base=main`).
- **Save work to GitHub before you stop,** finished or not: commit it to a branch and push the branch.
- **Review before merge.** Run `/code-review` and answer each finding under "## Review" in the PR. Also ask "does this change make `docs/architecture/security.md` wrong?" and correct the page in the same PR. Fix now what loses data or money, opens a hole, or breaks the task. Write the rest down in `docs/hot.md` or a spec ("later:"), or say why not ("dismissed:"). At most two rounds: when serious findings are still left, the change is too big, so make it smaller. A hole this PR opens is fixed in this PR; one already on `main` gets a small PR of its own.
- **Merge only with `istack merge <n>`** (ADR 0006). It brings in the newest `main`, runs every check, writes the proof into the PR and merges exactly that.
- **`main` changes only through a PR.** The hooks in `.githooks/` refuse a direct push and a commit with a key in it. The deny list in `.claude/settings.json` blocks `--no-verify`, force pushes, pushes to `main`, merges outside istack and `rm -rf`. Don't look for a way round any of them (ADR 0003).
- **Checks run on the owner's Mac or a ready cloud machine,** never on GitHub Actions (ADR 0004). Full suites run only through `istack check` or `istack merge`; single test files while developing.
- **Unfinished or unproven features merge behind a flag, off** (ADR 0005).
- **Bug fixes start with a failing test.** Commit both, then `istack prove <command that runs the test>` shows that it fails on its own check without the fix. Rules that must hold for every input (money, permissions, limits, never doing a thing twice) get a property test beside the examples.
- **Strict linting, always.** The linter runs at its strictest with warnings as errors, and has this project's own rules. An exception is one line, with the reason beside it.
- **A correction made twice becomes a check, not more text:** a lint rule whose message names the cause and the fix, proven on a bad and an allowed sample, or a test (ADR 0003). A rule no check can hold, about one part of the code, goes in `.claude/rules/<part>.md` with `paths:`, so it loads only there.
- **Watch production yourself,** once something is live. After each deploy and live test, read the error tracker and the server logs, fix what is real, and close what is fixed.
- **Free tiers only.** Pick services with a free plan that can't turn into a bill. A paid plan, or a sign-up that asks for a card, goes in `docs/owner-todo.md` with the price and why.
- **The Mac's disk is tight.** Worktrees live outside the repo, in `../{{PROJECT_SLUG}}-worktrees/<name>`; remove each one right after its PR merges, with its test database, screenshots and logs. At most 3 builds at once.
- Comments say why, never what. Few of them.
- Keep it small. Prefer deleting to adding. No feature, setting or abstraction "for later".

## Talking to the owner
A few plain lines, result first, no jargon. One recommendation, not a menu. A question is one short line.

## Which skill when
pstack is the one workflow, copied into `.claude/`. A second workflow pack would contradict its plan, review and ship steps (ADR 0002).

| When | Use |
|---|---|
| Any non-trivial work: feature, bug, refactor, slow page | `poteto-mode`; it picks the playbook |
| A spec, plan, roadmap or scope change | `grilling` |
| A change to what the app does, before its review | `verify`, this project's own |
| Reviewing a diff before merge | `/code-review` |
| A change to sign-in, payments, customer data or a way in | `/security-review` on its branch before the merge, answered like `/code-review`. In a worktree, check that it names your branch: it can read the folder the session was opened in |
| Before a release | `docs-checkup`, then `maintain-verification-skill`, which tries every feature |
| Before launch | `whole-app-review`: the bugs that reviews of one change can't see |
| Before launch, or the owner asks if the app is safe | `security-check`: the whole app, not one change |
| Editing `CLAUDE.md`, a skill, or another page agents follow | `writing-for-agents` |
| The same mistake twice | `correct`, ending in a lint rule or test |

## Rules that are never broken
1. **Idempotent.** Anything that sends, charges or creates has a unique key. A retry never does it twice.
2. **Save first, process later.** Store an event from outside the moment it arrives, answer, then process it in a job.
3. **Retries with backoff.** An outside service being down delays work; it never loses it.
4. **Respect limits:** each platform's rate limits and terms, and each person's consent.
5. **Failures are visible.** Every job ends as done or failed with a reason someone can read.
6. **Validate at the edge.** Check signatures and parse outside data at the boundary; trust typed data inside.
7. **No secrets in code, docs, logs or prompts.** Environment variables only, each named in `.env.example`.

## Commands
- Merge a PR: `istack merge <n>`. Several finished ones, tested together once: `istack merge <n> <n> ...`. The checks alone: `istack check --pr <n>`.
- Docs only: `istack docs`. Guards only: `istack doctor`. Which parts are on and used: `istack parts`
- A newer istack, only when the owner asks: `istack update`, then a PR of its own.
- `istack` missing on this machine: https://github.com/irakli941/istack-cli#install
- Install: {{INSTALL_COMMAND}}
- Run it: {{RUN_COMMAND}}
- One test file: {{ONE_TEST_COMMAND}}
