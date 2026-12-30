/** Part of the closings of companies with employees of this kind that is about money, not about the owner. Sold is not closed. */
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
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;

export const closingsForMoney = {
  USA: estimated(
    share(
      row(columns)([
        0.54, 0.54, 0.54, 0.54, 0.54, 0.42, 0.45, 0.56, 0.5, 0.5, 0.67, 0.67, 0.62, 0.27, 0.27,
        0.38, 0.35, 0.35, 0.46, 0.54, 0.28, 0.28, 0.57, 0.5,
      ]),
    ),
    method.closingsForMoney,
    from.censusAbs2017.at(
      words(
        'AB1700CSCB01, CEASEOPS LM, LI01, LI02, LJ, LK, LL, LP, LQ / (LS - LI), FIRMPDEMP, NAICS ',
        {
          admin_support: '56,',
          arts_sport: '71,',
          'banking insurance': '52,',
          construction: '23,',
          education: '61,',
          'food_service hotels': '72,',
          'health social_care': '62,',
          info_comms: '51,',
          'legal_account prof_other': '54,',
          'logistics transport': '48-49,',
          personal_household: '81,',
          real_estate: '53,',
          retail: '44-45,',
          wholesale: '42,',
          rest: '31-33,',
        },
        ' and SB1200CSCB64 for 2012',
      ),
      2017,
      words('Our estimate from the surveys of 2012 and 2017 together. It could be anything from ', {
        admin_support: '0.24 to 0.68',
        arts_sport: '0.26 to 0.77',
        'banking insurance':
          '0.10 to 0.53. The survey has one number for the whole sector, which we use for each kind in it',
        construction: '0.18 to 0.62',
        education: '0.24 to 0.74',
        'food_service hotels':
          '0.30 to 0.79. The survey has one number for the whole sector, which we use for each kind in it',
        'health social_care':
          '0.13 to 0.51. The survey has one number for the whole sector, which we use for each kind in it',
        info_comms: '0.31 to 0.79',
        'legal_account prof_other':
          '0.17 to 0.63. The survey has one number for the whole sector, which we use for each kind in it',
        'logistics transport':
          '0.28 to 0.65. The survey has one number for the whole sector, which we use for each kind in it',
        personal_household: '0.24 to 0.63',
        real_estate: '0.15 to 0.63',
        retail: '0.28 to 0.67',
        wholesale: '0.23 to 0.63',
        rest: '0.28 to 0.64. The survey has one number for the whole sector, which we use for each kind in it',
      }),
    ),
  ),
} satisfies ByCountry;
