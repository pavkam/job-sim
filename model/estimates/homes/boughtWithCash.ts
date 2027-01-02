/** Share of the homes sold in a year that are bought without a loan. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const boughtWithCash = {
  JPN: estimated(
    share(0.441),
    method.homeLoanMiddle,
    from.mlitHousingSurvey.at(
      'Report for fiscal 2025, section 2.4.3 (1), households with a home loan',
      2025,
      'The middle one of five kinds of home: built to order in the whole country, and new and used houses and flats in the three largest city regions. Buyers who gave no answer, 7% to 29% of them, count as without a loan, so it is too high. Of those who answered, 14% to 33% had none.',
    ),
  ),
} satisfies ByCountry;
