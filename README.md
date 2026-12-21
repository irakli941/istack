<p align="center">
  <img src="assets/demo.gif" width="960" alt="A recorded run. The owner types two messages. Claude Code reads the kit, writes the scope, asks for one yes, then sets up the checks and builds a working bill splitter." />
</p>

<h1 align="center">istack</h1>

<p align="center">
  <b>Ship real software with Claude Code without writing code.</b><br />
  A template repository. You approve the scope, and checks you can read stand in for code review.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2f6f5e" alt="License: MIT" /></a>
  <a href="https://claude.com/product/claude-code"><img src="https://img.shields.io/badge/Claude%20Code-template-c4532d" alt="Claude Code template" /></a>
  <a href="https://github.com/michael-denyer/pstack-claude"><img src="https://img.shields.io/badge/workflow-pstack-3b4a6b" alt="Workflow: pstack" /></a>
  <a href="harness/selftest"><img src="https://img.shields.io/badge/self--test-45%20cases-2f6f5e" alt="Self-test: 45 cases" /></a>
</p>

<p align="center">
  <a href="#proof">Proof</a> ·
  <a href="#the-rules">Rules</a> ·
  <a href="#whats-inside">What's inside</a> ·
  <a href="#standing-on-shoulders">Credits</a> ·
  <a href="#tried-and-rejected">Tried and rejected</a> ·
  <a href="#quick-start">Quick start</a>
</p>

If you can't review code, you need another way to know that it works. istack gives Claude Code written rules, a memory that lives in the repository, and checks that run before every merge. You approve the scope once. After that you get plain-language updates, and a short list of the things only you can do, such as passwords and payments.

In the recording above, a fresh Claude Code session got two messages and spent six minutes working. It asked for one yes, and it ended with a working command, 28 passing tests and a decision log.

## Proof

