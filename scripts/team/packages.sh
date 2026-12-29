#!/bin/sh
# Installs the packages when package-lock.json is not the one they were installed from. Without a change it does nothing.
set -eu
want=$(git hash-object package-lock.json)
[ "$(cat node_modules/.from-lock 2>/dev/null || true)" = "$want" ] && exit 0
# Not "npm ci": it empties the folder first, under a server that runs from it.
npm install --silent --no-audit --no-fund
printf %s "$want" > node_modules/.from-lock
