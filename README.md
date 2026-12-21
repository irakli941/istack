<picture>
  <source media="(max-width: 640px)" srcset="assets/hero-phone.svg" />
  <img src="assets/hero.svg" width="100%" alt="istack: a stack of three bricks named CLAUDE.md, docs/ and harness/. You ask for a bill splitter, Claude asks for one yes on the scope, and a brick named 'your app' is lowered onto the stack. The checks pass, the work is merged and docs/ gets a note. Then a bug that has been here before dives at the app, bounces off the checks, and is turned into one more rule." />
</picture>

<h1 align="center">istack</h1>

<p align="center">
  <b>Claude writes the code. The repo keeps it honest.</b><br />
  A GitHub template for <a href="https://claude.com/product/claude-code">Claude Code</a> projects that have to last longer than a weekend.
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#once-is-a-fix-twice-is-a-rule">The idea</a> ·
  <a href="#whats-in-the-box">What's in the box</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="#standing-on-shoulders">Credits</a>
</p>

<p align="center">
  <a href="https://github.com/irakli941/istack/actions/workflows/selftest.yml"><img src="https://github.com/irakli941/istack/actions/workflows/selftest.yml/badge.svg" alt="Self-test" /></a>
  <a href="https://claude.com/product/claude-code"><img src="https://img.shields.io/badge/Claude%20Code-template-F0441E" alt="Claude Code template" /></a>
  <a href="https://github.com/michael-denyer/pstack-claude"><img src="https://img.shields.io/badge/workflow-pstack-5B9BFF" alt="Workflow: pstack" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-35D58A" alt="License: MIT" /></a>
</p>

**Day one with Claude Code is easy. istack is for day thirty.**

By then the project is bigger than one conversation, and the same three things go wrong:

- Claude starts a session with no idea what you decided last week.
- "Done" turns out to mean written, not working.
- The mistake you corrected on Monday is back on Thursday.

You can catch all three by reading every diff. istack makes the repo catch them instead. It is a starting repo with three things already in place under your app:

- **Memory.** `docs/` holds what is being built, what was decided and why. Every session starts from it, so you never explain your project twice.
- **Proof.** Before anything merges, one command runs the linter, the tests and a docs check, and its result goes in the pull request. "Done" has to pass it.
- **Rules with teeth.** `CLAUDE.md` is one short page of rules. Break one twice and it becomes a lint rule or a test, so the third time is refused by a machine and not caught by you.

Your part is small: say what you want, approve one page of scope, and do the few things only you can, like passwords and payments. No language is built in. Claude picks the stack at setup.

## Quick start

<picture>
  <source media="(max-width: 640px)" srcset="assets/quickstart-phone.svg" />
  <img src="assets/quickstart.svg" width="100%" alt="Quick start in three steps. One: gh repo create my-app --template irakli941/istack --private --clone. Two: install the pstack plugin. Three: start claude in the folder and tell it to set up the project. The three bricks of the kit drop into place, and a dashed space for your app waits on top for your yes." />
</picture>

