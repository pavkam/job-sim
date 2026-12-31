/** Of all else that people owe in the money of the country, the part whose rate the law or a program of the state sets. No number means that none was found. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const otherLoansRateByLaw = {
  BRA: estimated(
    share(0.164),
    method.loansRateByLaw,
    from.bcbScrData.at(
      'scrdata_202610.csv, cliente PF',
      2026,
      'Mostly loans to farmers, at a fixed rate that the National Monetary Council sets each year for new loans. Of all these loans 0.6% pay such a reference rate and 15.2% stay fixed until they are repaid',
    ),
  ),
} satisfies ByCountry;
