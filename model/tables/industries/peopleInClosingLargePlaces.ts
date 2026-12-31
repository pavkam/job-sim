/** Of the people in places of companies with 500 people or more, those in one that shuts for good in a normal year. Not read yet. */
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

export const peopleInClosingLargePlaces = {
  USA: joined(
    measured(
      share(
        row(columns)([
          0.04408, 0.008629, 0.01805, 0.01625, 0.01637, 0.011, 0.02807, 0.02439, 0.03104, 0.02078,
          0.02074, 0.02627, 0.02475, 0.04132, 0.04026, 0.04754, 0.05229, 0.03574, 0.03288, 0.03783,
          0.008756, 0.01696, 0.03048, 0.01542, 0.02685,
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
          ' 500+, job_destruction_deaths, 2017, 2018, 2019, 2022, 2023',
        ),
        2023,
        words('Employees in places of companies with 500 people or more that shut for ', {
          mfg_light: 'good. Without textiles, clothing and leather',
          logistics: 'good. Without the post',
          banking: 'good. Without the central bank and funds',
          prof_other: 'good. Without design',
          personal_household: 'good. Without repair of things at home and staff of private homes',
          rest: 'good',
        }),
      ),
      method.largePlacesClosing,
    ),
    measured(
      share({ transport: 0.01968 }),
      from.censusBds.at(
        'bds2023_sec_ifzc, vcn3, vcn4, NAICS 481 483 484 485 486, 500+, job_destruction_deaths, 2017, 2018, 2019, 2022',
        2022,
        'Employees in places of companies with 500 people or more that shut for good. Without railways and trips for pleasure',
      ),
      method.largePlacesClosing,
    ),
  ),
} satisfies ByCountry;
