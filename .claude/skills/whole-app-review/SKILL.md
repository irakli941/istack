---
name: whole-app-review
description: Review the code of the whole app, one part at a time, and fix what it finds. Use before launch or a big release, or when the owner asks whether the whole app was reviewed. For one change, use /code-review; for security, security-check.
---

# Whole-app review

A review of a change sees only that change. What this finds sits between changes: two jobs that touch the same record, a rule one screen keeps and another forgets, a case nobody owned. The findings live on one page in `docs/`, `whole-app-review.md`, so any session can carry on.

1. **Split the app** by what it does for people, such as "orders" or "chats", with its screens, jobs, webhooks and data together. Code that writes the same data belongs in one part. About five parts fit a mid-size app. Write the page with the date, the commit, the parts and their folders, and give it a row in `docs/README.md`. Done when every source folder is in a part.
2. **Review each part** on the newest `main`:

   `/code-review medium --include-pre-existing --max-findings all the whole current code, not a diff, of <part> in <path of the checkout>: <its folders and files>. Look for <what would hurt people most here>, two jobs or requests at the same moment, an event that comes late, twice or out of order, and broken "Rules that are never broken" of CLAUDE.md. Report only what you verified in the code, with the concrete sequence that goes wrong.`

   Name the harm in plain words: "a message sent twice or without permission", "money counted wrong", "one customer sees another's data". Without the two options it leaves out bugs that are already on `main`, which here is all of them, and stops at its usual number of findings. The number stays chosen, so give the next ordinary review `--max-findings default`.
3. **Check each finding in the code yourself,** then write it down: `- [ ] O1 <file>: <what happens to whom>`. One you can't confirm is left out. Done when every part has its list or "nothing found".
4. **Fix in groups,** one PR for each part, what loses data, money or trust first. Each is `Kind: fix`, with a failing test for every finding. Run `istack prove` on each test by itself, because one that fails is enough for it. The PR ticks what it fixed; what stays open gets its reason on the page.
5. **Tell the owner** in a few plain lines: what could have gone wrong for people, what is fixed, and what is open.
