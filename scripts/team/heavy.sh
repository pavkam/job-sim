#!/bin/sh
# Runs heavy commands in turn on this computer, two at a time: lint of everything, builds, browsers, videos.
# Whoever asked first goes first. HEAVY_SLOTS changes how many run at once, or for all worktrees: git config team.slots 1
# A landing has a queue of its own (HEAVY_QUEUE=landing), so that it never waits for a long suite. All else gives way to it.
# Usage: scripts/team/heavy.sh npm run check
set -u
# From four cores on there is room for two: one alone often keeps a single core busy while everybody waits.
cores=$(getconf _NPROCESSORS_ONLN)
slots=${HEAVY_SLOTS:-$(git config team.slots || true)}
[ -n "$slots" ] || slots=$([ "$cores" -ge 4 ] && echo 2 || echo 1)
line=${HEAVY_QUEUE:-heavy}
queue=${TMPDIR:-/tmp}/job-shock-$line.queue
mkdir -p "$queue"
ticket=$(date +%s)-$$
: >"$queue/$ticket"
trap 'rm -f "$queue/$ticket"' EXIT
trap 'exit 130' INT TERM

# The place in the queue, counting only those still alive.
place() {
  n=0
  for file in "$queue"/*; do
    name=${file##*/}
    if ! kill -0 "${name##*-}" 2>/dev/null; then rm -f "$file"; continue; fi
    n=$((n + 1))
    [ "$name" = "$ticket" ] && break
  done
  echo "$n"
}

while [ "$(place)" -gt "$slots" ]; do sleep 1; done
# Two commands at a time share the cores: tests take half of them each.
export VITEST_MAX_WORKERS="${VITEST_MAX_WORKERS:-$([ "$cores" -ge 4 ] && echo $((cores / 2)) || echo 1)}"
# What gets published has the right of way too, or its tests run out of time while everybody else works.
case $line in landing | release) "$@" ;; *) nice -n 10 "$@" ;; esac
