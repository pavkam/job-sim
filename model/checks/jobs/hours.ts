import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const hours: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Only the labour force survey was read for this country',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS BFA BGD BHS BLZ BOL BRA BRN BTN BWA CHL CIV COD COL COM CPV CRI DOM ECU EGY ETH FJI GAB GBR GEO GHA GMB GNB GTM GUY HKG HND IDN IND IRN IRQ ISR JAM JOR JPN KAZ KEN KGZ KHM KOR LAO LBN LBR LCA LKA LSO MAR MDA MDG MDV MEX MLI MMR MNG MOZ MUS MWI MYS NER NGA NPL PAK PAN PER PHL PRI PRY PSE QAT RUS RWA SDN SEN SLB SLE SLV SOM SWZ THA TJK TLS TON TUN TZA UGA UKR URY USA VNM VUT WSM ZMB ZWE':
        'whole',
    }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Between 0.4 and 2.3 of the average week, and no week under 15 or over 75 hours',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GIN GMB GNB GRC GTM GUM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRI PRT PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SVK SVN SWE SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TWN TZA UGA UKR URY USA UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE':
        every(51),
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Nine broad groups held against the usual hours of Eurostat. Largest gap: machine operators and drivers, {a} here and {b} there',
    from.eurostatUsualHours,
  )
    .own()
    .with(['year', 'a', 'b'], {
      AUT: [2025, 1.126, 1.103],
      CZE: [2024, 1.049, 1.026],
      SWE: [2024, 1.068, 1.043],
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Lent from similar countries, so there is nothing to compare it with',
  )
    .own()
    .of({
      'AZE BDI BEN BHR BLR BRB CAN CHN CMR COG CUB DJI DZA GIN GUM HTI KWT LBY MAC MRT NAM NCL NIC NZL OMN PNG PYF SAU SGP STP SUR TCD TGO TKM TTO TWN UZB VCT VEN YEM ZAF':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Nine broad groups held against the usual hours of Eurostat. Largest gap: farmers, {a} here and {b} there',
    from.eurostatUsualHours,
  )
    .own()
    .with(['year', 'a', 'b'], {
      BEL: [2024, 1.031, 1.066],
      BGR: [2024, 1.011, 1],
      BIH: [2025, 0.982, 0.973],
      CHE: [2025, 1.122, 1.153],
      CYP: [2024, 1.138, 1.165],
      ESP: [2024, 1.044, 1.071],
      EST: [2024, 1.007, 0.979],
      GRC: [2025, 1.026, 1.051],
      HUN: [2024, 1.016, 1.005],
      MKD: [2025, 1.052, 1.02],
      POL: [2024, 0.994, 1.01],
      SRB: [2025, 0.987, 1.022],
      SVK: [2024, 1.052, 1.018],
      SVN: [2024, 1.009, 0.977],
      TUR: [2025, 0.95, 0.98],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Nine broad groups held against the usual hours of Eurostat. Largest gap: managers, {a} here and {b} there',
    from.eurostatUsualHours,
  )
    .own()
    .with(['year', 'a', 'b'], {
      DEU: [2024, 1.192, 1.206],
      HRV: [2024, 0.991, 1.005],
      LTU: [2024, 0.979, 0.997],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'Nine broad groups held against the usual hours of Eurostat. Largest gap: farmers, {a} here and {b} there. The ILO counts the hours worked in one week, Eurostat the usual ones, and few of these people are employees',
    from.eurostatUsualHours,
  )
    .own()
    .with(['year', 'a', 'b'], {
      DNK: [2024, 1.171, 1.089],
      FIN: [2024, 1.039, 0.974],
      MLT: [2025, 0.949, 1],
      NLD: [2024, 1.083, 1.023],
      NOR: [2024, 0.987, 0.901],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Nine broad groups held against the usual hours of Eurostat. Largest gap: service and sales, {a} here and {b} there',
    from.eurostatUsualHours,
  )
    .own()
    .with(['year', 'a', 'b'], {
      FRA: [2025, 0.933, 0.917],
      ITA: [2024, 0.958, 0.945],
      LUX: [2024, 0.954, 0.929],
      PRT: [2024, 1.005, 0.987],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Nine broad groups held against the usual hours of Eurostat. Largest gap: simple work, 0.904 here and 0.882 there',
    from.eurostatUsualHours,
  )
    .own()
    .with(['year'], { IRL: [2024] }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Nine broad groups held against the usual hours of Eurostat. Largest gap: clerks, 0.908 here and 0.944 there',
    from.eurostatUsualHours,
  )
    .own()
    .with(['year'], { ISL: [2023] }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Nine broad groups held against the usual hours of Eurostat. Largest gap: professionals, {a} here and {b} there',
    from.eurostatUsualHours,
  )
    .own()
    .with(['year', 'a', 'b'], { LVA: [2024, 0.97, 0.99], ROU: [2024, 0.982, 0.993] }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Nine broad groups held against the usual hours of Eurostat. Largest gap: crafts, 1.055 here and 1.032 there',
    from.eurostatUsualHours,
  )
    .own()
    .with(['year'], { MNE: [2024] }),
];
