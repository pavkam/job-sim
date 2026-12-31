import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const closedOtherReason: readonly Check[] = [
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
        mining: [0.417, -26.5, 2012],
        mfg_food: [0.241, -45.5, 2012],
        mfg_light: [0.241, -45.5, 2012],
        mfg_process: [0.241, -45.5, 2012],
        mfg_metal: [0.241, -45.5, 2012],
        mfg_elec_veh: [0.241, -45.5, 2012],
        construction: [0.326, -33.1, 2012],
        wholesale: [0.314, -34.8, 2012],
        retail: [0.264, -34.6, 2012],
        hotels: [0.284, -36.8, 2012],
        food_service: [0.284, -36.8, 2012],
        info_comms: [0.334, -42.8, 2012],
        real_estate: [0.375, -45.5, 2012],
        legal_account: [0.433, -31.5, 2012],
        prof_other: [0.433, -31.5, 2012],
        admin_support: [0.407, -41.6, 2012],
        health: [0.356, -32.1, 2012],
        social_care: [0.356, -32.1, 2012],
        arts_sport: [0.411, -45.8, 2012],
        personal_household: [0.274, -27.3, 2012],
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
        transport: [0.316, -14.8, 2012],
        logistics: [0.316, -14.8, 2012],
        education: [0.342, -17, 2012],
      },
    }),
];
