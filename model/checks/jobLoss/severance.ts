import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const severance: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'From 0 to 60 months and never less after more years. No second source for all countries was found that a program may read',
  ).of({
    'AFG AGO ALB ARE ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CYP CZE DEU DJI DMA DNK DOM DZA ECU EGY ERI ESP EST ETH FIN FJI FRA FSM GAB GBR GEO GHA GIN GMB GNB GNQ GRC GRD GTM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LIE LKA LSO LTU LUX LVA MAR MDA MDG MDV MEX MHL MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NPL NZL PAK PAN PER PHL PLW PNG POL PRI PRT PRY PSE QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SMR SOM SRB SSD STP SUR SVK SVN SWE SWZ SYC SYR TCD TGO THA TJK TLS TTO TUN TUR TWN TZA UGA UKR URY USA UZB VCT VNM VUT WSM XKX YEM ZAF ZMB ZWE':
      'whole',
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
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The law as we read it: 0.416 months for each year, five times',
    from.brazilLaw8036,
  ).with(['value', 'off', 'year', 'compared'], { BRA: { y5: [2.08, 8.3, 1997, 1.92] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The law as we read it: 1 months for each year, five times',
    from.chnLcl2007,
  ).with(['value', 'off', 'year', 'compared'], { CHN: { y5: [5, 0, 2008, 5] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The law as we read it: 0.5 months for each year, five times',
    from.deuKschg,
  ).with(['value', 'off', 'year', 'compared'], { DEU: { y5: [2.5, 0, 2026, 2.5] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The law as we read it: 0.5 months for each year, five times',
    from.indIrCode2020,
  ).with(['value', 'off', 'year', 'compared'], { IND: { y5: [2.5, 1.1, 2025, 2.473] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The law as we read it: 0.5 months for each year, five times',
    from.hrsdEos,
  ).with(['value', 'off', 'year', 'compared'], { SAU: { y5: [2.5, 0, 2020, 2.5] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'Our own source has what companies usually pay, about a month for each year; the law asks for nothing, so 0 is right for the law',
    from.momPqRetrenchmentBenefit2023,
  ).with(['value', 'off', 'year', 'compared'], { SGP: { y5: [5, 100, 2023, 0] } }),
];
