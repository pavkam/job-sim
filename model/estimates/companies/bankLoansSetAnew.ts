/** Part of the loans of companies with a rate that stays which gets a new rate within a year. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const bankLoansSetAnew = {
  BRA: estimated(
    share(0.657),
    method.loansSetAnewDue,
    from.bcbScrData.at(
      'scrdata_202610.csv, cliente PJ, all but indexador Flutuantes, a_vencer_ate_90_dias and a_vencer_de_91_ate_360_dias over carteira_a_vencer',
      2026,
      '49.1% of what is owed at other rates is due within a year, 25.4% within 90 days. Purchases by card that cost no interest are left out',
    ),
  ),
  TUR: estimated(
    share(0.266),
    method.loansSetAnewDue,
    from.tcmbFsr20262.at(
      'Finansal İstikrar Raporu 2026-II, p. 63: loans in lira with a fixed rate still run for 11.7 months on average; p. 19, table III.2.1',
      2026,
      'Loans in lira with a fixed rate get a new rate as those of people do, 80.8% a year. Loans in foreign money are in the rest too, and the bank here doesn’t set their rate',
    ),
  ),
} satisfies ByCountry;
