/** Of all who look after children for pay, the part who work alone, for themselves and without employees. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const childCareAlone = {
  USA: estimated(
    share(0.338),
    method.childCare,
    from.censusNonemployer.at(
      'NS2300NONEMP, 6244, businesses without employees: 533596, over these and the 1045052 employees of 6244 in cbp23us (census_cbp)',
      2023,
      'In all of social care it is 11.1%. Each such business counts as one person, though for some it is a job on the side',
    ),
  ),
} satisfies ByCountry;
