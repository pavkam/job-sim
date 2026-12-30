import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const cashOverQuarter: readonly Check[] = [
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
        admin_support: [0.292, 5.5, 2020],
        arts_sport: [0.448, 20.9, 2020],
        banking: [0.527, 7.29, 2020],
        construction: [0.267, 15.5, 2020],
        education: [0.405, 11.8, 2020],
        health: [0.215, -0.00338, 2020],
        hotels: [0.357, 18.5, 2020],
        info_comms: [0.424, 10.8, 2020],
        insurance: [0.392, 10.2, 2020],
        legal_account: [0.385, 3.22, 2020],
        logistics: [0.272, 23.9, 2020],
        mfg_elec_veh: [0.372, 4.18, 2020],
        mfg_light: [0.275, 8.79, 2020],
        mfg_metal: [0.336, 7.13, 2020],
        mfg_process: [0.336, 6.86, 2020],
        personal_household: [0.247, 3.32, 2020],
        prof_other: [0.385, 3.22, 2020],
        real_estate: [0.467, 6.36, 2020],
        retail: [0.283, 14.1, 2020],
        social_care: [0.36, 19.5, 2020],
        utilities: [0.335, 7.92, 2020],
        wholesale: [0.335, 10.4, 2020],
      },
    }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The same survey in three weeks of August to October 2020. Not an independent source',
    from.censusSbps,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: { food_service: [0.235, 45.6, 2020], transport: [0.185, 44.1, 2020] },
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
