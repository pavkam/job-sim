#!/bin/sh
# Runs the tests that a landing can break, by what it changes against main. Used by land.sh and land-here.sh, in the tree that lands.
set -eu
touched() { ! git diff --quiet main HEAD -- "$@"; }
if touched data model scripts/build-data scripts/world docs/model; then
  npx vitest run --project logic scripts/build-data scripts/world || { echo "A test of the data fails, see above. A new method needs its formula as maths, see docs/engine/formulas.md."; exit 1; }
fi
# A new number for an effect changes every run, so it can break the engine's tests as much as new code can.
# Five long tests, half of the time, are left to GitHub, which runs everything before a version goes out.
if touched src/engine src/contract src/scenario data/taxonomy model; then
  npx vitest run --project logic src/engine/model src/engine/proofs src/scenario src/lessons model \
    --exclude '**/lessons/claims.test.ts' --exclude '**/engine/contrast.test.ts' --exclude '**/more-work.test.ts' --exclude '**/model/mistakes.test.ts' || { echo "A test of the engine fails, see above. If the new number is right, mend the test in the same landing."; exit 1; }
fi
# The short half of the comparison of two countries: a fact that a run reads newly must be in one of its groups. Ten seconds.
if touched src/engine src/contract model/effects; then
  npx vitest run --project logic src/engine/contrast.test.ts -t "in exactly one group" || { echo "Put the new fact into a group of FACTS, see above."; exit 1; }
fi
# A new effect must be known to the range of a run. About 75 seconds.
if touched model/effects src/engine/range.ts; then
  npx vitest run --project logic src/engine/range.test.ts || { echo "The range of a run does not know a new effect, see above."; exit 1; }
fi
# The pages of the model may only name effects and indicators that exist. A page alone turned a published version red once.
if touched docs; then
  npx vitest run --project logic src/engine/model/run.test.ts -t "the evidence" || { echo "A page of the model names something that does not exist, see above."; exit 1; }
fi
# What was worked out from other numbers has to follow from them. Only the scripts whose numbers this landing changes, 15 seconds each.
if touched model data/taxonomy scripts/data; then
  node scripts/data/stale.mjs --since main || { echo "Numbers that follow from yours are out of date, see above. Run the scripts it names, then npm run data."; exit 1; }
fi
# Scripts that work numbers out read their tables by name. A number that no table holds is never handed to them. 15 seconds.
if touched model scripts/data; then
  npx vitest run --project logic scripts/data/stale.test.ts -t "outside the tables" || { echo "Give these numbers a table in scripts/data/lib/parts.mjs, and its enterer in entered.mjs. Then run the scripts that read them."; exit 1; }
fi
# The first months of a world are handed on before its last. They must be the same as in the finished run. 15 seconds.
if touched src/engine; then
  npx vitest run --project logic src/engine/parts.test.ts || { echo "The months of a world that are handed on early went wrong, see above."; exit 1; }
fi
# The pages say every effect, indicator and method in plain words. What they lack turns the whole check red. A few seconds.
npx vitest run --project logic src/how src/provenance src/sources || { echo "Something new has no plain words yet, see above: src/how/effects.ts, src/how/depends.ts, or for a source src/sources/terms.ts."; exit 1; }
