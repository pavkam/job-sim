/** Up to what share of the profit of a year a company may set old losses against it. Not read yet. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const lossesCount = {
  CHN: estimated(
    share(1),
    method.lossLawSilent,
    from.companyLossesChn.at(
      '"the carry-forward period shall not exceed a maximum of five years"',
      2018,
    ),
  ),
  PHL: estimated(
    share(1),
    method.lossLawSilent,
    from.companyLossesPhl.at(
      '"shall be carried over as a deduction from gross income for the next three (3) consecutive taxable years"',
      2021,
      'The reform of 2021 writes section 34 anew and leaves the part on losses as it was',
    ),
  ),
  POL: estimated(
    share(1),
    method.lossLawSilent,
    from.companyLossesPol.at(
      '"nie może przekroczyć 50% wysokości tej straty"',
      2026,
      'The limit is on the loss, not on the profit: at most half of a loss in one year, or once up to 5 million zloty',
    ),
  ),
  TUR: estimated(
    share(1),
    method.lossLawSilent,
    from.companyLossesTur.at(
      '"Beş yıldan fazla nakledilmemek şartıyla geçmiş yılların beyannamelerinde yer alan zararlar"',
      2026,
    ),
  ),
} satisfies ByCountry;
