/** Average pay in the countries that the people from abroad come from, by how many come from each. Not read yet. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'dollars a year',
  from.undesaIms2024,
  'Weighted by migrant_origin, 17 countries of birth',
  {
    error: noneKnown,
    note: 'Known by country of birth: 74%. Most come from Pakistan, 96%.',
    method: method.migrantsHome,
  },
);

export const payWhereTheyCameFrom = {
  AFG: list.of({ buys: 8000, money: 1954 }, 2024, {
    at: 'Weighted by migrant_origin, 3 countries of birth',
  }),
  ALB: list.of({ buys: 49_980, money: 32_560 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Greece, 68%.',
  }),
  ARE: list.of({ buys: 12_880, money: 3450 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 97%. Most come from India, 41%. For 1% we filled the numbers of the country of birth.',
  }),
  ARG: list.of({ buys: 18_850, money: 9652 }, 2024, {
    at: 'Weighted by migrant_origin, 25 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Paraguay, 30%. For 1% we filled the numbers of the country of birth.',
  }),
  ARM: list.of({ buys: 20_950, money: 6292 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Azerbaijan, 72%. For 3% we filled the numbers of the country of birth.',
  }),
  AUS: list.of({ buys: 32_410, money: 22_020 }, 2024, {
    at: 'Weighted by migrant_origin, 85 countries of birth',
    note: 'Known by country of birth: 97%. Most come from United Kingdom, 14%. For 1% we filled the numbers of the country of birth.',
  }),
  AUT: list.of({ buys: 38_190, money: 22_460 }, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 83%. Most come from Germany, 14%. For 5% we filled the numbers of the country of birth.',
  }),
  AZE: list.of({ buys: 19_280, money: 7073 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Armenia, 65%.',
  }),
  BDI: list.of({ buys: 2493, money: 1035 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Democratic Republic of the Congo, 64%.',
  }),
  BEL: list.of({ buys: 37_660, money: 24_730 }, 2024, {
    at: 'Weighted by migrant_origin, 83 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Morocco, 11%. For 3% we filled the numbers of the country of birth.',
  }),
  BEN: list.of({ buys: 5938, money: 1489 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Togo, 32%.',
  }),
  BFA: list.of({ buys: 5568, money: 2036 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: "Known by country of birth: 93%. Most come from Côte d'Ivoire, 83%.",
  }),
  BGD: list.of({ buys: 15_880, money: 7587 }, 2024, {
    note: 'Known by country of birth: 85%. Most come from Myanmar, 51%.',
  }),
  BGR: list.of({ buys: 33_170, money: 20_680 }, 2024, {
    at: 'Weighted by migrant_origin, 62 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Ukraine, 21%. For 9% we filled the numbers of the country of birth.',
  }),
  BHR: list.of({ buys: 13_110, money: 3635 }, 2024, {
    at: 'Weighted by migrant_origin, 27 countries of birth',
    note: 'Known by country of birth: 95%. Most come from India, 41%. For 1% we filled the numbers of the country of birth.',
  }),
  BHS: list.of({ buys: 25_240, money: 21_550 }, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Haiti, 48%. For 4% we filled the numbers of the country of birth.',
  }),
  BIH: list.of({ buys: 42_490, money: 22_400 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Croatia, 34%.',
  }),
  BLR: list.of({ buys: 23_400, money: 8541 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 100%. Most come from Russian Federation, 63%.',
  }),
  BLZ: list.of({ buys: 19_600, money: 12_480 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Guatemala, 44%.',
  }),
  BOL: list.of({ buys: 27_620, money: 17_020 }, 2024, {
    at: 'Weighted by migrant_origin, 34 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Argentina, 30%. For 1% we filled the numbers of the country of birth.',
  }),
  BRA: list.of({ buys: 22_450, money: 13_730 }, 2024, {
    at: 'Weighted by migrant_origin, 45 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Venezuela, 42%. For 2% we filled the numbers of the country of birth.',
  }),
  BRB: list.of({ buys: 51_840, money: 26_040 }, 2024, {
    note: 'Known by country of birth: 59%. Most come from Guyana, 33%. For 5% we filled the numbers of the country of birth.',
  }),
  BRN: list.of({ buys: 23_410, money: 9023 }, 2024, {
    at: 'Weighted by migrant_origin, 19 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Malaysia, 47%.',
  }),
  BTN: list.of({ buys: 13_890, money: 3465 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 91%. Most come from India, 96%.',
  }),
  BWA: list.of({ buys: 14_550, money: 8040 }, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Zimbabwe, 62%.',
  }),
  CAN: list.of({ buys: 27_450, money: 16_520 }, 2024, {
    at: 'Weighted by migrant_origin, 107 countries of birth',
    note: 'Known by country of birth: 98%. Most come from India, 12%. For 2% we filled the numbers of the country of birth.',
  }),
  CHE: list.of({ buys: 49_530, money: 33_960 }, 2024, {
    at: 'Weighted by migrant_origin, 45 countries of birth',
    note: 'Known by country of birth: 85%. Most come from Germany, 16%. For 3% we filled the numbers of the country of birth.',
  }),
  CHL: list.of({ buys: 12_410, money: 6241 }, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Venezuela, 29%. For 1% we filled the numbers of the country of birth.',
  }),
  CHN: list.of({ buys: 37_290, money: 25_300 }, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Hong Kong, 31%. For 1% we filled the numbers of the country of birth.',
  }),
  CIV: list.of({ buys: 3306, money: 1141 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Burkina Faso, 65%.',
  }),
  CMR: list.of({ buys: 6482, money: 1868 }, 2024, {
    note: 'Known by country of birth: 97%. Most come from Central African Republic, 54%. For 55% we filled the numbers of the country of birth.',
  }),
  COD: list.of({ buys: 3500, money: 1130 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Central African Republic, 35%. For 45% we filled the numbers of the country of birth.',
  }),
  COG: list.of({ buys: 6156, money: 3119 }, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Democratic Republic of the Congo, 45%. For 9% we filled the numbers of the country of birth.',
  }),
  COL: list.of({ buys: 5644, money: 1784 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Venezuela, 96%.',
  }),
  COM: list.of({ buys: 7873, money: 5202 }, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Madagascar, 86%. For 8% we filled the numbers of the country of birth.',
  }),
  CPV: list.of({ buys: 18_360, money: 11_200 }, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Guinea-Bissau, 38%. For 1% we filled the numbers of the country of birth.',
  }),
  CRI: list.of({ buys: 12_780, money: 7004 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Nicaragua, 71%. For 1% we filled the numbers of the country of birth.',
  }),
  CUB: list.of({ buys: 40_970, money: 27_210 }, 2024, {
    at: 'Weighted by migrant_origin, 34 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Spain, 18%. For 1% we filled the numbers of the country of birth.',
  }),
  CYP: list.of({ buys: 33_940, money: 22_640 }, 2024, {
    at: 'Weighted by migrant_origin, 55 countries of birth',
    note: 'Known by country of birth: 97%. Most come from United Kingdom, 19%. For 6% we filled the numbers of the country of birth.',
  }),
  CZE: list.of({ buys: 26_980, money: 13_990 }, 2024, {
    at: 'Weighted by migrant_origin, 46 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Ukraine, 52%.',
  }),
  DEU: list.of({ buys: 33_280, money: 16_850 }, 2024, {
    at: 'Weighted by migrant_origin, 27 countries of birth',
    note: 'Known by country of birth: 81%. Most come from Poland, 14%. For 6% we filled the numbers of the country of birth.',
  }),
  DJI: list.of({ buys: 3073, money: 1151 }, 2024, {
    at: 'Weighted by migrant_origin, 3 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Somalia, 84%.',
  }),
  DNK: list.of({ buys: 38_020, money: 25_480 }, 2024, {
    at: 'Weighted by migrant_origin, 88 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Poland, 6%. For 8% we filled the numbers of the country of birth.',
  }),
  DOM: list.of({ buys: 8029, money: 6167 }, 2024, {
    note: 'Known by country of birth: 97%. Most come from Haiti, 75%. For 1% we filled the numbers of the country of birth.',
  }),
  DZA: list.of({ buys: 9339, money: 4258 }, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Western Sahara, 67%. For 70% we filled the numbers of the country of birth.',
  }),
  ECU: list.of({ buys: 11_330, money: 5387 }, 2024, {
    note: 'Known by country of birth: 98%. Most come from Venezuela, 67%. For 2% we filled the numbers of the country of birth.',
  }),
  EGY: list.of({ buys: 8198, money: 4841 }, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Sudan, 48%. For 22% we filled the numbers of the country of birth.',
  }),
  ESP: list.of({ buys: 24_850, money: 14_600 }, 2024, {
    at: 'Weighted by migrant_origin, 47 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Morocco, 13%. For 3% we filled the numbers of the country of birth.',
  }),
  EST: list.of({ buys: 28_980, money: 13_530 }, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 61%.',
  }),
  ETH: list.of({ buys: 2395, money: 1036 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 97%. Most come from South Sudan, 39%. For 55% we filled the numbers of the country of birth.',
  }),
  FIN: list.of({ buys: 32_950, money: 21_410 }, 2024, {
    at: 'Weighted by migrant_origin, 77 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Ukraine, 15%. For 2% we filled the numbers of the country of birth.',
  }),
  FJI: list.of({ buys: 20_740, money: 15_340 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 87%. Most come from Australia, 16%. For 10% we filled the numbers of the country of birth.',
  }),
  FRA: list.of({ buys: 28_660, money: 17_270 }, 2024, {
    at: 'Weighted by migrant_origin, 53 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Algeria, 17%. For 1% we filled the numbers of the country of birth.',
  }),
  GAB: list.of({ buys: 10_320, money: 5037 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Equatorial Guinea, 22%. For 22% we filled the numbers of the country of birth.',
  }),
  GBR: list.of({ buys: 35_110, money: 21_370 }, 2024, {
    at: 'Weighted by migrant_origin, 35 countries of birth',
    note: 'Known by country of birth: 74%. Most come from India, 12%.',
  }),
  GEO: list.of({ buys: 22_660, money: 8376 }, 2024, {
    at: 'Weighted by migrant_origin, 23 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Russian Federation, 49%.',
  }),
  GHA: list.of({ buys: 5896, money: 1723 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 85%. Most come from Togo, 26%.',
  }),
  GIN: list.of({ buys: 8141, money: 3771 }, 2024, {
    at: 'Weighted by migrant_origin, 35 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Mali, 41%. For 16% we filled the numbers of the country of birth.',
  }),
  GMB: list.of({ buys: 7593, money: 2732 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Senegal, 63%.',
  }),
  GNB: list.of({ buys: 10_550, money: 5136 }, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Senegal, 54%.',
  }),
  GRC: list.of({ buys: 28_430, money: 17_030 }, 2024, {
    at: 'Weighted by migrant_origin, 52 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Albania, 34%. For 3% we filled the numbers of the country of birth.',
  }),
  GTM: list.of({ buys: 23_850, money: 16_820 }, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 97%. Most come from El Salvador, 25%. For 1% we filled the numbers of the country of birth.',
  }),
  GUM: list.of({ buys: 32_430, money: 26_490 }, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Philippines, 40%. For 20% we filled the numbers of the country of birth.',
  }),
  GUY: list.of({ buys: 9861, money: 4809 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Venezuela, 76%.',
  }),
  HKG: list.of({ buys: 21_780, money: 10_680 }, 2024, {
    note: 'Known by country of birth: 98%. Most come from China, 83%.',
  }),
  HND: list.of({ buys: 27_420, money: 20_850 }, 2024, {
    at: 'Weighted by migrant_origin, 37 countries of birth',
    note: 'Known by country of birth: 99%. Most come from El Salvador, 23%. For 2% we filled the numbers of the country of birth.',
  }),
  HRV: list.of({ buys: 33_830, money: 17_070 }, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bosnia and Herzegovina, 70%.',
  }),
  HTI: list.of({ buys: 39_060, money: 29_010 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Venezuela, 14%. For 7% we filled the numbers of the country of birth.',
  }),
  HUN: list.of({ buys: 42_420, money: 24_710 }, 2024, {
    at: 'Weighted by migrant_origin, 55 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Romania, 40%. For 1% we filled the numbers of the country of birth.',
  }),
  IDN: list.of({ buys: 21_080, money: 8569 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Malaysia, 39%.',
  }),
  IND: list.of({ buys: 8253, money: 2623 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Bangladesh, 53%.',
  }),
  IRL: list.of({ buys: 41_520, money: 29_260 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 85%. Most come from United Kingdom, 28%.',
  }),
  IRN: list.of({ buys: 3871, money: 772.9 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 100%. Most come from Afghanistan, 98%.',
  }),
  IRQ: list.of({ buys: 7537, money: 2245 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Syria, 75%. For 76% we filled the numbers of the country of birth.',
  }),
  ISL: list.of({ buys: 52_770, money: 35_640 }, 2024, {
    at: 'Weighted by migrant_origin, 71 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Poland, 33%. For 1% we filled the numbers of the country of birth.',
  }),
  ISR: list.of({ buys: 28_190, money: 16_410 }, 2024, {
    at: 'Weighted by migrant_origin, 54 countries of birth',
    note: 'Known by country of birth: 81%. Most come from Morocco, 11%. For 1% we filled the numbers of the country of birth.',
  }),
  ITA: list.of({ buys: 27_040, money: 15_450 }, 2024, {
    at: 'Weighted by migrant_origin, 77 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Romania, 14%. For 1% we filled the numbers of the country of birth.',
  }),
  JAM: list.of({ buys: 46_250, money: 40_940 }, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 89%. Most come from United States, 30%. For 11% we filled the numbers of the country of birth.',
  }),
  JOR: list.of({ buys: 9894, money: 3945 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Palestine, 47%. For 31% we filled the numbers of the country of birth.',
  }),
  JPN: list.of({ buys: 21_700, money: 10_910 }, 2024, {
    at: 'Weighted by migrant_origin, 39 countries of birth',
    note: 'Known by country of birth: 97%. Most come from China, 24%. For 1% we filled the numbers of the country of birth.',
  }),
  KAZ: list.of({ buys: 18_670, money: 6396 }, 2024, {
    note: 'Known by country of birth: 95%. Most come from Uzbekistan, 38%.',
  }),
  KEN: list.of({ buys: 2525, money: 958.4 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Somalia, 43%. For 13% we filled the numbers of the country of birth.',
  }),
  KGZ: list.of({ buys: 24_180, money: 9043 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 56%. For 1% we filled the numbers of the country of birth.',
  }),
  KHM: list.of({ buys: 18_130, money: 5908 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Vietnam, 52%.',
  }),
  KOR: list.of({ buys: 19_980, money: 9393 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 89%. Most come from China, 47%.',
  }),
  KWT: list.of({ buys: 13_300, money: 3519 }, 2024, {
    at: 'Weighted by migrant_origin, 24 countries of birth',
    note: 'Known by country of birth: 95%. Most come from India, 39%. For 1% we filled the numbers of the country of birth.',
  }),
  LAO: list.of({ buys: 16_100, money: 6001 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Vietnam, 45%.',
  }),
  LBN: list.of({ buys: 6032, money: 2742 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Syria, 56%. For 56% we filled the numbers of the country of birth.',
  }),
  LBR: list.of({ buys: 6355, money: 2539 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Guinea, 33%.',
  }),
  LBY: list.of({ buys: 15_410, money: 8709 }, 2024, {
    at: 'Weighted by migrant_origin, 50 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Palestine, 37%. For 6% we filled the numbers of the country of birth.',
  }),
  LCA: list.of({ buys: 53_200, money: 30_660 }, 2024, {
    at: 'Weighted by migrant_origin, 38 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Guyana, 28%. For 18% we filled the numbers of the country of birth.',
  }),
  LKA: list.of({ buys: 33_730, money: 20_720 }, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 95%. Most come from India, 28%.',
  }),
  LSO: list.of({ buys: 18_550, money: 8510 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 60%. Most come from South Africa, 66%.',
  }),
  LTU: list.of({ buys: 28_020, money: 13_870 }, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 32%.',
  }),
  LUX: list.of({ buys: 56_280, money: 39_410 }, 2024, {
    at: 'Weighted by migrant_origin, 78 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Portugal, 26%. For 1% we filled the numbers of the country of birth.',
  }),
  LVA: list.of({ buys: 27_150, money: 11_460 }, 2024, {
    at: 'Weighted by migrant_origin, 25 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 50%.',
  }),
  MAC: list.of({ buys: 22_620, money: 11_480 }, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 88%. Most come from China, 84%.',
  }),
  MAR: list.of({ buys: 49_520, money: 35_590 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 83%. Most come from France, 45%. For 4% we filled the numbers of the country of birth.',
  }),
  MDA: list.of({ buys: 15_910, money: 5990 }, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Ukraine, 80%.',
  }),
  MDG: list.of({ buys: 33_170, money: 23_780 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 73%. Most come from Comoros, 47%.',
  }),
  MDV: list.of({ buys: 9389, money: 3055 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Bangladesh, 62%.',
  }),
  MEX: list.of({ buys: 45_520, money: 41_660 }, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 97%. Most come from United States, 49%. For 4% we filled the numbers of the country of birth.',
  }),
  MKD: list.of({ buys: 19_950, money: 8536 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Albania, 46%.',
  }),
  MLI: list.of({ buys: 8867, money: 4222 }, 2024, {
    at: 'Weighted by migrant_origin, 51 countries of birth',
    note: "Known by country of birth: 95%. Most come from Côte d'Ivoire, 42%. For 2% we filled the numbers of the country of birth.",
  }),
  MLT: list.of({ buys: 46_490, money: 37_110 }, 2024, {
    at: 'Weighted by migrant_origin, 63 countries of birth',
    note: 'Known by country of birth: 94%. Most come from United Kingdom, 29%. For 5% we filled the numbers of the country of birth.',
  }),
  MMR: list.of({ buys: 16_840, money: 6477 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 87%. Most come from China, 53%.',
  }),
  MNE: list.of({ buys: 31_580, money: 15_560 }, 2024, {
    at: 'Weighted by migrant_origin, 23 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Bosnia and Herzegovina, 35%.',
  }),
  MNG: list.of({ buys: 27_840, money: 15_740 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 96%. Most come from China, 56%. For 3% we filled the numbers of the country of birth.',
  }),
  MOZ: list.of({ buys: 9460, money: 4065 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Zimbabwe, 30%. For 5% we filled the numbers of the country of birth.',
  }),
  MRT: list.of({ buys: 4797, money: 1664 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Mali, 66%. For 18% we filled the numbers of the country of birth.',
  }),
  MUS: list.of({ buys: 16_650, money: 8567 }, 2024, {
    at: 'Weighted by migrant_origin, 19 countries of birth',
    note: 'Known by country of birth: 94%. Most come from India, 32%.',
  }),
  MWI: list.of({ buys: 4754, money: 2067 }, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Mozambique, 25%.',
  }),
  MYS: list.of({ buys: 16_190, money: 5316 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Indonesia, 50%.',
  }),
  NAM: list.of({ buys: 20_890, money: 13_010 }, 2024, {
    at: 'Weighted by migrant_origin, 52 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Angola, 38%. For 1% we filled the numbers of the country of birth.',
  }),
  NCL: list.of({ buys: 60_980, money: 45_600 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 94%. Most come from France, 68%. For 18% we filled the numbers of the country of birth.',
  }),
  NER: list.of({ buys: 7982, money: 1429 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Nigeria, 46%.',
  }),
  NGA: list.of({ buys: 4295, money: 1528 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Benin, 32%.',
  }),
  NIC: list.of({ buys: 25_230, money: 17_470 }, 2024, {
    at: 'Weighted by migrant_origin, 40 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Honduras, 33%. For 3% we filled the numbers of the country of birth.',
  }),
  NLD: list.of({ buys: 32_180, money: 18_770 }, 2024, {
    at: 'Weighted by migrant_origin, 40 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Turkey, 9%. For 9% we filled the numbers of the country of birth.',
  }),
  NOR: list.of({ buys: 35_460, money: 23_280 }, 2024, {
    at: 'Weighted by migrant_origin, 88 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Poland, 11%. For 6% we filled the numbers of the country of birth.',
  }),
  NPL: list.of({ buys: 14_000, money: 3374 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 97%. Most come from India, 90%.',
  }),
  NZL: list.of({ buys: 32_680, money: 23_420 }, 2024, {
    at: 'Weighted by migrant_origin, 47 countries of birth',
    note: 'Known by country of birth: 94%. Most come from United Kingdom, 18%. For 1% we filled the numbers of the country of birth.',
  }),
  OMN: list.of({ buys: 10_220, money: 2412 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 91%. Most come from India, 39%.',
  }),
  PAK: list.of({ buys: 8136, money: 1759 }, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Afghanistan, 55%.',
  }),
  PAN: list.of({ buys: 17_500, money: 10_740 }, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Venezuela, 39%. For 1% we filled the numbers of the country of birth.',
  }),
  PER: list.of({ buys: 6784, money: 2401 }, 2024, {
    note: 'Known by country of birth: 97%. Most come from Venezuela, 90%.',
  }),
  PHL: list.of({ buys: 29_960, money: 19_360 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 79%. Most come from China, 40%.',
  }),
  PNG: list.of({ buys: 36_960, money: 27_420 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Indonesia, 46%.',
  }),
  POL: list.of({ buys: 28_760, money: 19_440 }, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Ukraine, 65%.',
  }),
  PRI: list.of({ buys: 56_370, money: 53_230 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 96%. Most come from United States, 67%. For 6% we filled the numbers of the country of birth.',
  }),
  PRT: list.of({ buys: 26_510, money: 17_880 }, 2024, {
    at: 'Weighted by migrant_origin, 45 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Angola, 18%.',
  }),
  PRY: list.of({ buys: 22_130, money: 11_790 }, 2024, {
    note: 'Known by country of birth: 98%. Most come from Brazil, 48%.',
  }),
  PSE: list.of({ buys: 30_110, money: 20_740 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Israel, 25%. For 2% we filled the numbers of the country of birth.',
  }),
  PYF: list.of({ buys: 67_680, money: 51_750 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 92%. Most come from France, 81%. For 8% we filled the numbers of the country of birth.',
  }),
  QAT: list.of({ buys: 11_790, money: 3160 }, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 98%. Most come from India, 32%. For 1% we filled the numbers of the country of birth.',
  }),
  ROU: list.of({ buys: 40_000, money: 26_920 }, 2024, {
    at: 'Weighted by migrant_origin, 24 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Ukraine, 31%. For 1% we filled the numbers of the country of birth.',
  }),
  RUS: list.of({ buys: 16_290, money: 5706 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Ukraine, 40%.',
  }),
  RWA: list.of({ buys: 1844, money: 655.9 }, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Democratic Republic of the Congo, 47%.',
  }),
  SAU: list.of({ buys: 9282, money: 2165 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bangladesh, 18%. For 4% we filled the numbers of the country of birth.',
  }),
  SDN: list.of({ buys: 1808, money: 574.6 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from South Sudan, 64%. For 83% we filled the numbers of the country of birth.',
  }),
  SEN: list.of({ buys: 11_060, money: 6027 }, 2024, {
    at: 'Weighted by migrant_origin, 25 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Guinea, 23%.',
  }),
  SGP: list.of({ buys: 23_780, money: 8784 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Malaysia, 58%.',
  }),
  SLB: list.of({ buys: 21_920, money: 15_820 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 77%. Most come from Papua New Guinea, 28%. For 15% we filled the numbers of the country of birth.',
  }),
  SLE: list.of({ buys: 5971, money: 2278 }, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Guinea, 68%.',
  }),
  SLV: list.of({ buys: 22_750, money: 16_480 }, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Honduras, 28%.',
  }),
  SOM: list.of({ buys: 2960, money: 542.2 }, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 60%. Most come from Ethiopia, 62%.',
  }),
  SRB: list.of({ buys: 41_260, money: 21_520 }, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bosnia and Herzegovina, 40%.',
  }),
  STP: list.of({ buys: 11_570, money: 5420 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Republic of Cabo Verde, 59%. For 6% we filled the numbers of the country of birth.',
  }),
  SUR: list.of({ buys: 64_520, money: 27_920 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 59%. Most come from Guyana, 48%.',
  }),
  SVK: list.of({ buys: 37_250, money: 22_460 }, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Ukraine, 39%.',
  }),
  SVN: list.of({ buys: 36_460, money: 18_410 }, 2024, {
    at: 'Weighted by migrant_origin, 29 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bosnia and Herzegovina, 45%.',
  }),
  SWE: list.of({ buys: 29_040, money: 18_260 }, 2024, {
    at: 'Weighted by migrant_origin, 55 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Syria, 12%. For 15% we filled the numbers of the country of birth.',
  }),
  SWZ: list.of({ buys: 12_290, money: 5621 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 77%. Most come from South Africa, 50%.',
  }),
  TCD: list.of({ buys: 3300, money: 1650 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Sudan, 86%. For 9% we filled the numbers of the country of birth.',
  }),
  TGO: list.of({ buys: 5411, money: 1666 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Benin, 28%.',
  }),
  THA: list.of({ buys: 13_750, money: 7746 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Myanmar, 59%.',
  }),
  TJK: list.of({ buys: 24_040, money: 8469 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Russian Federation, 86%.',
  }),
  TKM: list.of({ buys: 20_810, money: 7063 }, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 39%.',
  }),
  TLS: list.of({ buys: 24_050, money: 11_890 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 86%. Most come from Indonesia, 57%.',
  }),
  TON: list.of({ buys: 18_350, money: 8516 }, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 28%. Most come from Fiji, 45%.',
  }),
  TTO: list.of({ buys: 32_380, money: 18_210 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Venezuela, 34%. For 16% we filled the numbers of the country of birth.',
  }),
  TUN: list.of({ buys: 30_740, money: 19_280 }, 2024, {
    note: 'Known by country of birth: 81%. Most come from Algeria, 23%. For 3% we filled the numbers of the country of birth.',
  }),
  TUR: list.of({ buys: 16_840, money: 9181 }, 2024, {
    at: 'Weighted by migrant_origin, 44 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Syria, 52%. For 52% we filled the numbers of the country of birth.',
  }),
  TZA: list.of({ buys: 2739, money: 1199 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Burundi, 57%.',
  }),
  UGA: list.of({ buys: 1558, money: 655.5 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 97%. Most come from South Sudan, 46%. For 49% we filled the numbers of the country of birth.',
  }),
  UKR: list.of({ buys: 24_960, money: 8848 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Russian Federation, 73%.',
  }),
  URY: list.of({ buys: 29_460, money: 17_400 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Argentina, 28%.',
  }),
  USA: list.of({ buys: 21_830, money: 12_390 }, 2024, {
    at: 'Weighted by migrant_origin, 58 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Mexico, 23%. For 3% we filled the numbers of the country of birth.',
  }),
  UZB: list.of({ buys: 24_480, money: 8784 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Russian Federation, 80%.',
  }),
  VCT: list.of({ buys: 37_450, money: 27_440 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 87%. Most come from Trinidad and Tobago, 25%. For 19% we filled the numbers of the country of birth.',
  }),
  VEN: list.of({ buys: 23_460, money: 11_880 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Colombia, 70%. For 2% we filled the numbers of the country of birth.',
  }),
  VNM: list.of({ buys: 33_370, money: 18_710 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 49%. Most come from China, 52%.',
  }),
  VUT: list.of({ buys: 49_890, money: 40_560 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 73%. Most come from Australia, 28%. For 11% we filled the numbers of the country of birth.',
  }),
  WSM: list.of({ buys: 39_590, money: 33_100 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 91%. Most come from American Samoa, 36%. For 41% we filled the numbers of the country of birth.',
  }),
  YEM: list.of({ buys: 3950, money: 1497 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Somalia, 80%. For 2% we filled the numbers of the country of birth.',
  }),
  ZAF: list.of({ buys: 8873, money: 4749 }, 2024, {
    at: 'Weighted by migrant_origin, 36 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Zimbabwe, 43%.',
  }),
  ZMB: list.of({ buys: 7281, money: 3349 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 88%. Most come from Democratic Republic of the Congo, 30%.',
  }),
  ZWE: list.of({ buys: 5534, money: 3335 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 72%. Most come from Mozambique, 41%.',
  }),
  ABW: list.of({ buys: 21_250, money: 13_320 }, 2024, {
    at: 'Weighted by migrant_origin, 19 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Venezuela, 34%. For 6% we filled the numbers of the country of birth.',
  }),
  AIA: list.of({ buys: 39_990, money: 27_890 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 73%. Most come from Saint Kitts and Nevis, 23%. For 40% we filled the numbers of the country of birth.',
  }),
  AND: list.of({ buys: 62_100, money: 41_120 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Spain, 52%.',
  }),
  ASM: list.of({ buys: 20_810, money: 16_260 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Samoa, 69%.',
  }),
  ATG: list.of({ buys: 43_290, money: 23_160 }, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Guyana, 24%. For 28% we filled the numbers of the country of birth.',
  }),
  BMU: list.of({ buys: 49_180, money: 41_180 }, 2024, {
    at: 'Weighted by migrant_origin, 27 countries of birth',
    note: 'Known by country of birth: 88%. Most come from United Kingdom, 22%.',
  }),
  CAF: list.of({ buys: 15_120, money: 11_160 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 71%. Most come from Sudan, 33%. For 4% we filled the numbers of the country of birth.',
  }),
  COK: list.of({ buys: 48_040, money: 40_530 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 83%. Most come from New Zealand, 66%. For 4% we filled the numbers of the country of birth.',
  }),
  CUW: list.of({ buys: 30_560, money: 21_450 }, 2024, {
    at: 'Weighted by migrant_origin, 31 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Venezuela, 31%. For 5% we filled the numbers of the country of birth.',
  }),
  CYM: list.of({ buys: 28_140, money: 22_130 }, 2024, {
    at: 'Weighted by migrant_origin, 39 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Jamaica, 40%. For 3% we filled the numbers of the country of birth.',
  }),
  DMA: list.of({ buys: 28_040, money: 21_770 }, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 80%. Most come from Haiti, 38%. For 16% we filled the numbers of the country of birth.',
  }),
  ERI: list.of({ buys: 5563, money: 3129 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 86%. Most come from Somalia, 18%. For 11% we filled the numbers of the country of birth.',
  }),
  ESH: list.of({ buys: 10_480, money: 5319 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Senegal, 35%.',
  }),
  FLK: list.of({ buys: 41_160, money: 34_420 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 96%. Most come from United Kingdom, 58%. For 21% we filled the numbers of the country of birth.',
  }),
  FRO: list.of({ buys: 75_000, money: 66_730 }, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Denmark, 65%. For 3% we filled the numbers of the country of birth.',
  }),
  FSM: list.of({ buys: 32_400, money: 26_820 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 34%. Most come from Palau, 30%. For 53% we filled the numbers of the country of birth.',
  }),
  GRD: list.of({ buys: 28_900, money: 16_840 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 68%. Most come from Trinidad and Tobago, 47%. For 17% we filled the numbers of the country of birth.',
  }),
  GRL: list.of({ buys: 83_750, money: 77_080 }, 2024, {
    note: 'Known by country of birth: 95%. Most come from Denmark, 81%. For 5% we filled the numbers of the country of birth.',
  }),
  IMN: list.of({ buys: 56_340, money: 49_910 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 87%. Most come from United Kingdom, 92%.',
  }),
  KIR: list.of({ buys: 15_910, money: 13_610 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Nauru, 61%. For 72% we filled the numbers of the country of birth.',
  }),
  KNA: list.of({ buys: 41_990, money: 21_630 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 47%. Most come from Guyana, 22%. For 55% we filled the numbers of the country of birth.',
  }),
  LIE: list.of({ buys: 76_030, money: 74_820 }, 2024, {
    at: 'Weighted by migrant_origin, 36 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Switzerland, 57%.',
  }),
  MCO: list.of({ buys: 72_240, money: 53_020 }, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 52%. Most come from France, 57%.',
  }),
  MHL: list.of({ buys: 42_850, money: 39_590 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 89%. Most come from United States, 49%. For 18% we filled the numbers of the country of birth.',
  }),
  MNP: list.of({ buys: 22_790, money: 14_020 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Philippines, 53%. For 12% we filled the numbers of the country of birth.',
  }),
  MSR: list.of({ buys: 47_650, money: 27_990 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 83%. Most come from Dominica, 27%. For 48% we filled the numbers of the country of birth.',
  }),
  NIU: list.of({ buys: 40_450, money: 34_320 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 90%. Most come from New Zealand, 65%. For 7% we filled the numbers of the country of birth.',
  }),
  NRU: list.of({ buys: 15_630, money: 6870 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 58%. Most come from Iran, 28%. For 22% we filled the numbers of the country of birth.',
  }),
  PLW: list.of({ buys: 20_430, money: 12_420 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Philippines, 61%. For 18% we filled the numbers of the country of birth.',
  }),
  PRK: list.of({ buys: 24_450, money: 13_100 }, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 96%. Most come from China, 62%.',
  }),
  SHN: list.of({ buys: 48_530, money: 41_220 }, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 83%. Most come from United Kingdom, 79%.',
  }),
  SMR: list.of({ buys: 66_160, money: 45_030 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Italy, 91%.',
  }),
  SPM: list.of({ buys: 71_620, money: 56_860 }, 2024, {
    at: 'Weighted by migrant_origin, 3 countries of birth',
    note: 'Known by country of birth: 94%. Most come from France, 74%.',
  }),
  SSD: list.of({ buys: 2997, money: 1395 }, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 100%. Most come from Sudan, 67%. For 1% we filled the numbers of the country of birth.',
  }),
  SXM: list.of({ buys: 27_590, money: 15_330 }, 2024, {
    at: 'Weighted by migrant_origin, 31 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Dominican Republic, 14%. For 41% we filled the numbers of the country of birth.',
  }),
  SYC: list.of({ buys: 16_550, money: 7025 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 96%. Most come from India, 53%.',
  }),
  SYR: list.of({ buys: 11_400, money: 6143 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Palestine, 74%.',
  }),
  TCA: list.of({ buys: 11_440, money: 9695 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 78%. Most come from Haiti, 78%.',
  }),
  TUV: list.of({ buys: 12_260, money: 6959 }, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 53%. Most come from Kiribati, 49%. For 53% we filled the numbers of the country of birth.',
  }),
  VGB: list.of({ buys: 38_730, money: 23_810 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 85%. Most come from Guyana, 14%. For 22% we filled the numbers of the country of birth.',
  }),
  VIR: list.of({ buys: 41_520, money: 34_880 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 98%. Most come from United States, 30%. For 41% we filled the numbers of the country of birth.',
  }),
  WLF: list.of({ buys: 52_360, money: 38_600 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 97%. Most come from New Caledonia, 51%. For 52% we filled the numbers of the country of birth.',
  }),
} satisfies ByCountry;
