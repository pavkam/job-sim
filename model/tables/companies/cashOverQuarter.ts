/** Of small companies with employees of this kind, the share whose cash covers three months or more of all their costs. */
import { measured, share, words } from '../../kit/number';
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
  'admin_support',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;

export const cashOverQuarter = {
  USA: measured(
    share(
      row(columns)([
        0.371, 0.343, 0.299, 0.359, 0.36, 0.388, 0.361, 0.308, 0.37, 0.323, 0.266, 0.337, 0.423,
        0.342, 0.47, 0.565, 0.431, 0.497, 0.308, 0.452, 0.215, 0.43, 0.542, 0.255,
      ]),
    ),
    from.censusSbps.at(
      words('naics3, 14 February to 17 April 2022, cash on hand, NAICS ', {
        insurance: '524',
        real_estate: '531',
        education: '611',
        health: '621',
        hotels: '721',
        food_service: '722',
        admin_support: '532 533 561',
        arts_sport: '711 712 713',
        banking: '522 523',
        construction: '236 237 238',
        info_comms: '511 512 515 517 518 519',
        logistics: '488 493',
        mfg_elec_veh: '334 335 336',
        mfg_food: '311 312',
        mfg_light: '314 315 321 323 337 339',
        mfg_metal: '331 332 333',
        mfg_process: '325 326 327',
        mining: '211 212 213',
        personal_household: '811 812',
        retail: '441 442 443 444 445 446 447 448 451 453 454',
        social_care: '623 624',
        transport: '481 484 485 487',
        utilities: '221 562',
        wholesale: '423 424 425',
      }),
      2022,
      'Companies at one place with under 500 employees, all costs of doing business, loans and state aid included',
    ),
    method.cashShares,
  ),
} satisfies ByCountry;
