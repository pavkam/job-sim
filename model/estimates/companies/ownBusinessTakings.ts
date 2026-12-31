/** What the middle business of this kind without employees takes in a year, before any costs. */
import { dollarsAYear, estimated, words } from '../../kit/number';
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

export const ownBusinessTakings = {
  USA: estimated(
    dollarsAYear(
      row(columns)([
        24_200, 12_600, 14_600, 16_000, 25_100, 23_300, 27_100, 24_600, 11_600, 23_200, 7770,
        17_300, 10_700, 14_600, 28_700, 20_900, 47_100, 18_200, 16_600, 12_600, 6330, 19_400,
        13_100, 8120, 16_900,
      ]),
    ),
    method.ownBusinessTakings,
    from.censusNonemployer.at(
      words('NONEMP2024, NESTAB by RCPSZES, LFO 001, United States, NAICS ', {
        construction: '23',
        wholesale: '42',
        education: '61',
        arts_sport: '71',
        personal_household: '81',
        insurance: '524',
        real_estate: '531',
        health: '621',
        hotels: '721',
        food_service: '722',
        mining: '211 212 213',
        mfg_food: '311 312',
        mfg_light: '313 314 315 316 321 322 323 337 339',
        mfg_process: '324 325 326 327',
        mfg_metal: '331 332 333',
        mfg_elec_veh: '334 335 336',
        retail: '44-45',
        transport: '481 483 484 485 486 487',
        logistics: '488 492 493',
        info_comms: '51 5415',
        banking: '522 523',
        legal_account: '5411 5412',
        prof_other: '5413 5414 5416 5417 5418 5419',
        admin_support: '532 561',
        social_care: '623 624',
      }),
      2024,
      'Businesses without employees that pay federal income tax and take in $1,000 or more a year. Before costs, so it is not what the owner earns. Many are a second job',
    ),
  ),
} satisfies ByCountry;
