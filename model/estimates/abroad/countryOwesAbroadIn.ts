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
  AGO: list.of({ own: 0.1687, USD: 0.6926, EUR: 0.1022, other: 0.03657 }, 2025, {
    note: words(
      "Shares and stakes 16%: its own money, in which they are priced; bonds and loans 84%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ARG: list.of({ own: 0.3363, USD: 0.6181, EUR: 0.03635, other: 0.009292 }, 2025, {
    note: words(
      "Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ARM: list.of({ own: 0.2773, USD: 0.5172, EUR: 0.1469, other: 0.05866 }, 2025, {
    note: words(
      "Shares and stakes 24%: its own money, in which they are priced; bonds and loans 76%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  AUS: list.of({ own: 0.6077, USD: 0.2818, EUR: 0.07643, other: 0.03402 }, 2025, {
    note: words(
      'Shares and stakes 44%: its own money, in which they are priced; bonds and loans 56%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  AUT: list.of({ USD: 0.0817, EUR: 0.8884, other: 0.02992 }, 2025, {
    note: words(
      'Shares and stakes 28%: its own money, in which they are priced; bonds and loans 72%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BEL: list.of({ USD: 0.07707, EUR: 0.8947, other: 0.02823 }, 2025, {
    note: words(
      'Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BEN: list.of({ own: 0.1063, USD: 0.2471, EUR: 0.5008, other: 0.1458 }, 2023, {
    note: words(
      "Shares and stakes 10%: its own money, in which they are priced; bonds and loans 90%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BFA: list.of({ own: 0.1441, USD: 0.537, EUR: 0.07394, other: 0.245 }, 2024, {
    note: words(
      'Shares and stakes 14%: its own money, in which they are priced; bonds and loans 86%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BGD: list.of({ own: 0.1386, USD: 0.6239, EUR: 0.0221, other: 0.2154 }, 2025, {
    note: words(
      "Shares and stakes 13%: its own money, in which they are priced; bonds and loans 87%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BGR: list.of({ USD: 0.03676, EUR: 0.9498, other: 0.01346 }, 2025, {
    note: words(
      'Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BHR: list.of({ own: 0.5166, USD: 0.3473, EUR: 0.09419, other: 0.04192 }, 2024, {
    note: words(
      'Shares and stakes 31%: its own money, in which they are priced; bonds and loans 69%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BIH: list.of({ own: 0.4347, USD: 0.1347, EUR: 0.4003, other: 0.03025 }, 2025, {
    note: words(
      "Shares and stakes 41%: its own money, in which they are priced; bonds and loans 59%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BLR: list.of({ own: 0.3479, USD: 0.5672, EUR: 0.02458, other: 0.06032 }, 2025, {
    note: words(
      "Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BOL: list.of({ own: 0.329, USD: 0.617, EUR: 0.04181, other: 0.01218 }, 2025, {
    note: words(
      "Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BTN: list.of({ own: 0.02978, USD: 0.2976, EUR: 0.0004492, other: 0.6722 }, 2023, {
    note: words(
      "Shares and stakes 2%: its own money, in which they are priced; bonds and loans 98%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  BWA: list.of({ own: 0.5205, USD: 0.1894, EUR: 0.0001535, other: 0.29 }, 2025),
  CHL: list.of({ own: 0.5648, USD: 0.3126, EUR: 0.08478, other: 0.03774 }, 2025, {
    note: words(
      'Shares and stakes 52%: its own money, in which they are priced; bonds and loans 48%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  CHN: list.of({ own: 0.7112, USD: 0.2223, EUR: 0.01466, other: 0.05185 }, 2025, {
    note: words(
      "Shares and stakes 70%: its own money, in which they are priced; bonds and loans 30%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  CIV: list.of({ own: 0.1674, USD: 0.2502, EUR: 0.479, other: 0.1034 }, 2024, {
    note: words(
      "Shares and stakes 16%: its own money, in which they are priced; bonds and loans 84%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  CMR: list.of({ own: 0.2577, USD: 0.5711, EUR: 0.04257, other: 0.1286 }, 2024, {
    note: words(
      'Shares and stakes 25%: its own money, in which they are priced; bonds and loans 75%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  COL: list.of({ own: 0.6105, USD: 0.3557, EUR: 0.03012, other: 0.003648 }, 2025, {
    note: words(
      "Shares and stakes 51%: its own money, in which they are priced; bonds and loans 49%: own money from the World Bank, 2025Q4, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  CPV: list.of({ own: 0.5276, USD: 0.1915, EUR: 0.1633, other: 0.1176 }, 2025),
  CRI: list.of({ own: 0.6028, USD: 0.2854, EUR: 0.0774, other: 0.03445 }, 2025, {
    note: words(
      'Shares and stakes 60%: its own money, in which they are priced; bonds and loans 40%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  CYP: list.of({ USD: 0.1981, EUR: 0.7294, other: 0.07254 }, 2025, {
    note: words(
      'Shares and stakes 64%: its own money, in which they are priced; bonds and loans 36%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  DJI: list.of({ own: 0.006694, USD: 0.6911, EUR: 0.06087, other: 0.2414 }, 2025, {
    note: words(
      "Bonds and loans 100%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  DNK: list.of({ own: 0.6163, USD: 0.2757, EUR: 0.07476, other: 0.03328 }, 2025, {
    note: words(
      'Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  DOM: list.of({ own: 0.5341, USD: 0.3959, EUR: 0.008364, other: 0.06164 }, 2025, {
    note: words(
      "Shares and stakes 51%: its own money, in which they are priced; bonds and loans 49%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  DZA: list.of({ own: 0.5496, USD: 0, EUR: 0.06071, other: 0.3897 }, 2025, {
    note: words(
      "Shares and stakes 53%: its own money, in which they are priced; bonds and loans 47%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ECU: list.of({ USD: 0.9852, EUR: 0.003012, other: 0.01183 }, 2025, {
    note: words(
      "Shares and stakes 19%: its own money, in which they are priced; bonds and loans 81%: the money of the state's debt abroad, ",
      { rest: '2025', USD: '2025. This is its own money' },
    ),
  }),
  EGY: list.of({ own: 0.6278, USD: 0.2568, EUR: 0.06544, other: 0.05003 }, 2025, {
    note: words(
      "Shares and stakes 63%: its own money, in which they are priced; bonds and loans 37%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  EST: list.of({ USD: 0.06188, EUR: 0.9155, other: 0.02266 }, 2025, {
    note: words(
      'Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  FIN: list.of({ USD: 0.1435, EUR: 0.8039, other: 0.05256 }, 2025, {
    note: words(
      'Shares and stakes 35%: its own money, in which they are priced; bonds and loans 65%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  FJI: list.of({ own: 0.6044, USD: 0.3321, EUR: 0, other: 0.06345 }, 2025, {
    note: words(
      "Shares and stakes 59%: its own money, in which they are priced; bonds and loans 41%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  FRA: list.of({ USD: 0.1544, EUR: 0.7891, other: 0.05654 }, 2025, {
    note: words(
      'Shares and stakes 25%: its own money, in which they are priced; bonds and loans 75%: own money from the IMF, 2026-Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  GBR: list.of({ own: 0.5228, USD: 0.3428, EUR: 0.09297, other: 0.04138 }, 2025, {
    note: words(
      'Shares and stakes 31%: its own money, in which they are priced; bonds and loans 69%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  GEO: list.of({ own: 0.5743, USD: 0.2675, EUR: 0.14, other: 0.01828 }, 2025, {
    note: words(
      "Shares and stakes 49%: its own money, in which they are priced; bonds and loans 51%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GHA: list.of({ own: 0.2791, USD: 0.5313, EUR: 0.1293, other: 0.06031 }, 2025, {
    note: words(
      "Shares and stakes 27%: its own money, in which they are priced; bonds and loans 73%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GIN: list.of({ own: 0.1721, USD: 0.3598, EUR: 0.3478, other: 0.1203 }, 2025, {
    note: words(
      "Shares and stakes 17%: its own money, in which they are priced; bonds and loans 83%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GMB: list.of({ own: 0.2318, USD: 0.3312, EUR: 0.05177, other: 0.3852 }, 2024, {
    note: words(
      "Shares and stakes 23%: its own money, in which they are priced; bonds and loans 77%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GNB: list.of({ own: 0.2052, USD: 0.4768, EUR: 0, other: 0.318 }, 2024, {
    note: words(
      "Shares and stakes 20%: its own money, in which they are priced; bonds and loans 80%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GRC: list.of({ USD: 0.0928, EUR: 0.8732, other: 0.03399 }, 2025, {
    note: words(
      'Shares and stakes 18%: its own money, in which they are priced; bonds and loans 82%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  GTM: list.of({ own: 0.481, USD: 0.5136, EUR: 0.001921, other: 0.003506 }, 2025, {
    note: words(
      "Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GUY: list.of({ own: 0.6762, USD: 0.2357, EUR: 0.04485, other: 0.04323 }, 2022, {
    note: words(
      "Shares and stakes 53%: its own money, in which they are priced; bonds and loans 47%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  HKG: list.of({ own: 0.6668, USD: 0.2394, EUR: 0.06492, other: 0.0289 }, 2025, {
    note: words(
      'Shares and stakes 59%: its own money, in which they are priced; bonds and loans 41%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  HND: list.of({ own: 0.3328, USD: 0.627, EUR: 0.01337, other: 0.0269 }, 2025, {
    note: words(
      "Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  HRV: list.of({ USD: 0.009787, EUR: 0.9866, other: 0.003585 }, 2025, {
    note: words(
      'Shares and stakes 48%: its own money, in which they are priced; bonds and loans 52%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  HTI: list.of({ own: 0.5975, USD: 0.3425, EUR: 0, other: 0.06001 }, 2024, {
    note: words(
      "Shares and stakes 59%: its own money, in which they are priced; bonds and loans 41%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  IND: list.of({ own: 0.612, USD: 0.3088, EUR: 0.01804, other: 0.06119 }, 2025, {
    note: words(
      "Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  IRL: list.of({ USD: 0.03238, EUR: 0.9558, other: 0.01186 }, 2025, {
    note: words(
      'Shares and stakes 72%: its own money, in which they are priced; bonds and loans 28%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  ISR: list.of({ own: 0.8233, USD: 0.1269, EUR: 0.03443, other: 0.01532 }, 2025, {
    note: words(
      'Shares and stakes 75%: its own money, in which they are priced; bonds and loans 25%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  ITA: list.of({ USD: 0.08488, EUR: 0.884, other: 0.03109 }, 2025, {
    note: words(
      'Shares and stakes 25%: its own money, in which they are priced; bonds and loans 75%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  JAM: list.of({ own: 0.641, USD: 0.344, EUR: 0.0008185, other: 0.0142 }, 2025, {
    note: words(
      "Shares and stakes 62%: its own money, in which they are priced; bonds and loans 38%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  JOR: list.of({ own: 0.5515, USD: 0.3405, EUR: 0.06835, other: 0.03964 }, 2025, {
    note: words(
      "Shares and stakes 53%: its own money, in which they are priced; bonds and loans 47%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KAZ: list.of({ own: 0.3993, USD: 0.5434, EUR: 0.03345, other: 0.02392 }, 2025, {
    note: words(
      "Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KEN: list.of({ own: 0.1148, USD: 0.5862, EUR: 0.07116, other: 0.2278 }, 2025, {
    note: words(
      "Shares and stakes 11%: its own money, in which they are priced; bonds and loans 89%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KGZ: list.of({ own: 0.2385, USD: 0.5869, EUR: 0.03652, other: 0.1381 }, 2025, {
    note: words(
      "Shares and stakes 23%: its own money, in which they are priced; bonds and loans 77%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KHM: list.of({ own: 0.746, USD: 0.1631, EUR: 0.01731, other: 0.07366 }, 2025, {
    note: words(
      "Shares and stakes 74%: its own money, in which they are priced; bonds and loans 26%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KWT: list.of({ own: 0.4373, USD: 0.4043, EUR: 0.1096, other: 0.0488 }, 2025, {
    note: words(
      'Shares and stakes 19%: its own money, in which they are priced; bonds and loans 81%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  LBR: list.of({ own: 0.02139, USD: 0.7074, EUR: 0.03751, other: 0.2337 }, 2025, {
    note: words(
      "Shares and stakes 1%: its own money, in which they are priced; bonds and loans 99%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  LCA: list.of({ own: 0.5227, USD: 0.4597, EUR: 0.0001379, other: 0.01739 }, 2025),
  LKA: list.of({ own: 0.1876, USD: 0.6399, EUR: 0.02988, other: 0.1426 }, 2025, {
    note: words(
      "Shares and stakes 18%: its own money, in which they are priced; bonds and loans 82%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  LSO: list.of({ own: 0.2227, USD: 0.4436, EUR: 0.05559, other: 0.278 }, 2025, {
    note: words(
      "Shares and stakes 22%: its own money, in which they are priced; bonds and loans 78%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  LTU: list.of({ USD: 0.04648, EUR: 0.9365, other: 0.01702 }, 2025, {
    note: words(
      'Shares and stakes 35%: its own money, in which they are priced; bonds and loans 65%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  LUX: list.of({ USD: 0.0298, EUR: 0.9593, other: 0.01091 }, 2025, {
    note: words(
      'Shares and stakes 74%: its own money, in which they are priced; bonds and loans 26%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  LVA: list.of({ USD: 0.07292, EUR: 0.9004, other: 0.02671 }, 2025, {
    note: words(
      'Shares and stakes 36%: its own money, in which they are priced; bonds and loans 64%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  MAR: list.of({ own: 0.4757, USD: 0.2457, EUR: 0.1921, other: 0.08651 }, 2025, {
    note: words(
      "Shares and stakes 47%: its own money, in which they are priced; bonds and loans 53%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MDA: list.of({ own: 0.2761, USD: 0.2611, EUR: 0.4052, other: 0.05764 }, 2025, {
    note: words(
      "Shares and stakes 27%: its own money, in which they are priced; bonds and loans 73%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MDG: list.of({ own: 0.1787, USD: 0.4826, EUR: 0.09954, other: 0.2392 }, 2025, {
    note: words(
      "Shares and stakes 17%: its own money, in which they are priced; bonds and loans 83%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MEX: list.of({ own: 0.6638, USD: 0.2967, EUR: 0.03496, other: 0.004538 }, 2025, {
    note: words(
      "Shares and stakes 59%: its own money, in which they are priced; bonds and loans 41%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MKD: list.of({ own: 0.3475, USD: 0.1449, EUR: 0.5058, other: 0.00179 }, 2025, {
    note: words(
      "Shares and stakes 34%: its own money, in which they are priced; bonds and loans 66%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MLI: list.of({ own: 0.2029, USD: 0.4301, EUR: 0.07419, other: 0.2928 }, 2023, {
    note: words(
      "Shares and stakes 20%: its own money, in which they are priced; bonds and loans 80%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MLT: list.of({ USD: 0.03158, EUR: 0.9569, other: 0.01157 }, 2025, {
    note: words(
      'Shares and stakes 72%: its own money, in which they are priced; bonds and loans 28%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  MNE: list.of({ USD: 0.2007, EUR: 0.7993, other: 6.723e-7 }, 2025, {
    note: words(
      "Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: the money of the state's debt abroad, ",
      { rest: '2025', EUR: '2025. This is its own money' },
    ),
  }),
  MNG: list.of({ own: 0.3175, USD: 0.5751, EUR: 0.02826, other: 0.0791 }, 2025, {
    note: words(
      "Shares and stakes 31%: its own money, in which they are priced; bonds and loans 69%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MOZ: list.of({ own: 0.1253, USD: 0.5561, EUR: 0.07531, other: 0.2432 }, 2025, {
    note: words(
      "Shares and stakes 12%: its own money, in which they are priced; bonds and loans 88%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MUS: list.of({ own: 0.6691, USD: 0.1433, EUR: 0.0623, other: 0.1252 }, 2025, {
    note: words(
      "Shares and stakes 65%: its own money, in which they are priced; bonds and loans 35%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MWI: list.of({ own: 0.1817, USD: 0.5413, EUR: 0.05943, other: 0.2176 }, 2025, {
    note: words(
      "Shares and stakes 18%: its own money, in which they are priced; bonds and loans 82%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  MYS: list.of({ own: 0.4824, USD: 0.4444, EUR: 0.02982, other: 0.04336 }, 2025, {
    note: words(
      'Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  NAM: list.of({ own: 0.4371, USD: 0.4331, EUR: 0.03228, other: 0.09752 }, 2025, {
    note: words(
      'Shares and stakes 44%: its own money, in which they are priced; bonds and loans 56%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  NER: list.of({ own: 0.06702, USD: 0.5295, EUR: 0.1086, other: 0.2949 }, 2024, {
    note: words(
      "Shares and stakes 6%: its own money, in which they are priced; bonds and loans 94%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  NGA: list.of({ own: 0.282, USD: 0.5999, EUR: 0.05674, other: 0.06137 }, 2025, {
    note: words(
      "Shares and stakes 28%: its own money, in which they are priced; bonds and loans 72%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  NIC: list.of({ own: 0.4615, USD: 0.4849, EUR: 0.01836, other: 0.03526 }, 2025, {
    note: words(
      "Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  NOR: list.of({ own: 0.4967, USD: 0.3616, EUR: 0.09806, other: 0.04365 }, 2025, {
    note: words(
      'Shares and stakes 28%: its own money, in which they are priced; bonds and loans 72%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  NPL: list.of({ own: 0.1515, USD: 0.6457, EUR: 0.002242, other: 0.2006 }, 2025, {
    note: words(
      "Shares and stakes 15%: its own money, in which they are priced; bonds and loans 85%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  NZL: list.of({ own: 0.7201, USD: 0.2011, EUR: 0.05453, other: 0.02427 }, 2025, {
    note: words(
      'Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  OMN: list.of({ own: 0.7306, USD: 0.1936, EUR: 0.0525, other: 0.02337 }, 2025, {
    note: words(
      'Shares and stakes 61%: its own money, in which they are priced; bonds and loans 39%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  PAK: list.of({ own: 0.2109, USD: 0.6622, EUR: 0.02045, other: 0.1064 }, 2025, {
    note: words(
      "Shares and stakes 21%: its own money, in which they are priced; bonds and loans 79%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  PAN: list.of({ USD: 0.7805, EUR: 0.1519, other: 0.0676 }, 2025, {
    note: words(
      'Shares and stakes 22%: its own money, in which they are priced; bonds and loans 78%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  PER: list.of({ own: 0.5464, USD: 0.4009, EUR: 0.04894, other: 0.003683 }, 2025, {
    note: words(
      "Shares and stakes 54%: its own money, in which they are priced; bonds and loans 46%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  PHL: list.of({ own: 0.3225, USD: 0.5528, EUR: 0.04736, other: 0.0773 }, 2025, {
    note: words(
      "Shares and stakes 30%: its own money, in which they are priced; bonds and loans 70%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  PRT: list.of({ USD: 0.07409, EUR: 0.8988, other: 0.02714 }, 2025, {
    note: words(
      'Shares and stakes 35%: its own money, in which they are priced; bonds and loans 65%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  PRY: list.of({ own: 0.3033, USD: 0.6904, EUR: 0.0004069, other: 0.005953 }, 2025, {
    note: words(
      "Shares and stakes 27%: its own money, in which they are priced; bonds and loans 73%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ROU: list.of({ own: 0.3854, USD: 0.4416, EUR: 0.1198, other: 0.0533 }, 2025, {
    note: words(
      'Shares and stakes 30%: its own money, in which they are priced; bonds and loans 70%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  RUS: list.of({ own: 0.7564, USD: 0.175, EUR: 0.04746, other: 0.02113 }, 2025, {
    note: words(
      'Shares and stakes 54%: its own money, in which they are priced; bonds and loans 46%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  RWA: list.of({ own: 0.1748, USD: 0.516, EUR: 0.09293, other: 0.2163 }, 2025, {
    note: words(
      "Shares and stakes 17%: its own money, in which they are priced; bonds and loans 83%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  SAU: list.of({ own: 0.6178, USD: 0.2746, EUR: 0.07448, other: 0.03315 }, 2025, {
    note: words(
      'Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SGP: list.of({ own: 0.6902, USD: 0.2225, EUR: 0.06035, other: 0.02686 }, 2025, {
    note: words(
      'Shares and stakes 56%: its own money, in which they are priced; bonds and loans 44%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SLB: list.of({ own: 0.4944, USD: 0.3985, EUR: 0.0005541, other: 0.1065 }, 2025, {
    note: words(
      "Shares and stakes 49%: its own money, in which they are priced; bonds and loans 51%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  SLE: list.of({ own: 0.4682, USD: 0.3537, EUR: 0.02636, other: 0.1517 }, 2024, {
    note: words(
      "Shares and stakes 46%: its own money, in which they are priced; bonds and loans 54%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  SLV: list.of({ USD: 0.3246, EUR: 0.3609, other: 0.3145 }, 2025, {
    note: words(
      "Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', USD: '2025. This is its own money' },
    ),
  }),
  SRB: list.of({ own: 0.4943, USD: 0.2269, EUR: 0.2727, other: 0.006119 }, 2025, {
    note: words(
      "Shares and stakes 47%: its own money, in which they are priced; bonds and loans 53%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  STP: list.of({ own: 0.4797, USD: 0.4003, EUR: 0.02984, other: 0.09014 }, 2024, {
    note: words(
      'Shares and stakes 48%: its own money, in which they are priced; bonds and loans 52%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SUR: list.of({ own: 0.2211, USD: 0.6977, EUR: 0.01885, other: 0.06239 }, 2025, {
    note: words(
      "Shares and stakes 18%: its own money, in which they are priced; bonds and loans 82%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  SVK: list.of({ USD: 0.02907, EUR: 0.9603, other: 0.01065 }, 2025, {
    note: words(
      'Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SVN: list.of({ USD: 0.07956, EUR: 0.8913, other: 0.02914 }, 2025, {
    note: words(
      'Shares and stakes 30%: its own money, in which they are priced; bonds and loans 70%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SWE: list.of({ own: 0.6204, USD: 0.2727, EUR: 0.07396, other: 0.03292 }, 2025, {
    note: words(
      'Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SWZ: list.of({ own: 0.2915, USD: 0.399, EUR: 0.03313, other: 0.2764 }, 2025, {
    note: words(
      "Shares and stakes 29%: its own money, in which they are priced; bonds and loans 71%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  THA: list.of({ own: 0.7753, USD: 0.2136, EUR: 0.00001685, other: 0.01104 }, 2025, {
    note: words(
      "Shares and stakes 67%: its own money, in which they are priced; bonds and loans 33%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  TJK: list.of({ own: 0.2831, USD: 0.4747, EUR: 0.03658, other: 0.2057 }, 2025, {
    note: words(
      "Shares and stakes 28%: its own money, in which they are priced; bonds and loans 72%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  TLS: list.of({ USD: 0.9763, EUR: 0, other: 0.02367 }, 2025, {
    note: words(
      "Shares and stakes 71%: its own money, in which they are priced; bonds and loans 29%: the money of the state's debt abroad, ",
      { rest: '2025', USD: '2025. This is its own money' },
    ),
  }),
  TON: list.of({ own: 0.319, USD: 0.2666, EUR: 0, other: 0.4145 }, 2024, {
    note: words(
      "Shares and stakes 29%: its own money, in which they are priced; bonds and loans 71%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  TTO: list.of({ own: 0.5613, USD: 0.3152, EUR: 0.08547, other: 0.03804 }, 2025, {
    note: words(
      'Shares and stakes 37%: its own money, in which they are priced; bonds and loans 63%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  TUN: list.of({ own: 0.5111, USD: 0.1718, EUR: 0.1935, other: 0.1236 }, 2025, {
    note: words(
      "Shares and stakes 51%: its own money, in which they are priced; bonds and loans 49%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  TZA: list.of({ own: 0.2229, USD: 0.5621, EUR: 0.04196, other: 0.1731 }, 2025, {
    note: words(
      "Shares and stakes 22%: its own money, in which they are priced; bonds and loans 78%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  UGA: list.of({ own: 0.4979, USD: 0.3201, EUR: 0.08585, other: 0.09614 }, 2025, {
    note: words(
      "Shares and stakes 49%: its own money, in which they are priced; bonds and loans 51%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  UKR: list.of({ own: 0.1754, USD: 0.2684, EUR: 0.502, other: 0.05425 }, 2025, {
    note: words(
      "Shares and stakes 17%: its own money, in which they are priced; bonds and loans 83%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  URY: list.of({ own: 0.5402, USD: 0.3303, EUR: 0.08958, other: 0.03987 }, 2025, {
    note: words(
      'Shares and stakes 50%: its own money, in which they are priced; bonds and loans 50%: own money from the World Bank, 2026Q2, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  UZB: list.of({ own: 0.1804, USD: 0.6462, EUR: 0.08254, other: 0.0909 }, 2025, {
    note: words(
      "Shares and stakes 17%: its own money, in which they are priced; bonds and loans 83%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  VCT: list.of({ own: 0.5681, USD: 0.369, EUR: 0.05493, other: 0.007928 }, 2025, {
    note: words(
      "Shares and stakes 55%: its own money, in which they are priced; bonds and loans 45%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  VUT: list.of({ own: 0.4549, USD: 0.329, EUR: 0, other: 0.2161 }, 2022, {
    note: words(
      "Shares and stakes 45%: its own money, in which they are priced; bonds and loans 55%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  WSM: list.of({ own: 0.1934, USD: 0.3005, EUR: 0, other: 0.5061 }, 2025, {
    note: words(
      "Shares and stakes 15%: its own money, in which they are priced; bonds and loans 85%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ZAF: list.of({ own: 0.7981, USD: 0.1881, EUR: 0.005633, other: 0.008199 }, 2025, {
    note: words(
      "Shares and stakes 58%: its own money, in which they are priced; bonds and loans 42%: own money from the World Bank, 2026Q2, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ZMB: list.of({ own: 0.3329, USD: 0.5544, EUR: 0.02243, other: 0.09026 }, 2025, {
    note: words(
      "Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  ABW: list.of({ own: 0.7793, USD: 0.1585, EUR: 0.04299, other: 0.01914 }, 2023, {
    note: words(
      'Shares and stakes 68%: its own money, in which they are priced; bonds and loans 32%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  AND: list.of({ USD: 0.0768, EUR: 0.8951, other: 0.02813 }, 2025, {
    note: words(
      'Shares and stakes 33%: its own money, in which they are priced; bonds and loans 67%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  ATG: list.of({ own: 0.7382, USD: 0.1881, EUR: 0.05101, other: 0.02271 }, 2025, {
    note: words(
      'Shares and stakes 62%: its own money, in which they are priced; bonds and loans 38%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  BMU: list.of({ USD: 0.8076, EUR: 0.1331, other: 0.05926 }, 2025, {
    note: words(
      'Shares and stakes 32%: its own money, in which they are priced; bonds and loans 68%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  CUW: list.of({ own: 0.4153, USD: 0.4201, EUR: 0.1139, other: 0.05071 }, 2024, {
    note: words(
      'Shares and stakes 16%: its own money, in which they are priced; bonds and loans 84%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  CYM: list.of({ USD: 0.7884, EUR: 0.1464, other: 0.06518 }, 2024, {
    note: words(
      'Shares and stakes 25%: its own money, in which they are priced; bonds and loans 75%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  DMA: list.of({ own: 0.5056, USD: 0.4451, EUR: 0.0006382, other: 0.04862 }, 2025, {
    note: words(
      "Shares and stakes 48%: its own money, in which they are priced; bonds and loans 52%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  GRD: list.of({ own: 0.6418, USD: 0.2472, EUR: 0.007431, other: 0.1035 }, 2025, {
    note: words(
      "Shares and stakes 62%: its own money, in which they are priced; bonds and loans 38%: own money filled, the rest as in the money of the state's debt abroad, ",
      { rest: '2025', own: '2025. This is its own money' },
    ),
  }),
  KIR: list.of({ USD: 0.5037, EUR: 0.03755, other: 0.4587 }, 2025, {
    note: words(
      'Shares and stakes 34%: its own money, in which they are priced; bonds and loans 66%: own money filled, the rest as in the middle of similar ',
      { other: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  KNA: list.of({ own: 0.766, USD: 0.1681, EUR: 0.0456, other: 0.0203 }, 2025, {
    note: words(
      'Shares and stakes 66%: its own money, in which they are priced; bonds and loans 34%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  MHL: list.of({ USD: 0.8754, EUR: 0.05079, other: 0.07386 }, 2024, {
    note: words(
      'Shares and stakes 12%: its own money, in which they are priced; bonds and loans 88%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  NRU: list.of({ USD: 0.4495, EUR: 0.1219, other: 0.4286 }, 2024, {
    note: words(
      'Shares and stakes 10%: its own money, in which they are priced; bonds and loans 90%: own money filled, the rest as in the middle of similar ',
      { other: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  PLW: list.of({ USD: 0.9513, EUR: 0.03367, other: 0.01499 }, 2025, {
    note: words(
      'Shares and stakes 83%: its own money, in which they are priced; bonds and loans 17%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SMR: list.of({ USD: 0.06973, EUR: 0.9047, other: 0.02554 }, 2024, {
    note: words(
      'Shares and stakes 39%: its own money, in which they are priced; bonds and loans 61%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SXM: list.of({ own: 0.01984, USD: 0.7541, EUR: 0.05621, other: 0.1698 }, 2024, {
    note: words(
      'Shares and stakes 1%: its own money, in which they are priced; bonds and loans 99%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  SYC: list.of({ own: 0.4396, USD: 0.4026, EUR: 0.1092, other: 0.0486 }, 2025, {
    note: words(
      'Shares and stakes 20%: its own money, in which they are priced; bonds and loans 80%: own money filled, the rest as in the middle of similar ',
      { own: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  TUV: list.of({ USD: 0.8189, EUR: 0.05496, other: 0.1261 }, 2023, {
    note: words('Bonds and loans 100%: own money filled, the rest as in the middle of similar ', {
      other: 'countries. This is its own money',
      rest: 'countries',
    }),
  }),
} satisfies ByCountry;
