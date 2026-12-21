# {{PROJECT}}: what it does

The scope. Nothing outside this page gets built without the owner's yes.

## What it is
{{PRODUCT_SUMMARY}}

## Who it is for
{{AUDIENCE}}

## Status words
Used the same way here, in PRs and in every message to the owner.

| Word | Means |
|---|---|
| planned | In scope, not yet finished on `main`. Once work starts, the status line of its spec says how far it is |
| built | All of it on `main` with passing tests, switched off or never run against the real thing |
| on | Switched on for users |
| tested live | Run end to end against the real service or device, with the date and how |

"On" and "tested live" are separate facts. A feature can be one without the other, so write both.

## Features
A feature past "planned" links to its spec: `[Name](specs/name.md)`. "Tested live" is "no", or the date and how. `harness/docs-lint` compares each row with its spec.

| Feature | Status | Tested live |
|---|---|---|
| {{FEATURE}} | planned | no |

## On hold

## Not doing
