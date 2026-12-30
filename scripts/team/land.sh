#!/bin/sh
# Runs on the hub, started by sync.sh: rebases the received branch onto main and fast-forwards main.
set -eu
branch=$1
# The files of a branch are named with any slash as a dash, as sync.sh writes them.
name=$(printf %s "$branch" | tr / -)
repo=$(git rev-parse --show-toplevel)
incoming=$repo/.git/incoming
exec >"$incoming/$name.log" 2>&1
tree=$(mktemp -d)/land
# The link to the installed packages goes first, so that nothing cleans up through it.
trap 'rm -f "$tree/node_modules" 2>/dev/null || true; git -C "$repo" worktree remove --force "$tree" 2>/dev/null || true' EXIT
git fetch -q "$incoming/$name.bundle" "$branch"
git worktree add -q --detach "$tree" FETCH_HEAD
git -C "$tree" rebase -q main
(cd "$tree" && scripts/team/check-landing.sh HEAD) || exit 1
# Two halves that each build can still break together, so the merged data is built once more.
if cmp -s "$repo/package-lock.json" "$tree/package-lock.json"; then
  ln -s "$repo/node_modules" "$tree/node_modules"
else
  (cd "$tree" && npm ci --silent --no-audit --no-fund) || { echo "The new packages could not be installed."; exit 1; }
fi
(cd "$tree" && npm run --silent data) || { echo "The merged data does not build."; exit 1; }
if ! git -C "$tree" diff --quiet main HEAD -- data scripts/build-data; then
  (cd "$tree" && npx vitest run --project logic scripts/build-data) || { echo "A test of the data fails, see above. A new method needs its formula in data/formulas/methods.csv."; exit 1; }
fi
# What every build needs, and the quick tests that new data and new words break most often. A fault here stops everyone.
(cd "$tree" && npm run --silent format:check && npx tsc -b && npx vitest run src/how src/provenance src/sources src/design/values) || { echo "This does not build, so it was not landed. Mend it first."; exit 1; }
[ -z "$(git -C "$tree" status --porcelain -- . ':!node_modules')" ] || { echo "The build changed files that are in Git. Commit them first."; exit 1; }
# The hub's main worktree stays clean, so a fast-forward there is safe.
git merge -q --ff-only "$(git -C "$tree" rev-parse HEAD)"
scripts/team/packages.sh
git bundle create -q "$incoming/main.bundle" main
git log --oneline -1
