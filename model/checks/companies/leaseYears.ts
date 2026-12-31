import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const leaseYears: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Read in the law or on the page of the government. Nobody was found who counts leases there',
  )
    .own()
    .of({ ARG: every(24), FRA: every(19), ITA: every(21), NLD: every(3) }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Twice the years that are left. If leases begin at any time, they are half over on average. The same survey, so not an independent source',
    from.statcanLeases,
  )
    .own()
    .with(['value', 'off', 'year'], {
      CAN: {
        agri: [3, -3.3, 2024],
        mining: [3.8, 11, 2024],
        mfg_food: [4.8, -12, 2024],
        mfg_light: [4.8, -12, 2024],
        mfg_process: [4.8, -12, 2024],
        mfg_metal: [4.8, -12, 2024],
        mfg_elec_veh: [4.8, -12, 2024],
        construction: [3.8, -2.6, 2024],
        wholesale: [4.6, 2.2, 2024],
        retail: [5.2, 9.6, 2024],
        transport: [5.2, -19, 2024],
        logistics: [5.2, -19, 2024],
        hotels: [5.4, -7.4, 2024],
        food_service: [5.4, -7.4, 2024],
        info_comms: [4.6, 11, 2024],
        banking: [7, -13, 2024],
        insurance: [7, -13, 2024],
        real_estate: [6.4, -20, 2024],
        legal_account: [4.2, -12, 2024],
        prof_other: [4.2, -12, 2024],
        admin_support: [3.8, 2.6, 2024],
        health: [5, -4, 2024],
        social_care: [5, -4, 2024],
        arts_sport: [4.8, -8.3, 2024],
        personal_household: [5.6, -11, 2024],
      },
    }),
  check('second_source', 'no_second_source', 'researcher-2', '2026-12-31', 'Lent from one country')
    .own()
    .of({ WLD: every(27) }),
];
