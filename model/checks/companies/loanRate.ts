import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const loanRate: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The World Bank has no lending rate for this euro country',
    from.wbLendingRate,
  )
    .own()
    .of({ 'AUT BEL CYP DEU EST ESP FIN FRA GRC HRV IRL LTU LUX LVA MLT NLD PRT SVN SVK': 'whole' }),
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
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Between 0 and 60% a year; no second source for this country',
  )
    .own()
    .of({
      'AFG ALB DZA AGO ATG ARG ARM ABW AUS AZE BHS BHR BGD BRB BLR BLZ BEN BTN BOL BIH BWA BRA BRN BGR BFA BDI CPV CAN CHL CHN COL COM COD CRI CIV CZE DMA DOM EGY SWZ FJI GMB GEO GRD GTM GNB GUY HTI HND HKG HUN ISL IND IDN IRN IRQ ISR JAM JPN JOR KEN KOR XKX KWT KGZ LBN LSO LBR MAC MWI MYS MDV MLI MRT MUS MEX FSM MDA MNG MNE MOZ MMR NAM NZL NIC NER NGA MKD NOR OMN PAK PAN PNG PRY PER PHL QAT ROU RUS RWA WSM SMR STP SEN SYC SLE SGP SLB ZAF SSD LKA KNA LCA VCT SUR CHE TJK TZA THA TLS TGO TON TTO UGA UKR USA URY UZB VUT VEN VNM PSE ZMB ZWE':
        'whole',
    }),
  check(
    'range',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'Between 0 and 60% a year; no second source for this country',
  )
    .own()
    .of({ MDG: 'whole' }),
  check('range', 'agrees', 'researcher-1', '2026-12-30', 'Between 0 and 60% a year').own().of({
    'AUT BEL CYP DEU EST ESP FIN FRA GRC HRV IRL ITA LTU LUX LVA MLT NLD PRT SVN SVK AFG ALB DZA AGO ATG ARG ARM ABW AUS AZE BHS BHR BGD BRB BLR BLZ BEN BTN BOL BIH BWA BRA BRN BGR BFA BDI CPV CAN CHL CHN COL COM COD CRI CIV CZE DMA DOM EGY SWZ FJI GMB GEO GRD GTM GNB GUY HTI HND HKG HUN ISL IND IDN IRN IRQ ISR JAM JPN JOR KEN KOR XKX KWT KGZ LBN LSO LBR MAC MDG MWI MYS MDV MLI MRT MUS MEX FSM MDA MNG MNE MOZ MMR NAM NZL NIC NER NGA MKD NOR OMN PAK PAN PNG PRY PER PHL QAT ROU RUS RWA WSM SMR STP SEN SYC SLE SGP SLB ZAF SSD LKA KNA LCA VCT SUR CHE TJK TZA THA TLS TGO TON TTO UGA UKR USA URY UZB VUT VEN VNM PSE ZMB ZWE':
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
      'ARE CMR COG CUB DJI DNK ECU ETH GAB GBR GHA GIN GUM KAZ KHM LAO LBY MAR NCL NPL POL PRI PYF SAU SDN SLV SOM SRB SWE TCD TKM TUN TUR TWN YEM WLD':
        'whole',
    }),
];
