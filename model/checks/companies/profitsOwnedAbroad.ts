import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const profitsOwnedAbroad: readonly Check[] = [
  check('range', 'agrees', 'researcher-3', '2026-12-29', 'Between 0 and 1').own().of({
    'AGO ALB ARG ARM AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BTN BWA CAN CHE CHL CIV CMR COD COL COM CPV CRI CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST FIN FJI FRA GBR GEO GHA GIN GMB GNB GRC GTM GUY HKG HND HRV HUN IDN IND IRL IRQ ISL ISR ITA JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRT PRY ROU RWA SDN SEN SLB SLE SLV SRB STP SUR SVK SVN SWE SWZ THA TJK TLS TON TTO TUN TUR TZA UGA UKR URY USA UZB VCT VEN VUT WSM ZAF ZMB ZWE BRN CHN ETH HTI JAM QAT RUS SAU SGP VNM':
      'whole',
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-29',
    'Only the IMF balance of payments was read for income paid abroad',
  )
    .own()
    .of({
      'AGO ALB ARG ARM AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BTN BWA CAN CHE CHL CIV CMR COD COL COM CPV CRI CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST FIN FJI FRA GBR GEO GHA GIN GMB GNB GRC GTM GUY HKG HND HRV HUN IDN IND IRQ ISL ISR ITA JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRT PRY ROU RWA SDN SEN SLB SLE SLV SRB STP SUR SVK SVN SWE SWZ THA TJK TLS TON TTO TUN TUR TZA UGA UKR URY USA UZB VCT VEN VUT WSM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Equity income paid abroad is 0.4875 of GDP (2021, 2022); the CSO gap between GDP and GNI* in 2024 is 0.4295 of GDP. Not the same measure, so they differ both ways: GNI* subtracts what Irish residents earn abroad and the wear of foreign-owned patents and leased aircraft, and is for another year',
    from.csoAna2024,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { IRL: [0.4295, 13.5, 2024, 0.4875] }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-29',
    'Partly a guess from other countries; only the IMF balance of payments was read',
  )
    .own()
    .of({ 'BRN CHN ETH HTI JAM QAT RUS SAU SGP VNM': 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-29',
    'A guess from other countries: there is nothing to compare it with',
  )
    .own()
    .of({
      'AFG ARE BRB COG CUB GAB GUM IRN MMR NCL PRI PSE PYF SOM TCD TGO TKM TWN YEM WLD': 'whole',
    }),
];
