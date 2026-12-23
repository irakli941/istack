<picture>
  <source media="(max-width: 640px)" srcset="assets/hero-phone.svg" />
  <img src="assets/hero.svg" width="100%" alt="istack: a stack of three bricks named CLAUDE.md, docs/ and harness/. You ask for a bill splitter, Claude asks for one yes on the scope, and a brick named 'your app' is lowered onto the stack. The checks pass, the work is merged and docs/ gets a note. Then a bug that has been here before dives at the app, bounces off the checks, and is turned into one more rule." />
</picture>

<h1 align="center">istack</h1>

<p align="center">
  A GitHub template for projects that <a href="https://claude.com/product/claude-code">Claude Code</a> builds.<br />
  It gives the repository a memory, checks that run before every merge, and one way to merge.
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#how-a-change-reaches-main">How a change reaches main</a> ·
  <a href="#whats-in-the-box">What's in the box</a> ·
  <a href="#where-the-ideas-come-from">Where the ideas come from</a> ·
  <a href="#faq">FAQ</a>
</p>

<p align="center">
  <a href="https://github.com/irakli941/istack/actions/workflows/selftest.yml"><img src="https://github.com/irakli941/istack/actions/workflows/selftest.yml/badge.svg" alt="Self-test" /></a>
  <a href="https://github.com/irakli941/istack-cli/releases/latest"><img src="https://img.shields.io/github/v/release/irakli941/istack-cli?label=istack-cli&color=5B9BFF" alt="Latest istack-cli release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-35D58A" alt="License: MIT" /></a>
</p>

As a project grows, the same problems come back. istack has an answer for each:

