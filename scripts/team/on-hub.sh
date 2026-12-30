#!/bin/sh
# Runs a heavy command on another computer, on the last commit of this branch, and shows the end of what it said. Nothing lands.
# It goes to the computer for test runs where one is set, else to the hub. To set one, once for each clone:
#   git config team.runner HOST && git config team.runnerRepo /path/to/its/clone && git config team.runnerPath /path/to/its/node/bin
# Usage: scripts/team/on-hub.sh npx vitest run --project logic src/engine
set -eu
if host=$(git config team.runner); then
  repo=$(git config team.runnerRepo)
  # One at a time there. A command from afar reads no shell profile, so the way to its Node is said here.
  settings="HEAVY_SLOTS=1 PATH=$(git config team.runnerPath):/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
else
  host=$(git config team.hub) && repo=$(git config team.hubRepo) || { echo "Say where the hub is first, see the top of sync.sh." >&2; exit 2; }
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
