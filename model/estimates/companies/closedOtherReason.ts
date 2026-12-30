/** Of companies with employees of this kind that had stopped, the share whose owner named another reason than those on the list. Several reasons were allowed. */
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
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;

export const closedOtherReason = {
  USA: estimated(
    share(
      row(columns)([
        0.131, 0.131, 0.131, 0.131, 0.131, 0.269, 0.269, 0.18, 0.18, 0.296, 0.296, 0.242, 0.242,
      ]),
    ),
    method.closingReasons,
    from.censusAbs2017.at(
      words('AB1700CSCB01, CEASEOPS LR / (LS - LI), FIRMPDEMP, NAICS ', {
        'legal_account prof_other': '54',
        'health social_care': '62',
        'food_service hotels': '72',
        'logistics transport': '48-49',
        rest: '31-33',
      }),
      2017,
      words(
        'Answer "another reason". Several answers were allowed. Relative standard error of the count ',
        {
          'food_service hotels': '3.7%.',
          'health social_care': '2.8%.',
          'legal_account prof_other': '3.6%.',
          'logistics transport': '5.5%.',
          rest: '7.4%.',
        },
        ' The survey has one number for the whole sector, which we use for each kind in it',
      ),
    ),
  ),
} satisfies ByCountry;
