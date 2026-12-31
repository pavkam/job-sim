/** Of all who work in social care, the part who look after children. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const childCareJobs = {
  USA: estimated(
    share(0.2),
    method.childCare,
    from.censusCbp.at(
      'cbp23us, 6244 over 623 and 624, employees in March: 1045052 of 7021580. With NS2300NONEMP (census_nonemployer), businesses without employees: 533596 of 877106',
      2023,
      'Of employees alone it is 14.9%. A business without employees counts as one person, though for some it is a job on the side',
    ),
  ),
} satisfies ByCountry;
