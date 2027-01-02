import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const businessesLeftAfter5: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Each country has one office that counts this',
  )
    .own()
    .of({
      'AUT CZE DEU ESP HUN ITA NLD PRT ROU SVK': every(24),
      BEL: every(17),
      'BGR FIN LTU': every(22),
      'CHE TUR': every(23),
      CYP: every(14),
      'DNK NOR POL SVN': every(21),
      EST: every(18),
      FRA: every(25),
      'HRV LVA': every(20),
      'ISL LUX': every(10),
      MKD: every(15),
      MLT: every(11),
      SWE: every(19),
    }),
  check(
    'recalculated',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Read anew at Eurostat and worked out again, with a script of its own',
  ).of({
    'AUT CZE DEU ITA NLD PRT ROU SVK': every(24),
    BEL: every(17),
    'BGR FIN': every(22),
    CHE: 'mfg_food mfg_light mfg_metal mfg_elec_veh construction wholesale retail transport logistics hotels food_service info_comms banking real_estate legal_account prof_other admin_support education health social_care arts_sport personal_household',
    CYP: 'construction wholesale retail food_service info_comms banking legal_account prof_other admin_support education health arts_sport personal_household',
    'DNK NOR POL SVN': every(21),
    'ESP HUN':
      'mfg_food mfg_light mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking real_estate legal_account prof_other admin_support education health social_care arts_sport personal_household',
    EST: every(18),
    FRA: 'mfg_food mfg_light mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate legal_account prof_other admin_support education health social_care arts_sport personal_household',
    HRV: 'mfg_food mfg_light mfg_metal utilities construction wholesale retail transport hotels food_service info_comms real_estate legal_account prof_other admin_support education health arts_sport personal_household',
    'ISL LUX': every(10),
    LTU: 'mfg_food mfg_light mfg_metal utilities construction wholesale retail transport logistics hotels food_service info_comms banking real_estate legal_account prof_other admin_support education social_care arts_sport personal_household',
    LVA: every(20),
    MKD: 'mfg_food mfg_light mfg_metal construction wholesale retail food_service info_comms legal_account prof_other admin_support health arts_sport personal_household',
    MLT: 'construction wholesale retail food_service info_comms real_estate legal_account admin_support arts_sport personal_household',
    SWE: 'mfg_food mfg_light mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking real_estate legal_account prof_other admin_support',
    TUR: every(23),
  }),
  check(
    'recalculated',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Read anew at Eurostat and worked out again. A branch is kept secret, so it is section C less all its other branches',
  ).of({ 'CHE ESP FRA HRV HUN LTU SWE': 'mfg_process' }),
  check(
    'recalculated',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Read anew at Eurostat and worked out again. A branch is kept secret, so it is section H less all its other branches',
  ).of({ 'CYP MKD': 'transport' }),
  check(
    'range',
    'differs_open',
    'researcher-1',
    '2026-12-31',
    'The middle of {a} other countries is {b}%, more than 4 times apart. So the register may count in another way',
  ).with(['a', 'b'], {
    CYP: { education: [22, 45.3], health: [23, 59.4] },
    LTU: { banking: [24, 43.6] },
    NOR: { banking: [24, 43.6] },
  }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The same office for those that opened in 2009, counted in 2014. Not an independent source',
    from.oecdBusinessDemography,
  )
    .own()
    .with(['value', 'off', 'year'], {
      KOR: {
        construction: [0.275, 0.727, 2014],
        real_estate: [0.396, -0.758, 2014],
        education: [0.245, -0.408, 2014],
      },
    }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'For all businesses the table has no count of those still there, only its own rate. We read that rate, for the year named',
    from.oecdBusinessDemography,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    KOR: {
      construction: [0.27699999999999997, -2.220446049250313e-14, 2015, 0.277, 2015],
      real_estate: [0.39299999999999996, -1.1102230246251565e-14, 2015, 0.393, 2015],
      education: [0.244, 0, 2015, 0.244, 2015],
    },
  }),
  check(
    'recalculated',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Read anew at Eurostat and worked out again. A branch is kept secret, so it is section M less all its other branches',
  ).of({ MLT: 'prof_other' }),
];
