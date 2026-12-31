import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const costInterest: readonly Check[] = [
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
        agri: [0.0138, 42.2, 2022],
        mfg_food: [0.0213, 34.9, 2022],
        mfg_light: [0.0173, 26.6, 2022],
        mfg_process: [0.0184, 54.3, 2022],
        mfg_metal: [0.0135, 36.9, 2022],
        mfg_elec_veh: [0.0275, 88, 2022],
        utilities: [0.0404, 36.5, 2022],
        construction: [0.00427, 28, 2022],
        wholesale: [0.00601, 24.5, 2022],
        retail: [0.00507, 40.2, 2022],
        transport: [0.0134, 43.4, 2022],
        logistics: [0.00932, 22.8, 2022],
        hotels: [0.0437, 25.2, 2022],
        info_comms: [0.029, 23.9, 2022],
        insurance: [0.0137, 18.1, 2022],
        real_estate: [0.139, 36.1, 2022],
        legal_account: [0.00977, -16.3, 2022],
        prof_other: [0.0136, 15.8, 2022],
        admin_support: [0.0161, 23.1, 2022],
        health: [0.00634, 20.3, 2022],
        arts_sport: [0.013, 27, 2022],
        personal_household: [0.0109, 26.1, 2022],
      },
    }),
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
        mining: [0.0195, -4.98, 2022],
        food_service: [0.011, 12.7, 2022],
        education: [0.0128, -9.49, 2022],
      },
    }),
  check('second_source', 'no_second_source', 'researcher-2', '2026-12-31', 'Lent from one country')
    .own()
    .of({ WLD: every(26) }),
];
