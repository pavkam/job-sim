/** Share of those who want work and have it, in the countries that the people from abroad come from. Not read yet. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.undesaIms2024,
  'Weighted by migrant_origin, 17 countries of birth',
  {
    error: noneKnown,
    note: 'Known by country of birth: 74%. Most come from Pakistan, 96%.',
    method: method.migrantsHome,
  },
);

export const workWhereTheyCameFrom = {
  AFG: list.of(0.9305, 2024, { at: 'Weighted by migrant_origin, 3 countries of birth' }),
  ALB: list.of(0.9195, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Greece, 68%.',
  }),
  ARE: list.of(0.9451, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 97%. Most come from India, 41%. For 1% we filled the numbers of the country of birth.',
  }),
  ARG: list.of(0.9485, 2024, {
    at: 'Weighted by migrant_origin, 25 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Paraguay, 30%. For 1% we filled the numbers of the country of birth.',
  }),
  ARM: list.of(0.9415, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Azerbaijan, 72%. For 3% we filled the numbers of the country of birth.',
  }),
  AUS: list.of(0.9417, 2024, {
    at: 'Weighted by migrant_origin, 85 countries of birth',
    note: 'Known by country of birth: 97%. Most come from United Kingdom, 14%. For 1% we filled the numbers of the country of birth.',
  }),
  AUT: list.of(0.935, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 83%. Most come from Germany, 14%. For 5% we filled the numbers of the country of birth.',
  }),
  AZE: list.of(0.8923, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Armenia, 65%.',
  }),
  BDI: list.of(0.9531, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Democratic Republic of the Congo, 64%.',
  }),
  BEL: list.of(0.932, 2024, {
    at: 'Weighted by migrant_origin, 83 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Morocco, 11%. For 3% we filled the numbers of the country of birth.',
  }),
  BEN: list.of(0.9756, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Togo, 32%.',
  }),
  BFA: list.of(0.9759, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: "Known by country of birth: 93%. Most come from Côte d'Ivoire, 83%.",
  }),
  BGD: list.of(0.966, 2024, {
    note: 'Known by country of birth: 85%. Most come from Myanmar, 51%.',
  }),
  BGR: list.of(0.9355, 2024, {
    at: 'Weighted by migrant_origin, 62 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Ukraine, 21%. For 9% we filled the numbers of the country of birth.',
  }),
  BHR: list.of(0.9454, 2024, {
    at: 'Weighted by migrant_origin, 27 countries of birth',
    note: 'Known by country of birth: 95%. Most come from India, 41%. For 1% we filled the numbers of the country of birth.',
  }),
  BHS: list.of(0.9069, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Haiti, 48%. For 4% we filled the numbers of the country of birth.',
  }),
  BIH: list.of(0.9313, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Croatia, 34%.',
  }),
  BLR: list.of(0.957, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 100%. Most come from Russian Federation, 63%.',
  }),
  BLZ: list.of(0.9679, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Guatemala, 44%.',
  }),
  BOL: list.of(0.9371, 2024, {
    at: 'Weighted by migrant_origin, 34 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Argentina, 30%. For 1% we filled the numbers of the country of birth.',
  }),
  BRA: list.of(0.9377, 2024, {
    at: 'Weighted by migrant_origin, 45 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Venezuela, 42%. For 2% we filled the numbers of the country of birth.',
  }),
  BRB: list.of(0.9228, 2024, {
    note: 'Known by country of birth: 59%. Most come from Guyana, 33%. For 5% we filled the numbers of the country of birth.',
  }),
  BRN: list.of(0.9645, 2024, {
    at: 'Weighted by migrant_origin, 19 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Malaysia, 47%.',
  }),
  BTN: list.of(0.9541, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 91%. Most come from India, 96%.',
  }),
  BWA: list.of(0.9055, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Zimbabwe, 62%.',
  }),
  CAN: list.of(0.9465, 2024, {
    at: 'Weighted by migrant_origin, 107 countries of birth',
    note: 'Known by country of birth: 98%. Most come from India, 12%. For 2% we filled the numbers of the country of birth.',
  }),
  CHE: list.of(0.9368, 2024, {
    at: 'Weighted by migrant_origin, 45 countries of birth',
    note: 'Known by country of birth: 85%. Most come from Germany, 16%. For 3% we filled the numbers of the country of birth.',
  }),
  CHL: list.of(0.9355, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Venezuela, 29%. For 1% we filled the numbers of the country of birth.',
  }),
  CHN: list.of(0.9643, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Hong Kong, 31%. For 1% we filled the numbers of the country of birth.',
  }),
  CIV: list.of(0.9543, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Burkina Faso, 65%.',
  }),
  CMR: list.of(0.9582, 2024, {
    note: 'Known by country of birth: 97%. Most come from Central African Republic, 54%. For 55% we filled the numbers of the country of birth.',
  }),
  COD: list.of(0.9426, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Central African Republic, 35%. For 45% we filled the numbers of the country of birth.',
  }),
  COG: list.of(0.9465, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Democratic Republic of the Congo, 45%. For 9% we filled the numbers of the country of birth.',
  }),
  COL: list.of(0.9444, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Venezuela, 96%.',
  }),
  COM: list.of(0.9659, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Madagascar, 86%. For 8% we filled the numbers of the country of birth.',
  }),
  CPV: list.of(0.956, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Guinea-Bissau, 38%. For 1% we filled the numbers of the country of birth.',
  }),
  CRI: list.of(0.9486, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Nicaragua, 71%. For 1% we filled the numbers of the country of birth.',
  }),
  CUB: list.of(0.9372, 2024, {
    at: 'Weighted by migrant_origin, 34 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Spain, 18%. For 1% we filled the numbers of the country of birth.',
  }),
  CYP: list.of(0.9327, 2024, {
    at: 'Weighted by migrant_origin, 55 countries of birth',
    note: 'Known by country of birth: 97%. Most come from United Kingdom, 19%. For 6% we filled the numbers of the country of birth.',
  }),
  CZE: list.of(0.9263, 2024, {
    at: 'Weighted by migrant_origin, 46 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Ukraine, 52%.',
  }),
  DEU: list.of(0.938, 2024, {
    at: 'Weighted by migrant_origin, 27 countries of birth',
    note: 'Known by country of birth: 81%. Most come from Poland, 14%. For 6% we filled the numbers of the country of birth.',
  }),
  DJI: list.of(0.896, 2024, {
    at: 'Weighted by migrant_origin, 3 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Somalia, 84%.',
  }),
  DNK: list.of(0.9368, 2024, {
    at: 'Weighted by migrant_origin, 88 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Poland, 6%. For 8% we filled the numbers of the country of birth.',
  }),
  DOM: list.of(0.8777, 2024, {
    note: 'Known by country of birth: 97%. Most come from Haiti, 75%. For 1% we filled the numbers of the country of birth.',
  }),
  DZA: list.of(0.9124, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Western Sahara, 67%. For 70% we filled the numbers of the country of birth.',
  }),
  ECU: list.of(0.9376, 2024, {
    note: 'Known by country of birth: 98%. Most come from Venezuela, 67%. For 2% we filled the numbers of the country of birth.',
  }),
  EGY: list.of(0.9143, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Sudan, 48%. For 22% we filled the numbers of the country of birth.',
  }),
  ESP: list.of(0.9398, 2024, {
    at: 'Weighted by migrant_origin, 47 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Morocco, 13%. For 3% we filled the numbers of the country of birth.',
  }),
  EST: list.of(0.9599, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 61%.',
  }),
  ETH: list.of(0.9298, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 97%. Most come from South Sudan, 39%. For 55% we filled the numbers of the country of birth.',
  }),
  FIN: list.of(0.9274, 2024, {
    at: 'Weighted by migrant_origin, 77 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Ukraine, 15%. For 2% we filled the numbers of the country of birth.',
  }),
  FJI: list.of(0.9565, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 87%. Most come from Australia, 16%. For 10% we filled the numbers of the country of birth.',
  }),
  FRA: list.of(0.9216, 2024, {
    at: 'Weighted by migrant_origin, 53 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Algeria, 17%. For 1% we filled the numbers of the country of birth.',
  }),
  GAB: list.of(0.9518, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Equatorial Guinea, 22%. For 22% we filled the numbers of the country of birth.',
  }),
  GBR: list.of(0.937, 2024, {
    at: 'Weighted by migrant_origin, 35 countries of birth',
    note: 'Known by country of birth: 74%. Most come from India, 12%.',
  }),
  GEO: list.of(0.9419, 2024, {
    at: 'Weighted by migrant_origin, 23 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Russian Federation, 49%.',
  }),
  GHA: list.of(0.9702, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 85%. Most come from Togo, 26%.',
  }),
  GIN: list.of(0.9497, 2024, {
    at: 'Weighted by migrant_origin, 35 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Mali, 41%. For 16% we filled the numbers of the country of birth.',
  }),
  GMB: list.of(0.9542, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Senegal, 63%.',
  }),
  GNB: list.of(0.9497, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Senegal, 54%.',
  }),
  GRC: list.of(0.9302, 2024, {
    at: 'Weighted by migrant_origin, 52 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Albania, 34%. For 3% we filled the numbers of the country of birth.',
  }),
  GTM: list.of(0.9602, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 97%. Most come from El Salvador, 25%. For 1% we filled the numbers of the country of birth.',
  }),
  GUM: list.of(0.9639, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Philippines, 40%. For 20% we filled the numbers of the country of birth.',
  }),
  GUY: list.of(0.9424, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Venezuela, 76%.',
  }),
  HKG: list.of(0.9561, 2024, {
    note: 'Known by country of birth: 98%. Most come from China, 83%.',
  }),
  HND: list.of(0.957, 2024, {
    at: 'Weighted by migrant_origin, 37 countries of birth',
    note: 'Known by country of birth: 99%. Most come from El Salvador, 23%. For 2% we filled the numbers of the country of birth.',
  }),
  HRV: list.of(0.9046, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bosnia and Herzegovina, 70%.',
  }),
  HTI: list.of(0.9429, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Venezuela, 14%. For 7% we filled the numbers of the country of birth.',
  }),
  HUN: list.of(0.9367, 2024, {
    at: 'Weighted by migrant_origin, 55 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Romania, 40%. For 1% we filled the numbers of the country of birth.',
  }),
  IDN: list.of(0.9648, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Malaysia, 39%.',
  }),
  IND: list.of(0.9458, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Bangladesh, 53%.',
  }),
  IRL: list.of(0.9401, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 85%. Most come from United Kingdom, 28%.',
  }),
  IRN: list.of(0.8794, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 100%. Most come from Afghanistan, 98%.',
  }),
  IRQ: list.of(0.9369, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Syria, 75%. For 76% we filled the numbers of the country of birth.',
  }),
  ISL: list.of(0.9523, 2024, {
    at: 'Weighted by migrant_origin, 71 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Poland, 33%. For 1% we filled the numbers of the country of birth.',
  }),
  ISR: list.of(0.9262, 2024, {
    at: 'Weighted by migrant_origin, 54 countries of birth',
    note: 'Known by country of birth: 81%. Most come from Morocco, 11%. For 1% we filled the numbers of the country of birth.',
  }),
  ITA: list.of(0.9379, 2024, {
    at: 'Weighted by migrant_origin, 77 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Romania, 14%. For 1% we filled the numbers of the country of birth.',
  }),
  JAM: list.of(0.9521, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 89%. Most come from United States, 30%. For 11% we filled the numbers of the country of birth.',
  }),
  JOR: list.of(0.8366, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Palestine, 47%. For 31% we filled the numbers of the country of birth.',
  }),
  JPN: list.of(0.9616, 2024, {
    at: 'Weighted by migrant_origin, 39 countries of birth',
    note: 'Known by country of birth: 97%. Most come from China, 24%. For 1% we filled the numbers of the country of birth.',
  }),
  KAZ: list.of(0.9589, 2024, {
    note: 'Known by country of birth: 95%. Most come from Uzbekistan, 38%.',
  }),
  KEN: list.of(0.9336, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Somalia, 43%. For 13% we filled the numbers of the country of birth.',
  }),
  KGZ: list.of(0.9597, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 56%. For 1% we filled the numbers of the country of birth.',
  }),
  KHM: list.of(0.9875, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Vietnam, 52%.',
  }),
  KOR: list.of(0.9643, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 89%. Most come from China, 47%.',
  }),
  KWT: list.of(0.9451, 2024, {
    at: 'Weighted by migrant_origin, 24 countries of birth',
    note: 'Known by country of birth: 95%. Most come from India, 39%. For 1% we filled the numbers of the country of birth.',
  }),
  LAO: list.of(0.9754, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Vietnam, 45%.',
  }),
  LBN: list.of(0.8725, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Syria, 56%. For 56% we filled the numbers of the country of birth.',
  }),
  LBR: list.of(0.9661, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Guinea, 33%.',
  }),
  LBY: list.of(0.8432, 2024, {
    at: 'Weighted by migrant_origin, 50 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Palestine, 37%. For 6% we filled the numbers of the country of birth.',
  }),
  LCA: list.of(0.9413, 2024, {
    at: 'Weighted by migrant_origin, 38 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Guyana, 28%. For 18% we filled the numbers of the country of birth.',
  }),
  LKA: list.of(0.9516, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 95%. Most come from India, 28%.',
  }),
  LSO: list.of(0.7605, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 60%. Most come from South Africa, 66%.',
  }),
  LTU: list.of(0.9509, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 32%.',
  }),
  LUX: list.of(0.9353, 2024, {
    at: 'Weighted by migrant_origin, 78 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Portugal, 26%. For 1% we filled the numbers of the country of birth.',
  }),
  LVA: list.of(0.9606, 2024, {
    at: 'Weighted by migrant_origin, 25 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 50%.',
  }),
  MAC: list.of(0.9563, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 88%. Most come from China, 84%.',
  }),
  MAR: list.of(0.9112, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 83%. Most come from France, 45%. For 4% we filled the numbers of the country of birth.',
  }),
  MDA: list.of(0.9139, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Ukraine, 80%.',
  }),
  MDG: list.of(0.9469, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 73%. Most come from Comoros, 47%.',
  }),
  MDV: list.of(0.9604, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Bangladesh, 62%.',
  }),
  MEX: list.of(0.9486, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 97%. Most come from United States, 49%. For 4% we filled the numbers of the country of birth.',
  }),
  MKD: list.of(0.9131, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Albania, 46%.',
  }),
  MLI: list.of(0.9524, 2024, {
    at: 'Weighted by migrant_origin, 51 countries of birth',
    note: "Known by country of birth: 95%. Most come from Côte d'Ivoire, 42%. For 2% we filled the numbers of the country of birth.",
  }),
  MLT: list.of(0.9397, 2024, {
    at: 'Weighted by migrant_origin, 63 countries of birth',
    note: 'Known by country of birth: 94%. Most come from United Kingdom, 29%. For 5% we filled the numbers of the country of birth.',
  }),
  MMR: list.of(0.9532, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 87%. Most come from China, 53%.',
  }),
  MNE: list.of(0.9133, 2024, {
    at: 'Weighted by migrant_origin, 23 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Bosnia and Herzegovina, 35%.',
  }),
  MNG: list.of(0.96, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 96%. Most come from China, 56%. For 3% we filled the numbers of the country of birth.',
  }),
  MOZ: list.of(0.9103, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Zimbabwe, 30%. For 5% we filled the numbers of the country of birth.',
  }),
  MRT: list.of(0.9537, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Mali, 66%. For 18% we filled the numbers of the country of birth.',
  }),
  MUS: list.of(0.9499, 2024, {
    at: 'Weighted by migrant_origin, 19 countries of birth',
    note: 'Known by country of birth: 94%. Most come from India, 32%.',
  }),
  MWI: list.of(0.9298, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Mozambique, 25%.',
  }),
  MYS: list.of(0.9564, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Indonesia, 50%.',
  }),
  NAM: list.of(0.8982, 2024, {
    at: 'Weighted by migrant_origin, 52 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Angola, 38%. For 1% we filled the numbers of the country of birth.',
  }),
  NCL: list.of(0.9325, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 94%. Most come from France, 68%. For 18% we filled the numbers of the country of birth.',
  }),
  NER: list.of(0.9623, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Nigeria, 46%.',
  }),
  NGA: list.of(0.9757, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 90%. Most come from Benin, 32%.',
  }),
  NIC: list.of(0.9492, 2024, {
    at: 'Weighted by migrant_origin, 40 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Honduras, 33%. For 3% we filled the numbers of the country of birth.',
  }),
  NLD: list.of(0.9335, 2024, {
    at: 'Weighted by migrant_origin, 40 countries of birth',
    note: 'Known by country of birth: 82%. Most come from Turkey, 9%. For 9% we filled the numbers of the country of birth.',
  }),
  NOR: list.of(0.9369, 2024, {
    at: 'Weighted by migrant_origin, 88 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Poland, 11%. For 6% we filled the numbers of the country of birth.',
  }),
  NPL: list.of(0.9555, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 97%. Most come from India, 90%.',
  }),
  NZL: list.of(0.935, 2024, {
    at: 'Weighted by migrant_origin, 47 countries of birth',
    note: 'Known by country of birth: 94%. Most come from United Kingdom, 18%. For 1% we filled the numbers of the country of birth.',
  }),
  OMN: list.of(0.9527, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 91%. Most come from India, 39%.',
  }),
  PAK: list.of(0.9138, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Afghanistan, 55%.',
  }),
  PAN: list.of(0.9423, 2024, {
    at: 'Weighted by migrant_origin, 43 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Venezuela, 39%. For 1% we filled the numbers of the country of birth.',
  }),
  PER: list.of(0.944, 2024, {
    note: 'Known by country of birth: 97%. Most come from Venezuela, 90%.',
  }),
  PHL: list.of(0.9577, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 79%. Most come from China, 40%.',
  }),
  PNG: list.of(0.9623, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Indonesia, 46%.',
  }),
  POL: list.of(0.9192, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Ukraine, 65%.',
  }),
  PRI: list.of(0.9548, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 96%. Most come from United States, 67%. For 6% we filled the numbers of the country of birth.',
  }),
  PRT: list.of(0.9236, 2024, {
    at: 'Weighted by migrant_origin, 45 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Angola, 18%.',
  }),
  PRY: list.of(0.9368, 2024, {
    note: 'Known by country of birth: 98%. Most come from Brazil, 48%.',
  }),
  PSE: list.of(0.9345, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Israel, 25%. For 2% we filled the numbers of the country of birth.',
  }),
  PYF: list.of(0.9227, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 92%. Most come from France, 81%. For 8% we filled the numbers of the country of birth.',
  }),
  QAT: list.of(0.9423, 2024, {
    at: 'Weighted by migrant_origin, 22 countries of birth',
    note: 'Known by country of birth: 98%. Most come from India, 32%. For 1% we filled the numbers of the country of birth.',
  }),
  ROU: list.of(0.9295, 2024, {
    at: 'Weighted by migrant_origin, 24 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Ukraine, 31%. For 1% we filled the numbers of the country of birth.',
  }),
  RUS: list.of(0.9279, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Ukraine, 40%.',
  }),
  RWA: list.of(0.968, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Democratic Republic of the Congo, 47%.',
  }),
  SAU: list.of(0.9249, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bangladesh, 18%. For 4% we filled the numbers of the country of birth.',
  }),
  SDN: list.of(0.9566, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 98%. Most come from South Sudan, 64%. For 83% we filled the numbers of the country of birth.',
  }),
  SEN: list.of(0.9435, 2024, {
    at: 'Weighted by migrant_origin, 25 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Guinea, 23%.',
  }),
  SGP: list.of(0.9594, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Malaysia, 58%.',
  }),
  SLB: list.of(0.9621, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 77%. Most come from Papua New Guinea, 28%. For 15% we filled the numbers of the country of birth.',
  }),
  SLE: list.of(0.9541, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Guinea, 68%.',
  }),
  SLV: list.of(0.9554, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Honduras, 28%.',
  }),
  SOM: list.of(0.915, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 60%. Most come from Ethiopia, 62%.',
  }),
  SRB: list.of(0.9181, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bosnia and Herzegovina, 40%.',
  }),
  STP: list.of(0.8867, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Republic of Cabo Verde, 59%. For 6% we filled the numbers of the country of birth.',
  }),
  SUR: list.of(0.9426, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 59%. Most come from Guyana, 48%.',
  }),
  SVK: list.of(0.9382, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Ukraine, 39%.',
  }),
  SVN: list.of(0.9149, 2024, {
    at: 'Weighted by migrant_origin, 29 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Bosnia and Herzegovina, 45%.',
  }),
  SWE: list.of(0.9283, 2024, {
    at: 'Weighted by migrant_origin, 55 countries of birth',
    note: 'Known by country of birth: 89%. Most come from Syria, 12%. For 15% we filled the numbers of the country of birth.',
  }),
  SWZ: list.of(0.8045, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 77%. Most come from South Africa, 50%.',
  }),
  TCD: list.of(0.9294, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Sudan, 86%. For 9% we filled the numbers of the country of birth.',
  }),
  TGO: list.of(0.9769, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Benin, 28%.',
  }),
  THA: list.of(0.973, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Myanmar, 59%.',
  }),
  TJK: list.of(0.9719, 2024, {
    at: 'Weighted by migrant_origin, 14 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Russian Federation, 86%.',
  }),
  TKM: list.of(0.9576, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Russian Federation, 39%.',
  }),
  TLS: list.of(0.9628, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 86%. Most come from Indonesia, 57%.',
  }),
  TON: list.of(0.951, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 28%. Most come from Fiji, 45%.',
  }),
  TTO: list.of(0.9332, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Venezuela, 34%. For 16% we filled the numbers of the country of birth.',
  }),
  TUN: list.of(0.8952, 2024, {
    note: 'Known by country of birth: 81%. Most come from Algeria, 23%. For 3% we filled the numbers of the country of birth.',
  }),
  TUR: list.of(0.9407, 2024, {
    at: 'Weighted by migrant_origin, 44 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Syria, 52%. For 52% we filled the numbers of the country of birth.',
  }),
  TZA: list.of(0.9636, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Burundi, 57%.',
  }),
  UGA: list.of(0.9506, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 97%. Most come from South Sudan, 46%. For 49% we filled the numbers of the country of birth.',
  }),
  UKR: list.of(0.9724, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Russian Federation, 73%.',
  }),
  URY: list.of(0.9306, 2024, {
    at: 'Weighted by migrant_origin, 16 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Argentina, 28%.',
  }),
  USA: list.of(0.9569, 2024, {
    at: 'Weighted by migrant_origin, 58 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Mexico, 23%. For 3% we filled the numbers of the country of birth.',
  }),
  UZB: list.of(0.9675, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Russian Federation, 80%.',
  }),
  VCT: list.of(0.9488, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 87%. Most come from Trinidad and Tobago, 25%. For 19% we filled the numbers of the country of birth.',
  }),
  VEN: list.of(0.922, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Colombia, 70%. For 2% we filled the numbers of the country of birth.',
  }),
  VNM: list.of(0.963, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 49%. Most come from China, 52%.',
  }),
  VUT: list.of(0.9422, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 73%. Most come from Australia, 28%. For 11% we filled the numbers of the country of birth.',
  }),
  WSM: list.of(0.9518, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 91%. Most come from American Samoa, 36%. For 41% we filled the numbers of the country of birth.',
  }),
  YEM: list.of(0.8956, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Somalia, 80%. For 2% we filled the numbers of the country of birth.',
  }),
  ZAF: list.of(0.9114, 2024, {
    at: 'Weighted by migrant_origin, 36 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Zimbabwe, 43%.',
  }),
  ZMB: list.of(0.9216, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 88%. Most come from Democratic Republic of the Congo, 30%.',
  }),
  ZWE: list.of(0.9216, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 72%. Most come from Mozambique, 41%.',
  }),
  ABW: list.of(0.9384, 2024, {
    at: 'Weighted by migrant_origin, 19 countries of birth',
    note: 'Known by country of birth: 95%. Most come from Venezuela, 34%. For 6% we filled the numbers of the country of birth.',
  }),
  AIA: list.of(0.9509, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 73%. Most come from Saint Kitts and Nevis, 23%. For 40% we filled the numbers of the country of birth.',
  }),
  AND: list.of(0.9153, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Spain, 52%.',
  }),
  ASM: list.of(0.9559, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Samoa, 69%.',
  }),
  ATG: list.of(0.9425, 2024, {
    at: 'Weighted by migrant_origin, 33 countries of birth',
    note: 'Known by country of birth: 98%. Most come from Guyana, 24%. For 28% we filled the numbers of the country of birth.',
  }),
  BMU: list.of(0.9489, 2024, {
    at: 'Weighted by migrant_origin, 27 countries of birth',
    note: 'Known by country of birth: 88%. Most come from United Kingdom, 22%.',
  }),
  CAF: list.of(0.9417, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 71%. Most come from Sudan, 33%. For 4% we filled the numbers of the country of birth.',
  }),
  COK: list.of(0.9465, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 83%. Most come from New Zealand, 66%. For 4% we filled the numbers of the country of birth.',
  }),
  CUW: list.of(0.9412, 2024, {
    at: 'Weighted by migrant_origin, 31 countries of birth',
    note: 'Known by country of birth: 93%. Most come from Venezuela, 31%. For 5% we filled the numbers of the country of birth.',
  }),
  CYM: list.of(0.9577, 2024, {
    at: 'Weighted by migrant_origin, 39 countries of birth',
    note: 'Known by country of birth: 99%. Most come from Jamaica, 40%. For 3% we filled the numbers of the country of birth.',
  }),
  DMA: list.of(0.9097, 2024, {
    at: 'Weighted by migrant_origin, 32 countries of birth',
    note: 'Known by country of birth: 80%. Most come from Haiti, 38%. For 16% we filled the numbers of the country of birth.',
  }),
  ERI: list.of(0.9394, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 86%. Most come from Somalia, 18%. For 11% we filled the numbers of the country of birth.',
  }),
  ESH: list.of(0.9487, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Senegal, 35%.',
  }),
  FLK: list.of(0.9457, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 96%. Most come from United Kingdom, 58%. For 21% we filled the numbers of the country of birth.',
  }),
  FRO: list.of(0.9418, 2024, {
    at: 'Weighted by migrant_origin, 30 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Denmark, 65%. For 3% we filled the numbers of the country of birth.',
  }),
  FSM: list.of(0.958, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 34%. Most come from Palau, 30%. For 53% we filled the numbers of the country of birth.',
  }),
  GRD: list.of(0.9404, 2024, {
    at: 'Weighted by migrant_origin, 15 countries of birth',
    note: 'Known by country of birth: 68%. Most come from Trinidad and Tobago, 47%. For 17% we filled the numbers of the country of birth.',
  }),
  GRL: list.of(0.9403, 2024, {
    note: 'Known by country of birth: 95%. Most come from Denmark, 81%. For 5% we filled the numbers of the country of birth.',
  }),
  IMN: list.of(0.945, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 87%. Most come from United Kingdom, 92%.',
  }),
  KIR: list.of(0.9494, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 84%. Most come from Nauru, 61%. For 72% we filled the numbers of the country of birth.',
  }),
  KNA: list.of(0.9397, 2024, {
    at: 'Weighted by migrant_origin, 13 countries of birth',
    note: 'Known by country of birth: 47%. Most come from Guyana, 22%. For 55% we filled the numbers of the country of birth.',
  }),
  LIE: list.of(0.9472, 2024, {
    at: 'Weighted by migrant_origin, 36 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Switzerland, 57%.',
  }),
  MCO: list.of(0.9299, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 52%. Most come from France, 57%.',
  }),
  MHL: list.of(0.9586, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 89%. Most come from United States, 49%. For 18% we filled the numbers of the country of birth.',
  }),
  MNP: list.of(0.9674, 2024, {
    at: 'Weighted by migrant_origin, 12 countries of birth',
    note: 'Known by country of birth: 96%. Most come from Philippines, 53%. For 12% we filled the numbers of the country of birth.',
  }),
  MSR: list.of(0.9429, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 83%. Most come from Dominica, 27%. For 48% we filled the numbers of the country of birth.',
  }),
  NIU: list.of(0.951, 2024, {
    at: 'Weighted by migrant_origin, 7 countries of birth',
    note: 'Known by country of birth: 90%. Most come from New Zealand, 65%. For 7% we filled the numbers of the country of birth.',
  }),
  NRU: list.of(0.9475, 2024, {
    at: 'Weighted by migrant_origin, 10 countries of birth',
    note: 'Known by country of birth: 58%. Most come from Iran, 28%. For 22% we filled the numbers of the country of birth.',
  }),
  PLW: list.of(0.9686, 2024, {
    at: 'Weighted by migrant_origin, 8 countries of birth',
    note: 'Known by country of birth: 97%. Most come from Philippines, 61%. For 18% we filled the numbers of the country of birth.',
  }),
  PRK: list.of(0.9581, 2024, {
    at: 'Weighted by migrant_origin, 20 countries of birth',
    note: 'Known by country of birth: 96%. Most come from China, 62%.',
  }),
  SHN: list.of(0.8933, 2024, {
    at: 'Weighted by migrant_origin, 2 countries of birth',
    note: 'Known by country of birth: 83%. Most come from United Kingdom, 79%.',
  }),
  SMR: list.of(0.9385, 2024, {
    at: 'Weighted by migrant_origin, 9 countries of birth',
    note: 'Known by country of birth: 94%. Most come from Italy, 91%.',
  }),
  SPM: list.of(0.9271, 2024, {
    at: 'Weighted by migrant_origin, 3 countries of birth',
    note: 'Known by country of birth: 94%. Most come from France, 74%.',
  }),
  SSD: list.of(0.9378, 2024, {
    at: 'Weighted by migrant_origin, 11 countries of birth',
    note: 'Known by country of birth: 100%. Most come from Sudan, 67%. For 1% we filled the numbers of the country of birth.',
  }),
  SXM: list.of(0.9382, 2024, {
    at: 'Weighted by migrant_origin, 31 countries of birth',
    note: 'Known by country of birth: 91%. Most come from Dominican Republic, 14%. For 41% we filled the numbers of the country of birth.',
  }),
  SYC: list.of(0.9504, 2024, {
    at: 'Weighted by migrant_origin, 26 countries of birth',
    note: 'Known by country of birth: 96%. Most come from India, 53%.',
  }),
  SYR: list.of(0.7527, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 92%. Most come from Palestine, 74%.',
  }),
  TCA: list.of(0.8749, 2024, {
    at: 'Weighted by migrant_origin, 6 countries of birth',
    note: 'Known by country of birth: 78%. Most come from Haiti, 78%.',
  }),
  TUV: list.of(0.9489, 2024, {
    at: 'Weighted by migrant_origin, 5 countries of birth',
    note: 'Known by country of birth: 53%. Most come from Kiribati, 49%. For 53% we filled the numbers of the country of birth.',
  }),
  VGB: list.of(0.9309, 2024, {
    at: 'Weighted by migrant_origin, 21 countries of birth',
    note: 'Known by country of birth: 85%. Most come from Guyana, 14%. For 22% we filled the numbers of the country of birth.',
  }),
  VIR: list.of(0.9476, 2024, {
    at: 'Weighted by migrant_origin, 18 countries of birth',
    note: 'Known by country of birth: 98%. Most come from United States, 30%. For 41% we filled the numbers of the country of birth.',
  }),
  WLF: list.of(0.9113, 2024, {
    at: 'Weighted by migrant_origin, 4 countries of birth',
    note: 'Known by country of birth: 97%. Most come from New Caledonia, 51%. For 52% we filled the numbers of the country of birth.',
  }),
} satisfies ByCountry;
