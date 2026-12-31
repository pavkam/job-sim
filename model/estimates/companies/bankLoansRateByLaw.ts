/** Of what companies owe to banks in the money of the country, the part whose rate the law or a program of the state sets. No number means that none was found. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const bankLoansRateByLaw = {
  BRA: estimated(
    share(0.277),
    method.loansRateByLaw,
    from.bcbScrData.at(
      'scrdata_202610.csv, cliente PJ',
      2026,
      'Loans of the state’s development bank, for farms, homes and exports. Those with a set purpose that follow the rate of the bank aren’t in it. Of all these loans 17.2% pay such a reference rate and 9.0% stay fixed until they are repaid',
    ),
  ),
} satisfies ByCountry;
