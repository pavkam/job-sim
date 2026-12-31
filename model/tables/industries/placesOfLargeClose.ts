/** Of the places of companies with 500 people or more in this kind of business, those that shut for good in a normal year. Not read yet. */
import { joined, measured, share, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'wholesale',
  'retail',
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

export const placesOfLargeClose = {
  USA: joined(
    measured(
      share(
        row(columns)([
          0.0953, 0.02101, 0.04672, 0.03946, 0.03978, 0.04341, 0.05101, 0.05666, 0.05803, 0.03718,
          0.07112, 0.05743, 0.03513, 0.1042, 0.07556, 0.1568, 0.05878, 0.07763, 0.07962, 0.09485,
          0.07555, 0.05999, 0.05899, 0.04647, 0.06533,
        ]),
      ),
      from.censusBds.at(
        words(
          'bds2023_sec_ifzc, vcn3, vcn4, NAICS ',
          {
            mining: '21,',
            mfg_food: '311 312,',
            mfg_light: '321 322 323 337 339,',
            mfg_process: '324 325 326 327,',
            mfg_metal: '331 332 333,',
            mfg_elec_veh: '334 335 336,',
            utilities: '22 562,',
            construction: '23,',
            wholesale: '42,',
            retail: '44 45 8111,',
            logistics: '488 492 493,',
            hotels: '721,',
            food_service: '722,',
            info_comms: '51 5415,',
            banking: '522 523,',
            insurance: '524,',
            real_estate: '531,',
            legal_account: '5411 5412,',
            prof_other: '5413 5416 5417 5418 5419 55,',
            admin_support: '532 533 561,',
            education: '61,',
            health: '621 622,',
            social_care: '623 624,',
            arts_sport: '71,',
            personal_household: '8112 8113 812 813,',
          },
          ' 500+, estabs_exit, 2017, 2018, 2019, 2022, 2023',
        ),
        2023,
        words(
          'Places of companies with 500 people or more that shut for good, mostly while the company goes ',
          {
            mfg_light: 'on. Without textiles, clothing and leather',
            logistics: 'on. Without the post',
            banking: 'on. Without the central bank and funds',
            prof_other: 'on. Without design',
            personal_household: 'on. Without repair of things at home and staff of private homes',
            rest: 'on',
          },
        ),
      ),
      method.largePlacesClosing,
    ),
    measured(
      share({ transport: 0.05546 }),
      from.censusBds.at(
        'bds2023_sec_ifzc, vcn3, vcn4, NAICS 481 483 484 485 486, 500+, estabs_exit, 2017, 2018, 2019, 2022',
        2022,
        'Places of companies with 500 people or more that shut for good, mostly while the company goes on. Without railways and trips for pleasure',
      ),
      method.largePlacesClosing,
    ),
  ),
} satisfies ByCountry;
