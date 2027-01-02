import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const placeStaysEmpty: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Nobody else counts both for Canada as far as we know.',
  )
    .own()
    .of({ CAN: every(25) }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We divided the open places of each month by a third of the people who had been in their job for one to three months, and took the mean of {a} months. People who started and left at once are missing, so places may fill faster',
    from.statcanOpenPlaces,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a'], {
    CAN: {
      mfg_food: [1.766651039954032, -0.18920678225807785, 2026, 1.77, 2026, 133],
      mfg_light: [1.766651039954032, -0.18920678225807785, 2026, 1.77, 2026, 133],
      mfg_process: [1.766651039954032, -0.18920678225807785, 2026, 1.77, 2026, 133],
      mfg_metal: [1.766651039954032, -0.18920678225807785, 2026, 1.77, 2026, 133],
      mfg_elec_veh: [1.766651039954032, -0.18920678225807785, 2026, 1.77, 2026, 133],
      construction: [1.3777587471953516, -0.16240962352523924, 2026, 1.38, 2026, 132],
      wholesale: [1.3623227117532248, 0.17078762891358235, 2026, 1.36, 2026, 133],
      retail: [1.3623227117532248, 0.17078762891358235, 2026, 1.36, 2026, 133],
      transport: [1.779826986893345, -0.009719837452537572, 2026, 1.78, 2026, 133],
      logistics: [1.779826986893345, -0.009719837452537572, 2026, 1.78, 2026, 133],
      hotels: [1.8689941360507263, -0.05378951600394366, 2026, 1.87, 2026, 133],
      food_service: [1.8689941360507263, -0.05378951600394366, 2026, 1.87, 2026, 133],
      info_comms: [1.1695973360558272, -0.03441572172416807, 2026, 1.17, 2026, 133],
      banking: [1.958680474098203, -0.06732275009169175, 2026, 1.96, 2026, 131],
      insurance: [1.958680474098203, -0.06732275009169175, 2026, 1.96, 2026, 131],
      real_estate: [1.958680474098203, -0.06732275009169175, 2026, 1.96, 2026, 131],
      legal_account: [1.3560612404858599, -0.28961467015736764, 2026, 1.36, 2026, 132],
      prof_other: [1.3560612404858599, -0.28961467015736764, 2026, 1.36, 2026, 132],
      admin_support: [2.1277931718783636, -0.1036069540674367, 2026, 2.13, 2026, 133],
      public_admin: [0.9273405063014905, 0.03673207135819201, 2026, 0.927, 2026, 133],
      education: [0.8972168110967473, 0.024170690830249697, 2026, 0.897, 2026, 133],
      health: [2.512793698562161, 0.11130273156019221, 2026, 2.51, 2026, 133],
      social_care: [2.512793698562161, 0.11130273156019221, 2026, 2.51, 2026, 133],
      arts_sport: [1.1695973360558272, -0.03441572172416807, 2026, 1.17, 2026, 133],
      personal_household: [1.863464130512798, 0.18624357595686813, 2026, 1.86, 2026, 133],
    },
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Nobody else counts both for elder care in England.',
  )
    .own()
    .of({ GBR: 'social_care' }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the seven years in charts 3 and 6 again and divided places empty for each filled one by the people who start in a month. Vacancies are those of the whole sector, starts only those of independent employers',
    from.skillsForCare2026,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    GBR: { social_care: [3.2480928331140864, -0.05868205802811444, 2025, 3.25, 2025] },
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Nobody else counts both for Japan as far as we know.',
  )
    .own()
    .of({ JPN: every(2) }),
  check(
    'second_source',
    'no_second_source',
    'job-shock-dev',
    '2027-01-02',
    'Nobody else counts both for Japan as far as we know. The counts of 2024 and 2025 were read in both reports of 2025, those of earlier years stand as they were',
  )
    .own()
    .of({ JPN: every(2) }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the ten reports of 2021 to 2025 again. Health and care are one line there, so both records are one finding. The reports give the line for 2017 to 2020 too. With those years it would be 1.86 months',
    from.mhlwEmploymentTrends,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    JPN: {
      health: [2.206350209694913, -0.16514888258312155, 2025, 2.21, 2025],
      social_care: [2.206350209694913, -0.16514888258312155, 2025, 2.21, 2025],
    },
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The statistics office doesn’t let programs read its tables.',
  )
    .own()
    .of({ USA: 'education health' }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Table 3 of the paper: 35.4 working days on average from 2001 to 2006, over 26 in a month. It is worked out with a model of hiring by day, and it is old',
    from.nber16265,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      education: [1.3615384615384616, 0.11312217194570096, 2006, 1.36, 2006],
      health: [1.3615384615384616, 0.11312217194570096, 2006, 1.36, 2006],
      social_care: [1.3615384615384616, 0.11312217194570096, 2006, 1.36, 2006],
    },
  }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-31',
    'Care homes in Texas said that it takes 36 days on average to fill a place for a nursing assistant, and 44 for a registered nurse. 314 of 1,205 homes answered. It is one state and only care homes, the study has all of health, care and education.',
    from.texasCareHomes2019,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { USA: { social_care: [1.18, -13, 2019, 1.36] } }),
];
