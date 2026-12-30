#!/bin/sh
# Puts main, or an older state of it that was checked, on GitHub, as one commit on top of what was published before. The history of single steps stays here.
# Run it after each fix that has landed.
# First scripts/team/publish.sh --next "What is new" [commit]: it goes to the branch next, where GitHub runs all checks and changes no website.
# Once they pass: scripts/team/publish.sh --checked COMMIT, with the commit that the first step printed. It becomes main as it is.
# Without either, the checks have to have passed here before.
set -eu
target=main
case ${1:-} in --next) target=next; shift ;; --checked) target=checked; shift ;; esac
message=${1:?Say what is new}
remote=git@github.com:pavkam/job-sim.git
there=$(git ls-remote "$remote" refs/heads/main | cut -f1)
if [ "$target" = checked ]; then
  commit=$(git rev-parse --verify "$message^{commit}")
  [ "$(git rev-parse "$commit^")" = "$there" ] || { echo "$commit doesn't follow what is on GitHub now. Begin again with --next." >&2; exit 1; }
  [ "$(git ls-remote "$remote" refs/heads/next | cut -f1)" = "$commit" ] || { echo "$commit isn't what the branch next holds." >&2; exit 1; }
  git push "$remote" "$commit:refs/heads/main"
  git branch -f public "$commit"
  echo "Published $commit"
  exit 0
fi
state=$(git rev-parse --verify "${2:-main}^{commit}")
git merge-base --is-ancestor "$state" main || { echo "$state isn't on main." >&2; exit 1; }
before=$(git rev-parse -q --verify refs/heads/public || true)
[ "$there" = "$before" ] || { echo "GitHub has changes that aren't here. Bring them into main first, then: git branch -f public $there" >&2; exit 1; }
# The request holds the user's own messages, so it isn't published.
GIT_INDEX_FILE=$(git rev-parse --absolute-git-dir)/publish.index
export GIT_INDEX_FILE
trap 'rm -f "$GIT_INDEX_FILE"' EXIT
git read-tree "$state"
# Only in the index of our own above. By force, as an older state than the one checked out here may hold another text.
git rm -q --force --cached --ignore-unmatch docs/REQUEST.md
tree=$(git write-tree)
commit=$(git commit-tree "$tree" ${before:+-p "$before"} -m "$message")
if [ -n "${DRY_RUN:-}" ]; then echo "$commit"; exit 0; fi
if [ "$target" = next ]; then
  # Only this script writes to next, and what it held before is either main or was turned down.
  git push --force "$remote" "$commit:refs/heads/next"
  echo "Checking $commit"
  exit 0
fi
git push "$remote" "$commit:refs/heads/main"
git branch -f public "$commit"
echo "Published $commit"
