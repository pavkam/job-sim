/** What households owe otherwise. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'of GDP',
  from.imfGdd,
  'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.0054482 of GDP, times one minus the share of home loans',
  { error: noneKnown, note: note.consumerDebt2, method: method.householdSplit },
);

const africaLowerMiddleIncome = asEstimated(
  middle('consumer_debt', 'of GDP', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.consumerDebt)),
  ),
);

export const otherDebt = {
  AFG: list.of(0.0037723, 2020),
  AGO: africaLowerMiddleIncome,
  ALB: list.of(0.088307, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.12754 of GDP, times one minus the share of home loans',
  }),
  ARE: list.of(0.063024, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.24779 of GDP, times one minus the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 74.6% of the debt, the median of 37 countries: High income',
  }),
  ARG: list.of(0.032474, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.046902 of GDP, times one minus the share of home loans',
  }),
  ARM: africaLowerMiddleIncome,
  AZE: africaLowerMiddleIncome,
  BDI: africaLowerMiddleIncome,
  BEN: africaLowerMiddleIncome,
  BFA: africaLowerMiddleIncome,
  BGD: list.of(0.043052, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.062179 of GDP, times one minus the share of home loans',
  }),
  BHR: africaLowerMiddleIncome,
  BHS: africaLowerMiddleIncome,
  BIH: africaLowerMiddleIncome,
  BLR: africaLowerMiddleIncome,
  BLZ: africaLowerMiddleIncome,
  BOL: africaLowerMiddleIncome,
  BRB: africaLowerMiddleIncome,
  BRN: africaLowerMiddleIncome,
  BTN: africaLowerMiddleIncome,
  BWA: africaLowerMiddleIncome,
  CHN: list.of(0.42515, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.61404 of GDP, times one minus the share of home loans',
  }),
  CIV: africaLowerMiddleIncome,
  CMR: list.of(0.030785, 2019, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.044462 of GDP, times one minus the share of home loans',
  }),
  COD: africaLowerMiddleIncome,
  COG: list.of(0.031931, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.046117 of GDP, times one minus the share of home loans',
  }),
  COL: list.of(0.17799, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.25707 of GDP, times one minus the share of home loans',
  }),
  COM: africaLowerMiddleIncome,
  CPV: africaLowerMiddleIncome,
  CRI: list.of(0.089562, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.2683 of GDP, times one minus the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 66.6% of the debt, the median of 3 countries: Americas, High income',
  }),
  CUB: africaLowerMiddleIncome,
  DJI: africaLowerMiddleIncome,
  DOM: africaLowerMiddleIncome,
  DZA: africaLowerMiddleIncome,
  ECU: africaLowerMiddleIncome,
  EGY: africaLowerMiddleIncome,
  ETH: africaLowerMiddleIncome,
  FJI: africaLowerMiddleIncome,
  GAB: africaLowerMiddleIncome,
  GEO: africaLowerMiddleIncome,
  GHA: africaLowerMiddleIncome,
  GIN: africaLowerMiddleIncome,
  GMB: africaLowerMiddleIncome,
  GNB: africaLowerMiddleIncome,
  GTM: africaLowerMiddleIncome,
  GUM: africaLowerMiddleIncome,
  GUY: africaLowerMiddleIncome,
  HKG: list.of(0.35629, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.87998 of GDP, times one minus the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 59.5% of the debt, the median of 3 countries: Asia and the Pacific, High income',
  }),
  HND: list.of(0.275, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.39718 of GDP, times one minus the share of home loans',
  }),
  HTI: africaLowerMiddleIncome,
  IDN: list.of(0.11189, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.1616 of GDP, times one minus the share of home loans',
  }),
  IND: list.of(0.28227, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.40768 of GDP, times one minus the share of home loans',
  }),
  IRN: africaLowerMiddleIncome,
  IRQ: africaLowerMiddleIncome,
  ISL: list.of(0.17009, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.72655 of GDP, times one minus the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 76.6% of the debt, the median of 31 countries: Europe and Central Asia, High income',
  }),
  JAM: africaLowerMiddleIncome,
  JOR: list.of(0.25549, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.369 of GDP, times one minus the share of home loans',
  }),
  KAZ: list.of(0.11813, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.17061 of GDP, times one minus the share of home loans',
  }),
  KEN: africaLowerMiddleIncome,
  KGZ: africaLowerMiddleIncome,
  KHM: africaLowerMiddleIncome,
  KWT: africaLowerMiddleIncome,
  LAO: africaLowerMiddleIncome,
  LBN: africaLowerMiddleIncome,
  LBR: africaLowerMiddleIncome,
  LBY: africaLowerMiddleIncome,
  LCA: africaLowerMiddleIncome,
  LKA: list.of(0.083211, 2019, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.12018 of GDP, times one minus the share of home loans',
  }),
  LSO: list.of(0.11938, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.17242 of GDP, times one minus the share of home loans',
  }),
  MAC: africaLowerMiddleIncome,
  MAR: list.of(0.17688, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.25546 of GDP, times one minus the share of home loans',
  }),
  MDA: africaLowerMiddleIncome,
  MDG: africaLowerMiddleIncome,
  MDV: africaLowerMiddleIncome,
  MKD: list.of(0.18753, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.27085 of GDP, times one minus the share of home loans',
  }),
  MLI: africaLowerMiddleIncome,
  MMR: list.of(0.0065474, 2020, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.0094563 of GDP, times one minus the share of home loans',
  }),
  MNE: africaLowerMiddleIncome,
  MNG: africaLowerMiddleIncome,
  MOZ: africaLowerMiddleIncome,
  MRT: africaLowerMiddleIncome,
  MUS: list.of(0.21773, 2022, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.31446 of GDP, times one minus the share of home loans',
  }),
  MWI: africaLowerMiddleIncome,
  MYS: list.of(0.48113, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.69488 of GDP, times one minus the share of home loans',
  }),
  NAM: africaLowerMiddleIncome,
  NCL: africaLowerMiddleIncome,
  NER: africaLowerMiddleIncome,
  NGA: africaLowerMiddleIncome,
  NIC: list.of(0.11424, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.165 of GDP, times one minus the share of home loans',
  }),
  NPL: list.of(0.22533, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.32544 of GDP, times one minus the share of home loans',
  }),
  NZL: list.of(0.36543, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.90254 of GDP, times one minus the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 59.5% of the debt, the median of 3 countries: Asia and the Pacific, High income',
  }),
  OMN: africaLowerMiddleIncome,
  PAK: list.of(0.014749, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.021302 of GDP, times one minus the share of home loans',
  }),
  PAN: africaLowerMiddleIncome,
  PER: list.of(0.11732, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.16944 of GDP, times one minus the share of home loans',
  }),
  PHL: africaLowerMiddleIncome,
  PNG: africaLowerMiddleIncome,
  PRI: africaLowerMiddleIncome,
  PRY: list.of(0.045832, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.066194 of GDP, times one minus the share of home loans',
  }),
  PSE: africaLowerMiddleIncome,
  PYF: africaLowerMiddleIncome,
  QAT: africaLowerMiddleIncome,
  RUS: list.of(0.051963, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.22196 of GDP, times one minus the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 76.6% of the debt, the median of 31 countries: Europe and Central Asia, High income',
  }),
  RWA: africaLowerMiddleIncome,
  SAU: list.of(0.089857, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.35329 of GDP, times one minus the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 74.6% of the debt, the median of 37 countries: High income',
  }),
  SDN: africaLowerMiddleIncome,
  SEN: africaLowerMiddleIncome,
  SGP: list.of(0.17939, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.44307 of GDP, times one minus the share of home loans',
    note: 'This country publishes no split that we may read. Loans for homes are taken as 59.5% of the debt, the median of 3 countries: Asia and the Pacific, High income',
  }),
  SLB: list.of(0.059851, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.086442 of GDP, times one minus the share of home loans',
  }),
  SLE: list.of(0.0000066123, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.00000955 of GDP, times one minus the share of home loans',
  }),
  SLV: list.of(0.1941, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.28033 of GDP, times one minus the share of home loans',
  }),
  SOM: africaLowerMiddleIncome,
  SRB: africaLowerMiddleIncome,
  STP: list.of(0.032902, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.047519 of GDP, times one minus the share of home loans',
  }),
  SUR: list.of(0.035018, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.050576 of GDP, times one minus the share of home loans',
  }),
  SWZ: africaLowerMiddleIncome,
  TCD: list.of(0.02091, 2021, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.0302 of GDP, times one minus the share of home loans',
  }),
  TGO: africaLowerMiddleIncome,
  THA: list.of(0.60041, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.86716 of GDP, times one minus the share of home loans',
  }),
  TJK: list.of(0.056583, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.081722 of GDP, times one minus the share of home loans',
  }),
  TKM: africaLowerMiddleIncome,
  TLS: africaLowerMiddleIncome,
  TON: africaLowerMiddleIncome,
  TTO: africaLowerMiddleIncome,
  TUN: africaLowerMiddleIncome,
  TWN: africaLowerMiddleIncome,
  TZA: africaLowerMiddleIncome,
  UGA: africaLowerMiddleIncome,
  UKR: list.of(0.025086, 2023, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.036231 of GDP, times one minus the share of home loans',
  }),
  URY: africaLowerMiddleIncome,
  UZB: africaLowerMiddleIncome,
  VCT: africaLowerMiddleIncome,
  VEN: africaLowerMiddleIncome,
  VNM: africaLowerMiddleIncome,
  VUT: list.of(0.21221, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.30649 of GDP, times one minus the share of home loans',
  }),
  WSM: list.of(0.1386, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.20017 of GDP, times one minus the share of home loans',
  }),
  YEM: africaLowerMiddleIncome,
  ZAF: list.of(0.23349, 2024, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.33722 of GDP, times one minus the share of home loans',
  }),
  ZMB: africaLowerMiddleIncome,
  ZWE: africaLowerMiddleIncome,
  CAF: list.of(0.015254, 2022, {
    at: 'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 0.022031 of GDP, times one minus the share of home loans',
  }),
} satisfies ByCountry;
