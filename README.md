<picture>
  <source media="(max-width: 640px)" srcset="assets/hero-phone.svg" />
  <img src="assets/hero.svg" width="100%" alt="istack: a stack of three bricks named CLAUDE.md, docs/ and harness/. You ask for a bill splitter, Claude asks for one yes on the scope, and a brick named 'your app' is lowered onto the stack. Claude opens the app and tries it. The checks pass, the work is merged and docs/ gets a note. Then a bug that has been here before dives at the app, bounces off the checks, and is turned into one more rule." />
</picture>

<h1 align="center">istack</h1>

<p align="center">
  A GitHub template for projects that <a href="https://claude.com/product/claude-code">Claude Code</a> builds.<br />
  It gives the repository a memory, has Claude try each change in the running app, and merges only what passed the checks.
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#a-plan-gets-questioned-first">A plan gets questioned first</a> ·
  <a href="#claude-tries-it-first">Claude tries it first</a> ·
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

You say what you want, approve one page of scope, and do the few things only you can, such as passwords and payments. istack works with any programming language.

Three words on this page, in case they are new: a **pull request** is one change, waiting to go in. **`main`** is the version of your project that counts. To **merge** is to put the change into `main`.

As a project grows, the same problems come back. istack has an answer for each:

| What goes wrong | What istack does |
|---|---|
| A new session doesn't know what was decided last week. | `docs/` holds the scope, the decisions and where work stands. Every session reads where work stands first and looks up the rest. |
| Claude says "done" about a feature it never opened. | Claude starts your app and [tries each change](#claude-tries-it-first) the way a person would. `istack merge` asks every feature for its test, and for a line that says how it was tried. |
| Claude says it questioned its own plan, and never did. | `istack merge` looks for [the run of the `grilling` skill](#a-plan-gets-questioned-first) on that plan. |
| "Built" gets reported as "works". | Every feature is *planned*, *built* or *on*. Whether it was *tested live* is written beside it, with the date and how. |
| A bug fix comes with a test that passes whether or not the bug is fixed. | `istack prove` runs the test without the fix. One that still passes, never ran, or failed for another reason doesn't count. |
| A test gets in the way, so it is skipped or deleted. | `istack merge` refuses the change until it says why. |
| A mistake you corrected on Monday is back on Thursday. | The second time, Claude turns it into a check that runs before every merge. |
| Work sits on your computer for days, and is gone if the computer breaks. | Before Claude stops, istack looks for work that isn't on GitHub and tells Claude to save it. |
| A tool was set up on day one, and nobody knows whether it is used. | `istack parts` shows which parts are on, and when each was last used. |
| Every change was reviewed, and two of them still don't work together. | `/whole-app-review` reads the whole app before launch, one part at a time. |
| The app is ready for real people, and nobody has checked that it is safe. | `/security-check` goes through the whole app, fixes what it can and tells you what is still open. |

## Quick start

You need [Claude Code](https://claude.com/product/claude-code), `git` and the [GitHub CLI](https://cli.github.com), signed in to your GitHub account with `gh auth login`, on macOS or Linux.

**1. Make your own private copy.**

```bash
gh repo create my-app --template irakli941/istack --private --clone
```

**2. Install the `istack` program and the workflow plugin.** Once per computer. If the installer mentions your `PATH`, carry on. Claude fixes it during setup.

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

Claude writes a one-page scope and waits for your yes. Then it picks the tools and sets up the tests and a linter, a program that reads the code for known mistakes. It breaks one rule on purpose to see the check fail, and merges the first pull request.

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

## A plan gets questioned first

Every feature starts with a spec, one short page that says what will be built. Before you see it, the `grilling` skill goes at it: what happens when the data is missing, when it is done twice, when a service is down? Claude looks up the answers and corrects the page.

A page can say that this happened when it didn't. So istack counts each run of the skill, with the spec it was about, and `istack merge` refuses a spec that has none:

```
$ istack merge 12
Not merged: the pull request is not ready
- spec: docs/specs/tips.md: no run of the grilling skill on this machine named it. Call the skill with this path and settle what it asks. Questions you asked without the skill don't count. If it ran somewhere else or isn't needed, write "No grilling run: <where it ran, or why not>" in the PR body
```

To ask yourself, run `istack parts`. Under `grilling` it lists each spec and when it was questioned.

## Claude tries it first

<p>
<picture>
  <source media="(max-width: 640px)" srcset="assets/try-phone.svg" />
  <img src="assets/try.svg" width="100%" alt="Claude tries it first. The tests pass. Claude opens the app anyway, a bill splitter: it types a bill of 90 and 3 people and presses Split. The app answers 'NaN each', and a bug looks out. Claude removes the bug and presses Split again. The app answers '30.00 each'. Claude takes a screenshot and writes into the pull request: Tried: split 90 by 3, saw 30.00 each. The pull request is ready for review." />
</picture>
</p>

Tests can pass on an app that doesn't open. So before a change is reviewed, Claude starts your app and uses the change the way a person would. It also looks where faults hide: in the browser's error log, on a page left open while something happens elsewhere, on the cheapest plan and without a connection. It writes what it did and what it saw into the pull request, on a line that starts with `Tried:`.

`istack merge` looks for that line. A feature without it is refused:

```
$ istack merge 12
Not merged: the pull request is not ready
- feature: use it in the running app, then write "Tried: <what you did, and what you saw>" or "Not tried: <why>" in the PR body
```

Every app starts and works differently, so each project gets its own instructions for this. As soon as your first feature runs, Claude writes them down as a skill called `verify`. It holds:

- how to start the app, and how to tell that it is ready
- a page for each feature: where to find it, how to use it, and what should happen
- what to keep as proof, such as a screenshot

Every session then tries the app the same way. Before a release, Claude goes through all the features.

[pstack](https://github.com/michael-denyer/pstack-claude) knows how to make this skill and keep it current. istack's rules tell Claude when to make it and when to use it.

## How a change reaches main

<p>
<picture>
  <source media="(max-width: 640px)" srcset="assets/merge-phone.svg" />
  <img src="assets/merge.svg" width="100%" alt="One command merges it: istack merge. A change passes four gates. The newest main is brought in first. The pull request says how the change was tried, answers its review and proves its fix. The checks pass: lint, tests and docs. CI passes, if the project has it. Then it lands on main, and the terminal says: Merged PR 12 into main. A second change has a bug in it and is stopped at the checks. The terminal says: Not merged: a check failed." />
</picture>
</p>

Claude tries the change, opens a pull request, reviews it with `/code-review`, and runs one command:

```bash
istack merge 12
```

It brings in the newest `main`, makes sure every check passes on the result, writes what passed into the pull request, and merges that commit and no other. If `main` moves in the meantime, it starts again. A project that has CI, checks that run on GitHub, waits for those too. The template blocks `gh pr merge` in Claude Code, so this is how Claude merges. When a change also needs a step by hand, such as a deploy that doesn't start by itself, the merge ends by naming it.

Before the checks run, the pull request has to say what it is, a feature, a fix or something else, and bring its proof:

| A pull request that | Needs |
|---|---|
| adds a feature | a test, and the line that says how it was tried in the running app |
| fixes a bug | a test that fails without the fix |
| adds a spec | a run of the `grilling` skill on it |
| changes a screen | a screenshot |
| deletes or skips a test, switches off a linter rule, or changes a check | the reason |
| was reviewed | an answer to every finding: fixed, written down for later, or dismissed with a reason |

Where one of these can't be done, the pull request says why.

A refusal names what is missing. This change skipped two tests:

```
$ istack merge 12
Not merged: the pull request is not ready
- guards: write "Guards changed: <why>" in the PR body for 2 fewer tests, "it.skip" added 2×
```

<details>
<summary><b>What else it refuses</b></summary>
<br />

A check that fails, on your computer or on GitHub. A pull request that is marked as a draft, comes from someone else's copy of the repository, or would go into a branch other than `main`.

It knows how JavaScript, TypeScript, Python, Go, Java, Kotlin, Swift and Rust skip a test or switch off a linter rule.

</details>

Keys are caught earlier, each time Claude saves a step of its work as a commit. A commit with a `.env` file, a private key, a database password, or a key from one of 104 services is refused. OpenAI, Stripe, GitHub, AWS, Google, Cloudflare and Shopify are among them. A key from any other service is found by the name beside it: a random value called `api_key`, `token`, `secret` or `password` is refused too.

Work is on GitHub long before it is merged. Each time Claude stops, istack looks for files and commits that are only on your computer. It tells Claude once, and Claude saves them on a branch of their own.

The merge rules, the key search and the reminder are [tested in istack-cli](https://github.com/irakli941/istack-cli/tree/main/internal/cli), against real git repositories.

## Once is a fix. Twice is a rule.

<p>
<picture>
  <source media="(max-width: 640px)" srcset="assets/twice-phone.svg" />
  <img src="assets/twice.svg" width="100%" alt="Once is a fix, twice is a rule: a comic in three panels. Once: a bug says hi, a test fails, the fix makes it pass. Twice: the same bug comes back and is stamped into a lint rule. Third time: the bug flies at the harness brick, which says nope, and it bounces off before it can merge." />
</picture>
</p>

Claude can skip an instruction, but a check has to pass before `istack merge` merges. So istack keeps the instructions short and moves what it can into checks:

1. **A bug fix starts with a failing test.** `istack prove` shows that the test catches the bug.
2. **The second time a mistake shows up, it becomes a check:** a lint rule whose message names the cause and the fix, or a test.
3. **A rule no check can hold** goes in `.claude/rules/`, where it loads only for the files it is about.

## Is it really used?

<p>
<picture>
  <source media="(max-width: 640px)" srcset="assets/parts-phone.svg" />
  <img src="assets/parts.svg" width="100%" alt="Is it really used? Five parts stand in a tower: grilling, docs-checkup, verify, /code-review and istack merge. Each time one is used, the number beside it goes up. docs-checkup sleeps through all of it and stays at 0. The command istack parts prints the table, and its row says: never, 0. Then docs-checkup wakes up, says oops, and is used for the first time." />
</picture>
</p>

A part that is switched on and never used looks the same as one that is used every day. So istack counts each time a skill, a check or a merge runs. Here, nobody has run the docs checkup yet:

```
$ istack parts
PART                  STATE              LAST USED    TIMES
pstack                on, version 1.0.0  9 Jan 2027   31
  pstack:deslop                          6 Jan 2027   4
  pstack:poteto-mode                     9 Jan 2027   27
docs-checkup          on                 never        0
grill-me              on                 24 Dec 2026  1
grilling              on                 8 Jan 2027   5
  docs/specs/split.md                    8 Jan 2027   2
  docs/specs/tips.md                     29 Dec 2026  1
security-check        on                 7 Jan 2027   1
verify                on                 9 Jan 2027   9
whole-app-review      on                 7 Jan 2027   1
writing-for-agents    on                 3 Jan 2027   2
/code-review          on                 9 Jan 2027   12
/security-review      on                 5 Jan 2027   2
istack check          on                 9 Jan 2027   21
istack merge          on                 9 Jan 2027   12
istack prove          on                 4 Jan 2027   3
formatter             on                 9 Jan 2027   46
save reminder         on                 8 Jan 2027   6

Counted on this machine since 23 Dec 2026.
The first skill counted in this project ran on 23 Dec 2026 at 10:41. Any before that are not in the table.
A skill counts when Claude calls it or you type it, not when Claude opens its file or runs its script.
```

It notes the part, the project and the time, and for `grilling` the spec, in a file on your computer. The docs checkup reads the list before a release. For a part nobody uses, Claude finds out why. Then it makes clearer when to use the part, or proposes to take it out.

## Before real people come in

<p>
<picture>
  <source media="(max-width: 640px)" srcset="assets/security-phone.svg" />
  <img src="assets/security.svg" width="100%" alt="Before real people come in: the command /security-check. A list of 33 rules fills with ticks, one for each rule that has its proof. Two rules fail, and Claude fixes them. One is yours to settle, and you do. With all 33 answered, the barrier in front of your app goes up, the sign turns from closed to open, and three people who were waiting walk in." />
</picture>
</p>

Two commands in Claude Code go through the whole app. The first looks for bugs:

```
/whole-app-review
```

A review of one change sees only that change. This one reads all the code, one part of the app at a time, such as orders or chats. It finds what sits between changes, like two jobs that touch the same order at the same moment. The findings go on one list in `docs/`, and Claude fixes them in groups, the worst first.

The second looks for holes:

```
/security-check
```

First, Anthropic's own [Claude Security](https://code.claude.com/docs/en/claude-security) reads the code and hunts for holes. Other agents try to disprove each one before it is reported. The scan takes a while and uses a lot of your Claude plan, so it asks you before it starts. The first time, Claude installs it and asks you to type the command again.

Then Claude goes through the whole app with [33 rules](docs/architecture/security.md#checklist), such as "one customer never sees another's data", and looks for proof of each one. They were compared with [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), the public security standard for web apps. For sign-in, payments and customer data it reads that standard's full chapters. It also looks for packages with known holes.

It fixes what is safe to fix, each with a test, and writes the proof down in the security page. What needs your password, your payment or your account goes on your list, with the exact steps. Then it tells you in plain words whether people can come in and what is still open.

Run it again whenever you want to know. Each run also corrects what the security page says that is no longer true.

Between runs, Claude runs `/security-review` on a change to sign-in, payments or customer data before it merges. It is Anthropic's too, and built into Claude Code.

## What's in the box

<p>
<picture>
  <source media="(max-width: 640px)" srcset="assets/box-phone.svg" />
  <img src="assets/box.svg" width="100%" alt="Three bricks under your app. CLAUDE.md is the rules: one short page, read every session. It says: read me first. docs/ is the memory: what was decided, and why. It says: I remember. harness/ is the proof: lint, tests and docs, before every merge. It says: prove it." />
</picture>
</p>

Everything in your project is a plain file you can read and change.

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
│   └── skills/         setup, grilling, docs checkup, whole-app review, security check, verify
├── .githooks/          refuse a push to main and a commit with a key, format each commit
└── .github/            the pull request template
```

**Commands.** All of them are one program, [`istack`](https://github.com/irakli941/istack-cli), a single file.

| Command | What it does |
|---|---|
| `istack check` | Runs every check in [`harness/checks`](harness/checks), on your computer |
| `istack merge` | Merges a pull request, as above |
| `istack prove` | Shows that a bug fix's test fails on its own check without the fix |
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
| [`whole-app-review`](.claude/skills/whole-app-review/SKILL.md) | Reviews the code of the whole app, one part at a time, and fixes what it finds |
| [`security-check`](.claude/skills/security-check/SKILL.md) | Checks the whole app against 33 security rules, scans the code, fixes what it can, and tells you what is still open |
| [`writing-for-agents`](.claude/skills/writing-for-agents/SKILL.md) | Keeps the pages Claude follows short and unambiguous |
| `verify` | Starts your app and tries a change. Claude makes it for your project once the first feature runs |

Planning, building and reviewing come from [pstack](https://github.com/michael-denyer/pstack-claude). To use another workflow, change one table in [`CLAUDE.md`](CLAUDE.md).

## Updating

When [a new version](https://github.com/irakli941/istack-cli/releases) is out, tell Claude to run one command in your project:

```bash
istack update
```

It replaces the program on your computer right away. The files in your project come as a pull request: the rules, the skills, the git hooks and the blocked commands. Your checks run before any of them reaches `main`.

What you changed stays. A rule you added is still there. When you and istack changed the same line, Claude sees both and settles it.

Nothing updates by itself, and a project on an older version keeps working.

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
| [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (poteto), [ported to Claude Code](https://github.com/michael-denyer/pstack-claude) by Michael Denyer | The workflow: plan, build, try, review |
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

The security check runs Anthropic's [Claude Security](https://code.claude.com/docs/en/claude-security) and `/security-review` as they are, and its 33 rules were compared with [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/). `istack update` works the way [Copier](https://copier.readthedocs.io/en/latest/updating/) and [cruft](https://github.com/cruft/cruft) keep a project in step with its template.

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

Go builds one small file per platform. It runs without Node or Python, works with a project in any language, and behaves the same on every machine.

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
