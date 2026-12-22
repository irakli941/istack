<picture>
  <source media="(max-width: 640px)" srcset="assets/hero-phone.svg" />
  <img src="assets/hero.svg" width="100%" alt="istack: a stack of three bricks named CLAUDE.md, docs/ and harness/. You ask for a bill splitter, Claude asks for one yes on the scope, and a brick named 'your app' is lowered onto the stack. The checks pass, the work is merged and docs/ gets a note. Then a bug that has been here before dives at the app, bounces off the checks, and is turned into one more rule." />
</picture>

<h1 align="center">istack</h1>

<p align="center">
  <b>Day one with Claude Code is easy. istack is for day thirty.</b><br />
  A GitHub template that gives your <a href="https://claude.com/product/claude-code">Claude Code</a> project a memory, proof, and rules with teeth.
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

A month in, your project is too big for Claude to keep in its head, and the same three things go wrong:

- Claude starts a session with no idea what you decided last week.
- Claude says "done" about code it wrote but never ran.
- The mistake you corrected on Monday is back on Thursday.

You could catch all three yourself, by checking every change Claude makes. istack makes the repo do it. Your project starts with three things already in place:

- **Memory.** `docs/` holds what is being built, what was decided and why. Every session starts from it, so you never explain your project twice.
- **Proof.** Before any change goes in, one command looks for mistakes in the code, runs the tests and checks the docs. And nothing is just "done": a feature is *planned*, *built*, *on* or *tested live*.
- **Rules with teeth.** `CLAUDE.md` is one short page of rules. Break one twice and it becomes an automatic check. The third time, a machine says no.

Your part is small: say what you want, approve one page of scope, and handle the few things only you can, like passwords and payments. Any programming language works: Claude picks the tools that fit your project at setup.

## Quick start

<picture>
  <source media="(max-width: 640px)" srcset="assets/quickstart-phone.svg" />
  <img src="assets/quickstart.svg" width="100%" alt="Quick start in three steps. One: gh repo create my-app --template irakli941/istack --private --clone. Two: install the istack checker and the pstack plugin. Three: start claude in the folder and tell it to set up the project. The three bricks of the kit drop into place, and a dashed space for your app waits on top for your yes." />
</picture>

