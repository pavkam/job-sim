/** Loans and bonds of companies outside finance, as a share of GDP. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWbPrivateCredit = guesses(
  'of GDP',
  from.wbPrivateCredit,
  'World Bank FS.AST.PRVT.GD.ZS {year} (22.7% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  { error: noneKnown, note: note.companyDebt, method: method.companyDebtFill },
);
const listImfGddCompanies = guesses(
  'of GDP',
  from.imfGddCompanies,
  'median of the 4 countries of low income in the IMF Global Debt Database (F3T4_S11_POGDP_PT, latest year)',
  { error: noneKnown, note: note.companyDebt2, method: method.companyDebtFill },
);

const shared = listImfGddCompanies.of(0.3772, 2024, {
  at: 'median of the 22 countries of upper-middle income in the IMF Global Debt Database (F3T4_S11_POGDP_PT, latest year)',
});
const shared2 = listImfGddCompanies.of(0.8028, 2024, {
  at: 'median of the 45 countries of high income in the IMF Global Debt Database (F3T4_S11_POGDP_PT, latest year)',
});
const shared3 = listImfGddCompanies.of(0.1648, 2024, {
  at: 'median of the 15 countries of lower-middle income in the IMF Global Debt Database (F3T4_S11_POGDP_PT, latest year)',
});

export const debt = {
  AGO: listWbPrivateCredit.of(0.0309, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (6.6% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  ARM: listWbPrivateCredit.of(0.5187, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (70.4% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  AZE: listWbPrivateCredit.of(0.1832, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (24.9% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  BDI: listImfGddCompanies.of(0.0361, 2024),
  BEN: listWbPrivateCredit.of(0.0779, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (16.7% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  BFA: listImfGddCompanies.of(0.0361, 2024),
  BHR: listWbPrivateCredit.of(0.7906, 2015, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2015 (70.6% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  BHS: listWbPrivateCredit.of(0.5816, 2016, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2016 (51.9% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  BIH: listWbPrivateCredit.of(0.3619, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (49.1% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  BLR: listWbPrivateCredit.of(0.215, 2021, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2021 (29.2% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  BLZ: listWbPrivateCredit.of(0.3169, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (43% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  BOL: listWbPrivateCredit.of(0.2414, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (51.8% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  BRB: listWbPrivateCredit.of(0.6667, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (59.5% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  BRN: listWbPrivateCredit.of(0.451, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (40.2% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  BTN: listWbPrivateCredit.of(0.3273, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (70.2% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  BWA: listWbPrivateCredit.of(0.2449, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (33.2% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  CIV: listWbPrivateCredit.of(0.1058, 2025),
  COD: listImfGddCompanies.of(0.0361, 2024),
  COM: listWbPrivateCredit.of(0.072, 2024, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2024 (15.4% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  CPV: listWbPrivateCredit.of(0.3983, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (54% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  CUB: shared,
  DJI: listWbPrivateCredit.of(0.1209, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (25.9% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  DOM: listWbPrivateCredit.of(0.2421, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (32.8% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  DZA: listWbPrivateCredit.of(0.1444, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (19.6% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  ECU: listWbPrivateCredit.of(0.4339, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (58.9% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  EGY: listWbPrivateCredit.of(0.1205, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (25.8% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  ETH: listImfGddCompanies.of(0.0361, 2024),
  FJI: listWbPrivateCredit.of(0.8799, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (119.4% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  GAB: listWbPrivateCredit.of(0.0986, 2019, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2019 (13.4% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  GEO: listWbPrivateCredit.of(0.4915, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (66.7% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  GHA: listWbPrivateCredit.of(0.0369, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (7.9% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  GIN: listWbPrivateCredit.of(0.0329, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (7.1% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  GMB: listImfGddCompanies.of(0.0361, 2024),
  GNB: listImfGddCompanies.of(0.0361, 2024),
  GTM: listWbPrivateCredit.of(0.2744, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (37.2% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  GUM: shared2,
  GUY: listWbPrivateCredit.of(0.1771, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (15.8% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  HTI: listWbPrivateCredit.of(0.015, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (3.2% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  IRN: listWbPrivateCredit.of(0.4262, 2016, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2016 (57.8% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  IRQ: listWbPrivateCredit.of(0.1272, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (17.3% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  JAM: listWbPrivateCredit.of(0.3376, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (45.8% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  KEN: listWbPrivateCredit.of(0.137, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (29.4% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  KGZ: listWbPrivateCredit.of(0.1251, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (26.8% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  KHM: listWbPrivateCredit.of(0.5629, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (120.7% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  KWT: listWbPrivateCredit.of(0.0552, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (4.9% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  LAO: shared3,
  LBN: listWbPrivateCredit.of(0.4985, 2017, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2017 (106.9% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  LBR: listImfGddCompanies.of(0.0361, 2024),
  LBY: listWbPrivateCredit.of(0.0997, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (13.5% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  LCA: listWbPrivateCredit.of(0.3752, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (50.9% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  MAC: listWbPrivateCredit.of(1.3225, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (118% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  MDA: listWbPrivateCredit.of(0.2476, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (33.6% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  MDG: listImfGddCompanies.of(0.0361, 2024),
  MDV: listWbPrivateCredit.of(0.2685, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (36.4% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  MLI: listImfGddCompanies.of(0.0361, 2024),
  MNE: listWbPrivateCredit.of(0.3336, 2024, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2024 (45.3% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  MNG: listWbPrivateCredit.of(0.3309, 2024, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2024 (44.9% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  MOZ: listImfGddCompanies.of(0.0361, 2024),
  MRT: listWbPrivateCredit.of(0.106, 2019),
  MWI: listImfGddCompanies.of(0.0361, 2024),
  NAM: listWbPrivateCredit.of(0.2568, 2024, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2024 (55.1% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  NCL: shared2,
  NER: listImfGddCompanies.of(0.0361, 2024),
  NGA: listWbPrivateCredit.of(0.0616, 2023, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2023 (13.2% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  OMN: listWbPrivateCredit.of(0.7087, 2024, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2024 (63.2% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  PAN: listWbPrivateCredit.of(0.8436, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (75.3% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  PHL: listWbPrivateCredit.of(0.3842, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (52.1% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  PNG: listWbPrivateCredit.of(0.0721, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (15.4% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  PRI: shared2,
  PSE: listWbPrivateCredit.of(0.2633, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (56.5% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  PYF: shared2,
  QAT: listWbPrivateCredit.of(1.4205, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (126.8% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  RWA: listImfGddCompanies.of(0.0361, 2024),
  SDN: listImfGddCompanies.of(0.0361, 2024),
  SEN: listWbPrivateCredit.of(0.1255, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (26.9% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  SOM: listImfGddCompanies.of(0.0361, 2024),
  SRB: listWbPrivateCredit.of(0.2565, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (34.8% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  SWZ: listWbPrivateCredit.of(0.1028, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (22% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  TGO: listWbPrivateCredit.of(0.1073, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (23% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  TKM: shared,
  TLS: listWbPrivateCredit.of(0.1736, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (37.2% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  TON: listWbPrivateCredit.of(0.2496, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (33.9% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  TTO: listWbPrivateCredit.of(0.5648, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (50.4% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  TUN: listWbPrivateCredit.of(0.2701, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (57.9% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  TWN: shared2,
  TZA: listWbPrivateCredit.of(0.081, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (17.4% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  UGA: listImfGddCompanies.of(0.0361, 2024),
  URY: listWbPrivateCredit.of(0.3447, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (30.8% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  UZB: listWbPrivateCredit.of(0.1266, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (27.1% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  VCT: listWbPrivateCredit.of(0.2829, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (38.4% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  VEN: shared3,
  VNM: listWbPrivateCredit.of(0.9209, 2022, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2022 (125% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  YEM: listImfGddCompanies.of(0.0361, 2024),
  ZMB: listWbPrivateCredit.of(0.0826, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (17.7% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  ZWE: listWbPrivateCredit.of(0.0302, 2023, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2023 (6.5% of GDP) times 0.47, the median ratio of company debt (IMF GDD) to it in 15 countries of lower-middle income',
  }),
  ABW: listWbPrivateCredit.of(0.6505, 2023, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2023 (58% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  ATG: listWbPrivateCredit.of(0.4359, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (38.9% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  DMA: listWbPrivateCredit.of(0.2753, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (37.4% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  FSM: listWbPrivateCredit.of(0.1726, 2021, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2021 (23.4% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  GNQ: listWbPrivateCredit.of(0.0428, 2023, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2023 (5.8% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  GRD: listWbPrivateCredit.of(0.4123, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (56% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
  KNA: listWbPrivateCredit.of(0.735, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (65.6% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  SYC: listWbPrivateCredit.of(0.2748, 2016, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2016 (24.5% of GDP) times 1.12, the median ratio of company debt (IMF GDD) to it in 44 countries of high income',
  }),
  XKX: listWbPrivateCredit.of(0.4826, 2025, {
    at: 'World Bank FS.AST.PRVT.GD.ZS 2025 (65.5% of GDP) times 0.74, the median ratio of company debt (IMF GDD) to it in 22 countries of upper-middle income',
  }),
} satisfies ByCountry;
