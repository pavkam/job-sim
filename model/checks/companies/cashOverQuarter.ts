import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const cashOverQuarter: readonly Check[] = [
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
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We took those who knew in the nine weekly tables again, each branch by its number of companies. Less than a month is what the two longer steps leave',
    from.censusSbps,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      mining: [0.37135564320852826, 0.09586070310734218, 2022, 0.371, 2022],
      mfg_food: [0.3432275374947141, 0.06633746201576418, 2022, 0.343, 2022],
      mfg_light: [0.29869307128253414, -0.10265174497186003, 2022, 0.299, 2022],
      mfg_process: [0.3589530311810797, -0.013083236468047765, 2022, 0.359, 2022],
      mfg_metal: [0.3595828851902615, -0.1158652249273584, 2022, 0.36, 2022],
      mfg_elec_veh: [0.3876593607208366, -0.08779362865035667, 2022, 0.388, 2022],
      utilities: [0.3614687021478224, 0.1298343899785115, 2022, 0.361, 2022],
      construction: [0.3079242269401728, -0.024601642801036494, 2022, 0.308, 2022],
      wholesale: [0.37037259864741684, 0.1007023371396798, 2022, 0.37, 2022],
      retail: [0.32274767653121744, -0.07811872098530959, 2022, 0.323, 2022],
      transport: [0.26583589978787764, -0.06169180906856475, 2022, 0.266, 2022],
      logistics: [0.3367603018318586, -0.07112705286095311, 2022, 0.337, 2022],
      hotels: [0.422931824306117, -0.016117185315134286, 2022, 0.423, 2022],
      food_service: [0.34190031152647976, -0.02914867646791608, 2022, 0.342, 2022],
      info_comms: [0.47022903495727897, 0.048730841974253813, 2022, 0.47, 2022],
      banking: [0.564978864350746, -0.003740822876807659, 2022, 0.565, 2022],
      insurance: [0.431479320627512, 0.11121128248539058, 2022, 0.431, 2022],
      real_estate: [0.49707283866575896, 0.014655667154728214, 2022, 0.497, 2022],
      legal_account: [0.3974763406940063, 0.11998506146253529, 2022, 0.397, 2022],
      prof_other: [0.3974763406940063, 0.11998506146253529, 2022, 0.397, 2022],
      admin_support: [0.30793340553804893, -0.02162157855554181, 2022, 0.308, 2022],
      education: [0.4523838705723741, 0.08492711778187445, 2022, 0.452, 2022],
      health: [0.215423197492163, 0.19683604286651057, 2022, 0.215, 2022],
      social_care: [0.43023571862091115, 0.05481828393283372, 2022, 0.43, 2022],
      arts_sport: [0.5418815380055687, -0.021856456537150404, 2022, 0.542, 2022],
      personal_household: [0.2551814255425881, 0.07114727160317802, 2022, 0.255, 2022],
    },
  }),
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
        mfg_light: [0.275, 8.79, 2020],
        mfg_process: [0.336, 6.86, 2020],
        mfg_metal: [0.336, 7.13, 2020],
        mfg_elec_veh: [0.372, 4.18, 2020],
        utilities: [0.335, 7.92, 2020],
        construction: [0.267, 15.5, 2020],
        wholesale: [0.335, 10.4, 2020],
        retail: [0.283, 14.1, 2020],
        logistics: [0.272, 23.9, 2020],
        hotels: [0.357, 18.5, 2020],
        info_comms: [0.424, 10.8, 2020],
        banking: [0.527, 7.29, 2020],
        insurance: [0.392, 10.2, 2020],
        real_estate: [0.467, 6.36, 2020],
        legal_account: [0.385, 3.22, 2020],
        prof_other: [0.385, 3.22, 2020],
        admin_support: [0.292, 5.5, 2020],
        education: [0.405, 11.8, 2020],
        health: [0.215, -0.00338, 2020],
        social_care: [0.36, 19.5, 2020],
        arts_sport: [0.448, 20.9, 2020],
        personal_household: [0.247, 3.32, 2020],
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
      USA: { transport: [0.185, 44.1, 2020], food_service: [0.235, 45.6, 2020] },
    }),
];
