# Architecture

How the system works today, in plain words. It follows a slim [arc42](https://arc42.org); draw diagrams in Mermaid at [C4](https://c4model.com) levels: the whole system, then its programs, then the parts of one program. Threats are in [security.md](security.md), reasons in the [decision records](../adr/README.md).

Checked against `main`: not yet. (The `docs-checkup` skill keeps this line: date and last PR.)

Fill each section in the PR that first makes it true. An empty section means nothing is there yet.

## 1. Context
What the system does, who uses it, and every outside service it talks to: what goes there, whose account and key.

## 2. Building blocks
The programs that run and the parts inside them. Background jobs: name, what starts it, what happens when it fails.

| Part | Job | Changing it also touches |
|---|---|---|

The last column names what breaks first, in the code and outside it: a webhook address registered elsewhere, a scheduled job, another repo. Nothing in the code points at those, so they are written here or found out the hard way.

Whatever the language, the code keeps three layers apart, and lint rules hold them there ([ADR 0003](../adr/0003-guardrails-as-checks.md)):

| Layer | Holds | Folder |
|---|---|---|
| Core | The logic. Knows nothing about screens. | {{CORE_FOLDER}} |
| Services | The only code that calls outside services. Checks each answer before returning it. | {{SERVICES_FOLDER}} |
| Screens | What people see. | {{SCREENS_FOLDER}} |

## 3. Runtime scenarios
The two or three paths that matter most, step by step, including what happens on a retry.

## 4. Data
Main records, which personal data we keep, how long, and how it is deleted.

## 5. Deployment
Environments, hosting, how a deploy happens, settings, monitoring.

## 6. Quality and risks
Limits we work within, what happens when each outside service is down, known risks.

## 7. Glossary
One row per word we use in a particular way.
