# Decisions

Each entry: the decision, then why. Add new ones at the bottom with a date. Lasting technical choices also get a record in `docs/adr/` (`docs/adr/README.md` says when); end the line with its number, for example "(ADR 0003)".

## Hard blocks and formatting are enforced, not written (21 Dec 2026)
A general deny list in `.claude/settings.json` (`--no-verify`, force push, push to `main`, `rm -rf`), project-specific blocks chosen in the setup grilling and on each scope change, and a formatter hook after each edit with `check format` before merge. Why: a rule in CLAUDE.md is read and sometimes forgotten; the harness enforces it every time. Taken from claude-code-best-practice; its workflow packs and "keep going" Stop hook left out, as they clash with pstack (ADR 0002). (ADR 0003)
