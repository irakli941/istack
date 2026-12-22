---
name: security-check
description: Check the whole app against the security checklist, fix what is safe to fix, and tell the owner in plain words what is still open. Use when the owner types /security-check, asks whether the app is safe, or is about to launch or let real people in. For one change, use /security-review instead.
---

# Security check

The whole app against `docs/architecture/security.md`, on the newest `main`. The code and the live app are the evidence. What the page already says is only a claim, so check filled rows again.

Try things only on our own app, with test accounts and made-up data. Read live settings; leave them as they are.

1. **List the ways in.** Find every route, webhook, form, job and API in the code, and fill "What we protect" and "Who might attack, and where requests come in". Done when each one in the code has a row that says how we know who is calling.
2. **Walk the checklist, row by row.** For each rule, find where the code or a setting holds it and write that under **How**. Then prove it and write the test, the try or the dated look under **Proof**. A test counts once you have seen it fail with the protection taken out. A rule this app has no use for gets `not needed: <why>`. For sign-in, payments, uploads or personal data, read the matching chapter of the standard linked under the checklist too, and add what matters for this app as a row.
3. **Look for known holes in the packages** the app ships with, using the package tool's own audit command or [osv-scanner](https://google.github.io/osv-scanner/). For each serious one, find out whether this app can reach it.
4. **Get a second look.** Send a fresh subagent the repo's path and this only: "Read-only. Find ways a stranger, or a customer with an account, could see or change what isn't theirs, get in as someone else, or read a secret. For each, give the file and line and the exact request." Confirm each finding yourself before you count it.
5. **Fix what you found,** the worst first, each in its own small PR with a test that failed before the fix. These go to the owner instead, in `docs/owner-todo.md` with exact steps: anything that needs their password, payment or account, deletes data, signs people out or changes a live setting. A leaked key is one: it has to be replaced at the service it opens, today.
6. **Bring the page up to date in one PR.** Every row has How and Proof, or `not needed: <why>`, or stands under "Known gaps" with how bad it is and what would close it. Write the date and the commit in the "Last full check" line.
7. **Tell the owner,** in a few plain lines without jargon:
   - whether real people can come in now: yes, or not yet and what is missing;
   - what was wrong and is fixed;
   - what is still open, and what could happen because of it;
   - what only they can do.

   Say "I found no serious hole", never "the app is secure". An app that handles payments itself or holds sensitive data also needs a security expert, so say that when it applies.

Done when every row is answered, every serious hole is fixed or on the owner's list, and the owner has the report.
