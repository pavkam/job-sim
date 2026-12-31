import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fullTimeHours: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'No survey was read that asks here who works full time',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS BDI BFA BGD BHS BLR BLZ BOL BRA BRN BTN BWA CAN CHL CIV COD COL COM CRI DJI DOM DZA ECU EGY ETH FJI GAB GEO GHA GMB GNB GTM GUY HKG HND HTI IDN IND IRN IRQ ISR JAM JOR JPN KAZ KEN KGZ KHM KOR LAO LBN LBR LCA LKA LSO MAC MAR MDA MDG MDV MEX MLI MMR MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL NZL PAK PAN PER PHL PRI PRY PSE QAT RUS RWA SDN SEN SLB SLE SLV SOM SWZ THA TJK TLS TON TTO TUN TZA UGA UKR URY USA VEN VNM VUT WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The way that countries without this figure are estimated, tried on this one',
    from.ilostatHours,
  )
    .own()
    .with(['value', 'off', 'year'], {
      AUT: [1.166, -0.052, 2025],
      BEL: [1.153, 2.811, 2025],
      BGR: [0.976, -3.14, 2025],
      CYP: [1.042, 0.66, 2025],
      CZE: [1.046, 0.141, 2025],
      DEU: [1.148, -2.203, 2025],
      DNK: [1.163, 0.373, 2025],
      ESP: [1.074, 0.004, 2025],
      EST: [1.07, 0.335, 2025],
      FIN: [1.134, 3.899, 2025],
      FRA: [1.082, 0.708, 2025],
      GBR: [1.109, -3.664, 2025],
      GRC: [1.027, 0.382, 2025],
      HRV: [0.997, -1.785, 2025],
      HUN: [1.029, 0.355, 2025],
      IRL: [1.14, 1.942, 2025],
      ITA: [1.072, -0.004, 2025],
      LTU: [0.987, -3.523, 2025],
      LUX: [1.102, 2.824, 2025],
      LVA: [0.992, -3.82, 2025],
      MKD: [0.987, -1.738, 2024],
      MLT: [1.056, 0.414, 2025],
      NLD: [1.305, 3.962, 2025],
      NOR: [1.165, 0.963, 2025],
      POL: [1.011, -1.653, 2025],
      PRT: [1.049, 1.49, 2025],
      ROU: [0.978, -2.476, 2024],
      SRB: [0.975, -3.426, 2025],
      SVK: [1.019, -0.402, 2025],
      SVN: [1.016, -2.132, 2025],
      SWE: [1.141, 4.334, 2025],
      TUR: [1.041, -0.975, 2025],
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
      'AZE BEN BHR BRB CHN CMR COG CPV CUB GIN GUM KWT LBY OMN PNG PYF SAU SGP STP SUR TCD TGO TKM TWN UZB VCT':
        'whole',
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The way that countries without this figure are estimated, tried on this one. It takes everybody with 35 hours and more as full time, whatever they call it',
    from.ilostatHours,
  )
    .own()
    .with(['value', 'off', 'year'], {
      BIH: [0.948, -5.381, 2025],
      CHE: [1.144, -5.242, 2025],
      ISL: [1.194, 6.646, 2025],
      MNE: [0.949, -5.721, 2022],
    }),
];
