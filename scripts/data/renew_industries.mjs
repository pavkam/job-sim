import assert from 'node:assert/strict';
import { review } from './lib/review-edition.mjs';
import { manufacturing, lawFirms, otherIndustries } from './lib/industry-checks.mjs';

const reviews = await review(['sector_value_added']);
const replaced = [];
const submit = (iso, category, second, note, options, archived) => {
  const f = reviews.known(iso, 'sector_value_added', category);
  const rounded = Number(second.toPrecision(5));
  if (f.method_id === 'm_industry_accounts' || !reviews.eligible(f)) {
    assert.equal(rounded, archived, iso + '/' + category);
    replaced.push(iso + '/' + category);
    return;
  }
  reviews.audit(f, second, note, { ...options, rounded });
};
const errors = [];
for (const group of [manufacturing, lawFirms, otherIndustries]) {
  try {
    group({ ...reviews, submit });
  } catch (e) {
    console.error(group.name, e);
    errors.push(group.name);
  }
}
if (errors.length) {
  throw Error('Failed ' + errors.join(', '));
}
console.log(
  'Recalculated',
  reviews.checks.length,
  'current,',
  replaced.length,
  'since replaced,',
  reviews.needsReader.length,
  'awaiting another reader',
);
console.log('Replaced', replaced.join(' '));
assert.equal(reviews.checks.length + replaced.length + reviews.needsReader.length, 448);
assert.equal(replaced.length, 52);
await reviews.save();
