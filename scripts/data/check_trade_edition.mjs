// No network. Recheck a group by name, or all groups with no names. --apply saves and --verify checks the saved comparisons.
import { review } from './lib/review-edition.mjs';
import { currencies, invoiceReview } from './lib/invoice-review.mjs';
import { travel, travelReview, commodities, commodityReview } from './lib/trade-values.mjs';
import { machines, machineReview, demand, demandReview } from './lib/figaro-review.mjs';
import { mining, miningReview } from './lib/mining-review.mjs';
import { markets, marketReview } from './lib/markets-review.mjs';
const reviews = {
  markets: [markets, marketReview],
  mining: [mining, miningReview],
  machines: [machines, machineReview],
  demand: [demand, demandReview],
  travel: [travel, travelReview],
  commodities: [commodities, commodityReview],
  currencies: [currencies, invoiceReview],
};
const requested = process.argv.slice(2).filter(a => !a.startsWith('--'));
const chosen = requested.length ? requested : Object.keys(reviews);
const checks = await review(chosen.flatMap(k => reviews[k][0]));
for (const name of chosen) {
  const count = checks.checks.length;
  await reviews[name][1](checks);
  console.log(name, checks.checks.length - count, 'comparisons');
}
await checks.save();
