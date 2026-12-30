import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const cashUnderMonth: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same survey in three weeks of August to October 2020. Not an independent source',
    from.censusSbps,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        admin_support: [0.413, 0.821, 2020],
        arts_sport: [0.284, -18.3, 2020],
        banking: [0.226, -3.48, 2020],
        construction: [0.435, 0.762, 2020],
        education: [0.284, -10.7, 2020],
        food_service: [0.482, -12.5, 2020],
        health: [0.402, 12.9, 2020],
        hotels: [0.342, -8.62, 2020],
        info_comms: [0.288, -9.13, 2020],
        insurance: [0.25, 8.57, 2020],
        legal_account: [0.275, 6.7, 2020],
        logistics: [0.472, -14.5, 2020],
        mfg_elec_veh: [0.326, 3.81, 2020],
        mfg_light: [0.405, 8.77, 2020],
        mfg_metal: [0.35, 6.17, 2020],
        mfg_process: [0.35, 11, 2020],
        personal_household: [0.447, 7.84, 2020],
        prof_other: [0.275, 6.7, 2020],
        real_estate: [0.238, 1.28, 2020],
        retail: [0.439, -2.5, 2020],
        social_care: [0.318, -8.38, 2020],
        transport: [0.54, -8.79, 2020],
        utilities: [0.404, -1.8, 2020],
        wholesale: [0.363, 1.42, 2020],
      },
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Too many cells of 2020 are kept secret to compare with',
  )
    .own()
    .of({ USA: 'mfg_food mining' }),
];
