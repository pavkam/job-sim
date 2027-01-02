// The second look at the numbers on artificial intelligence and robots that we worked out ourselves: where a place has no index, the world, and work
// that no US occupation matches. The published numbers they start from are not checked here.
// Run: node scripts/data/check_technology_fills.mjs [--write] [--verify]   (without either it only calculates)
// It needs no download. See docs/research/checking_training_and_technology.md
import assert from 'node:assert/strict';
import { model } from '../world/records.mjs';
import { average, middle, reviewOf, total } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';

if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
const records = await model();
const reviews = reviewOf(records, 'job-shock-dev', '2027-01-02', [
  'ai_preparedness',
  'robot_exposure',
]);
const scope = reviews.facts.filter(fact => reviews.state(fact) === 'open');
const places = new Map(readTable('data/taxonomy/countries.csv').map(c => [c.iso3, c]));
const indexes = reviews.facts.filter(f => f.indicator === 'ai_preparedness');
const published = indexes.filter(f => f.quality === 'modelled');
const workers = new Map(
  records.rows.facts
    .map(r => r.cells)
    .filter(f => f.indicator === 'workforce')
    .map(f => [f.iso3, Number(f.value)]),
);
const SLOPE = Number(
  /default slope (\d+\.\d+)/.exec(reviews.known('WLD', 'ai_preparedness').note)[1],
);

/** The middle of places with the same income in the same region, or with the same income alone where fewer than three are found. */
const filled = iso3 => {
  const own = places.get(iso3);
  const alike = published.filter(f => places.get(f.iso3).income_level === own.income_level);
  const near = alike.filter(f => places.get(f.iso3).region === own.region);
  const used = near.length < 3 ? alike : near;
  return [middle(used.map(f => Number(f.value))), used.length];
};
/** The index at which the world starts as far as all places do together. */
const world = () => {
  const us = Number(reviews.known('USA', 'ai_preparedness').value);
  const used = indexes.filter(f => f.iso3 !== 'WLD' && workers.has(f.iso3));
  const starts = total(
    used.map(f => workers.get(f.iso3) * Math.exp(SLOPE * (Number(f.value) - us))),
  );
  return [us + Math.log(starts / total(used.map(f => workers.get(f.iso3)))) / SLOPE, used.length];
};

const open = {};
for (const fact of scope) {
  const { iso3, category, quality, source_id } = fact;
  if (quality !== 'estimated') {
    open[source_id] = (open[source_id] ?? 0) + 1;
    continue;
  }
  let second;
  let how;
  if (category === 'subsistence') {
    const rows = ['farm_market', 'forest_fish', 'farm_labour'];
    second = average(rows.map(kind => Number(reviews.known('WLD', 'robot_exposure', kind).value)));
    how =
      'The mean of the three other kinds of farm work, added up again. Those three are not checked yet.';
  } else {
    const [value, count] = iso3 === 'WLD' ? world() : filled(iso3);
    second = value;
    how =
      (iso3 === 'WLD'
        ? 'Worked out again from the words of the method, with the workers of ' + count + ' places.'
        : 'The middle of ' + count + ' places, chosen again from the words of the method.') +
      (iso3 === 'WLD'
        ? ' Weighted by the workers of our records, which the ILO estimates, and not by those of the World Bank. That changes nothing in three digits.'
        : '') +
      ' The indexes of the IMF behind it are not checked yet.';
  }
  reviews.add(fact, second, how, {
    rounded: Math.abs(second - Number(fact.value)) < 0.00051 ? Number(fact.value) : second,
  });
}
console.log('Checked', reviews.checks.length, 'of', scope.length, 'open', JSON.stringify(open));
assert.equal(reviews.checks.length, 20);
await reviews.save();
