/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const profitsAbroad: readonly Effect[] = [
  effect({
    id: 'profit_abroad_payout_share',
    cause: 'profit_owned_abroad',
    outcome: 'primary_income_abroad',
    form: 'share',
    default: 0.61,
    low: 0.45,
    high: 0.88,
    unit: "share of a foreign owner's profit that is paid out to it within the year, rather than reinvested in the country",
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'IMF BOP, debit: D_F5_D42S (dividends on direct investment equity) over D_F5_D4S (all direct investment income on equity, with reinvested earnings), 2021-2023 summed, 160 countries; median and middle half',
    confidence: 'medium',
    note: 'What is reinvested stays in the country for now, as investment by the company; it still belongs to the owner abroad. Financial centres where the owner is a holding company pass most income on; the share swings with profits from year to year.',
    sources: [from.imfPayments],
  }),
];
