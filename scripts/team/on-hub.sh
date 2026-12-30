#!/bin/sh
# Runs a heavy command on another computer, on the last commit of this branch, and shows the end of what it said. Nothing lands.
# Browser tests go to the computer for test runs where one is set, all else to the hub, which has more memory. To set one, once for
# each clone:
#   git config team.runner HOST && git config team.runnerRepo /path/to/its/clone && git config team.runnerPath /path/to/its/node/bin
# If others work there too and share a queue for heavy commands, ours wait in it: git config team.runnerQueue /path/to/its/command
# Usage: scripts/team/on-hub.sh npx vitest run --project logic src/engine
set -eu
case "$*" in *playwright*) host=$(git config team.runner || true) ;; *) host= ;; esac
if [ -n "$host" ]; then
  repo=$(git config team.runnerRepo)
  # One at a time there. A command from afar reads no shell profile, so the way to its Node is said here.
  settings="HEAVY_SLOTS=1 PATH=$(git config team.runnerPath):/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin $(git config team.runnerQueue || true)"
else
  # On the hub itself nothing needs to travel.
  host=$(git config team.hub) || exec scripts/team/heavy.sh "$@"
  repo=$(git config team.hubRepo)
  settings=
fi
branch=$(git branch --show-current)
name=$(printf %s "$branch" | tr / -)
[ -z "$(git status --porcelain)" ] || echo "Not committed, so not tried there: $(git status --porcelain | wc -l) files." >&2
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git bundle create -q "$work/$name-try.bundle" "$branch"
rex cp "$work/$name-try.bundle" "$host:$repo/.git/incoming/"
code=0
# shellcheck disable=SC2086 # Several settings, none with a space.
rex -S "$host" run -s job-shock --focus=false --label "try-$name" --wait -c "$repo" -- env $settings scripts/team/heavy.sh scripts/team/try.sh "$branch" "$@" || code=$?
rex cp "$host:$repo/.git/incoming/$name-try.log" "$work/"
tail -n "${LINES_SHOWN:-60}" "$work/$name-try.log"
exit "$code"
