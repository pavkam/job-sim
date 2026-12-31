/** Of companies with employees of this kind that had stopped, the share whose owner had retired. Several reasons were allowed. */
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

export const closedOwnerRetired = {
  USA: estimated(
    share(
      row(columns)([
        0.266, 0.266, 0.266, 0.266, 0.266, 0.216, 0.216, 0.119, 0.119, 0.304, 0.304, 0.274, 0.274,
        0.329, 0.329,
      ]),
    ),
    method.closingReasons,
    from.censusAbs2017.at(
      words('AB1700CSCB01, CEASEOPS LJ / (LS - LI), FIRMPDEMP, NAICS ', {
        'banking insurance': '52',
        'legal_account prof_other': '54',
        'health social_care': '62',
        'hotels food_service': '72',
        'transport logistics': '48-49',
        rest: '31-33',
      }),
      2017,
      words(
        'Answer "owner retired". Several answers were allowed. Relative standard error of the count ',
        {
          'transport logistics': '7.6%.',
          'hotels food_service': '6.6%.',
          'banking insurance': '6.4%.',
          'legal_account prof_other': '2.9%.',
          'health social_care': '3.8%.',
          rest: '7.1%.',
        },
        ' The survey has one number for the whole sector, which we use for each kind in it',
      ),
    ),
  ),
} satisfies ByCountry;
