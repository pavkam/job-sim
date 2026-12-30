/** Of small companies with employees of this kind, the share whose cash covers three months or more of all their costs. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const cashOverQuarter = {
  USA: estimated(
    share({ legal_account: 0.397, prof_other: 0.397 }),
    method.cashShares,
    from.censusSbps.at(
      'naics3, 14 February to 17 April 2022, cash on hand, NAICS 541',
      2022,
      'Companies at one place with under 500 employees, all costs of doing business, loans and state aid included. The survey has one number for all professional services, which we use for each kind in it',
    ),
  ),
} satisfies ByCountry;
