# Decisions

Each entry: the decision, then why. Add new ones at the bottom with a date. Lasting technical choices also get a record in `docs/adr/` (`docs/adr/README.md` says when); end the line with its number, for example "(ADR 0003)".

## Hard blocks and formatting are enforced, not written (21 Dec 2026)
A general deny list in `.claude/settings.json` (`--no-verify`, force push, push to `main`, `rm -rf`), project-specific blocks chosen in the setup grilling and on each scope change, and a formatter hook after each edit with `check format` before merge. Why: a rule in CLAUDE.md is read and sometimes forgotten; the harness enforces it every time. Taken from claude-code-best-practice; its workflow packs and "keep going" Stop hook left out, as they clash with pstack (ADR 0002). (ADR 0003)

## The harness is one Go program, installed once per machine (21 Dec 2026)
`istack` ([istack-cli](https://github.com/irakli941/istack-cli)) replaces the `sh` and Perl scripts that every project carried a copy of: `istack check`, `istack docs`, `istack doctor` and `istack format-edited`. `harness/checks` stays in the project and names the rules level it is checked by (`istack: 1`). The pre-push hook stays a plain `sh` file that decides by itself, so it refuses a push to `main` even on a machine without istack. Why: a rule is only enforced by something that runs, and one tested program that behaves the same on every machine is easier to trust and to fix than a copy of scripts in each project. Go because it builds to a single file with nothing else to install, for macOS and Linux alike. (ADR 0004)

## One command merges, and it checks what it merges (22 Dec 2026)
`istack merge <n>` replaces "run the checks, paste the summary, then `gh pr merge`", and the deny list refuses the old way. With it came rules level 2: every review finding is answered, `istack prove` shows that a fix's test fails without the fix, a loosened check has a reason, and a pre-commit hook refuses keys. Why: running the checks first was only a rule in the text, so a merge could skip it, or merge a commit added after it. Left out: checks each time Claude stops, and a second agent that approves. (ADR 0006)

## The security page starts as a checklist, not an empty form (22 Dec 2026)
`docs/architecture/security.md` now comes with 29 rules that fit any app with users, each waiting for how it holds and its proof. They were compared with level 1 of OWASP ASVS 5.0.0, plus what a small app needs from levels 2 and 3. Why: an empty form makes every project find the same rules again, and one that is missing is never noticed. Left out: the rest of the 70 level 1 rules, because a list that takes a week to fill is not filled. The page says who needs the full standard.

## One command checks the whole app for security (22 Dec 2026)
`/security-check` goes through the checklist against the whole app, proves each rule, fixes what is safe to fix and tells the owner in plain words what is open. The owner runs it before launch and whenever they want. It first corrects what the page says that is no longer true; between runs, the review of every PR asks whether the change makes the page wrong. Why: nothing can tell that an app is about to launch, and filling a row at a time while building depends on remembering. Left out: a line at the start of each session that counts open rows, because a reminder that is always there stops being read. `/security-review` stays for a single change.

It reads the full OWASP chapters only for sign-in, payments and customer data, and looks for packages with known holes. Not now, by the owner's choice: the same two as blocks on every merge. If they are wanted later, the design is this. The package check runs only when a package list changed, compares with `main` and blocks new holes rated 7.0 or more and new malware; a missing scanner is an error. The review check asks for a written security review when a change touches sign-in, payments or customer data, found by words in the file paths plus paths the project names. Both have one way out, a written reason in the PR, and would come as a new rules level, so no project that passes today starts failing.

## One command updates the program and the project's files (22 Dec 2026)
`istack update` installs the latest release of the program and merges what is new in the template into the project, on a branch that goes through a pull request. `harness/version` holds the version a project has. Why: a project got its copy of these files on day one and never again, so each new rule or skill had to be carried over by hand. git merges three versions of a file, so what the project changed stays. Each release of the program names one commit of the template: one version for both, and the build's signature covers the files too. Left out: moving the shared rules out of the project, because then a project couldn't reword one; and updates that start by themselves, because someone may want to stay on an older version.

## Each project gets its own way to try the app (23 Dec 2026)
Once the first feature runs, `pstack:create-verification-skill` writes a `verify` skill for the project: how to start the app, use each feature the way a person does, and keep the proof. Every change to what the app does goes through it before the review. `pstack:maintain-verification-skill` goes through all features before a release. Why: pstack has both skills, but leaves it to someone to run them, and istack never said when. So how a change was tried depended on the session, or it wasn't tried.

After the first feature and not at setup, because the skill is only finished once it has driven the real app, and on day one there is none. The rule is in `CLAUDE.md`, so a project that is already running gets it with `istack update`. Once per pull request, because Claude Code otherwise runs a skill called `verify` before every commit, which costs a lot and shows little more. Left out: our own copy of the two skills, because pstack keeps them current. And a block on the merge: a program can see that "Proof" has text, not that someone tried the app.

## The security check runs Anthropic's tools instead of copying them (23 Dec 2026)
Compared with everything Anthropic publishes for this: the `/security-review` command in Claude Code, its [GitHub version](https://github.com/anthropics/claude-code-security-review), and the [Claude Security](https://code.claude.com/docs/en/claude-security) and [security guidance](https://code.claude.com/docs/en/security-guidance) plugins.

- **`/security-check` runs the Claude Security scan** in place of our one agent with one question. Why: it sends an agent to each part of the app, and up to three more try to disprove each finding. It keeps improving without us, and its licence doesn't let us copy it. Ours keeps what a scan of the code can't see: settings, accounts, backups, deleting personal data, packages, and a proof for each rule.
- **`/security-review` runs on a branch that changes sign-in, payments, customer data or a way in.** It was listed before a release, where it had nothing to read: it compares the branch with `main`, and by then everything is on `main`. The deep scan can read a branch too, but asks the owner each time.
- **The scan comes first, and we don't point it to our security page.** Why: it asks the owner a question before it starts, and a wrong line on our page could hide a hole from it.
- **Each hole is shown by a test, a request or a look** before it is fixed.
- **Four more rules, now 33:** how data from outside is parsed, crypto, keys in the code, and AI features. File paths, templates and certificate checks joined rows that were there.

Left out: the security guidance plugin, because it reviews every turn that changes a file, and that adds up. The GitHub version, because it needs a paid API key. `/security-review` never reports missing limits, outdated packages or text that tricks an AI, so the checklist keeps them. Our commit hook stays: it knows every kind of key Anthropic's does and more, and it refuses the commit where theirs warns. No new block on a merge, by the owner's choice.

## The parts that were only on paper get a check (23 Dec 2026)
We compared what this template promises with what really ran in projects that use it. The workflow, the review and the merge checks ran almost every time. Three parts hardly ever did, and nothing showed it.

- **`istack parts` lists each part, whether it is on, and when it was last used.** Claude Code tells istack each time a skill runs, and istack notes the name and the time, on this machine only. The docs checkup reads the list before a release. Why: a part that is switched on and never used looks the same as one that works.
- **A pull request says what it is: feature, fix or other.** `istack prove` was asked for only when the title started with "fix", and most fixes have another title. A wrong word is now a false statement, where a missing one was nobody's fault.
- **A feature needs a test and a line that says how it was tried in the running app,** or a written reason why not. This replaces the choice above to leave that block out. A program still can't see that someone tried the app, but it can refuse silence.
- **The formatter runs on each commit** and no longer after each edit. The old hook saw only Claude's edit tools, and Claude writes most files through the shell.

The rules for pull requests come as rules level 3, so a project that passes today still does until it updates. Left out: a merge that asks the log whether `/code-review` ran, because the log is on one machine and a review on another one counts too. Formatting after each shell command, because it would run on every command to catch the few that write a file. (ADR 0003, ADR 0006)

## Two gaps a project found (23 Dec 2026)
- **The rules for `git commit -n` and a force push hold after git's own options too.** `git commit -n` was refused, but `git -C <folder> commit -n` skipped the commit hook, and with it the look for keys. The same way round worked for a forced push. Each of these rules is now in the deny list twice, the second time with `git -*`, and `-c core.hooksPath=` is refused. A push to `main` gets no second rule, because the pre-push hook stops it anyway and the rule would refuse ordinary commit messages. Why not a program that reads each command: a deny rule needs nothing installed, and the hooks in `.githooks/` stay behind it. (ADR 0003)
- **`istack parts` says since when it counts, and what.** It showed 0 for three skills a session had used. Two had run before the hooks came into the project, in the middle of that session. The third was followed by running its script, which no hook sees. Left out: counting every command that touches a skill's folder, because editing or reviewing a skill would then count as using it.

## Claude is told about work that is only on this machine (23 Dec 2026)
Each time Claude stops, `istack unsaved` looks for files the session didn't commit and commits it didn't push, and tells Claude to save them on a branch. Why: twice in one day, in two projects, finished work was only on one computer: pages nobody had committed, and 35 commits nobody had pushed. `istack merge` refuses to merge while something isn't committed, but a session that ends without a merge never gets there.

- **Once for each file and commit,** and never twice in a row, so it can't keep Claude from stopping. What was there before the session is left out, because it can be someone else's.
- **Silent** while a subagent or `istack merge` still works, in plan mode, halfway through a merge or a rebase, and in a project without a remote.
- **A worktree counts when Claude worked there,** by a command that does more than look or by changing a file, and a branch when it was checked out in such a place. Another session may be in the middle of something in the others. The first version counted every worktree that was mentioned and every branch without a worktree, and a review showed that it would hand Claude another session's commits.
- **It asks Claude, and pushes nothing itself.** Only Claude can tell its own files from someone else's, and a page from a password.
- **It is a row in `istack parts` and not a guard in `istack doctor`,** so no project that passes today starts failing.

With it, two more ways round the deny list are closed: `git commit -qn` and `git push origin +branch`. (ADR 0003)

## What a project's history showed, tried before it went in (23 Dec 2026)
A project went back over everything it had merged and wrote down what the harness had let through. Each idea was then tried on the old code: fresh sessions that didn't know the faults, one with the old rules and one with the new. Only what found more, or saved a run, went in.

- **`whole-app-review` reads the code one part of the app at a time, before launch.** Why: a review of a change sees only that change, and the faults that were left sat between changes. On one part of the old code it found most of the faults that were known by then. Every one of them had passed a review.
- **Trying a change now names where faults hide:** the browser console, a page left open while something happens outside, the lowest plan, a lost connection. With the old rule a session found none of the known faults in three features. With this one it found more than half, in the same time.
- **`after <path>: <step>` in `harness/checks`** makes `istack merge` end with what is left to do by hand. Why: a merged change waited for a deploy that doesn't start by itself, and nothing said so.
- **A proof from `istack prove` holds when only a page in `docs/` changes after it.** Why: one line in a page asked for the same proof again.

Left out, because it changed nothing when we tried it: a rule on how to name a worktree in a review, and a rule to leave the checkout alone during a merge. Sessions did both without it, and the merge's refusal now says to use another worktree. "Look again after an action has ended" and "as a second person" found nothing extra either. Left out without a try: quick checks before slow ones, because `istack check` already runs them in the order they are written and stops at the first failure; and a rule that a cause has to be shown, because pstack's bug playbook asks for it.

## A spec that was never grilled doesn't get merged (23 Dec 2026)
In a project, Claude wrote a feature's plan in the cloud, asked itself some questions and showed it to the owner as if it had been grilled. The `grilling` skill had never run, and nothing noticed.

- **`istack merge` looks for a run of the `grilling` skill that named the spec.** Why a counted run and not the "Settled while grilling" section: specs without any run had that section filled in too. Why the path: matching by time gave wrong answers, because a spec is often grilled before its branch exists.
- **A page elsewhere in `docs/` with a spec's status line is refused.** Why: the plan that started this was a page in `docs/research/`.
- **A session without istack or pstack writes no code and says what is missing.** Why it is only a written rule: the cloud threads of a Claude project don't run a repository's hooks or its deny list, so no check of ours starts there. The merge, on the owner's computer, is where the spec is caught.

Left out: a block on writing code before the grilling, because it would also stop the small fixes that need no spec; a check that pstack was used, because a merge can't tell a change that needed it from one that didn't; and a judgment of how good the questions were. Rules level 4. (ADR 0006)

## Four weak spots, after a first day of building with it (29 Dec 2026)
The owner asked what was weak after a project had been built with istack for a day.

- **`istack prove` says "proved" only when the same test ran both times and failed on its own check.** Why: any failure counted, so code that no longer compiled without the fix was "proved", and so was a test name that matched nothing. It reads the reports of go test, vitest, jest and pytest. For another runner, `--failure '<text>'` names what the test prints, and that text has to be in the test. `--since <commit>` takes out only the fix when the code it fixes is new on the branch.
- **A session that merged a task is told to leave the next one to a fresh session,** and `istack merge` asks for a reason when it doesn't. Why: the rule was only text, and a session went past it until the owner asked, twice. Why not a hard stop: the owner may want to go on, and a question is no new task.
- **A PR brings `docs/hot.md` up to date and says what was decided in chat,** and `istack docs` finds a feature that the roadmap doesn't name. Why: decisions came faster than the pages changed. A program can't hear a chat, so this makes Claude answer the question; it can't tell whether the answer is right.
- **A change to only the `light:` paths needs no review, kind or proof.** Why: a changed word took the same steps as a payment. The project lists the paths and istack compares the files, so Claude can't call its own change small. Left out: a limit on the number of lines, because one line of code can lose money. Tests, guards and code beside the words are never light, and every check still runs.

- **No tests on GitHub Actions, the kit's own included.** Why: the owner wants them on their Mac.

Rules level 5, except for `istack prove`: a wrong "proved" is wrong at every level, so a proof from before has to be made again. (ADR 0006)

## Parallel sessions share one page (29 Dec 2026)
- **git keeps both lines when two sessions change `docs/hot.md`,** and `istack docs` warns from 3,000 characters and fails from 4,000. Why: three sessions side by side clashed there four times in one evening, because every PR brings the page up to date. Left out: a page for each session, because every session would then have to load all of them, and nobody takes the old ones away. The price is that an old line can stay beside its new one until someone takes it out.

## The cloud may build when a script says it can (30 Dec 2026)
The owner decided it: a cloud thread writes code only when istack and pstack work there.

- **`harness/cloud.sh` installs istack and what the project needs, tries each, and ends with "cloud: ready" or "NOT READY".** Why a script: every thread setting itself up by hand would skip a part and go on. Why `CLAUDE.md` has to name it: [a Claude project's cloud threads](https://code.claude.com/docs/en/claude-projects.md#what-threads-pick-up-from-your-repositories) don't run a repository's hooks, so nothing can start it.
- **Building there is allowed without Claude's blocked commands.** They don't load in those threads either, and nothing inside can switch them on. The git hooks do work: no push to `main`, no key in a commit. Skipping them and a force push are only a written rule there. The merge stays on the owner's computer, where every check runs again.
- **pstack is copied into the repository,** version 1.0.0, and the plugin is off. Why: a cloud thread loads skills from a repository and no plugin from its settings, and now every machine uses the same version. The price is 2.9 MB, and a new release comes only with `sh harness/copy-pstack.sh <release>`. Its session hook, which only said when to use it, is gone; `CLAUDE.md` says the same. (ADR 0002)

This replaces "a session without istack or pstack writes no code" for the cloud. (ADR 0004)

## Merging no longer needs the Mac (30 Dec 2026)
The owner asked why finished work is tested on their Mac at all, and wanted finished pieces joined in one branch and tested together there.

- **`istack merge` runs on a ready cloud machine too.** What stopped it was only that it asked GitHub with `gh pr`, which cloud sessions refuse. The same questions through `gh api` are allowed there, merging included; it was tried on GitHub between throwaway branches.
- **One turn to merge for all machines, in the branch `istack-ledger`.** Why a branch: a lock on the Mac can't be seen from the cloud, GitHub's own branch protection and merge queue aren't on the free plan, and a push that only adds a commit is something GitHub refuses when another machine was quicker.
- **A full check counts on every machine when the files are exactly the same.** Why: the Mac ran again what the cloud had just passed. The price: a fault that only a Mac shows isn't found by such a merge.
- **Several finished PRs are joined, tested once and merged once.** Why: each merge changes `main`, so ten waiting PRs meant ten full test runs. (ADR 0004, ADR 0006)

This replaces "the merge stays on the owner's computer" of the same day.
