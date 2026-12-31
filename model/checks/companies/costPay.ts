import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const costPay: readonly Check[] = [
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
        agri: [0.122, -4.26, 2022],
        mfg_food: [0.056, 2.32, 2022],
        mfg_light: [0.112, 5.19, 2022],
        mfg_metal: [0.0746, 6.67, 2022],
        mfg_elec_veh: [0.0846, -7.06, 2022],
        utilities: [0.0668, 13.3, 2022],
        construction: [0.0842, 1.9, 2022],
        wholesale: [0.0558, 3.94, 2022],
        retail: [0.101, 1.98, 2022],
        transport: [0.17, 12.5, 2022],
        hotels: [0.258, 9.44, 2022],
        food_service: [0.231, 2.27, 2022],
        info_comms: [0.24, -0.98, 2022],
        insurance: [0.112, -0.0482, 2022],
        real_estate: [0.351, -0.94, 2022],
        prof_other: [0.267, 1.54, 2022],
        admin_support: [0.243, -5.69, 2022],
        education: [0.32, -0.306, 2022],
        health: [0.276, -3.18, 2022],
        arts_sport: [0.247, 2.29, 2022],
        personal_household: [0.219, -2.84, 2022],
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
        mining: [0.0449, 24, 2022],
        mfg_process: [0.0471, 15.3, 2022],
        logistics: [0.184, 16.8, 2022],
        legal_account: [0.412, 17.6, 2022],
      },
    }),
];
