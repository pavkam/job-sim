import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const closedSold: readonly Check[] = [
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
        mining: [0.17, 65.8, 2012],
        mfg_food: [0.232, 44.8, 2012],
        mfg_light: [0.232, 44.8, 2012],
        mfg_process: [0.232, 44.8, 2012],
        mfg_metal: [0.232, 44.8, 2012],
        mfg_elec_veh: [0.232, 44.8, 2012],
        construction: [0.0357, 170, 2012],
        retail: [0.254, 35.2, 2012],
        hotels: [0.294, 46, 2012],
        food_service: [0.294, 46, 2012],
        info_comms: [0.207, 52.3, 2012],
        banking: [0.218, 50, 2012],
        insurance: [0.218, 50, 2012],
        real_estate: [0.197, 50.2, 2012],
        legal_account: [0.0879, 66.4, 2012],
        prof_other: [0.0879, 66.4, 2012],
        admin_support: [0.142, 69, 2012],
        education: [0.152, 82.3, 2012],
        health: [0.188, 36.9, 2012],
        social_care: [0.188, 36.9, 2012],
        arts_sport: [0.161, 110, 2012],
        personal_household: [0.186, 63, 2012],
      },
    }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same question five years earlier, in the survey before this one, by the same office. Not an independent source',
    from.censusSbo2012,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        wholesale: [0.209, 21.5, 2012],
        transport: [0.16, 2.97, 2012],
        logistics: [0.16, 2.97, 2012],
      },
    }),
];
