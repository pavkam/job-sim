#!/bin/sh
# Refuses a landing that undoes the work of others: a file that goes back to an older version, or files that vanish.
# Usage: scripts/team/check-landing.sh [branch or commit] [base], compared with main. Set OLD_IS_MEANT=1 when it is on purpose.
set -eu
tip=${1:-HEAD}
base=${2:-main}
[ "${OLD_IS_MEANT:-}" = 1 ] && exit 0
git merge-base --is-ancestor "$base" "$tip" || { echo "Rebase onto main first." >&2; exit 1; }
found=$(mktemp)
trap 'rm -f "$found"' EXIT
git diff --no-renames --raw --abbrev=40 "$base" "$tip" | while read -r _ _ _ new status path; do
  if [ "$status" = D ]; then
    echo "  deleted: $path"
  elif [ "$status" = M ] && git log -n 60 --format= --raw --no-renames --abbrev=40 "$base" -- "$path" | awk '{print $3}' | grep -qx "$new"; then
    echo "  back to an older version: $path"
  fi
done >"$found"
if [ -s "$found" ]; then
  echo "This landing would undo work that is on main:" >&2
  cat "$found" >&2
  echo "Usually a commit made from an older tree. If it is meant, set OLD_IS_MEANT=1 and say why in the commit." >&2
  exit 1
fi
