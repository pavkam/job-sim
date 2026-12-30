/** Whether a company loses the right to set an old loss against later profit after some years, 1 for the answer. For the tax on profits, not read yet. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const lossesEnd = {
  DEU: estimated(
    share({ no: 1 }),
    method.lossLawSilent,
    from.companyLossesDeu.at(
      '"sind in den folgenden Veranlagungszeitr"',
      2026,
      'The first million euros of profit in full. For the tax on companies. The local trade tax stops at 60%',
    ),
  ),
  GBR: estimated(
    share({ no: 1 }),
    method.lossLawSilent,
    from.companyLossesGbr.at(
      '"it will be carried forward to be set off against the profit for future periods"',
      2026,
      'The first 5 million pounds of profit in full',
    ),
  ),
  ZAF: estimated(
    share({ no: 1 }),
    method.lossLawSilent,
    from.companyLossesZaf.at(
      '"Any unutilised portion of the assessed loss may be carried forward to a subsequent year of assessment"',
      2024,
      'The first million rand of profit in full',
    ),
  ),
} satisfies ByCountry;
