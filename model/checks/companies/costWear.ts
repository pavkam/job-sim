import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const costWear: readonly Check[] = [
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
        agri: [0.0746, -13.5, 2022],
        mfg_food: [0.0254, -2.46, 2022],
        mfg_light: [0.0341, -11.6, 2022],
        mfg_process: [0.023, 8.37, 2022],
        mfg_metal: [0.0274, -0.415, 2022],
        mfg_elec_veh: [0.0454, -2.79, 2022],
        utilities: [0.0851, 11.3, 2022],
        wholesale: [0.0124, 3.84, 2022],
        retail: [0.0214, -10.6, 2022],
        transport: [0.0795, 3.04, 2022],
        logistics: [0.0335, -6.95, 2022],
        hotels: [0.0578, -13.6, 2022],
        insurance: [0.00601, -10.5, 2022],
        real_estate: [0.147, 7.96, 2022],
        admin_support: [0.0866, -1.57, 2022],
        education: [0.0213, -2.35, 2022],
        arts_sport: [0.0433, 3.57, 2022],
        personal_household: [0.0288, -11.2, 2022],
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
        mining: [0.0573, 20.7, 2022],
        construction: [0.0199, -16.5, 2022],
        food_service: [0.0316, -16.9, 2022],
        info_comms: [0.0723, -16.2, 2022],
        legal_account: [0.0112, -20, 2022],
        prof_other: [0.0163, -17.3, 2022],
        health: [0.0105, -28.2, 2022],
      },
    }),
];
