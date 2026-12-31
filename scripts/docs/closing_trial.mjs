/**
 * The numbers of docs/model/closing.md: one kind of business with invented numbers, through the engine's own function. It prints the
 * tables of that page. Run: node scripts/docs/closing_trial.mjs
 */
import { beginOpenPlaces } from '../../src/engine/model/openPlaces.ts';

const MONTHS = [1, 6, 12, 24, 60, 600];
/** Months in which news about sales is taken for lasting. */
const LEARN_MONTHS = 37;
/** All invented. What each means is said in openPlaces.ts. */
const USUAL = {
  costs: { followsSales: 0.2, endsWithDoor: 0.55, rent: 0.15, debts: 0.04 },
  leaseYears: 5,
  reserves: 0.11,
  closing: 0.08,
  otherReasons: 0.044,
  newLuck: 0.2,
  lasts: 0.625,
  buildMonths: 11,
  asked: 0.1,
};
const KINDS = {
  '45% of the closures are for money': {},
  '21% of the closures are for money': { otherReasons: 0.0632 },
  '64% of the closures are for money': { otherReasons: 0.0288 },
  'money for half as long': { reserves: 0.055 },
  'money for twice as long': { reserves: 0.22 },
  'luck lasts ten years': { newLuck: 0.1, lasts: 0.56 },
  'luck lasts three years': { newLuck: 0.3, lasts: 0.71 },
  'all luck lasts': { lasts: 1 },
};
const SAME = { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 };
const STORIES = {
  'no shock': () => ({ customers: 1 }),
  '-1%': () => ({ customers: 0.99 }),
  '-10%': () => ({ customers: 0.9 }),
  '-30%': () => ({ customers: 0.7 }),
  '-50%': () => ({ customers: 0.5 }),
  '-30% for six months': m => ({ customers: m <= 6 ? 0.7 : 1 }),
  'staff 3% dearer': () => ({ customers: 1, dearer: { ...SAME, endsWithDoor: 1.03 } }),
};
const row = (name, cells) => console.log(`  ${name.padEnd(22)}${cells.map(cell => cell.padStart(8)).join('')}`);

for (const [name, changes] of Object.entries(KINDS)) {
  const kind = { ...USUAL, ...changes };
  const { spread, closing, losing, newPlaceCosts } = beginOpenPlaces(kind);
  console.log(
    `${name}: spread ${spread.toFixed(3)}, closing a year ${closing.toFixed(3)}, losing money ${(100 * losing).toFixed(1)}%, a new place costs ${newPlaceCosts.toFixed(2)} years of sales`,
  );
  row('places open after', MONTHS.map(m => `${m} m`));
  const debts = [];
  for (const [story, news] of Object.entries(STORIES)) {
    const places = beginOpenPlaces(kind);
    let expected = 1;
    const run = Array.from({ length: MONTHS.at(-1) }, (_, k) => {
      const now = news(k + 1);
      expected += (now.customers - expected) / LEARN_MONTHS;
      return places.step({ price: 1, dearer: SAME, setUp: 1, expected, ...now });
    });
    row(story, MONTHS.map(m => (100 * (run[m - 1].open - 1)).toFixed(1)));
    const failed = run.slice(0, 12).map(now => now.debtsFail.closed + now.debtsFail.runOn);
    debts.push([story, failed.reduce((sum, one) => sum + one, 0)]);
  }
  console.log(`  debts that fail in the first year, % of all: ${debts.map(([story, part]) => `${story} ${(100 * part).toFixed(1)}`).join(', ')}`);
}
