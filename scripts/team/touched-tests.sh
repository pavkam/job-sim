#!/bin/sh
# Runs the tests that a landing can break, by what it changes against main. Used by land.sh and land-here.sh, in the tree that lands.
set -eu
touched() { ! git diff --quiet main HEAD -- "$@"; }
if touched data model scripts/build-data scripts/world docs/model; then
  npx vitest run --project logic scripts/build-data scripts/world || { echo "A test of the data fails, see above. A new method needs its formula as maths, see docs/engine/formulas.md."; exit 1; }
fi
# A new number for an effect changes every run, so it can break the engine's tests as much as new code can. About 80 seconds.
if touched src/engine src/contract src/scenario data/taxonomy model; then
  npx vitest run --project logic src/engine/model src/engine/contrast.test.ts src/engine/proofs src/scenario src/lessons src/different model || { echo "A test of the engine fails, see above. If the new number is right, mend the test in the same landing."; exit 1; }
fi
# The pages of the model may only name effects and indicators that exist. A page alone turned a published version red once.
if touched docs; then
  npx vitest run --project logic src/engine/model/run.test.ts -t "the evidence" || { echo "A page of the model names something that does not exist, see above."; exit 1; }
fi
# The pages say every effect, indicator and method in plain words. What they lack turns the whole check red. A few seconds.
npx vitest run --project logic src/how src/provenance src/sources || { echo "Something new has no plain words yet, see above: src/how/effects.ts, src/how/depends.ts, or for a source src/sources/terms.ts."; exit 1; }
