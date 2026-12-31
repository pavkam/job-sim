import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const ownBusinessSmall: readonly Check[] = [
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
        mining: [0.51, -0.711, 2023],
        mfg_food: [0.676, 1.34, 2023],
        mfg_light: [0.623, 0.298, 2023],
        mfg_process: [0.611, 1.51, 2023],
        mfg_metal: [0.496, 0.582, 2023],
        mfg_elec_veh: [0.506, 2, 2023],
        construction: [0.481, -0.29, 2023],
        wholesale: [0.499, 0.896, 2023],
        retail: [0.68, 0.526, 2023],
        transport: [0.5, 3.43, 2023],
        logistics: [0.823, -2.2, 2023],
        hotels: [0.611, -0.282, 2023],
        food_service: [0.731, -0.389, 2023],
        info_comms: [0.628, -0.732, 2023],
        banking: [0.482, -1.57, 2023],
        insurance: [0.541, -0.879, 2023],
        real_estate: [0.347, -2.36, 2023],
        legal_account: [0.584, -1.31, 2023],
        prof_other: [0.598, -0.507, 2023],
        admin_support: [0.736, -1.06, 2023],
        education: [0.833, -0.558, 2023],
        health: [0.574, -1.58, 2023],
        social_care: [0.746, -1.21, 2023],
        arts_sport: [0.765, -0.438, 2023],
        personal_household: [0.623, -0.684, 2023],
      },
    }),
];
