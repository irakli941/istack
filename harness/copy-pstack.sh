#!/bin/sh
# Copies one release of pstack into .claude/, where the Mac and the cloud both find it. A cloud
# thread loads skills and agents from the repository, but no plugin (ADR 0002). To change release:
#   sh harness/copy-pstack.sh v1.0.0
# harness/pstack names the release and what came with it, so the next copy takes the old one out.
set -eu
version=${1:?name a release, such as v1.0.0: https://github.com/michael-denyer/pstack-claude/releases}
cd "$(dirname "$0")/.."

tmp=$(mktemp -d)
trap 'rm -r "$tmp"' EXIT
git clone -q --depth 1 --branch "$version" -c advice.detachedHead=false \
  https://github.com/michael-denyer/pstack-claude "$tmp/pstack"
from=$tmp/pstack/plugins/pstack

mkdir -p .claude/skills .claude/agents
touch harness/pstack
sed 1d harness/pstack | while read -r old; do rm -r ".claude/$old"; done
echo "$version" >harness/pstack
for path in "$from"/skills/* "$from"/agents/*.md; do
  name=${path#"$from"/}
  if [ -e ".claude/$name" ]; then
    echo "$name is the project's own already. Rename one of the two." >&2
    exit 1
  fi
  cp -R "$path" ".claude/$name"
  echo "$name" >>harness/pstack
  # Its own tests, most of its size, stay out.
  find ".claude/$name" \( -name test -o -name tests -o -name '*.test.*' \) -prune -exec rm -r {} +
  # A plugin's skills and agents are called pstack:<name>. A copy's have no such prefix.
  grep -rl 'pstack:[a-z]' ".claude/$name" | while read -r file; do
    sed 's/pstack:\([a-z]\)/\1/g' "$file" >"$tmp/file" && cat "$tmp/file" >"$file"
  done || true
done

# pstack takes itself for a plugin in two places. swap <file> <from> <to>: from is a sed pattern.
swap() {
  sed "s#$2#$3#" "$1" >"$tmp/file"
  if cmp -s "$1" "$tmp/file"; then
    echo "$1 no longer says \"$2\". Read what it says now about agents, and change this script." >&2
    exit 1
  fi
  cat "$tmp/file" >"$1"
}
# shellcheck disable=SC2016 # backticks that belong to the text
swap .claude/skills/poteto-mode/SKILL.md \
  'Plugin agents register under the plugin namespace\. The bare name `poteto-agent` errors\.' \
  'When it is not among your agent types, as in the cloud, use `general-purpose` and start its prompt with `Read <path> before anything else.`, with the full path of `.claude/agents/poteto-agent.md`. The other agents in that folder work the same way.'
# shellcheck disable=SC2016
swap .claude/agents/poteto-agent.md \
  'With no path, before any other work, search .* tell your parent\.' \
  'With no path, read `.claude/skills/poteto-mode/SKILL.md` in this repository.'

echo "pstack $version is copied. Look at the change with git diff before you commit it."
