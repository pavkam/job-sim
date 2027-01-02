import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const profitLeft: readonly Check[] = [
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
        agri: [0.044, -3.76, 2022],
        mfg_food: [0.0624, 12.7, 2022],
        mfg_light: [0.0781, -12.8, 2022],
        mfg_process: [0.11, -9.11, 2022],
        mfg_metal: [0.0909, 9.01, 2022],
        mfg_elec_veh: [0.11, 0.821, 2022],
        wholesale: [0.0471, 1.13, 2022],
        retail: [0.0424, 8.06, 2022],
        logistics: [0.0605, -14.2, 2022],
        food_service: [0.0564, 14.7, 2022],
        legal_account: [0.146, 4.38, 2022],
        prof_other: [0.061, -3.63, 2022],
        admin_support: [0.0655, 0.408, 2022],
        health: [0.0595, 0.364, 2022],
        personal_household: [0.0764, 5.7, 2022],
      },
    }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We divided the line “total receipts less total deductions” by business receipts. The record gets there from net income, so this is another way to the same number',
    from.irsCorporations,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      agri: [0.042373525067553805, -0.062440878410841005, 2023, 0.0424, 2023],
      mining: [0.12667935117040166, -0.2524793933845193, 2023, 0.127, 2023],
      construction: [0.06483738563487224, 0.057693880975673295, 2023, 0.0648, 2023],
      wholesale: [0.04766066037002256, -0.08247301882062796, 2023, 0.0477, 2023],
      logistics: [0.051894191648722485, -0.011191428280377114, 2023, 0.0519, 2023],
      hotels: [0.09631128376684701, 0.011717307213943151, 2023, 0.0963, 2023],
      food_service: [0.06463514987568318, 0.0544115722649785, 2023, 0.0646, 2023],
      info_comms: [0.19383009932013254, -0.08757767003477746, 2023, 0.194, 2023],
      legal_account: [0.15191559039138333, -0.05553263724780155, 2023, 0.152, 2023],
      health: [0.05973954775482381, 0.06624414543352497, 2023, 0.0597, 2023],
      arts_sport: [0.0818537468527221, -0.05647514930146036, 2023, 0.0819, 2023],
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
        mining: [0.159, -20.2, 2022],
        utilities: [0.0362, 37.6, 2022],
        construction: [0.0542, 19.7, 2022],
        transport: [0.0482, -21.3, 2022],
        hotels: [0.152, -36.7, 2022],
        info_comms: [0.163, 19.3, 2022],
        insurance: [0.048, 23.4, 2022],
        real_estate: [0.379, -22.8, 2022],
        education: [0.0617, 26.2, 2022],
        arts_sport: [0.118, -30.6, 2022],
      },
    }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The line itself is kept back for some kinds of business here. We went from all receipts through every line of cost, and from net income, and took the middle of what is possible',
    from.irsCorporations,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      mfg_food: [0.07035470881793264, -0.06433406543659981, 2023, 0.0704, 2023],
      mfg_light: [0.06812454625527914, 0.036044427722670136, 2023, 0.0681, 2023],
      mfg_process: [0.10018628149522976, 0.18628149522974535, 2023, 0.1, 2023],
      mfg_metal: [0.09903861401649397, 0.039004057064606634, 2023, 0.099, 2023],
      mfg_elec_veh: [0.11089580971033039, -0.09386512582847395, 2023, 0.111, 2023],
      utilities: [0.04975917539380319, -0.08197712087713027, 2023, 0.0498, 2023],
      retail: [0.04584757089625778, 0.10386658571568397, 2023, 0.0458, 2023],
      transport: [0.03790852898939817, 0.022503929810469003, 2023, 0.0379, 2023],
      insurance: [0.05921323514084871, 0.022356656839028766, 2023, 0.0592, 2023],
      real_estate: [0.29252699733655274, -0.16143435612533397, 2023, 0.293, 2023],
      prof_other: [0.05878514249529611, -0.025267865142675205, 2023, 0.0588, 2023],
      admin_support: [0.06580483281120639, 0.0073446978820612685, 2023, 0.0658, 2023],
      education: [0.07787591810200885, -0.030913861349357585, 2023, 0.0779, 2023],
      personal_household: [0.0807622713074142, -0.04669392646756698, 2023, 0.0808, 2023],
    },
  }),
];
