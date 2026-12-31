/** Months a typical household can live on its savings. */
import { estimated, months, noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWbFindex = guesses(
  'months',
  from.wbFindex,
  'median of 12 countries with the same region and income level: BFA TCD COD ETH GMB LBR MDG MWI MLI NER SLE UGA',
  { error: noneKnown, note: note.savingsMonths9, method: method.gapMedianPeers },
);
const listWbFindexSavingsMonthsFindex = guesses(
  'months',
  from.wbFindex,
  'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 29.5, 24.1, 16.2, 22.1 %)',
  { error: noneKnown, note: note.savingsMonths, method: method.savingsMonthsFindex },
);
const listOecdWealth = guesses(
  'months',
  from.oecdWealth,
  'median of 4 countries with the same region and income level: AUS NZL KOR JPN',
  { error: noneKnown, note: note.savingsMonths3, method: method.gapMedianPeers },
);
const listOecdWealthSavingsMonthsOecd = guesses(
  'months',
  from.oecdWealth,
  'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (39.4%) and PL_50 (50.9%)',
  { error: noneKnown, note: note.savingsMonths2, method: method.savingsMonthsOecd },
);

const shared = listWbFindex.of(1.55, 2024, {
  at: 'median of 12 countries with the same income level: BFA TCD COD ETH GMB LBR MDG MWI MLI NER SLE UGA',
  note: 'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, low income).',
});
const shared2 = listWbFindex.of(1.92, 2024, {
  at: 'median of 18 countries with the same region and income level: BEN CMR COM COG CIV SWZ GHA GIN KEN LSO MRT NAM NGA SEN TZA TGO ZMB ZWE',
  note: 'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, lower middle income).',
});
const shared3 = listOecdWealth.of(2.41, 2024, {
  at: 'median of 37 countries with the same income level: BGR CRI OMN PAN ROU SAU PRT AUS CAN BEL AUT DEU FRA FIN EST DNK CZE CHL POL NOR NZL NLD LUX LTU LVA KOR JPN ITA IRL HUN GRC HRV ESP SVN SVK USA GBR; their figures come from oecd_wealth (31), wb_findex (6)',
  note: note.savingsMonths8,
});
const shared4 = listWbFindex.of(1.74, 2024, {
  at: 'median of 3 countries with the same region and income level: CRI PAN CHL; their figures come from wb_findex (2), oecd_wealth (1)',
  note: note.savingsMonths6,
});
const shared5 = listWbFindex.of(1.3, 2024, {
  at: 'median of 12 countries with the same region and income level: ALB ARM AZE BIH GEO KAZ MDA MNE MKD SRB TUR UKR',
  note: 'No published figure for this country. Estimated from similar countries (Europe & Central Asia, upper middle income).',
});
const shared6 = listOecdWealth.of(2.855, 2024, {
  at: 'median of 26 countries with the same region and income level: BGR ROU PRT BEL AUT DEU FRA FIN EST DNK CZE POL NOR NLD LUX LTU LVA ITA IRL HUN GRC HRV ESP SVN SVK GBR; their figures come from oecd_wealth (24), wb_findex (2)',
  note: note.savingsMonths5,
});
const shared7 = listWbFindex.of(1.57, 2024, {
  at: 'median of 11 countries with the same region and income level: ARG BLZ BRA COL DOM ECU SLV GTM MEX PRY PER',
  note: note.savingsMonths7,
});
const shared8 = listWbFindex.of(2.02, 2024, {
  at: 'median of 7 countries with the same region and income level: CHN IDN MYS MNG PHL THA VNM',
  note: 'No published figure for this country. Estimated from similar countries (East Asia & Pacific, upper middle income).',
});
const shared9 = listWbFindex.of(1.415, 2024, {
  at: 'median of 36 countries with the same income level: BGD BEN BOL KHM CMR COM COG CIV EGY SWZ GHA GIN HND IND KEN KGZ LAO LBN LSO MRT MAR NAM NPL NIC NGA PAK SEN TJK TZA TGO TUN UZB VEN PSE ZMB ZWE',
  note: note.savingsMonths4,
});

export const savingsLast = {
  AFG: shared,
  AGO: shared2,
  ALB: listWbFindexSavingsMonthsFindex.of(1.18, 2024),
  ARE: shared3,
  ARG: listWbFindexSavingsMonthsFindex.of(1.51, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 19.7, 26.6, 16.7, 29.8 %)',
  }),
  ARM: listWbFindexSavingsMonthsFindex.of(1.23, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 23.0, 28.3, 12.5, 23.5 %)',
  }),
  AUS: listOecdWealthSavingsMonthsOecd.of(2.88, 2020),
  AUT: listOecdWealthSavingsMonthsOecd.of(3.6, 2021, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (23.8%) and PL_50 (37.5%)',
  }),
  AZE: listWbFindexSavingsMonthsFindex.of(1.05, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 27.0, 28.3, 16.6, 13.2 %)',
  }),
  BDI: listWbFindex.of(1.55, 2024),
  BEL: listOecdWealthSavingsMonthsOecd.of(3.25, 2020, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (34.5%) and PL_50 (45.5%)',
  }),
  BEN: listWbFindexSavingsMonthsFindex.of(1.33, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 21.0, 34.8, 20.3, 23.5 %)',
  }),
  BFA: listWbFindexSavingsMonthsFindex.of(1.34, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 27.5, 25.8, 17.3, 27.7 %)',
  }),
  BGD: listWbFindexSavingsMonthsFindex.of(1.22, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 27.3, 28.8, 19.3, 20.5 %)',
  }),
  BGR: listWbFindexSavingsMonthsFindex.of(1.84, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 14.3, 21.1, 18.0, 29.6 %)',
  }),
  BHR: shared3,
  BHS: shared4,
  BIH: listWbFindexSavingsMonthsFindex.of(1.05, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 27.1, 23.4, 24.1, 5.1 %)',
  }),
  BLR: shared5,
  BLZ: listWbFindexSavingsMonthsFindex.of(1.43, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 18.5, 29.6, 18.7, 25.2 %)',
  }),
  BOL: listWbFindexSavingsMonthsFindex.of(1.71, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 11.8, 29.1, 16.2, 31.5 %)',
  }),
  BRA: listWbFindexSavingsMonthsFindex.of(2.22, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 10.8, 23.4, 15.3, 40.9 %)',
  }),
  BRB: shared4,
  BRN: listOecdWealth.of(3.395, 2023),
  BTN: listWbFindex.of(1.22, 2024, {
    at: 'median of 3 countries with the same region and income level: BGD IND NPL',
    note: 'No published figure for this country. Estimated from similar countries (South Asia, lower middle income).',
  }),
  BWA: listWbFindexSavingsMonthsFindex.of(2.34, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 10.9, 19.6, 16.2, 41.3 %)',
  }),
  CAN: listOecdWealthSavingsMonthsOecd.of(3.17, 2023, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (35.0%) and PL_50 (47.0%)',
  }),
  CHE: shared6,
  CHL: listOecdWealthSavingsMonthsOecd.of(1.35, 2021, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (55.7%) and PL_50 (60.5%)',
  }),
  CHN: listWbFindexSavingsMonthsFindex.of(2.26, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 13.7, 22.4, 17.1, 45.0 %)',
  }),
  CIV: listWbFindexSavingsMonthsFindex.of(1.8, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 18.1, 22.6, 17.7, 33.7 %)',
  }),
  CMR: listWbFindexSavingsMonthsFindex.of(1.84, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 18.5, 23.1, 16.8, 36.1 %)',
  }),
  COD: listWbFindexSavingsMonthsFindex.of(1.63, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 20.9, 22.3, 16.7, 30.7 %)',
  }),
  COG: listWbFindexSavingsMonthsFindex.of(1.78, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 18.1, 23.9, 15.9, 35.0 %)',
  }),
  COL: listWbFindexSavingsMonthsFindex.of(1.61, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 12.1, 30.8, 16.8, 29.9 %)',
  }),
  COM: listWbFindexSavingsMonthsFindex.of(2.55, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 5.6, 16.8, 17.4, 42.4 %)',
  }),
  CPV: listWbFindex.of(2.24, 2024, {
    at: 'median of 4 countries with the same region and income level: BWA GAB MUS ZAF',
    note: 'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, upper middle income).',
  }),
  CRI: listWbFindexSavingsMonthsFindex.of(1.74, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 12.3, 28.1, 14.1, 32.9 %)',
  }),
  CUB: shared7,
  CYP: shared6,
  CZE: listOecdWealthSavingsMonthsOecd.of(3.06, 2021, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (30.9%) and PL_50 (48.9%)',
  }),
  DEU: listOecdWealthSavingsMonthsOecd.of(3.18, 2021, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (34.5%) and PL_50 (46.8%)',
  }),
  DJI: listWbFindex.of(1.105, 2024, {
    at: 'median of 6 countries with the same region and income level: EGY LBN MAR PAK TUN PSE',
    note: 'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, lower middle income).',
  }),
  DNK: listOecdWealthSavingsMonthsOecd.of(3.52, 2022, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (25.0%) and PL_50 (39.5%)',
  }),
  DOM: listWbFindexSavingsMonthsFindex.of(1.74, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 12.4, 27.4, 15.8, 31.4 %)',
  }),
  DZA: listWbFindexSavingsMonthsFindex.of(1.26, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 26.5, 23.1, 18.7, 19.7 %)',
  }),
  ECU: listWbFindexSavingsMonthsFindex.of(1.66, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 11.0, 33.5, 18.0, 32.4 %)',
  }),
  EGY: listWbFindexSavingsMonthsFindex.of(1.09, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 33.3, 24.5, 11.5, 26.4 %)',
  }),
  ESP: listOecdWealthSavingsMonthsOecd.of(3.16, 2021, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (36.7%) and PL_50 (47.2%)',
  }),
  EST: listOecdWealthSavingsMonthsOecd.of(2.41, 2021, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (41.9%) and PL_50 (55.2%)',
  }),
  ETH: listWbFindexSavingsMonthsFindex.of(1.46, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 18.0, 27.0, 14.8, 27.9 %)',
  }),
  FIN: listOecdWealthSavingsMonthsOecd.of(3.01, 2019, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (37.4%) and PL_50 (49.8%)',
  }),
  FJI: shared8,
  FRA: listOecdWealthSavingsMonthsOecd.of(3.17, 2020, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (35.9%) and PL_50 (47.0%)',
  }),
  GAB: listWbFindexSavingsMonthsFindex.of(2.14, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 14.6, 24.5, 14.7, 43.3 %)',
  }),
  GBR: listOecdWealthSavingsMonthsOecd.of(2.92, 2017, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (40.0%) and PL_50 (50.6%)',
  }),
  GEO: listWbFindexSavingsMonthsFindex.of(1.21, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 22.1, 28.0, 13.8, 19.9 %)',
  }),
  GHA: listWbFindexSavingsMonthsFindex.of(1.39, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 22.1, 25.2, 14.0, 27.6 %)',
  }),
  GIN: listWbFindexSavingsMonthsFindex.of(1.55, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 24.5, 22.3, 16.2, 32.1 %)',
  }),
  GMB: listWbFindexSavingsMonthsFindex.of(1.27, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 23.1, 23.6, 13.1, 22.8 %)',
  }),
  GNB: listWbFindex.of(1.55, 2024),
  GRC: listOecdWealthSavingsMonthsOecd.of(1.44, 2021, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (52.0%) and PL_50 (65.4%)',
  }),
  GTM: listWbFindexSavingsMonthsFindex.of(1.75, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 10.7, 28.7, 15.3, 31.7 %)',
  }),
  GUM: listOecdWealth.of(3.395, 2023),
  GUY: shared4,
  HKG: listOecdWealth.of(3.395, 2023),
  HND: listWbFindexSavingsMonthsFindex.of(1.45, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 16.2, 29.9, 14.2, 28.8 %)',
  }),
  HRV: listOecdWealthSavingsMonthsOecd.of(0.93, 2020, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (81.0%) and PL_50 (86.0%)',
  }),
  HTI: listWbFindex.of(1.49, 2024, {
    at: 'median of 4 countries with the same region and income level: BOL HND NIC VEN',
    note: 'No published figure for this country. Estimated from similar countries (Latin America & Caribbean, lower middle income).',
  }),
  HUN: listOecdWealthSavingsMonthsOecd.of(1.49, 2020, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (50.3%) and PL_50 (64.4%)',
  }),
  IDN: listWbFindexSavingsMonthsFindex.of(2.06, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 11.2, 26.6, 15.3, 39.6 %)',
  }),
  IND: listWbFindexSavingsMonthsFindex.of(1.15, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 28.4, 32.3, 16.0, 22.0 %)',
  }),
  IRL: listOecdWealthSavingsMonthsOecd.of(1.82, 2020, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (47.0%) and PL_50 (61.2%)',
  }),
  IRN: listWbFindexSavingsMonthsFindex.of(2.3, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 5.9, 20.1, 29.1, 43.5 %)',
  }),
  IRQ: listWbFindexSavingsMonthsFindex.of(1.24, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 18.1, 38.9, 19.6, 17.5 %)',
  }),
  ISL: shared6,
  ISR: shared3,
  ITA: listOecdWealthSavingsMonthsOecd.of(3.27, 2020, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (32.5%) and PL_50 (45.1%)',
  }),
  JAM: shared7,
  JOR: listWbFindexSavingsMonthsFindex.of(1.28, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 27.1, 24.6, 12.1, 28.7 %)',
  }),
  JPN: listOecdWealthSavingsMonthsOecd.of(3.91, 2019, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (21.5%) and PL_50 (28.1%)',
  }),
  KAZ: listWbFindexSavingsMonthsFindex.of(1.35, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 13.5, 32.0, 21.5, 14.7 %)',
  }),
  KEN: listWbFindexSavingsMonthsFindex.of(2.32, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 10.5, 24.9, 17.3, 46.6 %)',
  }),
  KGZ: listWbFindexSavingsMonthsFindex.of(1.42, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 9.0, 36.5, 18.6, 21.4 %)',
  }),
  KHM: listWbFindexSavingsMonthsFindex.of(1.05, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 29.2, 34.2, 11.7, 20.8 %)',
  }),
  KOR: listOecdWealthSavingsMonthsOecd.of(3.94, 2023, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (17.0%) and PL_50 (27.3%)',
  }),
  KWT: shared3,
  LAO: listWbFindexSavingsMonthsFindex.of(1.41, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 17.0, 29.6, 16.5, 24.8 %)',
  }),
  LBN: listWbFindexSavingsMonthsFindex.of(1.12, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 30.4, 28.0, 18.1, 19.0 %)',
  }),
  LBR: listWbFindexSavingsMonthsFindex.of(1.84, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 17.4, 26.1, 15.9, 38.5 %)',
  }),
  LBY: listWbFindexSavingsMonthsFindex.of(1.41, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 19.2, 33.5, 18.0, 28.8 %)',
  }),
  LCA: shared7,
  LKA: listWbFindexSavingsMonthsFindex.of(1.08, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 30.8, 27.4, 12.5, 22.5 %)',
  }),
  LSO: listWbFindexSavingsMonthsFindex.of(2, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 12.9, 21.2, 15.7, 34.0 %)',
  }),
  LTU: listOecdWealthSavingsMonthsOecd.of(1.03, 2021, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (73.1%) and PL_50 (86.6%)',
  }),
  LUX: listOecdWealthSavingsMonthsOecd.of(3.37, 2021, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (34.0%) and PL_50 (42.9%)',
  }),
  LVA: listOecdWealthSavingsMonthsOecd.of(1.31, 2020, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (57.4%) and PL_50 (68.8%)',
  }),
  MAC: listOecdWealth.of(3.395, 2023),
  MAR: listWbFindexSavingsMonthsFindex.of(0.97, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 28.1, 23.2, 10.0, 16.8 %)',
  }),
  MDA: listWbFindexSavingsMonthsFindex.of(1.74, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 11.1, 28.5, 13.3, 32.8 %)',
  }),
  MDG: listWbFindexSavingsMonthsFindex.of(2.51, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 8.0, 19.6, 21.0, 49.0 %)',
  }),
  MDV: listWbFindex.of(1.59, 2024, {
    at: 'median of 40 countries with the same income level: ALB DZA ARG ARM AZE BLZ BIH BWA BRA CHN COL DOM ECU SLV GAB GEO GTM IDN IRN IRQ JOR KAZ LBY MYS MUS MEX MDA MNG MNE MKD PRY PER PHL SRB ZAF LKA THA TUR UKR VNM',
    note: 'No published figure for this country. Estimated from similar countries (South Asia, upper middle income).',
  }),
  MEX: listWbFindexSavingsMonthsFindex.of(1.51, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 18.6, 27.8, 14.7, 32.0 %)',
  }),
  MKD: listWbFindexSavingsMonthsFindex.of(1.25, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 22.0, 32.5, 16.3, 22.0 %)',
  }),
  MLI: listWbFindexSavingsMonthsFindex.of(1.41, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 18.6, 32.5, 21.7, 23.5 %)',
  }),
  MLT: shared3,
  MMR: shared9,
  MNE: listWbFindexSavingsMonthsFindex.of(2.17, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 6.3, 22.4, 21.4, 36.1 %)',
  }),
  MNG: listWbFindexSavingsMonthsFindex.of(1.95, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 10.3, 30.4, 17.8, 38.9 %)',
  }),
  MOZ: listWbFindex.of(1.55, 2024),
  MRT: listWbFindexSavingsMonthsFindex.of(1.26, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 23.9, 31.7, 17.2, 23.5 %)',
  }),
  MUS: listWbFindexSavingsMonthsFindex.of(1.98, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 10.1, 25.8, 19.5, 35.2 %)',
  }),
  MWI: listWbFindexSavingsMonthsFindex.of(2.06, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 14.6, 24.4, 18.5, 41.1 %)',
  }),
  MYS: listWbFindexSavingsMonthsFindex.of(1.94, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 12.3, 25.5, 15.2, 36.0 %)',
  }),
  NAM: listWbFindexSavingsMonthsFindex.of(2.23, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 9.6, 22.2, 22.4, 42.0 %)',
  }),
  NCL: listOecdWealth.of(3.395, 2023),
  NER: listWbFindexSavingsMonthsFindex.of(1.47, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 27.2, 21.7, 18.9, 28.6 %)',
  }),
  NGA: listWbFindexSavingsMonthsFindex.of(2.45, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 6.8, 17.8, 18.3, 41.0 %)',
  }),
  NIC: listWbFindexSavingsMonthsFindex.of(1.28, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 18.5, 34.6, 18.2, 20.0 %)',
  }),
  NLD: listOecdWealthSavingsMonthsOecd.of(3.97, 2023, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (11.0%) and PL_50 (26.0%)',
  }),
  NOR: listOecdWealthSavingsMonthsOecd.of(3.71, 2022, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (23.1%) and PL_50 (34.5%)',
  }),
  NPL: listWbFindexSavingsMonthsFindex.of(1.41, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 15.2, 36.8, 21.2, 24.6 %)',
  }),
  NZL: listOecdWealthSavingsMonthsOecd.of(1.51, 2018, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (49.9%) and PL_50 (62.2%)',
  }),
  OMN: listWbFindexSavingsMonthsFindex.of(1.3, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 20.5, 17.1, 8.4, 22.4 %)',
  }),
  PAK: listWbFindexSavingsMonthsFindex.of(0.55, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 45.8, 24.2, 13.7, 10.5 %)',
  }),
  PAN: listWbFindexSavingsMonthsFindex.of(1.75, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 14.6, 25.9, 15.0, 32.9 %)',
  }),
  PER: listWbFindexSavingsMonthsFindex.of(1.51, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 13.4, 32.3, 14.5, 31.5 %)',
  }),
  PHL: listWbFindexSavingsMonthsFindex.of(2.02, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 12.8, 24.6, 20.4, 38.2 %)',
  }),
  PNG: shared9,
  POL: listOecdWealthSavingsMonthsOecd.of(1.79, 2016, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (47.8%) and PL_50 (59.2%)',
  }),
  PRI: shared4,
  PRT: listOecdWealthSavingsMonthsOecd.of(2.79, 2020, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (40.3%) and PL_50 (51.6%)',
  }),
  PRY: listWbFindexSavingsMonthsFindex.of(1.34, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 15.2, 37.6, 15.8, 24.8 %)',
  }),
  PSE: listWbFindexSavingsMonthsFindex.of(1.2, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 26.4, 29.0, 13.3, 24.9 %)',
  }),
  PYF: listOecdWealth.of(3.395, 2023),
  QAT: shared3,
  ROU: listWbFindexSavingsMonthsFindex.of(1.49, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 16.8, 28.9, 15.9, 29.4 %)',
  }),
  RUS: shared6,
  RWA: listWbFindex.of(1.55, 2024),
  SAU: listWbFindexSavingsMonthsFindex.of(1.77, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 13.5, 27.6, 21.1, 31.3 %)',
  }),
  SDN: listWbFindex.of(1.55, 2024),
  SEN: listWbFindexSavingsMonthsFindex.of(0.98, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 33.9, 31.5, 17.1, 15.3 %)',
  }),
  SGP: listOecdWealth.of(3.395, 2023),
  SLB: shared9,
  SLE: listWbFindexSavingsMonthsFindex.of(2.03, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 16.8, 16.6, 20.3, 34.6 %)',
  }),
  SLV: listWbFindexSavingsMonthsFindex.of(1.57, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 12.5, 30.7, 18.3, 27.5 %)',
  }),
  SOM: listWbFindex.of(1.55, 2024),
  SRB: listWbFindexSavingsMonthsFindex.of(1.71, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 12.1, 26.0, 14.5, 29.8 %)',
  }),
  STP: shared2,
  SUR: shared7,
  SVK: listOecdWealthSavingsMonthsOecd.of(1.98, 2021, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (45.2%) and PL_50 (60.2%)',
  }),
  SVN: listOecdWealthSavingsMonthsOecd.of(1.23, 2021, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (60.9%) and PL_50 (70.0%)',
  }),
  SWE: shared6,
  SWZ: listWbFindexSavingsMonthsFindex.of(2.51, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 12.6, 14.4, 11.6, 39.0 %)',
  }),
  TCD: listWbFindexSavingsMonthsFindex.of(1.44, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 24.7, 24.5, 18.6, 27.5 %)',
  }),
  TGO: listWbFindexSavingsMonthsFindex.of(1.35, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 23.5, 29.1, 23.2, 20.7 %)',
  }),
  THA: listWbFindexSavingsMonthsFindex.of(1.53, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 20.9, 22.9, 11.9, 32.7 %)',
  }),
  TJK: listWbFindexSavingsMonthsFindex.of(1.06, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 23.9, 38.3, 15.7, 13.0 %)',
  }),
  TKM: shared5,
  TLS: shared9,
  TON: shared8,
  TTO: shared4,
  TUN: listWbFindexSavingsMonthsFindex.of(1.32, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 22.4, 26.6, 18.7, 20.7 %)',
  }),
  TUR: listWbFindexSavingsMonthsFindex.of(1.4, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 12.1, 38.8, 20.5, 22.3 %)',
  }),
  TWN: estimated(
    months(3.6525),
    method.taiwanFromPeers,
    from.oecdWealth.at(
      'median of HKG 3.395, JPN 3.91, KOR 3.94, SGP 3.395',
      2023,
      'No free figure for Taiwan read here: the middle value of similar rich East Asian economies',
    ),
  ),
  TZA: listWbFindexSavingsMonthsFindex.of(2.52, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 9.7, 22.7, 15.7, 49.4 %)',
  }),
  UGA: listWbFindexSavingsMonthsFindex.of(1.93, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 13.6, 27.6, 17.2, 38.7 %)',
  }),
  UKR: listWbFindexSavingsMonthsFindex.of(1.82, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 16.2, 24.5, 17.0, 34.6 %)',
  }),
  URY: shared4,
  USA: listOecdWealthSavingsMonthsOecd.of(2, 2022, {
    at: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (46.3%) and PL_50 (57.3%)',
  }),
  UZB: listWbFindexSavingsMonthsFindex.of(1.44, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 13.5, 31.1, 14.4, 26.6 %)',
  }),
  VCT: shared7,
  VEN: listWbFindexSavingsMonthsFindex.of(1.53, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 15.8, 32.8, 15.6, 34.0 %)',
  }),
  VNM: listWbFindexSavingsMonthsFindex.of(2.56, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 4.0, 16.3, 25.7, 49.8 %)',
  }),
  VUT: shared9,
  WSM: shared8,
  YEM: shared,
  ZAF: listWbFindexSavingsMonthsFindex.of(2.54, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 9.6, 19.9, 13.1, 45.0 %)',
  }),
  ZMB: listWbFindexSavingsMonthsFindex.of(2.16, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 14.5, 21.6, 18.4, 42.0 %)',
  }),
  ZWE: listWbFindexSavingsMonthsFindex.of(2.47, 2024, {
    at: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares 12.9, 20.8, 16.2, 48.9 %)',
  }),
} satisfies ByCountry;