You need [Claude Code](https://claude.com/product/claude-code), `git` and the [GitHub CLI](https://cli.github.com), on macOS or Linux.

**1. Make your own private copy.**

```bash
gh repo create my-app --template irakli941/istack --private --clone
```

**2. Install the workflow plugin.** Once per computer.

```bash
claude plugin install pstack --marketplace michael-denyer/pstack-claude
```

**3. Open the folder and say what you want.**

```bash
cd my-app && claude
```

```
Set up this project. It is called my-app and it ...
```

Claude reads the kit, writes a one-page scope and stops for your yes. Then it picks the stack, sets up the linter and the tests, breaks one rule on purpose to watch the check fail, and opens the first pull request. The setup skill deletes itself when it is done.

<details>
<summary><b>No GitHub CLI</b></summary>
<br />

Press **Use this template** at the top of this page, choose **Private**, then clone your new repository and carry on from step 2.

</details>

<details>
<summary><b>Working from a Claude project instead of the terminal</b></summary>
<br />

Paste [these instructions](docs/project-instructions.md) into the project's settings. They tell every thread to start from the files in the repository.

</details>

## Once is a fix. Twice is a rule.

<picture>
  <source media="(max-width: 640px)" srcset="assets/twice-phone.svg" />
  <img src="assets/twice.svg" width="100%" alt="Once is a fix, twice is a rule: a comic in three panels. Once: a bug says hi, a test fails, the fix makes it pass. Twice: the same bug comes back and is stamped into a lint rule. Third time: the bug flies at the harness brick, which says nope, and it bounces off before it can merge." />
</picture>

A rule written in prose gets read, then forgotten, then broken again. So istack keeps the prose short and moves what it can into something that runs.

1. **A bug fix starts with a failing test.** Otherwise nobody knows whether the fix fixed anything.
2. **The second time a mistake shows up, it becomes a check.** That is a lint rule whose message names the cause and the fix, or a test. Each rule is proven on one bad sample and one good one.
3. **From then on `harness/check` refuses it before merge.** Nobody has to remember.

The same goes for the dangerous commands. Force pushes, pushes to `main`, `--no-verify` and `rm -rf` are blocked in [`.claude/settings.json`](.claude/settings.json), not discouraged in a paragraph.

And nothing is called done early. A feature is *planned*, *built*, *on* or *tested live*, and `harness/docs-lint` fails when two pages disagree about which.

## What's in the box

<picture>
  <source media="(max-width: 640px)" srcset="assets/box-phone.svg" />
  <img src="assets/box.svg" width="100%" alt="Three bricks under your app. CLAUDE.md is the rules: one short page, read every session. It says: read me first. docs/ is the memory: what was decided, and why. It says: I remember. harness/ is the checks: lint, tests and docs, before every merge. It says: prove it." />
</picture>

Your new repository starts like this. Every part is a plain file you can read and change.

```
my-app/
├── CLAUDE.md             the rules, read every session
├── docs/
│   ├── hot.md            where work stands right now
│   ├── product.md        the scope you approved
│   ├── decisions.md      every decision, with its reason
│   ├── specs/            a short spec for each feature
│   └── owner-todo.md     the few things only you can do
├── harness/
│   ├── check             every check, in one command
│   ├── checks            your linter and tests, as plain commands
│   └── docs-lint         catches docs that are stale or disagree
├── .claude/
│   ├── settings.json     the dangerous commands, blocked
│   └── skills/           setup, arguing with a plan, checking the docs
└── .githooks/pre-push    no pushes straight to main
```

<details>
<summary><b>Skills</b> (5)</summary>
<br />

| Skill | What it does |
|---|---|
| [`start-project`](.claude/skills/start-project/SKILL.md) | Turns the template into your project, then deletes itself |
| [`grilling`](.claude/skills/grilling/SKILL.md) | Argues with a spec or plan while changing it is still cheap |
| [`grill-me`](.claude/skills/grill-me/SKILL.md) | The same interview, pointed at you |
| [`docs-checkup`](.claude/skills/docs-checkup/SKILL.md) | Compares the docs with the code, then sends a session with no memory through them |
| [`writing-for-agents`](.claude/skills/writing-for-agents/SKILL.md) | Keeps the pages Claude follows short and unambiguous |

</details>

<details>
<summary><b>Checks</b> (4)</summary>
<br />

| Script | What it does |
|---|---|
| [`harness/check`](harness/check) | Runs every check before a merge, on your computer. Its summary goes in the pull request |
| [`harness/docs-lint`](harness/docs-lint) | Finds broken links, orphan pages, stale pages and pages that disagree about a feature's status |
| [`harness/selftest`](harness/selftest) | Tests the guards themselves on good and bad samples, so an edit can't switch one off unnoticed |
| [`harness/format-edited`](harness/format-edited) | Formats each file right after Claude edits it, so spacing is never a review comment |

</details>

<details>
<summary><b>Guardrails</b> (3)</summary>
<br />

| Part | What it does |
|---|---|
| [Deny list](.claude/settings.json) | Blocks the dangerous commands. Setup adds blocks for your product, such as its production database |
| [`pre-push` hook](.githooks/pre-push) | Refuses a push to `main`. GitHub's free plan has no branch protection for private repositories |
| [Pull request template](.github/pull_request_template.md) | Asks for the proof: what was checked, how far it got, and the screens that changed |

</details>

<details>
<summary><b>Memory</b> (5)</summary>
<br />

| Page | What it holds |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | The rules, in under 10,000 characters. Every session loads it |
| [`docs/hot.md`](docs/hot.md) | Where work stands, in under 3,000 characters. Every session loads it too |
| [`docs/product.md`](docs/product.md) | The scope, and how far each feature got |
| [`docs/decisions.md`](docs/decisions.md) and [`docs/adr/`](docs/adr/README.md) | Every decision with its reason. The log folds when it gets long |
| [`docs/owner-todo.md`](docs/owner-todo.md) | The things only you can do, such as passwords and payments, with exact steps |

</details>

## FAQ

<details>
<summary><b>How is this different from a good CLAUDE.md?</b></summary>
<br />

A `CLAUDE.md` is text. Claude reads it and mostly follows it. istack keeps that text short and backs it with things that run: a check before every merge, commands that are blocked outright, and a linter for the docs themselves. A rule that gets broken twice moves out of the text and into a check.

</details>

<details>
<summary><b>How is it different from pstack, gstack or superpowers?</b></summary>
<br />

Those are workflow packs: skills for how to plan, build and review. istack is the repo around the workflow: the memory, the checks and the guardrails. It uses [pstack](https://github.com/michael-denyer/pstack-claude) for the workflow, and only pstack, because two packs bring two sets of steps that contradict each other. To use another pack, edit the "Which skill when" table in [`CLAUDE.md`](CLAUDE.md).

</details>

<details>
<summary><b>Do I need to know how to code?</b></summary>
<br />

No. You need to know what you want, and to say yes or no to one page of scope. The kit is built for an owner who sets direction and doesn't review pull requests. If you do read code, the whole harness is about 400 lines of `sh` and Perl.

</details>

<details>
<summary><b>Is it free?</b></summary>
<br />

Yes. It is MIT licensed, with no account and nothing to pay for. You use it with your own Claude Code plan.

</details>

<details>
<summary><b>Which languages and frameworks does it support?</b></summary>
<br />

Any. Nothing in the kit hints at one. At setup Claude picks what fits your product and writes down why, then puts that stack's linter, formatter and test runner into [`harness/checks`](harness/checks) as plain commands.

</details>

<details>
<summary><b>Why do the checks run on my computer and not in GitHub Actions?</b></summary>
<br />

Free Actions minutes for private repositories run out, and a starter kit shouldn't send you a bill. `harness/check` runs locally, two runs at a time, and its summary goes in the pull request. The cost is that GitHub itself won't stop a merge with failing checks. This repository is public, where Actions is free, so its own self-test does run there.

</details>

<details>
<summary><b>Is the deny list a sandbox?</b></summary>
<br />

No. It stops accidents. A deny rule matches a command as Claude writes it, and the git hook stops slips, not intent. Treat both as guardrails and keep real secrets out of reach.

</details>

<details>
<summary><b>Does it work with Cursor, Codex or other agents?</b></summary>
<br />

It is built and tested with Claude Code only. The docs and skills are plain Markdown and would travel. The deny list and the hooks are Claude Code settings and would not.

</details>

<details>
<summary><b>Does it work on Windows?</b></summary>
<br />

Not tested. The scripts are `sh` and Perl, so WSL is the place to try.

</details>

<details>
<summary><b>Will my project get later improvements to the template?</b></summary>
<br />

No. A repository made from a template is a copy, not a fork. To pick up a change, copy the file across.

</details>

<details>
<summary><b>Has it built anything real?</b></summary>
<br />

It was pulled out of [piopio](https://piopioapp.com), a WhatsApp app for Shopify shops that is being built this way. Everything about WhatsApp and Shopify stayed behind. What is left is the part that would have helped on day one.

</details>

<details>
<summary><b>Why is it called istack?</b></summary>
<br />

[gstack](https://github.com/garrytan/gstack) is Garry Tan's. [pstack](https://github.com/cursor/plugins/tree/main/pstack) is poteto's. The i is mine.

</details>

## Standing on shoulders

<picture>
  <source media="(max-width: 640px)" srcset="assets/credits-phone.svg" />
  <img src="assets/credits.svg" width="100%" alt="Standing on shoulders: six bricks stack up, one for each project istack is built from, and a small istack brick lands on top and says thanks." />
</picture>

Every idea in here is public, and most are someone else's. istack is the selection: which ones to use, how little of each, and the wiring that makes them work as one.

| Part | Comes from |
|---|---|
| The workflow: plan, build, review | [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (poteto), in Michael Denyer's [port for Claude Code](https://github.com/michael-denyer/pstack-claude). Installed as a plugin, not copied |
| `grilling`, `grill-me`, `writing-for-agents` | [mattpocock/skills](https://github.com/mattpocock/skills), copied with their MIT licence |
| `docs/` as memory | Andrej Karpathy's [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) |
| `hot.md`, the log that folds, the docs linter | Ideas from [claude-obsidian](https://github.com/AgriciDaniel/claude-obsidian) |
| The walk test | [icm-architect](https://github.com/RinDig/icm-architect) |
| Blocked commands, a formatter after each edit | [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) |

<details>
<summary><b>What was left out, and why</b></summary>
<br />

- **A second workflow pack.** Two sets of plan, review and ship steps contradict each other, so pstack is the only one.
- **A built-in stack.** A strict linter and tests are required, but setup chooses them. Node tooling is wrong for a Swift project.
- **claude-obsidian as a plugin.** It is a 15-skill pack for research notes and it needs Python. Three of its ideas were enough.
- **icm-architect's numbered stage folders.** They suit repeating content work. Specs and pull requests do that job here.

The [decision records](docs/adr/README.md) give the reasons in full.

</details>

## Contributing

Issues and pull requests are welcome. Before you open one, run the kit's own checks:

```bash
harness/check
```

A new or changed guard needs a case in [`harness/selftest`](harness/selftest): one sample it must catch and one it must leave alone. The banners are code as well. Edit [`assets/src/`](assets/src) and run `node assets/src/build.mjs`, which also draws the narrow versions that phones get.

## Licence

[MIT](LICENSE). The three skills copied from mattpocock/skills keep their own MIT licence beside them. The banners embed [Rubik](https://github.com/googlefonts/rubik) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) under the [SIL Open Font License](assets/src/fonts).
