import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const withoutCitizenship: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Estimated by method m_migrants_fill',
  )
    .own()
    .of({
      'ABW AFG AND ARG ASM ATG AZE BGD BLZ BMU BRA CAF CHN COG CRI CUB CUW CYM DMA DOM DZA ECU EGY ERI ETH FRO FSM GRD GRL GTM GUM GUY HKG HND HTI IMN IND ISR JAM KAZ KEN KGZ KNA KOR LBY LCA LKA LSO MAC MAR MCO MEX MMR MNG MNP MOZ MRT NCL NGA NIC NPL NZL PAK PER PHL PNG PRI PRK PYF SLB SLE SLV SMR SSD STP SUR SXM SYR TCA TKM TUN TUR TWN UKR URY UZB VCT VEN VGB VIR VNM YEM ZAF':
        'whole',
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'All 1 values from 0 to 1. No second source by kind of work',
  )
    .own()
    .of({
      'AGO ALB ARM AUS AUT BDI BEL BEN BFA BHS BIH BLR BOL BRB BTN BWA CAN CHE CHL CMR COD COK COL COM CPV CYP CZE DEU DJI DNK ESP FIN FJI FRA GAB GBR GEO GHA GIN GMB GNB GNQ IDN IRL IRN IRQ ISL ITA JOR JPN KHM KIR LAO LBN LBR LIE LUX MDA MDG MDV MHL MKD MLI MLT MNE MUS MWI MYS NAM NER NLD NOR NRU PAN PLW PRY PSE QAT RUS RWA SDN SEN SOM SRB SVN SWE SWZ SYC TCD TGO THA TJK TLS TON TTO TUV TZA UGA USA VUT WSM ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'The labour force survey alone. It asks households and misses people in shared housing and those who just came: there are more valid permits for work than workers without citizenship in it',
    from.ilostatNoncitizen,
  )
    .own()
    .with(['value', 'off', 'year'], {
      BGR: [0.0034, -66.2, 2025],
      GRC: [0.0285, -23.9, 2025],
      HRV: [0.0079, -86.8, 2025],
      HUN: [0.0096, -51, 2025],
      LTU: [0.0341, -51.9, 2025],
      POL: [0.0286, -17.4, 2025],
      PRT: [0.0721, -19.7, 2025],
      ROU: [0.0025, -86.6, 2025],
      SVK: [0.0069, -80.6, 2025],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'UN migrant stock, share of the whole population (SM.POP.TOTL.ZS, 2024). Smaller, as expected here: most people from abroad come alone for a job, while children and old people are mostly citizens',
    from.wbMigrantStock,
  )
    .own()
    .with(['value', 'off', 'year'], {
      BHR: [0.523, -33.9, 2024],
      KWT: [0.673, -21.6, 2024],
      OMN: [0.432, -35.7, 2024],
      SAU: [0.403, -48.4, 2024],
    }),
  check(
    'total',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'More workers without citizenship ({a}) than born abroad ({b}): people born here without the citizenship, or different years of the survey. The engine lets leave only those without citizenship and loses jobs by place of birth',
  )
    .own()
    .with(['value', 'off', 'compared', 'a', 'b'], {
      BRN: [0.3089, -7.2, 0.333, 0.333, 0.3089],
      CIV: [0.1402, -29.5, 0.1988, 0.1988, 0.1402],
      EST: [0.1441, -17.8, 0.1752, 0.1752, 0.1441],
      LVA: [0.0919, -19.9, 0.1147, 0.1147, 0.0919],
    }),
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The counters of the front page give the same Kuwaitis and others in the state and companies as the dashboard of the office',
  )
    .own()
    .with(['value', 'off'], { KWT: [0.8579, 0] }),
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The sectors and the occupations add up to the totals',
  )
    .own()
    .with(['value', 'off'], { OMN: [0.6713, 0] }),
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Social insurance, civil service and homes add up to the total, and the occupations to theirs',
  )
    .own()
    .with(['value', 'off'], { SAU: [0.7813, 0] }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'UN migrant stock, share of the whole population (SM.POP.TOTL.ZS, 2024). Smaller, as expected here: most people from abroad come alone for a job, while children and old people are mostly citizens. In Singapore the UN also counts permanent residents and naturalised citizens',
    from.wbMigrantStock,
  )
    .own()
    .with(['value', 'off', 'year'], { SGP: [0.487, 21.8, 2024] }),
];
