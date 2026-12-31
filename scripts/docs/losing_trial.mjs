/**
 * How many companies should have no profit, by the rule for closing (docs/model/closing.md), and how many of them don't, kind by kind in
 * the United States. The costs, closings, their reasons and the money that companies hold are facts. What nobody publishes is run at two
 * ends. Nothing is set by the companies without a profit: they are the test. Run: node scripts/docs/losing_trial.mjs
 */
import { beginOpenPlaces } from '../../src/engine/model/openPlaces.ts';
import { records } from '../world/records.mjs';

const of = {};
for (const { iso3, indicator, category, value } of await records('facts')) {
  if (iso3 === 'USA' && category) {
    (of[category] ??= {})[indicator] = Number(value);
  }
}
/** The smallest staff as a part of all staff, from studies, and the other costs: whether they follow sales or end with the door. */
const ENDS = {
  'most costs follow sales': { staff: 0.14, others: 0 },
  'most costs run on': { staff: 0.63, others: 1 },
};
/** No fact by kind. Leases of 5 years, two kinds of luck as in Japan. */
const SAME = { leaseYears: 5, newLuck: 0.2, lasts: 0.625, buildMonths: 11, asked: 0.1 };
const percent = part => (100 * part).toFixed(0).padStart(4);
const rows = [];
for (const [kind, fact] of Object.entries(of)) {
  const goods = fact.company_cost_goods;
  const reasons = fact.closings_for_money;
  if (goods === undefined || reasons === undefined) {
    continue;
  }
  const pay = fact.company_cost_pay;
  const rent = fact.company_cost_rent;
  const after = fact.company_cost_interest + fact.company_cost_wear;
  const others = Math.max(0, 1 - goods - pay - rent - after - fact.company_profit_left);
  const found = Object.values(ENDS).map(({ staff, others: withDoor }) => {
    const door = staff * pay + withDoor * others;
    const follows = goods + (1 - staff) * pay + (1 - withDoor) * others;
    try {
      const places = beginOpenPlaces({
        ...SAME,
        costs: { followsSales: follows, endsWithDoor: door, rent, debts: fact.company_cost_interest },
        // Cash is counted in months of all costs, the reserves in years of what runs on.
        reserves: ((fact.cash_months / 12) * (follows + door + rent + after)) / (door + rent),
        closing: fact.employers_closing,
        otherReasons: fact.employers_closing * (1 - reasons),
      });
      return { losing: places.losingAfter(after), spread: places.spread };
    } catch {
      return undefined;
    }
  });
  rows.push({ kind, found, real: fact.companies_without_profit });
}
const told = one => (one ? `${percent(one.losing)}% (spread ${one.spread.toFixed(2)})` : 'no spread fits   ');
console.log(`${'No profit after interest and wear'.padEnd(20)} | ${Object.keys(ENDS).join(' | ')} | tax records`);
for (const { kind, found, real } of rows) {
  console.log(kind.padEnd(20), found.map(told).join(' | '), '|', `${percent(real)}%`);
}
