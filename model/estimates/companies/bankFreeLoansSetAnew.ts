/** Of the loans of companies in the money of the country, at a rate that stays and that no law sets, the part that gets a new rate within a year. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const bankFreeLoansSetAnew = {
  BRA: estimated(
    share(0.966),
    method.loansSetAnewDue,
    from.bcbScrData.at(
      'scrdata_202610.csv, cliente PJ, all but indexador Flutuantes, loans for trade abroad and origem Com destinação específica, a_vencer_ate_90_dias and a_vencer_de_91_ate_360_dias over carteira_a_vencer',
      2026,
      'Of what companies owe at a rate that neither follows the central bank nor is set by law, 63.5% is due within a year, 37.6% within 90 days. Purchases by card that cost no interest are left out',
    ),
  ),
} satisfies ByCountry;
