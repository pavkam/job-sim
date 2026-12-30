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
    note: 'Known by country of birth: 92%. Most come from Mexico, 23%. For 3% we filled the numbers of the country of birth.',
    method: method.migrantsHome,
  },
);

export const payWhereTheyCameFrom = {
  USA: list.of({ money: 12_390, buys: 21_830 }, 2024, {
    at: 'Weighted by migrant_origin, 58 countries of birth',
  }),
  AFG: list.of({ money: 1954, buys: 8000 }, 2024, {
    at: 'Weighted by migrant_origin, 3 countries of birth',
    note: 'Known by country of birth: 74%. Most come from Pakistan, 96%.',
  }),
  ALB: list.of({ money: 32_560, buys: 49_980 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Greece, 68%.',
  }),
  ARE: list.of({ money: 3450, buys: 12_880 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 97%. Most come from India, 41%. For 1% we filled the numbers of the country of birth.',
  }),
  ARG: list.of({ money: 9652, buys: 18_850 }, 2024, {
    at: 'Weighted by migrant_origin, 25 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Paraguay, 30%. For 1% we filled the numbers of the country of birth.',
  }),
  ARM: list.of({ money: 6292, buys: 20_950 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Azerbaijan, 72%. For 3% we filled the numbers of the country of birth.',
  }),
  AUS: list.of({ money: 22_020, buys: 32_410 }, 2024, {
    at: 'Weighted by migrant_origin, 85 countries of birth',
    note: 'Known by country of birth: 97%. Most come from United Kingdom, 14%. For 1% we filled the numbers of the country of birth.',
  }),
  AUT: list.of({ money: 22_460, buys: 38_190 }, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 83%. Most come from Germany, 14%. For 5% we filled the numbers of the country of birth.',
  }),
  AZE: list.of({ money: 7073, buys: 19_280 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Armenia, 65%.',
  }),
  BDI: list.of({ money: 1035, buys: 2493 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Democratic Republic of the Congo, 64%.',
  }),
  BEL: list.of({ money: 24_730, buys: 37_660 }, 2024, {
    at: 'Weighted by migrant_origin, 83 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Morocco, 11%. For 3% we filled the numbers of the country of birth.',
  }),
  BEN: list.of({ money: 1489, buys: 5938 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Togo, 32%.',
  }),
  BFA: list.of({ money: 2036, buys: 5568 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: "Known by country of birth: 93%. Most come from Côte d'Ivoire, 83%.",
  }),
  BGD: list.of({ money: 7587, buys: 15_880 }, 2024, {
    note: 'Known by country of birth: 85%. Most come from Myanmar, 51%.',
  }),
  BGR: list.of({ money: 20_680, buys: 33_170 }, 2024, {
    at: 'Weighted by migrant_origin, 62 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Ukraine, 21%. For 9% we filled the numbers of the country of birth.',
  }),
  BHR: list.of({ money: 3635, buys: 13_110 }, 2024, {
    at: 'Weighted by migrant_origin, 27 countries of birth',
    note: 'Known by country of birth: 95%. Most come from India, 41%. For 1% we filled the numbers of the country of birth.',
  }),
  BHS: list.of({ money: 21_550, buys: 25_240 }, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Haiti, 48%. For 4% we filled the numbers of the country of birth.',
  }),
  BIH: list.of({ money: 22_400, buys: 42_490 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Croatia, 34%.',
  }),
  BLR: list.of({ money: 8541, buys: 23_400 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 100%. Most come from Russian Federation, 63%.',
  }),
  BLZ: list.of({ money: 12_480, buys: 19_600 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Guatemala, 44%.',
  }),
  BOL: list.of({ money: 17_020, buys: 27_620 }, 2024, {
    at: 'Weighted by migrant_origin, 34 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Argentina, 30%. For 1% we filled the numbers of the country of birth.',
  }),
  BRA: list.of({ money: 13_730, buys: 22_450 }, 2024, {
    at: 'Weighted by migrant_origin, 45 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Venezuela, 42%. For 2% we filled the numbers of the country of birth.',
  }),
  BRB: list.of({ money: 26_040, buys: 51_840 }, 2024, {
    note: 'Known by country of birth: 59%. Most come from Guyana, 33%. For 5% we filled the numbers of the country of birth.',
  }),
  BRN: list.of({ money: 9023, buys: 23_410 }, 2024, {
    at: 'Weighted by migrant_origin, 19 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Malaysia, 47%.',
  }),
  BTN: list.of({ money: 3465, buys: 13_890 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 91%. Most come from India, 96%.',
  }),
  BWA: list.of({ money: 8040, buys: 14_550 }, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Zimbabwe, 62%.',
  }),
  CAN: list.of({ money: 16_520, buys: 27_450 }, 2024, {
    at: 'Weighted by migrant_origin, 107 countries of birth',
    note: 'Known by country of birth: 98%. Most come from India, 12%. For 2% we filled the numbers of the country of birth.',
  }),
  CHE: list.of({ money: 33_960, buys: 49_530 }, 2024, {
    at: 'Weighted by migrant_origin, 45 countries of birth',
    note: 'Known by country of birth: 86%. Most come from Germany, 16%. For 3% we filled the numbers of the country of birth.',
  }),
  CHL: list.of({ money: 6241, buys: 12_410 }, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Venezuela, 29%. For 1% we filled the numbers of the country of birth.',
  }),
  CHN: list.of({ money: 25_300, buys: 37_290 }, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Hong Kong, 31%. For 1% we filled the numbers of the country of birth.',
  }),
  CIV: list.of({ money: 1141, buys: 3306 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Burkina Faso, 65%.',
  }),
  CMR: list.of({ money: 1868, buys: 6482 }, 2024, {
    note: 'Known by country of birth: 97%. Most come from Central African Republic, 54%. For 55% we filled the numbers of the country of birth.',
  }),
  COD: list.of({ money: 1130, buys: 3500 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Central African Republic, 35%. For 45% we filled the numbers of the country of birth.',
  }),
  COG: list.of({ money: 3119, buys: 6156 }, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Democratic Republic of the Congo, 45%. For 9% we filled the numbers of the country of birth.',
  }),
  COL: list.of({ money: 1784, buys: 5644 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Venezuela, 96%.',
  }),
  COM: list.of({ money: 3037, buys: 4736 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Madagascar, 93%.',
  }),
  CPV: list.of({ money: 11_200, buys: 18_360 }, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Guinea-Bissau, 38%. For 1% we filled the numbers of the country of birth.',
  }),
  CRI: list.of({ money: 7004, buys: 12_780 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Nicaragua, 71%. For 1% we filled the numbers of the country of birth.',
  }),
  CUB: list.of({ money: 27_210, buys: 40_970 }, 2024, {
    at: 'Weighted by migrant_origin, 34 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Spain, 18%. For 1% we filled the numbers of the country of birth.',
  }),
  CYP: list.of({ money: 22_640, buys: 33_940 }, 2024, {
    at: 'Weighted by migrant_origin, 55 countries of birth',
    note: 'Known by country of birth: 97%. Most come from United Kingdom, 19%. For 6% we filled the numbers of the country of birth.',
  }),
  CZE: list.of({ money: 13_990, buys: 26_980 }, 2024, {
    at: 'Weighted by migrant_origin, 46 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Ukraine, 52%.',
  }),
  DEU: list.of({ money: 16_850, buys: 33_280 }, 2024, {
    at: 'Weighted by migrant_origin, 27 countries of birth',
    note: 'Known by country of birth: 81%. Most come from Poland, 14%. For 6% we filled the numbers of the country of birth.',
  }),
  DJI: list.of({ money: 1151, buys: 3073 }, 2024, {
    at: 'Weighted by migrant_origin, 3 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Somalia, 84%.',
  }),
  DNK: list.of({ money: 25_480, buys: 38_020 }, 2024, {
    at: 'Weighted by migrant_origin, 88 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Poland, 6%. For 8% we filled the numbers of the country of birth.',
  }),
  DOM: list.of({ money: 6167, buys: 8029 }, 2024, {
    note: 'Known by country of birth: 97%. Most come from Haiti, 75%. For 1% we filled the numbers of the country of birth.',
  }),
  DZA: list.of({ money: 4258, buys: 9339 }, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Western Sahara, 67%. For 70% we filled the numbers of the country of birth.',
  }),
  ECU: list.of({ money: 5387, buys: 11_330 }, 2024, {
    note: 'Known by country of birth: 98%. Most come from Venezuela, 67%. For 2% we filled the numbers of the country of birth.',
  }),
  EGY: list.of({ money: 4841, buys: 8198 }, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Sudan, 48%. For 22% we filled the numbers of the country of birth.',
  }),
  ESP: list.of({ money: 14_600, buys: 24_850 }, 2024, {
    at: 'Weighted by migrant_origin, 47 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Morocco, 13%. For 3% we filled the numbers of the country of birth.',
  }),
  EST: list.of({ money: 13_530, buys: 28_980 }, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 61%.',
  }),
  ETH: list.of({ money: 1036, buys: 2395 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 97%. Most come from South Sudan, 39%. For 55% we filled the numbers of the country of birth.',
  }),
  FIN: list.of({ money: 21_410, buys: 32_950 }, 2024, {
    at: 'Weighted by migrant_origin, 77 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Ukraine, 15%. For 2% we filled the numbers of the country of birth.',
  }),
  FJI: list.of({ money: 15_340, buys: 20_740 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 87%. Most come from Australia, 16%. For 10% we filled the numbers of the country of birth.',
  }),
  FRA: list.of({ money: 17_270, buys: 28_660 }, 2024, {
    at: 'Weighted by migrant_origin, 53 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Algeria, 17%. For 1% we filled the numbers of the country of birth.',
  }),
  GAB: list.of({ money: 5037, buys: 10_320 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Equatorial Guinea, 22%. For 22% we filled the numbers of the country of birth.',
  }),
  GBR: list.of({ money: 21_370, buys: 35_110 }, 2024, {
    at: 'Weighted by migrant_origin, 35 countries of birth',
    note: 'Known by country of birth: 74%. Most come from India, 12%.',
  }),
  GEO: list.of({ money: 8376, buys: 22_660 }, 2024, {
    at: 'Weighted by migrant_origin, 23 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Russian Federation, 49%.',
  }),
  GHA: list.of({ money: 1723, buys: 5896 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 85%. Most come from Togo, 26%.',
  }),
  GIN: list.of({ money: 3771, buys: 8141 }, 2024, {
    at: 'Weighted by migrant_origin, 35 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Mali, 41%. For 16% we filled the numbers of the country of birth.',
  }),
  GMB: list.of({ money: 2732, buys: 7593 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Senegal, 63%.',
  }),
  GNB: list.of({ money: 5136, buys: 10_550 }, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Senegal, 54%.',
  }),
  GRC: list.of({ money: 17_030, buys: 28_430 }, 2024, {
    at: 'Weighted by migrant_origin, 52 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Albania, 34%. For 3% we filled the numbers of the country of birth.',
  }),
  GTM: list.of({ money: 16_820, buys: 23_850 }, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 97%. Most come from El Salvador, 25%. For 1% we filled the numbers of the country of birth.',
  }),
  GUM: list.of({ money: 26_490, buys: 32_430 }, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Philippines, 40%. For 20% we filled the numbers of the country of birth.',
  }),
  GUY: list.of({ money: 4809, buys: 9861 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Venezuela, 76%.',
  }),
  HKG: list.of({ money: 10_680, buys: 21_780 }, 2024, {
    note: 'Known by country of birth: 98%. Most come from China, 83%.',
  }),
  HND: list.of({ money: 20_850, buys: 27_420 }, 2024, {
    at: 'Weighted by migrant_origin, 37 countries of birth',
    note: 'Known by country of birth: 99%. Most come from El Salvador, 23%. For 2% we filled the numbers of the country of birth.',
  }),
  HRV: list.of({ money: 17_070, buys: 33_830 }, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bosnia and Herzegovina, 70%.',
  }),
  HTI: list.of({ money: 29_010, buys: 39_060 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Venezuela, 14%. For 7% we filled the numbers of the country of birth.',
  }),
  HUN: list.of({ money: 24_710, buys: 42_420 }, 2024, {
    at: 'Weighted by migrant_origin, 55 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Romania, 40%. For 1% we filled the numbers of the country of birth.',
  }),
  IDN: list.of({ money: 8569, buys: 21_080 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Malaysia, 39%.',
  }),
  IND: list.of({ money: 2623, buys: 8253 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Bangladesh, 53%.',
  }),
  IRL: list.of({ money: 29_260, buys: 41_520 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 85%. Most come from United Kingdom, 28%.',
  }),
  IRN: list.of({ money: 772.9, buys: 3871 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 100%. Most come from Afghanistan, 98%.',
  }),
  IRQ: list.of({ money: 2245, buys: 7537 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Syria, 75%. For 76% we filled the numbers of the country of birth.',
  }),
  ISL: list.of({ money: 35_640, buys: 52_770 }, 2024, {
    at: 'Weighted by migrant_origin, 71 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Poland, 33%. For 1% we filled the numbers of the country of birth.',
  }),
  ISR: list.of({ money: 16_410, buys: 28_190 }, 2024, {
    at: 'Weighted by migrant_origin, 54 countries of birth',
    note: 'Known by country of birth: 81%. Most come from Morocco, 11%. For 1% we filled the numbers of the country of birth.',
  }),
  ITA: list.of({ money: 15_450, buys: 27_040 }, 2024, {
    at: 'Weighted by migrant_origin, 77 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Romania, 14%. For 1% we filled the numbers of the country of birth.',
  }),
  JAM: list.of({ money: 40_940, buys: 46_250 }, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 89%. Most come from United States, 30%. For 11% we filled the numbers of the country of birth.',
  }),
  JOR: list.of({ money: 3945, buys: 9894 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Palestine, 47%. For 31% we filled the numbers of the country of birth.',
  }),
  JPN: list.of({ money: 10_910, buys: 21_700 }, 2024, {
    at: 'Weighted by migrant_origin, 39 countries of birth',
    note: 'Known by country of birth: 97%. Most come from China, 24%. For 1% we filled the numbers of the country of birth.',
  }),
  KAZ: list.of({ money: 6396, buys: 18_670 }, 2024, {
    note: 'Known by country of birth: 95%. Most come from Uzbekistan, 38%.',
  }),
  KEN: list.of({ money: 958.4, buys: 2525 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Somalia, 43%. For 13% we filled the numbers of the country of birth.',
  }),
  KGZ: list.of({ money: 9043, buys: 24_180 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 56%. For 1% we filled the numbers of the country of birth.',
  }),
  KHM: list.of({ money: 5908, buys: 18_130 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Vietnam, 52%.',
  }),
  KOR: list.of({ money: 9393, buys: 19_980 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 89%. Most come from China, 47%.',
  }),
  KWT: list.of({ money: 3519, buys: 13_300 }, 2024, {
    at: 'Weighted by migrant_origin, 24 countries of birth',
    note: 'Known by country of birth: 95%. Most come from India, 39%. For 1% we filled the numbers of the country of birth.',
  }),
  LAO: list.of({ money: 6001, buys: 16_100 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Vietnam, 45%.',
  }),
  LBN: list.of({ money: 2742, buys: 6032 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Syria, 56%. For 56% we filled the numbers of the country of birth.',
  }),
  LBR: list.of({ money: 2539, buys: 6355 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Guinea, 33%.',
  }),
  LBY: list.of({ money: 8709, buys: 15_410 }, 2024, {
    at: 'Weighted by migrant_origin, 50 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Palestine, 37%. For 6% we filled the numbers of the country of birth.',
  }),
  LCA: list.of({ money: 30_690, buys: 53_730 }, 2024, {
    at: 'Weighted by migrant_origin, 35 countries of birth',
    note: 'Known by country of birth: 86%. Most come from Guyana, 30%. For 13% we filled the numbers of the country of birth.',
  }),
  LKA: list.of({ money: 20_720, buys: 33_730 }, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 95%. Most come from India, 28%.',
  }),
  LSO: list.of({ money: 8510, buys: 18_550 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 60%. Most come from South Africa, 66%.',
  }),
  LTU: list.of({ money: 13_870, buys: 28_020 }, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 32%.',
  }),
  LUX: list.of({ money: 39_410, buys: 56_280 }, 2024, {
    at: 'Weighted by migrant_origin, 78 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Portugal, 26%. For 1% we filled the numbers of the country of birth.',
  }),
  LVA: list.of({ money: 11_460, buys: 27_150 }, 2024, {
    at: 'Weighted by migrant_origin, 25 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 50%.',
  }),
  MAC: list.of({ money: 11_480, buys: 22_620 }, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 88%. Most come from China, 84%.',
  }),
  MAR: list.of({ money: 35_590, buys: 49_520 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 83%. Most come from France, 45%. For 4% we filled the numbers of the country of birth.',
  }),
  MDA: list.of({ money: 5990, buys: 15_910 }, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Ukraine, 80%.',
  }),
  MDG: list.of({ money: 23_780, buys: 33_170 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 73%. Most come from Comoros, 47%.',
  }),
  MDV: list.of({ money: 3055, buys: 9389 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Bangladesh, 62%.',
  }),
  MEX: list.of({ money: 41_660, buys: 45_520 }, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 97%. Most come from United States, 49%. For 4% we filled the numbers of the country of birth.',
  }),
  MKD: list.of({ money: 8536, buys: 19_950 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Albania, 46%.',
  }),
  MLI: list.of({ money: 4216, buys: 8849 }, 2024, {
    at: 'Weighted by migrant_origin, 50 countries of birth',
    note: "Known by country of birth: 95%. Most come from Côte d'Ivoire, 42%. For 2% we filled the numbers of the country of birth.",
  }),
  MLT: list.of({ money: 37_110, buys: 46_490 }, 2024, {
    at: 'Weighted by migrant_origin, 63 countries of birth',
    note: 'Known by country of birth: 94%. Most come from United Kingdom, 29%. For 5% we filled the numbers of the country of birth.',
  }),
  MMR: list.of({ money: 6477, buys: 16_840 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 87%. Most come from China, 53%.',
  }),
  MNE: list.of({ money: 15_560, buys: 31_580 }, 2024, {
    at: 'Weighted by migrant_origin, 23 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Bosnia and Herzegovina, 35%.',
  }),
  MNG: list.of({ money: 15_740, buys: 27_840 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 96%. Most come from China, 56%. For 3% we filled the numbers of the country of birth.',
  }),
  MOZ: list.of({ money: 4065, buys: 9460 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Zimbabwe, 30%. For 5% we filled the numbers of the country of birth.',
  }),
  MRT: list.of({ money: 1664, buys: 4797 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Mali, 66%. For 18% we filled the numbers of the country of birth.',
  }),
  MUS: list.of({ money: 8567, buys: 16_650 }, 2024, {
    at: 'Weighted by migrant_origin, 19 countries of birth',
    note: 'Known by country of birth: 94%. Most come from India, 32%.',
  }),
  MWI: list.of({ money: 2067, buys: 4754 }, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Mozambique, 25%.',
  }),
  MYS: list.of({ money: 5316, buys: 16_190 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Indonesia, 50%.',
  }),
  NAM: list.of({ money: 13_010, buys: 20_890 }, 2024, {
    at: 'Weighted by migrant_origin, 52 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Angola, 38%. For 1% we filled the numbers of the country of birth.',
  }),
  NCL: list.of({ money: 45_600, buys: 60_980 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 94%. Most come from France, 68%. For 18% we filled the numbers of the country of birth.',
  }),
  NER: list.of({ money: 1429, buys: 7982 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Nigeria, 46%.',
  }),
  NGA: list.of({ money: 1528, buys: 4295 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Benin, 32%.',
  }),
  NIC: list.of({ money: 17_470, buys: 25_230 }, 2024, {
    at: 'Weighted by migrant_origin, 40 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Honduras, 33%. For 3% we filled the numbers of the country of birth.',
  }),
  NLD: list.of({ money: 18_770, buys: 32_180 }, 2024, {
    at: 'Weighted by migrant_origin, 40 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Turkey, 9%. For 9% we filled the numbers of the country of birth.',
  }),
  NOR: list.of({ money: 23_280, buys: 35_460 }, 2024, {
    at: 'Weighted by migrant_origin, 88 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Poland, 11%. For 6% we filled the numbers of the country of birth.',
  }),
  NPL: list.of({ money: 3374, buys: 14_000 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 97%. Most come from India, 90%.',
  }),
  NZL: list.of({ money: 23_420, buys: 32_680 }, 2024, {
    at: 'Weighted by migrant_origin, 47 countries of birth',
    note: 'Known by country of birth: 94%. Most come from United Kingdom, 18%. For 1% we filled the numbers of the country of birth.',
  }),
  OMN: list.of({ money: 2412, buys: 10_220 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 91%. Most come from India, 39%.',
  }),
  PAK: list.of({ money: 1759, buys: 8136 }, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Afghanistan, 55%.',
  }),
  PAN: list.of({ money: 10_740, buys: 17_500 }, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Venezuela, 39%. For 1% we filled the numbers of the country of birth.',
  }),
  PER: list.of({ money: 2401, buys: 6784 }, 2024, {
    note: 'Known by country of birth: 97%. Most come from Venezuela, 90%.',
  }),
  PHL: list.of({ money: 19_360, buys: 29_960 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 79%. Most come from China, 40%.',
  }),
  PNG: list.of({ money: 27_420, buys: 36_960 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Indonesia, 46%.',
  }),
  POL: list.of({ money: 19_440, buys: 28_760 }, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Ukraine, 65%.',
  }),
  PRI: list.of({ money: 53_230, buys: 56_370 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 96%. Most come from United States, 67%. For 6% we filled the numbers of the country of birth.',
  }),
  PRT: list.of({ money: 17_880, buys: 26_510 }, 2024, {
    at: 'Weighted by migrant_origin, 45 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Angola, 18%.',
  }),
  PRY: list.of({ money: 11_790, buys: 22_130 }, 2024, {
    note: 'Known by country of birth: 98%. Most come from Brazil, 48%.',
  }),
  PSE: list.of({ money: 20_740, buys: 30_110 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Israel, 25%. For 2% we filled the numbers of the country of birth.',
  }),
  PYF: list.of({ money: 51_750, buys: 67_680 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 92%. Most come from France, 81%. For 8% we filled the numbers of the country of birth.',
  }),
  QAT: list.of({ money: 3160, buys: 11_790 }, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 98%. Most come from India, 32%. For 1% we filled the numbers of the country of birth.',
  }),
  ROU: list.of({ money: 26_920, buys: 40_000 }, 2024, {
    at: 'Weighted by migrant_origin, 24 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Ukraine, 31%. For 1% we filled the numbers of the country of birth.',
  }),
  RUS: list.of({ money: 5706, buys: 16_290 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Ukraine, 40%.',
  }),
  RWA: list.of({ money: 655.9, buys: 1844 }, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Democratic Republic of the Congo, 47%.',
  }),
  SAU: list.of({ money: 2165, buys: 9282 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bangladesh, 18%. For 4% we filled the numbers of the country of birth.',
  }),
  SDN: list.of({ money: 574.6, buys: 1808 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from South Sudan, 64%. For 83% we filled the numbers of the country of birth.',
  }),
  SEN: list.of({ money: 6027, buys: 11_060 }, 2024, {
    at: 'Weighted by migrant_origin, 25 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Guinea, 23%.',
  }),
  SGP: list.of({ money: 8784, buys: 23_780 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Malaysia, 58%.',
  }),
  SLB: list.of({ money: 15_820, buys: 21_920 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 77%. Most come from Papua New Guinea, 28%. For 15% we filled the numbers of the country of birth.',
  }),
  SLE: list.of({ money: 2278, buys: 5971 }, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Guinea, 68%.',
  }),
  SLV: list.of({ money: 16_480, buys: 22_750 }, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Honduras, 28%.',
  }),
  SOM: list.of({ money: 542.2, buys: 2960 }, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 60%. Most come from Ethiopia, 62%.',
  }),
  SRB: list.of({ money: 21_520, buys: 41_260 }, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bosnia and Herzegovina, 40%.',
  }),
  STP: list.of({ money: 5420, buys: 11_570 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Republic of Cabo Verde, 59%. For 6% we filled the numbers of the country of birth.',
  }),
  SUR: list.of({ money: 27_920, buys: 64_520 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 59%. Most come from Guyana, 48%.',
  }),
  SVK: list.of({ money: 22_460, buys: 37_250 }, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Ukraine, 39%.',
  }),
  SVN: list.of({ money: 18_410, buys: 36_460 }, 2024, {
    at: 'Weighted by migrant_origin, 29 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bosnia and Herzegovina, 45%.',
  }),
  SWE: list.of({ money: 18_260, buys: 29_040 }, 2024, {
    at: 'Weighted by migrant_origin, 55 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Syria, 12%. For 15% we filled the numbers of the country of birth.',
  }),
  SWZ: list.of({ money: 5621, buys: 12_290 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 77%. Most come from South Africa, 50%.',
  }),
  TCD: list.of({ money: 1650, buys: 3300 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Sudan, 86%. For 9% we filled the numbers of the country of birth.',
  }),
  TGO: list.of({ money: 1666, buys: 5411 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Benin, 28%.',
  }),
  THA: list.of({ money: 7746, buys: 13_750 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Myanmar, 59%.',
  }),
  TJK: list.of({ money: 8469, buys: 24_040 }, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Russian Federation, 86%.',
  }),
  TKM: list.of({ money: 7063, buys: 20_810 }, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 39%.',
  }),
  TLS: list.of({ money: 11_890, buys: 24_050 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 86%. Most come from Indonesia, 57%.',
  }),
  TON: list.of({ money: 8516, buys: 18_350 }, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 28%. Most come from Fiji, 45%.',
  }),
  TTO: list.of({ money: 18_210, buys: 32_380 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Venezuela, 34%. For 16% we filled the numbers of the country of birth.',
  }),
  TUN: list.of({ money: 19_280, buys: 30_740 }, 2024, {
    note: 'Known by country of birth: 81%. Most come from Algeria, 23%. For 3% we filled the numbers of the country of birth.',
  }),
  TUR: list.of({ money: 9181, buys: 16_840 }, 2024, {
    at: 'Weighted by migrant_origin, 44 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Syria, 52%. For 52% we filled the numbers of the country of birth.',
  }),
  TZA: list.of({ money: 1199, buys: 2739 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Burundi, 57%.',
  }),
  UGA: list.of({ money: 655.5, buys: 1558 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 97%. Most come from South Sudan, 46%. For 49% we filled the numbers of the country of birth.',
  }),
  UKR: list.of({ money: 8848, buys: 24_960 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Russian Federation, 73%.',
  }),
  URY: list.of({ money: 17_400, buys: 29_460 }, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Argentina, 28%.',
  }),
  UZB: list.of({ money: 8784, buys: 24_480 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Russian Federation, 80%.',
  }),
  VCT: list.of({ money: 27_440, buys: 37_450 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 87%. Most come from Trinidad and Tobago, 25%. For 19% we filled the numbers of the country of birth.',
  }),
  VEN: list.of({ money: 11_880, buys: 23_460 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Colombia, 70%. For 2% we filled the numbers of the country of birth.',
  }),
  VNM: list.of({ money: 18_710, buys: 33_370 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 49%. Most come from China, 52%.',
  }),
  VUT: list.of({ money: 40_560, buys: 49_890 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 73%. Most come from Australia, 28%. For 11% we filled the numbers of the country of birth.',
  }),
  WSM: list.of({ money: 33_840, buys: 40_370 }, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 88%. Most come from American Samoa, 37%. For 39% we filled the numbers of the country of birth.',
  }),
  YEM: list.of({ money: 1497, buys: 3950 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Somalia, 80%. For 2% we filled the numbers of the country of birth.',
  }),
  ZAF: list.of({ money: 4749, buys: 8873 }, 2024, {
    at: 'Weighted by migrant_origin, 36 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Zimbabwe, 43%.',
  }),
  ZMB: list.of({ money: 3349, buys: 7281 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 88%. Most come from Democratic Republic of the Congo, 30%.',
  }),
  ZWE: list.of({ money: 3335, buys: 5534 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 72%. Most come from Mozambique, 41%.',
  }),
  ABW: list.of({ money: 13_320, buys: 21_250 }, 2024, {
    at: 'Weighted by migrant_origin, 19 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Venezuela, 34%. For 6% we filled the numbers of the country of birth.',
  }),
  AIA: list.of({ money: 27_890, buys: 39_990 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 73%. Most come from Saint Kitts and Nevis, 23%. For 40% we filled the numbers of the country of birth.',
  }),
  AND: list.of({ money: 41_120, buys: 62_100 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Spain, 52%.',
  }),
  ASM: list.of({ money: 16_260, buys: 20_810 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Samoa, 69%.',
  }),
  ATG: list.of({ money: 23_210, buys: 43_370 }, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Guyana, 24%. For 28% we filled the numbers of the country of birth.',
  }),
  BMU: list.of({ money: 41_180, buys: 49_180 }, 2024, {
    at: 'Weighted by migrant_origin, 27 countries of birth',
    note: 'Known by country of birth: 88%. Most come from United Kingdom, 22%.',
  }),
  CAF: list.of({ money: 11_160, buys: 15_120 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 71%. Most come from Sudan, 33%. For 4% we filled the numbers of the country of birth.',
  }),
  COK: list.of({ money: 40_530, buys: 48_040 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 83%. Most come from New Zealand, 66%. For 4% we filled the numbers of the country of birth.',
  }),
  CUW: list.of({ money: 21_480, buys: 30_590 }, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Venezuela, 31%. For 5% we filled the numbers of the country of birth.',
  }),
  CYM: list.of({ money: 22_130, buys: 28_140 }, 2024, {
    at: 'Weighted by migrant_origin, 39 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Jamaica, 40%. For 3% we filled the numbers of the country of birth.',
  }),
  DMA: list.of({ money: 21_600, buys: 27_640 }, 2024, {
    at: 'Weighted by migrant_origin, 29 countries of birth',
    note: 'Known by country of birth: 77%. Most come from Haiti, 40%. For 13% we filled the numbers of the country of birth.',
  }),
  ERI: list.of({ money: 3129, buys: 5563 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 86%. Most come from Somalia, 18%. For 11% we filled the numbers of the country of birth.',
  }),
  ESH: list.of({ money: 5319, buys: 10_480 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Senegal, 35%.',
  }),
  FLK: list.of({ money: 34_420, buys: 41_160 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 96%. Most come from United Kingdom, 58%. For 21% we filled the numbers of the country of birth.',
  }),
  FRO: list.of({ money: 66_730, buys: 75_000 }, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Denmark, 65%. For 3% we filled the numbers of the country of birth.',
  }),
  FSM: list.of({ money: 26_820, buys: 32_400 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 34%. Most come from Palau, 30%. For 53% we filled the numbers of the country of birth.',
  }),
  GRD: list.of({ money: 16_840, buys: 28_900 }, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 68%. Most come from Trinidad and Tobago, 47%. For 17% we filled the numbers of the country of birth.',
  }),
  GRL: list.of({ money: 77_080, buys: 83_750 }, 2024, {
    note: 'Known by country of birth: 95%. Most come from Denmark, 81%. For 5% we filled the numbers of the country of birth.',
  }),
  IMN: list.of({ money: 49_910, buys: 56_340 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 87%. Most come from United Kingdom, 92%.',
  }),
  KIR: list.of({ money: 13_610, buys: 15_910 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Nauru, 61%. For 72% we filled the numbers of the country of birth.',
  }),
  KNA: list.of({ money: 21_630, buys: 41_990 }, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 47%. Most come from Guyana, 22%. For 55% we filled the numbers of the country of birth.',
  }),
  LIE: list.of({ money: 74_820, buys: 76_030 }, 2024, {
    at: 'Weighted by migrant_origin, 36 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Switzerland, 57%.',
  }),
  MCO: list.of({ money: 53_020, buys: 72_240 }, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 52%. Most come from France, 57%.',
  }),
  MHL: list.of({ money: 39_590, buys: 42_850 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 89%. Most come from United States, 49%. For 18% we filled the numbers of the country of birth.',
  }),
  MNP: list.of({ money: 14_020, buys: 22_790 }, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Philippines, 53%. For 12% we filled the numbers of the country of birth.',
  }),
  MSR: list.of({ money: 27_990, buys: 47_650 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 83%. Most come from Dominica, 27%. For 48% we filled the numbers of the country of birth.',
  }),
  NIU: list.of({ money: 34_320, buys: 40_450 }, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 90%. Most come from New Zealand, 65%. For 7% we filled the numbers of the country of birth.',
  }),
  NRU: list.of({ money: 6870, buys: 15_630 }, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 58%. Most come from Iran, 28%. For 22% we filled the numbers of the country of birth.',
  }),
  PLW: list.of({ money: 12_420, buys: 20_430 }, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Philippines, 61%. For 18% we filled the numbers of the country of birth.',
  }),
  PRK: list.of({ money: 13_100, buys: 24_450 }, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 96%. Most come from China, 62%.',
  }),
  SHN: list.of({ money: 41_220, buys: 48_530 }, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 83%. Most come from United Kingdom, 79%.',
  }),
  SMR: list.of({ money: 45_030, buys: 66_160 }, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Italy, 91%.',
  }),
  SPM: list.of({ money: 56_860, buys: 71_620 }, 2024, {
    at: 'Weighted by migrant_origin, 3 countries of birth',
    note: 'Known by country of birth: 94%. Most come from France, 74%.',
  }),
  SSD: list.of({ money: 1395, buys: 2997 }, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 100%. Most come from Sudan, 67%. For 1% we filled the numbers of the country of birth.',
  }),
  SXM: list.of({ money: 16_070, buys: 28_580 }, 2024, {
    at: 'Weighted by migrant_origin, 29 countries of birth',
    note: 'Known by country of birth: 83%. Most come from Dominican Republic, 16%. For 35% we filled the numbers of the country of birth.',
  }),
  SYC: list.of({ money: 7025, buys: 16_550 }, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 96%. Most come from India, 53%.',
  }),
  SYR: list.of({ money: 6143, buys: 11_400 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Palestine, 74%.',
  }),
  TCA: list.of({ money: 9695, buys: 11_440 }, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 78%. Most come from Haiti, 78%.',
  }),
  TUV: list.of({ money: 6959, buys: 12_260 }, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 53%. Most come from Kiribati, 49%. For 53% we filled the numbers of the country of birth.',
  }),
  VGB: list.of({ money: 23_810, buys: 38_730 }, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 85%. Most come from Guyana, 14%. For 22% we filled the numbers of the country of birth.',
  }),
  VIR: list.of({ money: 34_880, buys: 41_520 }, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 98%. Most come from United States, 30%. For 41% we filled the numbers of the country of birth.',
  }),
  WLF: list.of({ money: 38_600, buys: 52_360 }, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 97%. Most come from New Caledonia, 51%. For 52% we filled the numbers of the country of birth.',
  }),
} satisfies ByCountry;
