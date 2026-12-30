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
    'AFG ALB DZA AGO ATG ARG ARM AUS AUT AZE BHS BHR BGD BRB BLR BEL BLZ BEN BTN BIH BWA BRA BRN BGR BFA BDI CPV KHM CMR CAN CAF TCD CHL CHN COL COM COD COG CRI CIV HRV CYP CZE DNK DJI DMA DOM ECU EGY SLV GNQ ERI EST SWZ ETH FJI FIN FRA GAB GMB GEO DEU GHA GRC GRD GTM GIN GNB GUY HTI HND HKG HUN ISL IND IDN IRN IRQ IRL ISR ITA JAM JPN JOR KAZ KEN KIR KOR XKX KWT KGZ LAO LVA LBN LSO LBR LBY LIE LTU LUX MDG MWI MYS MDV MLI MLT MHL MRT MUS MEX FSM MDA MNG MNE MAR MOZ MMR NAM NPL NLD NZL NIC NER NGA MKD NOR PAK PLW PAN PNG PRY PER PHL POL PRT PRI QAT ROU RUS RWA WSM SMR STP SAU SEN SRB SYC SLE SGP SVK SVN SLB SOM ZAF SSD ESP LKA KNA LCA VCT SDN SUR SWE CHE SYR TWN TJK TZA THA TLS TGO TTO TUN TUR UGA UKR ARE GBR USA URY UZB VUT VNM PSE YEM ZMB ZWE':
      'whole',
  }),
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
    'The law as we read it: 1 months for each year, five times',
    from.chnLcl2007,
  ).with(['value', 'off', 'year', 'compared'], { CHN: { y5: [5, 0, 2008, 5] } }),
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
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The law as we read it: 0.5 months for each year, five times',
    from.deuKschg,
  ).with(['value', 'off', 'year', 'compared'], { DEU: { y5: [2.5, 0, 2026, 2.5] } }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 60 months; estimated, so no second source',
  )
    .own()
    .of({ 'BOL CUB GUM MAC NCL OMN PYF TKM TON VEN WLD': every(3) }),
];
