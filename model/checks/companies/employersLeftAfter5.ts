import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const employersLeftAfter5: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Each country has one office that counts this',
  )
    .own()
    .of({
      'AUT FIN HRV': every(21),
      'BEL CYP': every(12),
      'BGR CZE ESP': every(22),
      'CHE SVN': every(14),
      'DEU FRA HUN ITA': every(24),
      'DNK POL': every(20),
      'EST LTU': every(16),
      ISL: every(6),
      LUX: every(8),
      LVA: every(15),
      MLT: every(2),
      'NLD PRT ROU TUR': every(23),
      NOR: every(17),
      'SVK SWE': every(18),
    }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same table for those of 2018, some of whom lived through the pandemic. Not an independent source',
    from.censusBds,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        mining: [0.4945, -21.2, 2023],
        mfg_food: [0.6225, -4.38, 2023],
        mfg_light: [0.5463, -11.3, 2023],
        mfg_process: [0.6304, 5.65, 2023],
        mfg_metal: [0.6611, 8.7, 2023],
        mfg_elec_veh: [0.5789, -2.01, 2023],
        utilities: [0.625, -1.4, 2023],
        construction: [0.5431, -1.22, 2023],
        wholesale: [0.5546, -7.55, 2023],
        retail: [0.533, -4.94, 2023],
        transport: [0.4707, -5.91, 2023],
        logistics: [0.545, -0.0225, 2023],
        hotels: [0.6499, -0.439, 2023],
        food_service: [0.5171, -4.51, 2023],
        info_comms: [0.4593, -3.84, 2023],
        banking: [0.5565, -5.56, 2023],
        insurance: [0.5781, 1.45, 2023],
        real_estate: [0.543, -1.8, 2023],
        legal_account: [0.6304, -4.37, 2023],
        prof_other: [0.5066, -6.76, 2023],
        admin_support: [0.5142, -3.5, 2023],
        education: [0.587, -3.21, 2023],
        health: [0.6408, -0.665, 2023],
        social_care: [0.5163, -17.1, 2023],
        arts_sport: [0.5197, -4.18, 2023],
        personal_household: [0.5608, -2.58, 2023],
      },
    }),
];
