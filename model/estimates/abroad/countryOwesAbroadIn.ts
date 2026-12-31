/** What the country owes abroad, by the money it is owed in. For the euro and the dollar no part is called own. */
import { noneKnown, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.imfIipSplit,
  'IMF IIP, {code}, L_P, by kind, {year}; currencies of each kind from the sources in the note',
  {
    error: noneKnown,
    note: words(
      "Shares and stakes 50%: its own money, in which they are priced; bonds and loans 50%: own money filled, the rest as in the money of the state's debt abroad, ",
      { own: '{year}. This is its own money', rest: '{year}' },
    ),
    method: method.currencySharesFilled,
  },
);

export const countryOwesAbroadIn = {
  AGO: list.of({ other: 0.03657, EUR: 0.1022, own: 0.1687, USD: 0.6926 }, 2025, {
    note: words(
      "Shares and stakes 16%: its own money, in which they are priced; bonds and loans 84%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ARG: list.of({ other: 0.009292, EUR: 0.03635, own: 0.3363, USD: 0.6181 }, 2025, {
    note: words(
      "Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ARM: list.of({ other: 0.05866, EUR: 0.1469, own: 0.2773, USD: 0.5172 }, 2025, {
    note: words(
      "Shares and stakes 24%: its own money, in which they are priced; bonds and loans 76%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  AUS: list.of({ other: 0.03402, EUR: 0.07643, own: 0.6077, USD: 0.2818 }, 2025, {
    note: words(
      'Shares and stakes 44%: its own money, in which they are priced; bonds and loans 56%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  AUT: list.of({ other: 0.02992, EUR: 0.8884, USD: 0.0817 }, 2025, {
    note: words(
      'Shares and stakes 28%: its own money, in which they are priced; bonds and loans 72%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BEL: list.of({ other: 0.02823, EUR: 0.8947, USD: 0.07707 }, 2025, {
    note: words(
      'Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BEN: list.of({ other: 0.1458, EUR: 0.5008, own: 0.1063, USD: 0.2471 }, 2023, {
    note: words(
      "Shares and stakes 10%: its own money, in which they are priced; bonds and loans 90%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BFA: list.of({ other: 0.245, EUR: 0.07394, own: 0.1441, USD: 0.537 }, 2024, {
    note: words(
      'Shares and stakes 14%: its own money, in which they are priced; bonds and loans 86%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BGD: list.of({ other: 0.2154, EUR: 0.0221, own: 0.1386, USD: 0.6239 }, 2025, {
    note: words(
      "Shares and stakes 13%: its own money, in which they are priced; bonds and loans 87%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BGR: list.of({ other: 0.01346, EUR: 0.9498, USD: 0.03676 }, 2025, {
    note: words(
      'Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BHR: list.of({ other: 0.04192, EUR: 0.09419, own: 0.5166, USD: 0.3473 }, 2024, {
    note: words(
      'Shares and stakes 31%: its own money, in which they are priced; bonds and loans 69%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BIH: list.of({ other: 0.03025, EUR: 0.4003, own: 0.4347, USD: 0.1347 }, 2025, {
    note: words(
      "Shares and stakes 41%: its own money, in which they are priced; bonds and loans 59%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BLR: list.of({ other: 0.06032, EUR: 0.02458, own: 0.3479, USD: 0.5672 }, 2025, {
    note: words(
      "Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BOL: list.of({ other: 0.01218, EUR: 0.04181, own: 0.329, USD: 0.617 }, 2025, {
    note: words(
      "Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BTN: list.of({ other: 0.6722, EUR: 0.0004492, own: 0.02978, USD: 0.2976 }, 2023, {
    note: words(
      "Shares and stakes 2%: its own money, in which they are priced; bonds and loans 98%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BWA: list.of({ other: 0.29, EUR: 0.0001535, own: 0.5205, USD: 0.1894 }, 2025),
  CHL: list.of({ other: 0.03774, EUR: 0.08478, own: 0.5648, USD: 0.3126 }, 2025, {
    note: words(
      'Shares and stakes 52%: its own money, in which they are priced; bonds and loans 48%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  CHN: list.of({ other: 0.05185, EUR: 0.01466, own: 0.7112, USD: 0.2223 }, 2025, {
    note: words(
      "Shares and stakes 70%: its own money, in which they are priced; bonds and loans 30%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  CIV: list.of({ other: 0.1034, EUR: 0.479, own: 0.1674, USD: 0.2502 }, 2024, {
    note: words(
      "Shares and stakes 16%: its own money, in which they are priced; bonds and loans 84%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  CMR: list.of({ other: 0.1286, EUR: 0.04257, own: 0.2577, USD: 0.5711 }, 2024, {
    note: words(
      'Shares and stakes 25%: its own money, in which they are priced; bonds and loans 75%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  COL: list.of({ other: 0.003648, EUR: 0.03012, own: 0.6105, USD: 0.3557 }, 2025, {
    note: words(
      "Shares and stakes 51%: its own money, in which they are priced; bonds and loans 49%: own money from the World Bank, 2025Q4, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  CPV: list.of({ other: 0.1176, EUR: 0.1633, own: 0.5276, USD: 0.1915 }, 2025),
  CRI: list.of({ other: 0.03445, EUR: 0.0774, own: 0.6028, USD: 0.2854 }, 2025, {
    note: words(
      'Shares and stakes 60%: its own money, in which they are priced; bonds and loans 40%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  CYP: list.of({ other: 0.07254, EUR: 0.7294, USD: 0.1981 }, 2025, {
    note: words(
      'Shares and stakes 64%: its own money, in which they are priced; bonds and loans 36%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  DJI: list.of({ other: 0.2414, EUR: 0.06087, own: 0.006694, USD: 0.6911 }, 2025, {
    note: words(
      "Bonds and loans 100%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  DNK: list.of({ other: 0.03328, EUR: 0.07476, own: 0.6163, USD: 0.2757 }, 2025, {
    note: words(
      'Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  DOM: list.of({ other: 0.06164, EUR: 0.008364, own: 0.5341, USD: 0.3959 }, 2025, {
    note: words(
      "Shares and stakes 51%: its own money, in which they are priced; bonds and loans 49%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  DZA: list.of({ other: 0.3897, EUR: 0.06071, own: 0.5496, USD: 0 }, 2025, {
    note: words(
      "Shares and stakes 53%: its own money, in which they are priced; bonds and loans 47%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ECU: list.of({ other: 0.01183, EUR: 0.003012, USD: 0.9852 }, 2025, {
    note: words(
      "Shares and stakes 19%: its own money, in which they are priced; bonds and loans 81%: the money of the state's debt abroad, ",
      { rest: '2025', USD: '2025. This is its own money' },
    ),
  }),
  EGY: list.of({ other: 0.05003, EUR: 0.06544, own: 0.6278, USD: 0.2568 }, 2025, {
    note: words(
      "Shares and stakes 63%: its own money, in which they are priced; bonds and loans 37%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  EST: list.of({ other: 0.02266, EUR: 0.9155, USD: 0.06188 }, 2025, {
    note: words(
      'Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  FIN: list.of({ other: 0.05256, EUR: 0.8039, USD: 0.1435 }, 2025, {
    note: words(
      'Shares and stakes 35%: its own money, in which they are priced; bonds and loans 65%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  FJI: list.of({ other: 0.06345, EUR: 0, own: 0.6044, USD: 0.3321 }, 2025, {
    note: words(
      "Shares and stakes 59%: its own money, in which they are priced; bonds and loans 41%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  FRA: list.of({ other: 0.05654, EUR: 0.7891, USD: 0.1544 }, 2025, {
    note: words(
      'Shares and stakes 25%: its own money, in which they are priced; bonds and loans 75%: own money from the IMF, 2026-Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  GBR: list.of({ other: 0.04138, EUR: 0.09297, own: 0.5228, USD: 0.3428 }, 2025, {
    note: words(
      'Shares and stakes 31%: its own money, in which they are priced; bonds and loans 69%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  GEO: list.of({ other: 0.01828, EUR: 0.14, own: 0.5743, USD: 0.2675 }, 2025, {
    note: words(
      "Shares and stakes 49%: its own money, in which they are priced; bonds and loans 51%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GHA: list.of({ other: 0.06031, EUR: 0.1293, own: 0.2791, USD: 0.5313 }, 2025, {
    note: words(
      "Shares and stakes 27%: its own money, in which they are priced; bonds and loans 73%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GIN: list.of({ other: 0.1203, EUR: 0.3478, own: 0.1721, USD: 0.3598 }, 2025, {
    note: words(
      "Shares and stakes 17%: its own money, in which they are priced; bonds and loans 83%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GMB: list.of({ other: 0.3852, EUR: 0.05177, own: 0.2318, USD: 0.3312 }, 2024, {
    note: words(
      "Shares and stakes 23%: its own money, in which they are priced; bonds and loans 77%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GNB: list.of({ other: 0.318, EUR: 0, own: 0.2052, USD: 0.4768 }, 2024, {
    note: words(
      "Shares and stakes 20%: its own money, in which they are priced; bonds and loans 80%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GRC: list.of({ other: 0.03399, EUR: 0.8732, USD: 0.0928 }, 2025, {
    note: words(
      'Shares and stakes 18%: its own money, in which they are priced; bonds and loans 82%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  GTM: list.of({ other: 0.003506, EUR: 0.001921, own: 0.481, USD: 0.5136 }, 2025, {
    note: words(
      "Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GUY: list.of({ other: 0.04323, EUR: 0.04485, own: 0.6762, USD: 0.2357 }, 2022, {
    note: words(
      "Shares and stakes 53%: its own money, in which they are priced; bonds and loans 47%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  HKG: list.of({ other: 0.0289, EUR: 0.06492, own: 0.6668, USD: 0.2394 }, 2025, {
    note: words(
      'Shares and stakes 59%: its own money, in which they are priced; bonds and loans 41%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  HND: list.of({ other: 0.0269, EUR: 0.01337, own: 0.3328, USD: 0.627 }, 2025, {
    note: words(
      "Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  HRV: list.of({ other: 0.003585, EUR: 0.9866, USD: 0.009787 }, 2025, {
    note: words(
      'Shares and stakes 48%: its own money, in which they are priced; bonds and loans 52%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  HTI: list.of({ other: 0.06001, EUR: 0, own: 0.5975, USD: 0.3425 }, 2024, {
    note: words(
      "Shares and stakes 59%: its own money, in which they are priced; bonds and loans 41%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  IND: list.of({ other: 0.06119, EUR: 0.01804, own: 0.612, USD: 0.3088 }, 2025, {
    note: words(
      "Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  IRL: list.of({ other: 0.01186, EUR: 0.9558, USD: 0.03238 }, 2025, {
    note: words(
      'Shares and stakes 72%: its own money, in which they are priced; bonds and loans 28%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  ISR: list.of({ other: 0.01532, EUR: 0.03443, own: 0.8233, USD: 0.1269 }, 2025, {
    note: words(
      'Shares and stakes 75%: its own money, in which they are priced; bonds and loans 25%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  ITA: list.of({ other: 0.03109, EUR: 0.884, USD: 0.08488 }, 2025, {
    note: words(
      'Shares and stakes 25%: its own money, in which they are priced; bonds and loans 75%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  JAM: list.of({ other: 0.0142, EUR: 0.0008185, own: 0.641, USD: 0.344 }, 2025, {
    note: words(
      "Shares and stakes 62%: its own money, in which they are priced; bonds and loans 38%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  JOR: list.of({ other: 0.03964, EUR: 0.06835, own: 0.5515, USD: 0.3405 }, 2025, {
    note: words(
      "Shares and stakes 53%: its own money, in which they are priced; bonds and loans 47%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KAZ: list.of({ other: 0.02392, EUR: 0.03345, own: 0.3993, USD: 0.5434 }, 2025, {
    note: words(
      "Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KEN: list.of({ other: 0.2278, EUR: 0.07116, own: 0.1148, USD: 0.5862 }, 2025, {
    note: words(
      "Shares and stakes 11%: its own money, in which they are priced; bonds and loans 89%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KGZ: list.of({ other: 0.1381, EUR: 0.03652, own: 0.2385, USD: 0.5869 }, 2025, {
    note: words(
      "Shares and stakes 23%: its own money, in which they are priced; bonds and loans 77%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KHM: list.of({ other: 0.07366, EUR: 0.01731, own: 0.746, USD: 0.1631 }, 2025, {
    note: words(
      "Shares and stakes 74%: its own money, in which they are priced; bonds and loans 26%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KWT: list.of({ other: 0.0488, EUR: 0.1096, own: 0.4373, USD: 0.4043 }, 2025, {
    note: words(
      'Shares and stakes 19%: its own money, in which they are priced; bonds and loans 81%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  LBR: list.of({ other: 0.2337, EUR: 0.03751, own: 0.02139, USD: 0.7074 }, 2025, {
    note: words(
      "Shares and stakes 1%: its own money, in which they are priced; bonds and loans 99%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  LCA: list.of({ other: 0.01739, EUR: 0.0001379, own: 0.5227, USD: 0.4597 }, 2025),
  LKA: list.of({ other: 0.1426, EUR: 0.02988, own: 0.1876, USD: 0.6399 }, 2025, {
    note: words(
      "Shares and stakes 18%: its own money, in which they are priced; bonds and loans 82%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  LSO: list.of({ other: 0.278, EUR: 0.05559, own: 0.2227, USD: 0.4436 }, 2025, {
    note: words(
      "Shares and stakes 22%: its own money, in which they are priced; bonds and loans 78%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  LTU: list.of({ other: 0.01702, EUR: 0.9365, USD: 0.04648 }, 2025, {
    note: words(
      'Shares and stakes 35%: its own money, in which they are priced; bonds and loans 65%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  LUX: list.of({ other: 0.01091, EUR: 0.9593, USD: 0.0298 }, 2025, {
    note: words(
      'Shares and stakes 74%: its own money, in which they are priced; bonds and loans 26%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  LVA: list.of({ other: 0.02671, EUR: 0.9004, USD: 0.07292 }, 2025, {
    note: words(
      'Shares and stakes 36%: its own money, in which they are priced; bonds and loans 64%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  MAR: list.of({ other: 0.08651, EUR: 0.1921, own: 0.4757, USD: 0.2457 }, 2025, {
    note: words(
      "Shares and stakes 47%: its own money, in which they are priced; bonds and loans 53%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MDA: list.of({ other: 0.05764, EUR: 0.4052, own: 0.2761, USD: 0.2611 }, 2025, {
    note: words(
      "Shares and stakes 27%: its own money, in which they are priced; bonds and loans 73%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MDG: list.of({ other: 0.2392, EUR: 0.09954, own: 0.1787, USD: 0.4826 }, 2025, {
    note: words(
      "Shares and stakes 17%: its own money, in which they are priced; bonds and loans 83%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MEX: list.of({ other: 0.004538, EUR: 0.03496, own: 0.6638, USD: 0.2967 }, 2025, {
    note: words(
      "Shares and stakes 59%: its own money, in which they are priced; bonds and loans 41%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MKD: list.of({ other: 0.00179, EUR: 0.5058, own: 0.3475, USD: 0.1449 }, 2025, {
    note: words(
      "Shares and stakes 34%: its own money, in which they are priced; bonds and loans 66%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MLI: list.of({ other: 0.2928, EUR: 0.07419, own: 0.2029, USD: 0.4301 }, 2023, {
    note: words(
      "Shares and stakes 20%: its own money, in which they are priced; bonds and loans 80%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MLT: list.of({ other: 0.01157, EUR: 0.9569, USD: 0.03158 }, 2025, {
    note: words(
      'Shares and stakes 72%: its own money, in which they are priced; bonds and loans 28%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  MNE: list.of({ other: 6.723e-7, EUR: 0.7993, USD: 0.2007 }, 2025, {
    note: words(
      "Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: the money of the state's debt abroad, ",
      { rest: '2025', EUR: '2025. This is its own money' },
    ),
  }),
  MNG: list.of({ other: 0.0791, EUR: 0.02826, own: 0.3175, USD: 0.5751 }, 2025, {
    note: words(
      "Shares and stakes 31%: its own money, in which they are priced; bonds and loans 69%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MOZ: list.of({ other: 0.2432, EUR: 0.07531, own: 0.1253, USD: 0.5561 }, 2025, {
    note: words(
      "Shares and stakes 12%: its own money, in which they are priced; bonds and loans 88%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MUS: list.of({ other: 0.1252, EUR: 0.0623, own: 0.6691, USD: 0.1433 }, 2025, {
    note: words(
      "Shares and stakes 65%: its own money, in which they are priced; bonds and loans 35%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MWI: list.of({ other: 0.2176, EUR: 0.05943, own: 0.1817, USD: 0.5413 }, 2025, {
    note: words(
      "Shares and stakes 18%: its own money, in which they are priced; bonds and loans 82%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MYS: list.of({ other: 0.04336, EUR: 0.02982, own: 0.4824, USD: 0.4444 }, 2025, {
    note: words(
      'Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  NAM: list.of({ other: 0.09752, EUR: 0.03228, own: 0.4371, USD: 0.4331 }, 2025, {
    note: words(
      'Shares and stakes 44%: its own money, in which they are priced; bonds and loans 56%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  NER: list.of({ other: 0.2949, EUR: 0.1086, own: 0.06702, USD: 0.5295 }, 2024, {
    note: words(
      "Shares and stakes 6%: its own money, in which they are priced; bonds and loans 94%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  NGA: list.of({ other: 0.06137, EUR: 0.05674, own: 0.282, USD: 0.5999 }, 2025, {
    note: words(
      "Shares and stakes 28%: its own money, in which they are priced; bonds and loans 72%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  NIC: list.of({ other: 0.03526, EUR: 0.01836, own: 0.4615, USD: 0.4849 }, 2025, {
    note: words(
      "Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  NOR: list.of({ other: 0.04365, EUR: 0.09806, own: 0.4967, USD: 0.3616 }, 2025, {
    note: words(
      'Shares and stakes 28%: its own money, in which they are priced; bonds and loans 72%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  NPL: list.of({ other: 0.2006, EUR: 0.002242, own: 0.1515, USD: 0.6457 }, 2025, {
    note: words(
      "Shares and stakes 15%: its own money, in which they are priced; bonds and loans 85%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  NZL: list.of({ other: 0.02427, EUR: 0.05453, own: 0.7201, USD: 0.2011 }, 2025, {
    note: words(
      'Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  OMN: list.of({ other: 0.02337, EUR: 0.0525, own: 0.7306, USD: 0.1936 }, 2025, {
    note: words(
      'Shares and stakes 61%: its own money, in which they are priced; bonds and loans 39%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  PAK: list.of({ other: 0.1064, EUR: 0.02045, own: 0.2109, USD: 0.6622 }, 2025, {
    note: words(
      "Shares and stakes 21%: its own money, in which they are priced; bonds and loans 79%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  PAN: list.of({ other: 0.0676, EUR: 0.1519, USD: 0.7805 }, 2025, {
    note: words(
      'Shares and stakes 22%: its own money, in which they are priced; bonds and loans 78%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  PER: list.of({ other: 0.003683, EUR: 0.04894, own: 0.5464, USD: 0.4009 }, 2025, {
    note: words(
      "Shares and stakes 54%: its own money, in which they are priced; bonds and loans 46%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  PHL: list.of({ other: 0.0773, EUR: 0.04736, own: 0.3225, USD: 0.5528 }, 2025, {
    note: words(
      "Shares and stakes 30%: its own money, in which they are priced; bonds and loans 70%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  PRT: list.of({ other: 0.02714, EUR: 0.8988, USD: 0.07409 }, 2025, {
    note: words(
      'Shares and stakes 35%: its own money, in which they are priced; bonds and loans 65%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  PRY: list.of({ other: 0.005953, EUR: 0.0004069, own: 0.3033, USD: 0.6904 }, 2025, {
    note: words(
      "Shares and stakes 27%: its own money, in which they are priced; bonds and loans 73%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ROU: list.of({ other: 0.0533, EUR: 0.1198, own: 0.3854, USD: 0.4416 }, 2025, {
    note: words(
      'Shares and stakes 30%: its own money, in which they are priced; bonds and loans 70%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  RUS: list.of({ other: 0.02113, EUR: 0.04746, own: 0.7564, USD: 0.175 }, 2025, {
    note: words(
      'Shares and stakes 54%: its own money, in which they are priced; bonds and loans 46%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  RWA: list.of({ other: 0.2163, EUR: 0.09293, own: 0.1748, USD: 0.516 }, 2025, {
    note: words(
      "Shares and stakes 17%: its own money, in which they are priced; bonds and loans 83%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  SAU: list.of({ other: 0.03315, EUR: 0.07448, own: 0.6178, USD: 0.2746 }, 2025, {
    note: words(
      'Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SGP: list.of({ other: 0.02686, EUR: 0.06035, own: 0.6902, USD: 0.2225 }, 2025, {
    note: words(
      'Shares and stakes 56%: its own money, in which they are priced; bonds and loans 44%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SLB: list.of({ other: 0.1065, EUR: 0.0005541, own: 0.4944, USD: 0.3985 }, 2025, {
    note: words(
      "Shares and stakes 49%: its own money, in which they are priced; bonds and loans 51%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  SLE: list.of({ other: 0.1517, EUR: 0.02636, own: 0.4682, USD: 0.3537 }, 2024, {
    note: words(
      "Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  SLV: list.of({ other: 0.3145, EUR: 0.3609, USD: 0.3246 }, 2025, {
    note: words(
      "Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', USD: '2025. This is its own money' },
    ),
  }),
  SRB: list.of({ other: 0.006119, EUR: 0.2727, own: 0.4943, USD: 0.2269 }, 2025, {
    note: words(
      "Shares and stakes 47%: its own money, in which they are priced; bonds and loans 53%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  STP: list.of({ other: 0.09014, EUR: 0.02984, own: 0.4797, USD: 0.4003 }, 2024, {
    note: words(
      'Shares and stakes 48%: its own money, in which they are priced; bonds and loans 52%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SUR: list.of({ other: 0.06239, EUR: 0.01885, own: 0.2211, USD: 0.6977 }, 2025, {
    note: words(
      "Shares and stakes 18%: its own money, in which they are priced; bonds and loans 82%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  SVK: list.of({ other: 0.01065, EUR: 0.9603, USD: 0.02907 }, 2025, {
    note: words(
      'Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SVN: list.of({ other: 0.02914, EUR: 0.8913, USD: 0.07956 }, 2025, {
    note: words(
      'Shares and stakes 30%: its own money, in which they are priced; bonds and loans 70%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SWE: list.of({ other: 0.03292, EUR: 0.07396, own: 0.6204, USD: 0.2727 }, 2025, {
    note: words(
      'Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SWZ: list.of({ other: 0.2764, EUR: 0.03313, own: 0.2915, USD: 0.399 }, 2025, {
    note: words(
      "Shares and stakes 29%: its own money, in which they are priced; bonds and loans 71%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  THA: list.of({ other: 0.01104, EUR: 0.00001685, own: 0.7753, USD: 0.2136 }, 2025, {
    note: words(
      "Shares and stakes 67%: its own money, in which they are priced; bonds and loans 33%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  TJK: list.of({ other: 0.2057, EUR: 0.03658, own: 0.2831, USD: 0.4747 }, 2025, {
    note: words(
      "Shares and stakes 28%: its own money, in which they are priced; bonds and loans 72%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  TLS: list.of({ other: 0.02367, EUR: 0, USD: 0.9763 }, 2025, {
    note: words(
      "Shares and stakes 71%: its own money, in which they are priced; bonds and loans 29%: the money of the state's debt abroad, ",
      { rest: '2025', USD: '2025. This is its own money' },
    ),
  }),
  TON: list.of({ other: 0.4145, EUR: 0, own: 0.319, USD: 0.2666 }, 2024, {
    note: words(
      "Shares and stakes 29%: its own money, in which they are priced; bonds and loans 71%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  TTO: list.of({ other: 0.03804, EUR: 0.08547, own: 0.5613, USD: 0.3152 }, 2025, {
    note: words(
      'Shares and stakes 37%: its own money, in which they are priced; bonds and loans 63%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  TUN: list.of({ other: 0.1236, EUR: 0.1935, own: 0.5111, USD: 0.1718 }, 2025, {
    note: words(
      "Shares and stakes 51%: its own money, in which they are priced; bonds and loans 49%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  TZA: list.of({ other: 0.1731, EUR: 0.04196, own: 0.2229, USD: 0.5621 }, 2025, {
    note: words(
      "Shares and stakes 22%: its own money, in which they are priced; bonds and loans 78%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  UGA: list.of({ other: 0.09614, EUR: 0.08585, own: 0.4979, USD: 0.3201 }, 2025, {
    note: words(
      "Shares and stakes 49%: its own money, in which they are priced; bonds and loans 51%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  UKR: list.of({ other: 0.05425, EUR: 0.502, own: 0.1754, USD: 0.2684 }, 2025, {
    note: words(
      "Shares and stakes 17%: its own money, in which they are priced; bonds and loans 83%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  URY: list.of({ other: 0.03987, EUR: 0.08958, own: 0.5402, USD: 0.3303 }, 2025, {
    note: words(
      'Shares and stakes 50%: its own money, in which they are priced; bonds and loans 50%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  UZB: list.of({ other: 0.0909, EUR: 0.08254, own: 0.1804, USD: 0.6462 }, 2025, {
    note: words(
      "Shares and stakes 17%: its own money, in which they are priced; bonds and loans 83%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  VCT: list.of({ other: 0.007928, EUR: 0.05493, own: 0.5681, USD: 0.369 }, 2025, {
    note: words(
      "Shares and stakes 55%: its own money, in which they are priced; bonds and loans 45%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  VUT: list.of({ other: 0.2161, EUR: 0, own: 0.4549, USD: 0.329 }, 2022, {
    note: words(
      "Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  WSM: list.of({ other: 0.5061, EUR: 0, own: 0.1934, USD: 0.3005 }, 2025, {
    note: words(
      "Shares and stakes 15%: its own money, in which they are priced; bonds and loans 85%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ZAF: list.of({ other: 0.008199, EUR: 0.005633, own: 0.7981, USD: 0.1881 }, 2025, {
    note: words(
      "Shares and stakes 58%: its own money, in which they are priced; bonds and loans 42%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ZMB: list.of({ other: 0.09026, EUR: 0.02243, own: 0.3329, USD: 0.5544 }, 2025, {
    note: words(
      "Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ABW: list.of({ other: 0.01914, EUR: 0.04299, own: 0.7793, USD: 0.1585 }, 2023, {
    note: words(
      'Shares and stakes 68%: its own money, in which they are priced; bonds and loans 32%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  AND: list.of({ other: 0.02813, EUR: 0.8951, USD: 0.0768 }, 2025, {
    note: words(
      'Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  ATG: list.of({ other: 0.02271, EUR: 0.05101, own: 0.7382, USD: 0.1881 }, 2025, {
    note: words(
      'Shares and stakes 62%: its own money, in which they are priced; bonds and loans 38%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BMU: list.of({ other: 0.05926, EUR: 0.1331, USD: 0.8076 }, 2025, {
    note: words(
      'Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  CUW: list.of({ other: 0.05071, EUR: 0.1139, own: 0.4153, USD: 0.4201 }, 2024, {
    note: words(
      'Shares and stakes 16%: its own money, in which they are priced; bonds and loans 84%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  CYM: list.of({ other: 0.06518, EUR: 0.1464, USD: 0.7884 }, 2024, {
    note: words(
      'Shares and stakes 25%: its own money, in which they are priced; bonds and loans 75%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  DMA: list.of({ other: 0.04862, EUR: 0.0006382, own: 0.5056, USD: 0.4451 }, 2025, {
    note: words(
      "Shares and stakes 48%: its own money, in which they are priced; bonds and loans 52%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GRD: list.of({ other: 0.1035, EUR: 0.007431, own: 0.6418, USD: 0.2472 }, 2025, {
    note: words(
      "Shares and stakes 62%: its own money, in which they are priced; bonds and loans 38%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KIR: list.of({ other: 0.4587, EUR: 0.03755, USD: 0.5037 }, 2025, {
    note: words(
      'Shares and stakes 34%: its own money, in which they are priced; bonds and loans 66%: own money filled, the rest as in the middle of similar ',
      { other: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  KNA: list.of({ other: 0.0203, EUR: 0.0456, own: 0.766, USD: 0.1681 }, 2025, {
    note: words(
      'Shares and stakes 66%: its own money, in which they are priced; bonds and loans 34%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  MHL: list.of({ other: 0.07386, EUR: 0.05079, USD: 0.8754 }, 2024, {
    note: words(
      'Shares and stakes 12%: its own money, in which they are priced; bonds and loans 88%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  NRU: list.of({ other: 0.4286, EUR: 0.1219, USD: 0.4495 }, 2024, {
    note: words(
      'Shares and stakes 10%: its own money, in which they are priced; bonds and loans 90%: own money filled, the rest as in the middle of similar ',
      { other: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  PLW: list.of({ other: 0.01499, EUR: 0.03367, USD: 0.9513 }, 2025, {
    note: words(
      'Shares and stakes 83%: its own money, in which they are priced; bonds and loans 17%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SMR: list.of({ other: 0.02554, EUR: 0.9047, USD: 0.06973 }, 2024, {
    note: words(
      'Shares and stakes 39%: its own money, in which they are priced; bonds and loans 61%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SXM: list.of({ other: 0.1698, EUR: 0.05621, own: 0.01984, USD: 0.7541 }, 2024, {
    note: words(
      'Shares and stakes 1%: its own money, in which they are priced; bonds and loans 99%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SYC: list.of({ other: 0.0486, EUR: 0.1092, own: 0.4396, USD: 0.4026 }, 2025, {
    note: words(
      'Shares and stakes 20%: its own money, in which they are priced; bonds and loans 80%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  TUV: list.of({ other: 0.1261, EUR: 0.05496, USD: 0.8189 }, 2023, {
    note: words('Bonds and loans 100%: own money filled, the rest as in the middle of similar ', {
      other: 'countries. This is its own money',
      rest: 'countries',
    }),
  }),
} satisfies ByCountry;