| What happens | What istack does |
|---|---|
| A new session doesn't know what was decided last week. | `docs/` holds the scope, the decisions and the current state. Every session starts from the current state and looks up the rest. |
| Claude says "done" about code that nobody ran. | Claude starts your app and [tries each change](#claude-tries-it-first) the way a person would. Every feature has a status: *planned*, *built*, *on* or *tested live*. *Tested live* needs the date and how it was tested, and the docs check fails when two pages disagree. |
| Claude builds a feature and never opens it. | `istack merge` refuses a feature without a test and a line that says how it was tried, or why not. |
| A bug fix comes with a test that would pass without it. | `istack prove` takes the fix out and runs the test again. A test that still passes is refused. |
| A test gets in the way, so it is skipped or deleted. | `istack merge` refuses the pull request until it says why. |
| A mistake you corrected on Monday is back on Thursday. | The second time, it becomes an automatic check that runs before every merge. |
| A tool was set up on day one, and nobody knows whether it is used. | `istack parts` shows which parts are on, and when each was last used. |
| The app is ready for real people, and nobody has checked that it is safe. | `/security-check` goes through the whole app, fixes what it can and tells you what is still open. |

You say what you want, approve one page of scope, and do the few things only you can, such as passwords and payments. It works with any programming language.

## Quick start

You need [Claude Code](https://claude.com/product/claude-code), `git` and the [GitHub CLI](https://cli.github.com), on macOS or Linux.

**1. Make your own private copy.**

```bash
gh repo create my-app --template irakli941/istack --private --clone
```

**2. Install the `istack` program and the workflow plugin.** Once per computer. If the installer says its folder isn't on your `PATH`, carry on. Setup fixes it.

```bash
curl -fsSL https://raw.githubusercontent.com/irakli941/istack-cli/main/install.sh | sh
```

```bash
claude plugin install pstack --marketplace michael-denyer/pstack-claude
```

**3. Open the folder and say what you want.**

```bash
cd my-app && claude
```

Then tell Claude, in your own words:

```
Set up this project. It is called my-app and it ...
```

Claude writes a one-page scope and waits for your yes. Then it picks the tools, sets up the linter and the tests, breaks one rule on purpose to see the check fail, and merges the first pull request.

<details>
<summary><b>Without the GitHub CLI</b></summary>
<br />

Press **Use this template** at the top of this page, choose **Private**, clone your new repository and carry on from step 2. Merging needs the GitHub CLI, so install it before the first pull request.

</details>

<details>
<summary><b>In a Claude project instead of the terminal</b></summary>
<br />

Paste [these instructions](docs/project-instructions.md) into the project's settings. They tell every thread to start from the files in the repository. They also let Claude work, use your browser and merge without asking you each time, so read them first and take out what you don't want.

</details>

## Claude tries it first

Tests can pass on an app that doesn't open. So before a change is reviewed, Claude starts your app, uses the change the way a person would, and writes what it did and saw into the pull request.

Every app starts and works differently. As soon as your first feature runs, Claude makes a skill for your project, called `verify`. It holds:

- how to start the app, and how to tell that it is ready
- a page for each feature: where to find it, how to use it, and what should happen
- what to keep as proof, such as a screenshot

Every session then tries the app the same way. Before a release, Claude goes through all the features.

[pstack](https://github.com/michael-denyer/pstack-claude) knows how to make this skill and keep it current. istack says when.

## How a change reaches main

<p>
<picture>
  <source media="(max-width: 640px)" srcset="assets/merge-phone.svg" />
  <img src="assets/merge.svg" width="100%" alt="One command merges it: istack merge. A change passes four gates. The newest main is brought in first. The pull request is reviewed and its fix proven. The checks pass: lint, tests and docs. The checks on GitHub pass. Then it lands on main, and the terminal says: Merged PR 12 into main. A second change has a bug in it and is stopped at the checks. The terminal says: Not merged: a check failed." />
</picture>
</p>

Claude tries the change, opens a pull request, reviews it with `/code-review`, and runs one command:

```bash
istack merge 12
```

It brings in the newest `main`, runs every check on the result, writes what passed into the pull request, and merges that commit. If `main` moves in the meantime, it starts again. The template blocks `gh pr merge` in Claude Code, so this is how Claude merges.

It refuses, and says what to do, when:

- a check fails, such as the linter, the tests or the docs check
- the pull request has a commit the checks didn't run on
- a finding of the review has no answer: fixed, written down for later, or dismissed with a reason
- the pull request doesn't say what it is: a feature, a fix or something else
- a feature has no test, or nothing about how it was tried in the running app, and doesn't say why
- a fix has no test that fails without it, and doesn't say why
- a test was deleted or skipped, a lint rule was silenced, or a check was changed, and the pull request doesn't say why
- a screen changed, and the pull request has no screenshot and doesn't say why
- a check on GitHub failed or is still running
- the pull request is a draft, comes from a fork, or isn't based on `main`

A refusal names what is missing. This change skipped two tests:

```
$ istack merge 12
Not merged: the pull request is not ready
- guards: write "Guards changed: <why>" in the PR body for 2 fewer tests, "it.skip" added 2×
```

It knows how JavaScript, TypeScript, Python, Go, Java, Kotlin, Swift and Rust skip a test or silence a lint rule.

A git hook works earlier. It refuses a commit with a `.env` file, a private key, a database password, or a key from one of 104 services, such as OpenAI, Stripe, GitHub, AWS, Google, Cloudflare and Shopify. A key from any other service is found by the name beside it: a random value called `api_key`, `token`, `secret` or `password` is refused too.

Each of these is [tested in istack-cli](https://github.com/irakli941/istack-cli/blob/main/internal/cli/level2_test.go), against real git repositories.

## Once is a fix. Twice is a rule.

<p>
<picture>
  <source media="(max-width: 640px)" srcset="assets/twice-phone.svg" />
  <img src="assets/twice.svg" width="100%" alt="Once is a fix, twice is a rule: a comic in three panels. Once: a bug says hi, a test fails, the fix makes it pass. Twice: the same bug comes back and is stamped into a lint rule. Third time: the bug flies at the harness brick, which says nope, and it bounces off before it can merge." />
</picture>
</p>

Claude can skip an instruction. A check has to pass before `istack merge` merges. So istack keeps the instructions short and moves what it can into checks:

1. **A bug fix starts with a failing test.** `istack prove` shows that the test catches the bug.
2. **The second time a mistake shows up, it becomes a check:** a lint rule whose message names the cause and the fix, or a test.
3. **A rule no check can hold** goes in `.claude/rules/`, where it loads only for the files it is about.

## Is it really used?

A skill can sit in a project for months without running once, and nothing looks wrong. So istack keeps count. Here, nobody has run the docs checkup yet:

```
$ istack parts
PART                STATE              LAST USED    TIMES
pstack              on, version 1.0.0  9 Jan 2027   31
  pstack:deslop                        6 Jan 2027   4
  pstack:poteto-mode                   9 Jan 2027   27
docs-checkup        on                 never        0
grilling            on                 8 Jan 2027   5
/code-review        on                 9 Jan 2027   12
istack merge        on                 9 Jan 2027   12
istack prove        on                 4 Jan 2027   3
formatter           on                 9 Jan 2027   46

Counted on this machine since 23 Dec 2026.
```

It notes only the name and the time, in a file on your computer. The docs checkup reads the list before a release: a part nobody uses gets a better pointer, or goes.

## Before real people come in

Type one command in Claude Code:

```
/security-check
```

First, Anthropic's own [Claude Security](https://code.claude.com/docs/en/claude-security) reads the code and hunts for holes. Other agents try to disprove each one before it is reported. The scan can take over an hour and uses a lot of your Claude plan, so it asks you before it starts.

Then Claude goes through the whole app with [33 rules](docs/architecture/security.md#checklist), such as "one customer never sees another's data", and looks for proof of each one. They were compared with [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), the public security standard for web apps. For sign-in, payments and customer data it reads that standard's full chapters. It also looks for packages with known holes.

It fixes what is safe to fix, each with a test, and writes the proof down in the security page. Then it tells you in plain words whether people can come in, what is still open, and what only you can do.

Run it again whenever you want to know. It starts by correcting what the page says that is no longer true.

Between runs, a change to sign-in, payments or customer data gets `/security-review` before it merges. It is Anthropic's too, and built into Claude Code.

## What's in the box

<p>
<picture>
  <source media="(max-width: 640px)" srcset="assets/box-phone.svg" />
  <img src="assets/box.svg" width="100%" alt="Three bricks under your app. CLAUDE.md is the rules: one short page, read every session. It says: read me first. docs/ is the memory: what was decided, and why. It says: I remember. harness/ is the proof: lint, tests and docs, before every merge. It says: prove it." />
</picture>
</p>

Every part is a plain file you can read and change.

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
│   └── skills/         setup, grilling, docs checkup, security check, verify
├── .githooks/          refuse a push to main and a commit with a key, format each commit
└── .github/            the pull request template
```

**Commands.** All of them are one program, [`istack`](https://github.com/irakli941/istack-cli), a single file with nothing else to install.

| Command | What it does |
|---|---|
| `istack check` | Runs every check in [`harness/checks`](harness/checks), on your computer |
| `istack merge` | Merges a pull request, as above |
| `istack prove` | Shows that a bug fix's test fails without the fix |
| `istack docs` | Finds broken links, pages nothing links to, out-of-date pages, and pages that disagree about a feature's status |
| `istack doctor` | Tries the guards with a made-up push to `main` and a made-up key, tries the formatter on a commit, and reads the list of blocked commands |
| `istack parts` | Shows which parts are on, and when each was last used |
| `istack update` | Brings the program and your project's files to the latest version |

**Skills.** These are the instructions for work that needs judgment.

| Skill | What it does |
|---|---|
| [`start-project`](.claude/skills/start-project/SKILL.md) | Turns the template into your project, then deletes itself |
| [`grilling`](.claude/skills/grilling/SKILL.md) | Argues with a spec or a plan while changing it is still cheap |
| [`grill-me`](.claude/skills/grill-me/SKILL.md) | Asks you the questions instead |
| [`docs-checkup`](.claude/skills/docs-checkup/SKILL.md) | Compares the docs with the code, then sends a session with no memory through them |
| [`security-check`](.claude/skills/security-check/SKILL.md) | Checks the whole app against 33 security rules, scans the code, fixes what it can, and tells you what is still open |
| [`writing-for-agents`](.claude/skills/writing-for-agents/SKILL.md) | Keeps the pages Claude follows short and unambiguous |
| `verify` | Starts your app and tries a change. Claude makes it for your project once the first feature runs |

Planning, building and reviewing come from [pstack](https://github.com/michael-denyer/pstack-claude). To use another workflow, change one table in [`CLAUDE.md`](CLAUDE.md).

## Updating

When a new version is out, tell Claude to run one command in your project:

```bash
istack update
```

It updates the program on your computer and the files in your project: the rules, the skills, the git hooks and the blocked commands. They arrive as a pull request, so your checks run before anything changes.

What you changed stays. A rule you added is still there. When you and istack changed the same line, Claude sees both and settles it.

You choose when. A project on an older version keeps working.

If your `istack` doesn't know the command yet, run the install line from step 2 once more. From then on, `istack update` is enough.

## Where the ideas come from

<p>
<picture>
  <source media="(max-width: 640px)" srcset="assets/credits-phone.svg" />
  <img src="assets/credits.svg" width="100%" alt="Standing on shoulders: six bricks stack up, one for each project istack is built from, and a small istack brick lands on top and says thanks." />
</picture>
</p>

Six projects gave istack its parts:

| Project | In istack |
|---|---|
| [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (poteto), [ported to Claude Code](https://github.com/michael-denyer/pstack-claude) by Michael Denyer | The workflow: plan, build, review |
| [mattpocock/skills](https://github.com/mattpocock/skills) | `grilling`, `grill-me`, `writing-for-agents` |
| Andrej Karpathy's [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | `docs/` as memory |
| [claude-obsidian](https://github.com/AgriciDaniel/claude-obsidian) | `hot.md`, the decision log's archive, the docs check |
| [icm-architect](https://github.com/RinDig/icm-architect) | Testing the docs on a session with no memory |
| [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | Blocked commands, a formatter that runs by itself, counting which skills are used |

And these teams published how they run coding agents:

| Team | In istack |
|---|---|
| [Google](https://cloud.google.com/blog/topics/systems/bugfixagent-uses-gemini-to-automate-patch-remediation-at-scale) | `istack prove`, and rules that load only for their own files |
| [Stripe](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) | The fixed steps as a program, and at most two rounds of review fixes |
| [Shopify](https://shopify.engineering/under-the-river) | Merging one at a time, always on the newest `main` |
| [Spotify](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3) | One line for a check that passes, the reason for one that fails |
| [Cloudflare](https://blog.cloudflare.com/ai-code-review) | Every review finding is fixed, written down for later, or dismissed with a reason |
| [Anthropic](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) | No deleting or skipping a test to get past it |
| [OpenAI](https://openai.com/index/harness-engineering) | Short instructions, and lint messages that carry the fix |

[The full list](https://github.com/irakli941/istack-cli/blob/main/docs/research.md) says what each team does and what istack left out.

## FAQ

<details>
<summary><b>How is this different from a good CLAUDE.md?</b></summary>
<br />

A `CLAUDE.md` is text, and Claude can skip text. istack keeps it under 10,000 characters and backs it with a program that refuses the merge, commands that are blocked, and a linter for the docs.

</details>

<details>
<summary><b>How is it different from pstack, gstack or superpowers?</b></summary>
<br />

Those are workflow packs: skills for how to plan, build and review. istack is the repository around the workflow. It runs on pstack. One workflow pack is enough, because two sets of plan, review and ship steps contradict each other.

</details>

<details>
<summary><b>Do I need to know how to code?</b></summary>
<br />

No. You need to know what you want, and to say yes or no to one page of scope.

</details>

<details>
<summary><b>Do the checks need GitHub Actions?</b></summary>
<br />

No. They run on your computer, so a private repository costs nothing. If the repository has checks on GitHub too, they have to pass as well.

</details>

<details>
<summary><b>Why is the program written in Go?</b></summary>
<br />

Go builds one small file per platform. It needs nothing else installed, works with a project in any language, and behaves the same on every machine.

</details>

<details>
<summary><b>Does it work with Cursor, Codex or other agents?</b></summary>
<br />

It is built for Claude Code. The docs are plain Markdown, and `istack` and the git hooks run in any terminal.

</details>

<details>
<summary><b>Has it built anything real?</b></summary>
<br />

Yes. It was pulled out of [piopio](https://piopioapp.com), a WhatsApp app for Shopify shops, which is built this way.

</details>

<details>
<summary><b>Why is it called istack?</b></summary>
<br />

[gstack](https://github.com/garrytan/gstack) is Garry Tan's and [pstack](https://github.com/cursor/plugins/tree/main/pstack) is poteto's. The i is mine.

</details>

## Contributing

Issues and pull requests are welcome. Run `istack check` before you open one. The pictures are code: edit [`assets/src/`](assets/src) and run `node assets/src/build.mjs`.

## License

[MIT](LICENSE)
