/** How many months of all its costs the cash of the middle small company of this kind covers. */
import { estimated, months, words } from '../../kit/number';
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

export const cashMonths = {
  USA: estimated(
    months(
      row(columns)([
        1.44, 1.38, 1.16, 1.43, 1.48, 1.66, 1.41, 1.17, 1.52, 1.23, 0.948, 1.33, 1.87, 1.28, 2.24,
        3.37, 1.98, 2.47, 1.79, 1.79, 1.25, 2.13, 1.06, 1.95, 3.01, 0.987,
      ]),
    ),
    method.cashMonths,
    from.censusSbps.at(
      words('naics3, 14 February to 17 April 2022, cash on hand, NAICS ', {
        insurance: '524',
        real_estate: '531',
        rest: '541',
        education: '611',
        health: '621',
        hotels: '721',
        food_service: '722',
        mining: '211 212 213',
        mfg_food: '311 312',
        mfg_light: '314 315 321 323 337 339',
        mfg_process: '325 326 327',
        mfg_metal: '331 332 333',
        mfg_elec_veh: '334 335 336',
        utilities: '221 562',
        construction: '236 237 238',
        wholesale: '423 424 425',
        retail: '441 442 443 444 445 446 447 448 451 453 454',
        transport: '481 484 485 487',
        logistics: '488 493',
        info_comms: '511 512 515 517 518 519',
        banking: '522 523',
        admin_support: '532 533 561',
        social_care: '623 624',
        arts_sport: '711 712 713',
        personal_household: '811 812',
      }),
      2022,
      words(
        'Companies at one place with under 500 employees, all costs of doing business, loans and state aid ',
        {
          'legal_account prof_other':
            'included. The survey has one number for all professional services, which we use for each kind in it',
          rest: 'included',
        },
      ),
    ),
  ),
} satisfies ByCountry;
