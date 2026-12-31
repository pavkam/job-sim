/** Of companies with employees of this kind that had stopped, the share whose owner named too little cash or sales. Several reasons were allowed. */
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

export const closedForLackOfSales = {
  USA: estimated(
    share(
      row(columns)([
        0.275, 0.275, 0.275, 0.275, 0.275, 0.282, 0.282, 0.295, 0.295, 0.103, 0.103, 0.167, 0.167,
        0.131, 0.131,
      ]),
    ),
    method.closingReasons,
    from.censusAbs2017.at(
      words('AB1700CSCB01, CEASEOPS LM / (LS - LI), FIRMPDEMP, NAICS ', {
        'banking insurance': '52',
        'legal_account prof_other': '54',
        'health social_care': '62',
        'hotels food_service': '72',
        'transport logistics': '48-49',
        rest: '31-33',
      }),
      2017,
      words(
        'Answer "inadequate cash flow or sales". Several answers were allowed. Relative standard error of the count ',
        {
          'transport logistics': '8.2%.',
          'hotels food_service': '2.6%.',
          'banking insurance': '9.2%.',
          'legal_account prof_other': '5.2%.',
          'health social_care': '4.7%.',
          rest: '5.6%.',
        },
        ' The survey has one number for the whole sector, which we use for each kind in it',
      ),
    ),
  ),
} satisfies ByCountry;
