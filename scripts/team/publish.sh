#!/bin/sh
# Puts main, or an older state of it that was checked, on GitHub, as one commit on top of what was published before. The history of single steps stays here.
# The lead runs it after each fix that has landed. Usage: scripts/team/publish.sh "What is new" [commit]
set -eu
message=${1:?Say what is new}
state=$(git rev-parse --verify "${2:-main}^{commit}")
git merge-base --is-ancestor "$state" main || { echo "$state isn't on main." >&2; exit 1; }
remote=git@github.com:pavkam/job-sim.git
there=$(git ls-remote "$remote" refs/heads/main | cut -f1)
before=$(git rev-parse -q --verify refs/heads/public || true)
[ "$there" = "$before" ] || { echo "GitHub has changes that aren't here. Bring them into main first, then: git branch -f public $there" >&2; exit 1; }
# The request holds the user's own messages, so it isn't published.
GIT_INDEX_FILE=$(git rev-parse --absolute-git-dir)/publish.index
export GIT_INDEX_FILE
trap 'rm -f "$GIT_INDEX_FILE"' EXIT
git read-tree "$state"
git rm -q --cached --ignore-unmatch docs/REQUEST.md
tree=$(git write-tree)
commit=$(git commit-tree "$tree" ${before:+-p "$before"} -m "$message")
if [ -n "${DRY_RUN:-}" ]; then echo "$commit"; exit 0; fi
git push "$remote" "$commit:refs/heads/main"
git branch -f public "$commit"
echo "Published $commit"
