import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const loansInForeignMoney: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Its lending abroad is {a} times its loans in foreign money, below our limit of 2',
  )
    .own()
    .with(['a'], {
      ALB: { companies: [0.6] },
      ARM: { companies: [0.7] },
      BGD: { companies: [1.5] },
      BIH: { companies: [1.3] },
      CHL: { companies: ['1.0'] },
      CRI: { companies: [1.1] },
      GEO: { companies: [0.5] },
      GTM: { companies: [1.6] },
      HND: { companies: [0.4] },
      IND: { companies: [1.5] },
      ISL: { companies: [1.3] },
      JOR: { companies: [0.7] },
      KEN: { companies: ['1.0'] },
      KHM: { companies: [0.3] },
      KOR: { companies: [0.8] },
      MAR: { companies: [1.1] },
      MDA: { companies: [1.3] },
      MEX: { companies: [1.2] },
      MKD: { companies: [0.7] },
      NIC: { companies: [0.6] },
      PAK: { companies: [1.4] },
      PER: { companies: [1.3] },
      PHL: { companies: [1.5] },
      PRY: { companies: [0.5] },
      RWA: { companies: [0.9] },
      TZA: { companies: ['1.0'] },
      UGA: { companies: [1.6] },
      URY: { companies: [1.1] },
      ZMB: { companies: [1.9] },
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    "The IMF's share counts all loans of the banks, also those to people and to borrowers abroad",
    from.imfFsiLoans,
  )
    .own()
    .with(['value', 'off', 'year'], {
      AUT: { companies: [0.09282, -84.7, 2025] },
      DEU: { companies: [0.1313, -93.5, 2025] },
      DNK: { companies: [0.183, -65.1, 2025] },
      FRA: { companies: [0.1059, -85.9, 2025] },
      GBR: { companies: [0.664, -83.5, 2025] },
      GRC: { companies: [0.09156, -92.3, 2025] },
      ITA: { companies: [0.07883, -90.8, 2025] },
      POL: { companies: [0.2074, 43.4, 2025] },
      ROU: { companies: [0.2892, 90.7, 2022] },
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'We found no second source by borrower',
  )
    .own()
    .of({
      'AUT DEU DNK FIN FRA GBR GRC ITA MLT POL PRT ROU SVK': 'households',
      'BEL BGR CYP CZE ESP EST HRV HUN IRL LTU LUX LVA NLD SVN SWE': every(2),
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'The second value is for all loans of the banks, those abroad included. At least 4.1% is in foreign money: advances on contracts to exchange it',
    from.imfFsiLoans,
  )
    .own()
    .with(['value', 'off'], { BRA: { companies: [0.1203, -32.3] } }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'One report counts loans and the other credit in all. The central bank’s own page couldn’t be read by a program',
  )
    .own()
    .of({ EGY: 'companies' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's share counts all loans of the banks, also those to people and to borrowers abroad",
    from.imfFsiLoans,
  )
    .own()
    .with(['value', 'off', 'year'], {
      FIN: { companies: [0, Infinity, 2023] },
      MLT: { companies: [0.01176, -13.5, 2025] },
      PRT: { companies: [0.01302, -78.5, 2025] },
      SVK: { companies: [0.02116, -78.8, 2025] },
    }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'At most this. No second publisher has it',
  )
    .own()
    .of({ KAZ: 'companies' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'STB, 11.26, published 25 December. The November row matches both cited amounts. October gives 27.9%. Assigning all foreign lending to businesses including sole proprietors sets an upper bound.',
    from.nbkBankLoans,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    KAZ: { companies: [0.3253549124055358, 0.10920381708794391, 2026, 0.325, 2026] },
  }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'The second value is for all loans of the banks. Those of people are in it, and people may not borrow foreign money',
    from.imfFsiLoans,
  )
    .own()
    .with(['value', 'off'], { TUR: { companies: [0.3552, 37.7] } }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Read the last share column of table III.2.1, August 2026, page 19. Bank rows only, leaving out securities, nonbanks and creditors abroad.',
    from.tcmbFsr20262,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    TUR: { companies: [0.4892703862660944, 0.05529371494774615, 2026, 0.489, 2026] },
  }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'No published figure read. The report on stability names none for people',
  )
    .own()
    .of({ TUR: 'households' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Articles 17 and 17/A, paragraph 6. The restriction on resident individuals covers lenders at home and abroad. This is a legal proxy for the stock.',
    from.turDecree32,
  ).with(['value', 'year', 'saw', 'sawYear'], { TUR: { households: [0, 2026, 0, 2026] } }),
  check(
    'total',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Loans in foreign money and in soum add up to all loans of companies in the same report, in trillions of soum',
    from.cbuFsr2025,
  )
    .own()
    .with(['value', 'off', 'compared'], { UZB: { companies: [383.7, 0, 383.7] } }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'The two currency amounts sum to the 383.7 trillion soum corporate balance at 1 January 2026. State enterprises are included.',
    from.cbuFsr2025,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    UZB: { companies: [0.617148814177743, 0.024118991530475142, 2026, 0.617, 2026] },
  }),
];
