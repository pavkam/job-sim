#!/bin/sh
# Runs on the hub, started by on-hub.sh: the received branch in a folder of its own, its data built, then the command.
set -eu
branch=$1
shift
name=$(printf %s "$branch" | tr / -)
repo=$(git rev-parse --show-toplevel)
incoming=$repo/.git/incoming
exec >"$incoming/$name-try.log" 2>&1
tree=$(mktemp -d)/try
# The link to the installed packages goes first, so that nothing cleans up through it.
trap 'rm -f "$tree/node_modules" 2>/dev/null || true; git -C "$repo" worktree remove --force "$tree" 2>/dev/null || true' EXIT
git fetch -q "$incoming/$name-try.bundle" "$branch"
git worktree add -q --detach "$tree" FETCH_HEAD
cd "$tree"
if cmp -s "$repo/package-lock.json" package-lock.json; then
  ln -s "$repo/node_modules" node_modules
else
  npm ci --silent --no-audit --no-fund
fi
npm run --silent data >/dev/null
# A port of its own, since browser tests of others may run beside this.
export E2E_PORT="${E2E_PORT:-$((5200 + $$ % 700))}"
"$@"
