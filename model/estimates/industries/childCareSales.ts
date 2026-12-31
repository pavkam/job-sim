/** Of all that social care sells, the part that is child care. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const childCareSales = {
  USA: estimated(
    share(0.118),
    method.childCare,
    from.censusSas2022.at(
      'Table 2, 6244 over 623 and 624, Revenue, All Establishments, 2022. With NS2200NONEMP (census_nonemployer) for businesses without employees',
      2022,
      'Child care pays less than care of the old, so it is a smaller part of sales than of people. A year before it was 11.3%',
    ),
  ),
} satisfies ByCountry;
