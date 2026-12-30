Kind: <!-- feature, fix or other. More than one can fit: "feature, fix".
feature   people can do something new
fix       something worked wrong, and now it doesn't, whatever the title says
other     the rest -->

## Why

## What changed

Decided in chat: <!-- "nothing", or what the owner decided while this was made and the page that has it now. -->

## Proof
Tried: <!-- what you did in the running app with the `verify` skill, and what you saw. A feature needs this line. When it can't be tried: "Not tried: <why>". -->

<!-- Then how far it is: built, or tested live (docs/product.md says what each means). -->

## Review
<!-- Run /code-review, then one line for each finding:
- fixed: <what>
- later: <what, and where it is written down>
- dismissed: <what, and why>
With none: No findings -->

<!-- Six more lines, each only when it applies:
No test: <why>            a feature that no test can check.
No failing test: <why>    a bug fix no test can catch. Otherwise run `istack prove`.
Docs unchanged: <why>     work that changes nothing docs/hot.md or docs/product.md says.
Same session: <why>       a second task in one session, such as a brief with several PRs.
No grilling run: <why>    a spec whose grilling this machine didn't count: where it ran, or why it didn't.
Guards changed: <why>     a changed check, hook, deny rule or linter setting, or a test that is gone. -->

## Local checks
<!-- `istack merge <n>` writes this. -->

## Screenshots
<!-- When the PR changes something people see: the changed screens from the running app, as ![what it shows](link) or <img src="link">, not only file names. If none can be taken, write "No screenshots:" and why, on its own line. `istack check` looks for it. -->
