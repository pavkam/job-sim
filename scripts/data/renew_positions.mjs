import { review } from './lib/review-edition.mjs';
import { pairIndicators, comparePairs } from './lib/position-pairs.mjs';
import { amounts, compareAccounts } from './lib/stock-income.mjs';
import { profitIndicators, compareProfits } from './lib/profit-owners-check.mjs';
const methods = { pairs: comparePairs, accounts: compareAccounts, profits: compareProfits };
const requested = process.argv.slice(2).filter(s => !s.startsWith('--'));
const r = await review(['gdp', ...pairIndicators, ...amounts, ...profitIndicators, 'labour_share']);
for (const name of requested.length ? requested : Object.keys(methods)) {
  const before = r.checks.length;
  await methods[name](r);
  console.log(name, r.checks.length - before, 'signed');
}
await r.save();
