# Security

The threat model and the checklist. `/security-check` goes through all of it against the whole app; run it before real people come in, and again whenever you want to know. A PR that changes something a row describes corrects that row.

Last full check: never.

## What we protect

| What | Why it matters |
|---|---|

Start with: people's personal data, their messages and files, the keys other services gave us, our own keys, money.

## Who might attack, and where requests come in
Every public route, and how each checks who is calling.

| Way in | Who can reach it | How we know who is calling |
|---|---|---|

Attackers to think of: a stranger sending forged requests, a bot filling in a public form, a customer looking for another customer's data, a leaked key, a harmful package, and someone writing text to trick an AI feature.

## Threats and what stops them
What is special to this product. The checklist below has what every app needs.

| Threat | What stops it | Proven by |
|---|---|---|

## Checklist

One row per rule. **How** names the file or the setting. **Proof** is a test that fails when the rule breaks, a try against the live app, or a dated look at a setting. A rule that doesn't apply says `not needed: <why>`. An empty row is an open question.

### Requests that come in
| Rule | How | Proof | ASVS |
|---|---|---|---|
| Input is checked on the server for type, length and range. A check in the browser is only a convenience. | | | 2.2.1, 2.2.2 |
| A webhook with a wrong or missing signature is refused before anything is saved. | | | |
| Requests have a size limit. An uploaded file is also checked for its real type, saved under a name we made, and never run. | | | 5.2.1, 5.2.2, 5.3.1, 5.3.2 |
| Sign-in and public forms have a limit per person and per minute that holds when requests arrive at the same moment. | | | 6.3.1 |
| No database query, command, file path, template or code is built by joining text from outside. | | | 1.2.4, 1.2.5, 1.3.2, 1.3.7, 5.3.2 |
| Data from outside is read by a parser that can't run code or open other files: no `pickle`, no unsafe YAML loading, no outside entities in XML. | | | 1.5.1, 1.5.2 |
| Text people wrote is shown as text, never as HTML. | | | 1.2.1, 1.2.3, 3.2.2 |
| Opening a link changes nothing. A change needs a POST that comes from our own pages. | | | 3.5.1, 3.5.3 |
| The server only fetches public addresses, and only redirects to addresses we know. | | | 1.3.6, 3.7.2 |
| An AI feature can do only what the code lets it, whatever a text it reads tells it to do. Its answer to one person never holds another's data. | | | |

### Sign-in and access
| Rule | How | Proof | ASVS |
|---|---|---|---|
| Every page and every action checks on the server who is asking and what they may do. | | | 8.2.1, 8.3.1 |
| One customer never sees or changes another's data, whatever id they put in a request. One test tries every route. | | | 8.2.2 |
| An answer holds only the fields that page needs. | | | 15.3.1 |
| Sign-in links and codes are random, work once and expire soon. | | | 6.4.1, 6.5.1, 11.5.1 |
| Signing in starts a new session. Signing out, or removing the person, ends it on the server. | | | 7.2.4, 7.4.1, 7.4.2 |
| The session cookie is `Secure`, `HttpOnly` and `SameSite`. | | | 3.3.1, 3.3.2, 3.3.4 |
| Passwords, if we keep any: at least 8 characters, not a common one, pasting works, and stored with a slow password hash. | | | 6.2.1, 6.2.4, 6.2.7, 11.4.2 |
| A signed token from outside is checked for its signature, its algorithm and its expiry. | | | 9.1.1, 9.1.2, 9.2.1 |
| The live app has no default account, test route or debug page. | | | 6.3.2, 13.4.2 |

### Data, keys and logs
| Rule | How | Proof | ASVS |
|---|---|---|---|
| No key is in the code, in its history or in anything the browser downloads. | | | 13.3.1 |
| Keys other people trusted us with are encrypted. Keys and links we hand out are stored only as a hash. | | | 11.3.2 |
| What we encrypt, hash or make unguessable uses the platform's own crypto library, with nothing homemade: no MD5, SHA-1 or `Math.random`. | | | 11.3.1, 11.3.2, 11.4.1, 11.5.1 |
| Nothing secret or personal is in a web address. | | | 14.2.1 |
| Logs and the error tracker hold no personal data and no keys. | | | 16.2.5 |
| An error page shows no code and no details from inside. | | | 16.5.1 |
| Each kind of personal data has a date when it is deleted, and can be deleted when its owner asks. | | | 14.2.7 |

### Hosting and accounts
| Rule | How | Proof | ASVS |
|---|---|---|---|
| Everything runs over HTTPS, browsers are told to insist on it, and our own calls to other services check the certificate. | | | 3.4.1, 12.2.1, 12.3.2 |
| Another site can't put our pages in a frame or read our answers, unless we named it. | | | 3.4.2, 3.4.6 |
| The database can't be reached from the internet. | | | |
| Every account that can change the live app has two-factor sign-in, and each key can do only its own job. | | | 13.2.2 |
| No package has a serious known hole that this app can reach. A serious one is fixed within 7 days, the rest at the next release. | | | 15.1.1, 15.2.1 |
| Backups exist, and restoring one was tried. | | | |
| There is a page in `docs/runbooks/` for a leak: stop it, replace the keys, find out who is affected, tell them. | | | |

The numbers point to the [OWASP Application Security Verification Standard 5.0.0](https://github.com/OWASP/ASVS/tree/v5.0.0_release/5.0/en), the public standard this list was compared with. It has 70 rules at level 1. This list is the short version for a small app; an app that handles payments itself, issues sign-ins to other apps, or holds health data needs the full one, and a review by a security expert.

## Known gaps
What isn't covered yet, how bad it would be, and what has to happen first.
