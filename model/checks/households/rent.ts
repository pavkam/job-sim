import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const rent: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'Between 0 and 100%. An estimate has no second source.',
  )
    .own()
    .of({
      'ABW AFG AGO AIA ALA ARE ARG ARM ATG AZE BDI BEN BFA BGD BHR BHS BLR BLZ BMU BOL BRA BRB BRN BTN BWA CHE CHL CHN CIV CMR COD COG COK COL COM CPV CUB CYM DJI DOM DZA ECU EGY ETH FJI GAB GEO GGY GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IND IRN IRQ JAM JOR KAZ KEN KGZ KHM KIR KOR KWT LAO LBN LBR LBY LCA LIE LKA LSO MAC MAF MAR MCO MDA MDG MDV MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NIU NPL NZL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SPM STP SUR SWZ SXM SYC TCD TGO THA TJK TKM TLS TON TTO TUN TUR TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Only one publisher of this was found.',
  )
    .own()
    .of({ 'ALB AUS BIH CAN CRI CYP GBR ISR JPN MEX MKD MLT SRB USA XKX': 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'Within 1 point of spending. Both get their numbers from the country’s statistical office.',
    from.eurostatRentsPaid,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      AUT: [0.0386, 6.2082, 2022, 0.041],
      BEL: [0.0507, 12.6884, 2022, 0.0572],
      BGR: [0.0105, -24.8196, 2022, 0.0079],
      DEU: [0.0595, 16.335, 2022, 0.0692],
      ESP: [0.0286, 4.4922, 2022, 0.0299],
      FIN: [0.0597, -0.0823, 2024, 0.0596],
      FRA: [0.0448, 10.5878, 2022, 0.0496],
      GRC: [0.052, -14.5893, 2023, 0.0444],
      HRV: [0.009, -10.3956, 2023, 0.0081],
      HUN: [0.0119, 3.806, 2022, 0.0124],
      IRL: [0.0496, 3.6353, 2023, 0.0514],
      ISL: [0.0583, 0.3332, 2025, 0.0585],
      ITA: [0.0216, 15.5529, 2022, 0.0249],
      LTU: [0.0114, 4.0421, 2023, 0.0119],
      LUX: [0.0432, 5.8807, 2024, 0.0457],
      LVA: [0.0097, -8.7838, 2022, 0.0089],
      NLD: [0.0545, -7.2782, 2022, 0.0505],
      NOR: [0.0362, 19.5083, 2021, 0.0433],
      POL: [0.0151, 12.3755, 2023, 0.017],
      PRT: [0.0313, 20.5103, 2022, 0.0377],
      ROU: [0.0034, -0.6566, 2022, 0.0034],
      SVK: [0.0136, -13.3154, 2024, 0.0117],
      SVN: [0.006, 30.1342, 2022, 0.0078],
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'Both get their numbers from the country’s statistical office. One of the two may still have the figures from before a revision.',
    from.eurostatRentsPaid,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      CZE: [0.0258, 54.8064, 2022, 0.04],
      DNK: [0.075, 15.3267, 2022, 0.0865],
      EST: [0.0363, -50.9219, 2022, 0.0178],
      SWE: [0.0815, -33.9306, 2022, 0.0538],
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Nothing to compare it with',
  )
    .own()
    .of({ WLD: 'whole' }),
];
