import { check, type Check } from '../../kit/check';

export const placesClose: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'From {a} to {b} over these years. The second American source, of the Bureau of Labor Statistics, is closed to programs',
  )
    .own()
    .with(['a', 'b'], {
      USA: {
        mining: [0.0708, 0.128],
        mfg_food: [0.0617, 0.0712],
        mfg_light: [0.0754, 0.0788],
        mfg_process: [0.0504, 0.0585],
        mfg_metal: [0.0527, 0.0599],
        mfg_elec_veh: [0.063, 0.067],
        utilities: [0.0535, 0.0688],
        construction: [0.0931, 0.0989],
        wholesale: [0.0698, 0.0767],
        retail: [0.0685, 0.0761],
        transport: [0.103, 0.141],
        logistics: [0.0701, 0.0971],
        hotels: [0.073, 0.0904],
        food_service: [0.0751, 0.0836],
        info_comms: [0.103, 0.126],
        banking: [0.0637, 0.0843],
        insurance: [0.0864, 0.105],
        real_estate: [0.0859, 0.106],
        legal_account: [0.0734, 0.0999],
        prof_other: [0.0984, 0.107],
        admin_support: [0.0913, 0.106],
        education: [0.0766, 0.0827],
        health: [0.0664, 0.0721],
        social_care: [0.0611, 0.0745],
        arts_sport: [0.0908, 0.0934],
        personal_household: [0.0655, 0.0733],
      },
    }),
];
