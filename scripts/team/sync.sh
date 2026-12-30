#!/bin/sh
# For team members on another computer: lands this branch on main at the hub and brings the newest main back.
# Usage, from a clean worktree on your own branch: scripts/team/sync.sh
# Commits travel as Git bundles through Rex. Say once where the hub is:
#   git config team.hub NAME && git config team.hubRepo /path/of/the/main/worktree
set -eu
hub=$(git config team.hub) && hub_repo=$(git config team.hubRepo) || { echo "Say where the hub is first, see the top of this script." >&2; exit 2; }
branch=$(git branch --show-current)
[ -n "$branch" ] && [ "$branch" != main ] || { echo "Run this on your own branch, not on main." >&2; exit 2; }
# Files are named after the branch, with any slash as a dash, so work/architect works too.
name=$(printf %s "$branch" | tr / -)
[ -z "$(git status --porcelain)" ] || { echo "Commit or drop your changes first." >&2; exit 2; }
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
# The newest main comes first, so that a fault which is already mended there doesn't stop this landing.
rex -S "$hub" run -s job-shock --focus=false --label "main-for-$name" --wait -c "$hub_repo" -- git bundle create -q ".git/incoming/$name-main.bundle" main
rex cp "$hub:$hub_repo/.git/incoming/$name-main.bundle" "$work/newest.bundle"
git fetch -q "$work/newest.bundle" main
git rebase -q FETCH_HEAD || { echo "Your branch conflicts with the newest main. Settle it, git rebase --continue, then run this again." >&2; exit 1; }
scripts/team/packages.sh
# What every build needs, and the quick tests that new data breaks most often. A landing that breaks them stops everyone.
HEAVY_QUEUE=landing HEAVY_SLOTS=1 scripts/team/heavy.sh sh -c 'npm run --silent data && npm run --silent format:check && npx tsc -b && npx vitest run src/how src/provenance src/sources src/design/values' || { echo "This does not build, so it was not landed. Mend it first." >&2; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "The build changed files that are in Git. Commit them first." >&2; exit 2; }
git bundle create -q "$work/$name.bundle" "$branch"
rex cp "$work/$name.bundle" "$hub:$hub_repo/.git/incoming/"
rex -S "$hub" run -s job-shock --focus=false --label "land-$branch" --wait -c "$hub_repo" -- env OLD_IS_MEANT="${OLD_IS_MEANT:-}" scripts/team/land.sh "$branch" || {
  echo "Did not land. The reason is in $hub:$hub_repo/.git/incoming/$name.log" >&2
  rex cp "$hub:$hub_repo/.git/incoming/$name.log" "$work/" && cat "$work/$name.log" >&2
  exit 1
}
rex cp "$hub:$hub_repo/.git/incoming/main.bundle" "$work/"
git fetch -q "$work/main.bundle" main
# The hub may have rebased the branch onto newer work of others. All of it is in main now, so the branch simply becomes main.
git reset -q --hard FETCH_HEAD
echo "Landed. $branch is now at main: $(git log --oneline -1)"
