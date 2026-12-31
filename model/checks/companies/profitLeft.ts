import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const profitLeft: readonly Check[] = [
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
        agri: [0.044, -3.76, 2022],
        mfg_food: [0.0624, 12.7, 2022],
        mfg_light: [0.0781, -12.8, 2022],
        mfg_process: [0.11, -9.11, 2022],
        mfg_metal: [0.0909, 9.01, 2022],
        mfg_elec_veh: [0.11, 0.821, 2022],
        wholesale: [0.0471, 1.13, 2022],
        retail: [0.0424, 7.79, 2022],
        logistics: [0.0605, -14.2, 2022],
        food_service: [0.0564, 14.7, 2022],
        legal_account: [0.146, 4.38, 2022],
        prof_other: [0.061, -3.63, 2022],
        admin_support: [0.0655, 0.408, 2022],
        health: [0.0595, 0.364, 2022],
        personal_household: [0.0634, 9.89, 2022],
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
        mining: [0.159, -20.2, 2022],
        utilities: [0.0362, 37.6, 2022],
        construction: [0.0542, 19.7, 2022],
        transport: [0.0482, -21.3, 2022],
        hotels: [0.152, -36.7, 2022],
        info_comms: [0.163, 19.3, 2022],
        insurance: [0.048, 23.4, 2022],
        real_estate: [0.379, -22.8, 2022],
        education: [0.0617, 26.2, 2022],
        arts_sport: [0.118, -30.6, 2022],
      },
    }),
];
