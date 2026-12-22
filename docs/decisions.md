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
`/security-check` goes through the checklist against the whole app, proves each rule, fixes what is safe to fix and tells the owner in plain words what is open. The owner runs it before launch and whenever they want. Why: nothing can tell that an app is about to launch, and filling a row at a time while building depends on remembering. Left out: a line at the start of each session that counts open rows, because a reminder that is always there stops being read. `/security-review` stays for a single change.
