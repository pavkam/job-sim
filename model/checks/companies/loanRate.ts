import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const loanRate: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Between 0 and 60% a year; no second source for this country',
  )
    .own()
    .of({
      'ABW AFG AGO ALB ARG ARM ATG AUS AZE BDI BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV COD COL COM CPV CRI CZE DMA DOM DZA EGY FJI FSM GEO GMB GNB GRD GTM GUY HKG HND HTI HUN IDN IND IRN IRQ ISL ISR JAM JOR JPN KEN KGZ KNA KOR KWT LBN LBR LCA LKA LSO MAC MDA MDV MEX MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NOR NZL OMN PAK PAN PER PHL PNG PRY PSE QAT ROU RUS RWA SEN SGP SLB SLE SMR SSD STP SUR SWZ SYC TGO THA TJK TLS TON TTO TZA UGA UKR URY USA UZB VCT VEN VNM VUT WSM XKX ZAF ZMB ZWE':
        'whole',
    }),
  check('range', 'agrees', 'researcher-1', '2026-12-30', 'Between 0 and 60% a year').own().of({
    'ABW AFG AGO ALB ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV COD COL COM CPV CRI CYP CZE DEU DMA DOM DZA EGY ESP EST FIN FJI FRA FSM GEO GMB GNB GRC GRD GTM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KEN KGZ KNA KOR KWT LBN LBR LCA LKA LSO LTU LUX LVA MAC MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NZL OMN PAK PAN PER PHL PNG PRT PRY PSE QAT ROU RUS RWA SEN SGP SLB SLE SMR SSD STP SUR SVK SVN SWZ SYC TGO THA TJK TLS TON TTO TZA UGA UKR URY USA UZB VCT VEN VNM VUT WSM XKX ZAF ZMB ZWE':
      'whole',
  }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between 0 and 60% a year; filled by the median of other countries, so no second source',
  )
    .own()
    .of({
      'ARE CMR COG CUB DJI DNK ECU ETH GAB GBR GHA GIN GUM KAZ KHM LAO LBY MAR NCL NPL POL PRI PYF SAU SDN SLV SOM SRB SWE TCD TKM TUN TUR TWN WLD YEM':
        'whole',
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The World Bank has no lending rate for this euro country',
    from.wbLendingRate,
  )
    .own()
    .of({ 'AUT BEL CYP DEU ESP EST FIN FRA GRC HRV IRL LTU LUX LVA MLT NLD PRT SVK SVN': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'World Bank FR.INR.LEND: the rate banks ask of the best private borrowers, not the mean of new loans to companies',
    from.wbLendingRate,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: [0.0489, -22.9, 2023] }),
  check(
    'range',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'Between 0 and 60% a year; no second source for this country',
  )
    .own()
    .of({ MDG: 'whole' }),
];
