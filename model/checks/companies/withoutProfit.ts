import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const withoutProfit: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same tables a year before. Not an independent source',
    from.irsCorporations,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        agri: [0.455, -3.66, 2022],
        mfg_food: [0.451, -2.73, 2022],
        mfg_light: [0.408, 2.51, 2022],
        mfg_process: [0.362, 1.18, 2022],
        construction: [0.311, -2.12, 2022],
        wholesale: [0.387, -3.96, 2022],
        retail: [0.364, 3.72, 2022],
        logistics: [0.401, 9.81, 2022],
        hotels: [0.455, 5.38, 2022],
        food_service: [0.423, -9.47, 2022],
        info_comms: [0.463, -2.05, 2022],
        banking: [0.364, -4.53, 2022],
        insurance: [0.254, -0.966, 2022],
        real_estate: [0.563, 5.23, 2022],
        legal_account: [0.258, 6.15, 2022],
        prof_other: [0.373, -0.431, 2022],
        admin_support: [0.336, 0.258, 2022],
        education: [0.394, -5.18, 2022],
        health: [0.291, -5.99, 2022],
        arts_sport: [0.361, 11.2, 2022],
        personal_household: [0.356, 0.0799, 2022],
      },
    }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The same tables a year before. Not an independent source',
    from.irsCorporations,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        mining: [0.372, 16.9, 2022],
        mfg_metal: [0.394, -21, 2022],
        mfg_elec_veh: [0.508, -18.3, 2022],
        utilities: [0.403, -17, 2022],
        transport: [0.309, 22.2, 2022],
      },
    }),
];
