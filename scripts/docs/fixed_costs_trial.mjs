/**
 * How a cost reaches the price, for one kind of business with invented numbers, through the engine's own function for closing. What follows
 * customers goes into the price at once. Rent and the smallest staff only decide how many places can live. The numbers of
 * docs/model/price-by-kind.md, "How a cost reaches the price". Run: node scripts/docs/fixed_costs_trial.mjs
 */
import { beginOpenPlaces } from '../../src/engine/model/openPlaces.ts';

/** The place of closing_trial.mjs. */
const PLACE = {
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
const LEARN_MONTHS = 37;
const MONTHS = [1, 12, 24, 60, 600];
const SAME = { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 };
const STORIES = {
  'nothing moves': {},
  'what follows customers 10% dearer': { dearer: { ...SAME, followsSales: 1.1 } },
  'smallest staff 10% cheaper': { dearer: { ...SAME, endsWithDoor: 0.9 } },
  'rent 20% dearer': { dearer: { ...SAME, rent: 1.2 } },
  '10% fewer customers': { customers: 0.9 },
  '30% fewer customers': { customers: 0.7 },
};
/** By how much what is left of a sale grows when places are farther apart: not at all, or as much as the way to them. */
const ENDS = { 'rivals all alike': 0, 'people go to the nearest': 1 };

for (const [story, { dearer = SAME, customers = 1 }] of Object.entries(STORIES)) {
  const { followsSales: follows } = PLACE.costs;
  const all = ['followsSales', 'endsWithDoor', 'rent'];
  const passedOn = all.reduce((sum, cost) => sum + PLACE.costs[cost] * (dearer[cost] - 1), 0);
  console.log(`${story}. If every cost went straight into the price: ${(100 * passedOn).toFixed(1)}`);
  for (const [end, farther] of Object.entries(ENDS)) {
    const places = beginOpenPlaces(PLACE);
    let [expected, open] = [1, 1];
    const run = Array.from({ length: MONTHS.at(-1) }, () => {
      expected += (customers - expected) / LEARN_MONTHS;
      const price = follows * dearer.followsSales + (1 - follows) * open ** -farther;
      const now = places.step({ customers, expected, price, dearer, setUp: 1 });
      // A price follows the places of the months before, so that this trial needs no second solver.
      open += (now.open - open) / 3;
      return { price, open: now.open, left: now.books.left };
    });
    const told = by => MONTHS.map(m => (100 * (by(run[m - 1]) - 1)).toFixed(1).padStart(7)).join('');
    console.log(`  ${end.padEnd(26)} price${told(now => now.price)}   places${told(now => now.open)}`);
  }
}

console.log('10% fewer customers, people go to the nearest, and buyers answer the price. Price, places and customers in the end');
for (const answers of [0, 0.35, 0.8, 1.25, 1.9, 2.4]) {
  const places = beginOpenPlaces(PLACE);
  const { followsSales: follows } = PLACE.costs;
  let [price, open, customers] = [1, 1, 1];
  for (let month = 0; month < 1200; month++) {
    price = follows + (1 - follows) / Math.max(open, 1e-3);
    customers = 0.9 * price ** -answers;
    open += (places.step({ customers, expected: customers, price, dearer: SAME, setUp: 1 }).open - open) / 3;
  }
  const told = [price, open, customers].map(now => (100 * (now - 1)).toFixed(1)).join(' / ');
  console.log(`  ${answers}% less for each 1% dearer (at most ${(1 / (1 - follows)).toFixed(2)} by the margin): ${told}`);
}
