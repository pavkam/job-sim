/** Of the employees of this kind, the share who work in a place with fewer than 20. */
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
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;

export const jobsInSmallPlaces = {
  USA: measured(
    share(
      row(columns)([
        0.161, 0.0926, 0.148, 0.0749, 0.112, 0.032, 0.171, 0.353, 0.251, 0.302, 0.197, 0.0848,
        0.156, 0.273, 0.147, 0.293, 0.191, 0.547, 0.409, 0.171, 0.116, 0.114, 0.199, 0.184, 0.212,
        0.548,
      ]),
    ),
    from.censusCbp.at(
      words(
        'cbp23us, ',
        {
          mining: '21,',
          mfg_food: '311 312,',
          mfg_light: '313 314 315 316 321 322 323 337 339,',
          mfg_process: '324 325 326 327,',
          mfg_metal: '331 332 333,',
          mfg_elec_veh: '334 335 336,',
          utilities: '22 562,',
          construction: '23,',
          wholesale: '42,',
          retail: '44,',
          transport: '481 483 484 485 486 487,',
          logistics: '488 492 493,',
          hotels: '721,',
          food_service: '722,',
          info_comms: '51,',
          banking: '521 522 523,',
          insurance: '524,',
          real_estate: '531,',
          legal_account: '5411 5412,',
          prof_other: '5413 5414 5415 5416 5417 5418 5419 55,',
          admin_support: '532 533 561,',
          education: '61,',
          health: '621 622,',
          social_care: '623 624,',
          arts_sport: '71,',
          personal_household: '81,',
        },
        ' all legal forms, e<5 + e5_9 + e10_19 over emp',
      ),
      2023,
      'Only places with employees, and only their employees in mid-March',
    ),
    method.jobsInSmallPlaces,
  ),
} satisfies ByCountry;
