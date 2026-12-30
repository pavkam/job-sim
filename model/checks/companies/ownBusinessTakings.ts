import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const ownBusinessTakings: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same statistic a year before, NS2300NONEMP. Not an independent source',
    from.censusNonemployer,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        admin_support: [12300, 2.44, 2023],
        arts_sport: [7940, 2.22, 2023],
        banking: [27500, 4.33, 2023],
        construction: [26900, 0.527, 2023],
        education: [6190, 2.32, 2023],
        food_service: [10300, 3.73, 2023],
        health: [18700, 3.63, 2023],
        hotels: [17100, 1.26, 2023],
        info_comms: [14200, 2.37, 2023],
        insurance: [20500, 2.23, 2023],
        legal_account: [17700, 3.05, 2023],
        mfg_elec_veh: [24400, -4.37, 2023],
        mfg_food: [12800, -1.73, 2023],
        mfg_light: [14700, -0.637, 2023],
        mfg_metal: [25400, -1.25, 2023],
        mfg_process: [16200, -1.71, 2023],
        mining: [23700, 1.97, 2023],
        personal_household: [16700, 1.26, 2023],
        prof_other: [16300, 1.43, 2023],
        real_estate: [45400, 3.62, 2023],
        retail: [11100, 4.31, 2023],
        social_care: [12700, 3.11, 2023],
        transport: [25000, -7.02, 2023],
        wholesale: [25200, -2.22, 2023],
      },
    }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The same statistic a year before, NS2300NONEMP. Not an independent source',
    from.censusNonemployer,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { logistics: [6880, 12.9, 2023] } }),
];
