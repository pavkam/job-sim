/**
 * What people buy when one kind of thing gets cheaper or dearer than the rest, by the rule of docs/model/price-by-kind.md, for the
 * households of the United States. What they cut when they have less is measured. How ready they are to move their spending is the number
 * that owners have in docs/model/rate.md, run at its ends. Run: node scripts/docs/price_by_kind_trial.mjs
 */
import { records } from '../world/records.mjs';

const budgets = {};
const weights = {};
for (const { iso3, indicator, category, value } of await records('facts')) {
  if (iso3 !== 'USA') {
    continue;
  }
  if (indicator === 'spending_share_by_band') {
    const [tenth, kind] = category.split(/[^a-z0-9_]+/);
    (budgets[tenth] ??= {})[kind] = Number(value);
  } else if (indicator === 'consumption_share_by_band') {
    weights[category] = Number(value);
  }
}
const cuts = {};
for (const { effect_id: id, default: size } of await records('effects')) {
  const found = /^spending_cut_(.+)_(lower|upper)$/.exec(id);
  if (found) {
    (cuts[found[1]] ??= {})[found[2]] = Number(size);
  }
}
/** Eating out is one line in the budgets and two in the cuts. */
const cutOf = (kind, half) =>
  kind === 'eat_out'
    ? (cuts.eat_out_cheap[half] + cuts.eat_out_full[half]) / 2
    : cuts[kind]?.[half];

/** One tenth of the households: what they spend on each kind but rent, and by how much they cut it when they have 1% less. */
const households = Object.entries(budgets).map(([tenth, spent]) => {
  const half = Number(tenth.slice(1)) <= 5 ? 'lower' : 'upper';
  const kinds = Object.keys(spent).filter(kind => kind !== 'rent' && spent[kind] > 0);
  const all = kinds.reduce((sum, kind) => sum + spent[kind], 0);
  const raw = kinds.map(kind => ({ kind, part: spent[kind] / all, cut: cutOf(kind, half) ?? 1 }));
  // Who has 1% less spends 1% less in all, so the mean over the budget is 1.
  const mean = raw.reduce((sum, { part, cut }) => sum + part * cut, 0);
  return {
    weight: weights[tenth] * all,
    kinds: raw.map(one => ({ ...one, cut: one.cut / mean })),
  };
});

/** What a household buys of each kind against before, when prices move and it has as much money as before. */
function buys({ kinds }, prices, ready) {
  const priceOf = kind => prices[kind] ?? 1;
  const at = worth => kinds.map(({ kind, cut }) => (worth * priceOf(kind)) ** (-ready * cut));
  const spends = worth =>
    at(worth).reduce((sum, bought, k) => sum + kinds[k].part * priceOf(kinds[k].kind) * bought, 0);
  // What a dollar more would be worth to them: the more it is, the less they spend.
  let [low, high] = [1e-9, 1e9];
  for (let n = 0; n < 200; n++) {
    const middle = Math.sqrt(low * high);
    [low, high] = spends(middle) > 1 ? [middle, high] : [low, middle];
  }
  return at(high);
}

const NAMES = [...new Set(households.flatMap(({ kinds }) => kinds.map(({ kind }) => kind)))];
const total = kind =>
  households.reduce((sum, { weight, kinds }) => sum + weight * (kinds.find(one => one.kind === kind)?.part ?? 0), 0);
const STORIES = {
  'all 10% cheaper': Object.fromEntries(NAMES.map(kind => [kind, 0.9])),
  'care 10% cheaper': { care: 0.9 },
  'care 10% dearer': { care: 1.1 },
  'eating out 10% dearer': { eat_out: 1.1 },
  'food at home 10% dearer': { food_home: 1.1 },
  'leisure 30% cheaper': { leisure: 0.7 },
};
console.log('Part of all but rent:', NAMES.map(kind => `${kind} ${((100 * total(kind)) / households.reduce((sum, { weight }) => sum + weight, 0)).toFixed(1)}%`).join(', '));
for (const [story, prices] of Object.entries(STORIES)) {
  console.log(story);
  for (const ready of [0.06, 0.35, 0.8]) {
    const bought = Object.fromEntries(NAMES.map(kind => [kind, 0]));
    for (const household of households) {
      buys(household, prices, ready).forEach((times, k) => {
        const { kind, part } = household.kinds[k];
        bought[kind] += household.weight * part * times;
      });
    }
    const moves = NAMES.map(kind => `${kind} ${(100 * (bought[kind] / total(kind) - 1)).toFixed(1)}`);
    console.log(`  readiness ${ready}: ${moves.join(', ')}`);
  }
}

/** What all households buy of one kind, against before. */
const allBuy = (kind, prices, ready) =>
  households.reduce((sum, household) => {
    const k = household.kinds.findIndex(one => one.kind === kind);
    return k < 0 ? sum : sum + household.weight * household.kinds[k].part * buys(household, prices, ready)[k];
  }, 0) / total(kind);
console.log('How much dearer a kind gets when a part of it is missing and nothing comes from abroad');
for (const [kind, missing] of [['energy', 0.02], ['food_home', 0.05], ['eat_out', 0.05], ['care', 0.05]]) {
  const dearer = [0.06, 0.35, 0.8].map(ready => {
    let [low, high] = [1, 1000];
    for (let n = 0; n < 60; n++) {
      const middle = Math.sqrt(low * high);
      [low, high] = allBuy(kind, { [kind]: middle }, ready) > 1 - missing ? [middle, high] : [low, middle];
    }
    return `${(100 * (high - 1)).toFixed(0)}%`;
  });
  console.log(`  ${kind}, ${100 * missing}% less: ${dearer.join(', ')}`);
}