istack comes from [piopio](https://piopioapp.com), a WhatsApp app for Shopify shops. One person set the direction and Claude Code wrote the code. piopio is deployed and tested on a development store, and has not opened to shops yet. Its repository is private, so you can't check these numbers yourself.

| piopio, 6 to 21 December 2026 | |
|---|---|
| Pull requests merged | 290 |
| Automated tests, on 17 December | 4,000 |
| Test files that check a rule against random inputs | 71 |
| End-to-end test runs on a real development store | 4 (9, 12, 15 and 16 December) |
| Architecture decisions written down | 47 |

Those numbers show volume, not quality. The better evidence is what happened to the mistakes:

| Date | What went wrong | What happened next |
|---|---|---|
| 8 Dec | A new Chrome version crashed the chat page. | A lint rule refuses the code pattern that caused it, in every file (PR 106). |
| 10 Dec | One of several paths to WhatsApp skipped a signature, so the first real message was refused. | A lint rule allows that address in one place only (PR 173). |
| 16 Dec | Six menus sent the wrong value when you chose "none". | The new lint rule found a seventh menu that nobody had noticed (PR 262). |
| 16 Dec | When 8 requests created the same record at once, 61 to 70 of 80 attempts failed. | None of 80 fail now, and a lint rule refuses the old pattern (PR 272). |
| 21 Dec | About 40 places in the docs were out of date. | A Claude session with no memory read the docs and found five contradictions. All are fixed (PR 297). |
| 21 Dec | Two sending rules in the code disagreed with the docs. | The docs review in PR 297 found them. Failing tests came first, then the fix (PR 298). |

The checks did not catch everything. The first three problems turned up only when someone used the real app, which is why "built" and "tested live" are separate words here.

## The rules

These are the ones that matter most. [`CLAUDE.md`](CLAUDE.md) has them all.

- ✅ **One yes, on the scope.** You approve what gets built, and Claude decides how. A question for every small choice would make you the bottleneck.
- ✅ **Spec first.** Each feature starts as a short page. A wrong idea costs less there than in code.
- ✅ **Question every plan.** Claude argues against its own spec before you see it, and looks up the facts instead of assuming them.
- ✅ **Built is not tested live.** "Built" means merged. "Tested live" needs a date and how it was done, and `harness/docs-lint` compares the pages that say so.
- ✅ **A mistake made twice becomes a check.** A lint rule or a test runs every time. A sentence in a document gets forgotten.
- ✅ **A strict linter and tests, always.** `harness/check` refuses to run without both.
- ✅ **Bug fixes start with a failing test.** Otherwise nobody knows whether the fix fixed anything.
- ✅ **Dangerous commands are blocked, not discouraged.** Force pushes, pushes to `main` and `rm -rf` are refused in settings.
- ✅ **The repository is the memory.** State, decisions and reasons live in `docs/`, so a new session can carry on from the files alone.
- ✅ **Unproven features ship switched off.** They merge early, and nobody meets them until a live test has passed.
- ✅ **Only your hands go on your list.** Passwords, payments and legal terms go in [`docs/owner-todo.md`](docs/owner-todo.md) with exact steps, and work continues around them.

## What's inside

| Part | Why it is here |
|---|---|
| [`start-project`](.claude/skills/start-project/SKILL.md) skill | Turns the template into your project, then deletes itself. |
| [`grilling`](.claude/skills/grilling/SKILL.md) and [`grill-me`](.claude/skills/grill-me/SKILL.md) skills | Ask the hard questions about a plan while changing it is still cheap. |
| [`docs-checkup`](.claude/skills/docs-checkup/SKILL.md) skill | Compares the docs with the code, and sends a session with no memory through them. |
| [`writing-for-agents`](.claude/skills/writing-for-agents/SKILL.md) skill | Keeps the pages that Claude follows short and unambiguous. |
| [`harness/check`](harness/check) | Runs every check before a merge, on your computer. The summary goes in the pull request. |
| [`harness/docs-lint`](harness/docs-lint) | Finds broken links, orphan pages, stale pages, and pages that disagree about a feature's status. |
| [`harness/selftest`](harness/selftest) | Tests the checks themselves on good and bad samples, so an edit can't switch one off unnoticed. |
| [`harness/format-edited`](harness/format-edited) hook | Formats each file right after Claude edits it, so spacing is never a review comment. |
| [`pre-push`](.githooks/pre-push) hook | Refuses a push to `main`. GitHub's free plan has no branch protection for private repositories. |
| [Deny list](.claude/settings.json) in settings | Blocks the dangerous commands. Setup adds blocks for your product, such as its production database. |
| [`docs/hot.md`](docs/hot.md) | Says where work stands, in under 3,000 characters. Every session loads it. |

The scripts are `sh` and Perl, which macOS already has, so they install nothing. The deny list and the hooks stop accidents. They are not a security boundary.

## Standing on shoulders

| Source | What istack took |
|---|---|
| [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan, in Michael Denyer's [port for Claude Code](https://github.com/michael-denyer/pstack-claude) | The whole workflow for planning, building and reviewing. It is installed as a plugin, not copied. |
| [mattpocock/skills](https://github.com/mattpocock/skills) | `grilling`, `grill-me` and `writing-for-agents`, copied with their MIT licence beside them. |
| Andrej Karpathy's [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | `docs/` as a wiki that Claude maintains, with an index and a log. |
| [claude-obsidian](https://github.com/AgriciDaniel/claude-obsidian) | The short "where work stands" page, a decision log that folds when it gets long, and a docs linter. |
| [icm-architect](https://github.com/RinDig/icm-architect) | The walk test, where a session with no memory answers six questions from the files alone. |
| [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | Hard blocks in settings, and a formatter that runs after each edit. |

## Tried and rejected

| Option | Why it lost |
|---|---|
| Node, TypeScript and ESLint built in | The first version had them. They are wrong for a Swift or Python project, so setup now picks the stack. |
| GitHub Actions | Free minutes for private repositories ran out. Checks run on your computer instead. The cost is that GitHub itself won't stop a bad merge. |
| claude-obsidian, installed as it is | It is a 15-skill pack for research notes, it needs Python, and it would sit beside pstack. |
| A second workflow pack, such as [gstack](https://github.com/garrytan/gstack) | Two sets of plan, review and ship steps contradict each other. |
| icm-architect's numbered stage folders | They suit repeated content work. Specs and pull requests already do that job here. |
| Rules as text only | Claude reads them, sometimes forgets them, and repeats the mistake. |

The [decision records](docs/adr/README.md) give the reasons in full.

## Quick start

You need [Claude Code](https://claude.com/product/claude-code), `git` and the [GitHub CLI](https://cli.github.com), on macOS or Linux.

1. Make your own private copy:

   ```bash
   gh repo create my-app --template irakli941/istack --private --clone
   ```

2. Open it, and accept the pstack plugin when Claude Code offers it:

   ```bash
   cd my-app && claude
   ```

3. Say what you want:

   ```
   Set up this project. It is called my-app and it ...
   ```

Claude writes a one-page scope and waits for your yes. Then it picks the stack, sets up the checks and opens the first pull request. If you use a Claude project instead of the terminal, paste [these instructions](docs/project-instructions.md) into its settings.

This is what happens to each feature after that:

```mermaid
flowchart LR
    you(["You say what you want"]) --> scope["Claude writes the scope<br/>and questions it"]
    scope --> yes{"Your yes"}
    yes --> spec["Short spec<br/>per feature"]
    spec --> build["Build on a branch"]
    build --> check{"harness/check"}
    check -- fails --> build
    check -- passes --> merge["Merge"]
    merge --> docs[("docs/<br/>state, decisions, scope")]
    docs -- "read by every session" --> spec
    merge -. "same mistake twice" .-> rule["New lint rule or test"]
    rule -.-> check
```

## Licence

[MIT](LICENSE). Another Claude Code kit, [Ilexpwh/istack](https://github.com/Ilexpwh/istack), has the same name. The two are not related.
