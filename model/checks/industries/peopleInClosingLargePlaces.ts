import { check, type Check } from '../../kit/check';

export const peopleInClosingLargePlaces: readonly Check[] = [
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
        mining: [0.02534, 0.07606],
        mfg_food: [0.007314, 0.01013],
        mfg_light: [0.01359, 0.02133],
        mfg_process: [0.01138, 0.01959],
        mfg_metal: [0.009549, 0.02431],
        mfg_elec_veh: [0.008399, 0.01495],
        utilities: [0.01595, 0.05545],
        construction: [0.0164, 0.03313],
        wholesale: [0.02328, 0.04064],
        retail: [0.008442, 0.02732],
        logistics: [0.01373, 0.02578],
        hotels: [0.02094, 0.03215],
        food_service: [0.01537, 0.03803],
        info_comms: [0.03045, 0.06216],
        banking: [0.02752, 0.07136],
        insurance: [0.03494, 0.07766],
        real_estate: [0.03951, 0.07668],
        legal_account: [0.01944, 0.05801],
        prof_other: [0.0283, 0.03898],
        admin_support: [0.03182, 0.04875],
        education: [0.004214, 0.01463],
        health: [0.01409, 0.01876],
        social_care: [0.02234, 0.04176],
        arts_sport: [0.01049, 0.02083],
        personal_household: [0.01497, 0.03567],
      },
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'From 0.01102 to 0.02653 over the years to March 2017, 2018, 2019, 2022. No second source',
  )
    .own()
    .of({ USA: 'transport' }),
];
