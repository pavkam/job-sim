// Replay the three sets of 31 December checks against the specific records
// they were made on. Never sign a new comparison on behalf of an earlier reviewer.
import assert from 'node:assert/strict';
import { model, ownIn } from '../world/records.mjs';
import { outlivedAt } from '../build-data/check.ts';
import { checks as migration } from './check_origins.mjs';
import { checks as beliefs } from './check_religion_names.mjs';
import { checks as economic } from './check_world_bank_rest.mjs';
const reviews = [...migration, ...beliefs, ...economic];
assert.equal(beliefs.length, 54);
assert.equal(reviews.length, 7612);
const { rows } = await model();
const key = c => [c.iso3, c.indicator, c.category].join('/');
const id = c => [key(c), c.checked_by, c.checked_on, c.check, c.note].join('/');
const wanted = new Set(reviews.map(c => c.indicator));
const own = ownIn(rows, 'checks', k => wanted.has(k));
const archived = new Map(
  rows.checks
    .map(r => r.cells)
    .filter(c => wanted.has(c.indicator))
    .map(c => [id(c), c]),
);
const facts = new Map(
  rows.facts
    .map(r => r.cells)
    .filter(c => wanted.has(c.indicator))
    .map(c => [key(c), c]),
);
assert.equal(new Set(reviews.map(key)).size, reviews.length);
for (const r of reviews) {
  const c = archived.get(id(r));
  const fact = facts.get(key(r));
  assert(c && fact && c.own === 'no' && !own(c), key(r) + ' missing independent check');
  assert(
    r.result === 'agrees' &&
      c.result === r.result &&
      Number(r.second_value) === Number(c.second_value),
    key(r) + ' comparison changed',
  );
  assert(
    c.seen_value !== '' &&
      Number(c.seen_value) === Number(fact.value) &&
      outlivedAt({ cells: c }, Number(fact.value), fact.year) === undefined,
    key(r) + ' previous value',
  );
}
console.log(
  'Replayed',
  reviews.length,
  'current independent checks including',
  beliefs.length,
  'reclassifications.',
);
