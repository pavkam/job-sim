import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const cashMonths: readonly Check[] = [
  check('second_source', 'no_second_source', 'researcher-2', '2026-12-31', 'No other survey found')
    .own()
    .of({ CAN: 'agri' }),
  check(
    'range',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The same kind in the United States, in 2022, where state aid was still in the bank. Another country, so not a proof',
    from.censusSbps,
  )
    .own()
    .with(['value', 'off', 'year'], {
      CAN: {
        mining: [1.44, 33, 2022],
        retail: [1.23, -29, 2022],
        logistics: [1.33, -30, 2022],
        hotels: [1.87, -61, 2022],
        food_service: [1.28, -44, 2022],
        info_comms: [2.24, -40, 2022],
        banking: [3.37, -66, 2022],
        insurance: [1.98, -42, 2022],
        real_estate: [2.47, -47, 2022],
        education: [2.13, -52, 2022],
        social_care: [1.95, -51, 2022],
        arts_sport: [3.01, -44, 2022],
      },
    }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The same kind in the United States, in 2022, where state aid was still in the bank. Another country, so not a proof',
    from.censusSbps,
  )
    .own()
    .with(['value', 'off', 'year'], {
      CAN: {
        mfg_food: [1.38, -1.4, 2022],
        mfg_light: [1.16, 17, 2022],
        mfg_process: [1.43, -4.9, 2022],
        mfg_metal: [1.48, -8.1, 2022],
        mfg_elec_veh: [1.66, -18, 2022],
        utilities: [1.41, -6.4, 2022],
        construction: [1.17, 0.85, 2022],
        wholesale: [1.52, -13, 2022],
        transport: [0.948, -1.7, 2022],
        legal_account: [1.79, -17, 2022],
        prof_other: [1.79, -17, 2022],
        admin_support: [1.25, -21, 2022],
        health: [1.06, -9.9, 2022],
        personal_household: [0.987, 2.3, 2022],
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
    .of({ USA: 'mining mfg_food' }),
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
        mfg_light: [1.24, -6.59, 2020],
        mfg_process: [1.48, -3.57, 2020],
        mfg_metal: [1.48, 0.0409, 2020],
        mfg_elec_veh: [1.64, 1.35, 2020],
        utilities: [1.33, 6.12, 2020],
        construction: [1.14, 2.55, 2020],
        wholesale: [1.45, 5.12, 2020],
        retail: [1.14, 7.2, 2020],
        transport: [0.795, 19.3, 2020],
        hotels: [1.55, 20.2, 2020],
        info_comms: [1.92, 16.4, 2020],
        banking: [2.78, 21.1, 2020],
        insurance: [1.85, 7.46, 2020],
        legal_account: [1.78, 0.636, 2020],
        prof_other: [1.78, 0.636, 2020],
        admin_support: [1.24, 0.856, 2020],
        education: [1.84, 15.6, 2020],
        health: [1.19, -11, 2020],
        social_care: [1.62, 20.2, 2020],
        personal_household: [1.1, -9.91, 2020],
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
      USA: { logistics: [1.03, 29.9, 2020], arts_sport: [2.06, 46, 2020] },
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
    'differs_open',
    'researcher-2',
    '2026-12-30',
    '47 days for real estate, from the accounts of small customers of one bank, many without employees. Before the pandemic and its state aid',
    from.jpmcBufferDays,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { real_estate: [1.54, 60.1, 2015] } }),
  check('second_source', 'no_second_source', 'researcher-2', '2026-12-31', 'Lent from one country')
    .own()
    .of({ WLD: 'agri' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Both countries that we know are in it',
  )
    .own()
    .of({
      WLD: 'mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate legal_account prof_other admin_support education health social_care arts_sport personal_household',
    }),
];
