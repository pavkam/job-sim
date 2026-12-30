import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const jobsInSmallPlaces: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same count a year before. Not an independent source',
    from.censusCbp,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        admin_support: [0.114, 1.92, 2022],
        arts_sport: [0.221, -4.1, 2022],
        banking: [0.301, -2.57, 2022],
        construction: [0.361, -2.22, 2022],
        education: [0.116, -1.32, 2022],
        food_service: [0.282, -3.1, 2022],
        health: [0.202, -1.42, 2022],
        info_comms: [0.154, -4.53, 2022],
        insurance: [0.199, -3.95, 2022],
        legal_account: [0.422, -2.9, 2022],
        logistics: [0.0925, -8.27, 2022],
        mfg_elec_veh: [0.0328, -2.73, 2022],
        mfg_food: [0.0938, -1.19, 2022],
        mfg_light: [0.146, 0.969, 2022],
        mfg_metal: [0.115, -2.85, 2022],
        mfg_process: [0.0754, -0.769, 2022],
        mining: [0.174, -7.72, 2022],
        personal_household: [0.551, -0.519, 2022],
        prof_other: [0.175, -2.38, 2022],
        real_estate: [0.55, -0.592, 2022],
        retail: [0.303, -0.544, 2022],
        social_care: [0.193, -4.32, 2022],
        transport: [0.201, -1.98, 2022],
        utilities: [0.173, -0.758, 2022],
        wholesale: [0.256, -2.17, 2022],
      },
    }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The same count a year before. Not an independent source',
    from.censusCbp,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { hotels: [0.185, -15.6, 2022] } }),
];
