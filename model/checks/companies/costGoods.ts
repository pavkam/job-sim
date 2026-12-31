import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const costGoods: readonly Check[] = [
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
        agri: [0.495, 1.57, 2022],
        mining: [0.507, 4.69, 2022],
        mfg_food: [0.695, -0.553, 2022],
        mfg_light: [0.638, -1.32, 2022],
        mfg_process: [0.766, -2.72, 2022],
        mfg_metal: [0.706, -3.46, 2022],
        mfg_elec_veh: [0.703, 0.0232, 2022],
        utilities: [0.577, -10.4, 2022],
        construction: [0.727, -1.19, 2022],
        wholesale: [0.822, -0.577, 2022],
        retail: [0.721, -1.17, 2022],
        transport: [0.362, -4.54, 2022],
        food_service: [0.418, -2.07, 2022],
        info_comms: [0.206, -0.864, 2022],
        prof_other: [0.384, -1.99, 2022],
        education: [0.161, 2.26, 2022],
        health: [0.351, 4.12, 2022],
        arts_sport: [0.204, 2.16, 2022],
        personal_household: [0.321, -2.41, 2022],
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
        logistics: [0.326, -16.1, 2022],
        hotels: [0.106, 22.7, 2022],
        legal_account: [0.144, -70, 2022],
      },
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'A part of the year before was kept back',
  )
    .own()
    .of({ USA: 'insurance real_estate admin_support' }),
];
