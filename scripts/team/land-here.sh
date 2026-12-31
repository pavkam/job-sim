#!/bin/sh
# Lands the branch of this worktree on main, on the computer that holds the main worktree.
# Usage, from your clean worktree after your quick checks: scripts/team/land-here.sh
set -eu
# One landing at a time on this computer, first come, first served. Two at once would test for minutes, and one would have to start again.
if [ -z "${LANDING_ALONE:-}" ]; then
  LANDING_ALONE=1 HEAVY_QUEUE=landing HEAVY_SLOTS=1 exec "$(git rev-parse --show-toplevel)/scripts/team/heavy.sh" "$0" "$@"
fi
# The first worktree of a repository is the one that others are added to.
main_tree=$(git worktree list --porcelain | sed -n '1s/^worktree //p')
[ -z "$(git status --porcelain)" ] || { echo "Commit or drop your changes first." >&2; exit 2; }
git rebase -q main
scripts/team/packages.sh
scripts/team/check-landing.sh HEAD
# GitHub checks the format of everything. Here only of what this landing changes.
git diff --name-only --diff-filter=d -z main HEAD | xargs -0 npx prettier --check --ignore-unknown --log-level warn ||
  { echo "Format these with npx prettier --write, commit and land again." >&2; exit 1; }
# So does lint, which GitHub runs over everything. A number without its source stops there.
git diff --name-only --diff-filter=d -z main HEAD -- '*.ts' '*.tsx' '*.js' '*.mjs' | xargs -0 -r npx eslint --max-warnings 0 --no-warn-ignored ||
  { echo "Mend what lint found above, commit and land again." >&2; exit 1; }
npx tsc -b
# Data that lacks its formula, its source or its check turns main red for everyone.
npm run --silent data
scripts/team/touched-tests.sh
# Words that break the rules of the interface turn main red as well. It takes a second.
npx vitest run --project logic src/design/values
git -C "$main_tree" merge -q --ff-only "$(git rev-parse HEAD)"
(cd "$main_tree" && scripts/team/packages.sh)
git log --oneline -1
