/** Of the loans that companies already have in the money of the country at a rate that stays, the part that gets a new rate within a year. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const bankLoansSetAnew = {
  BRA: estimated(
    share(0.609),
    method.loansSetAnewDue,
    from.bcbScrData.at(
      'scrdata_202610.csv, cliente PJ, all but indexador Flutuantes and loans for trade abroad, a_vencer_ate_90_dias and a_vencer_de_91_ate_360_dias over carteira_a_vencer',
      2026,
      '46.5% of what is owed at other rates is due within a year, 25.0% within 90 days. Purchases by card that cost no interest are left out',
    ),
  ),
  SWE: estimated(
    share(0.513),
    method.loansSetAnewDue,
    from.scbLendingFixation.at(
      'Table FM5001AterstRtebind, counterparty sector 20, remaining fixation period up to three months and 3 months up to 1 year, less original period up to three months, 2026M11',
      2026,
      'Of the 786 billion kronor whose rate was fixed for longer, 40.8% get a new one within a year',
    ),
  ),
  TUR: estimated(
    share(0.808),
    method.loansSetAnewDue,
    from.tcmbFsr20262.at(
      'Finansal İstikrar Raporu 2026-II, p. 63: loans in lira with a fixed rate still run for 11.7 months on average, September 2026',
      2026,
      'The report has one figure for people and companies together. We take the loans to be repaid in equal parts',
    ),
  ),
} satisfies ByCountry;
