/** Bank loans on offices and shops. */
import { estimated, noneKnown, ofGdp } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWorldBank = guesses(
  'of GDP',
  from.worldBank,
  'World Bank WDI FD.AST.PRVT.GD.ZS (50.3% of GDP) times 0.158',
  { error: noneKnown, note: note.officeLoans2, method: method.officeLoansFromBankCredit },
);
const listEbaRiskDashboard = guesses(
  'of GDP',
  from.ebaRiskDashboard,
  'EBA Risk Dashboard Q3 {year}, T21_6 (commercial real estate loans, 86.4 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (518196 m EUR)',
  { error: noneKnown, note: note.officeLoans, method: method.officeLoansEba },
);
const listWorldBankGapMedianPeers = guesses(
  'of GDP',
  from.worldBank,
  'median of 8 countries with the same region and income level: AUS BRN HKG JPN KOR MAC NZL SGP',
  {
    error: noneKnown,
    note: 'No published figure for this country. Estimated from similar countries (East Asia & Pacific, high income).',
    method: method.gapMedianPeers,
  },
);

const shared = listWorldBank.of(0.0359, 2025, {
  at: 'World Bank WDI FD.AST.PRVT.GD.ZS (22.7% of GDP) times 0.158',
});
const shared2 = listWorldBank.of(0.0348, 2025, {
  at: 'World Bank WDI FD.AST.PRVT.GD.ZS (22.0% of GDP) times 0.158',
});

