import { check, type Check } from '../../kit/check';

export const placesOfLargeClose: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'From {a} to {b} over the years to March 2017, 2018, 2019, 2022, 2023. No second source',
  )
    .own()
    .with(['a', 'b'], {
      USA: {
        mining: [0.04719, 0.1508],
        mfg_food: [0.01763, 0.024],
        mfg_light: [0.03198, 0.06348],
        mfg_process: [0.02957, 0.05307],
        mfg_metal: [0.02637, 0.05563],
        mfg_elec_veh: [0.03031, 0.05708],
        utilities: [0.03635, 0.08365],
        construction: [0.04074, 0.07043],
        wholesale: [0.04062, 0.07898],
        retail: [0.01967, 0.05103],
        logistics: [0.03861, 0.1073],
        hotels: [0.04533, 0.07586],
        food_service: [0.02423, 0.05657],
        info_comms: [0.07472, 0.1483],
        banking: [0.0581, 0.09537],
        insurance: [0.1254, 0.2222],
        real_estate: [0.03801, 0.08271],
        legal_account: [0.02271, 0.2752],
        prof_other: [0.07145, 0.08752],
        admin_support: [0.06781, 0.1241],
        education: [0.0593, 0.09932],
        health: [0.04897, 0.07783],
        social_care: [0.04029, 0.09423],
        arts_sport: [0.03423, 0.06151],
        personal_household: [0.03538, 0.09718],
      },
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'From 0.04177 to 0.0619 over the years to March 2017, 2018, 2019, 2022. No second source',
  )
    .own()
    .of({ USA: 'transport' }),
];
