import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const ownBusinessStartMoney: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'No other count by kind of business was found that may be used',
  )
    .own()
    .of({ USA: every(25) }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We looked for the class that holds the middle owner, among those who named an amount, and placed it there on a scale of ratios. Where it lies inside the class is a guess',
    from.censusSboStartMoney,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      mining: [12415.376228193089, 0.1240018402668408, 2012, 12400, 2012],
      transport: [10046.506801797093, 0.46506801797092656, 2012, 10000, 2012],
      logistics: [10046.506801797093, 0.46506801797092656, 2012, 10000, 2012],
      hotels: [9072.603608466365, 0.028705716277444004, 2012, 9070, 2012],
      food_service: [9072.603608466365, 0.028705716277444004, 2012, 9070, 2012],
      real_estate: [22750.72746280465, -0.21610761927784994, 2012, 22800, 2012],
    },
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We looked for the class that holds the middle owner. It is the lowest, under 5,000 dollars, where a scale of ratios has no beginning, so the line is straight there. Where it lies inside the class is a guess',
    from.censusSboStartMoney,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      mfg_food: [4685.954887218045, -0.08624973948732073, 2012, 4690, 2012],
      mfg_light: [4685.954887218045, -0.08624973948732073, 2012, 4690, 2012],
      mfg_process: [4685.954887218045, -0.08624973948732073, 2012, 4690, 2012],
      mfg_metal: [4685.954887218045, -0.08624973948732073, 2012, 4690, 2012],
      mfg_elec_veh: [4685.954887218045, -0.08624973948732073, 2012, 4690, 2012],
      construction: [3962.4754537830536, 0.06251145916802425, 2012, 3960, 2012],
      wholesale: [4810.410134346463, 0.008526701589661734, 2012, 4810, 2012],
      retail: [3791.148659315086, 0.03030763364344491, 2012, 3790, 2012],
      info_comms: [3759.5169800630333, -0.012846274919331435, 2012, 3760, 2012],
      banking: [4878.165862101605, -0.037584792999900696, 2012, 4880, 2012],
      insurance: [4878.165862101605, -0.037584792999900696, 2012, 4880, 2012],
      legal_account: [3659.1330206659245, -0.023687959947416015, 2012, 3660, 2012],
      prof_other: [3659.1330206659245, -0.023687959947416015, 2012, 3660, 2012],
      admin_support: [3656.761897999817, -0.08847273224543706, 2012, 3660, 2012],
      education: [3250.4825715286524, 0.014848354727758917, 2012, 3250, 2012],
      health: [3629.451804142575, -0.015101814254137036, 2012, 3630, 2012],
      social_care: [3629.451804142575, -0.015101814254137036, 2012, 3630, 2012],
      arts_sport: [3506.3379442119135, -0.10433207373465869, 2012, 3510, 2012],
      personal_household: [4079.6964956092834, -0.007438833105799514, 2012, 4080, 2012],
    },
  }),
];
