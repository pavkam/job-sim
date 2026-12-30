import { check, every, type Check } from '../../kit/check';

export const benefitSteps: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read in the source itself',
  )
    .own()
    .of({
      'BRA VNM PHL IDN IRN OMN BHR CHN UKR TUN CPV LAO': every(2),
      'ARG ZAF': every(4),
      'EGY CHL': every(6),
      'THA RUS UZB': every(3),
      'DZA COL': every(5),
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Only the OECD tax-benefit model was read',
  )
    .own()
    .of({
      'AUS GBR IRL NZL': 'm1',
      'AUT BGR CAN CHE CYP DEU FRA HUN ISR JPN LUX MLT NOR ROU SVK SVN SWE TUR USA': every(2),
      BEL: every(7),
      'CZE FIN HRV LTU': every(4),
      'DNK ESP EST GRC KOR NLD POL': every(3),
      'ISL LVA PRT': every(5),
      ITA: every(21),
    }),
];
