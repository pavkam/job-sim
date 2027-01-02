import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const profitsOwnedAbroad: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-29',
    'A guess from other countries: there is nothing to compare it with',
  )
    .own()
    .of({
      'AFG ARE BRB COG CUB GAB GUM IRN MMR NCL PRI PSE PYF SOM TCD TGO TKM TWN WLD YEM': 'whole',
    }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Median of {a} published donor ratios. Excluded income proxies and other fills. Recalculation at table precision.',
    from.imfPayments,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a'], {
    AFG: [0.0255, 0, 2023, 0.0255, 2023, 15],
    ARE: [0.1167, 0, 2023, 0.1167, 2023, 50],
    BRB: [0.1167, 0, 2023, 0.1167, 2023, 50],
    COG: [0.0314, 0, 2023, 0.0314, 2023, 41],
    CUB: [0.0601, 0, 2023, 0.0601, 2023, 45],
    GAB: [0.0601, 0, 2023, 0.0601, 2023, 45],
    GUM: [0.1167, 0, 2023, 0.1167, 2023, 50],
    IRN: [0.0601, 0, 2023, 0.0601, 2023, 45],
    MMR: [0.0314, 0, 2023, 0.0314, 2023, 41],
    NCL: [0.1167, 0, 2023, 0.1167, 2023, 50],
    PRI: [0.1167, 0, 2023, 0.1167, 2023, 50],
    PSE: [0.0314, 0, 2023, 0.0314, 2023, 41],
    PYF: [0.1167, 0, 2023, 0.1167, 2023, 50],
    SOM: [0.0255, 0, 2023, 0.0255, 2023, 15],
    TCD: [0.0255, 0, 2023, 0.0255, 2023, 15],
    TGO: [0.0314, 0, 2023, 0.0314, 2023, 41],
    TKM: [0.0601, 0, 2023, 0.0601, 2023, 45],
    TWN: [0.1167, 0, 2023, 0.1167, 2023, 50],
    WLD: [0.0574, 0, 2023, 0.0574, 2023, 151],
    YEM: [0.0255, 0, 2023, 0.0255, 2023, 15],
  }),
  check('range', 'agrees', 'researcher-3', '2026-12-29', 'Between 0 and 1').own().of({
    'AGO ALB ARG ARM AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COL COM CPV CRI CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GBR GEO GHA GIN GMB GNB GRC GTM GUY HKG HND HRV HTI HUN IDN IND IRL IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRT PRY QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SRB STP SUR SVK SVN SWE SWZ THA TJK TLS TON TTO TUN TUR TZA UGA UKR URY USA UZB VCT VEN VNM VUT WSM ZAF ZMB ZWE':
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
    'no_second_source',
    'researcher-3',
    '2026-12-29',
    'Partly a guess from other countries; only the IMF balance of payments was read',
  )
    .own()
    .of({ 'BRN CHN ETH HTI JAM QAT RUS SAU SGP VNM': 'whole' }),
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
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'IMF DB_T direct and portfolio equity, including retained earnings, over World Bank GDP of 2021–2022–2023 times the non-labour share.',
    from.imfPayments,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { KWT: [0.0244, 0, 2023, 0.0244, 2023] }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'IMF DB_T direct equity only, including retained earnings, over World Bank GDP of 2021–2022–2023 times the non-labour share.',
    from.imfPayments,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { SWZ: [0.147, 0, 2023, 0.147, 2023] }),
];
