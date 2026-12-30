#!/bin/sh
# For team members on another computer: runs a heavy command on the hub, on the last commit of this branch, and shows the end
# of what it said. Nothing lands. Usage: scripts/team/on-hub.sh npx vitest run --project logic src/engine
set -eu
hub=$(git config team.hub) && hub_repo=$(git config team.hubRepo) || { echo "Say where the hub is first, see the top of sync.sh." >&2; exit 2; }
branch=$(git branch --show-current)
name=$(printf %s "$branch" | tr / -)
[ -z "$(git status --porcelain)" ] || echo "Not committed, so not tried there: $(git status --porcelain | wc -l) files." >&2
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git bundle create -q "$work/$name-try.bundle" "$branch"
rex cp "$work/$name-try.bundle" "$hub:$hub_repo/.git/incoming/"
code=0
rex -S "$hub" run -s job-shock --focus=false --label "try-$name" --wait -c "$hub_repo" -- scripts/team/heavy.sh scripts/team/try.sh "$branch" "$@" || code=$?
rex cp "$hub:$hub_repo/.git/incoming/$name-try.log" "$work/"
tail -n "${LINES_SHOWN:-60}" "$work/$name-try.log"
exit "$code"
