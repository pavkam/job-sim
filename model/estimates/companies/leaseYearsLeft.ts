/** How many years are left on the lease of a business with staff of this kind, on average. */
import { estimated, words, years } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;

export const leaseYearsLeft = {
  CAN: estimated(
    years(
      row(columns)([2.4, 2.4, 2.4, 2.4, 2.4, 2.6, 2.6, 2.7, 2.7, 3.5, 3.5, 2.1, 2.1, 2.5, 2.5]),
    ),
    method.leaseOfSector,
    from.statcanLeases.at(
      words('Table 33-10-0817-01, Average length remaining on lease, in years, NAICS ', {
        'transport logistics': '48-49, letter of quality C',
        'hotels food_service': '72, letter of quality B',
        'banking insurance': '52, letter of quality C',
        'legal_account prof_other': '54, letter of quality B',
        'health social_care': '62, letter of quality B',
        rest: '31-33, letter of quality B',
      }),
      2024,
      words(
        '',
        {
          'transport logistics': '47.4% of leases were signed for less than five years and 8.1%',
          'hotels food_service': '37.3% of leases were signed for less than five years and 16.5%',
          'banking insurance': '29% of leases were signed for less than five years and 24.8%',
          'legal_account prof_other': '59% of leases were signed for less than five years and 9.1%',
          'health social_care': '43.6% of leases were signed for less than five years and 15.5%',
          rest: '46% of leases were signed for less than five years and 7.3%',
        },
        ' for ten or more. The survey has one number for the whole sector, which we use for each kind in it',
      ),
    ),
  ),
} satisfies ByCountry;
