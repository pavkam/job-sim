/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const tradePrices: readonly Effect[] = [
  effect({
    id: 'trade_price_years',
    cause: 'relative_price',
    outcome: 'trade_volume',
    form: 'elasticity',
    default: 2,
    low: 0.9,
    high: 4.4,
    unit: 'per cent more goods bought from one country instead of another for each 1% that its prices fall against the other',
    lagMonths: 102,
    appliesTo: 'WLD',
    locator:
      'Bajzik et al. 2019, PDF p. 5: over 3,524 estimates from 42 studies the mean is 2, corrected for publication bias and for weak methods. Low: PDF p. 17, 0.9, the mean of the long-run estimates corrected for publication bias alone. High: Table 6, PDF p. 32, 4.4, the upper end of the 95% interval for all countries. Boehm, Levchenko and Pandalai-Nayar 2023, abstract: about 2 in the long run, reached after 7 to 10 years, so the lag is their middle, 102 months',
    confidence: 'medium',
    note: 'Two methods agree on 2: a survey of studies and what happened when countries changed their tariffs. Both are means over goods and countries. Raw materials answer more, special goods less. The interval in Table 6 begins below zero (-0.3), which would mean that buyers turn to what got dearer, so the low end is the lowest corrected mean instead.',
    sources: [from.bajzikArmington, from.boehmTradeElasticities],
  }),
  effect({
    id: 'trade_price_first_year',
    cause: 'relative_price',
    outcome: 'trade_volume',
    form: 'elasticity',
    default: 0.9,
    low: 0.76,
    high: 1.03,
    unit: 'per cent more goods bought from one country instead of another within a year for each 1% that its prices fall against the other',
    lagMonths: 12,
    appliesTo: 'WLD',
    locator:
      'Bajzik et al. 2019, PDF p. 17: 0.9, the mean of the short-run estimates, the same with and without the correction for publication bias. High: Table 3, PDF p. 18, 1.03, the highest corrected mean of the short run (stem-based method). Low: Boehm, Levchenko and Pandalai-Nayar 2023, abstract: 0.76 in the short run',
    confidence: 'medium',
    note: 'It is never above trade_price_years: buyers change suppliers slowly. Where Bajzik et al. count only what they hold to be the best methods, the short run comes out as high as the long run (2.0, Table 7). We keep the lower means, because Boehm et al. follow the same tariffs over time and see it rise.',
    sources: [from.bajzikArmington, from.boehmTradeElasticities],
  }),
];
