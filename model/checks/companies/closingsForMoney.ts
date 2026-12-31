import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const closingsForMoney: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same estimate from the survey of 2012 alone. It is one of the two that went into ours, so this shows how much the years differ and proves nothing',
    from.censusSbo2012,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        mfg_food: [0.61, -11.4, 2012],
        mfg_light: [0.61, -11.4, 2012],
        mfg_process: [0.61, -11.4, 2012],
        mfg_metal: [0.61, -11.4, 2012],
        mfg_elec_veh: [0.61, -11.4, 2012],
        construction: [0.52, -17.9, 2012],
        wholesale: [0.51, -10.4, 2012],
        retail: [0.62, -9.91, 2012],
        transport: [0.54, -6.95, 2012],
        logistics: [0.54, -6.95, 2012],
        hotels: [0.72, -6.89, 2012],
        food_service: [0.72, -6.89, 2012],
        info_comms: [0.68, -8.39, 2012],
        banking: [0.35, -21.2, 2012],
        insurance: [0.35, -21.2, 2012],
        real_estate: [0.47, -17.5, 2012],
        legal_account: [0.43, -17.2, 2012],
        prof_other: [0.43, -17.2, 2012],
        admin_support: [0.52, -11.4, 2012],
        education: [0.63, -13.7, 2012],
        health: [0.33, -15.1, 2012],
        social_care: [0.33, -15.1, 2012],
        arts_sport: [0.62, -8.81, 2012],
        personal_household: [0.57, -11.9, 2012],
      },
    }),
  check('second_source', 'no_second_source', 'researcher-2', '2026-12-31', 'Lent from one country')
    .own()
    .of({ WLD: every(27) }),
];
