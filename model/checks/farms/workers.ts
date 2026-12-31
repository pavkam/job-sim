import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const workers: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The shares of the country add up to 1. We found no second table with this group',
  )
    .own()
    .of({
      'AFG ALB ARG ARM AUS BDI BEN BGD BLZ BOL BRA BRN CAN CHL CIV COD COL COM CPV CRI DOM EGY ETH FJI GBR GEO GIN GMB GNB GNQ GUY HND HTI IDN IRN IRQ JAM JOR JPN KEN KGZ KHM KIR KOR LAO LBN LKA LSO MAR MDA MDG MDV MEX MLI MMR MOZ MRT MUS MWI NAM NIC NPL PAK PAN PER PHL PLW PRY PSE RUS RWA SDN SLB SLV SOM STP SUR SWZ SYC TCD TGO THA TJK TLS TTO TUN TUV URY UZB VEN VNM VUT WSM XKX YEM ZAF ZMB ZWE':
        every(4),
      'AGO AUT BEL BFA BGR BIH CHE CMR CYP DEU DNK ECU ESP FIN FRA GHA GRC GTM HRV HUN IRL ITA LBR LTU LVA MKD MNG NGA NLD NOR PRT ROU SEN SLE SVN SWE TON TUR TZA UGA':
        'alone employers helping',
      'ARE BLR BRB MHL MSR NCL NRU SGP WLF': every(2),
      'ATG BTN COK DJI FSM GAB GRD ISR LCA LUX NIU PRI USA': every(3),
      'BHS CZE ISL SVK': 'alone employers',
      'EST MLT': 'alone',
      'MNE NER SRB': 'alone helping',
    }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'It has as many employers as people they employ, or more. As in India, day labourers may stand among those on their own. We found no table that tells',
  )
    .own()
    .of({ 'AGO BHS GHA LBR TON': 'employees' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same survey, added up by another office',
    from.eurostatFarmEmployees,
  )
    .own()
    .with(['value', 'off', 'year'], {
      AUT: { employees: [0.2251, 0.617, 2020] },
      BEL: { employees: [0.2899, -0.0656, 2025] },
      BGR: { employees: [0.6497, 0.0621, 2025] },
      CHE: { employees: [0.3292, -1.44, 2025] },
      CYP: { employees: [0.6161, 0.504, 2025] },
      CZE: { employees: [0.7186, -1.31, 2025] },
      DEU: { employees: [0.5967, 0.00776, 2025] },
      DNK: { employees: [0.6174, -0.00686, 2025] },
      ESP: { employees: [0.6378, 0.000588, 2025] },
      EST: { employees: [0.7361, -0.701, 2024] },
      FIN: { employees: [0.3289, -0.0592, 2025] },
      FRA: { employees: [0.4501, -0.00598, 2025] },
      GRC: { employees: [0.1245, -2.6, 2025] },
      HRV: { employees: [0.4426, -0.119, 2025] },
      HUN: { employees: [0.6237, -0.0156, 2025] },
      IRL: { employees: [0.2815, 0.198, 2025] },
      ISL: { employees: [0.5729, -4.76, 2025] },
      ITA: { employees: [0.5731, -0.000401, 2025] },
      LTU: { employees: [0.5788, -0.0897, 2025] },
      LVA: { employees: [0.5397, -0.162, 2025] },
      MKD: { employees: [0.1778, -2.32, 2025] },
      MLT: { employees: [0.3667, 0.335, 2024] },
      MNE: { employees: [0.1102, 0.472, 2025] },
      NLD: { employees: [0.5155, 0.0123, 2025] },
      NOR: { employees: [0.5646, 0.0701, 2025] },
      PRT: { employees: [0.5698, 0.086, 2025] },
      ROU: { employees: [0.267, -0.016, 2025] },
      SRB: { employees: [0.1168, 56.8, 2025] },
      SVK: { employees: [0.7901, -0.12, 2024] },
      SVN: { employees: [0.1701, 0.143, 2025] },
      SWE: { employees: [0.3849, 0.00234, 2025] },
      TUR: { employees: [0.1294, 1.37, 2025] },
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'Another survey, of households, read by the FAO. In the table of the ILO the country has as many employers as people they employ, or more: as in India, day labourers may stand among those on their own',
    from.faoRulis,
  )
    .own()
    .with(['value', 'off', 'year'], {
      BFA: { employees: [0.016, -62.2, 2014] },
      NGA: { employees: [0.051, 238, 2013] },
      SLE: { employees: [0.02, 127, 2018] },
      TZA: { employees: [0.178, 458, 2021] },
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The same survey, added up by another office',
    from.eurostatFarmEmployees,
  )
    .own()
    .with(['value', 'off', 'year'], { BIH: { employees: [0.3051, 103, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Another survey, of households, read by the FAO',
    from.faoRulis,
  )
    .own()
    .with(['value', 'off', 'year'], {
      CMR: { employees: [0.035, -41.1, 2014] },
      ECU: { employees: [0.334, -3.18, 2006] },
      GTM: { employees: [0.518, -9.41, 2014] },
      MNG: { employees: [0.066, 79, 2018] },
      UGA: { employees: [0.079, 26.7, 2020] },
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'The ILO reads the same survey, but has the day labourers among those who work for themselves: its share of them and of employers, 70.2%, is what the survey has for them (51.3%) and for day labour (17.9%) together',
    from.iloFarmStatus,
  )
    .own()
    .with(['value', 'off', 'year'], {
      IND: { alone: [0.6695, 39.3, 2025], employees: [0.0149, -92.2, 2025] },
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    "It is the ILO's own share, so the ILO can't check it",
  )
    .own()
    .of({ IND: 'employers' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The ILO reads the same survey, but has the day labourers among those who work for themselves: its share of them and of employers, 70.2%, is what the survey has for them (51.3%) and for day labour (17.9%) together',
    from.iloFarmStatus,
  )
    .own()
    .with(['value', 'off', 'year'], { IND: { helping: [0.2831, -4.37, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'Another survey, of households, read by the FAO',
    from.faoRulis,
  )
    .own()
    .with(['value', 'off', 'year'], {
      NER: { employees: [0.003, -97.3, 2014] },
      SEN: { employees: [0.073, -58.3, 2011] },
    }),
];
