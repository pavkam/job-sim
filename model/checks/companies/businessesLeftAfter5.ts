import { check, every, type Check } from '../../kit/check';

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
];
