import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const closedOwnerRetired: readonly Check[] = [
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The same question five years earlier, in the survey before this one, by the same office. Not an independent source. We don’t know what part of the gap is the years and what part the new survey',
    from.censusSbo2012,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        admin_support: [0.122, 81.6, 2012],
        arts_sport: [0.0792, 77.6, 2012],
        banking: [0.193, 57.7, 2012],
        construction: [0.181, 90, 2012],
        food_service: [0.0484, 145, 2012],
        health: [0.232, 42.2, 2012],
        hotels: [0.0484, 145, 2012],
        insurance: [0.193, 57.7, 2012],
        legal_account: [0.151, 81.5, 2012],
        logistics: [0.143, 51, 2012],
        mfg_elec_veh: [0.169, 57.8, 2012],
        mfg_food: [0.169, 57.8, 2012],
        mfg_light: [0.169, 57.8, 2012],
        mfg_metal: [0.169, 57.8, 2012],
        mfg_process: [0.169, 57.8, 2012],
        personal_household: [0.147, 44.8, 2012],
        prof_other: [0.151, 81.5, 2012],
        real_estate: [0.112, 92.3, 2012],
        retail: [0.137, 61.3, 2012],
        social_care: [0.232, 42.2, 2012],
        transport: [0.143, 51, 2012],
        wholesale: [0.166, 59.4, 2012],
      },
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The number of 2012 is too uncertain to compare with',
  )
    .own()
    .of({ USA: 'education info_comms mining' }),
];
