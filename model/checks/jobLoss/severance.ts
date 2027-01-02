import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const severance: readonly Check[] = [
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
      y5: [9.99999923076923, -0.000007692307701923085, 2019, 10, 2019, 43],
      y10: [20.00000076923077, 0.000003846153839859312, 2019, 20, 2019, 43],
    },
    OMN: {
      y1: [0.6923076923076924, 0.04446420631394332, 2019, 0.692, 2019, 5],
      y5: [3.4615384615384617, -0.013331555792561733, 2019, 3.462, 2019, 5],
      y10: [7.500000000000001, 2.220446049250313e-14, 2019, 7.5, 2019, 5],
    },
    TON: {
      y1: [3.999999230769231, -0.00001923076922150102, 2019, 4, 2019, 12],
      y5: [14.000000769230772, 0.000005494505517233961, 2019, 14, 2019, 12],
      y10: [22.5, 0, 2019, 22.5, 2019, 12],
    },
    VEN: {
      y1: [3, 0, 2019, 3, 2019, 43],
      y5: [9.99999923076923, -0.000007692307701923085, 2019, 10, 2019, 43],
      y10: [20.00000076923077, 0.000003846153839859312, 2019, 20, 2019, 43],
    },
  }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The law as we read it: 0.416 months for each year, five times',
    from.brazilLaw8036,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { BRA: { y5: [2.08, 8.3, 1997, 1.92] } }),
  check(
    'second_source',
    'agrees',
    'lead',
    '2027-01-02',
    'Article 47, ordinary pay under the cap, qualifying redundancy and full years since 2008. This reproduces the World Bank example. The comparison cannot settle exceptional cases.',
    from.chnLabourContractLaw,
  ).with(['value', 'off', 'year'], {
    CHN: { y1: [1, 0, 2008], y5: [5, 0, 2008], y10: [10, 0, 2008] },
  }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The law as we read it: 1 months for each year, five times',
    from.chnLcl2007,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { CHN: { y5: [5, 0, 2008, 5] } }),
  check(
    'recalculated',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Worked out again by its own rule from the numbers of today, with other code. This says that the sum is right, not that the guess is',
  ).with(['value', 'off'], {
    CUB: { y1: [0.659, 0], y5: [2.473, 0], y10: [6.923, 0] },
    GUM: { y1: [0, null], y5: [0, null], y10: [0, null] },
    MAC: { y1: [0, null], y5: [0, null], y10: [0, null] },
    NCL: { y1: [0, null], y5: [0, null], y10: [0, null] },
    PYF: { y1: [0, null], y5: [0, null], y10: [0, null] },
    TKM: { y1: [1, 0], y5: [1.683, 0], y10: [3, 0] },
    WLD: { y1: [0.495, 0], y5: [2, 0], y10: [3.846, 0] },
  }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The law as we read it: 0.5 months for each year, five times',
    from.deuKschg,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { DEU: { y5: [2.5, 0, 2026, 2.5] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The law as we read it: 0.5 months for each year, five times',
    from.indIrCode2020,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { IND: { y5: [2.5, 1.1, 2025, 2.473] } }),
  check(
    'range',
    'differs_open',
    'researcher-1',
    '2026-12-31',
    'The year before the table has {a} weeks: the law changed, or it was read in another way',
  ).with(['a'], { MKD: { y5: [8.67], y10: [13] }, RWA: { y1: [4.33], y5: [8.67], y10: [13] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The law as we read it: 0.5 months for each year, five times',
    from.hrsdEos,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { SAU: { y5: [2.5, 0, 2020, 2.5] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'Our own source has what companies usually pay, about a month for each year; the law asks for nothing, so 0 is right for the law',
    from.momPqRetrenchmentBenefit2023,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { SGP: { y5: [5, 100, 2023, 0] } }),
];
