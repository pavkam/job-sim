/** Of all else that people owe in the money of the country, at a rate that stays and that no law sets, the part that gets a new rate within a year. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const otherFreeLoansSetAnew = {
  BRA: estimated(
    share(0.55),
    method.loansSetAnewDue,
    from.bcbScrData.at(
      'scrdata_202610.csv, cliente PF, all but modalidade Financiamentos imobiliários, all but indexador Flutuantes, loans for trade abroad and origem Com destinação específica, a_vencer_ate_90_dias and a_vencer_de_91_ate_360_dias over carteira_a_vencer',
      2026,
      'Of what people, homes left out, owe at a rate that neither follows the central bank nor is set by law, 43.0% is due within a year, 16.3% within 90 days. Purchases by card that cost no interest are left out',
    ),
  ),
} satisfies ByCountry;
