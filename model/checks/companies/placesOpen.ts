import { check, type Check } from '../../kit/check';

export const placesOpen: readonly Check[] = [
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
        admin_support: [0.0966, 0.119],
        arts_sport: [0.114, 0.151],
        banking: [0.0647, 0.0801],
        construction: [0.114, 0.125],
        education: [0.0908, 0.113],
        food_service: [0.0936, 0.112],
        health: [0.0766, 0.1],
        hotels: [0.0818, 0.0938],
        info_comms: [0.104, 0.124],
        insurance: [0.0779, 0.096],
        legal_account: [0.0711, 0.0799],
        logistics: [0.0807, 0.122],
        mfg_elec_veh: [0.0522, 0.067],
        mfg_food: [0.0901, 0.107],
        mfg_light: [0.0626, 0.0816],
        mfg_metal: [0.0444, 0.0549],
        mfg_process: [0.0475, 0.0639],
        mining: [0.0849, 0.0887],
        personal_household: [0.0736, 0.0988],
        prof_other: [0.108, 0.131],
        real_estate: [0.112, 0.131],
        retail: [0.0672, 0.0888],
        social_care: [0.0766, 0.0955],
        transport: [0.119, 0.188],
        utilities: [0.0593, 0.0884],
        wholesale: [0.0622, 0.0725],
      },
    }),
];
