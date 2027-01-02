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
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We divided companies whose owner named this reason by all that had stopped. Owners could name several, so the reasons add up to more than one and can’t be added',
    from.censusAbs2017,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      mining: [0.2806026365348399, -0.14141048582210214, 2017, 0.281, 2017],
      mfg_food: [0.27510342233922525, 0.0376081233546266, 2017, 0.275, 2017],
      mfg_light: [0.27510342233922525, 0.0376081233546266, 2017, 0.275, 2017],
      mfg_process: [0.27510342233922525, 0.0376081233546266, 2017, 0.275, 2017],
      mfg_metal: [0.27510342233922525, 0.0376081233546266, 2017, 0.275, 2017],
      mfg_elec_veh: [0.27510342233922525, 0.0376081233546266, 2017, 0.275, 2017],
      construction: [0.18316400580551523, 0.08962065875148806, 2017, 0.183, 2017],
      wholesale: [0.23429381199811053, 0.12556068295321854, 2017, 0.234, 2017],
      retail: [0.2796572934973638, -0.12239517951294632, 2017, 0.28, 2017],
      transport: [0.2823906939430405, 0.1385439514328235, 2017, 0.282, 2017],
      logistics: [0.2823906939430405, 0.1385439514328235, 2017, 0.282, 2017],
      hotels: [0.29545591696336976, 0.15454812317619027, 2017, 0.295, 2017],
      food_service: [0.29545591696336976, 0.15454812317619027, 2017, 0.295, 2017],
      info_comms: [0.3111111111111111, 0.035727045373357136, 2017, 0.311, 2017],
      banking: [0.10262789612812938, -0.36126589502001316, 2017, 0.103, 2017],
      insurance: [0.10262789612812938, -0.36126589502001316, 2017, 0.103, 2017],
      real_estate: [0.15019326339039205, 0.1288422602613748, 2017, 0.15, 2017],
      legal_account: [0.1666820106794329, -0.19041276680665797, 2017, 0.167, 2017],
      prof_other: [0.1666820106794329, -0.19041276680665797, 2017, 0.167, 2017],
      admin_support: [0.24338182685428095, 0.15713039270821572, 2017, 0.243, 2017],
      education: [0.24096385542168675, -0.014997750337442106, 2017, 0.241, 2017],
      health: [0.1313152960085722, 0.2406839760093149, 2017, 0.131, 2017],
      social_care: [0.1313152960085722, 0.2406839760093149, 2017, 0.131, 2017],
      arts_sport: [0.26388341866876724, -0.04415959516392842, 2017, 0.264, 2017],
      personal_household: [0.2357999787663234, -0.08475476003245719, 2017, 0.236, 2017],
    },
  }),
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