You need [Claude Code](https://claude.com/product/claude-code), `git` and the [GitHub CLI](https://cli.github.com), on macOS or Linux.

**1. Make your own private copy.**

```bash
gh repo create my-app --template irakli941/istack --private --clone
```

**2. Install the checker and the workflow plugin.** Once per computer.

```bash
curl -fsSL https://raw.githubusercontent.com/irakli941/istack-cli/main/install.sh | sh
```

```bash
claude plugin install pstack --marketplace michael-denyer/pstack-claude
```

If the installer says its folder isn't on your `PATH`, carry on. Setup fixes it.

**3. Open the folder and say what you want.**

```bash
cd my-app && claude
```

```
Set up this project. It is called my-app and it ...
```

Claude reads the kit, writes a one-page scope and stops for your yes. Then it picks the tools, sets up the checks and the tests, breaks one rule on purpose to watch the check fail, and opens the first pull request.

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
2. **The second time a mistake shows up, it becomes a check.** A lint rule whose message names the cause and the fix, or a test.
3. **From then on `istack check` refuses it before merge.** Nobody has to remember.

## What's in the box

<picture>
  <source media="(max-width: 640px)" srcset="assets/box-phone.svg" />
  <img src="assets/box.svg" width="100%" alt="Three bricks under your app. CLAUDE.md is the rules: one short page, read every session. It says: read me first. docs/ is the memory: what was decided, and why. It says: I remember. harness/ is the proof: lint, tests and docs, before every merge. It says: prove it." />
</picture>

Your new repository starts like this. Every part is a plain file you can read and change.

```
my-app/
├── CLAUDE.md           the rules, read every session
├── docs/
│   ├── hot.md          where work stands
│   ├── product.md      the scope you approved
│   ├── decisions.md    every decision, and why
│   ├── specs/          one short spec per feature
│   └── owner-todo.md   what only you can do
├── harness/
│   └── checks          your linter and tests, one per line
├── .claude/
│   ├── settings.json   dangerous commands, blocked
│   └── skills/         setup, grilling, docs checkup
└── .githooks/          no pushes to main, no keys in a commit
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
<summary><b>Checks</b> (6)</summary>
<br />

| Command | What it does |
|---|---|
| `istack merge` | The one way to merge: brings in the newest `main`, runs every check, writes the proof into the pull request and merges exactly that |
| `istack check` | Runs every check in [`harness/checks`](harness/checks), on your computer |
| `istack prove` | Takes a bug fix out for a moment, to see its test fail without it |
| `istack docs` | Finds broken links, pages nothing links to, out-of-date pages and pages that disagree about a feature's status |
| `istack doctor` | Tries the guards themselves, the hook and the blocked commands, so an edit can't switch one off unnoticed |
| `istack format-edited` | Formats each file right after Claude edits it, so spacing is never a review comment |

All six are one program, [`istack`](https://github.com/irakli941/istack-cli).

</details>

<details>
<summary><b>Guardrails</b> (3)</summary>
<br />

| Part | What it does |
|---|---|
| [Deny list](.claude/settings.json) | Blocks the dangerous commands. Setup adds blocks for your product, such as its production database |
| [Git hooks](.githooks) | Refuse a push to `main`, and a commit with a secret key in it |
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
| [`docs/decisions.md`](docs/decisions.md) and [`docs/adr/`](docs/adr/README.md) | Every decision with its reason. When the log gets long, old entries move to an archive and a summary stays |
| [`docs/owner-todo.md`](docs/owner-todo.md) | The things only you can do, such as passwords and payments, with exact steps |

</details>

## Why Go

A skill is an instruction, and Claude can skip an instruction. So the checks are a real program, [`istack`](https://github.com/irakli941/istack-cli), and it says no before a merge. It is written in Go, so it is one small file with nothing else to install. It works with any language your project uses, and it behaves the same on every machine.

## FAQ

<details>
<summary><b>How is this different from a good CLAUDE.md?</b></summary>
<br />

A `CLAUDE.md` is text, and text gets skipped. istack keeps that text short and backs it with things that run: a check before every merge, commands that are blocked outright, and a linter for the docs themselves. A rule that gets broken twice moves out of the text and into a check.

</details>

<details>
<summary><b>How is it different from pstack, gstack or superpowers?</b></summary>
<br />

Those are workflow packs: skills for how to plan, build and review. istack is the repo around the workflow: the memory, the checks and the guardrails. It runs on [pstack](https://github.com/michael-denyer/pstack-claude). To use another pack, change one table in [`CLAUDE.md`](CLAUDE.md).

</details>

<details>
<summary><b>Do I need to know how to code?</b></summary>
<br />

No. You need to know what you want, and to say yes or no to one page of scope. If you do read code, the checker is [one small Go program](https://github.com/irakli941/istack-cli) with no dependencies.

</details>

<details>
<summary><b>Is it free?</b></summary>
<br />

Yes. MIT. You bring your own Claude Code plan.

</details>

<details>
<summary><b>Which languages and frameworks does it support?</b></summary>
<br />

Any. At setup Claude picks what fits your product, writes down why, and adds the matching linter, formatter and tests to [`harness/checks`](harness/checks).

</details>

<details>
<summary><b>Does it work with Cursor, Codex or other agents?</b></summary>
<br />

It is built for Claude Code. The docs and skills are plain Markdown, so they work anywhere.

</details>

<details>
<summary><b>Has it built anything real?</b></summary>
<br />

Yes. It was pulled out of [piopio](https://piopioapp.com), a WhatsApp app for Shopify shops, which is built this way.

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

The ideas are theirs. The selection and the wiring are istack.

| Part | Comes from |
|---|---|
| The workflow: plan, build, review | [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (poteto), [ported to Claude Code](https://github.com/michael-denyer/pstack-claude) by Michael Denyer |
| `grilling`, `grill-me`, `writing-for-agents` | [mattpocock/skills](https://github.com/mattpocock/skills) |
| `docs/` as memory | Andrej Karpathy's [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) |
| `hot.md`, the decision log's archive, the docs check | [claude-obsidian](https://github.com/AgriciDaniel/claude-obsidian) |
| Testing the docs on a session with no memory | [icm-architect](https://github.com/RinDig/icm-architect) |
| Blocked commands, a formatter after each edit | [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) |

<details>
<summary><b>Left out on purpose</b></summary>
<br />

- **A second workflow pack.** Two sets of plan, review and ship steps contradict each other.
- **A fixed tech stack.** Setup picks the linter and tests that fit your project's language.
- **claude-obsidian as a plugin.** Three of its ideas were enough.
- **icm-architect's stage folders.** Specs and pull requests do that job here.

</details>

## Contributing

Issues and pull requests are welcome. Run `istack check` before you open one. The banners are code too: edit [`assets/src/`](assets/src) and run `node assets/src/build.mjs`.

## Licence

[MIT](LICENSE).
