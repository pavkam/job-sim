import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const notice: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'From 0 to 60 months and never less after more years. No second source for all countries was found that a program may read',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CYP CZE DEU DJI DMA DNK DOM DZA ECU EGY ERI ESP EST ETH FIN FJI FRA FSM GAB GBR GEO GHA GIN GMB GNB GNQ GRC GRD GTM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LIE LKA LSO LTU LUX LVA MAR MDA MDG MDV MEX MHL MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NPL NZL PAK PAN PER PHL PLW PNG POL PRI PRT PRY PSE QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SMR SOM SRB SSD STP SUR SVK SVN SWE SWZ SYC SYR TCD TGO THA TJK TLS TTO TUN TUR TWN TZA UGA UKR URY USA UZB VCT VNM VUT WSM XKX YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'source_reread',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Read anew in the table of the World Bank, with a reader of its own',
  ).of({
    'AFG AGO ALB ARE ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CYP CZE DEU DJI DMA DNK DOM DZA ECU EGY ERI ESP EST ETH FIN FJI FRA FSM GAB GBR GEO GHA GIN GMB GNB GNQ GRC GRD GTM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LIE LKA LSO LTU LUX LVA MAR MDA MDG MDV MEX MHL MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NPL NZL PAK PAN PER PHL PLW PNG POL PRI PRT PRY PSE QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SMR SOM SRB SSD STP SUR SVK SVN SWE SWZ SYC SYR TCD TGO THA TJK TLS TTO TUN TUR TWN TZA UGA UKR URY USA UZB VCT VNM VUT WSM XKX YEM ZAF ZMB ZWE':
      every(3),
  }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 60 months; estimated, so no second source',
  )
    .own()
    .of({ 'BOL CUB GUM MAC NCL OMN PYF TKM TON VEN WLD': every(3) }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We took the highest of {a} countries at the same income level in the World Bank’s own table of 2020, where the law lets a company lay off one worker. It is what a law grants after that many years, turned from weeks of pay into months. That the highest stands for a country which allows no such layoff is a guess',
    from.wbEmployingWorkers,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a'], {
    BOL: {
      y1: [3, 0, 2019, 3, 2019, 43],
      y5: [3, 0, 2019, 3, 2019, 43],
      y10: [3.999999230769231, -0.00001923076922150102, 2019, 4, 2019, 43],
    },
    OMN: {
      y1: [3, 0, 2019, 3, 2019, 5],
      y5: [3, 0, 2019, 3, 2019, 5],
      y10: [3, 0, 2019, 3, 2019, 5],
    },
    TON: {
      y1: [0.9999999230769231, -0.000007692307690820854, 2019, 1, 2019, 12],
      y5: [2.0000000769230772, 0.0000038461538620637725, 2019, 2, 2019, 12],
      y10: [2.0000000769230772, 0.0000038461538620637725, 2019, 2, 2019, 12],
    },
    VEN: {
      y1: [3, 0, 2019, 3, 2019, 43],
      y5: [3, 0, 2019, 3, 2019, 43],
      y10: [3.999999230769231, -0.00001923076922150102, 2019, 4, 2019, 43],
    },
  }),
  check(
    'recalculated',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Worked out again by its own rule from the numbers of today, with other code. This says that the sum is right, not that the guess is',
  ).with(['value', 'off'], {
    CUB: { y1: [0.462, 0], y5: [0.923, 0], y10: [0.923, 0] },
    GUM: { y1: [0.462, 0], y5: [0.923, 0], y10: [0.923, 0] },
    MAC: { y1: [0.462, 0], y5: [0.923, 0], y10: [0.923, 0] },
    NCL: { y1: [0.462, 0], y5: [0.923, 0], y10: [0.923, 0] },
    PYF: { y1: [0.462, 0], y5: [0.923, 0], y10: [0.923, 0] },
    TKM: { y1: [1, 0], y5: [1.192, 0], y10: [1.423, 0] },
    WLD: { y1: [1, 0], y5: [1, 0], y10: [1, 0] },
  }),
];
