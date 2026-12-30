/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const profitsReceived: readonly Effect[] = [
  effect({
    id: 'profit_abroad_reference',
    cause: 'profit_owned_abroad',
    outcome: 'household_income',
    form: 'share',
    default: 0.1096,
    low: 0.067,
    high: 0.1413,
    unit: 'share of company profits owned abroad in the 12 EU countries whose household dividends set profit_payout_households',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'profit_owned_abroad of DEU, ESP, GRC, FRA, ITA, NLD, AUT, BEL, FIN, PRT, SWE, DNK, weighted by GDP times one minus the labour share, 2021-2023 (scripts/data/profits_received.mjs)',
    confidence: 'medium',
    note: 'Unweighted 0.141; weighted without the Netherlands (0.66, a holding-company centre) 0.067. DEU 0.03, ESP 0.07, GRC 0.03, FRA 0.08, ITA 0.04, NLD 0.66, AUT 0.12, BEL 0.22, FIN 0.12, PRT 0.10, SWE 0.14, DNK 0.10.',
    sources: [from.imfPayments, from.wbGdpUsd],
  }),
];
