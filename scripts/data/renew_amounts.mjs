import { taxReview, revenue } from './lib/tax-checks.mjs';
import { review } from './lib/review-edition.mjs';
import {
  indicators,
  consumptionReview,
  healthReview,
  unusualReview,
  worldReview,
} from './lib/amount-checks.mjs';
import { debt, householdReview } from './lib/debt-checks.mjs';
const selected = process.argv.slice(2).filter(s => !s.startsWith('--'));
const methods = {
  tax: taxReview,
  health: healthReview,
  consumption: consumptionReview,
  debt: householdReview,
  other: unusualReview,
  world: worldReview,
};
const checks = await review([...indicators, ...debt, ...revenue]);
const errors = [];
for (const name of selected.length ? selected : Object.keys(methods)) {
  const before = checks.checks.length;
  try {
    await methods[name]({ ...checks, add: checks.audit });
    console.log(name, checks.checks.length - before, 'signed');
  } catch (error) {
    console.error(name, error);
    errors.push(name);
  }
}
if (checks.needsReader.length) {
  console.log(
    'Further reader needed for',
    checks.needsReader.map(c => [c.iso3, c.indicator, c.category].join('/')).join(' '),
  );
}
if (errors.length) {
  throw Error('Failed ' + errors.join(', '));
}
await checks.save();
