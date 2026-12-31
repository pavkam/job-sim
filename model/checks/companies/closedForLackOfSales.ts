import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const closedForLackOfSales: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The number of 2012 is too uncertain to compare with',
  )
    .own()
    .of({ USA: 'mining' }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The same question five years earlier, in the survey before this one, by the same office. Not an independent source. We don’t know what part of the gap is the years and what part the new survey',
    from.censusSbo2012,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        mfg_food: [0.432, -36.3, 2012],
        mfg_light: [0.432, -36.3, 2012],
        mfg_process: [0.432, -36.3, 2012],
        mfg_metal: [0.432, -36.3, 2012],
        mfg_elec_veh: [0.432, -36.3, 2012],
        construction: [0.392, -53.3, 2012],
        retail: [0.404, -30.7, 2012],
        banking: [0.196, -47.6, 2012],
        insurance: [0.196, -47.6, 2012],
        real_estate: [0.256, -41.3, 2012],
        legal_account: [0.249, -33.1, 2012],
        prof_other: [0.249, -33.1, 2012],
        education: [0.367, -34.3, 2012],
        health: [0.196, -33, 2012],
        social_care: [0.196, -33, 2012],
        personal_household: [0.396, -40.4, 2012],
      },
    }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same question five years earlier, in the survey before this one, by the same office. Not an independent source',
    from.censusSbo2012,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        wholesale: [0.3, -21.9, 2012],
        transport: [0.344, -17.9, 2012],
        logistics: [0.344, -17.9, 2012],
        hotels: [0.383, -22.8, 2012],
        food_service: [0.383, -22.8, 2012],
        info_comms: [0.355, -12.3, 2012],
        admin_support: [0.297, -18, 2012],
        arts_sport: [0.311, -15.1, 2012],
      },
    }),
];
