/** What the country owns abroad, by the money it is worth in. */
import { noneKnown, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.imfIipSplit,
  'IMF IIP, {code}, A_P, by kind, {year}; currencies of each kind from the sources in the note',
  {
    error: noneKnown,
    note: words(
      "Whole companies 9%: the money of the countries they are in, as those report it, {year}; shares 4%: the middle of similar countries; bonds 2%: the middle of similar countries; loans and deposits 56%: the middle of similar countries; reserves 29%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
    method: method.currencySharesFilled,
  },
);

export const countryOwnsAbroadIn = {
  AGO: list.of({ other: 0.1376, EUR: 0.3457, own: 0, USD: 0.5168 }, 2025),
  ALB: list.of({ other: 0.1838, EUR: 0.4698, own: 0.0006908, USD: 0.3458 }, 2025, {
    note: words(
      "Whole companies 12%: the money of the countries they are in, 2025; bonds 21%: the IMF by currency, 2025; loans and deposits 18%: the IMF by currency, 2026-Q2; reserves 48%: the world's mix, with 6% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ARG: list.of({ other: 0.1868, EUR: 0.07344, own: 0, USD: 0.7397 }, 2025, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, 2025; shares 15%: the IMF by currency, 2025; bonds 9%: the IMF by currency, 2025; loans and deposits 57%: the middle of similar countries; reserves 8%: the world's mix, with 21% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ARM: list.of({ other: 0.2061, EUR: 0.1402, own: 0, USD: 0.6536 }, 2025, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, 2025; shares 10%: the middle of similar countries; bonds 8%: the middle of similar countries; loans and deposits 35%: the middle of similar countries; reserves 41%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  AUS: list.of({ other: 0.3093, EUR: 0.1683, own: 0, USD: 0.5224 }, 2025, {
    note: words(
      "Whole companies 26%: the money of the countries they are in, 2025; shares 42%: the money of the countries they are in, 2025; bonds 13%: the middle of similar countries; loans and deposits 15%: the middle of similar countries; reserves 3%: the world's mix, with 14% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  AUT: list.of({ other: 0.2299, EUR: 0.5021, USD: 0.2681 }, 2025, {
    note: words(
      "Whole companies 21%: the money of the countries they are in, 2025; shares 20%: the IMF by currency, 2025; bonds 18%: the IMF by currency, 2025; loans and deposits 37%: the middle of similar countries; reserves 4%: the world's mix, with 74% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BEL: list.of({ other: 0.1538, EUR: 0.6097, USD: 0.2365 }, 2025, {
    note: words(
      "Whole companies 22%: the money of the countries they are in, 2025; shares 24%: the IMF by currency, 2025; bonds 16%: the IMF by currency, 2025; loans and deposits 37%: the middle of similar countries; reserves 2%: the world's mix, with 57% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BEN: list.of({ other: 0.1373, EUR: 0.3232, own: 0, USD: 0.5395 }, 2023, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, 2022; shares 2%: the middle of similar countries; bonds 51%: the middle of similar countries; loans and deposits 36%: the middle of similar countries; reserves 6%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  BFA: list.of({ other: 0.1265, EUR: 0.3158, own: 0, USD: 0.5577 }, 2024, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, 2024; shares 4%: the middle of similar countries; bonds 34%: the middle of similar countries; loans and deposits 50%: the middle of similar countries; reserves 10%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  BGD: list.of({ other: 0.2491, EUR: 0.2225, own: 0, USD: 0.5283 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, 2025; loans and deposits 23%: the middle of similar countries; reserves 76%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BGR: list.of({ other: 0.2286, EUR: 0.3475, USD: 0.4239 }, 2025, {
    note: words(
      "Whole companies 3%: the money of the countries they are in, 2025; shares 8%: the IMF by currency, 2025; bonds 18%: the IMF by currency, 2025; loans and deposits 33%: the middle of similar countries; reserves 38%: the world's mix, with 13% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BHR: list.of({ other: 0.2738, EUR: 0.3628, own: 0, USD: 0.3634 }, 2024, {
    note: words(
      "Whole companies 13%: the money of the countries they are in, as those report it, 2025; shares 5%: the money of the countries they are in, 2025; bonds 28%: the middle of similar countries; loans and deposits 51%: the middle of similar countries; reserves 3%: the world's mix, with 12% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BIH: list.of({ other: 0.204, EUR: 0.172, own: 0, USD: 0.624 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, 2025; bonds 8%: the middle of similar countries; loans and deposits 32%: the middle of similar countries; reserves 55%: the world's mix, with 3% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BLR: list.of({ other: 0.3525, EUR: 0.08636, own: 0, USD: 0.5612 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, 2025; bonds 1%: the middle of similar countries; loans and deposits 58%: the middle of similar countries; reserves 36%: the world's mix, with 52% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BOL: list.of({ other: 0.1401, EUR: 0.3019, own: 0, USD: 0.5581 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, 2025; shares 1%: the money of the countries they are in, 2025; bonds 14%: the middle of similar countries; loans and deposits 62%: the middle of similar countries; reserves 22%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  BRA: list.of({ other: 0.2256, EUR: 0.2266, own: 0.01839, USD: 0.5294 }, 2025, {
    note: words(
      "Whole companies 44%: the money of the countries they are in, 2025; shares 6%: the IMF by currency, 2025; bonds 3%: the IMF by currency, 2025; loans and deposits 15%: the IMF by currency, 2026-Q2; reserves 32%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BTN: list.of({ other: 0.2184, EUR: 0.2297, own: 0, USD: 0.5519 }, 2023, {
    note: words(
      "Loans and deposits 22%: the middle of similar countries; reserves 78%: the world's mix, with 3% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  BWA: list.of({ other: 0.1833, EUR: 0.1106, own: 0, USD: 0.7061 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, 2025; shares 35%: the middle of similar countries; bonds 11%: the middle of similar countries; loans and deposits 26%: the middle of similar countries; reserves 24%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CAN: list.of({ other: 0.2087, EUR: 0.08229, own: 0.02244, USD: 0.6865 }, 2025, {
    note: words(
      "Whole companies 38%: the money of the countries they are in, 2025; shares 32%: the IMF by currency, 2025; bonds 10%: the IMF by currency, 2025; loans and deposits 19%: the IMF by currency, 2026-Q3; reserves 2%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CHE: list.of({ other: 0.187, EUR: 0.2987, own: 0.08931, USD: 0.425 }, 2025, {
    note: words(
      "Whole companies 24%: the money of the countries they are in, 2025; shares 20%: the IMF by currency, 2025; bonds 13%: the IMF by currency, 2025; loans and deposits 27%: the IMF by currency, 2026-Q2; reserves 16%: the world's mix, with 14% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  CHL: list.of({ other: 0.2694, EUR: 0.3411, own: 0, USD: 0.3895 }, 2025, {
    note: words(
      "Whole companies 28%: the money of the countries they are in, 2025; shares 40%: the money of the countries they are in, 2025; bonds 7%: the middle of similar countries; loans and deposits 15%: the middle of similar countries; reserves 10%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CHN: list.of({ other: 0.3995, EUR: 0.1003, own: 0, USD: 0.5002 }, 2025, {
    note: words(
      "Whole companies 26%: the money of the countries they are in, 2025; shares 11%: the money of the countries they are in, 2025; bonds 6%: the middle of similar countries; loans and deposits 25%: the middle of similar countries; reserves 32%: the world's mix, with 9% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  CIV: list.of({ other: 0.2471, EUR: 0.2409, own: 0, USD: 0.512 }, 2024, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 1%: the middle of similar countries; bonds 14%: the middle of similar countries; loans and deposits 27%: the middle of similar countries; reserves 48%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CMR: list.of({ other: 0.1482, EUR: 0.2922, own: 0, USD: 0.5596 }, 2024, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; bonds 19%: the middle of similar countries; loans and deposits 43%: the middle of similar countries; reserves 36%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  COL: list.of({ other: 0.233, EUR: 0.1363, own: 0, USD: 0.6307 }, 2025, {
    note: words(
      "Whole companies 26%: the money of the countries they are in, as those report it, 2025; shares 21%: the IMF by currency, 2025; bonds 17%: the IMF by currency, 2025; loans and deposits 15%: the middle of similar countries; reserves 21%: the world's mix, with 1% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  CPV: list.of({ other: 0.174, EUR: 0.2055, own: 0, USD: 0.6205 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; bonds 9%: the middle of similar countries; loans and deposits 33%: the middle of similar countries; reserves 51%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CRI: list.of({ other: 0.1592, EUR: 0.4299, own: 0, USD: 0.4109 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, 2025; shares 24%: the money of the countries they are in, 2025; bonds 6%: the middle of similar countries; loans and deposits 38%: the middle of similar countries; reserves 27%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CYP: list.of({ other: 0.4915, EUR: 0.2394, USD: 0.2691 }, 2025, {
    note: words(
      'Whole companies 54%: the money of the countries they are in, 2025; shares 8%: the IMF by currency, 2025; bonds 4%: the IMF by currency, 2025; loans and deposits 33%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  CZE: list.of({ other: 0.2177, EUR: 0.4528, own: 0.0614, USD: 0.2681 }, 2025, {
    note: words(
      "Whole companies 18%: the money of the countries they are in, 2025; shares 11%: the IMF by currency, 2025; bonds 5%: the IMF by currency, 2025; loans and deposits 31%: the IMF by currency, 2026-Q1; reserves 35%: the world's mix, with 6% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  DEU: list.of({ other: 0.1536, EUR: 0.6661, USD: 0.1803 }, 2025, {
    note: words(
      "Whole companies 18%: the money of the countries they are in, 2025; shares 21%: the IMF by currency, 2025; bonds 18%: the IMF by currency, 2025; loans and deposits 40%: the IMF by currency, 2026-Q2; reserves 4%: the world's mix, with 82% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  DNK: list.of({ other: 0.2481, EUR: 0.3366, own: 0, USD: 0.4153 }, 2025, {
    note: words(
      "Whole companies 19%: the money of the countries they are in, 2025; shares 39%: the money of the countries they are in, 2025; bonds 13%: the middle of similar countries; loans and deposits 22%: the middle of similar countries; reserves 6%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  DOM: list.of({ other: 0.1645, EUR: 0.1238, own: 0, USD: 0.7117 }, 2025, {
    note: words(
      "Bonds 1%: the middle of similar countries; loans and deposits 65%: the middle of similar countries; reserves 33%: the world's mix, with 1% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  DZA: list.of({ other: 0.4616, EUR: 0.1496, own: 0, USD: 0.3888 }, 2025, {
    note: words(
      "Whole companies 3%: the money of the countries they are in, 2025; loans and deposits 4%: the middle of similar countries; reserves 92%: the world's mix, with 32% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ECU: list.of({ other: 0.1986, EUR: 0.1085, USD: 0.6929 }, 2025, {
    note: words(
      "Shares 4%: the middle of similar countries; bonds 9%: the middle of similar countries; loans and deposits 75%: the middle of similar countries; reserves 12%: the world's mix, with 38% gold as ",
      { USD: 'other. This is its own money', rest: 'other' },
    ),
  }),
  EGY: list.of({ other: 0.3146, EUR: 0.2682, own: 0, USD: 0.4172 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, as those report it, 2025; shares 1%: the money of the countries they are in, 2025; bonds 4%: the middle of similar countries; loans and deposits 43%: the middle of similar countries; reserves 43%: the world's mix, with 37% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ESP: list.of({ other: 0.1718, EUR: 0.6715, USD: 0.1567 }, 2025, {
    note: words(
      "Whole companies 22%: the money of the countries they are in, 2025; shares 18%: the IMF by currency, 2025; bonds 20%: the IMF by currency, 2025; loans and deposits 37%: the IMF by currency, 2026-Q2; reserves 3%: the world's mix, with 31% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  EST: list.of({ other: 0.1507, EUR: 0.5491, USD: 0.3002 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2025; shares 22%: the IMF by currency, 2025; bonds 15%: the IMF by currency, 2025; loans and deposits 44%: the middle of similar countries; reserves 3%: the world's mix, with 1% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  FIN: list.of({ other: 0.24, EUR: 0.4473, USD: 0.3127 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2025; shares 42%: the IMF by currency, 2025; bonds 18%: the IMF by currency, 2025; loans and deposits 24%: the middle of similar countries; reserves 2%: the world's mix, with 27% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  FJI: list.of({ other: 0.1851, EUR: 0.1437, own: 0, USD: 0.6712 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; shares 19%: the middle of similar countries; loans and deposits 31%: the middle of similar countries; reserves 50%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  FRA: list.of({ other: 0.1851, EUR: 0.5256, USD: 0.2893 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2025; shares 15%: the IMF by currency, 2025; bonds 24%: the IMF by currency, 2025; loans and deposits 41%: the middle of similar countries; reserves 4%: the world's mix, with 80% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GBR: list.of({ other: 0.2096, EUR: 0.3899, own: 0, USD: 0.4006 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2023; shares 22%: the money of the countries they are in, 2025; bonds 11%: the middle of similar countries; loans and deposits 51%: the middle of similar countries; reserves 1%: the world's mix, with 20% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GEO: list.of({ other: 0.3436, EUR: 0.1213, own: 0, USD: 0.5351 }, 2025, {
    note: words(
      "Whole companies 20%: the money of the countries they are in, as those report it, 2025; shares 9%: the middle of similar countries; bonds 15%: the middle of similar countries; loans and deposits 26%: the middle of similar countries; reserves 30%: the world's mix, with 16% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GHA: list.of({ other: 0.2821, EUR: 0.2297, own: 0, USD: 0.4882 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; bonds 14%: the middle of similar countries; loans and deposits 26%: the middle of similar countries; reserves 60%: the world's mix, with 22% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GIN: list.of({ other: 0.1672, EUR: 0.3015, own: 0, USD: 0.5313 }, 2025, {
    note: words(
      "Loans and deposits 84%: the middle of similar countries; reserves 16%: the world's mix, with 39% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GMB: list.of({ other: 0.1786, EUR: 0.2745, own: 0, USD: 0.5469 }, 2024, {
    note: words(
      "Whole companies 3%: the money of the countries they are in, as those report it, 2025; bonds 3%: the middle of similar countries; loans and deposits 40%: the middle of similar countries; reserves 55%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  GNB: list.of({ other: 0.1508, EUR: 0.2863, own: 0, USD: 0.5628 }, 2024, {
    note: words(
      "Bonds 17%: the middle of similar countries; loans and deposits 47%: the middle of similar countries; reserves 36%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  GRC: list.of({ other: 0.1039, EUR: 0.7461, USD: 0.15 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, 2025; shares 8%: the IMF by currency, 2025; bonds 53%: the IMF by currency, 2025; loans and deposits 27%: the middle of similar countries; reserves 5%: the world's mix, with 67% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GTM: list.of({ other: 0.2414, EUR: 0.1357, own: 0, USD: 0.623 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; bonds 1%: the middle of similar countries; loans and deposits 35%: the middle of similar countries; reserves 54%: the world's mix, with 6% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  GUY: list.of({ other: 0.1851, EUR: 0.3658, own: 0, USD: 0.4491 }, 2022, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; bonds 15%: the middle of similar countries; loans and deposits 58%: the middle of similar countries; reserves 26%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  HKG: list.of({ other: 0.3603, EUR: 0.2147, own: 0, USD: 0.425 }, 2025, {
    note: words(
      "Whole companies 30%: the money of the countries they are in, 2025; shares 22%: the money of the countries they are in, 2025; bonds 14%: the middle of similar countries; loans and deposits 28%: the middle of similar countries; reserves 6%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  HND: list.of({ other: 0.1896, EUR: 0.2003, own: 0, USD: 0.6102 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2025; shares 1%: the IMF by currency, 2025; bonds 5%: the IMF by currency, 2025; loans and deposits 29%: the middle of similar countries; reserves 50%: the world's mix, with 1% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  HRV: list.of({ other: 0.1875, EUR: 0.4044, USD: 0.4081 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 10%: the middle of similar countries; bonds 30%: the middle of similar countries; loans and deposits 46%: the middle of similar countries; reserves 4%: the world's ",
      { EUR: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  HUN: list.of({ other: 0.2855, EUR: 0.4787, own: 0.03241, USD: 0.2035 }, 2025, {
    note: words(
      "Whole companies 32%: the money of the countries they are in, 2025; shares 7%: the IMF by currency, 2024; bonds 4%: the IMF by currency, 2024; loans and deposits 45%: the IMF by currency, 2026-Q2; reserves 13%: the world's mix, with 26% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  IDN: list.of({ other: 0.3399, EUR: 0.08242, own: 0.05789, USD: 0.5198 }, 2025, {
    note: words(
      "Whole companies 16%: the money of the countries they are in, 2025; shares 3%: the IMF by currency, 2025; bonds 4%: the IMF by currency, 2025; loans and deposits 48%: the IMF by currency, 2026-Q3; reserves 28%: the world's mix, with 8% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  IND: list.of({ other: 0.3555, EUR: 0.2012, own: 0, USD: 0.4433 }, 2025, {
    note: words(
      "Whole companies 16%: the money of the countries they are in, 2025; shares 1%: the IMF by currency, 2025; bonds 1%: the IMF by currency, 2025; loans and deposits 25%: the middle of similar countries; reserves 58%: the world's mix, with 18% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  IRL: list.of({ other: 0.1998, EUR: 0.3431, USD: 0.4571 }, 2025, {
    note: words(
      'Whole companies 13%: the money of the countries they are in, 2025; shares 31%: the money of the countries they are in, 2025; bonds 28%: the middle of similar countries; loans and deposits 27%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  ISL: list.of({ other: 0.1572, EUR: 0.2804, own: 0.006148, USD: 0.5562 }, 2025, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, 2025; shares 57%: the IMF by currency, 2025; bonds 4%: the IMF by currency, 2025; loans and deposits 16%: the IMF by currency, 2025; reserves 14%: the world's mix, with 4% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ISR: list.of({ other: 0.156, EUR: 0.2644, own: 0, USD: 0.5796 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 25%: the IMF by currency, 2025; bonds 13%: the IMF by currency, 2025; loans and deposits 27%: the middle of similar countries; reserves 25%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  ITA: list.of({ other: 0.1825, EUR: 0.6083, USD: 0.2092 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, 2025; shares 32%: the IMF by currency, 2025; bonds 23%: the IMF by currency, 2025; loans and deposits 22%: the middle of similar countries; reserves 9%: the world's mix, with 79% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  JAM: list.of({ other: 0.1982, EUR: 0.1287, own: 0, USD: 0.673 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; shares 3%: the middle of similar countries; bonds 22%: the middle of similar countries; loans and deposits 25%: the middle of similar countries; reserves 41%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  JOR: list.of({ other: 0.495, EUR: 0.1004, own: 0, USD: 0.4045 }, 2025, {
    note: words(
      "Whole companies 19%: the money of the countries they are in, as those report it, 2025; bonds 3%: the middle of similar countries; loans and deposits 25%: the middle of similar countries; reserves 52%: the world's mix, with 39% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  JPN: list.of({ other: 0.2046, EUR: 0.1342, own: 0.137, USD: 0.5242 }, 2025, {
    note: words(
      "Whole companies 21%: the money of the countries they are in, 2025; shares 23%: the IMF by currency, 2025; bonds 21%: the IMF by currency, 2025; loans and deposits 23%: the IMF by currency, 2025; reserves 12%: the world's mix, with 9% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  KAZ: list.of({ other: 0.3219, EUR: 0.1388, own: 0, USD: 0.5392 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 16%: the IMF by currency, 2025; bonds 26%: the IMF by currency, 2025; loans and deposits 20%: the middle of similar countries; reserves 27%: the world's mix, with 72% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  KEN: list.of({ other: 0.2225, EUR: 0.2627, own: 0, USD: 0.5149 }, 2025, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, as those report it, 2025; shares 16%: the middle of similar countries; bonds 9%: the middle of similar countries; loans and deposits 31%: the middle of similar countries; reserves 35%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  KGZ: list.of({ other: 0.5318, EUR: 0.1594, own: 0, USD: 0.3088 }, 2025, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, 2025; bonds 1%: the middle of similar countries; loans and deposits 37%: the middle of similar countries; reserves 59%: the world's mix, with 75% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  KHM: list.of({ other: 0.3452, EUR: 0.2083, own: 0, USD: 0.4465 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, as those report it, 2025; shares 3%: the middle of similar countries; bonds 1%: the middle of similar countries; loans and deposits 31%: the middle of similar countries; reserves 61%: the world's mix, with 28% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  KOR: list.of({ other: 0.2646, EUR: 0.1112, own: 0.005249, USD: 0.619 }, 2025, {
    note: words(
      "Whole companies 25%: the money of the countries they are in, 2025; shares 34%: the IMF by currency, 2025; bonds 10%: the IMF by currency, 2025; loans and deposits 16%: the IMF by currency, 2025-Q4; reserves 15%: the world's mix, with 3% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  KWT: list.of({ other: 0.3727, EUR: 0.2148, own: 0, USD: 0.4125 }, 2025, {
    note: words(
      "Whole companies 26%: the money of the countries they are in, 2025; shares 5%: the IMF by currency, 2025; bonds 10%: the IMF by currency, 2025; loans and deposits 42%: the middle of similar countries; reserves 18%: the world's mix, with 21% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  LBR: list.of({ other: 0.148, EUR: 0.2866, own: 0, USD: 0.5653 }, 2025, {
    note: words(
      "Loans and deposits 63%: the middle of similar countries; reserves 37%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  LCA: list.of({ other: 0.2063, EUR: 0.139, own: 0, USD: 0.6547 }, 2025, {
    note: words(
      "Whole companies 13%: the money of the countries they are in, as those report it, 2025; shares 10%: the middle of similar countries; bonds 26%: the middle of similar countries; loans and deposits 37%: the middle of similar countries; reserves 14%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  LKA: list.of({ other: 0.2619, EUR: 0.1301, own: 0, USD: 0.608 }, 2025, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, 2025; bonds 1%: the middle of similar countries; loans and deposits 46%: the middle of similar countries; reserves 43%: the world's mix, with 1% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  LSO: list.of({ other: 0.1628, EUR: 0.2722, own: 0, USD: 0.565 }, 2025, {
    note: words(
      "Bonds 26%: the middle of similar countries; loans and deposits 26%: the middle of similar countries; reserves 48%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  LTU: list.of({ other: 0.1286, EUR: 0.5094, USD: 0.3621 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 13%: the IMF by currency, 2025; bonds 19%: the IMF by currency, 2025; loans and deposits 53%: the middle of similar countries; reserves 5%: the world's mix, with 12% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  LUX: list.of({ other: 0.2319, EUR: 0.4101, USD: 0.3579 }, 2025, {
    note: words(
      'Whole companies 30%: the money of the countries they are in, 2025; shares 24%: the money of the countries they are in, 2025; bonds 24%: the middle of similar countries; loans and deposits 22%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  LVA: list.of({ other: 0.1201, EUR: 0.5618, USD: 0.318 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 20%: the IMF by currency, 2025; bonds 22%: the IMF by currency, 2025; loans and deposits 39%: the middle of similar countries; reserves 9%: the world's mix, with 15% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MAR: list.of({ other: 0.2804, EUR: 0.2398, own: 0, USD: 0.4798 }, 2025, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, 2025; shares 2%: the middle of similar countries; bonds 2%: the middle of similar countries; loans and deposits 21%: the middle of similar countries; reserves 64%: the world's mix, with 6% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MDA: list.of({ other: 0.2358, EUR: 0.1854, own: 0, USD: 0.5788 }, 2025, {
    note: words(
      "Whole companies 6%: the money of the countries they are in, as those report it, 2025; bonds 1%: the middle of similar countries; loans and deposits 22%: the middle of similar countries; reserves 70%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  MDG: list.of({ other: 0.1751, EUR: 0.2602, own: 0, USD: 0.5647 }, 2025, {
    note: words(
      "Loans and deposits 42%: the middle of similar countries; reserves 58%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  MEX: list.of({ other: 0.2223, EUR: 0.1358, own: 0, USD: 0.6419 }, 2025, {
    note: words(
      "Whole companies 33%: the money of the countries they are in, 2025; shares 13%: the IMF by currency, 2025; bonds 3%: the IMF by currency, 2025; loans and deposits 23%: the middle of similar countries; reserves 28%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MKD: list.of({ other: 0.2412, EUR: 0.1674, own: 0, USD: 0.5913 }, 2025, {
    note: words(
      "Whole companies 3%: the money of the countries they are in, 2025; shares 11%: the IMF by currency, 2025; bonds 4%: the IMF by currency, 2025; loans and deposits 32%: the middle of similar countries; reserves 50%: the world's mix, with 17% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MLI: list.of({ other: 0.1731, EUR: 0.29, own: 0, USD: 0.5368 }, 2023, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, 2025; shares 2%: the middle of similar countries; bonds 42%: the middle of similar countries; loans and deposits 27%: the middle of similar countries; reserves 24%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  MLT: list.of({ other: 0.191, EUR: 0.5182, USD: 0.2908 }, 2025, {
    note: words(
      'Whole companies 40%: the money of the countries they are in, 2025; shares 4%: the money of the countries they are in, 2025; bonds 4%: the middle of similar countries; loans and deposits 52%: the middle of similar ',
      { EUR: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  MNE: list.of({ other: 0.1956, EUR: 0.06369, USD: 0.7407 }, 2025, {
    note: words(
      "Whole companies 3%: the money of the countries they are in, as those report it, 2025; shares 7%: the middle of similar countries; bonds 20%: the middle of similar countries; loans and deposits 41%: the middle of similar countries; reserves 29%: the world's ",
      { EUR: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  MNG: list.of({ other: 0.3348, EUR: 0.1322, own: 0, USD: 0.533 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; shares 4%: the money of the countries they are in, 2025; loans and deposits 31%: the middle of similar countries; reserves 57%: the world's mix, with 16% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MOZ: list.of({ other: 0.1321, EUR: 0.31, own: 0, USD: 0.5579 }, 2025, {
    note: words(
      "Loans and deposits 83%: the middle of similar countries; reserves 17%: the world's mix, with 9% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MUS: list.of({ other: 0.6893, EUR: 0.05464, own: 0, USD: 0.2561 }, 2025, {
    note: words(
      "Whole companies 54%: the money of the countries they are in, 2025; shares 20%: the money of the countries they are in, 2025; bonds 4%: the middle of similar countries; loans and deposits 21%: the middle of similar countries; reserves 2%: the world's mix, with 17% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  MWI: list.of({ other: 0.3495, EUR: 0.2357, own: 0, USD: 0.4148 }, 2025, {
    note: words(
      "Whole companies 27%: the money of the countries they are in, as those report it, 2025; loans and deposits 63%: the middle of similar countries; reserves 10%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  MYS: list.of({ other: 0.3791, EUR: 0.1069, own: 0, USD: 0.514 }, 2025, {
    note: words(
      "Whole companies 18%: the money of the countries they are in, 2025; shares 28%: the IMF by currency, 2025; bonds 6%: the IMF by currency, 2025; loans and deposits 28%: the middle of similar countries; reserves 20%: the world's mix, with 4% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  NAM: list.of({ other: 0.4957, EUR: 0.1275, own: 0, USD: 0.3768 }, 2025, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, as those report it, 2025; shares 45%: the IMF by currency, 2025; bonds 22%: the IMF by currency, 2025; loans and deposits 11%: the middle of similar countries; reserves 15%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  NER: list.of({ other: 0.1616, EUR: 0.3248, own: 0, USD: 0.5135 }, 2024, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, as those report it, 2025; shares 1%: the middle of similar countries; bonds 19%: the middle of similar countries; loans and deposits 23%: the middle of similar countries; reserves 48%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  NGA: list.of({ other: 0.2144, EUR: 0.261, own: 0, USD: 0.5247 }, 2025, {
    note: words(
      "Whole companies 6%: the money of the countries they are in, 2025; shares 1%: the middle of similar countries; bonds 3%: the middle of similar countries; loans and deposits 53%: the middle of similar countries; reserves 37%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  NIC: list.of({ other: 0.2226, EUR: 0.2358, own: 0, USD: 0.5416 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; bonds 2%: the middle of similar countries; loans and deposits 31%: the middle of similar countries; reserves 60%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  NLD: list.of({ other: 0.2907, EUR: 0.4256, USD: 0.2837 }, 2025, {
    note: words(
      "Whole companies 40%: the money of the countries they are in, 2025; shares 13%: the IMF by currency, 2025; bonds 10%: the IMF by currency, 2025; loans and deposits 36%: the IMF by currency, 2026-Q2; reserves 1%: the world's mix, with 73% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  NOR: list.of({ other: 0.2904, EUR: 0.2788, own: 0, USD: 0.4308 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, 2024; shares 55%: the money of the countries they are in, 2024; bonds 22%: the middle of similar countries; loans and deposits 13%: the middle of similar countries; reserves 3%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  NPL: list.of({ other: 0.2494, EUR: 0.213, own: 0, USD: 0.5376 }, 2025, {
    note: words(
      "Loans and deposits 13%: the middle of similar countries; reserves 87%: the world's mix, with 5% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  NZL: list.of({ other: 0.2318, EUR: 0.1941, own: 0, USD: 0.5742 }, 2025, {
    note: words(
      "Whole companies 6%: the money of the countries they are in, 2025; shares 50%: the money of the countries they are in, 2025; bonds 19%: the middle of similar countries; loans and deposits 15%: the middle of similar countries; reserves 11%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  OMN: list.of({ other: 0.2501, EUR: 0.3363, own: 0, USD: 0.4136 }, 2025, {
    note: words(
      "Whole companies 8%: the money of the countries they are in, as those report it, 2025; shares 18%: the middle of similar countries; bonds 9%: the middle of similar countries; loans and deposits 40%: the middle of similar countries; reserves 25%: the world's mix, with 3% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  PAK: list.of({ other: 0.4436, EUR: 0.1651, own: 0, USD: 0.3913 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, 2025; bonds 1%: the IMF by currency, 2025; loans and deposits 21%: the middle of similar countries; reserves 71%: the world's mix, with 34% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  PAN: list.of({ other: 0.1949, EUR: 0.4136, USD: 0.3915 }, 2025, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, as those report it, 2025; shares 3%: the money of the countries they are in, 2025; bonds 24%: the middle of similar countries; loans and deposits 63%: the middle of similar countries; reserves 5%: the world's ",
      { USD: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  PER: list.of({ other: 0.2316, EUR: 0.1374, own: 0, USD: 0.6311 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; shares 14%: the middle of similar countries; bonds 10%: the middle of similar countries; loans and deposits 25%: the middle of similar countries; reserves 44%: the world's mix, with 5% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  PHL: list.of({ other: 0.2722, EUR: 0.1031, own: 0, USD: 0.6247 }, 2025, {
    note: words(
      "Whole companies 13%: the money of the countries they are in, 2025; shares 3%: the IMF by currency, 2025; bonds 14%: the IMF by currency, 2025; loans and deposits 27%: the middle of similar countries; reserves 42%: the world's mix, with 17% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  POL: list.of({ other: 0.2643, EUR: 0.3382, own: 0.1072, USD: 0.2903 }, 2025, {
    note: words(
      "Whole companies 6%: the money of the countries they are in, 2025; shares 6%: the IMF by currency, 2025; bonds 8%: the IMF by currency, 2025; loans and deposits 38%: the IMF by currency, 2026-Q2; reserves 42%: the world's mix, with 28% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  PRT: list.of({ other: 0.1865, EUR: 0.6082, USD: 0.2053 }, 2025, {
    note: words(
      "Whole companies 14%: the money of the countries they are in, 2025; shares 14%: the IMF by currency, 2025; bonds 31%: the IMF by currency, 2025; loans and deposits 30%: the middle of similar countries; reserves 11%: the world's mix, with 78% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  PRY: list.of({ other: 0.2627, EUR: 0.13, own: 0, USD: 0.6074 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; bonds 4%: the middle of similar countries; loans and deposits 41%: the middle of similar countries; reserves 48%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ROU: list.of({ other: 0.2615, EUR: 0.3331, own: 0, USD: 0.4054 }, 2025, {
    note: words(
      "Whole companies 5%: the money of the countries they are in, as those report it, 2025; shares 4%: the IMF by currency, 2025; bonds 5%: the IMF by currency, 2025; loans and deposits 39%: the middle of similar countries; reserves 46%: the world's mix, with 16% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  RUS: list.of({ other: 0.3002, EUR: 0.3486, own: 0, USD: 0.3511 }, 2025, {
    note: words(
      "Whole companies 12%: the money of the countries they are in, as those report it, 2025; shares 2%: the middle of similar countries; bonds 1%: the middle of similar countries; loans and deposits 42%: the middle of similar countries; reserves 43%: the world's mix, with 32% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  RWA: list.of({ other: 0.1836, EUR: 0.2574, own: 0, USD: 0.5591 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; shares 6%: the middle of similar countries; bonds 3%: the middle of similar countries; loans and deposits 33%: the middle of similar countries; reserves 58%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SAU: list.of({ other: 0.3104, EUR: 0.2918, own: 0, USD: 0.3979 }, 2025, {
    note: words(
      "Whole companies 16%: the money of the countries they are in, as those report it, 2025; shares 27%: the money of the countries they are in, 2025; bonds 5%: the middle of similar countries; loans and deposits 24%: the middle of similar countries; reserves 29%: the world's mix, with 9% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SGP: list.of({ other: 0.3549, EUR: 0.2897, own: 0, USD: 0.3554 }, 2025, {
    note: words(
      "Whole companies 24%: the money of the countries they are in, as those report it, 2025; shares 22%: the money of the countries they are in, 2025; bonds 14%: the middle of similar countries; loans and deposits 35%: the middle of similar countries; reserves 6%: the world's mix, with 6% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SLB: list.of({ other: 0.2262, EUR: 0.2348, own: 0, USD: 0.539 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, as those report it, 2025; shares 3%: the middle of similar countries; loans and deposits 23%: the middle of similar countries; reserves 69%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SLE: list.of({ other: 0.154, EUR: 0.2808, own: 0, USD: 0.5652 }, 2024, {
    note: words(
      "Bonds 1%: the middle of similar countries; loans and deposits 57%: the middle of similar countries; reserves 42%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SLV: list.of({ other: 0.3036, EUR: 0.1574, USD: 0.539 }, 2025, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, 2025; shares 5%: the IMF by currency, 2025; bonds 7%: the IMF by currency, 2025; loans and deposits 53%: the middle of similar countries; reserves 25%: the world's mix, with 5% gold as ",
      { USD: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SRB: list.of({ other: 0.3058, EUR: 0.1738, own: 0, USD: 0.5204 }, 2025, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, 2025; shares 1%: the middle of similar countries; bonds 2%: the middle of similar countries; loans and deposits 32%: the middle of similar countries; reserves 53%: the world's mix, with 22% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  STP: list.of({ other: 0.121, EUR: 0.3226, own: 0, USD: 0.5563 }, 2024, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; bonds 1%: the middle of similar countries; loans and deposits 80%: the middle of similar countries; reserves 17%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SUR: list.of({ other: 0.1877, EUR: 0.1155, own: 0, USD: 0.6968 }, 2025, {
    note: words(
      "Bonds 11%: the middle of similar countries; loans and deposits 57%: the middle of similar countries; reserves 32%: the world's mix, with 11% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SVK: list.of({ other: 0.1715, EUR: 0.6041, USD: 0.2244 }, 2025, {
    note: words(
      "Whole companies 4%: the money of the countries they are in, 2025; shares 26%: the IMF by currency, 2025; bonds 27%: the IMF by currency, 2025; loans and deposits 32%: the middle of similar countries; reserves 12%: the world's mix, with 25% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SVN: list.of({ other: 0.1927, EUR: 0.4256, USD: 0.3817 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, 2025; shares 13%: the money of the countries they are in, 2025; bonds 26%: the middle of similar countries; loans and deposits 48%: the middle of similar countries; reserves 3%: the world's mix, with 17% gold as ",
      { EUR: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SWE: list.of({ other: 0.258, EUR: 0.3626, own: 0, USD: 0.3794 }, 2025, {
    note: words(
      "Whole companies 21%: the money of the countries they are in, 2025; shares 42%: the money of the countries they are in, 2025; bonds 8%: the IMF by currency, 2023; loans and deposits 26%: the middle of similar countries; reserves 3%: the world's mix, with 24% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  SWZ: list.of({ other: 0.125, EUR: 0.3124, own: 0, USD: 0.5626 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, 2023; shares 42%: the middle of similar countries; bonds 4%: the middle of similar countries; loans and deposits 38%: the middle of similar countries; reserves 15%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  THA: list.of({ other: 0.3407, EUR: 0.1088, own: 0, USD: 0.5505 }, 2025, {
    note: words(
      "Whole companies 19%: the money of the countries they are in, 2025; shares 14%: the IMF by currency, 2025; bonds 6%: the IMF by currency, 2025; loans and deposits 24%: the middle of similar countries; reserves 37%: the world's mix, with 12% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  TJK: list.of({ other: 0.1949, EUR: 0.2409, own: 0, USD: 0.5642 }, 2025, {
    note: words(
      "Loans and deposits 27%: the middle of similar countries; reserves 73%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  TLS: list.of({ other: 0.1154, EUR: 0.3397, USD: 0.545 }, 2025, {
    note: words(
      "Shares 30%: the middle of similar countries; bonds 59%: the middle of similar countries; loans and deposits 8%: the middle of similar countries; reserves 4%: the world's ",
      { USD: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  TON: list.of({ other: 0.2628, EUR: 0.1784, own: 0, USD: 0.5588 }, 2024, {
    note: words(
      "Whole companies 6%: the money of the countries they are in, as those report it, 2025; bonds 3%: the middle of similar countries; loans and deposits 10%: the middle of similar countries; reserves 81%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  TTO: list.of({ other: 0.2619, EUR: 0.3394, own: 0, USD: 0.3986 }, 2025, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, 2025; shares 19%: the middle of similar countries; bonds 26%: the middle of similar countries; loans and deposits 27%: the middle of similar countries; reserves 18%: the world's mix, with 5% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  TUN: list.of({ other: 0.273, EUR: 0.2458, own: 0, USD: 0.4812 }, 2025, {
    note: words(
      "Whole companies 7%: the money of the countries they are in, as those report it, 2025; shares 2%: the middle of similar countries; loans and deposits 11%: the middle of similar countries; reserves 80%: the world's mix, with 10% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  TUR: list.of({ other: 0.4006, EUR: 0.2667, own: 0.02826, USD: 0.3044 }, 2025, {
    note: words(
      "Whole companies 16%: the money of the countries they are in, 2025; shares 1%: the IMF by currency, 2025; bonds 1%: the IMF by currency, 2025; loans and deposits 39%: the IMF by currency, 2025; reserves 43%: the world's mix, with 61% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  TZA: list.of({ other: 0.1791, EUR: 0.2564, own: 0, USD: 0.5646 }, 2025, {
    note: words(
      "Loans and deposits 39%: the middle of similar countries; reserves 61%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  UGA: list.of({ other: 0.1724, EUR: 0.2694, own: 0, USD: 0.5582 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; shares 3%: the middle of similar countries; bonds 18%: the middle of similar countries; loans and deposits 29%: the middle of similar countries; reserves 48%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  UKR: list.of({ other: 0.1668, EUR: 0.1233, own: 0, USD: 0.7099 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; bonds 2%: the IMF by currency, 2025; loans and deposits 70%: the middle of similar countries; reserves 27%: the world's mix, with 7% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  URY: list.of({ other: 0.1763, EUR: 0.2705, own: 0, USD: 0.5532 }, 2025, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, as those report it, 2025; shares 3%: the IMF by currency, 2024; bonds 24%: the IMF by currency, 2024; loans and deposits 40%: the middle of similar countries; reserves 24%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  USA: list.of({ other: 0.4308, EUR: 0.2386, USD: 0.3305 }, 2025, {
    note: words(
      "Whole companies 30%: the money of the countries they are in, 2025; shares 37%: the money of the countries they are in, 2025; bonds 10%: the IMF by currency, 2025; loans and deposits 19%: the IMF by currency, 2026-Q2; reserves 3%: the world's mix, with 82% gold as ",
      { USD: 'other. This is its own money', rest: 'other' },
    ),
  }),
  UZB: list.of({ other: 0.4973, EUR: 0.1802, own: 0, USD: 0.3225 }, 2025, {
    note: words(
      "Loans and deposits 48%: the middle of similar countries; reserves 52%: the world's mix, with 83% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  VCT: list.of({ other: 0.1538, EUR: 0.1295, own: 0, USD: 0.7167 }, 2025, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; shares 7%: the middle of similar countries; bonds 31%: the middle of similar countries; loans and deposits 35%: the middle of similar countries; reserves 25%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  VUT: list.of({ other: 0.1897, EUR: 0.2592, own: 0, USD: 0.5511 }, 2022, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; bonds 5%: the middle of similar countries; loans and deposits 40%: the middle of similar countries; reserves 52%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  WSM: list.of({ other: 0.2257, EUR: 0.1652, own: 0, USD: 0.6092 }, 2025, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; shares 10%: the middle of similar countries; bonds 2%: the middle of similar countries; loans and deposits 16%: the middle of similar countries; reserves 69%: the world's mix, with 1% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ZAF: list.of({ other: 0.4281, EUR: 0.1761, own: 0, USD: 0.3959 }, 2025, {
    note: words(
      "Whole companies 28%: the money of the countries they are in, 2025; shares 46%: the IMF by currency, 2025; bonds 3%: the IMF by currency, 2025; loans and deposits 11%: the middle of similar countries; reserves 12%: the world's mix, with 23% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  ZMB: list.of({ other: 0.1828, EUR: 0.2529, own: 0, USD: 0.5643 }, 2025, {
    note: words(
      "Loans and deposits 37%: the middle of similar countries; reserves 63%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  ABW: list.of({ other: 0.2194, EUR: 0.3947, own: 0, USD: 0.3859 }, 2023, {
    note: words(
      "Whole companies 20%: the money of the countries they are in, as those report it, 2025; shares 15%: the money of the countries they are in, 2025; bonds 15%: the middle of similar countries; loans and deposits 13%: the middle of similar countries; reserves 37%: the world's mix, with 20% gold as ",
      { own: 'other. This is its own money', rest: 'other' },
    ),
  }),
  AND: list.of({ other: 0.1825, EUR: 0.4392, USD: 0.3782 }, 2025, {
    note: words(
      "Whole companies 10%: the money of the countries they are in, as those report it, 2025; shares 31%: the middle of similar countries; bonds 33%: the middle of similar countries; loans and deposits 24%: the middle of similar countries; reserves 2%: the world's ",
      { EUR: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  ATG: list.of({ other: 0.1773, EUR: 0.3802, own: 0, USD: 0.4425 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; shares 6%: the middle of similar countries; bonds 25%: the middle of similar countries; loans and deposits 48%: the middle of similar countries; reserves 21%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  BMU: list.of({ other: 0.1719, EUR: 0.4137, USD: 0.4145 }, 2025, {
    note: words(
      "Whole companies 1%: the money of the countries they are in, as those report it, 2025; shares 19%: the money of the countries they are in, 2025; bonds 55%: the middle of similar countries; loans and deposits 24%: the middle of similar countries; reserves 1%: the world's ",
      { USD: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CUW: list.of({ other: 0.1745, EUR: 0.4084, own: 0, USD: 0.4171 }, 2024, {
    note: words(
      "Whole companies 11%: the money of the countries they are in, as those report it, 2025; shares 15%: the middle of similar countries; bonds 31%: the middle of similar countries; loans and deposits 15%: the middle of similar countries; reserves 28%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  CYM: list.of({ other: 0.1543, EUR: 0.2609, USD: 0.5847 }, 2024, {
    note: words(
      'Whole companies 7%: the money of the countries they are in, as those report it, 2025; shares 2%: the IMF by currency, 2025; bonds 34%: the IMF by currency, 2025; loans and deposits 56%: the middle of similar ',
      { USD: 'countries. This is its own money', rest: 'countries' },
    ),
  }),
  DMA: list.of({ other: 0.1489, EUR: 0.1052, own: 0, USD: 0.7459 }, 2025, {
    note: words(
      "Shares 6%: the middle of similar countries; bonds 11%: the middle of similar countries; loans and deposits 65%: the middle of similar countries; reserves 18%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  GRD: list.of({ other: 0.1524, EUR: 0.1103, own: 0, USD: 0.7373 }, 2025, {
    note: words(
      "Shares 11%: the middle of similar countries; bonds 38%: the middle of similar countries; loans and deposits 29%: the middle of similar countries; reserves 22%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  KIR: list.of({ other: 0.2155, EUR: 0.2208, USD: 0.5637 }, 2024, {
    note: words(
      "Shares 9%: the middle of similar countries; loans and deposits 3%: the middle of similar countries; reserves 88%: the world's ",
      { other: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  KNA: list.of({ other: 0.1874, EUR: 0.375, own: 0, USD: 0.4376 }, 2025, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; shares 6%: the middle of similar countries; bonds 33%: the middle of similar countries; loans and deposits 37%: the middle of similar countries; reserves 21%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  NRU: list.of({ other: 0.1558, EUR: 0.4481, USD: 0.3961 }, 2024, {
    note: words(
      "Whole companies 9%: the money of the countries they are in, as those report it, 2025; shares 53%: the middle of similar countries; loans and deposits 25%: the middle of similar countries; reserves 13%: the world's ",
      { other: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SMR: list.of({ other: 0.1548, EUR: 0.4561, USD: 0.3892 }, 2024, {
    note: words(
      "Whole companies 14%: the money of the countries they are in, as those report it, 2025; shares 21%: the middle of similar countries; bonds 35%: the middle of similar countries; loans and deposits 18%: the middle of similar countries; reserves 11%: the world's ",
      { EUR: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SXM: list.of({ other: 0.1891, EUR: 0.2567, own: 0, USD: 0.5542 }, 2024, {
    note: words(
      "Whole companies 2%: the money of the countries they are in, as those report it, 2025; shares 14%: the middle of similar countries; bonds 12%: the middle of similar countries; loans and deposits 16%: the middle of similar countries; reserves 56%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  SYC: list.of({ other: 0.2847, EUR: 0.3435, own: 0, USD: 0.3717 }, 2025, {
    note: words(
      "Whole companies 15%: the money of the countries they are in, as those report it, 2025; shares 11%: the middle of similar countries; bonds 1%: the middle of similar countries; loans and deposits 62%: the middle of similar countries; reserves 12%: the world's ",
      { own: 'mix. This is its own money', rest: 'mix' },
    ),
  }),
  TUV: list.of({ other: 0.1571, EUR: 0.117, USD: 0.7259 }, 2023, {
    note: words("Shares 72%: the middle of similar countries; reserves 28%: the world's ", {
      other: 'mix. This is its own money',
      rest: 'mix',
    }),
  }),
} satisfies ByCountry;
