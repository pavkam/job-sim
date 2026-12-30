/** What companies outside finance owe to banks, as a share of GDP. */
import { estimated, noneKnown, ofGdp } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWbBankCredit = guesses(
  'of GDP',
  from.wbBankCredit,
  'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 50.3% of GDP in {year}, times 0.4303, the median part that companies owe in 29 countries',
  { error: noneKnown, note: note.bankLoansCompanies2, method: method.bankLoansCompaniesCredit },
);
const listEcbBsiCompanies = guesses(
  'of GDP',
  from.ecbBsiCompanies,
  'median of the 60 countries with a figure of high income in this file',
  { error: noneKnown, note: note.bankLoansCompanies, method: method.banksFill },
);

const shared = listEcbBsiCompanies.of(0.1115, 2025, {
  at: 'median of the 41 countries with a figure of lower-middle income in this file',
});
const shared2 = listEcbBsiCompanies.of(0.1705, 2025, {
  at: 'median of the 51 countries with a figure of upper-middle income in this file',
});
const shared3 = listEcbBsiCompanies.of(0.0416, 2025, {
  at: 'median of the 20 countries with a figure of low income in this file',
});

export const bankLoans = {
  USA: listWbBankCredit.of(0.1915, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 44.5% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  AFG: listWbBankCredit.of(0.0129, 2020, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 3.0% of GDP in 2020, times 0.4303, the median part that companies owe in 29 countries',
  }),
  AGO: listWbBankCredit.of(0.0247, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 5.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ALB: listWbBankCredit.of(0.1466, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 34.1% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ARE: listWbBankCredit.of(0.2906, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 67.5% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ARG: listWbBankCredit.of(0.0679, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 15.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ARM: listWbBankCredit.of(0.2949, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 68.5% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  AUS: listWbBankCredit.of(0.5737, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 133.3% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  AZE: listWbBankCredit.of(0.0983, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 22.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BDI: listWbBankCredit.of(0.1502, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 34.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BEN: listWbBankCredit.of(0.0718, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 16.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BFA: listWbBankCredit.of(0.0976, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 22.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BGD: listWbBankCredit.of(0.148, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 34.4% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BHR: listEcbBsiCompanies.of(0.2799, 2025),
  BHS: listWbBankCredit.of(0.1688, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 39.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BIH: listWbBankCredit.of(0.193, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 44.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BLR: listWbBankCredit.of(0.1037, 2021, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 24.1% of GDP in 2021, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BLZ: listWbBankCredit.of(0.184, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 42.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BOL: listWbBankCredit.of(0.2227, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 51.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BRB: listWbBankCredit.of(0.2555, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 59.4% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BRN: listWbBankCredit.of(0.1685, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 39.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BTN: listWbBankCredit.of(0.3019, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 70.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  BWA: listWbBankCredit.of(0.1425, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 33.1% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  CAN: estimated(
    ofGdp(0.3356),
    method.bankLoansCompaniesPart,
    from.oecdFinBs.at(
      'OECD DSD_NASEC20@DF_T720R_A, CAN, S11, F4 (loans), liabilities, non-consolidated, 2025, over GDP in national currency (World Bank NY.GDP.MKTP.CN), times 0.3732, the part banks hold in the euro area',
      2025,
      'All loans of companies outside finance, times the part banks hold in the euro area',
    ),
  ),
  CHE: listWbBankCredit.of(0.6566, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 152.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  CHL: listWbBankCredit.of(0.3016, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 70.1% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  CHN: listWbBankCredit.of(0.8361, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 194.3% of GDP in 2024, times 0.4303, the median part that companies owe in 29 countries',
  }),
  CIV: listWbBankCredit.of(0.0975, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 22.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  CMR: shared,
  COD: listWbBankCredit.of(0.0483, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 11.2% of GDP in 2023, times 0.4303, the median part that companies owe in 29 countries',
  }),
  COG: listWbBankCredit.of(0.059, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 13.7% of GDP in 2023, times 0.4303, the median part that companies owe in 29 countries',
  }),
  COL: listWbBankCredit.of(0.1715, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 39.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  COM: listWbBankCredit.of(0.0649, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 15.1% of GDP in 2024, times 0.4303, the median part that companies owe in 29 countries',
  }),
  CPV: listWbBankCredit.of(0.2299, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 53.4% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  CRI: listWbBankCredit.of(0.2153, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 50.0% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  CUB: shared2,
  DJI: listWbBankCredit.of(0.1115, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 25.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  DOM: listWbBankCredit.of(0.1369, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 31.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  DZA: listWbBankCredit.of(0.0842, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 19.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ECU: listWbBankCredit.of(0.248, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 57.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  EGY: listWbBankCredit.of(0.1112, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 25.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ETH: shared3,
  FJI: listWbBankCredit.of(0.3381, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 78.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  GAB: shared2,
  GEO: listWbBankCredit.of(0.2764, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 64.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  GHA: listWbBankCredit.of(0.0312, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 7.3% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  GIN: listWbBankCredit.of(0.0285, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 6.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  GMB: listWbBankCredit.of(0.0378, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 8.8% of GDP in 2024, times 0.4303, the median part that companies owe in 29 countries',
  }),
  GNB: listWbBankCredit.of(0.0413, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 9.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  GTM: listWbBankCredit.of(0.1578, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 36.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  GUM: listEcbBsiCompanies.of(0.2799, 2025),
  GUY: listWbBankCredit.of(0.0492, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 11.4% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  HKG: listWbBankCredit.of(0.9586, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 222.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  HND: listWbBankCredit.of(0.3127, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 72.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  HTI: listWbBankCredit.of(0.0132, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 3.1% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  IDN: listWbBankCredit.of(0.1368, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 31.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  IND: listWbBankCredit.of(0.1895, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 44.0% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  IRN: shared2,
  IRQ: listWbBankCredit.of(0.0743, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 17.3% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ISL: listWbBankCredit.of(0.3826, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 88.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ISR: listWbBankCredit.of(0.3089, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 71.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  JAM: listWbBankCredit.of(0.1966, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 45.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  JOR: listWbBankCredit.of(0.3065, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 71.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  JPN: listWbBankCredit.of(0.4922, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 114.4% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  KAZ: listWbBankCredit.of(0.1113, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 25.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  KEN: listWbBankCredit.of(0.1263, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 29.3% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  KGZ: listWbBankCredit.of(0.1149, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 26.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  KHM: listWbBankCredit.of(0.5191, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 120.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  KOR: listWbBankCredit.of(0.688, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 159.9% of GDP in 2024, times 0.4303, the median part that companies owe in 29 countries',
  }),
  KWT: listWbBankCredit.of(0.0212, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 4.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  LAO: shared,
  LBN: shared,
  LBR: listWbBankCredit.of(0.0654, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 15.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  LBY: listWbBankCredit.of(0.0574, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 13.3% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  LCA: listWbBankCredit.of(0.2191, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 50.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  LKA: shared2,
  LSO: listWbBankCredit.of(0.1133, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 26.3% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MAC: listWbBankCredit.of(0.5078, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 118.0% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MAR: listWbBankCredit.of(0.2282, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 53.0% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MDA: listWbBankCredit.of(0.1215, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 28.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MDG: listWbBankCredit.of(0.07, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 16.3% of GDP in 2024, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MDV: listWbBankCredit.of(0.14, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 32.5% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MEX: listWbBankCredit.of(0.1165, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 27.1% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MKD: listWbBankCredit.of(0.2166, 2025),
  MLI: listWbBankCredit.of(0.0875, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 20.3% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MMR: listWbBankCredit.of(0.1247, 2020, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 29.0% of GDP in 2020, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MNE: listWbBankCredit.of(0.2166, 2025),
  MNG: listWbBankCredit.of(0.2088, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 48.5% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MOZ: listWbBankCredit.of(0.0721, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 16.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MRT: shared,
  MUS: listWbBankCredit.of(0.2842, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 66.0% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MWI: listWbBankCredit.of(0.0331, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 7.7% of GDP in 2024, times 0.4303, the median part that companies owe in 29 countries',
  }),
  MYS: listWbBankCredit.of(0.5066, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 117.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  NAM: listWbBankCredit.of(0.1985, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 46.1% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  NCL: listEcbBsiCompanies.of(0.2799, 2025),
  NER: listWbBankCredit.of(0.0418, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 9.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  NGA: listWbBankCredit.of(0.0565, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 13.1% of GDP in 2023, times 0.4303, the median part that companies owe in 29 countries',
  }),
  NIC: listWbBankCredit.of(0.125, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 29.1% of GDP in 2024, times 0.4303, the median part that companies owe in 29 countries',
  }),
  NPL: listWbBankCredit.of(0.389, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 90.4% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  NZL: listWbBankCredit.of(0.558, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 129.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  OMN: listWbBankCredit.of(0.2719, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 63.2% of GDP in 2024, times 0.4303, the median part that companies owe in 29 countries',
  }),
  PAK: listWbBankCredit.of(0.0458, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 10.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  PAN: listWbBankCredit.of(0.2869, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 66.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  PER: listWbBankCredit.of(0.1705, 2024, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 39.6% of GDP in 2024, times 0.4303, the median part that companies owe in 29 countries',
  }),
  PHL: listWbBankCredit.of(0.2243, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 52.1% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  PNG: listWbBankCredit.of(0.0568, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 13.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  PRI: listEcbBsiCompanies.of(0.2799, 2025),
  PRY: listWbBankCredit.of(0.2388, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 55.5% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  PSE: listWbBankCredit.of(0.2429, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 56.4% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  PYF: listEcbBsiCompanies.of(0.2799, 2025),
  QAT: listWbBankCredit.of(0.5432, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 126.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  RUS: listWbBankCredit.of(0.2351, 2021, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 54.6% of GDP in 2021, times 0.4303, the median part that companies owe in 29 countries',
  }),
  RWA: listWbBankCredit.of(0.0946, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 22.0% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SAU: listWbBankCredit.of(0.2775, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 64.5% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SDN: listWbBankCredit.of(0.0243, 2022, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 5.6% of GDP in 2022, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SEN: listWbBankCredit.of(0.1156, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 26.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SGP: listWbBankCredit.of(0.5527, 2020, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 128.4% of GDP in 2020, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SLB: listWbBankCredit.of(0.087, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 20.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SLE: listWbBankCredit.of(0.0236, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 5.5% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SLV: listWbBankCredit.of(0.2367, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 55.0% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SOM: listWbBankCredit.of(0.0241, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 5.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SRB: listWbBankCredit.of(0.1497, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 34.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  STP: listWbBankCredit.of(0.0287, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 6.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SUR: listWbBankCredit.of(0.0831, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 19.3% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SWZ: listWbBankCredit.of(0.0945, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 22.0% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  TCD: listWbBankCredit.of(0.0356, 2021, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 8.3% of GDP in 2021, times 0.4303, the median part that companies owe in 29 countries',
  }),
  TGO: listWbBankCredit.of(0.0987, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 22.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  THA: listWbBankCredit.of(0.4811, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 111.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  TJK: listWbBankCredit.of(0.0498, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 11.6% of GDP in 2023, times 0.4303, the median part that companies owe in 29 countries',
  }),
  TKM: shared2,
  TLS: listWbBankCredit.of(0.1597, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 37.1% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  TON: listWbBankCredit.of(0.1446, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 33.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  TTO: listWbBankCredit.of(0.2166, 2025),
  TUN: listWbBankCredit.of(0.249, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 57.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  TUR: listWbBankCredit.of(0.1582, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 36.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  TWN: listEcbBsiCompanies.of(0.2799, 2025),
  TZA: listWbBankCredit.of(0.0746, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 17.3% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  UGA: listWbBankCredit.of(0.054, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 12.5% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  UKR: listWbBankCredit.of(0.0518, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 12.0% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  URY: listWbBankCredit.of(0.1323, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 30.7% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  UZB: listWbBankCredit.of(0.1168, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 27.1% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  VCT: listWbBankCredit.of(0.1652, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 38.4% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  VEN: shared,
  VNM: listWbBankCredit.of(0.5377, 2022, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 125.0% of GDP in 2022, times 0.4303, the median part that companies owe in 29 countries',
  }),
  VUT: listWbBankCredit.of(0.202, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 47.0% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  WSM: listWbBankCredit.of(0.1461, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 33.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  YEM: shared3,
  ZAF: listWbBankCredit.of(0.242, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 56.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ZMB: listWbBankCredit.of(0.0544, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 12.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ZWE: listWbBankCredit.of(0.0279, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 6.5% of GDP in 2023, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ABW: listWbBankCredit.of(0.2498, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 58.0% of GDP in 2023, times 0.4303, the median part that companies owe in 29 countries',
  }),
  ATG: listWbBankCredit.of(0.1674, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 38.9% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  CAF: listWbBankCredit.of(0.0355, 2022, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 8.3% of GDP in 2022, times 0.4303, the median part that companies owe in 29 countries',
  }),
  DMA: listWbBankCredit.of(0.1607, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 37.4% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  FSM: listWbBankCredit.of(0.1008, 2021, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 23.4% of GDP in 2021, times 0.4303, the median part that companies owe in 29 countries',
  }),
  GNQ: listWbBankCredit.of(0.0248, 2023, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 5.8% of GDP in 2023, times 0.4303, the median part that companies owe in 29 countries',
  }),
  GRD: listWbBankCredit.of(0.2408, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 56.0% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  KNA: listWbBankCredit.of(0.2822, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 65.6% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SSD: listWbBankCredit.of(0.0137, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 3.2% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  SYC: listWbBankCredit.of(0.1483, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 34.5% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
  XKX: listWbBankCredit.of(0.2574, 2025, {
    at: 'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 59.8% of GDP in 2025, times 0.4303, the median part that companies owe in 29 countries',
  }),
} satisfies ByCountry;
