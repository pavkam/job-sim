import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const leaseYearsLeft: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Half of the length at signing. The same survey, so not an independent source',
    from.statcanLeases,
  )
    .own()
    .with(['value', 'off', 'year'], {
      CAN: {
        agri: [1.45, 3.4, 2024],
        mining: [2.1, -9.5, 2024],
        mfg_food: [2.1, 14, 2024],
        mfg_light: [2.1, 14, 2024],
        mfg_process: [2.1, 14, 2024],
        mfg_metal: [2.1, 14, 2024],
        mfg_elec_veh: [2.1, 14, 2024],
        construction: [1.85, 2.7, 2024],
        wholesale: [2.35, -2.1, 2024],
        retail: [2.85, -8.8, 2024],
        transport: [2.1, 24, 2024],
        logistics: [2.1, 24, 2024],
        hotels: [2.5, 8, 2024],
        food_service: [2.5, 8, 2024],
        info_comms: [2.55, -9.8, 2024],
        banking: [3.05, 15, 2024],
        insurance: [3.05, 15, 2024],
        real_estate: [2.55, 25, 2024],
        legal_account: [1.85, 14, 2024],
        prof_other: [1.85, 14, 2024],
        admin_support: [1.95, -2.6, 2024],
        health: [2.4, 4.2, 2024],
        social_care: [2.4, 4.2, 2024],
        arts_sport: [2.2, 9.1, 2024],
        personal_household: [2.5, 12, 2024],
      },
    }),
  check('second_source', 'no_second_source', 'researcher-2', '2026-12-31', 'Lent from one country')
    .own()
    .of({ WLD: every(27) }),
];
