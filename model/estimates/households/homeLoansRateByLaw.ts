/** Of the home loans that people already have, the part whose rate the law or a program of the state sets. No number means that none was found. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const homeLoansRateByLaw = {
  BRA: estimated(
    share(0.997),
    method.loansRateByLaw,
    from.bcbScrData.at(
      'scrdata_202610.csv, cliente PF, modalidade Financiamentos imobiliários',
      2026,
      'They pay the reference rate TR, which follows from a formula in the law, and a margin fixed in the contract. A few follow prices. Of all these loans 96.1% pay such a reference rate and 0.2% stay fixed until they are repaid',
    ),
  ),
} satisfies ByCountry;
