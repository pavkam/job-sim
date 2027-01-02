import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const costGoods: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same tables a year before. Not an independent source',
    from.irsCorporations,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        agri: [0.495, 1.57, 2022],
        mining: [0.507, 4.69, 2022],
        mfg_food: [0.695, -0.553, 2022],
        mfg_light: [0.638, -1.32, 2022],
        mfg_process: [0.766, -2.72, 2022],
        mfg_metal: [0.706, -3.46, 2022],
        mfg_elec_veh: [0.703, 0.0232, 2022],
        utilities: [0.577, -10.4, 2022],
        construction: [0.727, -1.19, 2022],
        wholesale: [0.822, -0.577, 2022],
        retail: [0.721, -1.17, 2022],
        transport: [0.362, -4.54, 2022],
        food_service: [0.418, -2.07, 2022],
        info_comms: [0.206, -0.864, 2022],
        prof_other: [0.384, -1.99, 2022],
        education: [0.161, 2.26, 2022],
        health: [0.351, 4.12, 2022],
        arts_sport: [0.204, 2.16, 2022],
        personal_household: [0.321, -2.41, 2022],
      },
    }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We divided the same line of costs by business receipts, for the same kinds of business, with a program of our own',
    from.irsCorporations,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      agri: [0.5032692833316399, 0.053535453606334826, 2023, 0.503, 2023],
      mining: [0.5307157290588164, -0.05353501717206832, 2023, 0.531, 2023],
      mfg_food: [0.6908946420309047, -0.01524717353043048, 2023, 0.691, 2023],
      mfg_light: [0.6297390829477603, -0.04141540511741759, 2023, 0.63, 2023],
      mfg_process: [0.7448950313109951, -0.014089756913404639, 2023, 0.745, 2023],
      mfg_metal: [0.6820118628337286, 0.0017394184352648168, 2023, 0.682, 2023],
      mfg_elec_veh: [0.7026788413186181, -0.045684022956160586, 2023, 0.703, 2023],
      utilities: [0.5164851024635082, 0.09401210533104276, 2023, 0.516, 2023],
      construction: [0.7183023555677565, 0.042110803308692546, 2023, 0.718, 2023],
      wholesale: [0.8173545221275731, 0.04339316126966697, 2023, 0.817, 2023],
      retail: [0.7130065660001855, 0.0009208976417429682, 2023, 0.713, 2023],
      transport: [0.34533563608524687, 0.09728582181069978, 2023, 0.345, 2023],
      logistics: [0.2729996528699928, -0.00012715384880568337, 2023, 0.273, 2023],
      hotels: [0.1304744428736299, 0.36495605663837694, 2023, 0.13, 2023],
      food_service: [0.40925027215319254, 0.06119123549941374, 2023, 0.409, 2023],
      info_comms: [0.20451446746344992, -0.23684513978051713, 2023, 0.205, 2023],
      insurance: [0.7151951771008908, 0.027297496628087004, 2023, 0.715, 2023],
      real_estate: [0.07561559160202816, 0.02062381220655496, 2023, 0.0756, 2023],
      legal_account: [0.043215450429399525, 0.035764882869271375, 2023, 0.0432, 2023],
      prof_other: [0.37614590438582235, 0.03880435793146564, 2023, 0.376, 2023],
      admin_support: [0.39374982927409724, -0.06349510809715575, 2023, 0.394, 2023],
      education: [0.16482500596690083, -0.10605698975707512, 2023, 0.165, 2023],
      health: [0.3658775111942449, -0.033466886818334096, 2023, 0.366, 2023],
      arts_sport: [0.2087000971071082, -0.14349420712524985, 2023, 0.209, 2023],
      personal_household: [0.3130556724851829, 0.017786736480163157, 2023, 0.313, 2023],
    },
  }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The same tables a year before. Not an independent source',
    from.irsCorporations,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        logistics: [0.326, -16.1, 2022],
        hotels: [0.106, 22.7, 2022],
        legal_account: [0.144, -70, 2022],
      },
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'A part of the year before was kept back',
  )
    .own()
    .of({ USA: 'insurance real_estate admin_support' }),
];
