/**
 * How readily buyers of a whole kind of business can answer to its price at most, kind by kind in the United States. Its margin says it: a
 * seller whose customers answered more would earn more by asking less, even without any rival. The numbers of docs/model/price-by-kind.md,
 * "What the margin says about buyers". Run: node scripts/docs/margin_limit_trial.mjs
 */
import { records } from '../world/records.mjs';

const of = {};
for (const { iso3, indicator, category, value } of await records('facts')) {
  if (iso3 === 'USA' && category) {
    (of[category] ??= {})[indicator] = Number(value);
  }
}
const cuts = {};
for (const { effect_id: id, default: size } of await records('effects')) {
  const found = /^spending_cut_(.+)_(lower|upper)$/.exec(id);
  if (found) {
    (cuts[found[1]] ??= {})[found[2]] = Number(size);
  }
}
/** What each purchase is bought from, and the smallest staff at two ends as in losing_trial.mjs. */
const FROM = {
  eat_out_cheap: 'food_service',
  eat_out_full: 'food_service',
  travel: 'hotels',
  leisure: 'arts_sport',
  care: 'health',
  goods_everyday: 'retail',
  goods_durable: 'retail',
};
const ENDS = { 'most costs follow sales': [0.14, 0], 'most costs run on': [0.63, 1] };
for (const [purchase, kind] of Object.entries(FROM)) {
  const fact = of[kind];
  const more = (cuts[purchase].lower + cuts[purchase].upper) / 2;
  const cells = Object.entries(ENDS).map(([end, [staff, withDoor]]) => {
    const runs = fact.company_cost_interest + fact.company_cost_wear + fact.company_cost_rent;
    const others = Math.max(0, 1 - fact.company_cost_goods - fact.company_cost_pay - runs - fact.company_profit_left);
    const follows = fact.company_cost_goods + (1 - staff) * fact.company_cost_pay + (1 - withDoor) * others;
    const most = 1 / (1 - follows);
    return `${end}: ${(100 * follows).toFixed(0)}% follow, answer at most ${most.toFixed(1)}, so readiness at most ${(most / more).toFixed(2)}`;
  });
  console.log(`${purchase} (${more.toFixed(2)}% more with 1% more money). ${cells.join('. ')}`);
}
