/** What households owe on homes. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listImfGdd = guesses(
  'of GDP',
  from.imfGdd,
  'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.0054482 of GDP, times the share of home loans',
  { error: noneKnown, note: note.mortgageDebt2, method: method.householdSplit },
);
const listOurFill = guesses(
  'of GDP',
  from.ourFill,
  'Median of 5 countries: Africa, Lower-middle income',
  {
    error: noneKnown,
    note: 'Estimated, not measured; donors have values from different years, reference year {year}',
    method: method.fillMedian,
  },
);

const europeAndCentralAsiaUpperMiddleIncome = listOurFill.of(0.039233, 2025, {
  at: 'Median of 5 countries: Europe and Central Asia, Upper-middle income',
});
const americasUpperMiddleIncome = listOurFill.of(0.0656, 2025, {
  at: 'Median of 8 countries: Americas, Upper-middle income',
});
const asiaAndThePacificHighIncome = listOurFill.of(0.528715, 2025, {
  at: 'Median of 6 countries: Asia and the Pacific, High income',
});
const asiaAndThePacificLowerMiddleIncome = listOurFill.of(0.026591, 2025, {
  at: 'Median of 7 countries: Asia and the Pacific, Lower-middle income',
});
const asiaAndThePacificUpperMiddleIncome = listOurFill.of(0.125232, 2025, {
  at: 'Median of 6 countries: Asia and the Pacific, Upper-middle income',
});

export const mortgages = {
  AFG: listImfGdd.of(0.0016759, 2020),
  AGO: listOurFill.of(0.014617, 2025),
  ALB: listImfGdd.of(0.039233, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.12754 of GDP, times the share of home loans',
  }),
  ARE: listImfGdd.of(0.18477, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.24779 of GDP, times the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 74.6% of the debt, the median of 37 countries: High income',
  }),
  ARG: listImfGdd.of(0.014428, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.046902 of GDP, times the share of home loans',
  }),
  ARM: europeAndCentralAsiaUpperMiddleIncome,
  AZE: europeAndCentralAsiaUpperMiddleIncome,
  BDI: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  BEN: listOurFill.of(0.014617, 2025),
  BFA: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  BGD: listImfGdd.of(0.019127, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.062179 of GDP, times the share of home loans',
  }),
  BHR: listOurFill.of(0.32707, 2025, { at: 'Median of 45 countries: High income' }),
  BHS: listOurFill.of(0.365765, 2025, { at: 'Median of 4 countries: Americas, High income' }),
  BIH: europeAndCentralAsiaUpperMiddleIncome,
  BLR: europeAndCentralAsiaUpperMiddleIncome,
  BLZ: americasUpperMiddleIncome,
  BOL: listOurFill.of(0.026591, 2025, { at: 'Median of 15 countries: Lower-middle income' }),
  BRB: listOurFill.of(0.365765, 2025, { at: 'Median of 4 countries: Americas, High income' }),
  BRN: asiaAndThePacificHighIncome,
  BTN: asiaAndThePacificLowerMiddleIncome,
  BWA: listOurFill.of(0.0703265, 2025, { at: 'Median of 22 countries: Upper-middle income' }),
  CHN: listImfGdd.of(0.18889, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.61404 of GDP, times the share of home loans',
  }),
  CIV: listOurFill.of(0.014617, 2025),
  CMR: listImfGdd.of(0.013677, 2019, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.044462 of GDP, times the share of home loans',
  }),
  COD: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  COG: listImfGdd.of(0.014186, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.046117 of GDP, times the share of home loans',
  }),
  COL: listImfGdd.of(0.079078, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.25707 of GDP, times the share of home loans',
  }),
  COM: listOurFill.of(0.014617, 2025),
  CPV: listOurFill.of(0.0703265, 2025, { at: 'Median of 22 countries: Upper-middle income' }),
  CRI: listImfGdd.of(0.17874, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.2683 of GDP, times the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 66.6% of the debt, the median of 3 countries: Americas, High income',
  }),
  CUB: americasUpperMiddleIncome,
  DJI: listOurFill.of(0.014617, 2025),
  DOM: americasUpperMiddleIncome,
  DZA: listOurFill.of(0.0703265, 2025, { at: 'Median of 22 countries: Upper-middle income' }),
  ECU: americasUpperMiddleIncome,
  EGY: listOurFill.of(0.014617, 2025),
  ETH: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  FJI: asiaAndThePacificUpperMiddleIncome,
  GAB: listOurFill.of(0.0703265, 2025, { at: 'Median of 22 countries: Upper-middle income' }),
  GEO: europeAndCentralAsiaUpperMiddleIncome,
  GHA: listOurFill.of(0.014617, 2025),
  GIN: listOurFill.of(0.014617, 2025),
  GMB: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  GNB: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  GTM: americasUpperMiddleIncome,
  GUM: asiaAndThePacificHighIncome,
  GUY: listOurFill.of(0.365765, 2025, { at: 'Median of 4 countries: Americas, High income' }),
  HKG: listImfGdd.of(0.52369, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.87998 of GDP, times the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 59.5% of the debt, the median of 3 countries: Asia and the Pacific, High income',
  }),
  HND: listImfGdd.of(0.12218, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.39718 of GDP, times the share of home loans',
  }),
  HTI: listOurFill.of(0.026591, 2025, { at: 'Median of 15 countries: Lower-middle income' }),
  IDN: listImfGdd.of(0.04971, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.1616 of GDP, times the share of home loans',
  }),
  IND: listImfGdd.of(0.12541, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.40768 of GDP, times the share of home loans',
  }),
  IRN: asiaAndThePacificUpperMiddleIncome,
  IRQ: listOurFill.of(0.0703265, 2025, { at: 'Median of 22 countries: Upper-middle income' }),
  ISL: listImfGdd.of(0.55646, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.72655 of GDP, times the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 76.6% of the debt, the median of 31 countries: Europe and Central Asia, High income',
  }),
  JAM: americasUpperMiddleIncome,
  JOR: listImfGdd.of(0.11351, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.369 of GDP, times the share of home loans',
  }),
  KAZ: listImfGdd.of(0.052482, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.17061 of GDP, times the share of home loans',
  }),
  KEN: listOurFill.of(0.014617, 2025),
  KGZ: listOurFill.of(0.026591, 2025, { at: 'Median of 15 countries: Lower-middle income' }),
  KHM: asiaAndThePacificLowerMiddleIncome,
  KWT: listOurFill.of(0.32707, 2025, { at: 'Median of 45 countries: High income' }),
  LAO: asiaAndThePacificLowerMiddleIncome,
  LBN: listOurFill.of(0.026591, 2025, { at: 'Median of 15 countries: Lower-middle income' }),
  LBR: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  LBY: listOurFill.of(0.0703265, 2025, { at: 'Median of 22 countries: Upper-middle income' }),
  LCA: americasUpperMiddleIncome,
  LKA: listImfGdd.of(0.036969, 2019, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.12018 of GDP, times the share of home loans',
  }),
  LSO: listImfGdd.of(0.053038, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.17242 of GDP, times the share of home loans',
  }),
  MAC: asiaAndThePacificHighIncome,
  MAR: listImfGdd.of(0.078582, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.25546 of GDP, times the share of home loans',
  }),
  MDA: europeAndCentralAsiaUpperMiddleIncome,
  MDG: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  MDV: asiaAndThePacificUpperMiddleIncome,
  MKD: listImfGdd.of(0.083317, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.27085 of GDP, times the share of home loans',
  }),
  MLI: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  MMR: listImfGdd.of(0.0029089, 2020, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.0094563 of GDP, times the share of home loans',
  }),
  MNE: europeAndCentralAsiaUpperMiddleIncome,
  MNG: asiaAndThePacificUpperMiddleIncome,
  MOZ: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  MRT: listOurFill.of(0.014617, 2025),
  MUS: listImfGdd.of(0.096732, 2022, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.31446 of GDP, times the share of home loans',
  }),
  MWI: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  MYS: listImfGdd.of(0.21375, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.69488 of GDP, times the share of home loans',
  }),
  NAM: listOurFill.of(0.014617, 2025),
  NCL: asiaAndThePacificHighIncome,
  NER: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  NGA: listOurFill.of(0.014617, 2025),
  NIC: listImfGdd.of(0.050756, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.165 of GDP, times the share of home loans',
  }),
  NPL: listImfGdd.of(0.10011, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.32544 of GDP, times the share of home loans',
  }),
  NZL: listImfGdd.of(0.53711, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.90254 of GDP, times the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 59.5% of the debt, the median of 3 countries: Asia and the Pacific, High income',
  }),
  OMN: listOurFill.of(0.32707, 2025, { at: 'Median of 45 countries: High income' }),
  PAK: listImfGdd.of(0.0065527, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.021302 of GDP, times the share of home loans',
  }),
  PAN: listOurFill.of(0.365765, 2025, { at: 'Median of 4 countries: Americas, High income' }),
  PER: listImfGdd.of(0.052122, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.16944 of GDP, times the share of home loans',
  }),
  PHL: asiaAndThePacificUpperMiddleIncome,
  PNG: asiaAndThePacificLowerMiddleIncome,
  PRI: listOurFill.of(0.365765, 2025, { at: 'Median of 4 countries: Americas, High income' }),
  PRY: listImfGdd.of(0.020362, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.066194 of GDP, times the share of home loans',
  }),
  PSE: listOurFill.of(0.026591, 2025, { at: 'Median of 15 countries: Lower-middle income' }),
  PYF: asiaAndThePacificHighIncome,
  QAT: listOurFill.of(0.32707, 2025, { at: 'Median of 45 countries: High income' }),
  RUS: listImfGdd.of(0.17, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.22196 of GDP, times the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 76.6% of the debt, the median of 31 countries: Europe and Central Asia, High income',
  }),
  RWA: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  SAU: listImfGdd.of(0.26343, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.35329 of GDP, times the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 74.6% of the debt, the median of 37 countries: High income',
  }),
  SDN: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  SEN: listOurFill.of(0.014617, 2025),
  SGP: listImfGdd.of(0.26368, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.44307 of GDP, times the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 59.5% of the debt, the median of 3 countries: Asia and the Pacific, High income',
  }),
  SLB: listImfGdd.of(0.026591, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.086442 of GDP, times the share of home loans',
  }),
  SLE: listImfGdd.of(0.0000029377, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.00000955 of GDP, times the share of home loans',
  }),
  SLV: listImfGdd.of(0.086233, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.28033 of GDP, times the share of home loans',
  }),
  SOM: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  SRB: europeAndCentralAsiaUpperMiddleIncome,
  STP: listImfGdd.of(0.014617, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.047519 of GDP, times the share of home loans',
  }),
  SUR: listImfGdd.of(0.015558, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.050576 of GDP, times the share of home loans',
  }),
  SWZ: listOurFill.of(0.014617, 2025),
  TCD: listImfGdd.of(0.0092899, 2021, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.0302 of GDP, times the share of home loans',
  }),
  TGO: listOurFill.of(0.014617, 2025),
  THA: listImfGdd.of(0.26675, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.86716 of GDP, times the share of home loans',
  }),
  TJK: listImfGdd.of(0.025139, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.081722 of GDP, times the share of home loans',
  }),
  TKM: europeAndCentralAsiaUpperMiddleIncome,
  TLS: asiaAndThePacificLowerMiddleIncome,
  TON: asiaAndThePacificUpperMiddleIncome,
  TTO: listOurFill.of(0.365765, 2025, { at: 'Median of 4 countries: Americas, High income' }),
  TUN: listOurFill.of(0.014617, 2025),
  TWN: asiaAndThePacificHighIncome,
  TZA: listOurFill.of(0.014617, 2025),
  UGA: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  UKR: listImfGdd.of(0.011145, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.036231 of GDP, times the share of home loans',
  }),
  URY: listOurFill.of(0.365765, 2025, { at: 'Median of 4 countries: Americas, High income' }),
  UZB: listOurFill.of(0.026591, 2025, { at: 'Median of 15 countries: Lower-middle income' }),
  VCT: americasUpperMiddleIncome,
  VEN: listOurFill.of(0.026591, 2025, { at: 'Median of 15 countries: Lower-middle income' }),
  VNM: asiaAndThePacificUpperMiddleIncome,
  VUT: listImfGdd.of(0.09428, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.30649 of GDP, times the share of home loans',
  }),
  WSM: listImfGdd.of(0.061575, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.20017 of GDP, times the share of home loans',
  }),
  YEM: listOurFill.of(0.00422645, 2025, { at: 'Median of 4 countries: Low income' }),
  ZAF: listImfGdd.of(0.10373, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.33722 of GDP, times the share of home loans',
  }),
  ZMB: listOurFill.of(0.014617, 2025),
  ZWE: listOurFill.of(0.014617, 2025),
  CAF: listImfGdd.of(0.006777, 2022, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.022031 of GDP, times the share of home loans',
  }),
} satisfies ByCountry;
