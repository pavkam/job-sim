import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const cashMonths: readonly Check[] = [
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
        admin_support: [1.24, 0.856, 2020],
        banking: [2.78, 21.1, 2020],
        construction: [1.14, 2.55, 2020],
        education: [1.84, 15.6, 2020],
        health: [1.19, -11, 2020],
        hotels: [1.55, 20.2, 2020],
        info_comms: [1.92, 16.4, 2020],
        insurance: [1.85, 7.46, 2020],
        legal_account: [1.78, 0.636, 2020],
        mfg_elec_veh: [1.64, 1.35, 2020],
        mfg_light: [1.24, -6.59, 2020],
        mfg_metal: [1.48, 0.0409, 2020],
        mfg_process: [1.48, -3.57, 2020],
        personal_household: [1.1, -9.91, 2020],
        prof_other: [1.78, 0.636, 2020],
        retail: [1.14, 7.2, 2020],
        social_care: [1.62, 20.2, 2020],
        transport: [0.795, 19.3, 2020],
        utilities: [1.33, 6.12, 2020],
        wholesale: [1.45, 5.12, 2020],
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
      USA: { arts_sport: [2.06, 46, 2020], logistics: [1.03, 29.9, 2020] },
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    '16 days for restaurants, from the accounts of small customers of one bank, many without employees. Before the pandemic and its state aid',
    from.jpmcBufferDays,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { food_service: [0.526, 144, 2015] } }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Too many cells of 2020 are kept secret to compare with',
  )
    .own()
    .of({ USA: 'mfg_food mining' }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    '47 days for real estate, from the accounts of small customers of one bank, many without employees. Before the pandemic and its state aid',
    from.jpmcBufferDays,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { real_estate: [1.54, 60.1, 2015] } }),
];
