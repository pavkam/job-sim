import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const closedOtherReason: readonly Check[] = [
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
        mining: [0.417, -26.5, 2012],
        mfg_food: [0.241, -45.5, 2012],
        mfg_light: [0.241, -45.5, 2012],
        mfg_process: [0.241, -45.5, 2012],
        mfg_metal: [0.241, -45.5, 2012],
        mfg_elec_veh: [0.241, -45.5, 2012],
        construction: [0.326, -33.1, 2012],
        wholesale: [0.314, -34.8, 2012],
        retail: [0.264, -34.6, 2012],
        hotels: [0.284, -36.8, 2012],
        food_service: [0.284, -36.8, 2012],
        info_comms: [0.334, -42.8, 2012],
        real_estate: [0.375, -45.5, 2012],
        legal_account: [0.433, -31.5, 2012],
        prof_other: [0.433, -31.5, 2012],
        admin_support: [0.407, -41.6, 2012],
        health: [0.356, -32.1, 2012],
        social_care: [0.356, -32.1, 2012],
        arts_sport: [0.411, -45.8, 2012],
        personal_household: [0.274, -27.3, 2012],
      },
    }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We divided companies whose owner named this reason by all that had stopped. Owners could name several, so the reasons add up to more than one and can’t be added',
    from.censusAbs2017,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      mining: [0.3069679849340866, -0.010428360232372924, 2017, 0.307, 2017],
      mfg_food: [0.13125235050770967, 0.19263397535089766, 2017, 0.131, 2017],
      mfg_light: [0.13125235050770967, 0.19263397535089766, 2017, 0.131, 2017],
      mfg_process: [0.13125235050770967, 0.19263397535089766, 2017, 0.131, 2017],
      mfg_metal: [0.13125235050770967, 0.19263397535089766, 2017, 0.131, 2017],
      mfg_elec_veh: [0.13125235050770967, 0.19263397535089766, 2017, 0.131, 2017],
      construction: [0.2179245283018868, -0.03462004500605076, 2017, 0.218, 2017],
      wholesale: [0.20500708549834673, 0.0034563406569487753, 2017, 0.205, 2017],
      retail: [0.1726713532513181, -0.18996921889126162, 2017, 0.173, 2017],
      transport: [0.2691536301644605, 0.057111585301283796, 2017, 0.269, 2017],
      logistics: [0.2691536301644605, 0.057111585301283796, 2017, 0.269, 2017],
      hotels: [0.1797115442640758, -0.16025318662455934, 2017, 0.18, 2017],
      food_service: [0.1797115442640758, -0.16025318662455934, 2017, 0.18, 2017],
      info_comms: [0.19111111111111112, 0.05817335660267542, 2017, 0.191, 2017],
      real_estate: [0.20467513344376956, -0.15847149084411427, 2017, 0.205, 2017],
      legal_account: [0.2962621984901491, 0.08858057099632166, 2017, 0.296, 2017],
      prof_other: [0.2962621984901491, 0.08858057099632166, 2017, 0.296, 2017],
      admin_support: [0.2377772477939423, -0.0935933638897879, 2017, 0.238, 2017],
      education: [0.28399311531841653, -0.0024241836561467167, 2017, 0.284, 2017],
      health: [0.24178944548620412, -0.08700599743630688, 2017, 0.242, 2017],
      social_care: [0.24178944548620412, -0.08700599743630688, 2017, 0.242, 2017],
      arts_sport: [0.22252855454903506, -0.21141051612777462, 2017, 0.223, 2017],
      personal_household: [0.19938422337827794, 0.19307707451152734, 2017, 0.199, 2017],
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
        transport: [0.316, -14.8, 2012],
        logistics: [0.316, -14.8, 2012],
        education: [0.342, -17, 2012],
      },
    }),
];
