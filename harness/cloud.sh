#!/bin/sh
# Makes a cloud session able to build and test this project: istack, the git hooks, and what the
# project needs. Claude runs it first in every cloud session (CLAUDE.md); the threads of a Claude
# project don't run the hooks in .claude/settings.json, so nothing starts it by itself. On the
# owner's Mac it does nothing.
#
# It ends with one line. Only "cloud: ready" allows writing code and merging. A second run takes a few seconds.
set -u
[ "${CLAUDE_CODE_REMOTE:-}" = true ] || { echo "cloud: not a cloud session, nothing to do"; exit 0; }
cd "$(dirname "$0")/.." || exit 1

log=$(mktemp)
bin=$HOME/.local/bin # ahead of the image's own programs on the PATH
mkdir -p "$bin"
PATH=$bin:$PATH
missing=''
# need <what> <command...>: runs it, and remembers what doesn't work, with the end of its output.
need() {
  what=$1
  shift
  if "$@" >"$log" 2>&1; then
    echo "ok       $what"
  else
    echo "MISSING  $what"
    grep -v "^ *$" "$log" | tail -n 8 | sed 's/^/         /'
    missing="$missing${missing:+, }$what"
  fi
}

# The release this project was last updated with. Its installer checks the download's checksum.
# A project that was never updated has no harness/version, and gets the latest one.
version=$(sed -n 's/^istack \(v[0-9.]*\),.*/\1/p' harness/version 2>/dev/null)
[ -n "$version" ] ||
  version=$(basename "$(curl -fsSLI -o /dev/null -w '%{url_effective}' https://github.com/irakli941/istack-cli/releases/latest)")
install_istack() {
  [ "$(istack version 2>/dev/null)" = "$version" ] && return
  curl -fsSL "https://raw.githubusercontent.com/irakli941/istack-cli/$version/install.sh" |
    ISTACK_VERSION=$version ISTACK_INSTALL_DIR=$bin sh && [ "$(istack version)" = "$version" ]
}
need "istack $version" install_istack

git config core.hooksPath .githooks
need "git hooks (istack doctor)" istack doctor
# doctor reads the blocked commands and Claude's hooks in .claude/settings.json, but the threads of
# a Claude project never load them, and nothing in here can switch them on.
echo "note     blocked commands and Claude's hooks may not run here. Their rules still hold: no"
echo "         --no-verify, no force push, no rm -rf, no live service (ADR 0008), and no merge except"
echo "         with istack merge. Git itself refuses a push to main and a key."

# Only a copy in the repository reaches every cloud thread (ADR 0002). Whether Claude lists its
# skills can't be seen from here.
need "pstack $(head -n 1 harness/pstack)" test -f .claude/skills/poteto-mode/SKILL.md
echo "note     no poteto-mode among the skills you can call? Then this session is not ready either."
echo "         An agent of pstack is not among your agent types? Start general-purpose instead, and"
echo "         have it read .claude/agents/<name>.md first."

# The project's own: its language, its packages, its test database and browser. Each one is a
# `need` line that installs it and tries it, such as:
#   need "packages" npm ci --ignore-scripts
#   need "one test" npx vitest run src/one.test.ts

rm -f "$log"
if [ -n "$missing" ]; then
  echo "cloud: NOT READY, write no code. Missing: $missing"
  exit 1
fi
echo "cloud: ready"
