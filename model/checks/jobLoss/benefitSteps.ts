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
      'ARG ZAF': every(4),
      'BHR BRA CHN CPV IDN IRN LAO OMN PHL TUN UKR VNM': every(2),
      'CHL EGY': every(6),
      'COL DZA': every(5),
      'RUS THA UZB': every(3),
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
