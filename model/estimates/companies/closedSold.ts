/** Of companies with employees of this kind that had stopped for their owner, the share that was sold. Several reasons were allowed. */
import { estimated, share, words } from '../../kit/number';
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

export const closedSold = {
  USA: estimated(
    share(
      row(columns)([
        0.337, 0.337, 0.337, 0.337, 0.337, 0.165, 0.165, 0.429, 0.429, 0.327, 0.327, 0.146, 0.146,
        0.257, 0.257,
      ]),
    ),
    method.closingReasons,
    from.censusAbs2017.at(
      words('AB1700CSCB01, CEASEOPS LQ / (LS - LI), FIRMPDEMP, NAICS ', {
        'banking insurance': '52',
        'legal_account prof_other': '54',
        'health social_care': '62',
        'food_service hotels': '72',
        'logistics transport': '48-49',
        rest: '31-33',
      }),
      2017,
      words(
        'Answer "owner sold the business". Several answers were allowed. Relative standard error of the count ',
        {
          'banking insurance': '4.1%.',
          'food_service hotels': '2.2%.',
          'health social_care': '5.6%.',
          'legal_account prof_other': '4.9%.',
          'logistics transport': '8.1%.',
          rest: '3.9%.',
        },
        ' The survey has one number for the whole sector, which we use for each kind in it',
      ),
    ),
  ),
} satisfies ByCountry;