export const officeLoans = {
  AFG: listWorldBank.of(0.0047, 2020, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (3.0% of GDP) times 0.158',
  }),
  AGO: listWorldBank.of(0.0091, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (5.7% of GDP) times 0.158',
  }),
  ALB: listWorldBank.of(0.0539, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (34.1% of GDP) times 0.158',
  }),
  ARE: listWorldBank.of(0.107, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (67.5% of GDP) times 0.158',
  }),
  ARG: listWorldBank.of(0.025, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (15.8% of GDP) times 0.158',
  }),
  ARM: listWorldBank.of(0.1085, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (68.5% of GDP) times 0.158',
  }),
  AUS: listWorldBank.of(0.2112, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (133.3% of GDP) times 0.158',
  }),
  AUT: listEbaRiskDashboard.of(0.1667, 2026),
  AZE: listWorldBank.of(0.0362, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (22.8% of GDP) times 0.158',
  }),
  BDI: listWorldBank.of(0.0553, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (34.9% of GDP) times 0.158',
  }),
  BEL: listEbaRiskDashboard.of(0.1534, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 98.3 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (640853 m EUR)',
  }),
  BEN: listWorldBank.of(0.0264, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (16.7% of GDP) times 0.158',
  }),
  BFA: shared,
  BGD: listWorldBank.of(0.0545, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (34.4% of GDP) times 0.158',
  }),
  BGR: listEbaRiskDashboard.of(0.0849, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 9.9 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (116549 m EUR)',
  }),
  BHR: listWorldBank.of(0.1117, 2015, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (70.6% of GDP) times 0.158',
  }),
  BHS: listWorldBank.of(0.0621, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (39.2% of GDP) times 0.158',
  }),
  BIH: listWorldBank.of(0.071, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (44.9% of GDP) times 0.158',
  }),
  BLR: listWorldBank.of(0.0382, 2021, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (24.1% of GDP) times 0.158',
  }),
  BLZ: listWorldBank.of(0.0677, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (42.8% of GDP) times 0.158',
  }),
  BOL: listWorldBank.of(0.082, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (51.8% of GDP) times 0.158',
  }),
  BRA: listWorldBank.of(0.119, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (75.1% of GDP) times 0.158',
  }),
  BRB: listWorldBank.of(0.094, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (59.4% of GDP) times 0.158',
  }),
  BRN: listWorldBank.of(0.062, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (39.2% of GDP) times 0.158',
  }),
  BTN: listWorldBank.of(0.1111, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (70.2% of GDP) times 0.158',
  }),
  BWA: listWorldBank.of(0.0525, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (33.1% of GDP) times 0.158',
  }),
  CAN: listWorldBank.of(0.1966, 2008, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (124.1% of GDP) times 0.158',
  }),
  CHE: listWorldBank.of(0.2417, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (152.6% of GDP) times 0.158',
  }),
  CHL: listWorldBank.of(0.111, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (70.1% of GDP) times 0.158',
  }),
  CHN: listWorldBank.of(0.3078, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (194.3% of GDP) times 0.158',
  }),
  CIV: shared,
  CMR: listWorldBank.of(0.0223, 2019, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (14.1% of GDP) times 0.158',
  }),
  COD: listWorldBank.of(0.0178, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (11.2% of GDP) times 0.158',
  }),
  COG: listWorldBank.of(0.0217, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (13.7% of GDP) times 0.158',
  }),
  COL: listWorldBank.of(0.0631, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (39.9% of GDP) times 0.158',
  }),
  COM: listWorldBank.of(0.0239, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (15.1% of GDP) times 0.158',
  }),
  CPV: listWorldBank.of(0.0846, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (53.4% of GDP) times 0.158',
  }),
  CRI: listWorldBank.of(0.0793, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (50.0% of GDP) times 0.158',
  }),
  CUB: listWorldBankGapMedianPeers.of(0.063, 2025, {
    at: 'median of 17 countries with the same region and income level: ARG BLZ BRA COL DMA DOM ECU SLV GRD GTM JAM MEX PRY PER LCA VCT SUR',
    note: 'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, upper middle income).',
  }),
  CYP: listEbaRiskDashboard.of(0.1697, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 6.5 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (38314 m EUR)',
  }),
  CZE: listEbaRiskDashboard.of(0.0639, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 22.2 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (347259 m EUR)',
  }),
  DEU: listEbaRiskDashboard.of(0.057, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 258.4 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (4529710 m EUR)',
  }),
  DJI: listWorldBank.of(0.0411, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (25.9% of GDP) times 0.158',
  }),
  DNK: listEbaRiskDashboard.of(0.055, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 23 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (417844 m EUR)',
  }),
  DOM: listWorldBank.of(0.0504, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (31.8% of GDP) times 0.158',
  }),
  DZA: listWorldBank.of(0.031, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (19.6% of GDP) times 0.158',
  }),
  ECU: listWorldBank.of(0.0913, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (57.6% of GDP) times 0.158',
  }),
  EGY: listWorldBank.of(0.0409, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (25.8% of GDP) times 0.158',
  }),
  ESP: listEbaRiskDashboard.of(0.0747, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 126.3 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (1690012 m EUR)',
  }),
  EST: listEbaRiskDashboard.of(0.2555, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 10.7 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (41875 m EUR)',
  }),
  ETH: listWorldBank.of(0.0279, 2008, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (17.6% of GDP) times 0.158',
  }),
  FIN: listEbaRiskDashboard.of(0.1416, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 39.9 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (281714 m EUR)',
  }),
  FJI: listWorldBank.of(0.1245, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (78.6% of GDP) times 0.158',
  }),
  FRA: listEbaRiskDashboard.of(0.1151, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 344.3 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (2991056 m EUR)',
  }),
  GAB: listWorldBank.of(0.0211, 2019, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (13.3% of GDP) times 0.158',
  }),
  GBR: listWorldBank.of(0.177, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (111.8% of GDP) times 0.158',
  }),
  GEO: listWorldBank.of(0.1017, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (64.2% of GDP) times 0.158',
  }),
  GHA: listWorldBank.of(0.0115, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (7.3% of GDP) times 0.158',
  }),
  GIN: listWorldBank.of(0.0105, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (6.6% of GDP) times 0.158',
  }),
  GMB: listWorldBank.of(0.0139, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (8.8% of GDP) times 0.158',
  }),
  GNB: listWorldBank.of(0.0152, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (9.6% of GDP) times 0.158',
  }),
  GRC: listEbaRiskDashboard.of(0.1081, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 27 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (249726 m EUR)',
  }),
  GTM: listWorldBank.of(0.0581, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (36.7% of GDP) times 0.158',
  }),
  GUM: listWorldBankGapMedianPeers.of(0.204, 2025),
  GUY: listWorldBank.of(0.0181, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (11.4% of GDP) times 0.158',
  }),
  HKG: listWorldBank.of(0.3528, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (222.8% of GDP) times 0.158',
  }),
  HND: listWorldBank.of(0.1151, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (72.7% of GDP) times 0.158',
  }),
  HRV: listEbaRiskDashboard.of(0.0755, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 7.1 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (94026 m EUR)',
  }),
  HTI: listWorldBank.of(0.0049, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (3.1% of GDP) times 0.158',
  }),
  HUN: listEbaRiskDashboard.of(0.0711, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 15.6 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (219493 m EUR)',
  }),
  IDN: listWorldBank.of(0.0503, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (31.8% of GDP) times 0.158',
  }),
  IND: listWorldBank.of(0.0698, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (44.0% of GDP) times 0.158',
  }),
  IRL: listEbaRiskDashboard.of(0.0254, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 15.3 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (602441 m EUR)',
  }),
  IRN: listWorldBank.of(0.0916, 2016, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (57.8% of GDP) times 0.158',
  }),
  IRQ: listWorldBank.of(0.0273, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (17.3% of GDP) times 0.158',
  }),
  ISL: listEbaRiskDashboard.of(0.2301, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 7.9 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (34326 m EUR)',
  }),
  ISR: listWorldBank.of(0.1137, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (71.8% of GDP) times 0.158',
  }),
  ITA: listEbaRiskDashboard.of(0.0533, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 120.8 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (2265003 m EUR)',
  }),
  JAM: listWorldBank.of(0.0724, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (45.7% of GDP) times 0.158',
  }),
  JOR: listWorldBank.of(0.1128, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (71.2% of GDP) times 0.158',
  }),
  JPN: listWorldBank.of(0.1812, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (114.4% of GDP) times 0.158',
  }),
  KAZ: listWorldBank.of(0.041, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (25.9% of GDP) times 0.158',
  }),
  KEN: listWorldBank.of(0.0465, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (29.3% of GDP) times 0.158',
  }),
  KGZ: listWorldBank.of(0.0423, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (26.7% of GDP) times 0.158',
  }),
  KHM: listWorldBank.of(0.1911, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (120.6% of GDP) times 0.158',
  }),
  KOR: listWorldBank.of(0.2532, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (159.9% of GDP) times 0.158',
  }),
  KWT: listWorldBank.of(0.0078, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (4.9% of GDP) times 0.158',
  }),
  LAO: listWorldBank.of(0.0331, 2010, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (20.9% of GDP) times 0.158',
  }),
  LBN: listWorldBank.of(0.1623, 2017, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (102.4% of GDP) times 0.158',
  }),
  LBR: listWorldBank.of(0.0241, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (15.2% of GDP) times 0.158',
  }),
  LBY: listWorldBank.of(0.0211, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (13.3% of GDP) times 0.158',
  }),
  LCA: listWorldBank.of(0.0806, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (50.9% of GDP) times 0.158',
  }),
  LKA: listWorldBank.of(0.0742, 2019, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (46.9% of GDP) times 0.158',
  }),
  LSO: listWorldBank.of(0.0417, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (26.3% of GDP) times 0.158',
  }),
  LTU: listEbaRiskDashboard.of(0.054, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 4.6 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (85112 m EUR)',
  }),
  LUX: listEbaRiskDashboard.of(0.1051, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 9.6 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (91342 m EUR)',
  }),
  LVA: listEbaRiskDashboard.of(0.2016, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 8.8 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (43649 m EUR)',
  }),
  MAC: listWorldBank.of(0.1869, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (118.0% of GDP) times 0.158',
  }),
  MAR: listWorldBank.of(0.084, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (53.0% of GDP) times 0.158',
  }),
  MDA: listWorldBank.of(0.0447, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (28.2% of GDP) times 0.158',
  }),
  MDG: listWorldBank.of(0.0258, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (16.3% of GDP) times 0.158',
  }),
  MDV: listWorldBank.of(0.0515, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (32.5% of GDP) times 0.158',
  }),
  MEX: listWorldBank.of(0.0429, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (27.1% of GDP) times 0.158',
  }),
  MKD: listWorldBank.of(0.0797, 2025),
  MLI: listWorldBank.of(0.0322, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (20.3% of GDP) times 0.158',
  }),
  MLT: listEbaRiskDashboard.of(0.0932, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 2.3 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (24690 m EUR)',
  }),
  MMR: listWorldBank.of(0.0459, 2020, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (29.0% of GDP) times 0.158',
  }),
  MNE: listWorldBank.of(0.0797, 2025),
  MNG: listWorldBank.of(0.0768, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (48.5% of GDP) times 0.158',
  }),
  MOZ: listWorldBank.of(0.0265, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (16.8% of GDP) times 0.158',
  }),
  MRT: listWorldBank.of(0.0358, 2019, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (22.6% of GDP) times 0.158',
  }),
  MUS: listWorldBank.of(0.1046, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (66.0% of GDP) times 0.158',
  }),
  MWI: listWorldBank.of(0.0122, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (7.7% of GDP) times 0.158',
  }),
  MYS: listWorldBank.of(0.1865, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (117.7% of GDP) times 0.158',
  }),
  NAM: listWorldBank.of(0.0731, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (46.1% of GDP) times 0.158',
  }),
  NCL: listWorldBankGapMedianPeers.of(0.204, 2025),
  NER: listWorldBank.of(0.0154, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (9.7% of GDP) times 0.158',
  }),
  NGA: listWorldBank.of(0.0208, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (13.1% of GDP) times 0.158',
  }),
  NIC: listWorldBank.of(0.046, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (29.1% of GDP) times 0.158',
  }),
  NLD: listEbaRiskDashboard.of(0.1624, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 190.1 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (1170579 m EUR)',
  }),
  NOR: listEbaRiskDashboard.of(0.0839, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 40 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (476641 m EUR)',
  }),
  NPL: listWorldBank.of(0.1432, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (90.4% of GDP) times 0.158',
  }),
  NZL: listWorldBank.of(0.2054, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (129.7% of GDP) times 0.158',
  }),
  OMN: listWorldBank.of(0.1001, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (63.2% of GDP) times 0.158',
  }),
  PAK: listWorldBank.of(0.0169, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (10.6% of GDP) times 0.158',
  }),
  PAN: listWorldBank.of(0.1056, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (66.7% of GDP) times 0.158',
  }),
  PER: listWorldBank.of(0.0628, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (39.6% of GDP) times 0.158',
  }),
  PHL: listWorldBank.of(0.0826, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (52.1% of GDP) times 0.158',
  }),
  PNG: listWorldBank.of(0.0209, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (13.2% of GDP) times 0.158',
  }),
  POL: listEbaRiskDashboard.of(0.0217, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 20 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (923507 m EUR)',
  }),
  PRI: listWorldBankGapMedianPeers.of(0.08, 2025, {
    at: 'median of 11 countries with the same region and income level: ATG ABW BHS BRB CHL CRI GUY PAN KNA TTO URY',
    note: 'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, high income).',
  }),
  PRT: listEbaRiskDashboard.of(0.036, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 11.1 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (308538 m EUR)',
  }),
  PRY: listWorldBank.of(0.0879, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (55.5% of GDP) times 0.158',
  }),
  PSE: listWorldBank.of(0.0894, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (56.4% of GDP) times 0.158',
  }),
  PYF: listWorldBankGapMedianPeers.of(0.204, 2025),
  QAT: listWorldBank.of(0.1999, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (126.2% of GDP) times 0.158',
  }),
  ROU: listEbaRiskDashboard.of(0.0332, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 12.7 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (382740 m EUR)',
  }),
  RUS: listWorldBank.of(0.0865, 2021, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (54.6% of GDP) times 0.158',
  }),
  RWA: shared2,
  SAU: listWorldBank.of(0.1021, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (64.5% of GDP) times 0.158',
  }),
  SDN: listWorldBank.of(0.0089, 2022, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (5.6% of GDP) times 0.158',
  }),
  SEN: listWorldBank.of(0.0426, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (26.9% of GDP) times 0.158',
  }),
  SGP: listWorldBank.of(0.2034, 2020, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (128.4% of GDP) times 0.158',
  }),
  SLB: listWorldBank.of(0.032, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (20.2% of GDP) times 0.158',
  }),
  SLE: listWorldBank.of(0.0087, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (5.5% of GDP) times 0.158',
  }),
  SLV: listWorldBank.of(0.0871, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (55.0% of GDP) times 0.158',
  }),
  SOM: listWorldBank.of(0.0089, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (5.6% of GDP) times 0.158',
  }),
  SRB: listWorldBank.of(0.0551, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (34.8% of GDP) times 0.158',
  }),
  STP: listWorldBank.of(0.0106, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (6.7% of GDP) times 0.158',
  }),
  SUR: listWorldBank.of(0.0306, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (19.3% of GDP) times 0.158',
  }),
  SVK: listEbaRiskDashboard.of(0.0605, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 8.4 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (138735 m EUR)',
  }),
  SVN: listEbaRiskDashboard.of(0.0815, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 5.8 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (71171 m EUR)',
  }),
  SWE: listEbaRiskDashboard.of(0.1354, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 81.4 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (600992 m EUR)',
  }),
  SWZ: shared2,
  TCD: listWorldBank.of(0.0131, 2021, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (8.3% of GDP) times 0.158',
  }),
  TGO: listWorldBank.of(0.0363, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (22.9% of GDP) times 0.158',
  }),
  THA: listWorldBank.of(0.1771, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (111.8% of GDP) times 0.158',
  }),
  TJK: listWorldBank.of(0.0183, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (11.6% of GDP) times 0.158',
  }),
  TKM: listWorldBankGapMedianPeers.of(0.057, 2025, {
    at: 'median of 14 countries with the same region and income level: ALB ARM AZE BLR BIH GEO KAZ XKX MDA MNE MKD SRB TUR UKR',
    note: 'No published figure for this country. Estimated from similar countries (Europe & Central Asia, upper middle income).',
  }),
  TLS: listWorldBank.of(0.0588, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (37.1% of GDP) times 0.158',
  }),
  TON: listWorldBank.of(0.0532, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (33.6% of GDP) times 0.158',
  }),
  TTO: listWorldBank.of(0.0797, 2025),
  TUN: listWorldBank.of(0.0917, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (57.9% of GDP) times 0.158',
  }),
  TUR: listWorldBank.of(0.0582, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (36.8% of GDP) times 0.158',
  }),
  TWN: estimated(
    ofGdp(0.2283),
    method.taiwanFromPeers,
    from.worldBank.at(
      'median of HKG 0.3528, JPN 0.1812, KOR 0.2532, SGP 0.2034',
      2025,
      'No free figure for Taiwan read here: the middle value of similar rich East Asian economies',
    ),
  ),
  TZA: listWorldBank.of(0.0274, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (17.3% of GDP) times 0.158',
  }),
  UGA: listWorldBank.of(0.0199, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (12.5% of GDP) times 0.158',
  }),
  UKR: listWorldBank.of(0.019, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (12.0% of GDP) times 0.158',
  }),
  URY: listWorldBank.of(0.0487, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (30.7% of GDP) times 0.158',
  }),
  USA: listWorldBank.of(0.0705, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (44.5% of GDP) times 0.158',
  }),
  UZB: listWorldBank.of(0.043, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (27.1% of GDP) times 0.158',
  }),
  VCT: listWorldBank.of(0.0608, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (38.4% of GDP) times 0.158',
  }),
  VEN: listWorldBank.of(0.0379, 2015, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (23.9% of GDP) times 0.158',
  }),
  VNM: listWorldBank.of(0.1979, 2022, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (125.0% of GDP) times 0.158',
  }),
  VUT: listWorldBank.of(0.0744, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (47.0% of GDP) times 0.158',
  }),
  WSM: listWorldBank.of(0.0538, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (33.9% of GDP) times 0.158',
  }),
  YEM: listWorldBank.of(0.0089, 2013, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (5.6% of GDP) times 0.158',
  }),
  ZAF: listWorldBank.of(0.0891, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (56.2% of GDP) times 0.158',
  }),
  ZMB: listWorldBank.of(0.02, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (12.6% of GDP) times 0.158',
  }),
  ZWE: listWorldBank.of(0.0103, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (6.5% of GDP) times 0.158',
  }),
  ABW: listWorldBank.of(0.0919, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (58.0% of GDP) times 0.158',
  }),
  ATG: listWorldBank.of(0.0616, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (38.9% of GDP) times 0.158',
  }),
  CAF: listWorldBank.of(0.0131, 2022, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (8.3% of GDP) times 0.158',
  }),
  DMA: listWorldBank.of(0.0592, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (37.4% of GDP) times 0.158',
  }),
  ERI: listWorldBank.of(0.0301, 2014, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (19.0% of GDP) times 0.158',
  }),
  FSM: listWorldBank.of(0.0371, 2021, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (23.4% of GDP) times 0.158',
  }),
  GNQ: listWorldBank.of(0.0091, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (5.8% of GDP) times 0.158',
  }),
  GRD: listWorldBank.of(0.0886, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (56.0% of GDP) times 0.158',
  }),
  KNA: listWorldBank.of(0.1039, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (65.6% of GDP) times 0.158',
  }),
  LIE: listEbaRiskDashboard.of(0.3645, 2026, {
    at: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, 3 bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (8231 m EUR)',
  }),
  SSD: listWorldBank.of(0.0051, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (3.2% of GDP) times 0.158',
  }),
  SYC: listWorldBank.of(0.0546, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (34.5% of GDP) times 0.158',
  }),
  XKX: listWorldBank.of(0.0947, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS (59.8% of GDP) times 0.158',
  }),
} satisfies ByCountry;
