/** Of small companies with employees of this kind, the share whose cash covers less than a month of all their costs. */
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

export const cashUnderMonth = {
  USA: measured(
    share(
      row(columns)([
        0.395, 0.394, 0.44, 0.389, 0.372, 0.339, 0.397, 0.439, 0.368, 0.428, 0.493, 0.404, 0.313,
        0.421, 0.262, 0.218, 0.272, 0.241, 0.416, 0.254, 0.454, 0.291, 0.232, 0.482,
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
      'Companies at one place with under 500 employees, all costs of doing business, loans and state aid included',
    ),
    method.cashShares,
  ),
} satisfies ByCountry;
